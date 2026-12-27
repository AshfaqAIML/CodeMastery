---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L01
title: "SPREAD AND REST OPERATORS"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-13-spread-and-rest-operators"
---

**Summary.** The spread (...) and rest (...) operators are powerful features in JavaScript used to handle arrays, objects, and function parameters. Although both use the same syntax (...), their purpose is different: Spread → Expands values Rest → Collects values
**Prerequisites.** None recorded.

---

# SPREAD AND REST OPERATORS

## Introduction

The spread (...) and rest (...) operators are powerful features in JavaScript used to handle arrays, objects, and function parameters.

Although both use the same syntax (...), their purpose is different:

Spread → Expands values

Rest → Collects values

## Spread Operator

The spread operator expands elements of arrays or objects.

## Spread with Arrays

```js
let arr1 = [1, 2, 3];let arr2 = [...arr1];console.log(arr2);
```

### Output:

### [1, 2, 3]

### Explanation:

Copies all elements from arr1 into arr2.

## Merging Arrays

```js
let arr1 = [1, 2];let arr2 = [3, 4];let combined = [...arr1, ...arr2];console.log(combined);
```

### Output:

### [1, 2, 3, 4]

## Adding Elements

```js
let arr = [2, 3];let newArr = [1, ...arr, 4];console.log(newArr);
```

### Output:

### [1, 2, 3, 4]

## Spread with Objects

```js
let obj1 = { name: "Ali" };let obj2 = { age: 25 };let merged = { ...obj1, ...obj2 };console.log(merged);
```

### Output:

```js
{ name: "Ali", age: 25 }
```

## Overwriting Properties

```js
let obj1 = { name: "Ali", age: 20 };let obj2 = { age: 30 };let result = { ...obj1, ...obj2 };console.log(result);
```

### Output:

```js
{ name: "Ali", age: 30 }
```

## Copying Objects

```js
let obj1 = { a: 1 };let obj2 = { ...obj1 };obj2.a = 5;console.log(obj1.a);
```

### Output:

### 1

## Spread in Function Calls

```js
function sum(a, b, c) { return a + b + c;}let arr = [1, 2, 3];console.log(sum(...arr));
```

### Output:

### 6

## Rest Operator

The rest operator collects multiple values into a single array.

## Rest in Function Parameters

```js
function add(...numbers) { let sum = 0; for (let num of numbers) { sum += num; } return sum;}console.log(add(1, 2, 3, 4));
```

### Output:

### 10

## Rest with Array Destructuring

```js
let arr = [1, 2, 3, 4];let [a, ...rest] = arr;console.log(a);console.log(rest);
```

### Output:

### 1

### [2, 3, 4]

## Rest with Object Destructuring

```js
let user = { name: "Ali", age: 25, city: "Delhi"};let { name, ...rest } = user;console.log(name);console.log(rest);
```

### Output:

### Ali

```js
{ age: 25, city: "Delhi" }
```

## Spread vs Rest

## Real-World Example

```js
let cart1 = ["Laptop", "Phone"];let cart2 = ["Tablet"];let finalCart = [...cart1, ...cart2];console.log(finalCart);
```

### Output:

### ["Laptop", "Phone", "Tablet"]

## Function Example with Rest

```js
function calculateTotal(...prices) { return prices.reduce((total, price) => total + price, 0);}console.log(calculateTotal(100, 200, 300));
```

### Output:

### 600

## Common Mistakes

- Confusing spread and rest

### Both look same but behave differently

- Using rest parameter in wrong position

### Must be last parameter

- Expecting deep copy with spread

### Spread creates shallow copy

- Overwriting properties unintentionally

- Misusing spread in nested objects

## Interview Questions

- What is spread operator?

- What is rest operator?

- Difference between spread and rest?

- How to merge arrays using spread?

- Can rest be used in function parameters?

- Does spread create deep copy?

## Practice Exercises

- Copy an array using spread

- Merge two arrays

- Create function using rest parameters

- Extract first element and rest from array

- Copy object and modify value

## Mini Practice Task

### Create function:

- Accept multiple numbers using rest

- Return sum

## Challenge Task

### Create shopping cart:

- Combine multiple arrays using spread

- Calculate total using rest

