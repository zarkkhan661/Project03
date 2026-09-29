from auth import hash_password, verify_password, create_access_token
from models import LoginRequest
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from datetime import datetime
import json
from db import get_connection

app = FastAPI()

# Enable CORS to allow frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request validation
class UserProfile(BaseModel):
    username: str
    password: str  # Add password field here
    diet: str
    transport: str
    energy_usage: str

class DailyAction(BaseModel):
    username: str
    actions: List[str]

# --- Generate sustainability tips based on profile ---
def get_tips(user):
    tips = []
    if user["diet"] == "omnivore":
        tips.append("Try a meat-free meal today.")
    if user["transport"] == "car":
        tips.append("Consider walking or biking short distances.")
    if user["energy_usage"] == "high":
        tips.append("Turn off unused lights and appliances.")
    return tips or ["Keep up the good work!"]

# --- API to create or update user profile ---
@app.post("/api/profile")
def create_or_update_profile(profile: UserProfile):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO users (username, diet, transport, energy_usage)
        VALUES (%s, %s, %s, %s)
        ON DUPLICATE KEY UPDATE diet=%s, transport=%s, energy_usage=%s
    """, (
        profile.username, profile.diet, profile.transport, profile.energy_usage,
        profile.diet, profile.transport, profile.energy_usage
    ))
    conn.commit()
    conn.close()
    return {"message": "Profile saved"}

# --- API to get personalized tips ---
@app.get("/api/tips/{username}")
def get_daily_tips(username: str):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
    user = cursor.fetchone()
    conn.close()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    tips = get_tips(user)
    return {"tips": tips}

# --- API to submit daily eco actions ---
@app.post("/api/submit-actions")
def submit_actions(data: DailyAction):
    action_scores = {
        "biked": 2,
        "meat-free": 2,
        "saved energy": 1
    }
    score = sum(action_scores.get(a, 0) for a in data.actions)

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO actions (username, actions, score)
        VALUES (%s, %s, %s)
    """, (data.username, json.dumps(data.actions), score))
    conn.commit()
    conn.close()

    return {"message": "Actions submitted", "score": score}

# --- API to get user's progress over time ---
@app.get("/api/progress/{username}")
def get_progress(username: str):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT actions, score, timestamp
        FROM actions
        WHERE username = %s
        ORDER BY timestamp ASC
    """, (username,))
    rows = cursor.fetchall()
    conn.close()

    entries = [{"actions": json.loads(row["actions"]), "score": row["score"]} for row in rows]
    total = sum(row["score"] for row in rows)

    return {"entries": entries, "total_score": total}

# --- Sign-up route ---
@app.post("/api/signup")
def signup(user: UserProfile):
    conn = get_connection()
    cursor = conn.cursor()

    # Check if user already exists
    cursor.execute("SELECT * FROM users WHERE username = %s", (user.username,))
    if cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=400, detail="Username already exists")

    hashed_pw = hash_password(user.password)

    cursor.execute("""
        INSERT INTO users (username, password, diet, transport, energy_usage)
        VALUES (%s, %s, %s, %s, %s)
    """, (user.username, hashed_pw, user.diet, user.transport, user.energy_usage))
    conn.commit()
    conn.close()

    token = create_access_token({"sub": user.username})
    return {"message": "User registered", "access_token": token}

# --- Login route ---
@app.post("/api/login")
def login(credentials: LoginRequest):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE username = %s", (credentials.username,))
    user = cursor.fetchone()
    conn.close()

    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid username or password")

    token = create_access_token({"sub": user["username"]})
    return {"access_token": token}
