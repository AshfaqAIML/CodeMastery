---
lesson_id: SQL-CH20-L04
chapter_id: SQL-CH20
course_id: SQL
title: "Idempotent Writes, UPSERT, and Safe Retries"
status: completed
difficulty: intermediate
estimated_minutes: 115
order: 4
tags: [sql, postgresql, upsert, idempotency, retries, concurrency]
---

# Idempotent Writes, UPSERT, and Safe Retries

![15 idempotency key ledger](../assets/15-idempotency-key-ledger.svg)

![16 transactional outbox](../assets/16-transactional-outbox.svg)

## Why This Lesson Matters

Network failures do not always tell an application whether a database operation succeeded. A client may send a request, PostgreSQL may commit it, and the connection may fail before the client receives the response. The client now faces uncertainty: should it retry?

Blindly retrying can create duplicate orders, duplicate payments, or repeated inventory changes. The solution is to design operations that are safe to repeat, use database uniqueness constraints to enforce identity, and coordinate external side effects separately.

PostgreSQL supports INSERT ... ON CONFLICT, commonly called UPSERT. It can insert a row or update an existing row when a unique or exclusion constraint detects a conflict. UPSERT is useful, but it does not automatically make an entire business workflow idempotent.

## Learning Objectives

- Define idempotency in the context of database writes.
- Use unique constraints to enforce request identity.
- Write INSERT ... ON CONFLICT DO NOTHING and DO UPDATE.
- Understand the role of RETURNING.
- Build a request-deduplication pattern.
- Design bounded retry behaviour.
- Explain why external side effects need separate coordination.

## What Idempotency Means

An operation is idempotent when repeating the same operation has the same intended effect as performing it once. For example, setting a user's preferred language to Urdu is naturally idempotent: repeating the same assignment does not keep changing the result.

Incrementing a balance by 10 is not idempotent. Repeating it twice produces a different result from performing it once. To make a request idempotent, the system needs a stable request identity and a rule that prevents the same logical request from being applied twice.

An idempotency key is a unique token supplied by the caller or generated for one logical operation. The database stores that key under a unique constraint. Repeated requests with the same key can then be recognised.

## UPSERT with ON CONFLICT

Consider a table that stores the latest profile preferences for each user:

~~~sql
CREATE TEMP TABLE user_preference (
    user_id integer PRIMARY KEY,
    language text NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO user_preference (user_id, language)
VALUES (10, 'English')
ON CONFLICT (user_id)
DO UPDATE SET
    language = EXCLUDED.language,
    updated_at = now();
~~~

EXCLUDED refers to the row proposed for insertion. When user_id conflicts with the primary key, the existing row is updated using the proposed language.

ON CONFLICT DO NOTHING ignores a conflicting insert:

~~~sql
INSERT INTO user_preference (user_id, language)
VALUES (10, 'English')
ON CONFLICT (user_id) DO NOTHING;
~~~

The conflict target must correspond to a usable unique constraint or unique index. PostgreSQL uses that uniqueness rule to arbitrate concurrent inserts. Do not replace the constraint with an application-side “check then insert” sequence, because two concurrent sessions can both observe that a row is absent.

## A Request Ledger

A robust idempotency pattern records each logical request using a unique key.

~~~sql
CREATE TEMP TABLE request_ledger (
    idempotency_key text PRIMARY KEY,
    request_type text NOT NULL,
    result_reference text,
    completed_at timestamptz
);
~~~

The application attempts to claim the key:

~~~sql
INSERT INTO request_ledger (idempotency_key, request_type)
VALUES ('req-2026-0001', 'create_order')
ON CONFLICT (idempotency_key) DO NOTHING
RETURNING idempotency_key;
~~~

If a row is returned, this transaction inserted the key and can proceed with the associated database work. If no row is returned, the key already exists; the application should inspect the stored request state and return the existing outcome or report that processing is still in progress.

The ledger insert and the business changes must be in the same transaction. Otherwise, the key could be recorded without the order being created, or the order could be created without the key being recorded.

A more complete design stores a request hash, status, result reference, creation time, and perhaps an expiry policy. If a caller reuses the same key with a different request body, the service should reject it rather than silently returning an unrelated prior result.

## Idempotent Order Creation

A simplified order workflow might use these tables:

~~~sql
CREATE TEMP TABLE idempotent_order (
    order_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    idempotency_key text NOT NULL UNIQUE,
    customer_id integer NOT NULL,
    total numeric(12,2) NOT NULL CHECK (total >= 0)
);
~~~

The insert can use the key as the uniqueness boundary:

~~~sql
INSERT INTO idempotent_order (idempotency_key, customer_id, total)
VALUES ('checkout-abc-123', 7, 1250.00)
ON CONFLICT (idempotency_key) DO NOTHING
RETURNING order_id;
~~~

If the request is repeated, no second order is inserted. The application can retrieve the existing order by idempotency_key. It should also verify that the existing order belongs to the same logical request, such as by comparing a stored request hash or the customer and amount. Reusing a key with changed parameters is not a legitimate duplicate.

## Retry the Complete Transaction

Transient failures include serialization failures and deadlocks. A retry should start a new transaction and repeat all reads and writes that formed the decision. It should not repeat only the final statement.

A conceptual retry loop is:

~~~text
for attempt in 1..maximum_attempts:
    begin transaction
    try:
        read current database state
        validate business rule
        perform database writes
        commit
        return success
    catch serialization_failure or deadlock:
        rollback
        wait with bounded backoff
        continue
    catch other error:
        rollback
        return failure
return retryable_failure
~~~

The retry loop must be bounded. Unbounded retries can create load spikes and hide persistent defects. Use exponential backoff with jitter where appropriate, and record retry metrics so contention is visible.

Not every error should be retried. A foreign-key violation, invalid input, or insufficient funds is usually a business or data error, not a transient concurrency failure.

## Database Idempotency Does Not Cover External Effects

Suppose an order transaction inserts an order and then sends an email. The email service may accept the message, but the database transaction may later roll back. Or the database may commit, but the connection drops before the application learns that it committed. Repeating the workflow can send the email twice.

A common solution is the transactional outbox pattern. The order transaction inserts both the order and an outbox event in the same database transaction. A separate worker sends the event and marks it delivered. The worker must also be designed for retries, because message delivery can be repeated.

An outbox table might look like:

~~~sql
CREATE TEMP TABLE outbox_event (
    event_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    event_key text NOT NULL UNIQUE,
    event_type text NOT NULL,
    payload jsonb NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    delivered_at timestamptz
);
~~~

The unique event_key helps prevent duplicate event creation. Consumers should also be idempotent because message brokers and network delivery can provide at-least-once delivery rather than exactly-once effects.

## UPSERT Caveats

UPSERT is not a universal concurrency shortcut. Consider the update expression carefully. An UPSERT that increments a counter is not idempotent when repeated:

~~~sql
INSERT INTO page_view_counter (page_id, views)
VALUES (5, 1)
ON CONFLICT (page_id)
DO UPDATE SET views = page_view_counter.views + EXCLUDED.views;
~~~

Every repeated request increments the counter again. To make event counting safe, store a unique event identity and apply each event only once, or use a separate ledger.

Also consider conditional updates, trigger behaviour, and the effects of updated_at. An UPSERT can execute an UPDATE even when the new value equals the existing value. Avoid unnecessary writes if they cause trigger work, replication traffic, or table bloat.

## Common Mistakes

- Assuming UPSERT alone makes a workflow idempotent.
- Using a pre-insert SELECT as a substitute for a unique constraint.
- Reusing an idempotency key with different request data.
- Recording the idempotency key outside the business transaction.
- Retrying only the final SQL statement.
- Retrying permanent validation errors.
- Sending external messages inside a transaction and assuming rollback retracts them.
- Using an incrementing UPSERT for a request that may be delivered more than once.

## Practice Exercises

1. Create a preference table and write an UPSERT.
2. Add a unique idempotency key to an order table.
3. Write an INSERT that returns the new order ID but does nothing on conflict.
4. Explain why the ledger and order insert belong in one transaction.
5. Design an outbox event table for order-created messages.

## Worked Answers

1. Use INSERT ... ON CONFLICT (user_id) DO UPDATE SET language = EXCLUDED.language.
2. Add idempotency_key text NOT NULL UNIQUE.
3. Use INSERT ... ON CONFLICT (idempotency_key) DO NOTHING RETURNING order_id.
4. Both must commit or roll back together, so the request key cannot become detached from the business result.
5. Store a unique event key, event type, JSONB payload, created timestamp, and delivery timestamp.

## Summary

Idempotent writes make retries safe by giving each logical request a stable identity and enforcing uniqueness in the database. PostgreSQL UPSERT handles uniqueness conflicts atomically, but a complete workflow needs a request ledger, parameter validation, bounded retries, and careful coordination of external effects. A transactional outbox helps keep database changes and outgoing events consistent.

## Key Terminology

- **Idempotency:** Repeating an operation produces the same intended effect as performing it once.
- **Idempotency key:** A unique identifier for one logical request.
- **UPSERT:** Insert a row or update it when a uniqueness conflict occurs.
- **EXCLUDED:** The proposed row in an ON CONFLICT DO UPDATE action.
- **Request ledger:** A table recording request identity and outcome.
- **Transactional outbox:** A table of messages written in the same transaction as business data.

## Knowledge Check

1. What makes a request idempotent?
2. What does EXCLUDED refer to?
3. Why is a unique constraint essential?
4. Should a retry repeat the complete transaction?
5. Does a database rollback retract an email already sent?

**Answers:** 1. A stable request identity and duplicate-safe effect. 2. The proposed insert row. 3. It arbitrates concurrent duplicate attempts reliably. 4. Yes, including reads and decisions. 5. No; external effects need separate coordination.

## Further Reading

- PostgreSQL: INSERT and ON CONFLICT.
- PostgreSQL: Constraints.
- Transactional Outbox pattern.
