---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH01-L09
title: "1.8 Step 4 – Sending the HTTP Request"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH01
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 9
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-11-1-8-step-4-sending-the-http-request"
---

**Summary.** Now the browser sends an HTTP request.
**Prerequisites.** None recorded.

---

# 1.8 Step 4 – Sending the HTTP Request

Now the browser sends an HTTP request.

### Example:

### GET /products?id=10 HTTP/1.1Host: example.com

### An HTTP request contains:

- Method

- Path

- Headers

- Optional body

## HTTP Methods

### Common HTTP methods:

- GET → Retrieve data

- POST → Create data

- PUT → Update data

- DELETE → Remove data

HTTP is stateless.

### This means:

Each request is independent.

The server does not automatically remember previous requests.

## HTTP Headers

Headers provide extra information.

### Examples:

- Content-Type

- Authorization

- User-Agent

- Cookies

Headers are very important in backend authentication systems.

