---
lesson_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01-L09
title: "Real System Designs"
chapter_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01
course_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 9
tags: "advanced-backend-and-system-design"
original_slug: "chapter-9-real-system-designs"
---

**Summary.** System design interviews don’t test theory alone.
**Prerequisites.** None recorded.

---

# Real System Designs

### (URL Shortener, Rate Limiter, File Upload System)

## Introduction (Why This Matters in Backend)

System design interviews don’t test theory alone.

👉 They test your ability to design real systems.

### 🔹 Common Interview Questions:

- Design a URL shortener (like Bitly)

- Design a rate limiter

- Design file upload system

### 👉 You must:

- Break problem into components

- Design scalable architecture

- Explain trade-offs

### 👉 If you master this:

- You crack system design interviews

- You think like a senior backend engineer

## System Design Approach (Very Important)

### 🔹 Step-by-Step Approach:

### Requirements

- What system should do?

### Scale

- Users?

- Requests per second?

### Components

- API

- Database

- Cache

### High-Level Design

### Client → API → DB → Response

### Optimization

- Cache

- Load balancing

- Scaling

### 👉 Always follow this structure in interviews

## 🧩 System 1: URL Shortener

## URL Shortener Design

### 🔹 Requirements:

- Convert long URL → short URL

- Redirect short URL → original

### 🔹 Example:

```text
long: https://example.com/abc short: bit.ly/xyz
```

## High-Level Design

### User → API → DB → Short URL

## Components

### 🔹 API Server:

- Generate short code

- Handle redirect

### 🔹 Database:

### short_code → original_url

### 🔹 Cache (Redis):

- Store popular URLs

## Code Generation Strategy

### Options:

- Random string

- Hash function

- Auto-increment ID

### Example:

```text
import randomimport stringdef generate_code(): return ''.join(random.choices(string.ascii_letters, k=6))
```

## Optimization

- Use cache for fast redirect

- Use DB indexing

- Use load balancer

## Challenges

- Collision (same code)

- Scalability

- High read traffic

## 🧩 System 2: Rate Limiter

## Rate Limiter Design

### 🔹 Purpose:

### Limit number of requests

### Example:

### Max 5 requests per minute per user

## High-Level Design

### User → API → Rate Limiter → Backend

## Approaches

### 🔹 1. Fixed Window

### Count requests per minute

### 🔹 2. Sliding Window (Better)

### More accurate

### 🔹 3. Token Bucket (Advanced)

- Tokens added over time

- Requests consume tokens

## Redis Implementation

### count = r.incr("user:1")if count > 5: return "Too many requests"

### Add Expiry:

### r.expire("user:1", 60)

## Challenges

- Distributed systems

- Accuracy

- Performance

## 🧩 System 3: File Upload System

## File Upload Design

### 🔹 Requirements:

- Upload files

- Store files

- Retrieve files

## High-Level Design

### User → API → Storage (S3)

## Components

### 🔹 API Server:

- Receive file

- Validate

### 🔹 Storage:

- S3 or cloud storage

### 🔹 Database:

### Store metadata

### file_id → file_url

## Upload Flow

- User uploads file

- Backend stores in S3

- Save URL in DB

- Return URL

## Optimization

- Use CDN

- Chunk upload (large files)

- Validate file size

## Challenges

- Large file handling

- Security

- Storage cost

## Real-World Patterns

### Pattern 1: Cache

### Redis for fast access

### Pattern 2: Load Balancer

### Distribute traffic

### Pattern 3: Sharding

### Split data

### Pattern 4: CDN

### Serve files faster

## Common Mistakes

### ❌ Not defining requirements

### ❌ Ignoring scalability

### ❌ No caching

### ❌ Poor database design

### ❌ No optimization

## Interview Questions with Answers

### Q1: How to design URL shortener?

- Generate short code

- Store mapping

### Q2: What is rate limiter?

### Limit requests

### Q3: How to implement rate limiter?

### Redis counter

### Q4: How to store files?

### Use S3

### Q5: How to scale system?

### Load balancing

### Q6: What is cache role?

### Improve speed

### Q7: What is CDN?

### Content delivery network

### Q8: How to handle large files?

### Chunk upload

## Summary (Quick Revision)

- Always follow design steps:

- requirements

- design

- optimize

- URL shortener:

- mapping

- caching

- Rate limiter:

- Redis

- request control

- File upload:

- S3

- metadata

### 👉 Master system design problems =

### ✔ Crack interviews

### ✔ Think like senior engineer

### ✔ Build real-world systems 🚀

### 👉 Next: PART 4 — DSA for Backend (Arrays, Hashing, Trees, DP)

## 🔹 PART 4: DSA for Backend

