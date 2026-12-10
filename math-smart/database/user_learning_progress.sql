-- Run once in the Supabase SQL Editor to enable account-level learning progress.
CREATE TABLE IF NOT EXISTS public.user_learning_progress (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    progress JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.user_learning_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "learning_progress_own" ON public.user_learning_progress;
CREATE POLICY "learning_progress_own" ON public.user_learning_progress
    FOR ALL USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_learning_progress TO authenticated;
