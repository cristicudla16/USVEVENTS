from database import get_supabase
from schemas import UserRegister, UserLogin, UserProfile
from auth import hash_password, verify_password, create_access_token
from datetime import timedelta


class AuthService:
    """Service for authentication operations."""
    
    def __init__(self):
        self.supabase = get_supabase()
    
    def register_user(self, user_data: UserRegister) -> dict:
        """Register a new user."""
        try:
            # Hash password
            hashed_password = hash_password(user_data.password)
            
            # Insert user into profiles table
            result = self.supabase.table("profiles").insert({
                "email": user_data.email,
                "full_name": user_data.full_name,
                "role": user_data.role,
                "password_hash": hashed_password
            }).execute()
            
            if result.data:
                user = result.data[0]
                return {
                    "success": True,
                    "user_id": user["id"],
                    "email": user["email"],
                    "role": user["role"]
                }
            return {"success": False, "error": "Registration failed"}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def login_user(self, login_data: UserLogin) -> dict:
        """Login a user and return access token."""
        try:
            # Fetch user from database
            result = self.supabase.table("profiles").select("*").eq(
                "email", login_data.email
            ).execute()
            
            if not result.data:
                return {"success": False, "error": "Invalid credentials"}
            
            user = result.data[0]
            
            # Verify password
            if not verify_password(login_data.password, user["password_hash"]):
                return {"success": False, "error": "Invalid credentials"}
            
            # Create access token
            access_token = create_access_token(
                data={"sub": user["id"], "role": user["role"]},
                expires_delta=timedelta(minutes=30)
            )
            
            return {
                "success": True,
                "access_token": access_token,
                "token_type": "bearer",
                "user_id": user["id"],
                "role": user["role"]
            }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def get_user_profile(self, user_id: str) -> dict:
        """Get user profile by ID."""
        try:
            result = self.supabase.table("profiles").select("*").eq(
                "id", user_id
            ).execute()
            
            if result.data:
                user = result.data[0]
                return {
                    "success": True,
                    "user": {
                        "id": user["id"],
                        "email": user["email"],
                        "full_name": user["full_name"],
                        "role": user["role"],
                        "avatar_url": user.get("avatar_url")
                    }
                }
            return {"success": False, "error": "User not found"}
        except Exception as e:
            return {"success": False, "error": str(e)}
