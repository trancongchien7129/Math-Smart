/* =========================================
   Math Smart - gamification.js
   Badges, Streaks, Achievements
   ========================================= */

const MS_Gamification = (function() {
  'use strict';

  // Badges Definition
  const BADGES = {
    // Chapter completion
    chapter_1_complete: { id: 'chapter_1_complete', name: 'Chinh phục Chương 1', icon: '📐', desc: 'Hoàn thành 100% Chương 1: Hàm số bậc hai', rarity: 'epic' },
    chapter_2_complete: { id: 'chapter_2_complete', name: 'Thần lượng giác', icon: '📐', desc: 'Hoàn thành 100% Chương 2: Lượng giác', rarity: 'epic' },
    chapter_3_complete: { id: 'chapter_3_complete', name: 'Bậc thầy mũ & Log', icon: '📈', desc: 'Hoàn thành 100% Chương 3: Hàm số mũ & Logarit', rarity: 'epic' },
    chapter_4_complete: { id: 'chapter_4_complete', name: 'Chuyên gia tổ hợp', icon: '🔢', desc: 'Hoàn thành 100% Chương 4: Tổ hợp & Xác suất', rarity: 'epic' },
    chapter_5_complete: { id: 'chapter_5_complete', name: 'Người khai phá giới hạn', icon: '∞', desc: 'Hoàn thành 100% Chương 5: Giới hạn', rarity: 'legendary' },
    chapter_6_complete: { id: 'chapter_6_complete', name: 'Nhà toán học đạo hàm', icon: '📊', desc: 'Hoàn thành 100% Chương 6: Đạo hàm', rarity: 'legendary' },

    // Streaks
    streak_3: { id: 'streak_3', name: 'Khởi động', icon: '🔥', desc: 'Học liên tục 3 ngày', rarity: 'common' },
    streak_7: { id: 'streak_7', name: 'Kiên trì', icon: '🔥', desc: 'Học liên tục 7 ngày', rarity: 'rare' },
    streak_14: { id: 'streak_14', name: 'Thói quen', icon: '🔥', desc: 'Học liên tục 14 ngày', rarity: 'epic' },
    streak_30: { id: 'streak_30', name: 'Chiến binh', icon: '🔥', desc: 'Học liên tục 30 ngày', rarity: 'legendary' },

    // Questions
    questions_10: { id: 'questions_10', name: 'Làm quen', icon: '✏️', desc: 'Trả lời 10 câu hỏi', rarity: 'common' },
    questions_50: { id: 'questions_50', name: 'Cầu thủ', icon: '✏️', desc: 'Trả lời 50 câu hỏi', rarity: 'rare' },
    questions_100: { id: 'questions_100', name: 'Chuyên gia', icon: '✏️', desc: 'Trả lời 100 câu hỏi', rarity: 'epic' },
    questions_500: { id: 'questions_500', name: 'Máy móc', icon: '🤖', desc: 'Trả lời 500 câu hỏi', rarity: 'legendary' },

    // Accuracy
    accuracy_80: { id: 'accuracy_80', name: 'Sniper', icon: '🎯', desc: 'Độ chính xác 80% trên 50 câu', rarity: 'rare' },
    accuracy_90: { id: 'accuracy_90', name: 'Perfect', icon: '💯', desc: 'Độ chính xác 90% trên 100 câu', rarity: 'epic' },

    // Mistakes
    mistake_learner: { id: 'mistake_learner', name: 'Học từ sai lầm', icon: '📝', desc: 'Ôn tập 10 lỗi sai', rarity: 'rare' },
    mistake_master: { id: 'mistake_master', name: 'Thầy giáo lỗi sai', icon: '📚', desc: 'Ôn tập 50 lỗi sai', rarity: 'epic' },

    // Special
    first_quiz: { id: 'first_quiz', name: 'Bước đầu', icon: '👶', desc: 'Hoàn thành bài quiz đầu tiên', rarity: 'common' },
    night_owl: { id: 'night_owl', name: 'Cú mèo', icon: '🦉', desc: 'Học sau 23h', rarity: 'rare' },
    early_bird: { id: 'early_bird', name: 'Sớm mai', icon: '🌅', desc: 'Học trước 6h sáng', rarity: 'rare' },
    weekend_warrior: { id: 'weekend_warrior', name: 'Cuối tuần hăng say', icon: '🏰', desc: 'Học cả thứ 7 và CN', rarity: 'rare' }
  };

  // State
  let state = {
    userId: null,
    profile: {
      streak: 0,
      longestStreak: 0,
      badges: [],
      stats: {
        totalQuestions: 0,
        correctQuestions: 0,
        totalQuizzes: 0,
        perfectLevels: 0,
        mistakesReviewed: 0,
        chaptersCompleted: 0
      }
    },
    pendingRewards: [],
    listeners: []
  };

  function removeLegacyXP(stats) {
    const cleaned = stats && typeof stats === 'object' && !Array.isArray(stats)
      ? { ...stats }
      : {};
    ['xp', 'totalXP', 'todayXP', 'xpEarned', 'xpAwarded', 'currentXP', 'xpToNextLevel'].forEach(key => {
      delete cleaned[key];
    });
    return cleaned;
  }

  // Initialize
  async function init() {
    await loadProfile();
    checkTimeBasedBadges();
  }

  // Load Profile
  async function loadProfile() {
    // Try Supabase first
    if (window.MS_Supabase?.client && window.MS_Auth?.isLoggedIn()) {
      try {
        const user = await window.MS_Supabase.getCurrentUser();
        if (user) {
          state.userId = user.id;
          const { data, error } = await window.MS_Supabase.client
            .from('user_gamification')
            .select('user_id, streak, longest_streak, badges, stats, last_active_date, updated_at')
            .eq('user_id', user.id)
            .single();

          if (!error && data) {
            state.profile = {
              ...state.profile,
              streak: data.streak || 0,
              longestStreak: data.longest_streak || 0,
              badges: Array.isArray(data.badges) ? data.badges : [],
              stats: { ...state.profile.stats, ...removeLegacyXP(data.stats) }
            };
            return;
          }
        }
      } catch (error) {
        console.error('Error loading gamification profile:', error);
      }
    }

    // Fallback to localStorage
    try {
      const saved = localStorage.getItem('mathsmart_gamification');
      if (saved) {
        const profile = JSON.parse(saved);
        state.profile = {
          ...state.profile,
          streak: Number(profile.streak) || 0,
          longestStreak: Number(profile.longestStreak) || 0,
          badges: Array.isArray(profile.badges) ? profile.badges : [],
          stats: { ...state.profile.stats, ...removeLegacyXP(profile.stats) }
        };
      }
    } catch (e) {}
  }

  // Save Profile
  async function saveProfile() {
    const profile = { ...state.profile, updated_at: new Date().toISOString() };

    // Supabase
    if (window.MS_Supabase?.client && state.userId) {
      try {
        await window.MS_Supabase.client
          .from('user_gamification')
          .upsert({ user_id: state.userId, ...profile }, { onConflict: 'user_id' });
      } catch (error) {
        console.error('Error saving gamification profile:', error);
      }
    }

    // LocalStorage
    try {
      localStorage.setItem('mathsmart_gamification', JSON.stringify(profile));
    } catch (e) {}
  }

  // ============ STREAK ============
  function updateStreak(streak) {
    state.profile.streak = streak;

    if (streak > state.profile.longestStreak) {
      state.profile.longestStreak = streak;
    }

    // Check streak badges
    checkStreakBadges(streak);

    saveProfile();
    notify('streak', { streak });
  }

  function getStreak() {
    return state.profile.streak;
  }

  function checkStreakBadges(streak) {
    const badgeMap = {
      3: 'streak_3',
      7: 'streak_7',
      14: 'streak_14',
      30: 'streak_30'
    };

    if (badgeMap[streak]) {
      awardBadge(badgeMap[streak]);
    }
  }

  // ============ BADGES ============
  function awardBadge(badgeId) {
    const badge = BADGES[badgeId];
    if (!badge) return false;

    // Check if already earned
    if (state.profile.badges.includes(badgeId)) return false;

    state.profile.badges.push(badgeId);
    state.pendingRewards.push({
      type: 'badge',
      badgeId,
      badge,
      timestamp: Date.now()
    });

    saveProfile();
    notify('badge', { badgeId, badge });

    return true;
  }

  function hasBadge(badgeId) {
    return state.profile.badges.includes(badgeId);
  }

  function getBadges() {
    return state.profile.badges.map(id => ({
      id,
      ...BADGES[id],
      earnedAt: null // Would need to store separately
    }));
  }

  function getAvailableBadges() {
    return Object.values(BADGES).filter(b => !state.profile.badges.includes(b.id));
  }

  // ============ STATS TRACKING ============
  function recordQuizResult(result) {
    state.profile.stats.totalQuizzes++;
    state.profile.stats.totalQuestions += result.totalQuestions;
    state.profile.stats.correctQuestions += result.correctCount;

    // First quiz
    if (state.profile.stats.totalQuizzes === 1) {
      awardBadge('first_quiz');
    }

    // Questions milestones
    checkQuestionMilestones();

    // Perfect level
    // Accuracy badges
    checkAccuracyBadges();

    saveProfile();
  }

  function checkQuestionMilestones() {
    const milestones = {
      10: 'questions_10',
      50: 'questions_50',
      100: 'questions_100',
      500: 'questions_500'
    };

    Object.entries(milestones).forEach(([count, badgeId]) => {
      if (state.profile.stats.totalQuestions >= count) {
        awardBadge(badgeId);
      }
    });
  }

  function checkAccuracyBadges() {
    const total = state.profile.stats.totalQuestions;
    const correct = state.profile.stats.correctQuestions;
    const accuracy = total > 0 ? (correct / total) * 100 : 0;

    if (total >= 50 && accuracy >= 80) {
      awardBadge('accuracy_80');
    }
    if (total >= 100 && accuracy >= 90) {
      awardBadge('accuracy_90');
    }
  }

  function recordMistakeReviewed() {
    state.profile.stats.mistakesReviewed++;

    if (state.profile.stats.mistakesReviewed >= 10) {
      awardBadge('mistake_learner');
    }
    if (state.profile.stats.mistakesReviewed >= 50) {
      awardBadge('mistake_master');
    }

    saveProfile();
  }

  function recordChapterCompleted(chapterId) {
    state.profile.stats.chaptersCompleted++;

    // Chapter-specific badges
    const chapterBadges = {
      'chapter-1': 'chapter_1_complete',
      'chapter-2': 'chapter_2_complete',
      'chapter-3': 'chapter_3_complete',
      'chapter-4': 'chapter_4_complete',
      'chapter-5': 'chapter_5_complete',
      'chapter-6': 'chapter_6_complete'
    };

    if (chapterBadges[chapterId]) {
      awardBadge(chapterBadges[chapterId]);
    }

    // All levels in chapter badge would need checking all 5 levels
    // This is handled in chapter completion check

    saveProfile();
  }

  // ============ TIME-BASED BADGES ============
  function checkTimeBasedBadges() {
    const hour = new Date().getHours();
    const day = new Date().getDay(); // 0 = Sunday, 6 = Saturday

    if (hour >= 23 || hour < 6) {
      awardBadge('night_owl');
    }
    if (hour >= 5 && hour < 7) {
      awardBadge('early_bird');
    }
    if (day === 0 || day === 6) {
      // Check if both weekend days - would need tracking
      // For now just award if weekend
      // awardBadge('weekend_warrior');
    }
  }

  // ============ PROFILE GETTERS ============
  function getProfile() {
    return { ...state.profile };
  }

  function getStats() {
    return { ...state.profile.stats };
  }

  // ============ NOTIFICATIONS ============
  function notify(event, data) {
    state.listeners.forEach(cb => {
      try {
        cb(event, data);
      } catch (e) {
        console.error('Gamification listener error:', e);
      }
    });
  }

  function on(event, callback) {
    state.listeners.push(callback);
    return () => {
      state.listeners = state.listeners.filter(cb => cb !== callback);
    };
  }

  function getPendingRewards() {
    const rewards = [...state.pendingRewards];
    state.pendingRewards = [];
    return rewards;
  }

  // ============ UTILITIES ============
  function getRarityColor(rarity) {
    const rootStyle = getComputedStyle(document.documentElement);
    return rootStyle.getPropertyValue(`--rarity-${rarity}`).trim()
      || rootStyle.getPropertyValue('--rarity-common').trim();
  }

  function getBadgeInfo(badgeId) {
    return BADGES[badgeId];
  }

  // ============ PUBLIC API ============
  return {
    init,
    // Streak
    updateStreak,
    getStreak,
    // Badges
    awardBadge,
    hasBadge,
    getBadges,
    getAvailableBadges,
    getBadgeInfo,
    getRarityColor,
    // Stats recording
    recordQuizResult,
    recordMistakeReviewed,
    recordChapterCompleted,
    // Profile
    getProfile,
    getStats,
    // Events
    on,
    getPendingRewards,
    // Save
    saveProfile
  };
})();

// Auto-init
document.addEventListener('DOMContentLoaded', () => {
  MS_Gamification.init();
});

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_Gamification;
}