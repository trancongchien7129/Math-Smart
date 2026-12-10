/**
 * Math Smart - ban-do-nang-luc.js
 * Bản đồ năng lực theo bài học và kết quả luyện tập của người dùng.
 */

(function() {
  'use strict';

  const TOPIC_PRACTICE_KEY = 'mathsmart:v1:topic-practice-stats';
  const LESSON_PROGRESS_KEY = 'ms_lesson_progress';
  const STATUS_LABELS = {
    'not-started': 'Chưa học',
    learning: 'Đang học',
    solid: 'Vững',
    mastered: 'Thành thạo'
  };

  let chapters = [];
  let topics = [];
  let topicStats = {};
  let lessonProgress = {};
  let viewMode = 'overall';
  let selectedChapterId = '';
  let loadErrorMessage = '';

  const elements = {
    refreshMapBtn: document.getElementById('refreshMapBtn'),
    overallModeBtn: document.getElementById('overallModeBtn'),
    chapterModeBtn: document.getElementById('chapterModeBtn'),
    mapChapterSelect: document.getElementById('mapChapterSelect'),
    masteryScopeLabel: document.getElementById('masteryScopeLabel'),
    overallMastery: document.getElementById('overallMastery'),
    overallMasteryNote: document.getElementById('overallMasteryNote'),
    lessonsStudied: document.getElementById('lessonsStudied'),
    lessonsStudiedNote: document.getElementById('lessonsStudiedNote'),
    practiceAccuracy: document.getElementById('practiceAccuracy'),
    practiceAnswers: document.getElementById('practiceAnswers'),
    competencyMap: document.getElementById('competencyMap'),
    competencyMapEmpty: document.getElementById('competencyMapEmpty'),
    competencyError: document.getElementById('competencyError'),
    recommendationsSection: document.getElementById('recommendationsSection'),
    recommendationsGrid: document.getElementById('recommendationsGrid')
  };

  function readStoredObject(key) {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const value = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new TypeError(`Dữ liệu ${key} không hợp lệ.`);
    }
    return value;
  }

  function loadMapData() {
    loadErrorMessage = '';
    topicStats = {};
    lessonProgress = {};
    return loadUserMapData();
  }

  function summarizeQuizResults(results) {
    const stats = {};
    (results || []).forEach(result => {
      if (!result || typeof result !== 'object') return;
      const topicsInQuiz = new Map();
      (Array.isArray(result.answers) ? result.answers : []).forEach(answer => {
        if (!answer || typeof answer !== 'object') return;
        const topicId = typeof answer.topic === 'string' ? answer.topic : '';
        if (!topicId || answer.userAnswer === null || answer.userAnswer === undefined) return;

        const topicResult = topicsInQuiz.get(topicId) || { answered: 0, correct: 0 };
        topicResult.answered++;
        if (answer.isCorrect === true) topicResult.correct++;
        topicsInQuiz.set(topicId, topicResult);
      });

      topicsInQuiz.forEach((topicResult, topicId) => {
        const current = stats[topicId] || { sessions: 0, answered: 0, correct: 0 };
        current.sessions++;
        current.answered += topicResult.answered;
        current.correct += topicResult.correct;
        stats[topicId] = current;
      });
    });
    return stats;
  }

  async function loadUserMapData() {
    try {
      if (!window.MS_Auth?.isGuest()) {
        await window.MS_Supabase?.ready?.();
        const session = await window.MS_Supabase?.getCurrentSessionUser?.();
        if (session?.error) throw session.error;

        if (session?.user) {
          const progressResult = await window.MS_Supabase.getUserLearningProgress();
          if (progressResult.error) throw progressResult.error;
          if (progressResult.user?.id !== session.user.id) {
            throw new Error('Tài khoản đã thay đổi trong khi tải tiến độ.');
          }

          const client = window.MS_Supabase.getClient();
          if (!client) throw new Error('Chưa kết nối được cơ sở dữ liệu.');
          const { data: quizResults, error } = await client
            .from('quiz_results')
            .select('answers')
            .eq('user_id', session.user.id);
          if (error) throw error;

          const progress = progressResult.progress || {};
          lessonProgress = progress.lessons && typeof progress.lessons === 'object'
            && !Array.isArray(progress.lessons)
            ? progress.lessons
            : {};
          topicStats = summarizeQuizResults(quizResults);
          return;
        }
      }

      topicStats = readStoredObject(TOPIC_PRACTICE_KEY);
      lessonProgress = readStoredObject(LESSON_PROGRESS_KEY);
    } catch (error) {
      console.error('[CompetencyMap] Không thể tải tiến độ người dùng:', error);
      loadErrorMessage = 'Không thể tải tiến độ của bạn. Hãy kiểm tra kết nối rồi thử làm mới.';
    }
  }

  function getCurrentTopics() {
    return viewMode === 'chapter'
      ? topics.filter(topic => topic.chapterId === selectedChapterId)
      : topics;
  }

  function getTopicStats(topicId) {
    const saved = topicStats[topicId];
    if (!saved || typeof saved !== 'object') {
      return { sessions: 0, answered: 0, correct: 0, accuracy: null };
    }

    const answered = Math.max(0, Math.floor(Number(saved.answered) || 0));
    const correct = Math.min(answered, Math.max(0, Math.floor(Number(saved.correct) || 0)));
    const sessions = Math.max(0, Math.floor(Number(saved.sessions) || 0));
    return {
      sessions,
      answered,
      correct,
      accuracy: answered ? Math.round((correct / answered) * 100) : null
    };
  }

  function getTopicStatus(stats) {
    if (stats.accuracy === null) return 'not-started';
    if (stats.accuracy < 50) return 'learning';
    if (stats.accuracy < 80) return 'solid';
    return 'mastered';
  }

  function getLesson(topic) {
    return topic.lesson;
  }

  function isLessonStudied(topic) {
    return lessonProgress[topic.lesson.id]?.completed === true;
  }

  function getCurrentChapter() {
    return chapters.find(chapter => chapter.id === selectedChapterId) || null;
  }

  function renderError() {
    if (!elements.competencyError) return;
    elements.competencyError.textContent = loadErrorMessage;
    elements.competencyError.classList.toggle('hidden', !loadErrorMessage);
  }

  function renderSummary(visibleTopics) {
    const practiced = visibleTopics
      .map(topic => getTopicStats(topic.topicId))
      .filter(stats => stats.accuracy !== null);
    const answered = practiced.reduce((sum, stats) => sum + stats.answered, 0);
    const correct = practiced.reduce((sum, stats) => sum + stats.correct, 0);
    const averageMastery = practiced.length
      ? Math.round(practiced.reduce((sum, stats) => sum + stats.accuracy, 0) / practiced.length)
      : null;
    const overallAccuracy = answered ? Math.round((correct / answered) * 100) : null;
    const studied = visibleTopics.filter(isLessonStudied).length;
    const chapter = viewMode === 'chapter' ? getCurrentChapter() : null;

    elements.masteryScopeLabel.textContent = chapter ? chapter.title : 'Tất cả chương';
    elements.overallMastery.textContent = averageMastery === null ? 'Chưa có dữ liệu' : `${averageMastery}%`;
    elements.overallMasteryNote.textContent = practiced.length
      ? `${practiced.length}/${visibleTopics.length} chủ đề đã có kết quả luyện tập.`
      : 'Hoàn thành một lượt luyện tập để bắt đầu theo dõi.';
    elements.lessonsStudied.textContent = String(studied);
    elements.lessonsStudiedNote.textContent = `trên ${visibleTopics.length} bài trong phạm vi này`;
    elements.practiceAccuracy.textContent = overallAccuracy === null ? '—' : `${overallAccuracy}%`;
    elements.practiceAnswers.textContent = answered
      ? `${correct}/${answered} câu đã trả lời đúng`
      : 'Chưa có câu trả lời';
  }

  function renderTopics(visibleTopics) {
    const hasTopics = visibleTopics.length > 0;
    elements.competencyMap.classList.toggle('hidden', !hasTopics);
    elements.competencyMapEmpty.classList.toggle('hidden', hasTopics);

    if (!hasTopics) {
      elements.competencyMap.innerHTML = '';
      return;
    }

    elements.competencyMap.innerHTML = visibleTopics.map(topic => {
      const stats = getTopicStats(topic.topicId);
      const status = getTopicStatus(stats);
      const statusLabel = STATUS_LABELS[status];
      const chapter = chapters.find(item => item.id === topic.chapterId);
      const accuracy = stats.accuracy === null ? 0 : stats.accuracy;
      const progressLabel = stats.accuracy === null ? 'Chưa có dữ liệu luyện tập' : `${accuracy}% chính xác`;
      const responseLabel = stats.answered
        ? `${stats.correct}/${stats.answered} câu đúng`
        : 'Chưa có lượt trả lời';

      return `
        <button class="mastery-topic-card" type="button" data-topic-id="${topic.topicId}" data-status="${status}"
          aria-label="${topic.lesson.title}, ${statusLabel}, ${progressLabel}. Mở chi tiết.">
          <span class="mastery-topic-copy">
            <span class="mastery-topic-chapter">${chapter?.shortTitle || chapter?.title || ''}</span>
            <span class="mastery-topic-title">${topic.lesson.title}</span>
            <span class="mastery-topic-meta">${responseLabel} · ${isLessonStudied(topic) ? 'Đã học bài' : 'Chưa hoàn thành bài học'}</span>
          </span>
          <span class="mastery-topic-status" data-status="${status}">
            <span class="mastery-topic-status-mark" aria-hidden="true"></span>${statusLabel}
          </span>
          <span class="mastery-progress" role="progressbar" aria-label="Độ chính xác ${topic.lesson.title}"
            aria-valuemin="0" aria-valuemax="100" aria-valuenow="${accuracy}" aria-valuetext="${progressLabel}"
            data-status="${status}" style="--mastery-progress: ${accuracy}%">
            <span></span>
          </span>
        </button>
      `;
    }).join('');
  }

  function buildStudyUrl(topic) {
    return `hoc-toan.html?chapter=${encodeURIComponent(topic.chapterId)}&lesson=${encodeURIComponent(topic.lesson.id)}`;
  }

  function buildPracticeUrl(topic) {
    return `lam-bai.html?chapterId=${encodeURIComponent(topic.chapterId)}&topic=${encodeURIComponent(topic.topicId)}`;
  }

  function renderRecommendations(visibleTopics) {
    const needsReview = visibleTopics
      .filter(topic => {
        const stats = getTopicStats(topic.topicId);
        return stats.accuracy !== null && stats.accuracy < 50;
      })
      .sort((first, second) =>
        getTopicStats(first.topicId).accuracy - getTopicStats(second.topicId).accuracy
      );

    elements.recommendationsGrid.innerHTML = needsReview.map(topic => {
      const accuracy = getTopicStats(topic.topicId).accuracy;
      const chapter = chapters.find(item => item.id === topic.chapterId);
      return `
        <article class="mastery-recommendation">
          <h3>${topic.lesson.title}</h3>
          <p>${chapter?.shortTitle || chapter?.title || ''} · Độ chính xác hiện tại: ${accuracy}%.</p>
          <a class="btn btn-outline-primary btn-sm" href="${buildStudyUrl(topic)}">Ôn bài này</a>
        </article>
      `;
    }).join('');
    elements.recommendationsSection.classList.toggle('hidden', needsReview.length === 0);
  }

  function renderView() {
    const visibleTopics = getCurrentTopics();
    const chapterMode = viewMode === 'chapter';
    elements.mapChapterSelect.toggleAttribute('hidden', !chapterMode);
    elements.overallModeBtn.classList.toggle('active', !chapterMode);
    elements.chapterModeBtn.classList.toggle('active', chapterMode);
    elements.overallModeBtn.setAttribute('aria-pressed', String(!chapterMode));
    elements.chapterModeBtn.setAttribute('aria-pressed', String(chapterMode));

    renderError();
    renderSummary(visibleTopics);
    renderTopics(visibleTopics);
    renderRecommendations(visibleTopics);
  }

  function closeDetailDialog(dialog, previousFocus, onKeydown) {
    dialog.remove();
    document.removeEventListener('keydown', onKeydown);
    if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
  }

  function showTopicDetail(topicId, trigger) {
    const topic = topics.find(item => item.topicId === topicId);
    if (!topic) return;

    const stats = getTopicStats(topicId);
    const status = getTopicStatus(stats);
    const chapter = chapters.find(item => item.id === topic.chapterId);
    const studied = isLessonStudied(topic);
    const recommendation = !studied
      ? `Bắt đầu học “${topic.lesson.title}” để ghi nhận tiến độ của bài này.`
      : stats.accuracy !== null && stats.accuracy < 80
        ? `Nên ôn lại “${topic.lesson.title}” rồi luyện tập chủ đề thêm.`
        : `Bạn có thể xem lại “${topic.lesson.title}” hoặc tiếp tục luyện tập chủ đề.`;
    const overlay = document.createElement('div');
    overlay.className = 'mastery-dialog-overlay';
    overlay.innerHTML = `
      <section class="mastery-dialog" role="dialog" aria-modal="true" aria-labelledby="masteryDialogTitle"
        aria-describedby="masteryDialogRecommendation" data-status="${status}">
        <header class="mastery-dialog-header">
          <div>
            <p class="mastery-topic-chapter">${chapter?.title || ''}</p>
            <h2 id="masteryDialogTitle">${topic.lesson.title}</h2>
          </div>
          <button class="btn btn-ghost btn-icon mastery-detail-close" type="button" aria-label="Đóng chi tiết">×</button>
        </header>
        <div class="mastery-detail-grid">
          <div class="mastery-detail-stat"><span>Trạng thái</span><strong>${STATUS_LABELS[status]}</strong></div>
          <div class="mastery-detail-stat"><span>Bài học</span><strong>${studied ? 'Đã hoàn thành' : 'Chưa hoàn thành'}</strong></div>
          <div class="mastery-detail-stat"><span>Câu đã trả lời</span><strong>${stats.answered}</strong></div>
          <div class="mastery-detail-stat"><span>Câu đúng</span><strong>${stats.correct}</strong></div>
          <div class="mastery-detail-stat"><span>Độ chính xác</span><strong>${stats.accuracy === null ? 'Chưa có dữ liệu' : `${stats.accuracy}%`}</strong></div>
          <div class="mastery-detail-stat"><span>Lượt luyện có trả lời</span><strong>${stats.sessions}</strong></div>
        </div>
        <p class="mastery-detail-recommendation" id="masteryDialogRecommendation">${recommendation}</p>
        <div class="mastery-detail-actions">
          <a class="btn btn-secondary" href="${buildStudyUrl(topic)}">Mở bài học</a>
          <a class="btn btn-primary" href="${buildPracticeUrl(topic)}">Luyện tập chủ đề</a>
        </div>
      </section>
    `;
    document.body.appendChild(overlay);

    const dialog = overlay.querySelector('[role="dialog"]');
    const closeButton = overlay.querySelector('.mastery-detail-close');
    const previousFocus = trigger;
    const onKeydown = event => {
      if (event.key === 'Escape') {
        closeDetailDialog(overlay, previousFocus, onKeydown);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = Array.from(dialog.querySelectorAll('a[href], button:not(:disabled)'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    closeButton.addEventListener('click', () => closeDetailDialog(overlay, previousFocus, onKeydown));
    overlay.addEventListener('click', event => {
      if (event.target === overlay) closeDetailDialog(overlay, previousFocus, onKeydown);
    });
    document.addEventListener('keydown', onKeydown);
    closeButton.focus();
  }

  function renderChapterOptions() {
    elements.mapChapterSelect.innerHTML = '<option value="">Chọn chương</option>';
    chapters.forEach(chapter => {
      const option = document.createElement('option');
      option.value = chapter.id;
      option.textContent = chapter.title;
      elements.mapChapterSelect.appendChild(option);
    });
    selectedChapterId = chapters[0]?.id || '';
    elements.mapChapterSelect.value = selectedChapterId;
  }

  function bindEvents() {
    elements.overallModeBtn.addEventListener('click', () => {
      viewMode = 'overall';
      renderView();
    });
    elements.chapterModeBtn.addEventListener('click', () => {
      viewMode = 'chapter';
      renderView();
    });
    elements.mapChapterSelect.addEventListener('change', () => {
      selectedChapterId = elements.mapChapterSelect.value;
      renderView();
    });
    elements.competencyMap.addEventListener('click', event => {
      const button = event.target instanceof Element
        ? event.target.closest('.mastery-topic-card')
        : null;
      if (button) showTopicDetail(button.dataset.topicId, button);
    });
    elements.refreshMapBtn.addEventListener('click', async () => {
      await loadMapData();
      renderView();
    });
  }

  async function init() {
    try {
      if (!window.MS_ChaptersUtils || !window.MS_LessonsUtils) {
        throw new Error('Không tải được danh mục chương và bài học.');
      }

      chapters = window.MS_ChaptersUtils.getPublished();
      topics = chapters.flatMap(chapter =>
        window.MS_LessonsUtils.getByChapter(chapter.id)
          .filter(lesson => lesson.practiceTopic)
          .map(lesson => ({
            topicId: lesson.practiceTopic,
            chapterId: chapter.id,
            lesson
          }))
      );
      renderChapterOptions();
      bindEvents();
      await loadMapData();
      renderView();
    } catch (error) {
      console.error('[CompetencyMap] Không thể khởi tạo bản đồ:', error);
      loadErrorMessage = 'Không thể tải bản đồ năng lực. Hãy tải lại trang hoặc kiểm tra nội dung chương.';
      renderError();
    }

    if (window.Navigation) window.Navigation.updateUserInfo();
  }

  window.MS_CompetencyMap = {
    init,
    refresh: async () => {
      await loadMapData();
      renderView();
    },
    getCompetencies: () => topics,
    getUserData: () => topicStats
  };
})();
