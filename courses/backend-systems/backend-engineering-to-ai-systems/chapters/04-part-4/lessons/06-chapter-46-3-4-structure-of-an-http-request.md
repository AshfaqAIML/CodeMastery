---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH04-L06
title: "3.4 Structure of an HTTP Request"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH04
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 6
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-46-3-4-structure-of-an-http-request"
---

**Summary.** These define what action to perform.
**Prerequisites.** None recorded.

---

# 3.4 Structure of an HTTP Request

### An HTTP request has 4 parts:

- Request Line

- Headers

- Blank Line

- Body (optional)

### Example:

```py
POST /users HTTP/1.1Host: example.comContent-Type: application/jsonAuthorization: Bearer token123{ "name": "Ali", "email": "ali@example.com"}
```

## Request Line

### POST /users HTTP/1.1

### Contains:

- Method

- Path

- HTTP version

## HTTP Methods (Verbs)

These define what action to perform.

### GET

### Retrieve data

### Safe and idempotent

### POST

### Create new data

### PUT

### Update existing data (full update)

### PATCH

### Partial update

### DELETE

### Remove data

### HEAD

### Like GET but returns headers only

### OPTIONS

### Checks what methods are allowed

Understanding these is critical for REST API design.

