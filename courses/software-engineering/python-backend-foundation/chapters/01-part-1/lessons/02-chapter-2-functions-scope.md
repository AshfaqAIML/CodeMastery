---
lesson_id: PYTHON-BACKEND-FOUNDATION-CH01-L02
title: "Functions & Scope"
chapter_id: PYTHON-BACKEND-FOUNDATION-CH01
course_id: PYTHON-BACKEND-FOUNDATION
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 2
tags: "python-backend-foundation"
original_slug: "chapter-2-functions-scope"
---

**Summary.** Functions are the core building blocks of any backend system.
**Prerequisites.** None recorded.

---

# Functions & Scope

### **(*args, kwargs, Closures, LEGB Rule, First-Class Functions)

## Introduction (Why This Matters in Backend)

Functions are the core building blocks of any backend system.

### In real backend applications:

- Every API endpoint is a function

- Business logic is written inside functions

- Middleware, authentication, validation → all use functions

- Frameworks like FastAPI heavily rely on function behavior

### 👉 If you don’t understand functions deeply:

- You will struggle with API design

- You will write repetitive and messy code

- You will fail interview questions on Python internals

### 👉 If you master this:

- You can write clean, reusable, scalable backend code

- You can understand advanced concepts like decorators, dependency injection

- You will confidently answer interview questions

## Core Concepts

## Functions in Python (Quick Foundation)

A function is a block of reusable code.

```py
def greet(name): return f"Hello {name}"
```

### Key Points:

- Functions improve code reusability

- Functions reduce duplication

- Functions improve readability

## *args (Variable Positional Arguments)

*args allows a function to accept multiple positional arguments.

### Example:

```py
def add_numbers(*args): return sum(args)print(add_numbers(1, 2, 3)) # 6
```

### Internal Understanding:

- args is a tuple

- You can pass any number of values

```py
def check(*args): print(type(args))check(1, 2, 3) # <class 'tuple'>
```

### When to Use:

- Unknown number of inputs

- Flexible APIs

- Logging functions

### Backend Use Case:

```py
def log_events(*events): for event in events: print(f"Logging: {event}")
```

## **kwargs (Variable Keyword Arguments)

**kwargs allows passing named arguments.

### Example:

```py
def create_user(**kwargs): print(kwargs)create_user(name="Ali", age=25)
```

### Internal Understanding:

- kwargs is a dictionary

```py
def check(**kwargs): print(type(kwargs))check(a=1, b=2) # <class 'dict'>
```

### When to Use:

- Dynamic data input

- Configuration

- API payloads

### Backend Use Case:

```py
def update_user(**data): for key, value in data.items(): print(f"{key} = {value}")
```

## Combining *args and **kwargs

```py
def func(a, *args, **kwargs): print(a) print(args) print(kwargs)func(1, 2, 3, x=10, y=20)
```

### Order Rule (Important for Interview):

### Normal arguments → *args → **kwargs

## First-Class Functions (Very Important)

In Python, functions are first-class citizens.

### 👉 This means:

- Functions can be assigned to variables

- Functions can be passed as arguments

- Functions can return other functions

### Example:

```py
def greet(): return "Hello"func = greetprint(func()) # Hello
```

### Passing Function as Argument:

```py
def execute(func): return func()def say_hi(): return "Hi"print(execute(say_hi))
```

### Returning Function:

```py
def outer(): def inner(): return "Inner function" return innerf = outer()print(f())
```

### Backend Importance:

- Used in decorators

- Used in middleware

- Used in dependency injection

## Closures (Important Concept)

A closure is a function that remembers variables from its outer scope.

### Example:

```py
def outer(x): def inner(): return x return innerf = outer(10)print(f()) # 10
```

### Key Idea:

- Inner function remembers x

- Even after outer function finishes

### Real Understanding:

```py
def counter(): count = 0 def increment(): nonlocal count count += 1 return count return incrementc = counter()print(c()) # 1print(c()) # 2
```

### Backend Use Case:

- Maintaining state

- Rate limiting

- Caching

## LEGB Rule (Scope Resolution)

### Python resolves variables using the LEGB rule:

### L → LocalE → EnclosingG → GlobalB → Built-in

### Example:

x = "global"def outer(): x = "enclosing" def inner(): x = "local" print(x) inner()outer()

### Output:

### local

### Step-by-step Resolution:

- Check Local scope

- Then Enclosing

- Then Global

- Then Built-in

### Example 2:

### x = 10def func(): print(x)func() # 10

### Using global keyword:

### x = 10def change(): global x x = 20change()print(x) # 20

### Using nonlocal keyword:

```py
def outer(): x = 10 def inner(): nonlocal x x = 20 inner() print(x)outer() # 20
```

### Backend Importance:

- Avoid variable conflicts

- Control data flow

- Debug issues easily

## Real-World Examples

### Example 1: API Handler

```py
def get_user(user_id): return {"id": user_id}
```

### Example 2: Dynamic Filters using **kwargs

```py
def filter_users(**filters): print(filters)filter_users(age=25, city="Delhi")
```

### Example 3: Middleware Pattern

```py
def middleware(func): def wrapper(): print("Before") result = func() print("After") return result return wrapper
```

### Example 4: Closure for State

```py
def request_counter(): count = 0 def handle(): nonlocal count count += 1 return count return handle
```

## Code Examples (Important Patterns)

### Pattern 1: Flexible Function

```py
def process_data(*args, **kwargs): print(args) print(kwargs)
```

### Pattern 2: Function Dispatcher

```py
def add(x, y): return x + ydef multiply(x, y): return x * yoperations = { "add": add, "mul": multiply}print(operations["add"](2, 3))
```

### Pattern 3: Callback Function

```py
def process(func): return func(10)def square(x): return x * xprint(process(square))
```

### Pattern 4: Closure Cache

```py
def cache(): data = {} def get(key): return data.get(key) def set(key, value): data[key] = value return get, set
```

## Common Mistakes

### ❌ Confusing *args with list

### 👉 It is a tuple

### ❌ Confusing **kwargs with list

### 👉 It is a dictionary

### ❌ Wrong order of arguments

```py
def func(*args, a): # ❌ wrong pass
```

### ❌ Forgetting nonlocal in closures

### ❌ Overusing global variables

### ❌ Not understanding scope → leads to bugs

## Interview Questions with Answers

### Q1: What is *args?

### Answer:

### Allows multiple positional arguments, stored as tuple

### Q2: What is **kwargs?

### Answer:

### Allows multiple keyword arguments, stored as dictionary

### Q3: Difference between args and kwargs?

- args → positional

- kwargs → named

### Q4: What are first-class functions?

### Functions treated as objects (can pass, return, assign)

### Q5: What is closure?

### Function remembering outer variable even after outer function ends

### Q6: What is LEGB rule?

### Scope resolution order:

### Local → Enclosing → Global → Built-in

### Q7: What does this print?

### x = 10def func(): x = 20func()print(x)

### Answer: 10 (global unchanged)

### Q8: Why use closures?

- Maintain state

- Avoid global variables

## Summary (Quick Revision)

- Functions = reusable logic blocks

- *args → multiple positional → tuple

- **kwargs → multiple named → dictionary

- First-class functions → can pass, return, assign

- Closures → remember outer variables

- LEGB → Local → Enclosing → Global → Built-in

- Use:

- closures for state

- kwargs for flexibility

- functions for modular design

