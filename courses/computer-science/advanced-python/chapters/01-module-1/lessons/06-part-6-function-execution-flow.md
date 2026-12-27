---
lesson_id: ADVANCED-PYTHON-CH01-L06
title: "Part 6: FUNCTION EXECUTION FLOW"
chapter_id: ADVANCED-PYTHON-CH01
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 6
original_slug: "part-6-function-execution-flow"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

In this part, we answer a very important question:

> What exactly happens inside Python when a function runs?

You already know:

```text
def creates a function
function_name() calls a function
parameters receive arguments
return sends a value back
```

Now we will slow down and understand the full journey:

```text
function definition
function call
arguments passed
local variables created
function body executed
return value generated
function ends
local variables disappear
```

This is one of the most important mental models in Python.

Once you understand this, functions, scope, debugging, recursion, and OOP methods become much easier.

---

# 2. Why This Matters

Many beginners can write this code:

```python
def add(a, b):
    return a + b

result = add(2, 3)
```

But if you ask:

```text
Where does a come from?
Where does b come from?
Where is result stored?
Why does a disappear after the function ends?
Why can I not use a outside the function?
```

They may not know.

This part fixes that.

---

# 3. Real-World Analogy

Think of a function like a worker in an office.

When you call a function, the worker:

```text
comes to the office
receives some files
does the work
gives back a result
leaves the office
```

While the worker is working, they have their own desk.

On that desk, they keep:

```text
parameters
local variables
temporary work
```

When the worker finishes, the desk is cleaned.

That temporary workspace is gone.

---

# 4. Another Real-World Analogy: Stack of Plates

Python keeps track of function calls using something called the **call stack**.

For now, think of it like a stack of plates.

```text
plate 1
plate 2
plate 3
```

You add plates to the top.

You remove plates from the top.

When a function is called, Python puts a new “function task” on top of the stack.

When the function finishes, Python removes it from the stack.

---

# 5. The Main Idea

When Python runs a program, it is always somewhere in the code.

Most of the time, it runs your code from top to bottom.

But when it sees a function call:

```python
greet()
```

Python says:

```text
Pause the current place.
Jump into greet.
Run greet.
When greet finishes, come back to where I paused.
Continue.
```

---

# 6. Smallest Example

```python
def greet():
    print("Hello")

print("Before")
greet()
print("After")
```

Output:

```text
Before
Hello
After
```

---

# 7. Line-by-Line Explanation

## Line 1

```python
def greet():
```

Python defines the function `greet`.

It does not run the body yet.

---

## Line 2

```python
    print("Hello")
```

This is stored as the function body.

Still not running yet.

---

## Line 3

```python
print("Before")
```

Python runs this.

Output:

```text
Before
```

---

## Line 4

```python
greet()
```

Python calls the function.

It jumps into the function body.

---

## Line 5

Inside the function:

```python
print("Hello")
```

Output:

```text
Hello
```

---

## Line 6

After the function ends, Python returns to the call site.

Then it runs:

```python
print("After")
```

Output:

```text
After
```

---

# 8. Execution Flow Diagram

```text
Program starts
     ↓
print("Before")
     ↓
greet() is called
     ↓
Enter greet
     ↓
print("Hello")
     ↓
greet finishes
     ↓
Return to original place
     ↓
print("After")
     ↓
Program ends
```

---

# 9. Function Definition vs Function Execution

This is still extremely important.

```python
def greet():
    print("Hello")
```

This is **definition time**.

Python creates the function.

```python
greet()
```

This is **execution time**.

Python runs the function.

---

# 10. What Is a Function Call?

A function call is an instruction to Python:

> Run this function now.

Example:

```python
greet()
```

The parentheses mean:

```text
execute the function
```

Without parentheses:

```python
greet
```

This only refers to the function.

It does not run it.

---

# 11. What Happens When a Function Has Parameters?

Let’s use this example:

```python
def greet(name):
    print("Hello", name)

greet("Kamraan")
```

Output:

```text
Hello Kamraan
```

---

# 12. Step-by-Step Execution with Parameters

## Step 1: Function Definition

```python
def greet(name):
    print("Hello", name)
```

Python creates the function.

It remembers:

```text
function name: greet
parameter: name
body: print("Hello", name)
```

No output yet.

---

## Step 2: Function Call

```python
greet("Kamraan")
```

Python starts calling `greet`.

The argument is:

```python
"Kamraan"
```

---

## Step 3: Parameter Becomes a Local Variable

Inside the function, Python creates a temporary variable:

```python
name = "Kamraan"
```

This variable exists inside the function call.

---

## Step 4: Function Body Runs

```python
print("Hello", name)
```

Since:

```python
name = "Kamraan"
```

this becomes:

```python
print("Hello", "Kamraan")
```

Output:

```text
Hello Kamraan
```

---

## Step 5: Function Ends

The function has no more lines to run.

It finishes.

---

## Step 6: Local Variables Disappear

The temporary variable `name` is gone.

If you try:

```python
print(name)
```

outside the function, and `name` was never created outside, you get:

```text
NameError: name 'name' is not defined
```

---

# 13. Visual Diagram

```text
greet("Kamraan")
       ↓
Create temporary workspace for greet
       ↓
name = "Kamraan"
       ↓
print("Hello", name)
       ↓
Output: Hello Kamraan
       ↓
Function ends
       ↓
Temporary workspace is cleaned
```

---

# 14. Local Variables

A **local variable** is a variable created inside a function.

It belongs to that function call.

Example:

```python
def show_secret():
    secret = 123
    print(secret)

show_secret()
```

Output:

```text
123
```

Inside the function, `secret` exists.

After the function ends, `secret` disappears.

---

# 15. Local Variables Cannot Be Used Outside

Example:

```python
def show_secret():
    secret = 123
    print(secret)

show_secret()
print(secret)
```

Output:

```text
123
NameError: name 'secret' is not defined
```

Why?

Because `secret` was local to `show_secret`.

It was destroyed when the function finished.

---

# 16. Visualizing Local Variables

```text
Inside show_secret:
    secret = 123

After show_secret ends:
    secret no longer exists
```

Think of it like a whiteboard.

```text
During function:
    whiteboard has secret = 123

After function:
    whiteboard is erased
```

---

# 17. Parameters Are Also Local

Parameters behave like local variables inside the function.

Example:

```python
def show_age(age):
    print(age)

show_age(22)
```

Inside the function:

```python
age = 22
```

After the function ends:

```python
age
```

does not exist unless it was created separately outside.

---

# 18. Example with Multiple Local Variables

```python
def calculate_total(price, quantity):
    total = price * quantity
    print("Total:", total)

calculate_total(100, 3)
```

Output:

```text
Total: 300
```

Inside the function:

```text
price = 100
quantity = 3
total = 300
```

After the function ends:

```text
price, quantity, total are gone
```

---

# 19. What Happens with `return`?

Example:

```python
def add(a, b):
    result = a + b
    return result

answer = add(2, 3)
print(answer)
```

Output:

```text
5
```

---

# 20. Step-by-Step Execution with `return`

## Step 1: Definition

```python
def add(a, b):
    result = a + b
    return result
```

Python creates the function.

---

## Step 2: Call

```python
answer = add(2, 3)
```

Python calls `add` with:

```text
a = 2
b = 3
```

---

## Step 3: Local Variables Created

Inside `add`:

```python
a = 2
b = 3
result = a + b
```

So:

```python
result = 5
```

---

## Step 4: Return Happens

```python
return result
```

This sends:

```python
5
```

back to the caller.

---

## Step 5: Function Ends

The function workspace is cleaned.

```text
a, b, result disappear
```

But the returned value `5` was already sent back.

---

## Step 6: Caller Receives Value

The original line:

```python
answer = add(2, 3)
```

effectively becomes:

```python
answer = 5
```

---

## Step 7: Print

```python
print(answer)
```

Output:

```text
5
```

---

# 21. Very Important Idea

The local variable `result` inside the function is not the same as the variable `answer` outside.

Inside:

```python
result = 5
```

Outside:

```python
answer = 5
```

The function returned the value `5`.

It did not return the variable itself.

Visual:

```text
Inside function:
    result = 5
         ↓
return 5
         ↓
Outside function:
    answer = 5
```

---

# 22. The Function Workspace

You can imagine each function call having its own workspace.

Example:

```python
def add(a, b):
    total = a + b
    return total

x = add(2, 3)
y = add(10, 20)
```

First call:

```text
Workspace for add(2, 3)
    a = 2
    b = 3
    total = 5
returns 5
workspace cleaned
```

Second call:

```text
Workspace for add(10, 20)
    a = 10
    b = 20
    total = 30
returns 30
workspace cleaned
```

Each call gets its own fresh workspace.

---

# 23. The Call Stack

Now we introduce the **call stack**.

Do not worry if this sounds technical.

The idea is simple.

Python keeps track of:

```text
where it currently is
which function is currently running
where it should return after a function finishes
```

It uses the call stack for this.

---

# 24. Call Stack Analogy

Imagine a stack of task cards.

```text
[ Main Program ]
```

When a function is called, Python adds a new card:

```text
[ Function greet ]
[ Main Program ]
```

When `greet` finishes, Python removes the top card:

```text
[ Main Program ]
```

Then Python continues where it left off.

---

# 25. Simple Call Stack Example

```python
def greet():
    print("Hello")

print("Before")
greet()
print("After")
```

Execution:

```text
Start:
[ Main Program ]

Python runs print("Before")

Python sees greet():
[ greet ]
[ Main Program ]

Inside greet:
print("Hello")

greet finishes:
[ Main Program ]

Python runs print("After")
```

---

# 26. Nested Function Calls

A function can call another function.

Example:

```python
def first():
    print("first start")
    second()
    print("first end")

def second():
    print("second")

first()
```

Output:

```text
first start
second
first end
```

---

# 27. Step-by-Step Nested Execution

## Step 1

Python defines both functions.

No output yet.

---

## Step 2

Python calls:

```python
first()
```

Call stack:

```text
[ first ]
[ Main Program ]
```

---

## Step 3

Inside `first`:

```python
print("first start")
```

Output:

```text
first start
```

---

## Step 4

Inside `first`, Python sees:

```python
second()
```

Python pauses `first` and calls `second`.

Call stack:

```text
[ second ]
[ first ]
[ Main Program ]
```

---

## Step 5

Inside `second`:

```python
print("second")
```

Output:

```text
second
```

---

## Step 6

`second` finishes.

Python removes `second` from the stack:

```text
[ first ]
[ Main Program ]
```

---

## Step 7

Python returns to `first` where it paused.

It runs:

```python
print("first end")
```

Output:

```text
first end
```

---

## Step 8

`first` finishes.

Python removes `first`:

```text
[ Main Program ]
```

Program ends.

---

# 28. Visual Call Stack

```text
Main Program
     ↓
call first()
     ↓
first starts
     ↓
call second()
     ↓
second starts
     ↓
second ends
     ↓
back to first
     ↓
first ends
     ↓
back to Main Program
```

---

# 29. Deeper Nested Example

```python
def step_one():
    print("Step 1 start")
    step_two()
    print("Step 1 end")

def step_two():
    print("Step 2 start")
    step_three()
    print("Step 2 end")

def step_three():
    print("Step 3")

step_one()
```

Output:

```text
Step 1 start
Step 2 start
Step 3
Step 2 end
Step 1 end
```

---

# 30. Stack for the Deeper Example

At the deepest point:

```text
[ step_three ]
[ step_two ]
[ step_one ]
[ Main Program ]
```

Then as functions finish:

```text
[ step_two ]
[ step_one ]
[ Main Program ]
```

Then:

```text
[ step_one ]
[ Main Program ]
```

Then:

```text
[ Main Program ]
```

---

# 31. Why the Call Stack Matters

The call stack helps Python know:

```text
which function is currently running
where to return after the function finishes
how nested calls are connected
where local variables live
```

Without it, Python would not know how to come back after a function call.

---

# 32. Function Calls Pause the Caller

This is a key idea.

When a function calls another function, the calling function pauses.

Example:

```python
def outer():
    print("A")
    inner()
    print("D")

def inner():
    print("B")
    print("C")

outer()
```

Output:

```text
A
B
C
D
```

While `inner` is running, `outer` is paused.

After `inner` finishes, `outer` continues.

---

# 33. Returning to the Caller

When a function returns, Python goes back to the place that called it.

Example:

```python
def add(a, b):
    return a + b

total = add(2, 3)
print(total)
```

Execution:

```text
Main program calls add(2, 3)
     ↓
add runs
     ↓
add returns 5
     ↓
Main program receives 5
     ↓
total = 5
```

---

# 34. A Function Call Is Replaced by Its Return Value

This is a very useful mental model.

Example:

```python
def add(a, b):
    return a + b

total = add(2, 3)
```

You can think of it like this:

```python
total = 5
```

Another example:

```python
def add(a, b):
    return a + b

print(add(2, 3))
```

You can think:

```python
print(5)
```

---

# 35. Using a Function Call Inside Another Function Call

Example:

```python
def add(a, b):
    return a + b

def double(x):
    return x * 2

result = double(add(2, 3))
print(result)
```

Output:

```text
10
```

Let’s understand carefully.

---

# 36. Step-by-Step for Nested Return Example

Code:

```python
result = double(add(2, 3))
```

Python must calculate the argument for `double`.

So first it calls:

```python
add(2, 3)
```

Inside `add`:

```text
a = 2
b = 3
return 5
```

Now the line becomes:

```python
result = double(5)
```

Then Python calls:

```python
double(5)
```

Inside `double`:

```text
x = 5
return 10
```

Now the line becomes:

```python
result = 10
```

Output:

```text
10
```

---

# 37. Visual Execution


```text
result = double(add(2, 3))
              ↓
         call add(2, 3)
              ↓
            returns 5
              ↓
       result = double(5)
              ↓
         call double(5)
              ↓
            returns 10
```

Now continue.

---

# 38. Completing the Execution Flow

After `double(5)` returns `10`, Python does this:

```text
result = 10
```

Then:

```python
print(result)
```

Output:

```text
10
```

Full visual:

```text
result = double(add(2, 3))
              ↓
         call add(2, 3)
              ↓
            returns 5
              ↓
       result = double(5)
              ↓
         call double(5)
              ↓
            returns 10
              ↓
          result = 10
              ↓
         print(result)
              ↓
              10
```

---

# 39. Important Idea: Python Evaluates the Inner Call First

When Python sees:

```python
double(add(2, 3))
```

it cannot run `double` immediately.

Why?

Because `double` needs an argument.

The argument is:

```python
add(2, 3)
```

So Python first calculates:

```python
add(2, 3)
```

That gives:

```python
5
```

Then Python calls:

```python
double(5)
```

This is very common in Python.

---

# 40. Function Execution Flow with `return` and Multiple Calls

Example:

```python
def add(a, b):
    return a + b

def double(x):
    return x * 2

first = add(2, 3)
second = double(first)

print(first)
print(second)
```

Output:

```text
5
10
```

Execution:

```text
first = add(2, 3)
    add returns 5
    first = 5

second = double(first)
    double receives 5
    double returns 10
    second = 10

print(first)
    5

print(second)
    10
```

This version is easier to read than:

```python
second = double(add(2, 3))
```

Both are valid.

For beginners, storing intermediate values is often clearer.

---

# 41. Each Function Call Has Its Own Workspace

This is extremely important.

Example:

```python
def add(a, b):
    total = a + b
    return total

x = add(2, 3)
y = add(10, 20)
```

First call:

```text
Workspace 1:
    a = 2
    b = 3
    total = 5
returns 5
workspace cleaned
```

Second call:

```text
Workspace 2:
    a = 10
    b = 20
    total = 30
returns 30
workspace cleaned
```

The first call does not interfere with the second call.

Each call is separate.

---

# 42. Same Variable Names in Different Functions

Different functions can use the same variable names.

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

This works because each function has its own local workspace.

Inside `first`, `x` is `10`.

Inside `second`, `x` is `20`.

They do not conflict.

---

# 43. Local Variables Disappear After the Function Ends

Example:

```python
def create_message():
    message = "Hello Python"
    print(message)

create_message()
```

Output:

```text
Hello Python
```

Now try this:

```python
def create_message():
    message = "Hello Python"
    print(message)

create_message()
print(message)
```

Output:

```text
Hello Python
NameError: name 'message' is not defined
```

Why?

Because `message` existed only inside `create_message`.

After the function finished, it disappeared.

---

# 44. Visualizing Local Variable Lifetime

```text
Function starts
     ↓
Local variables are created
     ↓
Function body runs
     ↓
Function returns or finishes
     ↓
Local variables are destroyed
```

Simple mental model:

```text
Function call
    creates temporary workspace

Function end
    destroys temporary workspace
```

---

# 45. What If a Function Has No `return`?

Example:

```python
def greet():
    print("Hello")

result = greet()
print(result)
```

Output:

```text
Hello
None
```

Why?

Because `greet` prints `"Hello"`, but it does not return anything.

When a function does not explicitly return a value, Python returns:

```python
None
```

So:

```python
result = None
```

---

# 46. Function Execution Ends at `return`

Example:

```python
def test():
    print("A")
    return 5
    print("B")

value = test()
print(value)
```

Output:

```text
A
5
```

`"B"` never prints.

Why?

Because `return` immediately ends the function.

Execution flow:

```text
call test()
    print("A")
    return 5
function ends
value = 5
print(value)
```

---

# 47. Returning Ends the Current Function Only

If one function calls another, `return` only ends the function it is inside.

Example:

```python
def inner():
    print("inner")
    return

def outer():
    print("outer start")
    inner()
    print("outer end")

outer()
```

Output:

```text
outer start
inner
outer end
```

When `inner` returns, it ends `inner`, not `outer`.

So `outer` continues.

---

# 48. The Call Stack with Return Values

Example:

```python
def add(a, b):
    return a + b

def double(x):
    return x * 2

result = double(add(2, 3))
```

Stack flow:

```text
[ Main Program ]
```

Python calls `add(2, 3)`:

```text
[ add ]
[ Main Program ]
```

`add` returns `5` and ends:

```text
[ Main Program ]
```

Python calls `double(5)`:

```text
[ double ]
[ Main Program ]
```

`double` returns `10` and ends:

```text
[ Main Program ]
```

Finally:

```text
result = 10
```

---

# 49. The Call Stack Is Temporary

The call stack is not something you usually create yourself.

Python manages it automatically.

It is used to remember:

```text
which function is running
where Python should return
what local variables exist
```

When functions finish, their stack space is cleaned up.

---

# 50. Real-World Usage

Understanding execution flow helps in real programs.

Examples:

## Debugging

If you know where Python is running, you can understand errors better.

Error messages often show:

```text
File name
Line number
Function name
```

Example:

```text
Traceback (most recent call last): ji
  File "main.py", line 10, in <module>
    result = calculate_total()
  File "main.py", line 5, in calculate_total
    return price * quantity
TypeError: unsupported operand type(s) for *: 'str' and 'int'
```

This is the call stack being shown.

---

## Large Programs

Real programs may have:

```text
main()
    get_user_input()
    validate_input()
    calculate_result()
    save_data()
```

Understanding which function calls which is essential.

---

## OOP Methods

Later, you will write:

```python
student.show_details()
```

This is still a function call.

Python still:

```text
enters the method
creates local variables
runs the body
returns a value or None
comes back to the caller
```

---

# 51. Common Beginner Mistake 1

## Mistake

Trying to use a local variable outside the function.

Incorrect:

```python
def make_name():
    name = "Kamraan"

make_name()
print(name)
```

Error:

```text
NameError: name 'name' is not defined
```

Why?

Because `name` only existed inside `make_name`.

## Correct Version

Return the value:

```python
def make_name():
    name = "Kamraan"
    return name

name = make_name()
print(name)
```

Output:

```text
Kamraan
```

---

# 52. Common Beginner Mistake 2

## Mistake

Thinking `print` and `return` both send values back.

Incorrect:

```python
def add(a, b):
    print(a + b)

result = add(2, 3)
print(result + 10)
```

Error:

```text
TypeError
```

Why?

Because `add` printed the result but returned `None`.

## Correct Version

```python
def add(a, b):
    return a + b

result = add(2, 3)
print(result + 10)
```

Output:

```text
15
```

---

# 53. Common Beginner Mistake 3

## Mistake

Thinking code after `return` will run.

Incorrect:

```python
def test():
    return 10
    print("This will never run")
```

Correct understanding:

```text
return ends the function immediately.
```

If you want to print before returning:

```python
def test():
    print("This will run")
    return 10
```

---

# 54. Common Beginner Mistake 4

## Mistake

Thinking function calls run in the order they are defined.

Functions do not run because they are defined.

They run when called.

Example:

```python
def first():
    print("First")

def second():
    print("Second")

second()
first()
```

Output:

```text
Second
First
```

The definition order does not control execution order.

The call order does.

---

# 55. Common Beginner Mistake 5

## Mistake

Forgetting that the caller pauses while the called function runs.

Example:

```python
def outer():
    print("A")
    inner()
    print("C")

def inner():
    print("B")

outer()
```

Output:

```text
A
B
C
```

`outer` pauses while `inner` runs.

Then `outer` continues.

---

# 56. Mental Model for Function Execution

Keep this mental model:

```text
Function Definition
    ↓
Python remembers the function

Function Call
    ↓
Python creates a temporary workspace
    ↓
Arguments are assigned to parameters
    ↓
Function body runs
    ↓
return sends value back
    ↓
Workspace is cleaned
    ↓
Python returns to caller
```

---

# 57. Simple Diagram

```text
Caller
  ↓
calls function
  ↓
Function workspace created
  ↓
parameters and local variables created
  ↓
body executes
  ↓
return value sent back
  ↓
workspace destroyed
  ↓
Caller continues
```

---

# 58. Practice

Attempt these before moving forward.

Do not worry about getting everything perfect.

Try to trace the code in your mind or on paper.

---

## Level 1 — Beginner

### Exercise 1

Predict the output:

```python
def greet():
    print("Hello")

print("Start")
greet()
print("End")
```

---

### Exercise 2

Predict the output:

```python
def add(a, b):
    return a + b

result = add(2, 3)
print(result)
```

---

### Exercise 3

Predict the output:

```python
def show():
    x = 10
    print(x)

show()
```

---

## Level 2 — Intermediate

### Exercise 4

Predict the output:

```python
def show():
    x = 10
    print(x)

show()
print(x)
```

Explain why this happens.

---

### Exercise 5

Predict the output:

```python
def first():
    print("A")
    second()
    print("B")

def second():
    print("C")

first()
```

---

### Exercise 6

Predict the output:

```python
def add(a, b):
    return a + b

def double(x):
    return x * 2

result = double(add(1, 2))
print(result)
```

---

## Level 3 — Challenge

### Exercise 7

Predict the output:

```python
def step_one():
    print("one")
    step_two()
    print("four")

def step_two():
    print("two")
    step_three()
    print("three")

def step_three():
    print("inside")

step_one()
```

Then draw the call stack at the deepest point.

---

### Exercise 8

Write a function named `calculate_area`.

It should:

```text
accept width and height
calculate area
return area
```

Then call it and store the result in a variable named `area`.

Print `area`.

---

### Exercise 9

Write two functions:

```python
add(a, b)
square(x)
```

Then use them to calculate:

```python
result = square(add(2, 3))
```

Print `result`.

Expected result:

```text
25
```

---

# 59. Interview Questions

---

## Question 1

What happens when Python sees a function definition?

Expected answer:

> Python creates the function and remembers it. It does not execute the function body until the function is called.

---

## Question 2

What happens when a function is called?

Expected answer:

> Python pauses the current execution, passes arguments to parameters, creates local variables, runs the function body, returns a value, and then goes back to the caller.

---

## Question 3

What are local variables?

Expected answer:

> Variables created inside a function. They exist only during that function call and cannot be accessed outside the function.

---

## Question 4

What happens to local variables after a function ends?

Expected answer:

> They are destroyed or forgotten.

---

## Question 5

What is the call stack?

Expected answer:

> A mechanism Python uses to keep track of function calls, where to return after each call, and the local variables for each active function call.

---

## Question 6

What does a function return if it has no `return` statement?

Expected answer:

> It returns `None`.

---

## Question 7

What happens when `return` is executed?

Expected answer:

> The function ends immediately and sends the returned value back to the caller.

---

## Question 8

Why does this code cause an error?

```python
def make_name():
    name = "Kamraan"

make_name()
print(name)
```

Expected answer:

> Because `name` is local to `make_name`. It does not exist outside the function. The function should return `name`.

---

# End of Part 6

You now understand:

```text
function execution flow
function calls
local variables
return values
call stack basics
nested function calls
function workspace
local variable lifetime
```

This is a very important foundation.

