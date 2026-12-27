---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH02-L06
title: "Chapter 13 — Arrays"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH02
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "array,element,index,length,push,pop,shift,unshift,splice,slice,iteration"
original_slug: "chapter-13-arrays"
---

**Summary.** Imagine a teacher wants to store the names of 30 students.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand what arrays are
- Create arrays
- Access array elements
- Update array elements
- Add and remove elements
- Use common array methods
- Iterate through arrays
- Avoid common beginner mistakes

---

# Chapter 13 — Arrays

# Chapter Introduction

Imagine a teacher wants to store the names of 30 students.

One way is:

```js
let student1 = "Ali";
let student2 = "Kamraan";
let student3 = "Aisha";
let student4 = "Zara";
```

This quickly becomes difficult to manage.

For 30 students, you would need:

- student1

- student2

- student3

- ...

- student30

For 1,000 students, it becomes almost impossible.

JavaScript provides a better solution:

Array

An array allows us to store multiple values inside a single variable.

Arrays are one of the most important data structures in programming.

They are used everywhere:

- E-commerce websites

- Social media platforms

- Banking applications

- Data analysis tools

- Games

# Why Arrays Exist

Suppose you want to store five fruits.

Without arrays:

```js
let fruit1 = "Apple";
let fruit2 = "Banana";
let fruit3 = "Orange";
let fruit4 = "Mango";
let fruit5 = "Grapes";
```

This works but becomes difficult to manage.

With arrays:

```js
let fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];
```

Everything is stored in one place.

Arrays help organize collections of data.

# What Is an Array?

An array is a collection of multiple values stored inside a single variable.

Visual Diagram:

```text
fruits

┌─────────┬─────────┬─────────┬─────────┐
│ Apple   │ Banana  │ Mango   │ Orange  │
└─────────┴─────────┴─────────┴─────────┘
```

Instead of many variables:

- fruit1

- fruit2

- fruit3

- fruit4

we use:

fruits

# Real-Life Analogy

Imagine a bookshelf.

```text
Bookshelf

├── Book 1
├── Book 2
├── Book 3
├── Book 4
└── Book 5
```

The bookshelf stores multiple books.

Similarly:

```text
Array

├── Value 1
├── Value 2
├── Value 3
├── Value 4
└── Value 5
```

stores multiple values.

# Creating Arrays

Arrays are created using square brackets.

Syntax:

```js
let arrayName = [];
```

# Example

```js
let fruits = ["Apple", "Banana", "Mango"];
```

# Line-by-Line Explanation

```js
let fruits
```

Creates a variable.

["Apple", "Banana", "Mango"]

Creates an array containing three values.

# Output Example

```js
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits);
```

**Output:**

```text
["Apple", "Banana", "Mango"]
```

# Arrays Can Store Numbers

Example:

```js
let marks = [80, 90, 95, 88];
```

**Output:**

```text
[80, 90, 95, 88]
```

# Arrays Can Store Mixed Data

Example:

```js
let data = ["Kamraan", 24, true];
```

**Output:**

```text
["Kamraan", 24, true]
```

Although possible, mixing types is generally avoided unless necessary.

# Array Indexes

Every element in an array has a position.

This position is called an index.

Important:

Array Indexing Starts From 0

Not 1.

# Visual Diagram

- Index

- 0      1       2

- Apple Banana Mango

Array:

```js
let fruits = ["Apple", "Banana", "Mango"];
```

# Accessing Elements

Syntax:

arrayName[index]

# Example

```js
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]);
```

**Output:**

```text
Apple
```

# Example

```js
console.log(fruits[1]);
```

**Output:**

```text
Banana
```

# Example

```js
console.log(fruits[2]);
```

**Output:**

```text
Mango
```

# Visual Diagram

```text
fruits

Index 0 → Apple

Index 1 → Banana

Index 2 → Mango
```

# Accessing Invalid Indexes

Example:

```js
let fruits = ["Apple", "Banana"];

console.log(fruits[10]);
```

**Output:**

```text
undefined
```

Because index 10 does not exist.

# Updating Elements

Array values can be changed.

Example:

```js
let fruits = ["Apple", "Banana", "Mango"];

fruits[1] = "Orange";

console.log(fruits);
```

**Output:**

```text
["Apple", "Orange", "Mango"]
```

# Visual Diagram

Before:

```text
0 → Apple

1 → Banana

2 → Mango
```

After:

```text
0 → Apple

1 → Orange

2 → Mango
```

# Array Length

Arrays provide a useful property:

length

# Example

```js
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits.length);
```

**Output:**

```text
3
```

Because there are three elements.

# Why Length Is Important

Useful for:

- Loops

- Counting items

- Validation

Example:

```js
let cartItems = ["Laptop", "Phone", "Mouse"];

console.log(cartItems.length);
```

**Output:**

```text
3
```

# Adding Elements

Arrays provide methods for adding values.

# push()

Adds an element at the end.

Example:

```js
let fruits = ["Apple", "Banana"];

fruits.push("Mango");

console.log(fruits);
```

**Output:**

```text
["Apple", "Banana", "Mango"]
```

# Visual Diagram

Before:

Apple Banana

After:

Apple Banana Mango

# unshift()

Adds an element at the beginning.

Example:

```js
let fruits = ["Banana", "Mango"];

fruits.unshift("Apple");

console.log(fruits);
```

**Output:**

```text
["Apple", "Banana", "Mango"]
```

# Removing Elements

Arrays also provide removal methods.

# pop()

Removes the last element.

Example:

```js
let fruits = ["Apple", "Banana", "Mango"];

fruits.pop();

console.log(fruits);
```

**Output:**

```text
["Apple", "Banana"]
```

# shift()

Removes the first element.

Example:

```js
let fruits = ["Apple", "Banana", "Mango"];

fruits.shift();

console.log(fruits);
```

**Output:**

```text
["Banana", "Mango"]
```

# splice()

Used to add, remove, or replace elements.

Example:

```js
let fruits = ["Apple", "Banana", "Mango"];

fruits.splice(1, 1);

console.log(fruits);
```

**Output:**

```text
["Apple", "Mango"]
```

Explanation:

splice(1,1)

Means:

- Start at Index 1

- Remove 1 Element

# slice()

Creates a copy of part of an array.

Example:

```js
let fruits = ["Apple", "Banana", "Mango", "Orange"];

let result = fruits.slice(1, 3);

console.log(result);
```

**Output:**

```text
["Banana", "Mango"]
```

# Visual Diagram

```text
Original

Apple Banana Mango Orange

       ↑       ↑
     Start    End
```

**Result:**

```text
Banana Mango
```

# Array Iteration

Iteration means processing elements one by one.

Loops are commonly used.

# Using for Loop

Example:

```js
let fruits = ["Apple", "Banana", "Mango"];

for(let i = 0; i < fruits.length; i++){

    console.log(fruits[i]);

}
```

**Output:**

```text
Apple
Banana
Mango
```

# Execution Flow

```text
i = 0

↓

Apple

↓

i = 1

↓

Banana

↓

i = 2

↓

Mango

↓

Stop
```

# Using for...of

A simpler approach.

Example:

```js
let fruits = ["Apple", "Banana", "Mango"];

for(let fruit of fruits){

    console.log(fruit);

}
```

**Output:**

```text
Apple
Banana
Mango
```

# Practical Example

Student Marks

```js
let marks = [80, 90, 70, 95];

let total = 0;

for(let i = 0; i < marks.length; i++){

    total += marks[i];

}

console.log(total);
```

**Output:**

```text
335
```

# Internal Working

Example:

```js
let fruits = ["Apple", "Banana"];
```

Memory:

```text
fruits

Index 0 → Apple

Index 1 → Banana
```

JavaScript stores values sequentially and allows access through indexes.

# Common Beginner Mistakes

## Mistake 1

Assuming Arrays Start at 1

Wrong:

fruits[1]

for first element.

Correct:

fruits[0]

## Mistake 2

Accessing Non-Existing Indexes

fruits[100]

returns:

undefined

## Mistake 3

Forgetting length in Loops

Wrong:

for(let i = 0; i <= fruits.length; i++)

Can access an invalid index.

Correct:

for(let i = 0; i < fruits.length; i++)

## Mistake 4

Confusing push and pop

```text
push()

↓

Add End
pop()

↓

Remove End
```

# Best Practices

✓ Use arrays for collections of similar data.

✓ Use meaningful variable names.

✓ Prefer loops instead of manual access.

✓ Use length property.

✓ Understand indexing starts at 0.

✓ Avoid unnecessary mixed data types.

# Mini Exercise

- What is an array?

- Why do arrays exist?

- What is an index?

- Which index stores the first element?

- What does push() do?

# Challenge Exercise

Create an array of five subjects.

Display:

- First subject

- Last subject

- Total number of subjects

Then add another subject and display the updated array.

# Real-World Scenario

E-commerce websites store products using arrays.

Example:

```js
let products = [
    "Laptop",
    "Phone",
    "Tablet",
    "Keyboard"
];
```

Instead of creating hundreds of variables, all products are stored inside one array.

This makes data management much easier.

# Debugging Section

Problem:

```js
let fruits = ["Apple", "Banana"];

console.log(fruits[2]);
```

**Output:**

```text
undefined
```

Reason:

Index 2 Does Not Exist

Available indexes:

```text
0 → Apple

1 → Banana
```

Solution:

Use a valid index.

# Interview Preparation

### Beginner Questions

- What is an array?

- Why are arrays useful?

- What is an index?

- Why do array indexes start at 0?

- What does push() do?

- What does pop() do?

- What is the difference between slice() and splice()?

- What does length return?

- How do you loop through an array?

- What happens when an invalid index is accessed?

- Arrays store multiple values in a single variable.

- Array indexing starts at 0.

- Elements are accessed using indexes.

- Elements can be updated.

- push() adds elements at the end.

- pop() removes elements from the end.

- shift() removes the first element.

- unshift() adds elements at the beginning.

- splice() modifies arrays.

- slice() copies part of an array.

- Arrays are commonly processed using loops.

# Key Terms

- Array

- Element

- Index

- Length

- push()

- pop()

- shift()

- unshift()

- splice()

- slice()

- Iteration

# Revision Notes

- Arrays store collections of values.

- First index is 0.

- length returns the number of elements.

- push() adds to the end.

- pop() removes from the end.

- Arrays work very well with loops.

- Invalid indexes return undefined.

# MCQs

### 1. What is the first index of an array?

A. 1

B. -1

C. 0

D. 2

Answer: C

### 2. Which method adds an element to the end?

A. pop()

B. push()

C. shift()

D. slice()

Answer: B

### 3. Which method removes the last element?

A. push()

B. shift()

C. splice()

D. pop()

Answer: D

### 4. What does length return?

A. First Element

B. Last Element

C. Number of Elements

D. Index

Answer: C

### 5. What happens when an invalid index is accessed?

A. Error

B. null

C. undefined

D. false

Answer: C

# Coding Exercises

### Exercise 1

Create an array of three fruits.

### Exercise 2

Display the first element.

### Exercise 3

Add a new fruit using push().

### Exercise 4

Loop through the array and display all fruits.

# Challenge Problems

### Problem 1

Create an array of student marks and calculate the total.

### Problem 2

Display all even numbers stored in an array.

### Problem 3

Create a shopping cart system using arrays.

# Solutions

### Exercise 1

```js
let fruits = ["Apple", "Banana", "Mango"];

### Exercise 2
console.log(fruits[0]);

### Exercise 3
fruits.push("Orange");

console.log(fruits);

### Exercise 4
for(let i = 0; i < fruits.length; i++){

    console.log(fruits[i]);
}
```

## Learning Objectives (recorded)

- Understand what arrays are
- Create arrays
- Access array elements
- Update array elements
- Add and remove elements
- Use common array methods
- Iterate through arrays
- Avoid common beginner mistakes

## Key Takeaways (recorded)

- Arrays store multiple values in a single variable.
- Array indexing starts at 0.
- Elements are accessed using indexes.
- Elements can be updated.
- push() adds elements at the end.
- pop() removes elements from the end.
- shift() removes the first element.
- unshift() adds elements at the beginning.
- splice() modifies arrays.
- slice() copies part of an array.

## Self-Assessment (recorded)

- What is the first index of an array?
- Which method adds an element to the end?
- Which method removes the last element?
- What does length return?
- What happens when an invalid index is accessed?

