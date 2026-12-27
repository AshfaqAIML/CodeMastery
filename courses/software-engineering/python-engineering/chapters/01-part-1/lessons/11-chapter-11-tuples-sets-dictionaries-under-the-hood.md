---
lesson_id: PYTHON-ENGINEERING-CH01-L11
title: "Tuples, Sets & Dictionaries Under the Hood"
chapter_id: PYTHON-ENGINEERING-CH01
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 11
tags: "python-mastery"
original_slug: "chapter-11-tuples-sets-dictionaries-under-the-hood"
---

**Summary.** Python provides several built-in data structures besides lists, including tuples, sets, and dictionaries. Each structure is designed for specific types of operations and performance requirements.
**Prerequisites.** None recorded.

---

# Tuples, Sets & Dictionaries Under the Hood

### Summary

Python provides several built-in data structures besides lists, including tuples, sets, and dictionaries. Each structure is designed for specific types of operations and performance requirements.

## Tuples

A tuple is an ordered collection of elements that is immutable, meaning its values cannot be changed after creation.

### Example:

### coordinates = (10, 20)

### Tuple properties:

### OrderedImmutableAllows duplicate valuesFaster than lists for fixed data

Tuples are commonly used to store constant data, such as coordinates, configuration values, or multiple values returned from a function.

## Sets

A set is an unordered collection of unique elements.

### Example:

```py
numbers = {1, 2, 3, 4}
```

If duplicate elements are provided, Python automatically removes them.

### Example:

```py
{1, 2, 2, 3}
```

### Result:

```py
{1, 2, 3}
```

### Sets support mathematical operations such as:

### UnionIntersectionDifference

Internally, sets use hash tables, which allow very fast membership checks.

### Example:

```py
in {1,2,3,4}
```

### Average time complexity:

### O(1)

## Dictionaries

A dictionary stores data as key-value pairs.

### Example:

```py
student = { "name": "Ali", "age": 22}
```

### Values are accessed using keys:

### student["name"]

Dictionaries are implemented using hash tables, which allows very fast operations such as searching, inserting, and deleting elements.

### Typical performance:

### Search → O(1)Insert → O(1)Delete → O(1)

## Key Idea

Tuples, sets, and dictionaries provide efficient ways to store and manage data in Python:

Tuples → immutable ordered dataSets → unique elementsDictionaries → key-value mapping

Because sets and dictionaries use hash tables internally, they provide extremely fast lookup and insertion operations, making them essential data structures for efficient Python programming.

