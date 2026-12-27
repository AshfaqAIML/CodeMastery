---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L10
title: "CLASSES (ES6)"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 10
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-22-classes-es6"
---

**Summary.** Classes in JavaScript provide a cleaner and more structured way to create objects and implement inheritance. They are built on top of prototypes but offer a syntax similar to other programming languages. Classes make code easier to read, maintain, and…
**Prerequisites.** None recorded.

---

# CLASSES (ES6)

## Introduction

Classes in JavaScript provide a cleaner and more structured way to create objects and implement inheritance. They are built on top of prototypes but offer a syntax similar to other programming languages.

Classes make code easier to read, maintain, and organize.

## What is a Class

A class is a blueprint for creating objects.

### Example:

```py
class Person { constructor(name, age) { this.name = name; this.age = age; }}let p1 = new Person("Ali", 25);console.log(p1.name);
```

### Output:

### Ali

## Constructor Method

The constructor is a special method used to initialize object properties.

```py
class Car { constructor(brand) { this.brand = brand; }}let car1 = new Car("BMW");console.log(car1.brand);
```

## Adding Methods

Methods are functions inside a class.

```py
class Person { constructor(name) { this.name = name; } greet() { console.log("Hello " + this.name); }}let user = new Person("Ali");user.greet();
```

### Output:

### Hello Ali

## Class Expression

Classes can also be stored in variables.

```js
let Person = class { constructor(name) { this.name = name; }};let p = new Person("Ali");
```

## Inheritance using extends

Classes can inherit properties and methods from another class.

```py
class Animal { eat() { console.log("Eating"); }}class Dog extends Animal { bark() { console.log("Barking"); }}let d = new Dog();d.eat();d.bark();
```

### Output:

### Eating

### Barking

## super Keyword

Used to call parent class constructor.

```py
class Animal { constructor(name) { this.name = name; }}class Dog extends Animal { constructor(name, breed) { super(name); this.breed = breed; }}let d = new Dog("Tommy", "Labrador");console.log(d.name, d.breed);
```

### Output:

### Tommy Labrador

## Method Overriding

Child class can override parent methods.

```py
class Animal { speak() { console.log("Animal sound"); }}class Dog extends Animal { speak() { console.log("Bark"); }}let d = new Dog();d.speak();
```

### Output:

### Bark

## Static Methods

Belong to class, not objects.

```py
class MathUtil { static add(a, b) { return a + b; }}console.log(MathUtil.add(2, 3));
```

### Output:

### 5

## Getters and Setters

Used to control access to properties.

```py
class Person { constructor(name) { this._name = name; } get name() { return this._name; } set name(value) { this._name = value; }}let p = new Person("Ali");console.log(p.name);p.name = "Sara";console.log(p.name);
```

### Output:

### Ali

### Sara

## Real-World Example

```py
class Product { constructor(name, price) { this.name = name; this.price = price; } getPrice() { return this.price; }}class DiscountedProduct extends Product { constructor(name, price, discount) { super(name, price); this.discount = discount; } finalPrice() { return this.price - (this.price * this.discount / 100); }}let item = new DiscountedProduct("Laptop", 50000, 10);console.log(item.finalPrice());
```

### Output:

### 45000

## Difference: Class vs Function Constructor

## Common Mistakes

- Forgetting to use new keyword

- Not calling super() in child constructor

- Confusing static methods with instance methods

- Using class without understanding prototype

- Naming conflicts with getters/setters

## Interview Questions

- What is a class in JavaScript?

- Difference between class and constructor function?

- What is inheritance in classes?

- What is super keyword?

- What are static methods?

- What are getters and setters?

## Practice Exercises

- Create a class for Student

- Add methods inside class

- Create child class using extends

- Override method

- Use static method

## Mini Practice Task

### Create class:

- User (name, age)

- Method to display details

## Challenge Task

### Create system:

- Vehicle → speed

- Car → brand

- Add method to calculate speed

