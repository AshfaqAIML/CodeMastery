---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH02-L01
title: "Redis"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH02
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "backend-development-and-databases"
original_slug: "chapter-13-redis"
---

**Summary.** In real backend systems, speed is everything.
**Prerequisites.** None recorded.

---

# Redis

### (Caching, Data Structures, Performance Optimization, Real-World Use Cases)

## Introduction (Why This Matters in Backend)

In real backend systems, speed is everything.

### 🔹 Problem:

### Database queries can be:

- Slow

- Expensive

- Repeated

### 🔹 Example:

### User opens homepage:

- Backend fetches same data again and again

- Database gets overloaded

### 👉 Solution:

### 👉 Caching using Redis

### 🔹 What is Redis?

### Redis is an in-memory data store:

- Extremely fast

- Key-value based

- Used for caching, sessions, queues

### 🔹 Why Redis is Fast?

- Stores data in RAM (not disk)

- No complex joins

- Optimized for speed

### 👉 If you master Redis:

- You can build high-performance systems

- You reduce database load

- You pass system design interviews

## Core Concepts

## What is Caching?

### Caching means:

### 👉 Storing frequently used data for quick access

### 🔹 Without Cache:

### Client → Backend → Database → Response

### 🔹 With Cache:

### Client → Backend → Redis → Response ↓ (if miss) Database

### 👉 First request → DB

### 👉 Next requests → Redis

## Redis Basics

### 🔹 Key-Value Store

### key → value

### Example:

```sql
"user:1" → {"name": "Ali"}
```

### 🔹 Install Redis Client:

### pip install redis

### 🔹 Connect to Redis:

```sql
import redisr = redis.Redis(host="localhost", port=6379, db=0)
```

## Basic Operations

### 🔹 Set Value:

### r.set("name", "Ali")

### 🔹 Get Value:

### r.get("name")

### 🔹 Delete Key:

### r.delete("name")

### 🔹 Check Exists:

### r.exists("name")

## Expiration (TTL) — Very Important

### 🔹 What is TTL?

### Time-To-Live:

### 👉 Key expires automatically

### Example:

### r.setex("user:1", 60, "Ali")

### 👉 Expires in 60 seconds

### Backend Insight:

- Prevent stale data

- Automatically clears cache

## Redis Data Structures

Redis supports multiple data types.

### 🔹 1. String

### r.set("key", "value")

### 🔹 2. List

### r.lpush("tasks", "task1")

### 🔹 3. Set

### r.sadd("users", "Ali")

### 🔹 4. Hash (Very Important)

### r.hset("user:1", "name", "Ali")

### Backend Insight:

- Hash used for objects

- Lists used for queues

## Caching Pattern (Very Important)

### Example:

```py
def get_user(user_id): cached = r.get(f"user:{user_id}") if cached: return cached data = get_from_db(user_id) r.setex(f"user:{user_id}", 60, data) return data
```

### 🔹 Flow:

- Check Redis

- If exists → return

- Else → fetch DB

- Store in Redis

## Cache Invalidation (Important)

### 🔹 Problem:

### Data changes in DB but cache still old

### 🔹 Solution:

```sql
r.delete(f"user:{user_id}")
```

### Backend Insight:

- Always update or delete cache

## Redis for Sessions

### Example:

### r.setex("session:123", 3600, "user_id")

### Backend Use:

- Store login sessions

- Token storage

## Redis for Rate Limiting

### Example:

### count = r.incr("user:1")if count > 5: return "Too many requests"

### Backend Insight:

- Prevent abuse

- Used in APIs

## Redis as Message Queue

### Example:

### r.lpush("queue", "task")

### Backend Use:

- Background jobs

- Task processing

## When to Use Redis

### Use Redis For:

- Caching

- Sessions

- Rate limiting

- Queues

### Avoid Redis For:

- Permanent storage

- Large complex queries

## Real-World Examples

### Example 1: Cache User Data

### r.setex("user:1", 60, "Ali")

### Example 2: Session Storage

### r.set("session:1", "user_id")

### Example 3: Rate Limiting

### r.incr("user:1")

### Example 4: Queue

### r.lpush("tasks", "email")

## Code Examples (Important Patterns)

### Pattern 1: Cache

### r.setex(key, 60, value)

### Pattern 2: Get Cache

### r.get(key)

### Pattern 3: Delete Cache

### r.delete(key)

### Pattern 4: Increment

### r.incr(key)

## Common Mistakes

### ❌ Not setting TTL

### ❌ Storing large data

### ❌ Not invalidating cache

### ❌ Using Redis as primary DB

### ❌ Ignoring memory limits

## Interview Questions with Answers

### Q1: What is Redis?

### In-memory key-value store

### Q2: Why Redis is fast?

### Stored in RAM

### Q3: What is caching?

### Store frequent data

### Q4: What is TTL?

### Expiration time

### Q5: What is cache invalidation?

### Removing outdated data

### Q6: Redis use cases?

- Cache

- Sessions

- Rate limiting

### Q7: What is Redis data structure?

### String, list, set, hash

### Q8: Redis vs DB?

### Redis → fast, temporary

### DB → permanent

## Summary (Quick Revision)

- Redis = in-memory datastore

- Used for:

- caching

- sessions

- rate limiting

- Key features:

- fast

- TTL

- data structures

- Always:

- set expiration

- invalidate cache

### 👉 Master Redis =

### ✔ High-performance backend

### ✔ Scalable systems

### ✔ Strong interview advantage 🚀

## 🔹 PART 4: Backend Projects

