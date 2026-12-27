---
lesson_id: PYTHON-ENGINEERING-CH02-L07
title: "Basic Dynamic Programming"
chapter_id: PYTHON-ENGINEERING-CH02
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 7
tags: "python-mastery"
original_slug: "chapter-19-basic-dynamic-programming"
---

**Summary.** Dynamic Programming (DP) is an algorithmic technique used to solve complex problems by breaking them into smaller overlapping subproblems and storing their solutions.
**Prerequisites.** None recorded.

---

# Basic Dynamic Programming

## Concept Explanation

Dynamic Programming (DP) is an algorithmic technique used to solve complex problems by breaking them into smaller overlapping subproblems and storing their solutions.

Instead of solving the same problem repeatedly, dynamic programming remembers previously computed results and reuses them.

This approach greatly improves performance in problems that involve repeated calculations.

### Dynamic programming is commonly used in:

- Optimization problems

- Pathfinding algorithms

- Financial modeling

- Machine learning

- Resource allocation problems

Many difficult algorithmic problems become manageable once they are expressed using dynamic programming principles.

## Real-World Analogy

Imagine climbing a staircase.

### You can climb either:

- 1 step

- 2 steps

### If the staircase has 5 steps, how many different ways can you reach the top?

### To reach step 5, you must come from:

### Step 4Step 3

### Therefore:

### Ways(5) = Ways(4) + Ways(3)

If we repeatedly compute values for steps 3 and 4, the calculation becomes inefficient. Dynamic programming solves this by saving previously calculated results.

## Key Principles of Dynamic Programming

Dynamic programming relies on two important properties.

### Optimal Substructure

The optimal solution to a problem can be constructed from the optimal solutions of its subproblems.

### Example:

### Shortest path from A to D can be built from smaller paths like:

### A → B → DA → C → D

### Overlapping Subproblems

Many subproblems appear multiple times during computation.

### Example with Fibonacci numbers:

### F(5)

### Calls:

### F(4)F(3)

But F(3) is computed again inside F(4).

Dynamic programming avoids repeating this work.

## Recursive Fibonacci (Inefficient)

### The Fibonacci sequence is defined as:

### F(n) = F(n−1) + F(n−2)

### Example implementation:

```py
def fibonacci(n): if n <= 1: return n return fibonacci(n-1) + fibonacci(n-2)
```

### Time Complexity:

### O(2^n)

This becomes extremely slow for large values.

## Dynamic Programming with Memoization

Memoization stores previously computed results using a cache.

```py
def fibonacci(n, memo={}): if n in memo: return memo[n] if n <= 1: return n memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo) return memo[n]
```

### Time Complexity:

### O(n)

Memoization uses a top-down approach with recursion.

## Dynamic Programming with Tabulation

Tabulation solves problems using a bottom-up approach.

Instead of recursion, it builds solutions from smaller values.

```py
def fibonacci(n): if n <= 1: return n dp = [0]*(n+1) dp[1] = 1 for i in range(2, n+1): dp[i] = dp[i-1] + dp[i-2] return dp[n]
```

### Time Complexity:

### O(n)

### Space Complexity:

### O(n)

## Optimized Fibonacci

Only the previous two values are required.

```py
def fibonacci(n): a = 0 b = 1 for i in range(2, n+1): a, b = b, a+b return b
```

### Space Complexity:

### O(1)

## Dynamic Programming Table

### Example DP table for Fibonacci:

### n 0 1 2 3 4 5dp[n] 0 1 1 2 3 5

Each value depends on the previous two values.

## Classic DP Problem — Climbing Stairs

### Problem:

You can climb 1 or 2 steps at a time.

Find the total number of ways to reach step n.

### Recurrence relation:

### ways(n) = ways(n-1) + ways(n-2)

### Python Implementation

```py
def climb_stairs(n): if n <= 2: return n dp = [0]*(n+1) dp[1] = 1 dp[2] = 2 for i in range(3, n+1): dp[i] = dp[i-1] + dp[i-2] return dp[n]
```

### Time Complexity:

### O(n)

## Maximum Subarray Problem

### Given an array:

### [-2,1,-3,4,-1,2,1,-5,4]

Find the subarray with the maximum sum.

### Answer:

### [4,-1,2,1] = 6

### Python Implementation (Kadane's Algorithm)

```py
def max_subarray(nums): current = nums[0] maximum = nums[0] for num in nums[1:]: current = max(num, current + num) maximum = max(maximum, current) return maximum
```

### Time Complexity:

### O(n)

## Recognizing Dynamic Programming Problems

### Dynamic programming problems often include:

### Repeated subproblemsOptimization goalsRecursive structure

### Common DP problems include:

- Fibonacci sequence

- Climbing stairs

- Knapsack problem

- Coin change problem

- Longest common subsequence

- Edit distance

## Common Mistakes

### Using recursion without memoization

This causes exponential complexity.

### Incorrect base cases

Dynamic programming requires correct initial values.

### Example:

```py
dp[0]dp[1]
```

### Using DP when unnecessary

### Some problems are better solved using:

- Greedy algorithms

- Sliding window

- Two pointers

## Interview Traps

### Interviewers test whether candidates can:

- Identify overlapping subproblems

- Convert recursion into dynamic programming

- Optimize memory usage

### Example interview problem:

### Coin change problem

Expected solution uses dynamic programming.

## Practice Questions

- Implement Fibonacci using dynamic programming.

- Solve the climbing stairs problem.

- Find the maximum subarray sum.

- Solve the coin change problem.

- Find the longest increasing subsequence.

## Mini Project

### Budget Optimization System

Suppose a company must allocate limited budget across several projects.

### Each project has:

### CostExpected profit

### Goal:

Maximize profit without exceeding the total budget.

This is the famous Knapsack Dynamic Programming problem, widely used in operations research and resource optimization.

## Key Takeaways

Dynamic programming improves performance by storing results of subproblems.

### Two main approaches exist:

### Memoization (top-down)Tabulation (bottom-up)

### Dynamic programming transforms inefficient recursive solutions from:

### O(2^n)

### into efficient solutions with complexity:

### O(n)

DP is one of the most important algorithmic techniques and frequently appears in technical interviews at major technology companies.

## Summary

Dynamic Programming (DP) is an algorithmic technique used to solve complex problems by breaking them into smaller overlapping subproblems and storing their results. Instead of recalculating the same subproblems repeatedly, dynamic programming saves previously computed results and reuses them, which significantly improves efficiency.

Dynamic programming is particularly useful in problems that involve optimization and repeated computations. It is widely used in areas such as resource allocation, shortest path problems, financial modeling, and machine learning algorithms.

Two important properties define dynamic programming problems.

The first is Optimal Substructure, which means the optimal solution of a problem can be built from the optimal solutions of its smaller subproblems.

The second is Overlapping Subproblems, where the same smaller problems appear multiple times during computation. Dynamic programming avoids repeating these calculations by storing their results.

There are two main approaches used in dynamic programming.

Memoization is a top-down approach that uses recursion and stores previously computed results in a cache or dictionary. When a result is needed again, it is retrieved from memory instead of being recalculated.

Tabulation is a bottom-up approach that builds a table of solutions starting from the smallest subproblems and gradually solving larger ones. This method avoids recursion and is often more efficient.

Classic examples of dynamic programming problems include Fibonacci sequence, climbing stairs, maximum subarray sum, knapsack problem, coin change problem, and longest common subsequence.

Dynamic programming greatly improves algorithm performance. Many recursive solutions that originally take exponential time O(2ⁿ) can be optimized to linear time O(n) using dynamic programming.

Because of its ability to efficiently solve optimization problems, dynamic programming is one of the most important techniques in algorithm design and technical programming interviews.

## PART 3

## Object-Oriented Programming (Industry Level)

## Overview of Object-Oriented Programming (OOP)

Object-Oriented Programming (OOP) is a programming paradigm that organizes software around objects rather than functions and procedures. An object represents a real-world entity that contains both data (attributes) and behavior (methods).

OOP allows developers to model real-world systems in software by creating objects that interact with each other. This approach makes programs easier to design, maintain, and extend, especially when building large and complex systems.

## Basic Idea of OOP

In Object-Oriented Programming, a program is built using classes and objects.

- A class is a blueprint that defines the structure and behavior of objects.

- An object is an instance of a class that represents a real entity.

### Example:

```py
class Car: def start(self): print("Car started")car1 = Car()car1.start()
```

### Here:

- Car is a class

- car1 is an object

The class defines the behavior, and objects use that behavior.

## Real-World Example

Consider a Car in the real world.

### A car has properties (attributes) such as:

### colorspeedbrandfuel level

### A car also has actions (methods) such as:

### start()accelerate()brake()stop()

In OOP, this real-world concept is represented using a class.

Objects created from the class represent individual cars.

## Key Components of OOP

### The main components used in Object-Oriented Programming include:

### Class

A class is a template used to create objects. It defines the data and functions that objects will have.

### Object

An object is a specific instance created from a class. Each object has its own data but shares the methods defined in the class.

### Attributes

Attributes are variables that store data related to an object.

### Example:

### nameagesalary

### Methods

Methods are functions that define the behavior of an object.

### Example:

### deposit()withdraw()display()

## Four Pillars of OOP

Object-Oriented Programming is based on four fundamental principles.

### Encapsulation

Encapsulation means bundling data and methods inside a class and restricting direct access to some parts of the object.

It protects data from accidental modification.

### Inheritance

Inheritance allows a class to reuse properties and methods of another class.

### Example:

### Vehicle → Car → ElectricCar

This helps reduce code duplication.

### Polymorphism

Polymorphism means one interface with multiple implementations.

Example: A function may behave differently depending on the object calling it.

### Example:

```py
print()
```

works for numbers, strings, and objects.

### Abstraction

Abstraction hides internal implementation details and exposes only the necessary features to the user.

Example: When driving a car, the driver only uses the steering wheel and pedals without worrying about the engine mechanics.

## Advantages of OOP

Object-Oriented Programming offers several advantages.

### Code Reusability

Classes can be reused in different parts of a program.

### Modularity

Programs are divided into small independent components.

### Maintainability

Code becomes easier to update and manage.

### Scalability

OOP is suitable for building large applications.

## Where OOP is Used

### OOP is used in many modern software systems, including:

- Web development frameworks (Django, Flask)

- Game development

- Desktop applications

- Enterprise software systems

- Mobile applications

- Machine learning frameworks

Most modern programming languages support OOP, including Python, Java, C++, C#, and JavaScript.

## Procedural Programming vs OOP

In procedural programming, programs are organized around functions.

### Example:

### deposit(balance)withdraw(balance)

In OOP, data and functions are combined inside objects.

### Example:

### account.deposit()account.withdraw()

OOP organizes code in a way that closely represents real-world systems.

## Why OOP is Important

Object-Oriented Programming is essential for building large, maintainable, and scalable software systems. It allows developers to structure programs logically, reuse existing code, and manage complexity effectively.

Because of these advantages, OOP is widely used in backend development, frameworks, enterprise applications, and modern software engineering.

