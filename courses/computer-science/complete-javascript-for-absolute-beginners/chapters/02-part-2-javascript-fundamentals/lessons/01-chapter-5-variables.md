---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH02-L01
title: "Chapter 5 — Variables"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH02
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "variable,declaration,assignment,reassignment,const,let,var,memory,camelcase,identifier"
original_slug: "chapter-5-variables"
---

**Summary.** Imagine you have a notebook. Whenever someone tells you an important phone number, you write it down so you can use it later.
**Prerequisites.** None recorded.
**Where this fits.** Imagine trying to build an online shopping website without remembering: Product names Prices User information Cart totals It would be impossible.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand what a variable is
- Explain why variables exist
- Declare variables using var, let, and const
- Store data inside variables
- Update variable values
- Follow proper naming rules
- Use professional naming conventions
- Avoid common beginner mistakes

---

# Chapter 5 — Variables

# Chapter Introduction

Imagine you have a notebook.

Whenever someone tells you an important phone number, you write it down so you can use it later.

A computer works in a similar way.

Sometimes a program needs to remember:

- A user's name

- A user's age

- A product price

- A score in a game

- A bank account balance

To store this information, JavaScript uses variables.

Variables are one of the most important concepts in programming.

Without variables, programs would not be able to remember information.

Almost every JavaScript program uses variables.

In this chapter, you will learn:

- Why variables exist

- How variables work

- How to create variables

- The difference between var, let, and const

- Naming rules

- Best practices

- Common mistakes

# Why This Topic Matters

Imagine trying to build an online shopping website without remembering:

- Product names

- Prices

- User information

- Cart totals

It would be impossible.

Variables allow programs to remember information while they run.

Every major application uses variables.

Examples:

- YouTube stores video information.

- Amazon stores product information.

- Instagram stores user profiles.

- Banking apps store account data.

Variables are the foundation of programming.

# What Is a Variable?

A variable is a named container used to store data.

Think of it as a box with a label.

Visual Diagram:

```text
+-------------+
|  Kamraan    |
+-------------+
      ↑
     name
```

Here:

name

is the label.

Kamraan

is the value stored inside.

# Real-Life Analogy

Imagine a kitchen.

You have containers labeled:

- Sugar

- Salt

- Tea

- Coffee

Each container stores something.

Variables work the same way.

Visual Diagram:

```text
name  → Kamraan

age   → 24

city  → Srinagar
```

The variable name identifies the stored value.

# Why Variables Exist

Programs need memory.

For example:

Suppose a user enters:

Kamraan

The program needs to remember that value.

Without variables:

- No memory

- No stored information

- No dynamic behavior

Variables solve this problem.

# Declaring Variables

Declaring a variable means creating it.

JavaScript provides three keywords:

```js
var
let
const
```

These keywords tell JavaScript:

Create a variable

# Using let

Modern JavaScript developers usually use:

```js
let name = "Kamraan";
```

# Syntax Breakdown

```js
let name = "Kamraan";

### let
```

Creates a variable.

### name

Variable name.

### =

Assignment operator.

Stores a value.

### "Kamraan"

The value.

### ;

Ends the statement.

# Visual Representation

```text
Memory

name → Kamraan
```

# Output Example

```js
let name = "Kamraan";

console.log(name);
```

**Output:**

```text
Kamraan
```

# Line-by-Line Explanation

```js
let name = "Kamraan";
```

Creates a variable called:

name

Stores:

Kamraan

```js
console.log(name);
```

Reads the variable.

Displays its value.

# Variable Reassignment

A variable created with `let` can change.

Example:

```js
let age = 24;

age = 25;

console.log(age);
```

**Output:**

```text
25
```

# Memory Flow

Initially:

```text
age → 24
```

After reassignment:

```text
age → 25
```

The old value is replaced.

# Using const

Sometimes values should never change.

Example:

```js
const country = "India";
```

# Meaning of const

`const` stands for:

constant

A constant value should remain fixed.

# Example

```js
const country = "India";

console.log(country);
```

**Output:**

```text
India
```

# What Happens If We Change It?

```js
const country = "India";

country = "Pakistan";
```

**Error:**

```text
Assignment to constant variable
```

Because constants cannot be reassigned.

# Real-Life Analogy

Imagine your birth date.

It does not change.

Examples of constants:

- Birth Date

- Country Code

- PI Value

- Tax Rate (Sometimes)

These are good candidates for `const`.

# Using var

Before `let` and `const`, JavaScript used:

var

Example:

```js
var name = "Kamraan";
```

# Why var Is Less Popular Today

`var` has behavior that can confuse beginners.

Modern developers generally prefer:

```js
let
const
```

because they are safer and easier to understand.

# Comparison

| Keyword | Can Reassign? |
| --- | --- |
| var | Yes |
| let | Yes |
| const | No |

# Modern Recommendation

Use:

const

by default.

Use:

let

when values need to change.

Avoid:

var

unless working with older code.

# Variable Naming Rules

Variable names must follow certain rules.

# Rule 1: Cannot Start With a Number

Wrong:

```js
let 123name = "Kamraan";
```

Correct:

```js
let name123 = "Kamraan";
```

# Rule 2: No Spaces

Wrong:

```js
let first name = "Kamraan";
```

Correct:

```js
let firstName = "Kamraan";
```

# Rule 3: Use Letters, Numbers, _ and $

Valid:

```js
let firstName;
let user_1;
let $price;
```

# Rule 4: Reserved Keywords Cannot Be Used

Wrong:

```js
let let = 10;
```

Wrong:

```js
let const = 20;
```

These words already have special meanings.

# Naming Conventions

Professional developers follow conventions.

# Camel Case

Most JavaScript developers use:

camelCase

Example:

```js
let firstName;
let userAge;
let totalPrice;
```

Notice:

Every word after the first starts with a capital letter.

# Good Variable Names

```js
let firstName;
let age;
let city;
let totalPrice;
let accountBalance;
```

These clearly describe their purpose.

# Bad Variable Names

```js
let x;
let y;
let abc;
let data1;
```

These names provide little meaning.

# Best Practice

Choose names that explain the data.

Bad:

```js
let a = 100;
```

Better:

```js
let accountBalance = 100;
```

# Multiple Variables

You can create multiple variables.

Example:

```js
let name = "Kamraan";
let age = 24;
let city = "Srinagar";
```

# Output Example

```js
let name = "Kamraan";
let age = 24;

console.log(name);
console.log(age);
```

**Output:**

```text
Kamraan
24
```

# Practical Example

Student Information System

```js
let studentName = "Ali";
let studentAge = 20;
let course = "JavaScript";

console.log(studentName);
console.log(studentAge);
console.log(course);
```

**Output:**

```text
Ali
20
JavaScript
```

# Internal Working

When JavaScript executes:

```js
let city = "Srinagar";
```

Process:

```text
Creation Phase

↓

Memory Allocated

↓

Variable Created

↓

Value Stored

↓

Execution Continues
```

Memory Representation:

```text
Memory

city → Srinagar
```

# Common Beginner Mistakes

## Mistake 1

Using spaces.

Wrong:

```js
let user name = "Kamraan";
```

Correct:

```js
let userName = "Kamraan";
```

## Mistake 2

Starting with numbers.

Wrong:

```js
let 1name = "Kamraan";
```

Correct:

```js
let name1 = "Kamraan";
```

## Mistake 3

Changing constants.

Wrong:

```js
const country = "India";

country = "USA";
```

This causes an error.

## Mistake 4

Using unclear names.

Bad:

```js
let x = 500;
```

Better:

```js
let accountBalance = 500;
```

# Best Practices

✓ Use meaningful names

✓ Use camelCase

✓ Prefer `const` when possible

✓ Use `let` when values change

✓ Avoid `var` in modern projects

✓ Keep names descriptive

✓ Follow naming rules

# Mini Exercise

- What is a variable?

- Why do variables exist?

- Which keyword creates a constant?

- Which keyword allows reassignment?

- What naming convention is commonly used in JavaScript?

# Challenge Exercise

Create variables for:

- Name

- Age

- Country

- Favorite Language

Display all values using:

```js
console.log()
```

# Real-World Scenario

Suppose you are building a shopping website.

You may store:

```js
let productName = "Laptop";

let price = 50000;

let quantity = 2;
```

These variables help the program remember information while calculating totals and processing orders.

# Debugging Section

Problem:

```js
const age = 24;

age = 25;
```

**Error:**

```text
Assignment to constant variable
```

Reason:

`const` values cannot be reassigned.

Solution:

Use:

```js
let age = 24;

age = 25;
```

if the value needs to change.

# Interview Preparation

### Beginner Questions

- What is a variable?

- Why are variables important?

- What is the difference between let and const?

- What is var?

- Why is const preferred?

- What are variable naming rules?

- What is camelCase?

- What happens when a variable is reassigned?

- Variables store data.

- Variables act like labeled containers.

- JavaScript provides var, let, and const.

- let allows reassignment.

- const prevents reassignment.

- Modern JavaScript mainly uses let and const.

- Variable names must follow naming rules.

- camelCase is the standard naming convention.

- Meaningful names improve code readability.

# Key Terms

- Variable

- Declaration

- Assignment

- Reassignment

- const

- let

- var

- Memory

- camelCase

- Identifier

# Revision Notes

- Variables store information.

- let allows value changes.

- const prevents value changes.

- var is older syntax.

- Use descriptive names.

- Follow camelCase naming.

- Variables are stored in memory.

# MCQs

### 1. Which keyword creates a constant?

A. var

B. let

C. const

D. value

Answer: C

### 2. Which keyword is preferred for changing values?

A. let

B. const

C. fixed

D. value

Answer: A

### 3. Which is a valid variable name?

A. 123name

B. first name

C. firstName

D. let

Answer: C

### 4. What naming convention is commonly used in JavaScript?

A. snake_case

B. camelCase

C. UPPERCASE

D. kebab-case

Answer: B

### 5. Variables are used to:

A. Style webpages

B. Store data

C. Create servers

D. Create browsers

Answer: B

# Coding Exercises

### Exercise 1

Create a variable named `city` and store your city.

### Exercise 2

Create a variable named `age` and display it.

### Exercise 3

Create a constant named `country`.

# Challenge Problems

### Problem 1

Create variables for a student profile and display all values.

### Problem 2

Create a shopping cart example using variables.

### Problem 3

Explain why `const` is safer than `var`.

# Solutions

### Exercise 1

```js
let city = "Srinagar";

console.log(city);

### Exercise 2
let age = 24;

console.log(age);

### Exercise 3
const country = "India";

console.log(country);
```

## Learning Objectives (recorded)

- Understand what a variable is
- Explain why variables exist
- Declare variables using var, let, and const
- Store data inside variables
- Update variable values
- Follow proper naming rules
- Use professional naming conventions
- Avoid common beginner mistakes

## Key Takeaways (recorded)

- Variables store data.
- Variables act like labeled containers.
- JavaScript provides var, let, and const.
- let allows reassignment.
- const prevents reassignment.
- Modern JavaScript mainly uses let and const.
- Variable names must follow naming rules.
- camelCase is the standard naming convention.
- Meaningful names improve code readability.

## Self-Assessment (recorded)

- Which keyword creates a constant?
- Which keyword is preferred for changing values?
- Which is a valid variable name?
- What naming convention is commonly used in JavaScript?
- Variables are used to:

