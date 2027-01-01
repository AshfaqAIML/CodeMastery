---
lesson_id: SYSTEM-DESIGN-CH19-L02
title: "Rate Limiting, Deduplication and Abuse Controls"
chapter_id: SYSTEM-DESIGN-CH19
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 40
order: 2
tags: "system-design,rate-limiting,quotas,idempotency,abuse-controls"
---

# Rate Limiting, Deduplication and Abuse Controls

## Lesson Summary
Rate limiting controls how quickly callers may consume a service. Quotas limit consumption across a longer accounting period or resource budget. Deduplication prevents the same logical operation from being applied repeatedly. These mechanisms solve different problems: limits protect capacity and fairness, while idempotency and replay controls protect correctness when requests are repeated.

## Prerequisites
Understand HTTP APIs, authentication, tenants, queues, retries and payment/order state. A rate limiter decides whether a request is admitted now. An idempotency mechanism associates repeated attempts with one logical operation.

## Learning Objectives
- compare fixed-window, sliding-window, token-bucket and leaky-bucket algorithms;
- define limits by account, tenant, resource and cost;
- understand distributed limiter consistency and failure policy;
- design idempotency keys, deduplication records and safe replay;
- distinguish abuse controls from authentication and authorization.

## Concept Coverage and Teaching Notes

### Fixed and sliding windows
A fixed-window counter allows at most N requests within a time bucket, such as 100 per minute. It is simple and memory-efficient, but a caller can send nearly N requests just before a boundary and another N just after it. A nominal 100-per-minute limit can therefore permit close to 200 requests in a few seconds around a boundary.

A sliding-window log stores timestamps for recent requests and counts those still inside the rolling interval. It gives precise rolling limits but uses more state and work. A sliding-window counter approximates a rolling window using current and previous bucket counts weighted by elapsed time. It reduces boundary bursts without storing every timestamp, at the cost of approximation.

Choose the algorithm based on desired burst tolerance, precision, state cost and expected traffic. A coarse fixed window can be sufficient for low-risk reporting. A public expensive search endpoint may need smoother admission and tighter concurrency limits.

### Token bucket and leaky bucket
A token bucket has a capacity and a refill rate. A request consumes tokens; when the bucket is empty, the request is delayed or rejected. The bucket permits a short burst up to its capacity while controlling the average sustained rate. For example, a bucket holding 60 tokens and refilling at 2 tokens per second can admit a burst of up to 60 requests when full, then sustain around 2 requests per second over time, subject to token cost and implementation details.

A leaky bucket models a queue drained at a steady rate. Incoming work may be buffered, then processed at a fixed rate; once the queue is full, new requests are rejected. This smooths output and is useful for protecting a downstream system that requires controlled throughput. It can add queueing latency and needs a maximum queue age and size.

Token bucket is useful when legitimate bursts should pass while long-term rate remains bounded. Leaky bucket is useful when output smoothing matters. Neither permits unlimited work: set queue, time and cost limits, and provide a clear rejection or retry-after response.

### Per-user and per-tenant quotas
A limit can be based on source IP, authenticated account, tenant, API key, route, resource, or a combination. IP-only controls are weak as a fairness model: many users may share NAT addresses, and attackers can distribute requests across addresses. Identity-based limits can be evaded through account creation, so combine signals and consider risk.

Use separate controls for different resources: requests per second, concurrent jobs, bytes uploaded, export size, search cost, messages published or storage consumed. Apply tenant quotas to isolate noisy neighbours and prevent one customer consuming shared capacity. A paid plan may have higher limits, but every tier still needs hard safety ceilings. Authorization decides what an identity may access; rate limiting decides how much work it may request.

A distributed limiter may need atomic state across application instances. A central datastore or gateway can coordinate tokens, but introduces latency and a dependency. Local counters are faster but allow aggregate overshoot across replicas. Choose whether to fail open or closed if the limiter is unavailable based on endpoint risk. For a non-critical read, a bounded local fallback may be reasonable; for a costly export or financial side effect, rejecting or delaying may be safer. Make the policy explicit and monitor limiter failures.

### Deduplication, idempotency and replay
A network timeout does not tell the caller whether the server completed the operation. The caller may retry after the server commits but before the response arrives. Idempotency makes repeated attempts with the same logical key produce one effect and a stable response.

An idempotency record should bind a key to the authenticated principal or tenant, operation and request fingerprint. The first request creates an in-progress record; after the operation completes, the system stores the result or reference. A retry with the same key and same request returns the stored result or current state. Reuse of the same key with a different payload should be rejected as a conflict, not silently treated as a new operation.

Deduplication has a scope and a time horizon. Define key entropy, ownership, expiry, concurrency semantics, result retention and what happens if a worker crashes between the side effect and recording completion. For asynchronous workflows, use a transactional outbox or inbox/deduplication record where appropriate. Exactly-once delivery across arbitrary networks is not achieved by a key alone; systems typically combine at-least-once delivery with idempotent processing and durable state.

Replay protection is also a security concern. Signed requests, nonces, timestamps and sequence numbers may help reject stale or duplicated messages, but clock skew, legitimate retries and key rotation must be considered.

## Worked Example
**Scenario:** Protect search from scraping while allowing legitimate bursts.

Assume a search API has a normal authenticated-user rate around one request per second, but a user may legitimately issue several queries while refining filters. Use a per-account token bucket with capacity 20 and refill rate 2 tokens per second. A short burst of 10 requests is admitted; after that burst, one new token arrives every half second. Add a per-tenant aggregate limit and a concurrency cap for expensive searches. Enforce separate byte and result-page limits so a low request count cannot trigger enormous work.

Do not treat the example numbers as universal. Measure search CPU, database load, index cost, response time and legitimate client behaviour before choosing limits. Return a clear 429 response with a Retry-After hint where appropriate. Apply IP-based anomaly detection as an additional abuse signal, not the sole quota identity.

For payments, use a separate idempotency key per logical checkout/payment attempt. The payment service stores the key, principal, request fingerprint and outcome. If the client times out and retries with the same key, the service returns or resumes the original operation. If the key is reused with a different amount or currency, reject it. Rate limiting protects the provider and your service; idempotency prevents duplicate authorization or capture. Neither replaces the other.

## Practical Activity
Specify tiered quotas and payment idempotency. Include per-account and per-tenant request limits, concurrency and cost caps, burst allowance, retry-after behaviour, limiter datastore failure policy and a load test. Define an idempotency record schema, request fingerprint, in-progress state, completed result, expiry, conflict response and crash-recovery plan. Test concurrent duplicate requests and key reuse with a changed payload.

## Common Mistakes and Misconceptions
- **Limit only by IP:** NAT and distributed callers make IP a poor fairness identity. Combine account, tenant, resource and IP signals.
- **Treat a rate limit as authorization:** a caller under quota may still be forbidden from accessing a resource.
- **Use a fixed window without considering boundary bursts:** choose sliding or token-based behaviour when burst shape matters.
- **Queue forever under a leaky bucket:** bounded queues and deadlines are required to protect latency and memory.
- **Assume deduplication means exactly once:** define durable state and side-effect boundaries; retries and crashes still need handling.
- **Use one idempotency key for unrelated actions:** scope keys to principal, operation and request fingerprint.
- **Retry with a new key after timeout:** this may create a second payment or order.

## Knowledge Check With Answer Guidance
1. **How does a token bucket allow bursts?** Tokens accumulate up to a capacity while the refill rate controls sustained average admission.
2. **How does deduplication differ from rate limiting?** Rate limiting controls admission volume; deduplication recognises repeated logical operations and prevents repeated effects.
3. **Why is IP-only limiting insufficient?** Multiple legitimate users may share an address, while an attacker may distribute requests across addresses.
4. **Why reject a reused idempotency key with a different payload?** The key represents one logical operation; accepting changed input would make the result ambiguous and unsafe.

## Assessment and Expected Learning Outcome
Submit the quota design, limiter failure policy and idempotency state machine. A successful submission chooses algorithms for the workload, controls both burst and sustained resource use, defines tenant fairness and makes retry behaviour safe for side effects.

## Glossary
- **Rate limit:** Maximum rate at which requests are admitted.
- **Quota:** Resource or usage allowance over a defined period or budget.
- **Fixed window:** Counter reset at fixed time boundaries.
- **Sliding window:** Rolling interval used to count recent requests.
- **Token bucket:** Burst-capable rate limiter with bounded tokens and refill rate.
- **Leaky bucket:** Queue or admission model that smooths output at a controlled rate.
- **Idempotency key:** Identifier for repeated attempts of one logical operation.
- **Request fingerprint:** Stable representation used to detect changed input for an existing key.
- **Replay:** Re-submission of a previously observed request or message.

## Further Reading
- AWS Well-Architected, Throttle Requests: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel_mitigate_interaction_failure_throttle_requests.html
- AWS Prescriptive Guidance, Retry with Backoff: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html
- RFC 6585, Additional HTTP Status Codes (429): https://www.rfc-editor.org/rfc/rfc6585
- Stripe, Idempotent Requests: https://docs.stripe.com/api/idempotent_requests
- Redis, Rate Limiting: https://redis.io/docs/latest/develop/use/patterns/rate-limiting/

## Topic-Specific Visual
![Rate Limiting, Deduplication and Abuse Controls: Rate-limit algorithms compared by burst handling and replenishment.](../assets/svg/02-rate-limiting-deduplication-and-abuse-controls.svg)

**Figure 19.2:** Compare algorithms by boundary behaviour, burst allowance and output smoothing. Follow the separate path from rate admission to durable deduplication and replay handling.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
