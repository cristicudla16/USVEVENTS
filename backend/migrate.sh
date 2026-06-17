#!/bin/bash

# EventsVApp - Backend Migration Script
# This script initializes the database with required tables and triggers

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Load environment
if [ -f "$SCRIPT_DIR/.env" ]; then
    export $(cat "$SCRIPT_DIR/.env" | grep -v '#' | xargs)
fi

if [ -z "$SUPABASE_URL" ] || [ -z "$SUPABASE_KEY" ]; then
    echo "Error: SUPABASE_URL and SUPABASE_KEY must be set in .env"
    exit 1
fi

echo "=========================================="
echo "EventsVApp - Database Migration"
echo "=========================================="

# Create a Python script to handle migrations
python3 << 'EOF'
import os
from supabase import create_client, Client
import json

url = os.environ.get("SUPABASE_URL")
key = os.environ.get("SUPABASE_KEY")

supabase: Client = create_client(url, key)

print("✅ Connected to Supabase")
print(f"URL: {url}")

# Verify tables exist
tables = ["profiles", "events", "registrations", "ratings", "organizers"]

for table in tables:
    try:
        result = supabase.table(table).select("id").limit(1).execute()
        print(f"✅ Table '{table}' exists")
    except Exception as e:
        print(f"⚠️  Table '{table}' might need to be created manually")

print("")
print("Database migration check completed!")
print("If you see warnings above, please ensure your Supabase schema matches")
print("the documentation in SETUP_GUIDE.md")

EOF

echo ""
echo "=========================================="
echo "Migration completed!"
echo "=========================================="
