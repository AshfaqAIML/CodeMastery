---
lesson_id: PYTHON-ENGINEERING-CH03-L02
title: "Dunder Methods (Magic Methods)"
chapter_id: PYTHON-ENGINEERING-CH03
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 2
tags: "python-mastery"
original_slug: "chapter-26-dunder-methods-magic-methods"
---

**Summary.** Dunder methods (short for Double UnderScore methods) are special methods in Python that start and end with double underscores.
**Prerequisites.** None recorded.

---

# Dunder Methods (Magic Methods)

## Concept Explanation

Dunder methods (short for Double UnderScore methods) are special methods in Python that start and end with double underscores.

### Example:

### __init____str____len____add__

These methods are also called magic methods because they allow Python classes to interact with built-in operations and operators.

Dunder methods enable objects to behave like built-in Python data types.

### For example, they allow objects to:

- be printed

- be added using +

- be compared

- be used in loops

- respond to len()

## Why Dunder Methods Exist

Python uses dunder methods to define how objects behave with built-in functions and operators.

### Example:

### When we write:

### len(my_list)

### Python internally calls:

### my_list.__len__()

So dunder methods define the behavior of objects.

## Common Dunder Methods

### Some commonly used magic methods include:

These methods allow custom objects to integrate smoothly with Python.

## __init__ – Object Constructor

### The most common dunder method is:

### __init__()

It initializes object attributes.

### Example:

```py
class Person: def __init__(self, name, age): self.name = name self.age = age
```

### Usage:

### p = Person("Ali", 22)

Here __init__ runs automatically when the object is created.

## __str__ – Human-Readable Output

__str__ defines how an object appears when printed.

### Example:

```py
class Person: def __init__(self, name): self.name = name def __str__(self): return f"Person: {self.name}"
```

### Usage:

### p = Person("Ali")print(p)

### Output:

### Person: Ali

Without __str__, Python prints a memory address.

## __repr__ – Developer Representation

__repr__ returns a string useful for debugging.

### Example:

```py
class Person: def __init__(self, name): self.name = name def __repr__(self): return f"Person('{self.name}')"
```

### Usage:

### p = Person("Ali")print(p)

__repr__ is meant for developers, while __str__ is for users.

## __len__ – Length of Object

__len__ allows objects to work with the len() function.

### Example:

```py
class Playlist: def __init__(self, songs): self.songs = songs def __len__(self): return len(self.songs)
```

### Usage:

### p = Playlist(["Song1", "Song2", "Song3"])print(len(p))

### Output:

### 3

## __add__ – Operator Overloading

__add__ allows objects to use the + operator.

### Example:

```py
class Number: def __init__(self, value): self.value = value def __add__(self, other): return Number(self.value + other.value)
```

### Usage:

### a = Number(5)b = Number(3)c = a + bprint(c.value)

### Output:

### 8

## Comparison Dunder Methods

Python supports comparison methods.

### Example:

```py
class Student: def __init__(self, marks): self.marks = marks def __lt__(self, other): return self.marks < other.marks
```

### Usage:

### s1 = Student(80)s2 = Student(90)print(s1 < s2)

### Output:

### True

## Iteration Dunder Methods

Some dunder methods support iteration.

These methods allow objects to be used in loops.

### Example:

### for item in my_object:

## Dunder Method Workflow

### Example:

```py
print(obj)
```

### Python internally calls:

### obj.__str__()

### Similarly:

### len(obj)

### calls:

### obj.__len__()

Operators also call dunder methods.

## Benefits of Dunder Methods

Dunder methods allow objects to behave like native Python objects.

### Advantages include:

### Cleaner Code

Objects integrate naturally with Python syntax.

### Operator Support

Custom objects can use operators like +, <, ==.

### Better Debugging

Readable object representations.

### Flexible Object Behavior

Objects can implement custom behaviors.

## Real-World Example — Shopping Cart

### Example class:

```py
class Cart: def __init__(self, items): self.items = items def __len__(self): return len(self.items) def __str__(self): return f"Cart with {len(self.items)} items"
```

### Usage:

### cart = Cart(["Laptop", "Mouse"])print(len(cart))print(cart)

### Output:

### 2Cart with 2 items

## Common Mistakes

### Forgetting return type

Dunder methods must return appropriate values.

### Example:

### __len__ → integer

### Misusing magic methods

They should follow Python’s expected behavior.

### Overloading too many operators

Too much operator overloading can make code confusing.

## Interview Traps

### Interviewers often ask:

- What are dunder methods?

- Why are they called magic methods?

- Difference between __str__ and __repr__

- What is operator overloading?

### Example question:

### What happens when we call len(object)?

### Answer:

Python internally calls object.__len__().

## Practice Questions

- What are dunder methods?

- Implement __str__ in a class.

- Create a class supporting len() using __len__.

- Implement operator overloading using __add__.

- Explain difference between __str__ and __repr__.

## Mini Project

### Vector Mathematics Class

Create a class representing a vector.

### Attributes:

### xy

### Add support for:

### vector additionstring representationcomparison

### Example:

### v1 + v2print(v1)

Using dunder methods makes the class behave like a mathematical object.

## Key Takeaways

Dunder methods define how Python objects behave with built-in functions and operators.

### Important examples include:

__init__ → constructor__str__ → string representation__len__ → length__add__ → addition__eq__ → comparison

These methods allow developers to create classes that integrate naturally with Python syntax and behavior, making programs more powerful and expressive.

## Summary

Dunder methods, short for double underscore methods, are special methods in Python that begin and end with double underscores, such as __init__, __str__, and __len__. These methods are also called magic methods because they allow objects to interact with Python’s built-in functions and operators.

Dunder methods define how objects behave when certain operations are performed. For example, when the len() function is used on an object, Python internally calls the object's __len__() method. Similarly, when the + operator is used with objects, Python calls the __add__() method.

The most commonly used dunder method is __init__(), which acts as a constructor and initializes object attributes when a new object is created. Other important methods include __str__(), which defines the human-readable string representation of an object, and __repr__(), which provides a more detailed representation useful for debugging.

Dunder methods also allow operator overloading, meaning that operators such as +, ==, or < can be customized to work with user-defined objects. This allows custom classes to behave like built-in data types.

These methods make Python classes more powerful and flexible by allowing objects to integrate naturally with Python’s syntax and built-in features. They are widely used in frameworks, libraries, and advanced Python programming to create objects that behave like standard Python data structures.

Understanding dunder methods is important because they control how objects interact with Python operations, enabling developers to design cleaner, more intuitive, and more expressive code.

