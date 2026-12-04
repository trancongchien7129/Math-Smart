/**
 * Math Smart - dashboard.js
 * Dashboard Logic: Stats, Chapters, Activity, User Menu
 */

// =========================================
// Dashboard Module
// =========================================
const MS_Dashboard = {
  state: {
    user: null,
    profile: null,
    stats: null,
    chaptersProgress: [],
    activity: [],
    chaptersData: []
  },

  // =========================================
  // Init
  // =========================================

  async init() {
    console.log('[Dashboard] Initializing...');

    // Load chapters data
    await this.loadChaptersData();

    // Check auth state
    await this.checkAuthAndLoad();

    // Setup user menu
    this.setupUserMenu();

    // Setup active nav
    this.setActiveNav();
  },

  async loadChaptersData() {
    // Load from data/chapters.js if exists, otherwise use default
    if (window.MS_CHAPTERS) {
      this.state.chaptersData = window.MS_CHAPTERS;
    } else {
      // Default chapters for Toán 10 - sẽ cập nhật khi có tài liệu
      this.state.chaptersData = [
        {
          id: 'chapter_01',
          number: 1,
          title: 'Hàm số bậc nhất và bậc hai',
          description: 'Khái niệm hàm số, đồ thị, tính chất, phương trình bậc hai',
          icon: 'parabola',
          lessonsCount: 4,
          color: 'from-indigo-500 to-purple-600'
        },
        {
          id: 'chapter_02',
          number: 2,
          title: 'Hàm số mũ và logarit',
          description: 'Hàm số mũ, logarit, phương trình, bất phương trình',
          icon: 'exponential',
          lessonsCount: 4,
          color: 'from-emerald-500 to-teal-600'
        },
        {
          id: 'chapter_03',
          number: 3,
          title: 'Lượng giác',
          description: 'Công thức lượng giác, phương trình lượng giác cơ bản',
          icon: 'trigonometry',
          lessonsCount: 4,
          color: 'from-amber-500 to-orange-600'
        },
        {
          id: 'chapter_04',
          number: 4,
          title: 'Tổ hợp & Xác suất',
          description: 'Quy tắc đếm, hoán vị, tổ hợp, xác suất thống kê',
          icon: 'probability',
          lessonsCount: 4,
          color: 'from-rose-500 to-pink-600'
        }
      ];
    }
  },

  async checkAuthAndLoad() {
    // Subscribe to auth state
    if (window.MS_Supabase?.subscribeAuthState) {
      window.MS_Supabase.subscribeAuthState(async (session) => {
        if (session?.user) {
          this.state.user = session.user;
          await this.loadUserData(session.user.id);
          this.updateHeaderUser(session.user);
          this.showHeaderUser();
        } else {
          this.state.user = null;
          this.state.profile = null;
          this.state.stats = null;
          this.state.chaptersProgress = [];
          this.state.activity = [];
          this.updateHeaderUser(null);
          this.showHeaderGuest();
          this.renderEmptyStates();
        }
      });
    } else {
      // Fallback: check session directly
      const session = await window.MS_Auth?.getSession?.();
      if (session?.user) {
        this.state.user = session.user;
        await this.loadUserData(session.user.id);
        this.updateHeaderUser(session.user);
        this.showHeaderUser();
      } else {
        this.showHeaderGuest();
        this.renderEmptyStates();
      }
    }
  },

  // =========================================
  // Data Loading
  // =========================================

  async loadUserData(userId) {
    try {
      // Load profile
      const { data: profile } = await window.MS_Supabase?.getProfile?.(userId);
      this.state.profile = profile;

      // Load stats
      const { data: stats } = await window.MS_Supabase?.getUserStats?.(userId);
      this.state.stats = stats || { total_xp: 0, current_level: 1, current_streak: 0, longest_streak: 0 };

      // Load chapters progress
      const { data: progress } = await window.MS_Supabase?.getLearningProgress?.(userId);
      this.state.chaptersProgress = progress || [];

      // Load recent activity
      const { data: activity } = await window.MS_Supabase?.getQuizAttempts?.(userId, { limit: 10 });
      this.state.activity = activity || [];

      // Render all
      this.renderStats();
      this.renderChapters();
      this.renderActivity();
    } catch (error) {
      console.error('[Dashboard] Load user data error:', error);
      MS_APP.ui.toast.error('Lỗi', 'Không thể tải dữ liệu người dùng');
    }
  },

  // =========================================
  // Render Functions
  // =========================================

  renderStats() {
    const stats = this.state.stats;
    if (!stats) return;

    const elements = {
      statXP: document.getElementById('statXP'),
      statLevel: document.getElementById('statLevel'),
      statStreak: document.getElementById('statStreak'),
      statStreakLabel: document.getElementById('statStreakLabel'),
      statLessons: document.getElementById('statLessons'),
      statBadges: document.getElementById('statBadges')
    };

    if (elements.statXP) elements.statXP.textContent = MS_APP.utils.formatNumber(stats.total_xp || 0);
    if (elements.statLevel) elements.statLevel.textContent = stats.current_level || 1;
    if (elements.statStreak) elements.statStreak.textContent = stats.current_streak || 0;
    if (elements.statStreakLabel) elements.statStreakLabel.textContent = `${stats.current_streak || 0} ngày liên tục`;
    if (elements.statLessons) {
      const completedLessons = this.state.chaptersProgress.reduce((sum, p) => {
        const lessons = p.completed_lessons || {};
        return sum + Object.keys(lessons).length;
      }, 0);
      elements.statLessons.textContent = completedLessons;
    }
    if (elements.statBadges) elements.statBadges.textContent = '0'; // TODO: load from achievements
  },

  renderChapters() {
    const container = document.getElementById('chaptersGrid');
    if (!container) return;

    const progressMap = new Map();
    this.state.chaptersProgress.forEach(p => {
      progressMap.set(p.chapter_id, p);
    });

    container.innerHTML = this.state.chaptersData.map((chapter, index) => {
      const progress = progressMap.get(chapter.id);
      const unlockedLevel = progress?.unlocked_level || 1;
      const completedLessons = progress?.completed_lessons || {};
      const completedCount = Object.keys(completedLessons).length;
      const totalLessons = chapter.lessonsCount || 4;
      const progressPercent = Math.round((unlockedLevel - 1) / 5 * 100);
      const lessonProgressPercent = totalLessons > 0 ? Math.round(completedCount / totalLessons * 100) : 0;

      const isUnlocked = index === 0 || (progress && progress.unlocked_level > 1);
      const isCurrent = !isUnlocked && index > 0; // Next locked chapter

      return `
        <article class="chapter-card ${!isUnlocked ? 'locked' : ''} ${isCurrent ? 'next' : ''}" data-chapter="${chapter.id}">
          <div class="chapter-header">
            <div class="chapter-number">${chapter.number}</div>
            <div class="chapter-info">
              <h3 class="chapter-title">${MS_APP.utils.escapeHtml(chapter.title)}</h3>
              <p class="chapter-desc">${MS_APP.utils.escapeHtml(chapter.description)}</p>
            </div>
            <div class="chapter-progress">
              <span class="chapter-progress-text">Cấp ${unlockedLevel} / 5</span>
              <div class="chapter-progress-bar">
                <div class="chapter-progress-fill" style="width: ${progressPercent}%"></div>
              </div>
            </div>
          </div>
          <div class="chapter-lessons">
            ${this.renderLessonTags(chapter, completedLessons)}
          </div>
          <div class="chapter-actions">
            ${isUnlocked ? `
              <a href="pages/hanh-trinh.html?chapter=${chapter.id}" class="btn btn-primary">Tiếp tục học</a>
              <a href="pages/hoc-toan.html?chapter=${chapter.id}" class="btn btn-secondary">Xem bài học</a>
            ` : `
              <button class="btn btn-primary btn-block" disabled>
                <svg class="spinner" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="30 100" stroke-linecap="round"/></svg>
                Đang khóa
              </button>
            `}
          </div>
        </article>
      `;
    }).join('');

    // Add click handlers for lesson tags
    container.querySelectorAll('.chapter-lesson-tag').forEach(tag => {
      tag.addEventListener('click', e => {
        e.stopPropagation();
        const chapterId = tag.dataset.chapter;
        const lessonId = tag.dataset.lesson;
        if (chapterId && lessonId) {
          window.location.href = `pages/hoc-toan.html?chapter=${chapterId}#${lessonId}`;
        }
      });
    });
  },

  renderLessonTags(chapter, completedLessons) {
    // This would ideally load from lessons.js
    // For now, generate placeholder tags
    const lessonCount = chapter.lessonsCount || 4;
    const tags = [];
    for (let i = 1; i <= lessonCount; i++) {
      const lessonId = `${chapter.id}_lesson_${String(i).padStart(2, '0')}`;
      const isCompleted = completedLessons[lessonId];
      tags.push(`
        <span class="chapter-lesson-tag ${isCompleted ? 'completed' : ''}" 
              data-chapter="${chapter.id}" 
              data-lesson="${lessonId}"
              title="${isCompleted ? 'Đã hoàn thành' : 'Chưa học'}">
          Bài ${i}
        </span>
      `);
    }
    return tags.join('');
  },

  renderActivity() {
    const container = document.getElementById('activityList');
    if (!container) return;

    const emptyState = document.getElementById('emptyActivity');

    if (!this.state.activity || this.state.activity.length === 0) {
      if (emptyState) emptyState.style.display = 'flex';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    container.innerHTML = this.state.activity.map(attempt => {
      const accuracy = attempt.total_questions > 0
        ? Math.round((attempt.correct_answers / attempt.total_questions) * 100)
        : 0;

      let scoreClass = 'low';
      if (accuracy >= 80) scoreClass = 'high';
      else if (accuracy >= 50) scoreClass = 'medium';

      const iconType = attempt.level >= 4 ? 'mistake' : (accuracy >= 70 ? 'quiz' : 'mistake');
      const chapterLabel = this.getChapterLabel(attempt.chapter_id);
      const topicLabel = attempt.topic || 'Chuyên đề';

      return `
        <div class="activity-item">
          <div class="activity-icon ${iconType}">
            ${this.getActivityIcon(iconType)}
          </div>
          <div class="activity-content">
            <div class="activity-title">
              Luyện tập Cấp ${attempt.level} - ${MS_APP.utils.escapeHtml(topicLabel)}
            </div>
            <div class="activity-meta">
              <span class="activity-chapter">${MS_APP.utils.escapeHtml(chapterLabel)}</span>
              <span class="activity-score ${scoreClass}">${accuracy}% chính xác</span>
              <span class="activity-time">${MS_APP.utils.formatRelativeTime(attempt.completed_at)}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  getChapterLabel(chapterId) {
    const chapter = this.state.chaptersData.find(c => c.id === chapterId);
    return chapter ? `Chương ${chapter.number}: ${chapter.title}` : 'Chương không xác định';
  },

  getActivityIcon(type) {
    const icons = {
      quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      lesson: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>',
      mistake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
    };
    return icons[type] || icons.quiz;
  },

  renderEmptyStates() {
    // Stats
    ['statXP', 'statLevel', 'statStreak', 'statLessons', 'statBadges'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = id === 'statLevel' ? '1' : '0';
    });
    if (document.getElementById('statStreakLabel')) {
      document.getElementById('statStreakLabel').textContent = 'ngày liên tục';
    }

    // Chapters - already rendered with default locked state
    this.renderChapters();

    // Activity
    const emptyActivity = document.getElementById('emptyActivity');
    if (emptyActivity) emptyActivity.style.display = 'flex';
  },

  // =========================================
  // Header User Menu
  // =========================================

  updateHeaderUser(user) {
    const avatar = document.getElementById('userAvatar');
    const name = document.getElementById('userName');
    const dropdownAvatar = document.getElementById('dropdownAvatar');
    const dropdownName = document.getElementById('dropdownName');
    const dropdownEmail = document.getElementById('dropdownEmail');

    if (user) {
      const displayName = this.state.profile?.display_name || user.user_metadata?.display_name || user.email?.split('@')[0] || 'Học sinh';
      const email = user.email || '';

      const initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

      if (avatar) {
        avatar.textContent = initials;
        avatar.style.background = 'linear-gradient(135deg, var(--primary), var(--secondary))';
      }
      if (name) name.textContent = displayName;
      if (dropdownAvatar) {
        dropdownAvatar.textContent = initials;
        dropdownAvatar.style.background = 'linear-gradient(135deg, var(--primary), var(--secondary))';
      }
      if (dropdownName) dropdownName.textContent = displayName;
      if (dropdownEmail) dropdownEmail.textContent = email;
    } else {
      if (avatar) avatar.textContent = '?';
      if (name) name.textContent = 'Tài khoản';
      if (dropdownAvatar) dropdownAvatar.textContent = '?';
      if (dropdownName) dropdownName.textContent = 'Chưa đăng nhập';
      if (dropdownEmail) dropdownEmail.textContent = '';
    }
  },

  showHeaderUser() {
    const headerUser = document.getElementById('headerUser');
    const headerGuest = document.getElementById('headerGuest');
    if (headerUser) headerUser.style.display = 'block';
    if (headerGuest) headerGuest.style.display = 'none';
  },

  showHeaderGuest() {
    const headerUser = document.getElementById('headerUser');
    const headerGuest = document.getElementById('headerGuest');
    if (headerUser) headerUser.style.display = 'none';
    if (headerGuest) headerGuest.style.display = 'flex';
  },

  setupUserMenu() {
    const trigger = document.getElementById('userMenuTrigger');
    const dropdown = document.getElementById('userDropdown');

    if (!trigger || !dropdown) return;

    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', !isOpen);
      dropdown.setAttribute('aria-hidden', isOpen);
    });

    // Close on outside click handled in app.js

    // Profile link
    const profileLink = document.getElementById('btnProfile');
    if (profileLink) {
      profileLink.addEventListener('click', e => {
        e.preventDefault();
        trigger.setAttribute('aria-expanded', 'false');
        dropdown.setAttribute('aria-hidden', 'true');
        MS_APP.ui.toast.info('Tính năng đang phát triển', 'Trang hồ sơ sẽ có sẵn sàng sớm');
      });
    }

    // Achievements link
    const achievementsLink = document.getElementById('btnAchievements');
    if (achievementsLink) {
      achievementsLink.addEventListener('click', e => {
        e.preventDefault();
        trigger.setAttribute('aria-expanded', 'false');
        dropdown.setAttribute('aria-hidden', 'true');
        window.location.href = 'pages/hanh-trinh.html'; // Tạm thời chuyển đến hành trình
      });
    }
  },

  setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const pageMap = {
      'index.html': 'dashboard',
      'hoc-toan.html': 'hoc-toan',
      'hanh-trinh.html': 'hanh-trinh',
      'ban-do-nang-luc.html': 'ban-do-nang-luc',
      'so-tay-loi.html': 'so-tay-loi',
      'phong-thi-nghiem.html': 'phong-thi-nghiem'
    };

    const activePage = pageMap[currentPage] || 'dashboard';

    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.page === activePage);
    });
  }
};

// =========================================
// Global Access
// =========================================
window.MS_Dashboard = MS_Dashboard;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_Dashboard;
}