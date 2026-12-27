---
lesson_id: PYTHON-BACKEND-FOUNDATION-CH01-L05
title: "Async Programming in Python"
chapter_id: PYTHON-BACKEND-FOUNDATION-CH01
course_id: PYTHON-BACKEND-FOUNDATION
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 5
tags: "python-backend-foundation"
original_slug: "chapter-5-async-programming-in-python"
---

**Summary.** 👉 This is where asynchronous programming (async) comes in.
**Prerequisites.** None recorded.

---

# Async Programming in Python

### (Event Loop, async/await, asyncio vs Threading vs Multiprocessing)

## Introduction (Why This Matters in Backend)

### Modern backend systems handle:

- Thousands of users

- Multiple API requests at the same time

- Database calls

- External API calls

### If your backend processes requests one by one, it becomes:

- Slow

- Unresponsive

- Not scalable

👉 This is where asynchronous programming (async) comes in.

Frameworks like FastAPI are fast because they use async.

### Real Backend Scenario:

### Imagine:

- 100 users request data

- Each request waits for database (1 second)

### Without async:

### 👉 Total time ≈ 100 seconds

### With async:

### 👉 Total time ≈ ~1 second (concurrent execution)

### 👉 If you don’t understand async:

- You cannot build high-performance APIs

- You will fail backend interviews

### 👉 If you master async:

- You build fast and scalable systems

- You understand modern backend frameworks

- You stand out in interviews

## Core Concepts

## Synchronous vs Asynchronous Programming

### 🔹 Synchronous (Blocking)

### Tasks run one after another

```py
import timedef task(): time.sleep(2) print("Done")task()task()
```

### 👉 Total time = 4 seconds

### 🔹 Asynchronous (Non-Blocking)

### Tasks run concurrently

```py
import asyncioasync def task(): await asyncio.sleep(2) print("Done")
```

### Key Idea:

- sleep() → blocks execution

- await → allows other tasks to run

## Event Loop (Heart of Async)

The event loop is the engine that runs async code.

### 👉 It:

- Schedules tasks

- Switches between tasks

- Executes coroutines

### Simple Example:

```py
import asyncioasync def main(): print("Start") await asyncio.sleep(1) print("End")asyncio.run(main())
```

### Internal Concept:

- Tasks are queued

- Event loop runs them efficiently

### Backend Insight:

- FastAPI runs on event loop

- Handles multiple requests concurrently

## async and await (Core Syntax)

```py
async
```

### Defines a coroutine (async function)

```py
async def fetch(): return "data"
```

### await

### Used to pause execution until result is ready

```py
async def main(): result = await fetch()
```

### Key Rules:

- await only inside async def

- Always await async calls

## Running Multiple Tasks (Concurrency)

### Example:

```py
import asyncioasync def task1(): await asyncio.sleep(2) print("Task 1 done")async def task2(): await asyncio.sleep(2) print("Task 2 done")async def main(): await asyncio.gather(task1(), task2())asyncio.run(main())
```

### Output:

- Both tasks finish in ~2 seconds

### Key Idea:

### 👉 Concurrency ≠ Parallelism

### 👉 Tasks run “together” but not truly simultaneously

## asyncio (Async Framework in Python)

asyncio is Python’s built-in async library.

### Features:

- Event loop

- Coroutines

- Task scheduling

### Example:

```py
import asyncioasync def main(): print("Start") await asyncio.sleep(1) print("End")asyncio.run(main())
```

### Backend Use Cases:

- API calls

- Database queries

- File I/O

- Network operations

## Threading vs Multiprocessing vs Async

### 🔹 Threading

- Multiple threads

- Shared memory

- Good for I/O tasks

```py
import threading
```

### 🔹 Multiprocessing

- Multiple processes

- Separate memory

- Good for CPU-heavy tasks

```py
import multiprocessing
```

### 🔹 Async

- Single thread

- Event loop

- Best for I/O tasks

### Comparison Table:

### Backend Insight:

- Async → APIs, DB calls

- Threading → legacy systems

- Multiprocessing → heavy computation

## Blocking vs Non-Blocking (Critical Concept)

### Blocking Code:

```py
import timetime.sleep(2) # blocks
```

### Non-Blocking Code:

### await asyncio.sleep(2) # non-blocking

### Backend Importance:

- Blocking → slows entire server

- Non-blocking → handles multiple users

## Real-World Examples

### Example 1: API Call Simulation

```py
import asyncioasync def fetch_data(): await asyncio.sleep(2) return "data"
```

### Example 2: Multiple Requests

```py
async def main(): results = await asyncio.gather( fetch_data(), fetch_data(), fetch_data() )
```

### Example 3: FastAPI Style

```py
async def get_user(): return {"name": "Ali"}
```

### Example 4: Database Simulation

```py
async def fetch_from_db(): await asyncio.sleep(1) return "DB data"
```

## Code Examples (Important Patterns)

### Pattern 1: Parallel API Calls

```py
async def main(): tasks = [fetch_data() for _ in range(5)] results = await asyncio.gather(*tasks)
```

### Pattern 2: Timeout Handling

try: await asyncio.wait_for(fetch_data(), timeout=2)except asyncio.TimeoutError: print("Timeout")

### Pattern 3: Background Task

```py
async def background(): while True: print("Running") await asyncio.sleep(1)
```

### Pattern 4: Async Queue

### queue = asyncio.Queue()await queue.put("task")

## Common Mistakes

### ❌ Using time.sleep() in async code

### 👉 blocks event loop

### ❌ Forgetting await

### ❌ Mixing sync and async incorrectly

### ❌ CPU-heavy tasks in async

### 👉 should use multiprocessing

### ❌ Not understanding concurrency vs parallelism

## Interview Questions with Answers

### Q1: What is async programming?

### Non-blocking execution of tasks

### Q2: What is event loop?

### Engine that runs async tasks

### Q3: Difference between async and threading?

- Async → single thread

- Threading → multiple threads

### Q4: What is await?

### Pauses execution until result is ready

### Q5: What is asyncio?

### Python library for async programming

### Q6: When to use async?

- I/O tasks

- API calls

- DB operations

### Q7: What is blocking vs non-blocking?

- Blocking → stops execution

- Non-blocking → allows other tasks

### Q8: Can async run CPU-heavy tasks?

### No, use multiprocessing

## Summary (Quick Revision)

- Async = non-blocking execution

- Event loop = manages tasks

- async → defines coroutine

- await → waits without blocking

- Use asyncio.gather() for concurrency

- Async best for:

- API calls

- DB queries

- Network tasks

- Avoid:

- blocking calls

- missing await

