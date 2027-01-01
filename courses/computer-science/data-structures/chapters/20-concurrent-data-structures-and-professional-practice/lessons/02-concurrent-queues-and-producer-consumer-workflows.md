---
course_id: DATA-STRUCTURES
chapter_id: DATA-STRUCTURES-CH20
lesson_id: DATA-STRUCTURES-CH20-L02
order: 2
title: "Concurrent Queues and Producer-Consumer Workflows"
status: completed
---

# Concurrent Queues and Producer-Consumer Workflows

## Learning objectives

Explain the producer-consumer pattern, distinguish an unbounded queue from a bounded queue, reason about enqueue and dequeue coordination, identify backpressure, and design a workflow that shuts down safely.

## The queue as a coordination boundary

A queue stores items in first-in, first-out order: the first item inserted is the first item removed. In a concurrent system, producers create work and enqueue it; consumers remove work and process it. A producer might be a web request handler, sensor reader or file watcher. A consumer might validate records, write database rows or resize images.

The queue decouples the speed of the two groups. Producers do not need to know which consumer will process an item. Consumers do not need to know where an item originated. This separation is valuable, but it introduces shared state: queue storage, head and tail positions, capacity, item count and shutdown state.

A thread-safe queue guarantees that concurrent operations preserve its documented behaviour. It does not automatically guarantee that the work itself succeeds, that items are processed in order after multiple consumers start, or that the application has enough capacity for every possible input rate. Those are separate system properties.

![Producers submit tasks to a shared queue and consumers remove tasks.](./03-producer-consumer-queue.svg)

## Bounded and unbounded queues

An unbounded queue accepts items until memory or another system limit is reached. This is convenient for a short burst, but dangerous when producers continuously outpace consumers. Pending work accumulates, memory usage grows, and the time between accepting a task and completing it becomes longer.

A bounded queue has a maximum capacity. When it is full, the producer must follow a defined policy: wait, reject, drop, or route the item elsewhere. This limit creates *backpressure*, a signal that downstream capacity is constrained and upstream production must slow or change behaviour.

![A bounded queue applies a capacity limit and backpressure to producers.](./04-bounded-queue-backpressure.svg)

Backpressure is not a defect. It is a control mechanism that prevents an overloaded component from accepting more work than it can safely retain. A service might block a producer briefly, return an overload response, or place low-priority events in a discardable buffer. The correct policy depends on whether the item is essential, how long it can wait, and what the caller expects.

## A simple queue model

A conceptual bounded queue can be described by a sequence and a capacity:

```python
class BoundedQueueModel:
    def __init__(self, capacity):
        if capacity <= 0:
            raise ValueError("capacity must be positive")
        self.capacity = capacity
        self.items = []

    def offer(self, item):
        if len(self.items) == self.capacity:
            return False
        self.items.append(item)
        return True

    def poll(self):
        if not self.items:
            return None
        return self.items.pop(0)
```

This model is deliberately sequential. It illustrates policy, not thread safety. Two threads could both observe a free slot and append, or both inspect the head and remove the same item, unless the implementation coordinates those actions. A production queue should use a documented thread-safe library primitive rather than copying this class and adding a few ad hoc locks.

For a ring-buffer queue, storage is a fixed array. The queue tracks a head index, a tail index and a count. Enqueue writes at the tail and advances it modulo capacity; dequeue reads at the head and advances it. The count distinguishes full from empty when head and tail happen to be equal. The core invariant is:

```text
0 <= count <= capacity
```

The queue must also ensure that every accepted item is returned at most once and that no item is returned before it is accepted.

## Blocking operations and condition variables

A blocking bounded queue can use two conditions: “not empty” and “not full.” A consumer waits while the queue is empty. A producer waits while the queue is full. Both predicates are checked while holding the queue mutex.

Pseudocode for enqueue:

```text
lock(mutex)
while count == capacity and not closed:
    wait(not_full, mutex)
if closed:
    unlock(mutex)
    report failure
else:
    insert item
    count = count + 1
    signal(not_empty)
    unlock(mutex)
```

The wait operation releases the mutex while the thread sleeps and reacquires it before returning. The loop is essential: a wake-up does not reserve a slot. Another producer may win the race, or a wake-up may occur without the predicate becoming true. Dequeue follows the same pattern with the empty predicate.

Closing a queue is a state transition, not simply deleting its storage. A robust design specifies whether close rejects future enqueues, allows consumers to drain already accepted items, wakes blocked producers and consumers, and how consumers learn that no more work will arrive. Without a shutdown protocol, a consumer can wait forever after all producers exit.

## Throughput, latency and queue depth

Throughput is completed work per unit of time. Latency is the time an individual item spends in the system. Queue depth is the number of pending items. Increasing the number of consumers may improve throughput until another resource becomes the bottleneck, such as a database connection pool or disk. Beyond that point, extra consumers can increase context switching and contention without increasing completed work.

A queue can hide overload temporarily. If incoming rate is 120 tasks per second and the service completes 100 per second, the backlog grows by about 20 tasks each second. A larger queue delays failure but does not fix the mismatch. Sustainable systems either increase service capacity, reduce input, or apply a policy for overload.

Measure at least accepted, rejected and completed counts; queue depth; wait time; processing time; and shutdown duration. Keep metrics bounded and avoid recording sensitive task payloads. If tasks vary greatly in cost, a queue of ten large jobs is not equivalent to a queue of ten small jobs.

## Practical workflow

Use a library's thread-safe bounded queue. Start a fixed number of consumers. Producers submit immutable task descriptions. Consumers process each task, record success or failure, and acknowledge completion according to the application's contract. On shutdown, stop accepting new tasks, close or signal the queue, allow a bounded drain period, and then handle unfinished work explicitly.

For tasks that must survive process crashes, an in-memory queue is insufficient. Use durable messaging or a database-backed job table, and define retry and duplicate handling. A queue can deliver a task more than once when a worker crashes after performing the work but before acknowledging it. Idempotent task handlers make retries safer.

## Common mistakes

- Calling a queue “thread-safe” and assuming the whole workflow is reliable.
- Using an unbounded queue to conceal sustained overload.
- Forgetting to wake blocked consumers during shutdown.
- Assuming multiple consumers preserve completion order.
- Treating queue acceptance as proof of successful processing.
- Retrying tasks without considering duplicate side effects.

## Exercises

1. Design a bounded queue policy for image uploads when storage is temporarily slow.
2. State the queue invariant for capacity 64.
3. Explain why a consumer must re-check an empty predicate after waking.
4. Propose a shutdown sequence for three producers and four consumers.

### Answer guidance

A sound upload policy may block briefly and then reject with a retryable response. The count invariant is 0 through 64 inclusive. A wake-up does not reserve an item. Shutdown should stop producers, close the queue, let consumers drain, and report tasks that exceed the drain deadline.

## Knowledge check

1. What is backpressure?
2. Why is an unbounded queue risky?
3. What do “not empty” and “not full” conditions represent?
4. Why can a durable job system still process a task more than once?

## Summary

Concurrent queues coordinate producers and consumers, but queue safety is only one part of workflow correctness. Capacity, backpressure, task failure, ordering and shutdown need explicit policies. Prefer maintained thread-safe primitives, define what acceptance means, and measure both throughput and latency.

## Key terminology

- **Producer:** task that inserts work.
- **Consumer:** task that removes work.
- **Bounded queue:** queue with a maximum capacity.
- **Backpressure:** mechanism that limits upstream input when downstream capacity is constrained.
- **Queue depth:** number of pending items.
- **Throughput:** completed work per unit time.
- **Latency:** elapsed time for one operation or task.
- **Idempotency:** repeating an operation has the same intended effect as performing it once.

## Further reading

- Official documentation for the selected runtime's blocking queue.
- Herlihy and Shavit, *The Art of Multiprocessor Programming*.
- Documentation for durable message brokers and delivery guarantees.
