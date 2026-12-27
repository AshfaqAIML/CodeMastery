---
lesson_id: ADVANCED-PYTHON-CH02-L03
title: "Part 10: FUNCTIONS AS OBJECTS"
chapter_id: ADVANCED-PYTHON-CH02
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 3
original_slug: "part-10-functions-as-objects"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

In Python, functions are not just “actions”.

They are also **objects**.

That means you can treat functions like values.

You can:

```text
assign a function to a variable
pass a function to another function
return a function from a function
store functions in lists
store functions in dictionaries
```

This is a very important Python idea.

---

# 2. Why This Matters

Many advanced Python features depend on this idea:

```text
callbacks
event handling
sorting with custom logic
decorators
functional programming
plugin systems
command patterns
```

For example, later you may write:

```python
students.sort(key=get_name)
```

Here, `get_name` is a function being passed as a value.

---

# 3. Real-World Analogy

Think of tools in a toolbox.

```text
Hammer
Screwdriver
Wrench
```

You can:

```text
pick a tool
hand a tool to someone
store a tool in a box
choose which tool to use
```

In Python, functions can be treated like tools.

```text
function = tool
variable = label on the tool
list/dictionary = toolbox
```

---

# 4. Another Analogy

Think of a TV remote.

The remote has buttons.

```text
Power button
Volume button
Menu button
```

You can refer to a button without pressing it.

Pressing the button makes it do something.

In Python:

```text
greet     -> refers to the function
greet()   -> presses the button / calls the function
```

---

# 5. Basic Example

```python
def greet():
    print("Hello")

message = greet
message()
```

Output:

```text
Hello
```

This may feel strange at first.

Let’s break it down carefully.

---

# 6. Line-by-Line Explanation

## Lines 1–2

```python
def greet():
    print("Hello")
```

This creates a function object.

The function object has the name:

```python
greet
```

---

## Line 3

```python
message = greet
```

This does **not** call the function.

There are no parentheses.

It means:

```text
Make the variable message refer to the same function object as greet.
```

Visual:

```text
greet    ───► function object
message  ───► same function object
```

---

## Line 4

```python
message()
```

This calls the function using the variable `message`.

Because `message` refers to the function, this works.

Output:

```text
Hello
```

---

# 7. Important Difference

These are different:

```python
message = greet
```

and:

```python
message = greet()
```

## First version

```python
message = greet
```

`message` becomes the function itself.

---

## Second version

```python
message = greet()
```

Python calls `greet()`.

The function runs.

Since `greet()` has no `return`, it returns:

```python
None
```

So `message` becomes `None`.

Example:

```python
def greet():
    print("Hello")

message = greet()
print(message)
```

Output:

```text
Hello
None
```

---

# 8. Visual Comparison

## Assigning the function

```python
message = greet
```

```text
greet    ───► function object
message  ───► function object
```

---

## Assigning the result of calling the function

```python
message = greet()
```

```text
greet() runs
returns None
message  ───► None
```

---

# 9. Functions Have a Type

You can check that a function is an object.

```python
def greet():
    print("Hello")

print(type(greet))
```

Output:

```text
<class 'function'>
```

So in Python, a function is a value of type:

```text
function
```

---

# 10. Assigning Functions to Variables

You can give functions new names.

```python
def say_hello():
    print("Hello")

talk = say_hello

talk()
say_hello()
```

Output:

```text
Hello
Hello
```

Both names refer to the same function.

Visual:

```text
say_hello ───► function object
talk      ───► same function object
```

---

# 11. Passing Functions to Other Functions

Since functions are objects, you can pass them as arguments.

Example:

```python
def greet():
    print("Hello")

def run_twice(func):
    func()
    func()

run_twice(greet)
```

Output:

```text
Hello
Hello
```

---

# 12. Line-by-Line Explanation

## Function Definition

```python
def greet():
    print("Hello")
```

Creates a function named `greet`.

---

## Another Function

```python
def run_twice(func):
    func()
    func()
```

This function expects another function as its argument.

The parameter:

```python
func
```

will hold a function object.

---

## Function Call

```python
run_twice(greet)
```

Here:

```text
greet is passed as an argument
```

Important:

```python
greet
```

not:

```python
greet()
```

We are passing the function itself, not calling it yet.

---

# 13. Execution Flow

Call:

```python
run_twice(greet)
```

Inside `run_twice`:

```text
func = greet
```

Then:

```python
func()
```

calls:

```python
greet()
```

Output:

```text
Hello
```

Then again:

```python
func()
```

Output:

```text
Hello
```

---

# 14. Visual Diagram

```text
run_twice(greet)
       ↓
func = greet
       ↓
func()
       ↓
Hello
       ↓
func()
       ↓
Hello
```

---

# 15. Passing Different Functions

```python
def greet():
    print("Hello")

def welcome():
    print("Welcome to Python")

def run_twice(func):
    func()
    func()

run_twice(greet)
run_twice(welcome)
```

Output:

```text
Hello
Hello
Welcome to Python
Welcome to Python
```

The same `run_twice` function can work with different behaviors.

This is powerful.

---

# 16. Why Pass Functions?

Passing functions allows you to write flexible code.

Instead of writing:

```python
def run_greet_twice():
    greet()
    greet()

def run_welcome_twice():
    welcome()
    welcome()
```

You write one general function:

```python
def run_twice(func):
    func()
    func()
```

Then pass whatever function you want.

This reduces repetition.

---

# 17. Functions Can Be Used in Conditions

Because functions are objects, you can check them.

```python
def greet():
    print("Hello")

if greet:
    print("This function exists")
```

Output:

```text
This function exists
```

This is not commonly needed for beginners, but it shows functions are values.

---

# 18. Returning Functions from Functions

A function can return another function.

Example:

```python
def get_greeting_function():
    def greet():
        print("Hello")

    return greet

my_function = get_greeting_function()
my_function()
```

Output:

```text
Hello
```

---

# 19. Line-by-Line Explanation

## Outer Function

```python
def get_greeting_function():
```

This function will return another function.

---

## Inner Function

```python
    def greet():
        print("Hello")
```

This defines a function inside another function.

It does not run yet.

---

## Return Statement

```python
    return greet
```

This returns the function object `greet`.

Important:

```python
return greet
```

not:

```python
return greet()
```

So we return the function itself.

---

## Calling the Outer Function

```python
my_function = get_greeting_function()
```

This calls `get_greeting_function`.

It returns the inner function.

So:

```text
my_function becomes the inner greet function
```

---

## Calling the Returned Function

```python
my_function()
```

This runs the returned function.

Output:

```text
Hello
```

---

# 20. Visual Diagram

```text
get_greeting_function()
          ↓
returns greet function
          ↓
my_function = greet
          ↓
my_function()
          ↓
Hello
```

---

# 21. Returning Different Functions Based on Conditions

Example:

```python
def get_english_greeting():
    def greet():
        print("Hello")
    return greet

def get_urdu_greeting():
    def greet():
        print("Assalam-o-Alaikum")
    return greet

def choose_greeting(language):
    if language == "english":
        return get_english_greeting()
    else:
        return get_urdu_greeting()

greeting = choose_greeting("urdu")
greeting()
```

Output:

```text
Assalam-o-Alaikum
```

This shows how functions can be selected and returned dynamically.

---

# 22. Storing Functions in Lists

You can store functions in a list.

```python
def greet():
    print("Hello")

def welcome():
    print("Welcome")

def goodbye():
    print("Goodbye")

actions = [greet, welcome, goodbye]

for action in actions:
    action()
```

Output:

```text
Hello
Welcome
Goodbye
```

---

# 23. Explanation

```python
actions = [greet, welcome, goodbye]
```

This list contains three function objects.

Not the results.

So we do not write:

```python
actions = [greet(), welcome(), goodbye()]
```

That would call the functions immediately.

We write:

```python
actions = [greet, welcome, goodbye]
```

Then later:

```python
action()
```

calls each function.

---

# 24. Storing Functions in Dictionaries

This is extremely useful.

Example:

```python
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

operations = {
    "add": add,
    "subtract": subtract,
    "multiply": multiply
}

result = operations["add"](2, 3)
print(result)
```

Output:

```text
5
```

---

# 25. Explanation

```python
operations = {
    "add": add,
    "subtract": subtract,
    "multiply": multiply
}
```

The dictionary values are function objects.

Then:

```python
operations["add"]
```

gives the `add` function.

Adding parentheses:

```python
operations["add"](2, 3)
```

calls it.

So:

```python
operations["add"](2, 3)
```

is like:

```python
add(2, 3)
```

---

# 26. Practical Example: Simple Command System

```python
def start():
    print("Starting...")

def stop():
    print("Stopping...")

def restart():
    print("Restarting...")

commands = {
    "start": start,
    "stop": stop,
    "restart": restart
}

user_choice = "start"

commands[user_choice]()
```

Output:

```text
Starting...
```

This is a simple command dispatcher.

Very common pattern in real programs.

---

# 27. Practical Example: Menu System

```python
def add_student():
    print("Adding student")

def view_students():
    print("Viewing students")

def exit_app():
    print("Exiting app")

menu = {
    "1": add_student,
    "2": view_students,
    "3": exit_app
}

choice = "2"
menu[choice]()
```

Output:

```text
Viewing students
```

This avoids many `if/elif` statements.

---

# 28. Functions as Objects and `return`

Remember:

```python
return func
```

returns the function.

```python
return func()
```

calls the function and returns its result.

Example:

```python
def greet():
    return "Hello"

def get_function():
    return greet

def get_result():
    return greet()
```

Now:

```python
x = get_function()
print(x)
print(x())
```

Output:

```text
<function greet at some memory address>
Hello
```

But:

```python
y = get_result()
print(y)
```

Output:

```text
Hello
```

---

# 29. Common Beginner Mistake 1

## Mistake

Calling a function when you meant to assign it.

Incorrect:

```python
def greet():
    print("Hello")

message = greet()
message()
```

Error:

```text
TypeError: 'NoneType' object is not callable
```

Why?

Because:

```python
greet()
```

runs the function and returns `None`.

So:

```python
message = None
```

Then:

```python
message()
```

tries to call `None`.

Correct:

```python
message = greet
message()
```

---

# 30. Common Beginner Mistake 2

## Mistake

Forgetting parentheses when you want to call the function.

Incorrect:

```python
def greet():
    print("Hello")

greet
```

This does not print anything.

Correct:

```python
greet()
```

Remember:

```text
greet     -> function object
greet()   -> function call
```

---

# 31. Common Beginner Mistake 3

## Mistake

Passing the result instead of the function.

Incorrect:

```python
def greet():
    print("Hello")

def run_twice(func):
    func()
    func()

run_twice(greet())
```

Error.

Why?

Because `greet()` runs first and returns `None`.

So Python tries to do:

```python
run_twice(None)
```

Then inside:

```python
func()
```

becomes:

```python
None()
```

which fails.

Correct:

```python
run_twice(greet)
```

---

# 32. Common Beginner Mistake 4

## Mistake

Storing function results in a list instead of functions.

Incorrect if you want to call later:

```python
def greet():
    print("Hello")

def welcome():
    print("Welcome")

actions = [greet(), welcome()]
```

This calls both functions immediately.

The list becomes:

```python
[None, None]
```

Correct:

```python
actions = [greet, welcome]
```

Then call later:

```python
for action in actions:
    action()
```

---

# 33. Common Beginner Mistake 5

## Mistake

Overwriting a function name accidentally.

```python
def greet():
    print("Hello")

greet = greet()
```

Now `greet` is no longer the function.

It is `None`.

Then this fails:

```python
greet()
```

Error:

```text
TypeError: 'NoneType' object is not callable
```

Be careful not to overwrite function names.

---

# 34. Real-World Usage

Functions as objects are used in many real Python situations.

---

## Sorting

```python
students = [
    {"name": "Ali", "marks": 80},
    {"name": "Sara", "marks": 95}
]

def get_marks(student):
    return student["marks"]

students.sort(key=get_marks)
print(students)
```

Output:

```text
[{'name': 'Ali', 'marks': 80}, {'name': 'Sara', 'marks': 95}]
```

Here, `get_marks` is passed as a function.

---

## Event Handling

```python
def on_button_click():
    print("Button clicked")

button.on_click = on_button_click
```

This is common in GUI and web frameworks.

---

## Plugins

```python
commands = {
    "start": start_function,
    "stop": stop_function
}
```

Programs can choose behavior dynamically.

---

## Decorators

Later, you will learn decorators.

They are built heavily on functions returning functions.

---

# 35. Mental Model

```text
Function
   ↓
an object that can be stored, passed, and returned
```

Important distinction:

```text
function_name     -> the function object
function_name()   -> the result of calling the function
```

---

# 36. Summary Table

| Code | Meaning |
|---|---|
| `greet` | Refers to the function object |
| `greet()` | Calls the function |
| `x = greet` | Assigns the function object to `x` |
| `x = greet()` | Calls function and assigns its return value |
| `run(greet)` | Passes function as argument |
| `return greet` | Returns function object |
| `return greet()` | Returns result of calling function |
| `[greet]` | List containing function object |
| `[greet()]` | List containing result of call |

---

# 37. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Write a function:

```python
def say_hello():
```

It should print:

```text
Hello
```

Assign it to a variable named `talk`.

Then call it using `talk()`.

---

### Exercise 2

Predict the output:

```python
def greet():
    print("Hello")

x = greet
x()
```

---

### Exercise 3

Predict the output:

```python
def greet():
    print("Hello")

x = greet()
print(x)
```

---

## Level 2 — Intermediate

### Exercise 4

Write a function:

```python
def run_twice(func):
```

It should call `func` two times.

Test it with a function that prints:

```text
Python is fun
```

---

### Exercise 5

Write two functions:

```python
def say_hello():
    print("Hello")

def say_welcome():
    print("Welcome")
```

Store them in a list named `messages`.

Use a loop to call each function.

Expected output:

```text
Hello
Welcome
```

---

### Exercise 6

Write three functions:

```python
def add(a, b):
def subtract(a, b):
def multiply(a, b):
```

Store them in a dictionary:

```python
operations = {
    "add": add,
    "subtract": subtract,
    "multiply": multiply
}
```

Call:

```python
operations["subtract"](10, 4)
```

Expected output:

```text
6
```

---

## Level 3 — Challenge

### Exercise 7

Build a simple command system.

Create functions:

```python
def start():
    print("Starting")

def stop():
    print("Stopping")

def restart():
    print("Restarting")
```

Store them in:

```python
commands = {
    "start": start,
    "stop": stop,
    "restart": restart
}
```

Then call:

```python
commands["restart"]()
```

Expected output:

```text
Restarting
```

---

### Exercise 8

Write a function:

```python
def choose_operation(operation_name):
```

If `operation_name` is `"add"`, return the `add` function.

If it is `"subtract"`, return the `subtract` function.

Then use it like this:

```python
operation = choose_operation("add")
result = operation(2, 3)
print(result)
```

Expected output:

```text
5
```

---

# 38. Interview Questions

---

## Question 1

What does it mean that functions are objects in Python?

Expected answer:

> It means functions can be assigned to variables, passed as arguments, returned from other functions, and stored in data structures.

---

## Question 2

What is the difference between `greet` and `greet()`?

Expected answer:

> `greet` refers to the function object. `greet()` calls the function.

---

## Question 3

What is the output of this code?

```python
def greet():
    print("Hello")

x = greet
x()
```

Expected answer:

```text
Hello
```

Because `x` refers to the function.

---

## Question 4

What is wrong with this code?

```python
def greet():
    print("Hello")

x = greet()
x()
```

Expected answer:

> `greet()` returns `None`, so `x` becomes `None`. Then `x()` fails because `None` is not callable.

---

## Question 5

How can you pass a function as an argument?

Expected answer:

> Pass the function name without parentheses, such as `run_twice(greet)`.

---

## Question 6

How can a function return another function?

Expected answer:

> Use `return function_name` without parentheses.

Example:

```python
return greet
```

---

## Question 7

Why are functions stored in dictionaries useful?

Expected answer:

> They allow programs to choose behavior dynamically, such as command systems and menus.

---

## Question 8

What is a callback in simple terms?

Expected answer:

> A callback is a function passed to another function or system to be executed later when needed.

---

# End of Part 10

You now understand:

```text
functions are objects
assigning functions to variables
passing functions to functions
returning functions from functions
storing functions in lists and dictionaries
difference between function object and function call
```

