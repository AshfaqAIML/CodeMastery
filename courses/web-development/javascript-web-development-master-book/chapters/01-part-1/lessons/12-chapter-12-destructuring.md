---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L12
title: "DESTRUCTURING"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 12
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-12-destructuring"
---

**Summary.** Destructuring is a feature in JavaScript that allows extracting values from arrays and objects into separate variables. It makes code shorter, cleaner, and easier to read.
**Prerequisites.** None recorded.

---

# DESTRUCTURING

## Introduction

Destructuring is a feature in JavaScript that allows extracting values from arrays and objects into separate variables. It makes code shorter, cleaner, and easier to read.

## Why Destructuring is Important

Without destructuring, accessing values requires multiple lines.

### Example without destructuring:

```js
let arr = [10, 20, 30];let a = arr[0];let b = arr[1];let c = arr[2];
```

### With destructuring:

```js
let arr = [10, 20, 30];let [a, b, c] = arr;
```

## Array Destructuring

Extract values from arrays.

```js
let fruits = ["Apple", "Banana", "Mango"];let [f1, f2, f3] = fruits;console.log(f1, f2, f3);
```

### Output:

### Apple Banana Mango

## Skipping Values

```js
let numbers = [1, 2, 3, 4];let [a, , c] = numbers;console.log(a, c);
```

### Output:

### 3

## Default Values

```js
let arr = [1];let [a, b = 5] = arr;console.log(a, b);
```

### Output:

### 5

## Swapping Variables

```js
let x = 10;let y = 20;[x, y] = [y, x];console.log(x, y);
```

### Output:

### 10

## Rest Operator in Array Destructuring

```js
let arr = [1, 2, 3, 4];let [a, ...rest] = arr;console.log(a);console.log(rest);
```

### Output:

### 1

### [2, 3, 4]

## Object Destructuring

Extract values from objects.

```js
let user = { name: "Ali", age: 25};let { name, age } = user;console.log(name, age);
```

### Output:

### Ali 25

## Renaming Variables

```js
let user = { name: "Ali", age: 25};let { name: username, age: userAge } = user;console.log(username, userAge);
```

### Output:

### Ali 25

## Default Values in Objects

```js
let user = { name: "Ali"};let { name, age = 20 } = user;console.log(name, age);
```

### Output:

### Ali 20

## Nested Destructuring

```js
let user = { name: "Ali", address: { city: "Delhi" }};let { address: { city } } = user;console.log(city);
```

### Output:

### Delhi

## Destructuring in Function Parameters

```js
function display({ name, age }) { console.log(name, age);}display({ name: "Ali", age: 25 });
```

### Output:

### Ali 25

## Real-World Example

```js
let product = { name: "Laptop", price: 50000, category: "Electronics"};let { name, price } = product;console.log(name + " costs " + price);
```

### Output:

### Laptop costs 50000

## Destructuring Arrays of Objects

```js
let users = [ { name: "Ali", age: 25 }, { name: "Sara", age: 30 }];let [{ name }, { age }] = users;console.log(name, age);
```

### Output:

### Ali 30

## Common Mistakes

- Wrong variable names in object destructuring

### Keys must match

- Forgetting default values

- Confusing array and object destructuring

- Not handling undefined values

- Incorrect nested destructuring

## Interview Questions

- What is destructuring?

- Difference between array and object destructuring?

- How to skip elements in array destructuring?

- How to rename variables in object destructuring?

- What is rest operator in destructuring?

- Can destructuring be used in function parameters?

## Practice Exercises

- Destructure an array of 5 elements

- Swap two variables using destructuring

- Extract values from object

- Use default values in destructuring

- Use destructuring in function parameter

## Mini Practice Task

### Create object:

- name

- price

- quantity

### Destructure and print values

## Challenge Task

### Create array of objects:

- Extract names using destructuring

- Print only names

