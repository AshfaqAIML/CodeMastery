---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L09
title: "PROTOTYPES AND INHERITANCE"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-21-prototypes-and-inheritance"
---

**Summary.** JavaScript uses prototypes to implement inheritance. Every object in JavaScript has a hidden property called [[Prototype]], which links it to another object. This mechanism is called the prototype chain. Understanding prototypes is important for: Object reuse…
**Prerequisites.** None recorded.

---

# PROTOTYPES AND INHERITANCE

## Introduction

JavaScript uses prototypes to implement inheritance. Every object in JavaScript has a hidden property called [[Prototype]], which links it to another object. This mechanism is called the prototype chain.

Understanding prototypes is important for:

Object reuse

Memory efficiency

Understanding how JavaScript works internally

## What is Prototype

A prototype is an object from which other objects inherit properties and methods.

Every JavaScript object has a prototype.

## Example: Basic Object

```js
let obj = { name: "Ali"};console.log(obj);
```

Even though we only define name, the object has many built-in methods like toString(). These come from its prototype.

## Prototype Chain

If a property is not found in the object, JavaScript looks in its prototype.

If not found there, it continues up the chain.

## Example: Prototype Chain

```js
let arr = [1, 2, 3];console.log(arr.toString());
```

### Explanation:

toString() is not defined in array, but it exists in its prototype.

## proto (Accessing Prototype)

```js
let obj = {};console.log(obj.__proto__);
```

### Note:

__proto__ is used for learning, not recommended in production.

## Using Object.create()

Creates a new object with specified prototype.

```js
let parent = { greet: function() { console.log("Hello"); }};let child = Object.create(parent);child.greet();
```

### Output:

### Hello

## Constructor Functions and Prototype

```js
function Person(name) { this.name = name;}Person.prototype.sayHello = function() { console.log("Hello " + this.name);};let p1 = new Person("Ali");p1.sayHello();
```

### Output:

### Hello Ali

## Why Use Prototype

### If methods are defined inside constructor:

```js
function Person(name) { this.name = name; this.sayHello = function() { console.log("Hello " + this.name); };}
```

### Each object gets its own copy → memory waste

### Using prototype → shared method

## Inheritance Using Prototype

```js
let animal = { eat: function() { console.log("Eating"); }};let dog = Object.create(animal);dog.bark = function() { console.log("Barking");};dog.eat();dog.bark();
```

### Output:

### Eating

### Barking

## Prototype Chain Example

```js
let grandparent = { greet: function() { console.log("Hello from grandparent"); }};let parent = Object.create(grandparent);let child = Object.create(parent);child.greet();
```

### Output:

### Hello from grandparent

## hasOwnProperty()

Checks if property belongs to object itself.

```js
let obj = { name: "Ali" };console.log(obj.hasOwnProperty("name")); // trueconsole.log(obj.hasOwnProperty("toString")); // false
```

## Real-World Example

```js
function Product(name, price) { this.name = name; this.price = price;}Product.prototype.getPrice = function() { return this.price;};let p = new Product("Laptop", 50000);console.log(p.getPrice());
```

### Output:

### 50000

## Difference: Prototype vs Class

## Common Mistakes

- Defining methods inside constructor instead of prototype

- Misunderstanding prototype chain

- Using proto in production

- Confusing object copy with inheritance

- Not using hasOwnProperty

## Interview Questions

- What is prototype in JavaScript?

- What is prototype chain?

- Difference between proto and prototype?

- Why use prototype instead of constructor methods?

- What is inheritance in JavaScript?

- What is Object.create()?

## Practice Exercises

- Create object and access prototype

- Create constructor and add method using prototype

- Implement inheritance using Object.create

- Use hasOwnProperty

- Trace prototype chain

## Mini Practice Task

### Create constructor:

- User (name, age)

- Add method using prototype

- Print details

## Challenge Task

### Create system:

- Animal → eat()

- Dog → bark()

- Use prototype inheritance

