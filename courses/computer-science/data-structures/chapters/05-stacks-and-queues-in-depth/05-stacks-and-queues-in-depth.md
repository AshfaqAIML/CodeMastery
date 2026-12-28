---
chapter_id: DATA-STRUCTURES-CH05
chapter_number: 5
title: "Stacks and Queues in Depth"
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
order: 5
---

# Chapter 5 — Stacks and Queues in Depth

## Chapter Overview

This chapter develops two foundational order-based structures. A stack processes the newest item first (LIFO); a queue processes the oldest item first (FIFO). Learners implement stacks and circular queues, use deques, evaluate expressions, and combine stacks to solve queue and minimum-tracking problems.

## Why This Chapter Matters

Programs often need a rule for choosing the next item. Undo systems revisit the most recent action; task queues process arrivals in order; parsers apply operators according to precedence; schedulers may need access to both ends of a work list. Stacks and queues make these rules explicit and provide predictable operation costs.

## Learning Objectives

- Define stack and queue contracts and distinguish LIFO from FIFO.
- Implement a stack using an array-backed container and explain linked alternatives.
- Implement a circular queue with correct empty/full handling.
- Explain deques and choose an appropriate end-operation interface.
- Evaluate postfix expressions and convert a limited infix grammar to postfix.
- Implement a queue using two stacks and justify amortised O(1) operations.
- Implement a min-stack with O(1) minimum lookup.
- Test underflow, overflow, duplicates, malformed expressions and long sequences.

## Prerequisites

Chapters 2–4: Big-O, dynamic arrays, linked lists, references and basic Python. C++ examples use standard library containers and exceptions.

## Chapter Concepts

- Abstract data types and operation contracts.
- LIFO, FIFO, push, pop, peek, enqueue and dequeue.
- Circular buffers, capacity, wraparound and modulo arithmetic.
- Deques and operations at both ends.
- Infix, prefix and postfix expressions.
- Operator precedence, associativity and parsing.
- Two-stack queue, amortised analysis and min-stack.

## Lessons

1. [Stack Mechanics and Uses](./lessons/01-stack-mechanics-and-uses.md) — **completed**
2. [Queue Variants: Circular and Deques](./lessons/02-queue-variants-circular-and-deques.md) — **completed**
3. [Expression Evaluation with Stacks](./lessons/03-expression-evaluation-with-stacks.md) — **completed**
4. [Two-Stack Problems](./lessons/04-two-stack-problems.md) — **completed**

## Practical Activities

1. Implement a stack and test push, pop, peek, size and empty behaviour.
2. Implement a bounded circular queue and force its indices to wrap.
3. Compare a naive list queue with a circular buffer and collections.deque.
4. Convert infix expressions to postfix and evaluate the result.
5. Build a queue from two stacks and compare it against a trusted deque.
6. Implement a min-stack and test repeated minimum values.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:
- Explain LIFO and FIFO with concrete examples.
- Trace stack and queue operations without confusing their ends.
- Explain underflow and bounded-queue overflow.
- Derive the circular rear index using modulo and size.
- Explain why deque is useful for both-end operations.
- Evaluate postfix expressions while preserving operand order.
- Explain how precedence and parentheses affect infix conversion.
- Prove that each item transfers at most once in a two-stack queue.
- Distinguish worst-case individual cost from amortised cost.
- Maintain a minimum through push and pop operations.

## Key Takeaways

- A stack removes the newest item first; a queue removes the oldest item first.
- Dynamic arrays make efficient stacks when operations use the array's end.
- Circular buffers avoid shifting by wrapping indices through fixed storage.
- Deques support efficient operations at both ends.
- Stacks make expression evaluation and operator management systematic.
- A two-stack queue has amortised O(1) enqueue/dequeue, although one transfer can cost O(n).
- An auxiliary stack can maintain the minimum in O(1) per operation.
- Correct boundary behaviour and sequence-based testing matter as much as the happy path.

## Further Reading

- Python data structures: https://docs.python.org/3/tutorial/datastructures.html
- Python collections.deque: https://docs.python.org/3/library/collections.html#collections.deque
- C++ std::stack: https://en.cppreference.com/w/cpp/container/stack
- C++ std::queue: https://en.cppreference.com/w/cpp/container/queue
- C++ std::deque: https://en.cppreference.com/w/cpp/container/deque
- Crafting Interpreters: https://craftinginterpreters.com/
- Open Data Structures: https://opendatastructures.org/
