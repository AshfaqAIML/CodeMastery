---
lesson_id: PYTHON-ENGINEERING-CH02-L03
title: "Recursion & Stack Frames"
chapter_id: PYTHON-ENGINEERING-CH02
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 3
tags: "python-mastery"
original_slug: "chapter-15-recursion-stack-frames"
---

**Summary.** Recursion is a programming technique where a function calls itself to solve a problem. Instead of solving the entire problem at once, recursion breaks the problem into smaller subproblems until a simple case is reached.
**Prerequisites.** None recorded.

---

# Recursion & Stack Frames

## Concept Explanation

Recursion is a programming technique where a function calls itself to solve a problem. Instead of solving the entire problem at once, recursion breaks the problem into smaller subproblems until a simple case is reached.

### A recursive function typically has two parts:

- Base Case – condition where recursion stops

- Recursive Case – function calls itself with a smaller input

### Example:

```py
def countdown(n): if n == 0: # base case return print(n) countdown(n-1) # recursive call
```

### Output:

### 54321

Recursion simplifies problems that naturally follow a divide-and-conquer approach.

## Real-World Analogy

Think about opening Russian nesting dolls.

### Big Doll └─ Smaller Doll └─ Even Smaller Doll └─ Smallest Doll

You keep opening dolls until reaching the smallest one. After reaching the smallest doll, you stop.

### Recursion works in the same way:

### Problem └─ Smaller Problem └─ Smaller Problem └─ Base Case

## Factorial Example

Factorial is a classic recursion example.

### Mathematical definition:

### n! = n × (n-1)!

### Example:

### 5! = 5 × 4 × 3 × 2 × 1

### Recursive implementation:

```py
def factorial(n): if n == 1: # base case return 1 return n * factorial(n-1)
```

### Example call:

### factorial(5)

### Execution:

### × factorial(4)4 × factorial(3)3 × factorial(2)2 × factorial(1)

### Result:

### 120

## Recursive Function Execution

When recursion occurs, Python stores function calls in a call stack.

### Call stack example for factorial(4):

### factorial(4)factorial(3)factorial(2)factorial(1)

Once the base case is reached, results return in reverse order.

### factorial(1) → 1factorial(2) → 2factorial(3) → 6factorial(4) → 24

## Stack Frames

Each function call creates a stack frame in memory.

### A stack frame stores:

### Function parametersLocal variablesReturn address

### Stack structure:

### Top of Stackfactorial(1)factorial(2)factorial(3)factorial(4)Bottom

When a function finishes execution, its frame is removed from the stack.

## Recursion vs Iteration

Many recursive problems can also be solved using loops.

### Example factorial using iteration:

```py
def factorial(n): result = 1 for i in range(1, n+1): result *= i return result
```

### Comparison:

## Recursive Tree Visualization

### Example call:

### fib(4)

### Recursive tree:

### fib(4) / \ fib(3) fib(2) / \ / \fib(2) fib(1) fib(1) fib(0)

Notice repeated calculations.

This inefficiency leads to exponential complexity in naive recursion.

## Recursion Limit

Python restricts recursion depth to prevent infinite recursion.

### Default limit:

### calls

### Example error:

### RecursionError: maximum recursion depth exceeded

### You can check the limit:

```py
import sysprint(sys.getrecursionlimit())
```

## Tail Recursion

Tail recursion occurs when the recursive call is the last operation in the function.

### Example:

```py
def countdown(n): if n == 0: return return countdown(n-1)
```

Some languages optimize tail recursion, but Python does not perform tail recursion optimization.

## When to Use Recursion

Recursion is useful for problems involving hierarchical or repeated structures.

### Common applications:

Tree traversalGraph traversalDivide-and-conquer algorithmsMathematical sequencesBacktracking problems

### Examples include:

### Merge SortQuick SortBinary SearchDepth-First Search

## Common Mistakes

### Missing base case

Without a base case, recursion never stops.

### Example:

```py
def func(): func()
```

This causes infinite recursion.

### Excessive recursion depth

Deep recursion can cause stack overflow errors.

### Inefficient recursion

Some recursive algorithms repeat the same calculations multiple times.

Example: naive Fibonacci recursion.

## Interview Questions

- What is recursion in programming?

- What is a base case?

- What is the call stack?

- What is the difference between recursion and iteration?

- Why can recursion cause stack overflow?

## Practice Questions

- Write a recursive function to compute factorial.

- Write a recursive function to print numbers from n to 1.

- Implement recursive Fibonacci.

- Convert a recursive function into an iterative version.

- Draw the recursion tree for Fibonacci(5).

## Key Takeaways

Recursion solves problems by calling a function repeatedly with smaller inputs.

### Important concepts include:

### Base caseRecursive callCall stackStack framesRecursion depth

Recursion is widely used in tree algorithms, divide-and-conquer techniques, and many advanced algorithmic problems, making it an essential concept in computer science and technical interviews.

### Summary

Recursion is a programming technique in which a function calls itself to solve a problem. Instead of solving the entire problem at once, recursion divides the problem into smaller subproblems until a simple condition is reached.

### A recursive function has two main components:

Base Case → condition where recursion stopsRecursive Case → function calls itself with smaller input

### Example:

```py
def factorial(n): if n == 1: return 1 return n * factorial(n-1)
```

Here the function repeatedly calls itself until the base case is reached.

## Call Stack and Stack Frames

When recursion occurs, Python stores each function call in a call stack. Each call creates a stack frame that stores:

### Function parametersLocal variablesReturn address

As recursive calls happen, new frames are pushed onto the stack. When the base case is reached, the frames are removed one by one as the function returns results.

## Recursion vs Iteration

Many recursive problems can also be solved using loops.

## Recursion Limits

Python limits recursion depth (about 1000 recursive calls) to prevent stack overflow errors. If recursion exceeds this limit, Python raises a RecursionError.

## Applications of Recursion

Recursion is commonly used in problems involving hierarchical or repeated structures, such as:

Tree traversalGraph traversalDivide-and-conquer algorithmsBinary searchMerge sortQuick sort

## Key Idea

Recursion solves problems by breaking them into smaller versions of the same problem. Understanding recursion and stack frames is important because many algorithms and data structures rely on recursive logic.

