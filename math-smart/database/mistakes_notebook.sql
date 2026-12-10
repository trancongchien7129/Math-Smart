-- Run once in the Supabase SQL Editor to enable question-level mistake tracking.
-- Safe to run again after a successful migration.

ALTER TABLE public.mistakes
    ADD COLUMN IF NOT EXISTS topic TEXT,
    ADD COLUMN IF NOT EXISTS difficulty TEXT NOT NULL DEFAULT 'medium',
    ADD COLUMN IF NOT EXISTS options JSONB NOT NULL DEFAULT '[]'::jsonb,
    ADD COLUMN IF NOT EXISTS error_count INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN IF NOT EXISTS last_wrong_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ;

DO $$
BEGIN
    IF (
        SELECT data_type
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'mistakes'
          AND column_name = 'user_answer'
    ) <> 'jsonb' THEN
        ALTER TABLE public.mistakes
            ALTER COLUMN user_answer TYPE JSONB USING to_jsonb(user_answer);
    END IF;

    IF (
        SELECT data_type
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'mistakes'
          AND column_name = 'correct_answer'
    ) <> 'jsonb' THEN
        ALTER TABLE public.mistakes
            ALTER COLUMN correct_answer TYPE JSONB USING to_jsonb(correct_answer);
    END IF;
END;
$$;

UPDATE public.mistakes
SET last_wrong_at = COALESCE(last_wrong_at, created_at, NOW()),
    updated_at = COALESCE(updated_at, created_at, NOW());

ALTER TABLE public.mistakes
    ALTER COLUMN last_wrong_at SET DEFAULT NOW(),
    ALTER COLUMN last_wrong_at SET NOT NULL,
    ALTER COLUMN updated_at SET DEFAULT NOW(),
    ALTER COLUMN updated_at SET NOT NULL;

WITH ranked_mistakes AS (
    SELECT
        id,
        SUM(COALESCE(error_count, 1)) OVER (PARTITION BY user_id, question_id) AS total_errors,
        ROW_NUMBER() OVER (
            PARTITION BY user_id, question_id
            ORDER BY created_at DESC, id DESC
        ) AS row_number
    FROM public.mistakes
)
UPDATE public.mistakes AS mistake
SET error_count = ranked.total_errors
FROM ranked_mistakes AS ranked
WHERE mistake.id = ranked.id
  AND ranked.row_number = 1;

WITH ranked_mistakes AS (
    SELECT
        id,
        ROW_NUMBER() OVER (
            PARTITION BY user_id, question_id
            ORDER BY created_at DESC, id DESC
        ) AS row_number
    FROM public.mistakes
)
DELETE FROM public.mistakes AS mistake
USING ranked_mistakes AS ranked
WHERE mistake.id = ranked.id
  AND ranked.row_number > 1;

CREATE UNIQUE INDEX IF NOT EXISTS idx_mistakes_user_question_unique
    ON public.mistakes(user_id, question_id);

WITH answer_attempts AS (
    SELECT
        result.user_id,
        result.chapter_id,
        result.level,
        result.id AS result_id,
        result.created_at,
        attempt.data AS answer,
        attempt.data->>'questionId' AS question_id,
        COALESCE((attempt.data->>'isCorrect')::BOOLEAN, FALSE) AS is_correct
    FROM public.quiz_results AS result
    CROSS JOIN LATERAL jsonb_array_elements(COALESCE(result.answers, '[]'::jsonb)) AS attempt(data)
    WHERE attempt.data ? 'questionId'
      AND attempt.data->'userAnswer' IS NOT NULL
      AND attempt.data->'userAnswer' <> 'null'::jsonb
),
ranked_wrong_answers AS (
    SELECT
        answer_attempts.*,
        COUNT(*) OVER (PARTITION BY user_id, question_id) AS error_count,
        ROW_NUMBER() OVER (
            PARTITION BY user_id, question_id
            ORDER BY created_at DESC, result_id DESC
        ) AS latest_wrong_rank
    FROM answer_attempts
    WHERE is_correct = FALSE
),
latest_outcomes AS (
    SELECT
        user_id,
        question_id,
        created_at,
        is_correct,
        ROW_NUMBER() OVER (
            PARTITION BY user_id, question_id
            ORDER BY created_at DESC, result_id DESC
        ) AS latest_outcome_rank
    FROM answer_attempts
)
INSERT INTO public.mistakes (
    user_id,
    chapter_id,
    level,
    question_id,
    question_content,
    topic,
    difficulty,
    options,
    user_answer,
    correct_answer,
    explanation,
    tags,
    error_count,
    last_wrong_at,
    updated_at,
    resolved,
    reviewed_at,
    created_at
)
SELECT
    wrong.user_id,
    wrong.chapter_id,
    wrong.level,
    wrong.question_id,
    COALESCE(wrong.answer->>'questionContent', question.content),
    wrong.answer->>'topic',
    COALESCE(wrong.answer->>'difficulty', question.difficulty::TEXT, 'medium'),
    COALESCE(NULLIF(wrong.answer->'options', 'null'::jsonb), to_jsonb(question.options), '[]'::jsonb),
    wrong.answer->'userAnswer',
    COALESCE(NULLIF(wrong.answer->'correctAnswer', 'null'::jsonb), to_jsonb(question.correct_answer)),
    COALESCE(wrong.answer->>'explanation', question.explanation, ''),
    question.tags,
    wrong.error_count,
    wrong.created_at,
    latest.created_at,
    latest.is_correct,
    CASE WHEN latest.is_correct THEN latest.created_at ELSE NULL END,
    wrong.created_at
FROM ranked_wrong_answers AS wrong
JOIN latest_outcomes AS latest
  ON latest.user_id = wrong.user_id
 AND latest.question_id = wrong.question_id
 AND latest.latest_outcome_rank = 1
LEFT JOIN public.questions AS question
  ON question.id = wrong.question_id
WHERE wrong.latest_wrong_rank = 1
  AND COALESCE(wrong.answer->>'questionContent', question.content) IS NOT NULL
ON CONFLICT (user_id, question_id) DO UPDATE SET
    chapter_id = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.chapter_id
        ELSE public.mistakes.chapter_id
    END,
    level = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.level
        ELSE public.mistakes.level
    END,
    question_content = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.question_content
        ELSE public.mistakes.question_content
    END,
    topic = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.topic
        ELSE public.mistakes.topic
    END,
    options = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.options
        ELSE public.mistakes.options
    END,
    user_answer = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.user_answer
        ELSE public.mistakes.user_answer
    END,
    correct_answer = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.correct_answer
        ELSE public.mistakes.correct_answer
    END,
    explanation = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.explanation
        ELSE public.mistakes.explanation
    END,
    tags = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.tags
        ELSE public.mistakes.tags
    END,
    difficulty = CASE
        WHEN EXCLUDED.last_wrong_at > public.mistakes.last_wrong_at THEN EXCLUDED.difficulty
        ELSE public.mistakes.difficulty
    END,
    error_count = GREATEST(public.mistakes.error_count, EXCLUDED.error_count),
    last_wrong_at = GREATEST(public.mistakes.last_wrong_at, EXCLUDED.last_wrong_at),
    resolved = CASE
        WHEN EXCLUDED.updated_at > public.mistakes.updated_at THEN EXCLUDED.resolved
        ELSE public.mistakes.resolved
    END,
    reviewed_at = CASE
        WHEN EXCLUDED.updated_at > public.mistakes.updated_at THEN EXCLUDED.reviewed_at
        ELSE public.mistakes.reviewed_at
    END,
    updated_at = GREATEST(public.mistakes.updated_at, EXCLUDED.updated_at);

CREATE OR REPLACE FUNCTION public.record_quiz_mistakes(
    p_chapter_id TEXT,
    p_level INTEGER,
    p_wrong_answers JSONB,
    p_correct_question_ids TEXT[]
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
BEGIN
    IF auth.uid() IS NULL THEN
        RAISE EXCEPTION 'Authentication required to save quiz mistakes.';
    END IF;

    INSERT INTO public.mistakes (
        user_id,
        chapter_id,
        level,
        question_id,
        question_content,
        topic,
        difficulty,
        options,
        user_answer,
        correct_answer,
        explanation,
        tags,
        error_count,
        last_wrong_at,
        updated_at,
        resolved,
        reviewed_at
    )
    SELECT
        auth.uid(),
        p_chapter_id,
        p_level,
        answer.question_id,
        answer.question_content,
        answer.topic,
        COALESCE(answer.difficulty, 'medium'),
        COALESCE(answer.options, '[]'::jsonb),
        answer.user_answer,
        answer.correct_answer,
        COALESCE(answer.explanation, ''),
        COALESCE(answer.tags, ARRAY[]::TEXT[]),
        1,
        NOW(),
        NOW(),
        FALSE,
        NULL
    FROM jsonb_to_recordset(COALESCE(p_wrong_answers, '[]'::jsonb)) AS answer(
        question_id TEXT,
        question_content TEXT,
        topic TEXT,
        difficulty TEXT,
        options JSONB,
        user_answer JSONB,
        correct_answer JSONB,
        explanation TEXT,
        tags TEXT[]
    )
    ON CONFLICT (user_id, question_id) DO UPDATE SET
        chapter_id = EXCLUDED.chapter_id,
        level = EXCLUDED.level,
        question_content = EXCLUDED.question_content,
        topic = EXCLUDED.topic,
        difficulty = EXCLUDED.difficulty,
        options = EXCLUDED.options,
        user_answer = EXCLUDED.user_answer,
        correct_answer = EXCLUDED.correct_answer,
        explanation = EXCLUDED.explanation,
        tags = EXCLUDED.tags,
        error_count = public.mistakes.error_count + 1,
        last_wrong_at = NOW(),
        updated_at = NOW(),
        resolved = FALSE,
        reviewed_at = NULL;

    UPDATE public.mistakes
    SET resolved = TRUE,
        reviewed_at = NOW(),
        updated_at = NOW()
    WHERE user_id = auth.uid()
      AND resolved = FALSE
      AND question_id = ANY(COALESCE(p_correct_question_ids, ARRAY[]::TEXT[]));
END;
$$;

REVOKE ALL ON FUNCTION public.record_quiz_mistakes(TEXT, INTEGER, JSONB, TEXT[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.record_quiz_mistakes(TEXT, INTEGER, JSONB, TEXT[]) TO authenticated;

CREATE OR REPLACE FUNCTION public.get_user_mistakes(
    p_user_id UUID,
    p_chapter_id TEXT DEFAULT NULL,
    p_level INTEGER DEFAULT NULL,
    p_resolved BOOLEAN DEFAULT NULL,
    p_limit INTEGER DEFAULT 50
)
RETURNS SETOF public.mistakes
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
    SELECT mistake.*
    FROM public.mistakes AS mistake
    WHERE mistake.user_id = auth.uid()
      AND mistake.user_id = p_user_id
      AND (p_chapter_id IS NULL OR mistake.chapter_id = p_chapter_id)
      AND (p_level IS NULL OR mistake.level = p_level)
      AND (p_resolved IS NULL OR mistake.resolved = p_resolved)
    ORDER BY mistake.created_at DESC
    LIMIT p_limit;
$$;

REVOKE ALL ON FUNCTION public.get_user_mistakes(UUID, TEXT, INTEGER, BOOLEAN, INTEGER) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_user_mistakes(UUID, TEXT, INTEGER, BOOLEAN, INTEGER) TO authenticated;
