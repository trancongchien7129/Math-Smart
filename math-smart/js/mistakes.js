/**
 * Math Smart - mistakes.js
 * Mistake Notebook page logic - List, Filter, Detail, and learning insights
 */

(function() {
  'use strict';

  // =========================================
  // STATE
  // =========================================
  let mistakes = [];
  let filteredMistakes = [];
  let loadErrorMessage = '';
  let loginRequired = false;

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    filterChapter: document.getElementById('filterChapter'),
    filterStatus: document.getElementById('filterStatus'),
    filterDifficulty: document.getElementById('filterDifficulty'),
    searchMistakes: document.getElementById('searchMistakes'),

    statTotalMistakes: document.getElementById('statTotalMistakes'),
    statUnresolved: document.getElementById('statUnresolved'),
    statResolved: document.getElementById('statResolved'),
    statMasteryRate: document.getElementById('statMasteryRate'),
    topicInsights: document.getElementById('mistakeTopicInsights'),
    repeatInsights: document.getElementById('mistakeRepeatInsights'),

    mistakesList: document.getElementById('mistakesList'),
    emptyMistakes: document.getElementById('emptyMistakes'),
    mistakesError: document.getElementById('mistakesError'),
    mistakesCount: document.getElementById('mistakesCount'),

    // Modal
    mistakeModal: document.getElementById('mistakeModal'),
    modalMistakeBody: document.getElementById('modalMistakeBody'),
    closeMistakeModal: document.getElementById('closeMistakeModal'),
    closeMistakeModalBtn: document.getElementById('closeMistakeModalBtn'),
    exportMistakesBtn: document.getElementById('exportMistakesBtn')
  };

  // =========================================
  // ICONS
  // =========================================
  const ICONS = {
    'alert-triangle': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    'check': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
    'clock': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    'book-open': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    'target': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    'download': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
  };

  // =========================================
  // UTILITIES
  // =========================================
  function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / 86400000);
    if (days === 0) return 'Hôm nay';
    if (days === 1) return 'Hôm qua';
    if (days < 7) return `${days} ngày trước`;
    return date.toLocaleDateString('vi-VN');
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

  function getIcon(name) {
    return ICONS[name] || '';
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);
  }

  function getTopicTitle(topicId) {
    if (!topicId) return 'Chưa phân loại';
    const lesson = (window.MS_LessonsUtils?.getAll() || [])
      .find(item => item.practiceTopic === topicId);
    return lesson?.title || topicId;
  }

  function formatAnswer(answer, options = []) {
    if (typeof answer === 'number' && options[answer] !== undefined) {
      return escapeHtml(options[answer]);
    }
    return answer === null || answer === undefined || answer === ''
      ? 'Không trả lời'
      : escapeHtml(answer);
  }

  function showModal() {
    elements.mistakeModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function hideModal() {
    elements.mistakeModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // =========================================
  // DATA LOADING
  // =========================================
  async function loadMistakes() {
    loadErrorMessage = '';
    loginRequired = false;
    const client = window.MS_Supabase?.getClient();
    if (!client) {
      loadErrorMessage = 'Dịch vụ lưu trữ chưa sẵn sàng. Hãy tải lại trang hoặc thử lại sau.';
      mistakes = [];
      return;
    }

    const { data: { session }, error: sessionError } = await client.auth.getSession();
    if (sessionError) throw sessionError;
    if (!session?.user) {
      loginRequired = true;
      loadErrorMessage = 'Đăng nhập để lưu và xem sổ tay lỗi sai của bạn.';
      mistakes = [];
      return;
    }

    loginRequired = false;
    const { data, error } = await window.MS_Supabase.getMistakes(session.user.id, { limit: 500 });
    if (error) throw error;

    mistakes = (data || []).map(m => ({
      id: m.id,
      chapterId: m.chapter_id,
      levelId: m.level,
      questionId: m.question_id,
      question: m.question_content,
      topic: m.topic || '',
      userAnswer: m.user_answer,
      correctAnswer: m.correct_answer,
      options: m.options || [],
      explanation: m.explanation,
      tags: m.tags || [],
      difficulty: m.difficulty || 'medium',
      errorCount: Number(m.error_count) || 1,
      date: m.created_at,
      lastWrongAt: m.last_wrong_at || m.created_at,
      status: m.resolved ? 'resolved' : 'unresolved',
      lastReviewed: m.reviewed_at || null
    }));

    // Sort by date desc
    mistakes.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Populate chapter filter
    populateChapterFilter();
  }

  function populateChapterFilter() {
    if (!elements.filterChapter) return;

    const chapters = window.MS_ChaptersUtils.getPublished();
    const usedChapters = [...new Set(mistakes.map(m => m.chapterId))];

    elements.filterChapter.innerHTML = '<option value="">Tất cả chương</option>';
    usedChapters.forEach(chapterId => {
      const chapter = window.MS_ChaptersUtils.getById(chapterId);
      if (chapter) {
        const opt = document.createElement('option');
        opt.value = chapterId;
        opt.textContent = chapter.title;
        elements.filterChapter.appendChild(opt);
      }
    });
  }

  // =========================================
  // FILTERING
  // =========================================
  function applyFilters() {
    const chapter = elements.filterChapter?.value || '';
    const status = elements.filterStatus?.value || '';
    const difficulty = elements.filterDifficulty?.value || '';
    const search = elements.searchMistakes?.value?.toLowerCase() || '';

    filteredMistakes = mistakes.filter(m => {
      if (chapter && m.chapterId !== chapter) return false;
      if (status && m.status !== status) return false;
      if (difficulty && m.difficulty !== difficulty) return false;
      if (search) {
        const text = (m.question + ' ' + getTopicTitle(m.topic) + ' ' + (m.explanation || '')).toLowerCase();
        if (!text.includes(search)) return false;
      }
      return true;
    });

    renderMistakes();
    renderStats();
  }

  // =========================================
  // RENDER
  // =========================================
  function renderStats() {
    const total = mistakes.length;
    const unresolved = mistakes.filter(m => m.status === 'unresolved').length;
    const resolved = mistakes.filter(m => m.status === 'resolved').length;
    const masteryRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    if (elements.statTotalMistakes) elements.statTotalMistakes.textContent = total;
    if (elements.statUnresolved) elements.statUnresolved.textContent = unresolved;
    if (elements.statResolved) elements.statResolved.textContent = resolved;
    if (elements.statMasteryRate) elements.statMasteryRate.textContent = `${masteryRate}%`;
    renderInsights();
  }

  function renderInsights() {
    const topicCounts = new Map();
    mistakes.forEach(mistake => {
      const topic = mistake.topic || 'unclassified';
      topicCounts.set(topic, (topicCounts.get(topic) || 0) + mistake.errorCount);
    });

    const topics = [...topicCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (elements.topicInsights) {
      elements.topicInsights.innerHTML = topics.length
        ? topics.map(([topic, count]) => `
            <div class="mistake-insight-row">
              <span>${escapeHtml(getTopicTitle(topic === 'unclassified' ? '' : topic))}</span>
              <strong>${count} lượt sai</strong>
            </div>
          `).join('')
        : '<p class="text-muted">Chưa có lỗi sai để phân tích.</p>';
    }

    const repeated = mistakes
      .filter(mistake => mistake.errorCount > 1)
      .sort((a, b) => b.errorCount - a.errorCount)
      .slice(0, 5);
    if (elements.repeatInsights) {
      elements.repeatInsights.innerHTML = repeated.length
        ? repeated.map(mistake => `
            <div class="mistake-insight-row">
              <span>${escapeHtml(mistake.question)}</span>
              <strong>Sai ${mistake.errorCount} lần</strong>
            </div>
          `).join('')
        : '<p class="text-muted">Chưa có câu nào bị sai lặp lại.</p>';
      renderMath(elements.repeatInsights);
    }
  }

  function renderMistakes() {
    if (!elements.mistakesList || !elements.emptyMistakes || !elements.mistakesCount) return;

    if (filteredMistakes.length === 0) {
      elements.mistakesList.innerHTML = '';
      if (loadErrorMessage && mistakes.length === 0) {
        const message = elements.mistakesError?.querySelector('div p:last-child');
        const title = elements.mistakesError?.querySelector('.error-state-title');
        if (title) title.textContent = loginRequired ? 'Đăng nhập để xem sổ tay lỗi' : 'Không tải được sổ tay lỗi sai';
        if (message) message.textContent = loadErrorMessage;
        elements.mistakesError?.classList.remove('hidden');
        elements.emptyMistakes.classList.add('hidden');
        elements.mistakesCount.textContent = 'Chưa thể tải dữ liệu';
        return;
      }
      elements.mistakesError?.classList.add('hidden');
      elements.emptyMistakes.classList.remove('hidden');
      const emptyTitle = elements.emptyMistakes.querySelector('.empty-state-title');
      const emptyMessage = elements.emptyMistakes.querySelector('.empty-state-message');
      if (emptyTitle) emptyTitle.textContent = mistakes.length ? 'Không tìm thấy lỗi sai phù hợp' : 'Chưa có lỗi sai nào';
      if (emptyMessage) emptyMessage.textContent = mistakes.length
        ? 'Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm.'
        : 'Tuyệt vời! Hãy tiếp tục luyện tập để duy trì thành tích này.';
      elements.mistakesCount.textContent = '0 lỗi sai';
      return;
    }

    elements.emptyMistakes.classList.add('hidden');
    if (loadErrorMessage) {
      const message = elements.mistakesError?.querySelector('div p:last-child');
      const title = elements.mistakesError?.querySelector('.error-state-title');
      if (title) title.textContent = 'Dữ liệu có thể chưa được đồng bộ đầy đủ';
      if (message) message.textContent = loadErrorMessage;
      elements.mistakesError?.classList.remove('hidden');
    } else {
      elements.mistakesError?.classList.add('hidden');
    }
    elements.mistakesCount.textContent = `${filteredMistakes.length} lỗi sai`;

    elements.mistakesList.innerHTML = filteredMistakes.map(mistake => {
      const chapter = window.MS_ChaptersUtils.getById(mistake.chapterId);
      const options = Array.isArray(mistake.options) ? mistake.options : [];
      const statusLabels = {
        unresolved: { label: 'Chưa khắc phục', class: 'danger' },
        resolved: { label: 'Đã khắc phục', class: 'success' },
        reviewing: { label: 'Đang ôn tập', class: 'accent' }
      };
      const statusInfo = statusLabels[mistake.status] || statusLabels.unresolved;

      return `
        <article class="mistake-card" data-id="${escapeHtml(mistake.id)}">
          <div class="mistake-header">
            <div class="mistake-question">${escapeHtml(mistake.question)}</div>
            <div class="mistake-meta">
              <span class="mistake-tag chapter">${escapeHtml(chapter?.title || 'Chương')}</span>
              <span class="mistake-tag difficulty-${escapeHtml(mistake.difficulty)}">${escapeHtml(getDifficultyLabel(mistake.difficulty))}</span>
              <span class="mistake-tag">${escapeHtml(getTopicTitle(mistake.topic))}</span>
              ${mistake.errorCount > 1 ? `<span class="mistake-tag">${mistake.errorCount} lần sai</span>` : ''}
              <span class="badge badge-${statusInfo.class}">${statusInfo.label}</span>
            </div>
          </div>

          <div class="mistake-answers">
            <div class="mistake-answer user">
              <div class="mistake-answer-label">Đáp án của bạn</div>
              <div class="mistake-answer-content">${formatAnswer(mistake.userAnswer, options)}</div>
            </div>
            <div class="mistake-answer correct">
              <div class="mistake-answer-label">Đáp án đúng</div>
              <div class="mistake-answer-content">${formatAnswer(mistake.correctAnswer, options)}</div>
            </div>
          </div>

          <div class="mistake-explanation">
            <strong>Giải thích:</strong> ${escapeHtml(mistake.explanation || 'Không có giải thích')}
          </div>

          <div class="mistake-actions">
            <button class="btn btn-outline-primary btn-sm" data-action="review" data-id="${mistake.id}">
              ${getIcon('book-open')} Ôn tập lại
            </button>
            <button class="btn btn-secondary btn-sm" data-action="detail" data-id="${mistake.id}">
              ${getIcon('alert-triangle')} Chi tiết
            </button>
          </div>
        </article>
      `;
    }).join('');

    renderMath(elements.mistakesList);

    // Bind events
    elements.mistakesList.querySelectorAll('[data-action="review"]').forEach(btn => {
      btn.addEventListener('click', () => reviewMistake(btn.dataset.id));
    });
    elements.mistakesList.querySelectorAll('[data-action="detail"]').forEach(btn => {
      btn.addEventListener('click', () => showMistakeDetail(btn.dataset.id));
    });
  }

  function getDifficultyLabel(diff) {
    const labels = { easy: 'Dễ', medium: 'Trung bình', hard: 'Khó' };
    return labels[diff] || diff;
  }

  // =========================================
  // ACTIONS
  // =========================================
  function reviewMistake(mistakeId) {
    const mistake = mistakes.find(m => m.id === mistakeId);
    if (!mistake) return;

    window.MS_Supabase?.recordLearningActivity?.();
    // Navigate to learning page for this topic
    window.location.href = `hoc-toan.html?chapter=${mistake.chapterId}`;
  }

  function showMistakeDetail(mistakeId) {
    const mistake = mistakes.find(m => m.id === mistakeId);
    if (!mistake) return;

    window.MS_Supabase?.recordLearningActivity?.();
    const chapter = window.MS_ChaptersUtils.getById(mistake.chapterId);
    const options = Array.isArray(mistake.options) ? mistake.options : [];
    const statusLabels = {
      unresolved: { label: 'Chưa khắc phục', class: 'danger' },
      resolved: { label: 'Đã khắc phục', class: 'success' },
      reviewing: { label: 'Đang ôn tập', class: 'accent' }
    };
    const statusInfo = statusLabels[mistake.status] || statusLabels.unresolved;

    elements.modalMistakeBody.innerHTML = `
      <div class="mistake-detail">
        <div class="mistake-detail-header">
          <span class="badge badge-${statusInfo.class}">${statusInfo.label}</span>
          <span class="badge badge-neutral">${chapter?.title || ''}</span>
        </div>

        <div class="mistake-detail-question">
          <strong>Câu hỏi:</strong>
          <div>${escapeHtml(mistake.question)}</div>
        </div>

        <div class="mistake-detail-answers">
          <div class="mistake-answer user">
            <div class="mistake-answer-label">Đáp án của bạn</div>
            <div class="mistake-answer-content">${formatAnswer(mistake.userAnswer, options)}</div>
          </div>
          <div class="mistake-answer correct">
            <div class="mistake-answer-label">Đáp án đúng</div>
            <div class="mistake-answer-content">${formatAnswer(mistake.correctAnswer, options)}</div>
          </div>
        </div>

        <div class="mistake-detail-explanation">
          <strong>Giải thích chi tiết:</strong>
          <div>${escapeHtml(mistake.explanation || 'Không có giải thích')}</div>
        </div>

        <div class="mistake-detail-meta">
          <div class="meta-item">
            ${getIcon('clock')}
            <span>Lần sai gần nhất: ${formatDate(mistake.lastWrongAt || mistake.date)}</span>
          </div>
          <div class="meta-item">
            ${getIcon('target')}
            <span>Cấp độ: ${escapeHtml(mistake.levelId)}</span>
          </div>
          <div class="meta-item">
            ${getIcon('book-open')}
            <span>Số lần sai: ${mistake.errorCount}</span>
          </div>
          ${mistake.lastReviewed ? `
            <div class="meta-item">
              ${getIcon('check')}
              <span>Lần ôn tập cuối: ${formatDate(mistake.lastReviewed)}</span>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    renderMath(elements.modalMistakeBody);
    showModal();
  }

  function exportMistakes() {
    if (mistakes.length === 0) {
      showToast('Không có dữ liệu để xuất', 'warning');
      return;
    }

    // Create simple text export
    let content = 'SỔ TAY LỖI SAI - MATH SMART\n';
    content += 'Xuất ngày: ' + new Date().toLocaleDateString('vi-VN') + '\n\n';

    mistakes.forEach((m, i) => {
      const chapter = window.MS_ChaptersUtils.getById(m.chapterId);
      content += `${i + 1}. [${chapter?.title || 'Chương'}] ${m.question}\n`;
      content += `   Đáp án của bạn: ${formatAnswer(m.userAnswer, m.options)}\n`;
      content += `   Đáp án đúng: ${formatAnswer(m.correctAnswer, m.options)}\n`;
      content += `   Số lần sai: ${m.errorCount}\n`;
      content += `   Giải thích: ${m.explanation}\n`;
      content += `   Trạng thái: ${m.status}\n\n`;
    });

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `so-tay-loi-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    showToast('Đã xuất file sổ tay lỗi sai', 'success');
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[Mistakes] Initializing...');

    try {
      await loadMistakes();
    } catch (error) {
      loadErrorMessage = 'Không thể tải dữ liệu sổ tay lỗi sai. Hãy thử tải lại trang.';
      console.error('[Mistakes] Failed to load mistake data:', error);
    }

    // Apply initial filters
    filteredMistakes = [...mistakes];

    renderStats();
    renderMistakes();

    // Bind events
    [elements.filterChapter, elements.filterStatus, elements.filterDifficulty].forEach(el => {
      if (el) el.addEventListener('change', applyFilters);
    });

    if (elements.searchMistakes) {
      let debounceTimer;
      elements.searchMistakes.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(applyFilters, 300);
      });
    }

    if (elements.closeMistakeModal) elements.closeMistakeModal.addEventListener('click', hideModal);
    if (elements.closeMistakeModalBtn) elements.closeMistakeModalBtn.addEventListener('click', hideModal);
    if (elements.mistakeModal) elements.mistakeModal.addEventListener('click', (e) => { if (e.target === elements.mistakeModal) hideModal(); });

    if (elements.exportMistakesBtn) elements.exportMistakesBtn.addEventListener('click', exportMistakes);

    // Keyboard: Escape to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !elements.mistakeModal.classList.contains('hidden')) {
        hideModal();
      }
    });

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    console.log('[Mistakes] Initialized');
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_Mistakes = {
    init,
    addMistake: (mistake) => {
      mistakes.unshift(mistake);
      applyFilters();
    },
    getMistakes: () => mistakes,
    refresh: () => {
      loadMistakes().then(() => {
        applyFilters();
      }).catch(error => {
        loadErrorMessage = 'Không thể tải dữ liệu sổ tay lỗi sai. Hãy thử lại sau.';
        console.error('[Mistakes] Refresh failed:', error);
        applyFilters();
      });
    }
  };

})();