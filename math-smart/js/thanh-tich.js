/**
 * Math Smart - thanh-tich.js
 * Achievements page logic - Badges, Categories, Leaderboard, Daily Challenges
 */

(function() {
  'use strict';

  // =========================================
  // ACHIEVEMENTS DATA
  // =========================================
  const ACHIEVEMENTS = [
    // Learning Progress
    { id: 'first_lesson', category: 'learning', name: 'Người mới bắt đầu', description: 'Hoàn thành bài học đầu tiên', icon: 'book-open', rarity: 'common', xp: 50, condition: { type: 'lessons_completed', value: 1 } },
    { id: 'five_lessons', category: 'learning', name: 'Người khai phá', description: 'Hoàn thành 5 bài học', icon: 'book-open', rarity: 'common', xp: 100, condition: { type: 'lessons_completed', value: 5 } },
    { id: 'ten_lessons', category: 'learning', name: 'Học tập chăm chỉ', description: 'Hoàn thành 10 bài học', icon: 'book-open', rarity: 'rare', xp: 200, condition: { type: 'lessons_completed', value: 10 } },
    { id: 'all_lessons', category: 'learning', name: 'Chinh phục Toán 10', description: 'Hoàn thành tất cả 14 bài học', icon: 'trophy', rarity: 'legendary', xp: 500, condition: { type: 'lessons_completed', value: 14 } },

    // Chapter Mastery
    { id: 'chapter_1_master', category: 'mastery', name: 'Bậc thầy Mệnh đề và tập hợp', description: 'Hoàn thành Chương I: Mệnh đề và tập hợp', icon: 'target', rarity: 'rare', xp: 300, condition: { type: 'chapter_completed', chapter: 1 } },
    { id: 'chapter_2_master', category: 'mastery', name: 'Bậc thầy Bất phương trình', description: 'Hoàn thành Chương II: Bất phương trình và hệ bất phương trình bậc nhất hai ẩn', icon: 'target', rarity: 'rare', xp: 300, condition: { type: 'chapter_completed', chapter: 2 } },
    { id: 'chapter_3_master', category: 'mastery', name: 'Bậc thầy Hệ thức lượng', description: 'Hoàn thành Chương III: Hệ thức lượng trong tam giác', icon: 'target', rarity: 'rare', xp: 300, condition: { type: 'chapter_completed', chapter: 3 } },
    { id: 'chapter_4_master', category: 'mastery', name: 'Bậc thầy Vectơ', description: 'Hoàn thành Chương IV: Vectơ', icon: 'target', rarity: 'rare', xp: 300, condition: { type: 'chapter_completed', chapter: 4 } },
    { id: 'chapter_5_master', category: 'mastery', name: 'Bậc thầy Thống kê', description: 'Hoàn thành Chương V: Các số đặc trưng của mẫu số liệu không ghép nhóm', icon: 'target', rarity: 'rare', xp: 300, condition: { type: 'chapter_completed', chapter: 5 } },

    // Streaks
    { id: 'streak_3', category: 'streak', name: 'Khởi động', description: 'Học liên tục 3 ngày', icon: 'calendar', rarity: 'common', xp: 50, condition: { type: 'streak', value: 3 } },
    { id: 'streak_7', category: 'streak', name: 'Tuần hoàn hảo', description: 'Học liên tục 7 ngày', icon: 'calendar', rarity: 'rare', xp: 150, condition: { type: 'streak', value: 7 } },
    { id: 'streak_30', category: 'streak', name: 'Tháng kiên trì', description: 'Học liên tục 30 ngày', icon: 'calendar', rarity: 'epic', xp: 500, condition: { type: 'streak', value: 30 } },
    { id: 'streak_100', category: 'streak', name: 'Thành tích huyền thoại', description: 'Học liên tục 100 ngày', icon: 'calendar', rarity: 'legendary', xp: 1000, condition: { type: 'streak', value: 100 } },

    // Quiz Performance
    { id: 'quiz_first', category: 'quiz', name: 'Thử thách đầu tiên', description: 'Hoàn thành bài kiểm tra đầu tiên', icon: 'clipboard-check', rarity: 'common', xp: 50, condition: { type: 'quizzes_completed', value: 1 } },
    { id: 'quiz_perfect', category: 'quiz', name: 'Hoàn hảo', description: 'Đạt 100% một bài kiểm tra', icon: 'target', rarity: 'rare', xp: 200, condition: { type: 'perfect_score', value: 1 } },
    { id: 'quiz_master', category: 'quiz', name: 'Thám tử bài kiểm tra', description: 'Hoàn thành 20 bài kiểm tra', icon: 'clipboard-check', rarity: 'epic', xp: 300, condition: { type: 'quizzes_completed', value: 20 } },
    { id: 'level_5_master', category: 'quiz', name: 'Chinh phục đỉnh cao', description: 'Vượt cấp độ 5 (Thử thách)', icon: 'trophy', rarity: 'legendary', xp: 500, condition: { type: 'level_5_passed', value: 1 } },

    // Mistake Correction
    { id: 'mistake_fixer', category: 'mistakes', name: 'Người sửa lỗi', description: 'Khắc phục 5 lỗi sai', icon: 'alert-triangle', rarity: 'common', xp: 100, condition: { type: 'mistakes_resolved', value: 5 } },
    { id: 'mistake_master', category: 'mistakes', name: 'Bậc thầy khắc phục', description: 'Khắc phục 20 lỗi sai', icon: 'alert-triangle', rarity: 'rare', xp: 300, condition: { type: 'mistakes_resolved', value: 20 } },

    // Special
    { id: 'night_owl', category: 'special', name: 'Cú mèo đêm', description: 'Học sau 22h', icon: 'moon', rarity: 'common', xp: 50, condition: { type: 'night_study', value: 1 } },
    { id: 'early_bird', category: 'special', name: 'Sáo sớm', description: 'Học trước 6h sáng', icon: 'sun', rarity: 'rare', xp: 100, condition: { type: 'morning_study', value: 1 } },
    { id: 'weekend_warrior', category: 'special', name: 'Chiến binh cuối tuần', description: 'Học cả thứ 7 và chủ nhật', icon: 'calendar', rarity: 'rare', xp: 150, condition: { type: 'weekend_study', value: 1 } },
    { id: 'speed_runner', category: 'special', name: 'Tốc độ ánh sáng', description: 'Hoàn thành bài kiểm tra trong 5 phút', icon: 'zap', rarity: 'epic', xp: 200, condition: { type: 'fast_quiz', value: 1 } }
  ];

  const ACHIEVEMENT_IMAGES = {
    first_lesson: 'book.png',
    five_lessons: 'first step.png',
    ten_lessons: 'explorer.png',
    all_lessons: 'master.png',
    chapter_1_master: 'explorer.png',
    chapter_2_master: 'master.png',
    chapter_3_master: 'master.png',
    chapter_4_master: 'master.png',
    chapter_5_master: 'master.png',
    streak_3: 'streak.png',
    streak_7: 'consistency.png',
    streak_30: 'consistency.png',
    streak_100: 'consistency.png',
    quiz_first: 'first step.png',
    quiz_perfect: 'perfect score.png',
    quiz_master: 'star.png',
    level_5_master: 'master.png',
    mistake_fixer: 'correct.png',
    mistake_master: 'shield.png',
    speed_runner: 'perfect score.png'
  };

  const CATEGORIES = [
    { id: 'all', name: 'Tất cả', icon: 'grid' },
    { id: 'learning', name: 'Học tập', icon: 'book-open' },
    { id: 'mastery', name: 'Chinh phục chương', icon: 'target' },
    { id: 'streak', name: 'Streak', icon: 'calendar' },
    { id: 'quiz', name: 'Làm bài', icon: 'clipboard-check' },
    { id: 'mistakes', name: 'Khắc phục lỗi', icon: 'alert-triangle' },
    { id: 'special', name: 'Đặc biệt', icon: 'star' }
  ];

  const RARITY_ORDER = { common: 1, rare: 2, epic: 3, legendary: 4 };
  const RARITY_LABELS = { common: 'Phổ biến', rare: 'Hiếm', epic: 'Sử thi', legendary: 'Huyền thoại' };

  // =========================================
  // STATE
  // =========================================
  let userAchievements = {};
  let currentCategory = 'all';
  let loadErrorMessage = '';

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    statTotalBadges: document.getElementById('statTotalBadges'),
    statRareBadges: document.getElementById('statRareBadges'),
    statEpicBadges: document.getElementById('statEpicBadges'),
    statLegendaryBadges: document.getElementById('statLegendaryBadges'),
    nextBadgeCard: document.getElementById('nextBadgeCard'),
    categoryTabs: document.getElementById('categoryTabs'),
    achievementsGrid: document.getElementById('achievementsGrid'),
    emptyAchievements: document.getElementById('emptyAchievements'),
    achievementsError: document.getElementById('achievementsError'),
    leaderboardList: document.getElementById('leaderboardList'),
    dailyChallengesGrid: document.getElementById('dailyChallengesGrid')
  };

  // =========================================
  // ICONS
  // =========================================
  const ICONS = {
    'book-open': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    'clipboard-check': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><polyline points="16 18 22 12 22 16"/></svg>`,
    'alert-triangle': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 2.5-2 2.5-2 5h.01"/><path d="M18 14.66V17c0 2.5-2 2.5-2 5h.01"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
  };

  // =========================================
  // UTILITIES
  // =========================================
  function getIcon(name) {
    return ICONS[name] || '';
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span><div class="toast-content"><p class="toast-message">${message}</p></div><button class="toast-close" aria-label="Đóng">&times;</button>`;
    container.appendChild(toast);
    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    setTimeout(() => toast.remove(), 5000);
  }

  // =========================================
  // DATA LOADING
  // =========================================
  async function loadAchievements() {
    loadErrorMessage = '';
    // Load from localStorage
    try {
      const stored = localStorage.getItem('ms_achievements');
      if (stored) {
        userAchievements = JSON.parse(stored);
      }
    } catch (error) {
      userAchievements = {};
      loadErrorMessage = 'Không thể đọc dữ liệu thành tích đã lưu trên thiết bị.';
      console.error('[Achievements] Local data could not be read:', error);
    }

    // Try Supabase
    if (window.MS_Supabase?.isConfigured) {
      try {
        const user = JSON.parse(localStorage.getItem('ms_user') || '{}');
        if (user.id) {
          const { data, error } = await window.MS_Supabase.client
            .from('user_achievements')
            .select('*')
            .eq('user_id', user.id);

          if (data && !error) {
            data.forEach(d => {
              userAchievements[d.achievement_id] = {
                unlocked: true,
                unlockedAt: d.unlocked_at,
                progress: d.progress
              };
            });
            localStorage.setItem('ms_achievements', JSON.stringify(userAchievements));
          } else if (error) {
            loadErrorMessage = 'Không thể đồng bộ thành tích mới. Đang hiển thị dữ liệu đã lưu trên thiết bị.';
            console.error('[Achievements] Supabase query failed:', error);
          }
        }
      } catch (error) {
        loadErrorMessage = 'Không thể đồng bộ thành tích mới. Đang hiển thị dữ liệu đã lưu trên thiết bị.';
        console.error('[Achievements] Supabase load failed:', error);
      }
    }
  }

  function isUnlocked(achievementId) {
    return userAchievements[achievementId]?.unlocked === true;
  }

  function getUnlockedAt(achievementId) {
    return userAchievements[achievementId]?.unlockedAt;
  }

  function getProgress(achievement) {
    // Calculate progress based on user data
    const userData = JSON.parse(localStorage.getItem('ms_user') || '{}');
    const stats = JSON.parse(localStorage.getItem('ms_level_progress') || '{}');

    switch (achievement.condition.type) {
      case 'lessons_completed': {
        let completed = 0;
        Object.values(stats).forEach(chapter => {
          Object.values(chapter).forEach(level => {
            if (level.completed) completed++;
          });
        });
        return Math.min(100, Math.round((completed / achievement.condition.value) * 100));
      }
      case 'chapter_completed': {
        const chapterData = stats[`chapter_0${achievement.condition.chapter}`];
        if (!chapterData) return 0;
        const completed = Object.values(chapterData).filter(l => l.completed).length;
        return Math.min(100, Math.round((completed / 4) * 100)); // 4 levels per chapter
      }
      case 'streak': {
        const streak = userData.streak || 0;
        return Math.min(100, Math.round((streak / achievement.condition.value) * 100));
      }
      case 'quizzes_completed': {
        const history = JSON.parse(localStorage.getItem('ms_quiz_history') || '[]');
        return Math.min(100, Math.round((history.length / achievement.condition.value) * 100));
      }
      case 'perfect_score': {
        const history = JSON.parse(localStorage.getItem('ms_quiz_history') || '[]');
        const perfect = history.filter(h => h.percentage === 100).length;
        return Math.min(100, Math.round((perfect / achievement.condition.value) * 100));
      }
      case 'level_5_passed': {
        const history = JSON.parse(localStorage.getItem('ms_quiz_history') || '[]');
        const passed = history.filter(h => h.levelId === 5 && h.passed).length;
        return Math.min(100, Math.round((passed / achievement.condition.value) * 100));
      }
      case 'mistakes_resolved': {
        const mistakes = JSON.parse(localStorage.getItem('ms_mistake_status') || '{}');
        const resolved = Object.values(mistakes).filter(m => m.status === 'resolved').length;
        return Math.min(100, Math.round((resolved / achievement.condition.value) * 100));
      }
      default:
        return 0;
    }
  }

  // =========================================
  // RENDER FUNCTIONS
  // =========================================
  function renderStats() {
    const unlocked = ACHIEVEMENTS.filter(a => isUnlocked(a.id));
    const byRarity = { common: 0, rare: 0, epic: 0, legendary: 0 };
    unlocked.forEach(a => { byRarity[a.rarity]++; });

    if (elements.statTotalBadges) elements.statTotalBadges.textContent = unlocked.length;
    if (elements.statRareBadges) elements.statRareBadges.textContent = byRarity.rare;
    if (elements.statEpicBadges) elements.statEpicBadges.textContent = byRarity.epic;
    if (elements.statLegendaryBadges) elements.statLegendaryBadges.textContent = byRarity.legendary;
  }

  function renderNextBadge() {
    if (!elements.nextBadgeCard) return;

    const locked = ACHIEVEMENTS.filter(a => !isUnlocked(a.id));
    if (locked.length === 0) {
      elements.nextBadgeCard.innerHTML = `
        <div class="next-badge-complete">
          <span class="badge badge-success">Đã mở khóa tất cả huy hiệu!</span>
          <p>Tuyệt vời! Bạn đã thu thập toàn bộ huy hiệu.</p>
        </div>
      `;
      return;
    }

    // Find closest to unlock
    const next = locked.reduce((closest, a) => {
      const progress = getProgress(a);
      const closestProgress = getProgress(closest);
      return progress > closestProgress ? a : closest;
    });

    const progress = getProgress(next);
    const unlockedAt = getUnlockedAt(next.id);

    elements.nextBadgeCard.innerHTML = `
      <div class="next-badge-progress">
        <div class="next-badge-header">
          <div class="achievement-icon ${next.rarity}" aria-hidden="true">
            ${getIcon(next.icon)}
          </div>
          <div class="next-badge-info">
            <h4>${next.name}</h4>
            <p>${next.description}</p>
            <span class="badge badge-${next.rarity}">${RARITY_LABELS[next.rarity]}</span>
          </div>
        </div>
        <div class="progress-bar next-badge-bar" role="progressbar" aria-label="Tiến độ mở khóa ${next.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
        <div class="next-badge-meta">
          <span>Tiến độ: ${progress}%</span>
          <span>${next.xp} XP khi mở khóa</span>
        </div>
      </div>
    `;
  }

  function renderCategoryTabs() {
    if (!elements.categoryTabs) return;

    elements.categoryTabs.innerHTML = CATEGORIES.map((cat, index) => `
      <button type="button" class="tab ${cat.id === currentCategory ? 'active' : ''}" id="achievement-tab-${cat.id}" data-category="${cat.id}" role="tab" aria-controls="achievementPanel" aria-selected="${cat.id === currentCategory}" tabindex="${cat.id === currentCategory ? '0' : '-1'}" style="animation-delay: ${index * 40}ms">
        <span aria-hidden="true">${getIcon(cat.icon)}</span> ${cat.name}
      </button>
    `).join('');
    const panel = document.getElementById('achievementPanel');
    if (panel) panel.setAttribute('aria-labelledby', `achievement-tab-${currentCategory}`);

    elements.categoryTabs.querySelectorAll('.tab').forEach(btn => {
      btn.addEventListener('click', () => {
        selectCategory(btn.dataset.category);
      });
      btn.addEventListener('keydown', (event) => {
        const tabs = Array.from(elements.categoryTabs.querySelectorAll('[role="tab"]'));
        const currentIndex = tabs.indexOf(btn);
        let nextIndex = currentIndex;

        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        else return;

        event.preventDefault();
        tabs[nextIndex].click();
      });
    });
  }

  function selectCategory(categoryId) {
    currentCategory = categoryId;
    renderCategoryTabs();
    renderAchievements();
    elements.categoryTabs?.querySelector(`[data-category="${currentCategory}"]`)?.focus();
  }

  function renderAchievements() {
    if (!elements.achievementsGrid || !elements.emptyAchievements) return;

    let achievements = ACHIEVEMENTS;
    if (currentCategory !== 'all') {
      achievements = achievements.filter(a => a.category === currentCategory);
    }

    if (achievements.length === 0) {
      elements.achievementsGrid.innerHTML = '';
      elements.emptyAchievements.classList.remove('hidden');
      return;
    }

    elements.emptyAchievements.classList.add('hidden');
    elements.achievementsGrid.innerHTML = achievements.map((achievement, index) => {
      const unlocked = isUnlocked(achievement.id);
      const progress = unlocked ? 100 : getProgress(achievement);

      return `
        <article class="achievement-card ${unlocked ? '' : 'locked'}" role="listitem" style="animation-delay: ${index * 60}ms">
          <div class="achievement-rarity ${achievement.rarity}" role="img" aria-label="Độ hiếm: ${RARITY_LABELS[achievement.rarity]}">${RARITY_LABELS[achievement.rarity].charAt(0)}</div>
          <div class="achievement-icon ${achievement.rarity}" aria-hidden="true">
            ${ACHIEVEMENT_IMAGES[achievement.id] ? `<img src="../assets/icons/${encodeURIComponent(ACHIEVEMENT_IMAGES[achievement.id])}" alt="">` : unlocked ? getIcon('check') : getIcon(achievement.icon)}
          </div>
          <h3 class="achievement-title">${achievement.name}</h3>
          <p class="achievement-desc">${achievement.description}</p>
          <div class="achievement-progress">
            <div class="progress-bar" role="progressbar" aria-label="Tiến độ ${achievement.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}">
              <div class="progress-fill ${achievement.rarity}" style="width: ${progress}%"></div>
            </div>
            <span>${progress}%</span>
          </div>
          <div class="achievement-xp">${achievement.xp} XP</div>
          <div class="achievement-status">
            ${unlocked ? `<span aria-hidden="true">${getIcon('check')}</span><span>Đã nhận</span>` : `<span aria-hidden="true">${getIcon('lock')}</span><span>Chưa mở khóa</span>`}
          </div>
          ${unlocked && getUnlockedAt(achievement.id) ? `
            <div class="achievement-unlocked-at">Mở khóa: ${new Date(getUnlockedAt(achievement.id)).toLocaleDateString('vi-VN')}</div>
          ` : ''}
        </article>
      `;
    }).join('');
  }

  function renderLeaderboard() {
    if (!elements.leaderboardList) return;

    // Demo leaderboard data
    const leaderboard = [
      { rank: 1, name: 'Nguyễn Văn An', xp: 12500, level: 11, avatar: null, badges: 18 },
      { rank: 2, name: 'Trần Thị Bình', xp: 11800, level: 10, avatar: null, badges: 16 },
      { rank: 3, name: 'Lê Minh Châu', xp: 10200, level: 10, avatar: null, badges: 15 },
      { rank: 4, name: 'Phạm Đức Dũng', xp: 9500, level: 9, avatar: null, badges: 13 },
      { rank: 5, name: 'Hoàng Thị Em', xp: 8900, level: 9, avatar: null, badges: 12 },
      { rank: 6, name: 'Võ Văn Phúc', xp: 8200, level: 8, avatar: null, badges: 11 },
      { rank: 7, name: 'Đặng Thị Giang', xp: 7800, level: 8, avatar: null, badges: 10 },
      { rank: 8, name: 'Bùi Văn Hải', xp: 7100, level: 8, avatar: null, badges: 9 },
      { rank: 9, name: 'Ngô Thị Khánh', xp: 6500, level: 7, avatar: null, badges: 8 },
      { rank: 10, name: 'Dương Văn Long', xp: 6000, level: 7, avatar: null, badges: 7 }
    ];

    elements.leaderboardList.innerHTML = leaderboard.map((user, index) => `
      <div class="leaderboard-item ${index < 3 ? 'top-3' : ''}" role="listitem">
        <div class="leaderboard-rank ${index < 3 ? `rank-${index + 1}` : ''}">${user.rank}</div>
        <div class="leaderboard-avatar" aria-hidden="true">
          <div class="avatar ${index < 3 ? `avatar-rank-${index + 1}` : ''}">
            ${user.name.charAt(0)}
          </div>
        </div>
        <div class="leaderboard-info">
          <div class="leaderboard-name">${user.name}</div>
          <div class="leaderboard-meta">
            <span>Cấp ${user.level}</span>
            <span>${user.badges} huy hiệu</span>
          </div>
        </div>
        <div class="leaderboard-xp">${user.xp.toLocaleString()} XP</div>
      </div>
    `).join('');
  }

  function renderDailyChallenges() {
    if (!elements.dailyChallengesGrid) return;

    const challenges = [
      { id: 'daily_lesson', name: 'Học 1 bài', description: 'Hoàn thành 1 bài học bất kỳ', xp: 50, icon: 'book-open', progress: 0, target: 1 },
      { id: 'daily_quiz', name: 'Làm 1 bài kiểm tra', description: 'Hoàn thành 1 bài kiểm tra cấp độ bất kỳ', xp: 100, icon: 'clipboard-check', progress: 0, target: 1 },
      { id: 'daily_review', name: 'Ôn tập 5 câu', description: 'Ôn tập 5 câu hỏi từ sổ tay lỗi sai', xp: 75, icon: 'alert-triangle', progress: 0, target: 5 },
      { id: 'daily_streak', name: 'Duy trì streak', description: 'Học hôm nay để duy trì chuỗi ngày liên tục', xp: 25, icon: 'calendar', progress: 0, target: 1 },
      { id: 'daily_perfect', name: 'Điểm hoàn hảo', description: 'Đạt 100% một bài kiểm tra', xp: 200, icon: 'target', progress: 0, target: 1 },
      { id: 'daily_lab', name: 'Thử nghiệm', description: 'Sử dụng 1 công cụ phòng thí nghiệm', xp: 50, icon: 'flask-conical', progress: 0, target: 1 }
    ];

    // Load progress from localStorage
    try {
      const stored = localStorage.getItem('ms_daily_challenges');
      if (stored) {
        const saved = JSON.parse(stored);
        if (new Date(saved.date).toDateString() === new Date().toDateString() && saved.progress) {
          challenges.forEach(c => {
            if (saved.progress[c.id] !== undefined) {
              const progress = Number(saved.progress[c.id]);
              if (Number.isFinite(progress) && progress >= 0) {
                c.progress = Math.min(progress, c.target);
              }
            }
          });
        }
      }
    } catch (error) {
      console.error('[Achievements] Daily challenge progress could not be read:', error);
      showToast('Không thể tải tiến độ thử thách. Hiển thị tiến độ mặc định.', 'error');
    }

    elements.dailyChallengesGrid.innerHTML = challenges.map((challenge, index) => {
      const completed = challenge.progress >= challenge.target;
      const percent = Math.min(100, Math.round((challenge.progress / challenge.target) * 100));

      return `
        <article class="challenge-card ${completed ? 'completed' : ''}" role="listitem" style="animation-delay: ${index * 80}ms">
          <div class="challenge-icon" aria-hidden="true">
            ${getIcon(challenge.icon)}
          </div>
          <h4 class="challenge-name">${challenge.name}</h4>
          <p class="challenge-desc">${challenge.description}</p>
          <div class="progress-bar challenge-progress" role="progressbar" aria-label="Tiến độ ${challenge.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}">
            <div class="progress-fill ${completed ? 'success' : ''}" style="width: ${percent}%"></div>
          </div>
          <div class="challenge-reward">
            <span class="challenge-progress-text">${challenge.progress}/${challenge.target}</span>
            <span class="badge badge-${completed ? 'success' : 'accent'}">${challenge.xp} XP</span>
          </div>
          ${completed ? `
            <div class="challenge-completed">
              <span aria-hidden="true">${getIcon('check')}</span> Đã hoàn thành hôm nay
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[Achievements] Initializing...');

    try {
      await loadAchievements();
      if (loadErrorMessage && elements.achievementsError) {
        const message = elements.achievementsError.querySelector('div p:last-child');
        if (message) message.textContent = loadErrorMessage;
        elements.achievementsError.classList.remove('hidden');
      }

      renderStats();
      renderNextBadge();
      renderCategoryTabs();
      renderAchievements();
      renderLeaderboard();
      renderDailyChallenges();
    } catch (error) {
      console.error('[Achievements] Failed to render achievements:', error);
      elements.achievementsError?.classList.remove('hidden');
    }

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    console.log('[Achievements] Initialized');
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_Achievements = {
    init,
    unlockAchievement: (id) => {
      if (!userAchievements[id]) {
        userAchievements[id] = { unlocked: true, unlockedAt: new Date().toISOString() };
        localStorage.setItem('ms_achievements', JSON.stringify(userAchievements));

        const achievement = ACHIEVEMENTS.find(a => a.id === id);
        if (achievement && window.MS_Dashboard) {
          window.MS_Dashboard.addXP(achievement.xp);
        }
        showToast(`Mở khóa huy hiệu: ${achievement?.name}`, 'success');
        renderStats();
        renderNextBadge();
        renderAchievements();
      }
    },
    checkProgress: () => {
      ACHIEVEMENTS.forEach(a => {
        if (!isUnlocked(a.id) && getProgress(a) >= 100) {
          window.MS_Achievements.unlockAchievement(a.id);
        }
      });
    },
    refresh: () => {
      loadAchievements().then(() => {
        renderStats();
        renderNextBadge();
        renderAchievements();
        renderLeaderboard();
        renderDailyChallenges();
      });
    }
  };

})();