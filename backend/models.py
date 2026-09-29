from pydantic import BaseModel
from typing import List

# User model used for signup (includes password)
class UserProfile(BaseModel):
    username: str
    password: str
    diet: str
    transport: str
    energy_usage: str

# Model used only for login (username + password)
class LoginRequest(BaseModel):
    username: str
    password: str

# Model for submitting daily actions
class DailyAction(BaseModel):
    username: str
    actions: List[str]
