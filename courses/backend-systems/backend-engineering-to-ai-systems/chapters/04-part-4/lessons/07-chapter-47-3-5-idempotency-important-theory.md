---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH04-L07
title: "3.5 Idempotency (Important Theory)"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH04
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 7
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-47-3-5-idempotency-important-theory"
---

**Summary.** An operation is idempotent if repeating it produces the same result.
**Prerequisites.** None recorded.

---

# 3.5 Idempotency (Important Theory)

An operation is idempotent if repeating it produces the same result.

### Examples:

- GET → Idempotent

- PUT → Idempotent

- DELETE → Idempotent

- POST → Not always idempotent

### Why this matters:

It affects caching and retry behavior.

