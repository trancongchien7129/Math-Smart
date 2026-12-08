/**
 * Math Smart - app.js
 * Core utilities, shared functions, global initialization
 */

// =========================================
// Global Namespace
// =========================================
window.MS_APP = {
  version: '2.0.0',
  config: {
    supabaseUrl: '',      // Sẽ được set từ js/supabase.js
    supabaseAnonKey: '',  // Sẽ được set từ js/supabase.js
    courseId: 'toan-10',
    chapters: []          // Sẽ được load từ data/chapters.js
  },
  state: {
    user: null,
    session: null,
    profile: null,
    stats: null,
    chaptersProgress: {}
  },
  utils: {},
  api: {},
  ui: {}
};

// =========================================
// Utility Functions
// =========================================

/**
 * Escape HTML để chống XSS
 */
function escapeHtml(text) {
  if (text == null) return '';
  const div = document.createElement('div');
  div.textContent = String(text);
  return div.innerHTML;
}

MS_APP.utils.escapeHtml = escapeHtml;

/**
 * Format số có dấu phân cách hàng nghìn
 */
function formatNumber(num) {
  if (num == null) return '0';
  return Number(num).toLocaleString('vi-VN');
}

MS_APP.utils.formatNumber = formatNumber;

/**
 * Format ngày tháng tiếng Việt
 */
function formatDate(date, options = {}) {
  if (!date) return '';
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) return '';
  const defaultOptions = { day: '2-digit', month: '2-digit', year: 'numeric', ...options };
  return d.toLocaleDateString('vi-VN', defaultOptions);
}

MS_APP.utils.formatDate = formatDate;

/**
 * Format thời gian tương đối (vừa xong, 5 phút trước, ...)
 */
function formatRelativeTime(date) {
  if (!date) return '';
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) return '';

  const now = new Date();
  const diffMs = now - d;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 30) return 'Vừa xong';
  if (diffSec < 60) return `${diffSec} giây trước`;
  if (diffMin < 60) return `${diffMin} phút trước`;
  if (diffHour < 24) return `${diffHour} giờ trước`;
  if (diffDay < 7) return `${diffDay} ngày trước`;
  return formatDate(d);
}

MS_APP.utils.formatRelativeTime = formatRelativeTime;

/**
 * Debounce function
 */
function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}

MS_APP.utils.debounce = debounce;

/**
 * Throttle function
 */
function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

MS_APP.utils.throttle = throttle;

/**
 * Generate UUID v4
 */
function generateId() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

MS_APP.utils.generateId = generateId;

/**
 * Get URL query params
 */
function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const result = {};
  for (const [key, value] of params) {
    result[key] = value;
  }
  return result;
}

MS_APP.utils.getQueryParams = getQueryParams;

/**
 * Set URL query param without reload
 */
function setQueryParam(key, value) {
  const url = new URL(window.location);
  if (value) {
    url.searchParams.set(key, value);
  } else {
    url.searchParams.delete(key);
  }
  window.history.replaceState({}, '', url);
}

MS_APP.utils.setQueryParam = setQueryParam;

/**
 * Deep clone object
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof Array) return obj.map(item => deepClone(item));
  if (obj instanceof Object) {
    const cloned = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }
}

MS_APP.utils.deepClone = deepClone;

/**
 * Capitalize first letter
 */
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

MS_APP.utils.capitalize = capitalize;

/**
 * Truncate text with ellipsis
 */
function truncate(text, maxLength = 100) {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

MS_APP.utils.truncate = truncate;

// =========================================
// UI Helpers
// =========================================

/**
 * Show toast notification
 */
function showToast(options) {
  const {
    type = 'info',
    title = '',
    message = '',
    duration = 4000,
    action
  } = options;

  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  toast.innerHTML = `
    <div class="toast-icon">${icons[type] || icons.info}</div>
    <div class="toast-content">
      ${title ? `<div class="toast-title">${escapeHtml(title)}</div>` : ''}
      ${message ? `<div class="toast-message">${escapeHtml(message)}</div>` : ''}
    </div>
    <button class="toast-close" aria-label="Đóng">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
    ${action ? `<button class="toast-action btn btn-ghost btn-sm">${escapeHtml(action.label)}</button>` : ''}
  `;

  if (action && action.onClick) {
    toast.querySelector('.toast-action').addEventListener('click', () => {
      action.onClick();
      toast.remove();
    });
  }

  toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());

  container.appendChild(toast);

  // Auto remove
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'fadeIn 0.2s ease-out reverse';
      setTimeout(() => toast.remove(), 200);
    }
  }, duration);

  return toast;
}

MS_APP.ui.showToast = showToast;
MS_APP.ui.toast = {
  success: (title, message, opts) => showToast({ type: 'success', title, message, ...opts }),
  error: (title, message, opts) => showToast({ type: 'error', title, message, ...opts }),
  warning: (title, message, opts) => showToast({ type: 'warning', title, message, ...opts }),
  info: (title, message, opts) => showToast({ type: 'info', title, message, ...opts })
};

/**
 * Show modal dialog
 */
function showModal(options) {
  const {
    title = '',
    content = '',
    footer = '',
    size = 'md',
    closable = true,
    onClose
  } = options;

  // Remove existing modal
  const existing = document.querySelector('.modal-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'modalTitle');

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl'
  };

  overlay.innerHTML = `
    <div class="modal ${sizes[size] || 'max-w-md'}">
      <div class="modal-header">
        <h3 id="modalTitle" class="modal-title">${escapeHtml(title)}</h3>
        ${closable ? '<button class="modal-close" aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>' : ''}
      </div>
      <div class="modal-body">${content}</div>
      ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
    </div>
  `;

  const closeModal = () => {
    overlay.style.animation = 'fadeIn 0.2s ease-out reverse';
    setTimeout(() => overlay.remove(), 200);
    if (onClose) onClose();
  };

  overlay.querySelector('.modal-close')?.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  document.body.appendChild(overlay);

  // Focus trap
  const focusable = overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  overlay.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });

  first?.focus();

  return { close: closeModal, overlay };
}

MS_APP.ui.showModal = showModal;
MS_APP.ui.modal = {
  confirm: (title, message, onConfirm, onCancel) => {
    return showModal({
      title,
      content: `<p class="modal-message">${escapeHtml(message)}</p>`,
      footer: `
        <button class="btn btn-ghost" data-action="cancel">Hủy</button>
        <button class="btn btn-primary" data-action="confirm">Xác nhận</button>
      `,
      onClose: () => {}
    }).then(({ overlay }) => {
      overlay.querySelector('[data-action="confirm"]').addEventListener('click', () => { onConfirm?.(); overlay.remove(); });
      overlay.querySelector('[data-action="cancel"]').addEventListener('click', () => { onCancel?.(); overlay.remove(); });
    });
  },
  alert: (title, message) => {
    return showModal({
      title,
      content: `<p class="modal-message">${escapeHtml(message)}</p>`,
      footer: `<button class="btn btn-primary" data-action="ok">Đồng ý</button>`
    }).then(({ overlay }) => {
      overlay.querySelector('[data-action="ok"]').addEventListener('click', () => overlay.remove());
    });
  }
};

/**
 * Render KaTeX trong container
 */
function renderMath(root = document) {
  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(root, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false,
        errorColor: getComputedStyle(document.documentElement).getPropertyValue('--danger').trim()
      });
    } catch (e) {
      console.warn('KaTeX render error:', e);
    }
  }
}

MS_APP.ui.renderMath = renderMath;

/**
 * Initialize mobile navigation
 */
function initMobileNav() {
  const toggle = document.getElementById('mobileMenuBtn');
  const overlay = document.getElementById('mobileNavOverlay');
  const panel = document.querySelector('.mobile-nav-panel');

  if (!toggle || !overlay || !panel) return;

  const openMenu = () => {
    toggle.setAttribute('aria-expanded', 'true');
    overlay.setAttribute('aria-hidden', 'false');
    panel.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    overlay.setAttribute('aria-hidden', 'true');
    panel.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    if (panel.classList.contains('open')) closeMenu();
    else openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  panel.querySelectorAll('.mobile-nav-link, .mobile-nav-close').forEach(el => {
    el.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && panel.classList.contains('open')) closeMenu();
  });
}

MS_APP.ui.initMobileNav = initMobileNav;

// =========================================
// Global Event Listeners
// =========================================

document.addEventListener('DOMContentLoaded', () => {
  // Init mobile nav
  initMobileNav();

  // KaTeX auto-render (deferred)
  if (window.renderMathInElement) {
    // Already loaded via defer, will auto-run
  }

  // Close dropdowns on click outside
  document.addEventListener('click', e => {
    // User dropdown
    const userMenu = document.getElementById('userMenuTrigger');
    const userDropdown = document.getElementById('userDropdown');
    if (userMenu && userDropdown && !userMenu.contains(e.target) && !userDropdown.contains(e.target)) {
      userMenu.setAttribute('aria-expanded', 'false');
      userDropdown.setAttribute('aria-hidden', 'true');
    }
  });

  // Keyboard navigation for dropdowns
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const openDropdown = document.querySelector('[aria-hidden="false"]');
      if (openDropdown) {
        const trigger = document.querySelector('[aria-expanded="true"]');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
        openDropdown.setAttribute('aria-hidden', 'true');
      }
    }
  });
});

// =========================================
// Export for module usage
// =========================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_APP;
}