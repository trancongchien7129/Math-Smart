/**
 * Math Smart - Navigation Controller
 * Handles sidebar, bottom nav, page routing, responsive layout
 */

(function() {
  const ROOT_PREFIX = /(?:^|\/)pages\/[^/]+$/i.test(window.location.pathname) ? '' : 'pages/';
  const ASSET_PREFIX = /(?:^|\/)pages\/[^/]+$/i.test(window.location.pathname) ? '../assets/' : 'assets/';
  function adjustHref(href) { if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('../') || href.startsWith('pages/')) return href; if (href === 'index.html') return ROOT_PREFIX ? 'index.html' : '../index.html'; return ROOT_PREFIX + href; }
  'use strict';

  // =========================================
  // CONFIGURATION
  // =========================================
  const NAV_CONFIG = {
    breakpoint: 1024,
    sidebarWidth: 260,
    sidebarCollapsedWidth: 72,
    bottomNavHeight: 72,
    headerHeight: 64,
    animationDuration: 250,
    storageKeys: {
      sidebarCollapsed: 'ms_sidebar_collapsed',
      activePage: 'ms_active_page',
      theme: 'ms_theme'
    }
  };

  // Navigation menu items - matches SPECC curriculum
  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Tổng quan', icon: 'dashboard', href: 'index.html', roles: ['student', 'teacher', 'parent'] },
    { id: 'learning', label: 'Học tập', icon: 'book-open', href: 'hoc-toan.html', roles: ['student'] },
    { id: 'journey', label: 'Hành trình', icon: 'map', href: 'hanh-trinh.html', roles: ['student'] },
    { id: 'quiz', label: 'Làm bài', icon: 'clipboard-check', href: 'lam-bai.html', roles: ['student'] },
    { id: 'competency', label: 'Bản đồ năng lực', icon: 'target', href: 'ban-do-nang-luc.html', roles: ['student', 'teacher', 'parent'] },
    { id: 'mistakes', label: 'Sổ tay lỗi', icon: 'alert-triangle', href: 'so-tay-loi.html', roles: ['student'] },
    { id: 'lab', label: 'Phòng thí nghiệm', icon: 'flask-conical', href: 'phong-thi-nghiem.html', roles: ['student', 'teacher'] },
    { id: 'achievements', label: 'Thành tích', icon: 'trophy', href: 'thanh-tich.html', roles: ['student', 'parent'] },
    { id: 'settings', label: 'Cài đặt', icon: 'settings', href: 'cai-dat.html', roles: ['student', 'teacher', 'parent'] }
  ];

  // Bottom nav items (5 tabs for mobile)
  const BOTTOM_NAV_ITEMS = [
    { id: 'dashboard', label: 'Tổng quan', icon: 'dashboard', href: 'index.html' },
    { id: 'learning', label: 'Học tập', icon: 'book-open', href: 'hoc-toan.html' },
    { id: 'journey', label: 'Hành trình', icon: 'map', href: 'hanh-trinh.html' },
    { id: 'competency', label: 'Năng lực', icon: 'target', href: 'ban-do-nang-luc.html' },
    { id: 'more', label: 'Thêm', icon: 'more-horizontal', href: '#', isMore: true }
  ];

  // More menu items (for bottom nav "more" tab)
  const MORE_MENU_ITEMS = [
    { id: 'quiz', label: 'Làm bài', icon: 'clipboard-check', href: 'lam-bai.html' },
    { id: 'mistakes', label: 'Sổ tay lỗi', icon: 'alert-triangle', href: 'so-tay-loi.html' },
    { id: 'lab', label: 'Phòng thí nghiệm', icon: 'flask-conical', href: 'phong-thi-nghiem.html' },
    { id: 'achievements', label: 'Thành tích', icon: 'trophy', href: 'thanh-tich.html' },
    { id: 'settings', label: 'Cài đặt', icon: 'settings', href: 'cai-dat.html' }
  ];

  // =========================================
  // ICON SVG MAP
  // =========================================
  const ICONS = {
    dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
    'book-open': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
    'clipboard-check': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><polyline points="16 18 22 12 22 16"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    'alert-triangle': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    'flask-conical': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31"/><path d="M14 2v7.31"/><path d="M8.5 2h7"/><path d="M7 9.31a5 5 0 0 0 10 0"/><path d="M12 14v6"/><path d="M8 20h8"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 2.5-2 2.5-2 5h.01"/><path d="M18 14.66V17c0 2.5-2 2.5-2 5h.01"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    'more-horizontal': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    logOut: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
  };

  // =========================================
  // STATE
  // =========================================
  let state = {
    isMobile: window.innerWidth < NAV_CONFIG.breakpoint,
    sidebarCollapsed: false,
    sidebarOpen: false,
    currentPage: getCurrentPageId(),
    moreMenuOpen: false
  };

  let elements = {};
  let resizeTimeout = null;

  // =========================================
  // INITIALIZATION
  // =========================================
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    cacheElements();
    loadPersistedState();
    renderNavigation();
    bindEvents();
    handleResize();
    updatePageActiveState();
    applySidebarState();
    console.log('[Navigation] Initialized');
  }

  function cacheElements() {
    elements = {
      sidebar: document.querySelector('.sidebar'),
      sidebarOverlay: document.querySelector('.sidebar-overlay'),
      sidebarToggle: document.querySelector('.sidebar-toggle'),
      headerMenuBtn: document.querySelector('.header-menu-btn'),
      pageLayout: document.querySelector('.page-layout'),
      bottomNav: document.querySelector('.bottom-nav'),
      moreMenu: document.querySelector('.more-menu'),
      moreMenuBtn: document.querySelector('.bottom-nav-item[data-id="more"]'),
      siteHeader: document.querySelector('.site-header'),
      pageContent: document.querySelector('.page-content')
    };
  }

  function loadPersistedState() {
    try {
      const collapsed = localStorage.getItem(NAV_CONFIG.storageKeys.sidebarCollapsed);
      if (collapsed !== null) {
        state.sidebarCollapsed = JSON.parse(collapsed);
      }
    } catch (e) {
      console.warn('[Navigation] Failed to load persisted state', e);
    }
  }

  function persistSidebarState() {
    try {
      localStorage.setItem(NAV_CONFIG.storageKeys.sidebarCollapsed, JSON.stringify(state.sidebarCollapsed));
    } catch (e) {
      console.warn('[Navigation] Failed to persist sidebar state', e);
    }
  }

  // =========================================
  // RENDER
  // =========================================
  function renderNavigation() {
    renderSidebar();
    renderBottomNav();
    renderHeaderActions();
    renderMoreMenu();
  }

  function renderSidebar() {
    const sidebar = elements.sidebar;
    if (!sidebar) return;

    const userRole = getUserRole();
    const filteredItems = NAV_ITEMS.filter(item =>
      !item.roles || item.roles.includes(userRole)
    );

    let html = `
      <div class="sidebar-header">
        <a href="${adjustHref('index.html')}" class="sidebar-logo" aria-label="Math Smart - Trang chủ">
          <div class="sidebar-logo-icon"><img src="${ASSET_PREFIX}logo%20math%20smart.png" alt=""></div>
          <span class="sidebar-logo-text">Math Smart</span>
        </a>
        <button class="sidebar-toggle" aria-label="${state.sidebarCollapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}" aria-expanded="${!state.sidebarCollapsed}">
          ${state.sidebarCollapsed ? ICONS.chevronRight : ICONS.chevronLeft}
        </button>
      </div>
      <nav class="sidebar-nav" role="navigation" aria-label="Điều hướng chính">
    `;

    // Group 1: Học tập chính
    html += '<div class="nav-section"><span class="nav-section-title">Học tập</span>';
    ['dashboard', 'learning', 'journey', 'quiz'].forEach(id => {
      const item = filteredItems.find(i => i.id === id);
      if (item) html += renderNavItem(item);
    });
    html += '</div>';

    // Group 2: Theo dõi & Công cụ
    html += '<div class="nav-section"><span class="nav-section-title">Theo dõi & Công cụ</span>';
    ['competency', 'mistakes', 'lab', 'achievements'].forEach(id => {
      const item = filteredItems.find(i => i.id === id);
      if (item) html += renderNavItem(item);
    });
    html += '</div>';

    // Group 3: Hệ thống
    html += '<div class="nav-section"><span class="nav-section-title">Hệ thống</span>';
    ['settings'].forEach(id => {
      const item = filteredItems.find(i => i.id === id);
      if (item) html += renderNavItem(item);
    });
    html += '</div>';

    html += '</nav>';

    // Footer with user info
    html += renderSidebarFooter();

    sidebar.innerHTML = html;

    // Re-cache sidebar elements
    elements.sidebarToggle = sidebar.querySelector('.sidebar-toggle');
    bindSidebarEvents();
  }

  function renderNavItem(item) {
    const isActive = item.id === state.currentPage;
    const badge = getNavBadge(item.id);
    return `
      <a href="${adjustHref(item.href)}"
         class="nav-item ${isActive ? 'active' : ''}"
         data-page="${item.id}"
         aria-current="${isActive ? 'page' : 'false'}">
        <span class="nav-item-icon">${ICONS[item.icon] || ''}</span>
        <span class="nav-item-label">${item.label}</span>
        ${badge ? `<span class="nav-item-badge">${badge}</span>` : ''}
      </a>
    `;
  }

  function renderSidebarFooter() {
    const user = getCurrentUser();
    const xp = getUserXP();
    const level = calculateLevel(xp);

    return `
      <div class="sidebar-footer">
        <div class="sidebar-user">
          <div class="avatar user-avatar" role="img" aria-label="${user?.name || 'Người dùng'}">
            ${user?.avatar ? `<img src="${user.avatar}" alt="">` : (user?.name?.charAt(0).toUpperCase() || 'U')}
          </div>
          <div class="user-info">
            <div class="user-name">${user?.name || 'Học sinh'}</div>
            <div class="user-xp">XP: ${formatNumber(xp)} • Cấp ${level}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderBottomNav() {
    const bottomNav = elements.bottomNav;
    if (!bottomNav) return;

    let html = '';
    BOTTOM_NAV_ITEMS.forEach(item => {
      const isActive = item.id === state.currentPage;
      const badge = getNavBadge(item.id);
      const href = item.isMore ? '#' : adjustHref(item.href);
      const clickHandler = item.isMore ? 'onclick="window.Navigation.toggleMoreMenu(event)"' : '';

      html += `
        <a href="${href}"
           class="bottom-nav-item ${isActive ? 'active' : ''}"
           data-id="${item.id}"
           ${clickHandler}
           aria-current="${isActive ? 'page' : 'false'}"
           aria-label="${item.label}">
          <span class="bottom-nav-icon">${ICONS[item.icon] || ''}</span>
          ${badge ? `<span class="bottom-nav-badge">${badge}</span>` : ''}
          <span class="bottom-nav-label">${item.label}</span>
        </a>
      `;
    });
    bottomNav.innerHTML = html;
    elements.moreMenuBtn = bottomNav.querySelector('.bottom-nav-item[data-id="more"]');
  }

  function renderHeaderActions() {
    const headerRight = document.querySelector('.header-right');
    if (!headerRight) return;

    const user = getCurrentUser();
    const notifications = getNotificationCount();

    let html = `
      <button class="header-action-btn" onclick="window.Navigation.toggleSearch()" aria-label="Tìm kiếm" aria-expanded="false">
        ${ICONS.search}
      </button>
      <button class="header-action-btn" onclick="window.Navigation.toggleTheme()" aria-label="Chuyển đổi giao diện" aria-pressed="${document.documentElement.classList.contains('dark')}">
        ${document.documentElement.classList.contains('dark') ? ICONS.sun : ICONS.moon}
      </button>
      <div class="header-action-btn dropdown" onclick="window.Navigation.toggleNotifications(event)">
        ${ICONS.bell}
        ${notifications > 0 ? `<span class="header-action-badge">${notifications > 9 ? '9+' : notifications}</span>` : ''}
      </div>
      <div class="header-action-btn dropdown" onclick="window.Navigation.toggleUserMenu(event)">
        <div class="avatar avatar-sm">
          ${user?.avatar ? `<img src="${user.avatar}" alt="">` : (user?.name?.charAt(0).toUpperCase() || 'U')}
        </div>
      </div>
    `;

    headerRight.innerHTML = html;
  }

  function renderMoreMenu() {
    const existing = document.querySelector('.more-menu');
    if (existing) existing.remove();

    const menu = document.createElement('div');
    menu.className = 'more-menu dropdown-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Menu thêm');

    let html = '';
    MORE_MENU_ITEMS.forEach(item => {
      const isActive = item.id === state.currentPage;
      const badge = getNavBadge(item.id);
      html += `
<a href="${adjustHref(item.href)}"
           class="dropdown-item ${isActive ? 'active' : ''}"
           role="menuitem"
           aria-current="${isActive ? 'page' : 'false'}">
          <span>${ICONS[item.icon] || ''}</span>
          <span>${item.label}</span>
          ${badge ? `<span class="badge badge-primary badge-sm">${badge}</span>` : ''}
        </a>
      `;
    });

    menu.innerHTML = html;
    document.body.appendChild(menu);
    elements.moreMenu = menu;
  }

  // =========================================
  // EVENT BINDING
  // =========================================
  function bindEvents() {
    // Window resize
    window.addEventListener('resize', debouncedResize);

    // Keyboard navigation
    document.addEventListener('keydown', handleKeydown);

    // Click outside dropdowns
    document.addEventListener('click', handleOutsideClick);

    // Sidebar events
    bindSidebarEvents();

    // Header menu button (mobile)
    if (elements.headerMenuBtn) {
      elements.headerMenuBtn.addEventListener('click', toggleSidebar);
    }

    // Sidebar overlay
    if (elements.sidebarOverlay) {
      elements.sidebarOverlay.addEventListener('click', closeSidebar);
    }

    // Page visibility change
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        updatePageActiveState();
        updateUserInfo();
      }
    });
  }

  function bindSidebarEvents() {
    if (elements.sidebarToggle) {
      elements.sidebarToggle.addEventListener('click', toggleSidebarCollapse);
    }

    // Nav items
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', handleNavClick);
    });
  }

  function handleNavClick(e) {
    const item = e.currentTarget;
    const pageId = item.dataset.page;

    if (pageId) {
      state.currentPage = pageId;
      updatePageActiveState();
      persistActivePage(pageId);

      // Close sidebar on mobile after navigation
      if (state.isMobile) {
        closeSidebar();
      }
    }
  }

  // =========================================
  // SIDEBAR CONTROL
  // =========================================
  function toggleSidebarCollapse() {
    if (state.isMobile) return;

    state.sidebarCollapsed = !state.sidebarCollapsed;
    applySidebarState();
    persistSidebarState();

    // Update toggle button
    if (elements.sidebarToggle) {
      elements.sidebarToggle.setAttribute('aria-label', state.sidebarCollapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar');
      elements.sidebarToggle.setAttribute('aria-expanded', !state.sidebarCollapsed);
      elements.sidebarToggle.innerHTML = state.sidebarCollapsed ? ICONS.chevronRight : ICONS.chevronLeft;
    }

    // Announce for screen readers
    announce(state.sidebarCollapsed ? 'Đã thu gọn thanh bên' : 'Đã mở rộng thanh bên');
  }

  function toggleSidebar() {
    if (!state.isMobile) return;

    if (state.sidebarOpen) {
      closeSidebar();
      return;
    }

    state.sidebarOpen = true;
    applySidebarMobileState();
    elements.sidebar?.querySelector('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')?.focus();
  }

  function closeSidebar() {
    if (!state.isMobile) return;

    state.sidebarOpen = false;
    applySidebarMobileState();
    elements.headerMenuBtn?.focus();
  }

  function applySidebarState() {
    if (!elements.sidebar || !elements.pageLayout) return;

    if (state.isMobile) {
      applySidebarMobileState();
    } else {
      elements.sidebar.classList.toggle('collapsed', state.sidebarCollapsed);
      elements.pageLayout.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
      elements.sidebar.style.width = state.sidebarCollapsed ? `${NAV_CONFIG.sidebarCollapsedWidth}px` : `${NAV_CONFIG.sidebarWidth}px`;
    }
  }

  function applySidebarMobileState() {
    if (!elements.sidebar || !elements.sidebarOverlay) return;

    elements.sidebar.classList.toggle('open', state.sidebarOpen);
    elements.sidebarOverlay.classList.toggle('open', state.sidebarOpen);
    document.body.style.overflow = state.sidebarOpen ? 'hidden' : '';

    if (elements.headerMenuBtn) {
      elements.headerMenuBtn.setAttribute('aria-expanded', state.sidebarOpen);
      elements.headerMenuBtn.innerHTML = state.sidebarOpen ? ICONS.x : ICONS.menu;
    }
  }

  // =========================================
  // BOTTOM NAV
  // =========================================
  function toggleMoreMenu(event) {
    event.preventDefault();
    event.stopPropagation();

    state.moreMenuOpen = !state.moreMenuOpen;
    const menu = elements.moreMenu;
    const btn = elements.moreMenuBtn;

    if (!menu || !btn) return;

    if (state.moreMenuOpen) {
      const rect = btn.getBoundingClientRect();
      menu.style.top = `${rect.top - menu.offsetHeight - 8}px`;
      menu.style.left = `${rect.left + rect.width / 2 - menu.offsetWidth / 2}px`;
      menu.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  }

  // =========================================
  // HEADER ACTIONS
  // =========================================
  function toggleSearch() {
    const input = document.querySelector('.header-search-input');
    if (input) {
      input.focus();
      announce('Đã mở tìm kiếm');
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem(NAV_CONFIG.storageKeys.theme, isDark ? 'dark' : 'light');
    updateThemeIcons(isDark);
    announce(isDark ? 'Đã bật chế độ tối' : 'Đã bật chế độ sáng');
  }

  function updateThemeIcons(isDark) {
    const btn = document.querySelector('.header-action-btn[onclick*="toggleTheme"]');
    if (btn) {
      btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
      btn.setAttribute('aria-pressed', isDark);
    }
  }

  function toggleNotifications(event) {
    event.stopPropagation();
    // TODO: Implement notifications dropdown
    announce('Thông báo - Chức năng đang phát triển');
  }

  function toggleUserMenu(event) {
    event.stopPropagation();
    // TODO: Implement user menu dropdown
    announce('Menu người dùng - Chức năng đang phát triển');
  }

  // =========================================
  // PAGE STATE
  // =========================================
  function updatePageActiveState() {
    const pageId = getCurrentPageId();
    state.currentPage = pageId;

    // Update sidebar
    document.querySelectorAll('.nav-item').forEach(item => {
      const isActive = item.dataset.page === pageId;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-current', isActive ? 'page' : 'false');
    });

    // Update bottom nav
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      const isActive = item.dataset.id === pageId;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-current', isActive ? 'page' : 'false');
    });

    // Update more menu
    document.querySelectorAll('.more-menu .dropdown-item').forEach(item => {
      const href = item.getAttribute('href');
      const itemPageId = href.replace('.html', '').replace('/', '');
      const isActive = itemPageId === pageId || (pageId === 'index' && itemPageId === 'dashboard');
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-current', isActive ? 'page' : 'false');
    });

    // Update page title
    updatePageTitle(pageId);
  }

  function updatePageTitle(pageId) {
    const titles = {
      dashboard: 'Tổng quan',
      learning: 'Học tập',
      journey: 'Hành trình học tập',
      quiz: 'Làm bài kiểm tra',
      competency: 'Bản đồ năng lực',
      mistakes: 'Sổ tay lỗi',
      lab: 'Phòng thí nghiệm',
      achievements: 'Thành tích',
      settings: 'Cài đặt'
    };

    const title = titles[pageId] || 'Math Smart';
    document.title = `${title} - Math Smart`;

    // Update page header if exists
    const pageTitle = document.querySelector('.page-title');
    if (pageTitle) {
      pageTitle.textContent = title;
    }
  }

  function persistActivePage(pageId) {
    try {
      localStorage.setItem(NAV_CONFIG.storageKeys.activePage, pageId);
    } catch (e) {
      console.warn('[Navigation] Failed to persist active page', e);
    }
  }

  function getCurrentPageId() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    const pageId = filename.replace('.html', '');

    const pageMap = {
      'index': 'dashboard',
      'hoc-toan': 'learning',
      'hanh-trinh': 'journey',
      'lam-bai': 'quiz',
      'ban-do-nang-luc': 'competency',
      'so-tay-loi': 'mistakes',
      'phong-thi-nghiem': 'lab',
      'thanh-tich': 'achievements',
      'cai-dat': 'settings'
    };

    return pageMap[pageId] || 'dashboard';
  }

  // =========================================
  // USER DATA HELPERS
  // =========================================
  function getCurrentUser() {
    try {
      const userStr = localStorage.getItem('ms_user') || sessionStorage.getItem('ms_user');
      const user = userStr ? JSON.parse(userStr) : null;
      return user?.id === 'demo-user' ? null : user;
    } catch {
      return null;
    }
  }

  function getUserRole() {
    const user = getCurrentUser();
    return user?.role || 'student';
  }

  function getUserXP() {
    const user = getCurrentUser();
    return user?.xp || 0;
  }

  function calculateLevel(xp) {
    return Math.floor(Math.sqrt(xp / 100)) + 1;
  }

  function getNotificationCount() {
    // TODO: Fetch from Supabase
    return 0;
  }

  function getNavBadge(pageId) {
    // TODO: Fetch real badge counts from backend
    const badges = {
      quiz: 3,
      mistakes: 5,
      achievements: 2
    };
    return badges[pageId] || null;
  }

  function updateUserInfo() {
    const user = getCurrentUser();
    if (!user) return;

    const xp = getUserXP();
    const level = calculateLevel(xp);

    const nameEl = document.querySelector('.user-name');
    const xpEl = document.querySelector('.user-xp');
    const avatarEl = document.querySelector('.user-avatar');

    if (nameEl) nameEl.textContent = user.name || 'Học sinh';
    if (xpEl) xpEl.textContent = `XP: ${formatNumber(xp)} • Cấp ${level}`;
    if (avatarEl && !avatarEl.querySelector('img')) {
      avatarEl.textContent = user.name?.charAt(0).toUpperCase() || 'U';
    }
  }

  // =========================================
  // RESPONSIVE HANDLING
  // =========================================
  function debouncedResize() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(handleResize, 100);
  }

  function handleResize() {
    const wasMobile = state.isMobile;
    state.isMobile = window.innerWidth < NAV_CONFIG.breakpoint;

    if (wasMobile !== state.isMobile) {
      onBreakpointChange();
    }

    // Update bottom nav visibility
    if (elements.bottomNav) {
      elements.bottomNav.style.display = state.isMobile ? 'flex' : 'none';
    }

    // Update page layout padding
    if (elements.pageContent) {
      elements.pageContent.style.paddingBottom = state.isMobile ? `${NAV_CONFIG.bottomNavHeight + 16}px` : '1.5rem';
    }

    // Close sidebar if switched to desktop
    if (!state.isMobile && state.sidebarOpen) {
      closeSidebar();
    }

    // Re-render if needed
    applySidebarState();
  }

  function onBreakpointChange() {
    if (state.isMobile) {
      // Mobile: sidebar becomes drawer
      if (elements.sidebar) {
        elements.sidebar.classList.remove('collapsed');
        elements.sidebar.style.width = '';
      }
      if (elements.pageLayout) {
        elements.pageLayout.classList.remove('sidebar-collapsed');
      }
    } else {
      // Desktop: restore collapsed state
      applySidebarState();
      closeSidebar();
    }

    // Re-render bottom nav active state
    updatePageActiveState();
  }

  // =========================================
  // KEYBOARD NAVIGATION
  // =========================================
  function handleKeydown(e) {
    // Escape to close sidebar/dropdowns
    if (e.key === 'Escape') {
      if (state.sidebarOpen) {
        closeSidebar();
        e.preventDefault();
      }
      if (state.moreMenuOpen) {
        toggleMoreMenu(e);
        e.preventDefault();
      }
      closeAllDropdowns();
    }

    // Tab trapping in sidebar (mobile)
    if (state.isMobile && state.sidebarOpen && e.key === 'Tab') {
      trapFocusInSidebar(e);
    }

    // Arrow keys for bottom nav
    if (state.isMobile && e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const activeIndex = BOTTOM_NAV_ITEMS.findIndex(item => item.id === state.currentPage);
      if (activeIndex >= 0) {
        let newIndex = activeIndex + (e.key === 'ArrowRight' ? 1 : -1);
        if (newIndex >= BOTTOM_NAV_ITEMS.length) newIndex = 0;
        if (newIndex < 0) newIndex = BOTTOM_NAV_ITEMS.length - 1;

        const newItem = BOTTOM_NAV_ITEMS[newIndex];
        if (!newItem.isMore) {
          window.location.href = adjustHref(newItem.href);
          e.preventDefault();
        }
      }
    }
  }

  function trapFocusInSidebar(e) {
    const focusableElements = elements.sidebar.querySelectorAll(
      'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey && document.activeElement === firstElement) {
      lastElement.focus();
      e.preventDefault();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
      firstElement.focus();
      e.preventDefault();
    }
  }

  function closeAllDropdowns() {
    document.querySelectorAll('.dropdown-menu.open').forEach(menu => {
      menu.classList.remove('open');
    });
    document.querySelectorAll('.dropdown [aria-expanded="true"]').forEach(btn => {
      btn.setAttribute('aria-expanded', 'false');
    });
    state.moreMenuOpen = false;
  }

  function handleOutsideClick(e) {
    // Close more menu
    if (state.moreMenuOpen && elements.moreMenu && !elements.moreMenu.contains(e.target) && e.target !== elements.moreMenuBtn) {
      toggleMoreMenu(e);
    }

    // Close dropdowns
    document.querySelectorAll('.dropdown').forEach(dropdown => {
      if (!dropdown.contains(e.target)) {
        const menu = dropdown.querySelector('.dropdown-menu');
        if (menu) menu.classList.remove('open');
        const btn = dropdown.querySelector('[aria-expanded="true"]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // =========================================
  // UTILITIES
  // =========================================
  function formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  }

  function announce(message) {
    const liveRegion = getOrCreateLiveRegion();
    liveRegion.textContent = '';
    setTimeout(() => { liveRegion.textContent = message; }, 50);
  }

  function getOrCreateLiveRegion() {
    let region = document.getElementById('nav-live-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'nav-live-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'true');
      region.className = 'sr-only';
      document.body.appendChild(region);
    }
    return region;
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.Navigation = {
    // Sidebar
    toggleSidebarCollapse,
    toggleSidebar,
    closeSidebar,
    openSidebar: () => { state.sidebarOpen = true; applySidebarMobileState(); },

    // Bottom nav more menu
    toggleMoreMenu,

    // Header actions
    toggleSearch,
    toggleTheme,
    toggleNotifications,
    toggleUserMenu,

    // Page navigation
    navigateTo: (pageId) => {
      const item = NAV_ITEMS.find(i => i.id === pageId);
      if (item) window.location.href = adjustHref(item.href);
    },
    getCurrentPage: () => state.currentPage,
    updatePageActiveState,

    // User
    updateUserInfo,
    refreshNavigation: () => {
      renderSidebar();
      renderBottomNav();
      updatePageActiveState();
    },

    // State
    isMobile: () => state.isMobile,
    isSidebarCollapsed: () => state.sidebarCollapsed,
    isSidebarOpen: () => state.sidebarOpen,

    // Icons (for other components)
    getIcon: (name) => ICONS[name] || ''
  };

  // Initialize theme from localStorage
  (function initTheme() {
    try {
      const savedTheme = localStorage.getItem(NAV_CONFIG.storageKeys.theme);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;

      if (isDark) {
        document.documentElement.classList.add('dark');
      }
      updateThemeIcons(isDark);
    } catch (e) {
      console.warn('[Navigation] Theme init failed', e);
    }
  })();

})();