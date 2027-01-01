---
lesson_id: SYSTEM-DESIGN-CH13-L03
title: "Idempotency, Deduplication, Locks and Coordination"
chapter_id: SYSTEM-DESIGN-CH13
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 40
order: 3
tags: "system-design,architecture,backend,scalability"
---

# Idempotency, Deduplication, Locks and Coordination

## Lesson Summary
Retries are unavoidable when clients, workers and services cannot tell whether a remote operation completed. Idempotency makes safe repetition possible. Distributed locks and leases can coordinate ownership, but stale workers must be prevented from writing after their authority expires.

## Prerequisites
Review HTTP idempotency from Chapter 5, message delivery and deduplication from Chapter 11, and leases/fencing from Chapter 12. The lesson distinguishes request identity from lock ownership.

## Learning Objectives
- design idempotency keys and payload fingerprints;
- store deduplication outcomes atomically and choose a retention window;
- explain lock ownership and lease expiry;
- use fencing tokens to reject stale owners;
- design a scheduled job that remains safe during pauses and retries.

## Why This Lesson Matters
A payment capture request reaches a provider. The provider captures the money, but the response is lost. The caller retries. Without a stable idempotency mechanism, the customer may be charged twice. Separately, a worker acquires a lock, pauses for several minutes, and resumes after its lease expires. Another worker may now own the job. Both problems arise because a process cannot assume its local view of the world is current.

## Idempotency and Request Identity
An operation is **idempotent** when repeating it with the same logical input has the same intended effect as performing it once. Setting a profile field to a particular value is naturally idempotent. Adding $10 to a balance is not: repeating the increment adds another $10.

An **idempotency key** is a caller-supplied identifier for one logical operation, such as a checkout attempt. The server scopes it to the authenticated account and operation type, stores the result, and returns the original result for a valid replay. The key must be generated once and reused across retries; generating a new key on each retry defeats deduplication.

A robust record commonly includes:
- tenant/account and operation scope;
- idempotency key;
- canonical request fingerprint or payload hash;
- processing state (in progress, succeeded, failed/retryable);
- stable response or result reference;
- creation and expiry timestamps.

If the same key arrives with a different payload, reject it as a conflict. Otherwise a client could accidentally reuse a key for a different amount or order and receive an unrelated result.

## Atomic Deduplication
The check-and-create operation must itself be atomic. A naïve sequence—query whether key exists, then insert—allows two concurrent requests to both observe absence. Use a unique constraint over the key scope and let the database arbitrate. Store the business result and idempotency result in one local transaction when they share a database.

Example table:

    CREATE TABLE idempotency_records (
      tenant_id text NOT NULL,
      operation text NOT NULL,
      idempotency_key text NOT NULL,
      request_hash text NOT NULL,
      state text NOT NULL,
      response_ref text,
      created_at timestamptz NOT NULL DEFAULT now(),
      expires_at timestamptz NOT NULL,
      PRIMARY KEY (tenant_id, operation, idempotency_key)
    );

The first request claims the key and performs the operation. Concurrent duplicates wait, receive an in-progress response, or fetch the completed result according to the API contract. Do not let a duplicate execute the side effect independently.

For external payment providers, pass a stable provider idempotency key where supported and persist the provider's reference. If the outcome is ambiguous, query/reconcile before issuing a new logical capture. Your local record cannot atomically commit with a remote provider, so model uncertainty explicitly.

## Deduplication Retention
Deduplication records consume storage. Keeping every record forever is expensive; deleting too early can allow a delayed retry or replay to repeat a side effect. Choose retention from the maximum retry horizon, message retention/replay policy, provider key lifetime, business risk and reconciliation window. For financial actions, preserve durable business identifiers and audit records even after the short-lived API cache expires.

Do not confuse deduplication with exactly-once delivery. Networks and brokers can deliver more than once. The practical goal is often effectively-once business effects: at-least-once delivery combined with durable deduplication and an atomic state change.

## Distributed Locks and Leases
A **distributed lock** attempts to ensure one worker at a time owns a critical section across processes. A **lease** is a lock with an expiry time. Leases recover from crashed owners, but expiry creates a dangerous possibility: a paused owner can resume after another owner has acquired the lease.

Example:
1. Worker A acquires a lease.
2. A pauses due to a long stop-the-world pause or network partition.
3. Lease expires.
4. Worker B acquires a new lease and writes current output.
5. A resumes and writes stale output.

A lock service may correctly report B as owner, yet the protected storage may still accept A's late write unless the storage layer can reject it. This is why “we have a lock” is not a complete correctness argument.

## Fencing Tokens
A **fencing token** is a monotonically increasing number issued on each new ownership grant. The protected resource remembers the highest token it has accepted and rejects writes carrying an older token.

For example, A receives token 41, pauses, and its lease expires. B receives token 42 and writes. When A resumes with token 41, the storage service rejects it because 41 is less than the highest accepted token, 42. The check must happen at the resource being protected, not only in the worker's memory.

Fencing requires a trustworthy token allocator and a resource that validates tokens atomically with writes. If the downstream resource cannot enforce this, prefer designs that avoid depending on exclusive ownership: idempotent operations, compare-and-swap version checks, unique work claims, partition ownership with epochs, or a single-writer architecture.

## Worked Example: Payment Capture and Scheduled Jobs
For payment capture, use a stable order/payment-attempt identifier and provider idempotency key. Store the attempt state as CREATED, SUBMITTED, CONFIRMED, FAILED or UNKNOWN. On timeout, keep UNKNOWN until provider lookup or reconciliation resolves the outcome. Do not create a fresh attempt merely because the caller did not receive a response.

For a scheduled settlement job, store a durable job-run record with a unique period key, such as settlement date plus merchant. A lease can reduce concurrent work. Each ownership grant receives a new fencing token; every output write checks that token. Persist progress in bounded chunks so a restart can resume safely. Make each chunk idempotent.

## Practical Activity
Design a daily invoice-generation job run by multiple workers. Specify:
- unique key for a logical run and each output item;
- lock/lease duration and renewal policy;
- behavior if a worker pauses past expiry;
- fencing-token allocation and storage-side validation;
- dedup retention based on retry/replay windows;
- reconciliation for an uncertain external side effect.

## Common Mistakes and Misconceptions
- **“A lease cannot expire while its owner is paused.”** The lease service does not know whether a process is paused or dead. Enforce fencing at the resource.
- **“A unique key makes every request safe.”** It must be scoped, bound to a payload fingerprint and committed atomically with the result.
- **“Keep deduplication records forever.”** Storage grows without bound. Set retention from retry, replay and business-risk windows; retain permanent audit/business records separately.
- **“Exactly once means no duplicates exist.”** Delivery may duplicate. Ensure repeated processing has one intended business effect.

## Knowledge Check With Answer Guidance
1. **What if the old lock owner resumes after expiry?** Its stale fencing token must be rejected by the protected resource.
2. **Why reject the same key with a different payload?** A key identifies one logical operation; reusing it for a different amount or order is ambiguous and unsafe.
3. **Why is a unique database constraint needed?** It arbitrates simultaneous claims; application-side check-then-insert is racy.
4. **How long should deduplication state live?** At least as long as valid retries and replays can arrive, adjusted for provider and business reconciliation requirements.

## Assessment and Expected Learning Outcome
Submit a design for a multi-worker scheduled job. Include its key schema, unique constraints, state machine, lease lifecycle, fencing check, retry policy and recovery plan. Explain which component enforces each guarantee.

## Glossary
- **Idempotency:** repeated equivalent operation has one intended effect.
- **Fingerprint:** stable digest/representation of the request payload.
- **Deduplication:** recognizing and suppressing repeated logical work.
- **Lease:** time-limited ownership grant.
- **Fencing token:** increasing ownership number used to reject stale writers.
- **Effectively once:** repeated delivery produces one intended business effect through durable safeguards.

## Further Reading
- AWS Prescriptive Guidance, Transactional outbox and duplicate messages: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
- Stripe API idempotent requests: https://docs.stripe.com/api/idempotent_requests
- PostgreSQL unique constraints: https://www.postgresql.org/docs/current/ddl-constraints.html
- Martin Kleppmann, How to do distributed locking: https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html

## Topic-Specific Visual
![Lock sequence shows stale owner risk and fencing protection.](../assets/svg/03-idempotency-deduplication-locks-and-coordination.svg)

## Status
- Manuscript: in-progress; unpublished.
- SVG: existing dedicated asset referenced.
- Review, link validation, XML/render validation and repository checks remain outstanding.
