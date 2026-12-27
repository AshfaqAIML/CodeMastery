---
lesson_id: SQL-CH01-L02
title: "SELECT and WHERE"
chapter_id: SQL-CH01
course_id: SQL
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 2
tags: "select,where,filter,order-by,limit"
original_slug: "select-and-where"
---

**Summary.** The basic query and filtering.
**Prerequisites.** None recorded.

---

# SELECT and WHERE

SQL (Structured Query Language) is the standard language for relational databases. Almost every query starts with SELECT.

## Basic SELECT

```sql
SELECT name, email FROM users;
```

Select specific columns. Use `*` to select all columns (avoid in production — be explicit).

## WHERE — Filtering

```sql
SELECT name, email
FROM users
WHERE active = 1
  AND age >= 18
  AND country IN ('IN', 'US', 'UK');
```

Common operators:

| Operator | Meaning |
|----------|---------|
| `=`, `<>`, `!=` | equality / inequality |
| `>`, `<`, `>=`, `<=` | comparison |
| `BETWEEN x AND y` | range (inclusive) |
| `IN (...)` | set membership |
| `LIKE` | pattern matching (% any, _ one) |
| `IS NULL` / `IS NOT NULL` | null checks |
| `AND`, `OR`, `NOT` | logical |

## LIKE Patterns

```sql
SELECT * FROM users WHERE name LIKE 'A%';   -- starts with A
SELECT * FROM users WHERE name LIKE '%son';  -- ends with 'son'
SELECT * FROM users WHERE email LIKE '%@gmail.com';
```

## Ordering and Limiting

```sql
SELECT name, created_at
FROM users
ORDER BY created_at DESC
LIMIT 10;
```

## Key Takeaways

- SELECT picks columns; WHERE filters rows.
- Use IN for set membership, LIKE for patterns.
- Always ORDER BY explicitly — rows have no inherent order.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
