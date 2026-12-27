---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L03
title: "Authentication & Security"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "backend-development-and-databases"
original_slug: "chapter-3-authentication-security"
---

**Summary.** from passlib.context import CryptContextpwd_context = CryptContext(schemes=["bcrypt"])def hash_password(password: str): return pwd_context.hash(password)def verify_password(password: str, hashed: str): return pwd_context.verify(password, hashed)
**Prerequisites.** None recorded.

---

# Authentication & Security

### (JWT, Password Hashing, OAuth Basics)

## Introduction (Why This Matters in Backend)

### Every real backend system must answer one critical question:

### 👉 Who is the user and are they allowed to access this resource?

### This is handled by:

- Authentication → Who are you?

- Authorization → What can you do?

### 🔹 Real-World Examples:

- Login to Instagram → authentication

- Access admin panel → authorization

- Online banking → strict security

### 🔹 What Happens Without Security?

### ❌ Anyone can access private data

### ❌ Passwords can be stolen

### ❌ System can be hacked

### 👉 Backend developer responsibility:

- Secure user data

- Prevent unauthorized access

- Protect APIs

### 👉 If you master this:

- You can build secure backend systems

- You pass backend interviews easily

- You understand real-world architecture

## Core Concepts

## Authentication vs Authorization

### 🔹 Authentication

### Verifies identity:

### 👉 "Are you really this user?"

### Example:

- Username + password

### 🔹 Authorization

### Checks permissions:

### 👉 "What are you allowed to do?"

### Example:

- Admin vs normal user

### 🔹 Flow:

### Login → Authentication → Authorization → Access granted

## Password Hashing (Very Important)

### 🔹 Why Not Store Passwords Directly?

### ❌ Storing plain passwords is dangerous

### 👉 If database is hacked → all passwords exposed

### 🔹 Solution: Hashing

### Hashing converts password into:

### 👉 Irreversible string

### Example:

### password = "123456"hashed = "abc$xyz..."

### 👉 Cannot convert back to original password

## Hashing with bcrypt

### Install:

### pip install passlib[bcrypt]

### Example:

from passlib.context import CryptContextpwd_context = CryptContext(schemes=["bcrypt"])def hash_password(password: str): return pwd_context.hash(password)def verify_password(password: str, hashed: str): return pwd_context.verify(password, hashed)

### 🔹 Flow:

- User registers → password hashed

- User logs in → password verified

### 👉 Backend Rule:

### ✔ Never store plain password

## JWT (JSON Web Token)

### 🔹 What is JWT?

JWT is a token used for authentication.

### 👉 Instead of sending username/password every time:

### 👉 Server gives a token

### 🔹 Structure of JWT:

### HEADER.PAYLOAD.SIGNATURE

### Example:

### eyJhbGci...eyJ1c2Vy...signature

### 🔹 How JWT Works:

- User logs in

- Server verifies credentials

- Server returns JWT token

- Client stores token

- Client sends token in every request

### 🔹 Example Header:

### Authorization: Bearer <token>

## JWT Implementation in FastAPI

### Install:

### pip install python-jose

### Create Token:

from jose import jwtSECRET_KEY = "secret"ALGORITHM = "HS256"def create_token(data: dict): return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

### Verify Token:

```py
def verify_token(token: str): return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
```

## Protecting Routes (Authentication Dependency)

### Example:

from fastapi import Depends, HTTPExceptiondef get_current_user(token: str): try: payload = verify_token(token) return payload except: raise HTTPException(status_code=401)

### Use in Route:

### @app.get("/profile")def profile(user = Depends(get_current_user)): return user

### 👉 Only authenticated users can access

## OAuth Basics (High-Level)

### 🔹 What is OAuth?

### OAuth allows:

### 👉 Login using third-party services

### Examples:

- Login with Google

- Login with Facebook

### 🔹 Flow:

- User clicks "Login with Google"

- Redirect to Google

- User logs in

- Google returns token

- Backend verifies token

### 🔹 Why Use OAuth?

- No need to store passwords

- More secure

- Better user experience

## Authentication Flow (Complete)

### Step-by-Step:

- User registers → password hashed

- User logs in → password verified

- Server creates JWT

- Client stores token

- Client sends token in requests

- Backend verifies token

## Security Best Practices

### 🔹 Always Hash Passwords

### 🔹 Use HTTPS

### 🔹 Use JWT expiration

### 🔹 Validate all inputs

### 🔹 Avoid exposing sensitive data

### 🔹 Example (Token Expiry):

### jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

### (Add expiry in real systems)

## Real-World Examples

### Example 1: Registration

```py
def register(password: str): return hash_password(password)
```

### Example 2: Login

```py
def login(password, hashed): return verify_password(password, hashed)
```

### Example 3: Token Creation

```sql
token = create_token({"user_id": 1})
```

### Example 4: Protected Route

```sql
@app.get("/dashboard")def dashboard(user = Depends(get_current_user)): return {"message": "Welcome"}
```

## Code Examples (Important Patterns)

### Pattern 1: Hash Password

### hashed = hash_password("123")

### Pattern 2: Verify Password

### verify_password("123", hashed)

### Pattern 3: Token-Based Auth

```sql
token = create_token({"user": "Ali"})
```

### Pattern 4: Secure Endpoint

### @app.get("/secure")def secure(user = Depends(get_current_user)): return user

## Common Mistakes

### ❌ Storing plain passwords

### ❌ Not verifying tokens

### ❌ Not using HTTPS

### ❌ Long-lived tokens without expiry

### ❌ Exposing sensitive data

## Interview Questions with Answers

### Q1: What is authentication?

### Verifying user identity

### Q2: What is authorization?

### Checking permissions

### Q3: What is JWT?

### Token used for authentication

### Q4: Why hash passwords?

### To protect user data

### Q5: What is bcrypt?

### Password hashing algorithm

### Q6: What is OAuth?

### Third-party authentication system

### Q7: How JWT works?

### Login → token → verify

### Q8: Where token is sent?

### Authorization header

## Summary (Quick Revision)

- Authentication → identity

- Authorization → permissions

- Always hash passwords

- JWT → token-based authentication

- OAuth → third-party login

- Secure APIs using:

- tokens

- validation

- HTTPS

### 👉 Master authentication =

### ✔ Secure backend systems

### ✔ Production-ready APIs

### ✔ Strong interview performance 🚀

