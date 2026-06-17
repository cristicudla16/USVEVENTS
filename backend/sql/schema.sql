-- EventsVApp Database Schema
-- Complete SQL setup for all tables with relationships and RLS policies

-- ==================== PROFILES TABLE ====================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone_number TEXT,
  university TEXT,
  faculty TEXT,
  year_of_study INT,
  profile_image_url TEXT,
  bio TEXT,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'organizer', 'admin')),
  is_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_university ON profiles(university);

-- Enable RLS for profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Public can view non-sensitive profile data"
  ON profiles FOR SELECT
  USING (is_active = TRUE);

-- ==================== ORGANIZERS TABLE ====================
CREATE TABLE IF NOT EXISTS organizers (
  id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  organization_name TEXT NOT NULL,
  organization_description TEXT,
  organization_logo_url TEXT,
  registration_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_approved BOOLEAN DEFAULT FALSE,
  approval_date TIMESTAMP WITH TIME ZONE,
  approved_by UUID REFERENCES profiles(id),
  total_events INT DEFAULT 0,
  average_rating DECIMAL(3,2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE organizers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Organizers can view their own data"
  ON organizers FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Public can view approved organizers"
  ON organizers FOR SELECT
  USING (is_approved = TRUE);

-- ==================== EVENTS TABLE ====================
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organizer_id UUID NOT NULL REFERENCES organizers(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('Workshop', 'Conference', 'Social', 'Sports', 'Academic', 'Cultural', 'Networking', 'Other')),
  location TEXT NOT NULL,
  event_date DATE NOT NULL,
  event_time TIME NOT NULL,
  end_time TIME,
  capacity INT NOT NULL CHECK (capacity > 0),
  registered_count INT DEFAULT 0,
  image_url TEXT,
  event_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'cancelled', 'completed')),
  approval_date TIMESTAMP WITH TIME ZONE,
  approved_by UUID REFERENCES profiles(id),
  rejection_reason TEXT,
  is_online BOOLEAN DEFAULT FALSE,
  online_url TEXT,
  requires_approval BOOLEAN DEFAULT FALSE,
  average_rating DECIMAL(3,2) DEFAULT 0.00,
  total_ratings INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_events_organizer ON events(organizer_id);
CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_events_category ON events(category);
CREATE INDEX idx_events_date ON events(event_date);
CREATE INDEX idx_events_location ON events(location);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view approved events"
  ON events FOR SELECT
  USING (status = 'approved' OR status = 'completed');

CREATE POLICY "Organizers can view their own events"
  ON events FOR SELECT
  USING (organizer_id = (SELECT id FROM organizers WHERE id = auth.uid()));

CREATE POLICY "Organizers can create events"
  ON events FOR INSERT
  WITH CHECK (organizer_id = (SELECT id FROM organizers WHERE id = auth.uid()));

CREATE POLICY "Organizers can update their own events"
  ON events FOR UPDATE
  USING (organizer_id = (SELECT id FROM organizers WHERE id = auth.uid()));

-- ==================== REGISTRATIONS TABLE ====================
CREATE TABLE IF NOT EXISTS registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  registration_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'registered' CHECK (status IN ('registered', 'approved', 'rejected', 'cancelled', 'attended')),
  attended BOOLEAN DEFAULT FALSE,
  attendance_date TIMESTAMP WITH TIME ZONE,
  qr_code_scanned BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(student_id, event_id)
);

CREATE INDEX idx_registrations_student ON registrations(student_id);
CREATE INDEX idx_registrations_event ON registrations(event_id);
CREATE INDEX idx_registrations_status ON registrations(status);
CREATE INDEX idx_registrations_attended ON registrations(attended);

ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view their own registrations"
  ON registrations FOR SELECT
  USING (student_id = auth.uid());

CREATE POLICY "Students can register for events"
  ON registrations FOR INSERT
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Organizers can view registrations for their events"
  ON registrations FOR SELECT
  USING (event_id IN (SELECT id FROM events WHERE organizer_id = (SELECT id FROM organizers WHERE id = auth.uid())));

-- ==================== RATINGS TABLE ====================
CREATE TABLE IF NOT EXISTS ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  score INT NOT NULL CHECK (score >= 1 AND score <= 5),
  comment TEXT,
  rating_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  helpful_count INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(event_id, student_id)
);

CREATE INDEX idx_ratings_event ON ratings(event_id);
CREATE INDEX idx_ratings_student ON ratings(student_id);
CREATE INDEX idx_ratings_score ON ratings(score);

ALTER TABLE ratings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view ratings"
  ON ratings FOR SELECT
  USING (TRUE);

CREATE POLICY "Students can create ratings"
  ON ratings FOR INSERT
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can update their own ratings"
  ON ratings FOR UPDATE
  USING (student_id = auth.uid());

-- ==================== QR CODES TABLE ====================
CREATE TABLE IF NOT EXISTS qr_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  qr_code_data TEXT NOT NULL UNIQUE,
  qr_code_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT TRUE
);

CREATE INDEX idx_qr_codes_event ON qr_codes(event_id);
CREATE INDEX idx_qr_codes_data ON qr_codes(qr_code_data);

ALTER TABLE qr_codes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active QR codes"
  ON qr_codes FOR SELECT
  USING (is_active = TRUE);

-- ==================== ATTENDANCE TABLE ====================
CREATE TABLE IF NOT EXISTS attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  registration_id UUID REFERENCES registrations(id) ON DELETE SET NULL,
  check_in_time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  check_out_time TIMESTAMP WITH TIME ZONE,
  qr_code_id UUID REFERENCES qr_codes(id),
  check_in_method TEXT CHECK (check_in_method IN ('qr_code', 'manual', 'automatic')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(event_id, student_id)
);

CREATE INDEX idx_attendance_event ON attendance(event_id);
CREATE INDEX idx_attendance_student ON attendance(student_id);
CREATE INDEX idx_attendance_check_in ON attendance(check_in_time);

ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Organizers can view attendance for their events"
  ON attendance FOR SELECT
  USING (event_id IN (SELECT id FROM events WHERE organizer_id = (SELECT id FROM organizers WHERE id = auth.uid())));

CREATE POLICY "Students can view their own attendance"
  ON attendance FOR SELECT
  USING (student_id = auth.uid());

-- ==================== REPORTS TABLE ====================
CREATE TABLE IF NOT EXISTS reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_type TEXT NOT NULL CHECK (report_type IN ('event', 'organizer', 'system', 'user')),
  related_event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  related_organizer_id UUID REFERENCES organizers(id) ON DELETE CASCADE,
  generated_by UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  data JSONB,
  generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_reports_type ON reports(report_type);
CREATE INDEX idx_reports_event ON reports(related_event_id);
CREATE INDEX idx_reports_organizer ON reports(related_organizer_id);
CREATE INDEX idx_reports_generated_at ON reports(generated_at);

ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own reports"
  ON reports FOR SELECT
  USING (generated_by = auth.uid());

CREATE POLICY "Admins can view all reports"
  ON reports FOR SELECT
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- ==================== SCRAPED EVENTS TABLE ====================
CREATE TABLE IF NOT EXISTS scraped_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_url TEXT UNIQUE,
  source_name TEXT,
  title TEXT NOT NULL,
  description TEXT,
  location TEXT,
  event_date DATE,
  event_time TIME,
  category TEXT,
  image_url TEXT,
  external_event_id TEXT,
  raw_data JSONB,
  is_imported BOOLEAN DEFAULT FALSE,
  imported_as_event_id UUID REFERENCES events(id),
  scrape_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_scraped_events_source ON scraped_events(source_name);
CREATE INDEX idx_scraped_events_date ON scraped_events(event_date);
CREATE INDEX idx_scraped_events_imported ON scraped_events(is_imported);

-- ==================== NOTIFICATIONS TABLE ====================
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  notification_type TEXT NOT NULL CHECK (notification_type IN ('registration', 'approval', 'reminder', 'rating', 'system')),
  title TEXT NOT NULL,
  message TEXT,
  related_event_id UUID REFERENCES events(id),
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_notifications_created ON notifications(created_at);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own notifications"
  ON notifications FOR SELECT
  USING (user_id = auth.uid());

-- ==================== AUDIT LOG TABLE ====================
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id TEXT,
  old_values JSONB,
  new_values JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at);

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view all audit logs"
  ON audit_logs FOR SELECT
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- ==================== VIEWS FOR ANALYTICS ====================
CREATE VIEW event_statistics AS
SELECT 
  e.id,
  e.title,
  e.category,
  e.capacity,
  COUNT(DISTINCT r.id) as total_registrations,
  COUNT(DISTINCT CASE WHEN a.id IS NOT NULL THEN a.id END) as total_attendees,
  ROUND(AVG(CASE WHEN rt.score IS NOT NULL THEN rt.score ELSE NULL END)::numeric, 2) as average_rating,
  COUNT(DISTINCT rt.id) as total_ratings
FROM events e
LEFT JOIN registrations r ON e.id = r.event_id
LEFT JOIN attendance a ON e.id = a.event_id
LEFT JOIN ratings rt ON e.id = rt.event_id
GROUP BY e.id, e.title, e.category, e.capacity;

CREATE VIEW organizer_statistics AS
SELECT 
  o.id,
  p.full_name,
  o.organization_name,
  COUNT(DISTINCT e.id) as total_events,
  COUNT(DISTINCT r.id) as total_registrations,
  ROUND(AVG(CASE WHEN rat.score IS NOT NULL THEN rat.score ELSE NULL END)::numeric, 2) as average_rating
FROM organizers o
JOIN profiles p ON o.id = p.id
LEFT JOIN events e ON o.id = e.organizer_id
LEFT JOIN registrations r ON e.id = r.event_id
LEFT JOIN ratings rat ON e.id = rat.event_id
GROUP BY o.id, p.full_name, o.organization_name;

-- ==================== FUNCTIONS ====================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_registrations_updated_at BEFORE UPDATE ON registrations
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ratings_updated_at BEFORE UPDATE ON ratings
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_organizers_updated_at BEFORE UPDATE ON organizers
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to increment event registration count
CREATE OR REPLACE FUNCTION increment_event_registration()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE events 
  SET registered_count = registered_count + 1
  WHERE id = NEW.event_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER registration_increment_trigger AFTER INSERT ON registrations
FOR EACH ROW WHEN (NEW.status = 'registered' OR NEW.status = 'approved')
EXECUTE FUNCTION increment_event_registration();

-- Function to decrement event registration count
CREATE OR REPLACE FUNCTION decrement_event_registration()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE events 
  SET registered_count = registered_count - 1
  WHERE id = OLD.event_id AND registered_count > 0;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER registration_decrement_trigger AFTER DELETE ON registrations
FOR EACH ROW WHEN (OLD.status = 'registered' OR OLD.status = 'approved')
EXECUTE FUNCTION decrement_event_registration();

-- Function to update event average rating
CREATE OR REPLACE FUNCTION update_event_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE events 
  SET average_rating = (SELECT ROUND(AVG(score)::numeric, 2) FROM ratings WHERE event_id = NEW.event_id),
      total_ratings = (SELECT COUNT(*) FROM ratings WHERE event_id = NEW.event_id)
  WHERE id = NEW.event_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER rating_update_trigger AFTER INSERT ON ratings
FOR EACH ROW EXECUTE FUNCTION update_event_rating();
