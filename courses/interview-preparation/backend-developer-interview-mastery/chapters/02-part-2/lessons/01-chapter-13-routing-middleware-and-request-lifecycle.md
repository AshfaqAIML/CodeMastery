---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02-L01
title: "Routing, Middleware, and Request Lifecycle"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "backend-developer-interview-mastery"
original_slug: "chapter-13-routing-middleware-and-request-lifecycle"
---

**Summary.** In backend development, every request follows a structured path from the client to the server and back. Understanding this flow is critical for: Debugging issues Designing scalable systems Performing well in interviews This chapter explains: Routing…
**Prerequisites.** None recorded.

---

# Routing, Middleware, and Request Lifecycle

## Introduction

In backend development, every request follows a structured path from the client to the server and back.

Understanding this flow is critical for:

Debugging issues

Designing scalable systems

Performing well in interviews

This chapter explains:

Routing

Middleware

Request lifecycle

These are core concepts in all backend frameworks.

## Part 1: Routing

## Definition

Routing is the process of mapping a URL (endpoint) to a specific function in the backend.

### It tells the backend:

- Which function to run

- What logic to execute

## Simple Explanation

### When a user hits a URL:

- /users → fetch users

- /login → login user

Routing connects these URLs to backend functions.

## Basic Example (FastAPI)

```text
from fastapi import FastAPIapp = FastAPI()@app.get("/users")def get_users(): return {"message": "List of users"}
```

## Types of Routes

### Static Routes

Fixed URL paths.

### Example:

- /home

- /about

### Dynamic Routes (Path Parameters)

Used when part of URL changes.

```text
@app.get("/users/{user_id}")def get_user(user_id: int): return {"user_id": user_id}
```

### Query Parameters

Used to filter or modify results.

### Example:

- /users?page=1

```text
@app.get("/users")def get_users(page: int): return {"page": page}
```

## Route Organization

In real projects, routes are separated into files.

### Example:

### routers/ ├── users.py ├── products.py └── orders.py

### Example Router File

from fastapi import APIRouterrouter = APIRouter()@router.get("/users")def get_users(): return []

### Include Router in Main App

### from routers import usersapp.include_router(users.router)

## Best Practices for Routing

- Use clear and meaningful endpoints

- Use plural nouns (/users, /products)

- Avoid verbs in URLs

- Group related routes together

## Part 2: Middleware

## Definition

Middleware is a function that runs before or after a request is processed.

It acts as a layer between client and backend logic.

## Simple Explanation

### Middleware is like a checkpoint:

- Request enters

- Middleware processes it

- Request goes to main logic

- Response passes through middleware again

## Common Uses of Middleware

- Authentication

- Logging

- Error handling

- Rate limiting

- Request modification

## Example Middleware (FastAPI)

from fastapi import Request@app.middleware("http")async def log_requests(request: Request, call_next): print("Request received") response = await call_next(request) print("Response sent") return response

## Flow of Middleware

Client Request ↓Middleware (Before) ↓Route Handler ↓Middleware (After) ↓Response to Client

## Real-World Example

### Logging Middleware

- Logs every request

- Useful for debugging

### Authentication Middleware

- Checks if user is logged in

- Blocks unauthorized access

## Multiple Middleware Layers

### Requests can pass through multiple middleware:

- Logging

- Authentication

- Error handling

Each layer adds functionality.

## Common Mistakes

- Putting too much logic in middleware

- Not handling async properly

- Forgetting to return response

## Part 3: Request Lifecycle

## Definition

Request lifecycle is the complete journey of a request from client to server and back.

## Step-by-Step Lifecycle

### Step 1: Client Sends Request

### Example:

- Browser sends GET request

### Step 2: Request Reaches Server

Server receives request through framework.

### Step 3: Middleware Executes (Before)

- Logging

- Authentication

- Validation

### Step 4: Routing

Framework finds matching route.

### Step 5: Controller Function Executes

- Business logic runs

- Data processed

### Step 6: Database Interaction

- Fetch or update data

### Step 7: Response Created

- JSON response

- Status code

### Step 8: Middleware Executes (After)

- Logging

- Response modification

### Step 9: Response Sent to Client

Client receives and displays result.

## Full Lifecycle Diagram

[ Client ] ↓[ Middleware (Before) ] ↓[ Router ] ↓[ Controller ] ↓[ Database ] ↑[ Controller ] ↑[ Middleware (After) ] ↑[ Response ] ↑[ Client ]

## Real-World Example: Login API

### Flow

- User sends login request

- Middleware checks request

- Route /login is matched

- Controller processes login

- Database verifies user

- Response created

- Middleware logs response

- Client receives result

## Importance of Understanding Lifecycle

- Helps debugging

- Improves system design

- Essential for interviews

- Helps optimize performance

## Advanced Concepts

### Dependency Injection (Basic Idea)

Framework injects dependencies automatically.

### Example:

- Database connection

- User authentication

### Async Handling

### FastAPI supports async:

```text
@app.get("/")async def home(): return {"message": "Hello"}
```

### Background Tasks

### Run tasks after response:

- Sending emails

- Logging

## Common Mistakes

- Not understanding request flow

- Mixing middleware and business logic

- Ignoring async behavior

- Poor route design

## Key Concepts to Remember

- Routing maps URLs to functions

- Middleware processes requests before and after

- Request lifecycle defines full flow

- Understanding flow is critical for backend

## Interview Questions and Answers

### What is routing?

Routing maps URLs to backend functions.

### What is middleware?

Middleware is a function that processes requests before or after execution.

### What is request lifecycle?

It is the full journey of a request from client to server and back.

### Why is middleware used?

For logging, authentication, and request handling.

### What happens when a request hits the server?

- Middleware runs

- Route is matched

- Controller executes

- Response is returned

## Interview Tip

### Always explain in steps:

- Request

- Middleware

- Routing

- Processing

- Response

This shows deep understanding.

## Mini Practice Task

### Think:

### What happens when user visits /products/10?

### Expected thinking:

- Request sent

- Route matched

- Middleware runs

- Data fetched

- Response returned

## Chapter Summary

## Key Takeaways (recorded)

- Routing connects URLs to logic
- Middleware processes requests
- Request lifecycle defines full flow
- These are core backend concepts

