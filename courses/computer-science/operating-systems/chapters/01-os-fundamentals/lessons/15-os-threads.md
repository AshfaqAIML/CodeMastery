---
lesson_id: OPERATING-SYSTEMS-CH01-L15
title: "Threads and Concurrency"
chapter_id: OPERATING-SYSTEMS-CH01
course_id: OPERATING-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 40
order: 15
tags: "threads,concurrency,parallelism,thread-safety,critical-section"
original_slug: "os-threads"
---

**Summary.** Chapter 3: Threads and Concurrency
**Prerequisites.** None recorded.

---


### Chapter 3 — Threads

Overall importance: [MUST KNOW]
Threads are extremely important for interviews, especially for backend, Java, C++, Python, system design, and concurrency-related questions.

## 1. Simple Introduction

In the previous chapter, we learned that a process is a running program.
For example:
python app.py
When you run this, the operating system creates a process.
But a process can contain more than one execution path.
An execution path is a sequence of instructions being performed.
A process can have:
One execution path
Or many execution paths at the same time
These execution paths are called threads.

## 2. What Is a Thread?

A thread is a lightweight unit of execution inside a process.
In very simple words:
A thread is a worker inside a process that executes instructions.
A process can have one thread or many threads.
If a process has one thread, it does one thing at a time.
If a process has multiple threads, it can do multiple things at the same time, or appear to do so.
Importance: [MUST KNOW]

## 3. Why Do We Need Threads?

Imagine a simple text editor.
It needs to:
Accept keyboard input.
Display text on the screen.
Auto-save the file in the background.
Check spelling.
Respond to button clicks.
If the editor has only one thread, then one slow task can block everything.
Example:
If saving a large file takes five seconds, the whole editor may freeze for five seconds.
That is a bad user experience.
With multiple threads:
One thread handles the user interface.
One thread saves the file in the background.
One thread checks spelling.
The editor remains responsive.
This is one of the main reasons threads exist.

## 4. Real-World Analogy: Kitchen Workers

Think of a restaurant kitchen.
The kitchen is like a process.
The workers inside the kitchen are like threads.
One kitchen can have one chef or many chefs.
If there is only one chef:
The chef cuts vegetables.
Then cooks food.
Then serves the dish.
Then cleans.
Everything happens one after another.
If there are multiple chefs:
One chef cuts vegetables.
One chef cooks rice.
One chef prepares sauce.
Work can happen faster or more responsively.
But there is a problem:
If two chefs try to use the same pan at the same time, confusion can happen.
Similarly, multiple threads sharing the same data can create problems.
We will discuss this later in the chapter.

## 5. Thread vs Process: The Basic Idea

A process is an independent running program.
A thread exists inside a process.
Process A
|
+-- Thread 1
+-- Thread 2
+-- Thread 3
All threads inside the same process usually share many resources.
Examples of shared resources:
Code segment
Global data
Heap memory
Open files
Process ID
Address space
But each thread has its own:
Program counter
Registers
Stack
This is a very important interview point.
Importance: [MUST KNOW]

## 6. Diagram: Process and Threads

+---------------------------------------+
|              Process                  |
|                                       |
|  +--------------------------------+  |
|  | Shared Code/Data/Heap          |  |
|  | Open files, resources          |  |
|  +--------------------------------+  |
|                                       |
|  +------------+    +------------+    |
|  | Thread 1   |    | Thread 2   |    |
|  | Own stack  |    | Own stack  |    |
|  | Own regs   |    | Own regs   |    |
|  | Own PC     |    | Own PC     |    |
|  +------------+    +------------+    |
+---------------------------------------+
PC means program counter.
Registers are small CPU storage locations.
Stack stores function calls and local variables.

## 7. What Does Each Thread Have Privately?

Even though threads share most resources, each thread needs some private information.

### 1. Program counter

Each thread needs to know which instruction to execute next.

### 2. Registers

Each thread may need CPU register values for its current computation.

### 3. Stack

Each thread needs its own stack.
Why?
Because each thread may call different functions.
Example:
Thread 1 may call:
login()
Thread 2 may call:
download_file()
Each function call needs its own stack space.
If threads shared the same stack, function calls could get mixed up.

## 8. What Do Threads Share?

Threads inside the same process usually share:

### 1. Code

The program instructions are shared.

### 2. Heap

Dynamic memory is usually shared.
Example in C:
int *p = malloc(100);
If this pointer is accessible to multiple threads, they may use the same memory.

### 3. Global variables

Global data can be accessed by all threads in the same process.

### 4. Open files

If a process opens a file, its threads may be able to use it.

### 5. Address space

Threads live in the same process address space.
This makes communication between threads faster and easier than communication between processes.
Importance: [MUST KNOW]

## 9. Process vs Thread

This is one of the most frequently asked OS interview comparisons.

### Simple definition

A process is an independent execution environment.
A thread is an execution unit inside a process.

### Comparison table

Importance: [MUST KNOW]

## 10. Single-Threading vs Multithreading


### Single-threaded process

A single-threaded process has only one thread.
It executes one instruction sequence at a time.
Process
|
+-- Thread
Example:
A simple script that:
Reads input
Processes data
Prints output
If it does not need to handle multiple tasks at once, one thread may be enough.

### Multithreaded process

A multithreaded process has multiple threads.
Process
|
+-- Thread 1
+-- Thread 2
+-- Thread 3
Example:
A web server may use one thread to accept requests and multiple worker threads to handle those requests.
Importance: [MUST KNOW]

## 11. Why Use Multithreading?

Multithreading can provide several benefits.

### 1. Responsiveness

A program can remain responsive while doing slow work in the background.
Example:
A text editor can save a file in the background while you continue typing.

### 2. Better CPU utilization

If one thread is waiting for input/output, another thread can use the CPU.
Example:
Thread 1 waits for network data.
Thread 2 performs calculations.

### 3. Resource sharing

Threads share memory and resources more easily than separate processes.
Example:
Multiple worker threads can share the same request queue.

### 4. Lower overhead than processes

Creating a new thread is usually cheaper than creating a new process.
Switching between threads in the same process is often faster than switching between separate processes.

### 5. Simpler modeling for some problems

Some problems naturally have multiple concurrent activities.
Example:
A chat application may have:
One thread for listening to messages
One thread for sending messages
One thread for updating the user interface
Using threads can make the program structure clearer.
Importance: [IMPORTANT]

## 12. Important Warning: Threads Do Not Always Make Programs Faster

This is a very common beginner misunderstanding.
Adding threads does not automatically make a program faster.
Why?
Because:
Threads have overhead.
Context switching costs time.
Shared data may need locks.
Some workloads cannot be divided easily.
A single CPU core can execute only one thread at a time.
If your program is waiting for network or disk, threads can help.
If your program is purely CPU-bound and you have only one CPU core, multiple threads may not help much.
Interview answer:
Threads improve responsiveness and can improve throughput, but they do not guarantee faster execution. Their benefit depends on the workload, available CPU cores, synchronization overhead, and how the problem is designed.
Importance: [MUST KNOW]

## 13. Concurrency vs Parallelism

This is a very common interview question.

### Concurrency

Concurrency means managing multiple tasks that may overlap in time.
They may not literally run at the exact same instant.
Example:
One CPU core switching between Thread A and Thread B quickly.
Time ->

Thread A: run, pause, run, pause
Thread B: pause, run, pause, run
It looks like both are progressing, but only one may be executing at a time.

### Parallelism

Parallelism means multiple tasks actually run at the same time.
This requires multiple CPU cores.
Example:
CPU Core 1: Thread A running
CPU Core 2: Thread B running
Both run at the same instant.

### Simple analogy

Concurrency:
One chef switching between chopping and cooking.
Parallelism:
Two chefs chopping and cooking at the same time.

### Comparison

Importance: [MUST KNOW]

## 14. User-Level Threads and Kernel-Level Threads

This topic often appears in OS interviews.
We need to understand it simply.
Threads can be managed in two main ways:
By user-level libraries
By the operating system kernel

### User-level threads

User-level threads are managed by a user-space library or runtime.
The kernel may not know the details of each thread.
Instead, the library schedules threads inside the process.
+-----------------------------+
| Application                 |
| +-------------------------+ |
| | Thread library          | |
| | Thread 1  Thread 2      | |
| +-------------------------+ |
+-----------------------------+
              |
              v
+-----------------------------+
| Kernel sees one process     |
+-----------------------------+

#### Advantages

Faster thread creation and switching in some cases.
Less kernel involvement.
Works even if the OS has limited thread support.

#### Disadvantages

If one thread makes a blocking system call, the whole process may block.
The OS cannot schedule individual threads on different CPUs easily.
True parallelism may be limited.
Importance: [IMPORTANT]

### Kernel-level threads

Kernel-level threads are managed by the operating system kernel.
The kernel knows about each thread and can schedule them.
+-----------------------------+
| Application                 |
| Thread 1  Thread 2          |
+-----------------------------+
              |
              v
+-----------------------------+
| Kernel                      |
| Schedules Thread 1          |
| Schedules Thread 2          |
+-----------------------------+

#### Advantages

The OS can schedule threads on different CPU cores.
If one thread blocks, another thread from the same process may still run.
Better support for true parallelism.

#### Disadvantages

Creation and switching may be slower than user-level threads.
More kernel involvement.
Importance: [IMPORTANT]

## 15. Thread Models

There are three common relationships between user threads and kernel threads.
You do not need deep academic detail, but knowing these can help in interviews.

### 1. Many-to-one model

Many user-level threads are mapped to one kernel thread.
User Thread 1  User Thread 2  User Thread 3
                 |
                 v
          Kernel Thread
Pros:
Fast user-level scheduling.
Cons:
A blocking system call can block the whole process.
Limited parallelism.

### 2. One-to-one model

Each user thread has its own kernel thread.
User Thread 1 -> Kernel Thread 1
User Thread 2 -> Kernel Thread 2
User Thread 3 -> Kernel Thread 3
Pros:
Better parallelism.
One thread blocking does not block the whole process.
Cons:
More overhead.

### 3. Many-to-many model

Many user threads are mapped to a smaller number of kernel threads.
User Thread 1  User Thread 2  User Thread 3
       \           |           /
        v          v          v
      Kernel Thread 1   Kernel Thread 2
Pros:
Flexible.
Balances overhead and parallelism.
Cons:
More complex.
Importance: [GOOD TO KNOW]

## 16. Shared Memory Between Threads

Threads inside the same process can easily share memory.
This is one of their biggest advantages.
Example:
Suppose you have a global counter:
int counter = 0;
Two threads inside the same process can access this counter.
Thread 1:
counter = counter + 1;
Thread 2:
counter = counter + 1;
This sounds simple, but it can create problems.

## 17. Why Shared Memory Can Be Dangerous

Shared memory is powerful, but dangerous when multiple threads modify the same data.
Consider this operation:
counter = counter + 1;
It looks like one step, but at CPU level it may be multiple steps:
Read counter from memory.
Add 1.
Write new value back to memory.
Suppose counter is initially 0.
Thread 1 reads counter as 0.
Thread 2 also reads counter as 0.
Thread 1 adds 1 and writes 1.
Thread 2 adds 1 and writes 1.
Final result:
Expected: 2
Actual: 1
This is called a race condition.
We will study synchronization deeply later, but you should understand the basic issue now.
Importance: [MUST KNOW]

## 18. What Is Thread Safety?

Code is thread-safe if it works correctly when multiple threads use it at the same time.
A function or data structure is thread-safe if multiple threads can call it without causing incorrect behavior.
Example:
If two threads add items to a thread-safe queue, the queue remains correct.
If two threads add items to a non-thread-safe list, data may be lost or corrupted.
Importance: [MUST KNOW]

## 19. How Do We Make Code Thread-Safe?

There are several common techniques.
We will cover them deeply later, but here is the beginner-level idea.

### 1. Avoid sharing mutable data

If threads do not share data that changes, many problems disappear.
This is often the safest design.

### 2. Use locks or mutexes

A lock allows only one thread to enter a protected section.
Example idea:
Thread 1 locks counter
Thread 1 updates counter
Thread 1 unlocks counter

Thread 2 must wait until counter is unlocked
A mutex is a lock-like synchronization tool.
Mutex stands for mutual exclusion.

### 3. Use atomic operations

Atomic operations are operations that complete without interruption.
Example:
An atomic increment operation guarantees that read-modify-write happens as one indivisible step.

### 4. Use thread-safe libraries

Many languages provide thread-safe collections or concurrency utilities.
Examples:
Thread-safe queues
Concurrent hash maps
Atomic variables
Locks and semaphores
Importance: [IMPORTANT]

## 20. Critical Section

A critical section is a part of code where shared data is accessed.
Only one thread should execute a critical section at a time if the shared data is being modified.
Example:
critical section:
    counter = counter + 1
If two threads enter this critical section at the same time, the counter may become incorrect.
We will study this deeply in the Process Synchronization chapter.
Importance: [IMPORTANT]

## 21. Benefits of Threads

Let us summarize the main benefits.

### 1. Faster context switching

Switching between threads in the same process is usually cheaper than switching between processes.

### 2. Efficient communication

Threads can communicate through shared memory.
Processes usually need special mechanisms like pipes, sockets, or message queues.

### 3. Better utilization of multiprocessor systems

On machines with multiple CPU cores, threads can run in parallel.

### 4. Improved responsiveness

Long tasks can run in background threads.

### 5. Economical resource usage

Threads share memory and resources, so they often use fewer resources than separate processes.

## 22. Problems with Threads

Threads are powerful, but they introduce complexity.

### 1. Race conditions

Multiple threads may access shared data in an unsafe order.

### 2. Deadlocks

Threads may wait for each other forever.
Example:
Thread 1 holds Lock A and waits for Lock B.
Thread 2 holds Lock B and waits for Lock A.
Neither can proceed.
We will cover deadlocks deeply later.

### 3. Debugging difficulty

Thread bugs may happen only sometimes.
They depend on timing.
This makes them hard to reproduce.

### 4. Overhead

Creating and managing threads has cost.
Too many threads can reduce performance.

### 5. Starvation

A thread may wait a long time because other threads keep getting priority.

### 6. Crash impact

Because threads share resources, a crash in one thread may affect the entire process.
Importance: [IMPORTANT]

## 23. Real-World Examples of Threads


### Example 1: Web server

A web server may receive many requests.
One thread accepts incoming connections.
Worker threads handle requests.
Web Server Process
|
+-- Listener thread
+-- Worker thread 1
+-- Worker thread 2
+-- Worker thread 3

### Example 2: Text editor

Text Editor Process
|
+-- UI thread
+-- Auto-save thread
+-- Spell-check thread

### Example 3: Video player

Video Player Process
|
+-- Video decoding thread
+-- Audio playback thread
+-- UI control thread

### Example 4: Download manager

Download Manager Process
|
+-- Download thread 1
+-- Download thread 2
+-- Progress update thread
These examples show why threads are useful in real software.

## 24. Threads and CPU Cores

A CPU core can execute one thread at a time.
If you have one core and many threads, the OS switches between them.
One CPU core:
Thread A, Thread B, Thread C share time.
If you have four cores and many threads, multiple threads can run at the same time.
Four CPU cores:
Core 1: Thread A
Core 2: Thread B
Core 3: Thread C
Core 4: Thread D
Important interview point:
Multithreading enables concurrent execution. True parallel execution requires multiple CPU cores.
Importance: [MUST KNOW]

## 25. Are Threads Always Better Than Processes?

No.
Threads are better for some cases.
Processes are better for other cases.

### Use threads when:

You need fast communication.
You want to share memory easily.
Tasks belong to the same application.
You want lower creation overhead.
You need responsive UI with background work.

### Use processes when:

You need stronger isolation.
A crash in one task should not kill the whole application.
You want better security separation.
You are running independent programs.
You want to avoid many shared-memory bugs.
Example:
Modern browsers often use multiple processes for tabs or extensions to improve stability and security.
Importance: [IMPORTANT]

## 26. Thread Creation: Conceptual Example

We will not turn this into a language book, but a simple example helps.

### Python-like idea

import threading

def download():
    print("Downloading file")

def play_music():
    print("Playing music")

t1 = threading.Thread(target=download)
t2 = threading.Thread(target=play_music)

t1.start()
t2.start()
Conceptually, this creates two threads:
One runs download
One runs play_music
The actual scheduling depends on the OS and language runtime.

### C-like idea

In POSIX systems, threads can be created using pthread_create.
Concept:
pthread_create(&thread_id, NULL, function_to_run, NULL);
The exact syntax is not the main point.
The main point is:
The program asks the system or threading library to create a new thread that runs a specified function.
Importance: [GOOD TO KNOW]

## 27. Thread States

Threads have states similar to process states.
A thread can be:
New
Runnable/Ready
Running
Blocked/Waiting
Terminated
Different systems use slightly different names.
Basic idea:
New -> Runnable -> Running -> Blocked -> Runnable -> Terminated
Example:
A thread is blocked while waiting for disk input.
When input is ready, it becomes runnable again.
Importance: [GOOD TO KNOW]

## 28. Context Switching Between Threads

Context switching can happen between:
Processes
Threads in the same process
Threads in different processes
Switching between threads in the same process is often cheaper because they share address space and resources.
But it still has overhead.
The OS may need to save:
Program counter
Registers
Stack pointer
Then load the next thread’s state.
Importance: [IMPORTANT]

## 29. Common Interview Comparison: Multithreading vs Multiprocessing

This is frequently asked.

### Multithreading

Multiple threads inside one process.
Threads share memory.
Lower overhead.
Harder to keep safe when shared data changes.

### Multiprocessing

Multiple processes, each with its own memory.
More isolated.
Higher overhead.
Better stability and sometimes easier safety.

### Comparison table

Importance: [MUST KNOW]

## 30. Practical Example: I/O-Bound vs CPU-Bound

Threads are especially useful for I/O-bound work.

### I/O-bound example

A program downloads 10 files.
If it downloads one file at a time, it waits a lot.
With threads:
Thread 1 downloads file 1.
Thread 2 downloads file 2.
While one thread waits for network, another can proceed.
This can improve throughput.

### CPU-bound example

A program calculates a huge mathematical problem.
If the problem cannot be divided, adding threads may not help.
If the problem can be divided into independent parts, multiple threads on multiple cores may help.
Example:
Processing 1,000,000 numbers can sometimes be split among threads.
But synchronization and overhead still matter.
Importance: [IMPORTANT]

## 31. A Simple Thread Safety Example

Suppose we have a bank account balance:
balance = 100
Thread 1 deposits 50:
balance = balance + 50
Thread 2 withdraws 30:
balance = balance - 30
Expected final balance:
120
But if both threads read and write at the same time, the result may be wrong.
Possible bad sequence:
Thread 1 reads balance as 100.
Thread 2 reads balance as 100.
Thread 1 adds 50 and writes 150.
Thread 2 subtracts 30 from 100 and writes 70.
Final balance:
70
This is incorrect.
The problem is unsynchronized access to shared mutable data.
This example is very useful in interviews.
Importance: [MUST KNOW]

## 32. Important Terms


## 33. Common Mistakes Beginners Make


### Mistake 1: Thinking threads are exactly like processes

Threads share memory and resources.
Processes are more isolated.

### Mistake 2: Thinking threads always make programs faster

Threads can improve responsiveness and throughput, but they also add overhead.
They do not guarantee speedup.

### Mistake 3: Forgetting that threads share heap memory

Threads inside the same process usually share heap and global data.
This is why synchronization is needed.

### Mistake 4: Thinking each thread has its own heap

Usually, each thread has its own stack, but threads in the same process share the heap.

### Mistake 5: Confusing concurrency with parallelism

Concurrency is about managing overlapping tasks.
Parallelism is about simultaneous execution.

### Mistake 6: Ignoring thread safety

If multiple threads modify shared data, the code must be designed carefully.

### Mistake 7: Thinking one thread always means one CPU core

The OS schedules threads.
Multiple threads can exist on one core through time-sharing.

## 34. Interview-Focused Points

Remember these for interviews:
A thread is a lightweight execution unit inside a process.
Threads share code, data, heap, and resources.
Each thread has its own stack, registers, and program counter.
Threads improve responsiveness and resource sharing.
Threads can introduce race conditions and deadlocks.
Concurrency is not the same as parallelism.
Multithreading is cheaper than multiprocessing but less isolated.
User-level threads are managed by libraries.
Kernel-level threads are managed by the OS.
Thread safety is required when shared mutable data is accessed by multiple threads.

## 35. Beginner Interview Questions


### Question 1: What is a thread?

Good answer:
A thread is a lightweight unit of execution inside a process. Multiple threads can exist in the same process and share some resources.

### Question 2: What is the difference between a process and a thread?

Good answer:
A process is an independent running program with its own address space. A thread is an execution unit inside a process. Threads in the same process share memory, while processes are more isolated.

### Question 3: What do threads share?

Good answer:
Threads in the same process usually share code, heap memory, global data, open files, and other process resources.

### Question 4: What does each thread have privately?

Good answer:
Each thread usually has its own program counter, registers, and stack.

### Question 5: Why are threads useful?

Good answer:
Threads are useful for improving responsiveness, sharing resources, handling I/O efficiently, and allowing multiple tasks to make progress inside one application.

### Question 6: What is multithreading?

Good answer:
Multithreading means using multiple threads inside a process to perform multiple tasks concurrently.

### Question 7: What is concurrency?

Good answer:
Concurrency means managing multiple tasks that overlap in time. They may not necessarily run at the exact same instant.

### Question 8: What is parallelism?

Good answer:
Parallelism means executing multiple tasks at the same time, usually using multiple CPU cores.

## 36. Intermediate Interview Questions


### Question 9: Why is switching between threads usually faster than switching between processes?

Good answer:
Threads in the same process share address space and resources, so switching between them usually requires less overhead than switching between separate processes.

### Question 10: What is a race condition?

Good answer:
A race condition happens when multiple threads access shared data concurrently, and the final result depends on the timing of execution, leading to incorrect behavior.

### Question 11: What is thread safety?

Good answer:
Thread safety means code behaves correctly when multiple threads execute it concurrently, especially when shared data is involved.

### Question 12: What is a critical section?

Good answer:
A critical section is a part of code that accesses shared data and should usually be executed by only one thread at a time to avoid inconsistency.

### Question 13: What is the difference between user-level threads and kernel-level threads?

Good answer:
User-level threads are managed by user-space libraries and may be faster to switch, but blocking system calls can block the whole process. Kernel-level threads are managed by the OS and can be scheduled independently, but they may have more overhead.

### Question 14: Can multiple threads run on a single CPU core?

Good answer:
Yes. The operating system can switch between threads quickly on a single core, giving the appearance of simultaneous execution. True simultaneous execution requires multiple cores.

### Question 15: When should processes be preferred over threads?

Good answer:
Processes are preferred when stronger isolation is needed, when a crash in one task should not affect others, or when separate memory spaces improve safety and security.

### Question 16: What resources are shared by threads, and what resources are private?

Good answer:
Threads usually share code, heap, global data, and open files. Each thread has its own stack, registers, and program counter.

### Question 17: What problems can occur in multithreaded programs?

Good answer:
Common problems include race conditions, deadlocks, starvation, difficult debugging, synchronization overhead, and crashes affecting the whole process.

## 37. Scenario-Based Questions


### Scenario 1: A music player freezes while loading a large playlist. How can threads help?

Good answer:
The music player can load the playlist in a background thread while the UI thread continues responding to user actions. This improves responsiveness.

### Scenario 2: Two threads increment the same counter. The result is sometimes wrong. Why?

Good answer:
The counter is shared mutable data. Incrementing may involve read-modify-write steps. If two threads interleave these steps, updates can be lost. Proper synchronization is needed.

### Scenario 3: A web server creates one thread per request. Is this always good?

Good answer:
It can work for simple cases, but too many threads can cause overhead and resource exhaustion. Production systems often use thread pools or asynchronous I/O.

## 38. Quick Comparison Tables


### Process vs Thread


### Concurrency vs Parallelism


### Multithreading vs Multiprocessing


## 39. Memory Trick

Remember:

### THREAD = “Tiny Runnable Entity Associated with a Process’s Heap”

Or simpler:

### Thread = “Worker inside a process”

For shared/private:

### Threads share HEAP, keep their own STACK

Shared: Heap, code, global data, open files
Private: Stack, registers, program counter

## 40. Key Takeaways

A thread is a lightweight execution unit inside a process.
Threads share code, heap, and resources.
Each thread has its own stack, registers, and program counter.
Multithreading can improve responsiveness and throughput.
Threads do not automatically make programs faster.
Concurrency means overlapping task management.
Parallelism means simultaneous execution.
Shared memory makes thread communication easy but unsafe if not synchronized.
Thread safety is required when multiple threads modify shared data.
Processes give better isolation; threads give easier sharing.

## 41. Common Mistakes

Thinking threads and processes are the same.
Thinking threads always improve performance.
Forgetting that threads share heap memory.
Thinking each thread has its own separate heap.
Confusing concurrency with parallelism.
Ignoring race conditions.
Creating too many threads without considering overhead.
Assuming thread bugs are easy to reproduce.

## 42. Interview Questions


### Beginner

What is a thread?
What is the difference between process and thread?
What resources do threads share?
What resources are private to a thread?
What is multithreading?
What is concurrency?
What is parallelism?
Why are threads called lightweight?
Give a real-world example of threads.
What is thread safety?

### Intermediate

Why is thread switching usually cheaper than process switching?
What is a race condition?
What is a critical section?
What is the difference between user-level and kernel-level threads?
When would you choose processes over threads?
Why can shared memory be dangerous?
What is the difference between multithreading and multiprocessing?
Can threads run truly in parallel on a single-core CPU?
What problems can multithreading introduce?
How can threads improve responsiveness?

## 43. Quick Revision Summary

If you only have two minutes before an interview:
Thread = execution unit inside a process.
Threads share heap, code, and resources.
Threads have private stack, registers, and program counter.
Process = independent program.
Thread = worker inside process.
Multithreading = multiple threads in one process.
Concurrency = overlapping tasks.
Parallelism = simultaneous execution.
Threads improve responsiveness and sharing.
Threads can cause race conditions and deadlocks.
Thread safety protects shared mutable data.
Processes are safer but heavier.

## 44. 10 Memory Points

A thread is a lightweight execution unit.
Threads live inside a process.
Threads share heap memory.
Each thread has its own stack.
Each thread has its own program counter and registers.
Threads can improve responsiveness.
Threads can improve CPU utilization.
Shared data needs synchronization.
Concurrency is not parallelism.
Processes isolate better; threads share easier.
End of Chapter 3.

