/**
 * Math Smart - supabase.js
 * Supabase Client Configuration & Database Helpers
 */

// =========================================
// Supabase Configuration
// =========================================
// Lấy từ Supabase Dashboard → Project Settings → API
// URL: https://szhmogdzphmtztaoufup.supabase.co
// Publishable/anon key: Project Settings → API Keys
const SUPABASE_CONFIG = {
  url: 'https://szhmogdzphmtztaoufup.supabase.co',
  anonKey: 'sb_publishable_uRi9h6Qi7fu7UCM4Imq35Q_GIBfVyvg'
};

const AUTH_REMEMBER_KEY = 'mathsmart:v1:auth:remember';
const authStorage = {
  getItem(key) {
    return sessionStorage.getItem(key) || localStorage.getItem(key);
  },
  setItem(key, value) {
    if (localStorage.getItem(AUTH_REMEMBER_KEY) === 'true') {
      localStorage.setItem(key, value);
      sessionStorage.removeItem(key);
    } else {
      sessionStorage.setItem(key, value);
      localStorage.removeItem(key);
    }
  },
  removeItem(key) {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  }
};

function setRememberSession(remember) {
  localStorage.setItem(AUTH_REMEMBER_KEY, String(remember));
}

function getRememberSession() {
  return localStorage.getItem(AUTH_REMEMBER_KEY) === 'true';
}

const isSupabaseConfigured = !SUPABASE_CONFIG.url.includes('YOUR_PROJECT_ID')
  && !SUPABASE_CONFIG.anonKey.includes('YOUR_ANON_KEY');

if (!isSupabaseConfigured) {
  console.warn('[Supabase] Chưa cấu hình Supabase URL và publishable/anon key. Vui lòng cập nhật file js/supabase.js');
}

// =========================================
// Initialize Supabase Client
// =========================================
let supabaseClient = null;

function initSupabase() {
  if (!isSupabaseConfigured) return null;

  if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
    supabaseClient = window.supabase.createClient(
      SUPABASE_CONFIG.url,
      SUPABASE_CONFIG.anonKey,
      {
        auth: {
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: true,
          flowType: 'pkce',
          storage: authStorage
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
    if (window.MS_APP) {
      window.MS_APP.config.supabaseUrl = SUPABASE_CONFIG.url;
      window.MS_APP.config.supabaseAnonKey = SUPABASE_CONFIG.anonKey;
      window.MS_APP.supabase = supabaseClient;
    }

    console.log('[Supabase] Client initialized');
    return supabaseClient;
  }

  console.error('[Supabase] @supabase/supabase-js not loaded. Check CDN script.');
  return null;
}

async function waitForSupabase() {
  if (supabaseClient) return supabaseClient;
  if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
    return initSupabase();
  }

  if (!window.MS_SupabaseSDKReady) return null;
  const sdkLoaded = await window.MS_SupabaseSDKReady;
  if (!sdkLoaded) throw new Error('[Supabase] Could not load the client library.');

  if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
    return initSupabase();
  }
  throw new Error('[Supabase] Client library loaded without createClient.');
}

// =========================================
// Auth State Management
// =========================================
let authStateListeners = [];

function subscribeAuthState(callback) {
  authStateListeners.push(callback);

  // Get initial session
  if (supabaseClient) {
    supabaseClient.auth.getSession().then(({ data: { session } }) => {
      callback(session);
    });

    // Listen for changes
    supabaseClient.auth.onAuthStateChange((event, session) => {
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
  if (!supabaseClient) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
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
  if (!supabaseClient) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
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
  if (!supabaseClient) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
    .rpc('get_user_dashboard', { p_user_id: userId });

  return { data, error };
}

/**
 * Complete practice atomically via RPC
 * Handles: quiz result + level progress + streak + badges
 */
// Local content uses zero-padded IDs; the existing Supabase seed uses legacy IDs.
function toDatabaseChapterId(chapterId) {
  const match = /^chapter_(\d+)$/.exec(chapterId || '');
  return match ? `chapter-${Number(match[1])}` : chapterId;
}

function toAppChapterId(chapterId) {
  const match = /^chapter-(\d+)$/.exec(chapterId || '');
  return match ? `chapter_${String(Number(match[1])).padStart(2, '0')}` : chapterId;
}

async function completePractice(practiceData) {
  if (!supabaseClient) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
    .rpc('complete_practice', {
      p_user_id: practiceData.userId,
      p_chapter_id: toDatabaseChapterId(practiceData.chapterId),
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
 * Get user gamification profile (Streak, Badges)
 */
async function getUserGamification(userId) {
  if (!supabaseClient) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
    .from('user_gamification')
    .select('*')
    .eq('user_id', userId)
    .single();

  return { data, error };
}

/**
 * Get user level progress for a chapter
 */
async function getUserLevelProgress(userId, chapterId) {
  if (!supabaseClient) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
    .from('user_level_progress')
    .select('*')
    .eq('user_id', userId)
    .eq('chapter_id', toDatabaseChapterId(chapterId))
    .order('level');

  return { data: data || [], error };
}

/**
 * Get mistakes (sổ tay lỗi sai)
 */
async function getMistakes(userId, options = {}) {
  if (!supabaseClient) return { data: [], error: { message: 'Supabase not initialized' } };

  let query = supabaseClient
    .from('mistakes')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (options.chapterId) query = query.eq('chapter_id', toDatabaseChapterId(options.chapterId));
  if (options.level) query = query.eq('level', options.level);
  if (options.resolved !== undefined) query = query.eq('resolved', options.resolved);
  if (options.limit) query = query.limit(options.limit);

  const { data, error } = await query;
  return {
    data: (data || []).map(mistake => ({
      ...mistake,
      chapter_id: toAppChapterId(mistake.chapter_id)
    })),
    error
  };
}

/**
 * Record mistake
 */
async function recordMistake(mistakeData) {
  if (!supabaseClient) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
    .from('mistakes')
    .insert({
      user_id: mistakeData.userId,
      chapter_id: toDatabaseChapterId(mistakeData.chapterId),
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
 * Persist incorrect answers and resolve previously recorded questions answered correctly.
 */
async function recordQuizMistakes(result) {
  if (!supabaseClient) return { data: null, error: { message: 'Supabase not initialized' } };

  const current = await getCurrentSessionUser();
  if (current.error) return { data: null, error: current.error };
  if (!current.user) return { data: null, error: { message: 'Authentication required' } };

  const wrongAnswers = result.answers
    .filter(answer => !answer.isCorrect && answer.userAnswer !== null && answer.userAnswer !== undefined)
    .map(answer => ({
      question_id: answer.questionId,
      question_content: answer.questionContent,
      topic: answer.topic || null,
      difficulty: answer.difficulty || 'medium',
      options: answer.options || [],
      user_answer: answer.userAnswer,
      correct_answer: answer.correctAnswer,
      explanation: answer.explanation || '',
      tags: answer.tags || []
    }));
  const correctQuestionIds = result.answers
    .filter(answer => answer.isCorrect)
    .map(answer => answer.questionId);

  if (wrongAnswers.length === 0 && correctQuestionIds.length === 0) {
    return { data: null, error: null };
  }

  const { data, error } = await supabaseClient.rpc('record_quiz_mistakes', {
    p_chapter_id: toDatabaseChapterId(result.chapterId),
    p_level: result.level,
    p_wrong_answers: wrongAnswers,
    p_correct_question_ids: correctQuestionIds
  });

  return { data, error };
}

/**
 * Mark mistake as fixed
 */
async function fixMistake(mistakeId) {
  if (!supabaseClient) return { data: null, error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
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
  if (!supabaseClient) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
    .from('badges')
    .select('*')
    .eq('is_active', true)
    .order('name');

  return { data: data || [], error };
}

/**
 * Get user badges
 */
async function getUserBadges(userId) {
  if (!supabaseClient) return { data: [], error: { message: 'Supabase not initialized' } };

  const { data, error } = await supabaseClient
    .from('user_badges')
    .select('*, badges(*)')
    .eq('user_id', userId)
    .order('earned_at', { ascending: false });

  return { data: data || [], error };
}

/**
 * Update streak
 */
async function updateStreak() {
  const client = await waitForSupabase();
  if (!client) return { data: null, error: null };

  const { data: sessionData, error: sessionError } = await client.auth.getSession();
  if (sessionError) return { data: null, error: sessionError };

  const userId = sessionData.session?.user?.id;
  if (!userId) return { data: null, error: null };

  const { data, error } = await client
    .rpc('update_user_streak', { p_user_id: userId });

  return { data, error };
}

async function recordLearningActivity() {
  try {
    const { data, error } = await updateStreak();
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('[Streak] Failed to synchronize learning activity:', error);
    return null;
  }
}

async function getCurrentSessionUser() {
  if (!supabaseClient) return { user: null, progress: null, error: null };

  const { data: userData, error: userError } = await supabaseClient.auth.getSession();
  if (userError) return { user: null, progress: null, error: userError };
  return {
    user: userData.session?.user || null,
    progress: null,
    error: null
  };
}

/**
 * Load the signed-in user's learning progress snapshot.
 */
async function getUserLearningProgress() {
  const sessionUser = await getCurrentSessionUser();
  if (sessionUser.error || !sessionUser.user) return sessionUser;

  const { data, error } = await supabaseClient
    .from('user_learning_progress')
    .select('progress')
    .eq('user_id', sessionUser.user.id)
    .maybeSingle();

  return {
    user: sessionUser.user,
    progress: data?.progress || null,
    error
  };
}

async function saveUserLearningProgress(user, progress) {
  const { data, error } = await supabaseClient
    .from('user_learning_progress')
    .upsert({
      user_id: user.id,
      progress,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' })
    .select('progress')
    .single();

  return { user, progress: data?.progress || null, error };
}

/**
 * Update selected parts of the signed-in user's learning progress.
 */
async function updateUserLearningProgress(updates, expectedUserId = null) {
  const current = await getUserLearningProgress();
  if (current.error) return { ...current, error: current.error };
  if (!current.user) {
    return { ...current, error: { message: 'No authenticated user' } };
  }
  if (expectedUserId && current.user.id !== expectedUserId) {
    return { ...current, error: { message: 'Authenticated user changed' } };
  }

  const progress = { ...(current.progress || {}), ...updates };
  ['lessons', 'levels'].forEach(key => {
    if (updates[key] && typeof updates[key] === 'object' && !Array.isArray(updates[key])) {
      progress[key] = { ...(current.progress?.[key] || {}), ...updates[key] };
    }
  });

  return saveUserLearningProgress(current.user, progress);
}

async function completeLesson(lessonId, expectedUserId = null) {
  const current = await getCurrentSessionUser();
  if (current.error || !current.user) {
    return { ...current, data: null, error: current.error || { message: 'No authenticated user' } };
  }
  if (expectedUserId && current.user.id !== expectedUserId) {
    return { user: current.user, data: null, error: { message: 'Authenticated user changed' } };
  }

  const { data, error } = await supabaseClient.rpc('complete_lesson', {
    p_user_id: current.user.id,
    p_lesson_id: lessonId
  });

  return { user: current.user, data, error };
}

async function recordUserQuizResult(result) {
  const current = await getUserLearningProgress();
  if (current.error || !current.user) return current;

  const previous = current.progress || {};
  const quizResult = {
    chapterId: result.chapterId,
    level: result.level,
    score: result.score,
    correctCount: result.correctCount,
    totalQuestions: result.totalQuestions,
    timeSpent: result.timeSpent,
    passed: result.passed,
    completedAt: new Date().toISOString()
  };
  const savedQuizResults = Array.isArray(previous.quizResults) ? previous.quizResults : [];
  const quizResults = [...savedQuizResults, quizResult].slice(-100);
  const levelKey = `${result.chapterId}-${result.level}`;
  const oldLevel = previous.levels?.[levelKey] || {};
  const bestCorrect = Math.max(oldLevel.completed || 0, result.correctCount);
  const bestMastery = Math.max(
    oldLevel.mastery || 0,
    result.totalQuestions
      ? Math.round((result.correctCount / result.totalQuestions) * 100)
      : 0
  );
  const levels = {
    [levelKey]: {
      ...oldLevel,
      completed: bestCorrect,
      total: Math.max(oldLevel.total || 0, result.totalQuestions),
      bestScore: Math.max(oldLevel.bestScore || 0, result.score),
      attempts: (oldLevel.attempts || 0) + 1,
      mastery: bestMastery,
      lastAttempt: quizResult.completedAt
    }
  };
  const progress = {
    ...previous,
    quizResults,
    levels: { ...(previous.levels || {}), ...levels }
  };

  return saveUserLearningProgress(current.user, progress);
}

// =========================================
// Real-time Subscriptions
// =========================================
const realtimeChannels = new Map();

function subscribeToTable(table, filter, callback) {
  if (!supabaseClient) return () => {};

  const channelName = `${table}_${JSON.stringify(filter)}`;
  if (realtimeChannels.has(channelName)) {
    return () => unsubscribeFromTable(channelName);
  }

  const channel = supabaseClient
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
    supabaseClient.removeChannel(channel);
    realtimeChannels.delete(channelName);
  }
}

function unsubscribeAllRealtime() {
  realtimeChannels.forEach((channel, name) => {
    supabaseClient.removeChannel(channel);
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
    'invalid_credentials': 'Email hoặc mật khẩu không chính xác',
    'email_not_confirmed': 'Vui lòng xác thực email trước khi đăng nhập',
    'user_already_exists': 'Email đã được sử dụng',
    'weak_password': 'Mật khẩu chưa đủ an toàn',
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
  if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
    initSupabase();
  }
});

// =========================================
// Export
// =========================================
window.MS_Supabase = {
  init: initSupabase,
  ready: waitForSupabase,
  getClient: () => supabaseClient,
  isConfigured: isSupabaseConfigured,
  config: SUPABASE_CONFIG,
  setRememberSession,
  getRememberSession,
  subscribeAuthState,
  notifyAuthState,
  // Database (RPC-based)
  getProfile,
  upsertProfile,
  getUserDashboard,
  completePractice,
  getUserGamification,
  getUserLevelProgress,
  getMistakes,
  recordMistake,
  recordQuizMistakes,
  fixMistake,
  getBadges,
  getUserBadges,
  updateStreak,
  recordLearningActivity,
  getUserLearningProgress,
  getCurrentSessionUser,
  updateUserLearningProgress,
  completeLesson,
  recordUserQuizResult,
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