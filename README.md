# 🎭 PCCOE Art Circle — DBMS Mini Project

**Subject:** Database Management Systems (DBMS)  
**Year:** 2nd Year IT | Pimpri Chinchwad College of Engineering  
**Stack:** HTML + CSS + JavaScript · Node.js · Express.js · MySQL 8.0

---

## 📁 Project Structure

```
.
├── frontend/
│   ├── index.html          ← Main website page
│   ├── css/
│   │   └── style.css       ← All styles (Navy + Gold theme)
│   └── js/
│       └── main.js         ← API calls + DOM rendering
├── backend/
│   ├── server.js           ← Express REST API + DB routes
│   ├── package.json        ← Node.js dependencies
│   └── .env.example        ← Example environment variables
├── schema.sql              ← MySQL database schema + seed data
└── README.md               ← This file
```

---

## ⚙️ Setup Instructions

### Step 1 — MySQL Database

1. Open **MySQL Workbench** or **phpMyAdmin** (or any MySQL client)
2. Run the `schema.sql` file:
   ```sql
   SOURCE /path/to/schema.sql;
   ```
   Or paste it directly into MySQL Workbench and Execute.
3. This creates database `artcircle_db` with all tables + seed data.

---

### Step 2 — Backend (Node.js + Express)

1. Open a terminal and navigate to the `backend/` folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. *(Optional)* Create a `.env` file in `backend/` and set your MySQL password:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=artcircle_db
   PORT=5000
   ```

   Or directly edit `server.js` line:
   ```js
   password: 'your_mysql_password',
   ```

4. Start the server:
   ```bash
   npm start
   ```
   *(For auto-reload during development: `npm run dev`)*

5. You should see:
   ```
   🎭 PCCOE Art Circle — Backend Server
   🚀 Running at: http://localhost:5000
   ✅ Connected to MySQL database: artcircle_db
   ```

---

### Step 3 — View the Website

Open your browser and go to:
```
http://localhost:5000
```

> **Note:** The website works even WITHOUT MySQL (it uses built-in static data as fallback). You only need MySQL running for full CRUD API functionality.

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats` | Dashboard statistics (VIEW) |
| GET | `/api/students` | All active members |
| POST | `/api/students` | Add new member |
| PUT | `/api/students/:id` | Update member |
| DELETE | `/api/students/:id` | Deactivate member |
| GET | `/api/events` | All events (filterable) |
| GET | `/api/events/:id` | Event details + participants |
| POST | `/api/events` | Add new event |
| GET | `/api/achievements` | All achievements |
| POST | `/api/achievements` | Add achievement |
| GET | `/api/alumni` | All alumni |
| GET | `/api/gallery` | Gallery images |
| GET | `/api/search?q=name` | Global search |

---

## 🗄️ DBMS Concepts Implemented

| Concept | Where Used |
|---------|-----------|
| Primary Keys | All tables — `id INT AUTO_INCREMENT` |
| Foreign Keys | `event_participants`, `achievements`, `gallery` |
| ENUM Type | `students.year`, `events.category`, `events.status` |
| UNIQUE Constraint | `students.roll_no`, `admin.username`, `admin.email` |
| Views | `v_dashboard_stats`, `v_student_summary`, `v_upcoming_events` |
| Indexes | `idx_students_dept`, `idx_events_date`, etc. |
| ON DELETE CASCADE | `event_participants` → `events` & `students` |
| ON DELETE SET NULL | `events.created_by` → `admin` |
| JOIN Queries | Members + Events, Achievements + Students |
| GROUP BY | Event category counts, Achievement year-wise |
| Stored Procedure | `GetStudentDetails(roll_no)` |
| Normalization | 3NF — separated students, events, participants |
| Password Hashing | `admin.password` — bcrypt (placeholder) |

---

## 🌐 Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js 18+, Express.js 4.x
- **Database:** MySQL 8.0
- **Fonts:** Google Fonts (Cinzel, Lora, Raleway)
- **Icons:** Font Awesome 6.5

---

## 👨‍💻 Developed By

2nd Year IT Students — PCCOE  
As part of DBMS Mini Project (2024-25)

*PCCOE Art Circle — Where Engineering & Culture Meet Together* 🎭
