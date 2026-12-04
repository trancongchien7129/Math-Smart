/* =========================================
   Math Smart - hanh-trinh.js
   Hành trình Luyện tập - 5 cấp độ theo chương
   ========================================= */

const MS_HanhTrinh = (function() {
  'use strict';

  // State
  let state = {
    currentChapterId: null,
    currentLevel: 1,
    chapters: [],
    questions: [],
    levelProgress: {},
    userStats: {}
  };

  // DOM Elements
  let elements = {};

  // Level Config
  const LEVELS = [
    { id: 1, name: 'Làm quen', icon: '🌱', color: '#10B981', desc: 'Câu hỏi cơ bản, kiểm tra kiến thức nền tảng' },
    { id: 2, name: 'Củng cố', icon: '📚', color: '#3B82F6', desc: 'Áp dụng công thức, giải bài tập tiêu chuẩn' },
    { id: 3, name: 'Nâng cao', icon: '⚡', color: '#8B5CF6', desc: 'Bài tập tư duy, kết hợp nhiều kiến thức' },
    { id: 4, name: 'Thử thách', icon: '🔥', color: '#F59E0B', desc: 'Bài toán khó, yêu cầu kỹ năng giải tích' },
    { id: 5, name: 'Thần tốc', icon: '🏆', color: '#EF4444', desc: 'Giải nhanh dưới áp lực thời gian' }
  ];

  // Initialize
  async function init() {
    cacheElements();
    await loadData();
    bindEvents();
    detectChapterFromHash();
    render();
  }

  // Cache DOM
  function cacheElements() {
    elements = {
      chapterSelect: document.getElementById('chapterSelect'),
      chapterGrid: document.getElementById('chapterGrid'),
      levelPath: document.getElementById('levelPath'),
      levelCards: document.getElementById('levelCards'),
      levelDetail: document.getElementById('levelDetail'),
      levelTitle: document.getElementById('levelTitle'),
      levelDesc: document.getElementById('levelDesc'),
      levelProgressBar: document.getElementById('levelProgressBar'),
      levelProgressText: document.getElementById('levelProgressText'),
      levelQuestionsCount: document.getElementById('levelQuestionsCount'),
      levelXpReward: document.getElementById('levelXpReward'),
      btnStartLevel: document.getElementById('btnStartLevel'),
      breadcrumb: document.getElementById('breadcrumb'),
      loadingOverlay: document.getElementById('loadingOverlay')
    };
  }

  // Load Data
  async function loadData() {
    showLoading(true);
    try {
      if (window.MS_Chapters) {
        state.chapters = window.MS_Chapters.getAll();
      }
      if (window.MS_Questions) {
        state.questions = window.MS_Questions.getAll();
      }
      if (window.MS_Supabase && window.MS_Auth && window.MS_Auth.isLoggedIn()) {
        const progress = await window.MS_Supabase.getUserProgress();
        if (progress) {
          state.levelProgress = progress.levelProgress || {};
          state.userStats = progress.stats || {};
        }
      }
    } catch (error) {
      console.error('Error loading hanh trinh data:', error);
      MS_UI.toast('Không thể tải dữ liệu luyện tập', 'error');
    } finally {
      showLoading(false);
    }
  }

  // Bind Events
  function bindEvents() {
    // Chapter selection
    if (elements.chapterGrid) {
      elements.chapterGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.chapter-card');
        if (card && !card.classList.contains('disabled')) {
          selectChapter(card.dataset.chapterId);
        }
      });
    }

    // Level selection
    if (elements.levelCards) {
      elements.levelCards.addEventListener('click', (e) => {
        const card = e.target.closest('.level-card');
        if (card && !card.classList.contains('locked')) {
          selectLevel(parseInt(card.dataset.level));
        }
      });
    }

    // Start level button
    if (elements.btnStartLevel) {
      elements.btnStartLevel.addEventListener('click', startLevel);
    }

    // Hash change
    window.addEventListener('hashchange', detectChapterFromHash);
  }

  // Detect from hash
  function detectChapterFromHash() {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const params = new URLSearchParams(hash.replace('&', '&'));
      const chapterId = params.get('chapter');
      const level = parseInt(params.get('level')) || 1;

      if (chapterId && state.chapters.find(c => c.id === chapterId)) {
        selectChapter(chapterId);
        if (level >= 1 && level <= 5) {
          setTimeout(() => selectLevel(level), 100);
        }
        return;
      }
    }
    showChapterSelector();
  }

  // Render
  function render() {
    if (state.currentChapterId && state.currentLevel) {
      renderLevelDetail();
    } else if (state.currentChapterId) {
      renderLevelPath();
    } else {
      showChapterSelector();
    }
  }

  // Show Chapter Selector
  function showChapterSelector() {
    state.currentChapterId = null;
    state.currentLevel = 1;
    updateHash('');

    if (elements.chapterSelect) elements.chapterSelect.style.display = 'block';
    if (elements.levelPath) elements.levelPath.style.display = 'none';
    if (elements.levelDetail) elements.levelDetail.style.display = 'none';
    if (elements.breadcrumb) elements.breadcrumb.style.display = 'none';

    renderChapterGrid();
  }

  // Render Chapter Grid
  function renderChapterGrid() {
    if (!elements.chapterGrid) return;

    elements.chapterGrid.innerHTML = state.chapters.map(chapter => {
      const chapterProgress = getChapterProgress(chapter.id);
      const completedLevels = chapterProgress.completedLevels;
      const totalLevels = 5;
      const percent = Math.round((completedLevels / totalLevels) * 100);
      const isCompleted = percent === 100;

      return `
        <article class="chapter-card ${isCompleted ? 'completed' : ''}" data-chapter-id="${chapter.id}">
          <div class="chapter-header">
            <div class="chapter-number">${chapter.number}</div>
            <div class="chapter-info">
              <h3 class="chapter-title">${chapter.title}</h3>
              <p class="chapter-desc">${chapter.shortDesc}</p>
            </div>
            <div class="chapter-meta">
              <span class="chapter-lessons-count">${completedLevels}/${totalLevels} cấp độ</span>
              <div class="chapter-progress">
                <span class="chapter-progress-text">${percent}%</span>
                <div class="chapter-progress-bar">
                  <div class="chapter-progress-fill" style="width: ${percent}%"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="chapter-topics">
            ${chapter.topics.map(t => `<span class="chapter-topic-tag">${t}</span>`).join('')}
          </div>
          <div class="chapter-actions">
            <button class="btn btn-primary" ${isCompleted ? 'disabled' : ''}>
              ${isCompleted ? 'Đã hoàn thành' : 'Bắt đầu luyện tập'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  // Select Chapter
  function selectChapter(chapterId) {
    const chapter = state.chapters.find(c => c.id === chapterId);
    if (!chapter) return;

    state.currentChapterId = chapterId;
    state.currentLevel = 1;
    updateHash(`chapter=${chapterId}&level=1`);

    if (elements.chapterSelect) elements.chapterSelect.style.display = 'none';
    if (elements.levelPath) elements.levelPath.style.display = 'block';
    if (elements.levelDetail) elements.levelDetail.style.display = 'none';
    if (elements.breadcrumb) {
      elements.breadcrumb.style.display = 'flex';
      elements.breadcrumb.innerHTML = `
        <a href="#" data-action="back-to-chapters" class="breadcrumb-item">Chương ${chapter.number}</a>
        <span class="breadcrumb-separator">/</span>
        <span class="breadcrumb-item current">${chapter.title}</span>
      `;
    }

    renderLevelPath();
    scrollToTop();
  }

  // Render Level Path
  function renderLevelPath() {
    if (!elements.levelCards) return;

    const chapter = state.chapters.find(c => c.id === state.currentChapterId);
    const chapterQuestions = state.questions.filter(q => q.chapterId === state.currentChapterId);

    elements.levelCards.innerHTML = LEVELS.map(level => {
      const levelQuestions = chapterQuestions.filter(q => q.level === level.id);
      const progress = state.levelProgress[`${state.currentChapterId}-${level.id}`] || { completed: 0, total: levelQuestions.length, bestScore: 0 };
      const percent = progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0;
      const isCompleted = percent === 100;
      const isUnlocked = isLevelUnlocked(level.id);

      return `
        <article class="level-card ${isCompleted ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}" data-level="${level.id}">
          <div class="level-card-header" style="background: ${level.color}20; border-color: ${level.color}40;">
            <div class="level-icon" style="background: ${level.color}; color: white;">${level.icon}</div>
            <div class="level-info">
              <h3 class="level-name">Cấp độ ${level.id}: ${level.name}</h3>
              <p class="level-desc">${level.desc}</p>
            </div>
            <div class="level-status">
              ${isCompleted ? `
                <div class="level-badge completed">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  Hoàn thành
                </div>
              ` : !isUnlocked ? `
                <div class="level-badge locked">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                  Đã khóa
                </div>
              ` : `
                <div class="level-progress-mini">
                  <span>${progress.completed}/${progress.total}</span>
                  <div class="level-progress-bar-mini">
                    <div class="level-progress-fill-mini" style="width: ${percent}%; background: ${level.color}"></div>
                  </div>
                </div>
              `}
            </div>
          </div>
          <div class="level-card-footer">
            <div class="level-stats">
              <span class="level-stat">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                ${levelQuestions.length} câu
              </span>
              <span class="level-stat">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                +${levelQuestions.length * level.id * 10} XP
              </span>
              ${progress.bestScore > 0 ? `
                <span class="level-stat best-score">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  Best: ${progress.bestScore}%
                </span>
              ` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Update breadcrumb
    if (elements.breadcrumb) {
      elements.breadcrumb.innerHTML = `
        <a href="#" data-action="back-to-chapters" class="breadcrumb-item">Chương ${chapter.number}</a>
        <span class="breadcrumb-separator">/</span>
        <span class="breadcrumb-item current">${chapter.title}</span>
      `;
    }

    // Bind breadcrumb
    const backLink = elements.breadcrumb?.querySelector('[data-action="back-to-chapters"]');
    if (backLink) {
      backLink.addEventListener('click', (e) => {
        e.preventDefault();
        showChapterSelector();
      });
    }
  }

  // Check if level is unlocked
  function isLevelUnlocked(levelId) {
    if (levelId === 1) return true;
    const prevProgress = state.levelProgress[`${state.currentChapterId}-${levelId - 1}`];
    return prevProgress?.completed === (state.questions.filter(q => q.chapterId === state.currentChapterId && q.level === levelId - 1).length || 0);
  }

  // Select Level
  function selectLevel(levelId) {
    if (!isLevelUnlocked(levelId)) {
      MS_UI.toast(`Hãy hoàn thành cấp độ ${levelId - 1} trước!`, 'warning');
      return;
    }

    state.currentLevel = levelId;
    updateHash(`chapter=${state.currentChapterId}&level=${levelId}`);

    if (elements.levelPath) elements.levelPath.style.display = 'none';
    if (elements.levelDetail) elements.levelDetail.style.display = 'block';

    renderLevelDetail();
    scrollToTop();
  }

  // Render Level Detail
  function renderLevelDetail() {
    const chapter = state.chapters.find(c => c.id === state.currentChapterId);
    const level = LEVELS.find(l => l.id === state.currentLevel);
    const chapterQuestions = state.questions.filter(q => q.chapterId === state.currentChapterId && q.level === state.currentLevel);
    const progress = state.levelProgress[`${state.currentChapterId}-${state.currentLevel}`] || { completed: 0, total: chapterQuestions.length, bestScore: 0 };

    // Update breadcrumb
    if (elements.breadcrumb) {
      elements.breadcrumb.innerHTML = `
        <a href="#" data-action="back-to-chapters" class="breadcrumb-item">Chương ${chapter.number}</a>
        <span class="breadcrumb-separator">/</span>
        <a href="#chapter=${state.currentChapterId}" data-action="back-to-levels" class="breadcrumb-item">${chapter.title}</a>
        <span class="breadcrumb-separator">/</span>
        <span class="breadcrumb-item current" style="color: ${level.color}">Cấp độ ${level.id}: ${level.name}</span>
      `;

      elements.breadcrumb.querySelectorAll('[data-action]').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const action = link.dataset.action;
          if (action === 'back-to-chapters') showChapterSelector();
          else if (action === 'back-to-levels') selectChapter(state.currentChapterId);
        });
      });
    }

    // Level info
    if (elements.levelTitle) {
      elements.levelTitle.innerHTML = `
        <span class="level-icon-sm" style="background: ${level.color}">${level.icon}</span>
        Cấp độ ${level.id}: ${level.name}
      `;
    }
    if (elements.levelDesc) {
      elements.levelDesc.textContent = level.desc;
    }

    // Progress
    const percent = progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0;
    if (elements.levelProgressBar) {
      elements.levelProgressBar.style.width = `${percent}%`;
      elements.levelProgressBar.style.background = level.color;
    }
    if (elements.levelProgressText) {
      elements.levelProgressText.textContent = `${percent}% (${progress.completed}/${progress.total} câu)`;
    }
    if (elements.levelQuestionsCount) {
      elements.levelQuestionsCount.textContent = chapterQuestions.length;
    }
    if (elements.levelXpReward) {
      elements.levelXpReward.textContent = `+${chapterQuestions.length * level.id * 10} XP`;
    }

    // Start button
    if (elements.btnStartLevel) {
      const isCompleted = percent === 100;
      elements.btnStartLevel.textContent = isCompleted ? 'Làm lại' : 'Bắt đầu';
      elements.btnStartLevel.dataset.level = level.id;
    }
  }

  // Start Level
  function startLevel() {
    window.location.href = `lam-bai.html#chapter=${state.currentChapterId}&level=${state.currentLevel}`;
  }

  // Get Chapter Progress
  function getChapterProgress(chapterId) {
    let completedLevels = 0;
    LEVELS.forEach(level => {
      const progress = state.levelProgress[`${chapterId}-${level.id}`];
      const totalQuestions = state.questions.filter(q => q.chapterId === chapterId && q.level === level.id).length;
      if (progress && progress.completed === totalQuestions && totalQuestions > 0) {
        completedLevels++;
      }
    });
    return { completedLevels };
  }

  // Update Hash
  function updateHash(hash) {
    window.history.replaceState(null, '', hash ? `#${hash}` : window.location.pathname);
  }

  // Show Loading
  function showLoading(show) {
    if (elements.loadingOverlay) {
      elements.loadingOverlay.style.display = show ? 'flex' : 'none';
    }
  }

  // Scroll to Top
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Public API
  return {
    init,
    selectChapter,
    selectLevel,
    _state: state
  };
})();

// Auto-init
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('levelCards')) {
    MS_HanhTrinh.init();
  }
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_HanhTrinh;
}