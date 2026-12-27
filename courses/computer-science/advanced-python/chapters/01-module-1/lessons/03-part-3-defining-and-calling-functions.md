---
lesson_id: ADVANCED-PYTHON-CH01-L03
title: "Part 3: DEFINING AND CALLING FUNCTIONS"
chapter_id: ADVANCED-PYTHON-CH01
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 3
original_slug: "part-3-defining-and-calling-functions"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

In this part, we focus on two very important ideas:

```text
1. Defining a function
2. Calling a function
```

These are not the same thing.

Defining a function means:

> Python creates the function and remembers its name and body.

Calling a function means:

> Python actually runs the code inside the function.

This distinction is extremely important.

Many beginners think that once a function is defined, it runs automatically.

It does not.

A function runs only when you call it.

---

# 2. Why Do We Separate Definition and Calling?

Python needs to know two different things:

```text
What the function is.
When to run the function.
```

The definition tells Python:

> Here is a function. This is its name. This is what it can do.

The call tells Python:

> Run that function now.

This separation is powerful because you can define a function once and call it many times.

Example idea:

```text
Define once:
    greet()

Call many times:
    greet()
    greet()
    greet()
```

This gives you reusable behavior.

---

# 3. Real-World Analogy

Think of a TV remote control.

The buttons on the remote are already set up.

For example:

```text
Power button
Volume Up button
Volume Down button
```

Pressing the button is like calling a function.

```text
Button exists       -> function definition
Pressing the button -> function call
```

If you never press the button, nothing happens.

Similarly, if you define a function but never call it, the function body does not run.

---

# 4. Another Real-World Analogy

Think of a recipe.

Writing the recipe:

```text
Recipe: Make Tea
1. Boil water
2. Add tea leaves
3. Add milk
4. Serve
```

This is like defining a function.

You are not making tea yet.

You are only storing the instructions.

Using the recipe:

```text
Make tea now
```

This is like calling the function.

Now the steps are performed.

---

# 5. Syntax

The basic syntax for defining a function is:

```python
def function_name():
    # function body
```

The basic syntax for calling a function is:

```python
function_name()
```

Let’s break down every piece.

---

# 6. The `def` Keyword

```python
def
```

`def` is a Python keyword.

It tells Python:

> I am defining a function.

You do not need to create a function manually in some complicated way.

You simply start with:

```python
def
```

---

# 7. The Function Name

Example:

```python
def greet():
```

Here, the function name is:

```python
greet
```

The name should describe what the function does.

Good examples:

```python
show_menu()
print_report()
calculate_total()
validate_age()
get_student_name()
```

Weak examples:

```python
abc()
do_stuff()
my_function()
test123()
```

A good function name makes your program easier to understand.

---

# 8. Parentheses

```python
def greet():
```

The parentheses are:

```python
()
```

Right now, they are empty.

That means the function does not receive any input.

Later, you will learn parameters:

```python
def greet(name):
```

But for now, empty parentheses mean:

> This function needs no extra information to run.

---

# 9. The Colon

```python
def greet():
```

The colon:

```python
:
```

tells Python:

> A block of code is starting.

Python uses this in other places too, such as:

```python
if age >= 18:
```

and:

```python
for item in items:
```

So the colon means:

> The body of this structure begins next.

---

# 10. The Function Body

Example:

```python
def greet():
    print("Hello")
```

The body is:

```python
print("Hello")
```

This is the code that will run when the function is called.

The body must be indented.

Usually we use four spaces:

```python
def greet():
    print("Hello")
```

---

# 11. Indentation

Indentation is very important in Python.

It tells Python which lines belong to the function.

Correct:

```python
def greet():
    print("Hello")
```

Incorrect:

```python
def greet():
print("Hello")
```

This gives an error:

```text
IndentationError: expected an indented block
```

Why?

Because Python expects the function body to be indented.

Think of indentation like this:

```text
def greet():
    I belong to greet.
    I also belong to greet.

I do not belong to greet.
```

---

# 12. Smallest Working Example

```python
def greet():
    print("Hello")

greet()
```

Output:

```text
Hello
```

This is the simplest complete function program.

---

# 13. Line-by-Line Explanation

## Line 1

```python
def greet():
```

This defines a function named `greet`.

It does not run the function.

It only creates it.

---

## Line 2

```python
    print("Hello")
```

This is the function body.

It is indented, so Python knows it belongs to `greet`.

It still does not run yet.

---

## Line 3

```python
greet()
```

This calls the function.

Now Python runs the function body.

---

# 14. Defining vs Calling

This is the heart of Part 3.

## Defining

```python
def greet():
    print("Hello")
```

This means:

```text
Create a function named greet.
```

## Calling

```python
greet()
```

This means:

```text
Run the function named greet.
```

So:

```text
def greet():    creates the function
greet()         executes the function
```

---

# 15. What Happens If We Only Define the Function?

Code:

```python
def greet():
    print("Hello")
```

Output:

```text
Nothing
```

Why?

Because the function was defined, but never called.

Python does not run the function body automatically.

You must call it.

---

# 16. What Happens If We Call the Function?

Code:

```python
def greet():
    print("Hello")

greet()
```

Output:

```text
Hello
```

Now Python runs the body.

---

# 17. Execution Flow

Let’s look at exactly what Python does.

Code:

```python
def greet():
    print("Hello")

greet()
```

Execution:

```text
Step 1:
Python starts reading the program from top to bottom.

Step 2:
Python sees:
def greet():
    print("Hello")

Python creates a function named greet.
It remembers the function body.
It does not execute print("Hello") yet.

Step 3:
Python sees:
greet()

Python understands:
"Call the function named greet."

Step 4:
Python enters the function body.

Step 5:
Python runs:
print("Hello")

Step 6:
Output appears:
Hello

Step 7:
The function body finishes.

Step 8:
Python goes back to the place where the function was called.

Step 9:
The program ends.
```

---

# 18. Visual Execution Flow

```text
Program starts
     ↓
Python reads:
def greet():
    print("Hello")
     ↓
Function greet is created
     ↓
Python reads:
greet()
     ↓
Python enters greet()
     ↓
Runs:
print("Hello")
     ↓
Output:
Hello
     ↓
Function finishes
     ↓
Program continues
```

---

# 19. More Detailed Execution Example

Let’s add normal code before and after the function.

```python
print("Before")

def greet():
    print("Hello")

print("After definition")

greet()

print("After call")
```

Output:

```text
Before
After definition
Hello
After call
```

Let’s understand this carefully.

---

## Step-by-Step

### Step 1

```python
print("Before")
```

Output:

```text
Before
```

---

### Step 2

```python
def greet():
    print("Hello")
```

Python defines the function.

No output appears.

---

### Step 3

```python
print("After definition")
```

Output:

```text
After definition
```

---

### Step 4

```python
greet()
```

Python calls the function.

Inside the function:

```python
print("Hello")
```

Output:

```text
Hello
```

---

### Step 5

```python
print("After call")
```

Output:

```text
After call
```

---

# 20. Very Important Observation

The function body did not run when the function was defined.

It ran only when the function was called.

This is one of the most important beginner ideas.

```text
Definition = creation
Call       = execution
```

---

# 21. A Function Can Be Called Multiple Times

Example:

```python
def greet():
    print("Hello")

greet()
greet()
greet()
```

Output:

```text
Hello
Hello
Hello
```

The function body is written once.

But it runs three times.

This is code reuse.

---

# 22. A Function Can Have Multiple Lines

A function body can contain many lines.

Example:

```python
def welcome_user():
    print("Welcome to Python")
    print("Functions help organize code")
    print("Keep practicing")

welcome_user()
```

Output:

```text
Welcome to Python
Functions help organize code
Keep practicing
```

All indented lines belong to the function.

---

# 23. Indentation Decides What Belongs to the Function

Look carefully.

## Example 1

```python
def greet():
    print("Hello")
    print("Welcome")

greet()
```

Output:

```text
Hello
Welcome
```

Why?

Because both print statements are indented.

Both belong to `greet`.

---

## Example 2

```python
def greet():
    print("Hello")

print("Welcome")

greet()
```

Output:

```text
Welcome
Hello
```

Why?

Because only:

```python
print("Hello")
```

belongs to the function.

This line:

```python
print("Welcome")
```

is outside the function.

It runs before `greet()` is called.

---

# 24. Function Ends When Its Body Ends

For now, a simple function finishes when Python reaches the end of its indented body.

Example:

```python
def greet():
    print("Hello")

greet()
print("Done")
```

Output:

```text
Hello
Done
```

Execution:

```text
Call greet()
Enter function
Print Hello
Function ends
Print Done
```

Later, you will learn that `return` can also end a function.

But for now, just understand:

> When the function body is finished, the function ends.

---

# 25. Function Calls Can Appear Anywhere After Definition

Once a function is defined, you can call it later in the program.

Example:

```python
def greet():
    print("Hello")

print("A")
greet()
print("B")
greet()
print("C")
```

Output:

```text
A
Hello
B
Hello
C
```

The function can be called whenever needed.

---

# 26. Define Before Calling

A function must be defined before it is called.

This works:

```python
def greet():
    print("Hello")

greet()
```

This does not work:

```python
greet()

def greet():
    print("Hello")
```

Error:

```text
NameError: name 'greet' is not defined
```

Why?

Because Python executes from top to bottom.

When Python reaches:

```python
greet()
```

the function has not been created yet.

---

# 27. Function Name Without Parentheses

This is an important detail.

```python
greet
```

This refers to the function itself.

It does not call the function.

```python
greet()
```

This calls the function.

For now, just remember:

```text
greet     -> refers to the function
greet()   -> runs the function
```

You will learn more about this later when we study functions as objects.

---

# 28. Common Beginner Mistake 1

## Mistake

Forgetting parentheses when calling the function.

```python
def greet():
    print("Hello")

greet
```

Output:

```text
Nothing useful is printed as a result of calling the function.
```

The function did not run.

## Correct Version

```python
def greet():
    print("Hello")

greet()
```

Output:

```text
Hello
```

---

# 29. Common Beginner Mistake 2

## Mistake

Wrong indentation.

```python
def greet():
print("Hello")
```

Error:

```text
IndentationError: expected an indented block
```

## Correct Version

```python
def greet():
    print("Hello")
```

The function body must be indented.

---

# 30. Common Beginner Mistake 3

## Mistake

Calling a function before defining it.

```python
greet()

def greet():
    print("Hello")
```

Error:

```text
NameError: name 'greet' is not defined
```

## Correct Version

```python
def greet():
    print("Hello")

greet()
```

---

# 31. Common Beginner Mistake 4

## Mistake

Thinking the function runs automatically.

```python
def greet():
    print("Hello")
```

Beginner expectation:

```text
Hello
```

Actual output:

```text
Nothing
```

## Correct Understanding

A function only runs when called.

```python
def greet():
    print("Hello")

greet()
```

Output:

```text
Hello
```

---

# 32. Common Beginner Mistake 5

## Mistake

Confusing function name and function call.

These are different:

```python
greet
```

and:

```python
greet()
```

The first one is just the function name.

The second one is a function call.

If you want the function to do something, use:

```python
greet()
```

---

# 33. Function Naming Rules

Function names should be:

```text
clear
simple
meaningful
usually lowercase
```

Good:

```python
show_menu()
calculate_total()
print_report()
get_name()
check_age()
```

Avoid:

```python
x()
f()
do()
stuff()
my_function_123()
```

Function names often start with verbs because functions usually do something.

Examples:

```text
show
print
calculate
validate
get
set
check
create
update
delete
```

---

# 34. Why This Matters in Real Programs

Real Python programs are full of functions.

Examples:

## Menu system

```python
def show_menu():
    print("1. Add Student")
    print("2. View Students")
    print("3. Exit")

show_menu()
```

## Report system

```python
def print_report_header():
    print("Student Report")
    print("==============")

print_report_header()
```

## Game action

```python
def start_game():
    print("Game started")

start_game()
```

Functions allow you to name actions and reuse them.

---

# 35. Mental Model for Part 3

Keep this mental model:

```text
Function Definition
        ↓
Creates behavior

Function Call
        ↓
Runs behavior
```

Another mental model:

```text
def greet():
    print("Hello")

greet()
```

```text
def greet():     -> write the instructions
greet()          -> use the instructions
```

---

# 36. Practice

Attempt these before moving forward.

Do not worry about solutions.

Try first.

---

## Level 1 — Beginner

### Exercise 1

Write a function named `say_hello`.

It should print:

```text
Hello
```

Call it once.

---

### Exercise 2

Write a function named `say_hello_twice`.

Inside the function, print:

```text
Hello
Hello
```

Call the function once.

---

### Exercise 3

Write a function named `show_menu`.

It should print:

```text
1. Add
2. View
3. Exit
```

Call the function.

---

## Level 2 — Intermediate

### Exercise 4

Predict the output:

```python
print("A")

def test():
    print("B")

print("C")

test()

print("D")
```

---

### Exercise 5

Write a function named `print_line`.

It should print:

```text
-------------------------
```

Then use it to produce this output:

```text
-------------------------
Student System
-------------------------
```

---

### Exercise 6

Write two functions:

```python
print_header()
print_footer()
```

`print_header()` should print:

```text
Welcome
```

`print_footer()` should print:

```text
Goodbye
```

Call both functions so the output is:

```text
Welcome
Goodbye
```

---

## Level 3 — Challenge

### Exercise 7

Write three functions:

```python
print_top()
print_middle()
print_bottom()
```

They should produce this output when called in order:

```text
**********
Welcome
**********
```

---

### Exercise 8

Predict the output:

```python
def greet():
    print("Hello")

print("Start")
greet()
print("End")
greet()
```

---

# 37. Interview Questions

---

## Question 1

What is the difference between defining a function and calling a function?

Expected answer:

> Defining a function creates it. Calling a function runs it.

---

## Question 2

Does the function body run when the function is defined?

Expected answer:

> No. The function body runs only when the function is called.

---

## Question 3

What is wrong with this code?

```python
show_message()

def show_message():
    print("Hello")
```

Expected answer:

> The function is called before it is defined.

---

## Question 4

What is wrong with this code?

```python
def greet():
    print("Hello")

greet
```

Expected answer:

> The function is not called because parentheses are missing.

---

## Question 5

Why is indentation important in functions?

Expected answer:

> Indentation tells Python which lines belong to the function body.

---

# End of Part 3

You have now deeply covered:

```text
def
function name
parentheses
function body
indentation
function call
execution flow
definition vs call
common beginner mistakes
```

