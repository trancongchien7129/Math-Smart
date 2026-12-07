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
    quizProgressTrack: document.getElementById('quizProgressTrack'),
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
    resultXP: document.getElementById('resultXP'),
    resultTime: document.getElementById('resultTime'),
    resultStatus: document.getElementById('resultStatus'),
    resultUnlock: document.getElementById('resultUnlock'),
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

  // =========================================
  // SETUP & QUESTION LOADING
  // =========================================
  function populateChapterSelect() {
    if (!elements.quizChapter) return;

    const chapters = window.MS_ChaptersUtils?.getPublished() || [];
    elements.quizChapter.innerHTML = '<option value="">Chọn chương (tùy chọn)</option>';
    chapters.forEach(ch => {
      const opt = document.createElement('option');
      opt.value = ch.id;
      opt.textContent = `Chương ${ch.numeral}: ${ch.title}`;
      elements.quizChapter.appendChild(opt);
    });

    // Pre-select from URL
    const params = new URLSearchParams(window.location.search);
    const chapterId = params.get('chapterId') || params.get('chapter');
    if (chapterId) {
      elements.quizChapter.value = chapterId;
    }
    quizConfig.topic = params.get('topic') || null;
    if (params.has('level')) {
      elements.quizLevel.value = params.get('level');
    }
    if (params.has('mode')) {
      elements.quizMode.value = params.get('mode');
    }
  }

  async function loadQuizQuestions() {
    if (!quizConfig.chapterId || !quizConfig.levelId) {
      showToast('Vui lòng chọn chương và cấp độ', 'warning');
      return false;
    }

    // Show loading
    elements.startQuizBtn.disabled = true;
    elements.startQuizBtn.innerHTML = '<span class="spinner"></span> Đang tải...';

    try {
      quizQuestions = loadQuestionsFromLocal(quizConfig.chapterId, quizConfig.levelId, quizConfig.topic);

      if (quizQuestions.length === 0) {
        showToast('Không tìm thấy câu hỏi cho cấp độ này', 'error');
        return false;
      }

      // Shuffle question order
      quizQuestions = shuffleArray(quizQuestions).slice(0, quizConfig.questionCount);

      return true;
    } catch (e) {
      console.error('[Quiz] Load questions error:', e);
      showToast('Lỗi tải câu hỏi', 'error');
      return false;
    } finally {
      elements.startQuizBtn.disabled = false;
      elements.startQuizBtn.innerHTML = '<span class="btn-text">Bắt đầu làm bài</span>';
    }
  }

  function loadQuestionsFromLocal(chapterId, level, topic) {
    if (!window.MS_QuestionsUtils) return [];
    return window.MS_QuestionsUtils
      .getByChapterAndLevel(chapterId, level)
      .filter(question => !topic || question.topic === topic)
      .map(q => ({
        id: q.id,
        question: q.question,
        options: [...q.options],
        correct_answer: q.answer,
        answer: q.answer,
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

    let html = '';
    quizQuestions.forEach((q, i) => {
      const userAnswer = userAnswers[i];
      const isReview = quizSubmitted;
      const isCorrect = isReview && userAnswer !== null && (
        q.type === 'fill-blank'
          ? userAnswer.toLowerCase().trim() === (q.correctAnswer || '').toLowerCase().trim()
          : userAnswer === q.answer
      );
      const resultLabel = userAnswer === null ? 'Chưa trả lời' : isCorrect ? 'Đúng' : 'Sai';
      const resultIcon = isCorrect ? ICONS.check : ICONS.x;

      html += `
        <article class="question-card ${isReview ? 'review' : ''}" data-index="${i}" ${i !== currentQuestionIndex && !quizSubmitted ? 'style="display:none"' : ''}>
          <header class="question-header">
            <span class="question-number">Câu ${i + 1}/${quizQuestions.length}</span>
            <span class="question-type">${getQuestionTypeLabel(q.type)}</span>
            ${isReview ? `
              <span class="question-result ${isCorrect ? 'correct' : userAnswer === null ? 'unanswered' : 'incorrect'}">
                <span class="question-result-icon" aria-hidden="true">${resultIcon}</span>
                <span>${resultLabel}</span>
              </span>
            ` : ''}
          </header>
          <div class="question-content">${q.question}</div>
          <div class="question-options">
            ${renderQuestionOptions(q, userAnswer, isReview)}
          </div>
          ${isReview ? renderQuestionLearningNotes(q) : ''}
        </article>
      `;
    });

    elements.quizQuestions.innerHTML = html;
    renderMath(elements.quizQuestions);

    // Bind option clicks
    elements.quizQuestions.querySelectorAll('.option-item').forEach(item => {
      item.addEventListener('click', () => {
        const qIndex = Number(item.closest('.question-card').dataset.index);
        const optIndex = Number(item.dataset.option);
        selectAnswer(qIndex, optIndex);
        elements.quizQuestions
          .querySelector(`.question-card[data-index="${qIndex}"] .option-item[data-option="${optIndex}"]`)
          ?.focus();
      });
    });

    // Bind fill-blank inputs
    elements.quizQuestions.querySelectorAll('.fill-blank-input').forEach(input => {
      input.addEventListener('change', () => {
        const qIndex = parseInt(input.closest('.question-card').dataset.index);
        selectAnswer(qIndex, input.value.trim());
      });
    });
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
          <div class="review-feedback ${isCorrect ? 'correct' : answer === null ? 'unanswered' : 'incorrect'}">
            <span class="question-result-icon" aria-hidden="true">${isCorrect ? ICONS.check : ICONS.x}</span>
            <span>${isCorrect ? 'Đúng' : answer === null ? `Chưa trả lời. Đáp án: ${question.correctAnswer}` : `Sai. Đáp án: ${question.correctAnswer}`}</span>
          </div>
        ` : ''}
      `;
    }

    // Multiple choice
    const options = question.shuffledOptions || question.options;
    let html = '<div class="options-list">';
    options.forEach((option, optIndex) => {
      const isSelected = answer === optIndex;
      const isCorrectOption = optIndex === question.answer;
      const state = isReview
        ? isCorrectOption ? 'correct' : isSelected ? 'incorrect' : ''
        : isSelected ? 'selected' : '';
      const feedback = isReview
        ? isCorrectOption
          ? `<span class="option-state correct"><span aria-hidden="true">${ICONS.check}</span><span>${isSelected ? 'Đúng · Bạn đã chọn' : 'Đáp án đúng'}</span></span>`
          : isSelected
            ? `<span class="option-state incorrect"><span aria-hidden="true">${ICONS.x}</span><span>Bạn đã chọn</span></span>`
            : ''
        : isSelected
          ? `<span class="option-state selected"><span aria-hidden="true">${ICONS.check}</span><span>Đã chọn</span></span>`
          : '';
      html += `
        <button type="button" class="option-item ${state}" data-option="${optIndex}"
                aria-pressed="${isSelected}" ${isReview ? 'disabled' : ''}>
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

  function renderQuestionNav() {
    if (!elements.questionNavContainer) return;

    let html = '<div class="question-nav-list">';
    quizQuestions.forEach((_, i) => {
      const userAnswer = userAnswers[i];
      const isCurrent = i === currentQuestionIndex;
      const isAnswered = userAnswer !== null;
      html += `
        <button class="question-nav-btn ${isCurrent ? 'current' : ''} ${isAnswered ? 'answered' : ''}" data-index="${i}" aria-label="Câu ${i + 1}" ${quizSubmitted ? 'disabled' : ''}>
          ${i + 1}
        </button>
      `;
    });
    html += '</div>';
    elements.questionNavContainer.innerHTML = html;

    elements.questionNavContainer.querySelectorAll('.question-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => goToQuestion(parseInt(btn.dataset.index)));
    });
  }

  function updateQuestionDisplay() {
    elements.questionNavContainer.querySelectorAll('.question-nav-btn').forEach(btn => {
      const idx = parseInt(btn.dataset.index);
      btn.classList.toggle('current', idx === currentQuestionIndex);
    });

    elements.quizQuestions.querySelectorAll('.question-card').forEach(card => {
      const idx = parseInt(card.dataset.index);
      card.style.display = (idx === currentQuestionIndex || quizSubmitted) ? 'block' : 'none';
    });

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

    const navBtn = elements.questionNavContainer.querySelector(`[data-index="${questionIndex}"]`);
    if (navBtn) navBtn.classList.add('answered');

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

    // Show submitting state
    elements.submitQuizBtn.disabled = true;
    elements.submitQuizBtn.innerHTML = '<span class="spinner"></span> Đang nộp...';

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
      elements.submitQuizBtn.disabled = false;
      elements.submitQuizBtn.innerHTML = 'Nộp bài';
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
        elements.quizHeader?.classList.remove('hidden');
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
        const isAnswerOption = e.target instanceof Element && e.target.closest('.option-item');
        if (e.key === 'ArrowRight' || (e.key === ' ' && !isAnswerOption)) nextQuestion();
        if (e.key === 'ArrowLeft') prevQuestion();
        if (e.key >= '1' && e.key <= '4') {
          const idx = parseInt(e.key) - 1;
          const question = quizQuestions[currentQuestionIndex];
          const options = question?.shuffledOptions || question?.options;
          if (options && options[idx] !== undefined) {
            selectAnswer(currentQuestionIndex, idx);
          }
        }
        if (e.key === 'Enter' && !isAnswerOption && currentQuestionIndex === quizQuestions.length - 1) {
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