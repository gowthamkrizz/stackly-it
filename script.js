
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();


const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
}


const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  revealEls.forEach(el => revealObs.observe(el));
}


document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});


document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});


const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const success = document.getElementById('form-success');
    if (success) {
      success.classList.add('show');
      contactForm.reset();
      setTimeout(() => success.classList.remove('show'), 4000);
    }
  });
}


document.querySelectorAll('.nl-form, .nl-widget').forEach(form => {
  const btn = form.querySelector('button');
  const input = form.querySelector('input');
  if (btn && input) {
    btn.addEventListener('click', () => {
      if (input.value.trim()) {
        btn.textContent = 'Subscribed ✓';
        btn.style.background = 'var(--success)';
        input.value = '';
        setTimeout(() => { btn.textContent = 'Subscribe'; btn.style.background = ''; }, 3000);
      }
    });
  }
});


const CREDENTIALS = {
  employee: { email: 'student@mail.com', password: '123', name: 'Gowtham',   role: 'student'   },
  admin:    { email: 'admin@stackly.com',    password: 'admin123',    name: 'Admin User', role: 'Admin'       }
};

let activeTab = 'employee';

function switchTab(tab, btn) {
  activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  clearLoginError();
  document.getElementById('login-email').value    = '';
  document.getElementById('login-password').value = '';
}

function showLoginError(msg) {
  const el = document.getElementById('error-msg');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
}

function clearLoginError() {
  const el = document.getElementById('error-msg');
  if (el) el.classList.remove('show');
}

function handleLogin() {
  clearLoginError();
  const email    = (document.getElementById('login-email')?.value || '').trim();
  const password = document.getElementById('login-password')?.value || '';

  if (!email || !password) { showLoginError('Please enter your email and password.'); return; }

  const cred = CREDENTIALS[activeTab];
  if (email === cred.email && password === cred.password) {
    document.getElementById('dash-name').textContent     = cred.name;
    document.getElementById('dash-role').textContent     = cred.role;
    document.getElementById('greeting-name').textContent = cred.name.split(' ')[0];
    document.getElementById('login-page').style.display     = 'none';
    document.getElementById('dashboard-page').style.display = 'block';
    document.getElementById('dash-date').textContent =
      new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  } else {
    showLoginError(`Invalid credentials. Hint – Email: ${cred.email} / Password: ${cred.password}`);
  }
}

function handleLogout() {
  document.getElementById('dashboard-page').style.display = 'none';
  document.getElementById('login-page').style.display     = 'flex';
  document.getElementById('login-email').value    = '';
  document.getElementById('login-password').value = '';
}


document.addEventListener('keydown', e => {
  const lp = document.getElementById('login-page');
  if (e.key === 'Enter' && lp && lp.style.display !== 'none') handleLogin();
});