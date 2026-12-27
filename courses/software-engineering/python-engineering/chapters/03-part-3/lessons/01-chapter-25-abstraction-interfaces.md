---
lesson_id: PYTHON-ENGINEERING-CH03-L01
title: "Abstraction & Interfaces"
chapter_id: PYTHON-ENGINEERING-CH03
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 1
tags: "python-mastery"
original_slug: "chapter-25-abstraction-interfaces"
---

**Summary.** Abstraction is one of the four fundamental principles of Object-Oriented Programming. It refers to the process of hiding complex internal implementation details and exposing only the essential features of an object.
**Prerequisites.** None recorded.

---

# Abstraction & Interfaces

## Concept Explanation

Abstraction is one of the four fundamental principles of Object-Oriented Programming. It refers to the process of hiding complex internal implementation details and exposing only the essential features of an object.

In simple terms, abstraction focuses on what an object does rather than how it does it.

This allows users of a class to interact with objects through simple interfaces without worrying about the internal complexity of the system.

Abstraction helps developers build systems that are easier to understand, use, and maintain.

## Real-World Analogy

Consider a car.

### When driving a car, a driver interacts with:

### Steering wheelAcceleratorBrakeGear

### The driver does not need to understand the internal workings of:

### Engine mechanicsFuel injection systemTransmission system

The car hides the complex implementation and exposes only a simple interface.

This is exactly what abstraction does in programming.

## Abstraction in Programming

In software systems, abstraction allows developers to create simplified interfaces for complex systems.

### Example:

### A payment system may have different payment methods:

### Credit CardUPIPayPal

### The system may define a common interface:

### process_payment()

Each payment method implements the internal logic differently, but the user interacts with the same interface.

## Abstract Classes

An abstract class is a class that cannot be instantiated directly. It serves as a blueprint for other classes.

### Abstract classes may contain:

- Abstract methods (methods without implementation)

- Concrete methods (fully implemented methods)

In Python, abstract classes are implemented using the abc module.

## Creating an Abstract Class

### Example:

from abc import ABC, abstractmethodclass Shape(ABC): @abstractmethod def area(self): pass

### Here:

### Shape

is an abstract class.

### The method:

### area()

must be implemented by child classes.

## Implementing Abstract Methods

### Example:

from abc import ABC, abstractmethodclass Shape(ABC): @abstractmethod def area(self): passclass Circle(Shape): def __init__(self, radius): self.radius = radius def area(self): return 3.14 * self.radius * self.radius

### Usage:

### c = Circle(5)print(c.area())

### Output:

### 78.5

The child class provides the implementation for the abstract method.

## Why Abstract Classes Are Useful

Abstract classes ensure that all derived classes implement required methods.

### Example:

### If multiple shapes exist:

### CircleRectangleTriangle

### Each must implement:

### area()

This guarantees consistent behavior across different classes.

## Interfaces

An interface is a structure that defines a set of methods that a class must implement.

Unlike regular classes, interfaces do not contain implementation logic.

Python does not have a strict interface keyword like Java, but interfaces can be created using abstract classes with only abstract methods.

### Example interface:

from abc import ABC, abstractmethodclass Payment(ABC): @abstractmethod def process_payment(self): pass

### Classes implementing the interface:

```py
class CreditCardPayment(Payment): def process_payment(self): print("Processing credit card payment")class UPIPayment(Payment): def process_payment(self): print("Processing UPI payment")
```

## Abstraction vs Encapsulation

Encapsulation controls data access, while abstraction simplifies system interaction.

## Abstraction Diagram

### Example:

Payment (Abstract Class) | ----------------------- | |CreditCardPayment UPIPayment

### Both classes implement the same method:

### process_payment()

## Benefits of Abstraction

Abstraction provides several advantages.

### Reduced Complexity

Users interact with simple interfaces rather than complex systems.

### Improved Maintainability

Internal implementation can change without affecting external usage.

### Better Code Organization

Classes follow clear responsibilities.

### Scalability

New implementations can be added easily.

## Example — Database System

### Applications interact with databases through simple commands:

### connect()insert()update()delete()

The application does not need to know the internal workings of the database engine.

This is abstraction in action.

## Common Mistakes

### Confusing abstraction with encapsulation

Encapsulation protects data, while abstraction hides complexity.

### Using abstraction unnecessarily

Small programs may not require abstract classes.

### Forgetting to implement abstract methods

If a child class does not implement required abstract methods, Python will raise an error.

## Interview Traps

### Interviewers commonly ask:

- What is abstraction?

- Difference between abstraction and encapsulation

- What is an abstract class?

- How are interfaces implemented in Python?

### Example interview question:

### Why do we use abstract classes?

### Expected answer:

To enforce a common interface and ensure child classes implement required methods.

## Practice Questions

- Define abstraction in OOP.

- What is an abstract class?

- What is the difference between abstraction and encapsulation?

- Implement an abstract class in Python.

- Explain interfaces with an example.

## Mini Project

### Payment Processing System

### Abstract class:

### Payment

### Abstract method:

### process_payment()

### Implementations:

### CreditCardPaymentUPIPaymentPayPalPayment

Each class implements the payment logic while sharing the same interface.

## Key Takeaways

Abstraction hides complex implementation details and exposes only essential functionality.

### Important concepts:

### Abstract classAbstract methodInterfaceCommon contract for classes

Abstraction helps developers design systems that are simple to use, flexible, and scalable, which is essential for building large software applications.

## Summary

Abstraction is an Object-Oriented Programming principle that focuses on hiding complex implementation details and exposing only the essential features of a system. It allows users to interact with objects through a simple interface without needing to understand how the internal processes work.

The main idea of abstraction is to focus on what an object does rather than how it does it. By hiding unnecessary details, abstraction reduces complexity and makes programs easier to use and maintain.

In Python, abstraction is commonly implemented using abstract classes. An abstract class acts as a blueprint for other classes and cannot be instantiated directly. It may contain abstract methods, which are methods declared without implementation that must be defined by child classes.

Python provides the abc (Abstract Base Class) module to create abstract classes and enforce method implementation using the @abstractmethod decorator.

Abstraction is also closely related to the concept of interfaces, which define a set of methods that classes must implement. While Python does not have a dedicated interface keyword like some other languages, interfaces can be implemented using abstract classes that contain only abstract methods.

The purpose of abstraction is to simplify complex systems, enforce consistent behavior across related classes, and improve software maintainability. By defining common interfaces, developers can ensure that different classes follow the same structure while implementing their own internal logic.

Abstraction differs from encapsulation in that encapsulation focuses on protecting data, while abstraction focuses on hiding complexity and presenting a simplified interface to the user.

Because it promotes cleaner design and reduces system complexity, abstraction is widely used in frameworks, APIs, database systems, and large software architectures.

