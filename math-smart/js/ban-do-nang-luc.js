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
    1: '#3B82F6', // blue
    2: '#10B981', // emerald
    3: '#F59E0B', // amber
    4: '#EC4899', // pink
    5: '#06B6D4'  // cyan
  };

  const RADAR_AXES = [
    { key: 'concept', label: 'Hiểu khái niệm', color: '#3B82F6' },
    { key: 'application', label: 'Vận dụng', color: '#10B981' },
    { key: 'problem_solving', label: 'Giải quyết vấn đề', color: '#F59E0B' },
    { key: 'reasoning', label: 'Suy luận chứng minh', color: '#EC4899' },
    { key: 'connection', label: 'Liên kết kiến thức', color: '#06B6D4' }
  ];

  // =========================================
  // STATE
  // =========================================
  let userCompetencyData = {};
  let radarChart = null;

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    radarCanvas: document.getElementById('radarCanvas'),
    radarLegend: document.getElementById('radarLegend'),
    competencyMap: document.getElementById('competencyMap'),
    recommendationsGrid: document.getElementById('recommendationsGrid'),
    breakdownList: document.getElementById('breakdownList'),
    refreshMapBtn: document.getElementById('refreshMapBtn')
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

  // =========================================
  // DATA LOADING
  // =========================================
  async function loadCompetencyData() {
    // Load from localStorage
    try {
      const stored = localStorage.getItem('ms_competency_data');
      if (stored) {
        userCompetencyData = JSON.parse(stored);
      }
    } catch (e) {
      userCompetencyData = {};
    }

    // Generate demo data if empty
    if (Object.keys(userCompetencyData).length === 0) {
      generateDemoData();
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
          }
        }
      } catch (e) {
        console.log('[CompetencyMap] Supabase load failed');
      }
    }
  }

  function generateDemoData() {
    COMPETENCIES.forEach(comp => {
      const baseScore = 30 + Math.random() * 60;
      userCompetencyData[comp.id] = {
        score: Math.round(baseScore),
        attempts: Math.floor(Math.random() * 5) + 1,
        lastUpdated: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        details: {
          concept: Math.round(baseScore + (Math.random() - 0.5) * 20),
          application: Math.round(baseScore + (Math.random() - 0.5) * 20),
          problem_solving: Math.round(baseScore + (Math.random() - 0.5) * 20),
          reasoning: Math.round(baseScore + (Math.random() - 0.5) * 20),
          connection: Math.round(baseScore + (Math.random() - 0.5) * 20)
        }
      };
    });
    localStorage.setItem('ms_competency_data', JSON.stringify(userCompetencyData));
  }

  function getCompetencyScore(compId) {
    return userCompetencyData[compId]?.score || 0;
  }

  function getCompetencyStatus(compId) {
    const score = getCompetencyScore(compId);
    if (score === 0) return 'locked';
    if (score < 40) return 'weak';
    if (score < 60) return 'learning';
    if (score < 80) return 'good';
    return 'mastered';
  }

  function getChapterAverage(chapter) {
    const comps = COMPETENCIES.filter(c => c.chapter === chapter);
    if (comps.length === 0) return 0;
    const sum = comps.reduce((acc, c) => acc + getCompetencyScore(c.id), 0);
    return Math.round(sum / comps.length);
  }

  function getRadarData() {
    const axes = RADAR_AXES.map(axis => {
      let total = 0, count = 0;
      COMPETENCIES.forEach(comp => {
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

    const ctx = elements.radarCanvas.getContext('2d');
    const data = getRadarData();
    const labels = RADAR_AXES.map(a => a.label);

    if (radarChart) {
      radarChart.data.datasets[0].data = data;
      radarChart.update();
      return;
    }

    radarChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels,
        datasets: [{
          label: 'Năng lực hiện tại',
          data,
          backgroundColor: 'rgba(37, 99, 235, 0.15)',
          borderColor: '#2563EB',
          borderWidth: 2,
          pointBackgroundColor: '#2563EB',
          pointBorderColor: '#fff',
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
            angleLines: { color: 'rgba(148, 163, 184, 0.3)' },
            grid: { color: 'rgba(148, 163, 184, 0.2)' },
            pointLabels: {
              font: { size: 12, weight: '500', family: 'Inter' },
              color: '#475569',
              padding: 16
            },
            ticks: {
              backdropColor: 'transparent',
              color: '#94A3B8',
              font: { size: 10, family: 'Inter' },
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
            backgroundColor: '#1E293B',
            titleFont: { family: 'Inter', weight: '600' },
            bodyFont: { family: 'Inter' },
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

    // Render legend
    if (elements.radarLegend) {
      elements.radarLegend.innerHTML = RADAR_AXES.map((axis, i) => `
        <div class="radar-legend-item">
          <span class="radar-legend-color" style="background: ${axis.color}"></span>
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

    const mapWidth = 550;
    const mapHeight = 1100;

    let svgConnections = '';
    COMPETENCIES.forEach(comp => {
      comp.prerequisites.forEach(preId => {
        const pre = COMPETENCIES.find(c => c.id === preId);
        if (pre) {
          const color = getCompetencyStatus(preId) === 'mastered' ? '#22C55E' : '#E2E8F0';
          svgConnections += `
            <line class="competency-connection" x1="${pre.x + 32}" y1="${pre.y + 32}" x2="${comp.x + 32}" y2="${comp.y + 32}" stroke="${color}" stroke-width="2" stroke-dasharray="${getCompetencyStatus(preId) === 'mastered' ? '0' : '5,5'}"/>
          `;
        }
      });
    });

    let svgNodes = '';
    COMPETENCIES.forEach(comp => {
      const status = getCompetencyStatus(comp.id);
      const score = getCompetencyScore(comp.id);
      const color = CHAPTER_COLORS[comp.chapter] || '#64748B';
      const prereqMet = comp.prerequisites.every(p => getCompetencyStatus(p) !== 'locked');

      let nodeClass = `competency-node ${status}`;
      if (!prereqMet && status !== 'locked') nodeClass += ' prereq-missing';

      svgNodes += `
        <div class="${nodeClass}" style="left: ${comp.x}px; top: ${comp.y}px;" data-id="${comp.id}" data-chapter="${comp.chapter}" role="button" tabindex="0" aria-label="${comp.name}: ${status === 'locked' ? 'Đã khóa' : score + '%'}">
          <div class="competency-node-icon" style="background: ${status === 'locked' ? '#E2E8F0' : color};">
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
        <div class="legend-row">
          <span class="legend-item locked"><span class="legend-dot" style="background: #E2E8F0"></span>Đã khóa</span>
          <span class="legend-item weak"><span class="legend-dot" style="background: #EF4444"></span>Yếu (<40%)</span>
          <span class="legend-item learning"><span class="legend-dot" style="background: #F59E0B"></span>Đang học (40-60%)</span>
        </div>
        <div class="legend-row">
          <span class="legend-item good"><span class="legend-dot" style="background: #3B82F6"></span>Khá (60-80%)</span>
          <span class="legend-item mastered"><span class="legend-dot" style="background: #22C55E"></span>Thành thạo (>80%)</span>
        </div>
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

    // Find weak areas
    const weakCompetencies = COMPETENCIES
      .filter(c => getCompetencyScore(c.id) > 0 && getCompetencyScore(c.id) < 60)
      .sort((a, b) => getCompetencyScore(a.id) - getCompetencyScore(b.id))
      .slice(0, 6);

    if (weakCompetencies.length === 0) {
      elements.recommendationsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1/-1;">
          <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <h3 class="empty-state-title">Tuyệt vời!</h3>
          <p class="empty-state-message">Bạn không có điểm yếu nào đáng kể. Hãy thử thách bản thân với cấp độ cao hơn!</p>
        </div>
      `;
      return;
    }

    elements.recommendationsGrid.innerHTML = weakCompetencies.map(comp => {
      const score = getCompetencyScore(comp.id);
      const chapter = window.MS_ChaptersUtils.getById(comp.chapterId);
      return `
        <article class="recommendation-card">
          <div class="recommendation-header" style="border-left-color: ${CHAPTER_COLORS[comp.chapter] || '#64748B'}">
            <div class="recommendation-icon" style="background: ${CHAPTER_COLORS[comp.chapter] || '#64748B'}20; color: ${CHAPTER_COLORS[comp.chapter] || '#64748B'}">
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

    const chapters = window.MS_ChaptersUtils.getPublished();

    elements.breakdownList.innerHTML = chapters.map(chapter => {
      const avg = getChapterAverage(chapter.number);
      const comps = COMPETENCIES.filter(c => c.chapter === chapter.number);
      const completed = comps.filter(c => getCompetencyScore(c.id) >= 60).length;
      const total = comps.length;

      return `
        <div class="breakdown-item">
          <div class="breakdown-header">
            <div class="breakdown-chapter" style="border-left-color: ${CHAPTER_COLORS[chapter.number] || '#64748B'}">
              <h4>${chapter.title}</h4>
              <p>${completed}/${total} chủ đề đạt chuẩn</p>
            </div>
            <div class="breakdown-score ${avg >= 80 ? 'success' : avg >= 60 ? 'warning' : 'danger'}">${avg}%</div>
          </div>
          <div class="progress-bar breakdown-progress">
            <div class="progress-fill" style="width: ${avg}%; background: ${CHAPTER_COLORS[chapter.number] || '#64748B'}"></div>
          </div>
          <div class="breakdown-topics">
            ${comps.map(comp => {
              const score = getCompetencyScore(comp.id);
              const status = getCompetencyStatus(comp.id);
              return `
                <span class="topic-badge ${status}" title="${comp.name}: ${score}%">
                  ${comp.shortName} ${score}%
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
            <span class="badge badge-${status === 'mastered' ? 'success' : status === 'good' ? 'primary' : status === 'learning' ? 'accent' : status === 'weak' ? 'danger' : 'neutral'}">${status === 'locked' ? 'Đã khóa' : score + '%'}</span>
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
                    <div class="progress-fill" style="width: ${val}%; background: ${axis.color}"></div>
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
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            borderColor: '#2563EB',
            borderWidth: 2,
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

    await loadCompetencyData();

    renderRadarChart();
    renderCompetencyMap();
    renderRecommendations();
    renderBreakdown();

    // Bind refresh button
    if (elements.refreshMapBtn) {
      elements.refreshMapBtn.addEventListener('click', () => {
        generateDemoData();
        renderRadarChart();
        renderCompetencyMap();
        renderRecommendations();
        renderBreakdown();
        showToast('Đã làm mới bản đồ năng lực', 'success');
      });
    }

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    console.log('[CompetencyMap] Initialized');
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
        renderRadarChart();
        renderCompetencyMap();
        renderRecommendations();
        renderBreakdown();
      });
    }
  };

})();