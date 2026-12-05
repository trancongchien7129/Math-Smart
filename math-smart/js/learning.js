/**
 * Math Smart - learning.js
 * Learning page logic - Chapter selection, Lesson cards, Lesson detail modal
 */

(function() {
  'use strict';

  // =========================================
  // STATE
  // =========================================
  let currentChapterId = null;
  let currentLessonId = null;
  let allLessons = [];
  let userProgress = {};

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    chapterSelect: document.getElementById('chapterSelect'),
    chapterTabs: document.getElementById('chapterTabs'),
    lessonsGrid: document.getElementById('lessonsGrid'),
    emptyLessons: document.getElementById('emptyLessons'),
    lessonsSubtitle: document.getElementById('lessonsSubtitle'),

    // Modal
    lessonModal: document.getElementById('lessonModal'),
    modalLessonTitle: document.getElementById('modalLessonTitle'),
    modalLessonBody: document.getElementById('modalLessonBody'),
    closeLessonModal: document.getElementById('closeLessonModal'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    startLessonBtn: document.getElementById('startLessonBtn')
  };

  // =========================================
  // ICONS
  // =========================================
  const ICONS = {
    'book-open': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    'play': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
    'check': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
    'lock': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    'clock': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    'xp': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    'formula': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 17H20"/><path d="M6.5 17H20"/><path d="M12 17v-5"/><path d="M9 14h6"/></svg>`,
    'example': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    'practice': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`
  };

  // =========================================
  // UTILITIES
  // =========================================
  function formatTime(minutes) {
    if (minutes < 60) return `${minutes} phút`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  }

  function renderMath(element) {
    if (window.renderMathInElement) {
      window.renderMathInElement(element, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false
      });
    }
  }

  function getIcon(name) {
    return ICONS[name] || '';
  }

  function showModal() {
    elements.lessonModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    elements.closeLessonModal?.focus();
  }

  function hideModal() {
    elements.lessonModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
      <div class="toast-content">
        <p class="toast-message">${message}</p>
      </div>
      <button class="toast-close" aria-label="Đóng">&times;</button>
    `;
    container.appendChild(toast);

    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    setTimeout(() => toast.remove(), 5000);
  }

  // =========================================
  // RENDER FUNCTIONS
  // =========================================
  function renderChapterTabs() {
    if (!elements.chapterTabs) return;

    const chapters = window.MS_ChaptersUtils.getPublished();
    elements.chapterTabs.innerHTML = '';

    chapters.forEach((chapter, index) => {
      const isActive = chapter.id === currentChapterId;
      const btn = document.createElement('button');
      btn.className = `tab ${isActive ? 'active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', isActive);
      btn.setAttribute('data-chapter', chapter.id);
      btn.textContent = chapter.shortTitle || chapter.title;
      btn.addEventListener('click', () => selectChapter(chapter.id));
      elements.chapterTabs.appendChild(btn);
    });

    // Also populate select dropdown
    if (elements.chapterSelect) {
      elements.chapterSelect.innerHTML = '<option value="">Tất cả chương</option>';
      chapters.forEach(chapter => {
        const opt = document.createElement('option');
        opt.value = chapter.id;
        opt.textContent = chapter.title;
        elements.chapterSelect.appendChild(opt);
      });
      elements.chapterSelect.value = currentChapterId || '';
    }
  }

  function renderLessons() {
    if (!elements.lessonsGrid || !elements.emptyLessons) return;

    let lessons = allLessons;
    if (currentChapterId) {
      lessons = lessons.filter(l => l.chapterId === currentChapterId);
    }

    if (lessons.length === 0) {
      elements.lessonsGrid.innerHTML = '';
      elements.emptyLessons.classList.remove('hidden');
      if (elements.lessonsSubtitle) {
        elements.lessonsSubtitle.textContent = currentChapterId
          ? 'Chương này chưa có bài học'
          : 'Không có bài học nào';
      }
      return;
    }

    elements.emptyLessons.classList.add('hidden');
    elements.lessonsGrid.innerHTML = '';

    lessons.forEach((lesson, index) => {
      const progress = userProgress[lesson.id] || { completed: false, progress: 0 };
      const isLocked = progress.completed === false && lesson.order > 1 && !isPreviousCompleted(lesson);
      const chapter = window.MS_ChaptersUtils.getById(lesson.chapterId);

      const card = document.createElement('article');
      card.className = `lesson-card ${isLocked ? 'locked' : ''} ${progress.completed ? 'completed' : ''}`;
      card.style.animationDelay = `${index * 60}ms`;
      card.innerHTML = `
        <div class="lesson-header">
          <span class="lesson-number">${lesson.order}</span>
          ${isLocked ? `<span class="badge badge-neutral"><span class="badge-dot" style="background: var(--text-muted)"></span> Đã khóa</span>` : progress.completed ? `<span class="badge badge-success"><span class="badge-dot"></span> Hoàn thành</span>` : ''}
        </div>
        <h3 class="lesson-title">${lesson.title}</h3>
        <p class="lesson-desc">${lesson.summary}</p>
        <div class="lesson-meta">
          <span class="lesson-meta-item">
            ${getIcon('clock')}
            <span>${formatTime(lesson.estimatedTime || 20)}</span>
          </span>
          <span class="lesson-meta-item">
            ${getIcon('xp')}
            <span>${lesson.xpReward || 100} XP</span>
          </span>
        </div>
        <div class="lesson-progress">
          <div class="progress-bar lesson-progress-bar">
            <div class="progress-fill" style="width: ${progress.progress}%"></div>
          </div>
          <div class="lesson-progress-text">
            <span>${progress.progress}%</span>
            <span>${progress.completed ? 'Đã hoàn thành' : 'Chưa bắt đầu'}</span>
          </div>
        </div>
        <div class="lesson-actions">
          <button class="btn btn-primary btn-block ${isLocked ? 'disabled' : ''}" data-action="start" data-lesson="${lesson.id}" ${isLocked ? 'aria-disabled="true"' : ''}>
            ${getIcon('play')} ${progress.completed ? 'Học lại' : 'Bắt đầu'}
          </button>
          <button class="btn btn-outline-primary btn-sm" data-action="detail" data-lesson="${lesson.id}">
            ${getIcon('example')} Chi tiết
          </button>
        </div>
      `;

      elements.lessonsGrid.appendChild(card);
    });

    // Bind events
    elements.lessonsGrid.querySelectorAll('[data-action="start"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (!btn.disabled) startLesson(btn.dataset.lesson);
      });
    });

    elements.lessonsGrid.querySelectorAll('[data-action="detail"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        showLessonDetail(btn.dataset.lesson);
      });
    });
  }

  function isPreviousCompleted(lesson) {
    const prevLesson = allLessons.find(l =>
      l.chapterId === lesson.chapterId && l.order === lesson.order - 1
    );
    if (!prevLesson) return true;
    const prevProgress = userProgress[prevLesson.id];
    return prevProgress?.completed === true;
  }

  function renderLessonDetail(lesson) {
    if (!elements.modalLessonBody || !elements.modalLessonTitle) return;

    const progress = userProgress[lesson.id] || { completed: false, progress: 0 };
    const chapter = window.MS_ChaptersUtils.getById(lesson.chapterId);

    elements.modalLessonTitle.textContent = lesson.title;
    elements.startLessonBtn.dataset.lesson = lesson.id;
    elements.startLessonBtn.innerHTML = `${getIcon('play')} ${progress.completed ? 'Học lại' : 'Bắt đầu học'}`;

    let html = `
      <div class="lesson-detail">
        <div class="lesson-detail-header">
          <span class="badge badge-${chapter?.colorClass?.replace('chapter-', '') || 'primary'}">${chapter?.title || 'Chương'}</span>
          <span class="badge badge-neutral">Bài ${lesson.order}</span>
          ${progress.completed ? '<span class="badge badge-success"><span class="badge-dot"></span> Đã hoàn thành</span>' : ''}
        </div>

        <div class="lesson-detail-section">
          <h4 class="lesson-detail-title">${getIcon('book-open')} Mô tả</h4>
          <p>${lesson.summary}</p>
        </div>

        <div class="lesson-detail-section">
          <h4 class="lesson-detail-title">${getIcon('formula')} Công thức chính</h4>
          <div class="formulas-list">
    `;

    if (lesson.formulas && lesson.formulas.length > 0) {
      lesson.formulas.forEach(formula => {
        html += `<div class="formula-item"><code>${formula}</code></div>`;
      });
    }

    html += `
          </div>
        </div>

        <div class="lesson-detail-section">
          <h4 class="lesson-detail-title">${getIcon('example')} Ví dụ minh họa</h4>
          <div class="examples-list">
    `;

    if (lesson.examples && lesson.examples.length > 0) {
      lesson.examples.forEach((ex, idx) => {
        html += `
          <div class="example-item">
            <h5>Ví dụ ${idx + 1}</h5>
            <div class="example-question"><strong>Câu hỏi:</strong> ${ex.question}</div>
            <div class="example-solution"><strong>Lời giải:</strong> ${ex.solution}</div>
          </div>
        `;
      });
    }

    html += `
          </div>
        </div>

        <div class="lesson-detail-meta">
          <div class="meta-item">
            ${getIcon('clock')}
            <span>Thời gian ước tính: ${formatTime(lesson.estimatedTime || 20)}</span>
          </div>
          <div class="meta-item">
            ${getIcon('xp')}
            <span>Phần thưởng: ${lesson.xpReward || 100} XP</span>
          </div>
          <div class="meta-item">
            ${getIcon('practice')}
            <span>Chủ đề luyện tập: ${lesson.practiceTopic || 'Chưa có'}</span>
          </div>
        </div>
      </div>
    `;

    elements.modalLessonBody.innerHTML = html;

    // Render math
    renderMath(elements.modalLessonBody);
  }

  // =========================================
  // ACTIONS
  // =========================================
  function selectChapter(chapterId) {
    currentChapterId = chapterId === '' ? null : chapterId;
    renderChapterTabs();
    renderLessons();

    // Update URL
    const url = new URL(window.location);
    if (currentChapterId) {
      url.searchParams.set('chapter', currentChapterId);
    } else {
      url.searchParams.delete('chapter');
    }
    window.history.replaceState({}, '', url);
  }

  function startLesson(lessonId) {
    const lesson = allLessons.find(l => l.id === lessonId);
    if (!lesson) return;

    // Navigate to lesson detail page or show modal
    // For now, show modal
    showLessonDetail(lessonId);

    // Track analytics
    if (window.gtag) {
      window.gtag('event', 'start_lesson', { lesson_id: lessonId, chapter_id: lesson.chapterId });
    }
  }

  function showLessonDetail(lessonId) {
    const lesson = allLessons.find(l => l.id === lessonId);
    if (!lesson) return;

    currentLessonId = lessonId;
    renderLessonDetail(lesson);
    showModal();
  }

  function completeLesson(lessonId) {
    const lesson = allLessons.find(l => l.id === lessonId);
    if (!lesson) return;

    // Update local progress
    userProgress[lessonId] = {
      completed: true,
      progress: 100,
      completedAt: new Date().toISOString()
    };
    localStorage.setItem('ms_lesson_progress', JSON.stringify(userProgress));

    // Award XP
    if (window.MS_Dashboard) {
      window.MS_Dashboard.addXP(lesson.xpReward || 100);
    }

    // Show success toast
    showToast(`Chúc mừng! Bạn đã hoàn thành bài "${lesson.title}" và nhận ${lesson.xpReward || 100} XP!`, 'success');

    // Re-render
    renderLessons();
    hideModal();
  }

  // =========================================
  // DATA LOADING
  // =========================================
  async function loadData() {
    // Load all lessons
    allLessons = window.MS_LessonsUtils.getAll().sort((a, b) => {
      const chapterOrder = (window.MS_ChaptersUtils.getById(a.chapterId)?.order || 0) - (window.MS_ChaptersUtils.getById(b.chapterId)?.order || 0);
      if (chapterOrder !== 0) return chapterOrder;
      return a.order - b.order;
    });

    // Load user progress from localStorage
    try {
      const stored = localStorage.getItem('ms_lesson_progress');
      if (stored) {
        userProgress = JSON.parse(stored);
      }
    } catch (e) {
      userProgress = {};
    }

    // Try to load from Supabase
    if (window.MS_Supabase?.isConfigured) {
      try {
        const user = JSON.parse(localStorage.getItem('ms_user') || '{}');
        if (user.id) {
          const { data, error } = await window.MS_Supabase.client
            .from('lesson_progress')
            .select('*')
            .eq('user_id', user.id);

          if (data && !error) {
            data.forEach(p => {
              userProgress[p.lesson_id] = {
                completed: p.completed,
                progress: p.progress,
                completedAt: p.completed_at
              };
            });
            localStorage.setItem('ms_lesson_progress', JSON.stringify(userProgress));
          }
        }
      } catch (e) {
        console.log('[Learning] Supabase progress load failed');
      }
    }
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[Learning] Initializing...');

    await loadData();

    // Get chapter from URL
    const urlParams = new URLSearchParams(window.location.search);
    const chapterParam = urlParams.get('chapter');
    if (chapterParam && window.MS_ChaptersUtils.getById(chapterParam)) {
      currentChapterId = chapterParam;
    }

    // Render
    renderChapterTabs();
    renderLessons();

    // Bind events
    if (elements.chapterSelect) {
      elements.chapterSelect.addEventListener('change', (e) => {
        selectChapter(e.target.value);
      });
    }

    if (elements.closeLessonModal) {
      elements.closeLessonModal.addEventListener('click', hideModal);
    }

    if (elements.closeModalBtn) {
      elements.closeModalBtn.addEventListener('click', hideModal);
    }

    if (elements.lessonModal) {
      elements.lessonModal.addEventListener('click', (e) => {
        if (e.target === elements.lessonModal) hideModal();
      });
    }

    if (elements.startLessonBtn) {
      elements.startLessonBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const lessonId = e.currentTarget.dataset.lesson;
        if (lessonId) {
          hideModal();
          // Navigate to lesson viewer or practice
          window.location.href = `hanh-trinh.html?lesson=${lessonId}`;
        }
      });
    }

    // Keyboard: Escape to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !elements.lessonModal.classList.contains('hidden')) {
        hideModal();
      }
    });

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    console.log('[Learning] Initialized');
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_Learning = {
    init,
    selectChapter,
    startLesson,
    showLessonDetail,
    completeLesson,
    refresh: () => {
      loadData().then(() => {
        renderLessons();
      });
    }
  };

})();