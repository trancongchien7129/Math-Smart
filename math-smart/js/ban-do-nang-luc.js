/* =========================================
   Math Smart - ban-do-nang-luc.js
   Bản đồ năng lực - Tổng quan & Chi tiết theo chương
   ========================================= */

const MS_BanDoNangLuc = (function() {
  'use strict';

  // State
  let state = {
    chapters: [],
    overview: {},
    chapterDetails: {},
    currentView: 'overview', // 'overview', 'chapter'
    currentChapterId: null
  };

  // DOM Elements
  let elements = {};

  // Initialize
  async function init() {
    cacheElements();
    await loadData();
    bindEvents();
    detectViewFromHash();
    render();
  }

  // Cache DOM
  function cacheElements() {
    elements = {
      viewOverview: document.getElementById('viewOverview'),
      viewChapter: document.getElementById('viewChapter'),
      overallMastery: document.getElementById('overallMastery'),
      masteryFill: document.getElementById('masteryFill'),
      masteryText: document.getElementById('masteryText'),
      totalXP: document.getElementById('totalXP'),
      totalQuestions: document.getElementById('totalQuestions'),
      streak: document.getElementById('streak'),
      chapterMasteryGrid: document.getElementById('chapterMasteryGrid'),
      chapterTitle: document.getElementById('chapterTitle'),
      chapterMastery: document.getElementById('chapterMastery'),
      chapterMasteryFill: document.getElementById('chapterMasteryFill'),
      chapterMasteryText: document.getElementById('chapterMasteryText'),
      chapterXP: document.getElementById('chapterXP'),
      chapterQuestions: document.getElementById('chapterQuestions'),
      chapterTime: document.getElementById('chapterTime'),
      levelBars: document.getElementById('levelBars'),
      topicMastery: document.getElementById('topicMastery'),
      btnBackOverview: document.getElementById('btnBackOverview'),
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

      if (window.MS_Supabase && window.MS_Auth && window.MS_Auth.isLoggedIn()) {
        const progress = await window.MS_Supabase.getUserProgress();
        if (progress) {
          state.overview = progress.overview || {};
          state.chapterDetails = progress.chapterDetails || {};
        }
      } else {
        // Demo data
        state.overview = getDemoOverview();
        state.chapterDetails = getDemoChapterDetails();
      }

      computeDerivedData();
    } catch (error) {
      console.error('Error loading capability map:', error);
      MS_UI.toast('Không thể tải bản đồ năng lực', 'error');
    } finally {
      showLoading(false);
    }
  }

  // Demo Data
  function getDemoOverview() {
    return {
      totalXP: 2850,
      totalQuestions: 156,
      correctQuestions: 124,
      streak: 7,
      longestStreak: 12,
      chaptersCompleted: 1,
      levelsCompleted: 8,
      masteryPercent: 68
    };
  }

  function getDemoChapterDetails() {
    return {
      'chapter-1': {
        masteryPercent: 85,
        xpEarned: 1200,
        questionsAttempted: 45,
        correctCount: 38,
        timeSpent: 3600000, // ms
        levels: {
          1: { completed: 10, total: 10, bestScore: 95, mastery: 95 },
          2: { completed: 10, total: 10, bestScore: 88, mastery: 88 },
          3: { completed: 8, total: 10, bestScore: 80, mastery: 75 },
          4: { completed: 5, total: 10, bestScore: 70, mastery: 60 },
          5: { completed: 3, total: 10, bestScore: 65, mastery: 55 }
        },
        topics: {
          'Định nghĩa hàm số bậc hai': 90,
          'Đồ thị parabol': 85,
          'Đỉnh, trục đối xứng': 88,
          'Vị trí tương đối': 75,
          'Bất phương trình bậc hai': 70
        }
      },
      'chapter-2': {
        masteryPercent: 45,
        xpEarned: 650,
        questionsAttempted: 28,
        correctCount: 18,
        timeSpent: 1800000,
        levels: {
          1: { completed: 8, total: 10, bestScore: 80, mastery: 70 },
          2: { completed: 5, total: 10, bestScore: 65, mastery: 55 },
          3: { completed: 2, total: 10, bestScore: 50, mastery: 40 },
          4: { completed: 0, total: 10, bestScore: 0, mastery: 0 },
          5: { completed: 0, total: 10, bestScore: 0, mastery: 0 }
        },
        topics: {
          'Khái niệm lượng giác': 60,
          'Đường tròn lượng giác': 55,
          'Công thức lượng giác': 45,
          'Phương trình lượng giác': 35
        }
      }
    };
  }

  // Compute Derived Data
  function computeDerivedData() {
    // Already computed in demo data
  }

  // Bind Events
  function bindEvents() {
    // Chapter cards click
    if (elements.chapterMasteryGrid) {
      elements.chapterMasteryGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.chapter-mastery-card');
        if (card) {
          showChapterDetail(card.dataset.chapterId);
        }
      });
    }

    // Back button
    if (elements.btnBackOverview) {
      elements.btnBackOverview.addEventListener('click', showOverview);
    }

    // Hash change
    window.addEventListener('hashchange', detectViewFromHash);
  }

  // Detect View from Hash
  function detectViewFromHash() {
    const hash = window.location.hash.slice(1);
    if (hash && hash.startsWith('chapter-')) {
      const chapterId = hash;
      if (state.chapters.find(c => c.id === chapterId)) {
        showChapterDetail(chapterId);
        return;
      }
    }
    showOverview();
  }

  // Render
  function render() {
    if (state.currentView === 'overview') {
      renderOverview();
    } else {
      renderChapterDetail();
    }
  }

  // Show Overview
  function showOverview() {
    state.currentView = 'overview';
    state.currentChapterId = null;
    updateHash('');

    if (elements.viewOverview) elements.viewOverview.style.display = 'block';
    if (elements.viewChapter) elements.viewChapter.style.display = 'none';

    renderOverview();
    scrollToTop();
  }

  // Render Overview
  function renderOverview() {
    // Overall mastery
    const mastery = state.overview.masteryPercent || 0;
    if (elements.masteryFill) elements.masteryFill.style.width = `${mastery}%`;
    if (elements.masteryText) elements.masteryText.textContent = `${mastery}%`;
    if (elements.overallMastery) {
      // Animate number
      animateNumber(elements.overallMastery, mastery);
    }

    // Stats
    if (elements.totalXP) animateNumber(elements.totalXP, state.overview.totalXP || 0);
    if (elements.totalQuestions) animateNumber(elements.totalQuestions, state.overview.totalQuestions || 0);
    if (elements.streak) animateNumber(elements.streak, state.overview.streak || 0);

    // Chapter mastery grid
    if (elements.chapterMasteryGrid) {
      elements.chapterMasteryGrid.innerHTML = state.chapters.map(chapter => {
        const detail = state.chapterDetails[chapter.id] || { masteryPercent: 0, xpEarned: 0, levels: {} };
        const completedLevels = Object.values(detail.levels).filter(l => l.mastery >= 70).length;

        return `
          <article class="chapter-mastery-card" data-chapter-id="${chapter.id}">
            <div class="chapter-mastery-header">
              <div class="chapter-mastery-number">${chapter.number}</div>
              <div class="chapter-mastery-info">
                <h3>${chapter.title}</h3>
                <p>${chapter.shortDesc}</p>
              </div>
            </div>
            <div class="chapter-mastery-progress">
              <div class="mastery-circle" style="--mastery: ${detail.masteryPercent}%">
                <span class="mastery-value">${detail.masteryPercent}%</span>
              </div>
              <div class="mastery-stats">
                <span>${completedLevels}/5 cấp độ</span>
                <span>${detail.xpEarned || 0} XP</span>
              </div>
            </div>
            <div class="chapter-mastery-levels">
              ${[1,2,3,4,5].map(l => {
                const level = detail.levels[l] || { mastery: 0 };
                return `<div class="level-indicator ${level.mastery >= 70 ? 'mastered' : level.mastery > 0 ? 'learning' : ''}" title="Cấp độ ${l}: ${level.mastery}%"></div>`;
              }).join('')}
            </div>
            <button class="btn btn-primary btn-block btn-sm">Xem chi tiết</button>
          </article>
        `;
      }).join('');
    }
  }

  // Show Chapter Detail
  function showChapterDetail(chapterId) {
    const chapter = state.chapters.find(c => c.id === chapterId);
    if (!chapter) return;

    state.currentView = 'chapter';
    state.currentChapterId = chapterId;
    updateHash(chapterId);

    if (elements.viewOverview) elements.viewOverview.style.display = 'none';
    if (elements.viewChapter) elements.viewChapter.style.display = 'block';

    renderChapterDetail();
    scrollToTop();
  }

  // Render Chapter Detail
  function renderChapterDetail() {
    const chapter = state.chapters.find(c => c.id === state.currentChapterId);
    const detail = state.chapterDetails[state.currentChapterId] || {};

    // Title
    if (elements.chapterTitle) {
      elements.chapterTitle.innerHTML = `
        <span class="chapter-number-badge">${chapter.number}</span>
        ${chapter.title}
      `;
    }

    // Mastery
    const mastery = detail.masteryPercent || 0;
    if (elements.chapterMasteryFill) elements.chapterMasteryFill.style.width = `${mastery}%`;
    if (elements.chapterMasteryText) elements.chapterMasteryText.textContent = `${mastery}%`;
    if (elements.chapterMastery) animateNumber(elements.chapterMastery, mastery);

    // Stats
    if (elements.chapterXP) animateNumber(elements.chapterXP, detail.xpEarned || 0);
    if (elements.chapterQuestions) animateNumber(elements.chapterQuestions, detail.questionsAttempted || 0);
    if (elements.chapterTime) elements.chapterTime.textContent = MS_Utils.formatTime(detail.timeSpent || 0);

    // Level bars
    if (elements.levelBars) {
      elements.levelBars.innerHTML = [1,2,3,4,5].map(level => {
        const levelData = detail.levels?.[level] || { completed: 0, total: 10, bestScore: 0, mastery: 0 };
        const percent = levelData.mastery || 0;
        const isMastered = percent >= 70;

        return `
          <div class="level-bar-item">
            <div class="level-bar-header">
              <span class="level-bar-label">Cấp độ ${level}</span>
              <span class="level-bar-percent">${percent}%</span>
            </div>
            <div class="level-bar-track">
              <div class="level-bar-fill ${isMastered ? 'mastered' : ''}" style="width: ${percent}%"></div>
            </div>
            <div class="level-bar-stats">
              <span>${levelData.completed}/${levelData.total} câu</span>
              <span>Best: ${levelData.bestScore}%</span>
            </div>
          </div>
        `;
      }).join('');
    }

    // Topic mastery
    if (elements.topicMastery && detail.topics) {
      elements.topicMastery.innerHTML = Object.entries(detail.topics).map(([topic, percent]) => `
        <div class="topic-mastery-item">
          <div class="topic-mastery-header">
            <span class="topic-name">${topic}</span>
            <span class="topic-percent">${percent}%</span>
          </div>
          <div class="topic-mastery-bar">
            <div class="topic-mastery-fill" style="width: ${percent}%"></div>
          </div>
        </div>
      `).join('');
    }
  }

  // Animate Number
  function animateNumber(element, target) {
    if (!element) return;
    const start = parseInt(element.textContent) || 0;
    const duration = 800;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      element.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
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
    showOverview,
    showChapterDetail,
    _state: state
  };
})();

// Auto-init
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('chapterMasteryGrid')) {
    MS_BanDoNangLuc.init();
  }
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_BanDoNangLuc;
}