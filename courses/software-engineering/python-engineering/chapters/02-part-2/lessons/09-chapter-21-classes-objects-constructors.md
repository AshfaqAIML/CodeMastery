---
lesson_id: PYTHON-ENGINEERING-CH02-L09
title: "Classes, Objects & Constructors"
chapter_id: PYTHON-ENGINEERING-CH02
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 9
tags: "python-mastery"
original_slug: "chapter-21-classes-objects-constructors"
---

**Summary.** Object-Oriented Programming (OOP) is a programming paradigm that organizes code using objects and classes. Instead of writing programs as a sequence of instructions, OOP models real-world entities using objects that contain both data and behavior.
**Prerequisites.** None recorded.

---

# Classes, Objects & Constructors

## Concept Explanation

Object-Oriented Programming (OOP) is a programming paradigm that organizes code using objects and classes. Instead of writing programs as a sequence of instructions, OOP models real-world entities using objects that contain both data and behavior.

A class is a blueprint or template used to create objects. It defines the attributes (data) and methods (functions) that the objects will have.

An object is an instance of a class. It represents a specific entity created from the class blueprint.

### Example:

```py
class Car: pass
```

Here Car is a class.

### Creating an object:

### car1 = Car()

Here car1 is an object of the Car class.

Classes allow developers to design systems that are modular, reusable, and easier to maintain.

## Real-World Analogy

Consider a Car Factory.

The factory uses a blueprint to produce cars.

### Blueprint → ClassActual Car → Object

### All cars share common properties:

### colormodelenginespeed

Each individual car is an object created from the same blueprint.

## Defining a Class

A class is defined using the class keyword.

### Example:

```py
class Student: pass
```

This defines a class named Student.

## Creating Objects

Objects are created using the class name.

### Example:

### student1 = Student()student2 = Student()

### Here:

### student1 → objectstudent2 → object

Both objects belong to the same class.

## Attributes (Instance Variables)

Attributes store data inside objects.

### Example:

```py
class Student: def __init__(self, name, age): self.name = name self.age = age
```

### Creating object:

### s1 = Student("Ali", 20)

### Access attribute:

```py
print(s1.name)
```

### Output:

### Ali

Attributes represent properties of objects.

## Methods

Methods are functions defined inside a class that operate on object data.

### Example:

```py
class Student: def greet(self): print("Hello student")
```

### Calling method:

### s = Student()s.greet()

### Output:

### Hello student

Methods define the behavior of objects.

## The self Parameter

In Python, the first parameter of a class method is always self.

self refers to the current object instance.

### Example:

```py
class Student: def show(self): print("Student object")
```

### Calling:

### s = Student()s.show()

### Python internally converts this call into:

### Student.show(s)

So self represents the object calling the method.

## Constructors

A constructor is a special method that runs automatically when an object is created.

In Python, constructors are defined using the __init__() method.

### Example:

```py
class Student: def __init__(self, name, age): self.name = name self.age = age
```

### Creating object:

### s1 = Student("Ali", 20)

### When the object is created:

### __init__() runs automatically

Constructors are used to initialize object attributes.

## Constructor Example

### Example program:

```py
class Car: def __init__(self, brand, speed): self.brand = brand self.speed = speed def display(self): print(self.brand, self.speed)
```

### Creating objects:

### c1 = Car("Toyota", 120)c2 = Car("BMW", 180)

### Calling method:

### c1.display()

### Output:

### Toyota 120

## Default Constructors

A constructor can also exist without parameters.

### Example:

```py
class Car: def __init__(self): print("Car object created")
```

### Creating object:

### c = Car()

### Output:

### Car object created

## Instance vs Class Attributes

Attributes can belong either to objects or to the class itself.

### Example:

```py
class Student: school = "ABC School"
```

### Here:

### school → class attribute

### Instance attribute example:

### self.name

### Comparison:

## Multiple Objects

Classes allow creation of many objects with different data.

### Example:

```py
class Student: def __init__(self, name): self.name = name
```

### Objects:

### s1 = Student("Ali")s2 = Student("Sara")s3 = Student("Omar")

Each object stores different data.

## Object Lifecycle

### Object lifecycle:

### Object creationInitializationUsageDeletion

Deletion occurs automatically when objects are no longer referenced.

## Common Mistakes

### Forgetting self

### Incorrect:

```py
def show():
```

### Correct:

```py
def show(self):
```

### Incorrect constructor name

### Constructor must be:

### __init__

### Not:

### init

### Accessing attributes incorrectly

### Use:

### object.attribute

## Interview Questions

- What is a class in Python?

- What is an object?

- What is the purpose of the __init__ method?

- What does the self keyword represent?

- What is the difference between class attributes and instance attributes?

## Practice Questions

- Create a class Car with attributes brand and speed.

- Create multiple objects of a class.

- Write a class Rectangle with area calculation.

- Implement a class with both attributes and methods.

- Create a constructor that initializes object data.

## Key Takeaways

Classes and objects form the foundation of object-oriented programming in Python.

### Important concepts include:

Class → blueprintObject → instance of classAttributes → object dataMethods → object behaviorConstructor → initializes objects

Understanding classes and objects allows developers to build structured, reusable, and scalable software systems.

### Summary

Object-Oriented Programming (OOP) organizes programs using classes and objects. A class is a blueprint used to create objects, while an object is an instance of a class that represents a specific entity.

### Example class:

```py
class Student: pass
```

### Creating objects:

### s1 = Student()s2 = Student()

Here Student is the class and s1, s2 are objects.

## Attributes

Attributes are variables that store data inside an object.

### Example:

```py
class Student: def __init__(self, name, age): self.name = name self.age = age
```

### Creating an object:

### s = Student("Ali", 20)

### Accessing attributes:

```py
print(s.name)
```

## Methods

Methods are functions defined inside a class that describe the behavior of objects.

### Example:

```py
class Student: def greet(self): print("Hello")
```

### Calling the method:

### s = Student()s.greet()

## The self Parameter

The self parameter refers to the current object instance. It allows access to the object's attributes and methods within the class.

## Constructors

A constructor is a special method that automatically runs when an object is created. In Python, the constructor is defined using the __init__() method.

### Example:

```py
class Car: def __init__(self, brand): self.brand = brand
```

Creating an object automatically calls the constructor.

## Class vs Instance Attributes

- Instance attributes belong to a specific object.

- Class attributes are shared by all objects of the class.

## Key Idea

Classes and objects form the foundation of object-oriented programming. Classes define structure and behavior, objects store data and perform actions, and constructors initialize object attributes when objects are created. These concepts help developers design modular, reusable, and scalable software systems.

