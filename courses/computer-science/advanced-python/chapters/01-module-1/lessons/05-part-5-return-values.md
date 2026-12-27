---
lesson_id: ADVANCED-PYTHON-CH01-L05
title: "Part 5: RETURN VALUES"
chapter_id: ADVANCED-PYTHON-CH01
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 5
original_slug: "part-5-return-values"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

So far, our functions have only **done** things, like printing text to the screen.

Example:

```python
def add(a, b):
    print(a + b)
```

But in real programs, functions often need to **calculate** something and give the result back to the program, so the program can use it later.

To send a result back, Python uses the `return` keyword.

Example:

```python
def add(a, b):
    return a + b
```

When this function is called:

```python
total = add(2, 3)
```

The variable `total` becomes `5`.

---

# 2. Why Do Return Values Exist?

Functions are not just for printing. They are for processing data.

Think about a calculator.
If you type `2 + 3`, the calculator doesn't just show `5` on the screen and forget it.
It gives you the value `5` so you can add `10` to it next.

In Python:

```text
print()   -> talks to the human (shows text on the screen)
return    -> talks to the program (gives data back to the code)
```

If a function only prints, the program cannot use that result for further calculations, saving to a file, or making decisions.

---

# 3. Real-World Analogy

Think of an **ATM machine**.

You put in your card and ask for $100.

The ATM does two things:
1. It prints a receipt (like `print()`).
2. It gives you the actual $100 cash (like `return`).

If the ATM only printed a receipt that said "You have $100" but didn't give you the cash (`return`), you couldn't go buy anything.

In Python:
```text
print() = the receipt
return  = the cash
```

---

# 4. Another Real-World Analogy

Think of a **juice machine**.

```text
Input:  Orange
Action: Squeeze
Output: Orange Juice
```

The machine doesn't just drink the juice itself. It **returns** the juice to you so you can drink it or mix it with something else.

---

# 5. Syntax

The syntax for returning a value is very simple:

```python
def function_name(parameters):
    # do some work
    return value
```

---

# 6. Smallest Example

```python
def add(a, b):
    return a + b

result = add(2, 3)
print(result)
```

Output:

```text
5
```

---

# 7. Line-by-Line Explanation

## Line 1

```python
def add(a, b):
```

Defines a function named `add` that expects two parameters (`a` and `b`).

---

## Line 2

```python
    return a + b
```

This calculates `a + b`.
Then, it takes that result and **sends it back** to wherever the function was called.
The function finishes immediately.

---

## Line 3

```python
result = add(2, 3)
```

This calls the function with arguments `2` and `3`.
Inside the function, `2 + 3` becomes `5`.
The function returns `5`.
So, this line effectively becomes:

```python
result = 5
```

---

## Line 4

```python
print(result)
```

This prints the value stored in `result`, which is `5`.

---

# 8. Execution Flow Diagram

```text
result = add(2, 3)
              ↓
        [ Enter add() ]
              ↓
         a = 2, b = 3
              ↓
        calculate 2 + 3
              ↓
           result is 5
              ↓
        [ return 5 ]
              ↓
result = 5
```

---

# 9. The Most Important Concept: `return` vs `print`

This is the **#1 most common beginner mistake** in Python.

You must understand the difference between `print` and `return`.

Let's look at two different functions.

### Version 1: Using `return`

```python
def add(a, b):
    return a + b

total = add(2, 3)
print(total)
```

Output:

```text
5
```

### Version 2: Using `print`

```python
def add(a, b):
    print(a + b)

total = add(2, 3)
print(total)
```

Output:

```text
5
None
```

Wait, why did it print `None`? Let's break it down.

---

# 10. Deep Dive into `print` vs `return`

When you use `print` inside a function:

```python
def add(a, b):
    print(a + b)
```

The function displays `5` on the screen.
But it **does not give the number 5 back to the program**.

Because it doesn't explicitly `return` anything, Python automatically returns a special value called `None`.

`None` means "nothing" or "no value".

So when you do this:

```python
total = add(2, 3)
```

The screen shows `5` (because of the print inside the function).
But the variable `total` captures the *returned* value, which is `None`.

Then when you do:

```python
print(total)
```

It prints `None`.

### The Golden Rule

```text
print()  -> shows text on the screen (for humans to read)
return   -> passes data back to the code (for the program to use)
```

---

# 11. Why `return` is Necessary for Further Math

Suppose you want to calculate a total, and then add tax to it.

**Correct Way (Using `return`):**

```python
def add(a, b):
    return a + b

subtotal = add(100, 50)  # subtotal becomes 150
final_total = subtotal + 20  # 150 + 20 = 170

print(final_total)
```

Output:

```text
170
```

**Incorrect Way (Using `print`):**

```python
def add(a, b):
    print(a + b)

subtotal = add(100, 50)  # Screen shows 150, but subtotal becomes None
final_total = subtotal + 20  # None + 20 -> ERROR!
```

Error:

```text
TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'
```

You cannot add `20` to `None`. This is why real calculations must use `return`.

---

# 12. `return` Ends the Function Immediately

When Python sees a `return` statement, it exits the function right then and there.
Any code written after the `return` inside the same block will **never run**.

Example:

```python
def test():
    print("Step 1")
    return 10
    print("Step 2")

result = test()
print(result)
```

Output:

```text
Step 1
10
```

Notice that `"Step 2"` was never printed.
Why? Because `return 10` stopped the function.

---

# 13. Returning One Value

A function usually returns one single value.

```python
def square(number):
    return number * number

result = square(4)
print(result)
```

Output:

```text
16
```

---

# 14. Returning Multiple Values

Python has a very cool feature: a function can return multiple values at once.

Example:

```python
def get_user():
    return "Kamraan", 22

name, age = get_user()

print(name)
print(age)
```

Output:

```text
Kamraan
22
```

### How does this work internally?

When you write:

```python
return "Kamraan", 22
```

Python secretly packs them into a **tuple** (a type of list that cannot be changed):

```python
("Kamraan", 22)
```

Then, when you write:

```python
name, age = get_user()
```

Python unpacks the tuple:

```text
name gets the first item ("Kamraan")
age gets the second item (22)
```

You can also catch it as a single variable:

```python
user_data = get_user()
print(user_data)
```

Output:

```text
('Kamraan', 22)
```

---

# 15. Storing Returned Values

You don't have to print a returned value immediately. You should usually store it in a variable.

```python
def get_name():
    return "Kamraan"

my_name = get_name()

# Now I can use my_name anywhere in my program
print("Hello,", my_name)
print(my_name.upper())
```

Output:

```text
Hello, Kamraan
KAMRAAN
```

---

# 16. Using Returned Values Directly in Expressions

You can use a function call directly inside a math equation or another function.

Example:

```python
def add(a, b):
    return a + b

# Using the function call directly in math
total = add(2, 3) + 10
print(total)

# Using the function call directly inside another function (print)
print(add(5, 5))
```

Output:

```text
15
10
```

Execution for `total = add(2, 3) + 10`:

```text
1. Python sees add(2, 3)
2. It runs the function, which returns 5
3. The line becomes: total = 5 + 10
4. total becomes 15
```

---

# 17. Returning Different Data Types

A function can return any type of data.

```python
def get_number():
    return 10           # int

def get_price():
    return 99.99        # float

def get_name():
    return "Kamraan"    # string

def is_adult(age):
    return age >= 18    # boolean (True or False)

def get_marks():
    return [80, 90, 70] # list

def get_student():
    return {"name": "Ali"} # dictionary
```

You can even return objects and classes (which we will learn later).

---

# 18. `return` Without a Value (Early Exit)

You can write `return` all by itself, without any value after it.

```python
def stop():
    return
```

This just returns `None`.
It is extremely useful for **early exits** (stopping a function before it finishes).

Example:

```python
def check_age(age):
    if age < 0:
        print("Invalid age")
        return  # Stop the function immediately!

    print("Age is valid:", age)

check_age(-5)
check_age(20)
```

Output:

```text
Invalid age
Age is valid: 20
```

When `check_age(-5)` runs, it hits `return` and stops. It never reaches the "Age is valid" print statement.

---

# 19. Common Beginner Mistake 1

## Mistake: Using `print` when you need to do math later.

Incorrect:

```python
def multiply(a, b):
    print(a * b)

result = multiply(5, 4)
final = result * 2  # ERROR!
```

Error: `TypeError` because `result` is `None`.

### Correct Version:

```python
def multiply(a, b):
    return a * b

result = multiply(5, 4)
final = result * 2
print(final)
```

Output:

```text
40
```

---

# 20. Common Beginner Mistake 2

## Mistake: Expecting code after `return` to run.

Incorrect:

```python
def test():
    return 5
    print("This is important") # This will NEVER run
```

### Correct Understanding:
`return` is the exit door. Once you walk out the door, you can't go back inside to do more things.

If you need to print and return, print *first*:

```python
def test():
    print("This is important")
    return 5
```

---

# 21. Common Beginner Mistake 3

## Mistake: Forgetting to save the returned value.

Incorrect:

```python
def get_name():
    return "Kamraan"

get_name() # The function returns "Kamraan", but it disappears into the void!

print(name) # ERROR: name is not defined
```

### Correct Version:

```python
def get_name():
    return "Kamraan"

name = get_name() # Catch the returned value in a variable
print(name)
```

---

# 22. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1
Write a function named `get_number`.
It should return the number `10`.
Store the result in a variable and print it.

---

### Exercise 2
Write a function named `add(a, b)`.
It should return the sum of `a` and `b`.
Call it with `5` and `7`.
Print the result.

---

### Exercise 3
What is the output of this code?

```python
def test():
    return 1
    return 2

print(test())
```

---

## Level 2 — Intermediate

### Exercise 4
Write a function named `multiply(a, b)`.
It should return `a * b`.
Use it to calculate:

```python
result = multiply(4, 5) + 10
```
Print `result`. Expected output: `30`.

---

### Exercise 5
Write a function named `get_user()`.
It should return two values: `"Kamraan"` and `22`.
Use unpacking to store them in `name` and `age`.
Print both values.

---

## Level 3 — Challenge

### Exercise 6
Write a function named `calculate_average(math, science, english)`.
It should return the average of the three marks.

Then write code outside the function that does this:

```python
average = calculate_average(80, 90, 100)

if average >= 50:
    print("Pass")
else:
    print("Fail")
```

*Rule: Do not put the `if/else` or the `print("Pass")` inside the function. The function should ONLY calculate and return the average.*

---

# 23. Interview Questions

---

## Question 1
What is the difference between `print` and `return`?

**Expected answer:**
> `print` displays output on the screen for the user to see. `return` sends a value back to the caller so the program can store it or use it in further calculations.

---

## Question 2
What happens if a function does not have a `return` statement?

**Expected answer:**
> It automatically returns `None` by default.

---

## Question 3
What is wrong with this code?

```python
def add(a, b):
    print(a + b)

result = add(2, 3)
print(result + 10)
```

**Expected answer:**
> The function prints the sum but does not return it. `result` becomes `None`. Trying to add `10` to `None` causes a `TypeError`.

---

## Question 4
What does this function return?

```python
def test():
    return 1
    return 2
```

**Expected answer:**
> It returns `1`. The function exits immediately at the first `return`, so the second `return` is never reached.

---

## Question 5
How can a Python function return multiple values?

**Expected answer:**
> By separating them with commas, like `return name, age`. Python automatically packs them into a tuple, which the caller can then unpack.

---

# End of Part 5

You now deeply understand:

```text
The return keyword
The critical difference between print and return
The concept of None
Returning single and multiple values
Early exits
How to store and use returned values
```

Next, we will look exactly at what happens in the computer's memory when a function runs.

