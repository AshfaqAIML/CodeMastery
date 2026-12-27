---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH06-L02
title: "4.4 Resource-Based Design"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH06
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 2
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-67-4-4-resource-based-design"
---

**Summary.** In REST, everything is a resource.
**Prerequisites.** None recorded.

---

# 4.4 Resource-Based Design

In REST, everything is a resource.

### Examples of resources:

- User

- Product

- Order

- Article

- Comment

Resources are identified using URLs.

### Example:

### /users/products/orders

### Important rule:

Use nouns, not verbs.

### Correct:

### GET /usersPOST /usersDELETE /users/1

### Wrong:

### GET /getUsersPOST /createUserDELETE /deleteUser

URLs represent resources.

HTTP methods represent actions.

