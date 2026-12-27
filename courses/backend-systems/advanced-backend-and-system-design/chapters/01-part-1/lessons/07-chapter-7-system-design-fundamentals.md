---
lesson_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01-L07
title: "System Design Fundamentals"
chapter_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01
course_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 7
tags: "advanced-backend-and-system-design"
original_slug: "chapter-7-system-design-fundamentals"
---

**Summary.** At junior level, you write code.
**Prerequisites.** None recorded.

---

# System Design Fundamentals

### (Scalability, CAP Theorem, Latency, Throughput, High-Level Design)

## Introduction (Why This Matters in Backend)

At junior level, you write code.

At mid/senior level, you design systems.

### 🔹 What is System Design?

### System design means:

### 👉 Designing how a backend system works at scale

### 🔹 Real Interview Question:

### 👉 “Design a URL Shortener”

### 👉 “Design Instagram Backend”

### 🔹 Why This Matters?

- Backend interviews heavily focus on this

- Required for high-paying roles

- Needed for real-world systems

### 👉 If you master this:

- You can design scalable systems

- You can crack system design interviews

- You think like a backend engineer

## Core Concepts

## What is Scalability?

### 🔹 Definition:

### Scalability = ability to handle more load

### 🔹 Types:

### Vertical Scaling

### 👉 Increase server power

### Example:

- More RAM

- Better CPU

### Horizontal Scaling

### 👉 Add more servers

### Example:

### User → Server1 → Server2 → Server3

### 🔹 Backend Insight:

- Modern systems use horizontal scaling

## Load Balancing

### 🔹 What is Load Balancer?

### Distributes requests across servers

### Example:

### User → Load Balancer → Server1 / Server2

### 🔹 Benefits:

- Prevent overload

- High availability

- Fault tolerance

## Latency vs Throughput

### 🔹 Latency:

### Time taken to respond

### 👉 Example: 200ms response

### 🔹 Throughput:

### Number of requests handled

### 👉 Example: 1000 requests/sec

### 🔹 Backend Insight:

- Low latency + high throughput = ideal system

## Caching in System Design

### 🔹 Why Cache?

- Reduce DB load

- Improve speed

### Example:

### User → Cache → DB

### 🔹 Types:

- In-memory cache (Redis)

- CDN cache

## Database Scaling

### 🔹 Vertical Scaling

- Bigger DB server

### 🔹 Horizontal Scaling

### Replication:

### Primary → Read replicas

### Sharding:

### Split data across servers

### Backend Insight:

- Use replication for reads

- Use sharding for large data

## CAP Theorem (Interview Favorite)

### 🔹 CAP =

- Consistency

- Availability

- Partition Tolerance

### 🔹 Rule:

### 👉 You can only guarantee 2 out of 3

### Example:

### 🔹 Explanation:

- Consistency → same data everywhere

- Availability → system always responds

- Partition → network failure handling

### Backend Insight:

- Distributed systems must choose trade-offs

## High-Level Design (HLD)

### 🔹 What is HLD?

### Design system components

### Example:

### Client → API → Service → DB → Cache

### 🔹 Components:

- API server

- Database

- Cache

- Load balancer

## Low-Level Design (LLD)

### 🔹 What is LLD?

### Design internal logic

### Example:

- Database schema

- Classes

- APIs

## Single Point of Failure (Important)

### 🔹 What is SPOF?

### System fails if one component fails

### Example:

### User → Single Server → Crash ❌

### 🔹 Solution:

- Redundancy

- Load balancing

## Fault Tolerance

### 🔹 What is Fault Tolerance?

### System continues working even if parts fail

### Example:

### Server1 fails → Server2 handles

## Real-World Examples

### Example 1: Scalable API

### User → Load Balancer → Multiple Servers

### Example 2: Cache System

### User → Redis → DB

### Example 3: Database Scaling

### Primary → Replicas

### Example 4: Fault Tolerance

### Multiple servers

## Code/Design Patterns (Important)

### Pattern 1: Load Balancer

### LB → Servers

### Pattern 2: Cache Layer

### Cache → DB

### Pattern 3: Replication

### Primary → Replica

### Pattern 4: Sharding

### Data split across DBs

## Common Mistakes

### ❌ Ignoring scalability

### ❌ Single server design

### ❌ No caching

### ❌ No redundancy

### ❌ Poor DB design

## Interview Questions with Answers

### Q1: What is scalability?

### Handling more load

### Q2: Vertical vs horizontal scaling?

### Bigger vs more servers

### Q3: What is load balancing?

### Distribute traffic

### Q4: What is CAP theorem?

### Trade-off between C, A, P

### Q5: What is latency?

### Response time

### Q6: What is throughput?

### Requests handled

### Q7: What is sharding?

### Split data

### Q8: What is fault tolerance?

### System survives failure

## Summary (Quick Revision)

- Scalability:

- vertical

- horizontal

- Use:

- load balancer

- caching

- replication

- CAP theorem → trade-offs

- Avoid:

- single point of failure

### 👉 Master system design basics =

### ✔ Crack system design interviews

### ✔ Build scalable systems

### ✔ Think like senior engineer 🚀

