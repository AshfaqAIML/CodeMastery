---
lesson_id: PYTHON-ENGINEERING-CH01-L03
title: "Variables & Python Memory Model"
chapter_id: PYTHON-ENGINEERING-CH01
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 3
tags: "python-mastery"
original_slug: "chapter-3-variables-python-memory-model"
---

**Summary.** In Python, variables do not directly store values. Instead, a variable holds a reference to an object stored in memory. This is different from many lower-level programming languages where variables represent fixed memory locations.
**Prerequisites.** None recorded.

---

# Variables & Python Memory Model

## Concept Explanation

In Python, variables do not directly store values. Instead, a variable holds a reference to an object stored in memory. This is different from many lower-level programming languages where variables represent fixed memory locations.

Python uses an object-based memory model, meaning everything in Python is treated as an object, including numbers, strings, lists, and functions.

### Example:

### x = 10

### This statement does two things internally:

- Creates an integer object 10 in memory

- Makes variable x reference that object

### Memory representation:

### x ─────► 10

This design allows Python to manage memory automatically and makes the language flexible and dynamic.

## Real-World Analogy

Think of variables as labels attached to boxes in a warehouse.

The box contains the actual object, and the label helps locate it.

### Example:

### Label: xBox: 10

### If another label points to the same box:

### y = x

### Memory model:

### x ─────► 10y ─────► 10

Both labels point to the same object.

## Variable Assignment in Python

When assigning values, Python does not copy objects automatically. Instead, it creates references to existing objects.

### Example:

### a = 5b = a

### Memory model:

### a ─────► 5b ─────► 5

Both variables refer to the same integer object.

## Identity vs Equality

Python distinguishes between object identity and object equality.

### Equality (==)

Checks whether two values are equal.

### a = 10b = 10a == b

### Output:

### True

### Identity (is)

Checks whether two variables reference the same object in memory.

### a is b

### Output:

### True

Because both variables refer to the same object.

## Mutable vs Immutable Objects

Python objects are categorized as mutable or immutable.

### Immutable Objects

Immutable objects cannot be modified after creation.

### Examples:

### • integers

### • floats

### • strings

### • tuples

### Example:

### x = 10x = x + 1

Instead of modifying the object, Python creates a new object.

### Memory representation:

### x ───► 10After updatex ───► 11

### Mutable Objects

Mutable objects can be modified in place.

### Examples:

### • lists

### • dictionaries

### • sets

### Example:

### numbers = [1,2,3]numbers.append(4)

### Memory representation:

### numbers ─────► [1,2,3]After appendnumbers ─────► [1,2,3,4]

The object itself changes.

## Shared References Problem

Mutable objects can create unexpected behavior when multiple variables reference the same object.

### Example:

### a = [1,2,3]b = ab.append(4)

### Memory model:

### a ───► [1,2,3,4]b ───► [1,2,3,4]

Both variables change because they reference the same list.

## Copying Objects

To avoid shared reference problems, objects can be copied.

### Shallow Copy

Copies the outer object but not nested objects.

```py
import copyb = copy.copy(a)
```

### Deep Copy

Copies the object and all nested objects.

```py
import copyb = copy.deepcopy(a)
```

This ensures the new object is completely independent.

## Reference Counting

Python tracks how many references point to an object.

### Example:

### x = 10y = xz = x

### Memory model:

### (reference count = 3)x ─┐y ─┤z ─┘

### If references are removed:

### del x

Reference count decreases.

When reference count becomes zero, the object is removed from memory.

## Garbage Collection

Reference counting cannot detect circular references.

### Example:

### a = []b = []a.append(b)b.append(a)

### Memory representation:

### a → bb → a

Even if a and b are no longer used, they reference each other.

Python solves this using a garbage collector that periodically removes unreachable objects.

## Variable Scope and Lifetime

A variable exists only within its scope.

### Example:

```py
def func(): x = 10
```

Here x exists only inside the function.

When the function finishes, the variable is destroyed and memory may be freed.

## Python Object Model

Everything in Python is an object.

### Examples:

### type(10)type("hello")type([1,2,3])

### Output:

```html
<class 'int'><class 'str'><class 'list'>
```

### Each object contains:

### • type information

### • value

### • reference count

This design makes Python highly flexible.

## Common Mistakes

### Mistake 1 – Confusing copying with referencing

### Example mistake:

### b = a

This creates a reference, not a copy.

### Mistake 2 – Using mutable default arguments

### Example problem:

```py
def add_item(item, my_list=[]): my_list.append(item) return my_list
```

This can cause unexpected behavior because the list persists across function calls.

### Mistake 3 – Confusing is and ==

### Use:

### == → compare valuesis → compare memory identity

## Interview Questions

- What is the Python memory model?

- What is the difference between mutable and immutable objects?

- What is reference counting?

- What is the difference between is and ==?

- What is shallow copy vs deep copy?

## Practice Questions

- Demonstrate shared references using lists.

- Create a shallow copy of a list.

- Create a deep copy of a nested list.

- Show an example of mutable vs immutable objects.

- Use id() to check object identity.

## Mini Exercise

### Run the following program:

### a = [1,2,3]b = aprint(id(a))print(id(b))

### Output shows:

### Both IDs are identical

This confirms both variables reference the same object in memory.

## Key Takeaways

### In Python:

### • Variables store references to objects

### • Objects can be mutable or immutable

### • Python uses reference counting and garbage collection for memory management

### • Multiple variables can reference the same object

Understanding the Python memory model helps developers avoid subtle bugs and write efficient and predictable programs.

### Summary

In Python, variables do not store actual values directly. Instead, a variable stores a reference to an object in memory. When a value is assigned to a variable, Python creates an object in memory and the variable simply points to that object.

### Example:

### x = 10

### Memory representation:

### x ───► 10

### If another variable is assigned the same value:

### y = x

### Both variables reference the same object:

### x ───► 10y ───► 10

Python objects are divided into mutable and immutable types.

Immutable objects cannot be changed after creation. Examples include integers, floats, strings, and tuples. When their value changes, Python creates a new object in memory instead of modifying the existing one.

Mutable objects can be modified after creation. Examples include lists, dictionaries, and sets. When these objects are changed, the modification happens in the same memory location.

Because variables store references, multiple variables can point to the same mutable object. Modifying the object through one variable will affect all variables referencing it.

Python manages memory automatically using reference counting. Each object keeps track of how many variables reference it. When the reference count becomes zero, the object is removed from memory.

However, some objects can reference each other in circular structures. To handle these cases, Python uses a garbage collector that detects and removes unreachable objects.

Python also distinguishes between value comparison and identity comparison. The operator == checks whether two values are equal, while the operator is checks whether two variables refer to the same object in memory.

Understanding the Python memory model helps developers avoid common bugs related to shared references, copying objects, and mutable data structures. It also provides insight into how Python manages memory efficiently while maintaining flexibility and dynamic behavior.

