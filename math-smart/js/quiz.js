/**
 * Math Smart - quiz.js
 * Quiz page logic - Setup, Timer, Questions, Results, Review (Supabase RPC)
 */

(function() {
  'use strict';

  // =========================================
  // STATE
  // =========================================
  let quizConfig = {
    chapterId: null,
    topic: null,
    levelId: 1,
    mode: 'practice',
    questionCount: 20,
    timeLimit: 30 // minutes
  };

  let quizQuestions = [];
  let userAnswers = [];
  let currentQuestionIndex = 0;
  let quizStartTime = null;
  let timerInterval = null;
  let timeRemaining = 0;
  let quizSubmitted = false;

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    // Setup
    quizSetup: document.getElementById('quizSetup'),
    quizChapter: document.getElementById('quizChapter'),
    quizTopic: document.getElementById('quizTopic'),
    quizLevelCards: document.getElementById('quizLevelCards'),
    quizSetupStatus: document.getElementById('quizSetupStatus'),
    quizMode: document.getElementById('quizMode'),
    quizQuestionCount: document.getElementById('quizQuestionCount'),
    quizTimeLimit: document.getElementById('quizTimeLimit'),

    // Quiz Header
    quizHeader: document.getElementById('quizHeader'),
    quizTitle: document.getElementById('quizTitle'),
    quizSubtitle: document.getElementById('quizSubtitle'),
    quizTimer: document.getElementById('quizTimer'),
    timerDisplay: document.getElementById('timerDisplay'),
    quizProgressText: document.getElementById('quizProgressText'),
    quizProgressTrack: document.getElementById('quizProgressTrack'),
    quizProgressFill: document.getElementById('quizProgressFill'),
    exitQuizBtn: document.getElementById('exitQuizBtn'),

    // Quiz Screen
    quizScreen: document.getElementById('quizScreen'),
    quizQuestions: document.getElementById('quizQuestions'),
    skipQuestionBtn: document.getElementById('skipQuestionBtn'),
    nextQuestionBtn: document.getElementById('nextQuestionBtn'),

    // Result
    quizResult: document.getElementById('quizResult'),
    resultScore: document.getElementById('resultScore'),
    resultSubtitle: document.getElementById('resultSubtitle'),
    resultCorrect: document.getElementById('resultCorrect'),
    resultXP: document.getElementById('resultXP'),
    resultXPLabel: document.getElementById('resultXPLabel'),
    resultTime: document.getElementById('resultTime'),
    resultStatus: document.getElementById('resultStatus'),
    resultUnlock: document.getElementById('resultUnlock'),
    resultBadges: document.getElementById('resultBadges'),
    resultDetail: document.getElementById('resultDetail'),
    reviewMistakesBtn: document.getElementById('reviewMistakesBtn'),
    retakeQuizBtn: document.getElementById('retakeQuizBtn')
  };

  const TOPIC_PRACTICE_KEY = 'mathsmart:v1:topic-practice-stats';

  // =========================================
  // ICONS
  // =========================================
  const ICONS = {
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h7v7l10-14z"/><path d="M13 2l10 14"/></svg>`,
    lightbulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"/><path d="M12 11a4 4 0 000-8 3.5 3.5 0 00-7 0 4 4 0 010 8h0"/></svg>`,
    warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/></svg>`
  };

  // =========================================
  // UTILITIES
  // =========================================
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function getQuestionTypeLabel(type) {
    const labels = {
      'multiple-choice': 'Trắc nghiệm',
      'fill-blank': 'Điền khuyết',
      'drag-drop': 'Kéo thả',
      'ordering': 'Sắp xếp'
    };
    return labels[type] || 'Trắc nghiệm';
  }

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

  function renderMath(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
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

  function recordTopicPractice() {
    const topicResults = new Map();
    quizQuestions.forEach((question, index) => {
      const topic = question.topic || quizConfig.topic;
      const answer = userAnswers[index];
      if (!topic || answer === null || answer === undefined) return;

      const result = topicResults.get(topic) || { answered: 0, correct: 0 };
      result.answered++;
      if (isCorrectAnswer(question, answer)) result.correct++;
      topicResults.set(topic, result);
    });

    if (topicResults.size === 0) return;

    try {
      const stored = localStorage.getItem(TOPIC_PRACTICE_KEY);
      const stats = stored ? JSON.parse(stored) : {};
      if (!stats || typeof stats !== 'object' || Array.isArray(stats)) {
        throw new TypeError('Dữ liệu luyện tập theo chủ đề không hợp lệ.');
      }

      const lastPracticed = new Date().toISOString();
      topicResults.forEach((result, topic) => {
        const current = stats[topic] || { sessions: 0, answered: 0, correct: 0 };
        current.sessions = Number(current.sessions) || 0;
        current.answered = Number(current.answered) || 0;
        current.correct = Number(current.correct) || 0;
        current.sessions++;
        current.answered += result.answered;
        current.correct += result.correct;
        current.lastPracticed = lastPracticed;
        stats[topic] = current;
      });

      localStorage.setItem(TOPIC_PRACTICE_KEY, JSON.stringify(stats));
    } catch (error) {
      console.error('[Quiz] Could not update topic practice statistics:', error);
      showToast('Không thể cập nhật bản đồ năng lực trên thiết bị này.', 'warning');
    }
  }

  // =========================================
  // SETUP & QUESTION LOADING
  // =========================================
  function populateChapterSelect() {
    if (!elements.quizChapter) return;

    const chapters = window.MS_ChaptersUtils?.getPublished() || [];
    elements.quizChapter.innerHTML = '<option value="">Chọn chương</option>';
    chapters.forEach(ch => {
      const opt = document.createElement('option');
      opt.value = ch.id;
      opt.textContent = `Chương ${ch.numeral}: ${ch.title}`;
      elements.quizChapter.appendChild(opt);
    });

    // Pre-select from URL
    const params = new URLSearchParams(window.location.search);
    const lesson = params.get('lessonId')
      ? window.MS_LessonsUtils?.getLesson(params.get('lessonId'))
      : null;
    const chapterId = params.get('chapterId') || params.get('chapter') || lesson?.chapterId;
    if (chapterId) elements.quizChapter.value = chapterId;
    quizConfig.topic = params.get('topic') || null;
    if (params.has('level')) {
      quizConfig.levelId = Number(params.get('level')) || 1;
    }
    if (params.has('mode')) {
      elements.quizMode.value = params.get('mode');
    }

    populateTopicSelect();
    renderPracticeCards();
  }

  function populateTopicSelect() {
    if (!elements.quizTopic) return;

    const chapterId = elements.quizChapter.value;
    const lessons = chapterId ? window.MS_LessonsUtils?.getByChapter(chapterId) || [] : [];
    elements.quizTopic.innerHTML = '<option value="">Tất cả bài trong chương</option>';
    lessons.filter(lesson => lesson.practiceTopic).forEach(lesson => {
      const option = document.createElement('option');
      option.value = lesson.practiceTopic;
      option.textContent = lesson.title;
      elements.quizTopic.appendChild(option);
    });
    elements.quizTopic.disabled = !chapterId || !lessons.some(lesson => lesson.practiceTopic);
    if (quizConfig.topic) elements.quizTopic.value = quizConfig.topic;
    quizConfig.topic = elements.quizTopic.value || null;
  }

  function readBestScore(chapterId, levelId) {
    try {
      const progress = JSON.parse(localStorage.getItem('ms_level_progress') || '{}');
      const levelProgress = progress[chapterId]?.[levelId];
      return levelProgress?.bestScore !== undefined &&
        levelProgress?.bestScore !== null &&
        Number.isFinite(Number(levelProgress.bestScore)) &&
        Number(levelProgress.attempts) > 0
        ? Number(levelProgress.bestScore)
        : null;
    } catch (error) {
      console.error('[Quiz] Could not read saved best scores:', error);
      return null;
    }
  }

  function renderPracticeCards() {
    if (!elements.quizLevelCards) return;

    const chapterId = elements.quizChapter?.value;
    const chapter = chapterId ? window.MS_ChaptersUtils?.getById(chapterId) : null;
    const topic = elements.quizTopic?.value || null;
    const levelNames = ['Nền tảng', 'Thông hiểu', 'Vận dụng', 'Nâng cao', 'Thực tiễn'];

    if (!chapterId) {
      elements.quizLevelCards.innerHTML = '';
      setSetupStatus('Chọn một chương để xem các bài luyện tập.');
      return;
    }

    if (!window.MS_QuestionsUtils) {
      elements.quizLevelCards.innerHTML = '';
      setSetupStatus('Chưa thể đọc ngân hàng câu hỏi. Hãy tải lại trang.', 'error');
      return;
    }

    try {
      const cardMarkup = levelNames.map((name, index) => {
        const levelId = index + 1;
        const questions = window.MS_QuestionsUtils
          .getByChapterAndLevel(chapterId, levelId)
          .filter(question => !topic || question.topic === topic);
        const bestScore = readBestScore(chapterId, levelId);
        const selected = quizConfig.levelId === levelId;

        return `
          <article class="quiz-level-card ${selected ? 'is-selected' : ''}" data-level="${levelId}">
            <div class="quiz-level-card-top">
              <span class="quiz-level-mark" aria-hidden="true">${levelId}</span>
              <span class="quiz-level-state">${selected ? 'Đã chọn' : 'Chặng luyện'}</span>
            </div>
            <h3>Cấp độ ${levelId} · ${name}</h3>
            <div class="quiz-level-meta">
              <span>${questions.length} câu</span>
              <span>${bestScore === null ? 'Chưa có điểm' : `Điểm cấp độ tốt nhất ${bestScore}%`}</span>
            </div>
            <button class="btn btn-primary quiz-level-start" type="button" data-level="${levelId}" data-empty="${questions.length === 0}" ${questions.length === 0 ? 'disabled' : ''}>
              ${questions.length === 0 ? 'Chưa có câu hỏi' : 'Bắt đầu luyện'}
            </button>
          </article>
        `;
      });

      elements.quizLevelCards.innerHTML = cardMarkup.join('');
      setSetupStatus(chapter ? '' : 'Không tìm thấy chương đã chọn.', chapter ? 'info' : 'error');
    } catch (error) {
      console.error('[Quiz] Could not render practice levels:', error);
      elements.quizLevelCards.innerHTML = '';
      setSetupStatus('Dữ liệu bài luyện không hợp lệ. Hãy tải lại trang hoặc chọn chương khác.', 'error');
    }
  }

  function setSetupStatus(message, type = 'info') {
    const status = elements.quizSetupStatus;
    if (!status) return;
    status.textContent = message;
    status.dataset.state = type;
    status.classList.toggle('hidden', !message);
  }

  async function loadQuizQuestions() {
    if (!quizConfig.chapterId || !quizConfig.levelId) {
      setSetupStatus('Chọn chương và cấp độ trước khi bắt đầu.', 'error');
      return false;
    }

    setSetupStatus('Đang tải câu hỏi…');
    elements.quizLevelCards?.querySelectorAll('button').forEach(button => {
      button.disabled = true;
    });
    await new Promise(resolve => requestAnimationFrame(resolve));

    try {
      quizQuestions = loadQuestionsFromLocal(quizConfig.chapterId, quizConfig.levelId, quizConfig.topic);

      if (quizQuestions.length === 0) {
        setSetupStatus('Chưa có câu hỏi phù hợp với lựa chọn này. Hãy thử bài hoặc cấp độ khác.', 'error');
        return false;
      }

      // Shuffle question order
      quizQuestions = shuffleArray(quizQuestions).slice(0, quizConfig.questionCount);

      return true;
    } catch (e) {
      console.error('[Quiz] Load questions error:', e);
      setSetupStatus('Không tải được câu hỏi do dữ liệu không hợp lệ. Hãy thử lại sau.', 'error');
      return false;
    } finally {
      elements.quizLevelCards?.querySelectorAll('button').forEach(button => {
        button.disabled = button.dataset.empty === 'true';
      });
    }
  }

  function loadQuestionsFromLocal(chapterId, level, topic) {
    if (!window.MS_QuestionsUtils) return [];
    return window.MS_QuestionsUtils
      .getByChapterAndLevel(chapterId, level)
      .filter(question => !topic || question.topic === topic)
      .map(q => ({
        id: q.id,
        topic: q.topic,
        question: q.question,
        options: [...q.options],
        correct_answer: q.answer,
        answer: q.answer,
        correctAnswer: q.correctAnswer ?? (typeof q.answer === 'string' ? q.answer : undefined),
        explanation: q.explanation,
        commonMistake: q.commonMistake,
        type: q.type || 'multiple-choice'
      }));
  }

  // =========================================
  // RENDER QUESTIONS
  // =========================================
  function renderQuestions() {
    if (!elements.quizQuestions) return;

    const q = quizQuestions[currentQuestionIndex];
    if (!q) {
      elements.quizQuestions.innerHTML = '<div class="quiz-setup-status" role="status">Không tìm thấy câu hỏi hiện tại. Hãy quay lại chọn bài luyện.</div>';
      return;
    }

    const answer = userAnswers[currentQuestionIndex];
    const answered = answer !== null && answer !== undefined;
    const isCorrect = answered && isCorrectAnswer(q, answer);
    const feedback = !answered
      ? ''
      : `<div class="question-feedback ${isCorrect ? 'correct' : 'incorrect'}" role="status" aria-live="polite">
          <span class="question-feedback-icon" aria-hidden="true">${isCorrect ? ICONS.check : ICONS.x}</span>
          <div>
            <strong>${isCorrect ? 'Chính xác!' : 'Chưa chính xác'}</strong>
            <p>${isCorrect ? 'XP sẽ hiển thị sau khi máy chủ xác nhận kết quả.' : `Đáp án đúng: ${getCorrectAnswerText(q)}`}</p>
          </div>
        </div>`;
    elements.quizQuestions.innerHTML = `
      <article class="question-card ${answered ? (isCorrect ? 'answered-correct' : 'answered-incorrect') : ''}" data-index="${currentQuestionIndex}">
        <header class="question-header">
          <span class="question-number">Câu ${currentQuestionIndex + 1}/${quizQuestions.length}</span>
          <span class="question-type">${getQuestionTypeLabel(q.type)}</span>
          ${answered ? `<span class="question-result ${isCorrect ? 'correct' : 'incorrect'}">${isCorrect ? 'Đúng' : 'Sai'}</span>` : ''}
        </header>
        <div class="question-content">${q.question}</div>
        <div class="question-options">
          ${renderQuestionOptions(q, answer, answered)}
        </div>
        ${feedback}
        ${answered ? renderQuestionLearningNotes(q) : ''}
      </article>
    `;
    renderMath(elements.quizQuestions);

    // Bind option clicks
    elements.quizQuestions.querySelectorAll('.option-item').forEach(item => {
      item.addEventListener('click', () => {
        const optIndex = Number(item.dataset.option);
        selectAnswer(currentQuestionIndex, optIndex);
      });
    });

    // Bind fill-blank inputs
    elements.quizQuestions.querySelectorAll('.fill-blank-input').forEach(input => {
      input.addEventListener('change', () => {
        selectAnswer(currentQuestionIndex, input.value.trim());
      });
    });
  }

  function isCorrectAnswer(question, answer) {
    if (question.type === 'fill-blank') {
      return String(answer).toLowerCase().trim() === String(question.correctAnswer || '').toLowerCase().trim();
    }
    return answer === question.answer;
  }

  function getCorrectAnswerText(question) {
    if (question.type === 'fill-blank') return question.correctAnswer || 'Chưa có đáp án';
    return question.options?.[question.answer] || 'Chưa có đáp án';
  }

  function renderQuestionOptions(question, answer, answered) {
    if (question.type === 'fill-blank') {
      const isCorrect = answered && isCorrectAnswer(question, answer);
      return `
        <input type="text" class="fill-blank-input ${answered ? (isCorrect ? 'correct' : 'incorrect') : ''}"
               value="${answer || ''}"
               placeholder="Nhập đáp án..."
               ${answered ? 'readonly' : ''}
               aria-label="Đáp án">
      `;
    }

    // Multiple choice
    const options = question.shuffledOptions || question.options;
    let html = '<div class="options-list">';
    options.forEach((option, optIndex) => {
      const isSelected = answer === optIndex;
      const isCorrectOption = optIndex === question.answer;
      const state = answered
        ? isCorrectOption ? 'correct' : isSelected ? 'incorrect' : ''
        : isSelected ? 'selected' : '';
      const feedback = answered
        ? isCorrectOption
          ? `<span class="option-state correct"><span aria-hidden="true">${ICONS.check}</span><span>${isSelected ? 'Đúng' : 'Đáp án đúng'}</span></span>`
          : isSelected
            ? `<span class="option-state incorrect"><span aria-hidden="true">${ICONS.x}</span><span>Bạn đã chọn</span></span>`
            : ''
        : isSelected
          ? `<span class="option-state selected"><span aria-hidden="true">${ICONS.check}</span><span>Đã chọn</span></span>`
          : '';
      html += `
        <button type="button" class="option-item ${state}" data-option="${optIndex}"
                aria-pressed="${isSelected}" ${answered ? 'disabled' : ''}>
          <span class="option-marker" aria-hidden="true">${String.fromCharCode(65 + optIndex)}</span>
          <span class="option-text">${option}</span>
          ${feedback}
        </button>
      `;
    });
    html += '</div>';

    return html;
  }

  function renderQuestionLearningNotes(question) {
    let html = '';
    if (question.explanation) {
      html += `
        <section class="question-explanation" aria-label="Lời giải chi tiết">
          <h3>${ICONS.lightbulb}<span>Lời giải chi tiết</span></h3>
          <div>${question.explanation}</div>
        </section>
      `;
    }
    if (question.commonMistake) {
      html += `
        <aside class="question-common-mistake" aria-label="Lỗi thường gặp">
          <h3>${ICONS.warning}<span>Lỗi thường gặp</span></h3>
          <div>${question.commonMistake}</div>
        </aside>
      `;
    }
    return html;
  }

  function updateQuestionDisplay() {
    if (elements.quizProgressText) {
      elements.quizProgressText.textContent = `Câu ${currentQuestionIndex + 1} / ${quizQuestions.length}`;
    }
    const progressPercent = quizQuestions.length
      ? Math.round(((currentQuestionIndex + 1) / quizQuestions.length) * 100)
      : 0;
    if (elements.quizProgressTrack) {
      elements.quizProgressTrack.setAttribute('aria-valuenow', progressPercent);
      elements.quizProgressTrack.setAttribute('aria-valuetext', `Câu ${currentQuestionIndex + 1} trên ${quizQuestions.length}`);
    }
    if (elements.quizProgressFill) {
      elements.quizProgressFill.style.width = `${progressPercent}%`;
    }

    const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;
    const isAnswered = userAnswers[currentQuestionIndex] !== null && userAnswers[currentQuestionIndex] !== undefined;
    if (elements.nextQuestionBtn) {
      elements.nextQuestionBtn.disabled = !isAnswered;
      elements.nextQuestionBtn.setAttribute('aria-label', isLastQuestion ? 'Xem kết quả' : 'Câu tiếp');
      elements.nextQuestionBtn.innerHTML = isLastQuestion
        ? 'Xem kết quả'
        : 'Câu tiếp <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
    }
    if (elements.skipQuestionBtn) {
      elements.skipQuestionBtn.textContent = isLastQuestion ? 'Bỏ qua & hoàn thành' : 'Bỏ qua';
      elements.skipQuestionBtn.disabled = isAnswered;
    }
  }

  // =========================================
  // QUIZ ACTIONS
  // =========================================
  function selectAnswer(questionIndex, answer) {
    if (quizSubmitted || userAnswers[questionIndex] !== null) return;
    userAnswers[questionIndex] = answer;
    renderQuestions();
    updateQuestionDisplay();
    elements.nextQuestionBtn?.focus();
  }

  function nextQuestion() {
    if (currentQuestionIndex === quizQuestions.length - 1) {
      submitQuiz();
      return;
    }
    currentQuestionIndex++;
    renderQuestions();
    updateQuestionDisplay();
  }

  function skipQuestion() {
    if (currentQuestionIndex === quizQuestions.length - 1) {
      submitQuiz();
      return;
    }
    currentQuestionIndex++;
    renderQuestions();
    updateQuestionDisplay();
  }

  // =========================================
  // TIMER
  // =========================================
  function startTimer() {
    if (quizConfig.mode !== 'exam' || quizConfig.timeLimit <= 0) {
      elements.quizTimer.style.display = 'none';
      return;
    }

    elements.quizTimer.style.display = '';
    elements.quizTimer.classList.remove('warning', 'caution');
    timeRemaining = quizConfig.timeLimit * 60;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
      timeRemaining--;
      updateTimerDisplay();

      if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        submitQuiz();
      } else if (timeRemaining <= 60) {
        elements.quizTimer.classList.add('warning');
      } else if (timeRemaining <= 300) {
        elements.quizTimer.classList.add('caution');
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    if (elements.timerDisplay) {
      elements.timerDisplay.textContent = formatTime(timeRemaining);
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // =========================================
  // QUIZ SUBMISSION (RPC)
  // =========================================
  async function submitQuiz() {
    if (quizSubmitted) return;
    quizSubmitted = true;
    stopTimer();

    // Calculate score locally for immediate feedback
    let correct = 0;
    const answersForRpc = [];

    quizQuestions.forEach((q, i) => {
      const userAnswer = userAnswers[i];
      let isCorrect = false;

      if (userAnswer !== null) {
        if (q.type === 'fill-blank') {
          isCorrect = userAnswer.toLowerCase().trim() === (q.correctAnswer || '').toLowerCase().trim();
        } else {
          isCorrect = userAnswer === q.answer;
        }
      }

      if (isCorrect) correct++;

      answersForRpc.push({
        questionId: q.id,
        userAnswer: userAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect: isCorrect,
        timeSpent: 0 // Could track per-question time
      });
    });

    const percentage = Math.round((correct / quizQuestions.length) * 100);
    const passed = percentage >= 70; // SPECC: 70% threshold
    const timeSpent = quizStartTime ? Math.floor((Date.now() - quizStartTime) / 1000) : 0;
    recordTopicPractice();

    // Show submitting state
    if (elements.nextQuestionBtn) {
      elements.nextQuestionBtn.disabled = true;
      elements.nextQuestionBtn.textContent = 'Đang chấm…';
    }

    try {
      // Get user ID
      const session = window.MS_Supabase?.getClient()?.auth?.getSession();
      let userId = null;

      if (session) {
        const { data: { session: currentSession } } = await session;
        userId = currentSession?.user?.id;
      }

      if (!userId) {
        const stored = localStorage.getItem('ms_user') || sessionStorage.getItem('ms_user');
        if (stored) {
          userId = JSON.parse(stored).id;
        }
      }

      let rpcResult = null;

      // Call RPC if configured
      if (window.MS_Supabase?.isConfigured && userId) {
        const { data, error } = await window.MS_Supabase.completePractice({
          userId,
          chapterId: quizConfig.chapterId,
          level: quizConfig.levelId,
          score: percentage,
          correctCount: correct,
          totalQuestions: quizQuestions.length,
          timeSpent: timeSpent * 1000, // Convert to milliseconds
          answers: answersForRpc
        });

        if (data && !error) {
          rpcResult = data;
        } else if (error) {
          console.error('[Quiz] RPC error:', error);
          showToast('Lưu kết quả thất bại, nhưng bài đã được chấm', 'warning');
        }
      }

      // Show result with RPC data if available
      showResult(percentage, correct, passed, timeSpent, rpcResult);

      // Notify parent (hanh-trinh)
      if (window.parent !== window) {
        window.parent.postMessage({
          type: 'QUIZ_COMPLETED',
          result: {
            chapterId: quizConfig.chapterId,
            levelId: quizConfig.levelId,
            mode: quizConfig.mode,
            score: correct,
            totalScore: quizQuestions.length,
            total: quizQuestions.length,
            correct,
            percentage,
            passed,
            timeSpent,
            leveledUp: rpcResult?.leveledUp,
            newLevel: rpcResult?.newLevel,
            badgesAwarded: rpcResult?.badgesAwarded
          }
        }, '*');
      }

    } catch (e) {
      console.error('[Quiz] Submit error:', e);
      showToast('Có lỗi xảy ra', 'error');
      // Still show local result
      showResult(percentage, correct, passed, timeSpent, null);
    } finally {
      if (elements.nextQuestionBtn) {
        elements.nextQuestionBtn.disabled = false;
        elements.nextQuestionBtn.textContent = 'Xem kết quả';
      }
    }
  }

  function getPassScore(levelId) {
    // SPECC: 70% for all levels
    return 70;
  }

  function showResult(percentage, correct, passed, timeSpent, rpcResult) {
    showScreen(elements.quizResult);

    elements.resultScore.textContent = `${percentage}%`;
    elements.resultCorrect.textContent = `${correct}/${quizQuestions.length}`;
    elements.resultTime.textContent = formatTime(timeSpent);
    const xpEarned = rpcResult?.success ? Number(rpcResult.xpEarned) || 0 : 0;
    if (elements.resultXP) elements.resultXP.textContent = `+${xpEarned}`;
    if (elements.resultXPLabel) {
      elements.resultXPLabel.textContent = rpcResult?.success ? 'XP nhận được' : 'XP chưa ghi nhận';
    }
    elements.resultStatus.innerHTML = `${passed ? ICONS.check : ICONS.x}<span>${passed ? 'Vượt cấp!' : 'Chưa đạt'}</span>`;
    elements.resultStatus.className = `stat-trend ${passed ? 'up' : 'down'}`;
    if (elements.resultUnlock) {
      const hasNextLevel = passed && quizConfig.levelId < 5;
      elements.resultUnlock.classList.toggle('hidden', !hasNextLevel);
      if (hasNextLevel) {
        elements.resultUnlock.innerHTML = `
          <span class="result-unlock-icon" aria-hidden="true">${ICONS.check}</span>
          <span><strong>Cấp độ ${quizConfig.levelId + 1} đã mở!</strong><br>
          Bạn đạt ${percentage}% và đủ mốc 70% để tiếp tục hành trình.</span>
        `;
      }
    }
    if (elements.resultBadges) {
      const badges = Array.isArray(rpcResult?.badgesAwarded) ? rpcResult.badgesAwarded : [];
      const badgeNames = badges.map(badge => {
        if (typeof badge === 'string') return badge;
        if (!badge) return '';
        return badge.name || badge.badgeName || badge.id || '';
      }).filter(Boolean);
      elements.resultBadges.textContent = badgeNames.length
        ? `Huy hiệu mới: ${badgeNames.join(', ')}`
        : '';
      elements.resultBadges.classList.toggle('hidden', badgeNames.length === 0);
    }

    let subtitle = passed
      ? `Chúc mừng! Bạn đã vượt qua cấp độ ${quizConfig.levelId}.`
      : `Cần ${getPassScore(quizConfig.levelId)}% để vượt cấp. Hãy ôn tập thêm nhé!`;

    if (rpcResult) {
      if (rpcResult.leveledUp) {
        subtitle += ` 🎉 Lên cấp ${rpcResult.newLevel}!`;
      }
      if (rpcResult.badgesAwarded && rpcResult.badgesAwarded.length > 0) {
        subtitle += ` 🏆 ${rpcResult.badgesAwarded.length} huy hiệu mới!`;
      }
    }

    elements.resultSubtitle.textContent = subtitle;

    // Render detail
    let html = '<div class="result-questions">';
    quizQuestions.forEach((q, i) => {
      const userAnswer = userAnswers[i];
      const options = q.shuffledOptions || q.options || [];
      const userAnswerText = userAnswer === null
        ? null
        : typeof userAnswer === 'number'
          ? options[userAnswer]
          : userAnswer;
      const correctAnswerText = options[q.answer] ?? q.correctAnswer;
      let isCorrect = false;

      if (userAnswer !== null) {
        if (q.type === 'fill-blank') {
          isCorrect = userAnswer.toLowerCase().trim() === (q.correctAnswer || '').toLowerCase().trim();
        } else {
          isCorrect = userAnswer === q.answer;
        }
      }

      html += `
        <div class="result-item ${isCorrect ? 'correct' : userAnswer === null ? 'unanswered' : 'incorrect'}" data-index="${i}">
          <div class="result-question">
            <span class="result-q-num">Câu ${i + 1}</span>
            <span class="result-status-badge ${isCorrect ? 'success' : userAnswer === null ? 'neutral' : 'danger'}">
              <span aria-hidden="true">${isCorrect ? ICONS.check : ICONS.x}</span>
              <span>${userAnswer === null ? 'Chưa trả lời' : isCorrect ? 'Đúng' : 'Sai'}</span>
            </span>
          </div>
          <div class="result-content">${q.question}</div>
          <div class="result-answer">
            ${userAnswer !== null ? `<span class="your-answer">Đáp án của bạn: ${userAnswerText}</span>` : '<span class="no-answer">Không trả lời</span>'}
            ${!isCorrect ? `<span class="correct-answer">Đáp án đúng: ${correctAnswerText}</span>` : ''}
          </div>
          ${renderQuestionLearningNotes(q)}
        </div>
      `;
    });
    html += '</div>';
    elements.resultDetail.innerHTML = html;
    renderMath(elements.resultDetail);
    if (elements.reviewMistakesBtn) {
      elements.reviewMistakesBtn.disabled = !quizQuestions.some((question, index) =>
        userAnswers[index] !== null && !isCorrectAnswer(question, userAnswers[index])
      );
    }
  }

  function showScreen(screen) {
    [elements.quizSetup, elements.quizHeader, elements.quizScreen, elements.quizResult].forEach(s => {
      if (s) s.classList.add('hidden');
    });
    if (screen) screen.classList.remove('hidden');
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[Quiz] Initializing...');

    populateChapterSelect();

    async function beginQuiz(levelId) {
      quizConfig.chapterId = elements.quizChapter?.value || null;
      quizConfig.topic = elements.quizTopic?.value || null;
      quizConfig.levelId = Number(levelId);
      quizConfig.mode = elements.quizMode.value;
      quizConfig.questionCount = Number(elements.quizQuestionCount.value);
      quizConfig.timeLimit = Number(elements.quizTimeLimit.value) || 0;

      renderPracticeCards();
      const loaded = await loadQuizQuestions();
      if (!loaded) {
        return;
      }

      quizStartTime = Date.now();
      currentQuestionIndex = 0;
      userAnswers = new Array(quizQuestions.length).fill(null);
      quizSubmitted = false;

      showScreen(elements.quizScreen);
      elements.quizHeader?.classList.remove('hidden');
      renderQuestions();
      updateQuestionDisplay();
      startTimer();

      const chapter = window.MS_ChaptersUtils?.getById(quizConfig.chapterId);
      const lesson = quizConfig.topic
        ? window.MS_LessonsUtils?.getByChapter(quizConfig.chapterId)
          .find(item => item.practiceTopic === quizConfig.topic)
        : null;
      if (elements.quizTitle) {
        elements.quizTitle.textContent = `${chapter?.title || 'Toán 10'}${lesson ? ` · ${lesson.title}` : ''}`;
      }
      if (elements.quizSubtitle) {
        elements.quizSubtitle.textContent = `Cấp độ ${quizConfig.levelId} · ${quizQuestions.length} câu · ${quizConfig.mode === 'exam' ? 'Thi thử' : quizConfig.mode === 'review' ? 'Ôn tập sai' : 'Luyện tập'}`;
      }
      setSetupStatus('');
    }

    elements.quizChapter?.addEventListener('change', () => {
      quizConfig.topic = null;
      populateTopicSelect();
      renderPracticeCards();
    });

    elements.quizTopic?.addEventListener('change', () => {
      quizConfig.topic = elements.quizTopic.value || null;
      renderPracticeCards();
    });

    elements.quizLevelCards?.addEventListener('click', event => {
      const button = event.target instanceof Element
        ? event.target.closest('.quiz-level-start')
        : null;
      if (!button || button.disabled) return;
      beginQuiz(button.dataset.level);
    });

    if (elements.exitQuizBtn) {
      elements.exitQuizBtn.addEventListener('click', () => {
        if (confirm('Bạn có chắc muốn thoát? Câu trả lời trong phiên này sẽ không được lưu.')) {
          stopTimer();
          quizQuestions = [];
          userAnswers = [];
          currentQuestionIndex = 0;
          quizSubmitted = false;
          elements.quizQuestions.innerHTML = '';
          showScreen(elements.quizSetup);
          renderPracticeCards();
        }
      });
    }

    if (elements.nextQuestionBtn) {
      elements.nextQuestionBtn.addEventListener('click', nextQuestion);
    }

    if (elements.skipQuestionBtn) {
      elements.skipQuestionBtn.addEventListener('click', skipQuestion);
    }

    if (elements.reviewMistakesBtn) {
      elements.reviewMistakesBtn.addEventListener('click', () => {
        const firstWrong = elements.resultDetail.querySelector('.result-item.incorrect');
        if (firstWrong) firstWrong.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (elements.retakeQuizBtn) {
      elements.retakeQuizBtn.addEventListener('click', () => {
        beginQuiz(quizConfig.levelId);
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (elements.quizScreen && !elements.quizScreen.classList.contains('hidden') && !quizSubmitted) {
        const isAnswerOption = e.target instanceof Element && e.target.closest('.option-item');
        const isTextInput = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
        if (e.key === 'ArrowRight' && !isAnswerOption && userAnswers[currentQuestionIndex] !== null) nextQuestion();
        if (!isTextInput && e.key >= '1' && e.key <= '4') {
          const idx = parseInt(e.key) - 1;
          const question = quizQuestions[currentQuestionIndex];
          const options = question?.shuffledOptions || question?.options;
          if (options && options[idx] !== undefined) {
            selectAnswer(currentQuestionIndex, idx);
          }
        }
      }
    });

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    console.log('[Quiz] Initialized');
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_Quiz = {
    init,
    submitQuiz,
    getConfig: () => quizConfig,
    getQuestions: () => quizQuestions,
    getAnswers: () => userAnswers
  };

})();