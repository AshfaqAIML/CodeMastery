---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L10
title: "OBJECTS IN JAVASCRIPT"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 10
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-10-objects-in-javascript"
---

**Summary.** Objects are one of the most important concepts in JavaScript. They are used to store data in key-value pairs and represent real-world entities. Examples: A user (name, age, email) A product (name, price, category) A car (brand, model, speed)
**Prerequisites.** None recorded.

---

# OBJECTS IN JAVASCRIPT

## Introduction

Objects are one of the most important concepts in JavaScript. They are used to store data in key-value pairs and represent real-world entities.

Examples:

A user (name, age, email)

A product (name, price, category)

A car (brand, model, speed)

## What is an Object

An object is a collection of properties.

### Each property has:

- Key (name)

- Value

### Example:

```js
let person = { name: "Ali", age: 25, city: "Delhi"};console.log(person);
```

### Output:

```js
{ name: "Ali", age: 25, city: "Delhi" }
```

## Accessing Object Properties

### Dot Notation

```js
console.log(person.name);
```

### Output:

### Ali

### Bracket Notation

```js
console.log(person["age"]);
```

### Output:

### 25

## Difference: Dot vs Bracket

### Example:

```js
let key = "city";console.log(person[key]);
```

### Output:

### Delhi

## Adding Properties

```js
person.country = "India";console.log(person);
```

## Updating Properties

```js
person.age = 30;console.log(person.age);
```

### Output:

### 30

## Deleting Properties

```js
delete person.city;console.log(person);
```

## Object Methods

Functions inside objects are called methods.

```js
let user = { name: "Ali", greet: function() { console.log("Hello " + this.name); }};user.greet();
```

### Output:

### Hello Ali

## this Keyword

Refers to the current object.

```js
let car = { brand: "BMW", show: function() { console.log(this.brand); }};car.show();
```

### Output:

### BMW

## Object Creation Methods

### Object Literal (Most Common)

```js
let student = { name: "Sara", marks: 90};
```

### Using new Object()

```js
let obj = new Object();obj.name = "Ali";obj.age = 22;
```

### Constructor Function

```js
function Person(name, age) { this.name = name; this.age = age;}let p1 = new Person("Ali", 25);console.log(p1.name);
```

### Output:

### Ali

## Nested Objects

Objects inside objects.

```js
let student = { name: "Ali", address: { city: "Delhi", pin: 12345 }};console.log(student.address.city);
```

### Output:

### Delhi

## Object.keys(), values(), entries()

```js
let user = { name: "Ali", age: 25};console.log(Object.keys(user));console.log(Object.values(user));console.log(Object.entries(user));
```

### Output:

### ["name", "age"]

### ["Ali", 25]

### [["name", "Ali"], ["age", 25]]

## Looping Through Objects

```js
for (let key in user) { console.log(key, user[key]);}
```

### Output:

### name Ali

### age 25

## Real-World Example

```js
let product = { name: "Laptop", price: 50000, quantity: 2, total: function() { return this.price * this.quantity; }};console.log(product.total());
```

### Output:

### 100000

## Shallow Copy of Object

```js
let obj1 = { a: 1 };let obj2 = obj1;obj2.a = 5;console.log(obj1.a);
```

### Output:

### 5

### Explanation:

Both refer to same memory.

## Copy Using Spread Operator

```js
let obj1 = { a: 1 };let obj2 = { ...obj1 };obj2.a = 5;console.log(obj1.a);
```

### Output:

### 1

## Common Mistakes

- Using = instead of : in object

- Forgetting quotes in bracket notation

- Confusing this keyword

- Modifying original object accidentally

- Not checking undefined properties

## Interview Questions

- What is an object in JavaScript?

- Difference between dot and bracket notation?

- What is this keyword?

- How to loop through object?

- What is constructor function?

- Difference between shallow and deep copy?

## Practice Exercises

- Create an object for a student

- Add, update, and delete properties

- Create a method inside object

- Loop through object and print keys

- Copy object using spread operator

## Mini Practice Task

### Create an object:

- name

- price

- quantity

### Add method to calculate total price

## Challenge Task

### Create a user system:

- Store user details in object

- Add login method

- Display user info using method

