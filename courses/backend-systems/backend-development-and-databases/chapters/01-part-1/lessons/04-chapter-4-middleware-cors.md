---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L04
title: "Middleware & CORS"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 4
tags: "backend-development-and-databases"
original_slug: "chapter-4-middleware-cors"
---

**Summary.** In real backend systems, every request does not go directly to your route.
**Prerequisites.** None recorded.

---

# Middleware & CORS

### (Logging Middleware, Request/Response Flow, Rate Limiting, CORS Handling)

## Introduction (Why This Matters in Backend)

In real backend systems, every request does not go directly to your route.

### 👉 Instead, it passes through multiple layers:

- Logging

- Authentication

- Validation

- Rate limiting

These layers are handled by middleware.

### 🔹 What is Middleware?

### Middleware is a function that:

### 👉 Runs before and after every request

### 🔹 Real Backend Flow:

### Client → Middleware → Route → Middleware → Response

### 🔹 Why Middleware is Important?

- Logging requests

- Handling authentication globally

- Managing errors

- Adding headers

- Rate limiting

### 🔹 What is CORS?

### CORS = Cross-Origin Resource Sharing

👉 It controls which frontend can access your backend.

### Example:

### Frontend (localhost:3000) → Backend (localhost:8000)

### 👉 Different origins → CORS required

### 👉 If you don’t understand middleware & CORS:

- APIs may fail in frontend

- Security issues may arise

### 👉 If you master this:

- You can build production-ready APIs

- You understand real backend flow

## Core Concepts

## Middleware in FastAPI

### Basic Middleware Example:

from fastapi import FastAPI, Requestapp = FastAPI()@app.middleware("http")async def log_requests(request: Request, call_next): print("Before request") response = await call_next(request) print("After request") return response

### 🔹 Explanation:

- request → incoming request

- call_next() → passes request to next layer

- Code before → runs before route

- Code after → runs after route

### 🔹 Flow:

### Request → Middleware → Route → Middleware → Response

## Request & Response Object

### Access Request Data:

@app.middleware("http")async def middleware(request: Request, call_next): print(request.url) response = await call_next(request) return response

### Modify Response:

### response.headers["X-Custom"] = "Value"

### Backend Use:

- Add headers

- Track requests

- Modify responses

## Logging Middleware (Very Important)

### Example:

```sql
import time@app.middleware("http")async def logger(request: Request, call_next): start = time.time() response = await call_next(request) duration = time.time() - start print(f"{request.method} {request.url} - {duration}") return response
```

### 🔹 What It Does:

- Logs request method

- Logs URL

- Logs execution time

### Backend Benefit:

- Monitor performance

- Debug issues

- Track usage

## Error Handling Middleware

### Example:

```sql
from fastapi.responses import JSONResponse@app.middleware("http")async def error_handler(request: Request, call_next): try: return await call_next(request) except Exception as e: return JSONResponse( status_code=500, content={"error": str(e)} )
```

### Backend Benefit:

- Prevent crashes

- Return proper error response

## Rate Limiting (Basic Concept)

### What is Rate Limiting?

### 👉 Restrict number of requests per user

### Example:

- Max 100 requests per minute

### Simple Implementation:

```sql
calls = 0@app.middleware("http")async def limit(request: Request, call_next): global calls if calls > 5: return JSONResponse( status_code=429, content={"error": "Too many requests"} ) calls += 1 return await call_next(request)
```

### Backend Insight:

- Prevent abuse

- Protect server

## CORS (Cross-Origin Resource Sharing)

### Problem:

### Frontend cannot access backend due to:

### 👉 Different origin

### Solution: Enable CORS

### Example:

from fastapi.middleware.cors import CORSMiddlewareapp.add_middleware( CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"],)

### 🔹 Parameters:

## Secure CORS Configuration (Important)

### ❌ Bad:

### allow_origins=["*"]

### ✅ Good:

```sql
allow_origins=["http://localhost:3000"]
```

### Backend Insight:

- Restrict origins in production

- Avoid security risks

## Middleware Execution Order

### Important Rule:

- Middleware runs in order of declaration

### Example:

### Middleware A → Middleware B → Route → B → A

### 👉 Like a stack

## Real-World Examples

### Example 1: Logging System

@app.middleware("http")async def logger(request: Request, call_next): print(request.url) return await call_next(request)

### Example 2: API Security

### if "Authorization" not in request.headers: return JSONResponse(status_code=401)

### Example 3: Performance Monitoring

### start = time.time()

### Example 4: CORS Setup

```sql
allow_origins=["http://frontend.com"]
```

## Code Examples (Important Patterns)

### Pattern 1: Logging Middleware

```sql
print(request.method, request.url)
```

### Pattern 2: Add Header

### response.headers["X-App"] = "FastAPI"

### Pattern 3: Block Request

### return JSONResponse(status_code=403)

### Pattern 4: Timing Middleware

### duration = time.time() - start

## Common Mistakes

### ❌ Not using middleware for common logic

### ❌ Logging inside every route

### ❌ Using open CORS in production

### ❌ Not handling errors globally

### ❌ Poor rate limiting implementation

## Interview Questions with Answers

### Q1: What is middleware?

### Function that runs before and after request

### Q2: Why middleware is used?

- Logging

- Auth

- Validation

### Q3: What is CORS?

### Cross-origin resource sharing

### Q4: Why CORS is needed?

### Allow frontend to access backend

### Q5: What is rate limiting?

### Restrict number of requests

### Q6: What is call_next?

### Pass request to next layer

### Q7: Can middleware modify response?

### Yes

### Q8: Middleware execution order?

### Top → bottom → reverse

## Summary (Quick Revision)

- Middleware runs before & after request

- Used for:

- Logging

- Auth

- Error handling

- CORS controls access

- Rate limiting protects server

- Always:

- restrict CORS

- log requests

- handle errors

### 👉 Master middleware =

### ✔ Production-ready backend

### ✔ Secure APIs

### ✔ Better system control 🚀

