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
  let chaptersData = [];
  let subsystemsData = [];
  let activitiesData = [];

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
      enabled: false,
      badge: 'Sắp ra mắt'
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
  const ICONS = window.Navigation?.getIcon ? {} : {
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

  function calculateLevel(xp) {
    return Math.floor(Math.sqrt(xp / 100)) + 1;
  }

  function xpForNextLevel(level) {
    return (level * level) * 100;
  }

  function xpForCurrentLevel(level) {
    return ((level - 1) * (level - 1)) * 100;
  }

  function getIcon(name) {
    return ICONS[name] || '';
  }

  function createElement(html) {
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    return template.content.firstElementChild;
  }

  // =========================================
  // RENDER FUNCTIONS
  // =========================================
  function renderXPBar() {
    if (!userData) return;

    const xp = userData.xp || 0;
    const level = calculateLevel(xp);
    const currentLevelXP = xpForCurrentLevel(level);
    const nextLevelXP = xpForNextLevel(level);
    const progressXP = xp - currentLevelXP;
    const neededXP = nextLevelXP - currentLevelXP;
    const percent = Math.min(100, Math.max(0, (progressXP / neededXP) * 100));

    // Update elements
    if (elements.levelBadge) elements.levelBadge.textContent = level;
    if (elements.levelLabel) elements.levelLabel.textContent = `Cấp ${level}`;
    if (elements.xpText) elements.xpText.textContent = `${formatNumber(progressXP)} / ${formatNumber(neededXP)} XP`;
    if (elements.xpFill) {
      elements.xpFill.style.width = `${percent}%`;
      elements.xpFill.setAttribute('aria-valuenow', Math.round(percent));
    }
    if (elements.todayXP) elements.todayXP.textContent = formatNumber(userData.todayXP || 0);
    if (elements.streakDays) elements.streakDays.textContent = userData.streak || 0;
  }

  function renderStats() {
    if (!userData || !userStats) return;

    const xp = userData.xp || 0;
    const level = calculateLevel(xp);

    if (elements.statXP) elements.statXP.textContent = formatNumber(xp);
    if (elements.statLevel) elements.statLevel.textContent = level;
    if (elements.statStreak) elements.statStreak.textContent = userData.streak || 0;
    if (elements.statLessons) elements.statLessons.textContent = userStats.completedLessons || 0;

    // Trends
    if (elements.xpTrend) elements.xpTrend.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="stat-trend-icon"><polyline points="23 6 13.5 15.5 8.5 10.5"/></svg>+${formatNumber(userData.todayXP || 0)} hôm nay`;
    if (elements.levelTrend) {
      const nextLevelXP = xpForNextLevel(level);
      const needed = nextLevelXP - xp;
      elements.levelTrend.textContent = `Cần ${formatNumber(needed)} XP để lên cấp ${level + 1}`;
    }
    if (elements.streakTrend) elements.streakTrend.textContent = `${userData.streak || 0} ngày liên tục`;
    if (elements.lessonsTrend) elements.lessonsTrend.textContent = `${userStats.completedLessons || 0}/${MS_LessonsUtils.getTotalLessons()} bài`;
  }

  function renderChapters() {
    if (!elements.chaptersGrid) return;

    const publishedChapters = window.MS_ChaptersUtils.getPublished();

    elements.chaptersGrid.innerHTML = '';

    publishedChapters.forEach((chapter, index) => {
      const chapterStats = userStats?.chapterProgress?.[chapter.id] || { completed: 0, total: chapter.lessonsCount, progress: 0 };
      const isLocked = index > 0 && (!userStats?.chapterProgress?.[publishedChapters[index - 1].id]?.completed);

      const card = createElement(`
        <article class="chapter-card ${isLocked ? 'locked' : ''}" data-chapter="${chapter.id}" style="animation-delay: ${index * 60}ms">
          <div class="chapter-icon" style="background: ${chapter.color}; color: white;">
            ${getIcon(chapter.icon)}
          </div>
          <h3 class="chapter-title">${chapter.title}</h3>
          <p class="chapter-desc">${chapter.description}</p>
          <div class="chapter-stats">
            <span class="chapter-stat">
              ${getIcon('book-open')}
              <span>${chapterStats.completed}/${chapterStats.total} bài</span>
            </span>
            <span class="chapter-stat">
              ${getIcon('trophy')}
              <span>${chapter.xpReward} XP</span>
            </span>
          </div>
          <div class="chapter-progress">
            <div class="progress-bar chapter-progress-bar">
              <div class="progress-fill" style="width: ${chapterStats.progress}%"></div>
            </div>
            <div class="chapter-progress-text">
              <span>${chapterStats.progress}% hoàn thành</span>
              <span>${chapterStats.completed}/${chapterStats.total}</span>
            </div>
          </div>
          <div class="chapter-actions">
            <a href="${isLocked ? '#' : chapter.slug ? `hoc-toan.html?chapter=${chapter.slug}` : '#'}" class="btn btn-primary btn-sm ${isLocked ? 'disabled' : ''}" ${isLocked ? 'aria-disabled="true"' : ''}>
              ${isLocked ? 'Đã khóa' : 'Vào học'}
            </a>
            <a href="${isLocked ? '#' : chapter.slug ? `hanh-trinh.html?chapter=${chapter.id}` : '#'}" class="btn btn-outline-primary btn-sm ${isLocked ? 'disabled' : ''}" ${isLocked ? 'aria-disabled="true"' : ''}>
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

    if (!activitiesData || activitiesData.length === 0) {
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

    const html = activitiesData.map(activity => `
      <article class="activity-item">
        <div class="activity-icon ${activity.type}">
          ${getIcon(activity.icon)}
        </div>
        <div class="activity-content">
          <p class="activity-title">${activity.title}</p>
          <p class="activity-meta">${activity.meta}</p>
        </div>
        <span class="activity-time">${activity.time}</span>
      </article>
    `).join('');

    elements.activityList.innerHTML = html;
  }

  function renderUserAvatar() {
    const user = userData;
    if (!user) return;

    const avatars = document.querySelectorAll('.avatar:not([data-static])');
    avatars.forEach(avatar => {
      if (user.avatar) {
        avatar.innerHTML = `<img src="${user.avatar}" alt="${user.name}" loading="lazy">`;
      } else {
        avatar.textContent = user.name?.charAt(0).toUpperCase() || 'U';
      }
    });

    const names = document.querySelectorAll('.user-name, .dropdown-name');
    names.forEach(el => el.textContent = user.name || 'Học sinh');

    const emails = document.querySelectorAll('.dropdown-email');
    emails.forEach(el => el.textContent = user.email || '');
  }

  // =========================================
  // DATA FETCHING
  // =========================================
  async function loadUserData() {
    try {
      // Try to get from localStorage first (demo mode)
      const stored = localStorage.getItem('ms_user') || sessionStorage.getItem('ms_user');
      if (stored) {
        userData = JSON.parse(stored);
      }

      // If no local data, create demo user
      if (!userData) {
        userData = {
          id: 'demo-user',
          name: 'Học sinh Demo',
          email: 'demo@mathsmart.vn',
          avatar: null,
          xp: 1250,
          streak: 7,
          todayXP: 150,
          level: calculateLevel(1250),
          createdAt: new Date().toISOString()
        };
        localStorage.setItem('ms_user', JSON.stringify(userData));
      }

      // Try to fetch from Supabase if configured
      if (window.MS_Supabase?.isConfigured) {
        try {
          const { data, error } = await window.MS_Supabase.client
            .from('user_profiles')
            .select('*')
            .eq('id', userData.id)
            .single();

          if (data && !error) {
            userData = { ...userData, ...data };
            localStorage.setItem('ms_user', JSON.stringify(userData));
          }
        } catch (e) {
          console.log('[Dashboard] Supabase fetch failed, using local data');
        }
      }

      return userData;
    } catch (e) {
      console.error('[Dashboard] Failed to load user data', e);
      return null;
    }
  }

  async function loadUserStats() {
    try {
      // Demo stats
      userStats = {
        completedLessons: 8,
        totalQuizzes: 24,
        averageScore: 82,
        chapterProgress: {
          chapter_01: { completed: 4, total: 4, progress: 100 },
          chapter_02: { completed: 3, total: 4, progress: 75 },
          chapter_03: { completed: 1, total: 2, progress: 50 },
          chapter_04: { completed: 0, total: 2, progress: 0 },
          chapter_05: { completed: 0, total: 2, progress: 0 }
        },
        recentActivity: [
          { type: 'lesson', icon: 'book-open', title: 'Hoàn thành bài: Hàm số bậc hai', meta: 'Chương 1 • Bài 3', time: '2 giờ trước' },
          { type: 'quiz', icon: 'clipboard-check', title: 'Làm bài kiểm tra cấp độ 2', meta: 'Điểm: 85/100', time: '1 ngày trước' },
          { type: 'achievement', icon: 'trophy', title: 'Mở khóa huy hiệu: "Người khai phá"', meta: 'Hoàn thành 5 bài học', time: '3 ngày trước' },
          { type: 'streak', icon: 'calendar', title: 'Duy trì streak 7 ngày', meta: 'Tích lũy 150 XP hôm nay', time: 'Hôm nay' }
        ]
      };

      // Try Supabase
      if (window.MS_Supabase?.isConfigured && userData?.id) {
        try {
          const { data, error } = await window.MS_Supabase.client
            .from('user_stats')
            .select('*')
            .eq('user_id', userData.id)
            .single();

          if (data && !error) {
            userStats = { ...userStats, ...data };
          }
        } catch (e) {
          console.log('[Dashboard] Stats fetch failed, using demo data');
        }
      }

      activitiesData = userStats.recentActivity || [];
      return userStats;
    } catch (e) {
      console.error('[Dashboard] Failed to load stats', e);
      return null;
    }
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[Dashboard] Initializing...');

    // Load data
    await Promise.all([
      loadUserData(),
      loadUserStats()
    ]);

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
    refresh: () => {
      loadUserData().then(() => {
        renderXPBar();
        renderStats();
        renderChapters();
        renderUserAvatar();
      });
      loadUserStats().then(() => {
        renderActivities();
      });
    },
    addXP: (amount) => {
      if (userData) {
        userData.xp = (userData.xp || 0) + amount;
        userData.todayXP = (userData.todayXP || 0) + amount;
        localStorage.setItem('ms_user', JSON.stringify(userData));
        renderXPBar();
        renderStats();
        // Show toast
        if (window.showToast) {
          window.showToast(`+${amount} XP`, 'success');
        }
      }
    },
    getUserData: () => userData,
    getUserStats: () => userStats
  };

})();