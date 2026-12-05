/**
 * Math Smart - hanh-trinh.js
 * Learning Path (Hành trình 5 cấp độ) page logic
 * 5 levels per chapter, unlock at 70% score
 */

(function() {
  'use strict';

  // =========================================
  // LEVEL CONFIGURATION
  // =========================================
  const LEVELS = [
    {
      id: 1,
      name: 'Cơ bản',
      shortName: 'Cơ bản',
      description: 'Nắm vững khái niệm, định nghĩa, công thức cơ bản. Áp dụng trực tiếp.',
      icon: 'book-open',
      color: 'primary',
      questions: 20,
      time: 20,
      passScore: 60,
      xpReward: 50,
      topics: ['Nhận biết', 'Hiểu', 'Áp dụng đơn giản']
    },
    {
      id: 2,
      name: 'Vận dụng',
      shortName: 'Vận dụng',
      description: 'Áp dụng kiến thức vào bài toán quen thuộc. Kết hợp nhiều khái niệm.',
      icon: 'puzzle',
      color: 'success',
      questions: 20,
      time: 25,
      passScore: 65,
      xpReward: 75,
      topics: ['Vận dụng', 'Kết hợp', 'Bài toán quen thuộc']
    },
    {
      id: 3,
      name: 'Vận dụng cao',
      shortName: 'Vận dụng cao',
      description: 'Giải quyết bài toán phức tạp, nhiều bước. Suy luận logic.',
      icon: 'trending-up',
      color: 'accent',
      questions: 15,
      time: 30,
      passScore: 70,
      xpReward: 100,
      topics: ['Phân tích', 'Tổng hợp', 'Bài toán nhiều bước']
    },
    {
      id: 4,
      name: 'Nâng cao',
      shortName: 'Nâng cao',
      description: 'Bài toán khó, yêu cầu tư duy sáng tạo. Kết hợp liên môn.',
      icon: 'sparkles',
      color: 'secondary',
      questions: 10,
      time: 35,
      passScore: 75,
      xpReward: 150,
      topics: ['Sáng tạo', 'Chứng minh', 'Liên môn']
    },
    {
      id: 5,
      name: 'Thử thách',
      shortName: 'Thử thách',
      description: 'Cấp độ cao nhất - bài toán Olympic, thi cử. Chỉ cho top 10%.',
      icon: 'trophy',
      color: 'danger',
      questions: 8,
      time: 40,
      passScore: 80,
      xpReward: 250,
      topics: ['Olympic', 'Thi cử', 'Tư duy phản biện']
    }
  ];

  // =========================================
  // STATE
  // =========================================
  let currentChapterId = null;
  let userLevelProgress = {}; // { chapterId: { levelId: { completed, score, attempts, bestScore, unlocked } } }
  let selectedLevel = 1;

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    chapterSelect: document.getElementById('chapterSelect'),
    levelProgressContainer: document.getElementById('levelProgressContainer'),
    levelsGrid: document.getElementById('levelsGrid'),
    currentLevelSection: document.getElementById('currentLevelSection'),
    currentLevelNumber: document.getElementById('currentLevelNumber'),
    currentLevelDesc: document.getElementById('currentLevelDesc'),
    quizQuestions: document.getElementById('quizQuestions'),
    quizTime: document.getElementById('quizTime'),
    quizPassScore: document.getElementById('quizPassScore'),
    quizTopics: document.getElementById('quizTopics'),
    startLevelQuiz: document.getElementById('startLevelQuiz'),
    reviewLevel: document.getElementById('reviewLevel'),
    historyList: document.getElementById('historyList'),
    emptyHistory: document.getElementById('emptyHistory')
  };

  // =========================================
  // ICONS
  // =========================================
  const ICONS = {
    'book-open': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    puzzle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/><polyline points="12 3 12 21"/><polyline points="3 12 21 12"/></svg>`,
    'trending-up': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 18 23 18 23 12"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 4 22 9 17 14 12 19 7 14 2 9 7 4 12 9 17 4"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 2.5-2 2.5-2 5h.01"/><path d="M18 14.66V17c0 2.5-2 2.5-2 5h.01"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`
  };

  // =========================================
  // UTILITIES
  // =========================================
  function getIcon(name) {
    return ICONS[name] || '';
  }

  function formatTime(minutes) {
    if (minutes < 60) return `${minutes} phút`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  }

  function getLevelStars(score, passScore) {
    if (score < passScore) return 0;
    if (score >= passScore && score < 85) return 1;
    if (score >= 85 && score < 95) return 2;
    return 3;
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
      <div class="toast-content"><p class="toast-message">${message}</p></div>
      <button class="toast-close" aria-label="Đóng">&times;</button>
    `;
    container.appendChild(toast);
    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    setTimeout(() => toast.remove(), 5000);
  }

  // =========================================
  // RENDER FUNCTIONS
  // =========================================
  function renderChapterSelector() {
    if (!elements.chapterSelect) return;

    const chapters = window.MS_ChaptersUtils.getPublished();
    elements.chapterSelect.innerHTML = '<option value="">Tất cả chương</option>';

    chapters.forEach(chapter => {
      const opt = document.createElement('option');
      opt.value = chapter.id;
      opt.textContent = chapter.title;
      elements.chapterSelect.appendChild(opt);
    });

    if (currentChapterId) {
      elements.chapterSelect.value = currentChapterId;
    }
  }

  function renderLevelProgress() {
    if (!elements.levelProgressContainer) return;

    const chapter = currentChapterId ? window.MS_ChaptersUtils.getById(currentChapterId) : null;
    const progress = currentChapterId ? userLevelProgress[currentChapterId] : null;

    let html = '';

    if (!chapter) {
      html = `
        <div class="level-progress-empty">
          <p>Chọn một chương để xem tiến độ 5 cấp độ</p>
        </div>
      `;
    } else {
      const completedLevels = progress ? Object.values(progress).filter(p => p.completed).length : 0;
      const totalLevels = LEVELS.length;

      html = `
        <div class="level-progress-header">
          <div class="level-progress-info">
            <h3>${chapter.title}</h3>
            <p>${completedLevels}/${totalLevels} cấp độ đã hoàn thành</p>
          </div>
          <div class="level-progress-overall">
            <div class="circular-progress" style="--progress: ${(completedLevels/totalLevels)*100}%">
              <svg viewBox="0 0 48 48">
                <circle class="circular-progress-bg" cx="24" cy="24" r="18"/>
                <circle class="circular-progress-fill" cx="24" cy="24" r="18" style="stroke-dashoffset: ${180 - (completedLevels/totalLevels)*180}"/>
              </svg>
              <span class="circular-progress-text">${Math.round((completedLevels/totalLevels)*100)}%</span>
            </div>
          </div>
        </div>
        <div class="level-progress-bars">
      `;

      LEVELS.forEach(level => {
        const levelProgress = progress?.[level.id] || { completed: false, score: 0, attempts: 0, bestScore: 0 };
        const isUnlocked = level.id === 1 || (progress?.[level.id - 1]?.completed);
        const stars = getLevelStars(levelProgress.bestScore || levelProgress.score || 0, level.passScore);

        html += `
          <div class="level-progress-item ${levelProgress.completed ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}" data-level="${level.id}">
            <div class="level-progress-icon" style="background: var(--${level.color});">
              ${levelProgress.completed ? getIcon('check') : getIcon('lock')}
            </div>
            <div class="level-progress-info">
              <div class="level-progress-name">${level.shortName}</div>
              <div class="level-progress-desc">${level.description}</div>
              <div class="level-progress-stats">
                ${levelProgress.attempts > 0 ? `
                  <span class="stat">Điểm cao nhất: ${levelProgress.bestScore || 0}%</span>
                  <span class="stat">${levelProgress.attempts} lần thử</span>
                  <span class="stat stars">${getIcon('star').repeat(stars)}${'☆'.repeat(3-stars)}</span>
                ` : `
                  <span class="stat muted">Chưa làm bài</span>
                  <span class="stat muted">${level.questions} câu • ${formatTime(level.time)}</span>
                `}
              </div>
            </div>
            <div class="progress-bar level-progress-bar">
              <div class="progress-fill ${level.color}" style="width: ${levelProgress.completed ? 100 : (levelProgress.bestScore || 0)}%"></div>
            </div>
          </div>
        `;
      });

      html += '</div>';
    }

    elements.levelProgressContainer.innerHTML = html;

    // Bind click events
    elements.levelProgressContainer.querySelectorAll('.level-progress-item').forEach(item => {
      item.addEventListener('click', () => {
        const levelId = parseInt(item.dataset.level);
        selectLevel(levelId);
      });
    });
  }

  function renderLevelsGrid() {
    if (!elements.levelsGrid) return;

    const progress = currentChapterId ? userLevelProgress[currentChapterId] : null;

    elements.levelsGrid.innerHTML = '';

    LEVELS.forEach((level, index) => {
      const levelProgress = progress?.[level.id] || { completed: false, score: 0, attempts: 0, bestScore: 0 };
      const isUnlocked = level.id === 1 || (progress?.[level.id - 1]?.completed);
      const stars = getLevelStars(levelProgress.bestScore || levelProgress.score || 0, level.passScore);
      const isSelected = level.id === selectedLevel;

      const card = document.createElement('article');
      card.className = `level-card ${levelProgress.completed ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''} ${isSelected ? 'selected' : ''}`;
      card.style.animationDelay = `${index * 80}ms`;
      card.dataset.level = level.id;

      card.innerHTML = `
        <div class="level-card-header" style="background: var(--${level.color});">
          <div class="level-icon">${getIcon(level.icon)}</div>
          <div class="level-number">Cấp độ ${level.id}</div>
          ${!isUnlocked ? `<div class="level-lock">${getIcon('lock')}</div>` : ''}
          ${levelProgress.completed ? `<div class="level-complete-badge">${getIcon('check')}</div>` : ''}
        </div>
        <div class="level-card-body">
          <h3 class="level-title">${level.name}</h3>
          <p class="level-desc">${level.description}</p>
          <div class="level-meta">
            <span class="meta-item">
              ${getIcon('clock')}
              <span>${formatTime(level.time)}</span>
            </span>
            <span class="meta-item">
              ${getIcon('book-open')}
              <span>${level.questions} câu</span>
            </span>
            <span class="meta-item">
              ${getIcon('star')}
              <span>${level.passScore}% để vượt</span>
            </span>
          </div>
          ${levelProgress.attempts > 0 ? `
            <div class="level-progress-mini">
              <div class="progress-bar">
                <div class="progress-fill ${level.color}" style="width: ${levelProgress.bestScore || 0}%"></div>
              </div>
              <div class="level-mini-stats">
                <span>Điểm cao nhất: ${levelProgress.bestScore}%</span>
                <span>${levelProgress.attempts} lần thử</span>
                <span class="stars">${getIcon('star').repeat(stars)}${'☆'.repeat(3-stars)}</span>
              </div>
            </div>
          ` : ''}
        </div>
        <div class="level-card-footer">
          <button class="btn btn-${level.color} btn-block ${!isUnlocked ? 'disabled' : ''} ${levelProgress.completed ? 'btn-outline' : ''}"
                  data-action="start" data-level="${level.id}"
                  ${!isUnlocked ? 'aria-disabled="true"' : ''}>
            ${getIcon(levelProgress.completed ? 'check' : 'play')}
            ${levelProgress.completed ? 'Làm lại' : isUnlocked ? 'Bắt đầu' : 'Đã khóa'}
          </button>
        </div>
      `;

      elements.levelsGrid.appendChild(card);
    });

    // Bind events
    elements.levelsGrid.querySelectorAll('[data-action="start"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (!btn.disabled) {
          const levelId = parseInt(btn.dataset.level);
          startLevelQuiz(levelId);
        }
      });
    });

    // Click on card to select
    elements.levelsGrid.querySelectorAll('.level-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
          const levelId = parseInt(card.dataset.level);
          selectLevel(levelId);
        }
      });
    });
  }

  function renderCurrentLevelDetail() {
    if (!elements.currentLevelSection) return;

    const level = LEVELS.find(l => l.id === selectedLevel);
    const progress = currentChapterId ? userLevelProgress[currentChapterId] : null;
    const levelProgress = progress?.[selectedLevel] || { completed: false, score: 0, attempts: 0, bestScore: 0 };
    const isUnlocked = selectedLevel === 1 || (progress?.[selectedLevel - 1]?.completed);

    if (!isUnlocked) {
      elements.currentLevelSection.classList.add('hidden');
      return;
    }

    elements.currentLevelSection.classList.remove('hidden');
    elements.currentLevelNumber.textContent = selectedLevel;
    elements.currentLevelDesc.textContent = level.description;
    elements.quizQuestions.textContent = level.questions;
    elements.quizTime.textContent = level.time;
    elements.quizPassScore.textContent = level.passScore;

    // Topics
    if (elements.quizTopics) {
      elements.quizTopics.innerHTML = level.topics.map(t =>
        `<span class="badge badge-neutral">${t}</span>`
      ).join(' ');
    }

    // Update button
    if (elements.startLevelQuiz) {
      elements.startLevelQuiz.innerHTML = `${getIcon(levelProgress.completed ? 'check' : 'play')} ${levelProgress.completed ? 'Làm lại bài kiểm tra' : 'Bắt đầu làm bài'}`;
      elements.startLevelQuiz.dataset.level = selectedLevel;
    }

    if (elements.reviewLevel) {
      elements.reviewLevel.dataset.level = selectedLevel;
    }
  }

  function renderHistory() {
    if (!elements.historyList || !elements.emptyHistory) return;

    // Get all quiz attempts from localStorage
    let history = [];
    try {
      const stored = localStorage.getItem('ms_quiz_history');
      if (stored) {
        history = JSON.parse(stored).sort((a, b) => new Date(b.date) - new Date(a.date));
      }
    } catch (e) {
      history = [];
    }

    // Filter by current chapter if selected
    if (currentChapterId) {
      history = history.filter(h => h.chapterId === currentChapterId);
    }

    if (history.length === 0) {
      elements.historyList.innerHTML = `
        <div class="empty-state" id="emptyHistory">
          <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <h3 class="empty-state-title">Chưa có lịch sử</h3>
          <p class="empty-state-message">Hãy làm bài kiểm tra đầu tiên để xem kết quả tại đây.</p>
        </div>
      `;
      return;
    }

    const html = history.slice(0, 10).map(item => {
      const level = LEVELS.find(l => l.id === item.levelId) || { color: 'primary', shortName: `Cấp ${item.levelId}` };
      const passed = item.score >= item.passScore;
      const chapter = window.MS_ChaptersUtils.getById(item.chapterId);

      return `
        <article class="history-item ${passed ? 'passed' : 'failed'}">
          <div class="history-icon ${level.color}">${getIcon('clipboard-check')}</div>
          <div class="history-content">
            <div class="history-title">
              <span>${chapter?.title || 'Chương'} - Cấp độ ${level.shortName}</span>
              <span class="badge badge-${passed ? 'success' : 'danger'}">${passed ? 'Đạt' : 'Chưa đạt'}</span>
            </div>
            <div class="history-meta">
              <span>${item.score}/${item.totalScore} (${Math.round((item.score/item.totalScore)*100)}%)</span>
              <span>${item.correct}/${item.total} câu đúng</span>
              <span>${formatTime(item.timeSpent)}</span>
            </div>
          </div>
          <div class="history-date">${formatDate(item.date)}</div>
        </article>
      `;
    }).join('');

    elements.historyList.innerHTML = html;
  }

  function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Vừa xong';
    if (minutes < 60) return `${minutes} phút trước`;
    if (hours < 24) return `${hours} giờ trước`;
    if (days < 7) return `${days} ngày trước`;
    return date.toLocaleDateString('vi-VN');
  }

  // =========================================
  // ACTIONS
  // =========================================
  function selectChapter(chapterId) {
    currentChapterId = chapterId === '' ? null : chapterId;
    selectedLevel = 1;

    renderChapterSelector();
    renderLevelProgress();
    renderLevelsGrid();
    renderCurrentLevelDetail();
    renderHistory();

    // Update URL
    const url = new URL(window.location);
    if (currentChapterId) {
      url.searchParams.set('chapter', currentChapterId);
    } else {
      url.searchParams.delete('chapter');
    }
    window.history.replaceState({}, '', url);
  }

  function selectLevel(levelId) {
    const progress = currentChapterId ? userLevelProgress[currentChapterId] : null;
    const isUnlocked = levelId === 1 || (progress?.[levelId - 1]?.completed);

    if (!isUnlocked) {
      showToast(`Cấp độ ${levelId} chưa mở khóa. Hãy hoàn thành cấp độ ${levelId - 1} trước!`, 'warning');
      return;
    }

    selectedLevel = levelId;
    renderLevelsGrid();
    renderCurrentLevelDetail();
  }

  function startLevelQuiz(levelId) {
    const level = LEVELS.find(l => l.id === levelId);
    if (!level) return;

    // Navigate to quiz page with parameters
    const params = new URLSearchParams();
    params.set('chapter', currentChapterId || 'all');
    params.set('level', levelId);
    params.set('mode', 'practice');

    window.location.href = `lam-bai.html?${params.toString()}`;
  }

  function recordQuizResult(result) {
    // Save to history
    let history = [];
    try {
      const stored = localStorage.getItem('ms_quiz_history');
      if (stored) history = JSON.parse(stored);
    } catch (e) {
      history = [];
    }

    history.unshift({
      ...result,
      date: new Date().toISOString()
    });

    // Keep only last 50
    history = history.slice(0, 50);
    localStorage.setItem('ms_quiz_history', JSON.stringify(history));

    // Update level progress
    if (currentChapterId) {
      if (!userLevelProgress[currentChapterId]) {
        userLevelProgress[currentChapterId] = {};
      }

      const levelProgress = userLevelProgress[currentChapterId][result.levelId] || {
        completed: false,
        score: 0,
        attempts: 0,
        bestScore: 0
      };

      levelProgress.attempts += 1;
      levelProgress.score = result.percentage;
      levelProgress.bestScore = Math.max(levelProgress.bestScore || 0, result.percentage);
      levelProgress.completed = result.passed;
      levelProgress.lastAttempt = new Date().toISOString();

      userLevelProgress[currentChapterId][result.levelId] = levelProgress;
      localStorage.setItem('ms_level_progress', JSON.stringify(userLevelProgress));
    }

    // Refresh UI
    renderLevelProgress();
    renderLevelsGrid();
    renderCurrentLevelDetail();
    renderHistory();

    // Award XP if passed
    if (result.passed && window.MS_Dashboard) {
      const level = LEVELS.find(l => l.id === result.levelId);
      if (level) {
        window.MS_Dashboard.addXP(level.xpReward);
      }
    }
  }

  // =========================================
  // DATA LOADING
  // =========================================
  async function loadData() {
    // Load level progress
    try {
      const stored = localStorage.getItem('ms_level_progress');
      if (stored) {
        userLevelProgress = JSON.parse(stored);
      }
    } catch (e) {
      userLevelProgress = {};
    }

    // Try Supabase
    if (window.MS_Supabase?.isConfigured) {
      try {
        const user = JSON.parse(localStorage.getItem('ms_user') || '{}');
        if (user.id && currentChapterId) {
          const { data, error } = await window.MS_Supabase.client
            .from('level_progress')
            .select('*')
            .eq('user_id', user.id)
            .eq('chapter_id', currentChapterId);

          if (data && !error) {
            data.forEach(p => {
              if (!userLevelProgress[currentChapterId]) userLevelProgress[currentChapterId] = {};
              userLevelProgress[currentChapterId][p.level_id] = {
                completed: p.completed,
                score: p.score,
                attempts: p.attempts,
                bestScore: p.best_score,
                lastAttempt: p.last_attempt
              };
            });
            localStorage.setItem('ms_level_progress', JSON.stringify(userLevelProgress));
          }
        }
      } catch (e) {
        console.log('[HanhTrinh] Supabase load failed');
      }
    }
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[HanhTrinh] Initializing...');

    // Get chapter from URL
    const urlParams = new URLSearchParams(window.location.search);
    const chapterParam = urlParams.get('chapter');
    if (chapterParam && window.MS_ChaptersUtils.getById(chapterParam)) {
      currentChapterId = chapterParam;
    }

    // Get lesson from URL (redirect to specific level)
    const lessonParam = urlParams.get('lesson');
    if (lessonParam) {
      const lesson = window.MS_LessonsUtils.getLesson(lessonParam);
      if (lesson) {
        currentChapterId = lesson.chapterId;
        // Determine level based on lesson order
        selectedLevel = Math.min(Math.ceil(lesson.order / 3), 5);
      }
    }

    await loadData();

    // Render
    renderChapterSelector();
    renderLevelProgress();
    renderLevelsGrid();
    renderCurrentLevelDetail();
    renderHistory();

    // Bind events
    if (elements.chapterSelect) {
      elements.chapterSelect.addEventListener('change', (e) => {
        selectChapter(e.target.value);
      });
    }

    if (elements.startLevelQuiz) {
      elements.startLevelQuiz.addEventListener('click', (e) => {
        const levelId = parseInt(e.currentTarget.dataset.level || selectedLevel);
        startLevelQuiz(levelId);
      });
    }

    if (elements.reviewLevel) {
      elements.reviewLevel.addEventListener('click', (e) => {
        e.preventDefault();
        const levelId = parseInt(e.currentTarget.dataset.level || selectedLevel);
        const level = LEVELS.find(l => l.id === levelId);
        if (level && currentChapterId) {
          window.location.href = `hoc-toan.html?chapter=${currentChapterId}&level=${levelId}`;
        }
      });
    }

    // Listen for quiz completion from other pages
    window.addEventListener('message', (e) => {
      if (e.data.type === 'QUIZ_COMPLETED') {
        recordQuizResult(e.data.result);
      }
    });

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    console.log('[HanhTrinh] Initialized');
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_HanhTrinh = {
    init,
    selectChapter,
    selectLevel,
    startLevelQuiz,
    recordQuizResult,
    getLevels: () => LEVELS,
    getCurrentChapter: () => currentChapterId,
    getCurrentLevel: () => selectedLevel,
    refresh: () => {
      loadData().then(() => {
        renderLevelProgress();
        renderLevelsGrid();
        renderCurrentLevelDetail();
        renderHistory();
      });
    }
  };

})();