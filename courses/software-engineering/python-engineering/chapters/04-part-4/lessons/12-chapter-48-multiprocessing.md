---
lesson_id: PYTHON-ENGINEERING-CH04-L12
title: "Multiprocessing"
chapter_id: PYTHON-ENGINEERING-CH04
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 12
tags: "python-mastery"
original_slug: "chapter-48-multiprocessing"
---

**Summary.** Multiprocessing is a technique that allows a program to run multiple processes simultaneously using multiple CPU cores.
**Prerequisites.** None recorded.

---

# Multiprocessing

## Concept Explanation

Multiprocessing is a technique that allows a program to run multiple processes simultaneously using multiple CPU cores.

Unlike threads, each process runs in its own memory space.

### Basic idea:

### Program ├── Process 1 ├── Process 2 └── Process 3

Each process runs independently and can execute tasks in parallel.

Multiprocessing is mainly used for CPU-intensive tasks.

## Why Multiprocessing is Needed

Modern computers have multiple CPU cores.

### Example:

### Laptop CPU ├── Core 1 ├── Core 2 ├── Core 3 └── Core 4

If a program uses only one process, it uses only one core.

Multiprocessing allows programs to use multiple cores, improving performance.

## Multiprocessing vs Multithreading

Multiprocessing avoids the Global Interpreter Lock (GIL).

## Python Multiprocessing Module

Python provides the multiprocessing module.

### Import it:

```py
import multiprocessing
```

This module allows developers to create separate processes.

## Creating a Process

### Example:

```py
import multiprocessingdef task(): print("Process running")p = multiprocessing.Process(target=task)p.start()p.join()
```

### Explanation:

## Running Multiple Processes

### Example:

```py
import multiprocessingdef square(n): print(n*n)processes = []for i in range(5): p = multiprocessing.Process(target=square, args=(i,)) p.start() processes.append(p)for p in processes: p.join()
```

Each process calculates squares in parallel.

## Process Lifecycle

Processes follow several stages.

### CreatedStartedRunningTerminated

### Important methods include:

### start()join()terminate()

These control process execution.

## Process Communication

Processes do not share memory directly.

They communicate using Inter-Process Communication (IPC).

### Common IPC methods include:

### QueuesPipesShared memory

## Using Queues

### Example queue communication:

```py
import multiprocessingdef worker(queue): queue.put("Hello from process")queue = multiprocessing.Queue()p = multiprocessing.Process(target=worker, args=(queue,))p.start()print(queue.get())p.join()
```

Queues allow processes to exchange data safely.

## Process Pool

Instead of creating many processes manually, Python provides a process pool.

### Example:

from multiprocessing import Pooldef square(n): return n*nwith Pool(4) as p: result = p.map(square, [1,2,3,4])print(result)

### Output:

### [1, 4, 9, 16]

Process pools distribute tasks across multiple processes.

## CPU-Bound vs I/O-Bound Tasks

Multiprocessing is ideal for CPU-bound tasks.

### Examples:

Image processingMachine learning computationsData analysisLarge numerical calculations

These tasks benefit from parallel execution.

## Real-World Example

Example: processing large dataset.

### Sequential approach:

### Process file 1Process file 2Process file 3

### Multiprocessing approach:

### Process file 1Process file 2Process file 3

All files processed simultaneously using multiple CPU cores.

## Performance Benefits

### Multiprocessing improves performance by:

### Using multiple CPU coresExecuting tasks in parallelReducing total execution time

For CPU-heavy tasks, multiprocessing can significantly speed up programs.

## Memory Considerations

### Since each process has its own memory:

### Processes do not share variablesData must be passed through IPC

This increases safety but also uses more memory.

## Common Use Cases

### Multiprocessing is used in:

Scientific computingMachine learning pipelinesData processing systemsVideo renderingImage analysis

These applications require high computational power.

## Limitations of Multiprocessing

### Some limitations include:

Higher memory usageProcess creation overheadMore complex debuggingInter-process communication complexity

Despite these challenges, multiprocessing is essential for CPU-heavy workloads.

## Common Mistakes

Creating too many processes.

Ignoring process synchronization.

Passing large data between processes inefficiently.

Using multiprocessing for small tasks.

## Interview Questions

### Common interview questions include:

- What is multiprocessing?

- Difference between multiprocessing and multithreading?

- What is a process pool?

- What is inter-process communication?

- Why does multiprocessing bypass the GIL?

### Example question:

### Why is multiprocessing better for CPU-bound tasks?

### Answer:

Because each process runs on a separate CPU core and is not limited by Python’s GIL.

## Practice Questions

- What is multiprocessing?

- How do you create a process in Python?

- What is a process pool?

- What is IPC?

- Why does multiprocessing avoid the GIL?

## Mini Project

## Parallel Data Processing

### Example:

from multiprocessing import Pooldef process_data(n): return n*ndata = [1,2,3,4,5]with Pool(4) as p: results = p.map(process_data, data)print(results)

This program processes data in parallel.

## Key Takeaways

Multiprocessing allows programs to run multiple processes simultaneously using multiple CPU cores.

### Important concepts include:

ProcessesParallel executionProcess poolsInter-process communicationCPU-bound tasks

Multiprocessing is a powerful technique for building high-performance Python applications.

## Summary

Multiprocessing is a programming technique that allows a program to execute multiple processes simultaneously using multiple CPU cores. Each process runs independently with its own memory space, enabling true parallel execution.

Unlike multithreading, where threads share the same memory and are affected by Python’s Global Interpreter Lock (GIL), multiprocessing bypasses the GIL because each process runs in a separate Python interpreter. This allows programs to fully utilize the processing power of modern multi-core CPUs.

Python provides the multiprocessing module, which allows developers to create and manage processes. Using this module, programs can start new processes, execute functions in parallel, and wait for processes to complete using methods such as start() and join().

Since processes do not share memory directly, they communicate using Inter-Process Communication (IPC) mechanisms such as queues, pipes, or shared memory structures. These tools allow processes to exchange data safely while maintaining independent execution.

For handling multiple tasks efficiently, Python also provides process pools, which manage a group of worker processes and distribute tasks among them. This approach simplifies parallel processing and improves resource management.

Multiprocessing is particularly useful for CPU-bound tasks, such as data analysis, image processing, machine learning computations, and large numerical calculations, where heavy computation can be distributed across multiple CPU cores.

Although multiprocessing provides significant performance improvements, it also introduces overhead such as increased memory usage and the complexity of coordinating communication between processes.

Because of its ability to perform true parallel computation, multiprocessing is widely used in high-performance computing, data processing pipelines, and large-scale Python applications.

