-- EventsVApp Demo Data
-- Sample data for testing all functionality

-- ==================== DEMO USERS ====================
-- First, create auth users in Supabase Auth

-- Student users (use Google OAuth or email/password)
-- student1@university.com
-- student2@university.com

-- Organizer users
-- organizer1@club.com
-- organizer2@club.com

-- Admin user
-- admin@eventsvapp.com

-- ==================== PROFILES ====================
INSERT INTO profiles (id, email, full_name, phone_number, university, faculty, year_of_study, role, is_verified, is_active)
VALUES
  ('student-uuid-1', 'student1@university.com', 'Ion Popescu', '+40712345678', 'University of Bucharest', 'Faculty of Science', 2, 'student', TRUE, TRUE),
  ('student-uuid-2', 'student2@university.com', 'Maria Ionescu', '+40723456789', 'University of Bucharest', 'Faculty of Engineering', 3, 'student', TRUE, TRUE),
  ('student-uuid-3', 'student3@university.com', 'Alexandru Vasilescu', '+40734567890', 'Polytehnica Bucharest', 'Faculty of Electrical Engineering', 1, 'student', TRUE, TRUE),
  ('organizer-uuid-1', 'organizer1@club.com', 'Andrei Mihai', '+40745678901', 'University of Bucharest', 'Faculty of Science', 3, 'organizer', TRUE, TRUE),
  ('organizer-uuid-2', 'organizer2@club.com', 'Cristina Georgescu', '+40756789012', 'Polytehnica Bucharest', 'Faculty of Computer Science', 4, 'organizer', TRUE, TRUE),
  ('admin-uuid', 'admin@eventsvapp.com', 'Admin User', '+40767890123', 'EventsVApp', 'Administration', NULL, 'admin', TRUE, TRUE)
ON CONFLICT DO NOTHING;

-- ==================== ORGANIZERS ====================
INSERT INTO organizers (id, organization_name, organization_description, is_approved, approval_date, approved_by)
VALUES
  ('organizer-uuid-1', 'Science Club', 'Official Science Club of University of Bucharest', TRUE, NOW(), 'admin-uuid'),
  ('organizer-uuid-2', 'Tech Community', 'Technology and Innovation Community at Polytehnica', TRUE, NOW(), 'admin-uuid')
ON CONFLICT DO NOTHING;

-- ==================== EVENTS ====================
INSERT INTO events (organizer_id, title, description, category, location, event_date, event_time, end_time, capacity, image_url, status, approval_date, approved_by)
VALUES
  (
    'organizer-uuid-1',
    'Introduction to Data Science',
    'Learn the basics of data science with Python. This workshop covers data analysis, visualization, and machine learning fundamentals.',
    'Workshop',
    'Room 101, Science Building',
    CURRENT_DATE + INTERVAL '7 days',
    '18:00:00',
    '20:00:00',
    50,
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
    'approved',
    NOW(),
    'admin-uuid'
  ),
  (
    'organizer-uuid-1',
    'Quantum Computing 101',
    'Explore the fascinating world of quantum computing. Understand qubits, superposition, and quantum gates.',
    'Academic',
    'Lecture Hall A',
    CURRENT_DATE + INTERVAL '14 days',
    '16:00:00',
    '17:30:00',
    100,
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
    'approved',
    NOW(),
    'admin-uuid'
  ),
  (
    'organizer-uuid-2',
    'Web Development Masterclass',
    'Advanced web development with React, Node.js, and databases. Build real-world applications.',
    'Workshop',
    'Computer Lab 5',
    CURRENT_DATE + INTERVAL '21 days',
    '19:00:00',
    '21:00:00',
    30,
    'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=400',
    'approved',
    NOW(),
    'admin-uuid'
  ),
  (
    'organizer-uuid-2',
    'AI & Machine Learning Conference',
    'Major conference on artificial intelligence and machine learning. Featuring industry experts and researchers.',
    'Conference',
    'Main Auditorium',
    CURRENT_DATE + INTERVAL '30 days',
    '09:00:00',
    '17:00:00',
    500,
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
    'approved',
    NOW(),
    'admin-uuid'
  ),
  (
    'organizer-uuid-1',
    'Networking Night',
    'Meet and network with fellow students, professionals, and industry leaders. Great opportunity to make connections.',
    'Social',
    'Student Center',
    CURRENT_DATE + INTERVAL '45 days',
    '18:30:00',
    '22:00:00',
    200,
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
    'pending',
    NULL,
    NULL
  );

-- ==================== REGISTRATIONS ====================
INSERT INTO registrations (student_id, event_id, registration_date, status, attended)
SELECT 
  'student-uuid-1',
  (SELECT id FROM events WHERE title = 'Introduction to Data Science' LIMIT 1),
  NOW() - INTERVAL '5 days',
  'attended',
  TRUE
UNION ALL
SELECT 
  'student-uuid-1',
  (SELECT id FROM events WHERE title = 'Quantum Computing 101' LIMIT 1),
  NOW() - INTERVAL '3 days',
  'registered',
  FALSE
UNION ALL
SELECT 
  'student-uuid-2',
  (SELECT id FROM events WHERE title = 'Introduction to Data Science' LIMIT 1),
  NOW() - INTERVAL '4 days',
  'attended',
  TRUE
UNION ALL
SELECT 
  'student-uuid-2',
  (SELECT id FROM events WHERE title = 'Web Development Masterclass' LIMIT 1),
  NOW() - INTERVAL '2 days',
  'registered',
  FALSE
UNION ALL
SELECT 
  'student-uuid-3',
  (SELECT id FROM events WHERE title = 'Web Development Masterclass' LIMIT 1),
  NOW() - INTERVAL '1 day',
  'registered',
  FALSE
ON CONFLICT DO NOTHING;

-- ==================== RATINGS ====================
INSERT INTO ratings (event_id, student_id, score, comment, rating_date)
SELECT 
  (SELECT id FROM events WHERE title = 'Introduction to Data Science' LIMIT 1),
  'student-uuid-1',
  5,
  'Excellent workshop! Very informative and well-organized. Instructor was knowledgeable and helpful.',
  NOW() - INTERVAL '2 days'
UNION ALL
SELECT 
  (SELECT id FROM events WHERE title = 'Introduction to Data Science' LIMIT 1),
  'student-uuid-2',
  4,
  'Great event! Could have had more practice exercises, but overall very good.',
  NOW() - INTERVAL '1 day'
UNION ALL
SELECT 
  (SELECT id FROM events WHERE title = 'Quantum Computing 101' LIMIT 1),
  'student-uuid-1',
  3,
  'Interesting topic but quite complex. Would appreciate more beginner-friendly materials.',
  NOW()
ON CONFLICT DO NOTHING;

-- ==================== QR CODES ====================
INSERT INTO qr_codes (event_id, qr_code_data, created_at, is_active)
SELECT 
  id,
  'event_' || id || '_qrcode_' || to_char(NOW(), 'YYYY-MM-DD-HH24-MI-SS'),
  NOW(),
  TRUE
FROM events
WHERE status = 'approved'
ON CONFLICT DO NOTHING;

-- ==================== ATTENDANCE ====================
INSERT INTO attendance (event_id, student_id, registration_id, check_in_time, check_in_method)
SELECT 
  r.event_id,
  r.student_id,
  r.id,
  NOW() - INTERVAL '5 days' + INTERVAL '1 hour',
  'qr_code'
FROM registrations r
WHERE r.attended = TRUE
ON CONFLICT DO NOTHING;

-- ==================== NOTIFICATIONS ====================
INSERT INTO notifications (user_id, notification_type, title, message, related_event_id, is_read)
SELECT 
  'student-uuid-1',
  'registration',
  'Event Registered',
  'You successfully registered for Introduction to Data Science',
  id,
  TRUE
FROM events
WHERE title = 'Introduction to Data Science'
UNION ALL
SELECT 
  'student-uuid-2',
  'reminder',
  'Upcoming Event',
  'Web Development Masterclass starts in 3 days',
  id,
  FALSE
FROM events
WHERE title = 'Web Development Masterclass';

-- ==================== VERIFY DATA ====================
-- Run these queries to verify data was inserted

-- Check total events
-- SELECT COUNT(*) as total_events FROM events;

-- Check registrations
-- SELECT COUNT(*) as total_registrations FROM registrations;

-- Check ratings
-- SELECT COUNT(*) as total_ratings FROM ratings;

-- View event statistics
-- SELECT * FROM event_statistics;

-- View organizer statistics
-- SELECT * FROM organizer_statistics;
