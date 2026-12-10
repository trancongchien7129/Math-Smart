/**
 * Math Smart - learning.js
 * Learning page logic - Chapter selection, lesson list, and reading view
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
  let accountUserId = null;
  let isProgressReady = false;
  let isCompletingLesson = false;
  let katexLoadPromise = null;

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    chapterBrowser: document.getElementById('chapterBrowser'),
    chapterGrid: document.getElementById('chapterGrid'),
    lessonBrowser: document.getElementById('lessonBrowser'),
    lessonList: document.getElementById('lessonList'),
    lessonReader: document.getElementById('lessonReader'),
    learningSummary: document.getElementById('learningSummary'),
    chapterKicker: document.getElementById('chapterKicker'),
    chapterLessonsTitle: document.getElementById('chapterLessonsTitle'),
    chapterDescription: document.getElementById('chapterDescription'),
    chapterProgressLabel: document.getElementById('chapterProgressLabel'),
    chapterProgressTrack: document.getElementById('chapterProgressTrack'),
    chapterProgressFill: document.getElementById('chapterProgressFill'),
    emptyLessons: document.getElementById('emptyLessons'),
    learningError: document.getElementById('learningError'),
    lessonTitle: document.getElementById('lessonTitle'),
    lessonKicker: document.getElementById('lessonKicker'),
    lessonStatus: document.getElementById('lessonStatus'),
    lessonXP: document.getElementById('lessonXP'),
    lessonProgressValue: document.getElementById('lessonProgressValue'),
    lessonProgressTrack: document.getElementById('lessonProgressTrack'),
    lessonProgressFill: document.getElementById('lessonProgressFill'),
    lessonContent: document.getElementById('lessonContent'),
    completionMessage: document.getElementById('completionMessage'),
    completeLessonBtn: document.getElementById('completeLessonBtn'),
    practiceLessonLink: document.getElementById('practiceLessonLink'),
    previousLessonBtn: document.getElementById('previousLessonBtn'),
    nextLessonBtn: document.getElementById('nextLessonBtn'),
    backToChapters: document.getElementById('backToChapters'),
    backToLessons: document.getElementById('backToLessons')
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
    return mins > 0 ? `${hours} giờ ${mins} phút` : `${hours} giờ`;
  }

  function getDifficultyLabel(difficulty) {
    return {
      easy: 'Dễ',
      medium: 'Trung bình',
      hard: 'Khó'
    }[difficulty] || 'Chưa xác định';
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

  function loadKatex() {
    if (window.katex?.render && window.renderMathInElement) return Promise.resolve();
    if (katexLoadPromise) return katexLoadPromise;

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css';
    stylesheet.crossOrigin = 'anonymous';
    document.head.appendChild(stylesheet);

    const loadScript = src => new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.crossOrigin = 'anonymous';
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Không tải được thư viện: ${src}`));
      document.head.appendChild(script);
    });

    katexLoadPromise = loadScript('https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js')
      .then(() => loadScript('https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js'));
    return katexLoadPromise;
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
        const xpByDifficulty = { easy: 20, medium: 40, hard: 60 };
        if (!Object.prototype.hasOwnProperty.call(xpByDifficulty, lesson.difficulty)) {
          errors.push(`Bài học ${lesson.id || `${chapterId}[${index}]`} có độ khó không hợp lệ.`);
        } else if (lesson.xpReward !== xpByDifficulty[lesson.difficulty]) {
          errors.push(`XP bài học ${lesson.id || `${chapterId}[${index}]`} không khớp độ khó.`);
        }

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
    const icon = document.createElement('span');
    icon.className = 'toast-icon';
    icon.textContent = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';

    const content = document.createElement('div');
    content.className = 'toast-content';
    const messageElement = document.createElement('p');
    messageElement.className = 'toast-message';
    messageElement.textContent = message;
    content.appendChild(messageElement);

    const closeButton = document.createElement('button');
    closeButton.className = 'toast-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Đóng');
    closeButton.textContent = '×';
    toast.append(icon, content, closeButton);
    container.appendChild(toast);

    closeButton.addEventListener('click', () => toast.remove());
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
            <span>${getDifficultyLabel(lesson.difficulty)} · ${lesson.xpReward} XP</span>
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
            <span>Độ khó ${getDifficultyLabel(lesson.difficulty)} · Phần thưởng: ${lesson.xpReward} XP</span>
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
    return completeSelectedLesson(lessonId);
  }

  // =========================================
  // DATA LOADING
  // =========================================
  function loadData() {
    // Load all lessons
    allLessons = window.MS_LessonsUtils.getAll().sort((a, b) => {
      const chapterOrder = (window.MS_ChaptersUtils.getById(a.chapterId)?.order || 0) - (window.MS_ChaptersUtils.getById(b.chapterId)?.order || 0);
      if (chapterOrder !== 0) return chapterOrder;
      return a.order - b.order;
    });

    userProgress = {};
  }

  function accountProgressCacheKey(userId) {
    return `mathsmart:v1:learning-progress:${userId}`;
  }

  function readAccountProgressCache(userId) {
    try {
      const cached = JSON.parse(localStorage.getItem(accountProgressCacheKey(userId)) || 'null');
      return cached && typeof cached === 'object' && !Array.isArray(cached) ? cached : null;
    } catch (error) {
      console.error('[Learning] Không thể đọc bộ nhớ đệm tiến độ:', error);
      return null;
    }
  }

  function refreshProgressViews() {
    renderLearningSummary();
    renderChapterCards();
    if (currentChapterId) renderChapterLessons(currentChapterId);

    const currentLesson = allLessons.find(item => item.id === currentLessonId);
    if (currentLesson && !elements.lessonReader.classList.contains('hidden')) {
      updateLessonProgressUI(currentLesson);
    }
  }

  async function loadSavedProgress() {
    try {
      await window.MS_Supabase?.ready?.();
      const session = await window.MS_Supabase?.getCurrentSessionUser?.();
      if (session?.error) throw session.error;

      if (!session?.user) {
        accountUserId = null;
        try {
          userProgress = JSON.parse(localStorage.getItem('ms_lesson_progress') || '{}');
        } catch (error) {
          console.error('[Learning] Không thể đọc tiến độ đã lưu trên thiết bị:', error);
          showToast('Không đọc được tiến độ đã lưu. Không thể xác minh XP đã nhận.', 'error');
          return;
        }
        isProgressReady = true;
        refreshProgressViews();
        return;
      }

      accountUserId = session.user.id;
      const cachedProgress = readAccountProgressCache(accountUserId);
      const cachedLessons = cachedProgress?.lessons;
      userProgress = cachedLessons && typeof cachedLessons === 'object' && !Array.isArray(cachedLessons)
        ? cachedLessons
        : {};
      refreshProgressViews();

      const accountProgress = await window.MS_Supabase.getUserLearningProgress();
      if (accountProgress.error) throw accountProgress.error;
      if (accountProgress.user?.id !== accountUserId) return;

      const cloudProgress = accountProgress.progress || {};
      const lessons = cloudProgress.lessons;
      userProgress = lessons && typeof lessons === 'object' && !Array.isArray(lessons)
        ? lessons
        : {};
      try {
        localStorage.setItem(accountProgressCacheKey(accountUserId), JSON.stringify(cloudProgress));
      } catch (error) {
        console.error('[Learning] Không thể lưu bộ nhớ đệm tiến độ:', error);
      }
      isProgressReady = true;
      refreshProgressViews();
    } catch (error) {
      isProgressReady = false;
      console.error('[Learning] Không thể tải tiến độ học tập:', error);
      showToast('Không thể đồng bộ tiến độ. Hãy tải lại trang khi có kết nối.', 'warning');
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

  function escapeHTML(value) {
    const node = document.createElement('span');
    node.textContent = value == null ? '' : String(value);
    return node.innerHTML;
  }

  function saveUserProgress(progress = userProgress) {
    try {
      if (accountUserId) {
        const cached = readAccountProgressCache(accountUserId) || {};
        localStorage.setItem(accountProgressCacheKey(accountUserId), JSON.stringify({
          ...cached,
          lessons: progress
        }));
      } else {
        localStorage.setItem('ms_lesson_progress', JSON.stringify(progress));
      }
      return true;
    } catch (error) {
      console.error('[Learning] Không thể lưu tiến độ bài học:', error);
      return false;
    }
  }

  function updateStoredUserXP(totalXP, earnedXP, expectedUserId = null) {
    [localStorage, sessionStorage].some(storage => {
      let user;
      try {
        user = JSON.parse(storage.getItem('ms_user') || 'null');
      } catch (error) {
        console.error('[Learning] Không thể đọc hồ sơ người dùng để cập nhật XP:', error);
        return false;
      }

      if (!user || (expectedUserId && user.id !== expectedUserId)) return false;

      const currentXP = Number(user.xp) || 0;
      user.xp = Number.isFinite(totalXP) ? totalXP : currentXP + earnedXP;
      if (earnedXP > 0) user.todayXP = (Number(user.todayXP) || 0) + earnedXP;

      try {
        storage.setItem('ms_user', JSON.stringify(user));
      } catch (error) {
        console.error('[Learning] Không thể lưu XP vào hồ sơ người dùng:', error);
      }
      return true;
    });

    try {
      window.Navigation?.updateUserInfo?.();
    } catch (error) {
      console.error('[Learning] Không thể làm mới XP trên thanh điều hướng:', error);
    }
  }

  async function persistLessonProgress(progress) {
    if (accountUserId) {
      const result = await window.MS_Supabase.updateUserLearningProgress(
        { lessons: progress },
        accountUserId
      );
      if (result.error) throw result.error;
      saveUserProgress(progress);
      return true;
    }

    if (!saveUserProgress(progress)) {
      throw new Error('Không thể lưu tiến độ bài học trên thiết bị.');
    }
    return true;
  }

  function getLessonProgress(lessonId) {
    return userProgress[lessonId] || {};
  }

  function getLessonStatus(progress) {
    if (progress.completed) return { label: 'Hoàn thành', state: 'completed' };
    if (progress.startedAt || progress.progress > 0) return { label: 'Đang học', state: 'in-progress' };
    return { label: 'Chưa học', state: 'not-started' };
  }

  function setProgressDisplay(track, fill, value) {
    const percent = Math.max(0, Math.min(100, Math.round(value || 0)));
    if (fill) {
      fill.style.width = `${percent}%`;
      fill.dataset.complete = percent === 100 ? 'true' : 'false';
    }
    if (track) {
      track.setAttribute('aria-valuenow', String(percent));
      track.setAttribute('aria-valuetext', `${percent}%`);
    }
  }

  function getChapterLessons(chapterId) {
    return allLessons.filter(lesson => lesson.chapterId === chapterId);
  }

  function getChapterProgress(chapterId) {
    const lessons = getChapterLessons(chapterId);
    const completed = lessons.filter(lesson => getLessonProgress(lesson.id).completed).length;
    return {
      completed,
      total: lessons.length,
      percent: lessons.length ? Math.round((completed / lessons.length) * 100) : 0
    };
  }

  function renderLearningSummary() {
    if (!elements.learningSummary) return;

    const completed = allLessons.filter(lesson => getLessonProgress(lesson.id).completed).length;
    const earnedXP = allLessons.reduce((total, lesson) => {
      return total + (Number(getLessonProgress(lesson.id).xpAwarded) || 0);
    }, 0);

    elements.learningSummary.innerHTML = `
      <div class="learning-summary-item">
        <strong class="learning-summary-value">${completed}/${allLessons.length}</strong>
        <span class="learning-summary-label">bài hoàn thành</span>
      </div>
      <span class="learning-summary-divider" aria-hidden="true"></span>
      <div class="learning-summary-item">
        <strong class="learning-summary-value">${earnedXP}</strong>
        <span class="learning-summary-label">XP bài học</span>
      </div>
    `;
  }

  function renderChapterCards() {
    if (!elements.chapterGrid) return;

    const chapters = window.MS_ChaptersUtils?.getPublished() || [];
    elements.chapterGrid.innerHTML = chapters.map(chapter => {
      const progress = getChapterProgress(chapter.id);
      const hasLessons = progress.total > 0;
      const lessonText = hasLessons
        ? `${progress.completed} / ${progress.total} bài hoàn thành`
        : 'Chưa có nội dung bài học';
      const ctaText = hasLessons ? 'Vào chương' : 'Xem chương';

      return `
        <article class="learning-chapter-card">
          <div class="learning-chapter-card-header">
            <span class="learning-chapter-number" aria-hidden="true">${escapeHTML(chapter.numeral || chapter.order)}</span>
            <span class="learning-chapter-state"><span class="learning-state-dot" aria-hidden="true"></span>Đang mở</span>
          </div>
          <div class="learning-chapter-copy">
            <h3 class="learning-chapter-title">Chương ${escapeHTML(chapter.numeral || chapter.order)} · ${escapeHTML(chapter.title)}</h3>
            <p>${escapeHTML(chapter.description || '')}</p>
          </div>
          <div class="learning-progress-meta">
            <span>${lessonText}</span>
            <strong>${progress.percent}%</strong>
          </div>
          <div class="learning-progress-track" role="progressbar" aria-label="Tiến độ Chương ${escapeHTML(chapter.numeral || chapter.order)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress.percent}" aria-valuetext="${progress.percent}%">
            <span class="learning-progress-fill" data-complete="${progress.percent === 100}"></span>
          </div>
          <button class="btn btn-primary learning-chapter-cta" type="button" data-open-chapter="${escapeHTML(chapter.id)}">${ctaText}</button>
        </article>
      `;
    }).join('');

    elements.chapterGrid.querySelectorAll('.learning-progress-fill').forEach((fill, index) => {
      const chapter = chapters[index];
      fill.style.width = `${getChapterProgress(chapter.id).percent}%`;
    });
  }

  function renderChapterLessons(chapterId) {
    const chapter = window.MS_ChaptersUtils?.getById(chapterId);
    if (!chapter || !elements.lessonList) return;

    const lessons = getChapterLessons(chapterId);
    const progress = getChapterProgress(chapterId);
    elements.chapterKicker.textContent = `CHƯƠNG ${chapter.numeral || chapter.order} · TẬP 1`;
    elements.chapterLessonsTitle.textContent = chapter.title;
    elements.chapterDescription.textContent = chapter.description || '';
    elements.chapterProgressLabel.textContent = lessons.length
      ? `${progress.completed} / ${progress.total} bài · ${progress.percent}% hoàn thành`
      : 'Chưa có bài học';
    setProgressDisplay(elements.chapterProgressTrack, elements.chapterProgressFill, progress.percent);

    const hasLessons = lessons.length > 0;
    elements.lessonList.classList.toggle('hidden', !hasLessons);
    elements.emptyLessons?.classList.toggle('hidden', hasLessons);

    if (!hasLessons) {
      elements.lessonList.innerHTML = '';
      return;
    }

    elements.lessonList.innerHTML = lessons.map(lesson => {
      const state = getLessonStatus(getLessonProgress(lesson.id));
      const progressValue = state.state === 'completed' ? 100 : getLessonProgress(lesson.id).progress || 0;
      const marker = state.state === 'completed'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>'
        : escapeHTML(lesson.order);

      return `
        <li>
          <button class="learning-lesson-card" type="button" data-open-lesson="${escapeHTML(lesson.id)}" data-state="${state.state}">
            <span class="learning-lesson-index">${marker}</span>
            <span class="learning-lesson-copy">
              <span class="learning-lesson-title">Bài ${escapeHTML(lesson.order)} · ${escapeHTML(lesson.title)}</span>
              <span class="learning-lesson-meta">
                <span class="learning-status" data-state="${state.state}"><span class="learning-state-dot" aria-hidden="true"></span>${state.label}</span>
                <span>${getDifficultyLabel(lesson.difficulty)} · ${formatTime(lesson.estimatedTime || 20)}</span>
              </span>
            </span>
            <span class="learning-lesson-progress" aria-label="Tiến độ bài học ${progressValue}%">
              <span>${progressValue}%</span>
              <span class="learning-progress-track" aria-hidden="true"><span class="learning-progress-fill" data-complete="${progressValue === 100}"></span></span>
            </span>
          </button>
        </li>
      `;
    }).join('');

    elements.lessonList.querySelectorAll('.learning-lesson-progress .learning-progress-fill').forEach((fill, index) => {
      const lesson = lessons[index];
      const progressValue = getLessonProgress(lesson.id).completed
        ? 100
        : getLessonProgress(lesson.id).progress || 0;
      fill.style.width = `${progressValue}%`;
    });
  }

  function renderListSection(title, items) {
    if (!Array.isArray(items) || items.length === 0) return '';
    return `
      <section class="learning-content-section">
        <h3 class="learning-content-title">${title}</h3>
        <ul class="learning-content-list">${items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
      </section>
    `;
  }

  function renderLessonContent(lesson) {
    const formulas = Array.isArray(lesson.formulas) ? lesson.formulas : [];
    const examples = Array.isArray(lesson.examples) ? lesson.examples : [];
    const formulaMarkup = formulas.length
      ? `<div class="learning-formula-list">${formulas.map((formula, index) => `
          <div class="learning-formula-card">
            <span class="learning-formula-label">Công thức ${index + 1}</span>
            <div class="learning-math-scroll" role="region" aria-label="Công thức ${index + 1}; có thể cuộn ngang" tabindex="0"><div class="learning-formula" data-formula-index="${index}"></div></div>
          </div>
        `).join('')}</div>`
      : '<p>Chưa có công thức được cung cấp cho bài học này.</p>';
    const examplesMarkup = examples.length
      ? `<div class="learning-example-list">${examples.map((example, index) => `
          <details class="learning-example">
            <summary>Ví dụ ${index + 1}<span class="learning-example-action">Mở lời giải</span></summary>
            <div class="learning-example-prompt">
              <span class="learning-example-label">Đề bài</span>
              <p>${escapeHTML(example.question)}</p>
            </div>
            <div class="learning-example-solution">
              <span class="learning-example-label">Lời giải</span>
              <p>${escapeHTML(example.solution)}</p>
            </div>
          </details>
        `).join('')}</div>`
      : '<p>Chưa có ví dụ và lời giải được cung cấp cho bài học này.</p>';

    elements.lessonContent.innerHTML = `
      ${renderListSection('Mục tiêu bài học', lesson.objectives)}
      ${renderListSection('Kiến thức trọng tâm', lesson.keyPoints)}
      <section class="learning-content-section">
        <h3 class="learning-content-title">Công thức cần nhớ</h3>
        ${formulaMarkup}
      </section>
      <section class="learning-content-section">
        <h3 class="learning-content-title">Giải thích</h3>
        <p>${escapeHTML(lesson.explanation || lesson.summary || '')}</p>
      </section>
      <section class="learning-content-section">
        <h3 class="learning-content-title">Ví dụ minh họa</h3>
        ${examplesMarkup}
      </section>
    `;

    elements.lessonContent.querySelectorAll('.learning-example').forEach(example => {
      const actionLabel = example.querySelector('.learning-example-action');
      const updateActionLabel = () => {
        actionLabel.textContent = example.open ? 'Thu gọn lời giải' : 'Mở lời giải';
      };
      example.addEventListener('toggle', updateActionLabel);
      updateActionLabel();
    });

    if (!window.katex?.render || !window.renderMathInElement) {
      loadKatex().then(() => {
        if (currentLessonId !== lesson.id) return;
        renderLessonFormulas(formulas);
        renderMath(elements.lessonContent);
      }).catch(error => {
        console.error('[Learning] Không tải được KaTeX:', error);
        elements.lessonContent.querySelectorAll('[data-formula-index]').forEach(element => {
          element.textContent = 'Không thể tải công cụ hiển thị công thức. Hãy thử tải lại trang.';
        });
      });
    } else {
      renderLessonFormulas(formulas);
      renderMath(elements.lessonContent);
    }
  }

  function renderLessonFormulas(formulas) {
    if (!window.katex?.render) return;

    elements.lessonContent.querySelectorAll('[data-formula-index]').forEach(element => {
      const formula = formulas[Number(element.dataset.formulaIndex)];
      try {
        window.katex.render(formula, element, { displayMode: true, throwOnError: false, strict: false });
      } catch (error) {
        console.error('[Learning] Không thể hiển thị công thức KaTeX:', error);
        element.textContent = 'Không thể hiển thị công thức này.';
      }
    });
  }

  function getSiblingLessons(lesson) {
    return getChapterLessons(lesson.chapterId);
  }

  function renderLessonReader(lesson) {
    if (!lesson || !elements.lessonReader) return;

    const chapter = window.MS_ChaptersUtils?.getById(lesson.chapterId);
    const lessons = getSiblingLessons(lesson);
    const index = lessons.findIndex(item => item.id === lesson.id);
    const reward = lesson.xpReward;

    elements.lessonKicker.textContent = `CHƯƠNG ${chapter?.numeral || chapter?.order || ''} · BÀI ${lesson.order}`;
    elements.lessonTitle.textContent = lesson.title;
    elements.lessonXP.textContent = `Độ khó ${getDifficultyLabel(lesson.difficulty)} · Thưởng ${reward} XP`;
    elements.practiceLessonLink.href = `lam-bai.html?chapterId=${encodeURIComponent(lesson.chapterId)}&topic=${encodeURIComponent(lesson.practiceTopic || '')}`;
    elements.previousLessonBtn.disabled = index <= 0;
    elements.nextLessonBtn.disabled = index < 0 || index >= lessons.length - 1;
    elements.backToLessons.querySelector('#readerBackLabel').textContent = `Chương ${chapter?.numeral || chapter?.order || ''} · Danh sách bài`;
    updateLessonProgressUI(lesson);
    renderLessonContent(lesson);
  }

  function updateLessonProgressUI(lesson) {
    const progress = getLessonProgress(lesson.id);
    const status = getLessonStatus(progress);
    const lessonProgress = progress.completed ? 100 : progress.progress || 0;

    elements.lessonStatus.dataset.state = status.state;
    elements.lessonStatus.innerHTML = `<span class="learning-state-dot" aria-hidden="true"></span>${status.label}`;
    elements.completionMessage.textContent = progress.completed
      ? `Bạn đã nhận ${Number(progress.xpAwarded) || 0} XP từ bài học này.`
      : 'Hoàn thành bài để lưu tiến độ và nhận XP.';
    elements.completeLessonBtn.disabled = Boolean(progress.completed);
    elements.completeLessonBtn.textContent = progress.completed ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành';
    setProgressDisplay(elements.lessonProgressTrack, elements.lessonProgressFill, lessonProgress);
    elements.lessonProgressValue.textContent = `${lessonProgress}%`;
  }

  function updateURL(chapterId, lessonId, replace = false) {
    const url = new URL(window.location.href);
    if (chapterId) url.searchParams.set('chapter', chapterId);
    else url.searchParams.delete('chapter');
    if (lessonId) url.searchParams.set('lesson', lessonId);
    else url.searchParams.delete('lesson');
    window.history[replace ? 'replaceState' : 'pushState']({}, '', url);
  }

  function scrollToLearningTop() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function setVisibleView(view) {
    elements.chapterBrowser.classList.toggle('hidden', view !== 'chapters');
    elements.lessonBrowser.classList.toggle('hidden', view !== 'lessons');
    elements.lessonReader.classList.toggle('hidden', view !== 'reader');
  }

  function renderRouteFromLocation() {
    const params = new URLSearchParams(window.location.search);
    const chapterId = params.get('chapter');
    const chapter = chapterId && window.MS_ChaptersUtils?.getById(chapterId);

    renderLearningSummary();
    renderChapterCards();

    if (!chapter) {
      currentChapterId = null;
      currentLessonId = null;
      setVisibleView('chapters');
      return;
    }

    currentChapterId = chapter.id;
    const lessonId = params.get('lesson');
    const lesson = lessonId && allLessons.find(item => item.id === lessonId && item.chapterId === chapter.id);
    if (lesson) {
      currentLessonId = lesson.id;
      if (!getLessonProgress(lesson.id).startedAt && !getLessonProgress(lesson.id).completed) {
        userProgress[lesson.id] = { ...getLessonProgress(lesson.id), startedAt: new Date().toISOString() };
        if (!saveUserProgress()) {
          showToast('Không lưu được tiến độ đọc trên thiết bị.', 'error');
        }
      }
      renderChapterLessons(chapter.id);
      renderLessonReader(lesson);
      setVisibleView('reader');
      return;
    }

    currentLessonId = null;
    renderChapterLessons(chapter.id);
    setVisibleView('lessons');
  }

  function openChapter(chapterId) {
    if (!window.MS_ChaptersUtils?.getById(chapterId)) return;
    updateURL(chapterId, null);
    renderRouteFromLocation();
    scrollToLearningTop();
  }

  function openLesson(lessonId) {
    const lesson = allLessons.find(item => item.id === lessonId);
    if (!lesson) return;
    updateURL(lesson.chapterId, lesson.id);
    renderRouteFromLocation();
    scrollToLearningTop();
  }

  async function completeSelectedLesson(lessonId = currentLessonId) {
    const lesson = allLessons.find(item => item.id === lessonId);
    if (!lesson || isCompletingLesson) return false;
    if (!isProgressReady) {
      showToast('Chưa thể xác minh tiến độ đã đồng bộ. Hãy tải lại trang rồi thử lại.', 'error');
      return false;
    }

    const previous = getLessonProgress(lesson.id);
    if (previous.completed) return false;

    let reward = lesson.xpReward;
    const completedAt = new Date().toISOString();
    const nextProgress = {
      ...userProgress,
      [lesson.id]: {
        ...previous,
        completed: true,
        progress: 100,
        xpAwarded: reward,
        completedAt
      }
    };

    isCompletingLesson = true;
    if (elements.completeLessonBtn) elements.completeLessonBtn.disabled = true;
    try {
      if (accountUserId) {
        const result = await window.MS_Supabase.completeLesson(lesson.id, accountUserId);
        if (result.error) throw result.error;
        if (result.user?.id !== accountUserId || !result.data?.success) {
          throw new Error('Không thể xác nhận hoàn thành bài học trên tài khoản hiện tại.');
        }

        const savedLessons = result.data.progress?.lessons;
        if (!savedLessons || !savedLessons[lesson.id]?.completed) {
          throw new Error('Máy chủ chưa lưu trạng thái hoàn thành bài học.');
        }
        userProgress = savedLessons;
        saveUserProgress(userProgress);
        reward = Number(result.data.xpEarned) || 0;
        updateStoredUserXP(Number(result.data.totalXP), reward, accountUserId);
      } else {
        await persistLessonProgress(nextProgress);
        userProgress = nextProgress;
        updateStoredUserXP(null, reward);
      }
    } catch (error) {
      console.error('[Learning] Không thể lưu tiến độ bài học:', error);
      const migrationMissing = ['PGRST202', '42P01'].includes(error?.code);
      const message = migrationMissing
        ? 'Supabase chưa có RPC/bảng XP cần thiết. Chạy database/rpc_functions.sql sau schema.sql, rồi tải lại trang.'
        : `Không lưu được tiến độ. Chưa ghi nhận hoàn thành hoặc XP. ${escapeHTML(error?.message || '')}`;
      showToast(message, 'error');
      return false;
    } finally {
      isCompletingLesson = false;
      if (elements.completeLessonBtn) elements.completeLessonBtn.disabled = false;
    }

    renderLearningSummary();
    renderChapterCards();
    renderChapterLessons(lesson.chapterId);
    renderLessonReader(lesson);
    showToast(reward > 0
      ? `Hoàn thành bài học · +${reward} XP`
      : 'Bài học đã hoàn thành trước đó · Không cộng XP lần nữa',
    reward > 0 ? 'success' : 'info');
    return true;
  }

  function updateReadingProgress() {
    if (
      isCompletingLesson
      || !isProgressReady
      || !currentLessonId
      || elements.lessonReader.classList.contains('hidden')
    ) return;

    const lesson = allLessons.find(item => item.id === currentLessonId);
    if (!lesson) return;

    const previous = getLessonProgress(lesson.id);
    if (previous.completed) return;

    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollRange > 0
      ? Math.min(99, Math.max(0, Math.floor((window.scrollY / scrollRange) * 100)))
      : 0;
    if (progress - (previous.progress || 0) < 5) return;

    userProgress[lesson.id] = { ...previous, progress };
    if (!saveUserProgress()) {
      userProgress[lesson.id] = previous;
      return;
    }

    setProgressDisplay(elements.lessonProgressTrack, elements.lessonProgressFill, progress);
    elements.lessonProgressValue.textContent = `${progress}%`;
    renderChapterLessons(lesson.chapterId);
    renderChapterCards();
    renderLearningSummary();
  }

  async function initializeLearningPage() {
    if (isInitialized) return;
    isInitialized = true;

    try {
      await loadData();
    } catch (error) {
      console.error('[Learning] Failed to load lesson content:', error);
      elements.learningError?.classList.remove('hidden');
      return;
    }

    renderRouteFromLocation();
    elements.chapterGrid?.addEventListener('click', event => {
      const button = event.target.closest('[data-open-chapter]');
      if (button) openChapter(button.dataset.openChapter);
    });
    elements.lessonList?.addEventListener('click', event => {
      const button = event.target.closest('[data-open-lesson]');
      if (button) openLesson(button.dataset.openLesson);
    });
    elements.backToChapters?.addEventListener('click', () => {
      updateURL(null, null);
      renderRouteFromLocation();
      scrollToLearningTop();
    });
    elements.backToLessons?.addEventListener('click', () => {
      updateURL(currentChapterId, null);
      renderRouteFromLocation();
      scrollToLearningTop();
    });
    elements.completeLessonBtn?.addEventListener('click', () => completeSelectedLesson());
    elements.previousLessonBtn?.addEventListener('click', () => {
      const lesson = allLessons.find(item => item.id === currentLessonId);
      const lessons = lesson ? getSiblingLessons(lesson) : [];
      const index = lessons.findIndex(item => item.id === currentLessonId);
      if (index > 0) openLesson(lessons[index - 1].id);
    });
    elements.nextLessonBtn?.addEventListener('click', () => {
      const lesson = allLessons.find(item => item.id === currentLessonId);
      const lessons = lesson ? getSiblingLessons(lesson) : [];
      const index = lessons.findIndex(item => item.id === currentLessonId);
      if (index >= 0 && index < lessons.length - 1) openLesson(lessons[index + 1].id);
    });

    window.addEventListener('popstate', renderRouteFromLocation);
    window.addEventListener('scroll', updateReadingProgress, { passive: true });

    if (window.Navigation) window.Navigation.updateUserInfo();
    await loadSavedProgress();
  }

  let isInitialized = false;

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_Learning = {
    init: initializeLearningPage,
    selectChapter: openChapter,
    startLesson: openLesson,
    showLessonDetail: openLesson,
    completeLesson: completeSelectedLesson,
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
    refresh: async () => {
      await loadData();
      renderRouteFromLocation();
    }
  };

  window.MS_validateData = validateContentData;

})();