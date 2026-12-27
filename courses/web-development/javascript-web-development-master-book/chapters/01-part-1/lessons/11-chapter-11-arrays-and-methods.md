---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L11
title: "ARRAYS AND METHODS"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 11
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-11-arrays-and-methods"
---

**Summary.** Arrays are used to store multiple values in a single variable. They are ordered collections, meaning each value has an index (position). Arrays are widely used in real-world applications such as: Storing lists of users Managing products Handling API data
**Prerequisites.** None recorded.

---

# ARRAYS AND METHODS

## Introduction

Arrays are used to store multiple values in a single variable. They are ordered collections, meaning each value has an index (position).

Arrays are widely used in real-world applications such as:

Storing lists of users

Managing products

Handling API data

## What is an Array

An array is a collection of elements stored in a single variable.

```js
let fruits = ["Apple", "Banana", "Mango"];console.log(fruits);
```

### Output:

### ["Apple", "Banana", "Mango"]

## Accessing Array Elements

Each element has an index starting from 0.

```js
let fruits = ["Apple", "Banana", "Mango"];console.log(fruits[0]); // Appleconsole.log(fruits[1]); // Banana
```

## Modifying Array Elements

```js
let fruits = ["Apple", "Banana", "Mango"];fruits[1] = "Orange";console.log(fruits);
```

### Output:

### ["Apple", "Orange", "Mango"]

## Array Length

```js
let numbers = [1, 2, 3, 4];console.log(numbers.length);
```

### Output:

### 4

## Common Array Methods

## push()

Adds element at the end.

```js
let arr = [1, 2];arr.push(3);console.log(arr);
```

### Output:

### [1, 2, 3]

## pop()

Removes last element.

```js
let arr = [1, 2, 3];arr.pop();console.log(arr);
```

### Output:

### [1, 2]

## shift()

Removes first element.

```js
let arr = [1, 2, 3];arr.shift();console.log(arr);
```

### Output:

### [2, 3]

## unshift()

Adds element at beginning.

```js
let arr = [2, 3];arr.unshift(1);console.log(arr);
```

### Output:

### [1, 2, 3]

## indexOf()

Finds index of element.

```js
let arr = ["a", "b", "c"];console.log(arr.indexOf("b"));
```

### Output:

### 1

## includes()

Checks if value exists.

```js
let arr = [1, 2, 3];console.log(arr.includes(2));
```

### Output:

### true

## slice()

Returns a portion of array (no change to original).

```js
let arr = [1, 2, 3, 4];let newArr = arr.slice(1, 3);console.log(newArr);
```

### Output:

### [2, 3]

## splice()

Adds/removes elements.

```js
let arr = [1, 2, 3];arr.splice(1, 1);console.log(arr);
```

### Output:

### [1, 3]

## Iterating Arrays

### for Loop

```js
let arr = [10, 20, 30];for (let i = 0; i < arr.length; i++) { console.log(arr[i]);}
```

### for...of Loop

```js
let arr = [10, 20, 30];for (let value of arr) { console.log(value);}
```

## Advanced Array Methods

## map()

Creates new array by transforming elements.

```js
let arr = [1, 2, 3];let result = arr.map(x => x * 2);console.log(result);
```

### Output:

### [2, 4, 6]

## filter()

Filters elements based on condition.

```js
let arr = [1, 2, 3, 4];let result = arr.filter(x => x > 2);console.log(result);
```

### Output:

### [3, 4]

## reduce()

Reduces array to single value.

```js
let arr = [1, 2, 3];let sum = arr.reduce((acc, curr) => acc + curr, 0);console.log(sum);
```

### Output:

### 6

## Real-World Example

```js
let prices = [100, 200, 300];let total = prices.reduce((sum, price) => sum + price, 0);console.log(total);
```

### Output:

### 600

## Array of Objects

```js
let users = [ { name: "Ali", age: 25 }, { name: "Sara", age: 30 }];console.log(users[1].name);
```

### Output:

### Sara

## Common Mistakes

- Accessing index that does not exist

### Returns undefined

- Using wrong loop condition

### Can cause infinite loop

- Confusing slice and splice

- Forgetting return in map/filter

- Modifying original array unintentionally

## Interview Questions

- What is an array?

- Difference between push and pop?

- Difference between slice and splice?

- What is map function?

- What is reduce used for?

- Difference between for and for...of?

## Practice Exercises

- Create an array of numbers

- Add and remove elements

- Find element index

- Use map to double numbers

- Use filter to get even numbers

## Mini Practice Task

### Create array:

- Store 5 numbers

- Find sum using reduce

## Challenge Task

### Create student array:

- Store objects (name, marks)

- Filter students with marks > 50

- Print names

