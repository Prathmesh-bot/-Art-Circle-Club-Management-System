// ============================================================
//  PCCOE ART CIRCLE — FRONTEND JAVASCRIPT
//  Connects to Node.js/Express API → MySQL
// ============================================================

const API_BASE = 'http://localhost:5000/api';

// ============================================================
// NAVBAR SCROLL EFFECT + HAMBURGER
// ============================================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${sectionId}"]`);
    if (link) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});

// ============================================================
// SCROLL TOP
// ============================================================
document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// COUNTER ANIMATION
// ============================================================
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = Math.ceil(duration / target);
  const interval = setInterval(() => {
    start += 1;
    el.textContent = start;
    if (start >= target) {
      el.textContent = target;
      clearInterval(interval);
    }
  }, step);
}

function startCounters(scope = document) {
  scope.querySelectorAll('[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    animateCounter(el, target);
  });
}

// ============================================================
// INTERSECTION OBSERVER FOR FADE-IN
// ============================================================
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// DBMS counter observer
const dbObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      startCounters(entry.target);
      dbObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const dbDashboard = document.getElementById('db-dashboard');
if (dbDashboard) dbObserver.observe(dbDashboard);

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { startCounters(entry.target); heroObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  heroObserver.observe(heroStats);
}

// ============================================================
// CLUBS DATA (static — from schema)
// ============================================================
const clubsData = [
  { name: 'Dance Club',      icon: '💃', category: 'Dance',           desc: 'Flashmobs, choreography & competitive dance' },
  { name: 'Music Club',      icon: '🎵', category: 'Music',           desc: 'Jamming sessions & musical performances' },
  { name: 'Drama Club',      icon: '🎭', category: 'Theatre',         desc: 'Theatre plays & prestigious Karandaks' },
  { name: 'Fine Arts Club',  icon: '🎨', category: 'Fine Arts',       desc: 'Drawing, painting & visual arts' },
  { name: 'Photography Club',icon: '📸', category: 'Photography',     desc: 'Capturing moments through the lens' },
  { name: 'Literature Club', icon: '✍️', category: 'Literature',      desc: 'Writing, elocution & debates' },
  { name: 'Rangoli Club',    icon: '🌸', category: 'Fine Arts',       desc: 'Traditional Rangoli & Pookalam art' },
  { name: 'Singing Club',    icon: '🎤', category: 'Music',           desc: 'Classical & contemporary vocal music' },
  { name: 'Acting Club',     icon: '🎬', category: 'Theatre',         desc: 'Acting workshops & competitive theatre' },
  { name: 'Poetry Club',     icon: '📜', category: 'Literature',      desc: 'Poetry writing, recitation & Natyavachan' },
  { name: 'Craft Club',      icon: '🪔', category: 'Arts & Craft',    desc: 'Handicrafts, lantern making & more' },
];

function renderClubs() {
  const grid = document.getElementById('clubs-grid');
  if (!grid) return;
  grid.innerHTML = clubsData.map(club => `
    <div class="club-card fade-in">
      <div class="club-icon">${club.icon}</div>
      <div class="club-name">${club.name}</div>
      <div class="club-category">${club.category}</div>
      <p style="font-size:12px;color:#666;margin-top:10px;font-family:'Raleway',sans-serif;">${club.desc}</p>
    </div>
  `).join('');
  grid.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
}

// ============================================================
// COMMITTEE DATA (static fallback — mirrors DB)
// ============================================================
const committeeData = [
  { name: 'Anushka Bhoite',       role: 'Coordinator',             dept: 'Mechanical · TY', skills: 'Writing, Poetry, Leadership' },
  { name: 'Ajinkya Chaudhari',    role: 'Secretary',               dept: 'Mechanical · TY', skills: 'Event Management, Leadership' },
  { name: 'Advait Nathe',         role: 'Convenor',                dept: 'Computer · TY',   skills: 'Anchoring, Leadership' },
  { name: 'Viraj Pachkudave',     role: 'Co-Convenor',             dept: 'Civil · SY',      skills: 'Theatre, Photography' },
  { name: 'Aarya Deshpande',      role: 'Vi Pra',                  dept: 'Mechanical · TY', skills: 'Writing, Poetry' },
  { name: 'Shivam Khetan',        role: 'Treasurer',               dept: 'Mechanical · TY', skills: 'Arts & Craft, Short Film' },
  { name: 'Raghavendra Karande',  role: 'Head – Music Club',       dept: 'EnTC · TY',       skills: 'Music, Singing' },
  { name: 'Jui Yewale',           role: 'Head – Dance Club',       dept: 'EnTC · TY',       skills: 'Dance, Choreography' },
  { name: 'Manasi Dixit',         role: 'Head – Theatre Club',     dept: 'Mechanical · TY', skills: 'Acting, Theatre' },
  { name: 'Samruddhi Nimbalkar',  role: 'Head – Anchoring Club',   dept: 'EnTC · TY',       skills: 'Anchoring, Dance' },
  { name: 'Vaibhav Dandge',       role: 'Head – Short Film Club',  dept: 'Mechanical · TY', skills: 'Filmmaking, Photography' },
  { name: 'Vibhuti Sahu',         role: 'Head – Rangoli Club',     dept: 'EnTC · TY',       skills: 'Rangoli, Craft' },
  { name: 'Adinna Thaware',       role: 'Head – Social Media Club',dept: 'AiML · TY',       skills: 'Social Media, Photography' },
  { name: 'Swapnil Devkate',      role: 'Head – Photography Club', dept: 'Mechanical · TY', skills: 'Photography, Videography' },
];

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

function renderCommittee(data) {
  const grid = document.getElementById('committee-grid');
  if (!grid) return;
  grid.innerHTML = data.map(m => `
    <div class="member-card fade-in">
      <div class="member-avatar">${getInitials(m.name)}</div>
      <div class="member-name">${m.name}</div>
      <div class="member-role">${m.role || m.position || 'Member'}</div>
      <div class="member-dept">${m.dept || m.department || ''}</div>
      <div class="member-skills">
        ${(m.skills || '').split(',').map(s => `<span class="skill-tag">${s.trim()}</span>`).join('')}
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
}

// ============================================================
// EVENTS DATA (static fallback — mirrors DB)
// ============================================================
const eventsData = [
  { event_name: 'Musical Workshop by Pt. Ajay Joglekar Ji', event_date: '2025-07-30', venue: 'College Campus', description: 'Two-day workshop on Indian classical music basics, rhythm, and musical expression.', category: 'Workshop', status: 'Completed' },
  { event_name: 'Symbiosis Karandak 2025', event_date: '2025-07-22', venue: 'Symbiosis College', description: 'Inter-collegiate Natyavachan competition with awards for writing and team performance.', category: 'Competition', status: 'Completed' },
  { event_name: 'Purushottam Karandak 2025', event_date: '2025-08-10', venue: 'Maharashtriya Kalopasak, Pune', description: 'State-level one-act play competition with play "Marriage Academy".', category: 'Competition', status: 'Completed' },
  { event_name: 'Eco-Friendly Ganesh Idol Making Workshop', event_date: '2025-08-20', venue: 'Boys Hostel Basement', description: 'Hands-on workshop using natural clay for sustainable Ganesh idols.', category: 'Workshop', status: 'Completed' },
  { event_name: 'Pookalam Competition', event_date: '2025-09-10', venue: 'College Campus', description: 'Traditional floral rangoli competition for Onam festival.', category: 'Cultural', status: 'Completed' },
  { event_name: 'SPPU Jallosh 2025', event_date: '2025-09-16', venue: 'Savitribai Phule Pune University', description: 'University-level cultural competition with vocal and other performances.', category: 'Competition', status: 'Completed' },
];

let currentFilter = 'all';

function renderEvents(data) {
  const grid = document.getElementById('events-grid');
  if (!grid) return;
  const filtered = currentFilter === 'all' ? data : data.filter(e => e.category === currentFilter);
  grid.innerHTML = filtered.map(ev => `
    <div class="event-card fade-in" data-category="${ev.category}">
      <div class="event-card-header">
        <span class="event-category-badge">${ev.category}</span>
        <span class="event-status-badge">${ev.status}</span>
      </div>
      <div class="event-card-body">
        <h3 class="event-name">${ev.event_name}</h3>
        <p class="event-desc">${ev.description}</p>
        <div class="event-meta">
          <span><i class="fas fa-calendar"></i> ${formatDate(ev.event_date)}</span>
          <span><i class="fas fa-map-marker-alt"></i> ${ev.venue}</span>
        </div>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
}

function formatDate(dateStr) {
  if (!dateStr) return 'TBA';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Event filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderEvents(eventsData);
  });
});

// ============================================================
// ACHIEVEMENTS DATA (static fallback — mirrors DB)
// ============================================================
const achievementsData = [
  { title: 'Defense Force League Cultural Fest 2023', description: 'Multiple prizes: Solo Dance 1st (Ashutosh Takpire), Group Dance 2nd, Singing prizes, Miss Divine awards.', year: 2023, category: 'Club', winner_name: 'Art Circle Team' },
  { title: 'SPPU Jallosh 2025 – Vocal', description: '1st Prize Indian Classical & Light Vocal (University) & 2nd Prize (State Level)', year: 2025, category: 'Individual', winner_name: 'Saniya Mungare' },
  { title: 'Photography Competition 2025', description: '1st Prize – Lights of Devotion theme', year: 2025, category: 'Individual', winner_name: 'Shreya Dhakane' },
  { title: 'Purushottam Karandak 2023', description: 'Consolation First Prize for Team + multiple acting & direction awards', year: 2023, category: 'Club', winner_name: 'Art Circle Team' },
];

function renderAchievements(data) {
  const grid = document.getElementById('achievements-grid');
  if (!grid) return;
  const trophyIcons = { Club: '🏆', Individual: '🥇', Academic: '📚', Cultural: '🎭' };
  grid.innerHTML = data.map(a => `
    <div class="achievement-card fade-in">
      <div class="achievement-trophy">${trophyIcons[a.category] || '🏅'}</div>
      <div class="achievement-year">${a.year}</div>
      <h3 class="achievement-title">${a.title}</h3>
      <p class="achievement-desc">${a.description}</p>
      <div class="achievement-winner"><i class="fas fa-user"></i> ${a.winner_name}</div>
      <span class="achievement-badge">${a.category}</span>
    </div>
  `).join('');
  grid.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
}

// ============================================================
// API FETCH WITH FALLBACK
// ============================================================
async function fetchWithFallback(endpoint, fallbackData, renderFn) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`);
    if (!res.ok) throw new Error('API not available');
    const data = await res.json();
    renderFn(data);
  } catch (err) {
    console.warn(`API unavailable (${endpoint}), using static data.`);
    renderFn(fallbackData);
  }
}

// ============================================================
// SQL QUERY DEMOS
// ============================================================
const sqlQueries = {
  view: `-- DBMS VIEW: Dashboard Statistics
-- Used in the dashboard cards above

CREATE OR REPLACE VIEW v_dashboard_stats AS
SELECT
    (SELECT COUNT(*) FROM students 
     WHERE is_active = TRUE)         AS total_members,
    (SELECT COUNT(*) FROM alumni)    AS total_alumni,
    (SELECT COUNT(*) FROM events)    AS total_events,
    (SELECT COUNT(*) FROM achievements) AS total_achievements,
    (SELECT COUNT(*) FROM events 
     WHERE status='Upcoming')        AS upcoming_events;

-- Query the view:
SELECT * FROM v_dashboard_stats;`,

  join: `-- JOIN QUERY: Members with their Event Participations

SELECT 
    s.name          AS student_name,
    s.role          AS position,
    s.department,
    e.event_name,
    e.category,
    ep.role         AS participation_role
FROM students s
INNER JOIN event_participants ep 
    ON ep.student_id = s.id
INNER JOIN events e 
    ON e.id = ep.event_id
WHERE s.is_active = TRUE
ORDER BY s.name, e.event_date;`,

  group: `-- GROUP BY: Events count per category

SELECT 
    category,
    COUNT(*)           AS total_events,
    COUNT(CASE WHEN status='Completed' THEN 1 END)  AS completed,
    COUNT(CASE WHEN status='Upcoming'  THEN 1 END)  AS upcoming
FROM events
GROUP BY category
ORDER BY total_events DESC;

-- Achievement count per year:
SELECT 
    year,
    COUNT(*)    AS achievements,
    category
FROM achievements
GROUP BY year, category
ORDER BY year DESC;`,

  procedure: `-- STORED PROCEDURE: Get Student with Events

DELIMITER //
CREATE PROCEDURE GetStudentDetails(IN p_roll_no VARCHAR(20))
BEGIN
    -- Student basic info
    SELECT id, name, roll_no, department, 
           year, role, skills
    FROM students 
    WHERE roll_no = p_roll_no;
    
    -- Events participated
    SELECT e.event_name, e.event_date, 
           e.category, ep.role
    FROM event_participants ep
    JOIN events e ON e.id = ep.event_id
    WHERE ep.student_id = (
        SELECT id FROM students 
        WHERE roll_no = p_roll_no
    );
END //
DELIMITER ;

-- Call:
CALL GetStudentDetails('PCCOE2025001');`
};

function initSqlTabs() {
  const display = document.getElementById('sql-code');
  if (!display) return;
  display.textContent = sqlQueries.view;

  document.querySelectorAll('.sql-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.sql-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      display.textContent = sqlQueries[tab.dataset.query];
    });
  });
}

// ============================================================
// CONTACT FORM
// ============================================================
document.getElementById('contact-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
  btn.style.background = '#27ae60';
  btn.style.borderColor = '#27ae60';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = '';
    btn.style.borderColor = '';
    e.target.reset();
  }, 3000);
});

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  renderClubs();
  fetchWithFallback('/students', committeeData, renderCommittee);
  fetchWithFallback('/events', eventsData, renderEvents);
  fetchWithFallback('/achievements', achievementsData, renderAchievements);
  initSqlTabs();
});
