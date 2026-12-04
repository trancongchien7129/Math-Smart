/* =========================================
   Math Smart - database.js
   Database helpers & Supabase integration
   ========================================= */

const MS_Database = (function() {
  'use strict';

  // Cache for frequently accessed data
  const cache = {
    chapters: null,
    lessons: null,
    questions: null,
    userProgress: null,
    lastFetch: 0
  };

  const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

  // ============ CHAPTERS ============
  async function getChapters() {
    if (cache.chapters && Date.now() - cache.lastFetch < CACHE_TTL) {
      return cache.chapters;
    }

    if (window.MS_Supabase?.client) {
      try {
        const { data, error } = await window.MS_Supabase.client
          .from('chapters')
          .select('*')
          .order('number');

        if (error) throw error;
        cache.chapters = data || [];
        cache.lastFetch = Date.now();
        return cache.chapters;
      } catch (error) {
        console.error('Error fetching chapters:', error);
      }
    }

    // Fallback to local data
    return window.MS_Chapters?.getAll() || [];
  }

  async function getChapter(chapterId) {
    const chapters = await getChapters();
    return chapters.find(c => c.id === chapterId);
  }

  // ============ LESSONS ============
  async function getLessons(chapterId = null) {
    if (cache.lessons && Date.now() - cache.lastFetch < CACHE_TTL && !chapterId) {
      return cache.lessons;
    }

    if (window.MS_Supabase?.client) {
      try {
        let query = window.MS_Supabase.client.from('lessons').select('*').order('chapter_id, number');
        if (chapterId) query = query.eq('chapter_id', chapterId);

        const { data, error } = await query;
        if (error) throw error;

        const lessons = (data || []).map(formatLesson);
        if (!chapterId) {
          cache.lessons = lessons;
          cache.lastFetch = Date.now();
        }
        return lessons;
      } catch (error) {
        console.error('Error fetching lessons:', error);
      }
    }

    // Fallback
    const allLessons = window.MS_Lessons?.getAll() || [];
    return chapterId ? allLessons.filter(l => l.chapterId === chapterId) : allLessons;
  }

  async function getLesson(lessonId) {
    const lessons = await getLessons();
    return lessons.find(l => l.id === lessonId);
  }

  function formatLesson(dbLesson) {
    return {
      id: dbLesson.id,
      chapterId: dbLesson.chapter_id,
      number: dbLesson.number,
      title: dbLesson.title,
      summary: dbLesson.summary,
      formulas: dbLesson.formulas || [],
      examples: dbLesson.examples || [],
      content: dbLesson.content,
      estimatedTime: dbLesson.estimated_time,
      xpReward: dbLesson.xp_reward
    };
  }

  // ============ QUESTIONS ============
  async function getQuestions(filters = {}) {
    if (cache.questions && Date.now() - cache.lastFetch < CACHE_TTL && Object.keys(filters).length === 0) {
      return cache.questions;
    }

    if (window.MS_Supabase?.client) {
      try {
        let query = window.MS_Supabase.client.from('questions').select('*');

        if (filters.chapterId) query = query.eq('chapter_id', filters.chapterId);
        if (filters.level) query = query.eq('level', filters.level);
        if (filters.limit) query = query.limit(filters.limit);

        const { data, error } = await query;
        if (error) throw error;

        const questions = (data || []).map(formatQuestion);
        if (Object.keys(filters).length === 0) {
          cache.questions = questions;
          cache.lastFetch = Date.now();
        }
        return questions;
      } catch (error) {
        console.error('Error fetching questions:', error);
      }
    }

    // Fallback
    const allQuestions = window.MS_Questions?.getAll() || [];
    let filtered = allQuestions;
    if (filters.chapterId) filtered = filtered.filter(q => q.chapterId === filters.chapterId);
    if (filters.level) filtered = filtered.filter(q => q.level === filters.level);
    if (filters.limit) filtered = filtered.slice(0, filters.limit);
    return filtered;
  }

  function formatQuestion(dbQuestion) {
    return {
      id: dbQuestion.id,
      chapterId: dbQuestion.chapter_id,
      level: dbQuestion.level,
      content: dbQuestion.content,
      options: dbQuestion.options,
      correctAnswer: dbQuestion.correct_answer,
      explanation: dbQuestion.explanation,
      tags: dbQuestion.tags || [],
      difficulty: dbQuestion.difficulty,
      estimatedTime: dbQuestion.estimated_time,
      xpReward: dbQuestion.xp_reward
    };
  }

  // ============ USER PROGRESS ============
  async function getUserProgress(userId = null) {
    if (!window.MS_Supabase?.client) return null;

    try {
      const user = userId || (await window.MS_Supabase.getCurrentUser());
      if (!user) return null;

      // Get lesson progress
      const { data: lessonProgress, error: lpError } = await window.MS_Supabase.client
        .from('user_lesson_progress')
        .select('*')
        .eq('user_id', user.id);

      if (lpError) throw lpError;

      // Get level progress
      const { data: levelProgress, error: levError } = await window.MS_Supabase.client
        .from('user_level_progress')
        .select('*')
        .eq('user_id', user.id);

      if (levError) throw levError;

      // Get quiz results
      const { data: quizResults, error: qrError } = await window.MS_Supabase.client
        .from('quiz_results')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (qrError) throw qrError;

      // Get mistakes
      const { data: mistakes, error: mError } = await window.MS_Supabase.client
        .from('mistakes')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (mError) throw mError;

      // Get gamification
      const { data: gamification, error: gError } = await window.MS_Supabase.client
        .from('user_gamification')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (gError && gError.code !== 'PGRST116') throw gError; // PGRST116 = no rows

      return {
        lessons: lessonProgress || [],
        levelProgress: levelProgress || [],
        quizResults: quizResults || [],
        mistakes: mistakes || [],
        gamification: gamification || {},
        stats: computeStats(lessonProgress, levelProgress, quizResults, gamification)
      };
    } catch (error) {
      console.error('Error fetching user progress:', error);
      return null;
    }
  }

  function computeStats(lessonProgress, levelProgress, quizResults, gamification) {
    const totalLessons = lessonProgress.length;
    const completedLessons = lessonProgress.filter(l => l.completed).length;
    const totalLevels = levelProgress.length;
    const completedLevels = levelProgress.filter(l => l.completed === l.total_questions).length;
    const totalQuestions = quizResults.reduce((sum, r) => sum + (r.total_questions || 0), 0);
    const correctQuestions = quizResults.reduce((sum, r) => sum + (r.correct_count || 0), 0);
    const avgScore = quizResults.length > 0
      ? Math.round(quizResults.reduce((sum, r) => sum + (r.score || 0), 0) / quizResults.length)
      : 0;

    return {
      totalLessons,
      completedLessons,
      totalLevels,
      completedLevels,
      totalQuestions,
      correctQuestions,
      accuracy: totalQuestions > 0 ? Math.round((correctQuestions / totalQuestions) * 100) : 0,
      avgScore,
      totalXP: gamification?.total_xp || 0,
      currentLevel: gamification?.level || 1,
      streak: gamification?.streak || 0,
      longestStreak: gamification?.longest_streak || 0
    };
  }

  // ============ MUTATIONS ============
  async function updateLessonProgress(lessonId, progress) {
    if (!window.MS_Supabase?.client) return false;

    try {
      const user = await window.MS_Supabase.getCurrentUser();
      if (!user) return false;

      const { error } = await window.MS_Supabase.client
        .from('user_lesson_progress')
        .upsert({
          user_id: user.id,
          lesson_id: lessonId,
          viewed: progress.viewed || false,
          completed: progress.completed || false,
          completed_at: progress.completed ? new Date().toISOString() : null,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id,lesson_id' });

      if (error) throw error;

      // Invalidate cache
      cache.lastFetch = 0;
      return true;
    } catch (error) {
      console.error('Error updating lesson progress:', error);
      return false;
    }
  }

  async function updateLevelProgress(chapterId, level, progress) {
    if (!window.MS_Supabase?.client) return false;

    try {
      const user = await window.MS_Supabase.getCurrentUser();
      if (!user) return false;

      const { error } = await window.MS_Supabase.client
        .from('user_level_progress')
        .upsert({
          user_id: user.id,
          chapter_id: chapterId,
          level: level,
          completed: progress.completed,
          total_questions: progress.total,
          best_score: progress.bestScore,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id,chapter_id,level' });

      if (error) throw error;

      cache.lastFetch = 0;
      return true;
    } catch (error) {
      console.error('Error updating level progress:', error);
      return false;
    }
  }

  async function saveQuizResult(result) {
    if (!window.MS_Supabase?.client) return false;

    try {
      const user = await window.MS_Supabase.getCurrentUser();
      if (!user) return false;

      const { error } = await window.MS_Supabase.client
        .from('quiz_results')
        .insert({
          user_id: user.id,
          chapter_id: result.chapterId,
          level: result.level,
          score: result.score,
          passed: result.passed,
          correct_count: result.correctCount,
          total_questions: result.totalQuestions,
          time_spent: result.timeSpent,
          xp_earned: result.xpEarned,
          answers: result.answers
        });

      if (error) throw error;
      cache.lastFetch = 0;
      return true;
    } catch (error) {
      console.error('Error saving quiz result:', error);
      return false;
    }
  }

  async function saveMistake(mistake) {
    if (!window.MS_Supabase?.client) return false;

    try {
      const user = await window.MS_Supabase.getCurrentUser();
      if (!user) return false;

      const { error } = await window.MS_Supabase.client
        .from('mistakes')
        .insert({
          user_id: user.id,
          chapter_id: mistake.chapterId,
          level: mistake.level,
          question_id: mistake.questionId,
          question_content: mistake.questionContent,
          user_answer: mistake.userAnswer,
          correct_answer: mistake.correctAnswer,
          explanation: mistake.explanation,
          tags: mistake.tags || []
        });

      if (error) throw error;
      cache.lastFetch = 0;
      return true;
    } catch (error) {
      console.error('Error saving mistake:', error);
      return false;
    }
  }

  async function getMistakes(filters = {}) {
    if (!window.MS_Supabase?.client) return [];

    try {
      const user = await window.MS_Supabase.getCurrentUser();
      if (!user) return [];

      let query = window.MS_Supabase.client
        .from('mistakes')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (filters.chapterId) query = query.eq('chapter_id', filters.chapterId);
      if (filters.level) query = query.eq('level', filters.level);
      if (filters.resolved !== undefined) query = query.eq('resolved', filters.resolved);
      if (filters.limit) query = query.limit(filters.limit);

      const { data, error } = await query;
      if (error) throw error;

      return (data || []).map(formatMistake);
    } catch (error) {
      console.error('Error fetching mistakes:', error);
      return [];
    }
  }

  function formatMistake(dbMistake) {
    return {
      id: dbMistake.id,
      chapterId: dbMistake.chapter_id,
      level: dbMistake.level,
      questionId: dbMistake.question_id,
      questionContent: dbMistake.question_content,
      userAnswer: dbMistake.user_answer,
      correctAnswer: dbMistake.correct_answer,
      explanation: dbMistake.explanation,
      tags: dbMistake.tags || [],
      createdAt: dbMistake.created_at,
      resolved: dbMistake.resolved,
      reviewedAt: dbMistake.reviewed_at
    };
  }

  async function updateMistake(mistakeId, updates) {
    if (!window.MS_Supabase?.client) return false;

    try {
      const { error } = await window.MS_Supabase.client
        .from('mistakes')
        .update(updates)
        .eq('id', mistakeId);

      if (error) throw error;
      cache.lastFetch = 0;
      return true;
    } catch (error) {
      console.error('Error updating mistake:', error);
      return false;
    }
  }

  async function deleteMistake(mistakeId) {
    if (!window.MS_Supabase?.client) return false;

    try {
      const { error } = await window.MS_Supabase.client
        .from('mistakes')
        .delete()
        .eq('id', mistakeId);

      if (error) throw error;
      cache.lastFetch = 0;
      return true;
    } catch (error) {
      console.error('Error deleting mistake:', error);
      return false;
    }
  }

  // ============ CACHE MANAGEMENT ============
  function clearCache() {
    cache.chapters = null;
    cache.lessons = null;
    cache.questions = null;
    cache.userProgress = null;
    cache.lastFetch = 0;
  }

  function invalidateCache() {
    cache.lastFetch = 0;
  }

  // ============ PUBLIC API ============
  return {
    // Chapters
    getChapters,
    getChapter,

    // Lessons
    getLessons,
    getLesson,

    // Questions
    getQuestions,

    // Progress
    getUserProgress,
    updateLessonProgress,
    updateLevelProgress,

    // Quiz
    saveQuizResult,

    // Mistakes
    saveMistake,
    getMistakes,
    updateMistake,
    deleteMistake,

    // Cache
    clearCache,
    invalidateCache
  };
})();

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_Database;
}