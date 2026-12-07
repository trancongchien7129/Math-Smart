/**
 * Math Smart - mistakes.js
 * Mistake Notebook page logic - List, Filter, Detail, Mark Resolved (Supabase RPC)
 */

(function() {
  'use strict';

  // =========================================
  // STATE
  // =========================================
  let mistakes = [];
  let filteredMistakes = [];
  let loadErrorMessage = '';
  let currentMistake = null;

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

    mistakesList: document.getElementById('mistakesList'),
    emptyMistakes: document.getElementById('emptyMistakes'),
    mistakesError: document.getElementById('mistakesError'),
    mistakesCount: document.getElementById('mistakesCount'),

    // Modal
    mistakeModal: document.getElementById('mistakeModal'),
    modalMistakeBody: document.getElementById('modalMistakeBody'),
    closeMistakeModal: document.getElementById('closeMistakeModal'),
    closeMistakeModalBtn: document.getElementById('closeMistakeModalBtn'),
    markResolvedBtn: document.getElementById('markResolvedBtn'),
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
    // Get current user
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

    // Fetch from Supabase via RPC
    if (window.MS_Supabase?.isConfigured && userId) {
      try {
        const { data, error } = await window.MS_Supabase.getMistakes(userId, null, null, null, 100);

        if (data && !error) {
          mistakes = data.map(m => ({
            id: m.id,
            chapterId: m.chapter_id,
            levelId: m.level,
            questionId: m.question_id,
            question: m.question_content,
            userAnswer: m.user_answer,
            correctAnswer: m.correct_answer,
            explanation: m.explanation,
            tags: m.tags || [],
            difficulty: m.difficulty || 'medium',
            date: m.created_at,
            status: m.resolved ? 'resolved' : 'unresolved',
            reviewCount: m.resolved ? 1 : 0,
            lastReviewed: m.reviewed_at || null
          }));
        } else {
          if (error) {
            loadErrorMessage = 'Không thể đồng bộ dữ liệu mới. Đang hiển thị dữ liệu đã lưu trên thiết bị.';
            console.error('[Mistakes] Supabase fetch failed:', error);
          }
          // Fallback to local data
          loadMistakesFromLocal();
        }
      } catch (error) {
        loadErrorMessage = 'Không thể đồng bộ dữ liệu mới. Đang hiển thị dữ liệu đã lưu trên thiết bị.';
        console.error('[Mistakes] Supabase fetch failed:', error);
        loadMistakesFromLocal();
      }
    } else {
      loadMistakesFromLocal();
    }

    // Sort by date desc
    mistakes.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Populate chapter filter
    populateChapterFilter();
  }

  function loadMistakesFromLocal() {
    // Load from localStorage (quiz history)
    let history = [];
    try {
      const stored = localStorage.getItem('ms_quiz_history');
      if (stored) history = JSON.parse(stored);
    } catch (error) {
      loadErrorMessage = 'Không thể đọc sổ tay lỗi sai đã lưu trên thiết bị.';
      console.error('[Mistakes] Local history could not be read:', error);
    }

    // Convert wrong answers to mistakes
    mistakes = [];
    history.forEach(attempt => {
      if (!attempt.answers) return;
      attempt.answers.forEach((answer, index) => {
        const question = attempt.questions?.[index];
        if (!question) return;

        const isCorrect = answer === question.answer;
        if (isCorrect) return; // Only store mistakes

        // Check if already exists
        const existing = mistakes.find(m => m.questionId === question.id && m.attemptId === attempt.id);
        if (existing) return;

        mistakes.push({
          id: `mistake_${attempt.id}_${index}`,
          attemptId: attempt.id,
          questionId: question.id,
          chapterId: attempt.chapterId,
          levelId: attempt.levelId,
          question: question.question,
          userAnswer: answer,
          correctAnswer: question.answer,
          options: question.shuffledOptions || question.options,
          explanation: question.explanation,
          type: question.type || 'multiple-choice',
          topic: question.topic,
          difficulty: question.difficulty || 'medium',
          date: attempt.date,
          status: 'unresolved',
          reviewCount: 0,
          lastReviewed: null
        });
      });
    });

    // Load saved mistake status
    try {
      const stored = localStorage.getItem('ms_mistake_status');
      if (stored) {
        const statusMap = JSON.parse(stored);
        mistakes.forEach(m => {
          if (statusMap[m.id]) {
            m.status = statusMap[m.id].status;
            m.reviewCount = statusMap[m.id].reviewCount || 0;
            m.lastReviewed = statusMap[m.id].lastReviewed || null;
            m.notes = statusMap[m.id].notes || '';
          }
        });
      }
    } catch (e) {}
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
        const text = (m.question + ' ' + (m.topic || '') + ' ' + (m.explanation || '')).toLowerCase();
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
  }

  function renderMistakes() {
    if (!elements.mistakesList || !elements.emptyMistakes || !elements.mistakesCount) return;

    if (filteredMistakes.length === 0) {
      elements.mistakesList.innerHTML = '';
      if (loadErrorMessage && mistakes.length === 0) {
        const message = elements.mistakesError?.querySelector('div p:last-child');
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
      if (message) message.textContent = loadErrorMessage;
      elements.mistakesError?.classList.remove('hidden');
    } else {
      elements.mistakesError?.classList.add('hidden');
    }
    elements.mistakesCount.textContent = `${filteredMistakes.length} lỗi sai`;

    elements.mistakesList.innerHTML = filteredMistakes.map(mistake => {
      const chapter = window.MS_ChaptersUtils.getById(mistake.chapterId);
      const statusLabels = {
        unresolved: { label: 'Chưa khắc phục', class: 'danger' },
        resolved: { label: 'Đã khắc phục', class: 'success' },
        reviewing: { label: 'Đang ôn tập', class: 'accent' }
      };
      const statusInfo = statusLabels[mistake.status] || statusLabels.unresolved;

      return `
        <article class="mistake-card" data-id="${mistake.id}">
          <div class="mistake-header">
            <div class="mistake-question">${mistake.question}</div>
            <div class="mistake-meta">
              <span class="mistake-tag chapter">${chapter?.title || 'Chương'}</span>
              <span class="mistake-tag difficulty-${mistake.difficulty}">${getDifficultyLabel(mistake.difficulty)}</span>
              <span class="mistake-tag">${mistake.topic || 'Chung'}</span>
              <span class="badge badge-${statusInfo.class}">${statusInfo.label}</span>
            </div>
          </div>

          <div class="mistake-answers">
            <div class="mistake-answer user">
              <div class="mistake-answer-label">Đáp án của bạn</div>
              <div class="mistake-answer-content">${mistake.options?.[mistake.userAnswer] || mistake.userAnswer || 'Không trả lời'}</div>
            </div>
            <div class="mistake-answer correct">
              <div class="mistake-answer-label">Đáp án đúng</div>
              <div class="mistake-answer-content">${mistake.options?.[mistake.correctAnswer] || mistake.correctAnswer}</div>
            </div>
          </div>

          <div class="mistake-explanation">
            <strong>Giải thích:</strong> ${mistake.explanation || 'Không có giải thích'}
          </div>

          <div class="mistake-actions">
            <button class="btn btn-outline-primary btn-sm" data-action="review" data-id="${mistake.id}">
              ${getIcon('book-open')} Ôn tập lại
            </button>
            <button class="btn btn-${mistake.status === 'resolved' ? 'outline-primary' : 'primary'} btn-sm" data-action="resolve" data-id="${mistake.id}">
              ${mistake.status === 'resolved' ? getIcon('check') + ' Đã khắc phục' : getIcon('target') + ' Đánh dấu khắc phục'}
            </button>
            <button class="btn btn-secondary btn-sm" data-action="detail" data-id="${mistake.id}">
              ${getIcon('alert-triangle')} Chi tiết
            </button>
          </div>
        </article>
      `;
    }).join('');

    // Bind events
    elements.mistakesList.querySelectorAll('[data-action="review"]').forEach(btn => {
      btn.addEventListener('click', () => reviewMistake(btn.dataset.id));
    });
    elements.mistakesList.querySelectorAll('[data-action="resolve"]').forEach(btn => {
      btn.addEventListener('click', () => toggleResolved(btn.dataset.id));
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

    // Navigate to learning page for this topic
    window.location.href = `hoc-toan.html?chapter=${mistake.chapterId}`;
  }

  async function toggleResolved(mistakeId) {
    const mistake = mistakes.find(m => m.id === mistakeId);
    if (!mistake) return;

    const newStatus = mistake.status === 'resolved' ? 'unresolved' : 'resolved';

    // Optimistic update
    mistake.status = newStatus;
    mistake.reviewCount = (mistake.reviewCount || 0) + 1;
    mistake.lastReviewed = new Date().toISOString();

    applyFilters();
    renderMistakes();

    showToast(newStatus === 'resolved' ? 'Đã đánh dấu khắc phục!' : 'Đã bỏ đánh dấu khắc phục', 'success');

    // Sync to Supabase via RPC
    if (window.MS_Supabase?.isConfigured) {
      try {
        if (newStatus === 'resolved') {
          await window.MS_Supabase.fixMistake(mistakeId);
        } else {
          // For un-resolving, we'd need a separate RPC or direct update
          const { error } = await window.MS_Supabase.getClient()
            .from('mistakes')
            .update({ resolved: false, reviewed_at: null })
            .eq('id', mistakeId);
          if (error) console.error('[Mistakes] Unresolve error:', error);
        }
      } catch (e) {
        console.error('[Mistakes] Sync error:', e);
      }
    } else {
      // Save to localStorage
      saveMistakeStatus();
    }
  }

  function showMistakeDetail(mistakeId) {
    const mistake = mistakes.find(m => m.id === mistakeId);
    if (!mistake) return;

    currentMistake = mistake;
    const chapter = window.MS_ChaptersUtils.getById(mistake.chapterId);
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
          <div>${mistake.question}</div>
        </div>

        <div class="mistake-detail-answers">
          <div class="mistake-answer user">
            <div class="mistake-answer-label">Đáp án của bạn</div>
            <div class="mistake-answer-content">${mistake.options?.[mistake.userAnswer] || mistake.userAnswer || 'Không trả lời'}</div>
          </div>
          <div class="mistake-answer correct">
            <div class="mistake-answer-label">Đáp án đúng</div>
            <div class="mistake-answer-content">${mistake.options?.[mistake.correctAnswer] || mistake.correctAnswer}</div>
          </div>
        </div>

        <div class="mistake-detail-explanation">
          <strong>Giải thích chi tiết:</strong>
          <div>${mistake.explanation || 'Không có giải thích'}</div>
        </div>

        <div class="mistake-detail-meta">
          <div class="meta-item">
            ${getIcon('clock')}
            <span>Ngày làm sai: ${formatDate(mistake.date)}</span>
          </div>
          <div class="meta-item">
            ${getIcon('target')}
            <span>Cấp độ: ${mistake.levelId}</span>
          </div>
          <div class="meta-item">
            ${getIcon('book-open')}
            <span>Số lần ôn tập: ${mistake.reviewCount || 0}</span>
          </div>
          ${mistake.lastReviewed ? `
            <div class="meta-item">
              ${getIcon('check')}
              <span>Lần ôn tập cuối: ${formatDate(mistake.lastReviewed)}</span>
            </div>
          ` : ''}
        </div>

        ${mistake.notes ? `
          <div class="mistake-notes">
            <strong>Ghi chú cá nhân:</strong>
            <p>${mistake.notes}</p>
          </div>
        ` : ''}
      </div>
    `;

    renderMath(elements.modalMistakeBody);
    showModal();

    // Update resolve button
    const resolveBtn = elements.markResolvedBtn;
    if (resolveBtn) {
      resolveBtn.textContent = mistake.status === 'resolved' ? 'Bỏ đánh dấu' : 'Đánh dấu khắc phục';
      resolveBtn.onclick = () => {
        toggleResolved(mistakeId);
        hideModal();
      };
    }
  }

  function saveMistakeStatus() {
    const statusMap = {};
    mistakes.forEach(m => {
      statusMap[m.id] = {
        status: m.status,
        reviewCount: m.reviewCount,
        lastReviewed: m.lastReviewed,
        notes: m.notes
      };
    });
    localStorage.setItem('ms_mistake_status', JSON.stringify(statusMap));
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
      content += `   Đáp án của bạn: ${m.options?.[m.userAnswer] || m.userAnswer}\n`;
      content += `   Đáp án đúng: ${m.options?.[m.correctAnswer] || m.correctAnswer}\n`;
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