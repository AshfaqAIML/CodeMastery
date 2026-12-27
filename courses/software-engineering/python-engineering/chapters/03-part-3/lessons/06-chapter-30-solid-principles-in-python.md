---
lesson_id: PYTHON-ENGINEERING-CH03-L06
title: "SOLID Principles in Python"
chapter_id: PYTHON-ENGINEERING-CH03
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 6
tags: "python-mastery"
original_slug: "chapter-30-solid-principles-in-python"
---

**Summary.** SOLID principles are a set of five design principles used in object-oriented programming to create clean, maintainable, and scalable software.
**Prerequisites.** None recorded.

---

# SOLID Principles in Python

## Concept Explanation

SOLID principles are a set of five design principles used in object-oriented programming to create clean, maintainable, and scalable software.

These principles were introduced by Robert C. Martin (Uncle Bob) and are widely used in modern software engineering.

### The word SOLID is an acronym:

S – Single Responsibility PrincipleO – Open/Closed PrincipleL – Liskov Substitution PrincipleI – Interface Segregation PrincipleD – Dependency Inversion Principle

### These principles help developers design systems that are:

### MaintainableFlexibleTestableScalable

## Single Responsibility Principle (SRP)

### Definition:

A class should have only one reason to change.

This means a class should have one responsibility only.

### Bad Example:

```py
class User: def __init__(self, name): self.name = name def save_to_database(self): pass def send_email(self): pass
```

### Problems:

### User class handlesUser dataDatabase logicEmail logic

### Better Design:

```py
class User: def __init__(self, name): self.name = nameclass UserRepository: def save(self, user): passclass EmailService: def send_email(self, user): pass
```

Each class has one responsibility.

## Open/Closed Principle (OCP)

### Definition:

Software entities should be open for extension but closed for modification.

This means we should add new functionality without changing existing code.

### Bad Example:

```py
class PaymentProcessor: def process(self, method): if method == "card": print("Processing card") elif method == "paypal": print("Processing PayPal")
```

Adding new payment methods requires modifying the class.

### Better Design:

```py
class Payment: def process(self): passclass CardPayment(Payment): def process(self): print("Processing card")class PayPalPayment(Payment): def process(self): print("Processing PayPal")
```

Now new payment types can be added without changing existing code.

## Liskov Substitution Principle (LSP)

### Definition:

Objects of a parent class should be replaceable with objects of a child class without breaking the program.

### Example:

```py
class Bird: def fly(self): pass
```

### If we create:

```py
class Penguin(Bird): def fly(self): raise Exception("Penguins can't fly")
```

This breaks LSP.

### Better design:

```py
class Bird: passclass FlyingBird(Bird): def fly(self): pass
```

Now only birds that fly inherit FlyingBird.

## Interface Segregation Principle (ISP)

### Definition:

Clients should not be forced to depend on methods they do not use.

### Bad Example:

```py
class Worker: def work(self): pass def eat(self): pass
```

### Problem:

A robot worker does not eat.

### Better Design:

```py
class Workable: def work(self): passclass Eatable: def eat(self): pass
```

Classes implement only required interfaces.

## Dependency Inversion Principle (DIP)

### Definition:

High-level modules should not depend on low-level modules. Both should depend on abstractions.

### Bad Example:

```py
class MySQLDatabase: def connect(self): passclass App: def __init__(self): self.db = MySQLDatabase()
```

The application depends directly on MySQL.

### Better Design:

```py
class Database: def connect(self): passclass MySQLDatabase(Database): def connect(self): passclass App: def __init__(self, db): self.db = db
```

Now the app works with any database implementation.

## SOLID Principles Diagram

Clean Architecture | SOLID Principles -------------------------------- | SRP | OCP | LSP | ISP | DIP |

These principles guide the design of clean software architecture.

## Benefits of SOLID Principles

Using SOLID principles improves software systems in several ways.

### Maintainability

Code becomes easier to modify.

### Scalability

New features can be added without breaking existing code.

### Reusability

Components can be reused in different parts of the system.

### Testability

Unit testing becomes easier.

## Real-World Example — Notification System

### Notification types:

### EmailNotificationSMSNotificationPushNotification

### Each class implements:

### send()

Adding new notification types does not require modifying existing classes.

This follows Open/Closed Principle.

## Common Mistakes

### Ignoring SOLID principles

Large systems become messy and hard to maintain.

### Overengineering

Not every small program needs strict SOLID design.

### Misusing inheritance

Sometimes composition is better than inheritance.

## Interview Traps

### Interviewers often ask:

- What are SOLID principles?

- Explain SRP with example

- Difference between OCP and DIP

- Real-world examples of SOLID

- Why SOLID improves maintainability

### Example question:

### Why is Single Responsibility Principle important?

### Expected answer:

Because it reduces complexity and makes code easier to modify.

## Practice Questions

- What does SOLID stand for?

- Explain Single Responsibility Principle.

- What is Open/Closed Principle?

- Give an example of Dependency Inversion Principle.

- Why are SOLID principles important in large systems?

## Mini Project

### File Processing System

### Design system components:

### FileReaderFileProcessorFileWriter

Each class has one responsibility.

### Example:

```py
class FileReader: def read(self): passclass FileProcessor: def process(self): pass
```

This design follows SRP and DIP.

## Key Takeaways

SOLID principles help developers design clean, modular, and scalable software systems.

### Important concepts:

Single ResponsibilityOpen for extensionSubstitution without breakingSmall focused interfacesDepend on abstractions

These principles are widely used in backend systems, large applications, enterprise software, and modern software architecture.

## Summary

SOLID principles are five object-oriented design principles that help developers create clean, maintainable, and scalable software systems. These principles guide how classes and modules should be structured so that code remains flexible and easy to modify as systems grow.

Applying SOLID principles improves code readability, modularity, and reusability. It also makes systems easier to maintain because changes in one part of the code are less likely to affect other parts.

These principles are widely used in backend development, software architecture, enterprise applications, and large-scale systems, where well-structured code is essential for long-term maintainability and scalability.

