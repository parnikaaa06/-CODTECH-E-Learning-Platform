/* ===== APP.JS — Extra Enhancements ===== */

// ===== SMOOTH PAGE TRANSITIONS =====
document.addEventListener('DOMContentLoaded', () => {
  // Fade-in all internal links
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
    link.addEventListener('click', e => {
      const target = link.href;
      if (target === window.location.href) return;
      e.preventDefault();
      document.body.style.opacity = '0';
      document.body.style.transition = 'opacity 0.2s ease';
      setTimeout(() => { window.location.href = target; }, 200);
    });
  });

  // Restore opacity on load
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.3s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', e => {
  // Alt + D → Dashboard
  if (e.altKey && e.key === 'd') window.location.href = 'dashboard.html';
  // Alt + C → Courses
  if (e.altKey && e.key === 'c') window.location.href = 'courses.html';
  // Alt + T → Toggle theme
  if (e.altKey && e.key === 't') { if(typeof toggleTheme === 'function') toggleTheme(); }
});

// ===== AUTO SHOW WELCOME NOTIFICATION =====
(function() {
  const shown = sessionStorage.getItem('welcome_shown');
  if (!shown && typeof getUser === 'function') {
    const u = getUser();
    if (u) {
      setTimeout(() => {
        if (typeof showNotification === 'function') {
          showNotification('👋 Welcome back!', `Good to see you, ${u.name ? u.name.split(' ')[0] : 'Learner'}!`, 'info');
        }
        sessionStorage.setItem('welcome_shown', '1');
      }, 1500);
    }
  }
})();

// ===== ACTIVE NAV HIGHLIGHT (enhanced) =====
(function highlightNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .sidebar-link').forEach(link => {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (href && page.includes(href.split('.')[0]) && href !== '#') {
      link.classList.add('active');
    }
  });
})();
