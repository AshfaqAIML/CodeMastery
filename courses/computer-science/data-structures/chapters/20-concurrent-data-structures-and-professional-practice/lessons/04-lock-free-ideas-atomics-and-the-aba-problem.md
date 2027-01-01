---
course_id: DATA-STRUCTURES
chapter_id: DATA-STRUCTURES-CH20
lesson_id: DATA-STRUCTURES-CH20-L04
order: 4
title: "Lock-Free Ideas, Atomics and the ABA Problem"
status: completed
---

# Lock-Free Ideas, Atomics and the ABA Problem

## Learning objectives

Explain atomic operations, describe compare-and-swap (CAS), distinguish lock-free from wait-free progress, trace the ABA problem, and recognise why memory reclamation is part of lock-free design.

## Atomic operations

An atomic operation appears indivisible to other threads: observers cannot see it halfway through. Atomic integer increment, exchange and compare-and-swap are common examples. Atomics are useful for independent shared state such as counters, flags and pointers. They do not automatically make an entire data structure correct.

A plain increment is a read-modify-write sequence. An atomic increment ensures that concurrent increments are not lost. A compare-and-swap operation, usually abbreviated CAS, takes an expected value and a new value. It changes the target only if the current value still equals the expected value, and reports whether the replacement succeeded.

Conceptually:

```text
CAS(location, expected, replacement):
    if location == expected:
        location = replacement
        return success
    else:
        return failure
```

![A compare-and-swap loop retries when another thread changes the observed value.](./07-cas-retry-loop.svg)

A common update loop reads the current value, calculates a new value and attempts CAS. If another thread changes the value first, CAS fails and the operation retries using a fresh observation. This is called optimistic concurrency: proceed without owning a lock, then verify that the assumption is still valid before committing.

## Why memory ordering matters

Modern processors and compilers may reorder memory operations when the language memory model permits it. Atomic operations therefore have memory-order options. A relaxed atomic operation can provide atomicity for that variable without necessarily publishing other memory writes. Acquire and release operations can establish a relationship in which one thread's writes become visible to another thread that observes the corresponding release.

These details are language-specific. Beginners should use the strongest documented library abstraction that expresses the needed behaviour rather than inventing memory barriers. A correct CAS on a pointer does not prove that the object it points to is fully initialised or remains alive. Publication and lifetime need their own guarantees.

## Lock-free and wait-free

A lock-free algorithm guarantees system-wide progress: under contention, some operation completes after a finite number of steps, even if an individual thread may repeatedly lose and retry. A wait-free algorithm gives each participating operation a bounded number of its own steps. Wait-free progress is a stronger guarantee and can be harder to achieve.

Neither term means “always faster than a mutex.” CAS loops can retry repeatedly, consume CPU and create cache-coherence traffic. A lock can perform well under low contention and may be easier to maintain. Progress guarantees describe what can happen under scheduling and contention, not a universal performance ranking.

## The ABA problem

Imagine a thread reads pointer value A and pauses. Another thread changes the pointer from A to B, then later changes it back to A. The first thread resumes and performs CAS expecting A. The comparison succeeds because the pointer value is A again, even though the structure may have changed in between.

![The ABA problem: a pointer changes from A to B and back to A before a stale CAS.](./08-aba-state-transition.svg)

Why can this matter? Suppose a lock-free stack uses a head pointer. Thread 1 reads head A and plans to set head to A.next. Thread 2 pops A, pops B, then pushes A again. A's next pointer may now refer to a different node. Thread 1's CAS sees the same address A and may install an invalid or unintended next pointer. The equality check missed the intermediate history.

One common mitigation is a tagged pointer: store a version counter alongside the pointer and increment it on each change. The CAS compares both pointer and tag. A stale observation of (A, 7) will not match (A, 9). The counter's width and wraparound behaviour still need consideration. Other strategies include hazard pointers, epoch-based reclamation and reference counting, each with its own cost and guarantees.

## Memory reclamation is not optional

A lock-free structure may remove a node logically while another thread still holds a pointer to it. If the node is freed and its memory reused, a delayed thread may dereference invalid memory or mistake a reused address for the old node. This is a use-after-free problem and can interact with ABA.

Hazard pointers let a thread publish which nodes it may access so reclamation waits until no hazard protects the node. Epoch-based reclamation delays freeing objects until all threads have passed a safe epoch. Reference counting tracks outstanding ownership but can add atomic overhead and does not automatically solve cycles or every race in pointer acquisition.

The correct strategy depends on the language and runtime. Garbage-collected environments reduce some reclamation risks but do not remove logical ABA or visibility problems. In unmanaged languages, lifetime safety is central to the algorithm.

## When to use atomics

Use atomics for a small state transition with a well-defined invariant. Examples include a statistics counter, a once-only initialisation flag when paired with the correct publication semantics, or a pointer exchange managed by a proven algorithm. Avoid assembling a custom concurrent queue or stack from snippets. Such structures need a proof of linearisation points, memory ordering, lifetime and progress.

Prefer a mutex when it is clearer and fast enough. If performance measurements show contention, first consider batching, reducing shared state, sharding or using a maintained concurrent collection. A custom lock-free algorithm should be a last-mile engineering choice, not a badge of sophistication.

## Common mistakes

- Assuming CAS solves memory lifetime.
- Treating pointer equality as proof that no intervening change occurred.
- Calling an algorithm lock-free because it uses atomics.
- Ignoring memory ordering and publication.
- Assuming wait-free means low latency in every environment.
- Forgetting that retry loops can starve one particular thread.

## Exercises

1. Trace a CAS loop with two threads trying to update 10 to 11.
2. Explain an ABA schedule using a stack head pointer.
3. Compare lock-free and wait-free progress.
4. Name one memory reclamation strategy and state its purpose.

### Answer guidance

Only one CAS from expected 10 can succeed; the loser retries from the new value. ABA requires a change away and back to the same pointer value. Lock-free guarantees system progress; wait-free guarantees bounded per-operation progress. Reclamation schemes delay freeing memory while another thread may still reference it.

## Knowledge check

1. What does CAS compare?
2. Why can a CAS loop retry?
3. What is the ABA problem?
4. Why is node reclamation part of lock-free correctness?

## Summary

Atomics provide indivisible state transitions, while CAS supports optimistic retry loops. Lock-free and wait-free describe progress guarantees, not automatic speed. ABA and memory reclamation show why pointer-based concurrent algorithms are difficult. Use proven abstractions and make memory ordering and object lifetime explicit.

## Key terminology

- **Atomic operation:** operation that appears indivisible.
- **CAS:** compare-and-swap.
- **Memory ordering:** rules for visibility and ordering of memory operations.
- **Lock-free:** system-wide progress guarantee.
- **Wait-free:** bounded progress for each operation.
- **ABA:** value changes away and returns, fooling equality-based validation.
- **Hazard pointer:** published protection for a node that may still be accessed.
- **Epoch reclamation:** delayed freeing based on thread progress epochs.

## Further reading

- Herlihy and Shavit, *The Art of Multiprocessor Programming*.
- The official memory-model documentation for the implementation language.
- Michael, “Hazard Pointers: Safe Memory Reclamation for Lock-Free Objects.”
