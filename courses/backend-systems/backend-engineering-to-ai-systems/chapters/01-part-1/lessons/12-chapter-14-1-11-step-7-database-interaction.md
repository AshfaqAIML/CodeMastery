---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH01-L12
title: "1.11 Step 7 – Database Interaction"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH01
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 12
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-14-1-11-step-7-database-interaction"
---

**Summary.** Most web applications use a database.
**Prerequisites.** None recorded.

---

# 1.11 Step 7 – Database Interaction

Most web applications use a database.

### Types:

- Relational (PostgreSQL, MySQL)

- NoSQL (MongoDB)

### Example query:

```py
SELECT * FROM products WHERE id = 10;
```

Database sends result to backend.

Backend converts it into JSON format.

