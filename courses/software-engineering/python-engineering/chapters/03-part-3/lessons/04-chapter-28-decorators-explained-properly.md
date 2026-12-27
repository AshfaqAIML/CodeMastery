---
lesson_id: PYTHON-ENGINEERING-CH03-L04
title: "Decorators Explained Properly"
chapter_id: PYTHON-ENGINEERING-CH03
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 4
tags: "python-mastery"
original_slug: "chapter-28-decorators-explained-properly"
---

**Summary.** A decorator is a special feature in Python that allows developers to modify or extend the behavior of a function without changing its actual code.
**Prerequisites.** None recorded.

---

# Decorators Explained Properly

## Concept Explanation

A decorator is a special feature in Python that allows developers to modify or extend the behavior of a function without changing its actual code.

Decorators are widely used in Python frameworks, libraries, and production systems to add additional functionality such as logging, authentication, validation, or caching.

In simple terms, a decorator wraps another function and adds extra behavior before or after the function executes.

### Basic idea:

### Original Function → Decorator → Enhanced Function

This allows developers to reuse functionality without modifying the original function implementation.

## Real-World Analogy

Imagine ordering a coffee at a café.

### Base item:

### Coffee

### You can decorate it with:

### Coffee + MilkCoffee + ChocolateCoffee + Cream

The base coffee remains the same, but additional features are added.

### Similarly:

### Function → Decorator → Modified Function

Decorators add behavior without rewriting the original function.

## Functions as First-Class Objects

Before understanding decorators, it is important to know that functions in Python are first-class objects.

### This means:

- Functions can be stored in variables

- Functions can be passed as arguments

- Functions can be returned from other functions

### Example:

```py
def greet(): print("Hello")message = greetmessage()
```

### Output:

### Hello

Here the function was assigned to another variable.

This property allows decorators to work.

## Functions Inside Functions

Python allows defining functions inside other functions.

### Example:

```py
def outer(): def inner(): print("Inner function") inner()outer()
```

This concept is important for decorators because decorators often contain nested functions.

## Returning Functions

Functions can also return other functions.

### Example:

```py
def outer(): def inner(): print("Hello") return innerfunc = outer()func()
```

### Output:

### Hello

This behavior is the foundation of decorators.

## Basic Decorator Structure

### A decorator typically consists of three parts:

- Outer function (decorator function)

- Wrapper function

- Original function

### Example:

```py
def decorator(func): def wrapper(): print("Before function") func() print("After function") return wrapper
```

## Applying the Decorator

### Example function:

```py
def greet(): print("Hello")
```

### Applying decorator manually:

### greet = decorator(greet)greet()

### Output:

### Before functionHelloAfter function

The decorator added behavior before and after the function.

## Using the @ Syntax

Python provides a simpler syntax using @.

### Example:

### @decoratordef greet(): print("Hello")

### This is equivalent to:

### greet = decorator(greet)

### Calling function:

### greet()

### Output:

### Before functionHelloAfter function

## Decorators with Arguments

Many functions accept arguments. Decorators must support this.

### Example:

```py
def decorator(func): def wrapper(a, b): print("Before execution") result = func(a, b) print("After execution") return result return wrapper
```

### Using decorator:

### @decoratordef add(a, b): return a + b

### Calling function:

```py
print(add(3,4))
```

### Output:

### Before executionAfter execution7

## Using *args and **kwargs

To make decorators flexible, developers use *args and **kwargs.

### Example:

```py
def decorator(func): def wrapper(*args, **kwargs): print("Running function") return func(*args, **kwargs) return wrapper
```

This allows the decorator to handle any number of arguments.

## Real-World Use Cases

Decorators are heavily used in real-world Python systems.

### Common uses include:

### Logging

```py
def log(func): def wrapper(): print("Function started") func() print("Function finished") return wrapper
```

### Authentication

### Example concept:

### Check user loginAllow function execution

### Timing Functions

### Example:

```py
import timedef timer(func): def wrapper(): start = time.time() func() end = time.time() print("Execution time:", end-start) return wrapper
```

## Built-in Decorators

Python includes several built-in decorators.

### @staticmethod

Defines a method that does not depend on instance variables.

### @classmethod

Defines a method that operates on the class itself.

### @property

Allows a method to behave like an attribute.

### Example:

```py
class Student: def __init__(self, marks): self._marks = marks @property def marks(self): return self._marks
```

## Decorators in Frameworks

Decorators are widely used in Python frameworks.

### Example in Flask:

### @app.route("/")def home(): return "Hello"

Here @app.route registers the function as a web route.

### Example in FastAPI:

```py
@app.get("/")def home(): return {"message":"Hello"}
```

Decorators allow frameworks to manage behavior automatically.

## Common Mistakes

### Forgetting to return wrapper

### Incorrect:

```py
def decorator(func): def wrapper(): func()
```

### Correct:

### return wrapper

### Not handling arguments

Decorators must support parameters using *args and **kwargs.

### Losing function metadata

Sometimes decorators hide function names and documentation.

Use functools.wraps to preserve metadata.

## Interview Questions

- What is a decorator in Python?

- Why are decorators useful?

- What does the @ symbol mean?

- What are *args and **kwargs in decorators?

- What are some built-in decorators in Python?

## Practice Questions

- Create a decorator that prints messages before and after a function.

- Create a decorator that measures execution time.

- Write a decorator that checks authentication.

- Modify a decorator to support arguments.

- Use functools.wraps in a decorator.

## Key Takeaways

Decorators allow developers to extend function behavior without modifying the original function code.

### Important concepts include:

Functions as first-class objectsWrapper functions@ decorator syntaxDecorators with argumentsBuilt-in decorators

Decorators are widely used in Python frameworks, logging systems, authentication layers, and performance monitoring, making them an essential concept for professional Python developers.

### Summary

A decorator is a Python feature that allows developers to modify or extend the behavior of a function without changing the original function code. Decorators wrap a function and add extra functionality before or after the function executes.

Decorators rely on the fact that functions in Python are first-class objects, meaning they can be passed as arguments, returned from other functions, and assigned to variables.

## Basic Decorator Structure

A decorator usually contains a wrapper function that surrounds the original function.

### Example:

```py
def decorator(func): def wrapper(): print("Before function") func() print("After function") return wrapper
```

### Applying the decorator:

### @decoratordef greet(): print("Hello")

### Calling the function:

### greet()

### Output:

### Before functionHelloAfter function

The decorator adds behavior before and after the original function execution.

## Decorators with Arguments

To support functions with parameters, decorators often use *args and **kwargs.

### Example:

```py
def decorator(func): def wrapper(*args, **kwargs): print("Running function") return func(*args, **kwargs) return wrapper
```

This makes the decorator flexible for different function signatures.

## Built-in Decorators

Python provides several built-in decorators commonly used in object-oriented programming:

- @staticmethod – defines a method that does not depend on instance data

- @classmethod – defines a method that operates on the class itself

- @property – allows a method to behave like an attribute

## Real-World Uses

### Decorators are widely used for tasks such as:

- logging function execution

- authentication and access control

- measuring execution time

- caching results

- registering routes in web frameworks

### Example in web frameworks:

### @app.route("/")def home(): return "Hello"

## Key Idea

Decorators provide a powerful way to extend or modify function behavior without rewriting the original code. They are heavily used in Python frameworks, libraries, and production systems to add reusable functionality in a clean and modular way.

