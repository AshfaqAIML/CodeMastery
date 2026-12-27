---
lesson_id: PYTHON-ENGINEERING-CH01-L04
title: "Deep Dive into Data Types"
chapter_id: PYTHON-ENGINEERING-CH01
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 4
tags: "python-mastery"
original_slug: "chapter-4-deep-dive-into-data-types"
---

**Summary.** Data types define what kind of data a variable can store and what operations can be performed on it. Python includes several built-in data types designed for different purposes such as storing numbers, text, collections of values, and logical states.
**Prerequisites.** None recorded.

---

# Deep Dive into Data Types

## Concept Explanation

Data types define what kind of data a variable can store and what operations can be performed on it. Python includes several built-in data types designed for different purposes such as storing numbers, text, collections of values, and logical states.

Unlike many languages, Python is dynamically typed, meaning variables do not need explicit type declarations. The interpreter determines the data type automatically during execution.

### Example:

### x = 10 # integername = "Ali" # string

### Python internally stores each value as an object, and every object contains:

### • the value

### • the type information

### • memory references

This object-based system allows Python to handle data flexibly.

## Real-World Analogy

Imagine a warehouse where different types of containers store different items.

### For example:

Number box → stores numbersText box → stores wordsList box → stores multiple itemsDictionary → stores labeled items

Similarly, Python uses different data types to store different forms of data.

## Numeric Data Types

Python supports three main numeric types.

### Integer (int)

Integers represent whole numbers.

### Example:

### x = 10y = -5

### Memory representation:

### x ───► 10

Python integers can grow extremely large because Python automatically allocates additional memory when needed.

### Floating-Point Numbers (float)

Floats represent decimal numbers.

### Example:

### price = 19.99temperature = -2.5

Floats are stored internally using binary floating-point representation, which can sometimes cause precision issues.

### Example:

### + 0.2

### Result:

### 0.30000000000000004

### Complex Numbers

Python also supports complex numbers.

### Example:

### z = 3 + 4j

### Here:

### real part = 3imaginary part = 4j

Complex numbers are mainly used in scientific and engineering applications.

## Boolean Type

The Boolean type represents True or False values.

### Example:

### is_active = True

Booleans are often used in conditional logic.

### Example:

### age = 18age >= 18

### Output:

### True

### Internally, Python treats:

### True = 1False = 0

## String Data Type

Strings store text data.

### Example:

### name = "Python"

Strings are sequences of characters.

### Memory model:

### "P" "y" "t" "h" "o" "n" 0 1 2 3 4 5

### Access characters using indexing:

### name[0]

### Result:

### P

Strings are immutable, meaning they cannot be modified after creation.

### Example:

### name[0] = "J"

This produces an error because strings cannot be changed directly.

## List Data Type

Lists store multiple items in order.

### Example:

### numbers = [10,20,30]

### Memory structure:

### numbers ───► [10,20,30]

Lists are mutable, meaning elements can be added, removed, or modified.

### Example:

### numbers.append(40)

### Result:

### [10,20,30,40]

Lists can also contain mixed data types.

### Example:

### data = [10, "Python", True]

## Tuple Data Type

Tuples are similar to lists but immutable.

### Example:

### coordinates = (10,20)

Once created, tuples cannot be modified.

### Attempting modification causes an error:

### coordinates[0] = 5

Tuples are often used when data should remain constant.

## Set Data Type

Sets store unique unordered elements.

### Example:

```py
numbers = {1,2,3,3,4}
```

### Result:

```py
{1,2,3,4}
```

Duplicate values are automatically removed.

### Sets are commonly used for:

### • removing duplicates

### • performing mathematical set operations

### Example:

```py
A = {1,2,3}B = {3,4,5}A.union(B)
```

### Result:

```py
{1,2,3,4,5}
```

## Dictionary Data Type

Dictionaries store data using key-value pairs.

### Example:

```py
student = { "name": "Ali", "age": 22}
```

### Memory representation:

### "name" → "Ali""age" → 22

### Access value:

### student["name"]

### Result:

### Ali

Dictionaries use hash tables internally, which makes lookups extremely fast.

## Type Conversion

Python allows conversion between data types.

### Example:

### int("10")

### Result:

### 10

### Example:

### float(5)

### Result:

### 5.0

### Common conversions include:

### • int()

### • float()

### • str()

### • list()

### • tuple()

## Checking Data Types

Use the type() function to check the type of an object.

### Example:

### type(10)

### Output:

```html
<class 'int'>
```

### Example:

### type("Python")

### Output:

```html
<class 'str'>
```

## Mutable vs Immutable Data Types

### Mutable types:

### listdictionaryset

### Immutable types:

### intfloatstringtuplebool

Mutable objects can change after creation, while immutable objects cannot.

This distinction is important for understanding memory behavior and performance.

## Common Mistakes

### Confusing lists and tuples

Lists are mutable, tuples are not.

### Expecting sets to maintain order

Sets are unordered collections.

### Forgetting dictionary keys must be immutable

### Example invalid key:

```py
{[1,2]: "value"}
```

Lists cannot be dictionary keys.

## Interview Questions

- What are Python’s built-in data types?

- What is the difference between lists and tuples?

- Why are dictionary lookups fast?

- What is the difference between mutable and immutable objects?

- What is type conversion?

## Practice Questions

- Create variables of different data types.

- Convert a string to an integer.

- Add elements to a list.

- Remove duplicates using a set.

- Access dictionary values using keys.

## Mini Exercise

Create a simple student record.

### Example:

```py
student = { "name": "Sara", "age": 21, "marks": [85,90,88]}print(student["name"])print(student["marks"][1])
```

This exercise demonstrates how multiple data types can work together.

## Key Takeaways

Python provides multiple built-in data types designed for different types of data.

### Important types include:

### NumbersStringsListsTuplesSetsDictionariesBooleans

Understanding these data types and their properties is essential for writing efficient Python programs and forms the basis for advanced topics such as algorithms, data analysis, and backend development.

### Summary

Data types define the kind of data a variable can store and the operations that can be performed on it. Python automatically determines the data type of a variable during execution, which is known as dynamic typing.

### Example:

### x = 10name = "Python"

Here, x is an integer and name is a string.

Python treats everything as an object, meaning every value stored in memory has a type, value, and reference.

## Numeric Data Types

Python supports several numeric types.

Integer (int) represents whole numbers.

### x = 10

Float (float) represents decimal numbers.

### price = 19.99

Complex numbers contain real and imaginary parts.

### z = 3 + 4j

## Boolean Type

Boolean values represent True or False and are commonly used in conditional statements.

### is_active = True

### Internally:

### True = 1False = 0

## String Type

Strings store text data and are sequences of characters.

### name = "Python"

Strings are immutable, meaning their contents cannot be changed after creation.

### Characters can be accessed using indexing:

### name[0]

## List Type

Lists store multiple ordered items.

### numbers = [10, 20, 30]

Lists are mutable, meaning elements can be added, removed, or modified.

### Example:

### numbers.append(40)

## Tuple Type

Tuples are similar to lists but immutable.

### coordinates = (10, 20)

Once created, tuple elements cannot be changed.

## Set Type

Sets store unique unordered elements.

```py
numbers = {1,2,3,3,4}
```

### Result:

```py
{1,2,3,4}
```

Sets automatically remove duplicates and are useful for mathematical set operations.

## Dictionary Type

Dictionaries store data as key-value pairs.

```py
student = { "name": "Ali", "age": 22}
```

### Values are accessed using keys:

### student["name"]

Dictionaries use hash tables internally, which makes data lookup very fast.

## Type Conversion

### Python allows conversion between data types using functions such as:

### int()float()str()list()tuple()

### Example:

### int("10")

## Mutable vs Immutable Data Types

### Mutable types can be modified after creation:

### listdictionaryset

### Immutable types cannot be modified:

### intfloatstringtuplebool

## Key Idea

### Understanding Python data types is essential because they determine:

### • how data is stored in memory

### • how operations behave

### • performance of programs

These built-in data structures form the foundation for algorithms, data analysis, and backend development in Python.

