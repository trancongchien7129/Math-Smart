-- Apply once to existing Supabase projects to enable authenticated, Vietnam-time streaks.
CREATE OR REPLACE FUNCTION public.update_user_streak(p_user_id UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_profile public.user_gamification%ROWTYPE;
    v_new_streak INTEGER;
    v_today DATE := (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Ho_Chi_Minh')::DATE;
    v_yesterday DATE := v_today - 1;
BEGIN
    IF auth.uid() IS DISTINCT FROM p_user_id THEN
        RAISE EXCEPTION 'Cannot update another user''s streak'
            USING ERRCODE = '42501';
    END IF;

    INSERT INTO public.user_gamification (user_id)
    VALUES (p_user_id)
    ON CONFLICT (user_id) DO NOTHING;

    SELECT * INTO v_profile
    FROM public.user_gamification
    WHERE user_id = p_user_id
    FOR UPDATE;

    IF v_profile.last_active_date IS NULL THEN
        v_new_streak := 1;
    ELSIF v_profile.last_active_date = v_yesterday THEN
        v_new_streak := COALESCE(v_profile.streak, 0) + 1;
    ELSIF v_profile.last_active_date = v_today THEN
        v_new_streak := COALESCE(v_profile.streak, 0);
    ELSE
        v_new_streak := 1;
    END IF;

    UPDATE public.user_gamification SET
        streak = v_new_streak,
        longest_streak = GREATEST(COALESCE(longest_streak, 0), v_new_streak),
        last_active_date = v_today,
        updated_at = NOW()
    WHERE user_id = p_user_id;

    RETURN v_new_streak;
END;
$$;

REVOKE ALL ON FUNCTION public.update_user_streak(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.update_user_streak(UUID) TO authenticated;
