---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH03-L03
title: "2.8 Stateless vs Stateful Systems"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH03
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 3
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-30-2-8-stateless-vs-stateful-systems"
---

**Summary.** This is a very important theoretical concept.
**Prerequisites.** None recorded.

---

# 2.8 Stateless vs Stateful Systems

This is a very important theoretical concept.

## Stateless Systems

HTTP is stateless.

### This means:

Each request is independent.

The server does not automatically remember previous requests.

### Example:

If a user logs in, the server does not remember automatically.

### We use:

- Cookies

- JWT tokens

- Sessions

to maintain user identity.

Stateless systems are easier to scale.

## Stateful Systems

### In stateful systems:

The server remembers previous interactions.

### Example:

- Online gaming servers

- Banking sessions

Stateful systems are harder to scale.

