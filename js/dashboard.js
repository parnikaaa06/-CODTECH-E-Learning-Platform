/* ===== DASHBOARD JS ===== */

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('navbar-placeholder') &&
    (document.getElementById('navbar-placeholder').innerHTML = getNavbarHTML('dashboard'));
  initTheme(); initNavbar();

  // Auth guard — allow viewing for demo even without login
  const user = getUser() || { name: 'Demo Learner', email: 'demo@codtech.com' };

  renderSidebar(user);
  renderHeader(user);
  renderStats();
  renderXP();
  renderBadges();
  renderCircularProgress();
  renderTimeline();
  renderContinueSection();
  initCountdown('2025-09-30', 'countdown-display');
});

function renderSidebar(user) {
  const el = document.getElementById('sidebar-user');
  if (!el) return;
  const xp = getXP();
  const badge = getBadge(xp);
  el.innerHTML = `
    <div class="sidebar-avatar">${user.name ? user.name[0].toUpperCase() : 'U'}</div>
    <div class="sidebar-name">${user.name || 'Learner'}</div>
    <div class="sidebar-email">${user.email || ''}</div>
    <div class="sidebar-badge-display">${badge.emoji} ${badge.name}</div>
  `;
  const prog = getProgress();
  const count = Object.values(prog).filter(v => v > 0).length;
  const sbCount = document.getElementById('sb-count');
  if (sbCount) sbCount.textContent = count;
}

function renderHeader(user) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const greetEl = document.getElementById('dash-greeting');
  if (greetEl) greetEl.textContent = `${greeting}, ${user.name ? user.name.split(' ')[0] : 'Learner'}! 👋`;

  const dateEl = document.getElementById('dash-date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }
}

function renderStats() {
  const prog = getProgress();
  const xp = getXP();
  const enrolled = Object.values(prog).filter(v => v > 0).length;
  const completed = Object.values(prog).filter(v => v >= 100).length;
  const inProgress = enrolled - completed;
  const avgProg = enrolled > 0
    ? Math.round(Object.values(prog).filter(v => v > 0).reduce((a, b) => a + b, 0) / enrolled)
    : 0;

  const statsEl = document.getElementById('stats-row');
  if (!statsEl) return;
  statsEl.innerHTML = `
    <div class="stat-card">
      <div class="stat-icon">📚</div>
      <div class="stat-number">${enrolled}</div>
      <div class="stat-label">Courses Enrolled</div>
      <div class="stat-trend">↑ Active learner</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon">✅</div>
      <div class="stat-number">${completed}</div>
      <div class="stat-label">Completed</div>
      <div class="stat-trend">${completed > 0 ? '🎉 Great work!' : 'Keep going!'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon">▶</div>
      <div class="stat-number">${inProgress}</div>
      <div class="stat-label">In Progress</div>
      <div class="stat-trend">${inProgress > 0 ? '↑ Keep it up' : 'Start a course!'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon">⚡</div>
      <div class="stat-number">${xp}</div>
      <div class="stat-label">Total XP Earned</div>
      <div class="stat-trend">${getBadge(xp).emoji} ${getBadge(xp).name}</div>
    </div>
  `;

  // Animate numbers
  statsEl.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.textContent);
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = cur;
      if (cur >= target) clearInterval(timer);
    }, 30);
  });
}

function renderXP() {
  const xp = getXP();
  const badge = getBadge(xp);

  const totalEl = document.getElementById('xp-total');
  const barEl = document.getElementById('xp-bar');
  const curEl = document.getElementById('xp-badge-cur');
  const nextEl = document.getElementById('xp-next');

  if (totalEl) totalEl.textContent = `${xp} XP`;

  let pct = 0, nextLabel = '';
  if (xp < 400) {
    pct = (xp / 400) * 100;
    nextLabel = `Next: Intermediate (${400 - xp} XP left)`;
  } else if (xp < 1000) {
    pct = ((xp - 400) / 600) * 100;
    nextLabel = `Next: Pro (${1000 - xp} XP left)`;
  } else {
    pct = 100;
    nextLabel = '🏆 Max Level Reached!';
  }

  if (barEl) setTimeout(() => { barEl.style.width = pct + '%'; }, 300);
  if (curEl) curEl.textContent = `${badge.emoji} ${badge.name}`;
  if (nextEl) nextEl.textContent = nextLabel;

  // Update circular stats
  ['cs-enrolled','cs-completed','cs-inprogress','cs-xp'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
  });
  const prog = getProgress();
  const enrolled = Object.values(prog).filter(v => v > 0).length;
  const completed = Object.values(prog).filter(v => v >= 100).length;
  const inProgress = enrolled - completed;
  const setEl = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
  setEl('cs-enrolled', enrolled);
  setEl('cs-completed', completed);
  setEl('cs-inprogress', inProgress);
  setEl('cs-xp', xp + ' XP');
}

function renderBadges() {
  const xp = getXP();
  const el = document.getElementById('badges-grid');
  if (!el) return;
  const badges = [
    { name: 'Beginner', emoji: '🥉', pts: '0 XP', earned: true },
    { name: 'Intermediate', emoji: '🥈', pts: '400 XP', earned: xp >= 400 },
    { name: 'Pro', emoji: '🏆', pts: '1000 XP', earned: xp >= 1000 },
    { name: 'Completer', emoji: '✅', pts: 'Finish 1', earned: Object.values(getProgress()).some(v => v >= 100) },
    { name: 'Streak', emoji: '🔥', pts: '7 days', earned: false },
    { name: 'Legend', emoji: '🌟', pts: '2000 XP', earned: xp >= 2000 },
  ];
  el.innerHTML = badges.map(b => `
    <div class="badge-item ${b.earned ? 'earned' : 'locked'}">
      <div class="badge-emoji">${b.emoji}</div>
      <div class="badge-name">${b.name}</div>
      <div class="badge-pts">${b.pts}</div>
    </div>
  `).join('');
}

function renderCircularProgress() {
  const prog = getProgress();
  const vals = Object.values(prog).filter(v => v > 0);
  const avg = vals.length > 0 ? Math.round(vals.reduce((a,b)=>a+b,0) / vals.length) : 0;

  const pctEl = document.getElementById('circ-pct');
  const circle = document.getElementById('progress-circle');
  if (pctEl) pctEl.textContent = avg + '%';
  if (circle) {
    const circumference = 364;
    const offset = circumference - (avg / 100) * circumference;
    setTimeout(() => { circle.style.strokeDashoffset = offset; }, 400);
  }
}

function renderTimeline() {
  const prog = getProgress();
  const el = document.getElementById('timeline');
  if (!el) return;

  const events = [];
  COURSES.forEach(c => {
    const p = prog[c.id];
    if (!p) return;
    if (p >= 100) {
      events.push({ title: `Completed "${c.title}"`, sub: `+200 XP · ${c.category}`, color: '#10b981', time: '2 days ago', emoji: '🎉' });
    } else if (p > 0) {
      events.push({ title: `Started "${c.title}"`, sub: `${p}% progress · ${c.category}`, color: '#7c3aed', time: '4 days ago', emoji: '▶' });
    }
  });

  if (events.length === 0) {
    el.innerHTML = '<p style="font-size:0.85rem;color:var(--text-muted)">No activity yet. Start a course to see your timeline!</p>';
    return;
  }

  events.push({ title: 'Joined CODTECH', sub: 'Welcome to your learning journey!', color: '#06b6d4', time: '1 week ago', emoji: '🚀' });

  el.innerHTML = events.slice(0, 6).map(ev => `
    <div class="timeline-item">
      <div class="timeline-dot" style="background:${ev.color}"></div>
      <div class="timeline-content">
        <div class="timeline-title">${ev.emoji} ${ev.title}</div>
        <div class="timeline-meta">
          <span>${ev.sub}</span>
          <span>${ev.time}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderContinueSection() {
  const prog = getProgress();
  const el = document.getElementById('continue-section');
  if (!el) return;

  const active = COURSES.filter(c => prog[c.id] > 0 && prog[c.id] < 100);
  const notStarted = COURSES.filter(c => !prog[c.id]);

  if (active.length === 0 && notStarted.length === 0) {
    el.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem">🎉 You\'ve completed all courses! Check out new ones.</p>';
    return;
  }

  const show = active.length > 0 ? active : notStarted.slice(0, 3);

  el.innerHTML = show.map(c => {
    const p = prog[c.id] || 0;
    return `
    <div class="continue-card" onclick="window.location='course-details.html?id=${c.id}'">
      <div class="continue-thumb" style="background:linear-gradient(135deg,${c.color}22,${c.color}44)">
        ${c.emoji}
      </div>
      <div class="continue-info">
        <div class="continue-title">${c.title}</div>
        <div class="continue-meta">By ${c.instructor} · ${c.duration}</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${p}%"></div>
        </div>
        <div style="font-size:0.7rem;color:var(--text-muted);margin-top:0.25rem">${p}% complete</div>
      </div>
      <div class="continue-action">
        <button class="btn btn-primary btn-sm">${p > 0 ? '▶ Resume' : '🚀 Start'}</button>
      </div>
    </div>`;
  }).join('');
}

function addDemoProgress() {
  const prog = getProgress();
  COURSES.forEach(c => {
    if (!prog[c.id]) prog[c.id] = 0;
    prog[c.id] = Math.min(100, (prog[c.id] || 0) + 10);
  });
  setProgress(prog);
  addXP(30);
  showNotification('⚡ Progress Updated!', '+10% on all courses, +30 XP', 'success');
  setTimeout(() => location.reload(), 800);
}

function resetProgress() {
  if (confirm('Reset all progress? This cannot be undone.')) {
    setProgress({});
    localStorage.setItem('codtech_xp', '0');
    showNotification('🔄 Progress Reset', 'All progress has been cleared.', 'warning');
    setTimeout(() => location.reload(), 800);
  }
}

function logout() {
  localStorage.removeItem('codtech_user');
  window.location.href = 'login.html';
}

// Attach notif container for dashboard (no navbar placeholder here in sidebar layout)
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('notif-container')) {
    const c = document.createElement('div');
    c.id = 'notif-container';
    c.className = 'notification-container';
    document.body.appendChild(c);
  }
});
