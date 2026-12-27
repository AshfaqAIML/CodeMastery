---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L03
title: "VARIABLES AND DATA TYPES"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 3
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-3-variables-and-data-types"
---

**Summary.** Variables are used to store data in a program. Data types define what kind of data is stored in a variable. Understanding variables and data types is essential because every JavaScript program depends on storing and manipulating data.
**Prerequisites.** None recorded.

---

# VARIABLES AND DATA TYPES

## Introduction

Variables are used to store data in a program. Data types define what kind of data is stored in a variable. Understanding variables and data types is essential because every JavaScript program depends on storing and manipulating data.

## What is a Variable

A variable is a container used to store values. These values can be numbers, text, true/false values, or more complex structures.

### Example:

```js
let name = "Ali";console.log(name);
```

### Explanation:

A variable named name stores the string "Ali" and is printed in the console.

### Output:

### Ali

## Declaring Variables

### JavaScript provides three ways to declare variables:

- var

- let

- const

## var

```js
var age = 25;console.log(age);
```

### Features of var:

- Function scoped

- Can be redeclared

- Can be updated

- Hoisted (initialized with undefined)

### Example:

```js
var x = 10;var x = 20;console.log(x);
```

### Output:

### 20

## let

```js
let city = "Delhi";console.log(city);
```

### Features of let:

- Block scoped

- Cannot be redeclared in same scope

- Can be updated

### Example:

```js
let x = 10;x = 15;console.log(x);
```

### Output:

### 15

## const

```js
const pi = 3.14;console.log(pi);
```

### Features of const:

- Block scoped

- Cannot be redeclared

- Cannot be updated

- Must be initialized at declaration

### Example:

```js
const a = 10;// a = 20; // Error
```

## Difference Between var, let, const

## Naming Rules for Variables

- Must start with letter, _ or $

- Cannot start with number

- No spaces allowed

- Case-sensitive

### Valid:

```js
let userName = "Ali";let _value = 10;
```

### Invalid:

```js
// let 1name = "Ali";// let user name = "Ali";
```

## Data Types in JavaScript

### JavaScript has two main categories:

- Primitive Data Types

- Non-Primitive Data Types

## Primitive Data Types

### Number

Represents numeric values.

```js
let num = 100;console.log(num);
```

### Output:

### 100

### String

Represents text.

```js
let message = "Hello";console.log(message);
```

### Output:

### Hello

### Boolean

Represents true or false.

```js
let isLoggedIn = true;console.log(isLoggedIn);
```

### Output:

### true

### Undefined

A variable declared but not assigned value.

```js
let x;console.log(x);
```

### Output:

### undefined

### Null

Represents intentional empty value.

```js
let data = null;console.log(data);
```

### Output:

### null

### Symbol (Basic Idea)

Used for unique identifiers.

```js
let id = Symbol("id");
```

## Non-Primitive Data Types

### Object

Collection of key-value pairs.

```js
let person = { name: "Ali", age: 25};console.log(person.name);
```

### Output:

### Ali

### Array

Stores multiple values.

```js
let fruits = ["Apple", "Banana", "Mango"];console.log(fruits[1]);
```

### Output:

### Banana

## Dynamic Typing

JavaScript is dynamically typed, meaning variable type can change.

```js
let value = 10;value = "Hello";console.log(value);
```

### Output:

### Hello

## typeof Operator

Used to check data type.

```js
let x = 10;console.log(typeof x);
```

### Output:

### number

### Examples:

```js
console.log(typeof "Hello"); // stringconsole.log(typeof true); // booleanconsole.log(typeof null); // object (special case)
```

## Type Conversion

### Implicit Conversion

```js
let result = "5" + 2;console.log(result);
```

### Output:

### "52"

### Explicit Conversion

```js
let num = Number("10");console.log(num);
```

### Output:

### 10

## Real-World Example

```js
let price = 100;let quantity = 2;let total = price * quantity;console.log("Total:", total);
```

### Output:

### Total: 200

## Common Mistakes

- Using var instead of let/const

### Leads to scope issues

- Reassigning const variables

### Causes error

- Confusing null and undefined

### They represent different meanings

- Incorrect type checking

### typeof null returns "object"

- Not initializing variables

### May lead to undefined errors

## Interview Questions

- What is a variable in JavaScript?

- Difference between var, let, const?

- What are primitive data types?

- What is dynamic typing?

- Difference between null and undefined?

- What is typeof operator?

- Can const variables change?

## Practice Exercises

- Declare variables using var, let, and const

- Store your name, age, and isStudent in variables

- Create an object with your details

- Create an array of 5 numbers

- Use typeof to check data types

## Mini Practice Task

### Create a program:

- Store product name, price, and quantity

- Calculate total price

- Print result in console

