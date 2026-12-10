-- Existing Supabase projects:
-- 1. Run the updated rpc_functions.sql.
-- 2. Run this migration to remove stored XP data and schema fields.
-- XP values removed here cannot be recovered.

BEGIN;

DROP VIEW IF EXISTS public.user_dashboard;
DROP FUNCTION IF EXISTS public.get_leaderboard(INTEGER);
DROP FUNCTION IF EXISTS public.add_user_xp(UUID, BIGINT);
DROP TABLE IF EXISTS public.user_lesson_xp_awards;

ALTER TABLE public.lessons
    DROP COLUMN IF EXISTS xp_reward;
ALTER TABLE public.questions
    DROP COLUMN IF EXISTS xp_reward;
ALTER TABLE public.quiz_results
    DROP COLUMN IF EXISTS xp_earned;
ALTER TABLE public.user_gamification
    DROP COLUMN IF EXISTS level,
    DROP COLUMN IF EXISTS total_xp,
    DROP COLUMN IF EXISTS current_xp,
    DROP COLUMN IF EXISTS xp_to_next_level;
ALTER TABLE public.badges
    DROP COLUMN IF EXISTS xp_reward;
ALTER TABLE public.user_badges
    DROP COLUMN IF EXISTS xp_awarded;

DROP INDEX IF EXISTS public.idx_gamification_level;

DROP FUNCTION IF EXISTS public._migration_remove_legacy_xp(JSONB);
CREATE FUNCTION public._migration_remove_legacy_xp(input_value JSONB)
RETURNS JSONB LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE
    result JSONB;
BEGIN
    IF jsonb_typeof(input_value) = 'object' THEN
        SELECT COALESCE(jsonb_object_agg(entry.key, public._migration_remove_legacy_xp(entry.value)), '{}'::jsonb)
        INTO result
        FROM jsonb_each(input_value) AS entry(key, value)
        WHERE entry.key NOT IN (
            'xp', 'totalXP', 'todayXP', 'xpEarned', 'xpAwarded', 'xpReward',
            'xp_reward', 'xp_earned', 'xp_awarded', 'total_xp', 'current_xp',
            'currentXP', 'xp_to_next_level', 'xpToNextLevel'
        );
        RETURN result;
    ELSIF jsonb_typeof(input_value) = 'array' THEN
        SELECT COALESCE(jsonb_agg(public._migration_remove_legacy_xp(element.value)), '[]'::jsonb)
        INTO result
        FROM jsonb_array_elements(input_value) AS element(value);
        RETURN result;
    END IF;

    RETURN input_value;
END;
$$;

UPDATE public.user_learning_progress
SET progress = public._migration_remove_legacy_xp(progress)
WHERE progress IS DISTINCT FROM public._migration_remove_legacy_xp(progress);

UPDATE public.user_gamification
SET stats = public._migration_remove_legacy_xp(stats)
WHERE stats IS DISTINCT FROM public._migration_remove_legacy_xp(stats);

DROP FUNCTION public._migration_remove_legacy_xp(JSONB);

CREATE OR REPLACE FUNCTION public.get_user_progress_summary(p_user_id UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
    result JSONB;
BEGIN
    SELECT jsonb_build_object(
        'overview', jsonb_build_object(
            'streak', COALESCE(g.streak, 0),
            'longestStreak', COALESCE(g.longest_streak, 0),
            'badges', COALESCE(g.badges, '{}')
        ),
        'chapterDetails', COALESCE((
            SELECT jsonb_object_agg(chapter_id, jsonb_build_object(
                'masteryPercent', lp.mastery,
                'questionsAttempted', lp.total_questions,
                'correctCount', 0,
                'timeSpent', 0,
                'levels', (
                    SELECT jsonb_object_agg(level, jsonb_build_object(
                        'completed', lp2.completed,
                        'total', lp2.total_questions,
                        'bestScore', lp2.best_score,
                        'mastery', lp2.mastery
                    ))
                    FROM public.user_level_progress lp2
                    WHERE lp2.user_id = p_user_id AND lp2.chapter_id = lp.chapter_id
                ),
                'topics', '{}'::jsonb
            ))
            FROM public.user_level_progress lp
            WHERE lp.user_id = p_user_id
        ), '{}'::jsonb),
        'stats', COALESCE(g.stats, '{}'::jsonb)
    ) INTO result
    FROM public.user_gamification g
    WHERE g.user_id = p_user_id;

    RETURN COALESCE(result, '{}'::jsonb);
END;
$$;

CREATE VIEW public.user_dashboard AS
SELECT
    p.id AS user_id,
    p.username,
    p.full_name,
    p.avatar_url,
    g.streak,
    g.longest_streak,
    g.badges,
    g.stats,
    (
        SELECT jsonb_agg(jsonb_build_object(
            'chapterId', c.id,
            'chapterNumber', c.number,
            'chapterTitle', c.title,
            'mastery', COALESCE(lp.mastery, 0)
        ))
        FROM public.chapters c
        LEFT JOIN public.user_level_progress lp
            ON lp.user_id = p.id AND lp.chapter_id = c.id
        WHERE c.is_active = TRUE
        GROUP BY c.id, c.number, c.title
    ) AS chapter_progress
FROM public.profiles p
LEFT JOIN public.user_gamification g ON g.user_id = p.id;

COMMIT;
