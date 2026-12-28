---
lesson_id: DATA-STRUCTURES-CH01-L04
title: "Stacks and Queues"
chapter_id: DATA-STRUCTURES-CH01
course_id: DATA-STRUCTURES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 4
tags: "stack,queue,lifo,fifo,deque"
original_slug: "stacks-and-queues"
---

**Summary.** LIFO and FIFO — the simplest linear abstractions.
**Prerequisites.** None recorded.

---

# Stacks and Queues

## Stack — Last In, First Out (LIFO)

A stack supports push and pop from one end (the top).

```python
stack = []
stack.append(1)    # push
stack.append(2)
stack.pop()        # 2 — pop
```

**Uses**: function call stack, undo/redo, expression evaluation, backtracking.

## Queue — First In, First Out (FIFO)

A queue supports enqueue at the back and dequeue from the front.

```python
from collections import deque
q = deque()
q.append(1)        # enqueue
q.append(2)
q.popleft()        # 1 — dequeue
```

**Uses**: BFS, task scheduling, producer-consumer buffers.

## Complexity (with proper implementation)

| Operation | Stack (list) | Queue (deque) |
|-----------|--------------|---------------|
| Push/Enqueue | O(1)      | O(1)          |
| Pop/Dequeue  | O(1)      | O(1)          |
| Peek         | O(1)      | O(1)          |

**Never use `list.pop(0)`** for a queue — it is O(n). Use `collections.deque`.

## Variants

- **Deque** — double-ended queue; insert/remove at both ends.
- **Priority queue** — elements have priorities; highest-priority removed first (usually a heap).
- **Circular queue** — fixed-size queue that wraps around.

## Key Takeaways

- Stacks are LIFO; queues are FIFO.
- Use `deque` for O(1) queue operations in Python.
- Stacks underpin recursion, expression parsing, and backtracking.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.

## Visual Learning Lab

![A stack removes the newest item first, while a queue removes the oldest item first.](./04-stack-lifo-queue-fifo.svg)

![Stack operations happen at the top; queue insertion and removal happen at opposite ends.](./04-stack-queue-operations.svg)

**Explore in 3D:** [Open the stack and queue simulations](../interactive-3d-playground.html#stack). Switch between Stack and Queue to compare push/pop with enqueue/dequeue.


## Guided Visual Walkthrough

Follow a six-step visual sequence that builds this lesson one idea at a time. Each step synchronises an isometric SVG scene with its explanation, learning goal, observation and takeaway. Use Previous and Next to control the sequence, Replay to restart, or Auto play to watch the sequence advance. Keyboard controls are available: Left and Right arrows move between steps, Space toggles play/pause, and Home restarts the lesson.

[Open the guided visual walkthrough for Stacks and Queues](../guided-visual-lessons.html?lesson=linear). The guided experience is self-contained and does not require a 3D library or external runtime. The existing static SVG diagrams above remain available as a fallback, and the original [free-exploration 3D playground](../interactive-3d-playground.html) is retained as an optional companion.
