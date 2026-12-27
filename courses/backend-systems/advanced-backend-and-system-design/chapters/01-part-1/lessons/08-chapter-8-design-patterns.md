---
lesson_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01-L08
title: "Design Patterns"
chapter_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01
course_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 8
tags: "advanced-backend-and-system-design"
original_slug: "chapter-8-design-patterns"
---

**Summary.** Design Patterns
**Prerequisites.** None recorded.

---

# Design Patterns

### (Repository Pattern, Service Layer, Clean Architecture, Dependency Management)

## Introduction (Why This Matters in Backend)

### As backend applications grow, code becomes:

- Complex

- Hard to maintain

- Difficult to test

### 🔹 Problem:

### All logic in one place:

### @app.get("/users")def get_users(): # DB logic # business logic # response logic

### ❌ Messy

### ❌ Not scalable

### ❌ Hard to test

### 👉 Solution:

### 👉 Design Patterns

### 🔹 What are Design Patterns?

### Reusable solutions for common backend problems

### 👉 Benefits:

- Clean code

- Scalable architecture

- Easy testing

### 👉 If you master this:

- You write production-level code

- You impress interviewers

- You build maintainable systems

## Core Concepts

## Separation of Concerns (Foundation)

### 🔹 Principle:

### Each part of code should have one responsibility

### Example:

- Route → handle request

- Service → business logic

- Repository → database

### Backend Insight:

- Clean separation = scalable system

## Repository Pattern (Very Important)

### 🔹 What is Repository?

### Repository handles:

### 👉 All database operations

### Example:

```py
class UserRepository: def get_user(self, db, user_id): return db.query(User).get(user_id)
```

### 🔹 Why Use Repository?

- Avoid DB logic in routes

- Reusable queries

- Easy testing

### Usage:

### repo = UserRepository()user = repo.get_user(db, 1)

## Service Layer Pattern

### 🔹 What is Service Layer?

### Handles:

### 👉 Business logic

### Example:

```py
class UserService: def get_user_profile(self, db, user_id): user = repo.get_user(db, user_id) return {"name": user.name}
```

### 🔹 Why Use It?

- Keeps logic separate

- Reusable

- Testable

## Route Layer (API Layer)

### 🔹 Role:

- Receive request

- Call service

- Return response

### Example:

```text
@app.get("/users/{id}")def get_user(id: int, db=Depends(get_db)): return service.get_user_profile(db, id)
```

### Backend Insight:

- Routes should be thin

## Clean Architecture (Very Important)

### 🔹 Layers:

### Routes → Services → Repository → Database

### 🔹 Flow:

### Request → Route → Service → Repository → DB

### 🔹 Benefits:

- Scalable

- Maintainable

- Testable

## Dependency Injection in Design

### Example:

```py
def get_user(service: UserService = Depends()): return service.get_user()
```

### 🔹 Why?

- Loose coupling

- Easier testing

## DTO (Data Transfer Object)

### 🔹 What is DTO?

### Object used to transfer data

### Example:

```py
class UserDTO: name: str
```

### Backend Insight:

- Used for API responses

## Repository vs Service (Important Difference)

### Backend Insight:

- Never mix both

## Testing with Design Patterns

### Example:

### mock_repo = Mock()service = UserService(mock_repo)

### Backend Benefit:

- Easy unit testing

## Real Project Structure

### app/├── api/├── services/├── repositories/├── models/├── schemas/

## Real-World Examples

### Example 1: Repository

### repo.get_user()

### Example 2: Service

### service.process_user()

### Example 3: Route

### @app.get()

### Example 4: Clean Flow

### Route → Service → Repo → DB

## Code Examples (Important Patterns)

### Pattern 1: Repository

```py
class Repo:
```

### Pattern 2: Service

```py
class Service:
```

### Pattern 3: Route

### @app.get()

### Pattern 4: Dependency

### Depends()

## Common Mistakes

### ❌ Writing all logic in routes

### ❌ Mixing DB and business logic

### ❌ No structure

### ❌ Tight coupling

### ❌ Hardcoding dependencies

## Interview Questions with Answers

### Q1: What is repository pattern?

### Handles DB logic

### Q2: What is service layer?

### Business logic layer

### Q3: What is clean architecture?

### Layered design

### Q4: Why separation of concerns?

### Better maintainability

### Q5: What is dependency injection?

### Inject dependencies

### Q6: Repository vs service?

### DB vs logic

### Q7: Why use patterns?

### Clean code

### Q8: How to structure backend?

### Layered architecture

## Summary (Quick Revision)

- Use layers:

- Route

- Service

- Repository

- Benefits:

- clean code

- scalable

- testable

- Avoid:

- mixing logic

- tight coupling

### 👉 Master design patterns =

### ✔ Production-level backend

### ✔ Clean architecture

### ✔ Strong interview performance 🚀

