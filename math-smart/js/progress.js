/* =========================================
   Math Smart - progress.js
   Progress tracking & analytics
   ========================================= */

const MS_Progress = (function() {
  'use strict';

  // Local storage keys
  const STORAGE_KEYS = {
    PROGRESS: 'mathsmart_progress',
    SESSION: 'mathsmart_session',
    SETTINGS: 'mathsmart_settings'
  };

  // In-memory state
  let state = {
    currentSession: null,
    progress: null,
    settings: null
  };

  // Initialize
  function init() {
    loadFromStorage();
    startSession();
    bindEvents();
  }

  // Load from localStorage
  function loadFromStorage() {
    try {
      const progress = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      state.progress = progress ? sanitizeProgress(JSON.parse(progress)) : getDefaultProgress();

      const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      state.settings = settings ? JSON.parse(settings) : getDefaultSettings();
    } catch (error) {
      console.error('Error loading progress:', error);
      state.progress = getDefaultProgress();
      state.settings = getDefaultSettings();
    }
  }

  function sanitizeProgress(progress) {
    if (!progress || typeof progress !== 'object' || Array.isArray(progress)) {
      throw new TypeError('Saved progress must be an object.');
    }

    const cleaned = { ...getDefaultProgress(), ...progress };
    const savedStats = progress.stats && typeof progress.stats === 'object' && !Array.isArray(progress.stats)
      ? progress.stats
      : {};
    cleaned.stats = { ...getDefaultProgress().stats, ...savedStats };
    ['xp', 'totalXP', 'todayXP', 'xpEarned', 'xpAwarded', 'currentXP', 'xpToNextLevel'].forEach(key => {
      delete cleaned.stats[key];
    });

    cleaned.lessons = Object.fromEntries(Object.entries(cleaned.lessons || {}).map(([lessonId, lesson]) => {
      if (!lesson || typeof lesson !== 'object' || Array.isArray(lesson)) {
        return [lessonId, lesson];
      }

      const sanitized = { ...lesson };
      delete sanitized.xpAwarded;
      return [lessonId, sanitized];
    }));
    Object.values(cleaned.chapters || {}).forEach(chapter => {
      if (chapter && typeof chapter === 'object') delete chapter.xpEarned;
    });
    Object.values(cleaned.levels || {}).forEach(level => {
      if (level && typeof level === 'object') delete level.xpEarned;
    });
    cleaned.quizHistory = Array.isArray(cleaned.quizHistory)
      ? cleaned.quizHistory.map(result => {
        const sanitized = { ...result };
        delete sanitized.xpEarned;
        return sanitized;
      })
      : [];
    return cleaned;
  }

  // Default progress structure
  function getDefaultProgress() {
    return {
      chapters: {},
      lessons: {},
      levels: {},
      quizHistory: [],
      mistakes: [],
      stats: {
        totalQuestions: 0,
        correctQuestions: 0,
        totalTime: 0,
        streak: 0,
        longestStreak: 0,
        lastActiveDate: null
      }
    };
  }

  // Default settings
  function getDefaultSettings() {
    return {
      theme: 'dark',
      animations: true,
      sound: false,
      autoAdvance: false,
      showTimer: true,
      language: 'vi'
    };
  }

  // Save to localStorage
  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(state.progress));
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  }

  // Start Session
  function startSession() {
    state.currentSession = {
      id: generateId(),
      startTime: Date.now(),
      questionsAnswered: 0,
      correctAnswers: 0,
      chaptersVisited: new Set(),
      levelsPlayed: new Set()
    };

    // Save session
    try {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify({
        id: state.currentSession.id,
        startTime: state.currentSession.startTime
      }));
    } catch (e) {}

    // Check streak
    checkStreak();
  }

  // Check & Update Streak
  function checkStreak() {
    const today = new Date().toDateString();
    const lastActive = state.progress.stats.lastActiveDate;

    if (lastActive) {
      const lastDate = new Date(lastActive).toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();

      if (lastDate === yesterday) {
        // Continue streak
        state.progress.stats.streak++;
      } else if (lastDate !== today) {
        // Streak broken
        state.progress.stats.streak = 1;
      }
      // If lastDate === today, streak unchanged
    } else {
      // First time
      state.progress.stats.streak = 1;
    }

    // Update longest streak
    if (state.progress.stats.streak > state.progress.stats.longestStreak) {
      state.progress.stats.longestStreak = state.progress.stats.streak;
    }

    state.progress.stats.lastActiveDate = new Date().toISOString();
    saveToStorage();
  }

  // End Session
  function endSession() {
    if (state.currentSession) {
      state.currentSession.endTime = Date.now();
      state.currentSession.duration = state.currentSession.endTime - state.currentSession.startTime;
      // Could send to analytics
    }
  }

  // ============ CHAPTER PROGRESS ============
  function getChapterProgress(chapterId) {
    return state.progress.chapters[chapterId] || {
      lessonsCompleted: 0,
      totalLessons: 0,
      mastery: 0,
    };
  }

  function updateChapterProgress(chapterId, updates) {
    const current = getChapterProgress(chapterId);
    state.progress.chapters[chapterId] = { ...current, ...updates };
    saveToStorage();
  }

  function markLessonCompleted(chapterId, lessonId) {
    const lessonKey = `${chapterId}-${lessonId}`;

    if (!state.progress.lessons[lessonKey]?.completed) {
      state.progress.lessons[lessonKey] = {
        completed: true,
        completedAt: new Date().toISOString(),
        chapterId,
        lessonId
      };

      // Update chapter progress
      const chapterProgress = getChapterProgress(chapterId);
      chapterProgress.lessonsCompleted++;
      updateChapterProgress(chapterId, chapterProgress);

      return true; // Newly completed
    }
    return false; // Already completed
  }

  // ============ LEVEL PROGRESS ============
  function getLevelProgress(chapterId, level) {
    const key = `${chapterId}-${level}`;
    return state.progress.levels[key] || {
      completed: 0,
      total: 0,
      bestScore: 0,
      attempts: 0,
      mastery: 0
    };
  }

  function updateLevelProgress(chapterId, level, updates) {
    const key = `${chapterId}-${level}`;
    const current = getLevelProgress(chapterId, level);
    state.progress.levels[key] = { ...current, ...updates };
    saveToStorage();
  }

  function recordLevelAttempt(chapterId, level, result) {
    const key = `${chapterId}-${level}`;
    const current = getLevelProgress(chapterId, level);

    current.attempts++;
    current.completed = Math.max(current.completed, result.correct);
    current.bestScore = Math.max(current.bestScore, result.score);
    current.mastery = Math.round((current.completed / current.total) * 100) || 0;
    current.lastAttempt = new Date().toISOString();

    state.progress.levels[key] = current;

    const chapterProgress = getChapterProgress(chapterId);
    updateChapterProgress(chapterId, chapterProgress);

    // Update stats
    state.progress.stats.totalQuestions += result.total;
    state.progress.stats.correctQuestions += result.correct;
    state.progress.stats.totalTime += result.timeSpent;

    // Session stats
    if (state.currentSession) {
      state.currentSession.questionsAnswered += result.total;
      state.currentSession.correctAnswers += result.correct;
      state.currentSession.chaptersVisited.add(chapterId);
      state.currentSession.levelsPlayed.add(level);
    }

    saveToStorage();
  }

  // ============ QUIZ HISTORY ============
  function addQuizResult(result) {
    state.progress.quizHistory.unshift({
      ...result,
      id: generateId(),
      timestamp: new Date().toISOString()
    });

    // Keep only last 100
    if (state.progress.quizHistory.length > 100) {
      state.progress.quizHistory = state.progress.quizHistory.slice(0, 100);
    }

    saveToStorage();
  }

  function getQuizHistory(filters = {}) {
    let history = [...state.progress.quizHistory];

    if (filters.chapterId) {
      history = history.filter(r => r.chapterId === filters.chapterId);
    }
    if (filters.level) {
      history = history.filter(r => r.level === filters.level);
    }
    if (filters.limit) {
      history = history.slice(0, filters.limit);
    }

    return history;
  }

  // ============ MISTAKES ============
  function addMistake(mistake) {
    state.progress.mistakes.unshift({
      ...mistake,
      id: generateId(),
      createdAt: new Date().toISOString(),
      resolved: false
    });

    // Keep only last 200
    if (state.progress.mistakes.length > 200) {
      state.progress.mistakes = state.progress.mistakes.slice(0, 200);
    }

    saveToStorage();
  }

  function getMistakes(filters = {}) {
    let mistakes = [...state.progress.mistakes];

    if (filters.chapterId) {
      mistakes = mistakes.filter(m => m.chapterId === filters.chapterId);
    }
    if (filters.level) {
      mistakes = mistakes.filter(m => m.level === filters.level);
    }
    if (filters.resolved !== undefined) {
      mistakes = mistakes.filter(m => m.resolved === filters.resolved);
    }
    if (filters.limit) {
      mistakes = mistakes.slice(0, filters.limit);
    }

    return mistakes;
  }

  function markMistakeResolved(mistakeId) {
    const mistake = state.progress.mistakes.find(m => m.id === mistakeId);
    if (mistake && !mistake.resolved) {
      mistake.resolved = true;
      mistake.reviewedAt = new Date().toISOString();
      saveToStorage();
      return true;
    }
    return false;
  }

  // ============ OVERALL STATS ============
  function getOverallStats() {
    const stats = { ...state.progress.stats };

    // Compute derived stats
    stats.accuracy = stats.totalQuestions > 0
      ? Math.round((stats.correctQuestions / stats.totalQuestions) * 100)
      : 0;
    stats.avgTimePerQuestion = stats.totalQuestions > 0
      ? Math.round(stats.totalTime / stats.totalQuestions)
      : 0;

    // Chapter mastery average
    const chapters = Object.values(state.progress.chapters);
    if (chapters.length > 0) {
      stats.avgMastery = Math.round(
        chapters.reduce((sum, c) => sum + (c.mastery || 0), 0) / chapters.length
      );
    }

    return stats;
  }

  function getChapterMastery(chapterId) {
    const progress = getChapterProgress(chapterId);
    return progress.mastery || 0;
  }

  function getLevelMastery(chapterId, level) {
    const progress = getLevelProgress(chapterId, level);
    return progress.mastery || 0;
  }

  // ============ SETTINGS ============
  function getSettings() {
    return { ...state.settings };
  }

  function updateSettings(updates) {
    state.settings = { ...state.settings, ...updates };
    saveToStorage();
    applySettings();
  }

  function applySettings() {
    // Theme
    if (state.settings.theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    // Animations
    if (!state.settings.animations) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  }

  // ============ EXPORT/IMPORT ============
  function exportProgress() {
    const data = {
      version: '1.0',
      exportDate: new Date().toISOString(),
      progress: state.progress,
      settings: state.settings
    };
    return JSON.stringify(data, null, 2);
  }

  function importProgress(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (data.progress) {
        state.progress = sanitizeProgress(data.progress);
      }
      if (data.settings) {
        state.settings = { ...getDefaultSettings(), ...data.settings };
      }
      saveToStorage();
      applySettings();
      return true;
    } catch (error) {
      console.error('Import error:', error);
      return false;
    }
  }

  function resetProgress(confirm = false) {
    if (confirm || window.confirm('Bạn có chắc muốn xóa tất cả tiến độ? Hành động này không thể hoàn tác.')) {
      state.progress = getDefaultProgress();
      state.settings = getDefaultSettings();
      saveToStorage();
      applySettings();
      startSession();
      return true;
    }
    return false;
  }

  // ============ UTILITIES ============
  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
  }

  function bindEvents() {
    // Save on page unload
    window.addEventListener('beforeunload', () => {
      endSession();
      saveToStorage();
    });

    // Auto-save every 30 seconds
    setInterval(() => {
      saveToStorage();
    }, 30000);

    // Apply settings on init
    applySettings();
  }

  // ============ PUBLIC API ============
  return {
    init,
    // Chapter
    getChapterProgress,
    updateChapterProgress,
    markLessonCompleted,
    // Level
    getLevelProgress,
    updateLevelProgress,
    recordLevelAttempt,
    // Quiz
    addQuizResult,
    getQuizHistory,
    // Mistakes
    addMistake,
    getMistakes,
    markMistakeResolved,
    // Stats
    getOverallStats,
    getChapterMastery,
    getLevelMastery,
    // Settings
    getSettings,
    updateSettings,
    // Import/Export
    exportProgress,
    importProgress,
    resetProgress,
    // Session
    startSession,
    endSession,
    // State access
    _state: state
  };
})();

// Auto-init
document.addEventListener('DOMContentLoaded', () => {
  MS_Progress.init();
});

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_Progress;
}