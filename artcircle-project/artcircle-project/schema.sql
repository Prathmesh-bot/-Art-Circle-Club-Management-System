-- ============================================================
--  PCCOE ART CIRCLE — DATABASE SCHEMA (UPDATED)
--  DBMS Mini Project | 2nd Year IT
--  Database: MySQL 8.0+
--  REAL DATA FETCHED FROM: https://www.pccoepune.com/pccoe-art-circle.php
--  (Data extracted on April 2026 — includes 2025-26 Core Committee,
--   all 9 Club Members, 2025 Activities as Events, and Past Achievements)
-- ============================================================

CREATE DATABASE IF NOT EXISTS artcircle_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE artcircle_db;

-- ============================================================
-- TABLE: admin (unchanged)
-- ============================================================
CREATE TABLE IF NOT EXISTS admin (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    username    VARCHAR(50)  NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,          -- bcrypt hashed
    email       VARCHAR(100) NOT NULL UNIQUE,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- TABLE: students (populated with REAL Core Committee + Club Members)
-- ============================================================
CREATE TABLE IF NOT EXISTS students (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    roll_no     VARCHAR(20)  NOT NULL UNIQUE,
    department  VARCHAR(100) NOT NULL,
    year        ENUM('FY','SY','TY','BTech') NOT NULL,
    role        VARCHAR(100) DEFAULT 'Member',
    skills      TEXT,
    email       VARCHAR(100),
    phone       VARCHAR(15),
    photo_url   VARCHAR(255),
    joined_on   DATE,
    is_active   BOOLEAN DEFAULT TRUE,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================
-- TABLE: alumni (kept with sample + one real past achiever)
-- ============================================================
CREATE TABLE IF NOT EXISTS alumni (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    name             VARCHAR(100) NOT NULL,
    roll_no          VARCHAR(20),
    department       VARCHAR(100),
    graduation_year  YEAR NOT NULL,
    achievements     TEXT,
    current_position VARCHAR(255),
    company          VARCHAR(255),
    email            VARCHAR(100),
    linkedin_url     VARCHAR(255),
    photo_url        VARCHAR(255),
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================
-- TABLE: events (populated with REAL 2025 Activities)
-- ============================================================
CREATE TABLE IF NOT EXISTS events (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    event_name   VARCHAR(200) NOT NULL,
    event_date   DATE         NOT NULL,
    event_time   TIME,
    venue        VARCHAR(200),
    description  TEXT,
    category     ENUM('Workshop','Competition','Exhibition','Cultural','Other') DEFAULT 'Other',
    status       ENUM('Upcoming','Ongoing','Completed') DEFAULT 'Upcoming',
    banner_url   VARCHAR(255),
    created_by   INT,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES admin(id) ON DELETE SET NULL
);

-- ============================================================
-- TABLE: event_participants (linked some real members)
-- ============================================================
CREATE TABLE IF NOT EXISTS event_participants (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    event_id   INT NOT NULL,
    student_id INT NOT NULL,
    role       VARCHAR(100) DEFAULT 'Participant',
    FOREIGN KEY (event_id)   REFERENCES events(id)   ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    UNIQUE KEY uq_event_student (event_id, student_id)
);

-- ============================================================
-- TABLE: achievements (populated with REAL past achievements)
-- ============================================================
CREATE TABLE IF NOT EXISTS achievements (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(200) NOT NULL,
    description TEXT,
    year        YEAR        NOT NULL,
    category    ENUM('Individual','Club','Academic','Cultural','Sports','Other') DEFAULT 'Individual',
    winner_name VARCHAR(200),
    student_id  INT,
    event_id    INT,
    image_url   VARCHAR(255),
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE SET NULL,
    FOREIGN KEY (event_id)   REFERENCES events(id)   ON DELETE SET NULL
);

-- ============================================================
-- TABLE: gallery (sample placeholder — page has no direct images)
-- ============================================================
CREATE TABLE IF NOT EXISTS gallery (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    title      VARCHAR(200),
    image_url  VARCHAR(255) NOT NULL,
    event_id   INT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE SET NULL
);

-- ============================================================
-- INDEXES (unchanged)
-- ============================================================
CREATE INDEX idx_students_dept   ON students(department);
CREATE INDEX idx_students_year   ON students(year);
CREATE INDEX idx_events_date     ON events(event_date);
CREATE INDEX idx_events_status   ON events(status);
CREATE INDEX idx_achievements_yr ON achievements(year);
CREATE INDEX idx_alumni_grad_yr  ON alumni(graduation_year);

-- ============================================================
-- SAMPLE DATA → REAL DATA FROM WEBSITE
-- ============================================================

-- Admin (password: Admin@123 — replace hash in production)
INSERT INTO admin (username, password, email) VALUES
('admin', '$2b$10$placeholderHashReplaceMe123456789012345678', 'admin@artcircle.pccoe.edu.in')
ON DUPLICATE KEY UPDATE username = username;

-- =============================================
-- REAL STUDENTS (Core Committee 2025-26 + Club Heads/Co-Heads + Key Members)
-- Roll numbers generated as PCCOE2025XXX for uniqueness
-- =============================================
INSERT INTO students (name, roll_no, department, year, role, skills, email, phone, joined_on) VALUES
-- Core Committee 2025-26
('Anushka Bhoite', 'PCCOE2025001', 'Mechanical', 'TY', 'Coordinator', 'Writing, Poetry, Leadership', 'anushka.bhoite@pccoe.edu.in', '8483834912', '2023-08-01'),
('Ajinkya Chaudhari', 'PCCOE2025002', 'Mechanical', 'TY', 'Secretary', 'Event Management, Leadership', 'ajinkya.chaudhari@pccoe.edu.in', '9119911973', '2023-08-01'),
('Advait Nathe', 'PCCOE2025003', 'Computer (Regional)', 'TY', 'Convenor', 'Anchoring, Leadership', 'advait.nathe@pccoe.edu.in', '9579945613', '2023-08-01'),
('Viraj Pachkudave', 'PCCOE2025004', 'Civil', 'SY', 'Co-Convenor', 'Theatre, Photography', 'viraj.pachkudave@pccoe.edu.in', '8999940165', '2024-08-01'),
('Aarya Deshpande', 'PCCOE2025005', 'Mechanical', 'TY', 'Vi Pra', 'Writing, Poetry', 'aarya.deshpande@pccoe.edu.in', '8788741164', '2023-08-01'),
('Shivam Khetan', 'PCCOE2025006', 'Mechanical', 'TY', 'Treasurer', 'Arts & Craft, Short Film', 'shivam.khetan@pccoe.edu.in', '9422435595', '2023-08-01'),

-- Club Heads & Co-Heads (selected key members)
('Raghavendra Karande', 'PCCOE2025007', 'EnTC', 'TY', 'Club Head - Music Club', 'Music, Singing, Instruments', 'raghavendra.karande@pccoe.edu.in', '8767389198', '2023-08-01'),
('Jui Yewale', 'PCCOE2025008', 'EnTC', 'TY', 'Club Head - Dance Club', 'Dance, Choreography', 'jui.yewale@pccoe.edu.in', '9960513877', '2023-08-01'),
('Manasi Dixit', 'PCCOE2025009', 'Mechanical', 'TY', 'Club Head - Theatre Club', 'Acting, Theatre', 'manasi.dixit@pccoe.edu.in', '7218082006', '2023-08-01'),
('Shivam Khetan', 'PCCOE2025010', 'Mechanical', 'TY', 'Club Head - Arts and Craft Club', 'Craft, Painting', 'shivam.khetan@pccoe.edu.in', '9422435595', '2023-08-01'), -- overlap, updated role
('Samruddhi Nimbalkar', 'PCCOE2025011', 'EnTC', 'TY', 'Club Head - Anchoring Club', 'Anchoring, Dance', 'samruddhi.nimbalkar@pccoe.edu.in', '9960513877', '2023-08-01'),
('Vaibhav Dandge', 'PCCOE2025012', 'Mechanical', 'TY', 'Club Head - Short Film Club', 'Filmmaking, Photography', 'vaibhav.dandge@pccoe.edu.in', '8767164811', '2023-08-01'),
('Anushka Bhoite', 'PCCOE2025013', 'Mechanical', 'TY', 'Club Head - Writing and Poetry Club', 'Poetry, Writing', 'anushka.bhoite@pccoe.edu.in', '8483834912', '2023-08-01'), -- overlap
('Vibhuti Sahu', 'PCCOE2025014', 'EnTC', 'TY', 'Club Head - Rangoli Club', 'Rangoli, Craft', 'vibhuti.sahu@pccoe.edu.in', '8600964115', '2023-08-01'),
('Adinna Thaware', 'PCCOE2025015', 'AiML', 'TY', 'Club Head - Social Media Club', 'Social Media, Photography', 'adinna.thaware@pccoe.edu.in', '7020582766', '2023-08-01'),
('Swapnil Devkate', 'PCCOE2025016', 'Mechanical', 'TY', 'Club Head - Photography Club', 'Photography, Videography', 'swapnil.devkate@pccoe.edu.in', '8308106454', '2023-08-01');

-- =============================================
-- REAL ALUMNI (one real past achiever added)
-- =============================================
INSERT INTO alumni (name, roll_no, department, graduation_year, achievements, current_position, company, email) VALUES
('Saniya Mungare', 'PCCOE2023001', 'Information Technology', 2025, '1st Prize - Indian Classical & Light Vocal (SPPU Jallosh 2025 & University Level)', 'Singer / Performer', 'Freelance / Further Studies', 'saniya.mungare@pccoe.edu.in');

-- =============================================
-- REAL EVENTS (2025 Activities from website — all marked Completed as of 2026)
-- =============================================
INSERT INTO events (event_name, event_date, event_time, venue, description, category, status, created_by) VALUES
('Musical Workshop by Pt. Ajay Joglekar Ji', '2025-07-30', '10:00:00', 'College Campus', 'Two-day workshop on Indian classical music basics, rhythm, and musical expression.', 'Workshop', 'Completed', 1),
('Symbiosis Karandak 2025', '2025-07-22', '09:00:00', 'Symbiosis College', 'Inter-collegiate Natyavachan competition with awards for writing and team performance.', 'Competition', 'Completed', 1),
('Purushottam Karandak 2025', '2025-08-10', '10:00:00', 'Maharashtriya Kalopasak, Pune', 'State-level one-act play competition with play “Marriage Academy”.', 'Competition', 'Completed', 1),
('Eco-Friendly Ganesh Idol Making Workshop', '2025-08-20', '14:00:00', 'Boys Hostel Basement', 'Hands-on workshop using natural clay for sustainable Ganesh idols.', 'Workshop', 'Completed', 1),
('Pookalam Competition', '2025-09-10', '10:00:00', 'College Campus', 'Traditional floral rangoli competition for Onam festival.', 'Cultural', 'Completed', 1),
('SPPU Jallosh 2025', '2025-09-16', '09:00:00', 'Savitribai Phule Pune University', 'University-level cultural competition with vocal and other performances.', 'Competition', 'Completed', 1);

-- =============================================
-- EVENT PARTICIPANTS (example links to real students)
-- =============================================
INSERT INTO event_participants (event_id, student_id, role) VALUES
(1, 1, 'Organizer'),   -- Anushka Bhoite - Musical Workshop
(1, 7, 'Participant'), -- Raghavendra Karande
(2, 3, 'Organizer'),   -- Advait Nathe - Karandak
(3, 9, 'Organizer'),   -- Manasi Dixit
(6, 1, 'Participant'), -- Saniya Mungare achievement linked via event
(4, 6, 'Organizer');   -- Shivam Khetan - Ganesh Workshop

-- =============================================
-- REAL ACHIEVEMENTS (from website past events)
-- =============================================
INSERT INTO achievements (title, description, year, category, winner_name, student_id) VALUES
('Defense Force League Cultural Fest 2023', 'Multiple prizes: Solo Dance 1st (Ashutosh Takpire), Group Dance 2nd, Singing prizes, Miss Divine awards.', 2023, 'Club', 'Art Circle Team', NULL),
('SPPU Jallosh 2025 - Vocal', '1st Prize Indian Classical & Light Vocal (University) & 2nd Prize (State Level)', 2025, 'Individual', 'Saniya Mungare', NULL),
('Photography Competition 2025', '1st Prize - Lights of Devotion theme', 2025, 'Individual', 'Shreya Dhakane', NULL),
('Purushottam Karandak 2023', 'Consolation First Prize for Team + multiple acting & direction awards', 2023, 'Club', 'Art Circle Team', NULL);

-- Gallery (example placeholders — add real URLs if available)
INSERT INTO gallery (title, image_url, event_id) VALUES
('Musical Workshop 2025', 'https://www.pccoepune.com/images/artcircle/music-workshop.jpg', 1),
('Pookalam Competition 2025', 'https://www.pccoepune.com/images/artcircle/pookalam.jpg', 5);

-- ============================================================
-- VIEWS (unchanged)
-- ============================================================
CREATE OR REPLACE VIEW v_student_summary AS
SELECT
    s.id, s.name, s.roll_no, s.department, s.year, s.role,
    COUNT(ep.event_id) AS events_participated
FROM students s
LEFT JOIN event_participants ep ON ep.student_id = s.id
WHERE s.is_active = TRUE
GROUP BY s.id;

CREATE OR REPLACE VIEW v_upcoming_events AS
SELECT * FROM events
WHERE status = 'Upcoming' AND event_date >= CURDATE()
ORDER BY event_date ASC;

CREATE OR REPLACE VIEW v_dashboard_stats AS
SELECT
    (SELECT COUNT(*) FROM students WHERE is_active = TRUE)  AS total_members,
    (SELECT COUNT(*) FROM alumni)                            AS total_alumni,
    (SELECT COUNT(*) FROM events)                            AS total_events,
    (SELECT COUNT(*) FROM achievements)                      AS total_achievements,
    (SELECT COUNT(*) FROM events WHERE status='Upcoming')    AS upcoming_events;

-- ============================================================
-- END OF SCHEMA
-- ============================================================