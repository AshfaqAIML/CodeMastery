---
course_id: DATA-STRUCTURES
chapter_id: DATA-STRUCTURES-CH20
lesson_id: DATA-STRUCTURES-CH20-L01
order: 1
title: "Concurrency and Shared-State Safety"
status: completed
---

# Concurrency and Shared-State Safety

## Learning objectives

By the end of this lesson, you should be able to explain concurrency and parallelism, identify a race condition, describe a critical section, distinguish atomic operations from ordinary multi-step code, and choose a basic synchronisation strategy.

## Why concurrency changes data-structure reasoning

A sequential program has one execution order: statement A finishes before statement B begins. A concurrent program has multiple tasks whose steps may interleave. A parallel program additionally runs tasks at the same instant on different processing resources. Concurrency is about overlapping progress; parallelism is about simultaneous execution. The distinction matters because a program can be concurrent on one processor even when only one instruction executes at a time.

A data structure that is correct for one thread may become incorrect when several threads access it. Imagine two workers updating the same account balance, queue length or hash-map entry. Each worker may read a value, calculate a replacement and write it back. If those actions interleave, one update can overwrite another. The code can look reasonable in isolation and still be wrong as a system.

A *race condition* occurs when the program's result depends on an uncontrolled ordering of concurrent operations. A *data race* is a more specific language-level situation in which conflicting memory accesses occur without the required synchronisation. Some languages define data races as undefined behaviour. Do not treat these terms as interchangeable in every technical context: a race condition is the broader correctness problem.

## A lost-update example

Suppose a shared counter begins at zero. Two threads both execute `counter = counter + 1`. That expression is not necessarily one indivisible action. It can be decomposed into read, add and write.

| Step | Thread A | Thread B | Counter |
|---|---|---|---:|
| 1 | Read 0 | | 0 |
| 2 | | Read 0 | 0 |
| 3 | Calculate 1 | | 0 |
| 4 | | Calculate 1 | 0 |
| 5 | Write 1 | | 1 |
| 6 | | Write 1 | 1 |

Two increments were requested, but the final value is one. This is a lost update. The issue is not that addition is inaccurate; it is that the read-modify-write sequence was allowed to interleave.

![Two threads interleave a read-modify-write counter update and lose one increment.](./01-race-interleaving.svg)

The example illustrates why testing only one thread is insufficient. It also shows why adding a delay to “make the race visible” is not a correctness fix. Timing changes can hide or expose the bug without removing it.

## Critical sections and mutual exclusion

A *critical section* is a region of code that accesses shared state and must obey a coordination rule. A *mutex* (mutual-exclusion lock) allows at most one owner into the protected region at a time. A thread acquires the lock, performs the complete update, then releases it.

Pseudocode:

```text
lock(counter_mutex)
    counter = counter + 1
unlock(counter_mutex)
```

Now the read, calculation and write occur while other threads using the same mutex are excluded. The operation becomes indivisible relative to those cooperating threads. The phrase “cooperating threads” is important: every access that must be coordinated needs to follow the same locking discipline. A lock does not protect a variable from code that ignores the lock.

![A mutex boundary encloses the complete critical section.](./02-critical-section-lock.svg)

A mutex is not free. Acquiring it may require operating-system support, memory barriers or waiting. If many threads repeatedly contend for one lock, throughput can fall. A thread can also deadlock if it waits forever for a lock held by another thread. A common discipline is to keep critical sections short, avoid blocking I/O while holding locks, and acquire multiple locks in a consistent global order.

## Invariants before implementation

An *invariant* is a condition that must remain true before and after every completed operation. For a queue, examples include: its recorded size equals the number of stored items; a removed item is no longer reachable; and each item is returned at most once. For a map, a key should have one visible value, and a resize should not make entries disappear.

Concurrency adds a useful question: at what point does an operation take effect? If a queue's enqueue method has begun but not returned, another thread may observe different intermediate states depending on the design. A correct implementation must define which observations are allowed. This is why data-structure correctness cannot be reduced to “the final count looked right in one run.”

Before selecting a lock, write down the invariant and list the operations that can modify it. Identify all shared fields. Decide whether the whole operation must be protected or whether independent portions can be updated separately. Locking only one field while another field participates in the same invariant may still permit inconsistent states.

## Choosing a first synchronisation strategy

For beginners, a mutex around a complete operation is usually the safest starting point. It is easier to reason about than a custom lock-free algorithm. Use an atomic variable for a small independent state transition, such as incrementing a statistics counter, when the language provides a suitable atomic operation. Do not assume that making one field atomic automatically makes a multi-field structure safe.

A condition variable can let a thread sleep until a predicate becomes true, such as “the queue is not empty.” The predicate must be checked while holding its associated mutex, normally in a loop, because wake-ups can be spurious and another thread may consume the resource first. A semaphore can represent a count of available resources. These mechanisms solve related but different coordination problems.

## Common mistakes

- Assuming a line of source code is one atomic machine operation.
- Protecting writes but leaving reads unsynchronised.
- Using different mutexes for fields that form one invariant.
- Holding a lock while performing slow network or disk work.
- Assuming a race will always reproduce with the same schedule.
- Replacing a mutex with atomics without proving the whole algorithm.

## Worked design exercise

Consider a shared inventory record with `available` and `reserved`. The invariant is that both values are non-negative and their sum never exceeds the stock limit. A reservation reads both fields, checks availability, decreases `available` and increases `reserved`. These fields participate in one logical operation. Protecting only the decrement is not enough: two workers could both pass the availability check before either updates the record. Protect the check and both updates as one critical section, or use a transaction mechanism that provides equivalent isolation.

## Exercises

1. Trace two concurrent increments and produce a schedule that loses an update.
2. State two invariants for a linked queue.
3. Explain why every reader must follow the locking rule if writers use a mutex.
4. Propose a lock ordering for two accounts transferred between by multiple threads.

### Answer guidance

For exercise 1, show both threads reading the same old value before either writes. For exercise 2, include reachability, size and exactly-once removal. For exercise 3, explain that an unsynchronised reader may observe an intermediate or stale state. For exercise 4, sort account identifiers and always acquire the lower identifier's lock first.

## Knowledge check

1. What makes an operation a critical section?
2. Why can `x = x + 1` lose an update?
3. What does a mutex guarantee to threads that use it correctly?
4. Why should a condition wait normally re-check its predicate in a loop?

## Summary

Concurrent access introduces interleavings that can violate data-structure invariants. A race condition is an ordering-dependent correctness failure; a data race is an unsynchronised conflicting memory access. Begin with explicit invariants and a simple mutex discipline. Optimise only after measuring contention and proving that the replacement preserves correctness.

## Key terminology

- **Concurrency:** overlapping progress by multiple tasks.
- **Parallelism:** simultaneous execution.
- **Race condition:** result depends on uncontrolled timing or ordering.
- **Critical section:** code that accesses shared state under a coordination rule.
- **Mutex:** mutual-exclusion lock.
- **Invariant:** condition that must remain true.
- **Deadlock:** a set of tasks wait forever for resources held by one another.

## Further reading

- The language's official concurrency and memory-model documentation.
- Herlihy and Shavit, *The Art of Multiprocessor Programming*.
- The documentation for mutexes and condition variables in the chosen runtime.
