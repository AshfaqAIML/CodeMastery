---
lesson_id: ADVANCED-PYTHON-CH01-L01
title: "Part 1: PREREQUISITE CHECK"
chapter_id: ADVANCED-PYTHON-CH01
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 1
original_slug: "part-1-prerequisite-check"
---

**Prerequisites.** None recorded.

---


Before we answer **“What is a function?”**, we need to make sure the basic Python building blocks are clear.

Why?

Because functions, classes, objects, and OOP are built on top of these fundamentals.

If these are weak, OOP will feel confusing.
If these are strong, OOP will feel natural.

---

# The Big Idea Before We Start

In Python, a program is made of:
```text
Data + Instructions
```
For example:

```python
name = "Kamraan"
print(name)
``
Here:

```text
Data:        "Kamraan"
Instruction: print(name)
```
Later, you will learn:

```text
Functions   = reusable instructions
Classes     = blueprints that combine data + instructions
Objects     = actual things created from those blueprints
OOP         = organizing programs using objects
```

So before functions and OOP, we need to understand Python’s basic data and instructions.

---

# 1. Variables

## Concept

A **variable** is a name that refers to a value stored in memory.

In simple English:

> A variable is like a label attached to a value.

Example:

```python
age = 22
```

Here:

```text
age is a variable.
22 is the value.
age refers to 22.
```

Visual idea:

```text
age  ───►  22
```

Another example:

```python
name = "Kamraan"
```

Visual idea:

```text
name  ───►  "Kamraan"
```

## Tiny Example

```python
name = "Kamraan"
age = 22

print(name)
print(age)
```
Output:

```text
Kamraan
22
```

## Why Variables Matter for Functions and OOP

Functions use variables to receive data:

```python
def greet(name):
    print("Hello", name)
```

Here, `name` is a variable inside the function.

Classes and objects also use variables to store data:

```python
student.name = "Kamraan"
```

Here, `name` is an attribute, which is basically a variable attached to an object.

## Common Beginner Mistake

```python
age = 22
Age = 25
```

Python treats `age` and `Age` as different variables.

Python is case-sensitive.

---

# 2. Data Types

## Concept

Every value in Python has a **type**.

The type tells Python what kind of value it is.

Examples:

```python
age = 22
price = 99.99
name = "Kamraan"
is_student = True
```

Types:

```text
22          is an integer
99.99       is a float
"Kamraan"   is a string
True        is a boolean
```

## Tiny Example

```python
age = 22
price = 99.99
name = "Kamraan"
is_student = True

print(type(age))
print(type(price))
print(type(name))
print(type(is_student))
```

Output:

```text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
```

## Why Data Types Matter

Functions often receive data of different types.

Example:

```python
def add(a, b):
    return a + b
```

If you call:

```python
add(2, 3)
```

Result:

```text
5
```

But if you call:

```python
add("2", "3")
```

Result:

```text
"23"
```

Why?

Because `"2"` and `"3"` are strings, so Python joins them instead of adding numbers.

This is important for understanding:

```text
function arguments
object attributes
validation
errors
polymorphism
```

---

# 3. Strings

## Concept

A **string** is text.

Strings are written inside quotes.

```python
name = "Kamraan"
```

You can use double quotes or single quotes:

```python
name = "Kamraan"
city = 'Lahore'
```

## Tiny Example

```python
name = "Kamraan"

print(name)
print(name.upper())
print(len(name))
```

Output:

```text
Kamraan
KAMRAAN
7
```

## Explanation

```python
name.upper()
```

This calls a **method** on the string.

A method is a behavior attached to an object.

You do not need to fully understand methods yet, but notice this:

```text
Strings already have behavior.
```

This is an early glimpse of OOP.

## Why Strings Matter

Almost every real program uses strings:

```text
names
emails
messages
commands
file paths
API responses
database records
```

Functions often receive strings:

```python
def greet(name):
    print("Hello", name)
```

Objects often store strings:

```python
student.name = "Kamraan"
```

---

# 4. Numbers

## Concept

Python has two main number types:

```text
int    whole numbers
float  decimal numbers
```

Examples:

```python
age = 22
price = 19.99
```

## Tiny Example

```python
a = 10
b = 3

print(a + b)
print(a - b)
print(a * b)
print(a / b)
```

Output:

```text
13
7
30
3.3333333333333335
```

## Why Numbers Matter

Functions often calculate things:

```python
def add(a, b):
    return a + b
```

Classes often calculate things too:

```python
class BankAccount:
    def deposit(self, amount):
        self.balance = self.balance + amount
```

Here, `amount` and `balance` are numbers.

If you do not understand numbers, you will struggle with:

```text
calculations
totals
averages
prices
salaries
marks
balances
```

---

# 5. Boolean Values

## Concept

A **boolean** has only two possible values:

```python
True
False
```

Booleans represent yes/no decisions.

```text
True  = yes
False = no
```

## Tiny Example

```python
is_student = True
has_license = False

print(is_student)
print(has_license)
```

Output:

```text
True
False
```

## Why Booleans Matter

Booleans control program decisions.

Example:

```python
age = 20

if age >= 18:
    print("Adult")
else:
    print("Not adult")
```

Output:

```text
Adult
```

Functions often return booleans:

```python
def is_passing(marks):
    return marks >= 50
```

Objects often use booleans:

```python
account.is_active = True
```

---

# 6. Lists

## Concept

A **list** is an ordered collection of items.

Lists can store multiple values in one variable.

```python
marks = [80, 90, 70]
```

Visual idea:

```text
marks = [80, 90, 70]

Index:   0   1   2
Value:  80  90  70
```

## Tiny Example

```python
marks = [80, 90, 70]

print(marks)
print(marks[0])
print(marks[1])

marks.append(60)

print(marks)
```

Output:

```text
[80, 90, 70]
80
90
[80, 90, 70, 60]
```

## Explanation

```python
marks[0]
```

This gets the first item.

Python indexing starts at 0.

```text
marks[0] = first item
marks[1] = second item
marks[2] = third item
```

```python
marks.append(60)
```

This adds `60` to the end of the list.

## Why Lists Matter

Lists are used everywhere.

Example:

```python
students = ["Ali", "Sara", "Kamraan"]
```

Functions often accept lists:

```python
def calculate_total(numbers):
    total = 0

    for number in numbers:
        total = total + number

    return total
```

Objects often store lists:

```python
student.marks = [80, 90, 70]
```

Lists are also **mutable**, meaning they can be changed.

This becomes very important when learning:

```text
references
copies
objects in memory
state modification
```

---

# 7. Tuples

## Concept

A **tuple** is similar to a list, but it cannot be changed after creation.

```python
point = (3, 4)
```

Lists use square brackets:

```python
[1, 2, 3]
```

Tuples use parentheses:

```python
(1, 2, 3)
```

## Tiny Example

```python
point = (3, 4)

print(point)
print(point[0])
print(point[1])
```

Output:

```text
(3, 4)
3
4
```

## Why Tuples Matter

Tuples are useful when you want fixed data.

Example:

```python
days = ("Monday", "Tuesday", "Wednesday")
```

Functions can return multiple values using tuples:

```python
def get_name_and_age():
    return "Kamraan", 22
```

Then:

```python
name, age = get_name_and_age()
```

This is extremely common in Python.

## List vs Tuple

```text
List   -> can change       -> [1, 2, 3]
Tuple  -> cannot change    -> (1, 2, 3)
```

---

# 8. Sets

## Concept

A **set** is an unordered collection of unique items.

Sets automatically avoid duplicates.

```python
numbers = {1, 2, 3}
```

## Tiny Example

```python
numbers = {1, 2, 2, 3, 3, 3}

print(numbers)
```

Output:

```text
{1, 2, 3}
```

The duplicates are removed.

## Why Sets Matter

Sets are useful for:

```text
removing duplicates
checking membership quickly
avoiding repeated data
```

Example:

```python
cities = ["Lahore", "Karachi", "Lahore"]
unique_cities = set(cities)

print(unique_cities)
```

Output:

```text
{'Lahore', 'Karachi'}
```

In real applications, sets are useful when you care about:

```text
unique users
unique IDs
unique tags
unique permissions
```

---

# 9. Dictionaries

## Concept

A **dictionary** stores data as key-value pairs.

```python
student = {
    "name": "Kamraan",
    "age": 22
}
```

Visual idea:

```text
Key        Value
"name"  -> "Kamraan"
"age"   -> 22
```

## Tiny Example

```python
student = {
    "name": "Kamraan",
    "age": 22
}

print(student["name"])
print(student["age"])

student["city"] = "Lahore"

print(student)
```

Output:

```text
Kamraan
22
{'name': 'Kamraan', 'age': 22, 'city': 'Lahore'}
```

## Why Dictionaries Matter

Dictionaries are extremely important.

They are used to represent structured data.

Example:

```python
student = {
    "name": "Kamraan",
    "age": 22,
    "marks": [80, 90, 70]
}
```

Functions often accept dictionaries:

```python
def show_student(student):
    print(student["name"])
```

Later, keyword arguments are based on this idea:

```python
def create_student(name, age):
    ...
```

Calling with keyword arguments:

```python
create_student(name="Kamraan", age=22)
```

Also, object attributes behave somewhat like key-value data:

```python
student.name = "Kamraan"
student.age = 22
```

So dictionaries are a bridge toward object thinking.

---

# 10. `if / elif / else`

## Concept

`if` statements allow your program to make decisions.

```python
if condition:
    do something
```

## Tiny Example

```python
age = 20

if age >= 18:
    print("Adult")
elif age >= 13:
    print("Teenager")
else:
    print("Child")
```

Output:

```text
Adult
```

## Explanation

Python checks conditions from top to bottom.

```text
Step 1: Is age >= 18?
        Yes, because age is 20.
        So print("Adult").
        Stop checking.
```

## Why `if` Matters

Functions often make decisions:

```python
def check_result(marks):
    if marks >= 50:
        return "Pass"
    else:
        return "Fail"
```

Objects also make decisions:

```python
class BankAccount:
    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough balance")
```

Without `if`, your programs cannot respond to different situations.

---

# 11. `for` Loops

## Concept

A `for` loop repeats an action over a sequence.

The sequence can be:

```text
a list
a string
a tuple
a set
a dictionary
a range of numbers
```

## Tiny Example

```python
marks = [80, 90, 70]

for mark in marks:
    print(mark)
```

Output:

```text
80
90
70
```

## Explanation

```python
for mark in marks:
```

This means:

```text
Take each item from marks one by one.
For each item, put it into the variable mark.
Then run the indented block.
```

Execution:

```text
mark = 80
print(mark)

mark = 90
print(mark)

mark = 70
print(mark)
```

## Why `for` Loops Matter

Functions often process collections:

```python
def calculate_total(numbers):
    total = 0

    for number in numbers:
        total = total + number

    return total
```

OOP often has lists of objects:

```python
students = [student1, student2, student3]

for student in students:
    student.show_details()
```

This is extremely common.

---

# 12. `while` Loops

## Concept

A `while` loop repeats as long as a condition is true.

```python
while condition:
    do something
```

## Tiny Example

```python
count = 0

while count < 3:
    print(count)
    count = count + 1
```

Output:

```text
0
1
2
```

## Explanation

```text
count = 0
Is count < 3? Yes.
Print 0.
count becomes 1.

Is count < 3? Yes.
Print 1.
count becomes 2.

Is count < 3? Yes.
Print 2.
count becomes 3.

Is count < 3? No.
Loop stops.
```

## Why `while` Loops Matter

`while` loops are useful when you do not know exactly how many times to repeat.

Examples:

```text
Keep asking until user enters valid input.
Keep running until game is over.
Keep processing until queue is empty.
```

Example:

```python
password = ""

while password != "1234":
    password = input("Enter password: ")
```

This keeps asking until the password is correct.

## Common Beginner Mistake

```python
count = 0

while count < 3:
    print(count)
```

This loop never ends because `count` is never increased.

Correct version:

```python
count = 0

while count < 3:
    print(count)
    count = count + 1
```

---

# 13. Basic Input and Output

## Concept

Programs often need to:

```text
show output
take input
```

Python uses:

```python
print()
input()
```

## Tiny Example

```python
name = input("Enter your name: ")
print("Hello", name)
```

If user enters:

```text
Kamraan
```

Output:

```text
Hello Kamraan
```

## Important Detail

`input()` always returns a string.

Example:

```python
age = input("Enter age: ")
```

If user enters:

```text
22
```

Then:

```python
age
```

is the string:

```python
"22"
```

Not the number:

```python
22
```

If you need a number, convert it:

```python
age = int(input("Enter age: "))
```

## Why Input/Output Matters

Most real applications interact with users.

Function-based applications often use menus:

```python
print("1. Add student")
print("2. View students")
choice = input("Enter choice: ")
```

OOP applications also need input/output, but the logic is organized inside classes and methods.

---

# 14. Basic Error Messages

## Concept

When Python cannot do what you asked, it produces an error.

Example:

```python
print(10 / 0)
```

Error:

```text
ZeroDivisionError: division by zero
```

Another example:

```python
number = int("hello")
```

Error:

```text
ValueError: invalid literal for int() with base 10: 'hello'
```

## Why Errors Matter

Errors are not just annoyances.

They tell you:

```text
what went wrong
where it went wrong
what type of problem happened
```

Common errors:

```text
SyntaxError    invalid Python code
NameError      variable or function name not found
TypeError      wrong type or operation
ValueError     wrong value
IndexError     invalid list index
KeyError       invalid dictionary key
AttributeError invalid attribute or method
```

## Tiny Example

```python
print(student_name)
```

If `student_name` was never created:

```text
NameError: name 'student_name' is not defined
```

## Why Errors Matter for Functions and OOP

Functions often validate input:

```python
def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
```

Classes often define custom errors:

```python
class InsufficientBalanceError(Exception):
    pass
```

Later, you will build bank account systems where errors are very important.

---

# 15. Importing Modules

## Concept

A **module** is a file containing Python code.

You can import modules to use existing code.

```python
import math
```

## Tiny Example

```python
import math

print(math.sqrt(16))
```

Output:

```text
4.0
```

Another way:

```python
from math import sqrt

print(sqrt(16))
```

## Why Importing Matters

Python programs are built from many modules.

In real projects, you will import:

```text
standard library modules
third-party packages
your own files
```

Examples:

```python
import os
import json
import random
from datetime import datetime
from abc import ABC, abstractmethod
from dataclasses import dataclass
```

Later, OOP topics will require imports such as:

```python
from abc import ABC, abstractmethod
```

So importing is not optional.

---

# Important Mental Model: Everything in Python Is an Object

This is a big Python idea.

In Python, many things are treated as objects:

```text
numbers
strings
lists
dictionaries
functions
classes
modules
```

This does not mean you need to understand OOP yet.

It just means Python treats values in a unified way.

Example:

```python
name = "Kamraan"
```

`name` refers to a string object.

```text
name  ───►  "Kamraan"
```

Example:

```python
marks = [80, 90]
```

`marks` refers to a list object.

```text
marks  ───►  [80, 90]
```

Later:

```python
student = Student()
```

`student` will refer to a Student object.

```text
student  ───►  Student object
```

This mental model is extremely important.

---

# Prerequisite Summary Table

| Concept | Simple Meaning | Why It Matters |
|---|---|---|
| Variables | Names that refer to values | Functions and objects store data using variables |
| Data Types | Kind of value | Functions behave differently with different types |
| Strings | Text | Used for names, messages, input, output |
| Numbers | int/float values | Used for calculations |
| Booleans | True/False | Used for decisions |
| Lists | Ordered changeable collections | Used to store multiple items |
| Tuples | Ordered unchangeable collections | Used for fixed data and multiple return values |
| Sets | Unique unordered collections | Used for uniqueness and membership |
| Dictionaries | Key-value pairs | Used for structured data and keyword-style data |
| if/elif/else | Decisions | Functions and methods make decisions |
| for loop | Repeat over items | Processing lists, objects, records |
| while loop | Repeat while condition is true | Menus, validation, waiting loops |
| input/output | User interaction | Real programs communicate with users |
| Errors | Problem signals | Needed for validation and robust programs |
| Imports | Using other code | Needed for modules, libraries, and OOP tools |

---

# Practice Exercises

Do not worry about solutions yet.

Attempt them first.

If you send me your answers, I will check them, explain mistakes, and then guide you.

---

## Level 1 — Beginner

### Exercise 1

Create a variable called `name` with your name.

Print:

```text
Hello, yourname
```

Example output:

```text
Hello, Kamraan
```

---

### Exercise 2

Create a list called `marks`:

```python
marks = [80, 90, 70]
```

Print:

1. The first mark.
2. The last mark.
3. The total of all marks.

Expected total:

```text
240
```

---

### Exercise 3

Create a dictionary:

```python
student = {
    "name": "Kamraan",
    "age": 22
}
```

Print the name and age.

Expected output:

```text
Kamraan
22
```

---

### Exercise 4

Predict the output:

```python
x = 10

if x > 5:
    print("Big")
else:
    print("Small")
```

---

## Level 2 — Intermediate

### Exercise 5

Create a list of student names:

```python
students = ["Ali", "Sara", "Kamraan"]
```

Use a `for` loop to print:

```text
Student: Ali
Student: Sara
Student: Kamraan
```

---

### Exercise 6

Create a list of numbers:

```python
numbers = [10, 20, 30, 40]
```

Use a loop to calculate the total.

Then print:

```text
Total: 100
```

---

### Exercise 7

Create a dictionary:

```python
student = {
    "name": "Kamraan",
    "marks": [80, 90, 70]
}
```

Use a loop to calculate the total marks.

Print:

```text
Kamraan total marks: 240
```

---

## Level 3 — Challenge

### Exercise 8

Without using functions, create a small program that stores three students.

Each student should have:

```text
name
marks
```

Use a list of dictionaries.

Example structure:

```python
students = [
    {
        "name": "Ali",
        "marks": [80, 90, 70]
    },
    {
        "name": "Sara",
        "marks": [85, 75, 95]
    },
    {
        "name": "Kamraan",
        "marks": [60, 65, 70]
    }
]
```

Your program should print:

```text
Student: Ali
Total: 240
Average: 80.0

Student: Sara
Total: 255
Average: 85.0

Student: Kamraan
Total: 195
Average: 65.0
```

Do not use functions yet.

This is important.

Why?

Because later, you will feel how difficult this becomes when code grows.

That pain will help you understand why functions and OOP exist.

---

# Small Interview Warm-Up

These are basic prerequisite interview questions.

Try answering them in your own words.

1. What is a variable?
2. What is the difference between a list and a tuple?
3. What is a dictionary?
4. What is the difference between `=` and `==`?
5. What does `append()` do in a list?
6. What type does `input()` return?
7. What happens if you use a variable before defining it?
8. Why are errors useful?

You do not need perfect answers yet.

Just try.

---
# What You Should Be Comfortable With Before Part 2

Before we move to functions, you should at least understand:

```text
variables store/refer to values
strings are text
numbers can be calculated
booleans control decisions
lists store multiple items
dictionaries store key-value pairs
for loops repeat over items
if statements make decisions
input() returns a string
errors are messages that explain problems
modules allow us to use existing code
```
If any of these feel weak, tell me which one.

We can slow down and strengthen it.
---

