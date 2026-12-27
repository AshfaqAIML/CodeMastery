---
lesson_id: DBMS-CH01-L03
title: "ACID and Transactions"
chapter_id: DBMS-CH01
course_id: DBMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 3
tags: "acid,transactions,isolation,concurrency"
original_slug: "acid-and-transactions"
---

**Summary.** Atomicity, Consistency, Isolation, Durability.
**Prerequisites.** None recorded.

---

# ACID and Transactions

A **transaction** is a sequence of operations executed as a single logical unit. ACID properties guarantee reliable transactions.

## The ACID Properties

### A — Atomicity
All operations in a transaction succeed, or none do. If one fails, the entire transaction rolls back.

### C — Consistency
A transaction takes the database from one valid state to another, respecting constraints and triggers.

### I — Isolation
Concurrent transactions behave as if executed serially (to a degree controlled by isolation level).

### D — Durability
Once committed, a transaction's changes survive crashes.

## SQL Example

```sql
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
-- or ROLLBACK; if something failed
```

## Isolation Levels (from weakest to strongest)

| Level              | Prevents |
|--------------------|----------|
| Read Uncommitted   | (nothing) |
| Read Committed     | dirty reads |
| Repeatable Read    | dirty + non-repeatable reads |
| Serializable       | dirty + non-repeatable + phantom reads |

Stronger isolation = safer but slower. Most OLTP uses Read Committed.

## Concurrency Anomalies

- **Dirty read** — reading uncommitted data from another transaction.
- **Non-repeatable read** — same query returns different rows on re-read.
- **Phantom read** — new rows appear on re-read due to another insert.

## Key Takeaways

- ACID guarantees reliable transactions.
- Stronger isolation prevents more anomalies but reduces concurrency.
- Always wrap multi-step writes in transactions.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
