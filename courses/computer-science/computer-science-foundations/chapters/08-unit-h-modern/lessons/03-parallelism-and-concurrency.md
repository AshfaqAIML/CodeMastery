---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH08-L03
title: "Parallelism and Concurrency: Doing Multiple Things at Once"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH08
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 45
order: 3
tags: "concurrency,parallelism,multithreading,multiprocessing,asynchronous,event-loop,race-condition,mutex,deadlock,ipc,io-bound,cpu-bound"
original_slug: "parallelism-and-concurrency"
---

**Summary.** Until now, our mental model of a program has been a single line of instructions executing one after another. But modern software must do many things at once: download a file while keeping the user interface responsive, or handle ten thousand web requests simultaneously. This part untangles the deeply confused concepts of concurrency and parallelism. You will master multithreading, multiprocessing, and asynchronous programming, learning not just how to make code run faster, but how to keep it from destroying itself in the process.
**Prerequisites.** label: Part 8 — The CPU (Cores and threads); subjectSlug: computer-science-foundations; tutorialSlug: cpu-cores-threads-cache-fetch-decode-execute; label: Part 20 — Operating Systems (Processes vs. Threads); subjectSlug: computer-science-foundations; tutorialSlug: operating-system-fundamentals

**Learning objectives.** By the end of this lesson you should be able to:
- Sequential vs. Concurrent vs. Parallel
- The Kitchen Analogy (Chef vs. Tasks)
- CPU-bound vs. I/O-bound workloads
- Multithreading and shared memory
- Race conditions, Mutexes, and Deadlocks
- Multiprocessing and IPC
- Asynchronous programming and the Event Loop
- The ultimate decision matrix for execution models

---

# Parallelism and Concurrency: Doing Multiple Things at Once

## 31.1 The Illusion of Multitasking

By default, a program runs **sequentially**. Step A finishes, then Step B starts, then Step C. This is easy to reason about, but terribly inefficient for the real world.

Imagine a web server. If it processes requests sequentially, User 1 asks for a page. The server reads the database (which takes 2 seconds). User 2 asks for a page. User 2 must wait 2 full seconds before the server even looks at them. If 1,000 users ask for a page, the last user waits 2,000 seconds. The server spends 99% of its time doing nothing, just waiting for the database to reply.

To fix this, we need to do multiple things at once. But before we write code, we must clear up the biggest terminology trap in computer science.

## 31.2 Concurrency vs. Parallelism: The Kitchen Analogy

People use these words interchangeably. In computer science, they mean entirely different things. Computer scientist Rob Pike provided the perfect distinction:

> "Concurrency is about *dealing with* lots of things at once. Parallelism is about *doing* lots of things at once."

Let us break this down using a commercial kitchen.

### 1. Sequential (One Chef, One Task at a time)

The chef chops onions. Then the chef boils water. Then the chef cooks the pasta. Nothing happens simultaneously.

### 2. Concurrency (One Chef, Dealing with Multiple Tasks)

The chef puts a pot of water on the stove to boil. While waiting for the water to boil, the chef chops onions. When the water boils, the chef stops chopping, drops the pasta in, and goes back to chopping.

**Is the chef doing two things at the exact same millisecond?** No. Human hands can only do one thing at a time. But the chef is *structuring* the work so that idle time (waiting for water) is filled with useful work (chopping). The tasks are interleaved.

### 3. Parallelism (Multiple Chefs, Doing Things Simultaneously)

Chef A is chopping onions. At the exact same physical moment, Chef B is boiling water.

**Is this concurrency?** Not necessarily. They might be working on completely unrelated meals. Parallelism requires **multiple physical execution units** (multiple chefs, or in computing, **multiple CPU cores** from Part 8).

> important: Key idea: Concurrency is a design pattern (how you structure your program to handle multiple independent tasks). Parallelism is a physical reality (multiple tasks executing at the exact same instant on multiple CPU cores). You can have concurrency without parallelism (one core rapidly switching tasks), but you cannot have parallelism without multiple cores.

## 31.3 The Two Axes of Work: CPU-bound vs. I/O-bound

Before choosing a concurrency model, you must understand what your program is actually doing. All tasks fall into one of two categories:

- **CPU-bound** — The task is limited by the speed of the processor. Examples: rendering a 3D video, training a machine learning model, encrypting a massive file, calculating prime numbers. The CPU is sweating at 100%.
- **I/O-bound (Input/Output bound)** — The task is limited by waiting for something outside the CPU. Examples: waiting for a database query to return, downloading a file from the internet, waiting for a user to click a button, reading a file from a slow hard drive. The CPU is mostly idle, just waiting.

*CPU-bound vs. I/O-bound*
| Workload Type | The Bottleneck | The Solution |
|---|---|---|
| CPU-bound | Math and logic processing | **Parallelism:** Add more CPU cores (more chefs). |
| I/O-bound | Waiting for network, disk, or user | **Concurrency:** Structure the code to do other work while waiting. |

> warning: The Beginner Trap: Many beginners try to speed up an I/O-bound task (like downloading 100 web pages) by using Parallelism (spawning 100 CPU threads). This is a waste of resources. The CPU isn't the bottleneck; the network is. The correct tool for I/O-bound tasks is Concurrency (specifically, Asynchronous programming, which we cover in 31.6).

## 31.4 Multithreading: Shared Memory and Its Dangers

Recall Part 20: A **Process** is an isolated program with its own memory. A **Thread** is a stream of execution *inside* a process.

**Multithreading** means spawning multiple threads inside a single process. Because they live in the same process, **all threads share the exact same memory (the Heap)**.

This makes communication incredibly fast — Thread A can just read a variable that Thread B updated. But it also creates the most notorious nightmare in computer science: **The Race Condition**.

### The Race Condition

Imagine two threads trying to increment a shared counter variable `count` at the exact same time.

```text
Code:  count = count + 1

What the CPU actually does (3 steps):
1. READ the current value of count from memory.
2. ADD 1 to that value.
3. WRITE the new value back to memory.
```

Now watch what happens when two threads interleave:

```text
Time   Thread A                  Thread B        Memory (count)
──────────────────────────────────────────────────────────────
T1     READ count (gets 5)                       5
T2                               READ count (5)  5
T3     ADD 1 (calculates 6)                      5
T4                               ADD 1 (calc 6)  5
T5     WRITE 6 to memory                         6
T6                               WRITE 6         6
```

Both threads did the work of adding 1. The counter should be 7. But because they read the same initial value before either could write the update, the final result is 6. One entire update vanished into thin air.

### The Solution: Mutexes and Locks

To prevent this, we use a **Mutex** (Mutual Exclusion). A mutex is like a physical token (e.g., a wooden spoon) placed on the counter.

**Mutex (Lock):** A synchronization primitive that ensures only one thread can access a specific block of code (the "critical section") at a time. A thread must "acquire" the lock before entering, and "release" it when done.

```text
Thread A: Acquire Lock -> READ, ADD, WRITE -> Release Lock
Thread B: (Waits...)    -> Acquire Lock -> READ, ADD, WRITE -> Release Lock
```

Now the counter correctly reaches 7. Safety restored.

### The Nightmare: Deadlocks

Locks introduce a new, catastrophic failure mode: the **Deadlock**.

> analogy: The Salt and Pepper Analogy Chef A needs both Salt and Pepper to finish the soup. Chef B also needs both. Chef A grabs the Salt. At the exact same millisecond, Chef B grabs the Pepper. Chef A holds the Salt, waiting for the Pepper. Chef B holds the Pepper, waiting for the Salt. Neither will let go of what they hold until they get what they need. They stand there forever. The soup is never finished. The kitchen is deadlocked.

In software, a deadlock occurs when Thread A holds Lock 1 and waits for Lock 2, while Thread B holds Lock 2 and waits for Lock 1. The entire program freezes permanently. The only cure is to kill the process.

## 31.5 Multiprocessing: Safety in Isolation

Because multithreading is so dangerous (race conditions, deadlocks, and the infamous "Global Interpreter Lock" in Python which prevents true CPU parallelism for threads), engineers often turn to **Multiprocessing**.

**Multiprocessing:** Spawning entirely separate **Processes** (each with its own CPU core and its own isolated memory space) to perform work in parallel.

Because Process A and Process B have completely separate memory, **race conditions are physically impossible**. Process A cannot accidentally overwrite Process B's variables.

But this creates a new problem: If they don't share memory, how do they talk to each other? They must use **IPC (Inter-Process Communication)**.

- Pipes and Queues: Passing messages back and forth through OS-managed buffers.
- Sockets: Sending data over the local network loopback (even on the same machine).
- Shared Memory Segments: Asking the OS to carve out a tiny, specific slice of RAM that both processes are allowed to see (which immediately reintroduces the need for Mutexes!).

*Multithreading vs. Multiprocessing*
| Aspect | Multithreading | Multiprocessing |
|---|---|---|
| Memory | Shared (Heap) | Isolated (Separate Heaps) |
| Safety | Low (Race conditions, Deadlocks) | High (Crash in one doesn't kill the other) |
| Overhead | Low (Fast to create, little memory) | High (Slow to create, duplicates OS resources) |
| Best For | UI responsiveness, shared-state tasks | Heavy CPU-bound math, data processing |

## 31.6 Asynchronous Programming: The Event Loop

What if your program is heavily I/O-bound (like a web server handling 10,000 concurrent connections), but you don't want the massive memory overhead of spawning 10,000 threads or processes?

Enter **Asynchronous Programming** (Async), powered by the **Event Loop**.

**Asynchronous Programming:** A concurrency model where a single thread initiates long-running I/O tasks and immediately moves on to other work, rather than blocking (waiting) for the task to finish. When the I/O task completes, an event is fired, and the thread returns to handle the result.

> analogy: The Restaurant Waiter Analogy Synchronous (Blocking): The waiter takes your order, walks to the kitchen, stands there staring at the chef for 20 minutes until the food is ready, and then brings it to you. During those 20 minutes, the waiter ignores all other tables. (This is how a sequential program handles I/O). Asynchronous (Non-Blocking): The waiter takes your order, hands the ticket to the kitchen, and immediately walks away to take another table's order. When the kitchen rings the bell (the Event), the waiter grabs the food and brings it to you. One waiter can serve 20 tables concurrently.

The **Event Loop** is the engine that makes this work. It is a continuous loop running on a single thread that asks:

```text
while (true) {
    event = get_next_completed_task(); // Did a network request finish?
    if (event) {
        run_callback(event);           // Run the code that handles it
    }
}
```

Languages like JavaScript (Node.js) are built entirely on this single-threaded async model. Python and C# have adopted it heavily via `async / await` syntax. It is the undisputed king of high-performance I/O-bound networking.

## 31.7 Choosing the Right Tool

When faced with a problem that requires doing multiple things at once, use this decision matrix:

*The Execution Model Decision Matrix*
| The Problem | The Bottleneck | The Tool | Example |
|---|---|---|---|
| Heavy math, image rendering, ML training | CPU-bound | **Multiprocessing** (Use all cores, isolated memory) | Processing a 4K video frame by frame |
| Keeping a UI responsive while saving a file | I/O-bound (Disk) | **Multithreading** (Background thread for I/O, main thread for UI) | Desktop app saving a document |
| Handling 10,000 simultaneous web socket connections | I/O-bound (Network) | **Asynchronous (Event Loop)** (Single thread, massive concurrency) | Chat server, real-time API gateway |

## Where This Knowledge Is Used Later

- Dedicated Advanced Programming Subjects: Mastering async/await in Python/JS, or thread pools in Java/C++.
- Part 32 (Distributed Systems): Distributed systems are essentially multiprocessing scaled across a network, using network sockets instead of local IPC.
- Backend Engineering: Choosing between a synchronous framework (like Django/Rails) and an async framework (like FastAPI/Node.js) dictates your entire server architecture.
- Data Engineering: ETL pipelines use multiprocessing to chunk and transform terabytes of data across dozens of CPU cores simultaneously.
- Interviews: "Explain the difference between concurrency and parallelism" and "What is a race condition?" are top-tier screening questions.

## Common Beginner Mistakes

1. Mistake: Using multithreading to speed up CPU-bound math in Python. **Why it happens:** Assuming more threads = more CPU power. **Better approach:** Python has a Global Interpreter Lock (GIL) that prevents multiple threads from executing Python bytecode at the exact same time. For CPU-bound tasks in Python, you *must* use Multiprocessing to bypass the GIL and use multiple cores.
1. Mistake: Making an Asynchronous function block the Event Loop. **Why it happens:** Calling a slow, synchronous function (like `time.sleep()` or a heavy CPU math calculation) inside an `async` function. **Better approach:** The Event Loop is a single thread. If you block it with a 5-second calculation, *every other concurrent task stops for 5 seconds*. Heavy CPU work must be offloaded to a background thread or process.
1. Mistake: Sharing mutable state between threads without Locks. **Why it happens:** It works perfectly in testing (because the OS scheduler happens to run them sequentially), but crashes randomly in production. **Better approach:** If multiple threads touch the same variable, wrap the read/write operations in a Mutex. Better yet, design your architecture so threads communicate via message queues (passing copies of data) rather than sharing memory.

## Check Your Understanding

### Practical Questions

1. In your own words, what is the difference between concurrency and parallelism?
1. Is downloading 50 images from the internet a CPU-bound or I/O-bound task? Which execution model is best?
1. Why does a race condition happen at the CPU instruction level, even if the code is just one line ( x = x + 1 )?
1. What is the fundamental difference in memory architecture between a Thread and a Process?
1. How does the Event Loop allow a single thread to handle thousands of network requests?

### Exercises (answers below)

1. You are building a web scraper that needs to visit 10,000 URLs and extract text. You write a standard for loop. It takes 2 hours. You rewrite it using 100 Threads. It takes 2 minutes. You rewrite it using Asyncio (Event Loop). It takes 1.5 minutes and uses 90% less RAM than the threaded version. Explain why Async won.
1. Look at the Salt and Pepper deadlock analogy (31.4). Propose a strict rule for the chefs that makes a deadlock physically impossible. (Hint: Think about the order in which they pick up items).
1. Identify the bug: A developer uses an Async web framework. Inside the request handler, they call a synchronous library that takes 3 seconds to parse a massive XML file. What happens to the other 500 users currently connected to the server during those 3 seconds?

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>
                        Downloading is heavily I/O-bound (waiting for
                        the network). Threads worked well because they
                        allowed the CPU to switch to the next download
                        while waiting. Async won because it handles
                        I/O-bound concurrency on a <em>single
                        thread</em>, entirely avoiding the massive memory
                        overhead of creating and managing 100 separate
                        OS threads.
                    </li>
                    <li>
                        <strong>Impose a strict ordering rule:</strong>
                        "You must always pick up the Salt first, then
                        the Pepper." If Chef A grabs the Salt, Chef B
                        cannot grab the Pepper until Chef A is done,
                        because Chef B is forced to try (and fail) to
                        grab the Salt first. Circular waiting (the cause
                        of deadlock) is broken.
                    </li>
                    <li>
                        They all freeze. The synchronous XML parsing
                        <em>blocks</em> the single thread running the
                        Event Loop. The loop cannot check for completed
                        network requests or serve other users until the
                        3-second parsing finishes. The server appears
                        completely offline to everyone else.
                    </li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Open your computer's Task Manager / Activity Monitor. Find a modern application (like a web browser or a game engine). Look at its "Threads" count vs its "Processes" count. Understand why it uses dozens of threads but perhaps only a few processes.
1. If you know Python, write a script that counts to 100,000,000. Time it. Then try to split the work across two threading threads. Time it again. (You will discover the GIL!). Then try it with multiprocessing .

## Summary

- Concurrency is structuring code to deal with multiple tasks; Parallelism is physically executing them at the same time on multiple cores.
- CPU-bound tasks (math) require Parallelism (Multiprocessing). I/O-bound tasks (network/disk) require Concurrency (Threads or Async).
- Multithreading shares memory, making it fast but vulnerable to Race Conditions, which are solved by Mutexes (Locks).
- Improper use of Locks leads to Deadlocks, where threads wait on each other forever.
- Multiprocessing uses isolated memory, preventing race conditions but requiring Inter-Process Communication (IPC).
- Asynchronous programming uses an Event Loop on a single thread to handle massive I/O concurrency without the memory overhead of threads.

## Learning Objectives (recorded)

- Sequential vs. Concurrent vs. Parallel
- The Kitchen Analogy (Chef vs. Tasks)
- CPU-bound vs. I/O-bound workloads
- Multithreading and shared memory
- Race conditions, Mutexes, and Deadlocks
- Multiprocessing and IPC
- Asynchronous programming and the Event Loop
- The ultimate decision matrix for execution models

## Key Takeaways (recorded)

- Know your bottleneck: Is the CPU sweating, or is it waiting?
- Shared state is the root of all evil in multithreading. Avoid it when possible.
- Never block the Event Loop. Async code must be non-blocking from top to bottom.
- More threads do not equal more CPU power if the task is I/O-bound.

## Self-Assessment (recorded)

- Explain the Kitchen Analogy to a non-programmer?
- Look at a software feature and instantly classify it as CPU-bound or I/O-bound?
- Trace a Race Condition step-by-step on paper?
- Explain why a Deadlock freezes a program permanently?
- Contrast the memory isolation of Processes vs. Threads?
- Explain how the Event Loop acts like a restaurant waiter?

