---
lesson_id: SYSTEM-DESIGN-CH06-L03
title: "Data Integrity, Transactions and Invariants"
chapter_id: SYSTEM-DESIGN-CH06
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 40
order: 3
tags: "system-design,data-integrity,transactions,concurrency"
---

# Data Integrity, Transactions and Invariants

## Lesson Summary

A database must protect facts when requests fail or arrive at the same time. This lesson explains constraints, ACID transactions, rollback and the lost-update problem. It uses a final-ticket inventory example and a bank-transfer exercise to show where correctness must be enforced.

## Why This Lesson Matters

A user interface can warn that a ticket is unavailable, but two customers can still click "Buy" at nearly the same time. A service can validate a bank transfer, but the process can fail after debiting one account and before crediting another. Correctness must be protected at the place where competing changes are committed, not only in application screens.

## Prerequisites

- Lesson 6.1: entities, keys and relationships.
- Lesson 6.2: choosing a primary data store for a workload.
- Chapter 5: API retries and idempotency.
- Basic SQL familiarity is helpful; every example is explained.

## Learning Objectives

By the end, you should be able to:
- use unique, not-null, check and foreign-key constraints to protect facts;
- explain Atomicity, Consistency, Isolation and Durability;
- choose a transaction boundary around one business invariant;
- describe rollback after a failed operation;
- recognize a lost update and compare pessimistic and optimistic concurrency control.

## Invariants and Data Integrity

An **invariant** is a rule that must remain true for the system to be correct. Examples include:
- an account balance cannot fall below an allowed overdraft limit;
- each order line references an existing product;
- a seat cannot have two active reservations;
- a username is unique within the required scope;
- an appointment cannot overlap another active appointment for the same clinician, under the clinic's scheduling rules.

An invariant is more important than the screen or endpoint that first checks it. If it is possible for a background job, API, admin tool or concurrent request to bypass the same rule, enforcing it only in the user interface is insufficient.

## Database Constraints

Constraints are rules that the database evaluates when rows are inserted or updated. Common examples:
- **NOT NULL:** a required field must have a value.
- **UNIQUE:** a value or combination of values must not be repeated.
- **PRIMARY KEY:** a unique, non-null row identifier.
- **FOREIGN KEY:** a reference must match an existing parent key.
- **CHECK:** a value must satisfy a Boolean condition, such as `quantity >= 0`.

Example:

```sql
CREATE TABLE inventory (
  event_id UUID PRIMARY KEY,
  remaining_tickets INTEGER NOT NULL
    CHECK (remaining_tickets >= 0)
);
```

Constraints protect against mistakes from different application paths, not just the main API. They should represent rules that are valid for all writers. Some business rules depend on multiple rows or time intervals and may need transactions, exclusion constraints or carefully designed locking. A simple CHECK constraint should not be assumed to enforce arbitrary cross-row rules.

## ACID Transactions

A **transaction** groups database operations into one logical unit. The traditional ACID properties describe what a transaction is expected to provide:

- **Atomicity:** the operations commit as a unit or do not commit as a unit. A transfer should not permanently debit only one account.
- **Consistency:** a committed transaction preserves the declared rules and invariants. The database moves from one valid state to another valid state.
- **Isolation:** concurrent transactions behave according to the selected isolation level, preventing or controlling specified interference. Different levels provide different guarantees.
- **Durability:** once the database confirms commit, the committed result is designed to survive the failures covered by its durability configuration.

ACID does not mean every transaction can never fail, nor does it automatically coordinate multiple independent databases or external services. A database transaction has a defined scope and isolation behavior. Understand the guarantees of the actual database and isolation level in use.

## Transaction Boundary and Rollback

A transaction boundary should contain the operations that must succeed or fail together to preserve one business invariant. Keep it focused. An excessively large transaction holds locks longer and can reduce throughput. A boundary that is too small may expose a half-completed business change.

The usual shape is:

```sql
BEGIN;

-- Read and validate the data needed for the invariant.
-- Perform the related writes.
-- If a required check fails, ROLLBACK.

COMMIT;
```

A **rollback** abandons the uncommitted changes in the transaction. It does not undo an external email, a third-party payment or a message already consumed outside the transaction. External side effects need an explicit strategy, such as an outbox record written in the same database transaction and delivered later.

## Worked Example: Protect the Final Ticket

Suppose one event has exactly one ticket left. Two buyers submit a purchase request at almost the same time. A naive sequence is:

1. Buyer A reads remaining = 1.
2. Buyer B reads remaining = 1.
3. Buyer A decides the ticket is available.
4. Buyer B also decides it is available.
5. Both create reservations.

The UI validation was correct when each request read the row, but the combined result violates the invariant. This is a race condition.

A safer pattern performs the decrement as one conditional database operation inside a transaction:

```sql
BEGIN;

UPDATE inventory
SET remaining_tickets = remaining_tickets - 1
WHERE event_id = 'event_9'
  AND remaining_tickets > 0;

-- Application checks the affected-row count.
-- If it is zero, no ticket was available: ROLLBACK.
-- If it is one, create the reservation in this transaction.

INSERT INTO reservations (reservation_id, event_id, buyer_id, status)
VALUES ('res_51', 'event_9', 'buyer_12', 'confirmed');

COMMIT;
```

The database coordinates concurrent updates to the same row. Only a transaction that successfully decrements a positive count should proceed to create the reservation. If the update affects zero rows, the request must not create a reservation. The exact transaction and isolation behavior should be tested with the chosen database and schema.

The affected-row check is essential. The application should not insert the reservation unconditionally. In a real system, also enforce reservation uniqueness and handle the same logical purchase retry with an idempotency key as covered in Chapter 5.

## Lost Updates

A **lost update** occurs when two transactions read the same old value, make independent changes, and one overwrites the other's work.

Assume a task has `priority_score = 10`. Two editors read 10. Editor A increases it to 11. Editor B decreases it to 9. If both write a complete value based on their old read, the final value may be 9; A's change is lost. The application has silently accepted a stale update.

Two common protections are:

**Pessimistic locking:** lock the row while the transaction reads and updates it. In PostgreSQL, `SELECT ... FOR UPDATE` acquires a row-level lock that blocks conflicting writers/lockers until the transaction ends. This can be appropriate when conflicts are likely and the transaction is short. Lock order should be consistent to reduce deadlocks.

**Optimistic concurrency:** include a version number and update only when the version is still the one originally read.

```sql
UPDATE tasks
SET priority_score = 11,
    version = version + 1
WHERE task_id = 'task_82'
  AND version = 7;
```

If the affected-row count is zero, another update changed the row or it no longer matches. The application can reload and ask the user to resolve the conflict or retry a safe recalculation. Optimistic concurrency avoids holding a lock while a person edits a form, but it requires conflict handling.

## Bank Transfer Exercise: Scope and Rollback

A bank transfer must debit one account and credit another account in the same currency. The transaction should:
1. validate amount and account status;
2. lock or safely update both accounts in a consistent order;
3. ensure the source has sufficient available funds;
4. debit the source and credit the destination;
5. append ledger entries with a shared transfer reference;
6. commit only when all required database changes succeed.

If a required step fails before commit, roll back all uncommitted database changes. Use integer minor units or an exact decimal type rather than binary floating-point for money. Define what happens for same-account transfers, currency mismatches, duplicate requests and account locks. For transfers involving an external institution, a single local ACID transaction cannot force the remote institution to commit; the workflow needs explicit pending, confirmed, rejected and reconciliation states.

## Practical Activity

Design a bank-transfer transaction. State the invariant, transaction boundary, constraints, locks or optimistic version rules, and rollback conditions. Then simulate two concurrent requests that try to spend the same final available amount. Explain why UI-only validation fails and how your data-store operation prevents both writes from committing incorrectly.

**Expected artefact:** a transaction sequence, SQL-like pseudocode and a concurrency timeline. Include the response when a competing update loses.

## Common Mistakes and Misconceptions

- **Enforcing invariants only in the UI:** other writers and concurrent requests bypass it. Protect important rules with database constraints and transactional logic.
- **Assuming a transaction solves distributed failure:** a local transaction cannot atomically control arbitrary external APIs. Use an explicit workflow, idempotency and reconciliation.
- **Holding transactions open while waiting for a person:** long-lived locks reduce concurrency. Gather user input before opening a short transaction.
- **Ignoring lost updates:** a read followed by an unconditional write can overwrite a newer value. Use a lock, conditional update or version check.
- **Treating rollback as undoing every side effect:** rollback covers the transaction's uncommitted database work, not an external message already delivered.
- **Ignoring deadlocks and retry behavior:** concurrent lock acquisition can fail. Keep transactions short, lock rows consistently and retry only operations designed to be safe.

## Knowledge Check

1. Which invariant does a non-negative inventory CHECK protect?
2. What does Atomicity mean?
3. Why can two buyers both pass a UI availability check?
4. How does a version column detect a stale update?
5. Does rollback retract an email sent before the database failure?

**Answer guidance:** The CHECK prevents a negative value. Atomicity commits the transaction's operations as a unit. Both buyers can read the same old value before either update commits. A version predicate succeeds only if the row is still at the version originally read. A database rollback does not retract an external email.

## Assessment and Expected Learning Outcome

You should be able to identify the business invariant, place its required writes inside a suitable transaction, use constraints to protect valid states and reason about concurrent requests. The design must state its isolation assumptions and its response to a conflict.

## Glossary

- **Invariant:** A rule that must remain true for correct system behavior.
- **Constraint:** A database-enforced rule on stored data.
- **Transaction:** A group of operations treated as one logical database unit.
- **ACID:** Atomicity, Consistency, Isolation and Durability.
- **Rollback:** Abandoning uncommitted transaction changes.
- **Race condition:** Behavior whose outcome depends on timing of concurrent operations.
- **Lost update:** A concurrent write that overwrites another change based on stale data.
- **Pessimistic locking:** Locking data to prevent conflicting updates during a transaction.
- **Optimistic concurrency:** Detecting conflicts using a version or conditional update.

## Further Reading

- PostgreSQL — Constraints: https://www.postgresql.org/docs/current/ddl-constraints.html
- PostgreSQL — Transactions: https://www.postgresql.org/docs/current/tutorial-transactions.html
- PostgreSQL — Explicit Locking: https://www.postgresql.org/docs/current/explicit-locking.html
- PostgreSQL — Transaction Isolation: https://www.postgresql.org/docs/current/transaction-iso.html

## Topic-Specific Visual

![Data Integrity, Transactions and Invariants: two buyers contend for the final ticket while a conditional update allows one valid commit and rejects the competing reservation.](../assets/svg/03-data-integrity-transactions-and-invariants.svg)

**Figure 6.3:** A transaction protects the inventory invariant under concurrent purchase attempts.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
