---
lesson_id: SYSTEM-DESIGN-CH01-L04
title: "Chapter 4 — APIs and System Interfaces"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 71
order: 4
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-4-apis-and-system-interfaces"
---

**Summary.** Imagine you are building TaskTracker. Users need to: create tasks, view tasks, update tasks, delete tasks, mark tasks as done.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what an API is,
- what an endpoint is,
- what a resource is,
- what HTTP methods mean,
- how to design clean URLs,
- how request bodies and response bodies work,
- what headers are used for,
- what JSON is and why APIs use it,
- what status codes mean,
- how to design errors consistently,
- what authentication and authorization mean at the API level,

---

# Chapter 4 — APIs and System Interfaces

In Chapter 2, you learned how a browser or mobile app sends an HTTP request to a server.

In Chapter 3, you learned how to clarify requirements and estimate scale before designing a system.

Now we need to connect those two ideas.

A backend system must expose its functionality in a way that clients can use safely, predictably, and efficiently.

That exposed functionality is usually described by an API.

This chapter teaches you what an API is, how to design one, and why API decisions strongly affect the rest of the system architecture.

An API is not just a technical detail.

It is a contract.

It defines:

- what operations the system supports,

- what inputs are allowed,

- what outputs are returned,

- what errors look like,

- how clients authenticate,

- how requests can be retried safely,

- how large responses are controlled,

- how the system can evolve without breaking clients.

If the API is poorly designed, the whole system becomes harder to scale, secure, debug, and maintain.

If the API is well designed, many architectural problems become easier to reason about.

## Why This Matters

Imagine you are building TaskTracker.

Users need to:

- create tasks,

- view tasks,

- update tasks,

- delete tasks,

- mark tasks as done.

Now imagine multiple clients need to use the same backend:

- web browser,

- mobile app,

- desktop app,

- admin dashboard,

- third-party integration,

- internal service.

If each client invents its own way to talk to the backend, the system becomes chaotic.

One client may send:

`/createTask`

Another may send:

`/addTask`

Another may send:

`/doAction?action=create`

This creates problems:

- inconsistent behavior,

- duplicated logic,

- hard-to-test interfaces,

- unclear errors,

- difficult caching,

- difficult security,

- difficult monitoring,

- difficult evolution.

A well-designed API gives all clients one clear contract.

For example:

```text
POST /v1/tasks
GET /v1/tasks
GET /v1/tasks/{task_id}
PATCH /v1/tasks/{task_id}
DELETE /v1/tasks/{task_id}

```

This is not just prettier.

It affects the entire architecture.

Good API design helps answer questions like:

- Which requests can be cached?

- Which requests are safe to retry?

- Which requests change data?

- Which requests should be rate limited?

- Which requests need strong authorization?

- Which requests may become bottlenecks?

- Which requests should be asynchronous?

- How do we evolve the system without breaking clients?

System design is deeply connected to API design.

## Prerequisites

Before reading this chapter, you should understand:

- what a client is,

- what a server is,

- what a request and response are,

- what HTTP is,

- what HTTPS is,

- what a URL is,

- what headers and bodies are,

- basic status codes,

- functional and non-functional requirements,

- simple traffic estimation.

If you read Chapters 1–3, you are ready.

# Start With a Real-World Problem

Suppose your team builds TaskTracker.

At first, there is only one web client.

The developer creates an endpoint:

`POST /createTask`

It accepts form data:

`title=Study+system+design`

It returns HTML.

This may work initially.

Then a mobile app team joins.

They want JSON, not HTML.

So another endpoint appears:

`POST /mobile/createTask`

Then an internal admin tool needs to create tasks on behalf of users.

So another endpoint appears:

`POST /admin/createTask`

Then someone wants to update a task.

They add:

`POST /updateTask`

Then someone wants to delete a task.

They add:

`POST /deleteTask`

Soon the API looks like this:

- POST /createTask

- POST /updateTask

- POST /deleteTask

- POST /getTasks

- POST /markDone

- POST /mobile/createTask

- POST /admin/createTask

This is a common beginner mistake.

Every action becomes a new verb-based endpoint.

The API becomes hard to understand, hard to secure, hard to cache, and hard to evolve.

Now ask:

What happens when traffic grows?

What happens when a client retries a failed request?

What happens when we need to version the API?

What happens when we need rate limiting?

What happens when we need to add pagination?

What happens when we need to support third-party developers?

A weak API makes all of these harder.

A better API starts with resources and consistent operations.

For example:

```text
GET    /v1/tasks
POST   /v1/tasks
GET    /v1/tasks/{task_id}
PATCH  /v1/tasks/{task_id}
DELETE /v1/tasks/{task_id}

```

This is simpler, more predictable, and easier to operate.

But the important lesson is not “always use this style.”

The important lesson is:

API design defines the boundary between clients and the backend, and that boundary affects the entire system.

# Intuition

An API is like a menu in a restaurant.

When you eat at a restaurant, you do not walk into the kitchen and start cooking.

You use a menu.

The menu tells you:

- what dishes are available,

- what options exist,

- what modifiers are allowed,

- what you can request,

- what you will receive.

The kitchen can change its internal processes without changing the menu.

For example, the chef may change:

- ingredients,

- cooking method,

- station layout,

- staff schedule,

but as long as the dish ordered from the menu is produced correctly, the customer experience remains stable.

An API works similarly.

It is a contract between:

```text
Client
   ↓
API
   ↓
Backend implementation

```

The client should not need to know:

- which database is used,

- how many servers exist,

- whether caching is used,

- whether work is asynchronous,

- which internal service handles the request.

The client only needs to know the API.

A good API:

- is predictable,

- is documented,

- enforces rules,

- returns clear errors,

- supports safe retries,

- avoids exposing internal complexity unnecessarily,

- can evolve over time.

A bad API:

- leaks internal implementation details,

- is inconsistent,

- returns unclear errors,

- encourages unsafe retries,

- becomes hard to change,

- creates hidden coupling between clients and backend internals.

# Core Concept

Let us build API design from first principles.

## 1. What Is an API?

### Simple explanation

An API is a defined way for one software component to communicate with another.

### Formal term

Application Programming Interface, or API.

### Example

A TaskTracker backend may expose:

`GET /v1/tasks`

This tells clients:

You can request a list of tasks from this endpoint.

### Practical use

APIs are used between:

- browser and backend,

- mobile app and backend,

- service and service,

- partner system and platform,

- internal tool and production system.

An API can be:

- public,

- private,

- internal,

- partner-facing,

- mobile-specific,

- web-specific.

The key idea:

An API is a boundary with rules.

## 2. What Is an Endpoint?

### Simple explanation

An endpoint is a specific address and operation exposed by an API.

### Formal term

Endpoint.

### Example:

`GET /v1/tasks/{task_id}`

This endpoint means:

Retrieve one task by its ID.

Another endpoint:

`POST /v1/tasks`

This means:

Create a new task.

### Practical use

Endpoints are the individual operations clients can call.

A system may have dozens, hundreds, or thousands of endpoints.

Good endpoint design keeps the API understandable and manageable.

## 3. What Is a Resource?

### Simple explanation

A resource is a thing your API lets clients operate on.

### Formal term

Resource.

### Examples

In TaskTracker:

- task,

- user,

- project,

- comment,

- attachment.

In a blog system:

- post,

- comment,

- author,

- tag.

In a payment system:

- payment,

- refund,

- invoice.

### Practical use

Many modern APIs are designed around resources.

Instead of thinking:

- createTask

- updateTask

- deleteTask

we think:

`tasks`

and then apply operations to that resource:

```text
GET    /tasks
POST   /tasks
GET    /tasks/{task_id}
PATCH  /tasks/{task_id}
DELETE /tasks/{task_id}

```

This does not mean every API must be resource-oriented.

But it is a useful beginner model because it encourages consistency.

## 4. What Is a Collection Endpoint?

A collection endpoint represents a group of resources.

Example:

- GET  /tasks

- POST /tasks

`/tasks` can mean:

- list all tasks,

- create a new task.

The HTTP method distinguishes the operation.

### Practical use

Collection endpoints are common for:

- listing items,

- searching items,

- creating new items.

Example:

- GET /tasks?status=open

- POST /tasks

## 5. What Is an Item Endpoint?

An item endpoint represents one specific resource.

Example:

```text
GET    /tasks/{task_id}
PATCH  /tasks/{task_id}
DELETE /tasks/{task_id}

```

Here `{task_id}` is a path parameter.

Example:

`GET /tasks/123`

means:

Get task with ID 123.

### Practical use

Item endpoints are used for:

- reading one object,

- updating one object,

- deleting one object,

- performing actions on one object.

## 6. HTTP Methods

HTTP methods describe the intended action of a request.

The most common methods are:

| Method | Simple Meaning | Common Use |
| --- | --- | --- |
| GET | Read data | Retrieve a task list or task details |
| POST | Create or submit | Create a new task |
| PUT | Replace data | Replace a task entirely |
| PATCH | Partial update | Update only the task title |
| DELETE | Remove data | Delete a task |

Let us explain each carefully.

### GET

Use GET to read data.

Example:

- GET /v1/tasks?status=open HTTP/1.1

- Host: tasktracker.example

- Authorization: Bearer token123

GET should not change server state.

That means:

A GET request should not create, update, or delete data.

This is important for caching and safety.

Browsers, proxies, and clients may retry or prefetch GET requests.

If GET changes data, bad things can happen.

Example of bad design:

`GET /tasks/delete?id=123`

This is dangerous because a browser prefetch or accidental reload could delete data.

Use:

`DELETE /v1/tasks/123`

instead.

### POST

Use POST to create data or trigger an operation.

Example:

```text
POST /v1/tasks HTTP/1.1
Host: tasktracker.example
Content-Type: application/json
Authorization: Bearer token123

{
  "title": "Study system design",
  "status": "open"
}

```

POST is not automatically idempotent.

That means:

Sending the same POST request multiple times may create multiple resources.

Example:

- POST /tasks

- { "title": "Buy milk" }

If the client sends this twice and the server is not careful, two tasks may be created.

This is why idempotency matters for important POST operations.

We will discuss it soon.

### PUT

Use PUT to replace a resource.

Example:

```text
PUT /v1/tasks/123 HTTP/1.1
Content-Type: application/json

{
  "title": "Study system design",
  "status": "done",
  "priority": "high"
}

```

PUT usually means:

Replace the entire task with this new representation.

PUT is generally idempotent.

If you send the same PUT request multiple times, the final state should be the same as if you sent it once.

Example:

- Set task 123 title to "Buy milk"

- Set task 123 title to "Buy milk"

- Set task 123 title to "Buy milk"

Final result:

`title = "Buy milk"`

PUT is less commonly used than PATCH in many modern APIs, but it is useful when full replacement is intentional.

### PATCH

Use PATCH to update part of a resource.

Example:

```text
PATCH /v1/tasks/123 HTTP/1.1
Content-Type: application/json

{
  "status": "done"
}

```

This means:

Change only the status field. Leave other fields unchanged.

PATCH is very common for user-facing updates.

However, PATCH is not automatically idempotent unless designed carefully.

For example:

```text
{
  "increment_view_count": true
}

```

If sent twice, the count may increase twice.

That is not idempotent.

But:

```text
{
  "status": "done"
}

```

is usually idempotent because setting status to done twice has the same final effect as setting it once.

### DELETE

Use DELETE to remove a resource.

Example:

- DELETE /v1/tasks/123 HTTP/1.1

- Authorization: Bearer token123

DELETE is generally idempotent.

Deleting a task once removes it.

Deleting it again may return:

`404 Not Found`

or success, depending on design.

The important point is that the final state is the same: the task is deleted.

## 7. Safety and Idempotency

These two words appear often in API design.

Let us define them simply.

### Safe method

A safe method does not change server state.

GET is safe.

HEAD is also safe, though we will not focus on it.

### Idempotent method

An idempotent method can be applied multiple times without causing additional side effects beyond the first application.

PUT is usually idempotent.

DELETE is usually idempotent.

PATCH may or may not be idempotent.

POST is usually not idempotent unless protected by an idempotency key.

Why does this matter?

Because networks fail.

A client may send a request, receive no response, and retry.

If the operation is not idempotent, retrying may create duplicates.

Example:

- User clicks Pay.

- Client sends POST /payments.

- Server charges card.

- Response is lost.

- Client retries POST /payments.

- Server charges card again.

This is unacceptable.

Good API design anticipates retries.

## 8. Request Structure

An HTTP request has several parts.

Example:

```text
POST /v1/tasks HTTP/1.1
Host: tasktracker.example
Authorization: Bearer token123
Content-Type: application/json
Idempotency-Key: 9f8b7c6d-5e4f-4a3b-8c9d-0e1f2a3b4c5d

{
  "title": "Study system design",
  "priority": "high"
}

```

Parts:

| Part | Example | Meaning |
| --- | --- | --- |
| Method | POST | Create or submit |
| Path | /v1/tasks | Resource endpoint |
| Query | ?status=open | Optional parameters |
| Headers | Authorization, Content-Type | Metadata |
| Body | JSON object | Main data payload |

## 9. Query Parameters

Query parameters appear after `?` in a URL.

Example:

`GET /v1/tasks?status=open&sort=created_at&limit=20`

They are commonly used for:

- filtering,

- sorting,

- pagination,

- search terms,

- optional options.

Example:

- GET /v1/tasks?status=open

- GET /v1/tasks?q=design

- GET /v1/tasks?sort=-created_at

- GET /v1/tasks?limit=20&cursor=abc123

Important rule:

Query parameters should not be used to identify the main resource.

For example, this is usually poor:

`GET /getTask?id=123`

Better:

`GET /tasks/123`

The resource is task 123, so it belongs in the path.

## 10. Path Parameters

Path parameters identify a specific resource.

Example:

- GET /v1/tasks/123

- PATCH /v1/tasks/123

- DELETE /v1/tasks/123

Here `123` is the task ID.

Path parameters are good for:

- resource IDs,

- hierarchical relationships,

- specific object operations.

Example:

`GET /v1/projects/42/tasks`

This means:

Get tasks belonging to project 42.

Be careful with deep nesting.

This may be okay:

`GET /v1/projects/42/tasks`

This may be too deep:

`GET /v1/users/1/projects/42/tasks/99/comments/7/reactions/3`

Deep nesting can make APIs rigid and hard to evolve.

## 11. Headers

Headers carry metadata.

Examples:

- Authorization: Bearer token123

- Content-Type: application/json

- Accept: application/json

- Idempotency-Key: 9f8b7c6d-5e4f-4a3b-8c9d-0e1f2a3b4c5d

- X-Request-ID: req_12345

Common request headers:

| Header | Purpose |
| --- | --- |
| Authorization | Authentication credentials |
| Content-Type | Format of request body |
| Accept | Preferred response format |
| Idempotency-Key | Safe retry identifier |
| X-Request-ID | Correlate logs and traces |
| User-Agent | Client identification |
| Cache-Control | Caching instructions |

Common response headers:

| Header | Purpose |
| --- | --- |
| Content-Type | Format of response body |
| Cache-Control | Caching policy |
| ETag | Version identifier for cache validation |
| Retry-After | When client may retry |
| X-RateLimit-Limit | Rate limit allowance |
| X-RateLimit-Remaining | Remaining requests in window |
| X-Request-ID | Request correlation |

Headers are powerful because they allow metadata to be communicated without mixing it into the main payload.

## 12. Request Body

The body contains the main data for the request.

Example:

```text
{
  "title": "Study system design",
  "priority": "high",
  "due_date": "2026-10-10"
}

```

Bodies are commonly used with:

- POST,

- PUT,

- PATCH.

GET requests usually do not have bodies.

Some HTTP implementations technically allow bodies with GET, but in normal API design, avoid it.

Why?

Because caches, proxies, and clients may not handle GET bodies consistently.

## 13. Response Body

The response body contains the result.

Example:

```text
{
  "task_id": "123",
  "title": "Study system design",
  "status": "open",
  "priority": "high",
  "created_at": "2026-10-05T10:30:00Z"
}

```

For errors:

```text
{
  "error": {
    "code": "validation_error",
    "message": "Title is required",
    "details": [
      {
        "field": "title",
        "issue": "must_not_be_empty"
      }
    ]
  }
}

```

A consistent response format makes clients easier to write.

## 14. JSON

### Simple explanation

JSON is a text format for structured data.

### Formal term

JavaScript Object Notation.

### Example:

```text
{
  "task_id": 123,
  "title": "Study system design",
  "tags": ["backend", "learning"],
  "completed": false
}


```
### Why APIs use JSON

JSON is:

- human-readable,

- widely supported,

- easy to parse,

- good for nested data,

- common in web and mobile ecosystems.

Other formats exist:

| Format | Common Use |
| --- | --- |
| JSON | Web APIs, mobile APIs |
| XML | Older enterprise APIs, some standards |
| Protocol Buffers | High-performance internal services |
| MessagePack | Compact binary serialization |
| CSV | Data export/import |
| Form data | Simple browser forms |

For beginner backend system design, JSON is the default assumption.

## 15. Status Codes

Status codes tell the client the result of a request.

They are part of the API contract.

Common status codes:

| Code | Meaning | Typical Use |
| --- | --- | --- |
| 200 OK | Success | GET succeeded |
| 201 Created | Resource created | POST succeeded |
| 202 Accepted | Request accepted for processing | Async job started |
| 204 No Content | Success, no body | DELETE succeeded |
| 301 Moved Permanently | Permanent redirect | URL changed forever |
| 302 Found | Temporary redirect | URL changed temporarily |
| 304 Not Modified | Cached version still valid | Conditional GET |
| 400 Bad Request | Invalid request | Malformed JSON, invalid parameter |
| 401 Unauthorized | Authentication required or failed | Missing/invalid token |
| 403 Forbidden | Authenticated but not allowed | User cannot access resource |
| 404 Not Found | Resource not found | Unknown task ID |
| 405 Method Not Allowed | Method not supported | POST to read-only endpoint |
| 409 Conflict | Conflict with current state | Duplicate creation |
| 410 Gone | Resource intentionally removed | Deleted permanently |
| 413 Payload Too Large | Request body too large | File too big |
| 415 Unsupported Media Type | Wrong content type | Expected JSON, got XML |
| 422 Unprocessable Entity | Syntactically valid but semantically wrong | Valid JSON but business rule fails |
| 429 Too Many Requests | Rate limited | Too many calls |
| 500 Internal Server Error | Unexpected server failure | Bug or crash |
| 501 Not Implemented | Operation not supported | Endpoint not built yet |
| 502 Bad Gateway | Invalid response from upstream | Proxy/backend issue |
| 503 Service Unavailable | Temporarily unavailable | Overload/maintenance |
| 504 Gateway Timeout | Upstream timed out | Dependency too slow |

Beginners often misuse status codes.

Important distinctions:

### 400 vs 422

Use 400 when the request itself is malformed.

Example:

- Invalid JSON

- Unknown query parameter

- Wrong type

Use 422 when the request is syntactically valid but cannot be processed due to semantic errors.

Example:

```text
{
  "email": "not-an-email"
}

```

The JSON is valid, but the value is invalid.

Some APIs simply use 400 for both. That is acceptable if consistent.

### 401 vs 403

Use 401 when the client has not authenticated.

Meaning:

Who are you?

Use 403 when the client is authenticated but not allowed.

Meaning:

I know who you are, but you cannot do this.

Example:

- No token → 401

- Valid token but user tries to delete another user's task → 403

### 404 vs 403

This is subtle.

If a resource exists but the user cannot access it, should the API return 403 or 404?

Both can be correct depending on security requirements.

Returning 404 hides existence.

Example:

`GET /private-documents/999`

If the document exists but belongs to another user, returning 404 may prevent attackers from discovering which IDs exist.

Returning 403 tells the client:

This resource exists, but you are forbidden.

For many public APIs, 403 is clearer.

For sensitive systems, 404 may be safer.

This is a trade-off.

### 500 vs 503

Use 500 for unexpected server errors.

Use 503 when the service is temporarily unable to handle requests, such as overload or maintenance.

Example:

```text
Bug in code → 500
Database overloaded → 503
Deployment in progress → 503
Dependency down → 502/503/504 depending on architecture

```

## 16. Error Design

A good API returns errors in a consistent format.

Bad error:

`Something went wrong`

Worse error:

`NullPointerException at com.example.TaskService.create(TaskService.java:87)`

This leaks internal details and is not useful to the client.

Better error:

```text
{
  "error": {
    "code": "task_title_required",
    "message": "Task title is required.",
    "request_id": "req_12345"
  }
}

```

For validation errors:

```text
{
  "error": {
    "code": "validation_error",
    "message": "One or more fields are invalid.",
    "details": [
      {
        "field": "title",
        "code": "required",
        "message": "Title must not be empty."
      },
      {
        "field": "priority",
        "code": "invalid_enum",
        "message": "Priority must be low, medium, or high."
      }
    ],
    "request_id": "req_12345"
  }
}

```

Why include `request_id`?

Because it helps support engineers and users correlate logs.

If a user reports an error, they can provide the request ID.

Then engineers can find the corresponding log entry.

## 17. Authentication at the API Level

Authentication means:

Verifying who the caller is.

Common API authentication methods:

| Method | Simple Description |
| --- | --- |
| API key | A secret string identifying a client |
| Session cookie | Browser cookie representing a logged-in session |
| Bearer token | Token sent in Authorization header |
| JWT | Signed token containing claims |
| OAuth 2.0 | Delegated authorization framework |
| mTLS | Mutual TLS, often for service-to-service security |

For beginner web APIs, the most common pattern is:

`Authorization: Bearer <token>`

Example:

- GET /v1/tasks HTTP/1.1

- Host: tasktracker.example

- Authorization: Bearer eyJhbGciOi...

The server validates the token and determines the user identity.

Important:

Authentication is not the same as authorization.

Authentication:

Who are you?

Authorization:

Are you allowed to do this?

Example:

- Authenticated user: Alice

- Requested resource: Bob's private task

- Result: 403 Forbidden

## 18. Authorization at the API Level

Authorization decides whether an authenticated caller can perform an operation.

Examples:

- Can this user read this task?

- Can this user delete this project?

- Can this admin impersonate a user?

- Can this service call this internal endpoint?

Common authorization models:

| Model | Simple Idea |
| --- | --- |
| Ownership check | User can access only their own resources |
| Role-based access control, RBAC | Roles grant permissions |
| Attribute-based access control, ABAC | Decisions depend on attributes/context |
| Policy-based | External policy engine decides |

Example ownership check:

- Task belongs to user_id = 42

- Requesting user_id = 42

- Allowed

Example RBAC:

- User role = admin

- Admin can delete any task

- Allowed

API design must make authorization easy to enforce consistently.

If authorization logic is scattered across many endpoints, mistakes happen.

## 19. Idempotency

### Simple explanation

Idempotency means:

Doing the same thing multiple times has the same effect as doing it once.

### Formal term

Idempotent operation.

### Example without idempotency

Client sends:

```text
POST /v1/payments
{
  "amount": 100,
  "currency": "USD"
}

```

Network fails after server charges card.

Client retries.

Server charges card again.

Bad.

### Example with idempotency key

Client sends:

```text
POST /v1/payments
Idempotency-Key: pay_12345
{
  "amount": 100,
  "currency": "USD"
}

```

Server stores:

`Idempotency key pay_12345 → payment result`

If the same key arrives again, server returns the original result instead of charging again.

This makes retries safe.

### Where idempotency matters

Especially important for:

- payments,

- order creation,

- message sending,

- ticket booking,

- inventory reservation,

- any operation with external side effects.

### API design implication

If an endpoint is retry-sensitive, design it with idempotency in mind.

Possible mechanisms:

- client-generated idempotency key,

- unique business key,

- database uniqueness constraint,

- deduplication table,

- request hash plus key.

Example:

`Idempotency-Key: 7c9e6679-7425-40de-944b-e07fc1f90ae7`

The server may store the key for a limited time, such as 24 hours.

## 20. Pagination

### Why pagination exists

If a user has 100,000 tasks, returning all tasks in one response is dangerous.

Problems:

- huge response body,

- high memory usage,

- slow serialization,

- network saturation,

- client rendering freeze,

- database strain.

Pagination limits the amount of data returned at once.

Example:

`GET /v1/tasks?limit=20`

returns at most 20 tasks.

### Offset Pagination

Offset pagination uses a starting position.

Example:

- GET /v1/tasks?limit=20&offset=0

- GET /v1/tasks?limit=20&offset=20

- GET /v1/tasks?limit=20&offset=40

Response:

```text
{
  "items": [...],
  "limit": 20,
  "offset": 20,
  "total": 1500
}

```

Advantages:

- simple,

- allows jumping to page numbers,

- easy for admin tables.

Disadvantages:

- can become slow for large offsets,

- data may shift if new items are inserted,

- duplicates or missing items can occur without stable ordering.

Example problem:

If new tasks are inserted at the top while the user pages through results, page boundaries may shift.

### Cursor Pagination

Cursor pagination uses an opaque pointer to the next page.

Example:

`GET /v1/tasks?limit=20`

Response:

```text
{
  "items": [...],
  "next_cursor": "eyJpZCI6MTIzfQ"
}

```

Next request:

`GET /v1/tasks?limit=20&cursor=eyJpZCI6MTIzfQ`

Advantages:

- efficient for large datasets,

- stable for feeds and timelines,

- avoids deep offset problems.

Disadvantages:

- cannot easily jump to arbitrary page numbers,

- cursor format should be opaque,

- requires stable ordering.

Cursor pagination is often better for:

- social feeds,

- chat history,

- event streams,

- large mobile lists.

Offset pagination may be acceptable for:

- admin dashboards,

- small datasets,

- pages where jumping to page 7 is required.

### Maximum Page Size

Always enforce a maximum page size.

Bad:

`GET /v1/tasks?limit=1000000`

Good:

`limit max = 100`

If client requests more than allowed, either:

- clamp to max, or

- return 400 Bad Request.

Be consistent.

## 21. Filtering, Sorting, and Searching

APIs often need optional parameters.

Filtering:

- GET /v1/tasks?status=open

- GET /v1/tasks?priority=high

- GET /v1/tasks?due_before=2026-10-10

Sorting:

- GET /v1/tasks?sort=created_at

- GET /v1/tasks?sort=-created_at

A leading `-` may mean descending order.

Searching:

`GET /v1/tasks?q=system+design`

Combining:

`GET /v1/tasks?status=open&q=design&sort=-created_at&limit=20`

Important architectural point:

Every filter and sort option may require database indexes.

If users frequently query:

`WHERE user_id = ? AND status = ? ORDER BY created_at DESC`

then a composite index may be needed:

`(user_id, status, created_at)`

API design and database design are connected.

## 22. API Versioning

Systems change.

An API that worked yesterday may need to change tomorrow.

Versioning helps avoid breaking existing clients.

Common versioning strategies:

### URL versioning

- GET /v1/tasks

- GET /v2/tasks

Advantages:

- simple,

- visible,

- easy to route,

- easy to cache.

Disadvantages:

- URLs change,

- can encourage large breaking versions.

### Header versioning

`Accept-Version: v1`

or:

`X-API-Version: 1`

Advantages:

- URLs remain stable.

Disadvantages:

- harder to debug,

- less visible,

- caching and routing can become more complex.

### Query parameter versioning

`GET /tasks?version=1`

Usually not recommended as the primary strategy because versioning is not really a resource filter.

### No explicit versioning, backward-compatible evolution

Change API carefully without breaking old clients.

Example:

- add optional fields,

- avoid removing fields,

- avoid changing field meanings,

- deprecate gradually.

Advantages:

- simpler surface area.

Disadvantages:

- difficult when breaking changes are unavoidable.

For beginner system design, URL versioning is often the clearest:

- /v1/

- /v2/

But you should explain the trade-off.

## 23. Deprecation

If you version APIs, you must also retire old versions.

A good deprecation process:

- Announce future removal.

- Add warning header.

- Monitor usage.

- Provide migration guide.

- Remove only after deadline.

Example response header:

- Deprecation: true

- Sunset: Sat, 01 Jan 2027 00:00:00 GMT

- Link: </v2/tasks>; rel="successor-version"

This is advanced, but important in real platforms.

## 24. Rate Limiting

Rate limiting restricts how many requests a client can make in a time window.

Why?

To protect:

- backend capacity,

- database,

- fairness,

- abuse prevention,

- cost control.

Example:

`100 requests per minute per user`

If exceeded:

- HTTP/1.1 429 Too Many Requests

- Retry-After: 30

Common rate limit headers:

- X-RateLimit-Limit: 100

- X-RateLimit-Remaining: 42

- X-RateLimit-Reset: 1767628800

Rate limiting can be applied at:

- API gateway,

- load balancer,

- application server,

- per endpoint,

- per user,

- per API key,

- per IP,

- per tenant.

API design should decide which endpoints are expensive and need stricter limits.

Example:

```text
GET /tasks → moderate limit
POST /tasks → moderate limit
POST /reports/export → strict limit
POST /password/reset → very strict limit

```

## 25. Caching-Friendly API Design

Caching can dramatically reduce backend load.

But caching depends heavily on API design.

GET requests are usually cacheable.

POST, PUT, PATCH, DELETE are usually not cacheable in the same way.

Example:

`GET /v1/tasks/123`

may be cached.

But if the task is private, caching must be careful.

Use headers:

- Cache-Control: private, max-age=30

- ETag: "version-17"

The client can later ask:

- GET /v1/tasks/123

- If-None-Match: "version-17"

If unchanged, server returns:

`304 Not Modified`

This saves bandwidth.

API design implications:

- Use stable resource URLs.

- Use ETags or version fields.

- Avoid unnecessary dynamic data in cacheable responses.

- Separate public and private cacheability.

- Do not put secrets in URLs if caching may store them.

We will study caching deeply later, but API design is where cacheability begins.

## 26. Synchronous vs Asynchronous API Patterns

Some operations can complete quickly.

Example:

`Create a task`

The server can save it and respond immediately.

Some operations are slow.

Example:

- Generate a large report

- Transcode a video

- Process a bulk import

- Send millions of notifications

If the client waits, the request may time out.

An asynchronous API pattern may be better.

Example:

```text
POST /v1/reports
{
  "type": "monthly_usage",
  "month": "2026-09"
}

```

Response:

```text
HTTP/1.1 202 Accepted
{
  "job_id": "job_987",
  "status_url": "/v1/jobs/job_987"
}

```

Client later checks:

`GET /v1/jobs/job_987`

Response:

```text
{
  "job_id": "job_987",
  "status": "running",
  "progress": 45
}

```

When finished:

```text
{
  "job_id": "job_987",
  "status": "succeeded",
  "result_url": "/v1/reports/rpt_555/download"
}

```

This changes architecture:

- API server accepts work quickly.

- Queue stores job.

- Workers process job.

- Status is stored somewhere.

- Client polls or receives webhook.

Asynchronous APIs improve responsiveness but add complexity.

## 27. Webhooks

A webhook is a callback from server to client.

Instead of client polling:

- Is it done yet?

- Is it done yet?

- Is it done yet?

the server sends an event:

`It is done.`

Example:

```text
POST
{
  "event": "payment.succeeded",
  "payment_id": "pay_123"
}

```

Webhooks require:

- retries,

- signatures,

- idempotent handling,

- ordering considerations,

- security.

They are common in payment APIs, third-party integrations, and event-driven systems.

## 28. API Styles

There are several API styles.

You do not need to master all now, but you should know the landscape.

### REST-style APIs

Resource-oriented.

Example:

- GET    /tasks

- POST   /tasks

- GET    /tasks/123

- PATCH  /tasks/123

- DELETE /tasks/123

Uses HTTP methods, status codes, URLs, headers.

Common for public web APIs.

### RPC-style APIs

Operation-oriented.

Example:

- POST /CreateTask

- POST /UpdateTask

- POST /DeleteTask

Can be simple, but may become inconsistent if not designed carefully.

Common in internal systems, especially with gRPC.

### gRPC

A high-performance RPC framework often using Protocol Buffers.

Example conceptually:

```text
service TaskService {
  rpc CreateTask(CreateTaskRequest) returns (CreateTaskResponse);
}

```

Advantages:

- fast,

- typed,

- good for internal service-to-service communication.

Disadvantages:

- less browser-friendly,

- requires tooling,

- not always ideal for public REST-like APIs.

### GraphQL

Client asks for exactly the fields it needs.

Example conceptually:

```text
query {
  task(id: "123") {
    title
    status
    assignee {
      name
    }
  }
}

```

Advantages:

- flexible client queries,

- reduces over-fetching,

- useful for complex frontends.

Disadvantages:

- harder caching,

- harder rate limiting,

- complex server resolution,

- risk of expensive queries.

GraphQL is powerful but not automatically better.

### WebSockets

Persistent bidirectional connection.

Useful for:

- chat,

- live updates,

- collaborative editing,

- real-time dashboards.

Not a replacement for normal request-response APIs.

Often used alongside HTTP APIs.

## 29. How API Design Affects Architecture

This is the most important systems-thinking part of the chapter.

APIs are not isolated.

They shape architecture.

### API endpoints define access patterns

If clients frequently call:

`GET /tasks?status=open&sort=-created_at`

the database likely needs an index:

`(user_id, status, created_at)`

If clients frequently call:

`GET /users/{user_id}/friends`

you may need friendship tables, join tables, or denormalized friend lists.

API access patterns drive data model design.

### API payload size affects bandwidth

If:

`GET /tasks`

returns full task objects with descriptions, comments, attachments, and history, responses may become huge.

Better API design may return summaries:

```text
{
  "task_id": 123,
  "title": "Study system design",
  "status": "open",
  "updated_at": "..."
}

```

and provide details separately:

`GET /tasks/123`

This reduces bandwidth and improves scalability.

### API caching depends on endpoint semantics

Cacheable:

`GET /products/123`

Harder to cache:

`GET /feed?user_id=42&timestamp=now`

Private user data may still be cacheable, but only with private cache controls.

API design must decide:

- what is public,

- what is private,

- what changes often,

- what can be stale,

- what needs freshness.

### API retries require idempotency

If clients retry:

`POST /orders`

without idempotency, duplicate orders may occur.

So architecture may need:

- idempotency key store,

- unique constraints,

- request deduplication,

- careful database transactions.

### API rate limits protect downstream systems

If one endpoint is expensive:

`POST /analytics/export`

it may need stricter limits than:

`GET /tasks`

Rate limiting can be implemented at:

- gateway,

- service,

- database-aware layer.

### API versioning affects deployment

If `/v1` and `/v2` coexist, the system may run multiple implementations.

This affects:

- routing,

- monitoring,

- deprecation,

- cost,

- operational complexity.

### API authentication affects security architecture

If all endpoints require user tokens, the gateway or service must validate tokens.

If internal services call each other, they may need service-to-service authentication.

API design determines where security checks happen.

### API observability depends on request identifiers

Good APIs include request IDs.

Example:

`X-Request-ID: req_12345`

This allows logs, metrics, and traces to be correlated.

Without request IDs, debugging distributed systems becomes much harder.

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| API | Contract for how components communicate |
| Endpoint | Specific API operation address |
| Resource | Thing the API operates on |
| Collection | Group of resources, e.g. /tasks |
| Item | Single resource, e.g. /tasks/123 |
| HTTP method | Action type: GET, POST, PUT, PATCH, DELETE |
| Request body | Main data sent by client |
| Response body | Main data returned by server |
| Header | Metadata attached to request/response |
| Query parameter | Optional parameter after ? |
| Path parameter | Parameter identifying resource in URL path |
| Status code | Numeric result of request |
| JSON | Common structured data format |
| Authentication | Verifying identity |
| Authorization | Checking permissions |
| Idempotency | Repeating request has same effect as once |
| Idempotency key | Client-provided key for safe retries |
| Pagination | Splitting large result sets into pages |
| Cursor | Opaque pointer to next page |
| Offset | Numerical starting position for pagination |
| Filtering | Restricting results by criteria |
| Sorting | Ordering results |
| Versioning | Managing API changes over time |
| Rate limiting | Restricting request frequency |
| Cacheability | Whether response can be stored and reused |
| ETag | Version identifier for cache validation |
| Webhook | Server-initiated callback to client |
| REST | Resource-oriented API style |
| RPC | Remote procedure call style |
| GraphQL | Query language for APIs |
| gRPC | High-performance RPC framework |
| WebSocket | Persistent bidirectional connection |

# Mental Model

A useful API design mental model is:

```text
Requirements
   ↓
Resources
   ↓
Operations
   ↓
HTTP Methods
   ↓
Input/Output Contracts
   ↓
Errors
   ↓
Auth/Authz
   ↓
Pagination/Filtering
   ↓
Idempotency
   ↓
Versioning
   ↓
Rate Limiting
   ↓
Architecture Implications

```

Do not start with:

`What framework should I use?`

Start with:

`What operations does the system need to support?`

Then:

- What data do clients need to send?

- What data do clients need to receive?

- What errors must be clear?

- What requests must be retry-safe?

- What responses can be cached?

- What endpoints are expensive?

# Architecture Diagram

Let us place APIs inside a backend architecture.

## Simple API Architecture

- [Client]

- |

- | HTTPS request

- v

- [API Server]

- |

- | read/write

- v

- [Database]

This is the minimum.

The API server exposes endpoints and talks to the database.

## More Realistic API Architecture

- [Browser / Mobile App]

- |

- | HTTPS API request

- v

- [API Gateway / Load Balancer]

- |

- | routing, TLS, rate limiting

- v

- [Task API Service]

- |

- | authentication

- | validation

- | business rules

- |

- +--> [Cache]

- |

- +--> [Database]

- |

- +--> [Message Queue]

Let us explain each component.

## API Gateway / Load Balancer

This may sit in front of the API service.

It can handle:

- routing,

- TLS termination,

- load balancing,

- rate limiting,

- request IDs,

- basic authentication checks,

- blocking abusive traffic.

Do not think of it as mandatory for every system.

A small app may have only one API server.

But as traffic and security needs grow, an edge layer becomes useful.

## Task API Service

This is the application layer.

It handles:

- parsing requests,

- validating input,

- authenticating users,

- authorizing actions,

- applying business rules,

- reading/writing data,

- returning responses.

This is where the API contract is implemented.

## Cache

The API service may check cache before database.

Example:

`GET /tasks/123`

may be served from cache if valid.

Caching depends on API design:

- cacheable endpoint,

- stable key,

- acceptable staleness,

- invalidation strategy.

## Database

The database stores persistent data.

API endpoints determine what queries are needed.

Example:

`GET /tasks?status=open`

may require:

```text
SELECT ...
FROM tasks
WHERE user_id = ?
  AND status = 'open'
ORDER BY created_at DESC
LIMIT ?;

```

The API shape influences database indexes and performance.

## Message Queue

Some API operations may publish background jobs.

Example:

`POST /tasks/123/comments`

may:

- save comment,

- publish notification event.

The queue decouples fast API response from slower notification delivery.

# Step-by-Step Request Flow

Let us trace an important request:

`Create a task`

API:

`POST /v1/tasks`

Headers:

- Authorization: Bearer token123

- Content-Type: application/json

- Idempotency-Key: task_create_987

Body:

```text
{
  "title": "Study system design",
  "priority": "high"
}

```

## Step 1: Client Prepares Request

The client:

- gets user token,

- builds JSON body,

- generates idempotency key,

- sends HTTPS request.

## Step 2: DNS and Network

The client resolves:

`tasktracker.example`

to an IP address.

Then it opens a secure HTTPS connection.

You learned this in Chapter 2.

## Step 3: API Gateway / Load Balancer

The request reaches the edge.

The edge may:

- terminate TLS,

- assign a request ID,

- apply rate limiting,

- route to a healthy API server.

Example header added:

`X-Request-ID: req_555`

## Step 4: API Server Receives Request

The API server:

- parses method, path, headers, body,

- checks Content-Type,

- validates JSON structure,

- checks authentication token,

- identifies user ID.

If token invalid:

`401 Unauthorized`

If user authenticated but not allowed:

`403 Forbidden`

## Step 5: Validation

The server validates:

- title not empty,

- title length acceptable,

- priority valid,

- user allowed to create tasks.

If invalid:

`400 Bad Request`

or:

`422 Unprocessable Entity`

with structured error.

## Step 6: Idempotency Check

The server checks whether `Idempotency-Key: task_create_987` has been seen before.

If yes:

- return previously stored response,

- do not create another task.

If no:

- continue.

## Step 7: Business Logic

The server applies rules:

- generate task ID,

- set status to open,

- set created_at,

- set updated_at,

- assign owner user ID.

## Step 8: Database Write

The server inserts the task.

Conceptual SQL:

```text
INSERT INTO tasks (
  task_id,
  user_id,
  title,
  priority,
  status,
  created_at,
  updated_at
) VALUES (
  123,
  42,
  'Study system design',
  'high',
  'open',
  NOW(),
  NOW()
);

```

## Step 9: Store Idempotency Result

The server stores:

`Idempotency key task_create_987 → response 201 + task JSON`

This may be in database, cache, or dedicated store.

## Step 10: Optional Background Work

The server may publish an event:

`TaskCreated`

to a queue for:

- analytics,

- notifications,

- search indexing.

The API response does not need to wait for all background work.

## Step 11: Response

The server returns:

```text
HTTP/1.1 201 Created
Location: /v1/tasks/123
Content-Type: application/json
X-Request-ID: req_555

{
  "task_id": "123",
  "title": "Study system design",
  "priority": "high",
  "status": "open",
  "created_at": "2026-10-05T10:30:00Z"
}

```

## Step 12: Client Updates UI

The client shows the new task.

If the response is lost and client retries with the same idempotency key, the server returns the same result without creating a duplicate.

# Failure Case in Request Flow

Let us examine failures.

## Failure 1: Invalid JSON

Request body:

`{ title: Study system design }`

Missing quotes.

Server should return:

`400 Bad Request`

**Error:**

```text
{
  "error": {
    "code": "malformed_json",
    "message": "Request body is not valid JSON."
  }
}

```

## Failure 2: Missing Authentication

No token.

Server returns:

`401 Unauthorized`

## Failure 3: User Not Allowed

Authenticated user tries to create task for another user without permission.

Server returns:

`403 Forbidden`

## Failure 4: Validation Failure

Empty title.

Server returns:

`422 Unprocessable Entity`

with field details.

## Failure 5: Database Timeout

Server cannot save task.

Server returns:

`503 Service Unavailable`

or:

`500 Internal Server Error`

depending on policy.

If using idempotency, client may retry safely.

## Failure 6: Response Lost After Save

Database saved task, but response did not reach client.

Client retries with same idempotency key.

Server sees key already exists and returns original success response.

No duplicate task is created.

## Failure 7: Rate Limit Exceeded

Client sends too many requests.

Server returns:

- 429 Too Many Requests

- Retry-After: 30

# Simple Example: TaskTracker API

Let us design a minimal API for TaskTracker.

## Functional Requirements

Users can:

- register,

- log in,

- create tasks,

- list tasks,

- view task,

- update task,

- delete task,

- mark task done.

## API Endpoints

### Authentication

- POST /v1/auth/register

- POST /v1/auth/login

- POST /v1/auth/logout

Example login request:

```text
{
  "email": "",
  "password": "secret123"
}

```

Example login response:

```text
{
  "access_token": "eyJhbGciOi...",
  "token_type": "Bearer",
  "expires_in": 3600
}

```

### Tasks

```text
GET    /v1/tasks
POST   /v1/tasks
GET    /v1/tasks/{task_id}
PATCH  /v1/tasks/{task_id}
DELETE /v1/tasks/{task_id}
POST   /v1/tasks/{task_id}/complete

```

Maybe `complete` is an action endpoint.

Alternative:

```text
PATCH /v1/tasks/{task_id}
{
  "status": "done"
}

```

Both can be reasonable.

The action endpoint is clearer for some workflows.

The PATCH endpoint is more resource-oriented.

Choose based on consistency and domain semantics.

## Example: List Tasks

Request:

- GET /v1/tasks?status=open&limit=20&sort=-created_at HTTP/1.1

- Host: tasktracker.example

- Authorization: Bearer token123

Response:

```text
{
  "items": [
    {
      "task_id": "123",
      "title": "Study system design",
      "status": "open",
      "created_at": "2026-10-05T10:30:00Z"
    }
  ],
  "next_cursor": "eyJpZCI6MTIzfQ",
  "has_more": true
}

```

## Example: Create Task

Request:

```text
POST /v1/tasks HTTP/1.1
Authorization: Bearer token123
Content-Type: application/json
Idempotency-Key: 9f8b7c6d-5e4f-4a3b-8c9d-0e1f2a3b4c5d

{
  "title": "Buy milk",
  "priority": "medium"
}

```

Response:

```text
HTTP/1.1 201 Created
Location: /v1/tasks/124

{
  "task_id": "124",
  "title": "Buy milk",
  "priority": "medium",
  "status": "open",
  "created_at": "2026-10-05T10:35:00Z"
}

```

## Example: Update Task

Request:

```text
PATCH /v1/tasks/124 HTTP/1.1
Authorization: Bearer token123
Content-Type: application/json

{
  "status": "done"
}

```

Response:

```text
HTTP/1.1 200 OK

{
  "task_id": "124",
  "title": "Buy milk",
  "priority": "medium",
  "status": "done",
  "updated_at": "2026-10-05T10:40:00Z"
}

```

## Example: Delete Task

Request:

- DELETE /v1/tasks/124 HTTP/1.1

- Authorization: Bearer token123

Response:

`HTTP/1.1 204 No Content`

No body.

# Practical Example: Photo Sharing API

Now consider a photo-sharing system.

Users can:

- upload photos,

- add captions,

- view their photos,

- share photos,

- delete photos.

A simple API:

```text
POST   /v1/photos
GET    /v1/photos
GET    /v1/photos/{photo_id}
PATCH  /v1/photos/{photo_id}
DELETE /v1/photos/{photo_id}
POST   /v1/photos/{photo_id}/share

```

## Upload Problem

Photos can be large.

If the client sends the full photo directly to the API server:

- POST /v1/photos

- Content-Type: image/jpeg

- <binary photo>

the API server must handle large uploads.

This may cause:

- memory pressure,

- timeouts,

- bandwidth saturation,

- slow responses.

A better pattern may be:

- 1. Client asks API for upload permission.

- 2. API returns temporary upload URL.

- 3. Client uploads file directly to storage.

- 4. Client tells API upload completed.

- 5. API stores metadata and triggers processing.

Conceptual API:

`POST /v1/upload-intents`

Request:

```text
{
  "filename": "sunset.jpg",
  "content_type": "image/jpeg",
  "size_bytes": 3145728
}

```

Response:

```text
{
  "upload_id": "upl_123",
  "upload_url": "",
  "expires_at": "2026-10-05T10:45:00Z"
}

```

Client uploads to storage.

Then:

`POST /v1/photos`

Request:

```text
{
  "upload_id": "upl_123",
  "caption": "Sunset beach"
}

```

Response:

```text
{
  "photo_id": "ph_456",
  "status": "processing",
  "thumbnail_url": null
}

```

Later, thumbnail is ready:

`GET /v1/photos/ph_456`

Response:

```text
{
  "photo_id": "ph_456",
  "caption": "Sunset beach",
  "status": "ready",
  "image_url": "",
  "thumbnail_url": ""
}

```

This API design changes architecture:

- API server does not stream huge files,

- object storage handles uploads,

- background workers generate thumbnails,

- CDN serves images,

- metadata database tracks photo state.

This is a powerful lesson:

API design often determines whether your backend remains simple or becomes overloaded.

# Scaling Example

Now let us think about growth.

Suppose TaskTracker grows from 1,000 users to 1,000,000 users.

How does API design affect scaling?

## Scaling Problem 1: Large Lists

Bad endpoint:

`GET /v1/tasks`

returns all tasks.

If a user has 100,000 tasks, response becomes huge.

Fix:

`GET /v1/tasks?limit=20&cursor=...`

This reduces memory, bandwidth, and database load.

## Scaling Problem 2: Repeated Reads

Many clients repeatedly request the same data.

Example:

`GET /v1/tasks/123`

If the task rarely changes, caching helps.

API can support caching:

- Cache-Control: private, max-age=30

- ETag: "v17"

Client can revalidate:

- GET /v1/tasks/123

- If-None-Match: "v17"

Server returns:

`304 Not Modified`

This saves bandwidth.

## Scaling Problem 3: Expensive Searches

Endpoint:

`GET /v1/tasks?q=some+long+search+term`

may require full-text search.

A relational database may not be ideal at scale.

Architecture may add:

- search index,

- Elasticsearch/OpenSearch-like system,

- denormalized search documents.

API design may separate:

- GET /v1/tasks

- GET /v1/search/tasks?q=...

to make expensive operations explicit and rate-limited.

## Scaling Problem 4: Write Bursts

Endpoint:

`POST /v1/tasks`

may receive bursts.

If each request does heavy work synchronously:

- send email,

- update search index,

- compute analytics,

- notify followers,

the API becomes slow.

Fix:

- save core task,

- publish events,

- return quickly,

- process side effects asynchronously.

API response:

```text
{
  "task_id": "123",
  "status": "created"
}

```

Background systems handle the rest.

## Scaling Problem 5: Abusive Clients

One client may flood the API.

Fix:

- rate limiting,

- quotas,

- API keys,

- per-user limits,

- per-endpoint limits,

- blocking repeated violations.

API should communicate limits clearly:

- 429 Too Many Requests

- Retry-After: 10

# Failure Scenario

Let us practice failure thinking for APIs.

## Failure 1: Client Sends Wrong Content-Type

Client sends XML but API expects JSON.

Server should return:

`415 Unsupported Media Type`

## Failure 2: Client Uses Wrong Method

Client sends:

`GET /v1/tasks`

to create a task.

Server should return:

`405 Method Not Allowed`

## Failure 3: Resource Does Not Exist

Client requests:

`GET /v1/tasks/999999`

Server returns:

`404 Not Found`

## Failure 4: Duplicate Creation

Client tries to create a task with a unique constraint, such as:

`one active task per project per user`

Server returns:

`409 Conflict`

**Error:**

```text
{
  "error": {
    "code": "duplicate_task",
    "message": "An active task already exists for this project."
  }
}

```

## Failure 5: Server Crash During Request

If the server crashes before committing data, no change occurs.

Client may retry.

If the operation is idempotent or protected by idempotency key, retry is safe.

## Failure 6: Database Slow

API may time out.

Possible responses:

`504 Gateway Timeout`

or:

`503 Service Unavailable`

The API should not hang forever.

Timeouts must be configured.

## Failure 7: Authentication Service Down

If token validation depends on an external auth service and that service fails, the API may reject all requests.

This is a single point of failure.

Mitigations:

- local token validation for JWTs,

- cached introspection,

- circuit breakers,

- degraded modes where safe.

## Failure 8: Rate Limiter Down

If rate limiter fails open, system may be overloaded.

If it fails closed, legitimate users may be blocked.

Choice depends on risk.

For public APIs, failing open with alerts may be preferable.

For payment APIs, failing closed may be safer.

This is a trade-off.

# Trade-Offs

API design is full of trade-offs.

Let us examine major ones.

## Trade-Off 1: Resource-Oriented REST vs Action-Oriented RPC

### Resource-oriented

- GET    /tasks

- POST   /tasks

- PATCH  /tasks/123

- DELETE /tasks/123

Advantages:

- predictable,

- aligns with HTTP,

- easier caching,

- easier documentation,

- good for public APIs.

Disadvantages:

- some business actions do not fit cleanly,

- can become verbose.

Example awkward action:

`Transfer money from account A to account B`

Resource-oriented may use:

`POST /transfers`

which is actually fine.

But some operations are naturally actions.

### Action-oriented RPC

- POST /CreateTask

- POST /TransferMoney

- POST /CancelOrder

Advantages:

- explicit operations,

- can be simpler for complex workflows,

- common in internal systems.

Disadvantages:

- may ignore HTTP semantics,

- caching and tooling may be less natural,

- can become inconsistent if not governed.

When to use:

- Public web APIs: resource-oriented often works well.

- Internal high-performance services: RPC/gRPC may be better.

- Complex domain commands: action endpoints may be clearer.

Do not treat REST as a religion.

Choose based on team, clients, and operational needs.

## Trade-Off 2: JSON vs Binary Formats

### JSON

Advantages:

- readable,

- debuggable,

- widely supported,

- easy for browser/mobile clients.

Disadvantages:

- larger payloads,

- slower parsing than some binary formats,

- less strict typing unless schema enforced.

### Binary formats, e.g. Protocol Buffers

Advantages:

- compact,

- fast,

- strongly typed schemas.

Disadvantages:

- less human-readable,

- requires tooling,

- harder for casual public API consumers.

When to use:

- Public HTTP APIs: JSON often best.

- Internal service-to-service: binary may be better.

- Mobile with bandwidth concerns: consider compression or binary.

## Trade-Off 3: Offset Pagination vs Cursor Pagination

### Offset

Advantages:

- simple,

- page jumps,

- familiar.

Disadvantages:

- slow for large offsets,

- unstable with inserts/deletes.

### Cursor

Advantages:

- efficient,

- stable,

- good for feeds.

Disadvantages:

- no arbitrary page jumps,

- opaque cursors can confuse clients.

When to use:

- Admin tables: offset may be okay.

- Social feeds/chat history: cursor usually better.

- Very large datasets: cursor often safer.

## Trade-Off 4: PUT vs PATCH

### PUT

Advantages:

- clear full replacement,

- idempotent.

Disadvantages:

- client must send entire object,

- risk of accidental field loss.

### PATCH

Advantages:

- efficient partial updates,

- better for mobile clients.

Disadvantages:

- may not be idempotent,

- merge semantics can be complex.

When to use:

- Full replacement: PUT.

- Partial update: PATCH.

- Critical idempotent update: design carefully.

## Trade-Off 5: Synchronous Response vs Asynchronous Job

### Synchronous

Advantages:

- simpler client flow,

- immediate result,

- easier error handling.

Disadvantages:

- slow operations block,

- timeouts,

- resource consumption.

### Asynchronous

Advantages:

- fast acceptance,

- better scalability,

- retries and workers.

Disadvantages:

- client must poll or receive webhook,

- status tracking,

- eventual visibility.

When to use:

- Fast operation: synchronous.

- Slow/heavy operation: asynchronous.

- User must see result immediately: synchronous if possible.

- Result can be ready later: asynchronous.

## Trade-Off 6: URL Versioning vs Header Versioning

### URL versioning

- /v1/tasks

- /v2/tasks

Advantages:

- visible,

- simple routing,

- easy caching.

Disadvantages:

- URL churn,

- may encourage large breaking versions.

### Header versioning

`Accept-Version: v1`

Advantages:

- stable URLs.

Disadvantages:

- less visible,

- harder debugging,

- caching complexity.

When to use:

- Public APIs: URL versioning often clearer.

- Internal APIs: header or no explicit versioning may be fine.

## Trade-Off 7: Stateless Tokens vs Server-Side Sessions

### Stateless tokens, e.g. JWT

Advantages:

- easy horizontal scaling,

- no session store needed for validation,

- good for APIs/mobile.

Disadvantages:

- hard to revoke before expiry,

- token size,

- claim management.

### Server-side sessions

Advantages:

- easy logout/revocation,

- smaller client token/cookie.

Disadvantages:

- session store required,

- extra lookup,

- operational dependency.

When to use:

- Short-lived tokens + refresh tokens: common.

- Session store: useful when instant revocation matters.

- Hybrid: often best.

This is introductory. Security gets deeper later.

## Trade-Off 8: Broad Endpoints vs Fine-Grained Endpoints

Broad:

`GET /v1/tasks/123`

returns task plus comments, attachments, assignees, history.

Fine-grained:

- GET /v1/tasks/123

- GET /v1/tasks/123/comments

- GET /v1/tasks/123/attachments

Advantages of broad:

- fewer client round trips.

Disadvantages of broad:

- over-fetching,

- larger payloads,

- harder caching,

- more expensive queries.

Advantages of fine-grained:

- smaller payloads,

- better caching,

- clearer ownership.

Disadvantages:

- more requests,

- client complexity,

- possible N+1 request patterns.

When to use:

- Mobile/low bandwidth: fine-grained or field selection.

- Desktop admin: broad may be okay.

- Complex frontends: GraphQL or composite endpoints may help.

# Common Beginner Mistakes

## Mistake 1: Using Verbs in Every Endpoint

Bad:

- POST /createTask

- POST /getTasks

- POST /deleteTask

Better:

```text
POST /tasks
GET /tasks
DELETE /tasks/{task_id}

```

Why?

HTTP methods already express actions.

## Mistake 2: Using GET for Side Effects

Bad:

`GET /tasks/delete/123`

Why dangerous?

Browsers, crawlers, prefetchers, and retries may trigger unintended deletions.

Use:

`DELETE /tasks/123`

## Mistake 3: No Pagination

Bad:

`GET /tasks`

returns all tasks.

Why bad?

Large responses, memory issues, slow clients, database strain.

Use:

`GET /tasks?limit=20&cursor=...`

## Mistake 4: Returning Huge Objects Unnecessarily

Bad:

```text
{
  "task": {
    "title": "Buy milk",
    "full_history": "...",
    "all_comments": "...",
    "attachments_base64": "..."
  }
}

```

Why bad?

Over-fetching wastes bandwidth.

Return summary in list endpoints.

Fetch details separately when needed.

## Mistake 5: Inconsistent Error Format

One endpoint returns:

```text
{
  "message": "bad input"
}

```

Another returns:

`Error: title required`

Another returns HTML.

Why bad?

Clients cannot handle errors reliably.

Use a consistent error envelope.

## Mistake 6: Leaking Internal Details

Bad error:

`SQL syntax error near 'tasks' at line 42`

Why bad?

Security risk and confusing to clients.

Return safe error plus request ID.

Log details internally.

## Mistake 7: Ignoring Idempotency

Important operations like payments or order creation must handle retries.

If not, duplicates happen.

Use idempotency keys or unique constraints.

## Mistake 8: No Authentication or Authorization

Every endpoint must answer:

- Who is calling?

- Are they allowed?

Do not rely on client honesty.

## Mistake 9: Treating API as Database Schema

Bad:

`GET /task_rows?where=user_id=42`

This leaks internals and couples clients to schema.

APIs should express domain concepts, not database tables.

## Mistake 10: No Versioning Plan

If you never plan for change, every modification breaks clients.

You do not need `/v1` forever, but you need a compatibility strategy.

## Mistake 11: Over-Nesting Resources

Bad:

`GET /users/1/projects/2/tasks/3/comments/4/reactions/5`

Why bad?

Rigid, hard to evolve, difficult to cache and authorize.

Better:

`GET /reactions/5`

or:

`GET /comments/4/reactions`

depending on domain.

## Mistake 12: Using 200 OK for Errors

Bad:

```text
HTTP/1.1 200 OK

{
  "error": "invalid token"
}

```

Why bad?

Clients, proxies, monitoring, and retries may treat it as success.

Use proper status codes.

## Mistake 13: Ignoring Rate Limits

Public APIs will be abused.

Without rate limiting, one client can harm others.

## Mistake 14: No Request IDs

Without request IDs, debugging distributed systems becomes painful.

Add them early.

## Mistake 15: Copying Big Company APIs Without Understanding Constraints

Netflix, Google, and Amazon have specific clients, teams, scale, and history.

Their API style may not fit your system.

Understand the problem before copying the solution.

# Deep Dive

Now we go deeper into important API design topics.

## Deep Dive 1: Designing Good Resource Names

Use nouns, not verbs.

Examples:

- /tasks

- /users

- /projects

- /comments

- /payments

- /orders

Use plural collections commonly:

`GET /tasks`

Some APIs use singular:

`GET /task`

Either can work, but be consistent.

Plural is common in REST-style APIs.

## Deep Dive 2: When Action Endpoints Are Acceptable

Not everything fits CRUD.

Examples:

```text
POST /orders/{order_id}/cancel
POST /payments/{payment_id}/refund
POST /users/{user_id}/reset-password
POST /tasks/{task_id}/complete

```

These represent domain commands.

A pure resource approach might use:

```text
PATCH /orders/{order_id}
{
  "status": "cancelled"
}

```

But action endpoints can be clearer when:

- the operation has side effects,

- the state transition is meaningful,

- validation is complex,

- the client intent is explicit.

Do not force everything into CRUD if it makes the API less understandable.

## Deep Dive 3: Nested Resources Carefully

Nested resources can express ownership.

Example:

`GET /projects/42/tasks`

This is often fine.

But avoid deep nesting when the child can be accessed independently.

Example:

`GET /comments/77`

may be better than:

`GET /tasks/123/comments/77`

if comments have their own lifecycle.

Rule of thumb:

Nest only when the parent is needed to identify or scope the child.

## Deep Dive 4: Designing Request Payloads

Keep payloads focused.

Example create task:

```text
{
  "title": "Study system design",
  "description": "Chapter 4",
  "priority": "high",
  "due_date": "2026-10-10",
  "project_id": "42"
}

```

Do not accept fields that clients should not control.

Bad:

```text
{
  "title": "Study system design",
  "user_id": "attacker_chosen_user",
  "created_at": "1999-01-01",
  "is_admin": true
}

```

The server should derive trusted fields:

- owner,

- timestamps,

- permissions,

- internal status.

This prevents mass assignment vulnerabilities.

## Deep Dive 5: Designing Response Payloads

Responses should match client needs.

List response:

```text
{
  "items": [
    {
      "task_id": "123",
      "title": "Study system design",
      "status": "open",
      "updated_at": "2026-10-05T10:30:00Z"
    }
  ],
  "next_cursor": "abc",
  "has_more": true
}

```

Detail response:

```text
{
  "task_id": "123",
  "title": "Study system design",
  "description": "Read chapter and do exercises",
  "status": "open",
  "priority": "high",
  "project": {
    "project_id": "42",
    "name": "Learning"
  },
  "assignee": {
    "user_id": "42",
    "display_name": "Alice"
  },
  "created_at": "2026-10-05T10:30:00Z",
  "updated_at": "2026-10-05T10:30:00Z"
}

```

Avoid returning internal fields unless needed:

- password_hash

- internal_notes

- deleted_flag

- raw_audit_data

## Deep Dive 6: Consistent Field Naming

Pick a convention and follow it.

Examples:

- snake_case: task_id, created_at

- camelCase: taskId, createdAt

JSON APIs often use snake_case or camelCase depending on ecosystem.

Important:

Do not mix styles randomly.

Consistency reduces client bugs.

## Deep Dive 7: Dates and Times

Use ISO 8601 / RFC 3339 style timestamps.

Example:

`2026-10-05T10:30:00Z`

The `Z` means UTC.

Store times in UTC internally.

Convert to user timezone in presentation layer if needed.

Avoid ambiguous formats:

- 05/10/2026

- 10/05/2026

These can mean different things in different regions.

## Deep Dive 8: IDs

Choose IDs carefully.

Options:

| ID Type | Example | Pros | Cons |
| --- | --- | --- | --- |
| Auto-increment integer | 123 | compact, ordered | predictable, may leak count |
| UUID | 9f8b... | globally unique, hard to guess | larger, less ordered |
| ULID | 01H... | sortable, unique | slightly less common |
| Short code | abc123 | compact, user-friendly | collision management |
| Opaque string | task_123 | clear prefix | length |

For public APIs, avoid exposing sequential IDs if enumeration attacks matter.

Example bad:

- GET /users/1

- GET /users/2

- GET /users/3

Attackers can discover all users.

Use random or opaque IDs when appropriate.

## Deep Dive 9: Idempotency Implementation

A simple idempotency design:

Client sends:

`Idempotency-Key: 9f8b7c6d-5e4f-4a3b-8c9d-0e1f2a3b4c5d`

Server stores:

- idempotency_records

- -------------------

- key

- request_hash

- response_status

- response_body

- created_at

- expires_at

When request arrives:

- Check if key exists.

- If exists and request hash matches, return stored response.

- If exists but request hash differs, return conflict.

- If not exists, process request.

- Store result.

Why request hash?

To prevent a client from reusing the same key with a different body.

Example:

- First request:

- Idempotency-Key: abc

- Body: amount=100

- Second request:

- Idempotency-Key: abc

- Body: amount=999999

The server should reject the second request as conflicting.

## Deep Dive 10: Rate Limiting Algorithms, Briefly

You will study rate limiting more deeply later, but API designers should know common approaches.

### Fixed window

Count requests per minute.

Simple, but can allow bursts at window boundaries.

### Sliding window

More accurate, smoother.

More state.

### Token bucket

Allows bursts up to bucket size.

Common and flexible.

### Leaky bucket

Smooths output rate.

Good for protecting downstream systems.

API responses should communicate limits clearly.

## Deep Dive 11: API Documentation

A real API needs documentation.

Documentation should include:

- endpoints,

- methods,

- request parameters,

- response schemas,

- error codes,

- authentication,

- rate limits,

- examples,

- versioning,

- deprecation policy.

Tools like OpenAPI can describe REST APIs formally.

You do not need to master tools now.

The architectural lesson:

If the API contract is not documented, it becomes tribal knowledge and harder to evolve.

## Deep Dive 12: API Gateway vs Application-Level Handling

Some concerns can be handled at the edge:

- TLS termination,

- basic routing,

- rate limiting,

- request IDs,

- authentication token validation,

- WAF/security filtering.

Some concerns belong in the application:

- business rules,

- domain validation,

- authorization based on resource ownership,

- transactional behavior.

Do not put all logic in the gateway.

Do not put all logic in the service either.

Choose boundaries based on clarity, performance, and operational needs.

# Active Learning Checks

Pause and think before reading answers.

## Think About It

Question:

Why is this endpoint dangerous?

`GET /tasks/delete/123`

Answer direction:

Because GET requests may be retried, prefetched, cached, or triggered accidentally by browsers and crawlers. Deleting data with GET violates the expectation that GET is safe.

Use:

`DELETE /tasks/123`

## Predict

Question:

A client sends:

```text
POST /v1/payments
{
  "amount": 100
}

```

The server charges the card, but the response is lost. The client retries the exact same request.

What may happen if there is no idempotency mechanism?

Answer direction:

The server may charge the card again, creating a duplicate payment.

## Find the Bottleneck

Question:

An API endpoint:

`GET /v1/tasks`

returns all tasks for a user.

Traffic grows. Users have large task lists.

What becomes a bottleneck?

Answer direction:

Multiple things:

- database query returns too many rows,

- server memory grows during serialization,

- response payload becomes large,

- network bandwidth increases,

- client rendering slows.

Pagination is needed.

## Find the Failure

Question:

A user updates a task:

```text
PATCH /v1/tasks/123
{
  "status": "done"
}

```

The server returns success, but the client does not receive the response due to network failure.

The user retries.

Is this dangerous?

Answer direction:

Usually not, if setting status to done is idempotent.

Doing it twice results in the same final state.

But if the PATCH incremented a counter, retry could be dangerous.

## Compare

Question:

Which is better for a social feed?

Option A:

`GET /feed?offset=100000&limit=20`

Option B:

`GET /feed?cursor=abc123&limit=20`

Answer direction:

Option B is usually better for large feeds.

Deep offsets can be slow and unstable. Cursors are more efficient and stable.

## Design This

Question:

Design API endpoints for a blog system with posts and comments.

Answer direction:

Possible endpoints:

```text
GET    /v1/posts
POST   /v1/posts
GET    /v1/posts/{post_id}
PATCH  /v1/posts/{post_id}
DELETE /v1/posts/{post_id}

GET    /v1/posts/{post_id}/comments
POST   /v1/posts/{post_id}/comments
DELETE /v1/comments/{comment_id}

```

Could also use:

`GET /v1/comments?post_id=123`

depending on access patterns.

# Architecture Exercise

## Weak API Design

A beginner builds an order system with these endpoints:

- POST /doOrder

- POST /cancelOrder

- POST /getOrderDetails

- POST /updateOrderStatus

- GET /adminGetAllOrders

Requests are form-encoded.

Responses are plain text.

Errors look like:

`error`

No authentication.

No pagination.

No idempotency.

No versioning.

## Your Task

Identify the problems.

Ask:

- Is the interface predictable?

- Can clients know what failed?

- Can retries be safe?

- Can responses be cached?

- Can the API evolve?

- Can abuse be controlled?

- Can monitoring work well?

- Can mobile and web clients use it easily?

## Hint 1 — Requirements Hint

Clarify:

- Who uses the API?

- What operations are needed?

- Which operations change data?

- Which operations are read-only?

- Which operations are expensive?

- Which operations need retries?

## Hint 2 — Architecture Hint

Move toward resource-oriented endpoints and JSON.

Use HTTP methods correctly.

Add authentication headers.

Add structured errors.

Add pagination for lists.

Add idempotency for important writes.

Add versioning.

## Hint 3 — Scaling Hint

Expensive endpoints need rate limits and possibly async processing.

Large list endpoints need pagination.

Read-heavy endpoints may need caching.

## Hint 4 — Reliability Hint

Critical write endpoints need idempotency and clear failure semantics.

Timeouts must be defined.

Retry behavior must be safe.

## Improved Design Direction

```text
POST   /v1/orders
GET    /v1/orders
GET    /v1/orders/{order_id}
PATCH  /v1/orders/{order_id}
POST   /v1/orders/{order_id}/cancel
DELETE /v1/orders/{order_id}

```

Headers:

- Authorization: Bearer token

- Content-Type: application/json

- Idempotency-Key: order_create_123

- X-Request-ID: req_555

Responses:

```text
{
  "order_id": "ord_123",
  "status": "created",
  "items": [...],
  "total_amount": 4999,
  "currency": "cents"
}

```

Errors:

```text
{
  "error": {
    "code": "insufficient_inventory",
    "message": "One or more items are out of stock.",
    "request_id": "req_555"
  }
}

```

List:

`GET /v1/orders?status=open&limit=20&cursor=abc`

This is still not a complete system design, but it is a much better interface.

# Design Exercise: URL Shortener API

Now let us apply API design to a classic beginner system.

Design the API for a URL shortener.

Users can:

- submit a long URL,

- receive a short link,

- redirect from short link to long URL,

- optionally get link metadata,

- optionally delete link.

Do not design full architecture yet.

Focus on API.

## Step 1: Clarify Requirements

Questions:

- Do users need accounts?

- Can anonymous users create links?

- Can users customize short codes?

- Should links expire?

- Should we track click analytics?

- Should deleting a link be permanent?

- Is the API public or internal?

Assume:

- anonymous users can create links,

- authenticated users can manage their links,

- short codes are base62 strings,

- links can optionally expire,

- click analytics are optional,

- deletion is soft-delete.

## Step 2: Functional Requirements

System must:

- create short link,

- redirect short link,

- retrieve link metadata,

- list user links,

- delete link,

- optionally update expiration.

## Step 3: API Design

### Create short link

`POST /v1/links`

Request:

```text
{
  "url": "",
  "custom_code": "promo",
  "expires_at": "2026-12-31T23:59:59Z"
}

```

Response:

```text
201 Created
 {
  "short_code": "promo",
  "short_url": "",
  "created_at": "2026-10-05T10:30:00Z",
  "expires_at": "2026-12-31T23:59:59Z"
}

```

If custom code is taken:

```text
409 Conflict
 {
  "error": {
    "code": "short_code_taken",
    "message": "The requested short code is already in use."
  }
}

```

### Redirect

This is not a normal JSON API endpoint.

It is a browser-facing redirect.

`GET /{short_code}`

Example:

`GET /promo`

Response:

- 302 Found

- Location:

Or:

`301 Moved Permanently`

if the mapping is permanent.

Use 302 if you want to track clicks or allow future changes.

Use 301 if you want browsers to cache the redirect aggressively.

This is a trade-off.

### Get link metadata

`GET /v1/links/{short_code}`

Response:

```text
{
  "short_code": "promo",
  "url": "",
  "created_at": "2026-10-05T10:30:00Z",
  "expires_at": "2026-12-31T23:59:59Z",
  "click_count": 1542,
  "active": true
}

```

Requires authentication and ownership check.

### List user links

`GET /v1/links?limit=20&cursor=abc`

Response:

```text
{
  "items": [
    {
      "short_code": "promo",
      "short_url": "",
      "click_count": 1542,
      "created_at": "2026-10-05T10:30:00Z"
    }
  ],
  "next_cursor": "def",
  "has_more": true
}

```

### Delete link

`DELETE /v1/links/{short_code}`

Response:

`204 No Content`

Soft delete means the link no longer redirects, but metadata may remain for audit or recovery.

## Step 4: Failure Cases

| Failure | Status |
| --- | --- |
| Invalid URL | 400 or 422 |
| URL blocked for security | 400 with error code |
| Custom code taken | 409 |
| Link not found | 404 |
| Link expired | 410 or 404 depending policy |
| User not authorized | 403 or 404 |
| Rate limit exceeded | 429 |
| Storage failure | 500/503 |

## Step 5: Architectural Implications

This API suggests:

- redirect endpoint is read-heavy and cache-sensitive,

- metadata endpoint requires auth,

- custom codes require uniqueness checks,

- click analytics may be write-heavy,

- expiration cleanup may be background job,

- abuse prevention may require rate limiting and URL scanning.

You do not need to solve all of this now.

But notice:

The API already reveals many system design concerns.

# Practice Questions

Try answering without rereading.

## Conceptual Questions

- What is an API?

- What is an endpoint?

- What is a resource?

- What is the difference between GET and POST?

- What does it mean for an HTTP method to be safe?

- What does idempotent mean?

- Why is using GET for deletion dangerous?

- What is the difference between authentication and authorization?

- What is a status code?

- When should you use 401?

- When should you use 403?

- When should you use 404?

- When should you use 409?

- When should you use 429?

- When should you use 503?

- What is pagination?

- What is the difference between offset and cursor pagination?

- What is an idempotency key?

- What is API versioning?

- What is rate limiting?

- What is a webhook?

- What is the difference between synchronous and asynchronous API patterns?

- Why should error responses be consistent?

- Why should clients not send trusted fields like user_id or created_at?

- How does API design affect database indexing?

## Status Code Matching

Choose the best status code.

### Question 1

Client sends malformed JSON.

Answer:

`400 Bad Request`

### Question 2

Client has no authentication token.

Answer:

`401 Unauthorized`

### Question 3

Client is authenticated but tries to delete another user's task.

Answer:

`403 Forbidden`

or sometimes 404 for privacy.

### Question 4

Client requests a task ID that does not exist.

Answer:

`404 Not Found`

### Question 5

Client tries to create a link with a custom short code that already exists.

Answer:

`409 Conflict`

### Question 6

Client sends too many requests.

Answer:

`429 Too Many Requests`

### Question 7

Server is temporarily overloaded.

Answer:

`503 Service Unavailable`

### Question 8

Server has an unexpected bug.

Answer:

`500 Internal Server Error`

## API Design Questions

### Question 1

Redesign this endpoint:

`POST /getTasksByUser`

Better:

`GET /v1/users/{user_id}/tasks`

or:

`GET /v1/tasks?user_id={user_id}`

depending on ownership and access model.

### Question 2

Redesign this endpoint:

`GET /deleteTask?id=123`

Better:

`DELETE /v1/tasks/123`

### Question 3

A list endpoint returns all records.

Add pagination.

Example:

`GET /v1/tasks?limit=20&cursor=abc`

### Question 4

A payment endpoint can be retried by clients.

How do you prevent duplicate charges?

Answer direction:

Use an idempotency key:

`Idempotency-Key: pay_123`

Server stores result and returns same response for retries.

# Interview Questions

These are common beginner-to-intermediate system design interview questions.

## Question 1

Interviewer: What is an API and why does it matter in system design?

Good answer direction:

An API is a contract that defines how clients interact with a system. It matters because it establishes boundaries, determines access patterns, affects caching, security, retry safety, scalability, and allows the backend to evolve without breaking clients.

## Question 2

Interviewer: How would you design the API for a URL shortener?

Good answer direction:

You might say:

I would separate the public redirect endpoint from the management API. For creation: `POST /v1/links`. For redirect: `GET /{short_code}` returning 301 or 302. For metadata: `GET /v1/links/{short_code}` with authentication. For listing: paginated `GET /v1/links`. I would handle custom code conflicts with 409 and rate limiting for abuse prevention.

## Question 3

Interviewer: What is the difference between 401 and 403?

Good answer direction:

401 means unauthenticated: the server does not know who the caller is or authentication failed. 403 means authenticated but forbidden: the server knows the caller but the caller lacks permission.

## Question 4

Interviewer: Why is idempotency important?

Good answer direction:

Networks fail and clients retry. If operations are not idempotent, retries can create duplicate side effects such as double payments or duplicate orders. Idempotency keys or unique constraints make retries safe.

## Question 5

Interviewer: When would you use cursor pagination instead of offset pagination?

Good answer direction:

Cursor pagination is better for large, frequently changing datasets such as feeds or chat history. It avoids deep offset performance problems and provides more stable iteration. Offset pagination can be useful for admin tables where page jumps are needed.

## Question 6

Interviewer: Should an API ever return all data for a list endpoint?

Good answer direction:

Usually no. Returning all data can cause large payloads, memory pressure, slow responses, and denial-of-service risk. APIs should paginate by default and enforce maximum page sizes.

## Question 7

Interviewer: How does API design affect database design?

Good answer direction:

API access patterns determine which queries are needed. Frequent filters, sorts, and joins imply indexes or data model choices. For example, `GET /tasks?status=open&sort=-created_at` suggests an index on `(user_id, status, created_at)`.

## Question 8

Interviewer: What is the difference between a synchronous and asynchronous API?

Good answer direction:

A synchronous API completes the work before responding. An asynchronous API accepts the request and processes work later, often returning a job ID and status endpoint or using webhooks. Asynchronous APIs improve responsiveness for slow operations but add complexity.

## Question 9

Interviewer: How would you version an API?

Good answer direction:

Common approaches include URL versioning like `/v1/`, header versioning, or backward-compatible evolution. URL versioning is simple and visible, while header versioning keeps URLs stable. The choice depends on client ecosystem, operational tooling, and how breaking changes are expected.

## Question 10

Interviewer: What security concerns should an API address?

Good answer direction:

Authentication, authorization, input validation, rate limiting, HTTPS, secure token handling, avoiding sensitive data leakage, consistent error messages, protection against enumeration, and audit logging. The API should never trust client-provided identity or permissions.

# Self-Check

Ask yourself honestly:

- Can I explain what an API is in simple words?

- Can I distinguish between resource endpoints and action endpoints?

- Can I explain GET, POST, PUT, PATCH, and DELETE?

- Can I explain why GET should not delete data?

- Can I explain authentication vs authorization?

- Can I choose appropriate status codes for common failures?

- Can I design a consistent error response?

- Can I explain idempotency and why retries need it?

- Can I explain pagination and compare offset vs cursor?

- Can I explain why API design affects database indexes?

- Can I explain why API design affects caching?

- Can I explain synchronous vs asynchronous API patterns?

- Can I identify beginner API mistakes?

- Can I redesign a poor API into a clearer one?

If you can answer most of these, you are ready to move deeper.

If not, review:

- HTTP methods,

- status codes,

- idempotency,

- pagination,

- authentication vs authorization,

- and the request flow examples.

# DSA/Backend/Coding Connection

API design connects strongly to programming and backend development.

| Programming Concept | API/System Design Connection |
| --- | --- |
| Function signature | API endpoint contract |
| Parameters | Path/query/body inputs |
| Return value | Response body |
| Exceptions | Error status codes and error objects |
| Pure function | Safe GET-like operation |
| Side effects | POST/PATCH/DELETE operations |
| Hash map | Key-value lookup by resource ID |
| Unique constraint | Idempotency/duplicate prevention |
| Queue | Asynchronous job API |
| Iterator/cursor | Pagination |
| Serialization | JSON request/response bodies |
| Validation | Input sanitization and schema checks |
| Authentication middleware | Token/session verification |
| Authorization logic | Permission checks |
| Big-O complexity | Expensive endpoints and query patterns |

A function in code has:

- inputs

- outputs

- side effects

- errors

An API endpoint has the same idea, but across a network:

- method

- path

- headers

- body

- status code

- response body

- side effects

- failure behavior

System design is partly about designing functions that span machines.

That is why API thinking is so important.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what an API is,
- what an endpoint is,
- what a resource is,
- what HTTP methods mean,
- how to design clean URLs,
- how request bodies and response bodies work,
- what headers are used for,
- what JSON is and why APIs use it,
- what status codes mean,
- how to design errors consistently,
- what authentication and authorization mean at the API level,

## Key Takeaways (recorded)

- This chapter taught you that APIs are not just URLs.
- They are architectural contracts.
- You learned:
- an API defines how clients communicate with a system,
- endpoints represent operations,
- resources represent things the system manages,
- HTTP methods express intent,
- GET should be safe,
- POST often creates data and may need idempotency,
- PUT replaces data,

