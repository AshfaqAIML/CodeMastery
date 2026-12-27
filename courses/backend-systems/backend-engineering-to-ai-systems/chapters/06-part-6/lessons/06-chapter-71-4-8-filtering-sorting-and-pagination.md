---
lesson_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH06-L06
title: "4.8 Filtering, Sorting, and Pagination"
chapter_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS-CH06
course_id: BACKEND-ENGINEERING-TO-AI-SYSTEMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 6
tags: "backend-engineering-to-ai-systems"
original_slug: "chapter-71-4-8-filtering-sorting-and-pagination"
---

**Summary.** Minus sign means descending order.
**Prerequisites.** None recorded.

---

# 4.8 Filtering, Sorting, and Pagination

### Professional APIs allow:

- Filtering

- Sorting

- Pagination

## Filtering

### Example:

### GET /products?category=electronics

## Sorting

### Example:

### GET /products?sort=priceGET /products?sort=-price

Minus sign means descending order.

## Pagination

Never return 10,000 records at once.

### Use:

### GET /products?page=1&limit=10

### Or:

### GET /products?offset=0&limit=10

Pagination improves performance.

