---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH04-L12
title: "3.10 Stateless Nature of HTTP"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH04
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 12
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-52-3-10-stateless-nature-of-http"
---

**Summary.** HTTP does not remember previous requests.
**Prerequisites.** None recorded.

---

# 3.10 Stateless Nature of HTTP

HTTP does not remember previous requests.

### Example:

### If a user logs in,

The next request does not automatically include login information.

### To solve this, we use:

- Cookies

- Sessions

- JWT tokens

Statelessness improves scalability.

