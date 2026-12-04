/* =========================================
   Math Smart - quiz.js
   Làm bài - Trang làm bài kiểm tra/trắc nghiệm
   ========================================= */

const MS_Quiz = (function() {
  'use strict';

  // State
  let state = {
    chapterId: null,
    level: 1,
    questions: [],
    currentIndex: 0,
    answers: [],
    startTime: null,
    questionStartTime: null,
    timerInterval: null,
    totalTime: 0,
    phase: 'question', // 'question', 'result', 'final'
    levelConfig: {
      1: { timePerQuestion: 60, passThreshold: 60 },
      2: { timePerQuestion: 90, passThreshold: 70 },
      3: { timePerQuestion: 120, passThreshold: 75 },
      4: { timePerQuestion: 180, passThreshold: 80 },
      5: { timePerQuestion: 45, passThreshold: 85 }
    }
  };

  // DOM Elements
  let elements = {};

  // Initialize
  async function init() {
    cacheElements();
    await loadData();
    bindEvents();
    parseHash();
    if (state.questions.length > 0) {
      startQuiz();
    }
  }

  // Cache DOM
  function cacheElements() {
    elements = {
      quizHeader: document.getElementById('quizHeader'),
      progressFill: document.getElementById('progressFill'),
      progressText: document.getElementById('progressText'),
      timer: document.getElementById('timer'),
      quizCard: document.getElementById('quizCard'),
      quizMeta: document.getElementById('quizMeta'),
      questionTitle: document.getElementById('questionTitle'),
      questionContent: document.getElementById('questionContent'),
      optionsContainer: document.getElementById('optionsContainer'),
      quizActions: document.getElementById('quizActions'),
      btnPrev: document.getElementById('btnPrev'),
      btnNext: document.getElementById('btnNext'),
      btnSubmit: document.getElementById('btnSubmit'),
      resultView: document.getElementById('resultView'),
      finalView: document.getElementById('finalView'),
      loadingOverlay: document.getElementById('loadingOverlay'),
      errorView: document.getElementById('errorView'),
      btnRetry: document.getElementById('btnRetry')
    };
  }

  // Load Data
  async function loadData() {
    showLoading(true);
    try {
      if (window.MS_Questions) {
        // Questions will be filtered after parsing hash
      }
    } catch (error) {
      console.error('Error loading quiz data:', error);
      showError('Không thể tải câu hỏi');
    } finally {
      showLoading(false);
    }
  }

  // Parse URL Hash
  function parseHash() {
    const hash = window.location.hash.slice(1);
    const params = new URLSearchParams(hash.replace('&', '&'));

    state.chapterId = params.get('chapter');
    state.level = parseInt(params.get('level')) || 1;

    if (!state.chapterId || !window.MS_Questions) {
      showError('Thiếu thông tin chương hoặc dữ liệu câu hỏi');
      return;
    }

    // Filter questions
    const allQuestions = window.MS_Questions.getAll();
    state.questions = allQuestions
      .filter(q => q.chapterId === state.chapterId && q.level === state.level)
      .sort(() => Math.random() - 0.5) // Shuffle
      .slice(0, 10); // Limit to 10 questions per session

    if (state.questions.length === 0) {
      showError(`Không có câu hỏi cho chương này, cấp độ ${state.level}`);
      return;
    }

    // Initialize answers array
    state.answers = new Array(state.questions.length).fill(null);
  }

  // Bind Events
  function bindEvents() {
    // Option selection
    if (elements.optionsContainer) {
      elements.optionsContainer.addEventListener('change', (e) => {
        if (e.target.type === 'radio' && e.target.name === 'answer') {
          handleAnswerSelect(parseInt(e.target.value));
        }
      });
    }

    // Navigation
    if (elements.btnPrev) {
      elements.btnPrev.addEventListener('click', goToPrevQuestion);
    }
    if (elements.btnNext) {
      elements.btnNext.addEventListener('click', goToNextQuestion);
    }
    if (elements.btnSubmit) {
      elements.btnSubmit.addEventListener('click', submitQuiz);
    }

    // Result actions
    document.addEventListener('click', (e) => {
      if (e.target.id === 'btnNextQuestion') {
        goToNextQuestion();
      } else if (e.target.id === 'btnViewMistake') {
        saveMistake();
      } else if (e.target.id === 'btnRetryQuiz') {
        retryQuiz();
      } else if (e.target.id === 'btnContinuePath') {
        continuePath();
      } else if (e.target.id === 'btnViewCapability') {
        viewCapability();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (state.phase !== 'question') return;

      if (e.key >= '1' && e.key <= '4') {
        const idx = parseInt(e.key) - 1;
        const radio = elements.optionsContainer?.querySelector(`input[value="${idx}"]`);
        if (radio) {
          radio.checked = true;
          radio.dispatchEvent(new Event('change'));
        }
      } else if (e.key === 'ArrowLeft') {
        goToPrevQuestion();
      } else if (e.key === 'ArrowRight') {
        goToNextQuestion();
      } else if (e.key === 'Enter' && state.currentIndex === state.questions.length - 1) {
        submitQuiz();
      }
    });

    // Retry button
    if (elements.btnRetry) {
      elements.btnRetry.addEventListener('click', () => {
        window.location.reload();
      });
    }

    // Page unload
    window.addEventListener('beforeunload', () => {
      if (state.timerInterval) clearInterval(state.timerInterval);
    });
  }

  // Start Quiz
  function startQuiz() {
    state.startTime = Date.now();
    state.questionStartTime = Date.now();
    state.currentIndex = 0;
    state.phase = 'question';

    renderQuestion();
    startTimer();
    updateProgress();
  }

  // Render Current Question
  function renderQuestion() {
    const question = state.questions[state.currentIndex];
    if (!question) return;

    // Update meta
    if (elements.quizMeta) {
      elements.quizMeta.innerHTML = `
        <span class="quiz-chapter">Chương ${getChapterNumber(state.chapterId)}</span>
        <span class="quiz-level">Cấp độ ${state.level}</span>
      `;
    }

    // Question title
    if (elements.questionTitle) {
      elements.questionTitle.textContent = `Câu ${state.currentIndex + 1}/${state.questions.length}`;
    }

    // Question content
    if (elements.questionContent) {
      elements.questionContent.innerHTML = question.content;
      // Render KaTeX
      if (window.renderMathInElement) {
        window.renderMathInElement(elements.questionContent, {
          delimiters: [{ left: '$', right: '$', display: false }]
        });
      }
    }

    // Options
    if (elements.optionsContainer) {
      elements.optionsContainer.innerHTML = question.options.map((opt, i) => `
        <label class="quiz-option">
          <input type="radio" name="answer" value="${i}" ${state.answers[state.currentIndex] === i ? 'checked' : ''}>
          <span class="quiz-option-label">
            <span class="quiz-option-letter">${String.fromCharCode(65 + i)}</span>
            <span class="quiz-option-text">${opt}</span>
          </span>
        </label>
      `).join('');
    }

    // Update navigation buttons
    updateNavButtons();

    // Reset question timer
    state.questionStartTime = Date.now();
  }

  // Update Navigation Buttons
  function updateNavButtons() {
    const isFirst = state.currentIndex === 0;
    const isLast = state.currentIndex === state.questions.length - 1;
    const hasAnswer = state.answers[state.currentIndex] !== null;

    if (elements.btnPrev) {
      elements.btnPrev.disabled = isFirst;
      elements.btnPrev.style.display = isFirst ? 'none' : 'inline-flex';
    }

    if (elements.btnNext) {
      elements.btnNext.style.display = isLast ? 'none' : 'inline-flex';
    }

    if (elements.btnSubmit) {
      elements.btnSubmit.style.display = isLast ? 'inline-flex' : 'none';
      elements.btnSubmit.disabled = !hasAnswer;
    }
  }

  // Handle Answer Selection
  function handleAnswerSelect(answerIndex) {
    state.answers[state.currentIndex] = answerIndex;

    // Update submit button
    if (elements.btnSubmit) {
      elements.btnSubmit.disabled = false;
    }

    // Auto-advance after short delay (optional)
    // setTimeout(() => goToNextQuestion(), 500);
  }

  // Go to Previous Question
  function goToPrevQuestion() {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderQuestion();
      updateProgress();
    }
  }

  // Go to Next Question
  function goToNextQuestion() {
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex++;
      renderQuestion();
      updateProgress();
    } else {
      // Last question, show submit
      updateNavButtons();
    }
  }

  // Submit Quiz
  async function submitQuiz() {
    // Check all answered
    const unanswered = state.answers.findIndex(a => a === null);
    if (unanswered !== -1) {
      MS_UI.toast(`Bạn chưa trả lời câu ${unanswered + 1}`, 'warning');
      state.currentIndex = unanswered;
      renderQuestion();
      updateProgress();
      return;
    }

    stopTimer();
    state.totalTime = Date.now() - state.startTime;
    state.phase = 'final';

    // Calculate score
    const results = calculateScore();

    // Save to Supabase
    await saveQuizResult(results);

    // Show final result
    showFinalResult(results);
  }

  // Calculate Score
  function calculateScore() {
    let correct = 0;
    const details = state.questions.map((q, i) => {
      const isCorrect = state.answers[i] === q.correctAnswer;
      if (isCorrect) correct++;
      return {
        questionId: q.id,
        question: q.content,
        userAnswer: state.answers[i],
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
        timeSpent: 0 // Could track per-question time
      };
    });

    const score = Math.round((correct / state.questions.length) * 100);
    const passed = score >= state.levelConfig[state.level].passThreshold;

    // XP calculation
    const baseXP = state.questions.length * state.level * 10;
    const bonusXP = passed ? Math.round(baseXP * 0.5) : 0;
    const totalXP = baseXP + bonusXP;

    // Check level up
    let levelUp = false;
    if (window.MS_Gamification) {
      levelUp = window.MS_Gamification.checkLevelUp(totalXP);
    }

    return {
      score,
      passed,
      correct,
      total: state.questions.length,
      totalTime: state.totalTime,
      avgTime: Math.round(state.totalTime / state.questions.length),
      baseXP,
      bonusXP,
      totalXP,
      levelUp,
      details
    };
  }

  // Save Quiz Result
  async function saveQuizResult(results) {
    if (window.MS_Supabase && window.MS_Auth && window.MS_Auth.isLoggedIn()) {
      try {
        await window.MS_Supabase.saveQuizResult({
          chapterId: state.chapterId,
          level: state.level,
          score: results.score,
          passed: results.passed,
          correctCount: results.correct,
          totalQuestions: results.total,
          timeSpent: results.totalTime,
          xpEarned: results.totalXP,
          answers: results.details
        });

        // Update level progress
        await window.MS_Supabase.updateLevelProgress(state.chapterId, state.level, {
          completed: results.correct,
          total: results.total,
          bestScore: results.score
        });

        // Update gamification
        if (window.MS_Gamification) {
          await window.MS_Gamification.addXP(results.totalXP, `Quiz Level ${state.level}`);
        }
      } catch (error) {
        console.error('Error saving quiz result:', error);
      }
    }
  }

  // Show Final Result
  function showFinalResult(results) {
    // Hide quiz card
    if (elements.quizCard) elements.quizCard.style.display = 'none';
    if (elements.quizHeader) elements.quizHeader.style.display = 'none';
    if (elements.finalView) elements.finalView.style.display = 'block';

    const passed = results.passed;
    const level = state.levelConfig[state.level];

    // Icon
    const iconEl = document.getElementById('finalIcon');
    if (iconEl) {
      iconEl.textContent = passed ? '🎉' : '📚';
      iconEl.className = 'final-result-icon ' + (passed ? 'pass' : 'fail');
    }

    // Title
    const titleEl = document.getElementById('finalTitle');
    if (titleEl) {
      titleEl.textContent = passed ? 'Chúc mừng! Bạn đã vượt qua!' : 'Cần cố gắng thêm nhé!';
    }

    // Subtitle
    const subtitleEl = document.getElementById('finalSubtitle');
    if (subtitleEl) {
      subtitleEl.textContent = `Điểm: ${results.score}% | Đúng ${results.correct}/${results.total} câu`;
    }

    // Stats
    const statCorrect = document.getElementById('statCorrect');
    const statTime = document.getElementById('statTime');
    const statXP = document.getElementById('statXP');
    const statStreak = document.getElementById('statStreak');

    if (statCorrect) statCorrect.textContent = `${results.correct}/${results.total}`;
    if (statTime) statTime.textContent = MS_Utils.formatTime(results.totalTime);
    if (statXP) statXP.textContent = `+${results.totalXP} XP`;
    if (statStreak) statStreak.textContent = window.MS_Gamification?.getStreak() || 0;

    // Level up
    const levelUpEl = document.getElementById('levelUp');
    if (levelUpEl) {
      levelUpEl.style.display = results.levelUp ? 'block' : 'none';
    }

    // Actions
    const btnRetry = document.getElementById('btnRetryQuiz');
    const btnContinue = document.getElementById('btnContinuePath');
    const btnCapability = document.getElementById('btnViewCapability');

    if (btnRetry) {
      btnRetry.onclick = retryQuiz;
    }
    if (btnContinue) {
      btnContinue.style.display = passed && state.level < 5 ? 'inline-flex' : 'none';
      btnContinue.onclick = continuePath;
    }
    if (btnCapability) {
      btnCapability.onclick = viewCapability;
    }

    // Render math in final view
    if (window.renderMathInElement) {
      window.renderMathInElement(elements.finalView, {
        delimiters: [{ left: '$', right: '$', display: false }]
      });
    }
  }

  // Show Result for Single Question (after answering)
  function showQuestionResult(question, userAnswer, isCorrect) {
    state.phase = 'result';

    // Hide quiz card, show result
    if (elements.quizCard) elements.quizCard.style.display = 'none';
    if (elements.resultView) elements.resultView.style.display = 'block';

    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultExplanation = document.getElementById('resultExplanation');
    const resultMistake = document.getElementById('resultMistake');
    const btnNextQ = document.getElementById('btnNextQuestion');
    const btnViewMistake = document.getElementById('btnViewMistake');

    if (resultIcon) {
      resultIcon.className = 'result-icon ' + (isCorrect ? 'correct' : 'incorrect');
      resultIcon.textContent = isCorrect ? '✓' : '✗';
    }
    if (resultTitle) {
      resultTitle.textContent = isCorrect ? 'Chính xác!' : 'Chưa chính xác';
    }
    if (resultExplanation) {
      resultExplanation.innerHTML = question.explanation;
      if (window.renderMathInElement) {
        window.renderMathInElement(resultExplanation, {
          delimiters: [{ left: '$', right: '$', display: false }]
        });
      }
    }

    // Show mistake info if incorrect
    if (!isCorrect && resultMistake) {
      resultMistake.style.display = 'block';
      resultMistake.querySelector('.result-mistake-text').textContent =
        `Đáp án đúng: ${String.fromCharCode(65 + question.correctAnswer)}. ${question.options[question.correctAnswer]}`;
    } else if (resultMistake) {
      resultMistake.style.display = 'none';
    }

    // Button text
    if (btnNextQ) {
      btnNextQ.textContent = state.currentIndex === state.questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo';
    }

    // Show mistake button only if incorrect
    if (btnViewMistake) {
      btnViewMistake.style.display = isCorrect ? 'none' : 'inline-flex';
    }
  }

  // Save Mistake
  async function saveMistake() {
    const question = state.questions[state.currentIndex];
    const userAnswer = state.answers[state.currentIndex];

    if (window.MS_Supabase && window.MS_Auth && window.MS_Auth.isLoggedIn()) {
      try {
        await window.MS_Supabase.saveMistake({
          chapterId: state.chapterId,
          level: state.level,
          questionId: question.id,
          questionContent: question.content,
          userAnswer,
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
          tags: question.tags || []
        });
        MS_UI.toast('Đã lưu vào Sổ tay lỗi sai', 'success');
      } catch (error) {
        console.error('Error saving mistake:', error);
        MS_UI.toast('Không thể lưu lỗi sai', 'error');
      }
    }
  }

  // Retry Quiz
  function retryQuiz() {
    // Shuffle questions again
    state.questions = state.questions.sort(() => Math.random() - 0.5);
    state.answers = new Array(state.questions.length).fill(null);
    state.currentIndex = 0;
    state.phase = 'question';
    state.startTime = Date.now();
    state.questionStartTime = Date.now();

    if (elements.quizCard) elements.quizCard.style.display = 'block';
    if (elements.quizHeader) elements.quizHeader.style.display = 'block';
    if (elements.finalView) elements.finalView.style.display = 'none';
    if (elements.resultView) elements.resultView.style.display = 'none';

    renderQuestion();
    startTimer();
    updateProgress();
  }

  // Continue to Next Level
  function continuePath() {
    const nextLevel = state.level + 1;
    if (nextLevel <= 5) {
      window.location.href = `hanh-trinh.html#chapter=${state.chapterId}&level=${nextLevel}`;
    }
  }

  // View Capability Map
  function viewCapability() {
    window.location.href = 'ban-do-nang-luc.html';
  }

  // Timer
  function startTimer() {
    const config = state.levelConfig[state.level];
    let timeLeft = config.timePerQuestion;

    updateTimerDisplay(timeLeft);

    state.timerInterval = setInterval(() => {
      timeLeft--;
      updateTimerDisplay(timeLeft);

      if (timeLeft <= 0) {
        // Time's up - auto submit current answer or move to next
        if (state.answers[state.currentIndex] === null) {
          // No answer selected, pick random or leave blank
          state.answers[state.currentIndex] = -1; // Mark as timeout
        }
        goToNextQuestion();
        timeLeft = config.timePerQuestion;
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerDisplay(seconds) {
    if (elements.timer) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      elements.timer.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

      // Warning color
      if (seconds <= 10) {
        elements.timer.style.color = 'var(--danger)';
        elements.timer.style.animation = 'pulse 0.5s infinite';
      } else {
        elements.timer.style.color = '';
        elements.timer.style.animation = '';
      }
    }
  }

  // Progress Bar
  function updateProgress() {
    const percent = ((state.currentIndex + 1) / state.questions.length) * 100;
    if (elements.progressFill) {
      elements.progressFill.style.width = `${percent}%`;
    }
    if (elements.progressText) {
      elements.progressText.textContent = `Câu ${state.currentIndex + 1} / ${state.questions.length}`;
    }
  }

  // Get Chapter Number
  function getChapterNumber(chapterId) {
    const chapter = window.MS_Chapters?.getAll?.().find(c => c.id === chapterId);
    return chapter?.number || '?';
  }

  // Show Loading
  function showLoading(show) {
    if (elements.loadingOverlay) {
      elements.loadingOverlay.style.display = show ? 'flex' : 'none';
    }
    if (elements.quizCard) {
      elements.quizCard.style.display = show ? 'none' : 'block';
    }
  }

  // Show Error
  function showError(message) {
    showLoading(false);
    if (elements.quizCard) elements.quizCard.style.display = 'none';
    if (elements.quizHeader) elements.quizHeader.style.display = 'none';
    if (elements.errorView) {
      elements.errorView.style.display = 'block';
      elements.errorView.querySelector('p').textContent = message;
    }
  }

  // Public API
  return {
    init,
    _state: state
  };
})();

// Auto-init
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('quizCard')) {
    MS_Quiz.init();
  }
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_Quiz;
}