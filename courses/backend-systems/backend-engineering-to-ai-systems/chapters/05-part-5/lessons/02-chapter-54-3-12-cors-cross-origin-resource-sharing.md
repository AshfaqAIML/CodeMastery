---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH05-L02
title: "3.12 CORS (Cross-Origin Resource Sharing)"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH05
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 2
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-54-3-12-cors-cross-origin-resource-sharing"
---

**Summary.** CORS is a browser security mechanism.
**Prerequisites.** None recorded.

---

# 3.12 CORS (Cross-Origin Resource Sharing)

CORS is a browser security mechanism.

### If frontend runs on:

```py
http://localhost:3000
```

### And backend runs on:

```py
http://localhost:8000
```

Browser blocks request unless CORS is allowed.

Backend must explicitly allow cross-origin requests.

This is very common in API development.

