---
lesson_id: PYTHON-ENGINEERING-CH05-L01
title: "Asyncio & Event Loop"
chapter_id: PYTHON-ENGINEERING-CH05
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 1
tags: "python-mastery"
original_slug: "chapter-49-asyncio-event-loop"
---

**Summary.** Async programming allows a program to handle many tasks efficiently without blocking execution.
**Prerequisites.** None recorded.

---

# Asyncio & Event Loop

## Concept Explanation

Async programming allows a program to handle many tasks efficiently without blocking execution.

In traditional programs, tasks run one after another.

### Example:

### Task A → Task B → Task C

If Task A takes time (like waiting for a network response), the whole program waits.

Async programming allows tasks to run cooperatively.

### Example:

### Task A startsTask B runs while A waitsTask C runs while B waits

This makes programs faster and more scalable, especially for network applications.

## What is Asyncio

Asyncio is Python’s built-in library for writing asynchronous programs.

### It is designed for:

### Network applicationsWeb serversAPI servicesHigh-concurrency systems

Asyncio uses a mechanism called the event loop to manage tasks.

## Blocking vs Non-Blocking Code

### Blocking code:

### Request data → wait until response arrives

The program cannot perform other work during this time.

### Non-blocking code:

### Request data → continue other work while waiting

Async programming allows applications to perform other tasks during waiting periods.

## Event Loop Concept

The event loop is the core component of asynchronous programming.

It manages tasks and decides when each task should run.

### Basic idea:

### Event Loop ↓Task Queue ↓Execute tasks when ready

The event loop continuously checks tasks and executes them when resources become available.

## Async Functions

Async functions are defined using the async keyword.

### Example:

```py
import asyncioasync def hello(): print("Hello world")
```

This function is called a coroutine.

Coroutines are special functions that can pause and resume execution.

## Await Keyword

Inside async functions, the await keyword is used to pause execution until a task completes.

### Example:

```py
import asyncioasync def task(): await asyncio.sleep(2) print("Task finished")
```

await allows other tasks to run while waiting.

## Running Async Programs

To run async functions, the event loop must be started.

### Example:

```py
import asyncioasync def main(): print("Hello")asyncio.run(main())
```

asyncio.run() starts the event loop and executes the coroutine.

## Running Multiple Async Tasks

Asyncio allows multiple tasks to run concurrently.

### Example:

```py
import asyncioasync def task1(): await asyncio.sleep(2) print("Task 1 done")async def task2(): await asyncio.sleep(1) print("Task 2 done")async def main(): await asyncio.gather(task1(), task2())asyncio.run(main())
```

Both tasks run concurrently.

## Asyncio Task Scheduling

Asyncio schedules tasks efficiently.

### Example timeline:

### Task1 startsTask1 waits for networkTask2 executesTask2 finishesTask1 resumes

This allows many tasks to run with minimal resources.

## Asyncio vs Multithreading

Asyncio is often more efficient for high-concurrency I/O systems.

## Async Web Frameworks

Many modern frameworks use async programming.

### Examples:

### FastAPIStarletteSanicAiohttp

These frameworks handle thousands of requests concurrently.

## Real-World Example

Example: web server handling multiple users.

### Without async:

### User 1 requestWaitUser 2 requestWaitUser 3 request

### With async:

### User 1 requestUser 2 requestUser 3 requestAll processed concurrently

This improves server performance.

## Async I/O Operations

Asyncio works best with I/O-bound tasks.

### Examples:

### Network requestsDatabase queriesFile readingAPI calls

While waiting for I/O, the program runs other tasks.

## Limitations of Asyncio

### Some limitations include:

Not suitable for CPU-heavy tasksRequires async-compatible librariesMore complex program design

For CPU-bound tasks, multiprocessing is usually better.

## Asyncio Libraries

Several libraries support async programming.

### Examples:

### aiohttpasyncpghttpxaioredis

These libraries allow asynchronous networking and database operations.

## Common Mistakes

Forgetting to use await.

Mixing blocking code with async code.

Using async for CPU-heavy tasks.

Ignoring event loop behavior.

## Interview Questions

### Common interview questions include:

- What is asyncio?

- What is an event loop?

- What is a coroutine?

- What is the difference between async and threads?

- When should you use async programming?

### Example question:

### Why is async programming useful for web servers?

### Answer:

Because it allows servers to handle many requests concurrently without blocking execution.

## Practice Questions

- What is asyncio?

- What is an event loop?

- What is a coroutine?

- What does await do?

- When should async programming be used?

## Mini Project

## Async API Requests

### Example:

```py
import asyncioasync def fetch_data(id): await asyncio.sleep(2) print(f"Data {id} received")async def main(): await asyncio.gather( fetch_data(1), fetch_data(2), fetch_data(3) )asyncio.run(main())
```

All requests run concurrently.

## Key Takeaways

Asyncio enables highly scalable asynchronous programs.

### Important concepts include:

### Event loopCoroutinesAsync functionsAwait keywordConcurrent task scheduling

Async programming is widely used in modern web servers, APIs, and real-time systems.

## Summary

Asyncio is Python’s built-in library for writing asynchronous programs, which allow applications to handle multiple tasks efficiently without blocking execution. It is especially useful for systems that perform many I/O operations, such as network communication, API calls, database queries, or file access.

In traditional programming, tasks are executed sequentially, meaning one task must finish before the next begins. If a program is waiting for an external operation such as a network response, the entire program pauses during that time. Asynchronous programming solves this problem by allowing the program to pause a task while waiting and continue executing other tasks.

The core component of asyncio is the event loop, which acts as a scheduler that manages and executes asynchronous tasks. The event loop continuously checks which tasks are ready to run and switches between them efficiently, allowing many tasks to progress concurrently.

Async functions are defined using the async keyword, and they return objects called coroutines. Inside these functions, the await keyword is used to pause execution until another asynchronous operation completes. During this pause, the event loop can run other tasks instead of waiting idly.

Asyncio allows multiple asynchronous tasks to run concurrently using mechanisms such as asyncio.gather(), which schedules multiple coroutines to execute together. This makes asyncio particularly effective for applications that must manage large numbers of simultaneous operations.

Asynchronous programming is widely used in high-performance web servers, API frameworks, and real-time applications. Modern frameworks such as FastAPI, Starlette, and aiohttp rely heavily on asyncio to handle thousands of concurrent requests efficiently.

However, asyncio is most suitable for I/O-bound tasks, not CPU-intensive computations. For heavy computational workloads, techniques such as multiprocessing are usually more appropriate.

By enabling efficient task scheduling through the event loop, asyncio provides a powerful way to build scalable, high-concurrency Python applications.

