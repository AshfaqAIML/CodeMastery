---
lesson_id: SYSTEM-DESIGN-CH20-L03
title: "Design Notifications and Webhook Delivery"
chapter_id: SYSTEM-DESIGN-CH20
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 45
order: 3
tags: "system-design,notifications,webhooks,queues,reliability"
---

# Design Notifications and Webhook Delivery

## Lesson Summary
A notification system converts a business event into one or more user-facing delivery attempts across email, push, SMS or webhooks. Reliable design separates the business transaction from provider delivery, stores notification intent, applies user preferences, retries transient failures and records delivery history. It must not assume a provider delivers exactly once or that acceptance by a provider proves a message reached a human.

## Prerequisites
Understand asynchronous queues, transactions, retries, idempotency, authentication, user preferences and service boundaries. A webhook is an HTTP callback sent to a customer-controlled endpoint when an event occurs.

## Learning Objectives
- separate business event, notification intent, template and delivery attempt;
- design channel fan-out and preference evaluation;
- use a durable queue and workers with retry and deduplication;
- secure webhooks using signatures and replay protection;
- distinguish queued, accepted, delivered, bounced and failed states.

## Concept Coverage and Teaching Notes

### Notification intent and templates
A business event describes something that occurred, such as order paid or package dispatched. A notification intent states that a recipient should be informed about that event. Keep intent separate from the final rendered message: the same event may produce email, push and SMS content, or no message because preferences or policy suppress a channel.

Persist enough context to retry and audit delivery: intent ID, event ID, recipient identity, notification category, locale, template version, template variables or stable reference, creation time and correlation ID. Avoid storing more personal data than necessary. Template variables must be safely encoded for the output context. Do not let arbitrary user content become trusted HTML or webhook headers.

Templates should be versioned. A retry should use a defined template version and consistent event data, not an accidental mixture of a new template and stale variables. Separate essential transactional notifications from optional marketing messages. Consent, opt-out and legal rules may differ; check applicable policy and jurisdiction rather than assuming one preference flag covers every message type.

### Channel fan-out and preference
One notification intent may fan out to multiple channels. The system should evaluate recipient preferences, verified contact methods, quiet hours, locale, channel availability and message category before scheduling delivery. Preferences should be checked at a defined point: at intent creation, at dispatch, or both for revocable consent. Define what happens if a user opts out while a message is queued.

Channel choice is not simply send everything everywhere. A critical order receipt may have an essential email route, while a non-urgent update might use push only. SMS is often more expensive and intrusive, so reserve it for appropriate use. Channel fan-out can increase provider cost and duplicate user interruption; specify fallback behaviour, such as email if push is unavailable, and ensure fallback is not interpreted as permission to bypass opt-out.

Model a delivery attempt separately from the intent. One intent may have several channel attempts and retries. Track provider message ID, attempt number, scheduled time, provider response, next retry and final state.

### Queue workers, provider interfaces and delivery receipts
The business request should not wait for an external email or SMS provider. Persist the business state and notification intent, then publish work for a worker. The transactional outbox pattern can store the business update and an outbox event in the same database transaction. A relay publishes the event later. This avoids the dual-write failure where the order is committed but the event is lost, or an event is sent for a transaction that rolls back.

Workers should use bounded concurrency, per-provider rate limits, backpressure and circuit breakers. Each delivery attempt should have a timeout and provider-specific classification. A transient timeout, 429 or temporary provider failure may be retried with exponential backoff and jitter. A permanent invalid address or unsupported destination should be marked failed or require correction. Avoid retry storms and respect provider retry-after guidance.

Provider acceptance is not the same as delivery. An email provider may accept a message and later report a bounce; a push service may accept a notification without proving it was seen. Store lifecycle states such as queued, sending, accepted, delivered, bounced, suppressed, failed and exhausted, and define exactly which state each provider can confirm. Delivery receipts or status callbacks should be authenticated and deduplicated.

### Webhooks, signing and history
A webhook subscription includes an owner, endpoint URL, enabled events, signing secret, retry policy and status. Verify ownership of an endpoint before sending sensitive events. Prevent server-side request forgery: restrict destinations, block private/link-local/loopback addresses where appropriate, validate redirects and apply egress policy. Endpoint changes should be audited.

Sign the request body using a per-endpoint secret and a standard MAC such as HMAC-SHA-256. Include a timestamp and event or delivery identifier in the signed input. The receiver recomputes the signature over the exact bytes, verifies the timestamp tolerance and stores the event ID to prevent duplicate processing. Compare signatures using a constant-time comparison. Rotate secrets with an overlap process and provide a clear verification procedure.

Webhook delivery is normally at-least-once: timeouts and network failures make it impossible for the sender to know whether the receiver committed the side effect. Retry with the same event ID and a stable payload; customers must handle duplicates idempotently. Keep a delivery history with status, attempt timestamps, response class, next retry and redacted diagnostic details. Do not store or expose signing secrets in delivery logs.

## Worked Example
**Scenario:** Send order updates via email, push and SMS.

An order is confirmed. The checkout transaction records the order and an outbox event in one commit. A relay publishes the event. The notification service creates one intent with a stable event/intent ID and checks the recipient's notification category and verified channels. The system creates email and push attempts; SMS is selected only when the user's policy or criticality rule requires it.

A worker renders a versioned template and sends through a provider adapter. It stores the provider's acceptance response but does not mark the message as read. If a provider times out, the worker retries according to policy using the same logical idempotency/delivery key where supported. A provider receipt later updates delivery status. If the user opted out of promotional SMS while the message waited in the queue, the dispatch policy re-check suppresses it if the category is revocable marketing.

For a customer's webhook, the service creates a delivery record for the order event, signs the payload, sends it with a timestamp and event ID, and records the response. If the client times out after the customer has processed the event, the same event is retried. The receiving application stores event IDs under a unique constraint and returns success for a previously processed event rather than repeating the side effect.

## Practical Activity
Design webhook delivery with signing, retry and history. Include subscription ownership, endpoint verification, allowed destinations, signing-key rotation, event schema/versioning, unique delivery ID, HMAC input, timestamp tolerance, timeout, exponential backoff with jitter, retry cap, dead-letter/manual replay, customer idempotency guidance and status history. Show how an outbox preserves the triggering business event if the notification service is unavailable.

## Common Mistakes and Misconceptions
- **Send inside the critical transaction:** provider latency or failure can delay or roll back core business work.
- **Assume the provider delivers exactly once:** retries and timeouts create duplicates; design idempotent receivers.
- **Treat provider acceptance as human delivery:** distinguish accepted, delivered, bounced and seen.
- **Ignore preference changes:** evaluate consent and category rules at the appropriate dispatch point.
- **Retry permanent errors forever:** classify failures and stop or route invalid destinations for correction.
- **Sign only a mutable subset of the payload:** sign the exact body and relevant timestamp/event context.
- **Expose webhook secrets in logs:** redact credentials and protect delivery history.
- **Allow arbitrary webhook endpoints:** validate destination and enforce outbound network controls.

## Knowledge Check With Answer Guidance
1. **Why persist notification intent?** It makes the intended communication durable and retryable independently of the original request and provider availability.
2. **How distinguish transient errors?** Classify provider responses and timeouts using documented semantics; retry temporary failures with bounded backoff and stop on permanent errors.
3. **Why use an outbox?** It commits the business update and publish intent atomically in one database transaction.
4. **Why does a receiver need event deduplication?** The sender may retry after an uncertain timeout even if the receiver already processed the event.
5. **Does provider acceptance prove delivery?** No. It means the provider accepted responsibility for processing; later delivery or bounce evidence may differ by channel.

## Assessment and Expected Learning Outcome
Submit the notification state model, event/intent schema, channel policy, outbox flow and webhook delivery contract. A successful design preserves business events, applies user preferences, retries transient failures safely, authenticates callbacks and distinguishes provider acceptance from final delivery evidence.

## Glossary
- **Notification intent:** Durable instruction to inform a recipient about an event.
- **Template version:** Stable version of message rendering rules.
- **Channel fan-out:** Creation of separate delivery work for multiple channels.
- **Transactional outbox:** Pattern that commits business state and event intent together.
- **Delivery receipt:** Provider or endpoint evidence about a delivery attempt.
- **Webhook:** HTTP callback sent to a registered endpoint.
- **HMAC:** Keyed message authentication code.
- **At-least-once delivery:** A message may be delivered more than once; consumers must tolerate duplicates.
- **Dead-letter queue:** Destination for messages that exhausted normal processing.

## Further Reading
- AWS Prescriptive Guidance, Transactional Outbox Pattern: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
- Stripe Webhooks, Handling Retries and Duplicate Events: https://docs.stripe.com/webhooks
- GitHub Webhook Best Practices: https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks
- OWASP Server-Side Request Forgery Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
- RFC 2104, HMAC: https://www.rfc-editor.org/rfc/rfc2104

## Topic-Specific Visual
![Design Notifications and Webhook Delivery: Notification pipeline from event through preferences to delivery receipt.](../assets/svg/03-design-notifications-and-webhook-delivery.svg)

**Figure 20.3:** Follow the durable event through notification intent and preference evaluation to channel-specific workers and delivery receipts. Retries and webhook history are separate from the original business transaction.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
