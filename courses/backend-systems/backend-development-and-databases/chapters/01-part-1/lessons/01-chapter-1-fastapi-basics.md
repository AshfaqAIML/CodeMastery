---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L01
title: "FastAPI Basics"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "backend-development-and-databases"
original_slug: "chapter-1-fastapi-basics"
---

**Summary.** Backend development is fundamentally about handling requests and returning responses. Every modern application—whether it’s a web app, mobile app, or microservice—relies on APIs.
**Prerequisites.** None recorded.

---

# FastAPI Basics

### (Routing, Request/Response Models, Validation)

## Introduction (Why This Matters in Backend)

Backend development is fundamentally about handling requests and returning responses. Every modern application—whether it’s a web app, mobile app, or microservice—relies on APIs.

### 🔹 What Actually Happens in Backend?

### When a user performs an action (e.g., login):

- Frontend sends a request → /login

- Backend receives request

- Backend validates data

- Backend processes logic (DB, auth, etc.)

- Backend returns response

### 🔹 Why FastAPI?

### FastAPI is designed for modern backend systems:

- Built on ASGI (Asynchronous Server Gateway Interface)

- Supports async programming (high performance)

- Uses type hints + Pydantic for validation

- Automatically generates interactive API docs

### 🔹 Performance Insight

### FastAPI is one of the fastest Python frameworks because:

- Uses async I/O

- Built on Starlette + Uvicorn

- Minimizes overhead

### 👉 Comparable to Node.js and Go for I/O-heavy tasks

### 🔹 Real Industry Use

### FastAPI is used for:

- Microservices

- Machine learning APIs

- Real-time systems

- High-performance APIs

### 👉 Mastering FastAPI means:

- You can build production-grade backend systems

- You understand modern backend architecture

- You are job-ready

## Core Concepts

## What is an API? (Deep Understanding)

### API = Application Programming Interface

### It acts as a contract between:

- Client (frontend, mobile app)

- Server (backend)

### 🔹 Request-Response Cycle

### Client → HTTP Request → Backend → HTTP Response → Client

### 🔹 HTTP Methods (Very Important)

### 🔹 Example:

### GET /users → Fetch users POST /users → Create user

### 🔹 Backend Insight:

- APIs must be predictable

- APIs must be consistent

- APIs must follow standards (REST)

## Installing FastAPI (Proper Setup)

### Install Required Packages:

### pip install fastapi uvicorn

### Why Uvicorn?

- ASGI server

- Runs FastAPI app

- Handles requests

### Run Server:

### uvicorn main:app --reload

### Flags Explained:

- main → file name

- app → FastAPI instance

- --reload → auto-restart on changes

### Production Note:

### 👉 In production, use:

- Gunicorn + Uvicorn workers

## Creating First FastAPI App (Deep Breakdown)

```sql
from fastapi import FastAPIapp = FastAPI()@app.get("/")def home(): return {"message": "Hello World"}
```

### 🔹 Breakdown:

- FastAPI() → creates application instance

- @app.get("/") → defines route

- home() → request handler

### 🔹 Response Behavior:

- Python dict → automatically converted to JSON

### 🔹 Async Version:

```sql
@app.get("/")async def home(): return {"message": "Hello World"}
```

### 👉 Use async when:

- Calling DB

- Calling APIs

- Performing I/O

## Routing (Deep Understanding)

Routing maps URL → function.

### 🔹 GET Route

### @app.get("/users")def get_users(): return ["Ali", "Sara"]

### 🔹 POST Route

```sql
@app.post("/users")def create_user(): return {"status": "created"}
```

### 🔹 Path Parameters

```sql
@app.get("/users/{user_id}")def get_user(user_id: int): return {"id": user_id}
```

### Important:

- user_id: int → automatic validation

- If wrong type → FastAPI returns error

### 🔹 Query Parameters

```sql
@app.get("/search")def search(q: str, limit: int = 10): return {"query": q, "limit": limit}
```

### 🔹 Multiple Parameters

```sql
@app.get("/items/{id}")def get_item(id: int, sort: str = "asc"): return {"id": id, "sort": sort}
```

### 🔹 Backend Insight:

- Path params → identify resource

- Query params → filter/search

## Request Body (Deep Understanding)

Request body contains data sent by client.

### 🔹 Using Pydantic Model

### from pydantic import BaseModelclass User(BaseModel): name: str age: int

### 🔹 Endpoint

### @app.post("/users")def create_user(user: User): return user

### 🔹 What Happens Internally?

- JSON → parsed

- Validated by Pydantic

- Converted to Python object

### 🔹 Invalid Input Example:

```sql
{ "name": "Ali", "age": "twenty"}
```

### 👉 FastAPI automatically returns:

- 422 error

- Validation message

### 🔹 Backend Insight:

- Always validate input

- Never trust client data

## Response Models (Deep Understanding)

Response models define output schema.

### Example:

```sql
@app.get("/user", response_model=User)def get_user(): return {"name": "Ali", "age": 25}
```

### 🔹 Why Important?

- Ensures correct output

- Filters unwanted fields

- Improves API consistency

### 🔹 Example (Filtering):

```sql
@app.get("/user", response_model=User)def get_user(): return {"name": "Ali", "age": 25, "password": "123"}
```

### 👉 Output:

```sql
{ "name": "Ali", "age": 25}
```

### 🔹 Backend Insight:

- Never expose sensitive data

- Always use response models

## Validation (Advanced)

### Using Field Constraints:

### from pydantic import Fieldclass User(BaseModel): age: int = Field(gt=0, lt=120)

### Other Validations:

### name: str = Field(min_length=3, max_length=50)

### Custom Validation:

from pydantic import validatorclass User(BaseModel): name: str @validator("name") def validate_name(cls, v): if not v.isalpha(): raise ValueError("Invalid name") return v

### Backend Insight:

- Prevent invalid data early

- Reduce bugs

## Automatic Documentation (Deep Use)

### URLs:

- /docs → Swagger UI

- /redoc → Alternative docs

### Features:

- Test API directly

- View schema

- Try requests

### Backend Benefit:

- Saves development time

- No need to manually document APIs

## Status Codes (Best Practices)

### Example:

```sql
from fastapi import status@app.post("/users", status_code=status.HTTP_201_CREATED)def create_user(): return {"status": "created"}
```

### Common Codes:

### Backend Insight:

- Always return correct status code

- Helps frontend understand response

## Real-World Examples

### Example 1: User API

```sql
@app.get("/users")def get_users(): return [{"id": 1, "name": "Ali"}]
```

### Example 2: Create User

```sql
@app.post("/users")def create_user(user: User): return {"message": "User created", "data": user}
```

### Example 3: Search API

```sql
@app.get("/search")def search(q: str, page: int = 1): return {"query": q, "page": page}
```

### Example 4: Product Validation

```py
class Product(BaseModel): price: float = Field(gt=0)
```

## Code Examples (Important Patterns)

### Pattern 1: Clean Route

### @app.get("/items")def get_items(): return []

### Pattern 2: Validation Layer

```py
class Item(BaseModel): name: str
```

### Pattern 3: Standard Response Format

```sql
return { "status": "success", "data": item}
```

### Pattern 4: Error Handling

```sql
from fastapi import HTTPException@app.get("/items/{id}")def get_item(id: int): if id < 0: raise HTTPException(status_code=400, detail="Invalid ID")
```

## Common Mistakes

### ❌ Not using Pydantic models

### ❌ Trusting client input

### ❌ Mixing business logic in routes

### ❌ Ignoring validation

### ❌ Not using async where needed

### ❌ Returning inconsistent responses

## Interview Questions with Answers

### Q1: What is FastAPI?

### Modern Python framework for building APIs

### Q2: Why FastAPI is fast?

### Uses async + ASGI

### Q3: What is routing?

### Mapping URL → function

### Q4: What is Pydantic?

### Data validation library

### Q5: What is request model?

### Defines input schema

### Q6: What is response model?

### Defines output schema

### Q7: Path vs Query parameters?

- Path → part of URL

- Query → filters

### Q8: Why validation is important?

### Prevents invalid data

## Summary (Quick Revision)

- FastAPI → high-performance API framework

- API = request → response

- Routing:

- GET

- POST

- Parameters:

- Path

- Query

- Body

- Pydantic → validation

- Response model → safe output

- Status codes → correct communication

### 👉 Master this chapter =

### ✔ Build real APIs

### ✔ Understand backend deeply

### ✔ Become job-ready 🚀

