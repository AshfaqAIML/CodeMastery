---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH03-L07
title: "Chapter 22 — Classes and OOP"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH03
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 7
tags: "oop,class,object,constructor,instance,this,method,encapsulation,inheritance,polymorphism,extends"
original_slug: "chapter-22-classes-and-oop"
---

**Summary.** Imagine a car manufacturing company. The company produces thousands of cars.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand Object-Oriented Programming (OOP)
- Understand classes
- Create objects from classes
- Use constructors
- Understand encapsulation
- Understand inheritance
- Understand polymorphism
- Understand real-world OOP usage
- Avoid common beginner mistakes

---

# Chapter 22 — Classes and OOP

# Chapter Introduction

Imagine a car manufacturing company.

The company produces thousands of cars.

Examples:

- Car 1

- Car 2

- Car 3

- Car 4

All cars share common characteristics:

- Brand

- Color

- Speed

- Fuel Type

And common actions:

- Start()

- Stop()

- Accelerate()

Instead of designing each car from scratch, engineers create a blueprint.

That blueprint is used to create many cars.

In Object-Oriented Programming (OOP), this blueprint is called a:

Class

And the actual cars created from the blueprint are called:

Objects

Classes and OOP help developers organize code, reduce duplication, and build scalable applications.

Modern JavaScript applications use OOP concepts extensively.

# Why OOP Exists

Imagine building a school management system.

Without OOP:

```js
let student1Name = "Ali";
let student1Age = 20;

let student2Name = "Kamraan";
let student2Age = 24;

let student3Name = "Aisha";
let student3Age = 22;
```

As the number of students grows:

```text
Hundreds Of Variables

↓

Messy Code

↓

Difficult Maintenance
```

OOP solves this problem.

# What Is Object-Oriented Programming?

Object-Oriented Programming (OOP) is a programming style that organizes code using:

- Objects

- Classes

- Properties

- Methods

# Visual Diagram

```text
Class

↓

Create Object

↓

Use Object
```

# Real-Life Analogy

Blueprint:

House Design

Actual House:

Built House

In OOP:

```text
Class

↓

Blueprint
Object

↓

Actual Thing
```

# What Is a Class?

A class is a blueprint used to create objects.

Visual Diagram:

```text
Class

↓

Object 1

Object 2

Object 3
```

# Class Syntax

```js
class ClassName {

}
```

# First Class Example

```js
class Student {

}
```

This creates a class.

But currently it does nothing.

# Creating Objects

Objects are created using:

new

keyword.

# Example

```js
class Student {

}

let student1 = new Student();

console.log(student1);
```

**Output:**

```js
Student {}

```text
An object has been created.
```
```

# Visual Diagram

```text
Student Class

↓

new Student()

↓

Student Object
```

# Constructor

A constructor initializes objects.

Think of it as:

Object Setup Function

# Syntax

```js
constructor(){

}
```

# Example

```js
class Student {

    constructor(){

        console.log("Student Created");

    }

}

let student1 = new Student();
```

**Output:**

```text
Student Created
```

# Why Constructors Exist

When objects are created, we often want to provide initial values.

Example:

- Name

- Age

- Course

Constructors help with this.

# Constructor With Parameters

```js
class Student {

    constructor(name, age){

        this.name = name;

        this.age = age;

    }

}
```

# Creating Objects

```js
let student1 = new Student("Kamraan", 24);
```

# Visual Diagram

```text
Arguments

↓

Constructor

↓

Object Properties
```

# Understanding this

Inside classes:

this

refers to the current object.

Example:

```js
this.name = name;
```

Means:

```text
Current Object

↓

name Property

↓

Store Value
```

# Complete Example

```js
class Student {

    constructor(name, age){

        this.name = name;

        this.age = age;

    }

}

let student1 = new Student("Kamraan", 24);

console.log(student1);
```

**Output:**

```js
Student {
  name: "Kamraan",
  age: 24
}
```

# Visual Diagram

```text
Student

↓

name → Kamraan

age  → 24
```

# Methods

Classes can contain functions.

These functions are called methods.

# Example

```js
class Student {

    constructor(name){

        this.name = name;

    }

    greet(){

        console.log(`Hello ${this.name}`);

    }

}
```

# Creating Object

```js
let student1 = new Student("Kamraan");

student1.greet();
```

**Output:**

```text
Hello Kamraan
```

# Visual Diagram

```text
Student Object

↓

greet()

↓

Hello Kamraan
```

# Multiple Objects

One class can create many objects.

Example:

```js
let student1 = new Student("Kamraan");

let student2 = new Student("Ali");

let student3 = new Student("Aisha");
```

Each object stores different data.

# Visual Diagram

```text
Student Class

↓

student1

student2

student3
```

# Why Classes Are Useful

Without classes:

```js
let student1 = {

    name: "Kamraan"

};

let student2 = {

    name: "Ali"

};
```

Repeated structure.

With classes:

```js
class Student {

}
```

Reusable blueprint.

# Encapsulation

One of the core principles of OOP.

# What Is Encapsulation?

Encapsulation means:

```text
Data

+

Methods

↓

Grouped Together
```

# Example

```js
class BankAccount {

    constructor(balance){

        this.balance = balance;

    }

    deposit(amount){

        this.balance += amount;

    }

}
```

# Visual Diagram

```text
BankAccount

├── balance

└── deposit()
```

Data and functionality stay together.

# Why Encapsulation Matters

Benefits:

- Better Organization

- Better Security

- Easier Maintenance

# Inheritance

Another major OOP principle.

# What Is Inheritance?

Inheritance allows one class to reuse another class.

Visual Diagram:

```text
Parent Class

↓

Child Class
```

# Real-Life Analogy

```text
Animal

↓

Dog

↓

German Shepherd
```

Each level inherits features from the previous one.

# Example

Parent Class:

```js
class Animal {

    speak(){

        console.log("Animal Sound");

    }

}
```

Child Class:

```js
class Dog extends Animal {

}
```

# Using Inheritance

```js
let dog = new Dog();

dog.speak();
```

**Output:**

```text
Animal Sound
```

The child class inherited the method.

# Visual Diagram

```text
Animal

↓

speak()

↓

Dog

↓

Can Use speak()
```

# Adding New Methods

```js
class Dog extends Animal {

    bark(){

        console.log("Woof");

    }

}
let dog = new Dog();

dog.speak();

dog.bark();
```

**Output:**

```text
Animal Sound

Woof
```

# Why Inheritance Exists

Avoids duplication.

Without inheritance:

- speak()

- speak()

- speak()

Repeated in many classes.

With inheritance:

```text
Write Once

↓

Reuse Everywhere
```

# Polymorphism

Another important OOP concept.

# What Is Polymorphism?

Polymorphism means:

```text
Same Method Name

↓

Different Behavior
```

# Example

Parent Class:

```js
class Animal {

    speak(){

        console.log("Animal Sound");

    }

}
```

Child Class:

```js
class Dog extends Animal {

    speak(){

        console.log("Woof");

    }

}
```

# Using It

```js
let dog = new Dog();

dog.speak();
```

**Output:**

```text
Woof
```

The child version overrides the parent version.

# Visual Diagram

```text
Animal

↓

speak()

↓

Dog

↓

Custom speak()
```

# Real-World Example

E-Commerce Website

Product Class:

```js
class Product {

    constructor(name, price){

        this.name = name;

        this.price = price;

    }

}
```

Create Products:

```js
let laptop = new Product("Laptop", 50000);

let phone = new Product("Phone", 25000);
```

Objects are created using the same blueprint.

# Practical Example

```js
class Car {

    constructor(brand){

        this.brand = brand;

    }

    start(){

        console.log(`${this.brand} Started`);

    }

}
let car1 = new Car("Toyota");

car1.start();
```

**Output:**

```text
Toyota Started
```

# Internal Working

Example:

```js
let student = new Student("Kamraan");
```

Process:

```text
Class Found

↓

Constructor Called

↓

Object Created

↓

Properties Assigned

↓

Object Returned
```

# Common Beginner Mistakes

## Mistake 1

Forgetting new

Wrong:

```js
let student = Student();
```

Correct:

```js
let student = new Student();
```

## Mistake 2

Using this Outside Class

Wrong:

```js
this.name = "Kamraan";
```

Outside a class context.

## Mistake 3

Misspelling Constructor

Wrong:

constructer()

Correct:

constructor()

## Mistake 4

Forgetting extends

Wrong:

```js
class Dog Animal {

}
```

Correct:

```js
class Dog extends Animal {

}
```

# Best Practices

✓ Use classes for reusable blueprints.

✓ Use meaningful class names.

✓ Keep classes focused.

✓ Use inheritance only when appropriate.

✓ Group related data and methods.

✓ Avoid unnecessary complexity.

# Mini Exercise

- What is a class?

- What is an object?

- What is a constructor?

- What does this refer to?

- What is inheritance?

# Challenge Exercise

Create a:

Book Class

Store:

- Title

- Author

- Price

Add a method:

displayInfo()

Display all information.

# Real-World Scenario

Large React, Angular, and enterprise applications often use OOP concepts to model:

- Users

- Products

- Orders

- Payments

- Vehicles

- Employees

Classes help organize and scale large systems.

# Debugging Section

Problem:

```js
class Student {

    constructor(name){

        this.name = name;

    }

}

let student = Student("Kamraan");
```

**Error:**

```text
Class constructor cannot be invoked without 'new'
```

Reason:

new Keyword Missing

Solution:

```js
let student = new Student("Kamraan");
```

# Interview Preparation

### Beginner Questions

- What is OOP?

- What is a class?

- What is an object?

- What is a constructor?

- What does this mean?

- What is encapsulation?

- What is inheritance?

- What is polymorphism?

- Why are classes useful?

- What does extends do?

- Classes are blueprints for objects.

- Objects are instances of classes.

- Constructors initialize objects.

- this refers to the current object.

- Methods define object behavior.

- Encapsulation groups data and methods together.

- Inheritance allows code reuse.

- Polymorphism allows the same method name to behave differently.

- OOP improves organization, scalability, and maintainability.

# Key Terms

- OOP

- Class

- Object

- Constructor

- Instance

- this

- Method

- Encapsulation

- Inheritance

- Polymorphism

- extends

# Revision Notes

- Classes create objects.

- Objects are created using new.

- Constructors initialize data.

- Methods define behavior.

- Encapsulation groups related data.

- Inheritance promotes reuse.

- Polymorphism allows overriding behavior.

- OOP is heavily used in professional software development.

# MCQs

### 1. A class is:

A. Object

B. Blueprint

C. Variable

D. Loop

Answer: B

### 2. Objects are created using:

A. create

B. make

C. new

D. object

Answer: C

### 3. Which method initializes an object?

A. start()

B. init()

C. constructor()

D. create()

Answer: C

### 4. Which keyword creates inheritance?

A. inherit

B. extends

C. include

D. use

Answer: B

### 5. What does polymorphism mean?

A. Multiple Objects

B. Same Method, Different Behavior

C. Multiple Variables

D. Same Class, Same Behavior

Answer: B

# Coding Exercises

### Exercise 1

Create a Student class.

### Exercise 2

Create an object using the Student class.

### Exercise 3

Add a constructor.

### Exercise 4

Add a method called greet().

# Challenge Problems

### Problem 1

Create a Product class.

### Problem 2

Create an Employee class with methods.

### Problem 3

Implement inheritance using Animal and Dog classes.

# Solutions

### Exercise 1

```js
class Student {

}

### Exercise 2
let student = new Student();

### Exercise 3
class Student {

    constructor(name){

        this.name = name;

    }

}

### Exercise 4
class Student {

    constructor(name){

        this.name = name;

    }

    greet(){

        console.log(`Hello ${this.name}`);

    }

}
```

## Learning Objectives (recorded)

- Understand Object-Oriented Programming (OOP)
- Understand classes
- Create objects from classes
- Use constructors
- Understand encapsulation
- Understand inheritance
- Understand polymorphism
- Understand real-world OOP usage
- Avoid common beginner mistakes

## Key Takeaways (recorded)

- Classes are blueprints for objects.
- Objects are instances of classes.
- Constructors initialize objects.
- this refers to the current object.
- Methods define object behavior.
- Encapsulation groups data and methods together.
- Inheritance allows code reuse.
- Polymorphism allows the same method name to behave differently.
- OOP improves organization, scalability, and maintainability.

## Self-Assessment (recorded)

- A class is:
- Objects are created using:
- Which method initializes an object?
- Which keyword creates inheritance?
- What does polymorphism mean?

