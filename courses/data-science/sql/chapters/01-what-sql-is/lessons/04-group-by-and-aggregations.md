---
lesson_id: SQL-CH01-L04
title: "GROUP BY and Aggregations"
chapter_id: SQL-CH01
course_id: SQL
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 16
order: 4
tags: "group-by,aggregation,count,sum,avg,having"
original_slug: "aggregations"
---

**Summary.** Summarise data with COUNT, SUM, AVG, GROUP BY.
**Prerequisites.** None recorded.

---

# GROUP BY and Aggregations

Aggregation functions summarise many rows into one.

## Aggregate Functions

```sql
SELECT COUNT(*) FROM users;
SELECT AVG(age) FROM users;
SELECT SUM(total) FROM orders;
SELECT MIN(created_at), MAX(created_at) FROM orders;
```

## GROUP BY

Group rows by a column, then aggregate each group.

```sql
SELECT country, COUNT(*) AS user_count
FROM users
GROUP BY country;
```

## HAVING

Filter groups (after GROUP BY). WHERE filters rows before grouping.

```sql
SELECT country, COUNT(*) AS n
FROM users
GROUP BY country
HAVING COUNT(*) > 100;
```

## Order of Clauses

```sql
SELECT   ...      -- 5. pick columns / aggregates
FROM     ...      -- 1. source tables
JOIN     ...      -- 1b. joins
WHERE    ...      -- 2. filter rows
GROUP BY ...      -- 3. group
HAVING   ...      -- 4. filter groups
ORDER BY ...      -- 6. sort
LIMIT    ...      -- 7. limit
```

## Key Takeaways

- Aggregate functions collapse many rows to one.
- GROUP BY produces one row per group.
- Use HAVING (not WHERE) to filter on aggregated values.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
