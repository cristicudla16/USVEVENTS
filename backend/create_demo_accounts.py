#!/usr/bin/env python3
"""
EventsVApp - Demo Accounts Creator
Creeaza conturi demo in Supabase cu datele initiale
"""

import os
import sys
from supabase import create_client, Client
from datetime import datetime, timedelta
import uuid

# Environment variables
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

if not SUPABASE_URL or not SUPABASE_SERVICE_ROLE_KEY:
    print("ERROR: SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not set!")
    sys.exit(1)

# Initialize Supabase client
supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

print("=" * 60)
print("EventsVApp - Demo Accounts Creator")
print("=" * 60)

# Demo accounts data
DEMO_ACCOUNTS = [
    {
        "email": "demo@student.com",
        "password": "Demo@12345",
        "full_name": "Student Demo",
        "role": "student",
        "university": "University of Technology",
        "faculty": "Computer Science"
    },
    {
        "email": "demo@organizer.com",
        "password": "Demo@12345",
        "full_name": "Organizer Demo",
        "role": "organizer",
        "university": "University of Technology",
        "organization_name": "Tech Club"
    },
    {
        "email": "demo@admin.com",
        "password": "Demo@12345",
        "full_name": "Admin Demo",
        "role": "admin",
        "university": "University of Technology"
    }
]

DEMO_EVENTS = [
    {
        "title": "Python Workshop",
        "description": "Learn Python basics and advanced concepts",
        "category": "Workshop",
        "location": "Lab 201",
        "event_date": (datetime.now() + timedelta(days=5)).date(),
        "event_time": "14:00",
        "capacity": 30
    },
    {
        "title": "Web Development Conference",
        "description": "Latest trends in web development",
        "category": "Conference",
        "location": "Hall A",
        "event_date": (datetime.now() + timedelta(days=10)).date(),
        "event_time": "09:00",
        "capacity": 200
    },
    {
        "title": "AI & Machine Learning Seminar",
        "description": "Deep dive into AI and ML technologies",
        "category": "Academic",
        "location": "Room 305",
        "event_date": (datetime.now() + timedelta(days=15)).date(),
        "event_time": "16:00",
        "capacity": 50
    },
    {
        "title": "Sports Tournament",
        "description": "Annual sports competition",
        "category": "Sports",
        "location": "Sports Field",
        "event_date": (datetime.now() + timedelta(days=20)).date(),
        "event_time": "10:00",
        "capacity": 100
    },
    {
        "title": "Networking Event",
        "description": "Meet and greet with industry professionals",
        "category": "Networking",
        "location": "Conference Room",
        "event_date": (datetime.now() + timedelta(days=3)).date(),
        "event_time": "18:00",
        "capacity": 60
    }
]

def create_demo_accounts():
    """Create demo accounts in Supabase"""
    print("\n[1] Creating demo accounts...")
    
    for account in DEMO_ACCOUNTS:
        try:
            email = account["email"]
            password = account["password"]
            role = account["role"]
            
            # Create auth user
            print(f"   Creating user: {email} ({role})...", end=" ")
            
            try:
                user_response = supabase.auth.admin.create_user(
                    email=email,
                    password=password,
                    email_confirm=True
                )
                user_id = user_response.user.id
                print("✓ Auth user created")
            except Exception as e:
                print(f"⚠ User might exist: {str(e)[:50]}")
                # Try to get user if already exists
                continue
            
            # Create profile
            print(f"   Creating profile for {email}...", end=" ")
            profile_data = {
                "id": user_id,
                "email": email,
                "full_name": account.get("full_name"),
                "role": role,
                "university": account.get("university", "University"),
                "is_verified": True,
                "is_active": True
            }
            
            if role == "student":
                profile_data["faculty"] = account.get("faculty")
                profile_data["year_of_study"] = 2
            
            supabase.table("profiles").insert(profile_data).execute()
            print("✓ Profile created")
            
            # Create organizer profile if organizer
            if role == "organizer":
                print(f"   Creating organizer info for {email}...", end=" ")
                org_data = {
                    "id": user_id,
                    "organization_name": account.get("organization_name", "Club"),
                    "organization_description": "Demo organization",
                    "is_approved": True,
                    "approval_date": datetime.now().isoformat()
                }
                supabase.table("organizers").insert(org_data).execute()
                print("✓ Organizer created")
            
            print(f"   ✓ {email} - READY!")
            
        except Exception as e:
            print(f"\n   ERROR for {email}: {str(e)}")

def create_demo_events():
    """Create demo events"""
    print("\n[2] Creating demo events...")
    
    try:
        # Get organizer ID
        organizer_response = supabase.table("organizers").select("id").limit(1).execute()
        
        if not organizer_response.data:
            print("   ERROR: No organizer found. Create organizer account first!")
            return
        
        organizer_id = organizer_response.data[0]["id"]
        
        for i, event in enumerate(DEMO_EVENTS, 1):
            try:
                print(f"   [{i}] Creating event: {event['title']}...", end=" ")
                
                event_data = {
                    "organizer_id": organizer_id,
                    "title": event["title"],
                    "description": event["description"],
                    "category": event["category"],
                    "location": event["location"],
                    "event_date": str(event["event_date"]),
                    "event_time": event["event_time"],
                    "capacity": event["capacity"],
                    "status": "approved",
                    "is_online": False
                }
                
                result = supabase.table("events").insert(event_data).execute()
                
                if result.data:
                    event_id = result.data[0]["id"]
                    print("✓")
                    
                    # Generate QR code for event
                    qr_data = f"event_{event_id}"
                    qr_code_data = {
                        "event_id": event_id,
                        "qr_code_data": qr_data,
                        "is_active": True
                    }
                    supabase.table("qr_codes").insert(qr_code_data).execute()
                else:
                    print("⚠ Failed")
                    
            except Exception as e:
                print(f"⚠ {str(e)[:40]}")
    
    except Exception as e:
        print(f"   ERROR creating events: {str(e)}")

def verify_setup():
    """Verify setup is complete"""
    print("\n[3] Verifying setup...")
    
    try:
        # Check profiles
        profiles = supabase.table("profiles").select("*").execute()
        print(f"   ✓ Profiles: {len(profiles.data)} users")
        
        # Check organizers
        organizers = supabase.table("organizers").select("*").execute()
        print(f"   ✓ Organizers: {len(organizers.data)} organizers")
        
        # Check events
        events = supabase.table("events").select("*").execute()
        print(f"   ✓ Events: {len(events.data)} events")
        
        # Check registrations
        regs = supabase.table("registrations").select("*").execute()
        print(f"   ✓ Registrations: {len(regs.data)} registrations")
        
    except Exception as e:
        print(f"   ERROR verifying: {str(e)}")

def main():
    """Main function"""
    print("\nConnecting to Supabase...")
    print(f"URL: {SUPABASE_URL[:50]}...")
    
    try:
        create_demo_accounts()
        create_demo_events()
        verify_setup()
        
        print("\n" + "=" * 60)
        print("✓ EventsVApp Setup Complete!")
        print("=" * 60)
        print("\nDemo Accounts Ready:")
        print("  Student:    demo@student.com / Demo@12345")
        print("  Organizer:  demo@organizer.com / Demo@12345")
        print("  Admin:      demo@admin.com / Demo@12345")
        print("\nStart the app:")
        print("  npm run dev")
        print("  http://localhost:3000")
        print("=" * 60 + "\n")
        
    except Exception as e:
        print(f"\n✗ ERROR: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    main()
