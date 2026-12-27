---
lesson_id: PYTHON-BACKEND-FOUNDATION-CH01-L03
title: "Decorators (Interview Favorite)"
chapter_id: PYTHON-BACKEND-FOUNDATION-CH01
course_id: PYTHON-BACKEND-FOUNDATION
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "python-backend-foundation"
original_slug: "chapter-3-decorators-interview-favorite"
---

**Summary.** Decorators are one of the most important and most asked topics in Python backend interviews.
**Prerequisites.** None recorded.

---

# Decorators (Interview Favorite)

### (Basic Decorators, Decorators with Arguments, Real-World Use Cases)

## Introduction (Why This Matters in Backend)

Decorators are one of the most important and most asked topics in Python backend interviews.

### In real backend systems, decorators are used everywhere:

- Authentication (@login_required)

- Authorization (@admin_only)

- Logging (@log_request)

- Rate limiting

- Caching

- Validation

### Frameworks like FastAPI and Flask internally use decorators for:

- Routing (@app.get())

- Middleware

- Dependency injection

### 👉 If you don’t understand decorators:

- You won’t understand how frameworks work

- You will struggle in interviews

- You will write repetitive code

### 👉 If you master decorators:

- You write clean and reusable backend code

- You can build your own frameworks

- You will answer interview questions easily

## Core Concepts

## What is a Decorator?

A decorator is a function that modifies another function without changing its code.

### 👉 Simple idea:

- Take a function

- Add extra behavior

- Return a new function

### Basic Example (Without Decorator)

```py
def greet(): print("Hello")def wrapper(): print("Before") greet() print("After")wrapper()
```

### Problem:

- Code repetition

- Not reusable

## Basic Decorator (Core Concept)

### Step-by-step:

```py
def decorator(func): def wrapper(): print("Before function") func() print("After function") return wrapper
```

### Applying Decorator:

```py
def greet(): print("Hello")greet = decorator(greet)greet()
```

### Cleaner Syntax (Important)

### @decoratordef greet(): print("Hello")

### Output:

### Before functionHelloAfter function

### Key Idea:

- @decorator = greet = decorator(greet)

## Decorator with Arguments (Important)

### Problem:

Basic decorator only works with functions having no arguments.

### Solution:

```py
def decorator(func): def wrapper(*args, **kwargs): print("Before") result = func(*args, **kwargs) print("After") return result return wrapper
```

### Example:

### @decoratordef add(a, b): return a + bprint(add(2, 3))

### Why Important?

- Works with any function

- Required in real backend systems

## Decorator with Parameters (Advanced)

Sometimes decorators themselves need arguments.

### Example:

```py
def repeat(n): def decorator(func): def wrapper(*args, **kwargs): for _ in range(n): func(*args, **kwargs) return wrapper return decorator
```

### Usage:

### @repeat(3)def say_hi(): print("Hi")say_hi()

### Key Idea:

### 👉 3 layers:

- Outer function → takes decorator arguments

- Decorator function → takes function

- Wrapper → executes function

## Preserving Function Metadata (Important)

### Problem:

Decorators overwrite function name and docstring.

### Example:

```py
def decorator(func): def wrapper(): return func() return wrapper@decoratordef greet(): """This is greet""" return "Hello"print(greet.__name__) # wrapper ❌
```

### Solution:

from functools import wrapsdef decorator(func): @wraps(func) def wrapper(*args, **kwargs): return func(*args, **kwargs) return wrapper

### 👉 Always use @wraps in production code

## Real Understanding (Behind the Scene)

### Decorator works like:

### greet = decorator(greet)

### So:

- Original function is replaced

- Wrapper controls execution

## Real-World Examples (Backend)

## Example 1: Logging Decorator

```py
def log(func): def wrapper(*args, **kwargs): print(f"Calling {func.__name__}") result = func(*args, **kwargs) print(f"Finished {func.__name__}") return result return wrapper@logdef process(): print("Processing data")process()
```

## Example 2: Authentication Decorator

```py
def require_auth(func): def wrapper(user, *args, **kwargs): if not user.get("is_authenticated"): return "Unauthorized" return func(user, *args, **kwargs) return wrapper@require_authdef get_profile(user): return f"Welcome {user['name']}"
```

## Example 3: Timing Decorator

```py
import timedef timer(func): def wrapper(*args, **kwargs): start = time.time() result = func(*args, **kwargs) end = time.time() print("Time:", end - start) return result return wrapper
```

## Example 4: Caching Decorator

```py
def cache(func): memory = {} def wrapper(x): if x in memory: return memory[x] result = func(x) memory[x] = result return result return wrapper
```

## Code Examples (Important Patterns)

### Pattern 1: Input Validation

```py
def validate(func): def wrapper(x): if x < 0: return "Invalid input" return func(x) return wrapper
```

### Pattern 2: Role-Based Access

```py
def admin_only(func): def wrapper(user): if user.get("role") != "admin": return "Access denied" return func(user) return wrapper
```

### Pattern 3: Retry Logic

```py
def retry(func): def wrapper(*args, **kwargs): for _ in range(3): try: return func(*args, **kwargs) except: continue return wrapper
```

### Pattern 4: Rate Limiting (Basic Idea)

```py
def rate_limit(func): calls = 0 def wrapper(*args, **kwargs): nonlocal calls if calls > 5: return "Too many requests" calls += 1 return func(*args, **kwargs) return wrapper
```

## Common Mistakes

### ❌ Forgetting *args, **kwargs

### → breaks function

### ❌ Not returning result

### ❌ Not using @wraps

### ❌ Confusing decorator levels

### ❌ Overusing decorators → complex code

## Interview Questions with Answers

### Q1: What is a decorator?

### Function that modifies another function without changing its code

### Q2: How decorators work internally?

### func = decorator(func)

### Q3: Why use decorators?

- Code reuse

- Separation of concerns

- Cleaner code

### Q4: What is wrapper function?

### Function inside decorator that adds extra behavior

### Q5: Why use *args and **kwargs?

### To support any function signature

### Q6: What is @wraps?

### Preserves metadata of original function

### Q7: Can decorators take arguments?

### Yes, using nested functions

### Q8: Real-world use?

- Authentication

- Logging

- Caching

- Rate limiting

## Summary (Quick Revision)

- Decorator = function modifying another function

- Syntax:

### @decoratordef func():

- Use *args, **kwargs for flexibility

- Use @wraps for metadata

- Types:

- Basic decorator

- Decorator with arguments

- Decorator with parameters

- Backend uses:

- Auth

- Logging

- Caching

- Middleware

