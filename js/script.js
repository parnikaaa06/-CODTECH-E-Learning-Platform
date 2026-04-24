/* ===== CODTECH E-LEARNING | GLOBAL SCRIPT ===== */

// ===== THEME TOGGLE =====
const THEME_KEY = 'codtech_theme';

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeBtn(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
  updateThemeBtn(next);
}

function updateThemeBtn(theme) {
  document.querySelectorAll('.btn-theme').forEach(btn => {
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.title = theme === 'dark' ? 'Switch to Light' : 'Switch to Dark';
  });
}

// ===== USER STATE =====
const USER_KEY = 'codtech_user';
const PROGRESS_KEY = 'codtech_progress';
const XP_KEY = 'codtech_xp';

function getUser() {
  const u = localStorage.getItem(USER_KEY);
  return u ? JSON.parse(u) : null;
}

function setUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function isLoggedIn() {
  return !!getUser();
}

function getProgress() {
  const p = localStorage.getItem(PROGRESS_KEY);
  return p ? JSON.parse(p) : {};
}

function setProgress(prog) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(prog));
}

function getXP() {
  return parseInt(localStorage.getItem(XP_KEY) || '0');
}

function addXP(amount) {
  const xp = getXP() + amount;
  localStorage.setItem(XP_KEY, xp.toString());
  return xp;
}

function getBadge(xp) {
  if (xp >= 1000) return { name: 'Pro', emoji: '🏆', color: '#f59e0b' };
  if (xp >= 400) return { name: 'Intermediate', emoji: '🥈', color: '#94a3b8' };
  return { name: 'Beginner', emoji: '🥉', color: '#cd7c3e' };
}

// ===== COURSES DATA =====
const COURSES = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    instructor: 'Alex Johnson',
    category: 'Development',
    duration: '12 weeks',
    lessons: 48,
    level: 'Intermediate',
    rating: 4.9,
    students: 12400,
    color: '#7c3aed',
    emoji: '💻',
    videoId: 'nu_pCVPKzTk',
    description: 'Master React, Node.js, MongoDB and build production-ready applications from scratch. Learn industry best practices and modern tools.',
    modules: [
      { title: 'HTML & CSS Foundations', lessons: 8, duration: '4h 20m' },
      { title: 'JavaScript Essentials', lessons: 10, duration: '6h 10m' },
      { title: 'React Fundamentals', lessons: 12, duration: '8h 30m' },
      { title: 'Node.js & Express', lessons: 10, duration: '5h 45m' },
      { title: 'MongoDB & Databases', lessons: 8, duration: '4h 20m' },
    ]
  },
  {
    id: 2,
    title: 'Data Science & ML',
    instructor: 'Sarah Chen',
    category: 'Data Science',
    duration: '10 weeks',
    lessons: 40,
    level: 'Advanced',
    rating: 4.8,
    students: 9800,
    color: '#06b6d4',
    emoji: '📊',
    videoId: 'ua-CiDNNj30',
    description: 'Dive into machine learning, statistical analysis, and data visualization using Python, pandas, scikit-learn and TensorFlow.',
    modules: [
      { title: 'Python for Data Science', lessons: 8, duration: '5h 00m' },
      { title: 'Statistical Analysis', lessons: 9, duration: '6h 15m' },
      { title: 'Machine Learning Basics', lessons: 10, duration: '7h 30m' },
      { title: 'Deep Learning', lessons: 8, duration: '5h 45m' },
      { title: 'Model Deployment', lessons: 5, duration: '3h 00m' },
    ]
  },
  {
    id: 3,
    title: 'UI/UX Design Mastery',
    instructor: 'Maya Rodriguez',
    category: 'Design',
    duration: '8 weeks',
    lessons: 32,
    level: 'Beginner',
    rating: 4.9,
    students: 8200,
    color: '#ec4899',
    emoji: '🎨',
    videoId: 'c9Wg6Cb_YlU',
    description: 'Learn Figma, design systems, prototyping, user research and how to craft beautiful digital experiences that delight users.',
    modules: [
      { title: 'Design Principles', lessons: 6, duration: '3h 30m' },
      { title: 'Figma Mastery', lessons: 8, duration: '5h 00m' },
      { title: 'User Research', lessons: 6, duration: '4h 00m' },
      { title: 'Prototyping', lessons: 7, duration: '4h 30m' },
      { title: 'Design Systems', lessons: 5, duration: '3h 00m' },
    ]
  },
  {
    id: 4,
    title: 'Cloud & DevOps',
    instructor: 'James Park',
    category: 'DevOps',
    duration: '9 weeks',
    lessons: 36,
    level: 'Intermediate',
    rating: 4.7,
    students: 6500,
    color: '#f59e0b',
    emoji: '☁️',
    videoId: 'M988_fsOSWo',
    description: 'AWS, Docker, Kubernetes, CI/CD pipelines — master cloud infrastructure and deploy scalable apps like a professional.',
    modules: [
      { title: 'Linux & Networking', lessons: 7, duration: '4h 30m' },
      { title: 'Docker Containers', lessons: 8, duration: '5h 00m' },
      { title: 'Kubernetes Orchestration', lessons: 8, duration: '5h 30m' },
      { title: 'AWS Services', lessons: 9, duration: '6h 00m' },
      { title: 'CI/CD Pipelines', lessons: 4, duration: '2h 30m' },
    ]
  },
  {
    id: 5,
    title: 'Cybersecurity Essentials',
    instructor: 'Omar Hassan',
    category: 'Security',
    duration: '8 weeks',
    lessons: 34,
    level: 'Intermediate',
    rating: 4.8,
    students: 7100,
    color: '#10b981',
    emoji: '🔐',
    videoId: 'lpa8uy4DyMo',
    description: 'Ethical hacking, penetration testing, network security, OWASP Top 10 — learn to protect systems from real-world threats.',
    modules: [
      { title: 'Network Security', lessons: 7, duration: '4h 00m' },
      { title: 'Ethical Hacking', lessons: 8, duration: '5h 30m' },
      { title: 'Web Security & OWASP', lessons: 7, duration: '4h 30m' },
      { title: 'Cryptography', lessons: 6, duration: '4h 00m' },
      { title: 'Incident Response', lessons: 6, duration: '3h 30m' },
    ]
  },
  {
    id: 6,
    title: 'Mobile App Development',
    instructor: 'Lisa Wang',
    category: 'Development',
    duration: '10 weeks',
    lessons: 42,
    level: 'Beginner',
    rating: 4.6,
    students: 5900,
    color: '#8b5cf6',
    emoji: '📱',
    videoId: 'VPvVD8t02U8',
    description: 'Build cross-platform mobile apps using React Native. Publish to App Store and Google Play with real-world projects.',
    modules: [
      { title: 'React Native Basics', lessons: 9, duration: '5h 30m' },
      { title: 'Navigation & State', lessons: 9, duration: '6h 00m' },
      { title: 'Native Device APIs', lessons: 8, duration: '5h 00m' },
      { title: 'App Store Deployment', lessons: 8, duration: '4h 30m' },
      { title: 'Performance & Testing', lessons: 8, duration: '4h 00m' },
    ]
  }
];

function getCourse(id) {
  return COURSES.find(c => c.id === parseInt(id));
}

// ===== NOTIFICATIONS =====
function showNotification(title, msg, type = 'success') {
  const icons = { success: '✅', info: 'ℹ️', warning: '⚠️' };
  const container = document.getElementById('notif-container');
  if (!container) return;

  const el = document.createElement('div');
  el.className = `notification notif-${type}`;
  el.innerHTML = `
    <div class="notif-icon">${icons[type]}</div>
    <div class="notif-body">
      <div class="notif-title">${title}</div>
      <div class="notif-msg">${msg}</div>
    </div>
    <div class="notif-close" onclick="dismissNotif(this)">✕</div>
  `;
  container.appendChild(el);

  setTimeout(() => {
    el.classList.add('hiding');
    setTimeout(() => el.remove(), 300);
  }, 4000);
}

function dismissNotif(btn) {
  const el = btn.closest('.notification');
  el.classList.add('hiding');
  setTimeout(() => el.remove(), 300);
}

// ===== NOTIFICATION PANEL =====
function toggleNotifPanel() {
  const panel = document.getElementById('notif-panel');
  if (panel) panel.classList.toggle('open');
}

// ===== NAVBAR =====
function initNavbar() {
  const user = getUser();
  const avatar = document.querySelector('.nav-avatar');
  if (avatar && user) {
    avatar.textContent = user.name ? user.name[0].toUpperCase() : 'U';
  }

  const xpEl = document.getElementById('nav-xp');
  if (xpEl) {
    const xp = getXP();
    const badge = getBadge(xp);
    xpEl.textContent = `${badge.emoji} ${xp} XP`;
  }

  // Hamburger
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      mobileNav.classList.contains('open')
        ? (spans[0].style.transform = 'rotate(45deg) translate(5px,5px)',
           spans[1].style.opacity = '0',
           spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)')
        : (spans[0].style.transform = '',
           spans[1].style.opacity = '',
           spans[2].style.transform = '');
    });
  }

  // Active nav
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(path)) link.classList.add('active');
  });
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== COUNTDOWN TIMER =====
function initCountdown(targetDateStr, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  function update() {
    const target = new Date(targetDateStr);
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) {
      container.innerHTML = '<span class="badge badge-green">🎉 Internship Complete!</span>';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    container.innerHTML = `
      <div class="countdown-item"><span class="countdown-val">${d}</span><span class="countdown-label">Days</span></div>
      <div class="countdown-sep">:</div>
      <div class="countdown-item"><span class="countdown-val">${String(h).padStart(2,'0')}</span><span class="countdown-label">Hrs</span></div>
      <div class="countdown-sep">:</div>
      <div class="countdown-item"><span class="countdown-val">${String(m).padStart(2,'0')}</span><span class="countdown-label">Min</span></div>
      <div class="countdown-sep">:</div>
      <div class="countdown-item"><span class="countdown-val">${String(s).padStart(2,'0')}</span><span class="countdown-label">Sec</span></div>
    `;
  }
  update();
  setInterval(update, 1000);
}

// ===== AUTH GUARD =====
function requireAuth(redirectTo = 'login.html') {
  if (!isLoggedIn()) {
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initScrollReveal();
  document.body.classList.add('page-fade');

  // Bind theme buttons
  document.querySelectorAll('.btn-theme').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  // Bind notif panel
  document.querySelectorAll('.btn-notif').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleNotifPanel();
    });
  });

  document.addEventListener('click', (e) => {
    const panel = document.getElementById('notif-panel');
    if (panel && !panel.contains(e.target) && !e.target.closest('.btn-notif')) {
      panel.classList.remove('open');
    }
  });
});
