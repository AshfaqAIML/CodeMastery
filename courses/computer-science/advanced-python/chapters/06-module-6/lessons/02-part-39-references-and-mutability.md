---
lesson_id: ADVANCED-PYTHON-CH06-L02
title: "Part 39: REFERENCES AND MUTABILITY"
chapter_id: ADVANCED-PYTHON-CH06
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 2
original_slug: "part-39-references-and-mutability"
---

**Prerequisites.** None recorded.

---


## 1. Concept

This is one of the most important “Aha!” moments in Python.

In many programming languages, variables are taught as “boxes” that hold data.
**Python variables are NOT boxes.**

In simple English:

A variable is a **name tag** (or reference) attached to an object in memory.

When you assign one variable to another, you are not copying the object. You are attaching a second name tag to the exact same object.


# 2. Why References Exist

If Python copied the entire object every time you assigned a variable or passed it to a function, it would be incredibly slow and eat up all your computer’s memory.

Imagine you have a list with 1,000,000 numbers.
If you do:

```python
My_list = [1, 2, 3, … 1000000]
Other_list = my_list
```

If Python copied the whole list, you would suddenly need double the memory.

Instead, Python says:
“Just point `other_list` to the same list. No copying needed.”

This makes Python fast and memory-efficient. But it also introduces the “shared state” trap.


# 3. Real-World Analogy: Leashes and Dogs

Imagine a dog named Max.

```text
Max is a real object living in the world (Memory).
```

You have a leash attached to Max. Your leash is named `a`.
Your friend has another leash attached to Max. Their leash is named `b`.

```text
A ──┐
    ├──► [ Dog Object: Max ]
B ──┘
```

If your friend pulls their leash and commands Max to sit (`b.sit()`), what happens?
Max sits.

If you look at Max through your leash (`a.is_sitting()`), you will see that Max is sitting.
Why? Because there is only one dog. Both leashes are attached to the same dog.

If your friend cuts their leash (`del b`), does Max disappear?
No. Max is still alive because your leash (`a`) is still attached to him.


# 4. Variables are NOT Boxes

Let’s look at the biggest beginner misconception.

### The “Box” Mental Model (Wrong for Python)
```python
X = 10
Y = x
```
Beginner thinks: “Python made a box called `x` and put 10 in it. Then it copied the 10 into a new box called `y`.”

### The “Reference” Mental Model (Correct for Python)
```python
X = 10
```
Python creates an integer object `10` somewhere in memory. Then it attaches a sticky note named `x` to it.

```python
Y = x
```
Python takes the sticky note from `x`, reads where it is pointing, and attaches a new sticky note named `y` to the exact same object.

```text
X ──┐
    ├──► [ Integer Object: 10 ]
Y ──┘
```


# 5. Objects in Memory: The Student Example

Let’s look at the exact example you asked about.

```python
Class Student:
    Def __init__(self, name):
        Self.name = name

A = Student(“Ali”)
B = a
```

What actually happened?

1. Python created a `Student` object in memory. Inside it, `name = “Ali”`.
2. The variable `a` was attached to that object.
3. The variable `b` was attached to the exact same object.

Visual Diagram:

```text
A ──┐
    ├──► [ Student Object: name=”Ali” ]
B ──┘
```

Now, what happens if we change the name using `b`?

```python
b.name = “Kamraan”
```

Let’s check `a`:

```python
Print(a.name)
```

Output:
```text
Kamraan
```

**Why?**
Because `a` and `b` are not two different students. They are two name tags pointing to the exact same student. Changing the student through one tag affects the other.


# 6. Mutable vs Immutable Objects

To fully understand references, you must understand **mutability**.

**Mutable** means: The object can be changed internally after it is created.
**Immutable** means: The object cannot be changed internally. It can only be replaced.

### Immutable Types in Python
```text
Int
Float
Str (string)
Tuple
Bool
```

### Mutable Types in Python
```text
List
Dict
Set
Custom Objects (like our Student class)
```


# 7. Why Immutable Objects Feel Like Copying

Because immutable objects cannot be changed, Python sometimes creates a new object instead of modifying the old one.

```python
X = 10
Y = x

X = 20
```

When you write `x = 20`, you are not changing the number `10` into `20`. (The number 10 is immutable. You cannot change the concept of the number 10).

Instead, Python creates a brand new integer object `20`, and moves the `x` sticky note to it.

```text
Before x = 20:
X ──┐
    ├──► [ Integer Object: 10 ]
Y ──┘

After x = 20:
X ───────► [ Integer Object: 20 ]

Y ──┐
    └────► [ Integer Object: 10 ]
```

`y` still points to `10`. This is why immutable objects feel safe. You cannot accidentally change them through another variable.


# 8. The Danger of Mutable Objects (Shared State)

Because mutable objects can be changed internally, multiple references become dangerous.

Let’s look at lists.

```python
List1 = [1, 2, 3]
List2 = list1

List2.append(4)

Print(list1)
Print(list2)
```

Output:
```text
[1, 2, 3, 4]
[1, 2, 3, 4]
```

Both lists changed!

Visual Diagram:

```text
List1 ──┐
        ├──► [ List Object: 1, 2, 3 ]
List2 ──┘

After list2.append(4):

List1 ──┐
        ├──► [ List Object: 1, 2, 3, 4 ]
List2 ──┘
```

This is the number one cause of frustrating bugs for beginners. You think you made a copy, but you only made a second reference.


# 9. Reassigning vs Mutating

This is a critical distinction.

### Mutating (Changing the inside)
```python
A = [1, 2]
B = a

b.append(3) # Mutates the shared object
print(a)    # [1, 2, 3]
```

### Reassigning (Moving the tag)
```python
A = [1, 2]
B = a

B = [9, 9, 9] # Reassigns b to a NEW object
Print(a)      # [1, 2] (Unchanged!)
```

When you write `b = [9, 9, 9]`, you are cutting `b` off the original list and attaching it to a brand new list. `a` is still attached to the old one.


# 10. Copying Objects: Shallow Copy

If you want a real copy of a list so you can change it without affecting the original, you must explicitly ask for a copy.

```python
List1 = [1, 2, 3]
List2 = list1.copy()  # or list(list1)

List2.append(4)

Print(list1) # [1, 2, 3]
Print(list2) # [1, 2, 3, 4]
```

This creates a **Shallow Copy**.

A shallow copy creates a new container (a new list), but the items inside the list are still references to the original items.


# 11. The Problem with Shallow Copies

If your list contains mutable objects (like other lists or custom objects), a shallow copy only copies the outer layer.

```python
Original = [[1, 2], [3, 4]]
Copy = original.copy()

# Change the inner list in the copy
Copy[0].append(99)

Print(original)
Print(copy)
```

Output:
```text
[[1, 2, 99], [3, 4]]
[[1, 2, 99], [3, 4]]
```

Why?
Because `.copy()` copied the outer list, but the inner lists `[1, 2]` and `[3, 4]` are still shared references.

Visual Diagram:
```text
Original ──► [ New List Container ] ──┐
                                      ├──► [ List: 1, 2, 99 ]
Copy ──────► [ New List Container ] ──┘
```


# 12. Deep Copying

If you have nested objects and you want to copy *everything* completely independently, you need a **Deep Copy**.

Python provides a module for this.

```python
Import copy

Original = [[1, 2], [3, 4]]
Deep_copy = copy.deepcopy(original)

Deep_copy[0].append(99)

Print(original)
Print(deep_copy)
```

Output:
```text
[[1, 2], [3, 4]]
[[1, 2, 99], [3, 4]]
```

`deepcopy` recursively walks through the entire object tree and creates brand new copies of every nested object.


# 13. Passing Objects to Functions

When you pass an object into a function, you are passing the reference, not a copy.

```python
Def add_item(my_list):
    My_list.append(“Apple”)

Fruits = [“Banana”]
Add_item(fruits)

Print(fruits)
```

Output:
```text
[‘Banana’, ‘Apple’]
```

Because `my_list` inside the function is just another sticky note attached to the exact same list as `fruits`.

If you want to protect your original list, pass a copy:

```python
Add_item(fruits.copy())
```


# 14. The `is` Operator vs `==`

Python gives you two ways to compare objects.

### `==` (Equality)
Checks if the **values** inside the objects are the same.

```python
A = [1, 2, 3]
B = [1, 2, 3]

Print(a == b) # True (They contain the same numbers)
```

### `is` (Identity)
Checks if they are the **exact same object in memory** (if they share the same reference).

```python
A = [1, 2, 3]
B = [1, 2, 3]

Print(a is b) # False (They are two different lists in memory)
```

But if you do this:

```python
A = [1, 2, 3]
B = a

Print(a is b) # True (They point to the exact same object)
```


# 15. Common Beginner Mistakes

### Mistake 1: Thinking `b = a` makes a copy
```python
A = {“name”: “Ali”}
B = a
B[“name”] = “Sara”
Print(a[“name”]) # Sara! You accidentally changed a.
```
**Correction:** Use `.copy()` for dictionaries and lists.

### Mistake 2: Using `is` to compare values
```python
X = 1000
Y = 1000
Print(x is y) # Might be False!
```
**Correction:** Always use `==` to compare values. Only use `is` when checking if something is `None`.

### Mistake 3: Returning mutable global variables
```python
Cache = []
Def get_cache():
    Return cache
```
If a user modifies the returned cache, they modify your global cache.
**Correction:** Return a copy: `return cache.copy()`.


# 16. Practice

Attempt these to master references.

## Level 1 — Beginner
### Exercise 1
Predict the output:
```python
X = [10, 20]
Y = x
y.append(30)
print(x)
```

### Exercise 2
Predict the output:
```python
Name = “Kamraan”
Other = name
Name = “Ali”
Print(other)
```
Explain why this behaves differently from Exercise 1.


## Level 2 — Intermediate
### Exercise 3
Create a list of dictionaries:
```python
Students = [{“name”: “Ali”}, {“name”: “Sara”}]
Backup = students.copy()
Backup[0][“name”] = “Kamraan”
```
Print `students`. Did it change? Why or why not? How would you fix this to create a true backup?

### Exercise 4
Write a function that takes a dictionary, adds a new key `”status”: “active”`, and returns the modified dictionary.
Call it by passing a copy of your original dictionary, and prove the original was not changed.


## Level 3 — Challenge
### Exercise 5
Use `copy.deepcopy()` to create a nested structure:
```python
Original = {“user”: “Ali”, “scores”: [10, 20]}
```
Create a deep copy. Append `30` to the deep copy’s scores.
Print both and verify they are completely independent.

### Exercise 6
Explain in your own words why this code prints `True` for `==` but `False` for `is`:
```python
A = [1, 2]
B = [1, 2]
Print(a == b)
Print(a is b)
```


# 17. Interview Questions

### Question 1
What is the difference between `==` and `is` in Python?
**Expected Answer:**
`==` checks for value equality (whether the contents of the objects are the same). `is` checks for identity (whether both variables point to the exact same object in memory).

### Question 2
What is the difference between mutable and immutable objects?
**Expected Answer:**
Mutable objects (lists, dicts, sets, custom objects) can be changed internally after creation. Immutable objects (ints, strings, tuples) cannot be changed; any “change” actually creates a brand new object.

### Question 3
What happens when you assign one list to another (`b = a`)?
**Expected Answer:**
It does not create a copy. It creates a new reference (alias) pointing to the same list object in memory. Modifying `b` will also modify `a`.

### Question 4
What is the difference between a shallow copy and a deep copy?
**Expected Answer:**
A shallow copy creates a new outer container, but the items inside are still references to the original objects. A deep copy recursively creates completely new copies of the container and all nested objects inside it.

### Question 5
How are arguments passed to functions in Python?
**Expected Answer:**
Python passes objects by assignment (or object reference). If you pass a mutable object to a function and mutate it inside, the original object outside the function is changed. If you reassign the parameter to a new object, the original is not affected.


# End of Part 39

You now understand:
```text
Variables are references, not boxes
Objects live in memory
Mutable vs Immutable
Multiple references and shared state
Shallow vs Deep copying
The difference between == and is
```

Next, we will combine everything we know about objects and functions to handle errors in a professional, Object-Oriented way.










PART 40 — EXCEPTIONS IN OOP

---

## 1. Concept

An **exception** is an error that happens while a program is running.

In simple English:

> An exception is Python’s way of saying: “Something went wrong during execution.”

Examples:

```python
10 / 0
```

Error:

```text
ZeroDivisionError: division by zero
```

Example:

```python
numbers = [1, 2, 3]
print(numbers[10])
```

Error:

```text
IndexError: list index out of range
```

Example:

```python
age = int("hello")
```

Error:

```text
ValueError: invalid literal for int()
```

---

# 2. Why Exceptions Exist

Programs must handle unexpected situations.

Examples:

```text
user enters invalid input
file does not exist
network connection fails
bank account does not have enough balance
database cannot be reached
```

Without exceptions, you would need to manually check every possible problem and return confusing error codes.

With exceptions, Python gives you a clean system:

```text
If something goes wrong:
    raise an exception

If you want to handle it:
    catch the exception
```

---

# 3. Exceptions Are Objects

This is the key connection to OOP.

In Python, exceptions are not just text messages.

They are **objects** created from **classes**.

Example:

```python
ValueError
```

This is a class.

When an error happens, Python creates an object from that class.

Example:

```python
ValueError("invalid input")
```

This is an exception object.

---

# 4. Exception Class Hierarchy

Python exceptions are organized in a family tree.

A simplified view:

```text
BaseException
 └── Exception
      ├── ValueError
      ├── TypeError
      ├── ZeroDivisionError
      ├── IndexError
      ├── KeyError
      ├── FileNotFoundError
      └── YourCustomError
```

This means:

```text
ValueError is a type of Exception.
TypeError is also a type of Exception.
```

Because exceptions are classes, you can create your own exception classes by inheriting from `Exception`.

---

# 5. Real-World Analogy

Think of a hospital emergency system.

Different problems have different emergency types:

```text
BurnEmergency
BrokenBoneEmergency
HeartEmergency
```

Each emergency has details:

```text
patient name
severity
time
description
```

In Python, exceptions work similarly.

You can have:

```text
ValueError
TypeError
InsufficientBalanceError
InvalidAgeError
```

Each exception can carry information about what went wrong.

---

# 6. Raising Exceptions

You can raise an exception yourself using:

```python
raise
```

Example:

```python
age = -5

if age < 0:
    raise ValueError("Age cannot be negative")
```

Error:

```text
ValueError: Age cannot be negative
```

This means:

> Stop the program here because the data is invalid.

---

# 7. Why Raise Errors Yourself?

Because invalid data should not silently continue.

Bad:

```python
def set_age(age):
    if age < 0:
        print("Invalid age")
```

This only prints a message.

The program may continue with bad data.

Better:

```python
def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
```

Now the caller is forced to deal with the problem.

---

# 8. Handling Exceptions with `try/except`

You can catch exceptions using:

```python
try:
    risky code
except SomeError:
    handle problem
```

Example:

```python
try:
    age = int("hello")
except ValueError:
    print("Invalid age entered")
```

Output:

```text
Invalid age entered
```

The program does not crash.

---

# 9. Full Simple Example

```python
def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")

    return age

try:
    set_age(-5)
except ValueError as error:
    print("Problem:", error)
```

Output:

```text
Problem: Age cannot be negative
```

---

# 10. Line-by-Line Explanation

## Function

```python
def set_age(age):
```

Defines a function that receives an age.

---

## Validation

```python
    if age < 0:
        raise ValueError("Age cannot be negative")
```

If age is invalid, create and raise a `ValueError` object.

---

## Try Block

```python
try:
    set_age(-5)
```

Try to run the risky code.

---

## Except Block

```python
except ValueError as error:
    print("Problem:", error)
```

If a `ValueError` happens, catch it and store the exception object in the variable `error`.

Then print the message.

---

# 11. Custom Exceptions

Sometimes Python’s built-in exceptions are not specific enough.

Example:

```python
ValueError
```

means:

```text
the value is wrong
```

But in a banking app, you may want:

```text
InsufficientBalanceError
```

This is much clearer.

You can create it like this:

```python
class InsufficientBalanceError(Exception):
    pass
```

That is a custom exception class.

---

# 12. Why Inherit from `Exception`?

Because all normal errors should be part of Python’s exception family.

```python
class InsufficientBalanceError(Exception):
    pass
```

This means:

```text
InsufficientBalanceError is a special type of Exception.
```

So it can be raised and caught like other exceptions.

---

# 13. Smallest Custom Exception Example

```python
class MyError(Exception):
    pass

raise MyError("Something custom went wrong")
```

Error:

```text
MyError: Something custom went wrong
```

---

# 14. Using a Custom Exception

```python
class InsufficientBalanceError(Exception):
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientBalanceError("Not enough balance")

    return balance - amount

try:
    withdraw(1000, 2000)
except InsufficientBalanceError as error:
    print("Error:", error)
```

Output:

```text
Error: Not enough balance
```

---

# 15. Execution Flow

```python
withdraw(1000, 2000)
```

Step-by-step:

```text
Step 1:
Function receives:
    balance = 1000
    amount = 2000

Step 2:
Check:
    amount > balance
    2000 > 1000
    True

Step 3:
Raise:
    InsufficientBalanceError("Not enough balance")

Step 4:
Python stops the function.

Step 5:
Python looks for a matching except block.

Step 6:
It finds:
    except InsufficientBalanceError as error

Step 7:
The error is handled.
```

---

# 16. Custom Exceptions in a BankAccount Class

Now let’s connect it to OOP.

```python
class InsufficientBalanceError(Exception):
    pass

class BankAccount:

    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("Withdrawal amount must be positive")

        if amount > self.balance:
            raise InsufficientBalanceError("Not enough balance")

        self.balance -= amount
```

Usage:

```python
account = BankAccount("Kamraan", 1000)

try:
    account.withdraw(1500)
except InsufficientBalanceError as error:
    print("Transaction failed:", error)
```

Output:

```text
Transaction failed: Not enough balance
```

---

# 17. Adding Extra Information to Custom Exceptions

A good exception can store useful data.

Example:

```python
class InsufficientBalanceError(Exception):

    def __init__(self, message, attempted_amount, available_balance):
        super().__init__(message)
        self.attempted_amount = attempted_amount
        self.available_balance = available_balance
```

Now the exception object can remember:

```text
how much the user tried to withdraw
how much was actually available
```

---

# 18. Line-by-Line Explanation

## Class Definition

```python
class InsufficientBalanceError(Exception):
```

Creates a custom exception class.

---

## Constructor

```python
    def __init__(self, message, attempted_amount, available_balance):
```

The exception object can receive:

```text
message
attempted_amount
available_balance
```

---

## Calling Parent Constructor

```python
        super().__init__(message)
```

This passes the main error message to Python’s built-in exception system.

This allows:

```python
str(error)
```

to show the message.

---

## Custom Attributes

```python
        self.attempted_amount = attempted_amount
        self.available_balance = available_balance
```

These store extra details inside the exception object.

---

# 19. Full BankAccount Example with Rich Exceptions

```python
class InsufficientBalanceError(Exception):

    def __init__(self, message, attempted_amount, available_balance):
        super().__init__(message)
        self.attempted_amount = attempted_amount
        self.available_balance = available_balance


class BankAccount:

    def __init__(self, owner, balance=0):
        self.owner = owner

        if balance < 0:
            raise ValueError("Initial balance cannot be negative")

        self.balance = balance

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("Withdrawal amount must be positive")

        if amount > self.balance:
            raise InsufficientBalanceError(
                "Insufficient balance for withdrawal",
                attempted_amount=amount,
                available_balance=self.balance
            )

        self.balance -= amount
```

Usage:

```python
account = BankAccount("Kamraan", 1000)

try:
    account.withdraw(1500)

except InsufficientBalanceError as error:
    print("Error:", error)
    print("Attempted:", error.attempted_amount)
    print("Available:", error.available_balance)
```

Output:

```text
Error: Insufficient balance for withdrawal
Attempted: 1500
Available: 1000
```

---

# 20. Why This Is Powerful

Now your error handling is professional.

Instead of only saying:

```text
Something failed
```

your program can say:

```text
Insufficient balance for withdrawal
Attempted: 1500
Available: 1000
```

This helps:

```text
users understand the problem
developers debug issues
systems log useful details
```

---

# 21. Exception Objects Can Be Passed Around

Because exceptions are objects, you can pass them, store them, and inspect them.

Example:

```python
try:
    account.withdraw(5000)
except InsufficientBalanceError as error:
    log_error(error)
```

Where:

```python
def log_error(error):
    print("Logging error:", error)
```

This is useful in real applications.

---

# 22. Creating an Application Exception Base Class

In larger applications, you can create a parent exception for your whole app.

Example:

```python
class BankError(Exception):
    pass

class InsufficientBalanceError(BankError):
    pass

class InvalidDepositError(BankError):
    pass

class AccountFrozenError(BankError):
    pass
```

Now all bank-related errors inherit from:

```python
BankError
```

This allows flexible catching.

---

# 23. Catching All Application Errors

```python
try:
    account.withdraw(1000)
except BankError as error:
    print("Bank operation failed:", error)
```

This catches:

```text
InsufficientBalanceError
InvalidDepositError
AccountFrozenError
```

because they are all subclasses of `BankError`.

---

# 24. Exception Inheritance Diagram

```text
Exception
   ↓
BankError
   ├── InsufficientBalanceError
   ├── InvalidDepositError
   └── AccountFrozenError
```

This is OOP applied to errors.

---

# 25. `try`, `except`, `else`, `finally`

Python gives more tools for exception handling.

```python
try:
    risky code
except SpecificError:
    runs if that error happens
else:
    runs if no error happened
finally:
    always runs
```

Example:

```python
def divide(a, b):
    if b == 0:
        raise ZeroDivisionError("Cannot divide by zero")

    return a / b

try:
    result = divide(10, 2)
except ZeroDivisionError as error:
    print("Error:", error)
else:
    print("Success:", result)
finally:
    print("Operation finished")
```

Output:

```text
Success: 5.0
Operation finished
```

---

# 26. Explanation of `else`

The `else` block runs only if the `try` block did not raise an error.

This is useful because it separates:

```text
risky code
success code
```

---

# 27. Explanation of `finally`

The `finally` block always runs.

It is used for cleanup.

Examples:

```text
close files
close database connections
release resources
print completion message
```

---

# 28. Designing Useful Errors

A good error should answer:

```text
What went wrong?
Where did it go wrong?
What values caused the problem?
What can the caller do about it?
```

Bad error:

```python
raise Exception("Error")
```

Better:

```python
raise ValueError("Age must be a positive integer")
```

Even better with custom exceptions:

```python
raise InsufficientBalanceError(
    "Withdrawal failed",
    attempted_amount=amount,
    available_balance=self.balance
)
```

---

# 29. Use Specific Exceptions

Avoid this:

```python
raise Exception("Something went wrong")
```

Why?

Because `Exception` is too broad.

The caller cannot easily know what kind of problem happened.

Better:

```python
raise ValueError("Age cannot be negative")
```

or:

```python
raise InsufficientBalanceError("Not enough balance")
```

---

# 30. Catch Specific Exceptions

Avoid this when possible:

```python
try:
    account.withdraw(1000)
except:
    print("Something failed")
```

This catches almost everything, including bugs you may want to see.

Better:

```python
try:
    account.withdraw(1000)
except InsufficientBalanceError as error:
    print("Insufficient balance:", error)
except ValueError as error:
    print("Invalid amount:", error)
```

---

# 31. Do Not Hide Bugs

Bad:

```python
try:
    do_something()
except Exception:
    pass
```

This silently ignores errors.

This can make bugs very hard to find.

Better:

```python
try:
    do_something()
except SpecificError as error:
    print("Handled known error:", error)
```

Or let unexpected errors crash so you can fix them.

---

# 32. Exceptions Should Not Replace Normal Logic

Exceptions are for exceptional situations.

Do not use exceptions for normal program flow.

Bad style:

```python
try:
    value = my_dict["name"]
except KeyError:
    value = "Unknown"
```

Better style:

```python
value = my_dict.get("name", "Unknown")
```

Use exceptions for problems, not ordinary cases.

---

# 33. Common Beginner Mistake 1

## Mistake

Creating a custom exception but not inheriting from `Exception`.

Incorrect:

```python
class MyError:
    pass
```

This is just a normal class.

Correct:

```python
class MyError(Exception):
    pass
```

---

# 34. Common Beginner Mistake 2

## Mistake

Raising a class instead of an object.

This works:

```python
raise ValueError
```

But usually you want a message:

```python
raise ValueError("Invalid input")
```

This creates an exception object with details.

---

# 35. Common Beginner Mistake 3

## Mistake

Catching too broadly.

Risky:

```python
try:
    process_data()
except:
    print("Failed")
```

Better:

```python
try:
    process_data()
except ValueError:
    print("Invalid value")
```

---

# 36. Common Beginner Mistake 4

## Mistake

Forgetting to pass the message to the parent exception.

Less ideal:

```python
class InsufficientBalanceError(Exception):

    def __init__(self, message, amount):
        self.message = message
        self.amount = amount
```

This may work in some cases, but `str(error)` may not behave as expected.

Better:

```python
class InsufficientBalanceError(Exception):

    def __init__(self, message, amount):
        super().__init__(message)
        self.amount = amount
```

---

# 37. Common Beginner Mistake 5

## Mistake

Using exceptions for normal control flow.

Bad:

```python
try:
    if user.is_logged_in():
        show_dashboard()
except:
    show_login()
```

Better:

```python
if user.is_logged_in():
    show_dashboard()
else:
    show_login()
```

Use `if/else` for normal decisions.

Use exceptions for errors.

---

# 38. Real-World Usage

Exceptions are everywhere in professional Python.

## Web applications

```text
Invalid request data
User not authenticated
Resource not found
```

## Banking systems

```text
Insufficient balance
Account frozen
Invalid transaction amount
```

## File processing

```text
File not found
Permission denied
Corrupted file
```

## APIs

```text
Invalid API key
Rate limit exceeded
Bad response format
```

---

# 39. Mental Model

```text
Exception class
    ↓
blueprint for an error object

raise ExceptionClass("message")
    ↓
creates and throws an error object

try/except
    ↓
catches and handles the error object
```

And:

```text
Custom exception
    ↓
a specialized error object for your application
```

---

# 40. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Create a custom exception:

```python
InvalidAgeError
```

It should inherit from `Exception`.

Raise it if age is less than 0.

---

### Exercise 2

Write a function:

```python
def divide(a, b):
```

It should raise `ZeroDivisionError` if `b` is zero.

Handle the error using `try/except`.

---

### Exercise 3

Predict the output:

```python
try:
    raise ValueError("Bad value")
except ValueError as error:
    print("Caught:", error)
```

---

## Level 2 — Intermediate

### Exercise 4

Create:

```python
class BankError(Exception):
    pass

class InvalidDepositError(BankError):
    pass
```

Write a function:

```python
def deposit(amount):
```

It should raise `InvalidDepositError` if amount is negative.

Catch the error using:

```python
except BankError
```

Explain why this works.

---

### Exercise 5

Create:

```python
class NegativePriceError(Exception):
    pass
```

Write a class:

```python
class Product:
```

Its `__init__` should accept:

```text
name
price
```

If price is negative, raise `NegativePriceError`.

Test it.

---

### Exercise 6

Write a `try/except/else/finally` block.

The `try` block should call a function that may raise `ValueError`.

The `else` block should print success.

The `finally` block should print completion.

---

## Level 3 — Challenge

### Exercise 7

Build a stronger `BankAccount`.

Create:

```python
class BankError(Exception):
    pass

class InvalidAmountError(BankError):
    pass

class InsufficientBalanceError(BankError):
    pass
```

`InvalidAmountError` should be raised when deposit or withdrawal amount is not positive.

`InsufficientBalanceError` should store:

```text
attempted_amount
available_balance
```

Write methods:

```python
deposit(amount)
withdraw(amount)
```

Test valid and invalid cases.

---

### Exercise 8

Design an exception hierarchy for a library system.

Create:

```python
class LibraryError(Exception):
    pass

class BookNotFoundError(LibraryError):
    pass

class BookAlreadyBorrowedError(LibraryError):
    pass

class MemberLimitReachedError(LibraryError):
    pass
```

Then write one example function that raises one of these errors.

Catch it using `LibraryError`.

---

# 41. Interview Questions

---

## Question 1

What is an exception in Python?

Expected answer:

> An exception is an error that occurs during program execution. It is represented by an exception object.

---

## Question 2

Are exceptions objects?

Expected answer:

> Yes. Exceptions are objects created from exception classes.

---

## Question 3

How do you create a custom exception?

Expected answer:

> Create a class that inherits from `Exception` or from another custom exception class.

Example:

```python
class MyError(Exception):
    pass
```

---

## Question 4

Why should custom exceptions usually inherit from `Exception`?

Expected answer:

> So they become part of Python’s exception system and can be raised and caught normally.

---

## Question 5

What does `raise` do?

Expected answer:

> It stops normal execution and throws an exception object to be handled by a matching `except` block.

---

## Question 6

What is the difference between `try` and `except`?

Expected answer:

> `try` contains code that may fail. `except` contains code that runs if a specific exception occurs.

---

## Question 7

Why should you avoid catching all exceptions with a bare `except:`?

Expected answer:

> Because it can hide bugs and catch unexpected errors that should not be silently ignored.

---

## Question 8

Why might you create a base exception class like `BankError`?

Expected answer:

> To group related exceptions together so callers can catch all application-specific errors with one exception type if needed.

---

# End of Part 40

You now understand:

```text
exceptions as objects
raising exceptions
custom exception classes
exception hierarchies
try/except/else/finally
designing useful errors
BankAccount exception example
best practices
```

