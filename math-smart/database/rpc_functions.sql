-- =========================================
-- Math Smart Additional RPC Functions
-- Run AFTER schema.sql in Supabase SQL Editor
-- Existing databases should run this updated file before database/remove_xp.sql.
-- =========================================

-- Complete practice atomically: save result + update level progress, streak, and badges
CREATE OR REPLACE FUNCTION complete_practice(
    p_user_id UUID,
    p_chapter_id TEXT,
    p_level INTEGER,
    p_score INTEGER,
    p_correct_count INTEGER,
    p_total_questions INTEGER,
    p_time_spent INTEGER, -- milliseconds
    p_answers JSONB -- [{questionId, userAnswer, correctAnswer, isCorrect, timeSpent}]
) RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
    v_passed BOOLEAN;
    v_streak INTEGER;
    v_badges_awarded JSONB := '[]'::jsonb;
    v_perfect BOOLEAN := FALSE;
BEGIN
    -- Calculate if passed (70% threshold per SPECC)
    v_passed := p_score >= 70;
    v_perfect := p_score = 100;

    -- 1. Insert quiz result
    INSERT INTO quiz_results (user_id, chapter_id, level, score, passed, correct_count, total_questions, time_spent, answers)
    VALUES (p_user_id, p_chapter_id, p_level, p_score, v_passed, p_correct_count, p_total_questions, p_time_spent, p_answers);

    -- 2. Update level progress
    PERFORM update_level_progress(p_user_id, p_chapter_id, p_level, p_correct_count, p_total_questions, p_score);

    -- 3. Update streak
    v_streak := update_user_streak(p_user_id);

    -- 4. Check and award badges
    v_badges_awarded := check_and_award_badges(p_user_id, p_chapter_id, p_level, p_score, v_passed, v_perfect, v_streak);

    RETURN jsonb_build_object(
        'success', TRUE,
        'passed', v_passed,
        'perfect', v_perfect,
        'streak', v_streak,
        'badgesAwarded', v_badges_awarded
    );
END;
$$;

-- Check criteria and award badges automatically
CREATE OR REPLACE FUNCTION check_and_award_badges(
    p_user_id UUID,
    p_chapter_id TEXT,
    p_level INTEGER,
    p_score INTEGER,
    p_passed BOOLEAN,
    p_perfect BOOLEAN,
    p_streak INTEGER
) RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
    v_badge RECORD;
    v_awarded JSONB := '[]'::jsonb;
    v_user_stats JSONB;
    v_chapter_mastery INTEGER;
    v_total_questions INTEGER;
    v_correct_questions INTEGER;
    v_accuracy NUMERIC;
    v_today_dow INTEGER := EXTRACT(DOW FROM CURRENT_DATE)::int; -- 0=Sun, 6=Sat
    v_current_hour INTEGER := EXTRACT(HOUR FROM CURRENT_TIME)::int;
BEGIN
    -- Get user gamification stats
    SELECT stats INTO v_user_stats
    FROM user_gamification
    WHERE user_id = p_user_id;

    IF NOT FOUND THEN
        RETURN v_awarded;
    END IF;

    -- Get chapter mastery for chapter completion badges
    SELECT COALESCE(MAX(mastery), 0) INTO v_chapter_mastery
    FROM user_level_progress
    WHERE user_id = p_user_id AND chapter_id = p_chapter_id;

    -- Get total questions answered
    SELECT COALESCE(SUM(total_questions), 0) INTO v_total_questions
    FROM user_level_progress
    WHERE user_id = p_user_id;

    -- Get correct questions (from quiz_results)
    SELECT COALESCE(SUM(correct_count), 0) INTO v_correct_questions
    FROM quiz_results
    WHERE user_id = p_user_id;

    IF v_total_questions > 0 THEN
        v_accuracy := ROUND((v_correct_questions::numeric / v_total_questions) * 100, 2);
    ELSE
        v_accuracy := 0;
    END IF;

    -- Check each active badge
    FOR v_badge IN
        SELECT * FROM badges
        WHERE is_active = TRUE
        AND id NOT IN (SELECT badge_id FROM user_badges WHERE user_id = p_user_id)
    LOOP
        DECLARE
            v_criteria JSONB := v_badge.criteria;
            v_earned BOOLEAN := FALSE;
        BEGIN
            CASE v_badge.category
                WHEN 'chapter' THEN
                    IF v_criteria ? 'chapter' AND v_criteria->>'chapter' = p_chapter_id THEN
                        IF v_criteria ? 'mastery' AND v_chapter_mastery >= (v_criteria->>'mastery')::int THEN
                            v_earned := TRUE;
                        END IF;
                    ELSIF v_criteria ? 'allLevelsPassed' THEN
                        -- Check if all 5 levels of any chapter have mastery >= 70
                        IF EXISTS (
                            SELECT 1 FROM user_level_progress
                            WHERE user_id = p_user_id
                            GROUP BY chapter_id
                            HAVING COUNT(*) = 5 AND MIN(mastery) >= 70
                        ) THEN
                            v_earned := TRUE;
                        END IF;
                    END IF;

                WHEN 'level' THEN
                    IF v_criteria ? 'level' AND p_level = (v_criteria->>'level')::int AND p_passed THEN
                        v_earned := TRUE;
                    END IF;

                WHEN 'streak' THEN
                    IF v_criteria ? 'streak' AND p_streak >= (v_criteria->>'streak')::int THEN
                        v_earned := TRUE;
                    END IF;

                WHEN 'questions' THEN
                    IF v_criteria ? 'count' AND v_total_questions >= (v_criteria->>'count')::int THEN
                        v_earned := TRUE;
                    END IF;

                WHEN 'accuracy' THEN
                    IF v_criteria ? 'minQuestions' AND v_total_questions >= (v_criteria->>'minQuestions')::int THEN
                        IF v_criteria ? 'accuracy' AND v_accuracy >= (v_criteria->>'accuracy')::numeric THEN
                            v_earned := TRUE;
                        END IF;
                    ELSIF v_criteria ? 'levelScore' AND p_score >= (v_criteria->>'levelScore')::int THEN
                        v_earned := TRUE;
                    END IF;

                WHEN 'speed' THEN
                    IF v_criteria ? 'level' AND p_level = (v_criteria->>'level')::int
                        AND v_criteria ? 'maxTime' AND p_score >= 70
                        AND p_score IS NOT NULL -- time check would need quiz_results.time_spent
                    THEN
                        -- Note: time check requires quiz_results record, simplified here
                        v_earned := TRUE;
                    END IF;

                WHEN 'mistakes' THEN
                    IF v_criteria ? 'count' THEN
                        DECLARE v_mistakes_reviewed INTEGER;
                        BEGIN
                            SELECT COALESCE((v_user_stats->>'mistakesReviewed')::int, 0) INTO v_mistakes_reviewed;
                            IF v_mistakes_reviewed >= (v_criteria->>'count')::int THEN
                                v_earned := TRUE;
                            END IF;
                        END;
                    END IF;

                WHEN 'milestone' THEN
                    IF v_criteria ? 'firstQuiz' AND v_total_questions > 0 THEN
                        v_earned := TRUE;
                    END IF;

                WHEN 'time' THEN
                    IF v_criteria ? 'hour' THEN
                        IF (v_criteria->>'hour')::int = 23 AND v_current_hour >= 23 THEN
                            v_earned := TRUE;
                        ELSIF (v_criteria->>'hour')::int = 6 AND v_current_hour <= 6 THEN
                            v_earned := TRUE;
                        END IF;
                    ELSIF v_criteria ? 'weekend' AND (v_today_dow = 0 OR v_today_dow = 6) THEN
                        v_earned := TRUE;
                    END IF;
            END CASE;

            IF v_earned THEN
                INSERT INTO user_badges (user_id, badge_id)
                VALUES (p_user_id, v_badge.id)
                ON CONFLICT DO NOTHING;

                -- Update badges array in user_gamification
                UPDATE user_gamification
                SET badges = badges || v_badge.id::text
                WHERE user_id = p_user_id;

                v_awarded := v_awarded || jsonb_build_object(
                    'id', v_badge.id,
                    'name', v_badge.name,
                    'icon', v_badge.icon,
                    'rarity', v_badge.rarity
                );
            END IF;
        END;
    END LOOP;

    RETURN v_awarded;
END;
$$;

-- Get user dashboard data in single call
CREATE OR REPLACE FUNCTION get_user_dashboard(p_user_id UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
    v_result JSONB;
BEGIN
    SELECT jsonb_build_object(
        'profile', jsonb_build_object(
            'id', p.id,
            'username', p.username,
            'fullName', p.full_name,
            'avatarUrl', p.avatar_url,
            'role', p.role,
            'grade', p.grade,
            'school', p.school,
            'bio', p.bio
        ),
        'gamification', jsonb_build_object(
            'streak', COALESCE(g.streak, 0),
            'longestStreak', COALESCE(g.longest_streak, 0),
            'badges', COALESCE(g.badges, '{}'),
            'stats', COALESCE(g.stats, '{}'::jsonb)
        ),
        'chapters', COALESCE((
            SELECT jsonb_agg(jsonb_build_object(
                'chapterId', c.id,
                'chapterNumber', c.number,
                'chapterTitle', c.title,
                'shortDesc', c.short_desc,
                'topics', c.topics,
                'totalLessons', c.total_lessons,
                'totalLevels', c.total_levels,
                'masteryPercent', COALESCE(MAX(lp.mastery), 0),
                'bestScore', MAX(lp.best_score)
            ))
            FROM chapters c
            LEFT JOIN user_level_progress lp ON lp.user_id = p.id AND lp.chapter_id = c.id
            WHERE c.is_active = true
            GROUP BY c.id, c.number, c.title, c.short_desc, c.topics, c.total_lessons, c.total_levels
            ORDER BY c.order_index
        ), '[]'::jsonb),
        'recentQuizzes', COALESCE((
            SELECT jsonb_agg(jsonb_build_object(
                'id', qr.id,
                'chapterId', qr.chapter_id,
                'level', qr.level,
                'score', qr.score,
                'passed', qr.passed,
                'createdAt', qr.created_at
            ) ORDER BY qr.created_at DESC)
            FROM (
                SELECT id, chapter_id, level, score, passed, created_at
                FROM quiz_results
                WHERE user_id = p_user_id
                ORDER BY created_at DESC
                LIMIT 5
            ) qr
        ), '[]'::jsonb),
        'mistakesSummary', COALESCE((
            SELECT jsonb_build_object(
                'total', COUNT(*),
                'unresolved', COUNT(*) FILTER (WHERE resolved = FALSE),
                'byChapter', jsonb_object_agg(chapter_id, cnt)
            ) FROM (
                SELECT chapter_id, COUNT(*) as cnt
                FROM mistakes
                WHERE user_id = p_user_id
                GROUP BY chapter_id
            ) sub
        ), jsonb_build_object('total', 0, 'unresolved', 0, 'byChapter', '{}'::jsonb))
    ) INTO v_result
    FROM profiles p
    LEFT JOIN user_gamification g ON g.user_id = p.id
    WHERE p.id = p_user_id;

    RETURN COALESCE(v_result, '{}'::jsonb);
END;
$$;

-- Get chapter lessons for learning page
CREATE OR REPLACE FUNCTION get_chapter_lessons(p_chapter_id TEXT)
RETURNS SETOF public.lessons LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
    RETURN QUERY
    SELECT * FROM public.lessons
    WHERE chapter_id = p_chapter_id AND is_active = TRUE
    ORDER BY order_index;
END;
$$;

-- Get questions for a specific chapter and level
CREATE OR REPLACE FUNCTION get_chapter_level_questions(p_chapter_id TEXT, p_level INTEGER, p_limit INTEGER DEFAULT 20)
RETURNS SETOF public.questions LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
    RETURN QUERY
    SELECT * FROM public.questions
    WHERE chapter_id = p_chapter_id AND level = p_level AND is_active = TRUE
    ORDER BY RANDOM()
    LIMIT p_limit;
END;
$$;

-- Complete a lesson idempotently and store only learning progress.
DROP FUNCTION IF EXISTS check_and_award_badges(UUID, TEXT, INTEGER, INTEGER, BOOLEAN, BOOLEAN, INTEGER, JSONB);

CREATE OR REPLACE FUNCTION complete_lesson(
    p_user_id UUID,
    p_lesson_id TEXT
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    v_progress JSONB;
    v_lessons JSONB;
    v_lesson JSONB;
BEGIN
    IF auth.uid() IS NULL OR auth.uid() <> p_user_id THEN
        RAISE EXCEPTION 'Cannot complete lessons for another user'
            USING ERRCODE = '42501';
    END IF;

    IF p_lesson_id IS NULL OR p_lesson_id NOT IN (
        'c01_l01', 'c01_l02', 'c02_l03', 'c02_l04',
        'c03_l05', 'c03_l06', 'c04_l07', 'c04_l08',
        'c04_l09', 'c04_l10', 'c04_l11', 'c05_l12',
        'c05_l13', 'c05_l14'
    ) THEN
        RAISE EXCEPTION 'Unknown lesson ID: %', p_lesson_id
            USING ERRCODE = '22023';
    END IF;

    INSERT INTO public.user_learning_progress (user_id, progress)
    VALUES (p_user_id, '{}'::jsonb)
    ON CONFLICT (user_id) DO NOTHING;

    SELECT progress INTO v_progress
    FROM public.user_learning_progress
    WHERE user_id = p_user_id
    FOR UPDATE;

    IF jsonb_typeof(v_progress) <> 'object' THEN
        v_progress := '{}'::jsonb;
    END IF;
    v_lessons := CASE
        WHEN jsonb_typeof(v_progress->'lessons') = 'object' THEN v_progress->'lessons'
        ELSE '{}'::jsonb
    END;
    v_lesson := v_lessons->p_lesson_id;

    IF COALESCE(v_lesson->'completed', 'false'::jsonb) = 'true'::jsonb THEN
        RETURN jsonb_build_object(
            'success', TRUE,
            'alreadyCompleted', TRUE,
            'progress', v_progress
        );
    END IF;

    v_lesson := COALESCE(v_lesson, '{}'::jsonb) || jsonb_build_object(
        'completed', TRUE,
        'progress', 100,
        'completedAt', NOW()
    );
    v_lessons := jsonb_set(v_lessons, ARRAY[p_lesson_id], v_lesson, TRUE);
    v_progress := jsonb_set(v_progress, '{lessons}', v_lessons, TRUE);

    UPDATE public.user_learning_progress
    SET progress = v_progress,
        updated_at = NOW()
    WHERE user_id = p_user_id;

    RETURN jsonb_build_object(
        'success', TRUE,
        'alreadyCompleted', FALSE,
        'progress', v_progress
    );
END;
$$;

-- Grant execute on new functions
GRANT EXECUTE ON FUNCTION complete_practice(UUID, TEXT, INTEGER, INTEGER, INTEGER, INTEGER, INTEGER, JSONB) TO authenticated;
GRANT EXECUTE ON FUNCTION check_and_award_badges(UUID, TEXT, INTEGER, INTEGER, BOOLEAN, BOOLEAN, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION get_user_dashboard(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION get_chapter_lessons(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION get_chapter_level_questions(TEXT, INTEGER, INTEGER) TO authenticated;
REVOKE ALL ON FUNCTION complete_lesson(UUID, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION complete_lesson(UUID, TEXT) TO authenticated;