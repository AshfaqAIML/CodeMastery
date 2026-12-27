---
lesson_id: ADVANCED-PYTHON-CH02-L06
title: "Part 13: FUNCTION DESIGN AND BEST PRACTICES"
chapter_id: ADVANCED-PYTHON-CH02
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 6
original_slug: "part-13-function-design-and-best-practices"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

Writing a function that works is not enough.

A good function should also be:

```text
easy to understand
easy to reuse
easy to test
easy to maintain
clear about what it does
```

This part teaches you how to design better functions.

We will cover:

```text
single responsibility
meaningful names
small functions
avoiding repeated code
docstrings
type hints
default values
validation
error handling
```

---

# 2. Why Function Design Matters

Bad functions cause problems:

```text
they are hard to understand
they are hard to debug
they are hard to reuse
they break when requirements change
they contain hidden side effects
```

Good functions make your program feel organized.

Think of a good function as a reliable worker:

```text
You know what it does.
You know what input it needs.
You know what output it gives.
It does not secretly change unrelated things.
```

---

# 3. Real-World Analogy

Imagine a restaurant kitchen.

Bad design:

```text
One person takes orders,
cooks food,
washes dishes,
handles money,
delivers food.
```

This is confusing and error-prone.

Better design:

```text
Waiter takes orders.
Chef cooks food.
Cashier handles money.
Cleaner washes dishes.
```

Functions should be similar.

Each function should have one clear responsibility.

---

# 4. Principle 1: Single Responsibility

A function should do **one thing**.

Bad example:

```python
def process_student(student):
    print(student["name"])
    calculate_average(student["marks"])
    save_to_file(student)
    send_email(student["email"])
```

This function is doing too much:

```text
printing
calculating
saving
emailing
```

Better:

```python
def display_student(student):
    ...

def calculate_average(marks):
    ...

def save_student(student):
    ...

def send_email(email):
    ...
```

Each function has one job.

---

# 5. Why Single Responsibility Helps

If a function does one thing:

```text
it is easier to name
it is easier to understand
it is easier to test
it is easier to change
it is easier to reuse
```

Example:

```python
def calculate_average(marks):
    ...
```

You can reuse this in:

```text
student systems
report systems
analytics
tests
```

But if calculation is buried inside a huge function, reuse becomes difficult.

---

# 6. Principle 2: Meaningful Function Names

Function names should describe the action.

Weak names:

```python
do_stuff()
process()
handle()
data()
test123()
```

Better names:

```python
calculate_average()
validate_email()
get_student()
save_report()
send_notification()
```

---

# 7. Use Verbs for Function Names

Functions usually do something.

So names often start with verbs:

```text
get
set
calculate
validate
check
create
update
delete
show
print
save
load
```

Examples:

```python
get_total()
calculate_tax()
validate_age()
create_user()
update_marks()
delete_student()
```

---

# 8. Name Should Match Behavior

Bad:

```python
def calculate_average(marks):
    print("Average is", sum(marks) / len(marks))
```

The name says “calculate”, but the function only prints.

Better:

```python
def calculate_average(marks):
    return sum(marks) / len(marks)
```

If the function prints, name it accordingly:

```python
def print_average(marks):
    print("Average is", sum(marks) / len(marks))
```

---

# 9. Principle 3: Small Functions

Functions should usually be small.

There is no perfect number of lines, but if a function becomes very long, ask:

```text
Is this function doing too much?
Can I split it into smaller functions?
```

---

# 10. Example of a Function That Is Too Large

```python
def student_report(student):
    print("Student Report")
    print("==============")
    print("Name:", student["name"])

    total = 0
    for mark in student["marks"]:
        total = total + mark

    average = total / len(student["marks"])

    print("Average:", average)

    if average >= 50:
        print("Status: Pass")
    else:
        print("Status: Fail")
```

This works, but it does several things:

```text
prints header
prints student details
calculates total
calculates average
decides pass/fail
prints status
```

---

# 11. Improved Version

```python
def print_header():
    print("Student Report")
    print("==============")

def calculate_average(marks):
    total = 0

    for mark in marks:
        total = total + mark

    return total / len(marks)

def get_status(average):
    if average >= 50:
        return "Pass"
    return "Fail"

def print_report(student):
    print_header()
    print("Name:", student["name"])

    average = calculate_average(student["marks"])
    status = get_status(average)

    print("Average:", average)
    print("Status:", status)
```

Now each function has one job.

---

# 12. Principle 4: Avoid Repeated Code

If you copy and paste the same logic many times, create a function.

Bad:

```python
print("Hello", name1)
print("Hello", name2)
print("Hello", name3)
```

Better:

```python
def greet(name):
    print("Hello", name)

greet(name1)
greet(name2)
greet(name3)
```

---

# 13. But Do Not Overdo It

Do not create functions for everything if it makes code harder to read.

Good functions should make code clearer.

If a function name is confusing and the code was already simple, maybe no function is needed.

Balance is important.

---

# 14. Principle 5: Function Documentation

Documentation explains what your function does.

Python has a special documentation string called a **docstring**.

Example:

```python
def greet(name):
    """Print a greeting to the user."""
    print("Hello", name)
```

The docstring is written inside triple quotes:

```python
""" """
```

---

# 15. What a Good Docstring Explains

A good docstring often explains:

```text
what the function does
what parameters mean
what it returns
what errors it may raise
```

Example:

```python
def calculate_average(marks):
    """
    Calculate the average of a list of marks.

    Parameters:
        marks: list of numbers

    Returns:
        The average as a float.
    """
    total = 0

    for mark in marks:
        total = total + mark

    return total / len(marks)
```

---

# 16. Why Docstrings Matter

Docstrings help:

```text
you remember your own code
other developers understand your code
tools generate documentation
IDEs show helpful hints
```

You can access a function’s docstring:

```python
print(calculate_average.__doc__)
```

---

# 17. Principle 6: Type Hints

Type hints are optional annotations that describe expected types.

Example:

```python
def calculate_salary(hours: float, rate: float) -> float:
    return hours * rate
```

Let’s explain every part carefully.

---

# 18. Explaining `calculate_salary`

Code:

```python
def calculate_salary(hours: float, rate: float) -> float:
    return hours * rate
```

## `def`

```python
def
```

This defines a function.

---

## Function Name

```python
calculate_salary
```

This name clearly describes the action.

---

## Parameters

```python
hours: float
rate: float
```

The function expects two parameters:

```text
hours
rate
```

The type hints say:

```text
hours should be a float
rate should be a float
```

A `float` is a decimal number.

Examples:

```python
40.0
15.5
```

Integers are also often acceptable because Python can treat `int` as compatible in many numeric contexts.

---

## Return Type

```python
-> float
```

This means:

> The function is expected to return a float.

---

## Body

```python
return hours * rate
```

This calculates salary and returns it.

---

# 19. Important Truth About Type Hints

Python does not force type hints at runtime.

This still runs:

```python
def calculate_salary(hours: float, rate: float) -> float:
    return hours * rate

print(calculate_salary("40", 100))
```

But it may fail inside:

```text
TypeError: can't multiply sequence by non-int of type 'float'
```

Type hints are mainly for:

```text
readability
IDE warnings
static checkers
team development
large projects
```

They do not replace validation.

---

# 20. Type Hints with Common Types

Examples:

```python
def greet(name: str) -> None:
    print("Hello", name)

def get_total(numbers: list) -> float:
    total = 0

    for number in numbers:
        total = total + number

    return total

def is_adult(age: int) -> bool:
    return age >= 18
```

Common type hints:

```text
str    string
int    integer
float  decimal number
bool   True/False
list   list
dict   dictionary
None   no return value
```

---

# 21. Better Type Hints for Lists

Modern Python can use:

```python
def calculate_average(marks: list[float]) -> float:
    total = 0

    for mark in marks:
        total = total + mark

    return total / len(marks)
```

This says:

```text
marks is a list of floats
```

Older Python versions often used:

```python
from typing import List

def calculate_average(marks: List[float]) -> float:
    ...
```

For beginners, simple hints are enough.

---

# 22. Return Type `None`

If a function does not return useful data, use:

```python
-> None
```

Example:

```python
def show_message(message: str) -> None:
    print(message)
```

This means the function is not expected to return a useful value.

---

# 23. Principle 7: Default Values

Default values make parameters optional.

Example:

```python
def greet(name: str = "Guest") -> str:
    return "Hello " + name

print(greet())
print(greet("Kamraan"))
```

Output:

```text
Hello Guest
Hello Kamraan
```

---

# 24. When Default Values Are Useful

Use defaults when:

```text
a parameter usually has the same value
you want optional configuration
you want simpler function calls
```

Example:

```python
def calculate_salary(hours: float, rate: float, bonus: float = 0.0) -> float:
    return hours * rate + bonus
```

Call without bonus:

```python
print(calculate_salary(40, 100))
```

Output:

```text
4000
```

Call with bonus:

```python
print(calculate_salary(40, 100, 500))
```

Output:

```text
4500
```

---

# 25. Principle 8: Validation

Functions should not blindly trust input.

Bad:

```python
def calculate_average(marks):
    return sum(marks) / len(marks)
```

If `marks` is empty:

```python
calculate_average([])
```

Error:

```text
ZeroDivisionError
```

Better:

```python
def calculate_average(marks):
    if len(marks) == 0:
        return 0

    return sum(marks) / len(marks)
```

Now empty lists are handled.

---

# 26. Validating Negative Values

Example:

```python
def calculate_salary(hours: float, rate: float) -> float:
    if hours < 0:
        raise ValueError("hours cannot be negative")

    if rate < 0:
        raise ValueError("rate cannot be negative")

    return hours * rate
```

This function checks input before calculating.

---

# 27. What Does `raise` Do?

```python
raise ValueError("hours cannot be negative")
```

This creates an error intentionally.

It says:

> Something is wrong with the input, so stop immediately.

Example:

```python
calculate_salary(-5, 100)
```

Error:

```text
ValueError: hours cannot be negative
```

This is better than silently calculating wrong data.

---

# 28. Principle 9: Error Handling

Sometimes the function itself should raise an error.

Sometimes the caller should handle the error.

Example:

```python
def calculate_salary(hours: float, rate: float) -> float:
    if hours < 0:
        raise ValueError("hours cannot be negative")

    return hours * rate
```

Caller:

```python
try:
    salary = calculate_salary(-5, 100)
except ValueError as error:
    print("Invalid input:", error)
```

Output:

```text
Invalid input: hours cannot be negative
```

---

# 29. When Should a Function Raise Errors?

Raise errors when:

```text
input is invalid
the function cannot do its job
continuing would produce wrong results
```

Example:

```python
def divide(a, b):
    if b == 0:
        raise ZeroDivisionError("cannot divide by zero")

    return a / b
```

---

# 30. Guard Clauses

A guard clause checks bad input early.

Instead of:

```python
def calculate_average(marks):
    if len(marks) > 0:
        total = sum(marks)
        return total / len(marks)
    else:
        return 0
```

You can write:

```python
def calculate_average(marks):
    if len(marks) == 0:
        return 0

    return sum(marks) / len(marks)
```

The second version is cleaner.

---

# 31. Full Improved Example

```python
def calculate_salary(hours: float, rate: float) -> float:
    """
    Calculate salary based on hours worked and hourly rate.

    Parameters:
        hours: number of hours worked
        rate: payment per hour

    Returns:
        total salary as a float

    Raises:
        ValueError: if hours or rate is negative
    """
    if hours < 0:
        raise ValueError("hours cannot be negative")

    if rate < 0:
        raise ValueError("rate cannot be negative")

    return hours * rate
```

This function is:

```text
named clearly
documented
validated
typed
simple
reusable
```

---

# 32. Using the Function

```python
salary = calculate_salary(40, 15.5)
print(salary)
```

Output:

```text
620.0
```

Invalid input:

```python
salary = calculate_salary(-5, 100)
```

Error:

```text
ValueError: hours cannot be negative
```

---

# 33. Handling the Error

```python
try:
    salary = calculate_salary(-5, 100)
    print(salary)
except ValueError as error:
    print("Problem:", error)
```

Output:

```text
Problem: hours cannot be negative
```

This prevents the program from crashing unexpectedly.

---

# 34. Overtime Example

A more realistic salary function may include overtime.

```python
def calculate_salary(
    hours: float,
    rate: float,
    overtime_rate: float = 1.5
) -> float:
    """
    Calculate salary with overtime.

    Regular hours: up to 40.
    Extra hours are paid at overtime_rate.
    """
    if hours < 0:
        raise ValueError("hours cannot be negative")

    if rate < 0:
        raise ValueError("rate cannot be negative")

    if overtime_rate < 1:
        raise ValueError("overtime_rate should usually be at least 1")

    if hours <= 40:
        return hours * rate

    regular_pay = 40 * rate
    overtime_hours = hours - 40
    overtime_pay = overtime_hours * rate * overtime_rate

    return regular_pay + overtime_pay
```

Use:

```python
print(calculate_salary(40, 100))
print(calculate_salary(45, 100))
```

Output:

```text
4000
4750.0
```

---

# 35. Why This Version Is Better

It has:

```text
clear name
clear parameters
default overtime rate
validation
docstring
type hints
single responsibility
return value
```

This is much stronger than:

```python
def calc(h, r):
    print(h * r)
```

---

# 36. Pure Functions

A **pure function** is a function that:

```text
always gives the same output for the same input
does not change outside state
```

Example:

```python
def add(a, b):
    return a + b
```

Same input:

```python
add(2, 3)
```

Always gives:

```python
5
```

Pure functions are easier to test.

---

# 37. Functions with Side Effects

Some functions change outside state.

Example:

```python
students = []

def add_student(name):
    students.append(name)
```

This modifies the global `students` list.

This is a side effect.

Side effects are sometimes necessary.

But use them carefully.

Better when possible:

```python
def add_student(students, name):
    students.append(name)
```

Now the function clearly depends on the list passed to it.

Even better if it returns a new list when appropriate.

---

# 38. Return Values Instead of Printing

If a function calculates something, return it.

Less useful:

```python
def calculate_total(numbers):
    total = sum(numbers)
    print(total)
```

Better:

```python
def calculate_total(numbers):
    return sum(numbers)
```

Now the caller can decide what to do:

```python
total = calculate_total([10, 20, 30])
print(total)
save_total(total)
use_total_in_report(total)
```

---

# 39. Common Beginner Mistake 1

## Mistake

Function does too much.

```python
def manage_student():
    get_input()
    validate()
    calculate()
    save()
    print()
```

Better:

```python
def get_student_input():
    ...

def validate_student(student):
    ...

def calculate_average(marks):
    ...

def save_student(student):
    ...

def print_student(student):
    ...
```

---

# 40. Common Beginner Mistake 2

## Mistake

Weak names.

Bad:

```python
def do_it(x):
    return x * 2
```

Better:

```python
def double(value):
    return value * 2
```

---

# 41. Common Beginner Mistake 3

## Mistake

Using `print` instead of `return`.

Bad:

```python
def add(a, b):
    print(a + b)
```

Better:

```python
def add(a, b):
    return a + b
```

---

# 42. Common Beginner Mistake 4

## Mistake

No validation.

Bad:

```python
def calculate_average(marks):
    return sum(marks) / len(marks)
```

Better:

```python
def calculate_average(marks):
    if len(marks) == 0:
        return 0

    return sum(marks) / len(marks)
```

---

# 43. Common Beginner Mistake 5

## Mistake

Thinking type hints prevent bad input.

This does not stop bad input:

```python
def calculate_salary(hours: float, rate: float) -> float:
    return hours * rate
```

You still need validation:

```python
if hours < 0:
    raise ValueError("hours cannot be negative")
```

---

# 44. Common Beginner Mistake 6

## Mistake

Writing docstrings that are too vague.

Weak:

```python
"""Does stuff."""
```

Better:

```python
"""Calculate the average of a list of numeric marks."""
```

---

# 45. Common Beginner Mistake 7

## Mistake

Making functions too clever.

Unclear:

```python
def f(x):
    return x if x else 0
```

Clearer:

```python
def get_value_or_zero(value):
    if value:
        return value
    return 0
```

Clear code usually beats clever code.

---

# 46. Function Design Checklist

Before saying a function is finished, ask:

```text
Does it have a clear name?
Does it do one thing?
Is it small enough?
Does it avoid repetition?
Does it return values when appropriate?
Does it validate important input?
Does it have a useful docstring?
Are type hints helpful?
Is it easy to test?
```

---

# 47. Real-World Usage

Good function design matters in:

```text
web applications
data processing
automation scripts
APIs
testing
team projects
interviews
```

In interviews, employers often care more about clean design than clever tricks.

---

# 48. Mental Model

```text
Good function
     ↓
clear name
     ↓
one responsibility
     ↓
clear input
     ↓
clear output
     ↓
validation where needed
     ↓
easy to test
```

---

# 49. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Rename this function to a better name:

```python
def do_stuff(numbers):
    total = 0

    for number in numbers:
        total = total + number

    return total
```

Then add a docstring.

---

### Exercise 2

Write a function:

```python
def double(value: int) -> int:
```

It should return `value * 2`.

Add a docstring.

---

### Exercise 3

What is wrong with this function?

```python
def calculate_average(marks):
    print(sum(marks) / len(marks))
```

Rewrite it so it returns the average.

---

## Level 2 — Intermediate

### Exercise 4

Write a function:

```python
def calculate_average(marks: list[float]) -> float:
```

It should:

```text
return 0 if the list is empty
otherwise return the average
```

Add a docstring.

---

### Exercise 5

Write a function:

```python
def calculate_salary(hours: float, rate: float) -> float:
```

It should raise `ValueError` if hours are negative.

It should raise `ValueError` if rate is negative.

Add a docstring.

---

### Exercise 6

Refactor this function into smaller functions:

```python
def student_report(student):
    print("Report")
    total = 0

    for mark in student["marks"]:
        total = total + mark

    average = total / len(student["marks"])

    if average >= 50:
        status = "Pass"
    else:
        status = "Fail"

    print("Name:", student["name"])
    print("Average:", average)
    print("Status:", status)
```

---

## Level 3 — Challenge

### Exercise 7

Write a function:

```python
def calculate_salary(
    hours: float,
    rate: float,
    overtime_rate: float = 1.5
) -> float:
```

Rules:

```text
regular hours are up to 40
hours above 40 are paid using overtime_rate
negative hours are invalid
negative rate is invalid
```

Add:

```text
docstring
type hints
validation
```

---

### Exercise 8

Write a function:

```python
def get_student_status(marks: list[float]) -> str:
```

It should:

```text
calculate average
return "Pass" if average >= 50
return "Fail" otherwise
return "No marks" if list is empty
```

---

# 50. Interview Questions

---

## Question 1

What does “single responsibility” mean for a function?

Expected answer:

> A function should do one clear task and not mix unrelated responsibilities.

---

## Question 2

Why are meaningful function names important?

Expected answer:

> They make code easier to read, understand, maintain, and debug.

---

## Question 3

What is a docstring?

Expected answer:

> A documentation string inside a function that explains what the function does, its parameters, return value, and possible errors.

---

## Question 4

Do type hints force correct types in Python?

Expected answer:

> No. Python does not enforce type hints at runtime. They help developers, IDEs, and type checkers.

---

## Question 5

What does this mean?

```python
def calculate_salary(hours: float, rate: float) -> float:
```

Expected answer:

> The function is expected to receive `hours` and `rate` as numeric values and return a float.

---

## Question 6

Why should functions validate input?

Expected answer:

> To prevent invalid data from causing incorrect results or confusing errors later.

---

## Question 7

What is the difference between raising an error and printing an error message?

Expected answer:

> Raising an error stops execution and signals a problem to the caller. Printing only displays a message and may allow the program to continue incorrectly.

---

## Question 8

Why are pure functions easier to test?

Expected answer:

> Because they depend only on their inputs and do not change outside state.

---

# End of Part 13

You now understand:

```text
single responsibility
meaningful names
small functions
avoiding repeated code
docstrings
type hints
default values
validation
error handling
clean function design
```

