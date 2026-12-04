/* =========================================
   Math Smart - mistakes.js
   Sổ tay lỗi sai - Quản lý và ôn tập lỗi sai
   ========================================= */

const MS_Mistakes = (function() {
  'use strict';

  // State
  let state = {
    mistakes: [],
    filteredMistakes: [],
    currentFilter: {
      chapter: 'all',
      level: 'all',
      status: 'all',
      search: ''
    },
    currentMistake: null,
    sortBy: 'date-desc',
    stats: {
      total: 0,
      unresolved: 0,
      byChapter: {},
      byLevel: {}
    }
  };

  // DOM Elements
  let elements = {};

  // Initialize
  async function init() {
    cacheElements();
    await loadMistakes();
    bindEvents();
    render();
  }

  // Cache DOM
  function cacheElements() {
    elements = {
      statsTotal: document.getElementById('statsTotal'),
      statsUnresolved: document.getElementById('statsUnresolved'),
      statsChapters: document.getElementById('statsChapters'),
      statsThisWeek: document.getElementById('statsThisWeek'),
      filterChapter: document.getElementById('filterChapter'),
      filterLevel: document.getElementById('filterLevel'),
      filterStatus: document.getElementById('filterStatus'),
      searchInput: document.getElementById('searchInput'),
      sortSelect: document.getElementById('sortSelect'),
      mistakesList: document.getElementById('mistakesList'),
      emptyState: document.getElementById('emptyState'),
      loadingOverlay: document.getElementById('loadingOverlay'),
      mistakeModal: document.getElementById('mistakeModal'),
      modalTitle: document.getElementById('modalTitle'),
      modalBody: document.getElementById('modalBody'),
      modalClose: document.getElementById('modalClose'),
      btnMarkResolved: document.getElementById('btnMarkResolved'),
      btnDeleteMistake: document.getElementById('btnDeleteMistake'),
      btnRetryQuestion: document.getElementById('btnRetryQuestion')
    };
  }

  // Load Mistakes
  async function loadMistakes() {
    showLoading(true);
    try {
      if (window.MS_Supabase && window.MS_Auth && window.MS_Auth.isLoggedIn()) {
        state.mistakes = await window.MS_Supabase.getMistakes() || [];
      } else {
        // Demo data
        state.mistakes = getDemoMistakes();
      }
      computeStats();
      applyFilters();
    } catch (error) {
      console.error('Error loading mistakes:', error);
      MS_UI.toast('Không thể tải sổ tay lỗi sai', 'error');
    } finally {
      showLoading(false);
    }
  }

  // Demo Mistakes
  function getDemoMistakes() {
    return [
      {
        id: 'mistake-1',
        chapterId: 'chapter-1',
        level: 2,
        questionId: 'q1-2-3',
        questionContent: 'Đồ thị hàm số $y = x^2 - 4x + 3$ cắt trục hoành tại mấy điểm?',
        userAnswer: 0,
        correctAnswer: 1,
        explanation: 'Đặt $y=0 \\Rightarrow x^2 - 4x + 3 = 0 \\Rightarrow (x-1)(x-3)=0$. Có 2 nghiệm $x=1, x=3$. Parabol cắt trục hoành tại 2 điểm.',
        tags: ['parabol', 'nghiem', 'giao-diem'],
        createdAt: '2025-01-15T10:30:00Z',
        resolved: false,
        reviewedAt: null
      },
      {
        id: 'mistake-2',
        chapterId: 'chapter-1',
        level: 3,
        questionId: 'q1-3-2',
        questionContent: 'Tìm $m$ để parabol $y = x^2 + 2mx + m + 1$ không cắt trục hoành.',
        userAnswer: 2,
        correctAnswer: 1,
        explanation: 'Parabol không cắt trục hoành khi $\\Delta < 0$. $\\Delta = 4m^2 - 4(m+1) = 4m^2 - 4m - 4 < 0 \\Rightarrow m^2 - m - 1 < 0$. Giải bất phương trình bậc 2.',
        tags: ['parabol', 'delta', 'bat-phuong-trinh'],
        createdAt: '2025-01-14T15:45:00Z',
        resolved: true,
        reviewedAt: '2025-01-16T09:00:00Z'
      },
      {
        id: 'mistake-3',
        chapterId: 'chapter-2',
        level: 1,
        questionId: 'q2-1-1',
        questionContent: '$\sin 30^\\circ + \\cos 60^\\circ = ?$',
        userAnswer: 3,
        correctAnswer: 0,
        explanation: '$\sin 30^\\circ = \\frac{1}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$. Tổng = 1.',
        tags: ['luong-giac', 'gia-tri-dac-biet'],
        createdAt: '2025-01-13T08:20:00Z',
        resolved: false,
        reviewedAt: null
      }
    ];
  }

  // Compute Stats
  function computeStats() {
    state.stats.total = state.mistakes.length;
    state.stats.unresolved = state.mistakes.filter(m => !m.resolved).length;
    state.stats.byChapter = {};
    state.stats.byLevel = {};

    state.mistakes.forEach(m => {
      state.stats.byChapter[m.chapterId] = (state.stats.byChapter[m.chapterId] || 0) + 1;
      state.stats.byLevel[m.level] = (state.stats.byLevel[m.level] || 0) + 1;
    });

    // This week
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    state.stats.thisWeek = state.mistakes.filter(m => new Date(m.createdAt) > weekAgo).length;
  }

  // Bind Events
  function bindEvents() {
    // Filters
    if (elements.filterChapter) {
      elements.filterChapter.addEventListener('change', (e) => {
        state.currentFilter.chapter = e.target.value;
        applyFilters();
      });
    }
    if (elements.filterLevel) {
      elements.filterLevel.addEventListener('change', (e) => {
        state.currentFilter.level = e.target.value;
        applyFilters();
      });
    }
    if (elements.filterStatus) {
      elements.filterStatus.addEventListener('change', (e) => {
        state.currentFilter.status = e.target.value;
        applyFilters();
      });
    }
    if (elements.searchInput) {
      elements.searchInput.addEventListener('input', debounce((e) => {
        state.currentFilter.search = e.target.value.toLowerCase();
        applyFilters();
      }, 300));
    }
    if (elements.sortSelect) {
      elements.sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        applyFilters();
      });
    }

    // Modal
    if (elements.modalClose) {
      elements.modalClose.addEventListener('click', closeModal);
    }
    if (elements.mistakeModal) {
      elements.mistakeModal.addEventListener('click', (e) => {
        if (e.target === elements.mistakeModal) closeModal();
      });
    }

    // Modal actions
    if (elements.btnMarkResolved) {
      elements.btnMarkResolved.addEventListener('click', markResolved);
    }
    if (elements.btnDeleteMistake) {
      elements.btnDeleteMistake.addEventListener('click', deleteMistake);
    }
    if (elements.btnRetryQuestion) {
      elements.btnRetryQuestion.addEventListener('click', retryQuestion);
    }

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  // Debounce
  function debounce(fn, delay) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  // Apply Filters
  function applyFilters() {
    let filtered = [...state.mistakes];

    // Chapter filter
    if (state.currentFilter.chapter !== 'all') {
      filtered = filtered.filter(m => m.chapterId === state.currentFilter.chapter);
    }

    // Level filter
    if (state.currentFilter.level !== 'all') {
      filtered = filtered.filter(m => m.level === parseInt(state.currentFilter.level));
    }

    // Status filter
    if (state.currentFilter.status === 'resolved') {
      filtered = filtered.filter(m => m.resolved);
    } else if (state.currentFilter.status === 'unresolved') {
      filtered = filtered.filter(m => !m.resolved);
    }

    // Search
    if (state.currentFilter.search) {
      const search = state.currentFilter.search;
      filtered = filtered.filter(m =>
        m.questionContent.toLowerCase().includes(search) ||
        m.explanation.toLowerCase().includes(search) ||
        m.tags.some(t => t.toLowerCase().includes(search))
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case 'date-desc':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'date-asc':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'chapter':
          return a.chapterId.localeCompare(b.chapterId);
        case 'level':
          return a.level - b.level;
        default:
          return 0;
      }
    });

    state.filteredMistakes = filtered;
    renderMistakesList();
    updateStats();
  }

  // Render
  function render() {
    renderFilterOptions();
    applyFilters();
  }

  // Render Filter Options
  function renderFilterOptions() {
    if (!elements.filterChapter || !window.MS_Chapters) return;

    const chapters = window.MS_Chapters.getAll();
    elements.filterChapter.innerHTML = `
      <option value="all">Tất cả chương</option>
      ${chapters.map(c => `<option value="${c.id}">Chương ${c.number}: ${c.title}</option>`).join('')}
    `;
  }

  // Update Stats
  function updateStats() {
    if (elements.statsTotal) elements.statsTotal.textContent = state.stats.total;
    if (elements.statsUnresolved) elements.statsUnresolved.textContent = state.stats.unresolved;
    if (elements.statsChapters) elements.statsChapters.textContent = Object.keys(state.stats.byChapter).length;
    if (elements.statsThisWeek) elements.statsThisWeek.textContent = state.stats.thisWeek;
  }

  // Render Mistakes List
  function renderMistakesList() {
    if (!elements.mistakesList || !elements.emptyState) return;

    if (state.filteredMistakes.length === 0) {
      elements.mistakesList.style.display = 'none';
      elements.emptyState.style.display = 'block';
      return;
    }

    elements.mistakesList.style.display = 'grid';
    elements.emptyState.style.display = 'none';

    elements.mistakesList.innerHTML = state.filteredMistakes.map(mistake => `
      <article class="mistake-card ${mistake.resolved ? 'resolved' : ''}" data-mistake-id="${mistake.id}">
        <div class="mistake-header">
          <div class="mistake-meta">
            <span class="mistake-chapter badge badge-primary">Chương ${getChapterNumber(mistake.chapterId)}</span>
            <span class="mistake-level badge badge-warning">Cấp độ ${mistake.level}</span>
            <span class="mistake-status ${mistake.resolved ? 'resolved' : 'unresolved'}">
              ${mistake.resolved ? 'Đã ôn' : 'Chưa ôn'}
            </span>
          </div>
          <time class="mistake-date" datetime="${mistake.createdAt}">${MS_Utils.formatDate(mistake.createdAt)}</time>
        </div>
        <div class="mistake-question">${mistake.questionContent}</div>
        <div class="mistake-answer-comparison">
          <div class="answer-row user">
            <span class="answer-label">Bạn chọn:</span>
            <span class="answer-value incorrect">${mistake.userAnswer >= 0 ? String.fromCharCode(65 + mistake.userAnswer) : 'Hết giờ'}</span>
          </div>
          <div class="answer-row correct">
            <span class="answer-label">Đáp án:</span>
            <span class="answer-value correct">${String.fromCharCode(65 + mistake.correctAnswer)}</span>
          </div>
        </div>
        <div class="mistake-tags">
          ${mistake.tags.map(tag => `<span class="mistake-tag">${tag}</span>`).join('')}
        </div>
        <div class="mistake-actions">
          <button class="btn btn-sm btn-ghost btn-view" data-action="view">Xem chi tiết</button>
          ${!mistake.resolved ? `<button class="btn btn-sm btn-primary btn-resolve" data-action="resolve">Đánh dấu đã ôn</button>` : ''}
        </div>
      </article>
    `).join('');

    // Bind card actions
    elements.mistakesList.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const card = e.target.closest('.mistake-card');
        const mistakeId = card.dataset.mistakeId;
        const action = e.target.dataset.action;

        if (action === 'view') {
          openModal(mistakeId);
        } else if (action === 'resolve') {
          markMistakeResolved(mistakeId);
        }
      });
    });

    // Render math
    if (window.renderMathInElement) {
      window.renderMathInElement(elements.mistakesList, {
        delimiters: [{ left: '$', right: '$', display: false }]
      });
    }
  }

  // Open Modal
  function openModal(mistakeId) {
    const mistake = state.mistakes.find(m => m.id === mistakeId);
    if (!mistake) return;

    state.currentMistake = mistake;

    if (elements.modalTitle) {
      elements.modalTitle.textContent = `Lỗi sai - Chương ${getChapterNumber(mistake.chapterId)}, Cấp độ ${mistake.level}`;
    }

    if (elements.modalBody) {
      elements.modalBody.innerHTML = `
        <div class="modal-section">
          <h4>Câu hỏi</h4>
          <div class="modal-question">${mistake.questionContent}</div>
        </div>
        <div class="modal-section">
          <h4>So sánh đáp án</h4>
          <div class="answer-comparison">
            <div class="answer-box user">
              <div class="answer-box-title">Câu trả lời của bạn</div>
              <div class="answer-box-content ${mistake.userAnswer === mistake.correctAnswer ? 'correct' : 'incorrect'}">
                ${mistake.userAnswer >= 0 ?
                  `${String.fromCharCode(65 + mistake.userAnswer)}. ${mistake.questionOptions?.[mistake.userAnswer] || ''}` :
                  'Hết giờ làm bài'}
              </div>
            </div>
            <div class="answer-box correct">
              <div class="answer-box-title">Đáp án đúng</div>
              <div class="answer-box-content correct">
                ${String.fromCharCode(65 + mistake.correctAnswer)}. ${mistake.questionOptions?.[mistake.correctAnswer] || ''}
              </div>
            </div>
          </div>
        </div>
        <div class="modal-section">
          <h4>Giải thích</h4>
          <div class="modal-explanation">${mistake.explanation}</div>
        </div>
        <div class="modal-section">
          <h4>Thẻ tag</h4>
          <div class="mistake-tags">
            ${mistake.tags.map(tag => `<span class="mistake-tag">${tag}</span>`).join('')}
          </div>
        </div>
        <div class="modal-section">
          <h4>Thời gian</h4>
          <p>Tạo lỗi: ${MS_Utils.formatDateTime(mistake.createdAt)}</p>
          ${mistake.resolved ? `<p>Đã ôn: ${MS_Utils.formatDateTime(mistake.reviewedAt)}</p>` : ''}
        </div>
      `;

      if (window.renderMathInElement) {
        window.renderMathInElement(elements.modalBody, {
          delimiters: [{ left: '$', right: '$', display: false }]
        });
      }
    }

    // Update buttons
    if (elements.btnMarkResolved) {
      elements.btnMarkResolved.textContent = mistake.resolved ? 'Đã ôn' : 'Đánh dấu đã ôn';
      elements.btnMarkResolved.disabled = mistake.resolved;
    }
    if (elements.btnDeleteMistake) {
      elements.btnDeleteMistake.style.display = mistake.resolved ? 'inline-flex' : 'none';
    }

    if (elements.mistakeModal) {
      elements.mistakeModal.classList.remove('hidden');
      elements.mistakeModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      elements.modalClose?.focus();
    }
  }

  // Close Modal
  function closeModal() {
    state.currentMistake = null;
    if (elements.mistakeModal) {
      elements.mistakeModal.classList.add('hidden');
      elements.mistakeModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  // Mark Resolved
  async function markResolved() {
    if (!state.currentMistake) return;
    await markMistakeResolved(state.currentMistake.id);
    closeModal();
  }

  async function markMistakeResolved(mistakeId) {
    const mistake = state.mistakes.find(m => m.id === mistakeId);
    if (!mistake || mistake.resolved) return;

    mistake.resolved = true;
    mistake.reviewedAt = new Date().toISOString();

    if (window.MS_Supabase && window.MS_Auth && window.MS_Auth.isLoggedIn()) {
      try {
        await window.MS_Supabase.updateMistake(mistakeId, { resolved: true, reviewedAt: mistake.reviewedAt });
      } catch (error) {
        console.error('Error updating mistake:', error);
        MS_UI.toast('Không thể cập nhật', 'error');
        return;
      }
    }

    computeStats();
    applyFilters();
    MS_UI.toast('Đã đánh dấu ôn tập!', 'success');
  }

  // Delete Mistake
  async function deleteMistake() {
    if (!state.currentMistake) return;

    if (!confirm('Bạn có chắc muốn xóa lỗi sai này?')) return;

    const mistakeId = state.currentMistake.id;

    if (window.MS_Supabase && window.MS_Auth && window.MS_Auth.isLoggedIn()) {
      try {
        await window.MS_Supabase.deleteMistake(mistakeId);
      } catch (error) {
        console.error('Error deleting mistake:', error);
        MS_UI.toast('Không thể xóa', 'error');
        return;
      }
    }

    state.mistakes = state.mistakes.filter(m => m.id !== mistakeId);
    computeStats();
    applyFilters();
    closeModal();
    MS_UI.toast('Đã xóa lỗi sai', 'success');
  }

  // Retry Question
  function retryQuestion() {
    if (!state.currentMistake) return;
    closeModal();
    window.location.href = `lam-bai.html#chapter=${state.currentMistake.chapterId}&level=${state.currentMistake.level}`;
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
    if (elements.mistakesList) {
      elements.mistakesList.style.display = show ? 'none' : 'grid';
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
  if (document.getElementById('mistakesList')) {
    MS_Mistakes.init();
  }
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_Mistakes;
}