---
lesson_id: DATA-STRUCTURES-CH05-L02
title: "Queue Variants: Circular and Deques"
chapter_id: DATA-STRUCTURES-CH05
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 70
order: 2
---

# Queue Variants: Circular and Deques

## Why queues matter

A queue serves items in arrival order, like a service-counter line. This is **FIFO** — First In, First Out. Queues support print jobs, background tasks, message processing and breadth-first search.

## Learning objectives

- Explain FIFO and enqueue/dequeue.
- Implement a fixed-capacity circular queue.
- Distinguish empty and full states.
- Explain deques and compare queue representations.

## Queue contract

| Operation | Meaning |
|---|---|
| enqueue(x) | Add x at rear |
| dequeue() | Remove and return front |
| peek() | Read front without removal |
| is_empty() | Check whether empty |
| is_full() | Check whether bounded queue is full |
| size() | Number of items |

![A queue adds at the rear and removes at the front; the earliest arrival leaves first.](./02-queue-fifo.svg)

Removing from an empty queue is **underflow**; adding to a full bounded queue is **overflow**.

## Why circular storage helps

Removing index zero from a dynamic array shifts all remaining elements. A circular queue avoids shifting by moving indices through a fixed buffer and wrapping around at its end.

Store a buffer of capacity C, the front index and the number of items. The next rear position is:

[
rear = (front + size) \bmod C
]

Using size distinguishes empty (zero) from full (size equals capacity), so every slot is usable.

![Circular buffer indices wrap from the final slot back to index zero.](./03-circular-buffer-wrap.svg)

~~~python
class CircularQueue:
    def __init__(self, capacity):
        if capacity <= 0:
            raise ValueError("capacity must be positive")
        self.buffer = [None] * capacity
        self.capacity = capacity
        self.front_index = 0
        self.size = 0

    def enqueue(self, value):
        if self.size == self.capacity:
            raise OverflowError("queue is full")
        rear = (self.front_index + self.size) % self.capacity
        self.buffer[rear] = value
        self.size += 1

    def dequeue(self):
        if self.size == 0:
            raise IndexError("dequeue from empty queue")
        value = self.buffer[self.front_index]
        self.buffer[self.front_index] = None
        self.front_index = (self.front_index + 1) % self.capacity
        self.size -= 1
        return value

    def peek(self):
        if self.size == 0:
            raise IndexError("front of empty queue")
        return self.buffer[self.front_index]

q = CircularQueue(3)
for item in ["A", "B", "C"]:
    q.enqueue(item)
assert q.dequeue() == "A"
q.enqueue("D")
assert [q.dequeue(), q.dequeue(), q.dequeue()] == ["B", "C", "D"]
print("Circular queue tests passed.")
~~~

Enqueue, dequeue and peek are O(1). The buffer uses O(C) space. This implementation is bounded; systems requiring growth need resizing or a library container.

## Deque: both ends are active

A **deque** (pronounced “deck”) is a double-ended queue. It supports insertion and removal at both front and rear. It can act as a queue, stack or hybrid.

![Deque supports insertion and removal at both front and rear.](./04-deque-two-ends.svg)

~~~python
from collections import deque
jobs = deque(["normal-1", "normal-2"])
jobs.appendleft("urgent")
jobs.append("later")
assert jobs.popleft() == "urgent"
assert jobs.pop() == "later"
assert jobs.popleft() == "normal-1"
~~~

Python collections.deque provides approximately O(1) operations at either end. Middle indexing is not its strength. C++ std::deque supports random access and efficient end operations, but is not one simple contiguous block like vector.

## Compare representations

| Structure | Front removal | Rear insertion |
|---|---:|---:|
| Python list used naively | O(n) | O(1) amortised |
| Fixed circular array | O(1) | O(1) |
| Python collections.deque | O(1) approx. | O(1) approx. |
| C++ std::deque | O(1) | O(1) |

## Exercises

1. With capacity 4, enqueue A, B, C; dequeue twice; enqueue D, E. Show logical order, front index and size.
2. Explain why modulo is used.
3. Return queue contents front-to-rear without modifying the queue.
4. Model a waiting line with collections.deque.
5. Describe a workload that needs a deque.

**Answer guidance:** After Exercise 1, logical order is C, D, E and size is 3. Physical slots may wrap, but logical order remains FIFO. A deque fits workloads where urgent items enter at the front while ordinary items arrive at the rear.

## Common mistakes

- Confusing physical slot order with logical order.
- Forgetting to update size.
- Using front == rear without a full/empty convention.
- Overwriting an item when full.
- Using list.pop(0) for a high-volume queue.
- Assuming deque middle indexing is as efficient as array indexing.

## Summary and terminology

A queue follows FIFO. A circular buffer reuses slots through wraparound arithmetic. A deque supports operations at both ends.

| Term | Meaning |
|---|---|
| FIFO | First In, First Out |
| Enqueue / dequeue | Add at rear / remove from front |
| Front / rear | First / last logical positions |
| Circular buffer | Array whose indices wrap around |
| Overflow | Add to a full bounded structure |
| Deque | Double-ended queue |
| Modulo | Remainder operation used for wraparound |

## Knowledge check

1. What does FIFO mean?
2. Why does list.pop(0) cost O(n)?
3. How does modulo wrap an index?
4. How does size distinguish empty and full?
5. What is a deque?
6. Which structure suits frequent operations at both ends?

## Further reading

- Python collections.deque: https://docs.python.org/3/library/collections.html#collections.deque
- C++ std::deque: https://en.cppreference.com/w/cpp/container/deque
- C++ std::queue: https://en.cppreference.com/w/cpp/container/queue
