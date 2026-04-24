/* ===== SHARED COMPONENTS ===== */

function getNavbarHTML(activePage) {
  const user = getUser();
  const xp = getXP();
  const badge = getBadge(xp);

  return `
  <nav class="navbar">
    <div class="navbar-inner">
      <a href="index.html" class="navbar-logo">
        <div class="logo-icon">⚡</div>
        CODTECH
      </a>
      <ul class="nav-links">
        <li><a href="index.html" class="nav-link ${activePage==='home'?'active':''}">Home</a></li>
        <li><a href="courses.html" class="nav-link ${activePage==='courses'?'active':''}">Courses</a></li>
        <li><a href="dashboard.html" class="nav-link ${activePage==='dashboard'?'active':''}">Dashboard</a></li>
        <li><a href="certificate.html" class="nav-link ${activePage==='certificate'?'active':''}">Certificate</a></li>
        ${!user ? `<li><a href="login.html" class="nav-link ${activePage==='login'?'active':''}">Login</a></li>` : ''}
      </ul>
      <div class="nav-actions">
        ${user ? `<div class="xp-display" id="nav-xp">${badge.emoji} ${xp} XP</div>` : ''}
        <button class="btn-theme" title="Toggle theme">🌙</button>
        <button class="btn-notif" title="Notifications">
          🔔
          <span class="notif-dot"></span>
        </button>
        ${user ? `<div class="nav-avatar" title="${user.name}" onclick="window.location='dashboard.html'">${user.name ? user.name[0].toUpperCase() : 'U'}</div>` : ''}
        <div class="hamburger">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
    <ul class="mobile-nav">
      <li><a href="index.html" class="nav-link">Home</a></li>
      <li><a href="courses.html" class="nav-link">Courses</a></li>
      <li><a href="dashboard.html" class="nav-link">Dashboard</a></li>
      <li><a href="certificate.html" class="nav-link">Certificate</a></li>
      ${!user ? `<li><a href="login.html" class="nav-link">Login</a></li>` : ''}
    </ul>
  </nav>

  <div class="notif-panel" id="notif-panel">
    <div class="notif-panel-header">
      <h4>Notifications</h4>
      <span class="badge badge-purple">3 new</span>
    </div>
    <div class="notif-items">
      <div class="notif-item">
        <div class="notif-item-icon">🎉</div>
        <div class="notif-item-text">
          <strong>Course Completed!</strong>
          You finished "HTML & CSS Foundations"
          <div class="notif-item-time">2 hours ago</div>
        </div>
      </div>
      <div class="notif-item">
        <div class="notif-item-icon">⭐</div>
        <div class="notif-item-text">
          <strong>Badge Unlocked!</strong>
          You earned the Intermediate badge
          <div class="notif-item-time">Yesterday</div>
        </div>
      </div>
      <div class="notif-item">
        <div class="notif-item-icon">📢</div>
        <div class="notif-item-text">
          <strong>New Course Added</strong>
          "AI & Prompt Engineering" is now live
          <div class="notif-item-time">3 days ago</div>
        </div>
      </div>
      <div class="notif-item">
        <div class="notif-item-icon">🏆</div>
        <div class="notif-item-text">
          <strong>XP Milestone</strong>
          You've earned 500 XP total!
          <div class="notif-item-time">1 week ago</div>
        </div>
      </div>
    </div>
  </div>
  <div id="notif-container" class="notification-container"></div>
  `;
}

function getFooterHTML() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="navbar-logo" style="display:inline-flex">
            <div class="logo-icon">⚡</div>
            CODTECH
          </a>
          <p>Empowering the next generation of developers, designers, and data scientists with world-class online education.</p>
          <div class="social-links" style="margin-top:1.25rem">
            <a href="#" class="social-link">🐦</a>
            <a href="#" class="social-link">💼</a>
            <a href="#" class="social-link">📘</a>
            <a href="#" class="social-link">📸</a>
          </div>
        </div>
        <div class="footer-col">
          <h5>Platform</h5>
          <div class="footer-links">
            <a href="courses.html">All Courses</a>
            <a href="dashboard.html">Dashboard</a>
            <a href="certificate.html">Certificates</a>
            <a href="#">Pricing</a>
          </div>
        </div>
        <div class="footer-col">
          <h5>Company</h5>
          <div class="footer-links">
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">Press</a>
          </div>
        </div>
        <div class="footer-col">
          <h5>Support</h5>
          <div class="footer-links">
            <a href="#">Help Center</a>
            <a href="#">Community</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 CODTECH E-Learning. All rights reserved. Built with ❤️</p>
        <div class="flex gap-2">
          <span class="badge badge-purple">v2.0</span>
          <span class="badge badge-green">🟢 All Systems Operational</span>
        </div>
      </div>
    </div>
  </footer>
  `;
}
