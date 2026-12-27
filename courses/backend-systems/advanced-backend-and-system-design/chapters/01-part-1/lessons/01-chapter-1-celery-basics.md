---
lesson_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01-L01
title: "Celery Basics"
chapter_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01
course_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 1
tags: "advanced-backend-and-system-design"
original_slug: "chapter-1-celery-basics"
---

**Summary.** In real backend systems, not everything should be done instantly.
**Prerequisites.** None recorded.

---

# Celery Basics

### (Tasks, Workers, Brokers, Async Job Processing)

## Introduction (Why This Matters in Backend)

In real backend systems, not everything should be done instantly.

### 🔹 Problem:

### User uploads image → processing takes 10 seconds

### If handled in API:

### ❌ API becomes slow

### ❌ User waits

### ❌ Poor experience

### 👉 Solution:

### 👉 Background Processing

### 🔹 What is Background Task?

### Task executed:

### 👉 Outside request-response cycle

### Examples:

- Sending emails

- Image processing

- Data analysis

- Notifications

### 🔹 What is Celery?

Celery is a distributed task queue system.

### 👉 It allows you to:

- Run tasks in background

- Handle heavy operations

- Scale workers

### 👉 If you master Celery:

- You build scalable systems

- You handle real-world workloads

- You pass system design interviews

## Core Concepts

## How Background Processing Works

### Flow:

### Client → API → Task Queue → Worker → Result

### 🔹 Components:

## Celery Architecture

### 🔹 Main Components:

### Task

### Function executed in background

### Broker

### Message queue (Redis/RabbitMQ)

### Worker

### Process that executes tasks

### Example Flow:

### API → Redis → Worker → Task executed

## Installing Celery

### pip install celery redis

## Creating Celery App

```text
from celery import Celerycelery_app = Celery( "tasks", broker="redis://localhost:6379/0")
```

## Defining a Task

```text
@celery_app.taskdef send_email(user): print(f"Sending email to {user}")
```

## Running Worker

### celery -A main worker --loglevel=info

## Calling Task

### send_email.delay("Ali")

### 🔹 Key Concept:

- .delay() → async execution

- Task runs in background

## Using Celery with FastAPI

### Example:

```text
@app.post("/send-email")def trigger(): send_email.delay("Ali") return {"message": "Email task started"}
```

### Backend Benefit:

- Fast API response

- Heavy work handled separately

## Task Results

### Store Results:

```text
celery_app = Celery( "tasks", broker="redis://localhost:6379/0", backend="redis://localhost:6379/0")
```

### Get Result:

### result = send_email.delay("Ali")print(result.get())

## When to Use Celery

### Use Celery For:

- Email sending

- File processing

- Notifications

- Scheduled jobs

### Avoid Celery For:

- Simple tasks

- Fast operations

## Real-World Examples

### Example 1: Email Task

### send_email.delay("user@example.com")

### Example 2: Image Processing

### process_image.delay("image.png")

### Example 3: Notification System

### send_notification.delay(user_id)

### Example 4: Data Processing

### analyze_data.delay()

## Code Examples (Important Patterns)

### Pattern 1: Task

### @celery_app.taskdef task():

### Pattern 2: Call Task

### task.delay()

### Pattern 3: Worker

### celery worker

### Pattern 4: Broker

### Redis / RabbitMQ

## Common Mistakes

### ❌ Running heavy tasks in API

### ❌ Not using workers

### ❌ Misconfiguring broker

### ❌ Ignoring task failures

### ❌ Not monitoring tasks

## Interview Questions with Answers

### Q1: What is Celery?

### Background task queue

### Q2: What is broker?

### Message queue system

### Q3: What is worker?

### Executes tasks

### Q4: What is delay()?

### Runs task asynchronously

### Q5: Why use Celery?

### Handle heavy tasks

### Q6: Redis role in Celery?

### Acts as broker

### Q7: What is background processing?

### Task outside request cycle

### Q8: When to use Celery?

### Long-running tasks

## Summary (Quick Revision)

- Celery = background task system

- Components:

- Task

- Broker

- Worker

- Use:

- .delay()

- Redis broker

- Benefits:

- faster APIs

- scalable processing

### 👉 Master Celery basics =

### ✔ Scalable backend systems

### ✔ Real-world architecture

### ✔ Interview readiness 🚀

