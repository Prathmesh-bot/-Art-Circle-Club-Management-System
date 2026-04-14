// ============================================================
//  PCCOE ART CIRCLE — BACKEND SERVER
//  Node.js + Express + MySQL 8.0
//  DBMS Mini Project | 2nd Year IT
// ============================================================

const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================================
// MIDDLEWARE
// ============================================================
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// ============================================================
// DATABASE CONNECTION POOL
// Configure your MySQL credentials below
// ============================================================
const pool = mysql.createPool({
  host:     process.env.DB_HOST     || 'localhost',
  user:     process.env.DB_USER     || 'root',
  password: process.env.DB_PASSWORD || '',           // ← Set your MySQL password
  database: process.env.DB_NAME     || 'artcircle_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// ============================================================
// TEST DB CONNECTION
// ============================================================
async function testConnection() {
  try {
    const conn = await pool.getConnection();
    console.log('✅ Connected to MySQL database: artcircle_db');
    conn.release();
  } catch (err) {
    console.warn('⚠️  Could not connect to MySQL:', err.message);
    console.warn('   Running in static-data mode. Start MySQL and restart server.');
  }
}

// ============================================================
// HELPER: safe DB query (returns null on failure)
// ============================================================
async function dbQuery(sql, params = []) {
  try {
    const [rows] = await pool.execute(sql, params);
    return rows;
  } catch (err) {
    console.error('DB Query Error:', err.message);
    return null;
  }
}

// ============================================================
// ROUTES
// ============================================================

// ---------- GET /api/stats — Dashboard Summary View ----------
app.get('/api/stats', async (req, res) => {
  const rows = await dbQuery('SELECT * FROM v_dashboard_stats');
  if (rows) return res.json(rows[0]);
  res.json({ total_members: 16, total_alumni: 1, total_events: 6, total_achievements: 4, upcoming_events: 0 });
});

// ---------- GET /api/students — All active students ----------
app.get('/api/students', async (req, res) => {
  const rows = await dbQuery(
    `SELECT s.id, s.name, s.roll_no, s.department, s.year, s.role, s.skills,
            s.email, s.phone, s.joined_on,
            COUNT(ep.event_id) AS events_participated
     FROM students s
     LEFT JOIN event_participants ep ON ep.student_id = s.id
     WHERE s.is_active = TRUE
     GROUP BY s.id
     ORDER BY s.id`
  );
  if (rows) return res.json(rows);
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- GET /api/students/:id — Single student ----------
app.get('/api/students/:id', async (req, res) => {
  const rows = await dbQuery('SELECT * FROM students WHERE id = ?', [req.params.id]);
  if (rows && rows.length) return res.json(rows[0]);
  res.status(404).json({ error: 'Student not found' });
});

// ---------- POST /api/students — Add student ----------
app.post('/api/students', async (req, res) => {
  const { name, roll_no, department, year, role, skills, email, phone } = req.body;
  if (!name || !roll_no || !department || !year) {
    return res.status(400).json({ error: 'name, roll_no, department, year are required' });
  }
  const result = await dbQuery(
    `INSERT INTO students (name, roll_no, department, year, role, skills, email, phone) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, roll_no, department, year, role || 'Member', skills || '', email || '', phone || '']
  );
  if (result) return res.status(201).json({ message: 'Student added', id: result.insertId });
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- PUT /api/students/:id — Update student ----------
app.put('/api/students/:id', async (req, res) => {
  const { name, department, year, role, skills } = req.body;
  const result = await dbQuery(
    `UPDATE students SET name=?, department=?, year=?, role=?, skills=? WHERE id=?`,
    [name, department, year, role, skills, req.params.id]
  );
  if (result) return res.json({ message: 'Student updated' });
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- DELETE /api/students/:id — Soft delete ----------
app.delete('/api/students/:id', async (req, res) => {
  const result = await dbQuery(`UPDATE students SET is_active = FALSE WHERE id = ?`, [req.params.id]);
  if (result) return res.json({ message: 'Student deactivated' });
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- GET /api/events — All events ----------
app.get('/api/events', async (req, res) => {
  const { category, status } = req.query;
  let sql = 'SELECT * FROM events WHERE 1=1';
  const params = [];
  if (category) { sql += ' AND category = ?'; params.push(category); }
  if (status)   { sql += ' AND status = ?'; params.push(status); }
  sql += ' ORDER BY event_date DESC';

  const rows = await dbQuery(sql, params);
  if (rows) return res.json(rows);
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- GET /api/events/:id — Single event ----------
app.get('/api/events/:id', async (req, res) => {
  const event = await dbQuery('SELECT * FROM events WHERE id = ?', [req.params.id]);
  if (!event || !event.length) return res.status(404).json({ error: 'Event not found' });

  const participants = await dbQuery(
    `SELECT s.name, s.department, ep.role 
     FROM event_participants ep 
     JOIN students s ON s.id = ep.student_id 
     WHERE ep.event_id = ?`, [req.params.id]
  );
  res.json({ ...event[0], participants: participants || [] });
});

// ---------- POST /api/events — Add event ----------
app.post('/api/events', async (req, res) => {
  const { event_name, event_date, event_time, venue, description, category, status } = req.body;
  if (!event_name || !event_date) return res.status(400).json({ error: 'event_name and event_date are required' });
  const result = await dbQuery(
    `INSERT INTO events (event_name, event_date, event_time, venue, description, category, status, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
    [event_name, event_date, event_time || null, venue || '', description || '', category || 'Other', status || 'Upcoming']
  );
  if (result) return res.status(201).json({ message: 'Event created', id: result.insertId });
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- GET /api/achievements — All achievements ----------
app.get('/api/achievements', async (req, res) => {
  const rows = await dbQuery(
    `SELECT a.*, s.name AS student_name, s.department 
     FROM achievements a
     LEFT JOIN students s ON s.id = a.student_id
     ORDER BY a.year DESC`
  );
  if (rows) return res.json(rows);
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- POST /api/achievements — Add achievement ----------
app.post('/api/achievements', async (req, res) => {
  const { title, description, year, category, winner_name, student_id } = req.body;
  if (!title || !year) return res.status(400).json({ error: 'title and year are required' });
  const result = await dbQuery(
    `INSERT INTO achievements (title, description, year, category, winner_name, student_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [title, description || '', year, category || 'Individual', winner_name || '', student_id || null]
  );
  if (result) return res.status(201).json({ message: 'Achievement added', id: result.insertId });
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- GET /api/alumni — All alumni ----------
app.get('/api/alumni', async (req, res) => {
  const rows = await dbQuery('SELECT * FROM alumni ORDER BY graduation_year DESC');
  if (rows) return res.json(rows);
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- GET /api/gallery — Gallery images ----------
app.get('/api/gallery', async (req, res) => {
  const rows = await dbQuery(
    `SELECT g.*, e.event_name 
     FROM gallery g 
     LEFT JOIN events e ON e.id = g.event_id
     ORDER BY g.uploaded_at DESC`
  );
  if (rows) return res.json(rows);
  res.status(503).json({ error: 'Database unavailable' });
});

// ---------- GET /api/search — Global search ----------
app.get('/api/search', async (req, res) => {
  const { q } = req.query;
  if (!q || q.length < 2) return res.status(400).json({ error: 'Query must be at least 2 chars' });
  const term = `%${q}%`;

  const students = await dbQuery(
    `SELECT 'student' AS type, name, department AS detail FROM students WHERE name LIKE ? OR skills LIKE ? LIMIT 5`,
    [term, term]
  );
  const events = await dbQuery(
    `SELECT 'event' AS type, event_name AS name, category AS detail FROM events WHERE event_name LIKE ? OR description LIKE ? LIMIT 5`,
    [term, term]
  );
  res.json({ students: students || [], events: events || [] });
});

// ---------- GET / — Serve frontend ----------
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ============================================================
// START SERVER
// ============================================================
app.listen(PORT, () => {
  console.log('\n🎭 PCCOE Art Circle — Backend Server');
  console.log(`🚀 Running at: http://localhost:${PORT}`);
  console.log(`📁 Serving frontend from: ../frontend/`);
  console.log('─────────────────────────────────────');
  testConnection();
});

module.exports = app;
