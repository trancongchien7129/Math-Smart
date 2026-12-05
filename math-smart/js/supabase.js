/**
 * Math Smart - supabase.js
 * Supabase Client Configuration & Database Helpers
 */

// =========================================
// Supabase Configuration
// =========================================
// Lấy từ Supabase Dashboard → Project Settings → API
// URL: https://szhmogdzphmtztaoufup.supabase.co
// Anon Key: Project Settings → API → anon public
const SUPABASE_CONFIG = {
  url: 'https://szhmogdzphmtztaoufup.supabase.co',
  anonKey: 'YOUR_ANON_KEY_HERE'  // ← DÁN ANON KEY TỪ SUPABASE DASHBOARD VÀO ĐÂY
};

// Kiểm tra config
if (SUPABASE_CONFIG.url.includes('YOUR_PROJECT_ID') || SUPABASE_CONFIG.anonKey.includes('YOUR_ANON_KEY')) {
  console.warn('[Supabase] Chưa cấu hình Supabase URL và Anon Key. Vui lòng cập nhật file js/supabase.js');
}

// =========================================
// Initialize Supabase Client
// =========================================
let supabase = null;

function initSupabase() {
  if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
    supabase = window.supabase.createClient(
      SUPABASE_CONFIG.url,
      SUPABASE_CONFIG.anonKey,
      {
        auth: {
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: true,
          flowType: 'pkce'
        },
        db: {
          schema: 'public'
        },
        global: {
          headers: {
            'X-Client-Info': 'math-smart-web@2.0.0'
          }
        }
      }
    );

    // Gán vào global namespace
    window.MS_APP.config.supabaseUrl = SUPABASE_CONFIG.url;
    window.MS_APP.config.supabaseAnonKey = SUPABASE_CONFIG.anonKey;
    window.MS_APP.supabase = supabase;

    console.log('[Supabase] Client initialized');
    return supabase;
  } else {
    console.error('[Supabase] @supabase/supabase-js not loaded. Check CDN script.');
    return null;
  }
}

// =========================================
// Auth State Management
// =========================================
let authStateListeners = [];

function subscribeAuthState(callback) {
  authStateListeners.push(callback);

  // Get initial session
  if (supabase) {
    supabase.auth.getSession().then(({ data: { session } }) => {
      callback(session);
    });

    // Listen for changes
    supabase.auth.onAuthStateChange((event, session) => {
      console.log('[Supabase] Auth state changed:', event, session?.user?.id);
      callback(session);
    });
  }

  // Return unsubscribe function
  return () => {
    authStateListeners = authStateListeners.filter(cb => cb !== callback);
  };
}

function notifyAuthState(session) {
  authStateListeners.forEach(cb => cb(session));
}

// =========================================
// Database Helper Functions (RPC-based)
// =========================================

/**
 * Get current user profile
 */
async function getProfile(userId) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  return { data, error };
}

/**
 * Create or update profile
 */
async function upsertProfile(profileData) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      ...profileData,
      updated_at: new Date().toISOString()
    })
    .select()
    .single();

  return { data, error };
}

/**
 * Get user dashboard data (single RPC call)
 * Returns: profile, gamification, chapters, recentQuizzes, mistakesSummary
 */
async function getUserDashboard(userId) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .rpc('get_user_dashboard', { p_user_id: userId });

  return { data, error };
}

/**
 * Complete practice atomically via RPC
 * Handles: quiz_results insert + XP + level progress + streak + badges
 */
async function completePractice(practiceData) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .rpc('complete_practice', {
      p_user_id: practiceData.userId,
      p_chapter_id: practiceData.chapterId,
      p_level: practiceData.level,
      p_score: practiceData.score,
      p_correct_count: practiceData.correctCount,
      p_total_questions: practiceData.totalQuestions,
      p_time_spent: practiceData.timeSpent,
      p_answers: practiceData.answers
    });

  return { data, error };
}

/**
 * Get user gamification profile (XP, Level, Streak, Badges)
 */
async function getUserGamification(userId) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('user_gamification')
    .select('*')
    .eq('user_id', userId)
    .single();

  return { data, error };
}

/**
 * Get chapter lessons
 */
async function getChapterLessons(chapterId) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .rpc('get_chapter_lessons', { p_chapter_id: chapterId });

  return { data: data || [], error };
}

/**
 * Get questions for chapter level
 */
async function getChapterLevelQuestions(chapterId, level, limit = 20) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .rpc('get_chapter_level_questions', {
      p_chapter_id: chapterId,
      p_level: level,
      p_limit: limit
    });

  return { data: data || [], error };
}

/**
 * Get user level progress for a chapter
 */
async function getUserLevelProgress(userId, chapterId) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('user_level_progress')
    .select('*')
    .eq('user_id', userId)
    .eq('chapter_id', chapterId)
    .order('level');

  return { data: data || [], error };
}

/**
 * Get mistakes (sổ tay lỗi sai)
 */
async function getMistakes(userId, options = {}) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .rpc('get_user_mistakes', {
      p_user_id: userId,
      p_chapter_id: options.chapterId || null,
      p_level: options.level || null,
      p_resolved: options.resolved !== undefined ? options.resolved : null,
      p_limit: options.limit || 50
    });

  return { data: data || [], error };
}

/**
 * Record mistake
 */
async function recordMistake(mistakeData) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('mistakes')
    .insert({
      user_id: mistakeData.userId,
      chapter_id: mistakeData.chapterId,
      level: mistakeData.level,
      question_id: mistakeData.questionId,
      question_content: mistakeData.questionContent,
      user_answer: mistakeData.userAnswer,
      correct_answer: mistakeData.correctAnswer,
      explanation: mistakeData.explanation,
      tags: mistakeData.tags || []
    })
    .select()
    .single();

  return { data, error };
}

/**
 * Mark mistake as fixed
 */
async function fixMistake(mistakeId) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('mistakes')
    .update({
      resolved: true,
      reviewed_at: new Date().toISOString()
    })
    .eq('id', mistakeId)
    .select()
    .single();

  return { data, error };
}

/**
 * Get all badges (public)
 */
async function getBadges() {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('badges')
    .select('*')
    .eq('is_active', true)
    .order('xp_reward');

  return { data: data || [], error };
}

/**
 * Get user badges
 */
async function getUserBadges(userId) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('user_badges')
    .select('*, badges(*)')
    .eq('user_id', userId)
    .order('earned_at', { ascending: false });

  return { data: data || [], error };
}

/**
 * Get leaderboard
 */
async function getLeaderboard(limit = 10) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .rpc('get_leaderboard', { p_limit: limit });

  return { data: data || [], error };
}

/**
 * Update streak
 */
async function updateStreak(userId) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .rpc('update_user_streak', { p_user_id: userId });

  return { data, error };
}

/**
 * Get chapters
 */
async function getChapters() {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('chapters')
    .select('*')
    .eq('is_active', true)
    .order('order_index');

  return { data: data || [], error };
}

// =========================================
// Real-time Subscriptions
// =========================================
const realtimeChannels = new Map();

function subscribeToTable(table, filter, callback) {
  if (!supabase) return () => {};

  const channelName = `${table}_${JSON.stringify(filter)}`;
  if (realtimeChannels.has(channelName)) {
    return () => unsubscribeFromTable(channelName);
  }

  const channel = supabase
    .channel(channelName)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table,
        filter
      },
      payload => callback(payload)
    )
    .subscribe();

  realtimeChannels.set(channelName, channel);

  return () => unsubscribeFromTable(channelName);
}

function unsubscribeFromTable(channelName) {
  const channel = realtimeChannels.get(channelName);
  if (channel) {
    supabase.removeChannel(channel);
    realtimeChannels.delete(channelName);
  }
}

function unsubscribeAllRealtime() {
  realtimeChannels.forEach((channel, name) => {
    supabase.removeChannel(channel);
  });
  realtimeChannels.clear();
}

// =========================================
// Error Handling Helper
// =========================================
function handleSupabaseError(error, context = '') {
  console.error(`[Supabase Error] ${context}:`, error);

  // Map common errors to user-friendly messages
  const errorMessages = {
    'auth/invalid-email': 'Email không hợp lệ',
    'auth/user-disabled': 'Tài khoản đã bị khóa',
    'auth/user-not-found': 'Không tìm thấy tài khoản',
    'auth/wrong-password': 'Mật khẩu không đúng',
    'auth/email-already-in-use': 'Email đã được sử dụng',
    'auth/weak-password': 'Mật khẩu quá yếu (tối thiểu 6 ký tự)',
    'auth/invalid-credential': 'Thông tin đăng nhập không chính xác',
    'auth/too-many-requests': 'Quá nhiều yêu cầu, vui lòng thử lại sau',
    'auth/network-request-failed': 'Lỗi kết nối mạng',
    'PGRST116': 'Không tìm thấy dữ liệu',
    '23505': 'Dữ liệu đã tồn tại (trùng khóa)',
    '23503': 'Dữ liệu tham chiếu không tồn tại',
    '42501': 'Không có quyền thực hiện thao tác này'
  };

  const code = error?.code || error?.error_code || '';
  return errorMessages[code] || error?.message || 'Đã có lỗi xảy ra';
}

// =========================================
// Initialize on Load
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  // Init Supabase client
  initSupabase();
});

// =========================================
// Export
// =========================================
window.MS_Supabase = {
  init: initSupabase,
  getClient: () => supabase,
  config: SUPABASE_CONFIG,
  subscribeAuthState,
  notifyAuthState,
  // Database (RPC-based)
  getProfile,
  upsertProfile,
  getUserDashboard,
  completePractice,
  getUserGamification,
  getChapterLessons,
  getChapterLevelQuestions,
  getUserLevelProgress,
  getMistakes,
  recordMistake,
  fixMistake,
  getBadges,
  getUserBadges,
  getLeaderboard,
  updateStreak,
  getChapters,
  // Realtime
  subscribeToTable,
  unsubscribeFromTable,
  unsubscribeAllRealtime,
  // Utils
  handleSupabaseError
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.MS_Supabase;
}