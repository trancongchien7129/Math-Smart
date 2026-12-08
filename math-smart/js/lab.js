/**
 * Math Smart - lab.js
 * Mô phỏng miền nghiệm bất phương trình bậc nhất hai ẩn.
 */

(function() {
  'use strict';

  const TOOL = {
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
    elements.labToolsGrid.innerHTML = `
      <button class="lab-tool-card" type="button" data-tool="${TOOL.id}">
        <span class="lab-tool-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 19h18M5 16l5-6 4 3 5-7"/>
            <path d="M15 6h4v4"/>
          </svg>
        </span>
        <span class="lab-tool-title">${TOOL.title}</span>
        <span class="lab-tool-desc">${TOOL.description}</span>
        <span class="lab-tool-tags"><span class="lab-tool-tag">${TOOL.category}</span></span>
      </button>
    `;
  }

  function renderGuide() {
    elements.guidesAccordion.innerHTML = `
      <div class="accordion-item">
        <button class="accordion-header" type="button" aria-expanded="false" aria-controls="inequality-guide">
          <span>${TOOL.title}</span>
          <span aria-hidden="true">⌄</span>
        </button>
        <div class="accordion-content" id="inequality-guide" role="region">
          <div class="accordion-content-inner">
            <ol class="guide-steps">
              ${TOOL.guide.map(step => `<li>${step}</li>`).join('')}
            </ol>
            <div class="guide-actions">
              <button class="btn btn-primary btn-sm" type="button" data-open-tool="${TOOL.id}">Thử ngay</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function openTool(button) {
    activeTool = true;
    activeToolButton = button || activeToolButton;
    elements.viewportTitle.textContent = TOOL.title;
    elements.labViewportSection.classList.remove('hidden');
    elements.labError.classList.add('hidden');
    renderInequalitySimulator(elements.viewportContainer);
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
    getTools: () => [TOOL]
  };
})();
