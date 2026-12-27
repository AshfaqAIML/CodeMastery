---
lesson_id: PYTHON-ENGINEERING-CH02-L04
title: "Stack & Queue Implementation"
chapter_id: PYTHON-ENGINEERING-CH02
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 4
tags: "python-mastery"
original_slug: "chapter-16-stack-queue-implementation"
---

**Summary.** Stacks and Queues are fundamental linear data structures used to organize and manage data efficiently.
**Prerequisites.** None recorded.

---

# Stack & Queue Implementation

## Concept Explanation

Stacks and Queues are fundamental linear data structures used to organize and manage data efficiently.

They define how elements are inserted and removed from a collection.

### Two different access patterns exist:

### Stack → Last In First Out (LIFO)

### Queue → First In First Out (FIFO)

### These structures are used heavily in:

- Compilers

- Operating systems

- Web servers

- Task scheduling

- Undo/Redo systems

- Breadth-First Search (BFS)

- Depth-First Search (DFS)

Understanding their implementation and internal behavior is important for writing efficient algorithms.

## Real-World Analogy

### Stack Analogy

Imagine a stack of plates.

You always place a new plate on top, and when removing, you also remove the top plate first.

### Top| Plate 3 || Plate 2 || Plate 1 |

Operations happen only at one end.

### Queue Analogy

Imagine people standing in a ticket line.

The first person who enters the line gets served first.

### Front → [Person1] [Person2] [Person3] ← Rear

New people join the rear, and people leave from the front.

## Stack Operations

### A stack supports the following operations:

## Stack Diagram

### Initial StackTop | 30 | | 20 | | 10 |

### After push(40)

### Top | 40 | | 30 | | 20 | | 10 |

### After pop()

### Top | 30 | | 20 | | 10 |

## Stack Implementation Using Python List

Python lists already behave like stacks.

### stack = []stack.append(10)stack.append(20)stack.append(30)print(stack)

### Output

### [10, 20, 30]

### Pop Operation

### stack.pop()

### Output

### 30

### Stack becomes

### [10, 20]

## Custom Stack Implementation

Creating a stack class helps understand internal behavior.

```py
class Stack: def __init__(self): self.items = [] def push(self, item): self.items.append(item) def pop(self): if not self.is_empty(): return self.items.pop() def peek(self): return self.items[-1] def is_empty(self): return len(self.items) == 0 def size(self): return len(self.items)
```

### Example Usage

### s = Stack()s.push(10)s.push(20)s.push(30)print(s.pop())print(s.peek())

### Output

### 3020

## Stack Time Complexity

Stacks are extremely efficient because operations happen at the same end.

## Queue Operations

### Queues support these operations:

## Queue Diagram

```py
Front Rear[10] [20] [30] [40]
```

### After enqueue(50)

### [10] [20] [30] [40] [50]

### After dequeue()

### [20] [30] [40] [50]

## Queue Implementation Using List

### Basic implementation:

### queue = []queue.append(10)queue.append(20)queue.append(30)queue.pop(0)

### Problem:

### pop(0) = O(n)

All elements must shift.

This is inefficient for large queues.

## Efficient Queue Using deque

Python provides a better structure.

### Library:

### collections.deque

### Implementation:

from collections import dequequeue = deque()queue.append(10)queue.append(20)queue.append(30)print(queue.popleft())

### Output

### 10

Both operations are O(1).

## Custom Queue Implementation

```py
class Queue: def __init__(self): self.items = [] def enqueue(self, item): self.items.append(item) def dequeue(self): if not self.is_empty(): return self.items.pop(0) def front(self): return self.items[0] def is_empty(self): return len(self.items) == 0 def size(self): return len(self.items)
```

## Queue Time Complexity

Production systems use deque or linked lists for queues.

## Stack vs Queue

## Real-World Applications

### Stack Applications

### Used in:

- Undo/Redo systems

- Expression evaluation

- Function call stack

- Depth-First Search

### Example:

Browser history.

### Back button uses a stack

### Queue Applications

### Used in:

- Printer scheduling

- Task queues

- Network packet handling

- Breadth-First Search

### Example:

### Customer service systems

## Expression Evaluation Example

### Stacks are used to evaluate expressions like:

### (3 + 4) * 5

### Steps:

- Push operands

- Push operators

- Evaluate when parentheses close

Stacks power many compiler operations.

## Common Mistakes

### Mistake 1

Using list.pop(0) for queues.

### O(n)

### Better solution:

### deque

### Mistake 2

Accessing stack elements directly.

### Stack should only use:

### pushpoppeek

Direct indexing breaks stack abstraction.

### Mistake 3

Ignoring empty structure cases.

### Always check:

### is_empty()

Before removing elements.

## Interview Traps

### Interviewers often ask:

- Implement stack using arrays

- Implement queue using two stacks

- Implement stack using queues

- Design a Min Stack

- Detect balanced parentheses

### Example question:

Check if parentheses are balanced.

### Stack solution:

### push '('pop when ')'

## Practice Questions

- Implement stack using list.

- Implement queue using deque.

- Check if parentheses are balanced.

- Reverse a string using stack.

- Implement queue using two stacks.

## Mini Project

### Browser Navigation System

Implement a browser history system using stacks.

### Operations:

### visit(page)back()forward()

### Structure:

### back_stackforward_stack

This is exactly how many browsers manage navigation.

## Key Takeaways

### Stack

### Last In First OutOperations at one endPush / PopO(1) operations

### Queue

### First In First OutInsert at rearRemove at front

### Stacks and queues are fundamental building blocks for:

- Graph algorithms

- Scheduling systems

- Compilers

- Operating systems

Mastering them is essential for algorithmic problem solving and technical interviews.

## Summary

Stack and Queue are linear data structures that control how elements are inserted and removed from a collection.

A Stack follows the LIFO (Last In First Out) principle.

The last element inserted into the stack is the first element removed.

In Python, stacks are usually implemented using lists, where append() acts as push and pop() removes the top element.

Stack operations generally have O(1) time complexity because insertion and deletion happen at the same end.

A Queue follows the FIFO (First In First Out) principle.

The first element inserted into the queue is the first element removed.

Using a Python list for queues with pop(0) is inefficient because it requires shifting all elements, giving O(n) complexity.

A better implementation uses collections.deque, which provides O(1) insertion and deletion from both ends.

from collections import dequequeue = deque()queue.append(10)queue.append(20)queue.append(30)queue.popleft()

Stack removes elements from the top, while queue removes elements from the front.

Stack follows LIFO, whereas queue follows FIFO.

Stacks are mainly used for backtracking and recursion, while queues are used for processing tasks in order.

Understanding stacks and queues is important because they are used in many algorithms such as graph traversal, parsing, scheduling systems, and memory management.

