---
lesson_id: DBMS-CH01-L02
title: "Normalization"
chapter_id: DBMS-CH01
course_id: DBMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 16
order: 2
tags: "normalization,1nf,2nf,3nf,bcnf"
original_slug: "normalization"
---

**Summary.** 1NF, 2NF, 3NF, BCNF — and when to denormalize.
**Prerequisites.** None recorded.

---

# Normalization

Normalization is the process of organising tables to reduce **redundancy** and **anomalies** (insert/update/delete inconsistencies).

## The Normal Forms

### 1NF — Atomic values

Each column holds a single, atomic value. No lists, no repeating groups.

Bad:
```
orders: id | items
1 | "apple, banana, cherry"
```

Good (1NF):
```
order_items: order_id | item
1 | apple
1 | banana
1 | cherry
```

### 2NF — No partial dependencies

Already 1NF, and every non-key column depends on the **whole** primary key (relevant for composite keys).

### 3NF — No transitive dependencies

Already 2NF, and non-key columns depend **only** on the primary key, not on other non-key columns.

Bad (3NF violation):
```
students: id | name | dept_id | dept_name
```

`dept_name` depends on `dept_id`, not directly on the student. Split:

```
students: id | name | dept_id
departments: dept_id | dept_name
```

### BCNF — Stricter 3NF

Every determinant is a candidate key.

## When to Denormalize

Normalized schemas are clean but require JOINs. For read-heavy workloads, **denormalizing** (duplicating some data) can dramatically speed up reads at the cost of update complexity.

## Key Takeaways

- Normalization reduces redundancy and anomalies.
- 3NF is a good default; BCNF is stricter.
- Denormalize deliberately, only when read performance demands it.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
