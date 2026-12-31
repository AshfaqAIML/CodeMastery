---
lesson_id: SYSTEM-DESIGN-CH01-L09
title: "Chapter 9 — Asynchronous Systems and Message Queues"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 66
order: 9
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-9-asynchronous-systems-and-message-queues"
---

**Summary.** Imagine a user signs up for your application.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what synchronous processing means,
- what asynchronous processing means,
- why waiting inside a request can be dangerous,
- what a message queue is,
- what a producer is,
- what a consumer is,
- what a message is,
- what a message broker is,
- what a background job is,
- what an event is,
- what publish/subscribe means,

---

# Chapter 9 — Asynchronous Systems and Message Queues

In Chapter 8, you learned how to scale the application server layer using:

- stateless servers,

- load balancers,

- health checks,

- shared session stores,

- autoscaling.

That helped you scale the part of the system that receives requests and returns responses.

But many real backend systems do more than just answer requests immediately.

They also need to perform work such as:

- sending emails,

- generating thumbnails,

- resizing images,

- transcoding videos,

- processing payments,

- updating search indexes,

- sending push notifications,

- writing analytics events,

- reconciling data,

- exporting reports,

- notifying third-party systems.

Some of this work is slow.

Some of it depends on external services.

Some of it can fail temporarily.

Some of it arrives in bursts.

If all of this work happens directly inside the user’s request, the system can become slow, fragile, and hard to scale.

This chapter teaches you how asynchronous systems and message queues solve those problems.

You will learn:

- what synchronous processing is,

- what asynchronous processing is,

- why queues exist,

- what producers and consumers are,

- what messages and events are,

- what message brokers do,

- how background jobs work,

- how retries work,

- why duplicate messages happen,

- what dead-letter queues are,

- what ordering means in queues,

- what event-driven systems are,

- and when asynchronous processing helps or hurts.

This is not a chapter about memorizing Kafka or RabbitMQ.

It is a chapter about understanding the problem that queues solve.

## Why This Matters

Imagine a user signs up for your application.

During signup, your system wants to:

- create the user account,

- send a welcome email,

- initialize preferences,

- notify analytics,

- provision storage,

- send a push notification to mobile,

- create a default project.

If all of this happens synchronously inside the signup request, the user may wait several seconds.

Worse:

- if the email provider is slow, signup becomes slow,

- if analytics fails, signup may fail,

- if storage provisioning times out, the user may not be created,

- if one dependency has a outage, the whole signup flow may break.

This is bad.

A better design may be:

- Create user account

- Return success to user

- Send welcome email later

- Provision storage later

- Notify analytics later

The user does not need to wait for every side effect.

This is where asynchronous processing and message queues become useful.

Queues allow a system to say:

“I received your request. I will do the rest of the work soon.”

That improves responsiveness and resilience.

But it also introduces new problems:

- How does the user know when the work is done?

- What if the worker crashes?

- What if the same message is processed twice?

- What if messages arrive out of order?

- What if the queue becomes huge?

- What if a bad message keeps failing?

This chapter teaches you how to reason about those problems.

## Prerequisites

Before reading this chapter, you should understand:

- what a client is,

- what a server is,

- what an API is,

- what HTTP requests and responses are,

- what status codes are,

- what a database is,

- what caching is,

- what application servers are,

- basic failure thinking,

- basic traffic estimation.

If you have read Chapters 1–8, you are ready.

# Start With a Real-World Problem

Suppose you build a photo-sharing app.

Users upload photos.

After upload, the system needs to:

- store the original image,

- create a thumbnail,

- create a medium-size version,

- scan the image for malware,

- update photo metadata,

- notify followers,

- send analytics events.

Now imagine a user uploads a 10 MB photo.

If the API server does all of this before responding:

- User uploads photo

- Server stores photo

- Server creates thumbnail

- Server creates medium image

- Server scans for malware

- Server updates metadata

- Server notifies followers

- Server sends analytics

- Server finally responds: “Upload complete”

The user may wait many seconds.

If thumbnail generation takes 8 seconds, the user stares at a spinner.

If malware scanning takes 15 seconds, the request may time out.

If follower notification fails because a third-party push service is down, should the upload fail?

Probably not.

The photo was uploaded successfully. The notification can be retried later.

So the system needs a better pattern:

- User uploads photo

- Server stores photo

- Server records upload as “processing”

- Server puts work into a queue

- Server responds: “Upload accepted”

- Background workers generate thumbnails, scan, notify, analyze

This is asynchronous processing.

The user gets a fast response.

Heavy or unreliable work happens later.

But now new questions appear:

- Where is the queue stored?

- Who reads from the queue?

- What if a worker crashes halfway?

- What if the same job is processed twice?

- What if the queue grows too large?

- How does the client know when the photo is ready?

- What if thumbnail generation fails permanently?

Message queues and workers help answer these questions.

# Intuition

A message queue is like a line at a bakery.

Imagine you walk into a bakery and want a custom cake.

The baker does not make the cake while you stand at the counter for three hours.

Instead:

- You place an order.

- The baker writes your order on a ticket.

- The ticket goes into a queue.

- Bakers behind the counter process tickets one by one.

- When the cake is ready, you are notified.

You did not block at the counter.

The bakery can accept many orders.

The bakers can work at their own pace.

If one baker is slow, the queue absorbs the delay.

If another baker joins, they can take tickets from the same queue.

This is the core idea of asynchronous processing:

Accept work quickly, put it somewhere safe, and process it later with workers.

A message queue is the “ticket line” for software systems.

# Core Concept

Let us build asynchronous systems from first principles.

## 1. What Is Synchronous Processing?

### Simple explanation

Synchronous processing means:

The system waits for the work to finish before continuing or responding.

### Example

User clicks “Upload Photo.”

The server:

- receives upload

- stores file

- creates thumbnail

- scans file

- updates database

- notifies users

- responds to client

The client waits until all steps finish.

### Request flow

- Client

- |

- | request

- v

- Server

- |

- | do all work now

- v

- Database / External Services

- |

- | result

- v

- Server

- |

- | response

- v

- Client

### Advantages

- simple mental model,

- immediate result,

- easier error handling for small tasks,

- client knows success/failure right away.

### Disadvantages

- slow operations block the user,

- server resources are tied up,

- failures in side effects can fail the main operation,

- external service latency affects request latency,

- traffic bursts can overwhelm the server.

### When synchronous is okay

Synchronous processing is good when:

- the work is fast,

- the work must complete before responding,

- the user must see the result immediately,

- the operation is small and reliable.

Examples:

- create a task,

- update a profile field,

- read a record,

- simple validation,

- quick database transaction.

## 2. What Is Asynchronous Processing?

### Simple explanation

Asynchronous processing means:

The system accepts the work now, but processes it later.

### Example

User clicks “Upload Photo.”

The server:

- receives upload

- stores file metadata as processing

- places job in queue

- responds: accepted

Later, a worker:

- reads job from queue

- creates thumbnail

- scans file

- updates metadata

- notifies user

### Request flow

- Client

- |

- | request

- v

- API Server

- |

- | enqueue job

- v

- Message Queue

- |

- | later

- v

- Worker

- |

- | process

- v

- Database / External Service

### Advantages

- faster response to client,

- decouples request handling from heavy work,

- workers can scale independently,

- retries are easier,

- traffic spikes can be buffered,

- failures in side effects do not necessarily fail the main request.

### Disadvantages

- result may not be ready immediately,

- more complex status tracking,

- duplicate processing possible,

- ordering becomes harder,

- more components to operate,

- eventual consistency.

### When asynchronous is useful

Asynchronous processing is useful when:

- work is slow,

- work involves external services,

- work can be retried,

- work is bursty,

- work does not need to complete before responding,

- work can be processed by separate workers.

Examples:

- send email,

- generate thumbnail,

- transcode video,

- build search index,

- process payment callback,

- send push notification,

- generate report,

- ingest analytics events.

## 3. Why Queues Exist

A queue exists to solve several problems at once.

### Problem 1: Slow work blocks users

If a request takes 10 seconds because of thumbnail generation, users suffer.

A queue allows the API to respond quickly.

### Problem 2: Traffic bursts overload servers

Suppose normally you receive 10 uploads per minute.

Suddenly you receive 1,000 uploads in one minute.

If workers must handle every upload immediately, the system may crash.

A queue can hold extra work until workers catch up.

### Problem 3: Dependencies fail temporarily

Email providers, payment providers, and push notification services can fail.

If you call them directly inside the user request, the user request fails.

With a queue, you can retry later.

### Problem 4: Different work needs different scaling

API servers may be good at handling HTTP requests.

Workers may be better at CPU-heavy video transcoding.

Queues allow you to scale them separately.

### Problem 5: Multiple services need to react to the same event

When a user signs up:

- notification service sends welcome email,

- analytics service records signup,

- billing service creates trial,

- search service indexes user profile.

Instead of the signup service calling all of them directly, it can publish an event:

`UserSignedUp`

Other services can subscribe to that event.

This is called event-driven architecture.

## 4. What Is a Message?

### Simple explanation

A message is a small unit of work or information sent through a queue.

### Formal term

Message.

### Example

A message to send a welcome email:

```text
{
  "message_id": "msg_123",
  "type": "send_welcome_email",
  "user_id": "42",
  "email": "",
  "created_at": "2026-10-05T10:30:00Z"
}

```

A message to generate a thumbnail:

```text
{
  "message_id": "msg_456",
  "type": "generate_thumbnail",
  "photo_id": "ph_789",
  "storage_key": "photos/789/original.jpg",
  "size": "150x150"
}


```
### Important beginner point

Messages should usually be small.

Do not put a huge video file directly inside a message.

Instead, put a reference:

`storage_key, photo_id, job_id`

The worker reads the reference and fetches the file from object storage.

## 5. What Is a Producer?

### Simple explanation

A producer is the component that creates and sends messages to a queue.

### Formal term

Producer.

### Example

The API server creates a message:

`generate_thumbnail`

and sends it to the queue.

The API server is the producer.

### Diagram

- [API Server]

- |

- | produce message

- v

- [Message Queue]

## 6. What Is a Consumer?

### Simple explanation

A consumer is the component that reads messages from a queue and processes them.

### Formal term

Consumer, worker.

### Example

A background worker reads:

`generate_thumbnail`

and creates the thumbnail.

### Diagram

- [Message Queue]

- |

- | consume message

- v

- [Worker]

## 7. What Is a Message Broker?

### Simple explanation

A message broker is the system that stores and delivers messages between producers and consumers.

### Formal term

Message broker.

### Example

Conceptually:

`Producer → Message Broker → Consumer`

The broker may provide:

- queues,

- topics,

- persistence,

- retries,

- acknowledgements,

- routing,

- monitoring,

- dead-letter handling.

Examples you may hear:

- RabbitMQ,

- Kafka,

- AWS SQS,

- Google Pub/Sub,

- Azure Service Bus,

- Redis Streams.

But the concept matters more than the product.

A message broker is infrastructure for passing work or events between components safely.

## 8. Queue vs Topic / Publish-Subscribe

These are two common messaging patterns.

### Queue pattern

A queue usually means:

One message is processed by one consumer.

Example:

`Job: resize photo`

You do not want five workers resizing the same photo five times.

One worker should do it.

Diagram:

- Producer

- |

- v

- Queue

- |

- +--> Worker A

- +--> Worker B

- +--> Worker C

If Worker A takes the message, Workers B and C do not process that same message.

This is useful for background jobs.

### Publish/subscribe pattern

A topic or pub/sub system means:

One message can be delivered to multiple subscribers.

Example:

`Event: UserSignedUp`

Multiple services may care:

- notification service,

- analytics service,

- billing service,

- search service.

Diagram:

- Producer

- |

- | UserSignedUp event

- v

- Event Bus / Topic

- |

- +--> Notification Service

- +--> Analytics Service

- +--> Billing Service

- +--> Search Service

Each subscriber gets its own copy or its own consumption position.

This is useful for event-driven systems.

## 9. What Is a Background Job?

### Simple explanation

A background job is a unit of work that runs outside the main user request.

### Formal term

Background job, async job, task.

### Example

When a user requests a monthly report, the system may:

- create job

- enqueue job

- return job_id

- worker generates report

- worker stores result

- client polls or receives webhook

### Job status example

```text
{
  "job_id": "job_987",
  "status": "processing",
  "progress": 45,
  "created_at": "2026-10-05T10:30:00Z"
}

```

When done:

```text
{
  "job_id": "job_987",
  "status": "succeeded",
  "result_url": "/v1/reports/rpt_555/download"
}

```

## 10. What Is an Event?

### Simple explanation

An event is a message that says something happened.

### Formal term

Event.

### Examples

- UserSignedUp

- PhotoUploaded

- PaymentSucceeded

- OrderCancelled

- TaskCompleted

- VideoTranscodeFinished

Events are usually named in past tense:

Something happened.

Commands are different.

A command says:

Do something.

Examples:

- SendWelcomeEmail

- GenerateThumbnail

- ResizeImage

- ChargePayment

### Why the distinction matters

Events are good for broadcasting facts.

Commands are good for assigning work.

Many systems use both:

```text
PhotoUploaded event
   ↓
Thumbnail Service receives it
   ↓
Thumbnail Service enqueues GenerateThumbnail command

```

## 11. Synchronous API vs Asynchronous API

You learned API design in Chapter 4.

Now connect it to asynchronous processing.

### Synchronous API

Client requests work and waits for final result.

Example:

```text
POST /v1/tasks
{
  "title": "Buy milk"
}

```

Response:

```text
201 Created
{
  "task_id": "123"
}

```

The task is ready immediately.

### Asynchronous API

Client requests work and receives a job identifier.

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
202 Accepted
{
  "job_id": "job_987",
  "status_url": "/v1/jobs/job_987"
}

```

Client later checks:

`GET /v1/jobs/job_987`

Response while running:

```text
{
  "job_id": "job_987",
  "status": "running",
  "progress": 60
}

```

Response when finished:

```text
{
  "job_id": "job_987",
  "status": "succeeded",
  "result_url": "/v1/reports/rpt_555/download"
}


```
### Status codes for async APIs

Common status codes:

| Code | Meaning |
| --- | --- |
| 200 OK | Completed now |
| 201 Created | Resource created now |
| 202 Accepted | Request accepted, processing later |
| 204 No Content | Success, no body |
| 429 Too Many Requests | Queue or rate limit pressure |
| 503 Service Unavailable | System cannot accept work now |

`202 Accepted` is especially important for asynchronous APIs.

It tells the client:

I have accepted your request, but the final result is not ready yet.

## 12. How Clients Learn the Result

If work happens later, how does the client know when it is done?

There are three common patterns.

### Pattern 1: Polling

Client periodically asks:

`GET /v1/jobs/job_987`

Advantages:

- simple,

- works everywhere,

- easy to debug.

Disadvantages:

- wasted requests,

- delayed detection,

- can load the server,

- poor battery usage on mobile if too frequent.

Use when:

- jobs are short,

- client needs result soon,

- simplicity matters.

### Pattern 2: Webhooks

Server calls client when work is done.

Example:

```text
POST
{
  "job_id": "job_987",
  "status": "succeeded"
}

```

Advantages:

- efficient,

- immediate notification,

- good for server-to-server integrations.

Disadvantages:

- client must expose endpoint,

- retries needed,

- security signatures needed,

- ordering and duplicates matter.

Use when:

- integrating with external systems,

- long-running jobs,

- server-to-server callbacks.

### Pattern 3: Real-time push

Server pushes result over WebSocket, SSE, or mobile push.

Advantages:

- instant user experience.

Disadvantages:

- persistent connections,

- more complex infrastructure,

- state management.

Use when:

- user is watching progress,

- real-time updates are important,

- system already has real-time infrastructure.

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| Synchronous | Wait for work to finish now |
| Asynchronous | Accept work now, process later |
| Message | Unit of work or event sent through a queue |
| Producer | Component that sends messages |
| Consumer | Component that reads and processes messages |
| Worker | Service that consumes messages and does work |
| Queue | Ordered holding area for messages |
| Message broker | System that stores and delivers messages |
| Topic | Channel where multiple subscribers can receive events |
| Publish/subscribe | One message delivered to many consumers |
| Background job | Work performed outside the request path |
| Event | Message saying something happened |
| Command | Message telling a system to do something |
| Acknowledgement | Consumer tells broker it successfully processed a message |
| Retry | Attempt failed work again |
| Dead-letter queue | Queue for messages that keep failing |
| Poison message | Bad message that repeatedly fails |
| Idempotent consumer | Consumer that can safely process duplicate messages |
| Ordering | Guarantee about sequence of message processing |
| Consumer lag | How far behind consumers are from producers |
| Backpressure | Signal that system is overloaded and should slow down |
| At-most-once | Message may be lost but not duplicated |
| At-least-once | Message may be duplicated but not lost |
| Exactly-once | Message effectively processed once, difficult and system-dependent |

# Mental Model

A useful mental model is:

```text
User request
   ↓
API accepts work
   ↓
API stores necessary state
   ↓
API publishes message/job
   ↓
API returns quickly
   ↓
Queue holds work
   ↓
Worker consumes work
   ↓
Worker processes job
   ↓
Worker updates status/result
   ↓
Client polls, receives webhook, or gets push update

```

Another way:

```text
Fast path:
Client → API → Queue → Response

Slow path:
Queue → Worker → Database/External Service → Status Update

```

The key idea:

Do not make the user wait for everything.

But also:

Do not pretend work is done when it is not.

# Architecture Diagram

Let us evolve the architecture step by step.

## Stage 1: Everything Synchronous

- [Client]

- |

- v

- [API Server]

- |

- +--> [Database]

- |

- +--> [Email Provider]

- |

- +--> [Image Processor]

- |

- +--> [Analytics Service]

Problem:

- API server waits for all dependencies,

- slow dependencies make user requests slow,

- failures in side effects can fail main request.

## Stage 2: Add a Queue

- [Client]

- |

- v

- [API Server]

- |

- +--> [Database]

- |

- +--> [Message Queue]

- |

- +--> [Email Worker]

- +--> [Image Worker]

- +--> [Analytics Worker]

Now:

- API server accepts request quickly,

- workers process side effects later,

- failures can be retried,

- workers can scale independently.

## Stage 3: Job Status Tracking

- [Client]

- |

- v

- [API Server]

- |

- +--> [Database / Job Store]

- |

- +--> [Message Queue]

- |

- +--> [Worker]

- |

- v

- [Update job status]

Client can ask:

`GET /v1/jobs/{job_id}`

## Stage 4: Event-Driven System

- [Order Service]

- |

- | OrderCreated event

- v

- [Event Bus]

- |

- +--> [Payment Service]

- +--> [Inventory Service]

- +--> [Notification Service]

- +--> [Analytics Service]

Services react to facts instead of calling each other directly.

# Step-by-Step Request Flow

Let us trace a concrete asynchronous flow.

## Scenario: User uploads a photo

API:

`POST /v1/photos`

Goal:

- accept upload quickly,

- process thumbnail later,

- let client know when ready.

## Step 1: Client Requests Upload Permission

Client asks API for an upload slot.

```text
POST /v1/upload-intents
{
  "filename": "sunset.jpg",
  "content_type": "image/jpeg",
  "size_bytes": 3145728
}

```

## Step 2: API Validates Request

API checks:

- user authenticated,

- file type allowed,

- file size allowed,

- user quota okay.

## Step 3: API Creates Upload Record

API stores in database:

- upload_id = upl_123

- user_id = 42

- status = initialized

- expires_at = soon

## Step 4: API Returns Upload URL

Response:

```text
{
  "upload_id": "upl_123",
  "upload_url": "",
  "expires_at": "2026-10-05T10:45:00Z"
}

```

## Step 5: Client Uploads File Directly to Storage

Client sends bytes to object storage.

This avoids forcing the API server to stream huge files.

## Step 6: Client Tells API Upload Completed

```text
POST /v1/photos
{
  "upload_id": "upl_123",
  "caption": "Sunset beach"
}

```

## Step 7: API Verifies Upload

API checks with storage:

- did file arrive?

- is size correct?

- is content type acceptable?

- does checksum match?

## Step 8: API Creates Photo Metadata

Database row:

- photo_id = ph_456

- upload_id = upl_123

- user_id = 42

- caption = Sunset beach

- status = processing

- created_at = now

## Step 9: API Publishes Messages

API sends messages to queue:

```text
{
  "message_id": "msg_001",
  "type": "generate_thumbnail",
  "photo_id": "ph_456"
}
 {
  "message_id": "msg_002",
  "type": "scan_image",
  "photo_id": "ph_456"
}
 {
  "message_id": "msg_003",
  "type": "photo_uploaded",
  "photo_id": "ph_456",
  "user_id": "42"
}

```

## Step 10: API Responds Quickly

```text
202 Accepted
{
  "photo_id": "ph_456",
  "status": "processing",
  "status_url": "/v1/photos/ph_456"
}

```

The user does not wait for thumbnail generation.

## Step 11: Workers Process Messages

Thumbnail worker:

- read generate_thumbnail message

- fetch original image from storage

- create thumbnail

- store thumbnail

- update photo metadata

Malware scanner:

- read scan_image message

- scan file

- update scan status

Notification service:

- read photo_uploaded event

- notify followers

## Step 12: Client Checks Status

`GET /v1/photos/ph_456`

While processing:

```text
{
  "photo_id": "ph_456",
  "status": "processing"
}

```

When ready:

```text
{
  "photo_id": "ph_456",
  "status": "ready",
  "image_url": "",
  "thumbnail_url": ""
}

```

## Step 13: Failure During Processing

Suppose thumbnail generation fails because image is corrupted.

Worker may:

- retry a few times,

- if still failing, mark photo status as failed,

- send message to dead-letter queue,

- notify user or admin.

Example status:

```text
{
  "photo_id": "ph_456",
  "status": "failed",
  "error": {
    "code": "invalid_image",
    "message": "The uploaded file could not be processed."
  }
}

```

The important point:

The original upload request already succeeded. The processing failure is represented as job/photo status, not as a failed HTTP upload response.

# Simple Example: Welcome Email

Let us start with the simplest useful example.

## Synchronous signup

- User signs up

- API creates user

- API sends welcome email

- API responds

Problem:

- email provider may be slow,

- email failure may make signup fail.

## Asynchronous signup

- User signs up

- API creates user

- API publishes SendWelcomeEmail message

- API responds: account created

- Email worker sends email later

Architecture:

- [Browser]

- |

- v

- [Auth API]

- |

- +--> [Database]

- |

- +--> [Message Queue]

- |

- v

- [Email Worker]

- |

- v

- [Email Provider]

Message:

```text
{
  "message_id": "msg_777",
  "type": "send_welcome_email",
  "user_id": "42",
  "email": ""
}

```

Worker behavior:

- receive message

- look up user language/template

- call email provider

- if success, acknowledge message

- if temporary failure, retry later

- if permanent failure, move to dead-letter queue

This is a classic beginner-friendly use of queues.

# Practical Example: Video Upload and Transcoding

Video systems are strongly asynchronous.

A user uploads a video.

The system may need to:

- store raw video,

- check file integrity,

- transcode into multiple resolutions,

- generate thumbnails,

- extract metadata,

- moderate content,

- make video available on CDN,

- notify user.

This can take minutes.

You absolutely do not want the user’s HTTP request to wait for all of this.

## Architecture

- [Client]

- |

- v

- [Upload API]

- |

- +--> [Object Storage]

- |

- +--> [Metadata DB]

- |

- +--> [Message Queue]

- |

- +--> [Transcode Worker]

- +--> [Thumbnail Worker]

- +--> [Moderation Worker]

- +--> [Publish Worker]

## Flow

- 1. Client requests upload URL

- 2. Upload API returns storage upload URL

- 3. Client uploads video to storage

- 4. Client tells API upload complete

- 5. API creates video record: status = processing

- 6. API publishes TranscodeRequested event

- 7. API returns 202 Accepted

- 8. Transcode workers process video

- 9. Workers update status as segments become available

- 10. Client polls or receives webhook

## Status example

```text
{
  "video_id": "vid_123",
  "status": "transcoding",
  "progress": 35,
  "available_qualities": []
}

```

Later:

```text
{
  "video_id": "vid_123",
  "status": "ready",
  "available_qualities": ["360p", "720p", "1080p"],
  "playback_url": ""
}

```

This is asynchronous processing at real scale.

# Practical Example: Payment Processing

Payments are delicate.

Some parts must be synchronous, some can be asynchronous.

Example:

User clicks “Pay.”

The system may:

- create payment record,

- call payment provider,

- wait for provider response,

- update order status,

- send receipt email,

- update analytics,

- notify fulfillment.

Should all of this be synchronous?

Not necessarily.

A safer pattern:

- Create payment record as pending

- Call payment provider

- If provider returns immediate result:

- update payment status

- Else:

- wait for webhook/callback

- Publish PaymentSucceeded or PaymentFailed event

- Other services react asynchronously

Important:

- The user may need immediate confirmation, so payment authorization may be synchronous or near-synchronous.

- Receipt email, analytics, and fulfillment can be asynchronous.

- Payment status must be idempotent because provider webhooks may arrive multiple times.

Example webhook:

```text
{
  "event_id": "evt_123",
  "type": "payment.succeeded",
  "payment_id": "pay_987"
}

```

If the same webhook is delivered twice, the system must not charge or fulfill twice.

This is why idempotency matters.

# Retries

## 13. Why Retries Are Necessary

Networks fail.

External services fail.

Databases become temporarily slow.

A worker may crash.

A message may be delivered while a dependency is down.

If the failure is temporary, retrying may solve it.

Example:

- Email provider returns 503 Service Unavailable

- Wait a bit

- Try again

- Success

## 14. Retry Policy

A retry policy defines:

- how many times to retry,

- how long to wait between retries,

- which errors are retryable,

- when to give up.

Example:

- max_attempts = 5

- initial_delay = 1 second

- backoff_multiplier = 2

- max_delay = 60 seconds

- retry_on = [timeout, 5xx, temporary_rate_limit]

- do_not_retry_on = [invalid_email, malformed_message, permission_denied]

## 15. Exponential Backoff

### Simple explanation

Wait longer after each failure.

Example:

```text
Attempt 1 fails → wait 1s
Attempt 2 fails → wait 2s
Attempt 3 fails → wait 4s
Attempt 4 fails → wait 8s
Attempt 5 fails → wait 16s


```
### Why useful

If a service is overloaded, immediate retries can make it worse.

Backoff gives it time to recover.

## 16. Jitter

If many workers fail at the same time and all retry after exactly 8 seconds, they may hit the service together.

Jitter adds randomness:

`delay = base_delay + random_offset`

Example:

`Attempt 3 delay = 4s + random(0–2s)`

This spreads out retries.

## 17. Retry Budgets

A retry budget limits how many retries the system performs overall.

Why?

During large outages, retries can multiply traffic and cause a retry storm.

Example:

- Normal requests: 1,000/sec

- Retry budget: 10%

- Max retry requests: 100/sec

If retries exceed budget, drop or delay lower-priority retries.

# Acknowledgements and Message Completion

## 18. What Is an Acknowledgement?

### Simple explanation

An acknowledgement, often called ack, means:

The consumer tells the broker: “I finished this message successfully. You can remove it.”

### Example

Worker receives:

`send_welcome_email`

It sends email successfully.

Then it acks the message.

Broker removes it from queue.

## 19. What If Worker Crashes After Processing but Before Ack?

This is a classic distributed systems problem.

Suppose:

- Worker receives message

- Worker sends email

- Worker crashes before ack

- Broker did not receive ack

- Broker redelivers message

- Another worker sends email again

**Result:**

Duplicate email.

This is why consumers should be idempotent when duplicates matter.

# Duplicate Messages

## 20. Why Duplicates Happen

Duplicates are normal in many queue systems.

Common causes:

- consumer processed message but crashed before ack,

- network timeout prevented ack from reaching broker,

- broker redelivers message,

- producer sent same message twice,

- retry at API layer caused duplicate event,

- webhook provider retries callback.

Beginner mindset:

Do not assume a message will be delivered exactly once unless your system explicitly guarantees it and you understand the cost.

Many practical systems use:

`at-least-once delivery + idempotent consumers`

## 21. What Is an Idempotent Consumer?

### Simple explanation

An idempotent consumer can process the same message multiple times without causing incorrect side effects.

### Example of non-idempotent consumer

Message:

```text
{
  "type": "increment_like_count",
  "post_id": "123"
}

```

If processed twice, likes increase by 2 instead of 1.

Bad.

### Idempotent design

Use a unique event ID or business key.

Consumer keeps record:

`processed_event_id`

Before processing:

- If event_id already processed:

- ignore or return previous result

- Else:

- process and record event_id

Example:

`event_id = evt_999`

First delivery:

`not seen → process → mark evt_999 processed`

Second delivery:

`already seen → skip`

This makes duplicates safe.

## 22. Idempotency in Practice

Idempotency can be implemented with:

- unique database constraints,

- processed-message tables,

- status fields,

- version numbers,

- business keys,

- upserts,

- token buckets for counters,

- distributed locks when necessary.

Example database uniqueness:

- processed_messages

- ------------------

- message_id PK

- processed_at

Insert before or during processing:

- INSERT INTO processed_messages (message_id, processed_at)

- VALUES ('msg_123', NOW());

If insert fails because already exists, skip processing.

Careful design is needed so you do not mark processed before actually succeeding.

Common pattern:

- Start processing in transaction

- Insert processed marker

- Perform side effect if possible

- Commit

For external side effects, you may need:

`idempotency key passed to external provider`

Example:

`Payment provider idempotency key = payment_attempt_123`

# Dead-Letter Queues

## 23. What Is a Dead-Letter Queue?

### Simple explanation

A dead-letter queue, or DLQ, is a place to store messages that cannot be processed successfully after retries.

### Formal term

Dead-letter queue.

### Why needed

Without a DLQ, a bad message may keep failing and block or clutter the main queue.

A DLQ isolates problematic messages for inspection.

### Example

Message:

```text
{
  "type": "generate_thumbnail",
  "photo_id": "ph_bad"
}

```

Worker tries:

- attempt 1: fails

- attempt 2: fails

- attempt 3: fails

- move to DLQ

Now main queue can continue.

Engineers can inspect the DLQ later.

## 24. What Is a Poison Message?

### Simple explanation

A poison message is a message that repeatedly causes failure.

### Examples

- malformed JSON,

- missing required field,

- invalid file reference,

- unsupported image format,

- bug-triggering payload,

- message that causes worker crash.

### Handling poison messages

Possible actions:

- move to DLQ,

- alert operators,

- quarantine,

- replay after fix,

- discard if safe,

- repair payload manually.

Important:

Do not let one poison message stop all workers.

# Ordering

## 25. What Is Message Ordering?

### Simple explanation

Ordering means messages are processed in the sequence they were produced.

### Example

Events for a task:

- TaskCreated

- TaskUpdated

- TaskDeleted

If processed out of order:

- TaskDeleted

- TaskCreated

- TaskUpdated

The system may recreate a deleted task or update a nonexistent task.

Bad.

## 26. Why Global Ordering Is Expensive

If a queue must preserve order for all messages globally, it often cannot parallelize well.

Why?

Because every consumer must respect one total sequence.

That limits throughput.

Many high-throughput systems therefore offer:

- no ordering guarantee,

- or ordering only within a partition/key/group.

## 27. Partition Ordering

A common compromise:

Messages with the same key are ordered, but different keys can be processed in parallel.

Example key:

`task_id`

Messages:

- task_123: Created

- task_123: Updated

- task_123: Deleted

These stay ordered.

But:

`task_456: Created`

can be processed in parallel with task_123 messages.

Diagram:

- Producer

- |

- v

- Queue/Topic with partitions

- |

- +--> Partition for task_123: ordered

- +--> Partition for task_456: ordered

This gives both ordering and scalability.

## 28. When Ordering Matters

Ordering is important for:

- state machines,

- audit logs,

- financial events,

- task lifecycle,

- document edits,

- inventory changes,

- chat messages in a conversation,

- configuration changes.

Ordering may be less important for:

- analytics counts,

- non-critical notifications,

- idempotent upserts with timestamps/versions,

- independent jobs.

Beginner rule:

Ask whether ordering matters per entity, not whether the whole system needs global ordering.

# Consumer Lag and Backpressure

## 29. What Is Consumer Lag?

### Simple explanation

Consumer lag is the amount of unprocessed work sitting in the queue.

### Example

Producers create:

`1,000 messages/minute`

Consumers process:

`600 messages/minute`

Lag grows:

`400 messages/minute`

Eventually queue may become huge.

### Why it matters

Growing lag means:

- jobs take longer,

- users wait longer,

- memory/storage may fill,

- timeouts may increase,

- system may be heading toward overload.

## 30. What Is Backpressure?

### Simple explanation

Backpressure is the system saying:

I am falling behind. Slow down.

### Examples

- API returns 429 Too Many Requests,

- API returns 503 Service Unavailable,

- queue rejects new messages,

- producer throttles itself,

- low-priority jobs are delayed,

- non-critical analytics events are dropped.

### Why important

Without backpressure, an overloaded queue can grow until infrastructure fails.

With backpressure, the system protects itself.

## 31. Handling Consumer Lag

Options:

- add more workers,

- improve worker efficiency,

- prioritize important messages,

- delay low-priority work,

- increase queue capacity,

- shed load,

- alert operators,

- rate-limit producers.

Example policy:

- If lag < 1,000: normal

- If lag > 10,000: scale workers

- If lag > 100,000: reject low-priority jobs and alert

# At-Most-Once, At-Least-Once, Exactly-Once

These terms often confuse beginners.

Let us explain simply.

## 32. At-Most-Once Delivery

### Simple explanation

The message is delivered at most once.

It may be lost, but it will not be duplicated.

### Example

Worker receives message, broker removes it immediately, worker crashes before processing.

**Result:**

Message lost.

### Use when

- losing some messages is acceptable,

- duplicates are worse than loss.

Examples:

- some telemetry,

- best-effort cache updates,

- non-critical metrics.

## 33. At-Least-Once Delivery

### Simple explanation

The message will be delivered one or more times.

It may be duplicated, but it should not be lost under normal conditions.

### Example

Worker processes message but crashes before ack.

Broker redelivers.

**Result:**

Duplicate delivery.

### Use when

- losing messages is unacceptable,

- consumers can be made idempotent.

This is very common in practice.

## 34. Exactly-Once Delivery

### Simple explanation

The message is effectively processed exactly once, even if delivered multiple times.

### Reality check

True exactly-once is difficult.

Many systems achieve “effectively once” by combining:

- at-least-once delivery,

- idempotent consumers,

- transactions,

- deduplication,

- offset management.

Beginner takeaway:

Do not casually promise exactly-once. Design for duplicates and make consumers idempotent.

# Event-Driven Systems

## 35. What Is Event-Driven Architecture?

### Simple explanation

Event-driven architecture means components communicate by publishing and subscribing to events instead of calling each other directly.

### Example

Order service publishes:

`OrderCreated`

Other services react:

- Payment Service listens for OrderCreated

- Inventory Service listens for OrderCreated

- Notification Service listens for OrderCreated

- Analytics Service listens for OrderCreated

Diagram:

- Order Service

- |

- | OrderCreated

- v

- Event Bus

- |

- +--> Payment Service

- +--> Inventory Service

- +--> Notification Service

- +--> Analytics Service

### Advantages

- loose coupling,

- easier to add new subscribers,

- independent scaling,

- resilience through buffering,

- natural audit trail if events are stored.

### Disadvantages

- eventual consistency,

- harder debugging,

- event schema evolution,

- duplicate events,

- ordering complexity,

- more infrastructure.

Event-driven systems are powerful but not automatically better.

## 36. Commands vs Events in Event-Driven Systems

Example:

- Event: PhotoUploaded

- Command: GenerateThumbnail

A `PhotoUploaded` event says:

This fact happened.

A `GenerateThumbnail` command says:

Please do this work.

A clean design often separates them:

```text
PhotoUploaded event
   ↓
Media Service decides what work is needed
   ↓
Publish GenerateThumbnail command
   ↓
Thumbnail Worker processes command

```

This avoids putting too much logic into the event itself.

# Kafka and RabbitMQ as Concepts

Do not memorize these tools.

Understand what problems they represent.

## 37. RabbitMQ Conceptually

RabbitMQ is often used as a message broker for task queues and routing.

Typical ideas:

- producers send messages,

- queues hold messages,

- consumers acknowledge messages,

- exchanges route messages,

- dead-letter queues handle failures.

Good conceptual use cases:

- background jobs,

- work queues,

- RPC-like async tasks,

- routing messages to different worker pools.

Beginner view:

RabbitMQ can act like a smart postal system for messages.

## 38. Kafka Conceptually

Kafka is often used as a distributed event log.

Important ideas:

- messages are appended to topics,

- topics are split into partitions,

- each partition has an ordered sequence,

- consumers track offsets,

- messages can be retained and replayed,

- consumer groups allow parallel consumption.

Good conceptual use cases:

- high-throughput event streams,

- logs,

- metrics,

- change data capture,

- event sourcing,

- replayable event histories.

Beginner view:

Kafka can act like a durable, replayable journal of events.

## 39. Queue vs Log

A simple queue often removes messages after processing.

A log often retains messages for a period and allows consumers to replay from positions.

Example:

Queue:

- Job: send email

- After success → remove

Log:

- Event: UserSignedUp

- Retain for 7 days

- Multiple consumers can read at their own pace

This distinction is useful.

Not every message system needs replayability.

Not every job system needs an event log.

# Queues and APIs

## 40. Designing an Async API

A good asynchronous API should answer:

- What did the client request?

- What is the job ID?

- What is the current status?

- Where can the client check progress?

- What happens on failure?

- Is the request retry-safe?

- Are there rate limits?

- Are there size/quota limits?

Example:

```text
POST /v1/exports
{
  "type": "user_tasks",
  "format": "csv"
}

```

Response:

```text
202 Accepted
{
  "export_id": "exp_123",
  "status": "queued",
  "status_url": "/v1/exports/exp_123"
}

```

Status:

`GET /v1/exports/exp_123`

Response:

```text
{
  "export_id": "exp_123",
  "status": "processing",
  "progress": 70
}

```

Finished:

```text
{
  "export_id": "exp_123",
  "status": "succeeded",
  "download_url": ""
}

```

Failed:

```text
{
  "export_id": "exp_123",
  "status": "failed",
  "error": {
    "code": "export_too_large",
    "message": "The requested export exceeds the maximum allowed size."
  }
}

```

## 41. Idempotency in Async APIs

If client retries:

`POST /v1/exports`

should the system create two exports?

Maybe not.

Use an idempotency key:

`Idempotency-Key: export_user_42_month_2026_09`

Server stores:

`idempotency_key → export_id`

Retry returns same export.

This is especially important for:

- payments,

- orders,

- exports,

- notification sends,

- file processing,

- any expensive or side-effectful job.

# Scaling Example

Let us estimate when queues become useful.

## Scenario: Notification service

Suppose:

- 1 million daily active users

- Each user triggers 2 notifications/day

Total notifications/day:

`2,000,000 notifications/day`

Average:

`2,000,000 / 86,400 ≈ 23 notifications/sec`

Peak factor 5:

`≈ 115 notifications/sec`

If each notification takes 200 ms, one worker can process:

`1 / 0.2 = 5 notifications/sec`

Average workers needed:

`23 / 5 ≈ 5 workers`

Peak workers needed:

`115 / 5 ≈ 23 workers`

But notifications may involve external providers with rate limits and failures.

So architecture:

- API Server

- |

- v

- Notification Queue

- |

- +--> Notification Worker 1

- +--> Notification Worker 2

- ...

- +--> Notification Worker N

- |

- v

- Email/Push/SMS Providers

Queues allow:

- API to respond quickly,

- workers to scale,

- retries for provider failures,

- buffering during spikes,

- isolation from slow external providers.

## Scenario: Report generation

Suppose:

- 10,000 report requests/day

- Each report takes 30 seconds of CPU work

Total CPU seconds/day:

`10,000 × 30 = 300,000 CPU-seconds/day`

Average CPU cores needed:

`300,000 / 86,400 ≈ 3.5 cores`

Peak factor 5:

`≈ 17.5 cores`

If each worker has 2 cores:

`Peak workers ≈ 9`

But reports may be bursty.

Queue allows:

- API accepts request

- Worker pool processes reports

- Status endpoint shows progress

Without queue:

- API servers may run reports directly,

- long requests occupy connections,

- timeouts increase,

- scaling becomes messy.

# Failure Scenario

Asynchronous systems introduce many failure modes.

Let us examine them carefully.

## Failure 1: Queue Is Unavailable

If the queue broker is down, producers may not be able to enqueue work.

Effects:

- API cannot accept async jobs,

- background work stops,

- users may see errors.

Mitigations:

- highly available queue cluster,

- retries with backoff,

- fallback to synchronous processing for critical work,

- local buffer/spool if appropriate,

- circuit breaker,

- clear user error messages.

Important design question:

Should the API fail if the queue is unavailable?

For non-critical work, maybe accept and warn? Usually not safe unless you have durable local buffering.

For critical work, fail clearly rather than pretend success.

## Failure 2: Worker Crashes While Processing

Example:

- Worker receives message

- Worker starts sending email

- Worker crashes

If message was not acked, broker may redeliver.

Effect:

- duplicate delivery possible.

Mitigation:

- idempotent consumer,

- transactional processing where possible,

- status records,

- unique constraints.

## Failure 3: Worker Processes Successfully but Ack Fails

Example:

- Worker sends email

- Worker acks

- Ack message lost

- Broker redelivers

Effect:

- duplicate email.

Mitigation:

- idempotency key,

- deduplication table,

- provider-side idempotency.

## Failure 4: Poison Message Blocks Queue

A bad message repeatedly fails.

If workers keep retrying it, they waste capacity.

Mitigation:

- max retry count,

- dead-letter queue,

- exponential backoff,

- alerting,

- quarantine.

## Failure 5: Consumer Lag Grows

Producers send faster than consumers process.

Effects:

- jobs delayed,

- queue storage grows,

- timeouts,

- possible overload.

Mitigation:

- scale consumers,

- prioritize messages,

- rate-limit producers,

- shed low-priority work,

- improve worker performance,

- alert early.

## Failure 6: Messages Arrive Out of Order

Example:

- TaskUpdated

- TaskCreated

If consumer processes update before create, it may fail.

Mitigation:

- partition by entity ID,

- version numbers,

- upsert semantics,

- retry later if prerequisite missing,

- dead-letter if unrecoverable.

## Failure 7: Duplicate Event Causes Duplicate Side Effect

Example:

`PaymentSucceeded delivered twice`

Worker fulfills order twice.

Mitigation:

- idempotent consumer,

- unique business key,

- order status state machine,

- payment event deduplication.

## Failure 8: External Provider Rate Limits Workers

Email provider allows only 100 sends/sec.

Workers may collectively exceed that.

Mitigation:

- global rate limiter,

- provider-specific queues,

- token bucket,

- worker concurrency limits,

- retry with backoff,

- priority lanes.

## Failure 9: Message Contains Sensitive Data

A message may include email, token, PII, or payment details.

Risks:

- logs leak data,

- queue storage becomes sensitive store,

- unauthorized consumers read data.

Mitigation:

- store references, not secrets,

- encrypt messages if needed,

- restrict queue access,

- avoid logging payloads,

- set retention policies,

- mask sensitive fields.

Beginner rule:

Put IDs and references in messages, not large or sensitive payloads, unless necessary.

## Failure 10: Job Status Becomes Inconsistent

Worker completes job but fails to update status.

Client keeps seeing `processing`.

Mitigation:

- update status in same transaction where possible,

- reconciliation jobs,

- timeouts marking stale jobs as failed,

- idempotent status updates,

- observability alerts.

# Trade-Offs

Asynchronous systems are full of trade-offs.

## Trade-Off 1: Synchronous vs Asynchronous

### Synchronous

Advantages:

- simpler,

- immediate result,

- easier debugging for small systems,

- no job status needed.

Disadvantages:

- slow operations block users,

- dependencies affect request latency,

- failures can cascade,

- harder to absorb bursts.

### Asynchronous

Advantages:

- faster API responses,

- decoupling,

- retries,

- independent scaling,

- better spike handling.

Disadvantages:

- eventual visibility,

- duplicate handling,

- more components,

- status tracking,

- harder debugging.

When to use synchronous:

- fast operations,

- result needed immediately,

- simple workflow,

- low traffic.

When to use asynchronous:

- slow operations,

- external dependencies,

- bursty workloads,

- retryable side effects,

- multiple consumers of events.

## Trade-Off 2: Queue vs Direct Service Call

### Direct call

`Order Service → Payment Service`

Advantages:

- simple,

- immediate response,

- easy to understand.

Disadvantages:

- tight coupling,

- payment outage affects order request,

- scaling harder,

- retries manual.

### Queue/event

- Order Service publishes OrderCreated

- Payment Service consumes later

Advantages:

- decoupled,

- buffered,

- retryable,

- scalable.

Disadvantages:

- eventual consistency,

- more complexity,

- status tracking.

Rule:

Use direct calls when you need an immediate answer. Use queues/events when you can accept delayed processing.

## Trade-Off 3: At-Least-Once vs At-Most-Once

### At-least-once

Advantages:

- less chance of losing work.

Disadvantages:

- duplicates possible,

- consumers must be idempotent.

### At-most-once

Advantages:

- no duplicates from redelivery.

Disadvantages:

- messages may be lost.

Most critical systems prefer:

`at-least-once + idempotent consumers`

unless loss is acceptable.

## Trade-Off 4: Ordering vs Throughput

Global ordering:

- easier reasoning,

- lower throughput,

- less parallelism.

Partition ordering:

- higher throughput,

- more complex,

- ordering only per key.

No ordering:

- maximum flexibility,

- consumers must handle out-of-order events.

Ask:

Do I need ordering globally, per entity, or not at all?

## Trade-Off 5: Durability vs Speed

Persistent queues:

- messages survive broker restart,

- safer,

- slower,

- more storage.

Memory-only queues:

- faster,

- less durable,

- risk losing messages.

Use durable queues for important jobs.

Use faster non-durable mechanisms only when loss is acceptable.

## Trade-Off 6: Simple Worker vs Workflow Engine

Simple worker:

`read message → do task → ack`

Good for small jobs.

Workflow engine:

`multi-step process with state, retries, timers, compensations`

Good for complex sagas.

Do not build a giant workflow engine if simple queues suffice.

## Trade-Off 7: Event-Driven vs Request-Driven

Event-driven:

- components react to facts,

- loosely coupled,

- scalable,

- harder to trace.

Request-driven:

- caller expects response,

- easier immediate semantics,

- tighter coupling.

Many systems use both.

# Common Beginner Mistakes

## Mistake 1: Using a Queue for Everything

Beginners sometimes say:

Put it in Kafka.

But not every operation needs async processing.

If the user needs the result immediately and the work is fast, synchronous may be better.

## Mistake 2: Pretending Async Means No User Feedback

If you return `202 Accepted`, you must provide a way to check status or notify completion.

Otherwise users do not know whether work succeeded.

## Mistake 3: Ignoring Duplicate Messages

Duplicates are normal.

If your consumer charges money, sends email, or creates orders, it must handle duplicates.

## Mistake 4: Putting Huge Payloads in Messages

Do not put entire videos, images, or large JSON blobs in queue messages.

Store data in object storage/database and pass references.

## Mistake 5: No Dead-Letter Queue

Bad messages can block workers.

Use DLQs or equivalent isolation.

## Mistake 6: Infinite Retries

Retrying forever can waste resources and hide bugs.

Use max attempts, backoff, and DLQ.

## Mistake 7: Retrying Non-Retryable Errors

If email address is invalid, retrying will not help.

Distinguish temporary failures from permanent failures.

## Mistake 8: Ignoring Ordering When It Matters

If events for the same entity must be processed in order, design partition keys and consumer logic accordingly.

## Mistake 9: No Monitoring

You must monitor:

- queue depth,

- consumer lag,

- processing latency,

- failure rate,

- retry rate,

- DLQ size,

- worker health.

Otherwise queues become silent black holes.

## Mistake 10: Treating Queue as Database

Queues are for work/events, not long-term authoritative storage.

Important state should live in databases or durable stores.

## Mistake 11: Letting Low-Priority Jobs Starve Critical Jobs

If analytics messages flood the queue, password reset emails may delay.

Use priority queues or separate queues.

## Mistake 12: No Idempotency in API Layer

If client retries `POST /jobs`, the system may create duplicate jobs.

Use idempotency keys or business uniqueness.

# Deep Dive

Now we go deeper into important asynchronous design topics.

## Deep Dive 1: Transactional Outbox Pattern

Problem:

You want to update database and publish event atomically.

Example:

- Create order

- Publish OrderCreated

If database commit succeeds but event publish fails, other services never learn about the order.

If event publish succeeds but database fails, services react to an order that does not exist.

Solution: outbox pattern.

### Idea

Store the event in the same database transaction as the business change.

Table:

- outbox_events

- -------------

- event_id

- aggregate_id

- event_type

- payload

- created_at

- published_at

Flow:

- BEGIN transaction

- INSERT order

- INSERT outbox_event

- COMMIT

- Separate publisher reads unpublished outbox events

- Publishes to queue/broker

- Marks published

Advantages:

- better atomicity between DB state and event publication,

- reliable event publishing.

Disadvantages:

- more complexity,

- publisher must handle duplicates,

- outbox table grows and needs cleanup.

This is a very important pattern in real systems.

## Deep Dive 2: Saga Pattern

Some business processes span multiple services.

Example:

- Create order

- Reserve inventory

- Charge payment

- Assign delivery driver

If payment fails, inventory reservation should be released.

A traditional database transaction may not span all services.

A saga coordinates steps and defines compensating actions.

Example:

- Step 1: Reserve inventory

- Compensation: Release inventory

- Step 2: Charge payment

- Compensation: Refund payment

- Step 3: Assign driver

- Compensation: Unassign driver

Two styles:

### Choreography

Services react to events:

```text
OrderCreated → Inventory reserves
InventoryReserved → Payment charges
PaymentCharged → Delivery assigns

```

Advantages:

- decentralized.

Disadvantages:

- harder to trace,

- cycles possible,

- compensation logic scattered.

### Orchestration

A coordinator/saga orchestrator directs steps:

```text
Saga Orchestrator
  → reserve inventory
  → charge payment
  → assign driver
  → if failure, run compensations

```

Advantages:

- clearer workflow,

- easier monitoring.

Disadvantages:

- orchestrator becomes important component.

Beginner takeaway:

Sagas are useful for multi-step distributed workflows, but they add complexity. Do not use them for simple operations.

## Deep Dive 3: Priority Queues

Not all messages are equally urgent.

Examples:

- password reset email,

- fraud alert,

- payment confirmation,

- marketing email,

- analytics event.

You may want separate queues:

- critical_queue

- normal_queue

- bulk_queue

- analytics_queue

Workers scale differently per queue.

This prevents low-priority bulk work from blocking urgent work.

## Deep Dive 4: Rate Limiting and Throttling Workers

External providers often have limits.

Example:

- SMS provider: 50 messages/sec

- Email provider: 200 messages/sec

If workers call too fast, provider returns errors.

Solutions:

- token bucket per provider,

- worker concurrency limits,

- delayed messages,

- separate provider queues,

- global distributed rate limiter.

## Deep Dive 5: Delayed Jobs and Scheduled Work

Some work should happen later:

- Send reminder 24 hours before event

- Retry failed job after 5 minutes

- Expire coupon at midnight

- Check payment status after 10 minutes

Some brokers support delayed/scheduled messages.

If not, you can use:

- database scheduled jobs,

- timer service,

- delay queue,

- cron-like worker,

- future-dated messages polled by scheduler.

Be careful with time drift and duplicate scheduling.

## Deep Dive 6: Idempotent Consumer Design Patterns

Common patterns:

### 1. Deduplication table

`processed_messages(message_id PK, processed_at)`

### 2. Business uniqueness

`UNIQUE(order_id, event_type)`

### 3. State machine guard

`Only transition order from PAID to SHIPPED if status == PAID`

### 4. Upsert with version

`Update record only if incoming version > stored version`

### 5. External idempotency key

`Pass idempotency_key to payment provider`

Choose based on side effect type.

## Deep Dive 7: Observability for Async Systems

Important metrics:

| Metric | Why It Matters |
| --- | --- |
| Queue depth | How much pending work exists |
| Consumer lag | How far behind workers are |
| Message age | Oldest unprocessed message |
| Processing latency | How long workers take |
| Failure rate | How many messages fail |
| Retry rate | How often redelivery happens |
| DLQ size | Persistent failures |
| Throughput | Messages processed/sec |
| Worker count | Current capacity |
| End-to-end latency | Time from produce to completion |

Logs should include:

- message_id

- job_id

- trace_id

- attempt_count

- consumer_id

- error_code

Traces should propagate context from producer to broker to consumer.

Without observability, async systems become mysterious.

## Deep Dive 8: Security Considerations

Messages may cross service boundaries.

Consider:

- authentication: who can publish/consume?

- authorization: can this consumer read this topic/queue?

- encryption: in transit and at rest,

- payload sensitivity: avoid secrets/PII when possible,

- signing: verify event source,

- replay protection: nonces/timestamps,

- retention: delete old messages,

- access logging.

Example:

Do not put password reset tokens in plain events if many services can consume them.

Use references and secure stores.

## Deep Dive 9: Message Schema Evolution

Over time, message formats change.

Example old event:

```text
{
  "user_id": 42
}

```

New event:

```text
{
  "user_id": "usr_42",
  "tenant_id": "t_9"
}

```

If consumers expect old format, things break.

Practices:

- version events,

- additive changes when possible,

- deprecate fields gradually,

- schema registry or contract tests,

- consumers ignore unknown fields if safe,

- document breaking changes.

Event schemas are part of system design, not just coding.

## Deep Dive 10: Fan-Out

Fan-out means one event leads to many downstream actions.

Example:

```text
User posted update
→ notify followers
→ update feed caches
→ index in search
→ send analytics
→ moderate content

```

Fan-out can be expensive.

If a user has 1 million followers, notifying all immediately may overload the system.

Strategies:

- async fan-out,

- batch notifications,

- priority tiers,

- pull-based feeds,

- hybrid push/pull,

- rate limiting.

You will see fan-out again in feed systems, but the queue concept is important here.

# Active Learning Checks

Pause and think before reading answers.

## Think About It

Question:

Why is it dangerous to send an email synchronously inside a signup request?

Answer direction:

Because email providers can be slow or fail. If signup waits for email, user experience degrades and email outage can block account creation. The core signup can succeed while email is processed later.

## Predict

Question:

A worker processes a payment message and charges the user, but crashes before acknowledging the message. The broker redelivers the message. What may happen if the consumer is not idempotent?

Answer direction:

The user may be charged twice.

## Find the Bottleneck

Question:

Your API responds quickly, but users complain that uploaded photos take many minutes to appear. Monitoring shows:

- Queue depth: growing steadily

- Worker CPU: 100%

- Database: healthy

Where is the bottleneck?

Answer direction:

Workers are too slow or too few. Queue depth grows because consumption cannot keep up with production.

## Find the Failure

Question:

A single malformed message keeps failing and being retried. Workers spend time on it repeatedly.

What is this problem?

Answer direction:

Poison message. It should be retried with limits and moved to a dead-letter queue.

## Compare

Question:

Which is better?

Option A:

`Global ordering for all messages`

Option B:

`Ordering per user_id partition`

Answer direction:

Option B is usually better for scalability. It preserves order where it matters while allowing parallel processing across different users.

## Design This

Question:

Design an asynchronous flow for password reset emails.

Requirements:

- user requests reset,

- email sent soon,

- reset token expires in 15 minutes,

- duplicate requests should not send too many emails.

Answer direction:

Possible flow:

- API validates request

- API creates reset token in database/cache

- API publishes SendPasswordResetEmail message

- API returns success without revealing too much

- Worker consumes message

- Worker checks token still valid and rate limit

- Worker sends email

- Worker marks email sent

Idempotency:

- use reset_request_id,

- deduplicate email sends,

- rate limit per user/IP.

Security:

- do not log token,

- short TTL,

- signed token,

- avoid user enumeration.

# Architecture Exercise

## Weak Design

A beginner builds a video upload system like this:

- [Client]

- |

- v

- [API Server]

- |

- +--> [Object Storage]

- |

- +--> [Transcode directly inside request]

- |

- +--> [Notify user inside request]

- |

- v

- [Response after 5 minutes]

Problems:

- user waits minutes,

- API server resources tied up,

- transcoder failure fails upload response,

- no retry mechanism,

- no status tracking,

- traffic bursts overload API server.

## Your Task

Improve the design using asynchronous processing.

Ask:

- What should happen immediately?

- What can happen later?

- Where should jobs be stored?

- How does client know progress?

- What if transcode fails?

- What if notification fails?

## Hint 1 — Requirements Hint

Clarify:

- acceptable upload response time,

- transcode duration,

- retry policy,

- status updates,

- priority levels.

## Hint 2 — Architecture Hint

Separate API from workers:

- API accepts upload

- API stores metadata

- API enqueues transcode job

- Workers transcode

- Status endpoint reports progress

## Hint 3 — Scaling Hint

Scale workers independently from API servers.

Use queue depth and worker latency to autoscale.

## Hint 4 — Reliability Hint

Use:

- persistent queue,

- retries with backoff,

- dead-letter queue,

- idempotent workers,

- job status reconciliation.

## Improved Architecture

- [Client]

- |

- v

- [Upload API]

- |

- +--> [Metadata DB]

- |

- +--> [Object Storage]

- |

- +--> [Message Queue]

- |

- +--> [Transcode Worker Pool]

- +--> [Thumbnail Worker]

- +--> [Notification Worker]

Client flow:

```text
1. Request upload URL
2. Upload video to storage
3. Notify API
4. API returns 202 + video_id
5. Client polls /videos/{id}/status
6. Workers update status
7. Video becomes ready

```

Failure handling:

```text
Transcode fails → retry → if permanent failure → status failed + DLQ/alert
Notification fails → retry independently
Duplicate messages → idempotent status updates

```

This is much more robust.

# Design Exercise: Notification Service

Design a simple notification service.

Users can receive:

- email,

- push notification,

- SMS.

System must:

- accept notification requests,

- send messages later,

- retry temporary failures,

- avoid duplicate sends,

- support priority,

- monitor delivery status.

Do not design full global scale yet.

Focus on asynchronous architecture.

## Step 1: Clarify Requirements

Questions:

- What notification types?

- Are messages user-specific?

- What are priority levels?

- What are provider rate limits?

- Do we need delivery receipts?

- Do we need templates?

- Do we need user preferences/opt-outs?

- What is acceptable delay?

Assume:

- email and push first,

- SMS later,

- password reset is critical,

- marketing is low priority,

- duplicate sends are harmful,

- provider failures are common.

## Step 2: Functional Requirements

Service must:

- accept notification request,

- resolve user channels,

- check preferences/opt-outs,

- render template,

- enqueue delivery job,

- send via provider,

- retry failures,

- record delivery status,

- expose status.

## Step 3: Non-Functional Requirements

- critical notifications delivered quickly,

- low-priority notifications can be delayed,

- no duplicate sends for same logical notification,

- observable queue lag,

- provider rate limits respected,

- sensitive data protected.

## Step 4: API Design

Request:

```text
POST /v1/notifications
Idempotency-Key: notif_password_reset_user_42

{
  "user_id": "42",
  "type": "password_reset",
  "channels": ["email"],
  "template": "password_reset_en",
  "priority": "critical",
  "data": {
    "reset_url": "..."
  }
}

```

Response:

```text
202 Accepted
{
  "notification_id": "ntf_123",
  "status": "queued",
  "status_url": "/v1/notifications/ntf_123"
}

```

Status:

```text
{
  "notification_id": "ntf_123",
  "status": "sent",
  "channels": {
    "email": {
      "status": "delivered",
      "provider_message_id": "msg_999"
    }
  }
}

```

## Step 5: Data Model

### notifications

- notification_id

- user_id

- type

- priority

- status

- idempotency_key

- created_at

- updated_at

### notification_channels

- notification_id

- channel

- status

- provider_message_id

- attempt_count

- last_error

- sent_at

- delivered_at

### processed_notification_events

- message_id

- processed_at

For idempotent consumers.

## Step 6: Architecture

- [Client Service]

- |

- v

- [Notification API]

- |

- +--> [Notification DB]

- |

- +--> [Queue: critical]

- +--> [Queue: normal]

- +--> [Queue: bulk/marketing]

- |

- +--> [Email Worker Pool]

- +--> [Push Worker Pool]

- +--> [SMS Worker Pool]

- |

- v

- [Providers]

Priority queues prevent marketing from blocking password resets.

## Step 7: Request Flow

- 1. Client calls POST /notifications

- 2. API validates user/template

- 3. API checks idempotency key

- 4. API stores notification record as queued

- 5. API publishes message to appropriate queue

- 6. API returns 202

- 7. Worker consumes message

- 8. Worker checks preferences/opt-outs

- 9. Worker renders template

- 10. Worker calls provider with idempotency key if available

- 11. Worker updates channel status

- 12. Worker acks message

- 13. If failure temporary, retry with backoff

- 14. If permanent, mark failed and maybe DLQ

## Step 8: Failure Handling

| Failure | Response |
| --- | --- |
| Provider timeout | retry with backoff |
| Invalid email | permanent failure, no retry |
| Duplicate message | idempotency check skips send |
| Queue overload | reject low priority, accept critical |
| Worker crash | redelivery, idempotent consumer |
| Poison template | DLQ + alert |
| Provider rate limit | throttle worker, delay messages |

## Step 9: Security

- Do not log reset tokens.

- Encrypt provider credentials.

- Restrict queue access.

- Validate template variables.

- Respect user opt-out.

- Rate limit notification requests.

- Avoid sending secrets in push payloads.

## Step 10: Observability

Monitor:

- notifications_created_per_minute

- queue_depth_by_priority

- delivery_latency

- failure_rate_by_provider

- retry_rate

- duplicate_suppressed_count

- dlq_size

- provider_rate_limit_errors

## Hint System

If you want to try before reading solution:

### Hint 1 — Requirements Hint

Ask which notifications are critical and which can be delayed.

### Hint 2 — Architecture Hint

Use separate queues by priority and channel.

### Hint 3 — Scaling Hint

Scale workers based on queue depth and provider limits.

### Hint 4 — Reliability Hint

Use idempotency keys and dead-letter queues.

## Final Solution Direction

A reasonable design:

- Notification API

- |

- +--> Notification DB

- |

- +--> Critical Queue

- +--> Normal Queue

- +--> Bulk Queue

- |

- +--> Email Workers

- +--> Push Workers

- +--> SMS Workers

- |

- v

- Providers

Key properties:

- async acceptance,

- priority separation,

- idempotent sends,

- retries with backoff,

- DLQ for poison messages,

- provider rate limiting,

- status tracking,

- observability.

# Practice Questions

Try answering without rereading.

## Conceptual Questions

- What is synchronous processing?

- What is asynchronous processing?

- Why do queues exist?

- What is a producer?

- What is a consumer?

- What is a message?

- What is a message broker?

- What is the difference between a queue and a topic?

- What is a background job?

- What is an event?

- What is a command?

- What does 202 Accepted mean?

- What is polling?

- What is a webhook?

- What is a retry?

- What is exponential backoff?

- What is jitter?

- What is a dead-letter queue?

- What is a poison message?

- Why do duplicate messages happen?

- What is an idempotent consumer?

- What is message ordering?

- What is partition ordering?

- What is consumer lag?

- What is backpressure?

- What is at-least-once delivery?

- What is at-most-once delivery?

- What is event-driven architecture?

- What is the transactional outbox pattern?

- What is a saga?

## Scenario Questions

### Question 1

A user signup flow sends email, updates analytics, and provisions storage synchronously. Signup sometimes takes 6 seconds. What change would you consider?

Answer direction:

Make non-critical side effects asynchronous via queue/workers.

### Question 2

A worker sends an email, then crashes before ack. The message is redelivered. What must be true to avoid duplicate emails?

Answer direction:

The consumer must be idempotent, using message ID, notification ID, or provider idempotency key.

### Question 3

Queue depth grows continuously while worker CPU is 100%. What is the likely problem?

Answer direction:

Consumers cannot keep up. Add workers, improve processing, or shed/rate-limit low-priority work.

### Question 4

A message repeatedly fails due to malformed payload. What should happen?

Answer direction:

Retry with limits, then move to dead-letter queue and alert.

### Question 5

You need events for the same order to be processed in order, but different orders can be processed in parallel. How can you design the queue?

Answer direction:

Partition/order by order_id.

## Design Questions

### Question 1

Design an asynchronous flow for generating CSV exports.

Answer direction:

```text
POST /exports → create export job → enqueue → return job_id
Worker reads query, generates CSV, stores file, updates status
Client polls status or receives webhook

```

Include idempotency, size limits, expiration, monitoring.

### Question 2

Design a retry policy for sending push notifications.

Answer direction:

- Retry temporary failures up to N times

- Exponential backoff with jitter

- Do not retry invalid token永久 failures

- Move repeated failures to DLQ

- Respect provider rate limits

- Record delivery status

### Question 3

When would you not use a queue?

Answer direction:

When operation is fast, result needed immediately, side effects must be transactional with response, or complexity is not justified.

# Interview Questions

These are common beginner-to-intermediate system design interview questions.

## Question 1

Interviewer: What is the difference between synchronous and asynchronous processing?

Good answer direction:

Synchronous processing waits for work to finish before responding. Asynchronous processing accepts work now and completes it later. Async improves responsiveness and decoupling but introduces eventual consistency, status tracking, retries, and duplicate handling.

## Question 2

Interviewer: Why do we need message queues?

Good answer direction:

Queues decouple producers from consumers, absorb traffic spikes, enable retries, allow independent scaling, and prevent slow or unreliable work from blocking user requests.

## Question 3

Interviewer: What happens if a consumer crashes after processing a message but before acknowledging it?

Good answer direction:

The broker may redeliver the message, causing duplicate processing. Therefore consumers should be idempotent or the system should use transactions/deduplication.

## Question 4

Interviewer: How do you handle duplicate messages?

Good answer direction:

Use idempotency keys, unique constraints, processed-message tables, state machines, versioning, or provider-side idempotency. Design consumers so repeated delivery does not create incorrect side effects.

## Question 5

Interviewer: What is a dead-letter queue?

Good answer direction:

A DLQ stores messages that repeatedly fail processing. It prevents poison messages from blocking normal workers and allows operators to inspect, fix, replay, or discard them.

## Question 6

Interviewer: How do you design an asynchronous API?

Good answer direction:

Return `202 Accepted` with a job/resource ID and status endpoint. Support idempotency keys, define failure states, provide webhooks or polling, and monitor queue lag and end-to-end latency.

## Question 7

Interviewer: When should work be synchronous instead of asynchronous?

Good answer direction:

When the result is needed immediately, the operation is fast, the workflow is simple, or eventual consistency would harm user experience. For example, reading a record or creating a small task may be synchronous.

## Question 8

Interviewer: What is consumer lag and why does it matter?

Good answer direction:

Consumer lag is unprocessed messages waiting in the queue. Growing lag means work is delayed, users may experience slow completion times, and the system may be overloaded. It guides scaling and alerting.

## Question 9

Interviewer: How do you preserve ordering in a scalable queue system?

Good answer direction:

Avoid global ordering unless necessary. Partition messages by entity key, such as user_id or order_id, so messages for the same entity are ordered while different entities can be processed in parallel.

## Question 10

Interviewer: What is the transactional outbox pattern?

Good answer direction:

It stores events in the same database transaction as business state changes. A separate publisher reads the outbox and sends events to the broker. This improves reliability of event publishing and avoids inconsistency between database commits and message publication.

# Self-Check

Ask yourself honestly:

- Can I explain synchronous vs asynchronous processing in simple words?

- Can I explain why a queue exists?

- Can I define producer, consumer, message, and broker?

- Can I describe a basic async request flow?

- Can I explain what 202 Accepted means?

- Can I explain why duplicate messages happen?

- Can I design an idempotent consumer?

- Can I explain what a dead-letter queue is for?

- Can I explain retry backoff and jitter?

- Can I describe consumer lag and why it matters?

- Can I explain ordering trade-offs?

- Can I decide whether a given operation should be async or sync?

- Can I identify failure modes in an async system?

- Can I explain the transactional outbox pattern at a high level?

If you can answer most of these, you are ready to continue.

If not, review:

- async API flow,

- idempotent consumers,

- retries and DLQs,

- ordering,

- consumer lag,

- and event-driven architecture.

# DSA/Backend/Coding Connection

Queues connect directly to data structures and backend programming.

| Programming Concept | System Design Connection |
| --- | --- |
| Queue data structure | Message queue / task queue |
| Producer-consumer pattern | Workers consuming jobs |
| Thread pool | Worker pool processing messages |
| Retry loop | Message redelivery/backoff |
| Idempotent function | Safe duplicate processing |
| Hash set | Deduplication of processed message IDs |
| State machine | Job status transitions |
| Log structure | Event log / Kafka-like topics |
| Partitioning | Ordered parallel consumption |
| Backpressure | Bounded queues / throttling |
| Serialization | Message payloads |
| Dead letter | Failed task quarantine |

In code, a simple queue may be:

- enqueue(job)

- dequeue() → process(job)

In distributed systems, the same idea becomes:

`producer → broker → consumer group → workers`

The core computer-science idea remains:

Buffer work so producers and consumers can operate independently.

System design scales that idea across machines, failures, networks, and organizations.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what synchronous processing means,
- what asynchronous processing means,
- why waiting inside a request can be dangerous,
- what a message queue is,
- what a producer is,
- what a consumer is,
- what a message is,
- what a message broker is,
- what a background job is,
- what an event is,
- what publish/subscribe means,

## Key Takeaways (recorded)

- This chapter taught you asynchronous systems and message queues.
- The central problem is:
- Some work is too slow, too unreliable, too bursty, or too decoupled to perform directly inside a user request.
- Queues help by allowing:
- producers to send messages,
- brokers to store/deliver messages,
- consumers/workers to process messages later,
- APIs to respond quickly,
- systems to retry failures,
- components to scale independently,

## Self-Assessment (recorded)

- Deduplication table
- Business uniqueness
- State machine guard
- Upsert with version
- External idempotency key

