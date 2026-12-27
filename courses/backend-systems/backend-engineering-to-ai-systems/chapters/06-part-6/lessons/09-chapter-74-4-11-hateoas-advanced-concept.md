---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH06-L09
title: "4.11 HATEOAS (Advanced Concept)"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH06
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 9
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-74-4-11-hateoas-advanced-concept"
---

**Summary.** Responses contain links to related resources.
**Prerequisites.** None recorded.

---

# 4.11 HATEOAS (Advanced Concept)

### HATEOAS stands for:

### Hypermedia As The Engine Of Application State

### It means:

Responses contain links to related resources.

### Example:

```py
{ "id": 1, "name": "Ali", "links": { "self": "/users/1", "orders": "/users/1/orders" }}
```

Most modern APIs do not fully implement HATEOAS, but it is part of REST theory.

