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
// Database Helper Functions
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
 * Get user stats (XP, Level, Streak)
 */
async function getUserStats(userId) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('user_stats')
    .select('*')
    .eq('user_id', userId)
    .single();

  return { data, error };
}

/**
 * Get learning progress for all chapters
 */
async function getLearningProgress(userId) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('learning_progress')
    .select('*')
    .eq('user_id', userId)
    .eq('course_id', window.MS_APP.config.courseId)
    .order('chapter_id');

  return { data: data || [], error };
}

/**
 * Get learning progress for specific chapter
 */
async function getChapterProgress(userId, chapterId) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('learning_progress')
    .select('*')
    .eq('user_id', userId)
    .eq('course_id', window.MS_APP.config.courseId)
    .eq('chapter_id', chapterId)
    .single();

  return { data, error };
}

/**
 * Update chapter progress (unlock level, complete lessons)
 */
async function updateChapterProgress(userId, chapterId, updates) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('learning_progress')
    .upsert({
      user_id: userId,
      course_id: window.MS_APP.config.courseId,
      chapter_id: chapterId,
      ...updates,
      updated_at: new Date().toISOString()
    })
    .select()
    .single();

  return { data, error };
}

/**
 * Record quiz attempt (via RPC)
 */
async function recordQuizAttempt(attemptData) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  // Sử dụng RPC function để đảm bảo bảo mật
  const { data, error } = await supabase
    .rpc('complete_quiz_attempt', {
      p_user_id: attemptData.user_id,
      p_chapter_id: attemptData.chapter_id,
      p_level: attemptData.level,
      p_topic: attemptData.topic,
      p_total_questions: attemptData.total_questions,
      p_correct_answers: attemptData.correct_answers,
      p_earned_xp: attemptData.earned_xp,
      p_answers: attemptData.answers // JSON array of { question_id, selected_answer, is_correct }
    });

  return { data, error };
}

/**
 * Get quiz attempts history
 */
async function getQuizAttempts(userId, options = {}) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  let query = supabase
    .from('quiz_attempts')
    .select('*')
    .eq('user_id', userId)
    .order('completed_at', { ascending: false });

  if (options.chapterId) {
    query = query.eq('chapter_id', options.chapterId);
  }
  if (options.level) {
    query = query.eq('level', options.level);
  }
  if (options.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;
  return { data: data || [], error };
}

/**
 * Get quiz attempt answers
 */
async function getQuizAttemptAnswers(attemptId) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('quiz_attempt_answers')
    .select('*')
    .eq('attempt_id', attemptId);

  return { data: data || [], error };
}

/**
 * Get mistakes (sổ tay lỗi sai)
 */
async function getMistakes(userId, options = {}) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  let query = supabase
    .from('mistakes')
    .select('*')
    .eq('user_id', userId)
    .order('first_wrong_at', { ascending: false });

  if (options.fixed !== undefined) {
    query = query.eq('is_fixed', options.fixed);
  }
  if (options.topic) {
    query = query.eq('topic', options.topic);
  }
  if (options.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;
  return { data: data || [], error };
}

/**
 * Add or update mistake
 */
async function upsertMistake(mistakeData) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('mistakes')
    .upsert({
      ...mistakeData,
      first_wrong_at: mistakeData.first_wrong_at || new Date().toISOString()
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
      is_fixed: true,
      fixed_at: new Date().toISOString()
    })
    .eq('id', mistakeId)
    .select()
    .single();

  return { data, error };
}

/**
 * Get all achievements (public)
 */
async function getAchievements() {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('achievements')
    .select('*')
    .order('xp_reward');

  return { data: data || [], error };
}

/**
 * Get user achievements
 */
async function getUserAchievements(userId) {
  if (!supabase) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .from('user_achievements')
    .select('*, achievements(*)')
    .eq('user_id', userId)
    .order('earned_at', { ascending: false });

  return { data: data || [], error };
}

/**
 * Check and award achievements (via RPC)
 */
async function checkAchievements(userId) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .rpc('check_and_award_achievements', { p_user_id: userId });

  return { data, error };
}

/**
 * Get capability map (bản đồ năng lực)
 */
async function getCapabilityMap(userId, chapterId = null) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  // Sử dụng RPC để tính toán phía server
  const { data, error } = await supabase
    .rpc('get_capability_map', {
      p_user_id: userId,
      p_chapter_id: chapterId
    });

  return { data, error };
}

/**
 * Update streak (via RPC)
 */
async function updateStreak(userId) {
  if (!supabase) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabase
    .rpc('update_streak', { p_user_id: userId });

  return { data, error };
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
  // Database
  getProfile,
  upsertProfile,
  getUserStats,
  getLearningProgress,
  getChapterProgress,
  updateChapterProgress,
  recordQuizAttempt,
  getQuizAttempts,
  getQuizAttemptAnswers,
  getMistakes,
  upsertMistake,
  fixMistake,
  getAchievements,
  getUserAchievements,
  checkAchievements,
  getCapabilityMap,
  updateStreak,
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