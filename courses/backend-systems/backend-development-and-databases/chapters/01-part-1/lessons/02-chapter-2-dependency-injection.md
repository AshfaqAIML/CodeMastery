---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L02
title: "Dependency Injection"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 2
tags: "backend-development-and-databases"
original_slug: "chapter-2-dependency-injection"
---

**Summary.** 👉 This is where Dependency Injection (DI) comes in.
**Prerequisites.** None recorded.

---

# Dependency Injection

### (Depends(), Database Sessions, Clean Architecture in FastAPI)

## Introduction (Why This Matters in Backend)

### As backend applications grow, complexity increases:

- Multiple routes

- Database connections

- Authentication logic

- Shared services

### If everything is written inside route functions:

### ❌ Code becomes messy

### ❌ Hard to test

### ❌ Hard to scale

👉 This is where Dependency Injection (DI) comes in.

### 🔹 What is Dependency Injection?

### Dependency Injection means:

### 👉 Instead of creating objects inside a function,

### 👉 You provide (inject) them from outside

### 🔹 Real Backend Example:

### Without DI:

```py
def get_user(): db = Database() # tightly coupled ❌
```

### With DI:

```py
def get_user(db): return db.get_user()
```

### 👉 Benefits:

- Loose coupling

- Reusability

- Easier testing

- Cleaner architecture

### 👉 In FastAPI, DI is implemented using:

### 👉 Depends()

## Core Concepts

## What is Depends() in FastAPI?

### Depends() is used to:

### 👉 Inject dependencies into route functions

### Basic Example:

```sql
from fastapi import Depends, FastAPIapp = FastAPI()def get_message(): return "Hello"@app.get("/")def home(msg: str = Depends(get_message)): return {"message": msg}
```

### 🔹 What Happens Internally?

- FastAPI calls get_message()

- Injects result into home()

### 🔹 Key Idea:

### 👉 Function result becomes dependency

## Why Dependency Injection is Important

### Without DI:

```py
def route(): db = Database() user = db.get_user()
```

### Problems:

- Hardcoded dependency

- Hard to test

- Not reusable

### With DI:

```py
def route(db): return db.get_user()
```

### 👉 Benefits:

- Clean code

- Easy testing

- Flexible design

## Database Session Dependency (Very Important)

Database connection is one of the most common dependencies.

### Example (Basic DB Session):

```py
def get_db(): db = "DB Connection" try: yield db finally: print("Closing DB")
```

### Using in Route:

```sql
@app.get("/users")def get_users(db = Depends(get_db)): return {"db": db}
```

### 🔹 Important Concept: yield

- yield → returns value

- After request → cleanup runs

### 👉 Used for:

- Opening DB connection

- Closing DB connection

## Dependency Lifecycle (Advanced)

### Steps:

- Dependency function runs

- Value injected

- Route executes

- Cleanup runs (after yield)

### Flow:

### get_db() → yield db → route → cleanup

### Backend Insight:

- Prevents resource leaks

- Ensures proper cleanup

## Nested Dependencies

Dependencies can depend on other dependencies.

### Example:

```py
def get_db(): return "DB"def get_user(db = Depends(get_db)): return f"user from {db}"@app.get("/")def home(user = Depends(get_user)): return {"user": user}
```

### 👉 Dependency chain:

- home() → get_user() → get_db()

## Dependency for Authentication

### Example:

```sql
from fastapi import HTTPExceptiondef get_current_user(token: str): if token != "valid": raise HTTPException(status_code=401) return {"user": "Ali"}
```

### Usage:

### @app.get("/profile")def profile(user = Depends(get_current_user)): return user

### 👉 Used for:

- Authentication

- Authorization

## Class-Based Dependencies

### Example:

```py
class Service: def get_data(self): return "data"def get_service(): return Service()@app.get("/")def home(service: Service = Depends(get_service)): return service.get_data()
```

### 👉 Useful for:

- Service layer

- Business logic

## Dependency Injection vs Global Variables

### ❌ Bad (Global Variable):

### db = Database()

### ✅ Good (DI):

```py
def get_db(): return Database()
```

### 👉 DI is:

- Safer

- Scalable

- Testable

## Dependency Injection for Testing

### Example:

```py
def get_db(): return "real_db"
```

### In Test:

```py
def override_db(): return "mock_db"app.dependency_overrides[get_db] = override_db
```

### 👉 Now tests use mock DB

### Backend Benefit:

- No real DB calls

- Faster testing

- Controlled environment

## Real-World Examples

### Example 1: DB Dependency

```py
def get_db(): return "DB"
```

### Example 2: Service Layer

```py
class UserService: def get_user(self): return {"name": "Ali"}
```

### Example 3: Auth Dependency

```py
def auth(): return {"user": "Ali"}
```

### Example 4: Combined Dependency

```py
def get_data(db = Depends(get_db)): return f"data from {db}"
```

## Code Examples (Important Patterns)

### Pattern 1: Clean Route

### @app.get("/users")def get_users(db = Depends(get_db)): return db

### Pattern 2: Service Injection

```py
def get_service(): return Service()
```

### Pattern 3: Auth Injection

```py
def get_user(): return {"name": "Ali"}
```

### Pattern 4: Nested Dependencies

```py
def get_data(db = Depends(get_db)): return db
```

## Common Mistakes

### ❌ Creating DB inside route

### ❌ Not using yield for cleanup

### ❌ Overusing global variables

### ❌ Not understanding dependency chain

### ❌ Tight coupling

## Interview Questions with Answers

### Q1: What is dependency injection?

### Providing dependencies from outside instead of creating inside

### Q2: What is Depends()?

### FastAPI tool for injecting dependencies

### Q3: Why use DI?

- Clean code

- Reusability

- Testability

### Q4: What is yield in dependency?

### Used for setup + cleanup

### Q5: What is DB session dependency?

### Function that provides DB connection

### Q6: What are nested dependencies?

### Dependencies depending on other dependencies

### Q7: Why DI is better than global variables?

### More flexible and testable

### Q8: How to override dependency in testing?

### Using dependency_overrides

## Summary (Quick Revision)

- Dependency Injection = provide dependencies externally

- Depends() → inject dependency

- Use yield for cleanup

- Common dependencies:

- DB

- Auth

- Services

- Benefits:

- Clean code

- Reusable

- Testable

- Avoid:

- global variables

- tight coupling

### 👉 Master dependency injection =

### ✔ Clean backend architecture

### ✔ Scalable systems

### ✔ Strong interview performance 🚀

