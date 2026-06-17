#!/usr/bin/env python3
"""
Seed demo data into EventsVApp Supabase database
Run this script to populate the database with test users, events, and registrations
"""

import os
import sys
import asyncio
from datetime import datetime, timedelta
from pathlib import Path

# Add backend to path
sys.path.insert(0, str(Path(__file__).parent))

from database import get_supabase_client
from auth import hash_password

# Demo credentials
DEMO_USERS = [
    {
        "email": "student@university.com",
        "password": "StudentDemo123!",
        "full_name": "Demo Student",
        "role": "student",
        "university_id": "STU001",
    },
    {
        "email": "organizer@university.com",
        "password": "OrganizerDemo123!",
        "full_name": "Demo Organizer",
        "role": "organizer",
        "department": "Student Affairs",
    },
    {
        "email": "admin@university.com",
        "password": "AdminDemo123!",
        "full_name": "Demo Admin",
        "role": "admin",
        "department": "Administration",
    },
]

# Demo events
DEMO_EVENTS = [
    {
        "title": "Python Workshop",
        "description": "Learn modern Python development with FastAPI, async/await, and best practices",
        "category": "Workshop",
        "location": "Building A, Lab 201",
        "event_date": (datetime.now() + timedelta(days=7)).date().isoformat(),
        "event_time": "14:00",
        "capacity": 30,
        "status": "approved",
        "image_url": "/placeholder.svg?height=300&width=400",
    },
    {
        "title": "Web Development Conference 2024",
        "description": "Comprehensive conference covering React, Next.js, Node.js, and modern web technologies",
        "category": "Conference",
        "location": "Main Hall A",
        "event_date": (datetime.now() + timedelta(days=14)).date().isoformat(),
        "event_time": "09:00",
        "capacity": 200,
        "status": "approved",
        "image_url": "/placeholder.svg?height=300&width=400",
    },
    {
        "title": "AI & Machine Learning Seminar",
        "description": "Deep dive into AI/ML, neural networks, and practical applications with TensorFlow",
        "category": "Academic",
        "location": "Room 305, Tech Building",
        "event_date": (datetime.now() + timedelta(days=21)).date().isoformat(),
        "event_time": "16:00",
        "capacity": 50,
        "status": "pending",
        "image_url": "/placeholder.svg?height=300&width=400",
    },
    {
        "title": "Annual Sports Tournament",
        "description": "Basketball, volleyball, and football championship for all students",
        "category": "Sports",
        "location": "Sports Complex Field",
        "event_date": (datetime.now() + timedelta(days=30)).date().isoformat(),
        "event_time": "10:00",
        "capacity": 100,
        "status": "approved",
        "image_url": "/placeholder.svg?height=300&width=400",
    },
    {
        "title": "Entrepreneurship Meetup",
        "description": "Network with startup founders and learn about entrepreneurship in tech",
        "category": "Social",
        "location": "Innovation Hub, Ground Floor",
        "event_date": (datetime.now() + timedelta(days=5)).date().isoformat(),
        "event_time": "18:00",
        "capacity": 80,
        "status": "approved",
        "image_url": "/placeholder.svg?height=300&width=400",
    },
]


async def seed_users():
    """Seed demo users into the database"""
    print("🌱 Seeding demo users...")
    supabase = get_supabase_client()
    
    created_users = []
    for user in DEMO_USERS:
        try:
            # Check if user already exists
            result = supabase.table("profiles").select("*").eq("email", user["email"]).execute()
            
            if result.data:
                print(f"  ⏭️  User {user['email']} already exists, skipping...")
                created_users.append(result.data[0])
                continue
            
            # Hash password
            hashed_pwd = hash_password(user["password"])
            
            # Create user
            user_data = {
                "email": user["email"],
                "password_hash": hashed_pwd,
                "full_name": user["full_name"],
                "role": user["role"],
                "created_at": datetime.now().isoformat(),
            }
            
            # Add role-specific fields
            if user["role"] == "student":
                user_data["university_id"] = user.get("university_id")
            elif user["role"] in ["organizer", "admin"]:
                user_data["department"] = user.get("department")
            
            result = supabase.table("profiles").insert(user_data).execute()
            if result.data:
                print(f"  ✅ Created user: {user['email']} ({user['role']})")
                created_users.append(result.data[0])
            else:
                print(f"  ❌ Failed to create user: {user['email']}")
                
        except Exception as e:
            print(f"  ⚠️  Error creating user {user['email']}: {str(e)}")
    
    return created_users


async def seed_events(organizer_id: str):
    """Seed demo events into the database"""
    print("\n📅 Seeding demo events...")
    supabase = get_supabase_client()
    
    created_events = []
    for event in DEMO_EVENTS:
        try:
            # Check if event already exists
            result = supabase.table("events").select("*").eq("title", event["title"]).execute()
            
            if result.data:
                print(f"  ⏭️  Event '{event['title']}' already exists, skipping...")
                created_events.append(result.data[0])
                continue
            
            # Create event
            event_data = {
                "title": event["title"],
                "description": event["description"],
                "category": event["category"],
                "location": event["location"],
                "event_date": event["event_date"],
                "event_time": event["event_time"],
                "capacity": event["capacity"],
                "organizer_id": organizer_id,
                "status": event["status"],
                "image_url": event["image_url"],
                "created_at": datetime.now().isoformat(),
            }
            
            result = supabase.table("events").insert(event_data).execute()
            if result.data:
                print(f"  ✅ Created event: {event['title']} ({event['status']})")
                created_events.append(result.data[0])
            else:
                print(f"  ❌ Failed to create event: {event['title']}")
                
        except Exception as e:
            print(f"  ⚠️  Error creating event '{event['title']}': {str(e)}")
    
    return created_events


async def seed_registrations(student_id: str, event_ids: list):
    """Seed demo registrations"""
    print("\n🎫 Seeding demo registrations...")
    supabase = get_supabase_client()
    
    # Register student for first 2 events
    for event_id in event_ids[:2]:
        try:
            result = supabase.table("registrations").select("*").eq("student_id", student_id).eq("event_id", event_id).execute()
            
            if result.data:
                print(f"  ⏭️  Registration already exists")
                continue
            
            registration_data = {
                "student_id": student_id,
                "event_id": event_id,
                "status": "registered",
                "attended": True,
                "registered_at": datetime.now().isoformat(),
            }
            
            result = supabase.table("registrations").insert(registration_data).execute()
            if result.data:
                print(f"  ✅ Created registration for event {event_id}")
            else:
                print(f"  ❌ Failed to create registration")
                
        except Exception as e:
            print(f"  ⚠️  Error creating registration: {str(e)}")


async def seed_ratings(student_id: str, event_ids: list):
    """Seed demo ratings"""
    print("\n⭐ Seeding demo ratings...")
    supabase = get_supabase_client()
    
    ratings = [5, 4]
    comments = [
        "Great event! Very informative and well-organized.",
        "Good content but could use better time management."
    ]
    
    # Rate first 2 events
    for idx, event_id in enumerate(event_ids[:2]):
        try:
            result = supabase.table("ratings").select("*").eq("student_id", student_id).eq("event_id", event_id).execute()
            
            if result.data:
                print(f"  ⏭️  Rating already exists")
                continue
            
            rating_data = {
                "student_id": student_id,
                "event_id": event_id,
                "score": ratings[idx],
                "comment": comments[idx],
                "created_at": datetime.now().isoformat(),
            }
            
            result = supabase.table("ratings").insert(rating_data).execute()
            if result.data:
                print(f"  ✅ Created rating for event {event_id}: {ratings[idx]} stars")
            else:
                print(f"  ❌ Failed to create rating")
                
        except Exception as e:
            print(f"  ⚠️  Error creating rating: {str(e)}")


async def main():
    """Main seeding function"""
    print("=" * 60)
    print("🚀 EventsVApp Demo Data Seeder")
    print("=" * 60)
    
    try:
        # Seed users
        users = await seed_users()
        
        if not users or len(users) < 3:
            print("\n❌ Failed to seed users. Aborting.")
            return
        
        # Find IDs
        student_id = next((u.get("id") for u in users if u.get("role") == "student"), None)
        organizer_id = next((u.get("id") for u in users if u.get("role") == "organizer"), None)
        
        if not student_id or not organizer_id:
            print("\n❌ Could not find student or organizer IDs. Aborting.")
            return
        
        # Seed events
        events = await seed_events(organizer_id)
        event_ids = [e.get("id") for e in events if e.get("id")]
        
        if event_ids:
            # Seed registrations
            await seed_registrations(student_id, event_ids)
            
            # Seed ratings
            await seed_ratings(student_id, event_ids)
        
        print("\n" + "=" * 60)
        print("✅ Demo data seeding completed successfully!")
        print("=" * 60)
        print("\n📋 Demo Accounts:")
        for user in DEMO_USERS:
            print(f"  • {user['role'].upper()}: {user['email']} / {user['password']}")
        print("\n🚀 You can now login at http://localhost:3000")
        
    except Exception as e:
        print(f"\n❌ Seeding failed: {str(e)}")
        import traceback
        traceback.print_exc()


if __name__ == "__main__":
    asyncio.run(main())
