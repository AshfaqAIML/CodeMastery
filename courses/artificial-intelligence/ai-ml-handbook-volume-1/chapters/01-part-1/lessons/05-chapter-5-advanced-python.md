---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L05
title: "Advanced Python"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 5
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-5-advanced-python"
---

**Summary.** This chapter covers some of the most frequently asked Python interview topics for AI/ML internships and fresher roles.
**Prerequisites.** None recorded.

---

# Advanced Python

This chapter covers some of the most frequently asked Python interview topics for AI/ML internships and fresher roles.

## Lambda Functions

## Definition

A lambda function is a small anonymous function written in a single line.

Anonymous means the function has no name.

## Why It Is Used

- Write short functions quickly

- Useful with map(), filter(), and sorted()

- Makes code shorter

## Easy Example

### Normal Function:

```py
def square(x): return x * x
```

### Lambda Function:

### square = lambda x: x * xprint(square(5))

### Output:

### 25

## How It Works

### Syntax:

### lambda arguments: expression

### Example:

### add = lambda a, b: a + bprint(add(2, 3))

### Output:

### 5

## Important Interview Questions

- What is a lambda function?

- Why use lambda functions?

- Difference between normal function and lambda?

## Short Interview Answer

A lambda function is a small one-line anonymous function used for simple operations.

## Important Notes

- No function name required

- Single expression only

- Useful for short tasks

## Common Mistakes

- Using lambda for complex logic

- Forgetting syntax

## Quick Revision Sheet

### lambda x: x*x

## List Comprehensions

## Definition

List comprehension is a short way to create lists.

## Why It Is Used

- Cleaner code

- Faster than loops

- Frequently used in Data Science and ML

## Easy Example

### Without List Comprehension:

### squares = []for i in range(5): squares.append(i*i)

### With List Comprehension:

### squares = [i*i for i in range(5)]

### Output:

### [0, 1, 4, 9, 16]

## How It Works

### Syntax:

### [expression for item in iterable]

### Example:

### numbers = [x for x in range(5)]

## Important Interview Questions

- What is list comprehension?

- Why is it useful?

- Is it faster than loops?

## Short Interview Answer

List comprehension is a concise way to create lists using a single line of code.

## Important Notes

- Reduces code length

- Improves readability

- Common in ML preprocessing

## Common Mistakes

- Making comprehensions too complex

- Forgetting brackets

## Quick Revision Sheet

### [x*x for x in range(5)]

## Iterator

## Definition

An iterator is an object that allows elements to be accessed one at a time.

## Why It Is Used

Useful when working with large datasets.

## Easy Example

### nums = [1, 2, 3]it = iter(nums)print(next(it))print(next(it))

### Output:

### 12

## How It Works

- Convert object into iterator.

- Use next() to get values.

### Example:

### nums = [10, 20, 30]it = iter(nums)print(next(it))

### Output:

### 10

## Important Interview Questions

- What is an iterator?

- What does next() do?

- Why are iterators useful?

## Short Interview Answer

An iterator is an object that returns one item at a time using the next() function.

## Important Notes

- Saves memory

- Used internally in loops

## Common Mistakes

- Calling next() too many times

- Ignoring StopIteration errors

## Quick Revision Sheet

### it = iter(data)next(it)

## Generator

## Definition

A generator is a special function that produces values one at a time using yield.

## Why It Is Used

Generators save memory because they generate values only when needed.

## Easy Example

```py
def count(): yield 1 yield 2 yield 3for num in count(): print(num)
```

### Output:

### 123

## How It Works

Instead of returning all values at once, a generator pauses and resumes execution.

### Example:

```py
def numbers(): for i in range(5): yield i
```

## Important Interview Questions

- What is a generator?

- Difference between yield and return?

- Why are generators memory efficient?

## Short Interview Answer

A generator uses yield to produce values one at a time, making it memory efficient.

## Important Notes

- Uses yield

- Lazy evaluation

- Useful for large data

## Common Mistakes

- Confusing yield with return

- Expecting all values at once

## Quick Revision Sheet

```py
def gen(): yield value
```

## Difference Between Return and Yield

### Example:

```py
def normal(): return 5def gen(): yield 5
```

## Decorators

## Definition

A decorator is a function that modifies or extends another function without changing its code.

## Why It Is Used

- Add logging

- Add authentication

- Measure execution time

- Reuse functionality

## Easy Example

```py
def decorator(func): def wrapper(): print("Before Function") func() print("After Function") return wrapper
```

## How It Works

### @decoratordef greet(): print("Hello")

### Output:

### Before FunctionHelloAfter Function

## Important Interview Questions

- What is a decorator?

- Why are decorators used?

- What does @ mean in Python?

## Short Interview Answer

A decorator is a function that adds extra functionality to another function without modifying its original code.

## Important Notes

- Uses @

- Common in frameworks like Flask and FastAPI

- Improves code reuse

## Common Mistakes

- Forgetting to return wrapper

- Confusing decorators with inheritance

## Quick Revision Sheet

### @decoratordef func():

## Frequently Asked Interview Questions

## Q1. What is the difference between Lambda and Normal Functions?

### Answer

## Q2. What is the difference between Iterator and Generator?

### Answer

## Q3. Why are Generators Memory Efficient?

### Answer

Generators create values only when needed instead of storing everything in memory.

## Q4. What is Yield?

### Answer

yield pauses a function and returns a value while saving its current state.

## Q5. What is a Decorator?

### Answer

A decorator adds functionality to an existing function without modifying the function itself.

## Chapter 1.5 Quick Revision Sheet

## Lambda

### lambda x: x*x

One-line function.

## List Comprehension

### [x for x in range(5)]

Create lists quickly.

## Iterator

### it = iter(data)next(it)

Returns one item at a time.

## Generator

### yield value

Memory efficient.

## Decorator

### @decorator

Adds extra functionality.

## Ultimate Interview Cheat Sheet

Lambda:One-line anonymous functionList Comprehension:Short way to create listsIterator:Returns one value at a timeGenerator:Uses yieldMemory efficientDecorator:Modifies function behavioryield:Pauses functionnext():Gets next valueiter():Creates iterator

## Top Interview Questions from Chapter 1.5

- What is a lambda function?

- Why use lambda functions?

- What is list comprehension?

- What is an iterator?

- What is a generator?

- Difference between iterator and generator?

- Difference between return and yield?

- Why are generators memory efficient?

- What is a decorator?

- What does @ mean in Python?

### Model Answer

### Difference between return and yield

return ends the function and sends back a value. yield pauses the function, remembers its state, and can continue later, making generators memory efficient.

