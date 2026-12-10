/**
 * Math Smart - dashboard.js
 * Dashboard page logic - Progress, Chapters, Subsystems, Activity
 */

(function() {
  'use strict';

  // =========================================
  // STATE
  // =========================================
  let userData = null;
  let userStats = null;
  let dashboardData = null;
  let subsystemsData = [];

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    welcomeName: document.getElementById('welcomeName'),
    guestNotice: document.getElementById('guestNotice'),
    streakDays: document.getElementById('streakDays'),
    longestStreak: document.getElementById('longestStreak'),

    // Stats
    statStreak: document.getElementById('statStreak'),
    statLessons: document.getElementById('statLessons'),
    statBadges: document.getElementById('statBadges'),
    streakTrend: document.getElementById('streakTrend'),
    lessonsTrend: document.getElementById('lessonsTrend'),

    // Grids
    chaptersGrid: document.getElementById('chaptersGrid'),
    achievementsGrid: document.getElementById('dashboardAchievements'),
    subsystemsGrid: document.getElementById('subsystemsGrid'),
    continueLearning: document.getElementById('continueLearning'),
    activityList: document.getElementById('activityList'),
    emptyActivity: document.getElementById('emptyActivity')
  };

  // =========================================
  // SUBSYSTEMS CONFIG
  // =========================================
  const SUBSYSTEMS = [
    {
      id: 'hoc-toan',
      title: 'Học Toán',
      desc: 'Bài học và kiến thức theo chương trình Toán 10',
      icon: 'book-open',
      href: 'pages/hoc-toan.html',
      color: 'primary'
    },
    {
      id: 'luyen-tap',
      title: 'Luyện tập thông minh',
      desc: 'Rèn kỹ năng qua các bài luyện tập theo chương',
      icon: 'target',
      href: 'pages/lam-bai.html',
      color: 'success'
    },
    {
      id: 'ban-do-nang-luc',
      title: 'Bản đồ năng lực',
      desc: 'Theo dõi tiến độ và điểm mạnh theo chuyên đề',
      icon: 'chart',
      href: 'pages/ban-do-nang-luc.html',
      color: 'accent'
    },
    {
      id: 'phong-thi-nghiem',
      title: 'Phòng thí nghiệm Toán',
      desc: 'Khám phá mô phỏng và biểu diễn Toán học',
      icon: 'flask-conical',
      href: 'pages/phong-thi-nghiem.html',
      color: 'secondary'
    }
  ];

  // =========================================
  // ICONS MAP
  // =========================================
  const ICONS = {
    dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
    'book-open': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    'alert-triangle': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    'flask-conical': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2v6a2 2 0 0 0 .586 1.414l5 5A2 2 0 0 1 18.172 18H5.828a2 2 0 0 1-1.414-3.414l5-5A2 2 0 0 0 10 8V2"/><path d="M8 2h8"/><path d="M7 16h10"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19V5"/><path d="M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 2.5-2 2.5-2 5h.01"/><path d="M18 14.66V17c0 2.5-2 2.5-2 5h.01"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    parabola: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2C8 2 5 5 5 9s3 7 7 7 7-3 7-7-3-7-7-7z"/><path d="M12 6v6l4 4"/></svg>`,
    exponential: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18h18"/><path d="M3 12h18"/><path d="M3 6h18"/><path d="M12 3v15"/></svg>`,
    trigonometry: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20"/><path d="M12 12l5-5"/></svg>`,
    probability: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/><path d="M21 13.5V21m-6-7.5H21m-6 0V12"/></svg>`,
    geometry: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><path d="M12 22V12M22 8.5L12 15.5M2 8.5l10 7"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 22c4.2 0 7.5-3 7.5-7.2 0-3.1-1.8-5.8-4.9-8.3.2 2.3-.6 3.8-1.7 4.6C13.7 6.3 10.1 3.2 6 2c1.1 4.4-.1 6.6-1.7 9.1C3.2 12.8 3 14.1 3 15.3 3 19.2 6.1 22 10 22"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="12" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`,
    zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 2-3 8h7l-6 12 1-9H5l8-11z"/></svg>`
  };

  const DASHBOARD_BADGES = [
    { id: 'first_quiz', title: 'Bước đầu', description: 'Hoàn thành bài luyện tập đầu tiên', icon: 'book-open', image: 'first step.png' },
    { id: 'streak_3', title: 'Khởi động', description: 'Học liên tục 3 ngày', icon: 'flame', image: 'streak.png' },
    { id: 'streak_7', title: 'Kiên trì', description: 'Học liên tục 7 ngày', icon: 'flame', image: 'consistency.png' },
    { id: 'questions_10', title: 'Làm quen', description: 'Trả lời 10 câu hỏi', icon: 'target', image: 'correct.png' },
    { id: 'questions_100', title: 'Chuyên gia', description: 'Trả lời đúng 100 câu hỏi', icon: 'target', image: 'star.png' }
  ];

  let currentChapterId = null;

  // =========================================
  // UTILITIES
  // =========================================
  function formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  }

  function getIcon(name) {
    return ICONS[name] || '';
  }

  function getDashboardChapters() {
    if (dashboardData?.chapters?.length) return dashboardData.chapters;
    return typeof DEFAULT_MS_CHAPTERS !== 'undefined' ? DEFAULT_MS_CHAPTERS : [];
  }

  function getEarnedBadgeIds(gamification) {
    if (!Array.isArray(gamification?.badges)) return [];
    return [...new Set(gamification.badges.map(badge => typeof badge === 'string' ? badge : badge?.id).filter(Boolean))];
  }

  function createElement(html) {
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    return template.content.firstElementChild;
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
  // RENDER FUNCTIONS
  // =========================================
  function renderStreak() {
    const g = dashboardData?.gamification || {};
    if (elements.streakDays) elements.streakDays.textContent = g.streak || 0;
    if (elements.longestStreak) elements.longestStreak.textContent = `${g.longestStreak || 0} ngày`;
  }

  function renderStats() {
    const g = dashboardData?.gamification || {};
    const chapters = getDashboardChapters();
    const streak = g.streak || 0;
    const earnedBadgeIds = getEarnedBadgeIds(g);

    if (elements.statStreak) elements.statStreak.textContent = streak;
    if (elements.statBadges) elements.statBadges.textContent = formatNumber(earnedBadgeIds.length);

    // Calculate completed lessons from chapters
    let totalLessons = 0;
    let completedLessons = 0;
    chapters.forEach(c => {
      const chapterId = c.chapterId || c.id;
      const chapterLessons = c.totalLessons || (typeof DEFAULT_MS_LESSONS !== 'undefined' ? DEFAULT_MS_LESSONS[chapterId]?.length : 0) || 0;
      totalLessons += chapterLessons;
      completedLessons += Math.round((c.masteryPercent || 0) / 100 * chapterLessons);
    });

    if (elements.statLessons) elements.statLessons.textContent = completedLessons;

    // Trends
    if (elements.streakTrend) elements.streakTrend.textContent = `${streak} ngày liên tục`;
    if (elements.lessonsTrend) elements.lessonsTrend.textContent = `${completedLessons}/${totalLessons} bài`;
  }

  function renderChapters() {
    if (!elements.chaptersGrid) return;

    elements.chaptersGrid.innerHTML = '';
    const chapters = getDashboardChapters();

    chapters.forEach((chapter, index) => {
      const chapterId = chapter.chapterId || chapter.id;
      const chapterTitle = chapter.chapterTitle || chapter.title || `Chương ${index + 1}`;
      const chapterDesc = chapter.shortDesc || chapter.description || '';
      const mastery = Math.min(100, Math.max(0, chapter.masteryPercent || 0));
      const isLocked = false;
      const hasProgress = mastery > 0;
      const chapterHref = `pages/hoc-toan.html?chapter=${encodeURIComponent(chapterId)}`;

      const card = createElement(`
        <article class="chapter-card dashboard-chapter-card ${isLocked ? 'locked' : ''}" data-chapter="${chapterId}" style="animation-delay: ${index * 60}ms">
          <div class="chapter-icon">
            ${getIcon(chapter.chapterIcon || 'parabola')}
          </div>
          <h3 class="chapter-title">${chapterTitle}</h3>
          <p class="chapter-desc">${chapterDesc}</p>
          <div class="chapter-stats">
            <span class="chapter-stat">
              ${getIcon('book-open')}
              <span>${chapter.totalLessons || (typeof DEFAULT_MS_LESSONS !== 'undefined' ? DEFAULT_MS_LESSONS[chapterId]?.length : 0) || 0} bài học</span>
            </span>
          </div>
          <div class="chapter-progress">
            <div class="progress-bar chapter-progress-bar">
              <div class="progress-fill" style="width: ${mastery}%"></div>
            </div>
            <div class="chapter-progress-text">
              <span>${mastery}% hoàn thành</span>
            </div>
          </div>
          <div class="chapter-actions">
            <a href="${isLocked ? '#' : chapterHref}" class="btn btn-primary btn-sm ${isLocked ? 'disabled' : ''}" ${isLocked ? 'aria-disabled="true" tabindex="-1"' : ''}>
              ${isLocked ? 'Đã khóa' : hasProgress ? 'Tiếp tục học' : 'Bắt đầu học'}
            </a>
          </div>
        </article>
      `);

      elements.chaptersGrid.appendChild(card);
    });
  }

  function renderAchievements() {
    if (!elements.achievementsGrid) return;

    const earnedBadges = dashboardData?.gamification?.badges;
    const badgeEntries = Array.isArray(earnedBadges) ? earnedBadges : [];
    const badgesById = new Map(DASHBOARD_BADGES.map(badge => [badge.id, badge]));
    const recentBadges = badgeEntries.slice(-3).reverse().map(entry => {
      const id = typeof entry === 'string' ? entry : entry?.id;
      const knownBadge = badgesById.get(id);
      if (knownBadge) return knownBadge;
      if (entry && typeof entry === 'object' && (entry.name || entry.title)) {
        return {
          title: entry.name || entry.title,
          description: entry.description || entry.desc || 'Huy hiệu đã nhận',
          icon: 'trophy'
        };
      }
      return {
        title: 'Huy hiệu đã nhận',
        description: 'Bạn đã đạt được một cột mốc học tập.',
        icon: 'trophy'
      };
    });

    if (recentBadges.length === 0) {
      elements.achievementsGrid.innerHTML = `
        <div class="dashboard-empty">
          <span class="dashboard-empty-icon" aria-hidden="true">${getIcon('trophy')}</span>
          <p class="dashboard-empty-title">Chưa có huy hiệu</p>
          <p class="dashboard-empty-copy">Hoàn thành một cột mốc học tập để nhận huy hiệu đầu tiên.</p>
        </div>
      `;
      return;
    }

    const list = document.createElement('div');
    list.className = 'dashboard-earned-list';
    recentBadges.forEach(badge => {
      const card = document.createElement('article');
      card.className = 'dashboard-earned-badge';

      const icon = document.createElement('span');
      icon.className = 'dashboard-earned-badge-icon';
      icon.setAttribute('aria-hidden', 'true');
      if (badge.image) {
        const image = document.createElement('img');
        image.src = `assets/icons/${encodeURIComponent(badge.image)}`;
        image.alt = '';
        icon.appendChild(image);
      } else {
        icon.innerHTML = getIcon(badge.icon);
      }

      const copy = document.createElement('span');
      copy.className = 'dashboard-earned-badge-copy';

      const title = document.createElement('strong');
      title.textContent = badge.title;
      const description = document.createElement('span');
      description.textContent = badge.description;

      copy.append(title, description);
      card.append(icon, copy);
      list.appendChild(card);
    });
    elements.achievementsGrid.replaceChildren(list);
  }

  function renderSubsystems() {
    if (!elements.subsystemsGrid) return;

    elements.subsystemsGrid.innerHTML = '';

    SUBSYSTEMS.forEach(sys => {
      const card = createElement(`
        <a class="dashboard-quick-card" href="${sys.href}">
          <span class="dashboard-quick-icon">
            ${getIcon(sys.icon)}
          </span>
          <span class="dashboard-quick-copy">
            <strong class="dashboard-quick-title">${sys.title}</strong>
            <span class="dashboard-quick-description">${sys.desc}</span>
          </span>
          <svg class="dashboard-quick-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      `);

      elements.subsystemsGrid.appendChild(card);
    });
  }

  function renderWelcome() {
    if (!elements.welcomeName) return;
    const profile = dashboardData?.profile;
    const name = profile?.fullName || profile?.username || userData?.name || 'bạn';
    elements.welcomeName.textContent = name;
  }

  function renderContinueLearning() {
    if (!elements.continueLearning) return;

    elements.continueLearning.innerHTML = `
      <div class="dashboard-empty">
        <span class="dashboard-empty-icon" aria-hidden="true">${getIcon('book-open')}</span>
        <p class="dashboard-empty-title">Chưa có bài học đang dở</p>
        <p class="dashboard-empty-copy">Chọn một bài trong Học Toán để bắt đầu học ngay.</p>
        <a href="pages/hoc-toan.html" class="btn btn-primary btn-sm">Mở bài học</a>
      </div>
    `;
  }

  function renderActivities() {
    if (!elements.activityList) return;

    if (!dashboardData?.recentQuizzes || dashboardData.recentQuizzes.length === 0) {
      elements.activityList.innerHTML = `
        <div class="empty-state" id="emptyActivity">
          <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <h3 class="empty-state-title">Chưa có hoạt động</h3>
          <p class="empty-state-message">Hãy bắt đầu học Toán 10 để xem tiến độ của bạn tại đây!</p>
          <a href="pages/hoc-toan.html" class="btn btn-primary">Bắt đầu ngay</a>
        </div>
      `;
      return;
    }

    const html = dashboardData.recentQuizzes.map(q => `
      <article class="activity-item">
        <div class="activity-icon ${q.passed ? 'success' : 'danger'}">
          ${getIcon('clipboard-check')}
        </div>
        <div class="activity-content">
          <p class="activity-title">${q.passed ? 'Đạt' : 'Chưa đạt'} bài luyện tập</p>
          <p class="activity-meta">Điểm: ${q.score}/100</p>
        </div>
        <span class="activity-time">${new Date(q.createdAt).toLocaleString('vi-VN')}</span>
      </article>
    `).join('');

    elements.activityList.innerHTML = html;
  }

  function renderUserAvatar() {
    const profile = dashboardData?.profile;
    if (!profile) return;

    const avatars = document.querySelectorAll('.avatar:not([data-static])');
    avatars.forEach(avatar => {
      if (profile.avatarUrl) {
        avatar.innerHTML = `<img src="${profile.avatarUrl}" alt="${profile.fullName || 'User'}" loading="lazy">`;
      } else {
        avatar.textContent = profile.fullName?.charAt(0).toUpperCase() || profile.username?.charAt(0).toUpperCase() || 'U';
      }
    });

    const names = document.querySelectorAll('.user-name, .dropdown-name');
    names.forEach(el => el.textContent = profile.fullName || profile.username || 'Học sinh');

    const emails = document.querySelectorAll('.dropdown-email');
    emails.forEach(el => el.textContent = profile.username || '');
  }

  // =========================================
  // DATA FETCHING
  // =========================================
  async function loadDashboardData() {
    try {
      if (window.MS_Auth?.isGuest()) {
        const stored = localStorage.getItem('ms_user') || sessionStorage.getItem('ms_user');
        userData = stored ? JSON.parse(stored) : null;
        return null;
      }

      // Get current user
      const session = window.MS_Supabase?.getClient()?.auth?.getSession();
      let userId = null;

      if (session) {
        const { data: { session: currentSession } } = await session;
        userId = currentSession?.user?.id;
      }

      // Fallback to localStorage demo
      if (!userId) {
        const stored = localStorage.getItem('ms_user') || sessionStorage.getItem('ms_user');
        if (stored) {
          const storedUser = JSON.parse(stored);
          if (storedUser?.id !== 'demo-user') {
            userData = storedUser;
            userId = userData.id;
          }
        }
      }

      if (!userId) return null;

      // Fetch from Supabase via RPC
      if (window.MS_Supabase?.isConfigured && userId) {
        try {
          const { data, error } = await window.MS_Supabase.getUserDashboard(userId);

          if (data?.profile && !error) {
            dashboardData = data;
            userData = {
              ...data.profile
            };
            localStorage.setItem('ms_user', JSON.stringify(userData));
            return dashboardData;
          }
        } catch (e) {
          console.log('[Dashboard] Supabase fetch failed, using local data');
        }
      }

      // Fallback to localStorage
      return dashboardData || userData;
    } catch (e) {
      console.error('[Dashboard] Failed to load user data', e);
      return null;
    }
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[Dashboard] Initializing...');

    elements.guestNotice?.classList.toggle('hidden', !window.MS_Auth?.isGuest());
    await loadDashboardData();

    // Render all sections
    renderWelcome();
    renderStreak();
    renderContinueLearning();
    renderAchievements();
    renderSubsystems();
    renderUserAvatar();

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    console.log('[Dashboard] Initialized');
  }

  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-slide-up');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.stat-card, .chapter-card, .subsystem-card').forEach(el => {
      observer.observe(el);
    });
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_Dashboard = {
    init,
    refresh: async () => {
      await loadDashboardData();
      renderWelcome();
      renderStreak();
      renderContinueLearning();
      renderAchievements();
      renderSubsystems();
      renderUserAvatar();
    },
    getUserData: () => userData,
    getDashboardData: () => dashboardData
  };

})();