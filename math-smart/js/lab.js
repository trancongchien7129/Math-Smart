/**
 * Math Smart - lab.js
 * Bộ công cụ mô phỏng theo các chương Toán 10.
 */

(function() {
  'use strict';

  const INEQUALITY_TOOL = {
    id: 'inequality-simulator',
    title: 'Miền nghiệm bất phương trình',
    description: 'Điều chỉnh hệ số và dấu để quan sát đường biên, miền nghiệm và cách thử một điểm.',
    category: 'Chương II · Đại số',
    guide: [
      'Điều chỉnh các hệ số a, b, c hoặc thay đổi dấu bất đẳng thức.',
      'Quan sát đường biên và nửa mặt phẳng được tô trên hệ trục tọa độ.',
      'Đọc giao điểm với hai trục và kết quả kiểm tra điểm ở phần bên dưới.',
      'Chọn Đặt lại để khôi phục a = 1, b = 1, c = 2 và dấu ≤.'
    ]
  };

  const TOOLS = [
    INEQUALITY_TOOL,
    {
      id: 'vector',
      title: 'Vectơ',
      description: 'Tạo vectơ, cộng, trừ, tính độ dài, tích vô hướng và góc giữa hai vectơ.',
      category: 'Chương IV · Hình học',
      guide: ['Nhập tọa độ hai vectơ.', 'Chọn phép toán cần quan sát.', 'Theo dõi vectơ kết quả và các thông số trên mặt phẳng.']
    },
    {
      id: 'graph',
      title: 'Đồ thị hàm số',
      description: 'Vẽ đồ thị hàm tuyến tính, bậc hai, giá trị tuyệt đối hoặc hàm tự nhập.',
      category: 'Chương I–III · Hàm số',
      guide: ['Chọn dạng hàm hoặc nhập công thức theo biến x.', 'Điều chỉnh miền hiển thị trục hoành.', 'Quan sát đồ thị, trục tọa độ và giá trị tại điểm chỉ định.']
    },
    {
      id: 'probability',
      title: 'Xác suất thử nghiệm',
      description: 'Tung đồng xu và xúc xắc nhiều lần, xem tần số và xác suất thực nghiệm.',
      category: 'Chương V · Xác suất',
      guide: ['Chọn đồng xu hoặc xúc xắc.', 'Nhập số lần thử và bấm thực hiện.', 'So sánh tần số thu được với xác suất lí thuyết.']
    },
    {
      id: 'statistics',
      title: 'Mẫu số liệu',
      description: 'Nhập dữ liệu để tính trung bình, trung vị, mốt, phương sai và độ lệch chuẩn.',
      category: 'Chương V · Thống kê',
      guide: ['Nhập các số cách nhau bởi dấu phẩy hoặc khoảng trắng.', 'Xem bảng tần số và biểu đồ cột.', 'Phân tích các số đặc trưng xu thế trung tâm và độ phân tán.']
    },
    {
      id: 'triangle',
      title: 'Tam giác và hệ thức lượng',
      description: 'Tính cạnh, góc, chu vi, diện tích bằng định lí côsin và định lí sin.',
      category: 'Chương III · Hình học',
      guide: ['Nhập các dữ kiện đã biết của tam giác.', 'Sử dụng định lí côsin hoặc sin để tính số đo còn lại.', 'Kiểm tra kết quả diện tích và điều kiện tồn tại tam giác.']
    },
    {
      id: 'sets',
      title: 'Tập hợp và biểu đồ Ven',
      description: 'Nhập hai tập hợp để tìm phần giao, hợp, hiệu và phần bù tương đối.',
      category: 'Chương I · Tập hợp',
      guide: ['Nhập phần tử của hai tập hợp.', 'Chọn tập hợp phổ S để tính phần bù.', 'Quan sát kết quả bằng biểu đồ Ven và dạng liệt kê.']
    }
  ];

  let activeTool = false;
  let activeToolButton = null;

  const elements = {
    labToolsGrid: document.getElementById('labToolsGrid'),
    labViewportSection: document.getElementById('labViewportSection'),
    viewportTitle: document.getElementById('viewportTitle'),
    viewportContainer: document.getElementById('viewportContainer'),
    labError: document.getElementById('labError'),
    closeViewportBtn: document.getElementById('closeViewportBtn'),
    guidesAccordion: document.getElementById('guidesAccordion')
  };

  function getToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function renderToolCard() {
    elements.labToolsGrid.innerHTML = TOOLS.map(tool => `
      <button class="lab-tool-card" type="button" data-tool="${tool.id}">
        <span class="lab-tool-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            ${toolIcon(tool.id)}
          </svg>
        </span>
        <span class="lab-tool-title">${tool.title}</span>
        <span class="lab-tool-desc">${tool.description}</span>
        <span class="lab-tool-tags"><span class="lab-tool-tag">${tool.category}</span></span>
      </button>
    `).join('');
  }

  function toolIcon(id) {
    const icons = {
      'inequality-simulator': '<path d="M3 19h18M5 16l5-6 4 3 5-7"/><path d="M15 6h4v4"/>',
      vector: '<path d="M4 18 18 4"/><path d="m12 4 6 0 0 6"/>',
      graph: '<path d="M3 19h18M5 18V5"/><path d="M5 15c4-10 8 3 14-9"/>',
      probability: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1"/><circle cx="16" cy="16" r="1"/><circle cx="12" cy="12" r="1"/>',
      statistics: '<path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7"/>',
      triangle: '<path d="m12 3 9 16H3z"/><path d="M12 3v16"/>',
      sets: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>'
    };
    return icons[id] || icons.graph;
  }

  function renderGuide() {
    elements.guidesAccordion.innerHTML = TOOLS.map(tool => `
      <div class="accordion-item">
        <button class="accordion-header" type="button" aria-expanded="false" aria-controls="${tool.id}-guide">
          <span>${tool.title}</span>
          <span aria-hidden="true">⌄</span>
        </button>
        <div class="accordion-content" id="${tool.id}-guide" role="region">
          <div class="accordion-content-inner">
            <ol class="guide-steps">
              ${tool.guide.map(step => `<li>${step}</li>`).join('')}
            </ol>
            <div class="guide-actions">
              <button class="btn btn-primary btn-sm" type="button" data-open-tool="${tool.id}">Thử ngay</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  function openTool(button) {
    const id = button?.dataset?.tool || button?.dataset?.openTool;
    const tool = TOOLS.find(item => item.id === id) || INEQUALITY_TOOL;
    window.MS_Supabase?.recordLearningActivity?.();
    activeTool = true;
    activeToolButton = button || activeToolButton;
    elements.viewportTitle.textContent = tool.title;
    elements.labViewportSection.classList.remove('hidden');
    elements.labError.classList.add('hidden');
    try {
      if (tool.id === 'inequality-simulator') renderInequalitySimulator(elements.viewportContainer);
      if (tool.id === 'vector') renderVector(elements.viewportContainer);
      if (tool.id === 'graph') renderGraph(elements.viewportContainer);
      if (tool.id === 'probability') renderProbability(elements.viewportContainer);
      if (tool.id === 'statistics') renderStatistics(elements.viewportContainer);
      if (tool.id === 'triangle') renderTriangle(elements.viewportContainer);
      if (tool.id === 'sets') renderSets(elements.viewportContainer);
    } catch (error) {
      console.error(error);
      elements.labError.classList.remove('hidden');
      elements.viewportContainer.innerHTML = '';
    }
    elements.labViewportSection.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  }

  function closeTool() {
    activeTool = false;
    elements.labViewportSection.classList.add('hidden');
    elements.viewportContainer.innerHTML = '';
    if (activeToolButton?.isConnected) activeToolButton.focus();
  }

  function renderInequalitySimulator(container) {
    container.innerHTML = `
      <div class="tool-panel inequality-simulator">
        <p class="lab-intro">Thay đổi hệ số để tìm hiểu đường thẳng biên chia mặt phẳng thành hai nửa như thế nào. Đồ thị biểu diễn bất phương trình <strong>ax + by</strong> so sánh với c trong khung tọa độ từ −10 đến 10.</p>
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
          <button type="button" class="btn btn-secondary inequality-reset" id="inequalityReset">Đặt lại</button>
        </div>
        <div class="inequality-formula" id="inequalityFormula" aria-live="polite"></div>
        <div class="inequality-canvas-wrap">
          <canvas id="inequalityCanvas" role="img" aria-label="Đồ thị miền nghiệm bất phương trình"></canvas>
        </div>
        <div class="inequality-results">
          <h3 class="inequality-results-title">Kết quả quan sát</h3>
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
          <p class="inequality-notice" id="inequalityNotice" role="status" aria-live="polite"></p>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#inequalityCanvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context is unavailable.');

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
      const pixelRatio = window.devicePixelRatio || 1;
      const cssWidth = canvas.clientWidth || container.clientWidth || 800;
      const width = Math.max(1, Math.round(cssWidth * pixelRatio));
      const height = Math.round(width * 0.625);
      canvas.width = width;
      canvas.height = height;

      const plot = {
        left: width * 0.0725,
        top: height * 0.048,
        width: width * 0.825,
        height: height * 0.856
      };
      const toCanvas = (x, y) => ({
        x: plot.left + ((x + 10) / 20) * plot.width,
        y: plot.top + ((10 - y) / 20) * plot.height
      });
      const residual = ([x, y]) => a * x + b * y - c;
      const intersections = [];
      const addIntersection = (x, y) => {
        if (x < -10.0001 || x > 10.0001 || y < -10.0001 || y > 10.0001) return;
        if (!intersections.some(point => Math.abs(point.x - x) < 0.0001 && Math.abs(point.y - y) < 0.0001)) {
          intersections.push({ x, y });
        }
      };

      context.clearRect(0, 0, width, height);
      context.fillStyle = getToken('--bg-card');
      context.fillRect(0, 0, width, height);

      context.strokeStyle = getToken('--canvas-grid');
      context.lineWidth = Math.max(1, pixelRatio * 0.5);
      for (let tick = -10; tick <= 10; tick++) {
        const vertical = toCanvas(tick, 0);
        const horizontal = toCanvas(0, tick);
        context.beginPath();
        context.moveTo(vertical.x, plot.top);
        context.lineTo(vertical.x, plot.top + plot.height);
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
          addIntersection(-10, (c + 10 * a) / b);
          addIntersection(10, (c - 10 * a) / b);
        }
        if (a !== 0) {
          addIntersection((c + 10 * b) / a, -10);
          addIntersection((c - 10 * b) / a, 10);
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
      context.lineWidth = Math.max(1, pixelRatio);
      const origin = toCanvas(0, 0);
      context.beginPath();
      context.moveTo(plot.left, origin.y);
      context.lineTo(plot.left + plot.width, origin.y);
      context.moveTo(origin.x, plot.top);
      context.lineTo(origin.x, plot.top + plot.height);
      context.stroke();

      const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const tokenFontSize = Number.parseFloat(getToken('--font-size-xs')) || 0.75;
      context.fillStyle = getToken('--text-secondary');
      context.font = `${Math.max(1, Math.round(tokenFontSize * rootFontSize * pixelRatio))}px ${getComputedStyle(document.body).fontFamily}`;
      context.textAlign = 'center';
      context.textBaseline = 'top';
      for (let tick = -10; tick <= 10; tick += 2) {
        const point = toCanvas(tick, 0);
        if (tick !== 0) context.fillText(String(tick), point.x, origin.y + pixelRatio * 3);
      }
      context.textAlign = 'right';
      context.textBaseline = 'middle';
      for (let tick = -10; tick <= 10; tick += 2) {
        const point = toCanvas(0, tick);
        if (tick !== 0) context.fillText(String(tick), origin.x - pixelRatio * 4, point.y);
      }
      context.textAlign = 'left';
      context.textBaseline = 'bottom';
      context.fillText('x', plot.left + plot.width - pixelRatio * 3, origin.y - pixelRatio * 3);
      context.fillText('y', origin.x + pixelRatio * 4, plot.top + pixelRatio * 10);

      if (intersections.length >= 2) {
        const first = toCanvas(intersections[0].x, intersections[0].y);
        const second = toCanvas(intersections[1].x, intersections[1].y);
        context.beginPath();
        context.setLineDash(sign === '<' || sign === '>' ? [pixelRatio * 6, pixelRatio * 4] : []);
        context.strokeStyle = getToken('--canvas-primary');
        context.lineWidth = pixelRatio * 2;
        context.moveTo(first.x, first.y);
        context.lineTo(second.x, second.y);
        context.stroke();
        context.setLineDash([]);
      }

      const allZero = a === 0 && b === 0;
      const originOnBoundary = c === 0;
      const testPoint = originOnBoundary && !allZero
        ? (sign === '<=' || sign === '<' ? [-a, -b] : [a, b])
        : [0, 0];
      const testResult = satisfies(residual(testPoint), sign);
      const testPointLabel = originOnBoundary && !allZero ? 'P' : 'O';
      const testPointCanvas = toCanvas(testPoint[0], testPoint[1]);
      context.beginPath();
      context.arc(testPointCanvas.x, testPointCanvas.y, pixelRatio * 3, 0, Math.PI * 2);
      context.fillStyle = getToken('--primary-deep');
      context.fill();
      context.textAlign = 'left';
      context.textBaseline = 'bottom';
      context.fillText(testPointLabel, testPointCanvas.x + pixelRatio * 4, testPointCanvas.y - pixelRatio * 4);

      const relation = sign.replace('<=', '≤').replace('>=', '≥');
      const equation = `${format(a)}x ${b < 0 ? '−' : '+'} ${format(Math.abs(b))}y ${relation} ${format(c)}`;
      const xIntercept = () => {
        if (a !== 0) {
          const value = c / a;
          return Math.abs(value) > 10 ? `x = ${format(value)} (ngoài khung tọa độ)` : `(${format(value)}; 0)`;
        }
        return c === 0 ? 'Mọi điểm trên trục Ox' : 'Không có giao điểm';
      };
      const yIntercept = () => {
        if (b !== 0) {
          const value = c / b;
          return Math.abs(value) > 10 ? `y = ${format(value)} (ngoài khung tọa độ)` : `(0; ${format(value)})`;
        }
        return c === 0 ? 'Mọi điểm trên trục Oy' : 'Không có giao điểm';
      };

      container.querySelector('#inequalityAValue').textContent = format(a);
      container.querySelector('#inequalityBValue').textContent = format(b);
      container.querySelector('#inequalityCValue').textContent = format(c);
      container.querySelector('#inequalityFormula').textContent = equation;
      container.querySelector('#inequalityXIntercept').textContent = xIntercept();
      container.querySelector('#inequalityYIntercept').textContent = yIntercept();
      container.querySelector('#inequalityTestPoint').textContent =
        `${testPointLabel}(${format(testPoint[0])}; ${format(testPoint[1])}) ${testResult ? 'thuộc' : 'không thuộc'} miền nghiệm`;
      container.querySelector('#inequalityConclusion').textContent = allZero
        ? (satisfies(-c, sign) ? 'Miền nghiệm là toàn mặt phẳng' : 'Miền nghiệm rỗng')
        : (testResult ? 'Điểm kiểm tra thuộc miền nghiệm' : 'Điểm kiểm tra không thuộc miền nghiệm');
      const notice = container.querySelector('#inequalityNotice');
      notice.textContent = allZero
        ? 'Vì a = b = 0, bất phương trình không tạo đường biên; kết quả áp dụng cho toàn mặt phẳng.'
        : originOnBoundary
          ? 'Đường biên đi qua O(0; 0); đã dùng điểm kiểm tra khác O.'
          : intersections.length === 0
            ? 'Đường biên nằm ngoài khung tọa độ; miền nghiệm vẫn được xác định theo bất phương trình.'
            : '';
      canvas.setAttribute('aria-label', `Đồ thị miền nghiệm ${equation}`);
    }

    Object.values(controls).forEach(control => control.addEventListener('input', render));
    canvas.addEventListener('resize', render);
    container.querySelector('#inequalityReset').addEventListener('click', () => {
      controls.a.value = '1';
      controls.b.value = '1';
      controls.c.value = '2';
      controls.sign.value = '<=';
      render();
    });
    render();
  }

  function setupCanvas(container, canvasId) {
    const canvas = container.querySelector(canvasId);
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context is unavailable.');
    function resize() {
      const pixelRatio = window.devicePixelRatio || 1;
      const cssWidth = canvas.clientWidth || container.clientWidth || 800;
      canvas.width = Math.max(1, Math.round(cssWidth * pixelRatio));
      canvas.height = Math.max(1, Math.round(canvas.width * 0.625));
      return pixelRatio;
    }
    return { canvas, context, resize };
  }

  function installNumberSteppers(container) {
    container.querySelectorAll('input[type="number"]').forEach(input => {
      if (input.closest('.lab-stepper')) return;
      const step = Number(input.step) || 1;
      const min = input.hasAttribute('min') ? Number(input.min) : null;
      const max = input.hasAttribute('max') ? Number(input.max) : null;
      const stepper = document.createElement('div');
      stepper.className = 'lab-stepper';
      const decrease = document.createElement('button');
      decrease.type = 'button';
      decrease.className = 'lab-stepper-btn';
      decrease.setAttribute('aria-label', `Giảm ${input.id}`);
      decrease.textContent = '−';
      const increase = document.createElement('button');
      increase.type = 'button';
      increase.className = 'lab-stepper-btn';
      increase.setAttribute('aria-label', `Tăng ${input.id}`);
      increase.textContent = '+';
      input.classList.add('lab-stepper-value');
      input.parentNode.insertBefore(stepper, input);
      stepper.append(decrease, input, increase);

      const update = direction => {
        const current = Number(input.value) || 0;
        let next = current + direction * step;
        if (min !== null) next = Math.max(min, next);
        if (max !== null) next = Math.min(max, next);
        const decimals = (String(step).split('.')[1] || '').length;
        input.value = decimals ? next.toFixed(decimals) : String(next);
        input.dispatchEvent(new Event('input', { bubbles: true }));
      };
      decrease.addEventListener('click', () => update(-1));
      increase.addEventListener('click', () => update(1));
    });
  }

  function drawGrid(context, canvas, xMin, xMax, yMin, yMax) {
    const grid = getToken('--canvas-grid');
    const axis = getToken('--canvas-axis');
    const left = canvas.width * 0.07;
    const right = canvas.width * 0.96;
    const top = canvas.height * 0.06;
    const bottom = canvas.height * 0.92;
    const toX = x => left + (x - xMin) / (xMax - xMin) * (right - left);
    const toY = y => bottom - (y - yMin) / (yMax - yMin) * (bottom - top);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = getToken('--bg-card');
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = grid;
    context.lineWidth = 1;
    for (let x = Math.ceil(xMin); x <= xMax; x++) {
      context.beginPath();
      context.moveTo(toX(x), top);
      context.lineTo(toX(x), bottom);
      context.stroke();
    }
    for (let y = Math.ceil(yMin); y <= yMax; y++) {
      context.beginPath();
      context.moveTo(left, toY(y));
      context.lineTo(right, toY(y));
      context.stroke();
    }
    context.strokeStyle = axis;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(left, toY(0));
    context.lineTo(right, toY(0));
    context.moveTo(toX(0), top);
    context.lineTo(toX(0), bottom);
    context.stroke();
    return { left, right, top, bottom, toX, toY };
  }

  function renderVector(container) {
    container.innerHTML = `
      <div class="tool-panel lab-workbench">
        <div class="lab-controls lab-controls-compact">
          <div class="lab-control"><label for="vectorAx">Vectơ A - x</label><input id="vectorAx" class="input" type="number" value="3" step="0.5"></div>
          <div class="lab-control"><label for="vectorAy">Vectơ A - y</label><input id="vectorAy" class="input" type="number" value="2" step="0.5"></div>
          <div class="lab-control"><label for="vectorBx">Vectơ B - x</label><input id="vectorBx" class="input" type="number" value="-1" step="0.5"></div>
          <div class="lab-control"><label for="vectorBy">Vectơ B - y</label><input id="vectorBy" class="input" type="number" value="4" step="0.5"></div>
          <button type="button" class="btn btn-secondary" id="vectorReset">Đặt lại</button>
        </div>
        <div class="lab-canvas-wrap"><canvas id="vectorCanvas" role="img" aria-label="Mặt phẳng biểu diễn hai vectơ"></canvas></div>
        <div class="lab-result-grid" id="vectorResults"></div>
      </div>`;
    installNumberSteppers(container);

    const { canvas, context, resize } = setupCanvas(container, '#vectorCanvas');
    const ids = ['vectorAx', 'vectorAy', 'vectorBx', 'vectorBy'];
    function drawArrow(plot, start, end, color, label) {
      const sx = plot.toX(start.x), sy = plot.toY(start.y);
      const ex = plot.toX(end.x), ey = plot.toY(end.y);
      const angle = Math.atan2(ey - sy, ex - sx);
      context.strokeStyle = color;
      context.fillStyle = color;
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(sx, sy);
      context.lineTo(ex, ey);
      context.stroke();
      context.beginPath();
      context.moveTo(ex, ey);
      context.lineTo(ex - 12 * Math.cos(angle - Math.PI / 6), ey - 12 * Math.sin(angle - Math.PI / 6));
      context.lineTo(ex - 12 * Math.cos(angle + Math.PI / 6), ey - 12 * Math.sin(angle + Math.PI / 6));
      context.closePath();
      context.fill();
      context.fillText(label, ex + 5, ey - 5);
    }
    function render() {
      resize();
      const a = { x: Number(container.querySelector('#vectorAx').value) || 0, y: Number(container.querySelector('#vectorAy').value) || 0 };
      const b = { x: Number(container.querySelector('#vectorBx').value) || 0, y: Number(container.querySelector('#vectorBy').value) || 0 };
      const sum = { x: a.x + b.x, y: a.y + b.y };
      const diff = { x: a.x - b.x, y: a.y - b.y };
      const dot = a.x * b.x + a.y * b.y;
      const lengthA = Math.hypot(a.x, a.y), lengthB = Math.hypot(b.x, b.y);
      const angle = lengthA && lengthB ? Math.acos(Math.max(-1, Math.min(1, dot / (lengthA * lengthB))) * 180 / Math.PI) : 0;
      const angleDegrees = lengthA && lengthB ? Math.acos(Math.max(-1, Math.min(1, dot / (lengthA * lengthB)))) * 180 / Math.PI : 0;
      const plot = drawGrid(context, canvas, -8, 8, -8, 8);
      context.font = '14px system-ui';
      drawArrow(plot, { x: 0, y: 0 }, a, getToken('--primary'), 'A');
      drawArrow(plot, { x: 0, y: 0 }, b, getToken('--warning'), 'B');
      drawArrow(plot, { x: 0, y: 0 }, sum, getToken('--success'), 'A + B');
      container.querySelector('#vectorResults').innerHTML = `
        <div class="lab-stat"><span>A + B</span><strong>(${sum.x}; ${sum.y})</strong></div>
        <div class="lab-stat"><span>A - B</span><strong>(${diff.x}; ${diff.y})</strong></div>
        <div class="lab-stat"><span>|A|</span><strong>${lengthA.toFixed(3)}</strong></div>
        <div class="lab-stat"><span>|B|</span><strong>${lengthB.toFixed(3)}</strong></div>
        <div class="lab-stat"><span>Tích vô hướng</span><strong>${dot.toFixed(3)}</strong></div>
        <div class="lab-stat"><span>Góc (A, B)</span><strong>${angleDegrees.toFixed(2)}°</strong></div>`;
      canvas.setAttribute('aria-label', `Vectơ A (${a.x}; ${a.y}), vectơ B (${b.x}; ${b.y}), tổng (${sum.x}; ${sum.y})`);
    }
    ids.forEach(id => container.querySelector('#' + id).addEventListener('input', render));
    container.querySelector('#vectorReset').addEventListener('click', () => {
      container.querySelector('#vectorAx').value = '3'; container.querySelector('#vectorAy').value = '2';
      container.querySelector('#vectorBx').value = '-1'; container.querySelector('#vectorBy').value = '4'; render();
    });
    render();
  }

  function renderGraph(container) {
    container.innerHTML = `
      <div class="tool-panel lab-workbench">
        <div class="lab-controls">
          <div class="lab-control"><label for="graphPreset">Dạng hàm</label><select id="graphPreset" class="select"><option value="linear">Bậc nhất</option><option value="quadratic">Bậc hai</option><option value="absolute">Giá trị tuyệt đối</option><option value="custom">Tự nhập</option></select></div>
          <div class="lab-control"><label for="graphA">Hệ số a</label><input id="graphA" class="input" type="number" value="1" step="0.1"></div>
          <div class="lab-control"><label for="graphB">Hệ số b</label><input id="graphB" class="input" type="number" value="0" step="0.1"></div>
          <div class="lab-control"><label for="graphC">Hệ số c</label><input id="graphC" class="input" type="number" value="0" step="0.1"></div>
          <div class="lab-control"><label for="graphFormula">Công thức y =</label><input id="graphFormula" class="input" type="text" value="sin(x)" placeholder="Ví dụ: 0.5*x*x-2"></div>
        </div>
        <div class="lab-canvas-wrap"><canvas id="graphCanvas" role="img" aria-label="Đồ thị hàm số"></canvas></div>
        <p class="lab-status" id="graphStatus" role="status"></p>
      </div>`;
    installNumberSteppers(container);

    const { canvas, context, resize } = setupCanvas(container, '#graphCanvas');
    function render() {
      resize();
      const preset = container.querySelector('#graphPreset').value;
      const a = Number(container.querySelector('#graphA').value) || 0;
      const b = Number(container.querySelector('#graphB').value) || 0;
      const c = Number(container.querySelector('#graphC').value) || 0;
      let expression = container.querySelector('#graphFormula').value.trim();
      let formula = preset === 'linear' ? `${a}x + ${b}` : preset === 'quadratic' ? `${a}x² + ${b}x + ${c}` : preset === 'absolute' ? `${a}|x| + ${b}` : `y = ${expression}`;
      let fn;
      if (preset === 'linear') fn = x => a * x + b;
      else if (preset === 'quadratic') fn = x => a * x * x + b * x + c;
      else if (preset === 'absolute') fn = x => a * Math.abs(x) + b;
      else {
        try {
          if (!/^[0-9x+\-*/().,\s^a-zA-Z]*$/.test(expression) ||
              !/^(?:[0-9x+\-*/().,\s]|sin|cos|tan|sqrt|abs|log|exp|\^)*$/i.test(expression)) {
            throw new Error('Unsupported formula');
          }
          const normalized = expression
            .replace(/\^/g, '**')
            .replace(/(\d|\))x/g, '$1*x')
            .replace(/\b(sin|cos|tan|sqrt|abs|log|exp)\b/g, 'Math.$1')
            .replace(/\babs\(/g, 'Math.abs(');
          fn = new Function('x', `with (Math) { return ${normalized}; }`);
          const test = fn(0);
          if (!Number.isFinite(test)) throw new Error('Formula must return a number');
        } catch (_) {
          fn = x => 0;
          formula += ' (công thức không hợp lệ)';
        }
      }
      const plot = drawGrid(context, canvas, -10, 10, -10, 10);
      context.strokeStyle = getToken('--primary');
      context.lineWidth = 3;
      context.beginPath();
      let started = false;
      for (let px = 0; px <= canvas.width; px += 1) {
        const x = -10 + px / canvas.width * 20;
        const y = fn(x);
        if (!Number.isFinite(y) || y < -10 || y > 10) { started = false; continue; }
        const sx = plot.toX(x), sy = plot.toY(y);
        if (!started) { context.moveTo(sx, sy); started = true; } else context.lineTo(sx, sy);
      }
      context.stroke();
      container.querySelector('#graphStatus').textContent = formula;
      canvas.setAttribute('aria-label', `Đồ thị ${formula}`);
    }
    container.querySelectorAll('input, select').forEach(control => control.addEventListener('input', render));
    render();
  }

  function renderProbability(container) {
    container.innerHTML = `
      <div class="tool-panel lab-workbench">
        <div class="lab-controls lab-controls-compact">
          <div class="lab-control"><label for="probType">Phương tiện</label><select id="probType" class="select"><option value="coin">Đồng xu</option><option value="die">Xúc xắc</option></select></div>
          <div class="lab-control"><label for="probTimes">Số lần thử</label><input id="probTimes" class="input" type="number" min="1" max="10000" value="100"></div>
          <button type="button" class="btn btn-primary" id="probRun">Thực hiện</button>
          <button type="button" class="btn btn-secondary" id="probReset">Xóa kết quả</button>
        </div>
        <div class="lab-canvas-wrap"><canvas id="probCanvas" role="img" aria-label="Biểu đồ tần số xác suất thử nghiệm"></canvas></div>
        <div class="lab-result-grid" id="probResults"></div>
      </div>`;
    installNumberSteppers(container);

    const { canvas, context, resize } = setupCanvas(container, '#probCanvas');
    let counts = null;
    function randomInt(max) {
      if (window.crypto?.getRandomValues) {
        const buffer = new Uint32Array(1);
        window.crypto.getRandomValues(buffer);
        return buffer[0] % max;
      }
      return Math.floor(Math.random() * max);
    }
    function run() {
      const type = container.querySelector('#probType').value;
      const total = Math.min(10000, Math.max(1, Number(container.querySelector('#probTimes').value) || 1));
      const labels = type === 'coin' ? ['Sấp', 'Ngửa'] : ['1', '2', '3', '4', '5', '6'];
      counts = Array(labels.length).fill(0);
      for (let i = 0; i < total; i++) counts[randomInt(labels.length)]++;
      resize();
      const plot = drawGrid(context, canvas, 0, labels.length + 1, 0, Math.max(1, total));
      const barWidth = (plot.right - plot.left) / (labels.length + 1) * 0.58;
      counts.forEach((count, index) => {
        const x = index + 1;
        const sx = plot.toX(x);
        const top = plot.toY(count);
        context.fillStyle = index % 2 ? getToken('--success') : getToken('--primary');
        context.fillRect(sx - barWidth / 2, top, barWidth, plot.bottom - top);
        context.fillStyle = getToken('--text-primary');
        context.textAlign = 'center';
        context.fillText(labels[index], sx, plot.bottom + 18);
        context.fillText(String(count), sx, top - 8);
      });
      const theoretical = type === 'coin' ? 0.5 : 1 / 6;
      container.querySelector('#probResults').innerHTML = counts.map((count, index) => `
        <div class="lab-stat"><span>${labels[index]}: ${count}/${total}</span><strong>${(count / total * 100).toFixed(2)}%</strong><small>Lý thuyết ${(theoretical * 100).toFixed(2)}%</small></div>
      `).join('');
      canvas.setAttribute('aria-label', `Kết quả ${total} lần thử ${type === 'coin' ? 'tung đồng xu' : 'tung xúc xắc'}`);
    }
    container.querySelector('#probRun').addEventListener('click', run);
    container.querySelector('#probReset').addEventListener('click', () => {
      counts = null;
      resize();
      drawGrid(context, canvas, 0, 7, 0, 10);
      container.querySelector('#probResults').innerHTML = '<p class="lab-status">Chưa có kết quả thử nghiệm.</p>';
    });
    run();
  }

  function renderStatistics(container) {
    container.innerHTML = `
      <div class="tool-panel lab-workbench">
        <div class="lab-controls">
          <div class="lab-control lab-control-wide"><label for="statsInput">Mẫu số liệu</label><textarea id="statsInput" class="input lab-textarea" rows="3">12, 15, 15, 18, 20, 22, 25, 25, 25, 30</textarea></div>
          <button type="button" class="btn btn-primary" id="statsRun">Tính toán</button>
        </div>
        <div class="lab-canvas-wrap"><canvas id="statsCanvas" role="img" aria-label="Biểu đồ tần số mẫu số liệu"></canvas></div>
        <div class="lab-result-grid" id="statsResults"></div>
      </div>`;

    const { canvas, context, resize } = setupCanvas(container, '#statsCanvas');
    function calculate() {
      const raw = container.querySelector('#statsInput').value;
      const values = raw.split(/[\s,;]+/).map(Number).filter(value => Number.isFinite(value));
      if (!values.length) {
        container.querySelector('#statsResults').innerHTML = '<p class="lab-status">Hãy nhập ít nhất một số hợp lệ.</p>';
        return;
      }
      const sorted = [...values].sort((a, b) => a - b);
      const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
      const middle = Math.floor(sorted.length / 2);
      const median = sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
      const frequencies = new Map();
      sorted.forEach(value => frequencies.set(value, (frequencies.get(value) || 0) + 1));
      const maxFrequency = Math.max(...frequencies.values());
      const modes = [...frequencies].filter(([, count]) => count === maxFrequency).map(([value]) => value);
      const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
      const standardDeviation = Math.sqrt(variance);
      const range = sorted[sorted.length - 1] - sorted[0];
      resize();
      const entries = [...frequencies.entries()];
      const min = Math.min(...entries.map(([value]) => value));
      const max = Math.max(...entries.map(([value]) => value));
      const plot = drawGrid(context, canvas, min - 1, max + 1, 0, maxFrequency);
      const step = entries.length > 1 ? (plot.right - plot.left) / entries.length : (plot.right - plot.left);
      entries.forEach(([value, count], index) => {
        const x = entries.length > 1 ? plot.left + step * (index + 0.5) : (plot.left + plot.right) / 2;
        const top = plot.toY(count);
        context.fillStyle = getToken('--primary');
        context.fillRect(x - Math.max(5, step * 0.32), top, Math.max(10, step * 0.64), plot.bottom - top);
        context.fillStyle = getToken('--text-primary');
        context.textAlign = 'center';
        context.fillText(String(value), x, plot.bottom + 18);
      });
      container.querySelector('#statsResults').innerHTML = `
        <div class="lab-stat"><span>Trung bình cộng</span><strong>${mean.toFixed(3)}</strong></div>
        <div class="lab-stat"><span>Trung vị</span><strong>${median}</strong></div>
        <div class="lab-stat"><span>Mốt</span><strong>${modes.join(', ')}</strong></div>
        <div class="lab-stat"><span>Khoảng biến thiên</span><strong>${range}</strong></div>
        <div class="lab-stat"><span>Phương sai</span><strong>${variance.toFixed(3)}</strong></div>
        <div class="lab-stat"><span>Độ lệch chuẩn</span><strong>${standardDeviation.toFixed(3)}</strong></div>`;
      canvas.setAttribute('aria-label', `Biểu đồ tần số của ${values.length} số liệu`);
    }
    container.querySelector('#statsRun').addEventListener('click', calculate);
    container.querySelector('#statsInput').addEventListener('input', calculate);
    calculate();
  }

  function renderTriangle(container) {
    container.innerHTML = `
      <div class="tool-panel lab-workbench">
        <div class="lab-controls lab-controls-compact">
          <div class="lab-control"><label for="triangleA">Cạnh a</label><input id="triangleA" class="input" type="number" min="0" step="0.1" value="5"></div>
          <div class="lab-control"><label for="triangleB">Cạnh b</label><input id="triangleB" class="input" type="number" min="0" step="0.1" value="7"></div>
          <div class="lab-control"><label for="triangleC">Cạnh c</label><input id="triangleC" class="input" type="number" min="0" step="0.1" value="8"></div>
          <div class="lab-control"><label for="triangleAngle">Góc C (độ)</label><input id="triangleAngle" class="input" type="number" min="0" max="180" step="1" value="60"></div>
          <button type="button" class="btn btn-primary" id="triangleCalculate">Tính</button>
        </div>
        <div class="lab-canvas-wrap"><canvas id="triangleCanvas" role="img" aria-label="Hình tam giác mô phỏng"></canvas></div>
        <div class="lab-result-grid" id="triangleResults"></div>
      </div>`;
    installNumberSteppers(container);

    const { canvas, context, resize } = setupCanvas(container, '#triangleCanvas');
    function calculate() {
      let a = Number(container.querySelector('#triangleA').value);
      let b = Number(container.querySelector('#triangleB').value);
      let c = Number(container.querySelector('#triangleC').value);
      const angleCInput = Number(container.querySelector('#triangleAngle').value);
      let message = '';
      if (a > 0 && b > 0 && c <= 0 && angleCInput > 0 && angleCInput < 180) {
        c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(angleCInput * Math.PI / 180));
        container.querySelector('#triangleC').value = c.toFixed(2);
        message = 'Đã tính cạnh c bằng định lí côsin.';
      }
      if (!(a > 0 && b > 0 && c > 0) || !(a + b > c && b + c > a && c + a > b)) {
        container.querySelector('#triangleResults').innerHTML = '<p class="lab-status">Tam giác không hợp lệ. Kiểm tra ba cạnh hoặc góc xen giữa.</p>';
        return;
      }
      const cosA = (b * b + c * c - a * a) / (2 * b * c);
      const cosB = (a * a + c * c - b * b) / (2 * a * c);
      const cosC = (a * a + b * b - c * c) / (2 * a * b);
      const angleA = Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI;
      const angleB = Math.acos(Math.max(-1, Math.min(1, cosB))) * 180 / Math.PI;
      const angleC = Math.acos(Math.max(-1, Math.min(1, cosC))) * 180 / Math.PI;
      const perimeter = a + b + c;
      const s = perimeter / 2;
      const area = Math.sqrt(Math.max(0, s * (s - a) * (s - b) * (s - c)));

      resize();
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = getToken('--bg-card');
      context.fillRect(0, 0, canvas.width, canvas.height);
      const margin = canvas.width * 0.12;
      const scale = Math.min((canvas.width - 2 * margin) / c, canvas.height * 0.7 / b);
      const A = { x: margin, y: canvas.height * 0.82 };
      const B = { x: margin + c * scale, y: canvas.height * 0.82 };
      const cosInternalA = (b * b + c * c - a * a) / (2 * b * c);
      const height = b * scale * Math.sqrt(Math.max(0, 1 - cosInternalA * cosInternalA));
      const C = { x: margin + b * scale * cosInternalA, y: canvas.height * 0.82 - height };
      context.strokeStyle = getToken('--primary');
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(A.x, A.y); context.lineTo(B.x, B.y); context.lineTo(C.x, C.y); context.closePath(); context.stroke();
      context.fillStyle = getToken('--text-primary');
      context.textAlign = 'center';
      context.fillText('A', A.x - 10, A.y + 18);
      context.fillText('B', B.x + 10, B.y + 18);
      context.fillText('C', C.x, C.y - 10);
      context.fillText(`a=${a.toFixed(2)}  b=${b.toFixed(2)}  c=${c.toFixed(2)}`, canvas.width / 2, 28);

      container.querySelector('#triangleResults').innerHTML = `
        <div class="lab-stat"><span>Góc A</span><strong>${angleA.toFixed(2)}°</strong></div>
        <div class="lab-stat"><span>Góc B</span><strong>${angleB.toFixed(2)}°</strong></div>
        <div class="lab-stat"><span>Góc C</span><strong>${angleC.toFixed(2)}°</strong></div>
        <div class="lab-stat"><span>Chu vi</span><strong>${perimeter.toFixed(3)}</strong></div>
        <div class="lab-stat"><span>Diện tích</span><strong>${area.toFixed(3)}</strong></div>
        ${message ? `<p class="lab-status">${message}</p>` : ''}`;
      canvas.setAttribute('aria-label', `Tam giác cạnh a ${a}, b ${b}, c ${c}; diện tích ${area.toFixed(2)}`);
    }
    container.querySelector('#triangleCalculate').addEventListener('click', calculate);
    container.querySelectorAll('.lab-controls input').forEach(input => input.addEventListener('input', calculate));
    calculate();
  }

  function renderSets(container) {
    container.innerHTML = `
      <div class="tool-panel lab-workbench">
        <div class="lab-controls">
          <div class="lab-control lab-control-wide"><label for="setA">Tập A</label><input id="setA" class="input" value="1, 2, 3, 4"></div>
          <div class="lab-control lab-control-wide"><label for="setB">Tập B</label><input id="setB" class="input" value="3, 4, 5, 6"></div>
          <div class="lab-control lab-control-wide"><label for="setUniversal">Tập phổ S</label><input id="setUniversal" class="input" value="1, 2, 3, 4, 5, 6, 7"></div>
        </div>
        <div class="lab-canvas-wrap"><canvas id="setCanvas" role="img" aria-label="Biểu đồ Ven hai tập hợp"></canvas></div>
        <div class="lab-result-grid" id="setResults"></div>
      </div>`;

    const { canvas, context, resize } = setupCanvas(container, '#setCanvas');
    function parseSet(value) {
      return [...new Set(value.split(/[\s,;]+/).map(item => item.trim()).filter(Boolean))];
    }
    function render() {
      const A = parseSet(container.querySelector('#setA').value);
      const B = parseSet(container.querySelector('#setB').value);
      const S = parseSet(container.querySelector('#setUniversal').value);
      const intersection = A.filter(value => B.includes(value));
      const union = [...new Set([...A, ...B])];
      const difference = A.filter(value => !B.includes(value));
      const complement = S.filter(value => !A.includes(value));
      resize();
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = getToken('--bg-card');
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.strokeStyle = getToken('--primary');
      context.fillStyle = getToken('--canvas-primary-fill-soft');
      context.lineWidth = 3;
      context.beginPath();
      context.arc(canvas.width * 0.38, canvas.height * 0.52, canvas.height * 0.28, 0, Math.PI * 2);
      context.fill(); context.stroke();
      context.strokeStyle = getToken('--success');
      context.fillStyle = 'rgba(74, 222, 128, 0.18)';
      context.beginPath();
      context.arc(canvas.width * 0.62, canvas.height * 0.52, canvas.height * 0.28, 0, Math.PI * 2);
      context.fill(); context.stroke();
      context.fillStyle = getToken('--text-primary');
      context.textAlign = 'center';
      context.font = '14px system-ui';
      context.fillText(`A: ${A.join(', ')}`, canvas.width * 0.31, canvas.height * 0.48);
      context.fillText(`A ∩ B: ${intersection.join(', ') || '∅'}`, canvas.width * 0.5, canvas.height * 0.57);
      context.fillText(`B: ${B.join(', ')}`, canvas.width * 0.69, canvas.height * 0.48);
      context.fillText(`S: ${S.join(', ')}`, canvas.width * 0.5, canvas.height * 0.12);
      container.querySelector('#setResults').innerHTML = `
        <div class="lab-stat"><span>A ∩ B</span><strong>{${intersection.join('; ') || '∅'}}</strong></div>
        <div class="lab-stat"><span>A ∪ B</span><strong>{${union.join('; ')}}</strong></div>
        <div class="lab-stat"><span>A \\ B</span><strong>{${difference.join('; ') || '∅'}}</strong></div>
        <div class="lab-stat"><span>C_SA</span><strong>{${complement.join('; ') || '∅'}}</strong></div>`;
      canvas.setAttribute('aria-label', `Tập A giao B bằng ${intersection.join(', ') || 'rỗng'}`);
    }
    container.querySelectorAll('input').forEach(input => input.addEventListener('input', render));
    render();
  }

  function bindEvents() {
    elements.labToolsGrid.addEventListener('click', event => {
      const button = event.target instanceof Element ? event.target.closest('[data-tool]') : null;
      if (button) openTool(button);
    });
    elements.guidesAccordion.addEventListener('click', event => {
      const button = event.target instanceof Element ? event.target.closest('[data-open-tool]') : null;
      if (button) openTool(button);
      const header = event.target instanceof Element ? event.target.closest('.accordion-header') : null;
      if (header) {
        const expanded = header.getAttribute('aria-expanded') === 'true';
        header.setAttribute('aria-expanded', String(!expanded));
        header.closest('.accordion-item').classList.toggle('open', !expanded);
      }
    });
    elements.closeViewportBtn.addEventListener('click', closeTool);
    window.addEventListener('resize', () => {
      if (activeTool) {
        const canvas = elements.viewportContainer.querySelector('#inequalityCanvas');
        if (canvas) canvas.dispatchEvent(new Event('resize'));
        else if (elements.viewportContainer.querySelector('canvas')) {
          const activeId = activeToolButton?.dataset?.tool || activeToolButton?.dataset?.openTool;
          const button = activeId ? activeToolButton : null;
          if (button) openTool(button);
        }
      }
    });
  }

  function init() {
    renderToolCard();
    renderGuide();
    bindEvents();
    if (window.Navigation) window.Navigation.updateUserInfo();
  }

  window.MS_Lab = {
    init,
    openTool: () => openTool(activeToolButton),
    closeTool,
    getTools: () => TOOLS
  };
})();
