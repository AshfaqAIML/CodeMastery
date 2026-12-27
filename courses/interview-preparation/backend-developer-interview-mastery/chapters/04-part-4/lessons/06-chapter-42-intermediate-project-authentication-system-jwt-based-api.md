---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH04-L06
title: "Intermediate Project — Authentication System (JWT-Based API)"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH04
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "backend-developer-interview-mastery"
original_slug: "chapter-42-intermediate-project-authentication-system-jwt-based-api"
---

**Summary.** This project builds a real-world authentication system. It is one of the most important projects for backend interviews because it demonstrates: User management Secure password storage Token-based authentication (JWT) Protected APIs
**Prerequisites.** None recorded.

---

# Intermediate Project — Authentication System (JWT-Based API)

## Introduction

This project builds a real-world authentication system.

It is one of the most important projects for backend interviews because it demonstrates:

User management

Secure password storage

Token-based authentication (JWT)

Protected APIs

## Project Overview

### Project Name

### User Authentication API

### Features

- User registration

- User login

- Password hashing

- JWT token generation

- Protected routes

## Tech Stack

- Python

- FastAPI

- PostgreSQL or SQLite

- JWT (python-jose)

- bcrypt

## Project Structure

project/│├── main.py├── models.py├── schemas.py├── database.py├── auth.py└── utils.py

## Step 1: Install Dependencies

pip install fastapi uvicorn sqlalchemy psycopg2-binary python-jose bcrypt passlib

## Step 2: Database Setup

```text
from sqlalchemy import create_enginefrom sqlalchemy.ext.declarative import declarative_baseDATABASE_URL = "sqlite:///./test.db"engine = create_engine(DATABASE_URL)Base = declarative_base()
```

## Step 3: Create User Model

from sqlalchemy import Column, Integer, Stringfrom database import Baseclass User(Base): __tablename__ = "users" id = Column(Integer, primary_key=True) email = Column(String, unique=True) password = Column(String)

## Step 4: Create Schema

from pydantic import BaseModelclass UserCreate(BaseModel): email: str password: str

## Step 5: Password Hashing

from passlib.context import CryptContextpwd_context = CryptContext(schemes=["bcrypt"])def hash_password(password): return pwd_context.hash(password)def verify_password(plain, hashed): return pwd_context.verify(plain, hashed)

## Step 6: User Registration API

```text
@app.post("/register")def register(user: UserCreate): hashed = hash_password(user.password) new_user = User(email=user.email, password=hashed) db.add(new_user) db.commit() return {"message": "User created"}
```

## Step 7: JWT Token Creation

from jose import jwtSECRET_KEY = "secret"def create_token(data): return jwt.encode(data, SECRET_KEY, algorithm="HS256")

## Step 8: Login API

```text
@app.post("/login")def login(user: UserCreate): db_user = db.query(User).filter(User.email == user.email).first() if not db_user or not verify_password(user.password, db_user.password): return {"error": "Invalid credentials"} token = create_token({"user_id": db_user.id}) return {"token": token}
```

## Step 9: Protect Routes

```text
from fastapi import Dependsdef get_current_user(token: str): data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"]) return data@app.get("/profile")def profile(user=Depends(get_current_user)): return {"user": user}
```

## API Endpoints

## Real-World Use Case

### Used in:

- Social media apps

- E-commerce platforms

- SaaS applications

## Improvements (Next Level)

- Add refresh tokens

- Add role-based access

- Add email verification

- Add password reset

## Security Best Practices

- Hash passwords

- Use HTTPS

- Use strong secret key

- Set token expiration

- Validate inputs

## Common Mistakes

- Storing plain passwords

- Not verifying token

- Weak secret key

- No input validation

## Key Concepts to Remember

- Authentication verifies user

- JWT is token-based auth

- Passwords must be hashed

- Protected routes require token

## Interview Questions

### How authentication works?

User login → token generated → token verified on request.

### What is JWT?

Token used for authentication.

### Why hash passwords?

To secure user data.

## Interview Tip

### Explain:

- Flow (register → login → access)

- Security practices

- Real-world usage

## Mini Practice Task

### Add:

- Expiry time to token

- Logout functionality

## Chapter Summary

## Key Takeaways (recorded)

- Built authentication system
- Used JWT and hashing
- Created secure APIs

