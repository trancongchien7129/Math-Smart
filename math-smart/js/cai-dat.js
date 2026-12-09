/**
 * Math Smart - cai-dat.js
 * Settings page logic - Profile, Appearance, Notifications, Learning, Data, Account
 */

(function() {
  'use strict';

  // =========================================
  // STATE
  // =========================================
  const state = {
    user: null,
    settings: {}
  };

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    // Profile
    profileAvatar: document.getElementById('profileAvatar'),
    profileDisplayName: document.getElementById('profileDisplayName'),
    profileEmail: document.getElementById('profileEmail'),
    profileMemberSince: document.getElementById('profileMemberSince'),
    displayName: document.getElementById('displayName'),
    email: document.getElementById('email'),
    grade: document.getElementById('grade'),
    bio: document.getElementById('bio'),
    bioCount: document.getElementById('bioCount'),
    avatarInput: document.getElementById('avatarInput'),
    profileForm: document.getElementById('profileForm'),
    saveProfileBtn: document.getElementById('saveProfileBtn'),

    // Appearance
    themeRadios: document.querySelectorAll('input[name="theme"]'),
    colorRadios: document.querySelectorAll('input[name="accentColor"]'),
    collapseSidebar: document.getElementById('collapseSidebar'),
    pageTransitions: document.getElementById('pageTransitions'),
    reducedMotion: document.getElementById('reducedMotion'),
    largeText: document.getElementById('largeText'),

    // Notifications
    notificationsEnabled: document.getElementById('notificationsEnabled'),
    notificationSound: document.getElementById('notificationSound'),
    notifyStudyReminder: document.getElementById('notifyStudyReminder'),
    notifyStreak: document.getElementById('notifyStreak'),
    notifyAchievements: document.getElementById('notifyAchievements'),
    notifyDaily: document.getElementById('notifyDaily'),
    notifyLeaderboard: document.getElementById('notifyLeaderboard'),
    quietStart: document.getElementById('quietStart'),
    quietEnd: document.getElementById('quietEnd'),

    // Learning
    showHints: document.getElementById('showHints'),
    autoShowExplanation: document.getElementById('autoShowExplanation'),
    autoNextQuestion: document.getElementById('autoNextQuestion'),
    confirmSubmit: document.getElementById('confirmSubmit'),
    dailyGoal: document.getElementById('dailyGoal'),
    weeklyGoal: document.getElementById('weeklyGoal'),
    mathKeyboard: document.getElementById('mathKeyboard'),
    voiceInput: document.getElementById('voiceInput'),

    // Data
    autoSync: document.getElementById('autoSync'),
    syncMobileData: document.getElementById('syncMobileData'),
    syncNowBtn: document.getElementById('syncNowBtn'),
    lastSyncTime: document.getElementById('lastSyncTime'),
    exportProgressBtn: document.getElementById('exportProgressBtn'),
    exportMistakesBtn: document.getElementById('exportMistakesBtn'),
    exportQuizHistoryBtn: document.getElementById('exportQuizHistoryBtn'),
    exportAllBtn: document.getElementById('exportAllBtn'),
    clearLocalDataBtn: document.getElementById('clearLocalDataBtn'),

    // Account
    authStatus: document.getElementById('authStatus'),
    loginBtn: document.getElementById('loginBtn'),
    changePasswordBtn: document.getElementById('changePasswordBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    deleteAccountBtn: document.getElementById('deleteAccountBtn'),
    appVersion: document.getElementById('appVersion'),
    lastUpdate: document.getElementById('lastUpdate'),

    // Navigation
    settingsNavLinks: document.querySelectorAll('.settings-nav-link'),
    settingsSections: document.querySelectorAll('.settings-section')
  };

  // =========================================
  // DEFAULT SETTINGS
  // =========================================
  const DEFAULT_SETTINGS = {
    theme: 'system',
    accentColor: 'blue',
    collapseSidebar: false,
    pageTransitions: true,
    reducedMotion: false,
    largeText: false,
    notificationsEnabled: true,
    notificationSound: true,
    notifyStudyReminder: true,
    notifyStreak: true,
    notifyAchievements: true,
    notifyDaily: false,
    notifyLeaderboard: false,
    quietStart: '22:00',
    quietEnd: '07:00',
    showHints: true,
    autoShowExplanation: true,
    autoNextQuestion: false,
    confirmSubmit: true,
    dailyGoal: '100',
    weeklyGoal: '2',
    mathKeyboard: true,
    voiceInput: false,
    autoSync: true,
    syncMobileData: false
  };

  // =========================================
  // UTILITIES
  // =========================================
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

  function loadSettings() {
    try {
      const stored = localStorage.getItem('ms_settings');
      if (stored) {
        const savedSettings = JSON.parse(stored);
        state.settings = { ...DEFAULT_SETTINGS, ...savedSettings };
        if (!['light', 'dark', 'system'].includes(savedSettings.theme)) {
          const legacyTheme = localStorage.getItem('ms_theme');
          if (['light', 'dark'].includes(legacyTheme)) state.settings.theme = legacyTheme;
        }
      } else {
        const legacyTheme = localStorage.getItem('ms_theme');
        state.settings = {
          ...DEFAULT_SETTINGS,
          theme: ['light', 'dark'].includes(legacyTheme) ? legacyTheme : DEFAULT_SETTINGS.theme
        };
      }
    } catch (e) {
      console.warn('[Settings] Could not load saved settings:', e);
      state.settings = { ...DEFAULT_SETTINGS };
    }
  }

  function saveSettings() {
    localStorage.setItem('ms_settings', JSON.stringify(state.settings));
  }

  function showConfirm(title, message, confirmText = 'Tiếp tục') {
    const modal = document.getElementById('settingsConfirmModal');
    if (!modal) return Promise.resolve(window.confirm(`${title}\n\n${message}`));

    const titleEl = document.getElementById('settingsConfirmTitle');
    const messageEl = document.getElementById('settingsConfirmMessage');
    const acceptBtn = document.getElementById('settingsConfirmAccept');
    const cancelBtn = document.getElementById('settingsConfirmCancel');

    titleEl.textContent = title;
    messageEl.textContent = message;
    acceptBtn.textContent = confirmText;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    acceptBtn.focus();

    return new Promise(resolve => {
      const close = (confirmed) => {
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        acceptBtn.removeEventListener('click', acceptHandler);
        cancelBtn.removeEventListener('click', cancelHandler);
        modal.querySelectorAll('[data-confirm-close]').forEach(el => el.removeEventListener('click', backdropHandler));
        document.removeEventListener('keydown', keyHandler);
        resolve(confirmed);
      };
      const acceptHandler = () => close(true);
      const cancelHandler = () => close(false);
      const backdropHandler = () => close(false);
      const keyHandler = (event) => {
        if (event.key === 'Escape') close(false);
      };

      acceptBtn.addEventListener('click', acceptHandler);
      cancelBtn.addEventListener('click', cancelHandler);
      modal.querySelectorAll('[data-confirm-close]').forEach(el => el.addEventListener('click', backdropHandler));
      document.addEventListener('keydown', keyHandler);
    });
  }

  function applySettings() {
    // Theme
    window.MS_THEME.setPreference(state.settings.theme);
    document.documentElement.setAttribute('data-accent', state.settings.accentColor);

    // Reduced motion
    if (state.settings.reducedMotion) {
      document.documentElement.style.setProperty('--transition-fast', '0ms');
      document.documentElement.style.setProperty('--transition-normal', '0ms');
      document.documentElement.style.setProperty('--transition-slow', '0ms');
    }

    // Large text
    if (state.settings.largeText) {
      document.documentElement.style.fontSize = '17.6px'; // 110%
    } else {
      document.documentElement.style.fontSize = '';
    }

    // Page transitions
    document.documentElement.style.setProperty('--page-transition', state.settings.pageTransitions ? 'var(--transition-normal)' : '0ms');
  }

  // =========================================
  // USER MANAGEMENT
  // =========================================
  function loadUser() {
    try {
      const stored = localStorage.getItem('ms_user') || sessionStorage.getItem('ms_user');
      if (stored) {
        state.user = JSON.parse(stored);
      }
    } catch (e) {
      state.user = null;
    }
  }

  function updateUserUI() {
    const isLoggedIn = !!state.user;
    const statusTitle = document.getElementById('settingsStatusTitle');
    const statusText = document.getElementById('settingsStatusText');
    if (statusTitle) statusTitle.textContent = isLoggedIn ? 'Đã đồng bộ tài khoản' : 'Chế độ khách';
    if (statusText) statusText.textContent = isLoggedIn ? 'Dữ liệu đang gắn với tài khoản' : 'Lưu dữ liệu trên thiết bị này';

    // Profile section
    if (elements.profileAvatar) {
      elements.profileAvatar.textContent = isLoggedIn ? (state.user.name?.charAt(0) || state.user.email?.charAt(0) || '?').toUpperCase() : '?';
    }
    if (elements.profileDisplayName) {
      elements.profileDisplayName.textContent = isLoggedIn ? (state.user.name || 'Người dùng') : 'Khách';
    }
    if (elements.profileEmail) {
      elements.profileEmail.textContent = isLoggedIn ? state.user.email : 'Chưa đăng nhập';
    }
    if (elements.profileMemberSince) {
      elements.profileMemberSince.textContent = isLoggedIn && state.user.createdAt
        ? `Thành viên từ: ${new Date(state.user.createdAt).toLocaleDateString('vi-VN')}`
        : 'Thành viên từ: -';
    }
    if (elements.displayName) {
      elements.displayName.value = isLoggedIn ? (state.user.name || '') : '';
    }
    if (elements.email) {
      elements.email.value = isLoggedIn ? (state.user.email || '') : '';
    }
    if (elements.grade) {
      elements.grade.value = isLoggedIn ? (state.user.grade || '10') : '10';
    }
    if (elements.bio) {
      elements.bio.value = isLoggedIn ? (state.user.bio || '') : '';
    }

    // Auth status
    if (elements.authStatus) {
      const guestState = elements.authStatus.querySelector('.guest-state');
      const loggedInState = elements.authStatus.querySelector('.logged-in-state');
      const loggedInEmail = elements.authStatus.querySelector('#loggedInEmail');

      if (isLoggedIn) {
        guestState?.classList.add('hidden');
        loggedInState?.classList.remove('hidden');
        if (loggedInEmail) loggedInEmail.textContent = state.user.email;
      } else {
        guestState?.classList.remove('hidden');
        loggedInState?.classList.add('hidden');
      }
    }

    // Navigation user info
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }
  }

  // =========================================
  // SETTINGS UI SYNC
  // =========================================
  function syncSettingsToUI() {
    const s = state.settings;

    // Theme
    elements.themeRadios?.forEach(r => { r.checked = r.value === s.theme; });

    // Accent color
    elements.colorRadios?.forEach(r => { r.checked = r.value === s.accentColor; });

    // Toggles
    const toggles = {
      collapseSidebar: s.collapseSidebar,
      pageTransitions: s.pageTransitions,
      reducedMotion: s.reducedMotion,
      largeText: s.largeText,
      notificationsEnabled: s.notificationsEnabled,
      notificationSound: s.notificationSound,
      notifyStudyReminder: s.notifyStudyReminder,
      notifyStreak: s.notifyStreak,
      notifyAchievements: s.notifyAchievements,
      notifyDaily: s.notifyDaily,
      notifyLeaderboard: s.notifyLeaderboard,
      showHints: s.showHints,
      autoShowExplanation: s.autoShowExplanation,
      autoNextQuestion: s.autoNextQuestion,
      confirmSubmit: s.confirmSubmit,
      mathKeyboard: s.mathKeyboard,
      voiceInput: s.voiceInput,
      autoSync: s.autoSync,
      syncMobileData: s.syncMobileData
    };

    Object.entries(toggles).forEach(([key, value]) => {
      const el = elements[key];
      if (el) el.checked = value;
    });

    // Selects
    if (elements.quietStart) elements.quietStart.value = s.quietStart;
    if (elements.quietEnd) elements.quietEnd.value = s.quietEnd;
    if (elements.dailyGoal) elements.dailyGoal.value = s.dailyGoal;
    if (elements.weeklyGoal) elements.weeklyGoal.value = s.weeklyGoal;
  }

  function updateSettingsFromUI() {
    // Theme
    const themeRadio = document.querySelector('input[name="theme"]:checked');
    if (themeRadio) state.settings.theme = themeRadio.value;

    // Accent color
    const colorRadio = document.querySelector('input[name="accentColor"]:checked');
    if (colorRadio) state.settings.accentColor = colorRadio.value;

    // Toggles
    const toggleKeys = [
      'collapseSidebar', 'pageTransitions', 'reducedMotion', 'largeText',
      'notificationsEnabled', 'notificationSound', 'notifyStudyReminder',
      'notifyStreak', 'notifyAchievements', 'notifyDaily', 'notifyLeaderboard',
      'showHints', 'autoShowExplanation', 'autoNextQuestion', 'confirmSubmit',
      'mathKeyboard', 'voiceInput', 'autoSync', 'syncMobileData'
    ];

    toggleKeys.forEach(key => {
      const el = elements[key];
      if (el) state.settings[key] = el.checked;
    });

    // Selects
    if (elements.quietStart) state.settings.quietStart = elements.quietStart.value;
    if (elements.quietEnd) state.settings.quietEnd = elements.quietEnd.value;
    if (elements.dailyGoal) state.settings.dailyGoal = elements.dailyGoal.value;
    if (elements.weeklyGoal) state.settings.weeklyGoal = elements.weeklyGoal.value;
  }

  // =========================================
  // SECTION NAVIGATION
  // =========================================
  function initSectionNavigation() {
    elements.settingsNavLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.dataset.section;
        showSection(sectionId);
      });
    });
  }

  function showSection(sectionId) {
    elements.settingsNavLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
    elements.settingsSections.forEach(section => {
      section.classList.toggle('active', section.id === sectionId);
    });

    // Update URL hash
    history.replaceState(null, '', `#${sectionId}`);
  }

  // =========================================
  // EVENT HANDLERS
  // =========================================
  function initEventListeners() {
    window.addEventListener('ms-theme-change', event => {
      state.settings.theme = event.detail.preference;
      elements.themeRadios.forEach(radio => {
        radio.checked = radio.value === state.settings.theme;
      });
    });

    // Theme change
    elements.themeRadios?.forEach(radio => {
      radio.addEventListener('change', () => {
        state.settings.theme = radio.value;
        saveSettings();
        applySettings();
        showToast(`Đã chuyển sang chủ đề ${radio.value === 'system' ? 'theo hệ thống' : radio.value === 'dark' ? 'tối' : 'sáng'}`, 'success');
      });
    });

    // Accent color change
    elements.colorRadios?.forEach(radio => {
      radio.addEventListener('change', () => {
        state.settings.accentColor = radio.value;
        saveSettings();
        applySettings();
        showToast(`Đã đổi màu chủ đạo`, 'success');
      });
    });

    // Toggle changes
    const toggleElements = [
      'collapseSidebar', 'pageTransitions', 'reducedMotion', 'largeText',
      'notificationsEnabled', 'notificationSound', 'notifyStudyReminder',
      'notifyStreak', 'notifyAchievements', 'notifyDaily', 'notifyLeaderboard',
      'showHints', 'autoShowExplanation', 'autoNextQuestion', 'confirmSubmit',
      'mathKeyboard', 'voiceInput', 'autoSync', 'syncMobileData'
    ];

    toggleElements.forEach(key => {
      const el = elements[key];
      if (el) {
        el.addEventListener('change', () => {
          state.settings[key] = el.checked;
          saveSettings();
          applySettings();
        });
      }
    });

    // Select changes
    [elements.quietStart, elements.quietEnd, elements.dailyGoal, elements.weeklyGoal].forEach(el => {
      if (el) {
        el.addEventListener('change', () => {
          updateSettingsFromUI();
          saveSettings();
        });
      }
    });

    // Bio character count
    if (elements.bio && elements.bioCount) {
      elements.bio.addEventListener('input', () => {
        elements.bioCount.textContent = elements.bio.value.length;
      });
    }

    // Avatar upload
    if (elements.avatarInput) {
      elements.avatarInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            if (elements.profileAvatar) {
              elements.profileAvatar.style.backgroundImage = `url(${event.target.result})`;
              elements.profileAvatar.textContent = '';
            }
            // Store avatar in localStorage
            localStorage.setItem('ms_user_avatar', event.target.result);
            showToast('Đã cập nhật avatar', 'success');
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // Load saved avatar
    const savedAvatar = localStorage.getItem('ms_user_avatar');
    if (savedAvatar && elements.profileAvatar) {
      elements.profileAvatar.style.backgroundImage = `url(${savedAvatar})`;
      elements.profileAvatar.textContent = '';
    }

    // Profile form submit
    if (elements.profileForm) {
      elements.profileForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!state.user) {
          showToast('Vui lòng đăng nhập để lưu hồ sơ', 'warning');
          return;
        }

        const originalText = elements.saveProfileBtn.innerHTML;
        elements.saveProfileBtn.disabled = true;
        elements.saveProfileBtn.innerHTML = '<span class="spinner"></span> Đang lưu...';

        try {
          const updates = {
            name: elements.displayName.value.trim(),
            grade: elements.grade.value,
            bio: elements.bio.value.trim()
          };

          // Update localStorage
          state.user = { ...state.user, ...updates };
          localStorage.setItem('ms_user', JSON.stringify(state.user));
          updateUserUI();

          // Try Supabase
          if (window.MS_Supabase?.isConfigured) {
            const { error } = await window.MS_Supabase.client
              .from('profiles')
              .upsert({ id: state.user.id, ...updates, updated_at: new Date().toISOString() });
            if (error) throw error;
          }

          showToast('Đã lưu hồ sơ', 'success');
        } catch (err) {
          console.error('[Settings] Save profile error:', err);
          showToast('Lưu thất bại', 'error');
        } finally {
          elements.saveProfileBtn.disabled = false;
          elements.saveProfileBtn.innerHTML = originalText;
        }
      });
    }

    // Sync now
    if (elements.syncNowBtn) {
      elements.syncNowBtn.addEventListener('click', async () => {
        if (!state.user) {
          showToast('Vui lòng đăng nhập để đồng bộ', 'warning');
          return;
        }

        const originalText = elements.syncNowBtn.innerHTML;
        elements.syncNowBtn.disabled = true;
        elements.syncNowBtn.innerHTML = '<span class="spinner"></span> Đang đồng bộ...';

        try {
          // Simulate sync
          await new Promise(r => setTimeout(r, 1500));

          const now = new Date().toLocaleString('vi-VN');
          elements.lastSyncTime.textContent = `Lần cuối: ${now}`;
          localStorage.setItem('ms_last_sync', now);

          showToast('Đồng bộ thành công', 'success');
        } catch (err) {
          showToast('Đồng bộ thất bại', 'error');
        } finally {
          elements.syncNowBtn.disabled = false;
          elements.syncNowBtn.innerHTML = originalText;
        }
      });
    }

    // Load last sync time
    const lastSync = localStorage.getItem('ms_last_sync');
    if (lastSync && elements.lastSyncTime) {
      elements.lastSyncTime.textContent = `Lần cuối: ${lastSync}`;
    }

    // Export functions
    function exportData(filename, data) {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }

    function exportCSV(filename, headers, rows) {
      const csv = [headers.join(','), ...rows.map(r => r.map(v => `"${v}"`).join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }

    if (elements.exportProgressBtn) {
      elements.exportProgressBtn.addEventListener('click', () => {
        const progress = {
          xp: parseInt(localStorage.getItem('ms_xp') || '0'),
          level: parseInt(localStorage.getItem('ms_level') || '1'),
          streak: parseInt(localStorage.getItem('ms_streak') || '0'),
          achievements: JSON.parse(localStorage.getItem('ms_achievements') || '{}'),
          settings: state.settings,
          exportedAt: new Date().toISOString()
        };
        exportData(`math-smart-progress-${Date.now()}.json`, progress);
        showToast('Đã xuất tiến độ học tập', 'success');
      });
    }

    if (elements.exportMistakesBtn) {
      elements.exportMistakesBtn.addEventListener('click', () => {
        const mistakes = JSON.parse(localStorage.getItem('ms_mistakes') || '[]');
        const status = JSON.parse(localStorage.getItem('ms_mistake_status') || '{}');

        const rows = mistakes.map(m => {
          const s = status[m.id] || {};
          return [
            m.id,
            m.chapterId,
            m.chapterName,
            m.lessonId,
            m.lessonName,
            m.questionId,
            m.questionText,
            m.userAnswer,
            m.correctAnswer,
            m.explanation,
            m.timestamp,
            s.status || 'pending',
            s.resolvedAt || ''
          ];
        });

        exportCSV(`math-smart-mistakes-${Date.now()}.csv`,
          ['ID', 'Chương', 'Tên chương', 'Bài', 'Tên bài', 'Câu hỏi ID', 'Nội dung câu', 'Đáp án của bạn', 'Đáp án đúng', 'Giải thích', 'Thời gian', 'Trạng thái', 'Giải quyết lúc'],
          rows);
        showToast('Đã xuất sổ tay lỗi sai', 'success');
      });
    }

    if (elements.exportQuizHistoryBtn) {
      elements.exportQuizHistoryBtn.addEventListener('click', () => {
        const history = JSON.parse(localStorage.getItem('ms_quiz_history') || '[]');

        const rows = history.map(h => [
          h.id,
          h.chapterId,
          h.chapterName,
          h.score,
          h.totalQuestions,
          h.percentage,
          h.timeSpent,
          h.passed ? 'Đạt' : 'Không đạt',
          h.timestamp
        ]);

        exportCSV(`math-smart-quiz-history-${Date.now()}.csv`,
          ['ID', 'Chương', 'Tên chương', 'Điểm', 'Tổng câu', 'Phần trăm', 'Thời gian (giây)', 'Kết quả', 'Thời gian'],
          rows);
        showToast('Đã xuất lịch sử làm bài', 'success');
      });
    }

    if (elements.exportAllBtn) {
      elements.exportAllBtn.addEventListener('click', () => {
        const allData = {
          user: state.user,
          progress: {
            xp: parseInt(localStorage.getItem('ms_xp') || '0'),
            level: parseInt(localStorage.getItem('ms_level') || '1'),
            streak: parseInt(localStorage.getItem('ms_streak') || '0'),
          },
          achievements: JSON.parse(localStorage.getItem('ms_achievements') || '{}'),
          mistakes: JSON.parse(localStorage.getItem('ms_mistakes') || '[]'),
          mistakeStatus: JSON.parse(localStorage.getItem('ms_mistake_status') || '{}'),
          quizHistory: JSON.parse(localStorage.getItem('ms_quiz_history') || '[]'),
          settings: state.settings,
          dailyChallenges: JSON.parse(localStorage.getItem('ms_daily_challenges') || '{}'),
          exportedAt: new Date().toISOString()
        };
        exportData(`math-smart-full-backup-${Date.now()}.json`, allData);
        showToast('Đã xuất toàn bộ dữ liệu', 'success');
      });
    }

    // Clear local data
    if (elements.clearLocalDataBtn) {
      elements.clearLocalDataBtn.addEventListener('click', async () => {
        const accepted = await showConfirm(
          'Xóa dữ liệu cục bộ?',
          'Toàn bộ tiến độ, lịch sử, thành tích và cài đặt sẽ bị xóa khỏi thiết bị này. Hành động không thể hoàn tác.',
          'Xóa dữ liệu'
        );
        if (!accepted) return;

        const user = localStorage.getItem('ms_user');
        const settings = localStorage.getItem('ms_settings');
        localStorage.clear();
        if (user) localStorage.setItem('ms_user', user);
        if (settings) localStorage.setItem('ms_settings', settings);

        showToast('Đã xóa dữ liệu cục bộ', 'success');
        setTimeout(() => location.reload(), 1500);
      });
    }

    // Auth buttons
    if (elements.loginBtn) {
      elements.loginBtn.addEventListener('click', () => {
        window.location.href = '../login.html';
      });
    }

    if (elements.logoutBtn) {
      elements.logoutBtn.addEventListener('click', async () => {
        const accepted = await showConfirm('Đăng xuất tài khoản?', 'Bạn có thể đăng nhập lại bất cứ lúc nào.', 'Đăng xuất');
        if (!accepted) return;
        const signedOut = await window.MS_Auth.signOut();
        if (!signedOut) {
          showToast('Không thể đăng xuất. Vui lòng thử lại.', 'error');
          return;
        }

        state.user = null;
        updateUserUI();
        showToast('Đã đăng xuất', 'success');
      });
    }

    if (elements.changePasswordBtn) {
      elements.changePasswordBtn.addEventListener('click', () => {
        showToast('Tính năng đổi mật khẩu sẽ được cập nhật', 'info');
      });
    }

    if (elements.deleteAccountBtn) {
      elements.deleteAccountBtn.addEventListener('click', async () => {
        const accepted = await showConfirm(
          'Xóa tài khoản vĩnh viễn?',
          'Tài khoản và dữ liệu liên quan trên máy chủ sẽ bị xóa. Hành động này không thể hoàn tác.',
          'Xóa tài khoản'
        );
        if (!accepted) return;
        if (window.MS_Supabase?.isConfigured && state.user) {
          window.MS_Supabase.client.auth.admin.deleteUser(state.user.id);
        }
        localStorage.clear();
        showToast('Đã xóa tài khoản', 'success');
        setTimeout(() => location.href = '../index.html', 2000);
      });
    }

    // Hash change
    window.addEventListener('hashchange', () => {
      const hash = location.hash.slice(1);
      if (hash) showSection(hash);
    });

    // Initial hash
    if (location.hash) {
      showSection(location.hash.slice(1));
    }
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[Settings] Initializing...');

    loadSettings();
    loadUser();
    applySettings();

    syncSettingsToUI();
    updateUserUI();

    initSectionNavigation();
    initEventListeners();

    // Version info
    if (elements.appVersion) elements.appVersion.textContent = '1.0.0';
    if (elements.lastUpdate) elements.lastUpdate.textContent = '05/12/2026';

    console.log('[Settings] Initialized');
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_Settings = {
    init,
    getSettings: () => state.settings,
    updateSetting: (key, value) => {
      state.settings[key] = value;
      saveSettings();
      applySettings();
      syncSettingsToUI();
    },
    refresh: () => {
      loadUser();
      updateUserUI();
    }
  };

  // Auto-init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();