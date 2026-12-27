---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH06-L03
title: "4.5 Using HTTP Methods Properly"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH06
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 3
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-68-4-5-using-http-methods-properly"
---

**Summary.** REST APIs must use correct HTTP verbs.
**Prerequisites.** None recorded.

---

# 4.5 Using HTTP Methods Properly

REST APIs must use correct HTTP verbs.

## GET – Retrieve Data

Used to fetch information.

### Example:

### GET /usersGET /users/1

### GET requests:

- Should not change data

- Should be idempotent

## POST – Create Data

Used to create new resource.

### Example:

### POST /users

### Body:

```py
{ "name": "Ali", "email": "ali@example.com"}
```

### Returns:

- 201 Created

## PUT – Update Entire Resource

### Example:

### PUT /users/1

Replaces entire resource.

## PATCH – Partial Update

### Example:

### PATCH /users/1

Updates only specific fields.

## DELETE – Remove Resource

### Example:

### DELETE /users/1

### Returns:

- 204 No Content

