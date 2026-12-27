---
lesson_id: ADVANCED-PYTHON-CH02-L01
title: "Part 8: VARIABLE SCOPE"
chapter_id: ADVANCED-PYTHON-CH02
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 1
original_slug: "part-8-variable-scope"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

**Scope** means:

> Where a variable can be seen and used in your program.

Some variables exist only inside a function.

Some variables exist in the whole file.

Some variables exist inside nested functions.

Python has rules to decide:

```text
Which variable is Python talking about?
Where does Python look for a variable?
Can this function see that variable?
Can this function change that variable?
```

These rules are called **variable scope**.

---

# 2. Why Scope Exists

Imagine if every function could change every variable anywhere.

Large programs would become very dangerous.

Example:

```text
A variable called total exists.
One function changes it by accident.
Another function expects the old value.
The program breaks.
```

Scope protects your code.

It allows functions to have their own private workspace.

---

# 3. Real-World Analogy

Think of rooms in a house.

```text
House
 ├── Kitchen
 ├── Bedroom
 └── Office
```

A notebook in the kitchen is visible in the kitchen.

But someone in the bedroom may not see it.

Similarly:

```text
Variables inside a function are local to that function.
Variables outside functions are more widely visible.
```

---

# 4. Another Real-World Analogy

Think of a student’s exam paper.

The student writes notes on the paper during the exam.

When the exam ends, the paper is collected.

Those notes cannot be used by the next student.

A function’s local variables are like that temporary paper.

They exist only during the function call.

---

# 5. The Two Most Important Scope Types

For beginners, start with these two:

```text
1. Local scope
2. Global scope
```

---

# 6. Local Variables

A **local variable** is created inside a function.

Example:

```python
def show():
    message = "Hello"
    print(message)

show()
```

Output:

```text
Hello
```

Inside `show`, the variable `message` exists.

---

# 7. Local Variables Disappear After the Function Ends

Example:

```python
def show():
    message = "Hello"
    print(message)

show()
print(message)
```

Output:

```text
Hello
NameError: name 'message' is not defined
```

Why?

Because `message` was local to `show`.

After `show` finished, `message` disappeared.

---

# 8. Visualizing Local Scope

```text
Inside show():
    message = "Hello"

Outside show():
    message does not exist
```

Diagram:

```text
Function workspace
    message = "Hello"

Function ends
    workspace cleaned
```

---

# 9. Global Variables

A **global variable** is created outside functions.

Example:

```python
name = "Kamraan"

def show():
    print(name)

show()
```

Output:

```text
Kamraan
```

Here:

```text
name is defined outside the function.
show can read it.
```

---

# 10. Reading a Global Variable Inside a Function

This works:

```python
city = "Lahore"

def show_city():
    print(city)

show_city()
```

Output:

```text
Lahore
```

Python looks for `city`.

It does not find `city` inside `show_city`.

Then it looks outside.

It finds the global `city`.

---

# 11. Important Example You Asked About

You asked to understand this carefully:

```python
x = 10

def test():
    x = 20
    print(x)

test()
print(x)
```

Output:

```text
20
10
```

Let’s understand exactly why.

---

# 12. Step-by-Step Explanation

## Line 1

```python
x = 10
```

This creates a global variable:

```text
x = 10
```

---

## Lines 2–4

```python
def test():
    x = 20
    print(x)
```

This defines a function named `test`.

It has not run yet.

---

## Line 5

```python
test()
```

Python calls `test`.

---

## Inside `test`

```python
x = 20
```

This creates a **new local variable** named `x`.

It does not change the global `x`.

Inside the function:

```text
local x = 20
global x = 10
```

They are two separate variables.

---

## Inside `test`

```python
print(x)
```

Python prints the local `x`:

```text
20
```

---

## Function Ends

The local `x` disappears.

---

## Outside the Function

```python
print(x)
```

Now Python prints the global `x`:

```text
10
```

---

# 13. Visual Diagram

```text
Global scope:
    x = 10

test() starts:
    local x = 20
    print local x
    output: 20

test() ends:
    local x disappears

Global scope remains:
    x = 10
```

---

# 14. Assignment Creates a Local Variable

This is one of Python’s most important scope rules.

If you assign a value to a variable inside a function:

```python
x = 20
```

Python treats that variable as local by default.

Even if a global variable with the same name exists.

---

# 15. Reading Global Works

This works:

```python
x = 10

def show():
    print(x)

show()
```

Output:

```text
10
```

Because `show` does not assign to `x`.

It only reads it.

---

# 16. But Assigning Creates Local

This creates a local variable:

```python
x = 10

def change():
    x = 20
    print(x)

change()
print(x)
```

Output:

```text
20
10
```

The global `x` is not changed.

---

# 17. Common Beginner Confusion

Beginners often think:

> If I use the same variable name, I must be changing the same variable.

Not true.

Python can have:

```text
one global variable named x
one local variable named x
```

They are separate.

Like two people with the same name:

```text
Ali in classroom A
Ali in classroom B
```

They have the same name, but they are different people.

---

# 18. Modifying a Global Variable Inside a Function

If you want to change a global variable inside a function, you must use:

```python
global
```

Example:

```python
count = 0

def increment():
    global count
    count = count + 1

increment()
print(count)
```

Output:

```text
1
```

---

# 19. Without `global`, You Get an Error

Example:

```python
count = 0

def increment():
    count = count + 1

increment()
```

Error:

```text
UnboundLocalError: local variable 'count' referenced before assignment
```

Why?

Because Python sees:

```python
count = count + 1
```

It sees assignment to `count`.

So it thinks `count` is local.

But on the right side, it tries to use `count` before it has been assigned locally.

So Python raises an error.

---

# 20. How `global` Fixes It

```python
count = 0

def increment():
    global count
    count = count + 1

increment()
print(count)
```

Output:

```text
1
```

The line:

```python
global count
```

tells Python:

> Do not create a local `count`. Use the global `count`.

So:

```python
count = count + 1
```

changes the global variable.

---

# 21. Visualizing `global`

Without `global`:

```text
Global:
    count = 0

Inside increment:
    Python thinks count is local
    tries to use local count before assignment
    ERROR
```

With `global`:

```text
Global:
    count = 0

Inside increment:
    use global count
    count becomes 1

After function:
    count = 1
```

---

# 22. `global` Is Not Usually Recommended

You can use `global`, but use it carefully.

Too many global variables make programs harder to understand.

Example:

```python
total = 0

def add_to_total():
    global total
    total = total + 10
```

If many functions change `total`, it becomes hard to track what is happening.

Better style:

```python
def add_to_total(total):
    return total + 10

total = add_to_total(total)
```

This is cleaner and easier to test.

---

# 23. Mutating a Global List Is Different

This is a very important Python-specific detail.

Example:

```python
items = []

def add_item():
    items.append("Apple")

add_item()
print(items)
```

Output:

```text
['Apple']
```

Wait — why did this work without `global`?

Because we did not reassign `items`.

We only changed the list object.

---

# 24. Reassigning vs Mutating

This is reassigning:

```python
items = []
```

This changes the variable itself.

This requires `global` if the variable is global.

This is mutating:

```python
items.append("Apple")
```

This changes the object the variable refers to.

This does not require `global`.

---

# 25. Example of the Difference

## Mutation works

```python
names = []

def add_name():
    names.append("Kamraan")

add_name()
print(names)
```

Output:

```text
['Kamraan']
```

## Reassignment needs global

```python
names = []

def reset_names():
    names = []

reset_names()
```

This creates a local `names`.

It does not change the global `names`.

If you want to reassign the global variable, use:

```python
def reset_names():
    global names
    names = []
```

---

# 26. Local Scope in Different Function Calls

Each function call has its own local variables.

Example:

```python
def show(x):
    print(x)

show(10)
show(20)
```

Output:

```text
10
20
```

The parameter `x` in the first call is separate from the parameter `x` in the second call.

---

# 27. Same Variable Name in Different Functions

Example:

```python
def first():
    x = 10
    print(x)

def second():
    x = 20
    print(x)

first()
second()
```

Output:

```text
10
20
```

Each function has its own local `x`.

They do not interfere.

---

# 28. Nested Functions

Python allows functions inside functions.

Example:

```python
def outer():
    def inner():
        print("Hello")

    inner()

outer()
```

Output:

```text
Hello
```

Here, `inner` is defined inside `outer`.

---

# 29. Enclosing Scope

When a function is inside another function, the outer function creates an **enclosing scope**.

Example:

```python
def outer():
    x = 10

    def inner():
        print(x)

    inner()

outer()
```

Output:

```text
10
```

Why?

Because `inner` can see `x` from `outer`.

---

# 30. Visualizing Enclosing Scope

```text
outer scope:
    x = 10

inner looks for x:
    not local to inner
    found in enclosing scope
    x = 10
```

---

# 31. Changing an Enclosing Variable

If you want to change a variable from the enclosing function, use:

```python
nonlocal
```

Example:

```python
def outer():
    x = 10

    def inner():
        nonlocal x
        x = 20

    inner()
    print(x)

outer()
```

Output:

```text
20
```

---

# 32. Without `nonlocal`

Example:

```python
def outer():
    x = 10

    def inner():
        x = 20

    inner()
    print(x)

outer()
```

Output:

```text
10
```

Why?

Because inside `inner`:

```python
x = 20
```

creates a new local variable `x`.

It does not change the `x` from `outer`.

---

# 33. `global` vs `nonlocal`

This is a common interview topic.

## `global`

Used to access/change a variable in the global scope.

```python
x = 10

def change():
    global x
    x = 20
```

## `nonlocal`

Used to access/change a variable in the nearest enclosing scope.

```python
def outer():
    x = 10

    def inner():
        nonlocal x
        x = 20
```

---

# 34. Very Important Difference

```text
global   -> refers to module-level variable
nonlocal -> refers to variable in enclosing function
```

`nonlocal` cannot be used for global variables.

This will not work:

```python
x = 10

def test():
    nonlocal x
```

Error.

Because `x` is not in an enclosing function.

For global variables, use:

```python
global x
```

---

# 35. The LEGB Rule

Python uses the **LEGB rule** to find variables.

```text
L -> Local
E -> Enclosing
G -> Global
B -> Built-in
```

---

# 36. L — Local

Python first looks inside the current function.

Example:

```python
def test():
    x = 10
    print(x)

test()
```

Python finds `x` locally.

Output:

```text
10
```

---

# 37. E — Enclosing

If not found locally, Python looks in enclosing functions.

Example:

```python
def outer():
    x = 10

    def inner():
        print(x)

    inner()

outer()
```

Python finds `x` in `outer`.

Output:

```text
10
```

---

# 38. G — Global

If not found locally or in enclosing functions, Python looks globally.

Example:

```python
x = 10

def test():
    print(x)

test()
```

Python finds `x` globally.

Output:

```text
10
```

---

# 39. B — Built-in

If not found locally, enclosing, or globally, Python looks in built-ins.

Example:

```python
print(len([1, 2, 3]))
```

`len` is a built-in function.

Output:

```text
3
```

---

# 40. LEGB Visual Flow

When Python sees a variable name:

```text
Is it local?
    ↓ No
Is it in an enclosing function?
    ↓ No
Is it global?
    ↓ No
Is it built-in?
    ↓ No
NameError
```

---

# 41. Example of LEGB

```python
x = "global"

def outer():
    x = "enclosing"

    def inner():
        x = "local"
        print(x)

    inner()

outer()
```

Output:

```text
local
```

Why?

Because Python finds `x` locally first.

---

# 42. Remove Local `x`

```python
x = "global"

def outer():
    x = "enclosing"

    def inner():
        print(x)

    inner()

outer()
```

Output:

```text
enclosing
```

Python does not find `x` locally in `inner`.

It looks in the enclosing scope.

---

# 43. Remove Enclosing `x`

```python
x = "global"

def outer():
    def inner():
        print(x)

    inner()

outer()
```

Output:

```text
global
```

Python does not find `x` locally.

It does not find it in enclosing scope.

It finds it globally.

---

# 44. Remove Global `x`

```python
def outer():
    def inner():
        print(x)

    inner()

outer()
```

Error:

```text
NameError: name 'x' is not defined
```

Python looked:

```text
Local
Enclosing
Global
Built-in
```

and did not find `x`.

---

# 45. Built-in Names

Python has built-in names like:

```python
len
print
sum
max
min
range
list
dict
str
int
```

Example:

```python
print(len("Hello"))
```

Output:

```text
5
```

You can accidentally overwrite built-ins.

Example:

```python
len = 10
print(len)
```

Output:

```text
10
```

But now this may fail:

```python
print(len("Hello"))
```

Error:

```text
TypeError: 'int' object is not callable
```

So avoid using names like `list`, `str`, `len`, `sum` as variable names.

---

# 46. Loops and If Blocks Do Not Create New Scope

This surprises many beginners.

In Python, this creates a variable:

```python
for i in range(3):
    print(i)

print(i)
```

Output:

```text
0
1
2
2
```

The variable `i` still exists after the loop.

Why?

Because `for` loops do not create a new local scope in Python.

Functions do.

Classes have their own rules too, which we will discuss later.

---

# 47. Common Beginner Mistake 1

## Mistake

Trying to use a local variable outside the function.

Incorrect:

```python
def test():
    x = 10

test()
print(x)
```

Error:

```text
NameError: name 'x' is not defined
```

## Correct Version

Return the value:

```python
def test():
    x = 10
    return x

x = test()
print(x)
```

Output:

```text
10
```

---

# 48. Common Beginner Mistake 2

## Mistake

Trying to change a global variable without `global`.

Incorrect:

```python
count = 0

def increment():
    count = count + 1

increment()
```

Error:

```text
UnboundLocalError
```

## Correct Version

```python
count = 0

def increment():
    global count
    count = count + 1

increment()
print(count)
```

Output:

```text
1
```

But remember: using `global` too much is not ideal.

---

# 49. Common Beginner Mistake 3

## Mistake

Thinking assignment always changes the outside variable.

Incorrect understanding:

```python
x = 10

def test():
    x = 20

test()
print(x)
```

Some beginners expect:

```text
20
```

Actual output:

```text
10
```

Why?

Because `x = 20` inside `test` creates a local variable.

---

# 50. Common Beginner Mistake 4

## Mistake

Reading and assigning the same local variable in the wrong order.

Incorrect:

```python
x = 10

def test():
    print(x)
    x = 20

test()
```

Error:

```text
UnboundLocalError: local variable 'x' referenced before assignment
```

Why?

Because Python sees `x = 20` somewhere in the function.

So it treats `x` as local for the whole function.

Then:

```python
print(x)
```

tries to use the local `x` before it exists.

---

# 51. Common Beginner Mistake 5

## Mistake

Using `nonlocal` outside nested functions.

Incorrect:

```python
x = 10

def test():
    nonlocal x
    x = 20
```

Error.

Because `x` is global, not enclosing.

Correct if you want global:

```python
x = 10

def test():
    global x
    x = 20
```

---

# 52. Best Practice: Avoid Too Many Global Variables

Global variables can be useful, but too many cause problems.

Bad pattern:

```python
total = 0
name = ""
students = []
is_active = False
```

Many functions may change these.

This makes debugging difficult.

Better style:

```text
Pass values into functions.
Return values from functions.
Keep functions independent.
```

Example:

```python
def calculate_total(prices):
    total = 0
    for price in prices:
        total = total + price
    return total
```

This function does not depend on global state.

It is easier to test and reuse.

---

# 53. When Global Is Acceptable

Global variables are sometimes okay for:

```text
constants
configuration values
shared application state in small programs
```

Example:

```python
MAX_STUDENTS = 50
APP_NAME = "Student Manager"
```

By convention, constants are written in uppercase.

---

# 54. Real-World Usage

Scope appears everywhere.

## Web applications

Request data should usually stay local to request-handling functions.

## Data processing

Functions should receive data and return results.

## Games

Local variables store temporary state.

## OOP

Later, object attributes will store state:

```python
self.name = "Kamraan"
```

This often reduces the need for global variables.

---

# 55. Mental Model

```text
Local
    ↓
inside current function

Enclosing
    ↓
inside outer nested function

Global
    ↓
outside all functions in the file

Built-in
    ↓
provided by Python
```

---

# 56. Scope Summary Table

| Scope | Where It Exists | Example |
|---|---|---|
| Local | Inside a function | variable created in function |
| Enclosing | Outer nested function | variable in outer function |
| Global | Top level of file | variable outside functions |
| Built-in | Provided by Python | `len`, `print`, `sum` |

---

# 57. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Predict the output:

```python
x = 5

def show():
    x = 10
    print(x)

show()
print(x)
```

---

### Exercise 2

Predict the output:

```python
name = "Kamraan"

def greet():
    print("Hello", name)

greet()
```

---

### Exercise 3

Predict the output:

```python
def test():
    message = "Hello"
    print(message)

test()
```

Then explain why this fails:

```python
print(message)
```

---

## Level 2 — Intermediate

### Exercise 4

Predict the output:

```python
x = 10

def test():
    print(x)
    x = 20

test()
```

Explain the error.

---

### Exercise 5

Fix this code so it prints `1`:

```python
count = 0

def increment():
    count = count + 1

increment()
print(count)
```

---

### Exercise 6

Predict the output:

```python
items = []

def add_item():
    items.append("Apple")

add_item()
print(items)
```

Explain why it works without `global`.

---

## Level 3 — Challenge

### Exercise 7

Predict the output:

```python
x = "global"

def outer():
    x = "enclosing"

    def inner():
        x = "local"
        print(x)

    inner()

outer()

print(x)
```

---

### Exercise 8

Fix this code using `nonlocal`:

```python
def outer():
    x = 10

    def inner():
        x = 20

    inner()
    print(x)

outer()
```

Make it print:

```text
20
```

---

### Exercise 9

Write a function called `make_counter`.

It should contain:

```text
a local variable count starting at 0
an inner function called increment
```

The inner function should increase `count`.

Use `nonlocal`.

This is an advanced but very useful exercise.

---

# 58. Interview Questions

---

## Question 1

What is scope in Python?

Expected answer:

> Scope is the area of a program where a variable can be accessed or modified.

---

## Question 2

What is the LEGB rule?

Expected answer:

> LEGB is the order Python uses to look up names: Local, Enclosing, Global, Built-in.

---

## Question 3

What is the difference between a local variable and a global variable?

Expected answer:

> A local variable is created inside a function and exists only during that function call. A global variable is created outside functions and is visible throughout the module.

---

## Question 4

Why does this code fail?

```python
count = 0

def increment():
    count = count + 1
```

Expected answer:

> Because assigning to `count` inside the function makes it local. Python tries to read the local `count` before it has been assigned.

---

## Question 5

What does the `global` keyword do?

Expected answer:

> It tells Python to use the global variable instead of creating a local one.

---

## Question 6

What does the `nonlocal` keyword do?

Expected answer:

> It tells Python to use the variable from the nearest enclosing function scope, not create a local one.

---

## Question 7

What is the difference between `global` and `nonlocal`?

Expected answer:

> `global` refers to module-level variables. `nonlocal` refers to variables in an enclosing function.

---

## Question 8

Why can you append to a global list without using `global`?

Expected answer:

> Because appending mutates the object. It does not reassign the global variable itself.

---

## Question 9

Why is using too many global variables considered bad?

Expected answer:

> It makes code harder to understand, test, debug, and maintain because many functions can change shared state.

---

# End of Part 8

You now understand:

```text
local variables
global variables
scope
LEGB rule
global keyword
nonlocal keyword
nested function scope
common scope mistakes
best practices
```

