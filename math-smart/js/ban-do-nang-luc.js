/**
 * Math Smart - ban-do-nang-luc.js
 * Competency Map page logic - Radar chart, Interactive map, Recommendations
 */

(function() {
  'use strict';

  // =========================================
  // COMPETENCY DATA
  // =========================================
  const COMPETENCIES = [
    // Chapter 1: Hàm số
    { id: 'c1_1', chapterId: 'chapter_01', chapter: 1, name: 'Khái niệm hàm số', shortName: 'Hàm số', x: 100, y: 150, prerequisites: [] },
    { id: 'c1_2', chapterId: 'chapter_01', chapter: 1, name: 'Hàm số bậc nhất', shortName: 'Bậc 1', x: 250, y: 100, prerequisites: ['c1_1'] },
    { id: 'c1_3', chapterId: 'chapter_01', chapter: 1, name: 'Hàm số bậc hai', shortName: 'Bậc 2', x: 250, y: 200, prerequisites: ['c1_1'] },
    { id: 'c1_4', chapterId: 'chapter_01', chapter: 1, name: 'PT & BPT bậc 2', shortName: 'PT/BPT', x: 400, y: 150, prerequisites: ['c1_2', 'c1_3'] },

    // Chapter 2: Mũ & Logarit
    { id: 'c2_1', chapterId: 'chapter_02', chapter: 2, name: 'Hàm số mũ', shortName: 'Mũ', x: 100, y: 350, prerequisites: [] },
    { id: 'c2_2', chapterId: 'chapter_02', chapter: 2, name: 'Logarit', shortName: 'Logarit', x: 250, y: 300, prerequisites: ['c2_1'] },
    { id: 'c2_3', chapterId: 'chapter_02', chapter: 2, name: 'PT mũ & logarit', shortName: 'PT mũ/log', x: 250, y: 400, prerequisites: ['c2_2'] },
    { id: 'c2_4', chapterId: 'chapter_02', chapter: 2, name: 'BPT mũ & logarit', shortName: 'BPT mũ/log', x: 400, y: 350, prerequisites: ['c2_3'] },

    // Chapter 3: Lượng giác
    { id: 'c3_1', chapterId: 'chapter_03', chapter: 3, name: 'Góc radian & CTLG', shortName: 'Radian/CTLG', x: 100, y: 550, prerequisites: [] },
    { id: 'c3_2', chapterId: 'chapter_03', chapter: 3, name: 'PT lượng giác', shortName: 'PT lượng giác', x: 250, y: 550, prerequisites: ['c3_1'] },

    // Chapter 4: Tổ hợp & Xác suất
    { id: 'c4_1', chapterId: 'chapter_04', chapter: 4, name: 'Quy tắc đếm, HV, TH, Newton', shortName: 'Tổ hợp', x: 100, y: 750, prerequisites: [] },
    { id: 'c4_2', chapterId: 'chapter_04', chapter: 4, name: 'Xác suất & Biến ngẫu nhiên', shortName: 'Xác suất', x: 250, y: 750, prerequisites: ['c4_1'] },

    // Chapter 5: Hình học phẳng
    { id: 'c5_1', chapterId: 'chapter_05', chapter: 5, name: 'Đường thẳng & Đường tròn', shortName: 'ĐT & ĐT', x: 100, y: 950, prerequisites: [] },
    { id: 'c5_2', chapterId: 'chapter_05', chapter: 5, name: 'Vectơ mặt phẳng', shortName: 'Vectơ', x: 250, y: 950, prerequisites: ['c5_1'] }
  ];

  const CHAPTER_COLORS = {
    1: '--chapter-1',
    2: '--chapter-2',
    3: '--chapter-3',
    4: '--chapter-4',
    5: '--chapter-5'
  };

  const RADAR_AXES = [
    { key: 'concept', label: 'Hiểu khái niệm', color: '--primary' },
    { key: 'application', label: 'Vận dụng', color: '--success' },
    { key: 'problem_solving', label: 'Giải quyết vấn đề', color: '--accent' },
    { key: 'reasoning', label: 'Suy luận chứng minh', color: '--danger' },
    { key: 'connection', label: 'Liên kết kiến thức', color: '--secondary' }
  ];

  // =========================================
  // STATE
  // =========================================
  let userCompetencyData = {};
  let radarChart = null;
  let loadErrorMessage = '';
  let viewMode = 'overall';
  let selectedChapterId = '';

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    radarCanvas: document.getElementById('radarCanvas'),
    radarLegend: document.getElementById('radarLegend'),
    competencyMap: document.getElementById('competencyMap'),
    recommendationsGrid: document.getElementById('recommendationsGrid'),
    breakdownList: document.getElementById('breakdownList'),
    refreshMapBtn: document.getElementById('refreshMapBtn'),
    overallModeBtn: document.getElementById('overallModeBtn'),
    chapterModeBtn: document.getElementById('chapterModeBtn'),
    mapChapterSelect: document.getElementById('mapChapterSelect'),
    radarChart: document.getElementById('radarChart'),
    radarEmpty: document.getElementById('radarEmpty'),
    competencyMapEmpty: document.getElementById('competencyMapEmpty'),
    competencyError: document.getElementById('competencyError')
  };

  // =========================================
  // UTILITIES
  // =========================================
  function getIcon(name) {
    const icons = {
      'book-open': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
      'target': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
      'lightbulb': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"/><path d="M12 11a4 4 0 000-8 3.5 3.5 0 00-7 0 4 4 0 010 8h0"/></svg>`,
      'trending-up': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 18 23 18 23 12"/></svg>`,
      'alert-triangle': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
    };
    return icons[name] || '';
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

  function getToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function getChapterColor(chapterNumber) {
    return getToken(CHAPTER_COLORS[chapterNumber] || '--text-muted');
  }

  function hasVisibleCompetencyData() {
    return getVisibleCompetencies().some(comp =>
      userCompetencyData[comp.id] && Number(userCompetencyData[comp.id].attempts) > 0
    );
  }

  function getVisibleCompetencies() {
    return viewMode === 'chapter' && selectedChapterId
      ? COMPETENCIES.filter(comp => comp.chapterId === selectedChapterId)
      : COMPETENCIES;
  }

  function renderError(message) {
    if (!elements.competencyError) return;
    const text = elements.competencyError.querySelector('div p:last-child');
    if (text && message) text.textContent = message;
    elements.competencyError.classList.remove('hidden');
  }

  // =========================================
  // DATA LOADING
  // =========================================
  async function loadCompetencyData() {
    loadErrorMessage = '';
    // Load from localStorage
    try {
      const stored = localStorage.getItem('ms_competency_data');
      if (stored) {
        userCompetencyData = JSON.parse(stored);
      }
    } catch (error) {
      userCompetencyData = {};
      loadErrorMessage = 'Không thể đọc dữ liệu năng lực đã lưu trên thiết bị.';
      console.error('[CompetencyMap] Local data could not be read:', error);
    }

    // Try Supabase
    if (window.MS_Supabase?.isConfigured) {
      try {
        const user = JSON.parse(localStorage.getItem('ms_user') || '{}');
        if (user.id) {
          const { data, error } = await window.MS_Supabase.client
            .from('competency_scores')
            .select('*')
            .eq('user_id', user.id);

          if (data && !error) {
            data.forEach(d => {
              userCompetencyData[d.competency_id] = {
                score: d.score,
                attempts: d.attempts,
                lastUpdated: d.updated_at,
                details: d.details
              };
            });
            localStorage.setItem('ms_competency_data', JSON.stringify(userCompetencyData));
          } else if (error) {
            loadErrorMessage = 'Không thể đồng bộ dữ liệu năng lực mới. Đang hiển thị dữ liệu đã lưu trên thiết bị.';
            console.error('[CompetencyMap] Supabase query failed:', error);
          }
        }
      } catch (e) {
        console.error('[CompetencyMap] Supabase load failed:', e);
      }
    }
  }

  function getCompetencyScore(compId) {
    return userCompetencyData[compId]?.score || 0;
  }

  function getCompetencyStatus(compId) {
    const data = userCompetencyData[compId];
    if (!data || Number(data.attempts) <= 0) return 'locked';
    const score = getCompetencyScore(compId);
    if (score < 50) return 'weak';
    if (score < 80) return 'learning';
    return 'mastered';
  }

  function getChapterAverage(chapter) {
    const comps = COMPETENCIES.filter(c => c.chapter === chapter);
    const attempted = comps.filter(c => userCompetencyData[c.id] && Number(userCompetencyData[c.id].attempts) > 0);
    if (attempted.length === 0) return null;
    const sum = attempted.reduce((acc, c) => acc + getCompetencyScore(c.id), 0);
    return Math.round(sum / attempted.length);
  }

  function getRadarData() {
    const visibleIds = new Set(getVisibleCompetencies().map(comp => comp.id));
    const axes = RADAR_AXES.map(axis => {
      let total = 0, count = 0;
      COMPETENCIES.forEach(comp => {
        if (!visibleIds.has(comp.id)) return;
        const data = userCompetencyData[comp.id]?.details;
        if (data && data[axis.key] !== undefined) {
          total += data[axis.key];
          count++;
        }
      });
      return count > 0 ? Math.round(total / count) : 0;
    });
    return axes;
  }

  // =========================================
  // RENDER: RADAR CHART
  // =========================================
  function renderRadarChart() {
    if (!elements.radarCanvas) return;

    if (!hasVisibleCompetencyData()) {
      elements.radarChart?.classList.add('hidden');
      elements.radarEmpty?.classList.remove('hidden');
      if (elements.radarLegend) elements.radarLegend.innerHTML = '';
      return;
    }

    elements.radarChart?.classList.remove('hidden');
    elements.radarEmpty?.classList.add('hidden');
    if (typeof Chart === 'undefined') {
      renderError('Thư viện biểu đồ không tải được. Hãy kiểm tra kết nối rồi tải lại trang.');
      return;
    }

    const ctx = elements.radarCanvas.getContext('2d');
    const data = getRadarData();
    const labels = RADAR_AXES.map(a => a.label);
    const font = getToken('--font-sans');

    if (radarChart) {
      radarChart.data.datasets[0].data = data;
      radarChart.update();
    } else {
      radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
          labels,
          datasets: [{
            label: 'Năng lực hiện tại',
            data,
            backgroundColor: getToken('--chart-fill'),
            borderColor: getToken('--primary'),
            borderWidth: 2,
            pointBackgroundColor: getToken('--primary'),
            pointBorderColor: getToken('--bg-card'),
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          scales: {
            r: {
              angleLines: { color: getToken('--chart-axis') },
              grid: { color: getToken('--chart-grid') },
              pointLabels: {
                font: { size: 12, weight: '500', family: font },
                color: getToken('--text-secondary'),
                padding: 16
              },
              ticks: {
                backdropColor: 'transparent',
                color: getToken('--text-muted'),
                font: { size: 10, family: font },
                stepSize: 20,
                maxTicksLimit: 6
              },
              min: 0,
              max: 100
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: getToken('--tooltip-bg'),
              titleFont: { family: font, weight: '600' },
              bodyFont: { family: font },
              padding: 12,
              callbacks: {
                label: ctx => `${ctx.dataset.label}: ${ctx.raw}%`
              }
            }
          },
          elements: {
            line: { tension: 0.3 }
          }
        }
      });
    }

    // Render legend
    if (elements.radarLegend) {
      elements.radarLegend.innerHTML = RADAR_AXES.map((axis, i) => `
        <div class="radar-legend-item">
          <span class="radar-legend-color" style="background: ${getToken(axis.color)}"></span>
          <span class="radar-legend-label">${axis.label}</span>
          <span class="radar-legend-value">${data[i]}%</span>
        </div>
      `).join('');
    }
  }

  // =========================================
  // RENDER: COMPETENCY MAP
  // =========================================
  function renderCompetencyMap() {
    if (!elements.competencyMap) return;

    if (!hasVisibleCompetencyData()) {
      elements.competencyMap.classList.add('hidden');
      elements.competencyMapEmpty?.classList.remove('hidden');
      return;
    }

    elements.competencyMap.classList.remove('hidden');
    elements.competencyMapEmpty?.classList.add('hidden');
    const visibleCompetencies = getVisibleCompetencies();
    const visibleIds = new Set(visibleCompetencies.map(comp => comp.id));
    const mapWidth = Math.max(300, elements.competencyMap.clientWidth || 550);
    const xScale = mapWidth / 550;
    const mapHeight = Math.max(500, ...visibleCompetencies.map(comp => comp.y + 160));

    let svgConnections = '';
    visibleCompetencies.forEach(comp => {
      comp.prerequisites.forEach(preId => {
        if (!visibleIds.has(preId)) return;
        const pre = COMPETENCIES.find(c => c.id === preId);
        if (pre) {
          const color = getCompetencyStatus(preId) === 'mastered' ? getToken('--success') : getToken('--border');
          svgConnections += `
            <line class="competency-connection" x1="${pre.x * xScale + 32}" y1="${pre.y + 32}" x2="${comp.x * xScale + 32}" y2="${comp.y + 32}" stroke="${color}" stroke-width="2" stroke-dasharray="${getCompetencyStatus(preId) === 'mastered' ? '0' : '5,5'}"/>
          `;
        }
      });
    });

    let svgNodes = '';
    visibleCompetencies.forEach(comp => {
      const status = getCompetencyStatus(comp.id);
      const score = getCompetencyScore(comp.id);
      const color = getChapterColor(comp.chapter);
      const prereqMet = comp.prerequisites.every(p => getCompetencyStatus(p) !== 'locked');

      let nodeClass = `competency-node ${status}`;
      if (!prereqMet && status !== 'locked') nodeClass += ' prereq-missing';

      svgNodes += `
        <div class="${nodeClass}" style="left: ${comp.x * xScale}px; top: ${comp.y}px;" data-id="${comp.id}" data-chapter="${comp.chapter}" role="button" tabindex="0" aria-label="${comp.name}: ${status === 'locked' ? 'Chưa có dữ liệu' : score + '%'}">
          <div class="competency-node-icon" style="background: ${status === 'locked' ? 'var(--locked)' : color};">
            ${status === 'mastered' ? getIcon('check') : status === 'locked' ? getIcon('lock') : ''}
          </div>
          <span class="competency-node-name">${comp.shortName}</span>
          <div class="competency-node-progress">
            <div class="competency-node-progress-fill" style="width: ${score}%; background: ${color}"></div>
          </div>
        </div>
      `;
    });

    elements.competencyMap.innerHTML = `
      <svg class="competency-svg" width="${mapWidth}" height="${mapHeight}" style="position: absolute; top: 0; left: 0; pointer-events: none; z-index: 1;">
        ${svgConnections}
      </svg>
      <div class="competency-nodes" style="position: relative; z-index: 2;">
        ${svgNodes}
      </div>
      <div class="competency-legend">
        <span class="legend-item map-status-locked"><span class="legend-dot"></span>Chưa có dữ liệu</span>
        <span class="legend-item map-status-weak"><span class="legend-dot"></span>Cần cải thiện (&lt;50%)</span>
        <span class="legend-item map-status-learning"><span class="legend-dot"></span>Đang tiến bộ (50–79%)</span>
        <span class="legend-item map-status-mastered"><span class="legend-dot"></span>Thành thạo (≥80%)</span>
      </div>
    `;

    // Bind click events
    elements.competencyMap.querySelectorAll('.competency-node').forEach(node => {
      node.addEventListener('click', () => showCompetencyDetail(node.dataset.id));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          showCompetencyDetail(node.dataset.id);
        }
      });
    });
  }

  // =========================================
  // RENDER: RECOMMENDATIONS
  // =========================================
  function renderRecommendations() {
    if (!elements.recommendationsGrid) return;

    if (!hasVisibleCompetencyData()) {
      elements.recommendationsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;" role="status">
          ${getIcon('target')}
          <h3 class="empty-state-title">Chưa có gợi ý ôn tập</h3>
          <p class="empty-state-message">Hoàn thành bài luyện tập để nhận gợi ý phù hợp với tiến độ của bạn.</p>
        </div>
      `;
      return;
    }

    // Find weak areas
    const weakCompetencies = getVisibleCompetencies()
      .filter(c => getCompetencyStatus(c.id) === 'weak')
      .sort((a, b) => getCompetencyScore(a.id) - getCompetencyScore(b.id))
      .slice(0, 6);

    if (weakCompetencies.length === 0) {
      elements.recommendationsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1/-1;">
          <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <h3 class="empty-state-title">Tuyệt vời!</h3>
          <p class="empty-state-message">Không có chuyên đề nào dưới 50%. Hãy tiếp tục luyện tập để duy trì tiến độ!</p>
        </div>
      `;
      return;
    }

    elements.recommendationsGrid.innerHTML = weakCompetencies.map(comp => {
      const score = getCompetencyScore(comp.id);
      const chapter = window.MS_ChaptersUtils.getById(comp.chapterId);
      const color = getChapterColor(comp.chapter);
      return `
        <article class="recommendation-card">
          <div class="recommendation-header" style="border-left-color: ${color}">
            <div class="recommendation-icon" style="background: ${color}20; color: ${color}">
              ${getIcon('lightbulb')}
            </div>
            <div class="recommendation-score">${score}%</div>
          </div>
          <h4 class="recommendation-title">${comp.name}</h4>
          <p class="recommendation-chapter">${chapter?.title || 'Chương'} • ${comp.shortName}</p>
          <div class="recommendation-actions">
            <a href="hoc-toan.html?chapter=${comp.chapterId}" class="btn btn-outline-primary btn-sm">${getIcon('book-open')} Ôn lý thuyết</a>
            <a href="hanh-trinh.html?chapter=${comp.chapterId}" class="btn btn-primary btn-sm">${getIcon('target')} Luyện tập</a>
          </div>
        </article>
      `;
    }).join('');
  }

  // =========================================
  // RENDER: BREAKDOWN
  // =========================================
  function renderBreakdown() {
    if (!elements.breakdownList) return;

    if (!hasVisibleCompetencyData()) {
      elements.breakdownList.innerHTML = `
        <div class="empty-state" role="status">
          ${getIcon('target')}
          <h3 class="empty-state-title">Chưa có dữ liệu theo chương</h3>
          <p class="empty-state-message">Kết quả từng chương sẽ xuất hiện sau khi bạn luyện tập.</p>
        </div>
      `;
      return;
    }

    const chapters = window.MS_ChaptersUtils.getPublished().filter(chapter =>
      viewMode !== 'chapter' || chapter.id === selectedChapterId
    );

    elements.breakdownList.innerHTML = chapters.map(chapter => {
      const avg = getChapterAverage(chapter.number);
      const comps = COMPETENCIES.filter(c => c.chapter === chapter.number);
      const attempted = comps.filter(c => userCompetencyData[c.id] && Number(userCompetencyData[c.id].attempts) > 0);
      const completed = attempted.filter(c => getCompetencyScore(c.id) >= 80).length;
      const total = attempted.length;
      const color = getChapterColor(chapter.number);
      const score = avg === null ? '—' : `${avg}%`;

      return `
        <div class="breakdown-item">
          <div class="breakdown-header">
            <div class="breakdown-chapter" style="border-left-color: ${color}">
              <h4>${chapter.title}</h4>
              <p>${completed}/${total} chủ đề thành thạo</p>
            </div>
            <div class="breakdown-score ${avg === null ? 'neutral' : avg >= 80 ? 'success' : avg >= 50 ? 'warning' : 'danger'}">${score}</div>
          </div>
          <div class="progress-bar breakdown-progress">
            <div class="progress-fill" style="width: ${avg || 0}%; background: ${color}"></div>
          </div>
          <div class="breakdown-topics">
            ${comps.map(comp => {
              const score = getCompetencyScore(comp.id);
              const status = getCompetencyStatus(comp.id);
              return `
                <span class="topic-badge ${status}" title="${comp.name}: ${status === 'locked' ? 'Chưa có dữ liệu' : `${score}%`}">
                  ${comp.shortName} ${status === 'locked' ? '—' : `${score}%`}
                </span>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================
  // COMPETENCY DETAIL MODAL
  // =========================================
  function showCompetencyDetail(compId) {
    const comp = COMPETENCIES.find(c => c.id === compId);
    if (!comp) return;

    const score = getCompetencyScore(compId);
    const status = getCompetencyStatus(compId);
    const details = userCompetencyData[compId]?.details || {};
    const chapter = window.MS_ChaptersUtils.getById(comp.chapterId);

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal modal-lg">
        <div class="modal-header">
          <h3 class="modal-title">${comp.name}</h3>
          <button class="modal-close" aria-label="Đóng">&times;</button>
        </div>
        <div class="modal-body">
          <div class="competency-detail-header">
            <span class="badge badge-${status === 'mastered' ? 'success' : status === 'learning' ? 'accent' : status === 'weak' ? 'danger' : 'neutral'}">${status === 'locked' ? 'Chưa có dữ liệu' : status === 'mastered' ? `Thành thạo · ${score}%` : status === 'learning' ? `Đang tiến bộ · ${score}%` : `Cần cải thiện · ${score}%`}</span>
            <span class="badge badge-neutral">${chapter?.title || ''}</span>
          </div>

          <div class="competency-radar-mini">
            <canvas id="miniRadar" width="200" height="200"></canvas>
          </div>

          <div class="competency-skills">
            ${RADAR_AXES.map(axis => {
              const val = details[axis.key] || 0;
              return `
                <div class="skill-bar">
                  <div class="skill-info">
                    <span class="skill-name">${axis.label}</span>
                    <span class="skill-value">${val}%</span>
                  </div>
                  <div class="progress-bar skill-progress">
                    <div class="progress-fill" style="width: ${val}%; background: ${getToken(axis.color)}"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="competency-actions">
            <a href="hoc-toan.html?chapter=${comp.chapterId}" class="btn btn-outline-primary">${getIcon('book-open')} Ôn lý thuyết</a>
            <a href="hanh-trinh.html?chapter=${comp.chapterId}" class="btn btn-primary">${getIcon('target')} Luyện tập ngay</a>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Render mini radar
    const canvas = modal.querySelector('#miniRadar');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const data = RADAR_AXES.map(axis => details[axis.key] || 0);
      new Chart(ctx, {
        type: 'radar',
        data: {
          labels: RADAR_AXES.map(a => a.label),
          datasets: [{
            data,
            backgroundColor: getToken('--chart-fill'),
            borderColor: getToken('--primary'),
            borderWidth: 2,
            pointBackgroundColor: getToken('--primary'),
            pointBorderColor: getToken('--bg-card'),
            pointRadius: 3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          scales: { r: { min: 0, max: 100, ticks: { display: false }, pointLabels: { font: { size: 9 } } } },
          plugins: { legend: { display: false }, tooltip: { enabled: false } }
        }
      });
    }

    // Close handlers
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { modal.remove(); document.removeEventListener('keydown', esc); } });
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  async function init() {
    console.log('[CompetencyMap] Initializing...');

    try {
      await loadCompetencyData();
      const chapters = window.MS_ChaptersUtils.getPublished();
      if (elements.mapChapterSelect) {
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

      renderCompetencyView();
    } catch (error) {
      console.error('[CompetencyMap] Failed to render competency data:', error);
      renderError('Đã xảy ra lỗi khi tải dữ liệu. Hãy tải lại trang để thử lại.');
    }

    elements.overallModeBtn?.addEventListener('click', () => {
      viewMode = 'overall';
      renderCompetencyView();
    });

    elements.chapterModeBtn?.addEventListener('click', () => {
      viewMode = 'chapter';
      renderCompetencyView();
    });

    elements.mapChapterSelect?.addEventListener('change', () => {
      selectedChapterId = elements.mapChapterSelect.value;
      renderCompetencyView();
    });

    // Bind refresh button
    if (elements.refreshMapBtn) {
      elements.refreshMapBtn.addEventListener('click', () => {
        loadCompetencyData().then(() => {
          renderCompetencyView();
          if (loadErrorMessage) {
            renderError(loadErrorMessage);
          } else {
            showToast('Đã làm mới bản đồ năng lực', 'success');
          }
        }).catch(error => {
          console.error('[CompetencyMap] Refresh failed:', error);
          renderError('Không thể làm mới dữ liệu. Hãy thử lại sau.');
        });
      });
    }

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    console.log('[CompetencyMap] Initialized');
  }

  function renderCompetencyView() {
    const isChapterMode = viewMode === 'chapter';
    elements.mapChapterSelect?.toggleAttribute('hidden', !isChapterMode);
    elements.overallModeBtn?.classList.toggle('active', !isChapterMode);
    elements.chapterModeBtn?.classList.toggle('active', isChapterMode);
    elements.overallModeBtn?.setAttribute('aria-pressed', String(!isChapterMode));
    elements.chapterModeBtn?.setAttribute('aria-pressed', String(isChapterMode));

    if (loadErrorMessage) {
      renderError(loadErrorMessage);
    } else {
      elements.competencyError?.classList.add('hidden');
    }
    renderRadarChart();
    renderCompetencyMap();
    renderRecommendations();
    renderBreakdown();
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_CompetencyMap = {
    init,
    getCompetencies: () => COMPETENCIES,
    getUserData: () => userCompetencyData,
    refresh: () => {
      loadCompetencyData().then(() => {
        renderCompetencyView();
      }).catch(error => {
        console.error('[CompetencyMap] Refresh failed:', error);
        renderError('Không thể làm mới dữ liệu. Hãy thử lại sau.');
      });
    }
  };

})();