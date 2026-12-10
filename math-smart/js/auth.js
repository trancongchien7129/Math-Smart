/**
 * Math Smart - auth.js
 * Authentication Logic: Login, Register, Session Management
 */

// =========================================
// Auth Module
// =========================================
const MS_Auth = {
  state: {
    isLoading: false,
    currentForm: null
  },

  // =========================================
  // Init Functions
  // =========================================

  /**
   * Initialize login page
   */
  initLogin() {
    const form = document.getElementById('loginForm');
    if (!form || form.dataset.authInitialized === 'true') return;

    form.dataset.authInitialized = 'true';
    this.state.currentForm = 'login';
    this.bindLoginEvents(form);
    this.checkRedirect();
    this.handleOAuthCallback();
  },

  /**
   * Initialize register page
   */
  initRegister() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    this.state.currentForm = 'register';
    this.bindRegisterEvents(form);
  },

  /**
   * Check for redirect after login
   */
  checkRedirect() {
    const params = MS_APP.utils.getQueryParams();
    const redirect = params.redirect || sessionStorage.getItem('authRedirect');
    if (redirect) {
      sessionStorage.setItem('authRedirect', redirect);
    }
  },

  getRedirectAfterLogin() {
    const redirect = sessionStorage.getItem('authRedirect') || 'index.html';
    sessionStorage.removeItem('authRedirect');

    try {
      const destination = new URL(redirect, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname.endsWith('/login.html')) {
        return 'index.html';
      }
      return `${destination.pathname}${destination.search}${destination.hash}`;
    } catch (error) {
      console.error('[Auth] Invalid post-login redirect:', error);
      return 'index.html';
    }
  },

  // =========================================
  // Event Binding
  // =========================================

  bindLoginEvents(form) {
    // Form submit
    form.addEventListener('submit', e => this.handleLogin(e));

    // Password toggle
    const toggleBtn = document.getElementById('togglePassword');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => this.togglePassword('password', toggleBtn));
    }

    // Forgot password
    const forgotLink = document.getElementById('forgotPasswordLink');
    if (forgotLink) {
      forgotLink.addEventListener('click', e => this.handleForgotPassword(e));
    }

    // Social login
    const googleBtn = document.getElementById('googleLogin');
    const guestBtn = document.getElementById('guestLogin');
    if (googleBtn) googleBtn.addEventListener('click', () => this.handleOAuth('google'));
    if (guestBtn) guestBtn.addEventListener('click', () => this.handleGuestLogin(guestBtn));

    // Input validation on blur
    form.querySelectorAll('.input').forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearFieldError(input));
    });
  },

  bindRegisterEvents(form) {
    // Form submit
    form.addEventListener('submit', e => this.handleRegister(e));

    // Password toggles
    const toggleBtn = document.getElementById('togglePassword');
    const toggleConfirmBtn = document.getElementById('toggleConfirmPassword');
    if (toggleBtn) toggleBtn.addEventListener('click', () => this.togglePassword('password', toggleBtn));
    if (toggleConfirmBtn) toggleConfirmBtn.addEventListener('click', () => this.togglePassword('confirmPassword', toggleConfirmBtn));

    // Password strength meter
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
      passwordInput.addEventListener('input', () => this.updatePasswordStrength(passwordInput.value));
    }

    // Confirm password validation
    const confirmInput = document.getElementById('confirmPassword');
    if (confirmInput) {
      confirmInput.addEventListener('input', () => this.validateConfirmPassword());
    }

    const termsInput = document.getElementById('terms');
    if (termsInput) {
      termsInput.addEventListener('change', () => this.clearFieldError(termsInput));
    }

    // Social register
    const googleBtn = document.getElementById('googleRegister');
    const githubBtn = document.getElementById('githubRegister');
    if (googleBtn) googleBtn.addEventListener('click', () => this.handleOAuth('google'));
    if (githubBtn) githubBtn.addEventListener('click', () => this.handleOAuth('github'));

    // Input validation
    form.querySelectorAll('.input').forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearFieldError(input));
    });
  },

  // =========================================
  // Login Handler
  // =========================================

  async handleLogin(event) {
    event.preventDefault();
    if (this.state.isLoading) return;

    const form = event.target;
    const email = form.email?.value?.trim();
    const password = form.password?.value;
    const remember = form.elements.remember?.checked || false;

    // Validate
    if (!this.validateLoginForm(email, password)) return;

    this.setLoading(true, 'loginBtn');

    try {
      const supabase = MS_APP.supabase;
      if (!supabase) throw new Error('Supabase not initialized');

      MS_Supabase.setRememberSession(remember);

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      if (!data.session) throw new Error('Không thể tạo phiên đăng nhập. Vui lòng thử lại.');
      if (!data.user) throw new Error('Không thể tải thông tin tài khoản. Vui lòng thử lại.');

      const user = data.user;
      const userSummary = {
        id: user.id,
        email: user.email || email,
        name: user.user_metadata?.display_name
          || user.user_metadata?.full_name
          || (user.email || email).split('@')[0],
        createdAt: user.created_at
      };
      const userStorage = remember ? localStorage : sessionStorage;
      const otherStorage = remember ? sessionStorage : localStorage;
      otherStorage.removeItem('ms_user');
      userStorage.setItem('ms_user', JSON.stringify(userSummary));

      MS_APP.ui.toast.success('Đăng nhập thành công', `Chào mừng ${userSummary.name || 'bạn'}!`);
      setTimeout(() => {
        window.location.href = this.getRedirectAfterLogin();
      }, 1000);
    } catch (error) {
      console.error('[Auth] Login error:', error);
      const message = MS_Supabase?.handleSupabaseError?.(error, 'login') || error.message || 'Đăng nhập thất bại';
      this.showFieldError('email', message);
      MS_APP.ui.toast.error('Đăng nhập thất bại', message);
    } finally {
      this.setLoading(false, 'loginBtn');
    }
  },

  validateLoginForm(email, password) {
    let valid = true;

    if (!email) {
      this.showFieldError('email', 'Vui lòng nhập email');
      valid = false;
    } else if (!this.isValidEmail(email)) {
      this.showFieldError('email', 'Email không hợp lệ');
      valid = false;
    }

    if (!password) {
      this.showFieldError('password', 'Vui lòng nhập mật khẩu');
      valid = false;
    }

    return valid;
  },

  // =========================================
  // Register Handler
  // =========================================

  async handleRegister(event) {
    event.preventDefault();
    if (this.state.isLoading) return;

    const form = event.target;
    const displayName = form.displayName?.value?.trim();
    const email = form.email?.value?.trim();
    const password = form.password?.value;
    const confirmPassword = form.confirmPassword?.value;
    const terms = form.terms?.checked;

    // Validate
    if (!this.validateRegisterForm(displayName, email, password, confirmPassword, terms)) return;

    this.setLoading(true, 'registerBtn');

    try {
      const supabase = MS_APP.supabase;
      if (!supabase) throw new Error('Supabase not initialized');

      // 1. Sign up with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: displayName
          },
          emailRedirectTo: `${window.location.origin}/login.html?verified=true`
        }
      });

      if (authError) throw authError;

      // 2. Nếu cần xác thực email
      if (authData.user && !authData.session) {
        MS_APP.ui.toast.success('Đăng ký thành công', 'Vui lòng kiểm tra email để xác thực tài khoản');
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 2000);
        return;
      }

      // 3. Nếu đăng nhập ngay (email confirm disabled hoặc đã xác thực)
      if (authData.session) {
        MS_APP.ui.toast.success('Đăng ký thành công', 'Chào mừng bạn đến với Math Smart!');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1000);
      }
    } catch (error) {
      console.error('[Auth] Register error:', error);
      const message = MS_Supabase?.handleSupabaseError?.(error, 'register') || error.message || 'Đăng ký thất bại';
      this.showFieldError('email', message);
      MS_APP.ui.toast.error('Đăng ký thất bại', message);
    } finally {
      this.setLoading(false, 'registerBtn');
    }
  },

  validateRegisterForm(displayName, email, password, confirmPassword, terms) {
    let valid = true;

    if (!displayName) {
      this.showFieldError('displayName', 'Vui lòng nhập tên hiển thị');
      valid = false;
    } else if (displayName.length < 2) {
      this.showFieldError('displayName', 'Tên hiển thị tối thiểu 2 ký tự');
      valid = false;
    } else if (displayName.length > 50) {
      this.showFieldError('displayName', 'Tên hiển thị tối đa 50 ký tự');
      valid = false;
    }

    if (!email) {
      this.showFieldError('email', 'Vui lòng nhập email');
      valid = false;
    } else if (!this.isValidEmail(email)) {
      this.showFieldError('email', 'Email không hợp lệ');
      valid = false;
    }

    if (!password) {
      this.showFieldError('password', 'Vui lòng nhập mật khẩu');
      valid = false;
    } else if (password.length < 6) {
      this.showFieldError('password', 'Mật khẩu tối thiểu 6 ký tự');
      valid = false;
    }

    if (!confirmPassword) {
      this.showFieldError('confirmPassword', 'Vui lòng xác nhận mật khẩu');
      valid = false;
    } else if (password !== confirmPassword) {
      this.showFieldError('confirmPassword', 'Mật khẩu xác nhận không khớp');
      valid = false;
    }

    if (!terms) {
      this.showFieldError('terms', 'Bạn phải đồng ý với điều khoản sử dụng');
      valid = false;
    }

    return valid;
  },

  // =========================================
  // Password & OAuth
  // =========================================

  togglePassword(inputId, button) {
    const input = document.getElementById(inputId);
    const eyeOpen = button.querySelector('.eye-open');
    const eyeClosed = button.querySelector('.eye-closed');

    if (!input) return;

    if (input.type === 'password') {
      input.type = 'text';
      eyeOpen?.classList.add('hidden');
      eyeClosed?.classList.remove('hidden');
      button.setAttribute('aria-label', 'Ẩn mật khẩu');
    } else {
      input.type = 'password';
      eyeOpen?.classList.remove('hidden');
      eyeClosed?.classList.add('hidden');
      button.setAttribute('aria-label', 'Hiện mật khẩu');
    }
  },

  updatePasswordStrength(password) {
    const fill = document.getElementById('strengthFill');
    const text = document.getElementById('strengthText');
    if (!fill || !text) return;

    let strength = 0;
    let label = '';

    if (password.length >= 6) strength += 1;
    if (password.length >= 10) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;

    const levels = [
      { class: 'weak', label: 'Rất yếu' },
      { class: 'weak', label: 'Yếu' },
      { class: 'fair', label: 'Trung bình' },
      { class: 'good', label: 'Khá' },
      { class: 'strong', label: 'Mạnh' },
      { class: 'strong', label: 'Rất mạnh' }
    ];

    const level = levels[Math.min(strength, levels.length - 1)];
    fill.className = `strength-fill ${level.class}`;
    text.className = `strength-text ${level.class}`;
    text.textContent = level.label;
  },

  validateConfirmPassword() {
    const password = document.getElementById('password')?.value;
    const confirm = document.getElementById('confirmPassword')?.value;
    if (confirm && password !== confirm) {
      this.showFieldError('confirmPassword', 'Mật khẩu xác nhận không khớp');
    } else {
      this.clearFieldError(document.getElementById('confirmPassword'));
    }
  },

  async handleOAuth(provider) {
    if (this.state.isLoading) return;

    try {
      const supabase = await MS_Supabase.ready();
      if (!supabase) throw new Error('Supabase not initialized');

      const remember = document.getElementById('remember')?.checked || false;
      MS_Supabase.setRememberSession(remember);
      this.setLoading(true);

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: new URL('login.html', window.location.href).href,
          scopes: provider === 'google' ? 'email profile' : 'read:user user:email'
        }
      });

      if (error) throw error;

      // Redirect sẽ được xử lý bởi Supabase
    } catch (error) {
      console.error(`[Auth] ${provider} OAuth error:`, error);
      MS_APP.ui.toast.error('Đăng nhập thất bại', error.message || 'Vui lòng thử lại');
      this.setLoading(false);
    }
  },

  async handleOAuthCallback() {
    const params = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.slice(1));
    const errorMessage = params.get('error_description')
      || params.get('error')
      || hashParams.get('error_description')
      || params.get('error_code')
      || hashParams.get('error')
      || hashParams.get('error_code');

    if (!params.has('code') && !errorMessage) return;

    try {
      if (errorMessage) throw new Error(errorMessage);

      const supabase = await MS_Supabase.ready();
      if (!supabase) throw new Error('Supabase not initialized');

      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      if (!data.session?.user) throw new Error('Không thể tạo phiên đăng nhập. Vui lòng thử lại.');

      const user = data.session.user;
      const email = user.email || '';
      const userSummary = {
        id: user.id,
        email,
        name: user.user_metadata?.display_name
          || user.user_metadata?.full_name
          || user.user_metadata?.name
          || email.split('@')[0],
        createdAt: user.created_at
      };
      const remember = MS_Supabase.getRememberSession();
      const userStorage = remember ? localStorage : sessionStorage;
      const otherStorage = remember ? sessionStorage : localStorage;
      otherStorage.removeItem('ms_user');
      userStorage.setItem('ms_user', JSON.stringify(userSummary));

      window.location.replace(this.getRedirectAfterLogin());
    } catch (error) {
      console.error('[Auth] OAuth callback error:', error);
      window.history.replaceState(null, '', window.location.pathname);
      MS_APP.ui.toast.error('Đăng nhập thất bại', error.message || 'Vui lòng thử lại');
    }
  },

  async handleGuestLogin(button) {
    if (this.state.isLoading) return;

    this.state.isLoading = true;
    const originalContent = button.innerHTML;
    button.disabled = true;
    button.textContent = 'Đang mở chế độ khách...';

    try {
      const supabase = window.MS_APP?.supabase;
      if (supabase?.auth) {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;

        if (data.session) {
          const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
          if (signOutError) throw signOutError;
        }
      }

      localStorage.removeItem('ms_user');
      sessionStorage.removeItem('ms_user');
      localStorage.setItem('ms_user', JSON.stringify({
        id: 'guest-user',
        name: 'Khách',
        role: 'student',
        isGuest: true
      }));

      window.location.href = this.getRedirectAfterLogin();
    } catch (error) {
      console.error('[Auth] Guest session error:', error);
      MS_APP.ui.toast.error('Không thể tiếp tục với tư cách khách', error.message || 'Vui lòng thử lại');
      button.innerHTML = originalContent;
      button.disabled = false;
      this.state.isLoading = false;
    }
  },

  async handleForgotPassword(event) {
    event.preventDefault();

    const email = document.getElementById('email')?.value?.trim();
    if (!email || !this.isValidEmail(email)) {
      MS_APP.ui.toast.warning('Thiếu email', 'Vui lòng nhập email hợp lệ trước');
      return;
    }

    try {
      this.setLoading(true);

      const supabase = MS_APP.supabase;
      if (!supabase) throw new Error('Supabase not initialized');

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password.html`
      });

      if (error) throw error;

      MS_APP.ui.toast.success('Đã gửi email', 'Kiểm tra hộp thư để đặt lại mật khẩu');
    } catch (error) {
      console.error('[Auth] Forgot password error:', error);
      MS_APP.ui.toast.error('Thất bại', error.message);
    } finally {
      this.setLoading(false);
    }
  },

  // =========================================
  // Session Management
  // =========================================

  /**
   * Get current session
   */
  async getSession() {
    const supabase = MS_APP.supabase;
    if (!supabase) return null;

    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  /**
   * Get current user
   */
  async getUser() {
    const supabase = MS_APP.supabase;
    if (!supabase) return null;

    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },

  /**
   * Sign out
   */
  async signOut() {
     const supabase = window.MS_APP?.supabase || window.MS_Supabase?.getClient();
    if (!supabase) {
       console.error('[Auth] Sign out error: Supabase not initialized');
       window.MS_APP?.ui?.toast?.error('Đăng xuất thất bại', 'Supabase chưa được khởi tạo');
      return false;
    }

    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      localStorage.removeItem('ms_user');
      sessionStorage.removeItem('ms_user');
      window.MS_APP?.ui?.toast?.info('Đăng xuất', 'Bạn đã đăng xuất thành công');
      return true;
    } catch (error) {
      console.error('[Auth] Sign out error:', error);
      window.MS_APP?.ui?.toast?.error('Đăng xuất thất bại', error.message || 'Vui lòng thử lại');
      return false;
    }
  },

  /**
   * Update user profile
   */
  async updateProfile(updates) {
    const supabase = MS_APP.supabase;
    if (!supabase) return { error: { message: 'Supabase not initialized' } };

    const { data, error } = await supabase.auth.updateUser({
      data: updates
    });

    return { data, error };
  },

  // =========================================
  // UI Helpers
  // =========================================

  setLoading(loading, btnId) {
    this.state.isLoading = loading;
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.disabled = loading;
      btn.classList.toggle('loading', loading);
    }
  },

  showFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}Error`);
    if (input) {
      input.classList.add('input-error');
      input.setAttribute('aria-invalid', 'true');
    }
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
  },

  clearFieldError(input) {
    if (!input) return;
    const fieldId = input.id;
    const errorEl = document.getElementById(`${fieldId}Error`);
    input.classList.remove('input-error');
    input.removeAttribute('aria-invalid');
    if (errorEl) {
      errorEl.classList.add('hidden');
    }
  },

  validateField(input) {
    const value = input.value.trim();
    const fieldId = input.id;

    switch (fieldId) {
      case 'email':
        if (value && !this.isValidEmail(value)) {
          this.showFieldError(fieldId, 'Email không hợp lệ');
        } else {
          this.clearFieldError(input);
        }
        break;
      case 'password':
        if (value && value.length < 6) {
          this.showFieldError(fieldId, 'Mật khẩu tối thiểu 6 ký tự');
        } else {
          this.clearFieldError(input);
        }
        break;
      case 'confirmPassword':
        this.validateConfirmPassword();
        break;
      case 'displayName':
        if (value && value.length < 2) {
          this.showFieldError(fieldId, 'Tên hiển thị tối thiểu 2 ký tự');
        } else {
          this.clearFieldError(input);
        }
        break;
    }
  },

  isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  // =========================================
  // Auth State Helpers
  // =========================================

  /**
   * Check if user is authenticated
   */
  async isAuthenticated() {
    const session = await this.getSession();
    return !!session;
  },

  isGuest() {
    try {
      const storedUser = localStorage.getItem('ms_user') || sessionStorage.getItem('ms_user');
      return storedUser ? JSON.parse(storedUser)?.isGuest === true : false;
    } catch (error) {
      console.error('[Auth] Could not read guest session:', error);
      return false;
    }
  },

  /**
   * Require authentication (redirect to login if not authenticated)
   */
  async requireAuth(redirectTo = null) {
    const authenticated = await this.isAuthenticated();
    if (!authenticated) {
      const redirect = redirectTo || window.location.pathname + window.location.search;
      sessionStorage.setItem('authRedirect', redirect);
      window.location.href = 'login.html';
      return false;
    }
    return true;
  },

  /**
   * Redirect if already authenticated (for login/register pages)
   */
  async redirectIfAuthenticated(redirectTo = 'index.html') {
    const authenticated = await this.isAuthenticated();
    if (authenticated) {
      window.location.href = redirectTo;
      return true;
    }
    return false;
  }
};

// =========================================
// Auto-init on auth pages
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;

  if (path.includes('login.html')) {
    MS_Auth.initLogin();
  } else if (path.includes('register.html')) {
    MS_Auth.initRegister();
  }

  // Logout button handler (trên mọi trang)
  document.addEventListener('click', async e => {
    if (e.target.matches('#btnLogout, #btnLogout *')) {
      e.preventDefault();
      const signedOut = await MS_Auth.signOut();
      if (!signedOut) return;

      // Close dropdown
      const trigger = document.getElementById('userMenuTrigger');
      const dropdown = document.getElementById('userDropdown');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (dropdown) dropdown.setAttribute('aria-hidden', 'true');
      const homePath = window.location.pathname.includes('/pages/') ? '../index.html' : 'index.html';
      setTimeout(() => window.location.href = homePath, 500);
    }
  });
});

// =========================================
// Export
// =========================================
window.MS_Auth = MS_Auth;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MS_Auth;
}