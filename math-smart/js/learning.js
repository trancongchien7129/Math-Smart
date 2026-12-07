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
    learningError: document.getElementById('learningError'),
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

  function validateContentData() {
    const errors = [];
    const lessonIds = new Set();
    const questionIds = new Set();
    const validTopics = new Set();
    const expectedChapters = {
      chapter_01: "Mệnh đề và tập hợp",
      chapter_02: "Bất phương trình và hệ bất phương trình bậc nhất hai ẩn",
      chapter_03: "Hệ thức lượng trong tam giác",
      chapter_04: "Vectơ",
      chapter_05: "Các số đặc trưng của mẫu số liệu không ghép nhóm"
    };

    const chapters = window.MS_CHAPTERS || [];
    if (chapters.length !== 5) {
      errors.push("MS_CHAPTERS phải có đúng 5 chương.");
    }

    Object.entries(expectedChapters).forEach(([chapterId, expectedTitle]) => {
      const chapter = chapters.find(item => item.id === chapterId);
      if (!chapter) {
        errors.push(`Thiếu chương ${chapterId}.`);
      } else if (chapter.title !== expectedTitle) {
        errors.push(`Tên chương ${chapterId} không khớp SPECC.`);
      }
    });

    const lessons = window.MS_LESSONS || {};
    Object.entries(lessons).forEach(([chapterId, chapterLessons]) => {
      if (!Array.isArray(chapterLessons)) {
        errors.push(`MS_LESSONS.${chapterId} phải là một mảng.`);
        return;
      }

      chapterLessons.forEach((lesson, index) => {
        if (!lesson || typeof lesson !== "object") {
          errors.push(`Bài học ${chapterId}[${index}] không phải object.`);
          return;
        }

        ["id", "chapterId", "title", "objectives", "keyPoints", "formulas", "explanation", "examples", "practiceTopic"].forEach(field => {
          if (!(field in lesson)) {
            errors.push(`Bài học ${lesson.id || `${chapterId}[${index}]`} thiếu trường ${field}.`);
          }
        });

        if (lesson.id) {
          if (lessonIds.has(lesson.id)) errors.push(`ID bài học trùng: ${lesson.id}`);
          lessonIds.add(lesson.id);
        }
        if (lesson.chapterId !== chapterId) {
          errors.push(`Bài học ${lesson.id || index} thuộc sai chapterId.`);
        }
        const chapterPrefix = chapterId.replace("chapter_", "c");
        if (lesson.id && !new RegExp(`^${chapterPrefix}_l\\d{2}$`).test(lesson.id)) {
          errors.push(`ID bài học ${lesson.id} không đúng quy tắc ${chapterPrefix}_lYY.`);
        }
        if (lesson.practiceTopic && !new RegExp(`^${chapterPrefix}_t\\d{2}$`).test(lesson.practiceTopic)) {
          errors.push(`Topic ${lesson.practiceTopic} không đúng quy tắc ${chapterPrefix}_tYY.`);
        }
        if (lesson.practiceTopic) validTopics.add(lesson.practiceTopic);

        if (lesson.objectives && !Array.isArray(lesson.objectives)) {
          errors.push(`objectives của ${lesson.id || chapterId} phải là mảng.`);
        }
        if (lesson.objectives && lesson.objectives.some(item => typeof item !== "string")) {
          errors.push(`Mọi phần tử objectives của ${lesson.id || chapterId} phải là chuỗi.`);
        }
        if (lesson.keyPoints && !Array.isArray(lesson.keyPoints)) {
          errors.push(`keyPoints của ${lesson.id || chapterId} phải là mảng.`);
        }
        if (lesson.keyPoints && lesson.keyPoints.some(item => typeof item !== "string")) {
          errors.push(`Mọi phần tử keyPoints của ${lesson.id || chapterId} phải là chuỗi.`);
        }
        if (lesson.formulas && !Array.isArray(lesson.formulas)) {
          errors.push(`formulas của ${lesson.id || chapterId} phải là mảng.`);
        }
        if (lesson.formulas && lesson.formulas.some(item => typeof item !== "string")) {
          errors.push(`Mọi phần tử formulas của ${lesson.id || chapterId} phải là chuỗi.`);
        }
        if (lesson.examples && !Array.isArray(lesson.examples)) {
          errors.push(`examples của ${lesson.id || chapterId} phải là mảng.`);
        } else if (lesson.examples) {
          lesson.examples.forEach((example, exampleIndex) => {
            if (!example || typeof example.question !== "string" || typeof example.solution !== "string") {
              errors.push(`Ví dụ ${exampleIndex + 1} của ${lesson.id || chapterId} phải có question và solution dạng chuỗi.`);
            }
          });
        }
      });
    });

    const questions = window.MS_QUESTIONS || {};
    Object.entries(questions).forEach(([chapterId, chapterQuestions]) => {
      if (!Array.isArray(chapterQuestions)) {
        errors.push(`MS_QUESTIONS.${chapterId} phải là một mảng.`);
        return;
      }

      const chapterLessons = Array.isArray(lessons[chapterId]) ? lessons[chapterId] : [];
      const chapterTopics = [...new Set(chapterLessons
        .map(lesson => lesson && lesson.practiceTopic)
        .filter(Boolean))];
      if (chapterQuestions.length > 0) {
        const expectedCount = chapterTopics.length * 20;
        if (chapterQuestions.length !== expectedCount) {
          errors.push(`Chương ${chapterId} có ${chapterQuestions.length}/${expectedCount} câu hỏi theo ${chapterTopics.length} topic.`);
        }

        chapterTopics.forEach(topic => {
          const topicQuestions = chapterQuestions.filter(question => question.topic === topic);
          if (topicQuestions.length !== 20) {
            errors.push(`Topic ${topic} có ${topicQuestions.length}/20 câu hỏi.`);
          }
          for (let level = 1; level <= 5; level += 1) {
            const levelCount = topicQuestions.filter(question => question.level === level).length;
            if (levelCount !== 4) {
              errors.push(`Topic ${topic} cấp ${level} có ${levelCount}/4 câu hỏi.`);
            }
          }
        });
      }

      chapterQuestions.forEach((question, index) => {
        ["id", "chapterId", "level", "topic", "question", "options", "answer", "explanation", "commonMistake"].forEach(field => {
          if (!(field in question)) {
            errors.push(`Câu hỏi ${question.id || `${chapterId}[${index}]`} thiếu trường ${field}.`);
          }
        });

        if (question.id) {
          if (questionIds.has(question.id)) errors.push(`ID câu hỏi trùng: ${question.id}`);
          questionIds.add(question.id);
        }
        if (question.chapterId !== chapterId) {
          errors.push(`Câu hỏi ${question.id || index} thuộc sai chapterId.`);
        }
        if (!Number.isInteger(question.level) || question.level < 1 || question.level > 5) {
          errors.push(`Level của câu hỏi ${question.id || index} không hợp lệ.`);
        }
        if (!Array.isArray(question.options) || question.options.length !== 4) {
          errors.push(`Câu hỏi ${question.id || index} phải có đúng 4 đáp án.`);
        }
        if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3) {
          errors.push(`Answer của câu hỏi ${question.id || index} không hợp lệ.`);
        }
        if (question.topic && validTopics.size > 0 && !validTopics.has(question.topic)) {
          errors.push(`Topic ${question.topic} của câu hỏi ${question.id || index} không tồn tại trong bài học.`);
        }
      });
    });

    const result = { valid: errors.length === 0, errors };
    console.log(`[MS_validateData] ${result.valid ? "PASS" : "FAIL"}`, result.errors);
    return result;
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
      const emptyTitle = elements.emptyLessons.querySelector('.empty-state-title');
      const emptyMessage = elements.emptyLessons.querySelector('.empty-state-message');
      if (emptyTitle) emptyTitle.textContent = 'Sắp có nội dung';
      if (emptyMessage) emptyMessage.textContent = 'Chương này chưa có bài học được nhập.';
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
        <p class="lesson-desc">${lesson.explanation || lesson.summary || ''}</p>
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
    elements.startLessonBtn.innerHTML = `${getIcon('practice')} Luyện tập bài này`;
    elements.startLessonBtn.href = `lam-bai.html?chapterId=${encodeURIComponent(lesson.chapterId)}&topic=${encodeURIComponent(lesson.practiceTopic || '')}`;

    let html = `
      <div class="lesson-detail">
        <div class="lesson-detail-header">
          <span class="badge badge-${chapter?.colorClass?.replace('chapter-', '') || 'primary'}">${chapter?.title || 'Chương'}</span>
          <span class="badge badge-neutral">Bài ${lesson.order}</span>
          ${progress.completed ? '<span class="badge badge-success"><span class="badge-dot"></span> Đã hoàn thành</span>' : ''}
        </div>

        <div class="lesson-detail-section">
          <h4 class="lesson-detail-title">${getIcon('book-open')} Mục tiêu bài học</h4>
          ${lesson.objectives && lesson.objectives.length > 0
            ? `<ul>${lesson.objectives.map(item => `<li>${item}</li>`).join('')}</ul>`
            : '<p>Chưa có mục tiêu được cung cấp.</p>'}
        </div>

        <div class="lesson-detail-section">
          <h4 class="lesson-detail-title">${getIcon('book-open')} Kiến thức trọng tâm</h4>
          ${lesson.keyPoints && lesson.keyPoints.length > 0
            ? `<ul>${lesson.keyPoints.map(item => `<li>${item}</li>`).join('')}</ul>`
            : '<p>Chưa có kiến thức trọng tâm được cung cấp.</p>'}
        </div>

        <div class="lesson-detail-section">
          <h4 class="lesson-detail-title">${getIcon('book-open')} Mô tả</h4>
          <p>${lesson.explanation || lesson.summary || ''}</p>
        </div>

        <div class="lesson-detail-section">
          <h4 class="lesson-detail-title">${getIcon('formula')} Công thức chính</h4>
          <div class="formulas-list">
    `;

    if (lesson.formulas && lesson.formulas.length > 0) {
      lesson.formulas.forEach(formula => {
        html += `<div class="formula-item"><span class="formula-math"></span></div>`;
      });
    } else {
      html += `
        <div class="empty-state lesson-detail-empty" role="status">
          ${getIcon('formula')}
          <p>Chưa có công thức được cung cấp cho bài học này.</p>
        </div>
      `;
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
    } else {
      html += `
        <div class="empty-state lesson-detail-empty" role="status">
          ${getIcon('example')}
          <p>Chưa có ví dụ và lời giải được cung cấp cho bài học này.</p>
        </div>
      `;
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

    // Render formulas directly so KaTeX handles raw formula strings.
    if (window.katex && lesson.formulas) {
      elements.modalLessonBody.querySelectorAll('.formula-math').forEach((element, index) => {
        try {
          window.katex.render(lesson.formulas[index], element, {
            throwOnError: false,
            strict: false
          });
        } catch (error) {
          console.warn('[Learning] KaTeX render failed:', error);
          element.textContent = lesson.formulas[index];
        }
      });
    }

    // Render remaining math inside examples and explanations.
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

    try {
      await loadData();
    } catch (error) {
      console.error('[Learning] Failed to load lesson content:', error);
      elements.learningError?.classList.remove('hidden');
      elements.emptyLessons?.classList.add('hidden');
      return;
    }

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
        const lessonId = e.currentTarget.dataset.lesson;
        if (!lessonId) e.preventDefault();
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
    validateData: validateContentData,
    getChapters: () => window.MS_ChaptersUtils?.getPublished() || [],
    getLessons: (chapterId = null) => chapterId
      ? window.MS_LessonsUtils?.getByChapter(chapterId) || []
      : window.MS_LessonsUtils?.getAll() || [],
    getQuestions: (filters = {}) => {
      const all = window.MS_QuestionsUtils?.getAll() || [];
      return all.filter(question =>
        (!filters.chapterId || question.chapterId === filters.chapterId) &&
        (!filters.level || question.level === filters.level) &&
        (!filters.topic || question.topic === filters.topic)
      );
    },
    refresh: () => {
      loadData().then(() => {
        renderLessons();
      });
    }
  };

  window.MS_validateData = validateContentData;

})();