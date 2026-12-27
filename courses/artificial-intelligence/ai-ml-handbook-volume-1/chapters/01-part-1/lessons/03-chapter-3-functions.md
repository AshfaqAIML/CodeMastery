---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L03
title: "Functions"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-3-functions"
---

**Summary.** Functions are one of the most important Python topics asked in AI/ML interviews.
**Prerequisites.** None recorded.

---

# Functions

Functions are one of the most important Python topics asked in AI/ML interviews.

A function is a reusable block of code that performs a specific task.

## Function

## Definition

A function is a block of code that runs only when it is called.

Instead of writing the same code again and again, we put it inside a function and reuse it.

## Why It Is Used

- Reduces code repetition

- Makes code organized

- Makes programs easier to maintain

## Easy Example

### Without a function:

```py
print("Hello")print("Hello")print("Hello")
```

### With a function:

```py
def greet(): print("Hello")greet()greet()greet()
```

## How It Works

### Step 1: Define Function

```py
def greet(): print("Hello")
```

### Step 2: Call Function

### greet()

### Output:

### Hello

## Important Interview Questions

- What is a function?

- Why are functions used?

- What is the difference between defining and calling a function?

## Short Interview Answer

A function is a reusable block of code that performs a specific task. It helps reduce repetition and improves code readability.

## Important Notes

- Defined using def

- Executed only when called

- Can accept inputs

- Can return outputs

## Common Mistakes

- Forgetting parentheses while calling.

- Defining but never calling.

- Incorrect indentation.

## Quick Revision Sheet

```py
def greet(): print("Hello")greet()
```

## Parameters and Arguments

## Definition

Parameters are variables inside a function definition.

Arguments are actual values passed when calling the function.

## Why It Is Used

Allows the same function to work with different data.

## Easy Example

```py
def greet(name): print("Hello", name)greet("Kamraan")
```

### Output:

### Hello Kamraan

## How It Works

```py
def add(a, b): # parameters print(a + b)add(10, 20) # arguments
```

### Output:

### 30

## Important Interview Questions

- Difference between parameter and argument?

- Can a function have multiple parameters?

- What happens if the number of arguments is incorrect?

## Short Interview Answer

Parameters are placeholders in a function definition. Arguments are actual values passed during function calls.

## Important Notes

- Parameters receive values.

- Arguments provide values.

- Number of arguments must match parameters.

## Common Mistakes

- Mixing parameters and arguments.

- Passing incorrect number of arguments.

## Quick Revision Sheet

```py
def add(a, b): return a + badd(5, 3)
```

## Return Statement

## Definition

The return statement sends a value back from a function.

## Why It Is Used

Allows us to store and reuse the result.

## Easy Example

```py
def add(a, b): return a + bresult = add(5, 3)print(result)
```

### Output:

### 8

## How It Works

- Function performs calculation.

- return sends result back.

- Caller receives the value.

### Example:

```py
def square(x): return x * xnum = square(4)print(num)
```

### Output:

### 16

## Important Interview Questions

- What is the use of return?

- Difference between print() and return?

- Can a function return multiple values?

## Short Interview Answer

The return statement sends a value back to the caller. Unlike print(), it allows further processing of the result.

## Important Notes

- Function ends after return.

- Can return multiple values.

- Returned value can be stored.

## Common Mistakes

- Using print instead of return.

- Forgetting to return the result.

## Quick Revision Sheet

```py
def multiply(a, b): return a * b
```

## Scope of Variables

## Definition

Scope determines where a variable can be accessed.

## Why It Is Used

Prevents conflicts between variables.

## Easy Example

### x = 10def show(): print(x)show()

### Output:

### 10

## How It Works

### Local Variable

```py
def test(): x = 5 print(x)
```

Only available inside the function.

### Global Variable

### x = 10def test(): print(x)

Available everywhere.

## Important Interview Questions

- What is variable scope?

- Difference between local and global variables?

- Which variable has higher priority inside a function?

## Short Interview Answer

Scope determines where a variable can be accessed. Local variables exist inside functions, while global variables exist outside functions.

## Important Notes

- Local variables are temporary.

- Global variables are accessible throughout the program.

- Local variables override global variables inside a function.

## Common Mistakes

- Modifying global variables unintentionally.

- Confusing local and global variables.

## Quick Revision Sheet

### global_var = 10def test(): local_var = 5

## *args

## Definition

*args allows a function to accept any number of positional arguments.

## Why It Is Used

Useful when the number of inputs is unknown.

## Easy Example

```py
def add(*args): print(sum(args))add(1, 2, 3, 4)
```

### Output:

### 10

## How It Works

Python collects all arguments into a tuple.

### Example:

```py
def show(*args): print(args)show(1, 2, 3)
```

### Output:

### (1, 2, 3)

## Important Interview Questions

- What is *args?

- What data type is args?

- When should *args be used?

## Short Interview Answer

*args allows a function to accept multiple positional arguments. Internally, Python stores them in a tuple.

## Important Notes

- Stores values as tuple.

- Accepts unlimited positional arguments.

## Common Mistakes

- Forgetting the asterisk.

- Confusing args with kwargs.

## Quick Revision Sheet

```py
def func(*args): print(args)
```

## **kwargs

## Definition

**kwargs allows a function to accept any number of keyword arguments.

## Why It Is Used

Useful when parameter names are not fixed.

## Easy Example

```py
def info(**kwargs): print(kwargs)info(name="Kamraan", age=24)
```

### Output:

```py
{'name': 'Kamraan', 'age': 24}
```

## How It Works

Python stores keyword arguments in a dictionary.

### Example:

```py
def show(**kwargs): print(kwargs)show(city="Delhi", country="India")
```

### Output:

```py
{'city': 'Delhi', 'country': 'India'}
```

## Important Interview Questions

- What is **kwargs?

- What data structure does kwargs use?

- Difference between args and kwargs?

## Short Interview Answer

**kwargs allows multiple keyword arguments and stores them in a dictionary.

## Important Notes

- Stored as dictionary.

- Accepts unlimited keyword arguments.

## Common Mistakes

- Using positional arguments with kwargs.

- Forgetting the double asterisk.

## Quick Revision Sheet

```py
def func(**kwargs): print(kwargs)
```

## Difference Between *args and **kwargs

### Example:

```py
def demo(*args, **kwargs): print(args) print(kwargs)demo(1, 2, 3, name="Kamraan")
```

### Output:

```py
(1, 2, 3){'name': 'Kamraan'}
```

## Frequently Asked Interview Questions

## Q1. Difference between print() and return()?

### Answer

## Q2. Can a function return multiple values?

### Answer

Yes.

```py
def data(): return 1, 2, 3
```

### Output:

### (1, 2, 3)

## Q3. What is recursion?

### Answer

A function calling itself.

### Example:

```py
def countdown(n): if n == 0: return print(n) countdown(n-1)
```

## Q4. What is a default parameter?

### Answer

A parameter with a predefined value.

```py
def greet(name="Guest"): print(name)
```

## Chapter 1.3 Quick Revision Sheet

## Function

```py
def func(): pass
```

## Parameter

```py
def add(a, b):
```

## Argument

### add(2, 3)

## Return

### return value

## Local Variable

```py
def test(): x = 5
```

## Global Variable

### x = 10

## *args

```py
def func(*args):
```

Stores values in a tuple.

## **kwargs

```py
def func(**kwargs):
```

Stores values in a dictionary.

## Top Interview Questions from Chapter 1.3

- What is a function?

- Difference between parameter and argument?

- What is the purpose of return?

- Difference between local and global variables?

- What is recursion?

- What is a default argument?

- What is *args?

- What is **kwargs?

- Difference between *args and **kwargs?

- Difference between print() and return()?

### Model Answer

### **Difference between *args and kwargs

*args accepts multiple positional arguments and stores them in a tuple.

**kwargs accepts multiple keyword arguments and stores them in a dictionary.

