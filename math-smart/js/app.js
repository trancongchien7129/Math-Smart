/**
 * app.js - Hàm dùng chung, điều hướng, KaTeX
 * Math Smart - Day 1
 */

// Bật/tắt menu mobile
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    // Đóng menu khi bấm link (mobile)
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

// Render công thức KaTeX (gọi sau khi chèn HTML động)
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
        throwOnError: false
      });
    } catch (e) {
      console.warn('KaTeX render error:', e);
    }
  }
}

// Khởi tạo chung cho mọi trang
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  // KaTeX sẽ tự chạy nhờ auto-render.min.js (defer)
  // Nếu chèn nội dung động sau, gọi renderMath(container)
});

// Export cho module khác dùng (nếu cần)
window.MS_APP = {
  renderMath,
  initMobileNav
};