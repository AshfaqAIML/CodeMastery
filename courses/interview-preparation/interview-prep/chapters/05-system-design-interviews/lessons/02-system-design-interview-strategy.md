---
lesson_id: INTERVIEW-PREP-CH05-L02
title: "System Design Interview Strategy"
chapter_id: INTERVIEW-PREP-CH05
course_id: INTERVIEW-PREP
status: published
published: true
difficulty: "advanced"
estimated_minutes: 22
order: 2
tags: "system-design,interview,strategy,scalability"
original_slug: "system-design-interview"
---

**Summary.** How to structure a 45-minute design discussion.
**Prerequisites.** None recorded.

---

# System Design Interview Strategy

System design interviews assess your ability to architect large systems. They are open-ended — the process matters as much as the answer.

## The 6-Step Framework

### 1. Clarify requirements (5 min)

- Functional: what does the system do?
- Non-functional: scale (QPS, users), latency, consistency, availability.
- Ask about read/write ratio, geographic distribution, durability.

Example for "design Twitter":
- Post tweets, follow users, see a timeline.
- 200M DAU, 500M tweets/day, timeline < 200ms.

### 2. Estimate scale (5 min)

Back-of-the-envelope numbers:
- QPS = daily requests / 86400 (then × peak multiplier).
- Storage = per-record size × records/day × retention.
- Bandwidth = QPS × payload size.

These numbers guide your choices (cache, sharding, replicas).

### 3. APIs / interfaces (5 min)

Define the main APIs:

```
POST /tweets
GET /feed?user_id=...&cursor=...
POST /follow
```

### 4. High-level design (10 min)

Draw the boxes: clients, LB, app servers, cache, DB, queue, CDN. Explain the data flow.

### 5. Deep dive (15 min)

Pick 1-2 hard problems:
- How is the timeline generated? Push vs pull model.
- How do we handle hot users?
- How do we shard tweets?
- Cache strategy and invalidation.

### 6. Bottlenecks and tradeoffs (5 min)

Single points of failure, scaling limits, consistency tradeoffs (CAP theorem), observability.

## Common Building Blocks

| Component        | Use |
|------------------|-----|
| Load balancer    | Distribute traffic |
| Cache (Redis)    | Read-heavy fast paths |
| Database (SQL/NoSQL) | Persistent store |
| Message queue (Kafka) | Async decoupling |
| CDN              | Static + edge-cached content |
| Search index     | Full-text search |

## Push vs Pull for Timelines

- **Pull (fan-out on read)**: when user opens feed, query their followees' recent tweets. Cheap to write, expensive to read for popular users.
- **Push (fan-out on write)**: on tweet, write to all followers' feeds. Expensive to write, cheap to read. Bad for users with millions of followers.

Hybrid: pull for celebrities, push for normal users.

## Key Takeaways

- Follow a structured framework; communicate throughout.
- Start simple, then add complexity to meet the requirements.
- Discuss tradeoffs explicitly — there is no perfect design.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
