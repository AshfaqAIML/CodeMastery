---
lesson_id: PYTHON-ENGINEERING-CH02-L11
title: "Inheritance & Method Resolution Order"
chapter_id: PYTHON-ENGINEERING-CH02
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 11
tags: "python-mastery"
original_slug: "chapter-23-inheritance-method-resolution-order"
---

**Summary.** Inheritance is a core principle of Object-Oriented Programming that allows one class to inherit properties and methods from another class.
**Prerequisites.** None recorded.

---

# Inheritance & Method Resolution Order

## Concept Explanation

Inheritance is a core principle of Object-Oriented Programming that allows one class to inherit properties and methods from another class.

The class that provides the properties and methods is called the parent class (base class), and the class that inherits them is called the child class (derived class).

Inheritance helps reuse existing code, reduce duplication, and create relationships between classes.

### Example:

### Vehicle → Car

The Car class can inherit features from the Vehicle class.

## Real-World Analogy

Consider a family relationship.

### Parent → Child

### Children inherit characteristics from their parents such as:

- Eye color

- Height

- Genetic traits

### Similarly in programming:

### Vehicle → CarVehicle → BikeVehicle → Truck

### All child classes inherit basic vehicle properties like:

### start()stop()speedfuel

## Basic Inheritance in Python

### Example:

```py
class Animal: def speak(self): print("Animal makes a sound")class Dog(Animal): def bark(self): print("Dog barks")
```

### Creating object:

### d = Dog()d.speak()d.bark()

### Output:

### Animal makes a soundDog barks

The Dog class inherits the speak() method from Animal.

## Parent and Child Classes

### In inheritance:

### Parent Class → SuperclassChild Class → Subclass

### Example structure:

### Animal | Dog

### The child class can:

- Use parent methods

- Add new methods

- Override parent methods

## Types of Inheritance

Python supports several inheritance types.

### Single Inheritance

One child inherits from one parent.

### Animal → Dog

### Example:

```py
class Animal: passclass Dog(Animal): pass
```

### Multiple Inheritance

A child inherits from multiple parents.

### Parent1 |Parent2 | Child

### Example:

```py
class Father: passclass Mother: passclass Child(Father, Mother): pass
```

### Multilevel Inheritance

A chain of inheritance.

### Grandparent → Parent → Child

### Example:

```py
class Animal: passclass Dog(Animal): passclass Puppy(Dog): pass
```

### Hierarchical Inheritance

Multiple child classes inherit from one parent.

### Animal / \ Dog Cat

### Hybrid Inheritance

Combination of multiple inheritance types.

## Method Overriding

A child class can redefine a method of the parent class.

### Example:

```py
class Animal: def speak(self): print("Animal sound")class Dog(Animal): def speak(self): print("Dog barks")
```

### Usage:

### d = Dog()d.speak()

### Output:

### Dog barks

The child class method overrides the parent method.

## Using super()

The super() function allows the child class to call methods from the parent class.

### Example:

```py
class Animal: def speak(self): print("Animal sound")class Dog(Animal): def speak(self): super().speak() print("Dog barks")
```

### Output:

### Animal soundDog barks

super() ensures proper method execution in inheritance hierarchies.

## Constructor Inheritance

Child classes can inherit constructors from parent classes.

### Example:

```py
class Animal: def __init__(self, name): self.name = nameclass Dog(Animal): pass
```

### Usage:

### d = Dog("Tom")print(d.name)

### Output:

### Tom

## Method Resolution Order (MRO)

Method Resolution Order (MRO) defines the order in which Python searches for methods in a class hierarchy.

This becomes important when multiple inheritance is used.

### Example:

```py
class A: passclass B(A): passclass C(A): passclass D(B, C): pass
```

### Search order:

### D → B → C → A

Python follows the C3 Linearization algorithm to determine this order.

## Viewing MRO in Python

### You can view the method resolution order using:

### ClassName.mro()

### Example:

```py
print(D.mro())
```

### Output:

### [D, B, C, A, object]

This tells Python where to look for methods.

## Diamond Problem

In multiple inheritance, a situation called the Diamond Problem can occur.

### Structure:

### A / \ B C \ / D

If class D calls a method from A, Python must decide which path to follow.

Python solves this using MRO rules, ensuring the method is called only once.

## Advantages of Inheritance

Inheritance provides several benefits.

### Code Reusability

Child classes reuse parent class code.

### Extensibility

New features can be added easily.

### Hierarchical Design

Classes form logical relationships.

### Reduced Code Duplication

Common functionality is written once.

## Common Mistakes

### Overusing inheritance

Not every relationship should use inheritance.

Sometimes composition is better.

### Breaking encapsulation

Child classes should not directly modify parent class internals.

### Complex inheritance hierarchies

Deep inheritance chains can make code difficult to understand.

## Interview Traps

### Interviewers often ask:

- What is inheritance?

- Difference between inheritance and composition

- What is method overriding?

- What is MRO?

- Explain the diamond problem

### Example question:

### What is the purpose of super()?

### Expected answer:

It allows child classes to access parent class methods.

## Practice Questions

- Create a parent class and child class in Python.

- Demonstrate method overriding.

- Implement multilevel inheritance.

- Show method resolution order using .mro().

- Explain the diamond problem.

## Mini Project

### Vehicle Management System

### Parent class:

### Vehicle

### Attributes:

### speedfuelbrand

### Child classes:

### CarBikeTruck

Each child class inherits common features from Vehicle while adding its own methods.

### Example:

```py
class Vehicle: def start(self): print("Vehicle started")class Car(Vehicle): def open_trunk(self): print("Trunk opened")
```

## Key Takeaways

Inheritance allows classes to reuse and extend functionality from other classes.

### Important concepts:

### Parent classChild classMethod overridingsuper()Method Resolution Order

Inheritance helps build scalable and maintainable systems by organizing classes into logical hierarchies.

## Summary

Inheritance is an Object-Oriented Programming concept that allows a class to reuse the properties and methods of another class. The class that provides the features is called the parent class (superclass), while the class that inherits those features is called the child class (subclass).

Inheritance helps reduce code duplication and makes programs easier to extend and maintain. A child class can use methods from the parent class, add new methods, or override existing methods to provide specialized behavior.

Python supports several types of inheritance, including single inheritance, multiple inheritance, multilevel inheritance, hierarchical inheritance, and hybrid inheritance. These inheritance types allow developers to model relationships between classes in different ways.

A key concept in inheritance is method overriding, where a child class defines a method with the same name as a method in the parent class to provide a different implementation.

Python also provides the super() function, which allows a child class to access methods or constructors from its parent class. This helps maintain proper initialization and behavior when working with inherited classes.

When multiple inheritance is used, Python determines which method should be executed using the Method Resolution Order (MRO). MRO defines the order in which Python searches classes for a method or attribute. Python follows a specific algorithm called C3 Linearization to ensure a consistent and predictable method search order.

Inheritance is widely used in software design because it enables code reuse, hierarchical organization of classes, and easier system expansion. It is commonly applied in frameworks, libraries, and large software systems where multiple classes share similar functionality.

