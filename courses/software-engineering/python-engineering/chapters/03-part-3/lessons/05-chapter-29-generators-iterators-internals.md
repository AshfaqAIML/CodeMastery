---
lesson_id: PYTHON-ENGINEERING-CH03-L05
title: "Generators & Iterators Internals"
chapter_id: PYTHON-ENGINEERING-CH03
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 5
tags: "python-mastery"
original_slug: "chapter-29-generators-iterators-internals"
---

**Summary.** In Python, iterators and generators are mechanisms used to process collections of data one element at a time instead of loading everything into memory at once.
**Prerequisites.** None recorded.

---

# Generators & Iterators Internals

## Concept Explanation

In Python, iterators and generators are mechanisms used to process collections of data one element at a time instead of loading everything into memory at once.

This approach is called lazy evaluation.

Instead of storing all values in memory, Python produces values only when needed.

### This is extremely useful when working with:

- large datasets

- file streams

- data pipelines

- machine learning workflows

## Iteration in Python

Iteration means repeating over elements of a collection.

### Example:

### for item in [1,2,3]: print(item)

### Python internally performs these steps:

### Create iteratorGet next elementRepeat until elements finish

The process uses the iterator protocol.

## Iterator Protocol

### An object becomes an iterator if it implements two methods:

### __iter__()__next__()

### Explanation:

### When there are no elements left, __next__() raises:

### StopIteration

## How Python Executes a For Loop

### Example:

### numbers = [1,2,3]for n in numbers: print(n)

### Internally Python executes something like this:

iterator = iter(numbers)while True: try: n = next(iterator) print(n) except StopIteration: break

So every loop relies on iterators.

## Creating a Custom Iterator

### Example:

```py
class Counter: def __init__(self, max): self.max = max self.current = 0 def __iter__(self): return self def __next__(self): if self.current < self.max: self.current += 1 return self.current else: raise StopIteration
```

### Usage:

### c = Counter(3)for i in c: print(i)

### Output:

### 123

## Problem with Manual Iterators

### Writing iterators manually requires:

- defining classes

- implementing __iter__

- implementing __next__

- managing state

This can become complex and verbose.

Python solves this using generators.

## What is a Generator

A generator is a simpler way to create iterators using a function.

### Generators use the keyword:

### yield

Instead of returning a value once, a generator produces values one at a time.

## Basic Generator Example

### Example:

```py
def counter(): yield 1 yield 2 yield 3
```

### Usage:

### for num in counter(): print(num)

### Output:

### 123

Each yield pauses the function and returns a value.

## Generator Execution Flow

### Example:

```py
def count(): print("Start") yield 1 print("Middle") yield 2 print("End")
```

### Execution:

### g = count()next(g)

### Output:

### Start1

### Next call:

### next(g)

### Output:

### Middle2

The function resumes exactly where it paused.

## Generator vs Normal Function

### Normal function:

```py
def numbers(): return [1,2,3]
```

### Generator:

```py
def numbers(): yield 1 yield 2 yield 3
```

### Difference:

Generators are memory efficient.

## Generator Expression

Generators can also be written using generator expressions.

### Example:

### squares = (x*x for x in range(5))

### Usage:

### for s in squares: print(s)

### Output:

### 014916

Generator expressions work like lazy list comprehensions.

## Memory Comparison

### List comprehension:

### numbers = [x*x for x in range(1000000)]

Stores 1 million values in memory.

### Generator expression:

### numbers = (x*x for x in range(1000000))

Generates numbers one at a time.

This saves huge memory.

## Infinite Generators

Generators can produce infinite sequences.

### Example:

```py
def infinite(): num = 0 while True: yield num num += 1
```

### Usage:

### gen = infinite()print(next(gen))print(next(gen))print(next(gen))

### Output:

### 012

Infinite generators are used in streaming systems.

## Real-World Example — File Processing

### Reading a large file:

### Bad approach:

### lines = file.readlines()

Loads entire file into memory.

### Better approach:

### for line in file: process(line)

This uses iterators internally.

## Data Pipeline Example

Generators are widely used in data pipelines.

### Example:

```py
def read_data(): for i in range(5): yield idef process_data(data): for x in data: yield x * 2
```

### Pipeline:

### data = read_data()result = process_data(data)for r in result: print(r)

## Benefits of Generators

Generators provide several advantages.

### Memory Efficiency

Only one value exists in memory at a time.

### Lazy Evaluation

Values are produced only when needed.

### Cleaner Code

Generators are simpler than manual iterators.

### Performance

Large datasets can be processed efficiently.

## Common Mistakes

### Using generators when list is needed

Generators cannot be indexed.

### Incorrect:

### gen[0]

### Forgetting that generators run once

Generators are exhausted after iteration.

### Confusing return and yield

return ends the function.

yield pauses the function.

## Interview Traps

### Interviewers often ask:

- Difference between iterator and generator

- What is yield

- Generator vs list comprehension

- Why generators are memory efficient

- What is lazy evaluation

### Example question:

### What happens when a generator finishes execution?

### Answer:

It raises a StopIteration exception.

## Practice Questions

- What is an iterator in Python?

- Explain the iterator protocol.

- Create a custom iterator class.

- Write a generator function producing numbers 1-10.

- Explain difference between list comprehension and generator expression.

## Mini Project

### Log File Analyzer

Create a generator that reads log files line by line.

### Example:

```py
def read_logs(file): for line in file: yield line
```

### Then filter errors:

```py
def filter_errors(lines): for line in lines: if "ERROR" in line: yield line
```

### Pipeline:

### logs = read_logs(file)errors = filter_errors(logs)

This allows processing large log files efficiently.

## Key Takeaways

Iterators and generators allow Python programs to process sequences efficiently without loading all data into memory.

### Important concepts:

### Iterator protocol__iter__()__next__()StopIterationyieldLazy evaluation

Generators simplify iterator creation and are widely used in data processing, backend systems, streaming pipelines, and large-scale analytics systems.

## Summary

Iterators and generators are mechanisms in Python that allow programs to process data one element at a time instead of loading the entire dataset into memory. This approach is known as lazy evaluation and is especially useful when working with large datasets or continuous data streams.

An iterator is an object that follows the iterator protocol, which requires implementing two special methods: __iter__() and __next__(). The __iter__() method returns the iterator object, while the __next__() method returns the next value in the sequence. When there are no more elements, __next__() raises a StopIteration exception.

Many Python objects such as lists, tuples, strings, and dictionaries are iterable, meaning they can be converted into iterators and used in loops. When a for loop runs in Python, it internally creates an iterator and repeatedly calls the next() function until the sequence is exhausted.

A generator is a simpler way to create iterators using a function that contains the yield keyword. Instead of returning all values at once like a normal function, a generator produces values one at a time and pauses execution after each yield. When the next value is requested, the function resumes execution from where it previously stopped.

Generators are more memory-efficient than normal functions because they do not store all values in memory simultaneously. They are particularly useful for large data processing, streaming data, file handling, and building data pipelines.

Python also supports generator expressions, which are similar to list comprehensions but generate values lazily instead of storing them in a list.

Because they enable efficient handling of large or infinite sequences of data, iterators and generators are widely used in data engineering pipelines, backend services, log processing systems, and machine learning workflows.

