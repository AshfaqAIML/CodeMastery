---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L01
title: "Python Fundamentals"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-1-python-fundamentals"
---

**Summary.** A variable is a name used to store data in memory.
**Prerequisites.** None recorded.

---

# Python Fundamentals

## Variable

## Definition

A variable is a name used to store data in memory.

Think of it as a labeled box that stores a value.

## Why It Is Used

Variables help us store information and use it later in a program.

## Easy Example

### name = "Kamraan"age = 24

### Here:

- name stores a string

- age stores a number

## How It Works

- Create a variable name.

- Assign a value using =.

- Use the variable whenever needed.

### x = 10print(x)

### Output:

### 10

## Important Interview Questions

- What is a variable?

- How do you create a variable in Python?

- Does Python require data type declaration?

## Short Interview Answer

A variable is a container used to store data. Python automatically identifies the data type, so explicit declaration is not required.

## Important Notes

- Variable names are case-sensitive.

- Must start with a letter or underscore.

- Cannot start with a number.

## Common Mistakes

- Starting variable names with numbers.

- Using Python keywords as variable names.

- Confusing uppercase and lowercase names.

## Quick Revision Sheet

- Variable stores data.

- Use = for assignment.

- Python uses dynamic typing.

## Data Types

## Definition

A data type tells Python what kind of value is being stored.

## Why It Is Used

Different types of data need different operations.

## Easy Example

### age = 24 # Integerprice = 99.99 # Floatname = "Ali" # Stringis_passed = True # Boolean

## How It Works

Python automatically detects the data type.

### x = 5print(type(x))

### Output:

```html
<class 'int'>
```

## Important Interview Questions

- What are Python data types?

- Difference between int and float?

- What is Boolean data type?

## Short Interview Answer

Data types define the type of value stored in a variable. Common types are int, float, string, and boolean.

## Important Notes

- int → whole numbers

- float → decimal numbers

- str → text

- bool → True or False

## Common Mistakes

- Mixing strings and integers.

- Forgetting quotation marks around strings.

## Quick Revision Sheet

- int = 10

- float = 10.5

- str = "Hello"

- bool = True

## Type Casting

## Definition

Type casting means converting one data type into another.

## Why It Is Used

Sometimes data needs to be changed before performing operations.

## Easy Example

### age = "24"age = int(age)

## How It Works

Python provides conversion functions.

### int()float()str()bool()

### Example:

### x = "10"y = int(x)print(y + 5)

### Output:

### 15

## Important Interview Questions

- What is type casting?

- How do you convert string to integer?

- Difference between implicit and explicit conversion?

## Short Interview Answer

Type casting converts data from one type to another using functions like int(), float(), and str().

## Important Notes

- int("5") → 5

- float("5.5") → 5.5

- str(5) → "5"

## Common Mistakes

- Converting invalid strings to integers.

- Forgetting type conversion before calculations.

## Quick Revision Sheet

### int()float()str()bool()

## Operators

## Definition

Operators are symbols used to perform operations on values.

## Why It Is Used

They help perform calculations and comparisons.

## Easy Example

### a = 10b = 5print(a + b)

### Output:

### 15

## How It Works

Python evaluates expressions using operators.

### Arithmetic Operators

```py
+-*////%**
```

### Example:

### + 510 - 510 * 510 / 5

### Comparison Operators

```py
==!=><>=<=
```

### Logical Operators

### andornot

## Important Interview Questions

- Difference between = and ==?

- What is modulus operator?

- What are logical operators?

## Short Interview Answer

Operators are used to perform arithmetic, comparison, and logical operations.

## Important Notes

- = → assignment

- == → comparison

- % → remainder

## Common Mistakes

- Using = instead of ==.

- Forgetting operator precedence.

## Quick Revision Sheet

### + - * /== != > <and or not

## Input and Output

## Definition

Input allows users to enter data.

Output displays information on the screen.

## Why It Is Used

Programs interact with users through input and output.

## Easy Example

### name = input("Enter name: ")print(name)

## How It Works

### Taking Input

### input()

### Displaying Output

```py
print()
```

### Example:

### age = int(input("Enter age: "))print(age)

## Important Interview Questions

- What does input() return?

- What is print() used for?

- Why use int(input())?

## Short Interview Answer

input() takes user input as a string. print() displays output on the screen.

## Important Notes

- input() returns string by default.

- Use int() when numeric input is required.

## Common Mistakes

- Forgetting type conversion.

- Assuming input() returns an integer.

## Quick Revision Sheet

### input()print()int(input())

## Comments

## Definition

Comments are notes written inside code for explanation.

Python ignores comments during execution.

## Why It Is Used

Comments make code easier to understand.

## Easy Example

### # Calculate ageage = 24

## How It Works

### Single-Line Comment

### # This is a comment

### Multi-Line Comment

### """This is amulti-line comment"""

## Important Interview Questions

- Why are comments used?

- How do you write comments in Python?

- Are comments executed?

## Short Interview Answer

Comments are used to explain code. Python ignores comments during execution.

## Important Notes

- Improve readability.

- Useful for teamwork.

- Help during debugging.

## Common Mistakes

- Writing too many unnecessary comments.

- Using comments instead of clear variable names.

## Quick Revision Sheet

### # Single line"""Multi-line"""

## Chapter 1.1 Quick Revision Sheet

### Variable

### x = 10

Stores data.

### Data Types

### intfloatstrbool

### Type Casting

### int()float()str()bool()

### Operators

### +-*/==!=andornot

### Input Output

### input()print()

### Comments

### # comment

## Top Interview Questions from Chapter 1.1

- What is a variable?

- What are Python's basic data types?

- Difference between int and float?

- What is type casting?

- Difference between = and ==?

- What does input() return?

- What is the use of print()?

- What are logical operators?

- What are comments?

- Why is Python called dynamically typed?

### Model Answer for Question 10

Python is called dynamically typed because we do not need to declare the data type of a variable. Python automatically determines the type at runtime.

