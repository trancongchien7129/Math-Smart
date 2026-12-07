/**
 * Math Smart - lab.js
 * Math Lab page logic - Interactive tools: Function Grapher, Geometry, Probability Simulator
 */

(function() {
  'use strict';

  // =========================================
  // LAB TOOLS CONFIGURATION
  // =========================================
  const LAB_TOOLS = [
    {
      id: 'function-grapher',
      title: 'Đồ thị hàm số',
      shortTitle: 'Đồ thị',
      icon: 'chart-line',
      description: 'Vẽ đồ thị hàm số bậc 1, bậc 2, mũ, logarit, lượng giác. Tương tác zoom, pan, tìm gốc, cực trị.',
      category: 'Đại số & Giải tích',
      component: 'FunctionGrapher',
      guide: {
        title: 'Hướng dẫn sử dụng Đồ thị hàm số',
        steps: [
          'Nhập hàm số vào ô nhập liệu (ví dụ: x^2 - 4x + 3, sin(x), log(x))',
          'Nhấn "Vẽ đồ thị" hoặc Enter để hiển thị',
          'Sử dụng chuột scroll để zoom, kéo để di chuyển',
          'Click vào đường cong để xem tọa độ điểm',
          'Sử dụng nút "Tìm gốc" để tìm giao điểm với trục Ox',
          'Sử dụng nút "Cực trị" để tìm đỉnh parabol/cực trị'
        ]
      }
    },
    {
      id: 'inequality-simulator',
      title: 'Miền nghiệm bất phương trình',
      shortTitle: 'Miền nghiệm',
      icon: 'chart-line',
      description: 'Điều chỉnh các hệ số để quan sát đường biên và miền nghiệm của bất phương trình bậc nhất hai ẩn.',
      category: 'Đại số',
      component: 'InequalitySimulator',
      guide: {
        title: 'Hướng dẫn mô phỏng miền nghiệm',
        steps: [
          'Điều chỉnh các thanh trượt a, b, c hoặc chọn dấu bất đẳng thức',
          'Quan sát đường biên ax + by = c và miền nghiệm được tô trên hệ trục tọa độ',
          'Đọc giao điểm với các trục và kết quả kiểm tra điểm ở bảng bên dưới',
          'Nhấn "Đặt lại" để khôi phục a = 1, b = 1, c = 2 và dấu ≤'
        ]
      }
    },
    {
      id: 'geometry-tool',
      title: 'Hình học động',
      shortTitle: 'Hình học',
      icon: 'shapes',
      description: 'Xây dựng hình học Euclid: điểm, đường thẳng, đường tròn, tam giác, tứ giác. Đo đạc góc, độ dài, diện tích.',
      category: 'Hình học',
      component: 'GeometryTool',
      guide: {
        title: 'Hướng dẫn sử dụng Hình học động',
        steps: [
          'Chọn công cụ từ thanh công cụ bên trái (Điểm, Đường thẳng, Đường tròn, Đa giác)',
          'Click trên màn hình để đặt điểm, kéo để tạo đường thẳng/hình dạng',
          'Sử dụng công cụ "Chọn" (mũi tên) để di chuyển, chỉnh sửa đối tượng',
          'Click chuột phải vào đối tượng để xem menu thuộc tính (màu, độ dày, nhãn)',
          'Sử dụng công cụ "Đo" để đo góc, độ dài, diện tích',
          'Nhấn "Ẩn/Hiện lưới" để bật tắt lưới tọa độ'
        ]
      }
    },
    {
      id: 'probability-simulator',
      title: 'Mô phỏng Xác suất',
      shortTitle: 'Xác suất',
      icon: 'dice',
      description: 'Mô phỏng thử nghiệm ngẫu nhiên: tung xúc xắc, rút bóng, ném đồng xu, phân phối nhị thức, phân phối chuẩn.',
      category: 'Xác suất & Thống kê',
      component: 'ProbabilitySimulator',
      guide: {
        title: 'Hướng dẫn sử dụng Mô phỏng Xác suất',
        steps: [
          'Chọn loại thử nghiệm: Xúc xắc, Đồng xu, Rút bóng, Phân phối nhị thức, Phân phối chuẩn',
          'Đặt tham số: số mặt xúc xắc, số lần thử, xác suất thành công, trung bình/độ lệch chuẩn',
          'Nhấn "Chạy mô phỏng" để thực hiện',
          'Quan sát biểu đồ tần số so với xác suất lý thuyết',
          'Tăng số lần thử để xem định lý lớn số',
          'Xuất dữ liệu ra CSV để phân tích thêm'
        ]
      }
    },
    {
      id: 'vector-tool',
      title: 'Công cụ Vectơ',
      shortTitle: 'Vectơ',
      icon: 'vector-square',
      description: 'Thực hiện phép toán vectơ: cộng, trừ, nhân số, tích vô hướng, tích có hướng, góc giữa hai vectơ.',
      category: 'Đại số & Hình học',
      component: 'VectorTool',
      guide: {
        title: 'Hướng dẫn sử dụng Công cụ Vectơ',
        steps: [
          'Nhập tọa độ vectơ a = (x1, y1) và b = (x2, y2)',
          'Chọn phép toán: Cộng, Trừ, Nhân số, Tích vô hướng, Góc giữa 2 vectơ',
          'Nhấn "Tính toán" để xem kết quả chi tiết',
          'Xem minh họa hình học: vectơ trên mặt phẳng, hình bình hành',
          'Sử dụng nút "Ví dụ" để tải các bài tập mẫu'
        ]
      }
    },
    {
      id: 'statistics-tool',
      title: 'Thống kê mô tả',
      shortTitle: 'Thống kê',
      icon: 'bar-chart-2',
      description: 'Tính trung bình, trung vị, mode, phương sai, độ lệch chuẩn. Vẽ histogram, box plot, biểu đồ phân phối.',
      category: 'Xác suất & Thống kê',
      component: 'StatisticsTool',
      guide: {
        title: 'Hướng dẫn sử dụng Thống kê mô tả',
        steps: [
          'Nhập dữ liệu: cách nhau bởi dấu phẩy, dấu cách hoặc xuống dòng',
          'Nhấn "Phân tích" để tính các chỉ số thống kê',
          'Xem kết quả: Trung bình, Trung vị, Mode, Phương sai, Độ lệch chuẩn, Min, Max, Cuartil',
          'Xem biểu đồ: Histogram, Box plot, Q-Q plot',
          'Kiểm tra phân phối chuẩn với Shapiro-Wilk test'
        ]
      }
    },
    {
      id: 'equation-solver',
      title: 'Giải phương trình',
      shortTitle: 'Giải PT',
      icon: 'calculator',
      description: 'Giải phương trình bậc 1, 2, 3, hệ phương trình, bất phương trình. Hiển thị lời giải từng bước.',
      category: 'Đại số',
      component: 'EquationSolver',
      guide: {
        title: 'Hướng dẫn sử dụng Giải phương trình',
        steps: [
          'Chọn loại: Bậc 1, Bậc 2, Bậc 3, Hệ 2 ẩn, Hệ 3 ẩn, Bất phương trình',
          'Nhập hệ số vào các ô tương ứng',
          'Nhấn "Giải" để xem lời giải chi tiết từng bước',
          'Xem đồ thị hàm số liên quan (nếu có)',
          'Kiểm tra nghiệm bằng cách thay ngược'
        ]
      }
    }
  ];

  // =========================================
  // STATE
  // =========================================
  let activeTool = null;

  // =========================================
  // ELEMENTS
  // =========================================
  const elements = {
    labToolsGrid: document.getElementById('labToolsGrid'),
    labViewportSection: document.getElementById('labViewportSection'),
    viewportTitle: document.getElementById('viewportTitle'),
    viewportContainer: document.getElementById('viewportContainer'),
    labError: document.getElementById('labError'),
    closeViewportBtn: document.getElementById('closeViewportBtn'),
    guidesAccordion: document.getElementById('guidesAccordion')
  };

  // =========================================
  // ICONS
  // =========================================
  const ICONS = {
    'chart-line': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    shapes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    dice: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M16 8h.01"/><path d="M8 8h.01"/><path d="M12 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/><path d="M12 16h.01"/></svg>`,
    'vector-square': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><path d="M12 22V12M22 8.5L12 15.5M2 8.5l10 7"/></svg>`,
    'bar-chart-2': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    calculator: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M18 8h-16"/><line x1="16" y1="12" x2="16" y2="16"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="8" y1="12" x2="8" y2="16"/></svg>`
  };

  // =========================================
  // UTILITIES
  // =========================================
  function getIcon(name) {
    return ICONS[name] || '';
  }

  function getToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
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
  // RENDER FUNCTIONS
  // =========================================
  function renderLabTools() {
    if (!elements.labToolsGrid) return;

    elements.labToolsGrid.innerHTML = LAB_TOOLS.map((tool, index) => `
      <article class="lab-tool-card" data-tool="${tool.id}" style="animation-delay: ${index * 80}ms">
        <div class="lab-tool-icon" style="background: var(--${tool.id.includes('geometry') ? 'secondary' : tool.id.includes('probability') ? 'accent' : tool.id.includes('vector') ? 'primary' : 'success'})-bg; color: var(--${tool.id.includes('geometry') ? 'secondary' : tool.id.includes('probability') ? 'accent' : tool.id.includes('vector') ? 'primary' : 'success'});">
          ${getIcon(tool.icon)}
        </div>
        <h3 class="lab-tool-title">${tool.title}</h3>
        <p class="lab-tool-desc">${tool.description}</p>
        <div class="lab-tool-tags">
          <span class="lab-tool-tag">${tool.category}</span>
          <span class="lab-tool-tag">${tool.shortTitle}</span>
        </div>
      </article>
    `).join('');

    // Bind click events
    elements.labToolsGrid.querySelectorAll('.lab-tool-card').forEach(card => {
      card.addEventListener('click', () => openTool(card.dataset.tool));
    });
  }

  function renderGuides() {
    if (!elements.guidesAccordion) return;

    elements.guidesAccordion.innerHTML = LAB_TOOLS.map((tool, index) => `
      <div class="accordion-item">
        <button class="accordion-header" aria-expanded="false" aria-controls="guide-${tool.id}">
          <span>${getIcon(tool.icon)}</span>
          <span>${tool.guide.title}</span>
          <svg class="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="accordion-content" id="guide-${tool.id}" role="region">
          <div class="accordion-content-inner">
            <ol class="guide-steps">
              ${tool.guide.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>
            <div class="guide-actions">
              <button class="btn btn-primary btn-sm" data-action="open" data-tool="${tool.id}">${getIcon('play')} Thử ngay</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    // Bind accordion events
    elements.guidesAccordion.querySelectorAll('.accordion-header').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.accordion-item');
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen);
      });
    });

    // Bind guide action buttons
    elements.guidesAccordion.querySelectorAll('[data-action="open"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openTool(btn.dataset.tool);
      });
    });
  }

  // =========================================
  // TOOL IMPLEMENTATIONS
  // =========================================
  function openTool(toolId) {
    const tool = LAB_TOOLS.find(t => t.id === toolId);
    if (!tool) return;

    activeTool = tool;
    elements.viewportTitle.textContent = tool.title;
    elements.labViewportSection.classList.remove('hidden');
    elements.labViewportSection.scrollIntoView({ behavior: 'smooth' });

    // Render tool component
    renderToolComponent(tool);
  }

  function closeTool() {
    activeTool = null;
    elements.labViewportSection.classList.add('hidden');
    elements.viewportContainer.innerHTML = '';
  }

  function renderToolComponent(tool) {
    const container = elements.viewportContainer;
    container.innerHTML = '';
    elements.labError?.classList.add('hidden');

    try {
      switch (tool.component) {
        case 'InequalitySimulator':
          renderInequalitySimulator(container);
          break;
        case 'FunctionGrapher':
          renderFunctionGrapher(container);
          break;
        case 'GeometryTool':
          renderGeometryTool(container);
          break;
        case 'ProbabilitySimulator':
          renderProbabilitySimulator(container);
          break;
        case 'VectorTool':
          renderVectorTool(container);
          break;
        case 'StatisticsTool':
          renderStatisticsTool(container);
          break;
        case 'EquationSolver':
          renderEquationSolver(container);
          break;
        default:
          container.innerHTML = `<div class="empty-state" role="status">${getIcon(tool.icon)}<h3 class="empty-state-title">Công cụ đang được phát triển</h3><p class="empty-state-message">Nội dung sẽ được bổ sung sau.</p></div>`;
      }
    } catch (error) {
      console.error(`[Lab] Failed to render ${tool.id}:`, error);
      container.innerHTML = '';
      elements.labError?.classList.remove('hidden');
    }
  }

  // --- Linear Inequality Region Simulator ---
  function renderInequalitySimulator(container) {
    container.innerHTML = `
      <div class="tool-panel inequality-simulator">
        <div class="inequality-controls">
          <div class="inequality-control">
            <label for="inequalityA">Hệ số a <output id="inequalityAValue" for="inequalityA">1</output></label>
            <input id="inequalityA" type="range" min="-5" max="5" step="0.1" value="1">
          </div>
          <div class="inequality-control">
            <label for="inequalityB">Hệ số b <output id="inequalityBValue" for="inequalityB">1</output></label>
            <input id="inequalityB" type="range" min="-5" max="5" step="0.1" value="1">
          </div>
          <div class="inequality-control">
            <label for="inequalityC">Hệ số c <output id="inequalityCValue" for="inequalityC">2</output></label>
            <input id="inequalityC" type="range" min="-5" max="5" step="0.1" value="2">
          </div>
          <div class="inequality-sign-control">
            <label class="form-label" for="inequalitySign">Dấu bất đẳng thức</label>
            <select id="inequalitySign" class="select">
              <option value="<=">≤</option>
              <option value="<"><</option>
              <option value=">=">≥</option>
              <option value=">">></option>
            </select>
          </div>
          <button type="button" class="btn btn-secondary inequality-reset" id="inequalityReset">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.64-6.36L3 8"/><path d="M3 3v5h5"/></svg>
            Đặt lại
          </button>
        </div>
        <div class="inequality-formula" id="inequalityFormula" aria-live="polite"></div>
        <div class="inequality-canvas-wrap">
          <canvas id="inequalityCanvas" width="800" height="500" role="img" aria-label="Đồ thị miền nghiệm bất phương trình"></canvas>
        </div>
        <div class="inequality-results">
          <h3 class="inequality-results-title">Kết quả</h3>
          <div class="table-responsive">
            <table class="inequality-result-table">
              <tbody>
                <tr><th scope="row">Giao điểm với Ox</th><td id="inequalityXIntercept"></td></tr>
                <tr><th scope="row">Giao điểm với Oy</th><td id="inequalityYIntercept"></td></tr>
                <tr><th scope="row">Điểm kiểm tra</th><td id="inequalityTestPoint"></td></tr>
                <tr><th scope="row">Kết luận</th><td id="inequalityConclusion"></td></tr>
              </tbody>
            </table>
          </div>
          <p class="inequality-notice" id="inequalityNotice" role="status"></p>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#inequalityCanvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context is unavailable');

    const controls = {
      a: container.querySelector('#inequalityA'),
      b: container.querySelector('#inequalityB'),
      c: container.querySelector('#inequalityC'),
      sign: container.querySelector('#inequalitySign')
    };
    const format = value => String(Number(value.toFixed(1)));
    const satisfies = (value, sign) => {
      if (sign === '<=') return value <= 0;
      if (sign === '<') return value < 0;
      if (sign === '>=') return value >= 0;
      return value > 0;
    };

    function render() {
      const a = Number(controls.a.value);
      const b = Number(controls.b.value);
      const c = Number(controls.c.value);
      const sign = controls.sign.value;
      const width = canvas.width;
      const height = canvas.height;
      const plot = { left: 58, top: 24, width: width - 82, height: height - 70 };
      const toCanvas = (x, y) => ({
        x: plot.left + ((x + 10) / 20) * plot.width,
        y: plot.top + ((10 - y) / 20) * plot.height
      });
      const residual = ([x, y]) => a * x + b * y - c;
      const points = [];
      const addPoint = (x, y) => {
        if (x < -10.0001 || x > 10.0001 || y < -10.0001 || y > 10.0001) return;
        if (!points.some(point => Math.abs(point.x - x) < 0.0001 && Math.abs(point.y - y) < 0.0001)) {
          points.push({ x, y });
        }
      };

      context.clearRect(0, 0, width, height);
      context.fillStyle = getToken('--bg-card');
      context.fillRect(0, 0, width, height);

      context.strokeStyle = getToken('--canvas-grid');
      context.lineWidth = 1;
      for (let tick = -10; tick <= 10; tick += 1) {
        const vertical = toCanvas(tick, 0);
        const horizontal = toCanvas(0, tick);
        context.beginPath();
        context.moveTo(vertical.x, plot.top);
        context.lineTo(vertical.x, plot.top + plot.height);
        context.stroke();
        context.beginPath();
        context.moveTo(plot.left, horizontal.y);
        context.lineTo(plot.left + plot.width, horizontal.y);
        context.stroke();
      }

      const corners = [[-10, -10], [10, -10], [10, 10], [-10, 10]];
      const region = [];
      if (a === 0 && b === 0) {
        if (satisfies(-c, sign)) region.push(...corners);
      } else {
        corners.forEach((current, index) => {
          const previous = corners[(index + corners.length - 1) % corners.length];
          const currentValue = residual(current);
          const previousValue = residual(previous);
          const currentInside = satisfies(currentValue, sign);
          const previousInside = satisfies(previousValue, sign);
          if (currentInside !== previousInside) {
            const ratio = previousValue / (previousValue - currentValue);
            region.push([
              previous[0] + ratio * (current[0] - previous[0]),
              previous[1] + ratio * (current[1] - previous[1])
            ]);
          }
          if (currentInside) region.push(current);
        });

        if (b !== 0) {
          addPoint(-10, (c + 10 * a) / b);
          addPoint(10, (c - 10 * a) / b);
        }
        if (a !== 0) {
          addPoint((c + 10 * b) / a, -10);
          addPoint((c - 10 * b) / a, 10);
        }
      }

      if (region.length > 0) {
        context.beginPath();
        region.forEach((point, index) => {
          const mapped = toCanvas(point[0], point[1]);
          if (index === 0) context.moveTo(mapped.x, mapped.y);
          else context.lineTo(mapped.x, mapped.y);
        });
        context.closePath();
        context.fillStyle = getToken('--canvas-primary-fill-soft');
        context.fill();
      }

      context.strokeStyle = getToken('--canvas-axis');
      context.lineWidth = 2;
      const origin = toCanvas(0, 0);
      context.beginPath();
      context.moveTo(plot.left, origin.y);
      context.lineTo(plot.left + plot.width, origin.y);
      context.moveTo(origin.x, plot.top);
      context.lineTo(origin.x, plot.top + plot.height);
      context.stroke();

      context.fillStyle = getToken('--text-secondary');
      context.font = `12px ${getComputedStyle(document.body).fontFamily}`;
      context.textAlign = 'center';
      context.textBaseline = 'top';
      for (let tick = -10; tick <= 10; tick += 2) {
        const point = toCanvas(tick, 0);
        if (tick !== 0) context.fillText(String(tick), point.x, origin.y + 5);
      }
      context.textAlign = 'right';
      context.textBaseline = 'middle';
      for (let tick = -10; tick <= 10; tick += 2) {
        const point = toCanvas(0, tick);
        if (tick !== 0) context.fillText(String(tick), origin.x - 6, point.y);
      }
      context.textAlign = 'left';
      context.textBaseline = 'bottom';
      context.fillText('x', plot.left + plot.width - 4, origin.y - 5);
      context.fillText('y', origin.x + 6, plot.top + 10);

      if (points.length >= 2) {
        const first = toCanvas(points[0].x, points[0].y);
        const second = toCanvas(points[1].x, points[1].y);
        context.beginPath();
        context.setLineDash(sign === '<' || sign === '>' ? [7, 5] : []);
        context.strokeStyle = getToken('--canvas-primary');
        context.lineWidth = 3;
        context.moveTo(first.x, first.y);
        context.lineTo(second.x, second.y);
        context.stroke();
        context.setLineDash([]);
      }

      const isAllZero = a === 0 && b === 0;
      const originOnBoundary = c === 0;
      const testPoint = originOnBoundary && !isAllZero
        ? (sign === '<=' || sign === '<' ? [-a, -b] : [a, b])
        : [0, 0];
      const testResult = satisfies(residual(testPoint), sign);
      const equation = `${format(a)}x ${b < 0 ? '−' : '+'} ${format(Math.abs(b))}y ${sign.replace('<=', '≤').replace('>=', '≥')} ${format(c)}`;
      const intercept = (coefficient, axis) => {
        if (coefficient !== 0) {
          const value = c / coefficient;
          return Math.abs(value) > 10
            ? `${axis} = ${format(value)} (ngoài khung tọa độ)`
            : `(${format(value)}; 0)`;
        }
        if (c === 0) return `Mọi điểm trên trục ${axis}`;
        return 'Không có giao điểm';
      };
      const yIntercept = (coefficient, axis) => {
        if (coefficient !== 0) {
          const value = c / coefficient;
          return Math.abs(value) > 10
            ? `${axis} = ${format(value)} (ngoài khung tọa độ)`
            : `(0; ${format(value)})`;
        }
        if (c === 0) return 'Mọi điểm trên trục Oy';
        return 'Không có giao điểm';
      };

      container.querySelector('#inequalityAValue').textContent = format(a);
      container.querySelector('#inequalityBValue').textContent = format(b);
      container.querySelector('#inequalityCValue').textContent = format(c);
      container.querySelector('#inequalityFormula').textContent = equation;
      container.querySelector('#inequalityXIntercept').textContent = intercept(a, 'x');
      container.querySelector('#inequalityYIntercept').textContent = yIntercept(b, 'y');
      container.querySelector('#inequalityTestPoint').textContent =
        `(${format(testPoint[0])}; ${format(testPoint[1])}) ${testResult ? 'thuộc' : 'không thuộc'} miền nghiệm`;
      container.querySelector('#inequalityConclusion').textContent = isAllZero
        ? (satisfies(-c, sign) ? 'Miền nghiệm là toàn mặt phẳng' : 'Miền nghiệm rỗng')
        : (testResult ? 'Điểm kiểm tra thuộc miền nghiệm' : 'Điểm kiểm tra không thuộc miền nghiệm');
      const notice = container.querySelector('#inequalityNotice');
      notice.textContent = isAllZero
        ? 'Vì a = b = 0, bất phương trình không tạo đường biên; kết quả áp dụng cho toàn mặt phẳng.'
        : originOnBoundary
          ? 'Đường biên đi qua O(0; 0); đã dùng điểm kiểm tra khác O.'
          : points.length === 0
            ? 'Đường biên nằm ngoài khung tọa độ; miền nghiệm vẫn được xác định theo bất phương trình.'
            : '';
      canvas.setAttribute('aria-label', `Đồ thị miền nghiệm ${equation}`);
    }

    Object.values(controls).forEach(control => {
      control.addEventListener('input', render);
      control.addEventListener('change', render);
    });
    container.querySelector('#inequalityReset').addEventListener('click', () => {
      controls.a.value = '1';
      controls.b.value = '1';
      controls.c.value = '2';
      controls.sign.value = '<=';
      render();
    });
    render();
  }

  // --- Function Grapher ---
  function renderFunctionGrapher(container) {
    container.innerHTML = `
      <div class="tool-panel">
        <div class="tool-toolbar">
          <div class="input-group">
            <label class="sr-only" for="functionInput">Nhập hàm số</label>
            <input type="text" id="functionInput" class="input" placeholder="Ví dụ: x^2 - 4x + 3, sin(x), log(x), x^3 - 3x" value="x^2 - 4x + 3">
            <button class="btn btn-primary" id="plotBtn">${getIcon('chart-line')} Vẽ đồ thị</button>
          </div>
          <div class="toolbar-actions">
            <button class="btn btn-ghost btn-sm" id="findRootsBtn">${getIcon('target')} Tìm gốc</button>
            <button class="btn btn-ghost btn-sm" id="findExtremaBtn">${getIcon('trending-up')} Cực trị</button>
            <button class="btn btn-ghost btn-sm" id="clearGraphBtn">${getIcon('x')} Xóa</button>
          </div>
        </div>
        <div class="graph-container">
          <canvas id="graphCanvas" width="800" height="500"></canvas>
        </div>
        <div class="graph-info" id="graphInfo"></div>
      </div>
    `;

    // Simple function plotter using canvas
    const canvas = container.querySelector('#graphCanvas');
    const ctx = canvas.getContext('2d');
    const input = container.querySelector('#functionInput');
    const info = container.querySelector('#graphInfo');

    function evaluateFunction(expr, x) {
      try {
        // Simple expression evaluator for basic math
        const fn = new Function('x', 'return ' + expr
          .replace(/\^/g, '**')
          .replace(/sin/g, 'Math.sin')
          .replace(/cos/g, 'Math.cos')
          .replace(/tan/g, 'Math.tan')
          .replace(/log/g, 'Math.log')
          .replace(/sqrt/g, 'Math.sqrt')
          .replace(/abs/g, 'Math.abs')
          .replace(/PI/g, 'Math.PI')
          .replace(/E/g, 'Math.E'));
        return fn(x);
      } catch (e) {
        return NaN;
      }
    }

    function drawGraph() {
      const expr = input.value.trim();
      if (!expr) return;

      const width = canvas.width;
      const height = canvas.height;
      const padding = 50;
      const graphWidth = width - 2 * padding;
      const graphHeight = height - 2 * padding;

      // Clear
      ctx.clearRect(0, 0, width, height);

      // Draw axes
      ctx.strokeStyle = getToken('--canvas-grid');
      ctx.lineWidth = 1;

      // Grid
      for (let i = 0; i <= 10; i++) {
        const x = padding + (i / 10) * graphWidth;
        const y = padding + (i / 10) * graphHeight;
        ctx.beginPath();
        ctx.moveTo(x, padding);
        ctx.lineTo(x, height - padding);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
      }

      // Main axes
      ctx.strokeStyle = getToken('--canvas-axis');
      ctx.lineWidth = 2;
      const originX = padding + graphWidth / 2;
      const originY = height - padding - graphHeight / 2;

      ctx.beginPath();
      ctx.moveTo(padding, originY);
      ctx.lineTo(width - padding, originY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(originX, padding);
      ctx.lineTo(originX, height - padding);
      ctx.stroke();

      // Plot function
      ctx.strokeStyle = getToken('--canvas-primary');
      ctx.lineWidth = 2;
      ctx.beginPath();

      let firstPoint = true;
      const scale = 50; // pixels per unit

      for (let px = 0; px <= graphWidth; px += 2) {
        const x = (px - graphWidth / 2) / scale;
        const y = evaluateFunction(expr, x);

        if (!isNaN(y) && isFinite(y)) {
          const canvasX = originX + x * scale;
          const canvasY = originY - y * scale;

          if (canvasY >= padding && canvasY <= height - padding) {
            if (firstPoint) {
              ctx.moveTo(canvasX, canvasY);
              firstPoint = false;
            } else {
              ctx.lineTo(canvasX, canvasY);
            }
          } else {
            firstPoint = true;
          }
        } else {
          firstPoint = true;
        }
      }
      ctx.stroke();

      // Labels
      ctx.fillStyle = getToken('--text-secondary');
      ctx.font = `12px ${getToken('--font-sans')}`;
      ctx.textAlign = 'center';
      for (let i = -5; i <= 5; i++) {
        if (i !== 0) {
          ctx.fillText(i.toString(), originX + i * scale, originY + 25);
          ctx.fillText((-i).toString(), originX - 15, originY - i * scale + 4);
        }
      }
      ctx.fillText('0', originX - 10, originY + 25);
    }

    // Bind events
    container.querySelector('#plotBtn').addEventListener('click', drawGraph);
    container.querySelector('#clearGraphBtn').addEventListener('click', () => {
      input.value = '';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      info.textContent = '';
    });
    container.querySelector('#findRootsBtn').addEventListener('click', () => {
      info.textContent = 'Tính năng tìm gốc đang phát triển';
    });
    container.querySelector('#findExtremaBtn').addEventListener('click', () => {
      info.textContent = 'Tính năng cực trị đang phát triển';
    });

    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') drawGraph();
    });

    // Initial draw
    drawGraph();
  }

  // --- Geometry Tool (Placeholder) ---
  function renderGeometryTool(container) {
    container.innerHTML = `
      <div class="tool-panel">
        <div class="tool-toolbar">
          <div class="toolbar-group">
            <button class="btn btn-ghost btn-icon active" title="Chọn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3l18 18"/></svg></button>
            <button class="btn btn-ghost btn-icon" title="Điểm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/></svg></button>
            <button class="btn btn-ghost btn-icon" title="Đường thẳng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="3" x2="21" y2="21"/></svg></button>
            <button class="btn btn-ghost btn-icon" title="Đường tròn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg></button>
            <button class="btn btn-ghost btn-icon" title="Đo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h18v18H3z"/></svg></button>
          </div>
        </div>
        <div class="geometry-canvas-container">
          <canvas id="geometryCanvas" width="800" height="500"></canvas>
        </div>
        <p class="tool-hint">Công cụ hình học động đang phát triển. Tính năng đầy đủ sẽ có trong phiên bản sau.</p>
      </div>
    `;
  }

  // --- Probability Simulator ---
  function renderProbabilitySimulator(container) {
    container.innerHTML = `
      <div class="tool-panel">
        <div class="tool-toolbar">
          <div class="input-group">
            <label class="form-label" for="simType">Loại thử nghiệm</label>
            <select id="simType" class="select">
              <option value="dice">Tung xúc xắc</option>
              <option value="coin">Ném đồng xu</option>
              <option value="balls">Rút bóng</option>
              <option value="binomial">Phân phối nhị thức</option>
              <option value="normal">Phân phối chuẩn</option>
            </select>
          </div>
          <div class="input-group" id="simParams">
            <!-- Dynamic params -->
          </div>
          <button class="btn btn-primary" id="runSimBtn">${getIcon('play')} Chạy mô phỏng</button>
        </div>
        <div class="simulation-results">
          <canvas id="simCanvas" width="800" height="400"></canvas>
          <div class="sim-stats" id="simStats"></div>
        </div>
      </div>
    `;

    const typeSelect = container.querySelector('#simType');
    const paramsDiv = container.querySelector('#simParams');
    const canvas = container.querySelector('#simCanvas');
    const ctx = canvas.getContext('2d');
    const statsDiv = container.querySelector('#simStats');

    function updateParams() {
      const type = typeSelect.value;
      let html = '';
      switch (type) {
        case 'dice':
          html = `
            <div class="input-group">
              <label class="form-label" for="diceSides">Số mặt</label>
              <input type="number" id="diceSides" class="input" value="6" min="2" max="20">
            </div>
            <div class="input-group">
              <label class="form-label" for="diceCount">Số xúc xắc</label>
              <input type="number" id="diceCount" class="input" value="1" min="1" max="5">
            </div>
            <div class="input-group">
              <label class="form-label" for="diceRolls">Số lần tung</label>
              <input type="number" id="diceRolls" class="input" value="1000" min="10" max="100000">
            </div>
          `;
          break;
        case 'coin':
          html = `
            <div class="input-group">
              <label class="form-label" for="coinBias">Xác suất Ngửa (0-1)</label>
              <input type="number" id="coinBias" class="input" value="0.5" min="0" max="1" step="0.01">
            </div>
            <div class="input-group">
              <label class="form-label" for="coinFlips">Số lần ném</label>
              <input type="number" id="coinFlips" class="input" value="1000" min="10" max="100000">
            </div>
          `;
          break;
        case 'binomial':
          html = `
            <div class="input-group">
              <label class="form-label" for="binN">Số lần thử (n)</label>
              <input type="number" id="binN" class="input" value="10" min="1" max="100">
            </div>
            <div class="input-group">
              <label class="form-label" for="binP">Xác suất thành công (p)</label>
              <input type="number" id="binP" class="input" value="0.5" min="0" max="1" step="0.01">
            </div>
            <div class="input-group">
              <label class="form-label" for="binSamples">Số mẫu</label>
              <input type="number" id="binSamples" class="input" value="1000" min="10" max="100000">
            </div>
          `;
          break;
        case 'normal':
          html = `
            <div class="input-group">
              <label class="form-label" for="normMean">Trung bình (μ)</label>
              <input type="number" id="normMean" class="input" value="0" step="0.1">
            </div>
            <div class="input-group">
              <label class="form-label" for="normStd">Độ lệch chuẩn (σ)</label>
              <input type="number" id="normStd" class="input" value="1" min="0.1" step="0.1">
            </div>
            <div class="input-group">
              <label class="form-label" for="normSamples">Số mẫu</label>
              <input type="number" id="normSamples" class="input" value="1000" min="10" max="100000">
            </div>
          `;
          break;
        case 'balls':
          html = `
            <div class="input-group">
              <label class="form-label" for="ballsTotal">Tổng số bóng</label>
              <input type="number" id="ballsTotal" class="input" value="10" min="2" max="100">
            </div>
            <div class="input-group">
              <label class="form-label" for="ballsRed">Số bóng đỏ</label>
              <input type="number" id="ballsRed" class="input" value="4" min="1" max="99">
            </div>
            <div class="input-group">
              <label class="form-label" for="ballsDraw">Số lần rút (có trả)</label>
              <input type="number" id="ballsDraw" class="input" value="1000" min="10" max="100000">
            </div>
          `;
          break;
      }
      paramsDiv.innerHTML = html;
    }

    function runSimulation() {
      const type = typeSelect.value;
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      let data = [];
      let theoretical = [];
      let labels = [];

      switch (type) {
        case 'dice': {
          const sides = parseInt(document.getElementById('diceSides').value) || 6;
          const count = parseInt(document.getElementById('diceCount').value) || 1;
          const rolls = parseInt(document.getElementById('diceRolls').value) || 1000;
          const minSum = count;
          const maxSum = count * sides;
          data = new Array(maxSum - minSum + 1).fill(0);
          theoretical = new Array(maxSum - minSum + 1).fill(0);
          labels = Array.from({ length: maxSum - minSum + 1 }, (_, i) => minSum + i);

          for (let i = 0; i < rolls; i++) {
            let sum = 0;
            for (let j = 0; j < count; j++) {
              sum += Math.floor(Math.random() * sides) + 1;
            }
            data[sum - minSum]++;
          }
          // Theoretical for 1 die
          if (count === 1) {
            theoretical = theoretical.map(() => rolls / sides);
          }
          break;
        }
        case 'coin': {
          const bias = parseFloat(document.getElementById('coinBias').value) || 0.5;
          const flips = parseInt(document.getElementById('coinFlips').value) || 1000;
          data = [0, 0]; // heads, tails
          theoretical = [rolls * bias, rolls * (1 - bias)];
          labels = ['Ngửa', 'Sấp'];
          let heads = 0;
          for (let i = 0; i < flips; i++) {
            if (Math.random() < bias) heads++;
          }
          data[0] = heads;
          data[1] = flips - heads;
          theoretical = [flips * bias, flips * (1 - bias)];
          break;
        }
        case 'binomial': {
          const n = parseInt(document.getElementById('binN').value) || 10;
          const p = parseFloat(document.getElementById('binP').value) || 0.5;
          const samples = parseInt(document.getElementById('binSamples').value) || 1000;
          data = new Array(n + 1).fill(0);
          theoretical = new Array(n + 1).fill(0);
          labels = Array.from({ length: n + 1 }, (_, i) => i);

          for (let i = 0; i < samples; i++) {
            let successes = 0;
            for (let j = 0; j < n; j++) {
              if (Math.random() < p) successes++;
            }
            data[successes]++;
          }
          // Theoretical binomial
          for (let k = 0; k <= n; k++) {
            // C(n,k) * p^k * (1-p)^(n-k)
            let comb = 1;
            for (let i = 0; i < k; i++) comb = comb * (n - i) / (i + 1);
            theoretical[k] = comb * Math.pow(p, k) * Math.pow(1 - p, n - k) * samples;
          }
          labels = Array.from({ length: n + 1 }, (_, i) => i);
          break;
        }
        case 'normal': {
          const mean = parseFloat(document.getElementById('normMean').value) || 0;
          const std = parseFloat(document.getElementById('normStd').value) || 1;
          const samples = parseInt(document.getElementById('normSamples').value) || 1000;
          const bins = 30;
          const range = 6 * std;
          const min = mean - range / 2;
          const max = mean + range / 2;
          const binWidth = range / bins;
          data = new Array(bins).fill(0);
          theoretical = new Array(bins).fill(0);
          labels = Array.from({ length: bins }, (_, i) => (min + (i + 0.5) * binWidth).toFixed(1));

          for (let i = 0; i < samples; i++) {
            // Box-Muller transform
            const u1 = Math.random();
            const u2 = Math.random();
            const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
            const val = mean + z * std;
            const bin = Math.floor((val - min) / binWidth);
            if (bin >= 0 && bin < bins) data[bin]++;
          }
          // Theoretical normal
          for (let i = 0; i < bins; i++) {
            const x = min + (i + 0.5) * binWidth;
            theoretical[i] = (samples / (std * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mean) / std, 2)) * binWidth;
          }
          break;
        }
        case 'balls': {
          const total = parseInt(document.getElementById('ballsTotal').value) || 10;
          const red = parseInt(document.getElementById('ballsRed').value) || 4;
          const draws = parseInt(document.getElementById('ballsDraw').value) || 1000;
          data = [0, 0]; // red, other
          theoretical = [draws * red / total, draws * (total - red) / total];
          labels = ['Đỏ', 'Khác'];
          let redCount = 0;
          for (let i = 0; i < draws; i++) {
            if (Math.random() < red / total) redCount++;
          }
          data[0] = redCount;
          data[1] = draws - redCount;
          break;
        }
      }

      // Draw histogram
      drawHistogram(data, theoretical, labels);

      // Stats
      const totalData = data.reduce((a, b) => a + b, 0);
      const mean = data.reduce((sum, val, i) => sum + val * (labels[i] || i), 0) / totalData;
      statsDiv.innerHTML = `
        <div class="stat-row">
          <span>Tổng mẫu:</span>
          <strong>${totalData.toLocaleString()}</strong>
        </div>
        <div class="stat-row">
          <span>Giá trị trung bình:</span>
          <strong>${mean.toFixed(2)}</strong>
        </div>
        <div class="stat-row">
          <span>Phân phối lý thuyết:</span>
          <strong>${theoretical.length > 0 ? 'Đã hiển thị' : 'N/A'}</strong>
        </div>
      `;
    }

    function drawHistogram(data, theoretical, labels) {
      const padding = 60;
      const graphWidth = canvas.width - 2 * padding;
      const graphHeight = canvas.height - 2 * padding;
      const barWidth = graphWidth / data.length * 0.8;
      const maxData = Math.max(...data, ...theoretical, 1);
      const scale = graphHeight / maxData;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Axes
      ctx.strokeStyle = getToken('--canvas-grid');
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padding, padding);
      ctx.lineTo(padding, canvas.height - padding);
      ctx.lineTo(canvas.width - padding, canvas.height - padding);
      ctx.stroke();

      // Bars
      data.forEach((val, i) => {
        const x = padding + i * (graphWidth / data.length) + (graphWidth / data.length - barWidth) / 2;
        const h = val * scale;
        const y = canvas.height - padding - h;

        // Data bar
        ctx.fillStyle = getToken('--canvas-primary-fill');
        ctx.fillRect(x, y, barWidth, h);

        // Theoretical bar
        if (theoretical[i] > 0) {
          const th = theoretical[i] * scale;
          const ty = canvas.height - padding - th;
          ctx.fillStyle = getToken('--canvas-danger-fill');
          ctx.fillRect(x + barWidth / 4, ty, barWidth / 2, th);
        }

        // Label
        ctx.fillStyle = getToken('--canvas-axis');
        ctx.font = `10px ${getToken('--font-sans')}`;
        ctx.textAlign = 'center';
        ctx.fillText(labels[i] || i, x + barWidth / 2, canvas.height - padding + 15);
      });

      // Legend
      ctx.font = `12px ${getToken('--font-sans')}`;
      ctx.fillStyle = getToken('--canvas-primary-fill');
      ctx.fillRect(padding + 10, padding + 10, 20, 10);
      ctx.fillStyle = getToken('--text-secondary');
      ctx.fillText('Mô phỏng', padding + 35, padding + 18);
      ctx.fillStyle = getToken('--canvas-danger-fill');
      ctx.fillRect(padding + 100, padding + 10, 20, 10);
      ctx.fillStyle = getToken('--text-secondary');
      ctx.fillText('Lý thuyết', padding + 125, padding + 18);
    }

    // Events
    typeSelect.addEventListener('change', updateParams);
    container.querySelector('#runSimBtn').addEventListener('click', runSimulation);

    // Initial
    updateParams();
    runSimulation();
  }

  // --- Vector Tool ---
  function renderVectorTool(container) {
    container.innerHTML = `
      <div class="tool-panel">
        <div class="tool-toolbar">
          <div class="vector-inputs">
            <div class="input-group">
              <label class="form-label">Vectơ a = (x, y)</label>
              <div class="flex gap-2">
                <input type="number" id="ax" class="input input-sm" placeholder="x" value="3">
                <input type="number" id="ay" class="input input-sm" placeholder="y" value="4">
              </div>
            </div>
            <div class="input-group">
              <label class="form-label">Vectơ b = (x, y)</label>
              <div class="flex gap-2">
                <input type="number" id="bx" class="input input-sm" placeholder="x" value="-2">
                <input type="number" id="by" class="input input-sm" placeholder="y" value="5">
              </div>
            </div>
          </div>
          <div class="toolbar-actions">
            <button class="btn btn-primary" id="vecAddBtn">a + b</button>
            <button class="btn btn-secondary" id="vecSubBtn">a - b</button>
            <button class="btn btn-secondary" id="vecDotBtn">a · b</button>
            <button class="btn btn-secondary" id="vecAngleBtn">Góc (a,b)</button>
            <button class="btn btn-ghost" id="vecDrawBtn">${getIcon('shapes')} Vẽ</button>
          </div>
        </div>
        <div class="vector-results" id="vectorResults"></div>
        <div class="vector-canvas-container">
          <canvas id="vectorCanvas" width="500" height="400"></canvas>
        </div>
      </div>
    `;

    const inputs = { ax: 3, ay: 4, bx: -2, by: 5 };
    ['ax', 'ay', 'bx', 'by'].forEach(id => {
      const el = container.querySelector('#' + id);
      if (el) {
        el.addEventListener('input', () => { inputs[id] = parseFloat(el.value) || 0; });
      }
    });

    function calculate(op) {
      const a = { x: inputs.ax, y: inputs.ay };
      const b = { x: inputs.bx, y: inputs.by };
      let result = '';

      switch (op) {
        case 'add':
          result = `a + b = (${a.x + b.x}, ${a.y + b.y})`;
          break;
        case 'sub':
          result = `a - b = (${a.x - b.x}, ${a.y - b.y})`;
          break;
        case 'dot': {
          const dot = a.x * b.x + a.y * b.y;
          result = `a · b = ${dot}`;
          break;
        }
        case 'angle': {
          const dot = a.x * b.x + a.y * b.y;
          const magA = Math.hypot(a.x, a.y);
          const magB = Math.hypot(b.x, b.y);
          const cos = dot / (magA * magB);
          const angle = Math.acos(Math.max(-1, Math.min(1, cos))) * 180 / Math.PI;
          result = `Góc (a,b) = ${angle.toFixed(2)}°`;
          break;
        }
      }

      container.querySelector('#vectorResults').innerHTML = `
        <div class="vector-result-card">
          <h4>Kết quả</h4>
          <p>${result}</p>
          <div class="vector-details">
            <p>|a| = ${Math.hypot(a.x, a.y).toFixed(2)}</p>
            <p>|b| = ${Math.hypot(b.x, b.y).toFixed(2)}</p>
            <p>a · b = ${(a.x * b.x + a.y * b.y).toFixed(2)}</p>
          </div>
        </div>
      `;

      drawVectors(a, b, op);
    }

    function drawVectors(a, b, op) {
      const canvas = container.querySelector('#vectorCanvas');
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;
      const scale = 30;

      ctx.clearRect(0, 0, width, height);

      // Grid
      ctx.strokeStyle = getToken('--canvas-grid');
      ctx.lineWidth = 1;
      for (let i = -10; i <= 10; i++) {
        const x = centerX + i * scale;
        const y = centerY + i * scale;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = getToken('--canvas-axis');
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, 0);
      ctx.lineTo(centerX, height);
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();

      // Vector a
      drawArrow(ctx, centerX, centerY, centerX + a.x * scale, centerY - a.y * scale, getToken('--canvas-primary'), 'a');
      // Vector b
      drawArrow(ctx, centerX, centerY, centerX + b.x * scale, centerY - b.y * scale, getToken('--success'), 'b');

      // Result vector
      if (op === 'add') {
        drawArrow(ctx, centerX, centerY, centerX + (a.x + b.x) * scale, centerY - (a.y + b.y) * scale, getToken('--accent'), 'a+b');
      } else if (op === 'sub') {
        drawArrow(ctx, centerX, centerY, centerX + (a.x - b.x) * scale, centerY - (a.y - b.y) * scale, getToken('--accent'), 'a-b');
      }
    }

    function drawArrow(ctx, fromX, fromY, toX, toY, color, label) {
      const headLen = 10;
      const angle = Math.atan2(toY - fromY, toX - fromX);

      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(toX, toY);
      ctx.stroke();

      // Arrowhead
      ctx.beginPath();
      ctx.moveTo(toX, toY);
      ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      // Label
      ctx.fillStyle = color;
      ctx.font = '12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(label, toX + 5, toY - 5);
    }

    // Events
    container.querySelector('#vecAddBtn').addEventListener('click', () => calculate('add'));
    container.querySelector('#vecSubBtn').addEventListener('click', () => calculate('sub'));
    container.querySelector('#vecDotBtn').addEventListener('click', () => calculate('dot'));
    container.querySelector('#vecAngleBtn').addEventListener('click', () => calculate('angle'));
    container.querySelector('#vecDrawBtn').addEventListener('click', () => calculate('add'));

    // Initial
    calculate('add');
  }

  // --- Statistics Tool ---
  function renderStatisticsTool(container) {
    container.innerHTML = `
      <div class="tool-panel">
        <div class="tool-toolbar">
          <div class="input-group">
            <label class="form-label" for="statsData">Dữ liệu (cách nhau bởi dấu phẩy, dấu cách hoặc xuống dòng)</label>
            <textarea id="statsData" class="input" rows="4" placeholder="Ví dụ: 12, 15, 14, 16, 18, 20, 22, 25, 18, 15, 14, 16, 17, 19, 21"></textarea>
          </div>
          <button class="btn btn-primary" id="analyzeBtn">${getIcon('bar-chart-2')} Phân tích</button>
        </div>
        <div class="stats-results" id="statsResults"></div>
        <div class="stats-charts">
          <canvas id="histCanvas" width="500" height="300"></canvas>
          <canvas id="boxCanvas" width="500" height="300"></canvas>
        </div>
      </div>
    `;

    container.querySelector('#analyzeBtn').addEventListener('click', () => {
      const text = container.querySelector('#statsData').value.trim();
      if (!text) return showToast('Vui lòng nhập dữ liệu', 'warning');

      const values = text.split(/[\s,]+/).map(v => parseFloat(v)).filter(v => !isNaN(v));
      if (values.length === 0) return showToast('Không có số hợp lệ', 'warning');

      analyzeData(values);
    });

    function analyzeData(data) {
      data.sort((a, b) => a - b);
      const n = data.length;
      const sum = data.reduce((a, b) => a + b, 0);
      const mean = sum / n;
      const median = n % 2 === 0 ? (data[n/2 - 1] + data[n/2]) / 2 : data[Math.floor(n/2)];

      // Mode
      const freq = {};
      data.forEach(v => { freq[v] = (freq[v] || 0) + 1; });
      const maxFreq = Math.max(...Object.values(freq));
      const modes = Object.keys(freq).filter(k => freq[k] === maxFreq).map(Number);

      // Variance & Std
      const variance = data.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / n;
      const std = Math.sqrt(variance);

      // Quartiles
      const q1 = percentile(data, 25);
      const q3 = percentile(data, 75);
      const iqr = q3 - q1;
      const min = data[0];
      const max = data[n - 1];

      // Display
      const results = container.querySelector('#statsResults');
      results.innerHTML = `
        <div class="stats-grid">
          <div class="stat-item"><span class="stat-label">Số lượng (n)</span><span class="stat-value">${n}</span></div>
          <div class="stat-item"><span class="stat-label">Tổng (Σx)</span><span class="stat-value">${sum.toFixed(2)}</span></div>
          <div class="stat-item"><span class="stat-label">Trung bình (x̄)</span><span class="stat-value">${mean.toFixed(2)}</span></div>
          <div class="stat-item"><span class="stat-label">Trung vị (Me)</span><span class="stat-value">${median.toFixed(2)}</span></div>
          <div class="stat-item"><span class="stat-label">Mode (Mo)</span><span class="stat-value">${modes.join(', ')}</span></div>
          <div class="stat-item"><span class="stat-label">Phương sai (σ²)</span><span class="stat-value">${variance.toFixed(2)}</span></div>
          <div class="stat-item"><span class="stat-label">Độ lệch chuẩn (σ)</span><span class="stat-value">${std.toFixed(2)}</span></div>
          <div class="stat-item"><span class="stat-label">Min</span><span class="stat-value">${min}</span></div>
          <div class="stat-item"><span class="stat-label">Q1</span><span class="stat-value">${q1.toFixed(2)}</span></div>
          <div class="stat-item"><span class="stat-label">Q3</span><span class="stat-value">${q3.toFixed(2)}</span></div>
          <div class="stat-item"><span class="stat-label">Max</span><span class="stat-value">${max}</span></div>
          <div class="stat-item"><span class="stat-label">IQR</span><span class="stat-value">${iqr.toFixed(2)}</span></div>
        </div>
      `;

      drawHistogram(data);
      drawBoxPlot(data);
    }

    function percentile(arr, p) {
      const idx = (p / 100) * (arr.length - 1);
      const lower = Math.floor(idx);
      const upper = Math.ceil(idx);
      const weight = idx % 1;
      return arr[lower] * (1 - weight) + arr[upper] * weight;
    }

    function drawHistogram(data) {
      const canvas = container.querySelector('#histCanvas');
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      const padding = 50;

      ctx.clearRect(0, 0, width, height);

      // Simple histogram
      const bins = 10;
      const min = Math.min(...data);
      const max = Math.max(...data);
      const binWidth = (max - min) / bins;
      const counts = new Array(bins).fill(0);

      data.forEach(v => {
        const bin = Math.min(Math.floor((v - min) / binWidth), bins - 1);
        counts[bin]++;
      });

      const maxCount = Math.max(...counts);
      const barWidth = (width - 2 * padding) / bins * 0.8;

      ctx.clearRect(0, 0, width, height);

      counts.forEach((count, i) => {
        const x = padding + i * (width - 2 * padding) / bins + (width - 2 * padding) / bins * 0.1;
        const h = (count / Math.max(...counts)) * (height - 2 * padding);
        const y = height - padding - h;

        ctx.fillStyle = getToken('--canvas-primary-fill');
        ctx.fillRect(x, y, barWidth, h);

        ctx.fillStyle = getToken('--canvas-axis');
        ctx.font = `10px ${getToken('--font-sans')}`;
        ctx.textAlign = 'center';
        ctx.fillText((min + i * binWidth).toFixed(1), x + barWidth / 2, height - padding + 15);
      });
    }

    function drawBoxPlot(data) {
      const canvas = container.querySelector('#boxCanvas');
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      const padding = 50;

      const min = Math.min(...data);
      const max = Math.max(...data);
      const q1 = percentile(data, 25);
      const median = percentile(data, 50);
      const q3 = percentile(data, 75);

      ctx.clearRect(0, 0, width, height);

      const scale = (width - 2 * padding) / (max - min);
      const cx = (val) => padding + (val - min) * scale;
      const cy = height / 2;

      // Whiskers
      ctx.strokeStyle = getToken('--canvas-axis');
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx(min), cy);
      ctx.lineTo(cx(q1), cy);
      ctx.moveTo(cx(q3), cy);
      ctx.lineTo(cx(max), cy);
      ctx.stroke();

      // Box
      ctx.fillStyle = getToken('--canvas-primary-fill-soft');
      ctx.strokeStyle = getToken('--canvas-primary');
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(cx(q1), cy - 30, cx(q3) - cx(q1), 60);
      ctx.fill();
      ctx.stroke();

      // Median line
      ctx.strokeStyle = getToken('--bg-card');
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx(median), cy - 30);
      ctx.lineTo(cx(median), cy + 30);
      ctx.stroke();

      // Labels
      ctx.fillStyle = getToken('--canvas-axis');
      ctx.font = `10px ${getToken('--font-sans')}`;
      ctx.textAlign = 'center';
      [min, q1, median, q3, max].forEach(v => {
        ctx.fillText(v.toFixed(1), cx(v), cy + 50);
      });
    }
  }

  // --- Equation Solver ---
  function renderEquationSolver(container) {
    container.innerHTML = `
      <div class="tool-panel">
        <div class="tool-toolbar">
          <div class="input-group">
            <label class="form-label" for="eqType">Loại phương trình</label>
            <select id="eqType" class="select">
              <option value="linear">Bậc 1: ax + b = 0</option>
              <option value="quadratic">Bậc 2: ax² + bx + c = 0</option>
              <option value="cubic">Bậc 3: ax³ + bx² + cx + d = 0</option>
              <option value="system2">Hệ 2 ẩn</option>
              <option value="system3">Hệ 3 ẩn</option>
              <option value="inequality">Bất phương trình bậc 2</option>
            </select>
          </div>
          <div id="eqInputs"></div>
          <button class="btn btn-primary" id="solveBtn">${getIcon('calculator')} Giải</button>
        </div>
        <div class="equation-result" id="equationResult"></div>
      </div>
    `;

    const typeSelect = container.querySelector('#eqType');
    const inputsDiv = container.querySelector('#eqInputs');

    function updateInputs() {
      const type = typeSelect.value;
      let html = '';

      switch (type) {
        case 'linear':
          html = `
            <div class="input-group"><label class="form-label">a</label><input type="number" id="a" class="input" value="2" step="any"></div>
            <div class="input-group"><label class="form-label">b</label><input type="number" id="b" class="input" value="3" step="any"></div>
          `;
          break;
        case 'quadratic':
          html = `
            <div class="input-group"><label class="form-label">a</label><input type="number" id="a" class="input" value="1" step="any"></div>
            <div class="input-group"><label class="form-label">b</label><input type="number" id="b" class="input" value="-5" step="any"></div>
            <div class="input-group"><label class="form-label">c</label><input type="number" id="c" class="input" value="6" step="any"></div>
          `;
          break;
        case 'cubic':
          html = `
            <div class="input-group"><label class="form-label">a</label><input type="number" id="a" class="input" value="1" step="any"></div>
            <div class="input-group"><label class="form-label">b</label><input type="number" id="b" class="input" value="-6" step="any"></div>
            <div class="input-group"><label class="form-label">c</label><input type="number" id="c" class="input" value="11" step="any"></div>
            <div class="input-group"><label class="form-label">d</label><input type="number" id="d" class="input" value="-6" step="any"></div>
          `;
          break;
        case 'system2':
          html = `
            <div class="input-group"><label class="form-label">a₁</label><input type="number" id="a1" class="input" value="2" step="any"></div>
            <div class="input-group"><label class="form-label">b₁</label><input type="number" id="b1" class="input" value="3" step="any"></div>
            <div class="input-group"><label class="form-label">c₁</label><input type="number" id="c1" class="input" value="8" step="any"></div>
            <div class="input-group"><label class="form-label">a₂</label><input type="number" id="a2" class="input" value="1" step="any"></div>
            <div class="input-group"><label class="form-label">b₂</label><input type="number" id="b2" class="input" value="-1" step="any"></div>
            <div class="input-group"><label class="form-label">c₂</label><input type="number" id="c2" class="input" value="1" step="any"></div>
          `;
          break;
        case 'system3':
          html = `
            <div class="input-group"><label class="form-label">a₁</label><input type="number" id="a1" class="input" value="1" step="any"></div>
            <div class="input-group"><label class="form-label">b₁</label><input type="number" id="b1" class="input" value="2" step="any"></div>
            <div class="input-group"><label class="form-label">c₁</label><input type="number" id="c1" class="input" value="3" step="any"></div>
            <div class="input-group"><label class="form-label">d₁</label><input type="number" id="d1" class="input" value="6" step="any"></div>
            <div class="input-group"><label class="form-label">a₂</label><input type="number" id="a2" class="input" value="2" step="any"></div>
            <div class="input-group"><label class="form-label">b₂</label><input type="number" id="b2" class="input" value="-1" step="any"></div>
            <div class="input-group"><label class="form-label">c₂</label><input type="number" id="c2" class="input" value="1" step="any"></div>
            <div class="input-group"><label class="form-label">d₂</label><input type="number" id="d2" class="input" value="3" step="any"></div>
            <div class="input-group"><label class="form-label">a₃</label><input type="number" id="a3" class="input" value="3" step="any"></div>
            <div class="input-group"><label class="form-label">b₃</label><input type="number" id="b3" class="input" value="1" step="any"></div>
            <div class="input-group"><label class="form-label">c₃</label><input type="number" id="c3" class="input" value="-2" step="any"></div>
            <div class="input-group"><label class="form-label">d₃</label><input type="number" id="d3" class="input" value="4" step="any"></div>
          `;
          break;
        case 'inequality':
          html = `
            <div class="input-group"><label class="form-label">a</label><input type="number" id="a" class="input" value="1" step="any"></div>
            <div class="input-group"><label class="form-label">b</label><input type="number" id="b" class="input" value="-3" step="any"></div>
            <div class="input-group"><label class="form-label">c</label><input type="number" id="c" class="input" value="2" step="any"></div>
            <div class="input-group"><label class="form-label">Dấu</label>
              <select id="ineqSign" class="select">
                <option value=">">&gt; 0</option>
                <option value=">=">&ge; 0</option>
                <option value="<">&lt; 0</option>
                <option value="<=">&le; 0</option>
              </select>
            </div>
          `;
          break;
      }
      inputsDiv.innerHTML = html;
    }

    function solve() {
      const type = typeSelect.value;
      const resultDiv = container.querySelector('#equationResult');
      let result = '';

      try {
        switch (type) {
          case 'linear': {
            const a = parseFloat(document.getElementById('a').value) || 0;
            const b = parseFloat(document.getElementById('b').value) || 0;
            if (a === 0) {
              result = b === 0 ? 'Vô số nghiệm' : 'Vô nghiệm';
            } else {
              result = `x = ${(-b / a).toFixed(4)}`;
            }
            break;
          }
          case 'quadratic': {
            const a = parseFloat(document.getElementById('a').value) || 0;
            const b = parseFloat(document.getElementById('b').value) || 0;
            const c = parseFloat(document.getElementById('c').value) || 0;
            if (a === 0) {
              result = 'Không phải phương trình bậc 2';
            } else {
              const delta = b * b - 4 * a * c;
              if (delta > 0) {
                const x1 = (-b - Math.sqrt(delta)) / (2 * a);
                const x2 = (-b + Math.sqrt(delta)) / (2 * a);
                result = `Δ = ${delta.toFixed(2)} > 0\nx₁ = ${x1.toFixed(4)}\nx₂ = ${x2.toFixed(4)}`;
              } else if (delta === 0) {
                const x = -b / (2 * a);
                result = `Δ = 0\nx = ${x.toFixed(4)} (nghiệm kép)`;
              } else {
                result = `Δ = ${delta.toFixed(2)} < 0\nVô nghiệm thực`;
              }
            }
            break;
          }
          case 'system2': {
            const a1 = parseFloat(document.getElementById('a1').value) || 0;
            const b1 = parseFloat(document.getElementById('b1').value) || 0;
            const c1 = parseFloat(document.getElementById('c1').value) || 0;
            const a2 = parseFloat(document.getElementById('a2').value) || 0;
            const b2 = parseFloat(document.getElementById('b2').value) || 0;
            const c2 = parseFloat(document.getElementById('c2').value) || 0;

            const D = a1 * b2 - a2 * b1;
            const Dx = c1 * b2 - c2 * b1;
            const Dy = a1 * c2 - a2 * c1;

            if (D === 0) {
              result = Dx === 0 && Dy === 0 ? 'Vô số nghiệm' : 'Vô nghiệm';
            } else {
              const x = Dx / D;
              const y = Dy / D;
              result = `D = ${D.toFixed(4)}\nx = ${x.toFixed(4)}\ny = ${y.toFixed(4)}`;
            }
            break;
          }
          default:
            result = 'Tính năng đang phát triển';
        }
      } catch (e) {
        result = 'Lỗi đầu vào: ' + e.message;
      }

      resultDiv.innerHTML = `<div class="result-box"><strong>Kết quả:</strong><pre>${result}</pre></div>`;
    }

    typeSelect.addEventListener('change', updateInputs);
    container.querySelector('#solveBtn').addEventListener('click', solve);

    updateInputs();
  }

  // =========================================
  // INITIALIZATION
  // =========================================
  function init() {
    console.log('[Lab] Initializing...');

    renderLabTools();
    renderGuides();

    // Events
    if (elements.closeViewportBtn) {
      elements.closeViewportBtn.addEventListener('click', closeTool);
    }

    // Update navigation
    if (window.Navigation) {
      window.Navigation.updateUserInfo();
    }

    console.log('[Lab] Initialized');
  }

  // =========================================
  // PUBLIC API
  // =========================================
  window.MS_Lab = {
    init,
    openTool,
    closeTool,
    getTools: () => LAB_TOOLS
  };

})();