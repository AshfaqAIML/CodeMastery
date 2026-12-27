---
lesson_id: SQL-CH01-L03
title: "JOINs"
chapter_id: SQL-CH01
course_id: SQL
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 16
order: 3
tags: "join,inner,left,right,outer"
original_slug: "joins"
---

**Summary.** Combine data from multiple tables.
**Prerequisites.** None recorded.

---

# SQL JOINs

A JOIN combines rows from two tables based on a related column.

## Setup

```sql
CREATE TABLE users (id INT PRIMARY KEY, name TEXT);
CREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id), total NUMERIC);
```

## INNER JOIN

Returns rows that have matching values in both tables.

```sql
SELECT u.name, o.total
FROM users u
INNER JOIN orders o ON u.id = o.user_id;
```

## LEFT JOIN

All rows from the left table, with matching right rows (NULL if none).

```sql
SELECT u.name, o.total
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;
```

Returns every user, even those with no orders.

## RIGHT JOIN

Mirror of LEFT JOIN — all rows from the right table.

## FULL OUTER JOIN

All rows from both tables; NULLs where there is no match. (Not supported by MySQL.)

## CROSS JOIN

Cartesian product — every left row paired with every right row.

## Self JOIN

A table joined to itself, useful for hierarchical data.

```sql
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;
```

## Key Takeaways

- INNER JOIN keeps matching rows only.
- LEFT JOIN keeps all left rows; useful for "users and their orders".
- Always qualify columns with table aliases in joins.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
