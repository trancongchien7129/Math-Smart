/**
 * Math Smart - quiz.js
 * Quiz page logic - Setup, Timer, Questions, Results, Review
 */

(function() {
  'use strict';

  // =========================================
  // STATE
  // =========================================
  let quizConfig = {
    chapterId: null,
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
    quizLevel: document.getElementById('quizLevel'),
    quizMode: document.getElementById('quizMode'),
    quizQuestionCount: document.getElementById('quizQuestionCount'),
    quizTimeLimit: document.getElementById('quizTimeLimit'),
    startQuizBtn: document.getElementById('startQuizBtn'),

    // Quiz Header
    quizHeader: document.getElementById('quizHeader'),
    quizTitle: document.getElementById('quizTitle'),
    quizSubtitle: document.getElementById('quizSubtitle'),
    quizTimer: document.getElementById('quizTimer'),
    timerDisplay: document.getElementById('timerDisplay'),
    quizProgressText: document.getElementById('quizProgressText'),
    quizProgressFill: document.getElementById('quizProgressFill'),
    exitQuizBtn: document.getElementById('exitQuizBtn'),

    // Quiz Screen
    quizScreen: document.getElementById('quizScreen'),
    questionNav: document.getElementById('questionNav'),
    questionNavContainer: document.getElementById('questionNavContainer'),
    quizQuestions: document.getElementById('quizQuestions'),
    prevQuestionBtn: document.getElementById('prevQuestionBtn'),
    nextQuestionBtn: document.getElementById('nextQuestionBtn'),
    submitQuizBtn: document.getElementById('submitQuizBtn'),

    // Result
    quizResult: document.getElementById('quizResult'),
    resultScore: document.getElementById('resultScore'),
    resultSubtitle: document.getElementById('resultSubtitle'),
    resultCorrect: document.getElementById('resultCorrect'),
    resultTime: document.getElementById('resultTime'),
    resultStatus: document.getElementById('resultStatus'),
    resultDetail: document.getElementById('resultDetail'),
    reviewMistakesBtn: document.getElementById('reviewMistakesBtn'),
    retakeQuizBtn: document.getElementById('retakeQuizBtn')
  };

  // =========================================
  // ICONS
  // =========================================
  const ICONS = {
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h7v7l10-14z"/><path d="M13 2l10 14"/></svg>`,
    lightbulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"/><path d="M12 11a4 4 0 000-8 3.5 3.5 0 00-7 0 4 4 0 010 8h0"/></svg>`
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

  function showScreen(screen) {
    ['quizSetup', 'quizScreen', 'quizResult'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });
    if (screen) screen.classList.remove('hidden');
    elements.quizHeader.classList.toggle('hidden', screen === elements.quizSetup || screen === elements.quizResult);
  }

  // =========================================
  // QUIZ SETUP
  // =========================================
  function populateChapterSelect() {
    if (!elements.quizChapter) return;
    const chapters = window.MS_ChaptersUtils.getPublished();
    elements.quizChapter.innerHTML = '<option value="">Tất cả chương</option>';
    chapters.forEach(chapter => {
      const opt = document.createElement('option');
      opt.value = chapter.id;
      opt.textContent = chapter.title;
      elements.quizChapter.appendChild(opt);
    });

    // Get from URL
    const urlParams = new URLSearchParams(window.location.search);
    const chapterParam = urlParams.get('chapter');
    if (chapterParam) {
      elements.quizChapter.value = chapterParam;
      quizConfig.chapterId = chapterParam;
    }

    const levelParam = urlParams.get('level');
    if (levelParam) {
      elements.quizLevel.value = levelParam;
      quizConfig.levelId = parseInt(levelParam);
    }

    const modeParam = urlParams.get('mode');
    if (modeParam) {
      elements.quizMode.value = modeParam;
      quizConfig.mode = modeParam;
    }

    // Update time limit based on mode
    elements.quizMode.addEventListener('change', (e) => {
      quizConfig.mode = e.target.value;
      if (quizConfig.mode === 'exam') {
        elements.quizTimeLimit.value = 30;
        elements.quizTimeLimit.disabled = false;
      } else if (quizConfig.mode === 'practice') {
        elements.quizTimeLimit.value = 0;
        elements.quizTimeLimit.disabled = true;
      } else {
        elements.quizTimeLimit.value = 0;
        elements.quizTimeLimit.disabled = true;
      }
    });
  }

  // =========================================
  // QUIZ LOADING
  // =========================================
  async function loadQuizQuestions() {
    let questions = [];

    if (quizConfig.chapterId) {
      questions = window.MS_QuestionsUtils.getByChapter(quizConfig.chapterId);
    } else {
      // All chapters
      for (const chapter in window.MS_QUESTIONS) {
        questions.push(...window.MS_QUESTIONS[chapter]);
      }
    }

    // Filter by level
    questions = questions.filter(q => q.level === quizConfig.levelId);

    if (questions.length === 0) {
      showToast('Không có câu hỏi cho cấp độ này', 'warning');
      return false;
    }

    // Shuffle and limit
    questions = shuffleArray(questions).slice(0, quizConfig.questionCount);

    // Shuffle options for each question
    questions.forEach(q => {
      if (q.options) {
        const options = [...q.options];
        const correctAnswer = options[q.answer];
        shuffleArray(options);
        q.answer = options.indexOf(correctAnswer);
        q.shuffledOptions = options;
      }
    });

    quizQuestions = questions;
    userAnswers = new Array(questions.length).fill(null);
    return true;
  }

  // =========================================
  // QUIZ RENDERING
  // =========================================
  function renderQuestionNav() {
    if (!elements.questionNavContainer) return;

    let html = '';
    quizQuestions.forEach((_, index) => {
      const answer = userAnswers[index];
      const isCurrent = index === currentQuestionIndex;
      let cls = 'question-nav-btn';
      if (isCurrent) cls += ' current';
      if (answer !== null) cls += ' answered';

      html += `<button class="${cls}" data-index="${index}" aria-label="Câu ${index + 1}" ${isCurrent ? 'aria-current="true"' : ''}>${index + 1}</button>`;
    });
    elements.questionNavContainer.innerHTML = html;

    elements.questionNavContainer.querySelectorAll('.question-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        goToQuestion(parseInt(btn.dataset.index));
      });
    });
  }

  function renderQuestions() {
    if (!elements.quizQuestions) return;

    let html = '';
    quizQuestions.forEach((question, index) => {
      const answer = userAnswers[index];
      const isReview = quizSubmitted;

      html += `
        <div class="question-card ${answer !== null ? 'answered' : ''} ${isReview ? 'review' : ''}" data-index="${index}" style="${index !== currentQuestionIndex && !isReview ? 'display:none' : ''}">
          <div class="question-header">
            <span class="question-number">Câu ${index + 1}</span>
            <span class="question-type ${question.type || 'multiple-choice'}">${getQuestionTypeLabel(question.type)}</span>
          </div>
          <div class="question-content">${question.question}</div>
          ${renderQuestionOptions(question, answer, isReview)}
        </div>
      `;
    });

    elements.quizQuestions.innerHTML = html;
    renderMath(elements.quizQuestions);

    // Bind option events
    elements.quizQuestions.querySelectorAll('.option-item').forEach(item => {
      item.addEventListener('click', () => {
        if (quizSubmitted) return;
        const questionIndex = parseInt(item.closest('.question-card').dataset.index);
        const optionIndex = parseInt(item.dataset.option);
        selectAnswer(questionIndex, optionIndex);
      });
    });

    // Bind fill-blank inputs
    elements.quizQuestions.querySelectorAll('.fill-blank-input').forEach(input => {
      input.addEventListener('change', () => {
        if (quizSubmitted) return;
        const questionIndex = parseInt(input.closest('.question-card').dataset.index);
        selectAnswer(questionIndex, input.value.trim());
      });
    });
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

  function renderQuestionOptions(question, answer, isReview) {
    if (question.type === 'fill-blank') {
      const isCorrect = isReview && answer !== null && answer.toLowerCase() === (question.correctAnswer || '').toLowerCase();
      return `
        <input type="text" class="fill-blank-input ${isReview ? (isCorrect ? 'correct' : 'incorrect') : ''}"
               value="${answer || ''}"
               placeholder="Nhập đáp án..."
               ${isReview ? 'readonly' : ''}
               aria-label="Đáp án">
        ${isReview ? `
          <div class="review-feedback ${isCorrect ? 'correct' : 'incorrect'}">
            ${isCorrect ? '✓ Đúng' : `✗ Sai. Đáp án: ${question.correctAnswer}`}
            ${question.explanation ? `<div class="explanation">${question.explanation}</div>` : ''}
          </div>
        ` : ''}
      `;
    }

    // Multiple choice
    const options = question.shuffledOptions || question.options;
    let html = '<div class="options-list">';
    options.forEach((option, optIndex) => {
      const isSelected = answer === optIndex;
      let cls = 'option-item';
      if (isReview) {
        if (optIndex === question.answer) cls += ' correct';
        else if (isSelected) cls += ' incorrect';
      } else if (isSelected) {
        cls += ' selected';
      }
      html += `
        <div class="${cls}" data-option="${optIndex}" role="button" tabindex="0" aria-pressed="${isSelected}">
          <span class="option-marker"></span>
          <span class="option-text">${option}</span>
          ${isReview && optIndex === question.answer ? '<span class="option-feedback correct">Đáp án đúng</span>' : ''}
          ${isReview && isSelected && optIndex !== question.answer ? '<span class="option-feedback incorrect">Đáp án sai</span>' : ''}
        </div>
      `;
    });
    html += '</div>';

    if (isReview && question.explanation) {
      html += `<div class="explanation"><strong>Giải thích:</strong> ${question.explanation}</div>`;
    }

    return html;
  }

  function updateQuestionDisplay() {
    // Update nav
    elements.questionNavContainer.querySelectorAll('.question-nav-btn').forEach(btn => {
      const idx = parseInt(btn.dataset.index);
      btn.classList.toggle('current', idx === currentQuestionIndex);
    });

    // Update question visibility
    elements.quizQuestions.querySelectorAll('.question-card').forEach(card => {
      const idx = parseInt(card.dataset.index);
      card.style.display = (idx === currentQuestionIndex || quizSubmitted) ? 'block' : 'none';
    });

    // Update progress
    const answeredCount = userAnswers.filter(a => a !== null).length;
    if (elements.quizProgressText) {
      elements.quizProgressText.textContent = `${currentQuestionIndex + 1}/${quizQuestions.length}`;
    }
    if (elements.quizProgressFill) {
      elements.quizProgressFill.style.width = `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;
    }

    // Update buttons
    if (elements.prevQuestionBtn) elements.prevQuestionBtn.disabled = currentQuestionIndex === 0;
    if (elements.nextQuestionBtn) elements.nextQuestionBtn.disabled = currentQuestionIndex === quizQuestions.length - 1;
    if (elements.submitQuizBtn) elements.submitQuizBtn.style.display = currentQuestionIndex === quizQuestions.length - 1 ? 'inline-flex' : 'none';
  }

  // =========================================
  // QUIZ ACTIONS
  // =========================================
  function selectAnswer(questionIndex, answer) {
    if (quizSubmitted) return;
    userAnswers[questionIndex] = answer;

    // Update nav button
    const navBtn = elements.questionNavContainer.querySelector(`[data-index="${questionIndex}"]`);
    if (navBtn) navBtn.classList.add('answered');

    // Re-render current question
    renderQuestions();
    updateQuestionDisplay();
  }

  function goToQuestion(index) {
    if (index < 0 || index >= quizQuestions.length) return;
    currentQuestionIndex = index;
    updateQuestionDisplay();
  }

  function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      goToQuestion(currentQuestionIndex + 1);
    }
  }

  function prevQuestion() {
    if (currentQuestionIndex > 0) {
      goToQuestion(currentQuestionIndex - 1);
    }
  }

  // =========================================
  // TIMER
  // =========================================
  function startTimer() {
    if (quizConfig.mode !== 'exam' || quizConfig.timeLimit <= 0) {
      elements.quizTimer.style.display = 'none';
      return;
    }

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
  // QUIZ SUBMISSION
  // =========================================
  function submitQuiz() {
    if (quizSubmitted) return;
    quizSubmitted = true;
    stopTimer();

    // Calculate score
    let correct = 0;
    quizQuestions.forEach((q, i) => {
      const userAnswer = userAnswers[i];
      if (userAnswer !== null) {
        if (q.type === 'fill-blank') {
          if (userAnswer.toLowerCase().trim() === (q.correctAnswer || '').toLowerCase().trim()) {
            correct++;
          }
        } else if (userAnswer === q.answer) {
          correct++;
        }
      }
    });

    const percentage = Math.round((correct / quizQuestions.length) * 100);
    const passed = percentage >= getPassScore(quizConfig.levelId);
    const timeSpent = quizStartTime ? Math.floor((Date.now() - quizStartTime) / 1000) : 0;

    // Save result
    saveQuizResult({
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
      answers: userAnswers
    });

    // Show result
    showResult(percentage, correct, passed, timeSpent);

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
          timeSpent
        }
      }, '*');
    }
  }

  function getPassScore(levelId) {
    const scores = { 1: 60, 2: 65, 3: 70, 4: 75, 5: 80 };
    return scores[levelId] || 70;
  }

  function showResult(percentage, correct, passed, timeSpent) {
    showScreen(elements.quizResult);

    elements.resultScore.textContent = `${percentage}%`;
    elements.resultCorrect.textContent = `${correct}/${quizQuestions.length}`;
    elements.resultTime.textContent = formatTime(timeSpent);
    elements.resultStatus.textContent = passed ? 'Vượt cấp!' : 'Chưa đạt';
    elements.resultStatus.className = `stat-trend ${passed ? 'up' : 'down'}`;
    elements.resultSubtitle.textContent = passed
      ? `Chúc mừng! Bạn đã vượt qua cấp độ ${quizConfig.levelId}.`
      : `Cần ${getPassScore(quizConfig.levelId)}% để vượt cấp. Hãy ôn tập thêm nhé!`;

    // Render detail
    let html = '<div class="result-questions">';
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

      html += `
        <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}" data-index="${i}">
          <div class="result-question">
            <span class="result-q-num">Câu ${i + 1}</span>
            <span class="result-status-badge ${isCorrect ? 'success' : 'danger'}">${isCorrect ? '✓ Đúng' : '✗ Sai'}</span>
          </div>
          <div class="result-content">${q.question}</div>
          <div class="result-answer">
            ${userAnswer !== null ? `<span class="your-answer">Đáp án của bạn: ${q.shuffledOptions?.[userAnswer] || userAnswer}</span>` : '<span class="no-answer">Không trả lời</span>'}
            ${!isCorrect ? `<span class="correct-answer">Đáp án đúng: ${q.shuffledOptions?.[q.answer] || q.correctAnswer}</span>` : ''}
          </div>
          ${q.explanation ? `<div class="result-explanation">${q.explanation}</div>` : ''}
        </div>
      `;
    });
    html += '</div>';
    elements.resultDetail.innerHTML = html;
    renderMath(elements.resultDetail);
  }

  function saveQuizResult(result) {
    // Local storage
    let history = [];
    try {
      const stored = localStorage.getItem('ms_quiz_history');
      if (stored) history = JSON.parse(stored);
    } catch (e) {}
    history.unshift({ ...result, date: new Date().toISOString() });
    history = history.slice(0, 50);
    localStorage.setItem('ms_quiz_history', JSON.stringify(history));

    // Update level progress
    if (quizConfig.chapterId && result.passed) {
      let progress = {};
      try {
        const stored = localStorage.getItem('ms_level_progress');
        if (stored) progress = JSON.parse(stored);
      } catch (e) {}

      if (!progress[quizConfig.chapterId]) progress[quizConfig.chapterId] = {};
      const levelProgress = progress[quizConfig.chapterId][quizConfig.levelId] || {
        completed: false, score: 0, attempts: 0, bestScore: 0
      };
      levelProgress.attempts += 1;
      levelProgress.score = result.percentage;
      levelProgress.bestScore = Math.max(levelProgress.bestScore || 0, result.percentage);
      levelProgress.completed = result.passed;
      levelProgress.lastAttempt = new Date().toISOString();
      progress[quizConfig.chapterId][quizConfig.levelId] = levelProgress;
      localStorage.setItem('ms_level_progress', JSON.stringify(progress));
    }

    // Supabase
    if (window.MS_Supabase?.isConfigured) {
      try {
        const user = JSON.parse(localStorage.getItem('ms_user') || '{}');
        if (user.id) {
          window.MS_Supabase.client.from('quiz_attempts').insert({
            user_id: user.id,
            chapter_id: quizConfig.chapterId,
            level_id: quizConfig.levelId,
            mode: quizConfig.mode,
            score: result.score,
            total: result.total,
            percentage: result.percentage,
            passed: result.passed,
            time_spent: result.timeSpent,
            answers: result.answers
          });
        }
      } catch (e) {
        console.log('[Quiz] Supabase save failed');
      }
    }
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[Quiz] Initializing...');

    populateChapterSelect();

    // Bind events
    if (elements.startQuizBtn) {
      elements.startQuizBtn.addEventListener('click', async () => {
        quizConfig.chapterId = elements.quizChapter.value || null;
        quizConfig.levelId = parseInt(elements.quizLevel.value);
        quizConfig.mode = elements.quizMode.value;
        quizConfig.questionCount = parseInt(elements.quizQuestionCount.value);
        quizConfig.timeLimit = parseInt(elements.quizTimeLimit.value) || 0;

        const loaded = await loadQuizQuestions();
        if (!loaded) return;

        // Start quiz
        quizStartTime = Date.now();
        currentQuestionIndex = 0;
        userAnswers = new Array(quizQuestions.length).fill(null);
        quizSubmitted = false;

        showScreen(elements.quizScreen);
        renderQuestionNav();
        renderQuestions();
        updateQuestionDisplay();
        startTimer();

        const chapter = quizConfig.chapterId ? window.MS_ChaptersUtils.getById(quizConfig.chapterId) : null;
        if (elements.quizTitle) elements.quizTitle.textContent = chapter ? `${chapter.title} - Cấp độ ${quizConfig.levelId}` : `Cấp độ ${quizConfig.levelId}`;
        if (elements.quizSubtitle) elements.quizSubtitle.textContent = `Chế độ: ${quizConfig.mode === 'exam' ? 'Thi thử' : quizConfig.mode === 'review' ? 'Ôn tập sai' : 'Luyện tập'}`;
      });
    }

    if (elements.exitQuizBtn) {
      elements.exitQuizBtn.addEventListener('click', () => {
        if (confirm('Bạn có chắc muốn thoát? Tiến độ sẽ không được lưu.')) {
          stopTimer();
          showScreen(elements.quizSetup);
        }
      });
    }

    if (elements.prevQuestionBtn) {
      elements.prevQuestionBtn.addEventListener('click', prevQuestion);
    }

    if (elements.nextQuestionBtn) {
      elements.nextQuestionBtn.addEventListener('click', nextQuestion);
    }

    if (elements.submitQuizBtn) {
      elements.submitQuizBtn.addEventListener('click', () => {
        if (confirm('Bạn có chắc muốn nộp bài?')) {
          submitQuiz();
        }
      });
    }

    if (elements.reviewMistakesBtn) {
      elements.reviewMistakesBtn.addEventListener('click', () => {
        // Scroll to first wrong answer
        const firstWrong = elements.resultDetail.querySelector('.result-item.incorrect');
        if (firstWrong) firstWrong.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (elements.retakeQuizBtn) {
      elements.retakeQuizBtn.addEventListener('click', () => {
        showScreen(elements.quizSetup);
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (elements.quizScreen && !elements.quizScreen.classList.contains('hidden') && !quizSubmitted) {
        if (e.key === 'ArrowRight' || e.key === ' ') nextQuestion();
        if (e.key === 'ArrowLeft') prevQuestion();
        if (e.key >= '1' && e.key <= '4') {
          const idx = parseInt(e.key) - 1;
          const question = quizQuestions[currentQuestionIndex];
          if (question && question.shuffledOptions && question.shuffledOptions[idx]) {
            selectAnswer(currentQuestionIndex, idx);
          }
        }
        if (e.key === 'Enter' && currentQuestionIndex === quizQuestions.length - 1) {
          if (confirm('Nộp bài?')) submitQuiz();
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