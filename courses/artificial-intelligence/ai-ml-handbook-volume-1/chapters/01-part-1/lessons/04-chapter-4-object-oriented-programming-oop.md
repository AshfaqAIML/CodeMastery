---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L04
title: "Object-Oriented Programming (OOP)"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 4
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-4-object-oriented-programming-oop"
---

**Summary.** OOP is one of the most frequently asked Python interview topics.
**Prerequisites.** None recorded.

---

# Object-Oriented Programming (OOP)

OOP is one of the most frequently asked Python interview topics.

Many AI/ML libraries such as NumPy, Pandas, Scikit-Learn, PyTorch, and TensorFlow use OOP concepts internally.

## Definition

OOP is a programming style that organizes code using objects and classes.

## Why It Is Used

- Makes code reusable

- Makes large projects easier to manage

- Improves readability

- Reduces duplication

## Easy Example

Think about a car.

### A car has:

- Properties → color, model, speed

- Actions → start, stop, accelerate

### Similarly, objects contain:

- Data (attributes)

- Functions (methods)

## How It Works

- Create a class.

- Create objects from the class.

- Use object properties and methods.

## Important Interview Questions

- What is OOP?

- Why is OOP used?

- What are the four pillars of OOP?

## Short Interview Answer

OOP is a programming paradigm that organizes code into classes and objects. It improves code reusability, maintainability, and scalability.

## Important Notes

- Class = Blueprint

- Object = Real instance

- OOP improves code structure

## Common Mistakes

- Confusing class and object.

- Creating unnecessary classes.

## Quick Revision Sheet

### Class → BlueprintObject → Instance

## Class

## Definition

A class is a blueprint used to create objects.

## Why It Is Used

It defines what data and functions an object will have.

## Easy Example

Blueprint of a Student.

### Every student has:

- Name

- Age

## How It Works

```py
class Student: pass
```

This creates a class named Student.

## Important Interview Questions

- What is a class?

- Why do we need classes?

## Short Interview Answer

A class is a template used to create objects. It defines attributes and methods for those objects.

## Important Notes

- Created using class

- Can contain variables and methods

## Common Mistakes

- Forgetting colon (:)

- Incorrect indentation

## Quick Revision Sheet

```py
class Student: pass
```

## Object

## Definition

An object is an instance of a class.

## Why It Is Used

Objects allow us to use the blueprint defined by a class.

## Easy Example

### If Student is a class:

### Student → BlueprintKamraan → ObjectAli → ObjectSara → Object

## How It Works

```py
class Student: passs1 = Student()
```

s1 is an object.

## Important Interview Questions

- What is an object?

- Difference between class and object?

## Short Interview Answer

An object is a real instance created from a class.

## Important Notes

- Multiple objects can be created from one class.

## Common Mistakes

- Thinking class and object are the same.

## Quick Revision Sheet

### obj = ClassName()

## Constructor (init)

## Definition

A constructor is a special method automatically called when an object is created.

## Why It Is Used

It initializes object data.

## Easy Example

```py
class Student: def __init__(self, name): self.name = names1 = Student("Kamraan")
```

## How It Works

### When:

### s1 = Student("Kamraan")

### Python automatically executes:

### __init__()

## Important Interview Questions

- What is a constructor?

- What is init()?

## Short Interview Answer

__init__() is a special method that initializes object attributes when an object is created.

## Important Notes

- Automatically called.

- Used to assign initial values.

## Common Mistakes

- Forgetting self.

## Quick Revision Sheet

```py
def __init__(self):
```

## self Keyword

## Definition

self refers to the current object.

## Why It Is Used

Allows access to object attributes and methods.

## Easy Example

```py
class Student: def __init__(self, name): self.name = name
```

## How It Works

### self.name

### means:

### object_name.name

## Important Interview Questions

- What is self?

- Is self a keyword?

## Short Interview Answer

self refers to the current object and is used to access object variables and methods.

## Important Notes

- Required in instance methods.

- Not a reserved keyword.

## Common Mistakes

- Forgetting self in method definitions.

## Quick Revision Sheet

### self.variable

## Encapsulation

## Definition

Encapsulation means hiding data and controlling access to it.

## Why It Is Used

Protects data from accidental modification.

## Easy Example

ATM machine.

You can withdraw money but cannot directly access the bank database.

## How It Works

```py
class Account: def __init__(self): self.__balance = 1000
```

Double underscore makes it private.

## Important Interview Questions

- What is encapsulation?

- Why is encapsulation important?

## Short Interview Answer

Encapsulation hides internal data and provides controlled access through methods.

## Important Notes

- Improves security.

- Improves maintainability.

## Common Mistakes

- Assuming private variables are completely inaccessible.

## Quick Revision Sheet

### __variable

## Inheritance

## Definition

Inheritance allows one class to inherit properties and methods from another class.

## Why It Is Used

Promotes code reuse.

## Easy Example

### Animal → Parent Class

### Dog → Child Class

Dog automatically gets Animal properties.

## How It Works

```py
class Animal: def sound(self): print("Animal Sound")class Dog(Animal): passd = Dog()d.sound()
```

### Output:

### Animal Sound

## Important Interview Questions

- What is inheritance?

- What are parent and child classes?

## Short Interview Answer

Inheritance allows a child class to reuse properties and methods of a parent class.

## Important Notes

- Reuse code.

- Reduce duplication.

## Common Mistakes

- Creating unnecessary inheritance hierarchies.

## Quick Revision Sheet

```py
class Child(Parent):
```

## Polymorphism

## Definition

### Polymorphism means "many forms."

The same method behaves differently for different objects.

## Why It Is Used

Makes code flexible and reusable.

## Easy Example

### Dog → Bark

### Cat → Meow

Both have a sound() method.

## How It Works

```py
class Dog: def sound(self): print("Bark")class Cat: def sound(self): print("Meow")
```

Same method name.

Different behavior.

## Important Interview Questions

- What is polymorphism?

- Why is it useful?

## Short Interview Answer

Polymorphism allows the same interface or method name to behave differently for different objects.

## Important Notes

- Improves flexibility.

- Reduces conditional logic.

## Common Mistakes

- Confusing polymorphism with inheritance.

## Quick Revision Sheet

### Same methodDifferent behavior

## Abstraction

## Definition

Abstraction hides implementation details and shows only essential information.

## Why It Is Used

Reduces complexity.

## Easy Example

Driving a car.

### You use:

- Steering

- Brake

- Accelerator

You don't need to know engine internals.

## How It Works

Python provides abstract classes.

### Example:

### from abc import ABC, abstractmethod

## Important Interview Questions

- What is abstraction?

- Difference between abstraction and encapsulation?

## Short Interview Answer

Abstraction hides implementation details and exposes only necessary functionality.

## Important Notes

- Simplifies usage.

- Focuses on what rather than how.

## Common Mistakes

- Confusing abstraction with encapsulation.

## Quick Revision Sheet

### Hide complexityShow essentials

## Difference Between Encapsulation and Abstraction

## Difference Between Class and Object

### Example:

```py
class Student: passs1 = Student()
```

### Class = Student

### Object = s1

## Four Pillars of OOP

### Encapsulation

Hide data.

### Inheritance

Reuse code.

### Polymorphism

One interface, many forms.

### Abstraction

Hide complexity.

## Frequently Asked Interview Questions

## Q1. What are the four pillars of OOP?

### Answer

- Encapsulation

- Inheritance

- Polymorphism

- Abstraction

## Q2. What is the difference between Class and Object?

### Answer

A class is a blueprint, while an object is an instance created from that blueprint.

## Q3. What is init()?

### Answer

A constructor method automatically called when an object is created.

## Q4. What is self?

### Answer

self refers to the current object.

## Q5. Why is inheritance useful?

### Answer

It allows code reuse and reduces duplication.

## Chapter 1.4 Quick Revision Sheet

## Class

```py
class Student: pass
```

## Object

### s1 = Student()

## Constructor

```py
def __init__(self):
```

## Self

### self.name

## Encapsulation

### __balance

## Inheritance

```py
class Child(Parent):
```

## Polymorphism

### Same methodDifferent behavior

## Abstraction

### Hide complexityShow essentials

## Ultimate Interview Cheat Sheet

Class → BlueprintObject → Instance__init__() → Constructorself → Current ObjectEncapsulation → Hide DataInheritance → Reuse CodePolymorphism → Same Method, Different BehaviorAbstraction → Hide Complexity4 Pillars:1. Encapsulation2. Inheritance3. Polymorphism4. Abstraction

## Top Interview Questions from Chapter 1.4

- What is OOP?

- What is a class?

- What is an object?

- What is a constructor?

- What is self?

- What is encapsulation?

- What is inheritance?

- What is polymorphism?

- What is abstraction?

- What are the four pillars of OOP?

