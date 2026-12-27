---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L02
title: "Python Data Structures"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 2
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-2-python-data-structures"
---

**Summary.** Data structures are used to store and organize data efficiently.
**Prerequisites.** None recorded.

---

# Python Data Structures

Data structures are used to store and organize data efficiently.

### The four most important Python data structures asked in interviews are:

- List

- Tuple

- Set

- Dictionary

## List

## Definition

A list is an ordered collection of items.

Lists can store different data types and can be modified after creation.

## Why It Is Used

Lists are used when we need to store multiple values and change them later.

## Easy Example

### fruits = ["apple", "banana", "mango"]

## How It Works

Access elements using index numbers.

### fruits = ["apple", "banana", "mango"]print(fruits[0])

### Output:

### apple

### Adding an item:

### fruits.append("orange")

### Removing an item:

### fruits.remove("banana")

## Important Interview Questions

- What is a list?

- Are lists mutable?

- How do you add elements to a list?

## Short Interview Answer

A list is an ordered and mutable collection in Python. It allows duplicate values and supports indexing.

## Important Notes

- Ordered

- Mutable

- Allows duplicates

- Uses square brackets []

## Common Mistakes

- Confusing index with value.

- Using parentheses instead of brackets.

- Accessing an index that doesn't exist.

## Quick Revision Sheet

### my_list = [1, 2, 3]my_list.append(4)my_list.remove(2)my_list[0]

## Tuple

## Definition

A tuple is an ordered collection of items that cannot be modified after creation.

## Why It Is Used

Tuples are used when data should remain fixed and unchanged.

## Easy Example

### colors = ("red", "green", "blue")

## How It Works

Access elements using indexing.

### colors = ("red", "green", "blue")print(colors[1])

### Output:

### green

### Trying to modify:

### colors[0] = "black"

Produces an error.

## Important Interview Questions

- What is a tuple?

- Difference between list and tuple?

- Are tuples mutable?

## Short Interview Answer

A tuple is an ordered and immutable collection. Once created, its values cannot be changed.

## Important Notes

- Ordered

- Immutable

- Allows duplicates

- Uses parentheses ()

## Common Mistakes

- Trying to modify tuple elements.

- Confusing tuples with lists.

## Quick Revision Sheet

### my_tuple = (1, 2, 3)my_tuple[0]

## Set

## Definition

A set is an unordered collection of unique values.

## Why It Is Used

Sets are useful for removing duplicates and performing mathematical set operations.

## Easy Example

```py
numbers = {1, 2, 3, 4}
```

## How It Works

Duplicate values are automatically removed.

```py
nums = {1, 1, 2, 2, 3}print(nums)
```

### Output:

```py
{1, 2, 3}
```

### Adding an item:

### nums.add(4)

### Removing an item:

### nums.remove(2)

## Important Interview Questions

- What is a set?

- Why are sets useful?

- Do sets allow duplicates?

## Short Interview Answer

A set is an unordered collection that stores only unique values. Duplicate values are automatically removed.

## Important Notes

- Unordered

- Mutable

- No duplicates

- Uses curly braces {}

## Common Mistakes

- Expecting elements to stay in order.

- Trying to access elements using indexes.

## Quick Revision Sheet

```py
my_set = {1, 2, 3}my_set.add(4)my_set.remove(2)
```

## Dictionary

## Definition

A dictionary stores data as key-value pairs.

## Why It Is Used

Used when data has a relationship between a key and a value.

## Easy Example

```py
student = { "name": "Kamraan", "age": 24}
```

## How It Works

Access values using keys.

```py
student = { "name": "Kamraan", "age": 24}print(student["name"])
```

### Output:

### Kamraan

### Adding a value:

### student["city"] = "Delhi"

### Updating a value:

### student["age"] = 25

## Important Interview Questions

- What is a dictionary?

- What are keys and values?

- Can dictionary keys be duplicated?

## Short Interview Answer

A dictionary stores data in key-value pairs. Keys must be unique and are used to access values.

## Important Notes

- Key-value pairs

- Mutable

- Keys must be unique

- Uses curly braces {}

## Common Mistakes

- Using duplicate keys.

- Forgetting to use keys while accessing data.

## Quick Revision Sheet

```py
student = { "name": "Ali", "age": 24}student["name"]
```

## Difference Between List, Tuple, Set, and Dictionary

## Frequently Asked Interview Questions

## Q1. Difference between List and Tuple?

### Answer

## Q2. Why use Tuple instead of List?

### Answer

Use tuples when data should not change after creation. They are faster and safer.

## Q3. Why are Sets faster for searching?

### Answer

Sets use hashing, which allows very fast lookup operations.

## Q4. What happens if duplicate values are added to a Set?

### Answer

Duplicates are automatically removed.

### Example:

```py
{1, 1, 2, 2, 3}
```

### Output:

```py
{1, 2, 3}
```

## Q5. Can Dictionary Keys Be Duplicated?

### Answer

No.

If duplicate keys are used, the last value overwrites the previous one.

### Example:

```py
data = { "name": "Ali", "name": "Kamraan"}
```

### Output:

```py
{'name': 'Kamraan'}
```

## Chapter 1.2 Quick Revision Sheet

## List

### []

- Ordered

- Mutable

- Duplicates Allowed

## Tuple

### ()

- Ordered

- Immutable

- Duplicates Allowed

## Set

```py
{}
```

- Unordered

- Mutable

- No Duplicates

## Dictionary

```py
{ key:value}
```

- Key-Value Pairs

- Mutable

- Unique Keys

## Must-Know Interview Answers

### Which Python data structure is immutable?

Tuple.

### Which Python data structure removes duplicates?

Set.

### Which data structure stores key-value pairs?

Dictionary.

### Which data structure is most commonly used?

List.

### Can a set be indexed?

No.

### Can dictionary keys be duplicated?

No.

## Mini Interview Cheat Sheet

List → Ordered + MutableTuple → Ordered + ImmutableSet → Unordered + Unique ValuesDictionary → Key-Value Pairs

Next Chapter: **Chapter 1.3 – Functions (Functions, Arguments, Return Statements, Scope, *args, kwargs).

