/* ===== COURSES PAGE JS ===== */

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('navbar-placeholder').innerHTML = getNavbarHTML('courses');
  document.getElementById('footer-placeholder').innerHTML = getFooterHTML();
  initTheme(); initNavbar(); initScrollReveal();

  // Simulate skeleton loading
  setTimeout(() => {
    document.getElementById('skeleton-grid').style.display = 'none';
    document.getElementById('courses-grid').style.display = 'grid';
    renderCourses();
    renderRecommendations();
  }, 1200);

  // Search
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', debounce(renderCourses, 300));

  // Category filters
  document.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-cat]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCourses();
    });
  });

  // Sort
  document.getElementById('sort-select').addEventListener('change', renderCourses);
});

function getActiveCat() {
  const active = document.querySelector('[data-cat].active');
  return active ? active.dataset.cat : 'all';
}

function renderCourses() {
  const query = document.getElementById('search-input').value.toLowerCase();
  const cat = getActiveCat();
  const sort = document.getElementById('sort-select').value;
  const progress = getProgress();

  let filtered = COURSES.filter(c => {
    const matchCat = cat === 'all' || c.category === cat;
    const matchQ = !query || c.title.toLowerCase().includes(query) || c.instructor.toLowerCase().includes(query) || c.category.toLowerCase().includes(query);
    return matchCat && matchQ;
  });

  // Sort
  if (sort === 'rating') filtered.sort((a,b) => b.rating - a.rating);
  else if (sort === 'popular') filtered.sort((a,b) => b.students - a.students);
  else if (sort === 'progress') filtered.sort((a,b) => (progress[b.id]||0) - (progress[a.id]||0));

  const count = document.getElementById('results-count');
  count.innerHTML = `<strong>${filtered.length}</strong> course${filtered.length !== 1 ? 's' : ''} found`;

  const grid = document.getElementById('courses-grid');
  const empty = document.getElementById('empty-state');

  if (filtered.length === 0) {
    grid.style.display = 'none';
    empty.style.display = 'block';
    return;
  }

  grid.style.display = 'grid';
  empty.style.display = 'none';

  grid.innerHTML = filtered.map(c => {
    const p = progress[c.id] || 0;
    const isCompleted = p >= 100;

    return `
    <div class="course-card" onclick="viewCourse(${c.id})" style="animation:fadeInUp 0.4s ease forwards">
      <div class="course-card-ribbon">
        ${isCompleted ? '<span class="badge badge-green">✅ Done</span>' : p > 0 ? '<span class="badge badge-cyan">▶ In Progress</span>' : ''}
      </div>
      <div class="course-thumb" style="background:linear-gradient(135deg,${c.color}18,${c.color}38)">
        <span style="font-size:4rem">${c.emoji}</span>
        <div class="course-overlay">▶ View Course</div>
      </div>
      <div class="course-body">
        <div class="course-header">
          <div>
            <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:var(--accent-1);margin-bottom:0.3rem">${c.category}</div>
            <div class="course-title">${c.title}</div>
          </div>
          <span class="badge badge-purple" style="flex-shrink:0">${c.level}</span>
        </div>
        <div class="course-instructor">👨‍🏫 ${c.instructor}</div>
        <div class="course-stats">
          <span>⏱️ ${c.duration}</span>
          <span>📖 ${c.lessons} lessons</span>
          <span>👥 ${(c.students/1000).toFixed(1)}k students</span>
        </div>
        ${p > 0 ? `
        <div class="course-progress-section">
          <div class="course-progress-header">
            <span>Progress</span>
            <span>${p}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${p}%"></div>
          </div>
        </div>` : ''}
        <div class="course-footer">
          <div class="course-rating-big">⭐ ${c.rating}</div>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();viewCourse(${c.id})">
            ${p > 0 ? '▶ Continue' : '🚀 Start'}
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function viewCourse(id) {
  // Track for recommendations
  const viewed = JSON.parse(localStorage.getItem('codtech_viewed') || '[]');
  if (!viewed.includes(id)) viewed.push(id);
  localStorage.setItem('codtech_viewed', JSON.stringify(viewed));
  window.location.href = `course-details.html?id=${id}`;
}

function renderRecommendations() {
  const viewed = JSON.parse(localStorage.getItem('codtech_viewed') || '[]');
  const progress = getProgress();

  // Recommend courses not started
  let recs = COURSES.filter(c => !progress[c.id] || progress[c.id] === 0);
  if (recs.length < 3) recs = COURSES.slice(0, 3);
  recs = recs.slice(0, 3);

  document.getElementById('recommendations').innerHTML = recs.map(c => `
    <div class="course-card reveal" onclick="viewCourse(${c.id})">
      <div class="course-thumb" style="background:linear-gradient(135deg,${c.color}18,${c.color}38)">
        <span style="font-size:4rem">${c.emoji}</span>
        <div class="course-overlay">▶ View Course</div>
      </div>
      <div class="course-body">
        <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:var(--accent-1);margin-bottom:0.3rem">${c.category}</div>
        <div class="course-title" style="margin-bottom:0.4rem">${c.title}</div>
        <div class="course-instructor">👨‍🏫 ${c.instructor}</div>
        <div class="course-footer" style="margin-top:0.75rem">
          <div class="course-rating-big">⭐ ${c.rating}</div>
          <button class="btn btn-secondary btn-sm">View →</button>
        </div>
      </div>
    </div>
  `).join('');
}

function clearSearch() {
  document.getElementById('search-input').value = '';
  renderCourses();
}

function clearFilters() {
  document.getElementById('search-input').value = '';
  document.querySelectorAll('[data-cat]').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-cat="all"]').classList.add('active');
  renderCourses();
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}
