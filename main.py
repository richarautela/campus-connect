from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
import bcrypt, jwt, resend
from datetime import datetime, timedelta
import models, schemas
from database import engine, get_db
from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware # <--- 1. Import this
from sqlalchemy.orm import Session
# ... rest of your imports ...
import os
from dotenv import load_dotenv

load_dotenv()

# Read key securely from .env
resend.api_key = os.getenv("RESEND_API_KEY")

app = FastAPI(title="Campus Connect Backend API")

# 2. Add this block right here:
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows her Vite app to connect
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Campus Connect Backend API")

# Setup Resend API Key
resend.api_key = "re_bsKZVQBR_CdrXRxFfBGnVoWWeyNAh5TQQ" 
SECRET_KEY = "supersecretkeyforverification"
ALGORITHM = "HS256"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

def create_verification_token(email: str):
    expire = datetime.utcnow() + timedelta(hours=24)
    return jwt.encode({"sub": email, "exp": expire}, SECRET_KEY, algorithm=ALGORITHM)

def send_real_email(user_email: str, magic_link: str):
    resend.Emails.send({
        "from": "onboarding@resend.dev",  # Resend's default sender address
        "to": user_email,
        "subject": "Campus Connect - Verify Your Email",
        "html": f"""
            <h2>Welcome to Campus Connect!</h2>
            <p>Click the button below to verify your account:</p>
            <a href="{magic_link}" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; display: inline-block; border-radius: 5px;">Verify My Email</a>
        """
    })

@app.get("/")
def home():
    return {"message": "Welcome to Campus Connect API"}

# 1. SIGNUP WITH REAL EMAIL
@app.post("/api/auth/signup")
async def signup(user: schemas.UserSignup, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    pwd_bytes = user.password.encode('utf-8')[:72]
    hashed_pwd = bcrypt.hashpw(pwd_bytes, bcrypt.gensalt()).decode('utf-8')
    
    new_user = models.User(
        username=user.username,
        email=user.email,
        branch=user.branch,
        hashed_password=hashed_pwd,
        is_verified=False
    )
    db.add(new_user)
    db.commit()
    
    # Generate magic link & trigger email delivery
    token = create_verification_token(user.email)
    magic_link = f"http://127.0.0.1:8000/api/auth/verify-email?token={token}"
    
    background_tasks.add_task(send_real_email, user.email, magic_link)
    
    return {"message": "Signup successful! Check your email inbox for your magic verification link."}

# 2. VERIFY EMAIL ENDPOINT
@app.get("/api/auth/verify-email")
def verify_email(token: str, db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
    except jwt.PyJWTError:
        raise HTTPException(status_code=400, detail="Invalid or expired magic link!")
    
    user = db.query(models.User).filter(models.User.email == email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.is_verified = True
    db.commit()
    
    return {"message": f"Account for {user.username} verified successfully! You can now log in."}

# 3. LOGIN ENDPOINT
@app.post("/api/auth/login")
def login(credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == credentials.email).first()
    
    if not user:
        raise HTTPException(status_code=400, detail="Invalid email or password")
    
    if not user.is_verified:
        raise HTTPException(status_code=400, detail="Please verify your email before logging in!")
    
    pwd_bytes = credentials.password.encode('utf-8')[:72]
    hashed_bytes = user.hashed_password.encode('utf-8')
    
    if not bcrypt.checkpw(pwd_bytes, hashed_bytes):
        raise HTTPException(status_code=400, detail="Invalid email or password")
    
    return {"message": "Login successful!", "user_id": user.id, "username": user.username}