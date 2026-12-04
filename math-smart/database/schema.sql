-- =========================================
-- Math Smart Database Schema
-- Supabase PostgreSQL with RLS
-- =========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================================
-- ENUMS & TYPES
-- =========================================

CREATE TYPE user_role AS ENUM ('student', 'teacher', 'admin');
CREATE TYPE question_difficulty AS ENUM ('easy', 'medium', 'hard');
CREATE TYPE badge_rarity AS ENUM ('common', 'rare', 'epic', 'legendary');

-- =========================================
-- CORE TABLES
-- =========================================

-- Chapters (Chương)
CREATE TABLE chapters (
    id TEXT PRIMARY KEY, -- e.g., 'chapter-1'
    number INTEGER NOT NULL UNIQUE,
    title TEXT NOT NULL,
    short_desc TEXT,
    description TEXT,
    topics TEXT[], -- Array of topic strings
    total_lessons INTEGER DEFAULT 4,
    total_levels INTEGER DEFAULT 5,
    order_index INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lessons (Bài học)
CREATE TABLE lessons (
    id TEXT PRIMARY KEY, -- e.g., 'chapter-1-lesson-1'
    chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    number INTEGER NOT NULL,
    title TEXT NOT NULL,
    summary TEXT,
    formulas TEXT[], -- Array of LaTeX formulas
    examples JSONB, -- Array of {question, solution}
    content TEXT, -- Full lesson content (markdown/HTML)
    estimated_time INTEGER, -- Minutes
    xp_reward INTEGER DEFAULT 50,
    order_index INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(chapter_id, number)
);

-- Questions (Câu hỏi)
CREATE TABLE questions (
    id TEXT PRIMARY KEY, -- e.g., 'q1-2-3'
    chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    level INTEGER NOT NULL CHECK (level BETWEEN 1 AND 5),
    content TEXT NOT NULL, -- Question content with LaTeX
    options TEXT[] NOT NULL, -- Array of 4 options
    correct_answer INTEGER NOT NULL CHECK (correct_answer BETWEEN 0 AND 3),
    explanation TEXT NOT NULL,
    tags TEXT[],
    difficulty question_difficulty DEFAULT 'medium',
    estimated_time INTEGER DEFAULT 60, -- Seconds
    xp_reward INTEGER DEFAULT 10,
    order_index INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================
-- USER & AUTH (extends Supabase auth.users)
-- =========================================

-- Profiles (extends auth.users)
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT UNIQUE,
    full_name TEXT,
    avatar_url TEXT,
    role user_role DEFAULT 'student',
    grade INTEGER DEFAULT 10,
    school TEXT,
    bio TEXT,
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================
-- PROGRESS TRACKING
-- =========================================

-- User Lesson Progress
CREATE TABLE user_lesson_progress (
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    viewed BOOLEAN DEFAULT FALSE,
    completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMPTZ,
    time_spent INTEGER DEFAULT 0, -- Seconds
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, lesson_id)
);

-- User Level Progress (per chapter per level)
CREATE TABLE user_level_progress (
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    level INTEGER NOT NULL CHECK (level BETWEEN 1 AND 5),
    completed INTEGER DEFAULT 0,
    total_questions INTEGER DEFAULT 0,
    best_score INTEGER DEFAULT 0,
    mastery INTEGER DEFAULT 0, -- 0-100
    last_attempt TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, chapter_id, level)
);

-- Quiz Results
CREATE TABLE quiz_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    level INTEGER NOT NULL CHECK (level BETWEEN 1 AND 5),
    score INTEGER NOT NULL CHECK (score BETWEEN 0 AND 100),
    passed BOOLEAN NOT NULL,
    correct_count INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    time_spent INTEGER NOT NULL, -- Milliseconds
    xp_earned INTEGER NOT NULL,
    answers JSONB NOT NULL, -- Array of {questionId, userAnswer, correctAnswer, isCorrect, timeSpent}
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Mistakes (Sổ tay lỗi sai)
CREATE TABLE mistakes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    level INTEGER NOT NULL CHECK (level BETWEEN 1 AND 5),
    question_id TEXT NOT NULL,
    question_content TEXT NOT NULL,
    user_answer INTEGER NOT NULL,
    correct_answer INTEGER NOT NULL,
    explanation TEXT NOT NULL,
    tags TEXT[],
    resolved BOOLEAN DEFAULT FALSE,
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================
-- GAMIFICATION
-- =========================================

-- User Gamification Profile
CREATE TABLE user_gamification (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    level INTEGER DEFAULT 1,
    total_xp BIGINT DEFAULT 0,
    current_xp BIGINT DEFAULT 0,
    xp_to_next_level BIGINT DEFAULT 115,
    streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    badges TEXT[] DEFAULT '{}',
    stats JSONB DEFAULT '{
        "totalQuestions": 0,
        "correctQuestions": 0,
        "totalQuizzes": 0,
        "perfectLevels": 0,
        "mistakesReviewed": 0,
        "chaptersCompleted": 0
    }',
    last_active_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Badges Definition (for reference)
CREATE TABLE badges (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    icon TEXT,
    description TEXT,
    xp_reward INTEGER DEFAULT 0,
    rarity badge_rarity DEFAULT 'common',
    category TEXT,
    criteria JSONB, -- Conditions to earn
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Badges (earned badges with timestamp)
CREATE TABLE user_badges (
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    badge_id TEXT NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMPTZ DEFAULT NOW(),
    xp_awarded INTEGER DEFAULT 0,
    PRIMARY KEY (user_id, badge_id)
);

-- =========================================
-- INDEXES
-- =========================================

-- Chapters
CREATE INDEX idx_chapters_order ON chapters(order_index);
CREATE INDEX idx_chapters_active ON chapters(is_active) WHERE is_active = true;

-- Lessons
CREATE INDEX idx_lessons_chapter ON lessons(chapter_id);
CREATE INDEX idx_lessons_order ON lessons(chapter_id, order_index);

-- Questions
CREATE INDEX idx_questions_chapter_level ON questions(chapter_id, level);
CREATE INDEX idx_questions_active ON questions(is_active) WHERE is_active = true;

-- Progress
CREATE INDEX idx_lesson_progress_user ON user_lesson_progress(user_id);
CREATE INDEX idx_lesson_progress_completed ON user_lesson_progress(user_id, completed) WHERE completed = true;
CREATE INDEX idx_level_progress_user ON user_level_progress(user_id);
CREATE INDEX idx_level_progress_chapter ON user_level_progress(user_id, chapter_id);
CREATE INDEX idx_quiz_results_user ON quiz_results(user_id);
CREATE INDEX idx_quiz_results_chapter ON quiz_results(user_id, chapter_id);
CREATE INDEX idx_quiz_results_created ON quiz_results(created_at DESC);
CREATE INDEX idx_mistakes_user ON mistakes(user_id);
CREATE INDEX idx_mistakes_chapter ON mistakes(user_id, chapter_id);
CREATE INDEX idx_mistakes_resolved ON mistakes(user_id, resolved) WHERE resolved = false;
CREATE INDEX idx_mistakes_created ON mistakes(created_at DESC);

-- Gamification
CREATE INDEX idx_gamification_level ON user_gamification(level);
CREATE INDEX idx_gamification_streak ON user_gamification(streak);
CREATE INDEX idx_user_badges_user ON user_badges(user_id);

-- =========================================
-- ROW LEVEL SECURITY (RLS)
-- =========================================

-- Enable RLS on all tables
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_level_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE mistakes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_gamification ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;

-- Policies

-- Chapters: Public read, admin write
CREATE POLICY "chapters_public_read" ON chapters
    FOR SELECT USING (is_active = true);

CREATE POLICY "chapters_admin_write" ON chapters
    FOR ALL USING (
        EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );

-- Lessons: Public read active, admin write
CREATE POLICY "lessons_public_read" ON lessons
    FOR SELECT USING (is_active = true);

CREATE POLICY "lessons_admin_write" ON lessons
    FOR ALL USING (
        EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );

-- Questions: Public read active, admin write
CREATE POLICY "questions_public_read" ON questions
    FOR SELECT USING (is_active = true);

CREATE POLICY "questions_admin_write" ON questions
    FOR ALL USING (
        EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );

-- Profiles: Users read own, admins read all
CREATE POLICY "profiles_own_read" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles_own_update" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "profiles_admin_all" ON profiles
    FOR ALL USING (
        EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );

-- User Lesson Progress: Users manage own
CREATE POLICY "lesson_progress_own" ON user_lesson_progress
    FOR ALL USING (auth.uid() = user_id);

-- User Level Progress: Users manage own
CREATE POLICY "level_progress_own" ON user_level_progress
    FOR ALL USING (auth.uid() = user_id);

-- Quiz Results: Users manage own
CREATE POLICY "quiz_results_own" ON quiz_results
    FOR ALL USING (auth.uid() = user_id);

-- Mistakes: Users manage own
CREATE POLICY "mistakes_own" ON mistakes
    FOR ALL USING (auth.uid() = user_id);

-- User Gamification: Users read/update own
CREATE POLICY "gamification_own_read" ON user_gamification
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "gamification_own_update" ON user_gamification
    FOR UPDATE USING (auth.uid() = user_id);

-- Badges: Public read
CREATE POLICY "badges_public_read" ON badges
    FOR SELECT USING (is_active = true);

-- User Badges: Users read own
CREATE POLICY "user_badges_own_read" ON user_badges
    FOR SELECT USING (auth.uid() = user_id);

-- =========================================
-- TRIGGERS & FUNCTIONS
-- =========================================

-- Updated at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_chapters_updated_at BEFORE UPDATE ON chapters
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_lessons_updated_at BEFORE UPDATE ON lessons
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_questions_updated_at BEFORE UPDATE ON questions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_lesson_progress_updated_at BEFORE UPDATE ON user_lesson_progress
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_level_progress_updated_at BEFORE UPDATE ON user_level_progress
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_gamification_updated_at BEFORE UPDATE ON user_gamification
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, avatar_url)
    VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'avatar_url');

    INSERT INTO public.user_gamification (user_id)
    VALUES (NEW.id);

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =========================================
-- RPC FUNCTIONS (for complex queries)
-- =========================================

-- Get user overall progress summary
CREATE OR REPLACE FUNCTION get_user_progress_summary(p_user_id UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
    result JSONB;
BEGIN
    SELECT jsonb_build_object(
        'overview', jsonb_build_object(
            'totalXP', COALESCE(g.total_xp, 0),
            'level', COALESCE(g.level, 1),
            'streak', COALESCE(g.streak, 0),
            'longestStreak', COALESCE(g.longest_streak, 0),
            'badges', COALESCE(g.badges, '{}')
        ),
        'chapterDetails', COALESCE((
            SELECT jsonb_object_agg(chapter_id, jsonb_build_object(
                'masteryPercent', lp.mastery,
                'xpEarned', 0,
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
                    FROM user_level_progress lp2
                    WHERE lp2.user_id = p_user_id AND lp2.chapter_id = lp.chapter_id
                ),
                'topics', '{}'::jsonb
            ))
            FROM user_level_progress lp
            WHERE lp.user_id = p_user_id
        ), '{}'::jsonb),
        'stats', COALESCE(g.stats, '{}'::jsonb)
    ) INTO result
    FROM user_gamification g
    WHERE g.user_id = p_user_id;

    RETURN COALESCE(result, '{}'::jsonb);
END;
$$;

-- Get user mistakes with filters
CREATE OR REPLACE FUNCTION get_user_mistakes(
    p_user_id UUID,
    p_chapter_id TEXT DEFAULT NULL,
    p_level INTEGER DEFAULT NULL,
    p_resolved BOOLEAN DEFAULT NULL,
    p_limit INTEGER DEFAULT 50
)
RETURNS SETOF mistakes LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
    RETURN QUERY
    SELECT m.*
    FROM mistakes m
    WHERE m.user_id = p_user_id
    AND (p_chapter_id IS NULL OR m.chapter_id = p_chapter_id)
    AND (p_level IS NULL OR m.level = p_level)
    AND (p_resolved IS NULL OR m.resolved = p_resolved)
    ORDER BY m.created_at DESC
    LIMIT p_limit;
END;
$$;

-- Update level progress atomically
CREATE OR REPLACE FUNCTION update_level_progress(
    p_user_id UUID,
    p_chapter_id TEXT,
    p_level INTEGER,
    p_completed INTEGER,
    p_total_questions INTEGER,
    p_score INTEGER
)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
    INSERT INTO user_level_progress (user_id, chapter_id, level, completed, total_questions, best_score, mastery)
    VALUES (p_user_id, p_chapter_id, p_level, p_completed, p_total_questions, p_score,
        CASE WHEN p_total_questions > 0 THEN ROUND((p_completed::numeric / p_total_questions) * 100) ELSE 0 END)
    ON CONFLICT (user_id, chapter_id, level) DO UPDATE SET
        completed = GREATEST(user_level_progress.completed, EXCLUDED.completed),
        total_questions = EXCLUDED.total_questions,
        best_score = GREATEST(user_level_progress.best_score, EXCLUDED.best_score),
        mastery = CASE
            WHEN EXCLUDED.total_questions > 0
            THEN ROUND((GREATEST(user_level_progress.completed, EXCLUDED.completed)::numeric / EXCLUDED.total_questions) * 100)
            ELSE user_level_progress.mastery
        END,
        last_attempt = NOW(),
        updated_at = NOW();
END;
$$;

-- Add XP and check level up
CREATE OR REPLACE FUNCTION add_user_xp(p_user_id UUID, p_xp BIGINT)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
    v_profile user_gamification%ROWTYPE;
    v_old_level INTEGER;
    v_new_level INTEGER;
    v_leveled_up BOOLEAN := FALSE;
BEGIN
    -- Lock row for update
    SELECT * INTO v_profile
    FROM user_gamification
    WHERE user_id = p_user_id
    FOR UPDATE;

    IF NOT FOUND THEN
        INSERT INTO user_gamification (user_id) VALUES (p_user_id)
        RETURNING * INTO v_profile;
    END IF;

    v_old_level := v_profile.level;
    v_profile.total_xp := v_profile.total_xp + p_xp;
    v_profile.current_xp := v_profile.current_xp + p_xp;

    -- Check level up
    WHILE v_profile.current_xp >= v_profile.xp_to_next_level AND v_profile.level < 100 LOOP
        v_profile.current_xp := v_profile.current_xp - v_profile.xp_to_next_level;
        v_profile.level := v_profile.level + 1;
        v_profile.xp_to_next_level := (SELECT xp_to_next_level FROM (
            SELECT 115 + (level - 1) * 100 * POWER(1.15, level - 1) AS xp_to_next_level
            FROM generate_series(1, 100) AS level
        ) t WHERE level = v_profile.level + 1 LIMIT 1)::BIGINT;
        v_leveled_up := TRUE;
    END LOOP;

    v_new_level := v_profile.level;
    v_profile.updated_at := NOW();

    UPDATE user_gamification SET
        total_xp = v_profile.total_xp,
        current_xp = v_profile.current_xp,
        level = v_profile.level,
        xp_to_next_level = v_profile.xp_to_next_level,
        updated_at = v_profile.updated_at
    WHERE user_id = p_user_id;

    RETURN jsonb_build_object(
        'leveledUp', v_leveled_up,
        'oldLevel', v_old_level,
        'newLevel', v_new_level,
        'totalXP', v_profile.total_xp,
        'currentXP', v_profile.current_xp,
        'xpToNextLevel', v_profile.xp_to_next_level
    );
END;
$$;

-- Update streak
CREATE OR REPLACE FUNCTION update_user_streak(p_user_id UUID)
RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
    v_profile user_gamification%ROWTYPE;
    v_new_streak INTEGER;
    v_today DATE := CURRENT_DATE;
    v_yesterday DATE := CURRENT_DATE - 1;
BEGIN
    SELECT * INTO v_profile
    FROM user_gamification
    WHERE user_id = p_user_id
    FOR UPDATE;

    IF NOT FOUND THEN
        INSERT INTO user_gamification (user_id) VALUES (p_user_id)
        RETURNING * INTO v_profile;
    END IF;

    IF v_profile.last_active_date IS NULL THEN
        v_new_streak := 1;
    ELSIF v_profile.last_active_date = v_yesterday THEN
        v_new_streak := v_profile.streak + 1;
    ELSIF v_profile.last_active_date = v_today THEN
        v_new_streak := v_profile.streak;
    ELSE
        v_new_streak := 1;
    END IF;

    UPDATE user_gamification SET
        streak = v_new_streak,
        longest_streak = GREATEST(longest_streak, v_new_streak),
        last_active_date = v_today,
        updated_at = NOW()
    WHERE user_id = p_user_id;

    RETURN v_new_streak;
END;
$$;

-- =========================================
-- SEED DATA (Run separately)
-- =========================================

-- Insert chapters
INSERT INTO chapters (id, number, title, short_desc, description, topics, total_lessons, total_levels, order_index) VALUES
('chapter-1', 1, 'Hàm số bậc hai', 'Đồ thị parabol, đỉnh, trục đối xứng, vị trí tương đối',
 'Chương 1 giới thiệu về hàm số bậc hai, đồ thị parabol, cách tìm đỉnh, trục đối xứng và vị trí tương đối của parabol so với trục hoành.',
 ARRAY['Định nghĩa hàm số bậc hai', 'Đồ thị parabol', 'Đỉnh, trục đối xứng', 'Vị trí tương đối', 'Bất phương trình bậc hai'],
 4, 5, 1),
('chapter-2', 2, 'Lượng giác', 'Công thức lượng giác, phương trình lượng giác cơ bản',
 'Chương 2 bao gồm các khái niệm lượng giác, đường tròn lượng giác, công thức lượng giác và giải phương trình lượng giác cơ bản.',
 ARRAY['Khái niệm lượng giác', 'Đường tròn lượng giác', 'Công thức lượng giác', 'Phương trình lượng giác'],
 4, 5, 2),
('chapter-3', 3, 'Hàm số mũ & Logarit', 'Hàm số mũ, logarit, phương trình mũ logarit',
 'Chương 3 nghiên cứu hàm số mũ, logarit và các phương trình, bất phương trình mũ logarit.',
 ARRAY['Hàm số mũ', 'Hàm số logarit', 'Phương trình mũ', 'Phương trình logarit', 'Bất phương trình mũ logarit'],
 4, 5, 3),
('chapter-4', 4, 'Tổ hợp & Xác suất', 'Quy tắc đếm, hoán vị, tổ hợp, xác suất',
 'Chương 4 giới thiệu các quy tắc đếm cơ bản, hoán vị, tổ hợp và xác suất thống kê.',
 ARRAY['Quy tắc đếm', 'Hoán vị', 'Tổ hợp', 'Xác suất', 'Phân phối xác suất'],
 4, 5, 4),
('chapter-5', 5, 'Giới hạn', 'Giới hạn số列, giới hạn hàm số, tính liên tục',
 'Chương 5 nghiên cứu giới hạn của dãy số, giới hạn hàm số và tính liên tục của hàm số.',
 ARRAY['Giới hạn dãy số', 'Giới hạn hàm số', 'Tính liên tục', 'Định lý giá trị trung gian'],
 4, 5, 5),
('chapter-6', 6, 'Đạo hàm', 'Đạo hàm, tiếp tuyến, nghiên cứu hàm số',
 'Chương 6 bao gồm khái niệm đạo hàm, phương trình tiếp tuyến và ứng dụng đạo hàm để nghiên cứu hàm số.',
 ARRAY['Khái niệm đạo hàm', 'Quy tắc đạo hàm', 'Tiếp tuyến', 'Nghiên cứu hàm số', 'Bài toán cực trị'],
 4, 5, 6)
ON CONFLICT (id) DO NOTHING;

-- Insert badges
INSERT INTO badges (id, name, icon, description, xp_reward, rarity, category, criteria) VALUES
('chapter_1_complete', 'Chinh phục Chương 1', '📐', 'Hoàn thành 100% Chương 1: Hàm số bậc hai', 500, 'epic', 'chapter', '{"chapter": "chapter-1", "mastery": 100}'),
('chapter_2_complete', 'Thần lượng giác', '📐', 'Hoàn thành 100% Chương 2: Lượng giác', 500, 'epic', 'chapter', '{"chapter": "chapter-2", "mastery": 100}'),
('chapter_3_complete', 'Bậc thầy mũ & Log', '📈', 'Hoàn thành 100% Chương 3: Hàm số mũ & Logarit', 500, 'epic', 'chapter', '{"chapter": "chapter-3", "mastery": 100}'),
('chapter_4_complete', 'Chuyên gia tổ hợp', '🔢', 'Hoàn thành 100% Chương 4: Tổ hợp & Xác suất', 500, 'epic', 'chapter', '{"chapter": "chapter-4", "mastery": 100}'),
('chapter_5_complete', 'Người khai phá giới hạn', '∞', 'Hoàn thành 100% Chương 5: Giới hạn', 500, 'legendary', 'chapter', '{"chapter": "chapter-5", "mastery": 100}'),
('chapter_6_complete', 'Nhà toán học đạo hàm', '📊', 'Hoàn thành 100% Chương 6: Đạo hàm', 500, 'legendary', 'chapter', '{"chapter": "chapter-6", "mastery": 100}'),
('level_5_master', 'Thần tốc', '⚡', 'Vượt cấp độ 5 (Thần tốc) của bất kỳ chương nào', 300, 'legendary', 'level', '{"level": 5, "passed": true}'),
('all_levels_chapter', 'Hoàn hảo', '💎', 'Vượt 5 cấp độ của 1 chương', 1000, 'legendary', 'chapter', '{"allLevelsPassed": true}'),
('streak_3', 'Khởi động', '🔥', 'Học liên tục 3 ngày', 100, 'common', 'streak', '{"streak": 3}'),
('streak_7', 'Kiên trì', '🔥', 'Học liên tục 7 ngày', 300, 'rare', 'streak', '{"streak": 7}'),
('streak_14', 'Thói quen', '🔥', 'Học liên tục 14 ngày', 500, 'epic', 'streak', '{"streak": 14}'),
('streak_30', 'Chiến binh', '🔥', 'Học liên tục 30 ngày', 1000, 'legendary', 'streak', '{"streak": 30}'),
('questions_10', 'Làm quen', '✏️', 'Trả lời 10 câu hỏi', 50, 'common', 'questions', '{"count": 10}'),
('questions_50', 'Cầu thủ', '✏️', 'Trả lời 50 câu hỏi', 200, 'rare', 'questions', '{"count": 50}'),
('questions_100', 'Chuyên gia', '✏️', 'Trả lời 100 câu hỏi', 500, 'epic', 'questions', '{"count": 100}'),
('questions_500', 'Máy móc', '🤖', 'Trả lời 500 câu hỏi', 1000, 'legendary', 'questions', '{"count": 500}'),
('accuracy_80', 'Sniper', '🎯', 'Độ chính xác 80% trên 50 câu', 300, 'rare', 'accuracy', '{"minQuestions": 50, "accuracy": 80}'),
('accuracy_90', 'Perfect', '💯', 'Độ chính xác 90% trên 100 câu', 500, 'epic', 'accuracy', '{"minQuestions": 100, "accuracy": 90}'),
('accuracy_100_level', 'Flawless', '🌟', 'Đạt 100% trên 1 cấp độ', 200, 'epic', 'accuracy', '{"levelScore": 100}'),
('speed_demon', 'Speed Demon', '💨', 'Hoàn thành bài quiz cấp độ 5 dưới 5 phút', 300, 'rare', 'speed', '{"level": 5, "maxTime": 300000}'),
('mistake_learner', 'Học từ sai lầm', '📝', 'Ôn tập 10 lỗi sai', 200, 'rare', 'mistakes', '{"count": 10}'),
('mistake_master', 'Thầy giáo lỗi sai', '📚', 'Ôn tập 50 lỗi sai', 500, 'epic', 'mistakes', '{"count": 50}'),
('first_quiz', 'Bước đầu', '👶', 'Hoàn thành bài quiz đầu tiên', 50, 'common', 'milestone', '{"firstQuiz": true}'),
('night_owl', 'Cú mèo', '🦉', 'Học sau 23h', 100, 'rare', 'time', '{"hour": 23}'),
('early_bird', 'Sớm mai', '🌅', 'Học trước 6h sáng', 100, 'rare', 'time', '{"hour": 6}'),
('weekend_warrior', 'Cuối tuần hăng say', '🏰', 'Học cả thứ 7 và CN', 200, 'rare', 'time', '{"weekend": true}')
ON CONFLICT (id) DO NOTHING;

-- =========================================
-- HELPFUL VIEWS
-- =========================================

-- User dashboard view
CREATE OR REPLACE VIEW user_dashboard AS
SELECT
    p.id as user_id,
    p.username,
    p.full_name,
    p.avatar_url,
    g.level,
    g.total_xp,
    g.current_xp,
    g.xp_to_next_level,
    g.streak,
    g.longest_streak,
    g.badges,
    g.stats,
    (
        SELECT jsonb_agg(jsonb_build_object(
            'chapterId', c.id,
            'chapterNumber', c.number,
            'chapterTitle', c.title,
            'mastery', COALESCE(lp.mastery, 0),
            'xpEarned', 0,
            'levelsCompleted', (
                SELECT COUNT(*) FROM user_level_progress ulp2
                WHERE ulp2.user_id = p.id AND ulp2.chapter_id = c.id AND ulp2.mastery >= 70
            )
        ))
        FROM chapters c
        LEFT JOIN user_level_progress lp ON lp.user_id = p.id AND lp.chapter_id = c.id
        WHERE c.is_active = true
        GROUP BY c.id, c.number, c.title
    ) as chapter_progress
FROM profiles p
LEFT JOIN user_gamification g ON g.user_id = p.id;

-- =========================================
-- GRANTS
-- =========================================

-- Grant usage on schema
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Grant select on public tables
GRANT SELECT ON chapters, lessons, questions, badges TO anon, authenticated;

-- Grant all on user tables to authenticated
GRANT ALL ON profiles, user_lesson_progress, user_level_progress, quiz_results, mistakes, user_gamification, user_badges TO authenticated;

-- Grant execute on functions
GRANT EXECUTE ON FUNCTION get_user_progress_summary(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION get_user_mistakes(UUID, TEXT, INTEGER, BOOLEAN, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION update_level_progress(UUID, TEXT, INTEGER, INTEGER, INTEGER, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION add_user_xp(UUID, BIGINT) TO authenticated;
GRANT EXECUTE ON FUNCTION update_user_streak(UUID) TO authenticated;