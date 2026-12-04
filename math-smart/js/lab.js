/* =========================================
   Math Smart - lab.js
   Phòng thí nghiệm Toán - Mô phỏng tương tác
   ========================================= */

const MS_Lab = (function() {
  'use strict';

  // State
  let state = {
    currentSim: 'parabola',
    parabola: {
      a: 1,
      b: 0,
      c: 0
    },
    canvas: null,
    ctx: null,
    animationFrame: null
  };

  // DOM Elements
  let elements = {};

  // Cache DOM
  function cacheElements() {
    elements = {
      simulationSelector: document.getElementById('simulationSelector'),
      simulationCards: document.querySelectorAll('.simulation-card'),
      panels: {
        parabola: document.getElementById('panelParabola'),
        comingSoon: document.getElementById('panelComingSoon')
      },
      parabola: {
        canvas: document.getElementById('parabolaCanvas'),
        overlay: document.getElementById('canvasOverlay'),
        sliderA: document.getElementById('sliderA'),
        sliderB: document.getElementById('sliderB'),
        sliderC: document.getElementById('sliderC'),
        valueA: document.getElementById('valueA'),
        valueB: document.getElementById('valueB'),
        valueC: document.getElementById('valueC'),
        formula: document.getElementById('parabolaFormula'),
        vertex: document.getElementById('vertexValue'),
        axis: document.getElementById('axisValue'),
        yIntercept: document.getElementById('yInterceptValue'),
        delta: document.getElementById('deltaValue'),
        roots: document.getElementById('rootsValue'),
        xIntercepts: document.getElementById('xInterceptsValue'),
        btnReset: document.getElementById('btnResetParabola')
      }
    };
    state.canvas = elements.parabola.canvas;
    state.ctx = state.canvas.getContext('2d');
  }

  // Initialize
  function init() {
    cacheElements();
    setupCanvas();
    bindEvents();
    drawParabola();
    updateComputedValues();
  }

  // Canvas Setup
  function setupCanvas() {
    function resize() {
      const rect = state.canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      state.canvas.width = rect.width * dpr;
      state.canvas.height = rect.height * dpr;
      state.canvas.style.width = rect.width + 'px';
      state.canvas.style.height = rect.height + 'px';
      state.ctx.scale(dpr, dpr);
      state.canvas.dpr = dpr;
      state.canvas.cssWidth = rect.width;
      state.canvas.cssHeight = rect.height;
    }

    resize();
    window.addEventListener('resize', debounce(resize, 100));
  }

  // Debounce utility
  function debounce(fn, delay) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  // Bind Events
  function bindEvents() {
    // Simulation selector
    elements.simulationCards.forEach(card => {
      card.addEventListener('click', () => {
        if (card.classList.contains('disabled')) return;
        switchSimulation(card.dataset.sim);
      });
    });

    // Parabola sliders
    ['A', 'B', 'C'].forEach(letter => {
      const slider = elements.parabola['slider' + letter];
      const valueEl = elements.parabola['value' + letter];

      slider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        state.parabola[letter.toLowerCase()] = val;
        valueEl.textContent = val.toFixed(1);
        updateParabola();
      });

      slider.addEventListener('change', () => {
        // Could trigger analytics event here
      });
    });

    // Reset button
    elements.parabola.btnReset.addEventListener('click', resetParabola);

    // Keyboard support for sliders
    ['A', 'B', 'C'].forEach(letter => {
      const slider = elements.parabola['slider' + letter];
      slider.addEventListener('keydown', (e) => {
        let val = parseFloat(slider.value);
        const step = parseFloat(slider.step);
        if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
          e.preventDefault();
          val = Math.min(parseFloat(slider.max), val + step);
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
          e.preventDefault();
          val = Math.max(parseFloat(slider.min), val - step);
        } else if (e.key === 'Home') {
          e.preventDefault();
          val = parseFloat(slider.min);
        } else if (e.key === 'End') {
          e.preventDefault();
          val = parseFloat(slider.max);
        }
        slider.value = val;
        slider.dispatchEvent(new Event('input'));
      });
    });
  }

  // Switch Simulation
  function switchSimulation(simName) {
    state.currentSim = simName;

    // Update cards
    elements.simulationCards.forEach(card => {
      card.classList.toggle('active', card.dataset.sim === simName);
    });

    // Update panels
    Object.values(elements.panels).forEach(panel => {
      panel.classList.add('hidden');
    });
    elements.panels[simName]?.classList.remove('hidden');

    if (simName === 'parabola') {
      drawParabola();
      updateComputedValues();
    }
  }

  // Update Parabola (formula + canvas + computed values)
  function updateParabola() {
    updateFormula();
    drawParabola();
    updateComputedValues();
  }

  // Update Formula Display
  function updateFormula() {
    const { a, b, c } = state.parabola;

    let formula = '$y = ';

    // a term
    if (a !== 0) {
      if (a === 1) formula += 'x^2';
      else if (a === -1) formula += '-x^2';
      else formula += a.toFixed(1) + 'x^2';
    }

    // b term
    if (b !== 0) {
      if (a !== 0) formula += b > 0 ? ' + ' : ' - ';
      else if (b < 0) formula += '-';
      const absB = Math.abs(b);
      if (absB === 1) formula += 'x';
      else formula += absB.toFixed(1) + 'x';
    }

    // c term
    if (c !== 0) {
      if (a !== 0 || b !== 0) formula += c > 0 ? ' + ' : ' - ';
      else if (c < 0) formula += '-';
      formula += Math.abs(c).toFixed(1);
    }

    if (a === 0 && b === 0 && c === 0) {
      formula += '0';
    }

    formula += '$';
    elements.parabola.formula.innerHTML = formula;

    // Re-render KaTeX if available
    if (window.renderMathInElement) {
      window.renderMathInElement(elements.parabola.formula, {
        delimiters: [{ left: '$', right: '$', display: false }]
      });
    }
  }

  // Draw Parabola on Canvas
  function drawParabola() {
    const ctx = state.ctx;
    const canvas = state.canvas;
    const width = canvas.cssWidth;
    const height = canvas.cssHeight;
    const dpr = canvas.dpr || 1;

    // Clear
    ctx.clearRect(0, 0, width * dpr, height * dpr);

    const { a, b, c } = state.parabola;

    // Coordinate system
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = Math.min(width, height) / 12; // 12 units visible

    // Save context
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.scale(scale, -scale); // Flip Y axis

    // Draw grid
    drawGrid(ctx, width / scale, height / scale);

    // Draw axes
    drawAxes(ctx, width / scale, height / scale);

    // Draw parabola
    if (a !== 0) {
      drawParabolaCurve(ctx, a, b, c, width / scale);
    } else if (b !== 0) {
      // Linear function
      drawLine(ctx, b, c, width / scale);
    } else {
      // Constant function
      drawLine(ctx, 0, c, width / scale);
    }

    // Draw key points
    drawKeyPoints(ctx, a, b, c);

    ctx.restore();
  }

  // Draw Grid
  function drawGrid(ctx, w, h) {
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.15)';
    ctx.lineWidth = 0.5;

    const maxX = Math.ceil(w / 2);
    const maxY = Math.ceil(h / 2);

    // Vertical lines
    for (let x = -maxX; x <= maxX; x++) {
      ctx.beginPath();
      ctx.moveTo(x, -maxY);
      ctx.lineTo(x, maxY);
      ctx.stroke();
    }

    // Horizontal lines
    for (let y = -maxY; y <= maxY; y++) {
      ctx.beginPath();
      ctx.moveTo(-maxX, y);
      ctx.lineTo(maxX, y);
      ctx.stroke();
    }
  }

  // Draw Axes
  function drawAxes(ctx, w, h) {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.6)';
    ctx.lineWidth = 1.5;

    const maxX = Math.ceil(w / 2);
    const maxY = Math.ceil(h / 2);

    // X axis
    ctx.beginPath();
    ctx.moveTo(-maxX, 0);
    ctx.lineTo(maxX, 0);
    ctx.stroke();

    // Y axis
    ctx.beginPath();
    ctx.moveTo(0, -maxY);
    ctx.lineTo(0, maxY);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
    ctx.font = '10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    // X labels
    for (let x = -maxX + 1; x < maxX; x++) {
      if (x !== 0) {
        ctx.fillText(x.toString(), x, 2);
      }
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let y = -maxY + 1; y < maxY; y++) {
      if (y !== 0) {
        ctx.fillText(y.toString(), -3, y);
      }
    }

    // Origin
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('0', 3, 2);
  }

  // Draw Parabola Curve
  function drawParabolaCurve(ctx, a, b, c, viewWidth) {
    ctx.strokeStyle = 'rgb(99, 102, 241)';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const maxX = viewWidth / 2;
    const step = 0.05;

    ctx.beginPath();
    let first = true;

    for (let x = -maxX; x <= maxX; x += step) {
      const y = a * x * x + b * x + c;

      // Clamp to visible area with some margin
      if (y < -maxX * 1.5 || y > maxX * 1.5) {
        if (!first) {
          ctx.stroke();
          ctx.beginPath();
          first = true;
        }
        continue;
      }

      if (first) {
        ctx.moveTo(x, y);
        first = false;
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  // Draw Line (for a=0 case)
  function drawLine(ctx, b, c, viewWidth) {
    ctx.strokeStyle = 'rgb(99, 102, 241)';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';

    const maxX = viewWidth / 2;

    ctx.beginPath();
    ctx.moveTo(-maxX, b * (-maxX) + c);
    ctx.lineTo(maxX, b * maxX + c);
    ctx.stroke();
  }

  // Draw Key Points (vertex, intercepts)
  function drawKeyPoints(ctx, a, b, c) {
    const points = [];

    // Vertex
    if (a !== 0) {
      const x0 = -b / (2 * a);
      const y0 = a * x0 * x0 + b * x0 + c;
      points.push({ x: x0, y: y0, type: 'vertex', label: 'I' });
    }

    // Y-intercept
    points.push({ x: 0, y: c, type: 'y-intercept', label: 'y₀' });

    // X-intercepts (roots)
    if (a !== 0) {
      const delta = b * b - 4 * a * c;
      if (delta >= 0) {
        const sqrtD = Math.sqrt(delta);
        const x1 = (-b - sqrtD) / (2 * a);
        const x2 = (-b + sqrtD) / (2 * a);
        points.push({ x: x1, y: 0, type: 'x-intercept', label: 'x₁' });
        if (x2 !== x1) {
          points.push({ x: x2, y: 0, type: 'x-intercept', label: 'x₂' });
        }
      }
    } else if (b !== 0) {
      // Linear case
      const x = -c / b;
      points.push({ x: x, y: 0, type: 'x-intercept', label: 'x₀' });
    }

    // Draw points
    points.forEach(point => {
      const { x, y, type, label } = point;

      // Skip if out of bounds
      if (isNaN(x) || isNaN(y)) return;

      ctx.fillStyle = getPointColor(type);
      ctx.strokeStyle = 'var(--bg-main)';
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Label
      ctx.fillStyle = getPointColor(type);
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(label, x, y - 8);
    });
  }

  function getPointColor(type) {
    switch (type) {
      case 'vertex': return 'rgb(245, 158, 11)'; // amber
      case 'y-intercept': return 'rgb(16, 185, 129)'; // emerald
      case 'x-intercept': return 'rgb(239, 68, 68)'; // red
      default: return 'rgb(99, 102, 241)';
    }
  }

  // Update Computed Values Display
  function updateComputedValues() {
    const { a, b, c } = state.parabola;

    // Vertex
    let vertexText, axisText;
    if (a !== 0) {
      const x0 = -b / (2 * a);
      const y0 = a * x0 * x0 + b * x0 + c;
      vertexText = `(${formatNumber(x0)}; ${formatNumber(y0)})`;
      axisText = `x = ${formatNumber(x0)}`;
    } else if (b !== 0) {
      vertexText = 'Không có (hàm bậc 1)';
      axisText = 'Không có';
    } else {
      vertexText = 'Không có (hàm hằng)';
      axisText = 'Không có';
    }
    elements.parabola.vertex.textContent = vertexText;
    elements.parabola.axis.textContent = axisText;

    // Y-intercept
    elements.parabola.yIntercept.textContent = `(0; ${formatNumber(c)})`;

    // Delta
    let deltaText, rootsText, xInterceptsText;
    if (a !== 0) {
      const delta = b * b - 4 * a * c;
      deltaText = formatNumber(delta);

      if (delta > 0) {
        const sqrtD = Math.sqrt(delta);
        const x1 = (-b - sqrtD) / (2 * a);
        const x2 = (-b + sqrtD) / (2 * a);
        rootsText = `x₁ = ${formatNumber(x1)}, x₂ = ${formatNumber(x2)}`;
        xInterceptsText = `(${formatNumber(x1)}; 0), (${formatNumber(x2)}; 0)`;
      } else if (delta === 0) {
        const x0 = -b / (2 * a);
        rootsText = `x₁ = x₂ = ${formatNumber(x0)} (nghiệm kép)`;
        xInterceptsText = `(${formatNumber(x0)}; 0)`;
      } else {
        rootsText = 'Vô nghiệm (Δ < 0)';
        xInterceptsText = 'Không cắt trục hoành';
      }
    } else if (b !== 0) {
      deltaText = 'N/A (hàm bậc 1)';
      const x = -c / b;
      rootsText = `x = ${formatNumber(x)}`;
      xInterceptsText = `(${formatNumber(x)}; 0)`;
    } else {
      deltaText = 'N/A (hàm hằng)';
      if (c === 0) {
        rootsText = 'Mọi x ∈ ℝ';
        xInterceptsText = 'Trùng trục hoành';
      } else {
        rootsText = 'Vô nghiệm';
        xInterceptsText = 'Không cắt trục hoành';
      }
    }
    elements.parabola.delta.textContent = deltaText;
    elements.parabola.roots.textContent = rootsText;
    elements.parabola.xIntercepts.textContent = xInterceptsText;
  }

  function formatNumber(num) {
    if (num === 0) return '0';
    if (!isFinite(num)) return '∞';
    // Round to 2 decimal places, remove trailing zeros
    return Number(num.toFixed(2)).toString();
  }

  // Reset Parabola
  function resetParabola() {
    state.parabola = { a: 1, b: 0, c: 0 };

    elements.parabola.sliderA.value = 1;
    elements.parabola.sliderB.value = 0;
    elements.parabola.sliderC.value = 0;
    elements.parabola.valueA.textContent = '1.0';
    elements.parabola.valueB.textContent = '0.0';
    elements.parabola.valueC.textContent = '0.0';

    updateParabola();

    // Visual feedback
    const btn = elements.parabola.btnReset;
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => { btn.style.transform = ''; }, 100);
  }

  // Public API
  return {
    init,
    // Expose for debugging
    _state: state,
    _elements: elements
  };
})();

// Export for module systems (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_Lab;
}