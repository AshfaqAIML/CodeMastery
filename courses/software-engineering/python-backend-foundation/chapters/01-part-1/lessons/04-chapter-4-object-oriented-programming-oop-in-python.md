---
lesson_id: PYTHON-BACKEND-FOUNDATION-CH01-L04
title: "Object-Oriented Programming (OOP) in Python"
chapter_id: PYTHON-BACKEND-FOUNDATION-CH01
course_id: PYTHON-BACKEND-FOUNDATION
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 4
tags: "python-backend-foundation"
original_slug: "chapter-4-object-oriented-programming-oop-in-python"
---

**Summary.** To manage this complexity, we use Object-Oriented Programming (OOP).
**Prerequisites.** None recorded.

---

# Object-Oriented Programming (OOP) in Python

### (Classes, Inheritance, MRO, Encapsulation, Polymorphism, Dataclasses)

## Introduction (Why This Matters in Backend)

### In backend development, applications grow quickly:

- Many modules

- Complex business logic

- Multiple APIs

- Database layers

To manage this complexity, we use Object-Oriented Programming (OOP).

### 👉 OOP helps in:

- Structuring large applications

- Writing reusable code

- Managing data and behavior together

- Designing scalable systems

### In real backend systems:

- Models → classes

- Services → classes

- Controllers → classes

- ORM (SQLAlchemy) → class-based

### 👉 If you don’t understand OOP:

- Your code becomes messy and hard to scale

- You struggle with frameworks

- You fail system design + backend interviews

### 👉 If you master OOP:

- You can design clean architectures

- You understand frameworks deeply

- You can explain projects confidently in interviews

## Core Concepts

## Classes and Objects (Foundation)

### 🔹 Class

A class is a blueprint for creating objects.

```py
class User: pass
```

### 🔹 Object

An object is an instance of a class.

### user1 = User()

### 🔹 Class with Attributes

```py
class User: def __init__(self, name, age): self.name = name self.age = ageuser1 = User("Ali", 25)print(user1.name)
```

### Key Points:

- __init__ → constructor

- self → refers to current object

### Backend Use Case:

- Represent users, orders, products

- Encapsulate data + behavior

## Methods (Behavior in Classes)

### Instance Method

```py
class User: def __init__(self, name): self.name = name def greet(self): return f"Hello {self.name}"
```

### Class Method

```py
class User: count = 0 @classmethod def increment(cls): cls.count += 1
```

### Static Method

```py
class Math: @staticmethod def add(a, b): return a + b
```

### Differences:

## Encapsulation (Data Protection)

Encapsulation means hiding internal data and controlling access.

### Example:

```py
class BankAccount: def __init__(self, balance): self._balance = balance # protected def deposit(self, amount): self._balance += amount def get_balance(self): return self._balance
```

### Types of Access:

### Why Important:

- Prevent accidental changes

- Secure data

- Maintain integrity

## Inheritance (Code Reuse)

Inheritance allows one class to reuse another class’s properties.

### Example:

```py
class Animal: def speak(self): return "Sound"class Dog(Animal): def speak(self): return "Bark"
```

### Types of Inheritance:

- Single

- Multiple

- Multilevel

### Backend Use Case:

- Base models

- Shared logic

- API base classes

## Method Resolution Order (MRO)

MRO defines the order in which Python searches methods.

### Example:

```py
class A: def show(self): print("A")class B(A): passclass C(A): passclass D(B, C): passprint(D.mro())
```

### Key Idea:

- Python uses C3 Linearization

- Searches from left to right

### Why Important:

- Avoid confusion in multiple inheritance

- Debug method conflicts

## Polymorphism (Same Interface, Different Behavior)

### Polymorphism means:

### 👉 Same method name → different behavior

### Example:

```py
class Dog: def speak(self): return "Bark"class Cat: def speak(self): return "Meow"def animal_sound(animal): print(animal.speak())
```

### Output:

### animal_sound(Dog())animal_sound(Cat())

### Backend Use Case:

- Different services with same interface

- Plug-and-play architecture

## Dataclasses (Modern Python Feature)

Dataclasses simplify class creation.

### Without Dataclass:

```py
class User: def __init__(self, name, age): self.name = name self.age = age
```

### With Dataclass:

### from dataclasses import dataclass@dataclassclass User: name: str age: int

### Benefits:

- Less boilerplate

- Auto-generated methods (__init__, __repr__)

- Cleaner code

### Backend Use Case:

- Data transfer objects (DTOs)

- API schemas

- Config objects

## Real-World Examples

### Example 1: User Model

```py
class User: def __init__(self, name, email): self.name = name self.email = email def display(self): return f"{self.name} ({self.email})"
```

### Example 2: Service Layer

```py
class UserService: def get_user(self, user_id): return {"id": user_id}
```

### Example 3: Base API Class

```py
class BaseAPI: def log(self): print("Logging request")class UserAPI(BaseAPI): def get(self): return "User data"
```

### Example 4: Polymorphic Processing

```py
class Payment: def process(self): passclass CardPayment(Payment): def process(self): return "Card processed"class UPI(Payment): def process(self): return "UPI processed"
```

## Code Examples (Important Patterns)

### Pattern 1: Factory Pattern

```py
class User: def __init__(self, name): self.name = namedef create_user(name): return User(name)
```

### Pattern 2: Singleton (Basic Idea)

```py
class Singleton: _instance = None def __new__(cls): if not cls._instance: cls._instance = super().__new__(cls) return cls._instance
```

### Pattern 3: Composition

```py
class Engine: def start(self): return "Engine started"class Car: def __init__(self): self.engine = Engine()
```

### Pattern 4: Method Override

```py
class Base: def show(self): return "Base"class Child(Base): def show(self): return "Child"
```

## Common Mistakes

### ❌ Forgetting self

### ❌ Overusing inheritance

### ❌ Not understanding MRO

### ❌ Using class variables incorrectly

### ❌ Not using encapsulation

### ❌ Writing everything in one class

## Interview Questions with Answers

### Q1: What is OOP?

### Programming using classes and objects

### Q2: Difference between class and object?

- Class → blueprint

- Object → instance

### Q3: What is inheritance?

### Reusing properties of parent class

### Q4: What is polymorphism?

### Same method, different behavior

### Q5: What is encapsulation?

### Hiding data and controlling access

### Q6: What is MRO?

### Order in which methods are resolved

### Q7: What is dataclass?

### Simplified class with auto-generated methods

### Q8: Why use OOP in backend?

- Scalability

- Maintainability

- Clean structure

## Summary (Quick Revision)

- Class → blueprint

- Object → instance

- Encapsulation → protect data

- Inheritance → reuse code

- Polymorphism → flexible behavior

- MRO → method lookup order

- Dataclass → cleaner class creation

