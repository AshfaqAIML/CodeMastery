---
lesson_id: PYTHON-DSA-CH01-L08
title: "Stacks"
chapter_id: PYTHON-DSA-CH01
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 8
tags: "python-dsa"
original_slug: "chapter-8-stacks"
---

**Summary.** A stack is a fundamental linear data structure that follows the principle of Last In, First Out (LIFO). This means that the element inserted last is the first one to be removed. Stacks are widely used in computer science and software systems for managing data…
**Prerequisites.** None recorded.

---

# Stacks

## Introduction

A stack is a fundamental linear data structure that follows the principle of Last In, First Out (LIFO). This means that the element inserted last is the first one to be removed.

Stacks are widely used in computer science and software systems for managing data where the most recently added element must be accessed first.

Common applications of stacks include:

expression evaluation in compilers

undo operations in text editors

browser history navigation

recursion and function call management

syntax parsing

Understanding stacks is important because they help implement many algorithms and system-level operations.

In this chapter we will study:

stack concept and LIFO principle

stack operations

stack implementation using lists

stack implementation using linked lists

applications of stacks

common stack interview problems

## Intuition Behind the Concept

Consider a stack of plates in a kitchen.

### When plates are stacked:

- new plates are placed on top

- plates are removed from the top

### Visualization:

### Top┌─────┐│ 30 │├─────┤│ 20 │├─────┤│ 10 │└─────┘Bottom

### If we insert a new plate:

### Top┌─────┐│ 40 │├─────┤│ 30 │├─────┤│ 20 │├─────┤│ 10 │└─────┘

### If we remove a plate:

- the top plate 40 is removed first.

This behavior defines the Last In First Out (LIFO) property of stacks.

## Problem the Concept Solves

### Stacks solve problems where we need to:

- keep track of recent operations

- reverse order of operations

- evaluate nested expressions

### Example:

In a text editor, pressing undo removes the most recent change.

### Sequence of operations:

### Type AType BType C

### Undo operations remove them in reverse order:

### Undo → CUndo → BUndo → A

Stacks allow us to store and retrieve operations in exactly this order.

## Core Theory

A stack supports a limited set of operations.

### Push

Adds an element to the top of the stack.

### Example:

### Push(10)Push(20)Push(30)

### Stack becomes:

### Top302010

### Pop

Removes the top element from the stack.

### Example:

### Pop()

Removes 30.

### Peek

Returns the top element without removing it.

### isEmpty

Checks whether the stack contains elements.

### Size

Returns the number of elements in the stack.

## Stack Visualization

### Example operations:

### Push(10)Push(20)Push(30)Pop()

### Visualization:

### Step 110Step 22010Step 3302010Step 4 (Pop)2010

## Stack Implementation Using Python List

Python lists can easily be used as stacks.

### Implementation

```py
class Stack: def __init__(self): self.stack = [] def push(self, value): self.stack.append(value) def pop(self): if not self.is_empty(): return self.stack.pop() def peek(self): if not self.is_empty(): return self.stack[-1] def is_empty(self): return len(self.stack) == 0 def size(self): return len(self.stack)
```

### Example Usage

### s = Stack()s.push(10)s.push(20)s.push(30)print(s.pop())print(s.peek())

### Output:

### 3020

## Stack Implementation Using Linked List

Stacks can also be implemented using linked lists.

This approach avoids array resizing limitations.

### Node Class

```py
class Node: def __init__(self, data): self.data = data self.next = None
```

### Stack Class

```py
class Stack: def __init__(self): self.top = None def push(self, data): new_node = Node(data) new_node.next = self.top self.top = new_node def pop(self): if self.top is None: return None popped = self.top.data self.top = self.top.next return popped
```

## Applications of Stacks

Stacks are widely used in real-world systems.

## Expression Evaluation

### Stacks help evaluate expressions like:

### (3 + 5) * (2 + 4)

## Syntax Checking

### Programming languages use stacks to check:

```py
(){}[]
```

Balanced parentheses.

## Function Calls

The call stack stores function calls during recursion.

### Example:

### main() → functionA() → functionB()

Each function call is pushed onto the stack.

## Undo/Redo Operations

### Applications like:

- Microsoft Word

- Photoshop

- code editors

use stacks to track user actions.

## Example Problems

## Balanced Parentheses

### Given:

### ((a+b)*(c+d))

Check if parentheses are balanced.

### Algorithm:

- Push opening bracket onto stack

- Pop when closing bracket appears

- If stack empty at end → balanced

## Next Greater Element

Find the next greater element for each array element.

### Example:

### Input: [4,5,2,10]Output: [5,10,10,-1]

Stacks help solve this efficiently.

## Time Complexity

Stack operations are generally constant time.

## Common Mistakes Beginners Make

### Stack Overflow

Occurs when pushing elements beyond capacity.

### Stack Underflow

Occurs when popping from an empty stack.

### Incorrect push/pop order

Incorrect order can break algorithm logic.

## Interview Tips

Stacks frequently appear in coding interviews.

### Common questions include:

- balanced parentheses

- next greater element

- evaluate postfix expressions

- implement stack using queues

- implement min stack

### Interviewers expect candidates to understand:

- LIFO behavior

- stack operations

- applications in algorithms

## Exercises

## Conceptual Questions

- What is a stack data structure?

- What does LIFO mean?

- What are the main operations of a stack?

- Why are stacks used in recursion?

- What is stack overflow?

## Coding Exercises

- Implement a stack using Python lists.

- Implement a stack using linked lists.

- Write a program to reverse a string using a stack.

## Interview Problems

- Check for balanced parentheses.

- Implement a Min Stack that supports retrieving the minimum element.

- Evaluate a postfix expression.

## Summary

Stacks are an essential building block for many algorithms and systems programming concepts.

## Introduction

A stack is a fundamental linear data structure that follows the principle of Last In, First Out (LIFO). This means that the element inserted last is the first one to be removed.

Stacks are widely used in computer science and software systems for managing data where the most recently added element must be accessed first.

Common applications of stacks include:

expression evaluation in compilers

undo operations in text editors

browser history navigation

recursion and function call management

syntax parsing

Understanding stacks is important because they help implement many algorithms and system-level operations.

In this chapter we will study:

stack concept and LIFO principle

stack operations

stack implementation using lists

stack implementation using linked lists

applications of stacks

common stack interview problems

## Intuition Behind the Concept

Consider a stack of plates in a kitchen.

### When plates are stacked:

- new plates are placed on top

- plates are removed from the top

### Visualization:

### Top┌─────┐│ 30 │├─────┤│ 20 │├─────┤│ 10 │└─────┘Bottom

### If we insert a new plate:

### Top┌─────┐│ 40 │├─────┤│ 30 │├─────┤│ 20 │├─────┤│ 10 │└─────┘

### If we remove a plate:

- the top plate 40 is removed first.

This behavior defines the Last In First Out (LIFO) property of stacks.

## Problem the Concept Solves

### Stacks solve problems where we need to:

- keep track of recent operations

- reverse order of operations

- evaluate nested expressions

### Example:

In a text editor, pressing undo removes the most recent change.

### Sequence of operations:

### Type AType BType C

### Undo operations remove them in reverse order:

### Undo → CUndo → BUndo → A

Stacks allow us to store and retrieve operations in exactly this order.

## Core Theory

A stack supports a limited set of operations.

### Push

Adds an element to the top of the stack.

### Example:

### Push(10)Push(20)Push(30)

### Stack becomes:

### Top302010

### Pop

Removes the top element from the stack.

### Example:

### Pop()

Removes 30.

### Peek

Returns the top element without removing it.

### isEmpty

Checks whether the stack contains elements.

### Size

Returns the number of elements in the stack.

## Stack Visualization

### Example operations:

### Push(10)Push(20)Push(30)Pop()

### Visualization:

### Step 110Step 22010Step 3302010Step 4 (Pop)2010

## Stack Implementation Using Python List

Python lists can easily be used as stacks.

### Implementation

```py
class Stack: def __init__(self): self.stack = [] def push(self, value): self.stack.append(value) def pop(self): if not self.is_empty(): return self.stack.pop() def peek(self): if not self.is_empty(): return self.stack[-1] def is_empty(self): return len(self.stack) == 0 def size(self): return len(self.stack)
```

### Example Usage

### s = Stack()s.push(10)s.push(20)s.push(30)print(s.pop())print(s.peek())

### Output:

### 3020

## Stack Implementation Using Linked List

Stacks can also be implemented using linked lists.

This approach avoids array resizing limitations.

### Node Class

```py
class Node: def __init__(self, data): self.data = data self.next = None
```

### Stack Class

```py
class Stack: def __init__(self): self.top = None def push(self, data): new_node = Node(data) new_node.next = self.top self.top = new_node def pop(self): if self.top is None: return None popped = self.top.data self.top = self.top.next return popped
```

## Applications of Stacks

Stacks are widely used in real-world systems.

## Expression Evaluation

### Stacks help evaluate expressions like:

### (3 + 5) * (2 + 4)

## Syntax Checking

### Programming languages use stacks to check:

```py
(){}[]
```

Balanced parentheses.

## Function Calls

The call stack stores function calls during recursion.

### Example:

### main() → functionA() → functionB()

Each function call is pushed onto the stack.

## Undo/Redo Operations

### Applications like:

- Microsoft Word

- Photoshop

- code editors

use stacks to track user actions.

## Example Problems

## Balanced Parentheses

### Given:

### ((a+b)*(c+d))

Check if parentheses are balanced.

### Algorithm:

- Push opening bracket onto stack

- Pop when closing bracket appears

- If stack empty at end → balanced

## Next Greater Element

Find the next greater element for each array element.

### Example:

### Input: [4,5,2,10]Output: [5,10,10,-1]

Stacks help solve this efficiently.

## Time Complexity

Stack operations are generally constant time.

## Common Mistakes Beginners Make

### Stack Overflow

Occurs when pushing elements beyond capacity.

### Stack Underflow

Occurs when popping from an empty stack.

### Incorrect push/pop order

Incorrect order can break algorithm logic.

## Interview Tips

Stacks frequently appear in coding interviews.

### Common questions include:

- balanced parentheses

- next greater element

- evaluate postfix expressions

- implement stack using queues

- implement min stack

### Interviewers expect candidates to understand:

- LIFO behavior

- stack operations

- applications in algorithms

## Exercises

## Conceptual Questions

- What is a stack data structure?

- What does LIFO mean?

- What are the main operations of a stack?

- Why are stacks used in recursion?

- What is stack overflow?

## Coding Exercises

- Implement a stack using Python lists.

- Implement a stack using linked lists.

- Write a program to reverse a string using a stack.

## Interview Problems

- Check for balanced parentheses.

- Implement a Min Stack that supports retrieving the minimum element.

- Evaluate a postfix expression.

## Summary

Stacks are an essential building block for many algorithms and systems programming concepts.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- A stack is a linear data structure that follows Last In First Out (LIFO).
- Elements are inserted and removed only from the top.
- Basic operations include push, pop, peek, and isEmpty.
- Stacks can be implemented using arrays (lists) or linked lists.
- Stacks are widely used in expression evaluation, recursion, syntax checking, and undo operations.

