---
lesson_id: SYSTEM-DESIGN-CH05-L02
title: "HTTP Semantics, Idempotency and Error Design"
chapter_id: SYSTEM-DESIGN-CH05
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 40
order: 2
tags: "system-design,api,http,reliability"
---

# HTTP Semantics, Idempotency and Error Design

## Lesson Summary

A distributed client cannot always tell whether a request reached the server or whether the response was lost. Correct HTTP semantics and deliberate idempotency rules prevent retries from turning uncertainty into duplicate business actions. This lesson designs safe payment-intent creation and useful error responses.

## Why This Lesson Matters

Networks fail in the middle of operations. A client may send a request, the server may commit it, and the connection may disappear before the response reaches the client. The client sees a timeout, not proof of failure. Retry behavior is therefore part of API correctness, not merely a client-library detail.

## Prerequisites

- Chapter 2: HTTP methods, status codes, request headers and response bodies.
- Chapter 3: business invariants and failure requirements.
- Lesson 5.1: resources and API contracts.

## Learning Objectives

By the end, you should be able to:
- distinguish safe methods from idempotent methods;
- choose status codes that preserve HTTP meaning;
- design structured validation and domain errors;
- explain how an idempotency key protects a retried write;
- identify key scope, retention, concurrency and replay requirements.

## Safe and Idempotent Are Different Properties

A method is **safe** when the client is not requesting a state change. GET is defined as safe; it should retrieve a representation rather than trigger a business mutation. Safe does not mean that no logs, metrics or incidental server state change.

A method is **idempotent** when repeating the same request has the same intended effect on server state as performing it once. GET, HEAD, PUT and DELETE are defined as idempotent in HTTP semantics. POST is not inherently idempotent. PATCH is not automatically idempotent either; its effect depends on the patch operation and contract.

Consider `PUT /profiles/42` with the same complete representation sent repeatedly: the final profile state is the same. A DELETE repeated after the first deletion may return a different status, but the intended state remains deleted. Idempotency concerns intended effect, not necessarily byte-for-byte identical responses.

A safe request is also idempotent, but an idempotent request is not necessarily safe. DELETE is the standard example: it changes state but repeating it does not further change the intended state.

## Status Codes and Domain Errors

Status codes communicate broad protocol outcomes. Use them consistently:
- **200 OK:** the request succeeded and a response representation is returned.
- **201 Created:** a resource was created; a Location header can identify it.
- **202 Accepted:** processing was accepted but is not yet complete.
- **204 No Content:** the operation succeeded and no response body is needed.
- **400 Bad Request:** the request is malformed or cannot be processed as sent.
- **401 Unauthorized:** authentication is missing or invalid; the response should explain the authentication challenge.
- **403 Forbidden:** the caller is understood but is not permitted to perform the action.
- **404 Not Found:** the resource is not available at the requested target; APIs may use it to avoid disclosing existence.
- **409 Conflict:** the request conflicts with current resource state, such as a duplicate business operation.
- **422 Unprocessable Content:** the content is syntactically understood but fails application-level validation.
- **429 Too Many Requests:** the client exceeded a rate or quota limit.
- **500 Internal Server Error:** an unexpected server failure.
- **503 Service Unavailable:** the service is temporarily unable to handle the request.

Do not encode every failure as 200 with `{"success":false}`. That hides failures from generic HTTP clients, metrics and intermediaries. Nor should every business rule violation become 500; expected client errors should be distinguishable from unexpected server faults.

## A Consistent Error Contract

RFC 9457 defines Problem Details for HTTP APIs. Its standard members include `type`, `title`, `status`, `detail` and `instance`. An API may add extension members, such as a stable application error code or a list of field violations. Human-readable detail should not be the only thing a client relies on; messages can change or be localized.

Example:

```json
{
  "type": "https://api.example.com/problems/invalid-request",
  "title": "Request validation failed",
  "status": 422,
  "detail": "One or more fields are invalid.",
  "instance": "/v1/payment-intents",
  "code": "VALIDATION_FAILED",
  "errors": [
    {
      "field": "amount",
      "code": "must_be_positive",
      "message": "Amount must be greater than zero."
    }
  ]
}
```

The HTTP response status must agree with the `status` member. Avoid exposing stack traces, SQL, internal hostnames, secrets, card data or other sensitive implementation details. Include a request or trace identifier where it helps support staff correlate the event, but do not expose confidential diagnostic data.

## Idempotency Keys: Making a Retry Safe

For a non-idempotent operation such as creating a payment intent, an API can define an idempotency-key mechanism. The client generates a high-entropy key for one logical operation and sends the same key on every retry of that operation.

A robust server flow:
1. Authenticate the caller and determine the key's scope.
2. Validate the key format and compute a request fingerprint from the relevant payload.
3. Atomically reserve the key in durable storage under a uniqueness constraint.
4. If the key is new, execute the business operation and persist the outcome.
5. If the same key and same fingerprint already completed, return the stored outcome.
6. If the same key is currently processing, return a documented in-progress response or wait safely.
7. If the same key is reused with a different payload, reject it as a conflict.
8. Retain the record long enough to cover the documented retry window and relevant delayed client behavior.

The key must be associated with an appropriate scope, such as merchant/account and operation. A globally unique key is not a substitute for authorization. A different customer must not be able to retrieve another customer's stored response by guessing a key.

A database uniqueness constraint is important because two concurrent retries can arrive at nearly the same time. A read-then-insert sequence without atomic protection can allow both requests to believe they own the key. The key reservation and business effect need a transaction or carefully designed coordination boundary. If the external payment processor is involved, propagate a stable idempotency reference to it where supported, and reconcile uncertain outcomes rather than blindly creating another charge.

## Worked Example: Payment-Intent Creation

A checkout client sends:

```http
POST /v1/payment-intents
Idempotency-Key: 8d6f3a1c-unique-operation-token
Content-Type: application/json

{"orderId":"ord_91","amount":2499,"currency":"INR"}
```

Assume amount is expressed in the smallest currency unit (paise) and currency is explicit. The server checks that the order belongs to the authenticated account, that the amount matches the payable order total and that the order can be paid. It stores the idempotency record and creates one payment intent.

Suppose the server commits the intent but the response is lost. The client retries with the same key and same request. The server finds the completed record and returns the original intent identifier. No second intent is created.

If the client generates a new key on every retry, the server sees new logical operations and may create duplicates. If the client reuses the same key for a different order or amount, the server should reject the mismatch. Idempotency protects a defined logical operation; it does not make arbitrary requests safe.

## Practical Activity

Specify checkout error and retry rules. Include:
- which operations are safe or idempotent;
- the status code and Problem Details shape for validation, authorization, conflict, rate limit and server failure;
- idempotency-key scope and retention;
- behavior for same key/same body, same key/different body and concurrent duplicate requests;
- what the client should do after a timeout with unknown outcome.

**Expected artefact:** a retry decision table and two example error responses.

## Common Mistakes and Misconceptions

- **Assuming POST is retry-safe:** a timeout does not tell the client whether the operation committed. Use an explicit idempotency contract for operations that require it.
- **Generating a new key for each retry:** this defeats deduplication. Generate once per logical action and persist it until the outcome is known.
- **Treating idempotency as exactly-once delivery:** networks and distributed systems do not provide a universal exactly-once guarantee. A durable deduplication record plus idempotent downstream effects can make a business operation effectively-once within a defined scope.
- **Returning internal exceptions:** this leaks sensitive information and couples clients to implementation details. Return stable public errors and log diagnostic detail privately.
- **Ignoring concurrent duplicates:** a check followed by a separate insert can race. Use atomic reservation or uniqueness enforcement.
- **Replaying without authorization:** verify the caller and scope before returning a stored result.

## Knowledge Check

1. How can DELETE be idempotent while still changing state?
2. Does a timeout prove that a payment failed?
3. What should happen when a key is reused with a different request body?
4. Why is an atomic uniqueness constraint useful?

**Answer guidance:** Idempotency concerns the intended final effect, not whether the first request changed state. A timeout leaves the outcome unknown. A changed payload under the same key should be rejected. Atomic uniqueness prevents concurrent requests from both claiming the same key.

## Assessment and Expected Learning Outcome

You should be able to explain the distinction between safe and idempotent, map common failures to HTTP status codes, design machine-readable errors and describe the lifecycle of an idempotency key. Your retry policy must handle response loss, concurrent requests and payload mismatch.

## Glossary

- **Safe method:** An HTTP method whose requested semantics do not change server state.
- **Idempotent:** Repeating an operation has the same intended state effect as doing it once.
- **Retry:** Repeating a request after an uncertain or transient outcome.
- **Idempotency key:** A client-provided token used to recognize retries of one logical operation.
- **Request fingerprint:** A stable representation or digest of the relevant request parameters.
- **Replay:** Returning a previously stored result for a duplicate logical request.
- **Problem Details:** A standard structure for machine-readable HTTP API errors.

## Further Reading

- RFC 9110 — HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110.html
- RFC 9457 — Problem Details for HTTP APIs: https://www.rfc-editor.org/rfc/rfc9457.html
- RFC 5789 — PATCH Method for HTTP: https://www.rfc-editor.org/rfc/rfc5789.html

## Topic-Specific Visual

![HTTP Semantics, Idempotency and Error Design: retry requests pass through atomic key lookup and either execute once or replay a stored result.](../assets/svg/02-http-semantics-idempotency-and-error-design.svg)

**Figure 5.2:** The idempotency key turns repeated delivery of one logical operation into one durable business effect.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
