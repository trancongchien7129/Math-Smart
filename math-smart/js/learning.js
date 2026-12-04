/* =========================================
   Math Smart - learning.js
   Học Toán - Trang học bài theo chương/bài
   ========================================= */

const MS_Learning = (function() {
  'use strict';

  // State
  let state = {
    currentChapterId: null,
    currentLessonId: null,
    chapters: [],
    lessons: [],
    userProgress: {}
  };

  // DOM Elements
  let elements = {};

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
      lessonList: document.getElementById('lessonList'),
      lessonDetail: document.getElementById('lessonDetail'),
      lessonTitle: document.getElementById('lessonTitle'),
      lessonSummary: document.getElementById('lessonSummary'),
      lessonContent: document.getElementById('lessonContent'),
      lessonActions: document.getElementById('lessonActions'),
      btnPrevLesson: document.getElementById('btnPrevLesson'),
      btnNextLesson: document.getElementById('btnNextLesson'),
      btnPractice: document.getElementById('btnPractice'),
      breadcrumb: document.getElementById('breadcrumb'),
      loadingOverlay: document.getElementById('loadingOverlay')
    };
  }

  // Load Data
  async function loadData() {
    showLoading(true);
    try {
      // Load chapters
      if (window.MS_Chapters) {
        state.chapters = window.MS_Chapters.getAll();
      }

      // Load lessons
      if (window.MS_Lessons) {
        state.lessons = window.MS_Lessons.getAll();
      }

      // Load user progress from Supabase
      if (window.MS_Supabase && window.MS_Auth && window.MS_Auth.isLoggedIn()) {
        const progress = await window.MS_Supabase.getUserProgress();
        if (progress) {
          state.userProgress = progress;
        }
      }
    } catch (error) {
      console.error('Error loading learning data:', error);
      MS_UI.toast('Không thể tải dữ liệu bài học', 'error');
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

    // Lesson selection
    if (elements.lessonList) {
      elements.lessonList.addEventListener('click', (e) => {
        const card = e.target.closest('.lesson-card');
        if (card) {
          const lessonId = card.dataset.lessonId;
          if (lessonId) {
            selectLesson(lessonId);
          }
        }
      });
    }

    // Navigation buttons
    if (elements.btnPrevLesson) {
      elements.btnPrevLesson.addEventListener('click', goToPrevLesson);
    }
    if (elements.btnNextLesson) {
      elements.btnNextLesson.addEventListener('click', goToNextLesson);
    }
    if (elements.btnPractice) {
      elements.btnPractice.addEventListener('click', goToPractice);
    }

    // Example toggles
    document.addEventListener('click', (e) => {
      const toggle = e.target.closest('.example-toggle');
      if (toggle) {
        const solution = toggle.closest('.example-card').querySelector('.example-solution');
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !expanded);
        solution.classList.toggle('visible', !expanded);
      }
    });

    // Hash change
    window.addEventListener('hashchange', detectChapterFromHash);
  }

  // Detect chapter from URL hash
  function detectChapterFromHash() {
    const hash = window.location.hash.slice(1);
    if (hash && hash.startsWith('chapter-')) {
      const chapterId = hash.replace('chapter-', '');
      if (state.chapters.find(c => c.id === chapterId)) {
        selectChapter(chapterId);
        return;
      }
    }
    // Default: show chapter selector
    showChapterSelector();
  }

  // Render current view
  function render() {
    if (state.currentChapterId && state.currentLessonId) {
      renderLessonDetail();
    } else if (state.currentChapterId) {
      renderLessonList();
    } else {
      showChapterSelector();
    }
  }

  // Show Chapter Selector
  function showChapterSelector() {
    state.currentChapterId = null;
    state.currentLessonId = null;
    updateHash('');

    if (elements.chapterSelect) elements.chapterSelect.style.display = 'block';
    if (elements.lessonList) elements.lessonList.style.display = 'none';
    if (elements.lessonDetail) elements.lessonDetail.style.display = 'none';
    if (elements.breadcrumb) elements.breadcrumb.style.display = 'none';

    renderChapterGrid();
  }

  // Render Chapter Grid
  function renderChapterGrid() {
    if (!elements.chapterGrid) return;

    elements.chapterGrid.innerHTML = state.chapters.map(chapter => {
      const progress = state.userProgress[chapter.id] || { completedLessons: 0, totalLessons: chapter.lessons || 4 };
      const percent = progress.totalLessons > 0 ? Math.round((progress.completedLessons / progress.totalLessons) * 100) : 0;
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
              <span class="chapter-lessons-count">${progress.totalLessons} bài</span>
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
              ${isCompleted ? 'Đã hoàn thành' : 'Bắt đầu học'}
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
    state.currentLessonId = null;
    updateHash(`chapter-${chapterId}`);

    if (elements.chapterSelect) elements.chapterSelect.style.display = 'none';
    if (elements.lessonList) elements.lessonList.style.display = 'block';
    if (elements.lessonDetail) elements.lessonDetail.style.display = 'none';
    if (elements.breadcrumb) {
      elements.breadcrumb.style.display = 'flex';
      elements.breadcrumb.innerHTML = `
        <a href="#" data-action="back-to-chapters" class="breadcrumb-item">Chương ${chapter.number}</a>
        <span class="breadcrumb-separator">/</span>
        <span class="breadcrumb-item current">${chapter.title}</span>
      `;
    }

    renderLessonList();
    scrollToTop();
  }

  // Render Lesson List
  function renderLessonList() {
    if (!elements.lessonList) return;

    const chapter = state.chapters.find(c => c.id === state.currentChapterId);
    const chapterLessons = state.lessons.filter(l => l.chapterId === state.currentChapterId);

    elements.lessonList.innerHTML = chapterLessons.map(lesson => {
      const progress = state.userProgress[lesson.id] || { completed: false };
      const isCompleted = progress.completed;

      return `
        <article class="lesson-card ${isCompleted ? 'completed' : ''}" data-lesson-id="${lesson.id}">
          <div class="lesson-card-header">
            <div class="lesson-number">${lesson.number}</div>
            <div class="lesson-card-info">
              <h3 class="lesson-card-title">${lesson.title}</h3>
              <p class="lesson-card-summary">${lesson.summary}</p>
            </div>
          </div>
          <div class="lesson-card-actions">
            <button class="btn btn-primary btn-sm" ${isCompleted ? 'disabled' : ''}>
              ${isCompleted ? 'Đã học' : 'Học bài này'}
            </button>
            <a href="hanh-trinh.html#chapter-${state.currentChapterId}&level=1" class="btn btn-secondary btn-sm">
              Luyện tập
            </a>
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

    // Bind breadcrumb click
    const backLink = elements.breadcrumb?.querySelector('[data-action="back-to-chapters"]');
    if (backLink) {
      backLink.addEventListener('click', (e) => {
        e.preventDefault();
        showChapterSelector();
      });
    }
  }

  // Select Lesson
  function selectLesson(lessonId) {
    const lesson = state.lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    state.currentLessonId = lessonId;
    updateHash(`chapter-${state.currentChapterId}&lesson-${lessonId}`);

    if (elements.lessonList) elements.lessonList.style.display = 'none';
    if (elements.lessonDetail) elements.lessonDetail.style.display = 'block';

    renderLessonDetail();
    scrollToTop();
  }

  // Render Lesson Detail
  function renderLessonDetail() {
    const lesson = state.lessons.find(l => l.id === state.currentLessonId);
    const chapter = state.chapters.find(c => c.id === state.currentChapterId);
    if (!lesson || !chapter) return;

    // Update breadcrumb
    if (elements.breadcrumb) {
      elements.breadcrumb.innerHTML = `
        <a href="#" data-action="back-to-chapters" class="breadcrumb-item">Chương ${chapter.number}</a>
        <span class="breadcrumb-separator">/</span>
        <a href="#chapter-${state.currentChapterId}" data-action="back-to-lessons" class="breadcrumb-item">${chapter.title}</a>
        <span class="breadcrumb-separator">/</span>
        <span class="breadcrumb-item current">Bài ${lesson.number}: ${lesson.title}</span>
      `;

      // Bind breadcrumb clicks
      elements.breadcrumb.querySelectorAll('[data-action]').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const action = link.dataset.action;
          if (action === 'back-to-chapters') showChapterSelector();
          else if (action === 'back-to-lessons') selectChapter(state.currentChapterId);
        });
      });
    }

    // Lesson title
    if (elements.lessonTitle) {
      elements.lessonTitle.textContent = `Bài ${lesson.number}: ${lesson.title}`;
    }

    // Lesson summary
    if (elements.lessonSummary) {
      elements.lessonSummary.textContent = lesson.summary;
    }

    // Lesson content
    if (elements.lessonContent) {
      elements.lessonContent.innerHTML = `
        ${renderFormulas(lesson.formulas)}
        ${renderExamples(lesson.examples)}
      `;
    }

    // Update navigation buttons
    updateNavButtons(lesson);

    // Render math
    if (window.renderMathInElement) {
      window.renderMathInElement(elements.lessonContent, {
        delimiters: [{ left: '$', right: '$', display: false }]
      });
    }

    // Mark lesson as viewed (not completed)
    markLessonViewed(lesson.id);
  }

  // Render Formulas
  function renderFormulas(formulas) {
    if (!formulas || formulas.length === 0) return '';

    return `
      <div class="formula-box">
        <div class="formula-box-title">Công thức cần nhớ</div>
        <ul class="formula-list">
          ${formulas.map(f => `<li class="formula-item">${f}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Render Examples
  function renderExamples(examples) {
    if (!examples || examples.length === 0) return '';

    return `
      <section class="examples-section">
        <h3 class="examples-title">Ví dụ minh họa</h3>
        ${examples.map((ex, i) => `
          <article class="example-card">
            <div class="example-question"><strong>Ví dụ ${i + 1}:</strong> ${ex.question}</div>
            <button class="example-toggle" aria-expanded="false" aria-controls="solution-${lesson.id}-${i}">Xem lời giải</button>
            <div class="example-solution" id="solution-${lesson.id}-${i}">${ex.solution}</div>
          </article>
        `).join('')}
      </section>
    `;
  }

  // Update Navigation Buttons
  function updateNavButtons(currentLesson) {
    const chapterLessons = state.lessons.filter(l => l.chapterId === state.currentChapterId)
      .sort((a, b) => a.number - b.number);

    const currentIndex = chapterLessons.findIndex(l => l.id === currentLesson.id);

    // Previous button
    if (elements.btnPrevLesson) {
      if (currentIndex > 0) {
        elements.btnPrevLesson.style.display = 'inline-flex';
        elements.btnPrevLesson.dataset.lessonId = chapterLessons[currentIndex - 1].id;
      } else {
        elements.btnPrevLesson.style.display = 'none';
      }
    }

    // Next button
    if (elements.btnNextLesson) {
      if (currentIndex < chapterLessons.length - 1) {
        elements.btnNextLesson.style.display = 'inline-flex';
        elements.btnNextLesson.dataset.lessonId = chapterLessons[currentIndex + 1].id;
      } else {
        elements.btnNextLesson.style.display = 'none';
      }
    }

    // Practice button
    if (elements.btnPractice) {
      elements.btnPractice.href = `hanh-trinh.html#chapter-${state.currentChapterId}&level=1`;
    }
  }

  // Navigation Functions
  function goToPrevLesson() {
    const lessonId = elements.btnPrevLesson?.dataset.lessonId;
    if (lessonId) selectLesson(lessonId);
  }

  function goToNextLesson() {
    const lessonId = elements.btnNextLesson?.dataset.lessonId;
    if (lessonId) selectLesson(lessonId);
  }

  function goToPractice() {
    window.location.href = `hanh-trinh.html#chapter-${state.currentChapterId}&level=1`;
  }

  // Mark Lesson Viewed
  async function markLessonViewed(lessonId) {
    const progress = state.userProgress[lessonId] || { viewed: false, completed: false };
    if (!progress.viewed) {
      progress.viewed = true;
      state.userProgress[lessonId] = progress;
      await saveProgress(lessonId, progress);
    }
  }

  // Mark Lesson Completed
  async function markLessonCompleted(lessonId) {
    const progress = state.userProgress[lessonId] || { viewed: true, completed: false };
    if (!progress.completed) {
      progress.completed = true;
      progress.completedAt = new Date().toISOString();
      state.userProgress[lessonId] = progress;
      await saveProgress(lessonId, progress);

      // Update UI
      const lessonCard = elements.lessonList?.querySelector(`[data-lesson-id="${lessonId}"]`);
      if (lessonCard) {
        lessonCard.classList.add('completed');
        const btn = lessonCard.querySelector('.btn-primary');
        if (btn) {
          btn.textContent = 'Đã học';
          btn.disabled = true;
        }
      }

      // Check if chapter completed
      checkChapterCompletion();
    }
  }

  // Check Chapter Completion
  function checkChapterCompletion() {
    const chapterLessons = state.lessons.filter(l => l.chapterId === state.currentChapterId);
    const allCompleted = chapterLessons.every(l => state.userProgress[l.id]?.completed);

    if (allCompleted) {
      const chapterCard = elements.chapterGrid?.querySelector(`[data-chapter-id="${state.currentChapterId}"]`);
      if (chapterCard) {
        chapterCard.classList.add('completed');
        const btn = chapterCard.querySelector('.btn-primary');
        if (btn) {
          btn.textContent = 'Đã hoàn thành';
          btn.disabled = true;
        }
        const progressFill = chapterCard.querySelector('.chapter-progress-fill');
        const progressText = chapterCard.querySelector('.chapter-progress-text');
        if (progressFill) progressFill.style.width = '100%';
        if (progressText) progressText.textContent = '100%';

        MS_UI.toast('Chúc mừng! Bạn đã hoàn thành chương này!', 'success');
      }
    }
  }

  // Save Progress to Supabase
  async function saveProgress(lessonId, progress) {
    if (window.MS_Supabase && window.MS_Auth && window.MS_Auth.isLoggedIn()) {
      try {
        await window.MS_Supabase.updateLessonProgress(lessonId, progress);
      } catch (error) {
        console.error('Error saving progress:', error);
      }
    }
  }

  // Update URL Hash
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
    selectLesson,
    markLessonCompleted,
    _state: state
  };
})();

// Auto-init if on learning page
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('chapterGrid')) {
    MS_Learning.init();
  }
});

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_Learning;
}