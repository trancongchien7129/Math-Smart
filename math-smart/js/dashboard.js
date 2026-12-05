/**
 * Math Smart - dashboard.js
 * Dashboard page logic - XP, Stats, Chapters, Subsystems, Activity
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
    // XP & Level
    levelBadge: document.getElementById('levelBadge'),
    levelLabel: document.getElementById('levelLabel'),
    xpText: document.getElementById('xpText'),
    xpFill: document.getElementById('xpFill'),
    todayXP: document.getElementById('todayXP'),
    streakDays: document.getElementById('streakDays'),

    // Stats
    statXP: document.getElementById('statXP'),
    statLevel: document.getElementById('statLevel'),
    statStreak: document.getElementById('statStreak'),
    statLessons: document.getElementById('statLessons'),
    xpTrend: document.getElementById('xpTrend'),
    levelTrend: document.getElementById('levelTrend'),
    streakTrend: document.getElementById('streakTrend'),
    lessonsTrend: document.getElementById('lessonsTrend'),

    // Grids
    chaptersGrid: document.getElementById('chaptersGrid'),
    subsystemsGrid: document.getElementById('subsystemsGrid'),
    activityList: document.getElementById('activityList'),
    emptyActivity: document.getElementById('emptyActivity')
  };

  // =========================================
  // SUBSYSTEMS CONFIG
  // =========================================
  const SUBSYSTEMS = [
    {
      id: 'hoc-toan',
      title: 'Học Toán 10',
      desc: 'Lý thuyết, công thức, ví dụ minh họa theo chương trình sách giáo khoa',
      icon: 'book-open',
      href: 'hoc-toan.html',
      color: 'primary',
      enabled: true
    },
    {
      id: 'hanh-trinh',
      title: 'Hành trình 5 cấp độ',
      desc: 'Luyện tập từ cơ bản đến nâng cao, mở khóa cấp độ mới khi đạt 70%',
      icon: 'map',
      href: 'hanh-trinh.html',
      color: 'success',
      enabled: true
    },
    {
      id: 'ban-do-nang-luc',
      title: 'Bản đồ năng lực',
      desc: 'Theo dõi điểm mạnh, điểm yếu theo chuyên đề, nhận gợi ý ôn tập thông minh',
      icon: 'target',
      href: 'ban-do-nang-luc.html',
      color: 'accent',
      enabled: true
    },
    {
      id: 'so-tay-loi',
      title: 'Sổ tay lỗi sai',
      desc: 'Ghi nhớ câu sai, xem lời giải, theo dõi quá trình khắc phục lỗi theo chuyên đề',
      icon: 'alert-triangle',
      href: 'so-tay-loi.html',
      color: 'danger',
      enabled: true
    },
    {
      id: 'phong-thi-nghiem',
      title: 'Phòng thí nghiệm Toán',
      desc: 'Mô phỏng tương tác: đồ thị hàm số, hình học, xác suất thống kê',
      icon: 'flask-conical',
      href: 'phong-thi-nghiem.html',
      color: 'secondary',
      enabled: true
    },
    {
      id: 'thanh-tich',
      title: 'Thành tích & Huy hiệu',
      desc: 'Bộ sưu tập huy hiệu, bảng xếp hạng, thử thách hàng ngày',
      icon: 'trophy',
      href: 'thanh-tich.html',
      color: 'accent',
      enabled: true
    },
    {
      id: 'community',
      title: 'Math Community',
      desc: 'Diễn đàn hỏi đáp, chia sẻ kinh nghiệm, thi đấu cùng bạn bè',
      icon: 'users',
      href: '#',
      color: 'primary',
      enabled: false,
      badge: 'Sắp ra mắt'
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
    'flask-conical': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 2v7.31"/><path d="M14 2v7.31"/><path d="M8.5 2h7"/><path d="M7 9.31a5 5 0 0 0 10 0"/><path d="M12 14v6"/><path d="M8 20h8"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 2.5-2 2.5-2 5h.01"/><path d="M18 14.66V17c0 2.5-2 2.5-2 5h.01"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    parabola: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2C8 2 5 5 5 9s3 7 7 7 7-3 7-7-3-7-7-7z"/><path d="M12 6v6l4 4"/></svg>`,
    exponential: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18h18"/><path d="M3 12h18"/><path d="M3 6h18"/><path d="M12 3v15"/></svg>`,
    trigonometry: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20"/><path d="M12 12l5-5"/></svg>`,
    probability: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/><path d="M21 13.5V21m-6-7.5H21m-6 0V12"/></svg>`,
    geometry: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><path d="M12 22V12M22 8.5L12 15.5M2 8.5l10 7"/></svg>`
  };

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
  function renderXPBar() {
    if (!dashboardData?.gamification) return;

    const g = dashboardData.gamification;
    const level = g.level || 1;
    const currentXP = g.currentXP || 0;
    const xpToNextLevel = g.xpToNextLevel || 115;
    const percent = Math.min(100, Math.max(0, (currentXP / xpToNextLevel) * 100));

    if (elements.levelBadge) elements.levelBadge.textContent = level;
    if (elements.levelLabel) elements.levelLabel.textContent = `Cấp ${level}`;
    if (elements.xpText) elements.xpText.textContent = `${formatNumber(currentXP)} / ${formatNumber(xpToNextLevel)} XP`;
    if (elements.xpFill) {
      elements.xpFill.style.width = `${percent}%`;
      elements.xpFill.setAttribute('aria-valuenow', Math.round(percent));
    }
    if (elements.todayXP) elements.todayXP.textContent = formatNumber(g.stats?.todayXP || 0);
    if (elements.streakDays) elements.streakDays.textContent = g.streak || 0;
  }

  function renderStats() {
    if (!dashboardData?.gamification || !dashboardData?.chapters) return;

    const g = dashboardData.gamification;
    const xp = g.totalXP || 0;
    const level = g.level || 1;
    const streak = g.streak || 0;

    if (elements.statXP) elements.statXP.textContent = formatNumber(xp);
    if (elements.statLevel) elements.statLevel.textContent = level;
    if (elements.statStreak) elements.statStreak.textContent = streak;

    // Calculate completed lessons from chapters
    let totalLessons = 0;
    let completedLessons = 0;
    dashboardData.chapters.forEach(c => {
      totalLessons += c.totalLessons || 4;
      completedLessons += Math.round((c.masteryPercent || 0) / 100 * (c.totalLessons || 4));
    });

    if (elements.statLessons) elements.statLessons.textContent = completedLessons;

    // Trends
    if (elements.xpTrend) elements.xpTrend.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="stat-trend-icon"><polyline points="23 6 13.5 15.5 8.5 10.5"/></svg>+${formatNumber(g.stats?.todayXP || 0)} hôm nay`;
    if (elements.levelTrend) {
      const needed = g.xpToNextLevel - g.currentXP;
      elements.levelTrend.textContent = `Cần ${formatNumber(needed)} XP để lên cấp ${level + 1}`;
    }
    if (elements.streakTrend) elements.streakTrend.textContent = `${streak} ngày liên tục`;
    if (elements.lessonsTrend) elements.lessonsTrend.textContent = `${completedLessons}/${totalLessons} bài`;
  }

  function renderChapters() {
    if (!elements.chaptersGrid || !dashboardData?.chapters) return;

    elements.chaptersGrid.innerHTML = '';

    dashboardData.chapters.forEach((chapter, index) => {
      const mastery = chapter.masteryPercent || 0;
      const levelsCompleted = chapter.levelsCompleted || 0;
      const isLocked = index > 0 && (dashboardData.chapters[index - 1]?.masteryPercent || 0) < 70;

      const card = createElement(`
        <article class="chapter-card ${isLocked ? 'locked' : ''}" data-chapter="${chapter.chapterId}" style="animation-delay: ${index * 60}ms">
          <div class="chapter-icon" style="background: var(--${['primary','success','accent','danger','secondary','warning'][index % 6]}); color: white;">
            ${getIcon(chapter.chapterIcon || 'parabola')}
          </div>
          <h3 class="chapter-title">${chapter.chapterTitle}</h3>
          <p class="chapter-desc">${chapter.shortDesc || ''}</p>
          <div class="chapter-stats">
            <span class="chapter-stat">
              ${getIcon('book-open')}
              <span>${chapter.totalLessons || 4} bài</span>
            </span>
            <span class="chapter-stat">
              ${getIcon('trophy')}
              <span>${chapter.totalLevels || 5} cấp độ</span>
            </span>
          </div>
          <div class="chapter-progress">
            <div class="progress-bar chapter-progress-bar">
              <div class="progress-fill" style="width: ${mastery}%"></div>
            </div>
            <div class="chapter-progress-text">
              <span>${mastery}% hoàn thành</span>
              <span>${levelsCompleted}/${chapter.totalLevels || 5} cấp độ</span>
            </div>
          </div>
          <div class="chapter-actions">
            <a href="${isLocked ? '#' : `hoc-toan.html?chapter=${chapter.chapterId}`}" class="btn btn-primary btn-sm ${isLocked ? 'disabled' : ''}" ${isLocked ? 'aria-disabled="true"' : ''}>
              ${isLocked ? 'Đã khóa' : 'Vào học'}
            </a>
            <a href="${isLocked ? '#' : `hanh-trinh.html?chapter=${chapter.chapterId}`}" class="btn btn-outline-primary btn-sm ${isLocked ? 'disabled' : ''}" ${isLocked ? 'aria-disabled="true"' : ''}>
              Luyện tập
            </a>
          </div>
        </article>
      `);

      elements.chaptersGrid.appendChild(card);
    });
  }

  function renderSubsystems() {
    if (!elements.subsystemsGrid) return;

    elements.subsystemsGrid.innerHTML = '';

    SUBSYSTEMS.forEach((sys, index) => {
      const card = createElement(`
        <article class="subsystem-card ${!sys.enabled ? 'disabled' : ''}" style="animation-delay: ${index * 60}ms">
          <div class="subsystem-icon ${sys.color}">
            ${getIcon(sys.icon)}
          </div>
          <h3 class="subsystem-title">${sys.title}</h3>
          <p class="subsystem-desc">${sys.desc}</p>
          ${sys.enabled
            ? `<a href="${sys.href}" class="btn btn-${sys.color} btn-block">${sys.badge || 'Vào ngay'}</a>`
            : `<span class="badge badge-neutral">${sys.badge || 'Sắp ra mắt'}</span>`
          }
        </article>
      `);

      elements.subsystemsGrid.appendChild(card);
    });
  }

  function renderActivities() {
    if (!elements.activityList) return;

    if (!dashboardData?.recentQuizzes || dashboardData.recentQuizzes.length === 0) {
      elements.activityList.innerHTML = `
        <div class="empty-state" id="emptyActivity">
          <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <h3 class="empty-state-title">Chưa có hoạt động</h3>
          <p class="empty-state-message">Hãy bắt đầu học Toán 10 để xem tiến độ của bạn tại đây!</p>
          <a href="hanh-trinh.html" class="btn btn-primary">Bắt đầu ngay</a>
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
          <p class="activity-title">${q.passed ? 'Đạt' : 'Chưa đạt'} bài kiểm tra cấp độ ${q.level}</p>
          <p class="activity-meta">Điểm: ${q.score}/100 • ${q.xpEarned} XP</p>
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
          userData = JSON.parse(stored);
          userId = userData.id;
        }
      }

      // Create demo user if needed
      if (!userId) {
        userData = {
          id: 'demo-user',
          name: 'Học sinh Demo',
          email: 'demo@mathsmart.vn',
          avatar: null,
          xp: 1250,
          streak: 7,
          todayXP: 150,
          level: 4,
          createdAt: new Date().toISOString()
        };
        localStorage.setItem('ms_user', JSON.stringify(userData));
        return userData;
      }

      // Fetch from Supabase via RPC
      if (window.MS_Supabase?.isConfigured && userId) {
        try {
          const { data, error } = await window.MS_Supabase.getUserDashboard(userId);

          if (data && !error) {
            dashboardData = data;
            userData = data.profile;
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

    await loadDashboardData();

    // Render all sections
    renderXPBar();
    renderStats();
    renderChapters();
    renderSubsystems();
    renderActivities();
    renderUserAvatar();

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    // Animate stat cards on scroll
    initScrollAnimations();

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
      renderXPBar();
      renderStats();
      renderChapters();
      renderActivities();
      renderUserAvatar();
    },
    addXP: (amount) => {
      if (userData) {
        userData.xp = (userData.xp || 0) + amount;
        userData.todayXP = (userData.todayXP || 0) + amount;
        localStorage.setItem('ms_user', JSON.stringify(userData));
        renderXPBar();
        renderStats();
        showToast(`+${amount} XP`, 'success');
      }
    },
    getUserData: () => userData,
    getDashboardData: () => dashboardData
  };

})();