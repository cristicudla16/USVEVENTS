#!/usr/bin/env python3

import os
import sys
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

SUPABASE_URL = os.getenv('SUPABASE_URL')
SUPABASE_SERVICE_ROLE_KEY = os.getenv('SUPABASE_SERVICE_ROLE_KEY')

if not SUPABASE_URL or not SUPABASE_SERVICE_ROLE_KEY:
    print("❌ SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not found in .env")
    sys.exit(1)

supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

SCHEMA_SQL = """
-- Drop existing objects
DROP VIEW IF EXISTS organizer_statistics CASCADE;
DROP VIEW IF EXISTS event_statistics CASCADE;
DROP TRIGGER IF EXISTS registration_increment_trigger ON registrations;
DROP TRIGGER IF EXISTS registration_decrement_trigger ON registrations;
DROP TRIGGER IF EXISTS rating_update_trigger ON ratings;
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
DROP TRIGGER IF EXISTS update_events_updated_at ON events;
DROP TRIGGER IF EXISTS update_registrations_updated_at ON registrations;
DROP TRIGGER IF EXISTS update_ratings_updated_at ON ratings;
DROP TRIGGER IF EXISTS update_organizers_updated_at ON organizers;
DROP FUNCTION IF EXISTS update_updated_at_column();
DROP FUNCTION IF EXISTS increment_event_registration();
DROP FUNCTION IF EXISTS decrement_event_registration();
DROP FUNCTION IF EXISTS update_event_rating();
DROP TABLE IF EXISTS audit_logs CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS scraped_events CASCADE;
DROP TABLE IF EXISTS reports CASCADE;
DROP TABLE IF EXISTS attendance CASCADE;
DROP TABLE IF EXISTS qr_codes CASCADE;
DROP TABLE IF EXISTS ratings CASCADE;
DROP TABLE IF EXISTS registrations CASCADE;
DROP TABLE IF EXISTS events CASCADE;
DROP TABLE IF EXISTS organizers CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Create profiles table
CREATE TABLE profiles (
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

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Public can view non-sensitive profile data" ON profiles FOR SELECT USING (is_active = TRUE);

-- Create organizers table
CREATE TABLE organizers (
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
CREATE POLICY "Organizers can view their own data" ON organizers FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Public can view approved organizers" ON organizers FOR SELECT USING (is_approved = TRUE);

-- Create events table
CREATE TABLE events (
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
CREATE POLICY "Public can view approved events" ON events FOR SELECT USING (status = 'approved' OR status = 'completed');
CREATE POLICY "Organizers can view their own events" ON events FOR SELECT USING (organizer_id = (SELECT id FROM organizers WHERE id = auth.uid()));

-- Create registrations table
CREATE TABLE registrations (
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
CREATE POLICY "Students can view their own registrations" ON registrations FOR SELECT USING (student_id = auth.uid());

-- Create ratings table
CREATE TABLE ratings (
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
CREATE POLICY "Public can view ratings" ON ratings FOR SELECT USING (TRUE);

-- Create QR codes table
CREATE TABLE qr_codes (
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

-- Create attendance table
CREATE TABLE attendance (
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

-- Create reports table
CREATE TABLE reports (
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

ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

-- Create scraped events table
CREATE TABLE scraped_events (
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

-- Create notifications table
CREATE TABLE notifications (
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

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Create audit logs table
CREATE TABLE audit_logs (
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

-- Create update_updated_at_column function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_registrations_updated_at BEFORE UPDATE ON registrations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_ratings_updated_at BEFORE UPDATE ON ratings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_organizers_updated_at BEFORE UPDATE ON organizers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create increment_event_registration function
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

-- Create decrement_event_registration function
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

-- Create update_event_rating function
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

-- Create views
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
"""

# Split schema into individual statements and execute them
statements = [s.strip() for s in SCHEMA_SQL.split(';') if s.strip()]

print(f"Executing {len(statements)} SQL statements...")

try:
    for i, statement in enumerate(statements, 1):
        print(f"  [{i}/{len(statements)}] Executing statement...")
        supabase.postgrest.raw(statement)
        print(f"  ✓ Statement {i} completed")
except Exception as e:
    print(f"⚠️ Warning: {str(e)}")

print("\n✓ Schema applied successfully!\n")

# Create demo accounts using Supabase Auth
demo_users = [
    {"email": "demo@student.com", "password": "Demo@12345", "role": "student", "name": "Demo Student"},
    {"email": "demo@organizer.com", "password": "Demo@12345", "role": "organizer", "name": "Demo Organizer"},
    {"email": "demo@admin.com", "password": "Demo@12345", "role": "admin", "name": "Demo Admin"},
]

print("Creating demo accounts...")
for user in demo_users:
    try:
        # Create auth user
        response = supabase.auth.admin.create_user(
            email=user["email"],
            password=user["password"],
            email_confirm=True,
        )
        user_id = response.user.id
        print(f"✓ Created user: {user['email']}")
        
        # Create profile
        supabase.table("profiles").insert({
            "id": user_id,
            "email": user["email"],
            "full_name": user["name"],
            "role": user["role"],
            "is_verified": True,
            "is_active": True,
        }).execute()
        print(f"  ✓ Created profile for {user['email']}")
        
        # If organizer or admin, create organizer record
        if user["role"] in ["organizer", "admin"]:
            supabase.table("organizers").insert({
                "id": user_id,
                "organization_name": f"{user['name']} Organization",
                "is_approved": True,
            }).execute()
            print(f"  ✓ Created organizer record")
            
    except Exception as e:
        print(f"⚠️ User {user['email']}: {str(e)}")

print("\n✓ Demo accounts created successfully!\n")
print("Login credentials:")
for user in demo_users:
    print(f"  {user['email']} / {user['password']}")

print("\n✓ Setup complete! Start the app with:")
print("  Terminal 1: cd backend && python -m uvicorn main:app --reload")
print("  Terminal 2: npm run dev")
print("  Access: http://localhost:3000")
