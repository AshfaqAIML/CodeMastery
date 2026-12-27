---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L10
title: "Transactions & ACID"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 10
tags: "backend-development-and-databases"
original_slug: "chapter-10-transactions-acid"
---

**Summary.** In backend systems, data operations are not always simple.
**Prerequisites.** None recorded.

---

# Transactions & ACID

### (Transactions, ACID Properties, Isolation Levels, Deadlocks)

## Introduction (Why This Matters in Backend)

In backend systems, data operations are not always simple.

### 🔹 Real-World Scenario:

### User transfers money:

- Deduct from Account A

- Add to Account B

### Problem:

### If system crashes after step 1:

### ❌ Money lost

### ❌ Data inconsistency

### 👉 Solution:

### 👉 Transactions

### 🔹 What is a Transaction?

A transaction is a group of operations executed as a single unit.

### 👉 Either:

- All succeed ✅

- Or all fail ❌

### 👉 Transactions are critical for:

- Banking systems

- E-commerce orders

- Inventory updates

### 👉 If you master this:

- You build reliable backend systems

- You avoid data corruption

- You answer advanced interview questions

## Core Concepts

## What is a Transaction?

### Example:

```sql
BEGIN;UPDATE accounts SET balance = balance - 100 WHERE id = 1;UPDATE accounts SET balance = balance + 100 WHERE id = 2;COMMIT;
```

### 🔹 Key Commands:

### Example with Error:

```sql
BEGIN;UPDATE accounts SET balance = balance - 100 WHERE id = 1;-- error happens hereROLLBACK;
```

### 👉 No data is changed

## ACID Properties (Very Important)

ACID ensures reliable transactions.

### 🔹 A = Atomicity

### 👉 All operations succeed or none

### Example:

- Transfer money → both debit & credit must succeed

### 🔹 C = Consistency

### 👉 Database remains valid

### Example:

- Balance cannot be negative

### 🔹 I = Isolation

### 👉 Transactions don’t interfere

### Example:

- Two users updating same data

### 🔹 D = Durability

### 👉 Once committed → data is permanent

### Example:

- Data saved even after crash

### Backend Insight:

- ACID = foundation of reliable systems

## Isolation Levels (Interview Favorite)

Isolation defines how transactions interact.

### 🔹 Types:

### 🔹 Common Problems:

### Dirty Read

### Reading uncommitted data

### Non-repeatable Read

### Same query → different result

### Phantom Read

### New rows appear during query

### 🔹 Example:

```sql
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
```

### Backend Insight:

- Most systems use:

- Read Committed

- Repeatable Read

## Deadlocks (Very Important)

### 🔹 What is Deadlock?

### Two transactions waiting for each other:

### Example:

Transaction A → locks row 1 Transaction B → locks row 2 A waits for row 2 B waits for row 1

### 👉 Deadlock occurs

### 🔹 Result:

- System stuck

- DB kills one transaction

## Deadlock Prevention

### 🔹 Techniques:

### Access resources in same order

### Keep transactions short

### Avoid unnecessary locks

### Backend Insight:

- Deadlocks are common in high concurrency systems

## Transaction in Backend Code

### Example (Pseudo Code):

### try: begin_transaction() debit() credit() commit()except: rollback()

### Backend Framework Example:

### session.begin()try: session.commit()except: session.rollback()

## Locking Mechanism

### 🔹 What is Lock?

Lock prevents multiple transactions from modifying same data.

### Types:

### Backend Insight:

- Locks ensure consistency

- Too many locks reduce performance

## Real-World Transaction Example

### E-commerce Order:

- Check stock

- Deduct stock

- Create order

### 👉 All steps must succeed

### Example:

```sql
BEGIN;UPDATE products SET stock = stock - 1 WHERE id = 1;INSERT INTO orders VALUES (...);COMMIT;
```

## Real-World Examples

### Example 1: Bank Transfer

```sql
UPDATE accounts SET balance = balance - 100;UPDATE accounts SET balance = balance + 100;
```

### Example 2: Rollback Scenario

```sql
ROLLBACK;
```

### Example 3: Isolation Level

```sql
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
```

### Example 4: Deadlock Scenario

### Two transactions waiting for each other

## Code Examples (Backend Patterns)

### Pattern 1: Transaction Block

```sql
BEGIN;...COMMIT;
```

### Pattern 2: Rollback

```sql
ROLLBACK;
```

### Pattern 3: Isolation Level

```sql
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
```

### Pattern 4: Safe Operation

### try: commit()except: rollback()

## Common Mistakes

### ❌ Not using transactions

### ❌ Long-running transactions

### ❌ Ignoring isolation levels

### ❌ Not handling rollback

### ❌ Causing deadlocks

## Interview Questions with Answers

### Q1: What is a transaction?

### Group of operations executed together

### Q2: What is ACID?

- Atomicity

- Consistency

- Isolation

- Durability

### Q3: What is atomicity?

### All or nothing execution

### Q4: What is isolation?

### Transactions don’t interfere

### Q5: What is deadlock?

### Two transactions waiting for each other

### Q6: How to prevent deadlock?

- Same order

- Short transactions

### Q7: What is rollback?

### Undo changes

### Q8: What is isolation level?

### Defines transaction behavior

## Summary (Quick Revision)

- Transaction = group of operations

- ACID ensures reliability

- Use:

- BEGIN

- COMMIT

- ROLLBACK

- Isolation levels control concurrency

- Deadlocks occur in conflicts

### 👉 Master transactions =

### ✔ Reliable backend systems

### ✔ Safe data handling

### ✔ Strong interview performance 🚀

