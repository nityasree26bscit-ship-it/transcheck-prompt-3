'use strict';

(() => {
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const el = {
    loadingView: document.getElementById('loading-view'),
    authView: document.getElementById('auth-view'),
    dashboardView: document.getElementById('dashboard-view'),
    authHeading: document.getElementById('auth-heading'),
    authSubtitle: document.getElementById('auth-subtitle'),
    tabBar: document.getElementById('tab-bar'),
    tabLogin: document.getElementById('tab-login'),
    tabRegister: document.getElementById('tab-register'),
    alertBox: document.getElementById('alert-box'),
    loginForm: document.getElementById('login-form'),
    loginEmail: document.getElementById('login-email'),
    loginPassword: document.getElementById('login-password'),
    loginRemember: document.getElementById('login-remember'),
    loginSubmit: document.getElementById('login-submit'),
    registerForm: document.getElementById('register-form'),
    registerEmail: document.getElementById('register-email'),
    registerPassword: document.getElementById('register-password'),
    registerConfirm: document.getElementById('register-confirm'),
    registerSubmit: document.getElementById('register-submit'),
    strengthBar: document.getElementById('strength-bar'),
    strengthLabel: document.getElementById('strength-label'),
    ruleLength: document.getElementById('rule-length'),
    ruleCase: document.getElementById('rule-case'),
    ruleNumber: document.getElementById('rule-number'),
    ruleSymbol: document.getElementById('rule-symbol'),
    confirmHint: document.getElementById('confirm-hint'),
    forgotForm: document.getElementById('forgot-form'),
    forgotEmail: document.getElementById('forgot-email'),
    forgotSubmit: document.getElementById('forgot-submit'),
    forgotBtn: document.getElementById('forgot-btn'),
    goRegister: document.getElementById('go-register'),
    goLogin: document.getElementById('go-login'),
    backToLogin: document.getElementById('back-to-login'),
    dashboardEmail: document.getElementById('dashboard-email'),
    metaCreated: document.getElementById('meta-created'),
    metaLastLogin: document.getElementById('meta-last-login'),
    logoutBtn: document.getElementById('logout-btn'),
  };

  function showAlert(message, type = 'error') {
    el.alertBox.textContent = message;
    el.alertBox.className = `alert ${type}`;
  }

  function clearAlert() {
    el.alertBox.textContent = '';
    el.alertBox.className = 'alert hidden';
  }

  function setButtonLoading(button, isLoading, labelWhenIdle, labelWhenBusy) {
    button.disabled = isLoading;
    const textEl = button.querySelector('.btn-text');
    const spinnerEl = button.querySelector('.btn-spinner');
    if (textEl) {
      textEl.textContent = isLoading ? labelWhenBusy : labelWhenIdle;
    }
    if (spinnerEl) {
      spinnerEl.classList.toggle('hidden', !isLoading);
    }
  }

  function isValidEmail(value) {
    const email = value.trim().toLowerCase();
    return Boolean(email && email.length <= 254 && EMAIL_PATTERN.test(email));
  }

  function evaluatePassword(password) {
    const rules = {
      length: password.length >= 8 && password.length <= 128,
      mixedCase: /[a-z]/.test(password) && /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
      symbol: /[^A-Za-z0-9]/.test(password),
    };
    const score = Object.values(rules).filter(Boolean).length;
    return { rules, score };
  }

  function updatePasswordStrength() {
    const password = el.registerPassword.value;
    const { rules, score } = evaluatePassword(password);

    el.ruleLength.classList.toggle('met', rules.length);
    el.ruleCase.classList.toggle('met', rules.mixedCase);
    el.ruleNumber.classList.toggle('met', rules.number);
    el.ruleSymbol.classList.toggle('met', rules.symbol);

    const width = password.length === 0 ? 0 : Math.max(15, score * 25);
    el.strengthBar.style.width = `${width}%`;

    if (password.length === 0) {
      el.strengthLabel.textContent = 'Password strength: enter a password';
      el.strengthBar.style.backgroundColor = 'var(--danger)';
    } else if (score <= 1) {
      el.strengthLabel.textContent = 'Password strength: weak';
      el.strengthBar.style.backgroundColor = 'var(--danger)';
    } else if (score === 2) {
      el.strengthLabel.textContent = 'Password strength: fair';
      el.strengthBar.style.backgroundColor = 'var(--warn)';
    } else if (score === 3) {
      el.strengthLabel.textContent = 'Password strength: good';
      el.strengthBar.style.backgroundColor = 'var(--primary)';
    } else {
      el.strengthLabel.textContent = 'Password strength: strong';
      el.strengthBar.style.backgroundColor = 'var(--success)';
    }

    updateConfirmHint();
  }

  function updateConfirmHint() {
    const password = el.registerPassword.value;
    const confirm = el.registerConfirm.value;
    if (!confirm) {
      el.confirmHint.textContent = '';
      el.confirmHint.className = 'field-hint hidden';
      return;
    }
    if (password === confirm) {
      el.confirmHint.textContent = 'Passwords match.';
      el.confirmHint.className = 'field-hint ok';
    } else {
      el.confirmHint.textContent = 'Passwords do not match yet.';
      el.confirmHint.className = 'field-hint err';
    }
  }

  function setMode(mode, { focus = false, updateHash = true } = {}) {
    clearAlert();
    el.authView.classList.remove('hidden');
    el.dashboardView.classList.add('hidden');
    el.loadingView.classList.add('hidden');

    const isLogin = mode === 'login';
    const isRegister = mode === 'register';
    const isForgot = mode === 'forgot';

    el.tabBar.classList.toggle('hidden', isForgot);
    el.loginForm.classList.toggle('hidden', !isLogin);
    el.registerForm.classList.toggle('hidden', !isRegister);
    el.forgotForm.classList.toggle('hidden', !isForgot);

    el.tabLogin.classList.toggle('active', isLogin);
    el.tabLogin.setAttribute('aria-selected', String(isLogin));
    el.tabRegister.classList.toggle('active', isRegister);
    el.tabRegister.setAttribute('aria-selected', String(isRegister));

    if (isLogin) {
      el.authHeading.textContent = 'Welcome back';
      el.authSubtitle.textContent = 'Sign in with your email and password to continue.';
      if (focus) el.loginEmail.focus();
      if (updateHash) history.replaceState(null, '', '#login');
    } else if (isRegister) {
      el.authHeading.textContent = 'Create your account';
      el.authSubtitle.textContent = 'Register with your email address and a strong password.';
      if (focus) el.registerEmail.focus();
      if (updateHash) history.replaceState(null, '', '#register');
    } else {
      el.authHeading.textContent = 'Reset your password';
      el.authSubtitle.textContent = 'Enter your email address and we will guide you from there.';
      el.forgotEmail.value = el.loginEmail.value.trim();
      if (focus) el.forgotEmail.focus();
      if (updateHash) history.replaceState(null, '', '#reset');
    }
  }

  function formatTimestamp(isoString) {
    if (!isoString) return '—';
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  }

  function showDashboard(user) {
    el.loadingView.classList.add('hidden');
    el.authView.classList.add('hidden');
    el.dashboardView.classList.remove('hidden');

    el.dashboardEmail.textContent = user.email;
    el.metaCreated.textContent = formatTimestamp(user.createdAt);
    el.metaLastLogin.textContent = formatTimestamp(user.lastLoginAt);
    history.replaceState(null, '', '#account');
  }

  async function apiRequest(url, options = {}) {
    const headers = {
      'X-Requested-With': 'fetch',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    };
    const response = await fetch(url, {
      method: options.method || 'GET',
      credentials: 'same-origin',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
  }

  async function checkSession() {
    try {
      const { ok, data } = await apiRequest('/api/me');
      if (ok && data.user) {
        showDashboard(data.user);
        return;
      }
    } catch {
      // Fall through to auth screen.
    }
    const initialMode = window.location.hash === '#register' ? 'register' : 'login';
    setMode(initialMode, { updateHash: false });
  }

  // Toggle password visibility
  document.querySelectorAll('.toggle-password').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      btn.setAttribute('aria-pressed', String(!showing));
      const baseLabel = btn.dataset.target === 'register-confirm' ? 'confirm password' : 'password';
      btn.setAttribute('aria-label', showing ? `Show ${baseLabel}` : `Hide ${baseLabel}`);
      const eye = btn.querySelector('.icon-eye');
      const eyeOff = btn.querySelector('.icon-eye-off');
      if (eye && eyeOff) {
        eye.classList.toggle('hidden', !showing);
        eyeOff.classList.toggle('hidden', showing);
      }
      input.focus();
    });
  });

  // Tab & navigation events
  el.tabLogin.addEventListener('click', () => setMode('login', { focus: true }));
  el.tabRegister.addEventListener('click', () => setMode('register', { focus: true }));
  el.goRegister.addEventListener('click', () => setMode('register', { focus: true }));
  el.goLogin.addEventListener('click', () => setMode('login', { focus: true }));
  el.forgotBtn.addEventListener('click', () => setMode('forgot', { focus: true }));
  el.backToLogin.addEventListener('click', () => setMode('login', { focus: true }));

  // Live password feedback
  el.registerPassword.addEventListener('input', updatePasswordStrength);
  el.registerConfirm.addEventListener('input', updateConfirmHint);

  // Login submit
  el.loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearAlert();

    const email = el.loginEmail.value.trim();
    const password = el.loginPassword.value;
    const rememberMe = el.loginRemember.checked;

    if (!isValidEmail(email)) {
      showAlert('Please enter a valid email address.');
      el.loginEmail.focus();
      return;
    }
    if (!password) {
      showAlert('Please enter your password.');
      el.loginPassword.focus();
      return;
    }

    setButtonLoading(el.loginSubmit, true, 'Sign in', 'Signing in...');
    try {
      const { ok, data } = await apiRequest('/api/login', {
        method: 'POST',
        body: { email, password, rememberMe },
      });
      if (!ok) {
        showAlert(data.error || 'Unable to sign in. Please try again.');
        return;
      }
      el.loginForm.reset();
      showDashboard(data.user);
    } catch {
      showAlert('Network error. Please check your connection and try again.');
    } finally {
      setButtonLoading(el.loginSubmit, false, 'Sign in', 'Signing in...');
    }
  });

  // Register submit
  el.registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearAlert();

    const email = el.registerEmail.value.trim();
    const password = el.registerPassword.value;
    const confirmPassword = el.registerConfirm.value;

    if (!isValidEmail(email)) {
      showAlert('Please enter a valid email address.');
      el.registerEmail.focus();
      return;
    }

    const { score } = evaluatePassword(password);
    if (score < 4) {
      showAlert('Please choose a password that meets all requirements below.');
      el.registerPassword.focus();
      return;
    }

    if (password !== confirmPassword) {
      showAlert('Passwords do not match.');
      el.registerConfirm.focus();
      return;
    }

    setButtonLoading(el.registerSubmit, true, 'Create account', 'Creating account...');
    try {
      const { ok, data } = await apiRequest('/api/register', {
        method: 'POST',
        body: { email, password, confirmPassword },
      });
      if (!ok) {
        showAlert(data.error || 'Unable to create account. Please try again.');
        return;
      }
      el.registerForm.reset();
      updatePasswordStrength();
      showDashboard(data.user);
    } catch {
      showAlert('Network error. Please check your connection and try again.');
    } finally {
      setButtonLoading(el.registerSubmit, false, 'Create account', 'Creating account...');
    }
  });

  // Forgot password submit
  el.forgotForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearAlert();

    const email = el.forgotEmail.value.trim();
    if (!isValidEmail(email)) {
      showAlert('Please enter a valid email address.');
      el.forgotEmail.focus();
      return;
    }

    setButtonLoading(el.forgotSubmit, true, 'Send reset instructions', 'Sending...');
    try {
      const { ok, data } = await apiRequest('/api/forgot-password', {
        method: 'POST',
        body: { email },
      });
      if (!ok) {
        showAlert(data.error || 'Unable to process request right now.');
        return;
      }
      showAlert(data.message, 'success');
    } catch {
      showAlert('Network error. Please check your connection and try again.');
    } finally {
      setButtonLoading(el.forgotSubmit, false, 'Send reset instructions', 'Sending...');
    }
  });

  // Logout
  el.logoutBtn.addEventListener('click', async () => {
    el.logoutBtn.disabled = true;
    try {
      await apiRequest('/api/logout', { method: 'POST' });
    } finally {
      el.logoutBtn.disabled = false;
      setMode('login', { focus: true });
      showAlert('You have been signed out safely.', 'success');
    }
  });

  checkSession();
})();
