# ⚡ CODTECH E-Learning Platform

A **fully responsive, modern frontend-only E-learning platform UI** built with pure HTML5, CSS3, and Vanilla JavaScript.

## 📘 Project Description

This project is an interactive E-learning platform prototype designed to demonstrate a polished frontend experience for online education. It includes a responsive landing page, login flow, course browsing, course detail views, dashboard analytics, certificate generation, and gamified progress tracking. The application is built entirely with static files and JavaScript, making it easy to run locally without a backend.

---
## Internship Details
- **E-LEARNING PLATFORM UI**
- **Company:** CODTECH IT SOLUTIONS Private Limited
- **Name:** PARNIKA PURANIK
- **Intern ID:** CTIS7612
- **Domain:** Front End Development
- **Duration:** 4 Weeks
- **Mentor:** Neela Santhosh Kumar

## 🚀 Quick Start

1. **Open `login.html`** in any modern browser — no server needed!
2. Use the pre-filled demo credentials:
   - **Email:** `demo@codtech.com`
   - **Password:** `demo123`
   - (or enter any email/password — all logins work for demo)
3. You'll be redirected to your **Dashboard** automatically.

> **Tip:** Double-click `index.html` to start from the homepage.

## 🖥️ Run Locally from Terminal

1. Open a terminal in the project folder: `P:\CODETECH IT SOLUTIONS\TASK4`
2. Run the local server using Python:
   ```powershell
   python -m http.server 8000
   ```
3. Open your browser at:
   ```text
   http://localhost:8000
   ```

> If you prefer Node and have `http-server` installed, use:
> ```powershell
> npx http-server . -p 8000
> ```

---

## 📂 Project Structure

```
/elearning
│── index.html            → 🏠 Landing / Home Page
│── login.html            → 🔐 Login Page
│── courses.html          → 📚 Course Listing Page
│── course-details.html   → 🎥 Individual Course View
│── dashboard.html        → 📊 User Progress Dashboard
│── certificate.html      → 🏆 Certificate Generator
│── 404.html              → 🔭 404 Error Page
│
│── /css
│   ├── style.css         → Global styles, variables, components
│   ├── dashboard.css     → Dashboard-specific styles
│   └── courses.css       → Courses page styles
│
│── /js
│   ├── script.js         → Global JS: theme, auth, notifications, data
│   ├── components.js     → Reusable navbar & footer HTML generators
│   ├── courses.js        → Course filtering, search, rendering
│   └── dashboard.js      → Dashboard stats, charts, timeline
│
│── /assets
│   ├── /icons            → SVG icons and logo
│   └── /images           → Image assets
```

---

## ✨ Features Implemented

### 🔐 Login Page
- Glassmorphism card with animated background blobs
- Email + Password with pre-filled demo credentials
- Animated loading spinner on sign-in
- Social login buttons (Google, GitHub)
- Floating stat counters in background

### 🏠 Home Page
- Full-screen hero with animated floating cards
- Animated counter stats (12K+ learners, 50+ courses…)
- 6 featured course cards with progress indicators
- Feature highlights (6 cards)
- Student testimonials
- CTA section with gradient background

### 📚 Courses Page
- **Skeleton loading** animation (1.2s shimmer before content)
- **Real-time search** with 300ms debounce
- **Category filter** buttons (All, Development, Data Science, Design, DevOps, Security)
- **Sidebar filters** (Level, Duration, Rating, Progress)
- **Sort options** (Popular, Rating, Newest, My Progress)
- Course cards with progress bars, ratings, hover overlay
- **Smart recommendations** section based on progress
- Animated card entrance on load

### 🎥 Course Details Page
- **Embedded YouTube video player** (real, working iframes)
- Breadcrumb navigation
- Instructor chip, meta stats row
- **Accordion-style module list** (5 modules per course, expandable)
- Lesson checklist based on progress
- Sticky enroll card with dynamic progress bar
- "Start Course" → "Continue" → "Get Certificate" flow
- Achievement badges panel (locked/unlocked states)
- "Mark as Completed" button with XP reward (+200 XP)
- Viewed-course tracking for recommendations

### 📊 Dashboard Page
- **Sidebar** with user avatar, XP badge, navigation links
- **4 stat cards** with animated number counters
- **XP progress bar** with badge levels (Beginner → Intermediate → Pro)
- **Badge system** (6 badges with earn/lock states)
- **Animated circular progress ring** (SVG, smooth transition)
- **Recent activity timeline** (dynamic from localStorage)
- **Continue Learning** section (active courses)
- **Internship countdown timer** (live, real-time seconds)
- Quick Actions panel (simulate progress, reset, navigate)

### 🏆 Certificate Page
- **Live preview** certificate that updates as you type
- Animated gradient ribbon across top
- Animated rotating seal
- Corner ornaments (SVG)
- Grid background pattern
- Dual signatures + verification ID
- **Download / Print** button (uses browser print → PDF)
- **Share** button (native share API or clipboard copy)
- Completed courses list with direct cert generation
- URL param support: `certificate.html?course=1`

### ⚙️ Global Features
- 🌙 **Dark / Light Mode Toggle** — persisted in `localStorage`
- 🔔 **Notification system** — toast popups (slide-in/out animations)
- 🔔 **Notification panel** — dropdown with history
- 📈 **localStorage progress tracking** across all pages
- ⚡ **XP system** with badge levels
- 🎯 **Scroll reveal animations** (IntersectionObserver)
- 📱 **Fully responsive** (mobile hamburger menu, grid breakpoints)
- 🌀 **Skeleton loading** for courses
- 🧠 **Smart recommendations** (based on progress)
- ⏱️ **Live countdown timer** on dashboard
- 🧾 **Certificate preview animation** (scale + perspective)
- 🎨 **Page fade-in** on every route

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary accent | `#7c3aed` (Purple) |
| Secondary | `#a855f7` (Violet) |
| Tertiary | `#06b6d4` (Cyan) |
| Success | `#10b981` |
| Warning | `#f59e0b` |
| Danger | `#ef4444` |
| Font — Body | DM Sans |
| Font — Headings | Syne |
| Font — Display | Clash Display |
| Radius SM/MD/LG/XL | 8 / 16 / 24 / 32px |

---

## 🏅 Gamification System

| Badge | Requirement |
|-------|-------------|
| 🥉 Beginner | Default (0 XP) |
| 🥈 Intermediate | 400 XP |
| 🏆 Pro | 1000 XP |
| ✅ Completer | Finish any 1 course |
| 🔥 Streak | 7-day streak (future) |
| 🌟 Legend | 2000 XP |

**XP Rewards:**
- Start a course: **+50 XP**
- Complete a course: **+200 XP**
- Simulate progress: **+30 XP**

---

## 🛠️ Technical Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, Flexbox, Grid, animations
- **Vanilla JavaScript** — No frameworks, no dependencies
- **localStorage** — Persistent state (user, progress, theme, XP)
- **Google Fonts** — DM Sans, Syne, Clash Display
- **YouTube iframes** — Real embedded video players
- **IntersectionObserver** — Scroll-triggered animations
- **Web Share API** — Native share on mobile

---

## 🔧 Customization

**Change internship end date** (dashboard countdown):
```js
// In js/dashboard.js, line ~12:
initCountdown('2025-09-30', 'countdown-display');
//             ^ change this date
```

**Add more courses** (in `js/script.js`):
```js
// Add to the COURSES array:
{
  id: 7,
  title: 'Your Course Title',
  instructor: 'Instructor Name',
  category: 'Development',
  duration: '8 weeks',
  lessons: 30,
  level: 'Beginner',
  rating: 4.8,
  students: 5000,
  color: '#your-color',
  emoji: '🎯',
  videoId: 'youtube-video-id',
  description: 'Course description...',
  modules: [ ... ]
}
```

---

## 📱 Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Mobile Chrome | ✅ Full |
| Mobile Safari | ✅ Full |

---

## 📄 License

Built for educational/portfolio purposes. Free to use and modify.

---

*Built with ❤️ — CODTECH E-Learning Platform v2.0*
