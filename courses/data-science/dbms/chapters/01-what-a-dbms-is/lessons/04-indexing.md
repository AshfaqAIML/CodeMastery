---
lesson_id: DBMS-CH01-L04
title: "Indexing"
chapter_id: DBMS-CH01
course_id: DBMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 4
tags: "indexing,btree,explain,composite"
original_slug: "indexing"
---

**Summary.** B-trees and how indexes speed up queries.
**Prerequisites.** None recorded.

---

# Indexing

An index is a separate data structure that lets the database find rows quickly without scanning the whole table.

## Why Indexes Matter

Without an index, a query like `WHERE email = 'x'` scans every row — O(n). With an index, lookup is O(log n).

## Creating Indexes

```sql
CREATE INDEX idx_users_email ON users(email);
CREATE UNIQUE INDEX idx_users_email_unique ON users(email);
CREATE INDEX idx_orders_user_date ON orders(user_id, created_at);
```

## B-Tree Indexes (the default)

A balanced tree where each lookup traverses log(n) nodes. Good for equality, range, and prefix queries.

## Composite Indexes

`(user_id, created_at)` is useful for:
- `WHERE user_id = ?`
- `WHERE user_id = ? AND created_at > ?`

But NOT for `WHERE created_at > ?` alone — the leading column must be filtered first (**leftmost prefix rule**).

## When Indexes Hurt

- **Writes** — every INSERT/UPDATE/DELETE must update indexes.
- **Small tables** — a scan may be faster than index lookup.
- **Wide result sets** — if a query returns most rows, the index is useless.

## EXPLAIN

Always check the query plan:

```sql
EXPLAIN SELECT * FROM users WHERE email = 'alice@example.com';
```

Look for **Seq Scan** (bad) vs **Index Scan** (good).

## Key Takeaways

- Indexes turn O(n) scans into O(log n) lookups.
- Composite indexes follow the leftmost-prefix rule.
- Index for read patterns, but watch write overhead.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
