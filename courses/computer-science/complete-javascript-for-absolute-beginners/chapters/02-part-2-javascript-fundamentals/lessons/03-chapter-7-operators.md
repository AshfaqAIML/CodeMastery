---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH02-L03
title: "Chapter 7 — Operators"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH02
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "operator,operand,arithmetic-operator,assignment-operator,comparison-operator,logical-operator,unary-operator,ternary-operator,equality,precedence"
original_slug: "chapter-7-operators"
---

**Summary.** Imagine you have two numbers: 10 and 5 You want to: Add them Subtract them Compare them Check conditions Assign values How can JavaScript perform these tasks?
**Prerequisites.** None recorded.
**Where this fits.** Almost every JavaScript program uses operators.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand what operators are
- Use arithmetic operators
- Use assignment operators
- Use comparison operators
- Use logical operators
- Use unary operators
- Use increment and decrement operators
- Use the ternary operator
- Understand operator precedence
- Avoid common mistakes

---

# Chapter 7 — Operators

# Chapter Introduction

Imagine you have two numbers:

10 and 5

You want to:

- Add them

- Subtract them

- Compare them

- Check conditions

- Assign values

How can JavaScript perform these tasks?

The answer is Operators.

Operators are special symbols that perform operations on values and variables.

Just as mathematical symbols help us perform calculations, JavaScript operators help programs manipulate data.

Examples:

- 10 + 5

- 20 - 10

- age >= 18

- isLoggedIn && isVerified

Without operators, JavaScript programs would not be able to calculate, compare, or make decisions.

# Why This Topic Matters

Almost every JavaScript program uses operators.

Examples:

Banking App:

balance + deposit

Shopping Website:

price * quantity

Login System:

isLoggedIn && isVerified

Age Verification:

age >= 18

Game Development:

score + 10

Operators are one of the most frequently used features in programming.

# What Is an Operator?

An operator is a symbol that performs an operation on one or more values.

Example:

10 + 5

Here:

```text
10  → Operand

+   → Operator

5   → Operand
```

**Result:**

```text
15
```

Visual Diagram:

```text
Operand

↓

Operator

↓

Operation

↓

Result
```

# Types of Operators

JavaScript provides several categories of operators.

```text
Operators

│

├── Arithmetic

├── Assignment

├── Comparison

├── Logical

├── Unary

└── Ternary
```

Let's study them one by one.

# Arithmetic Operators

Arithmetic operators perform mathematical calculations.

# Addition (+)

Used to add values.

Example:

```js
let result = 10 + 5;

console.log(result);
```

**Output:**

```text
15
```

# Line-by-Line Explanation

```js
let result = 10 + 5;
```

JavaScript adds:

10 + 5

**Result:**

```text
15
```

Stored inside:

result

```js
console.log(result);
```

Displays:

15

# Subtraction (-)

Example:

```js
let result = 20 - 5;

console.log(result);
```

**Output:**

```text
15
```

# Multiplication (*)

Example:

```js
let result = 5 * 4;

console.log(result);
```

**Output:**

```text
20
```

# Division (/)

Example:

```js
let result = 20 / 4;

console.log(result);
```

**Output:**

```text
5
```

# Modulus (%)

Returns the remainder.

Example:

```js
let result = 10 % 3;

console.log(result);
```

**Output:**

```text
1
```

Because:

10 ÷ 3 = 3 remainder 1

# Exponentiation (**)

Raises a number to a power.

Example:

```js
let result = 2 ** 3;

console.log(result);
```

**Output:**

```text
8
```

Because:

2 × 2 × 2 = 8

# Practical Example

Shopping Cart:

```js
let price = 1000;

let quantity = 3;

let total = price * quantity;

console.log(total);
```

**Output:**

```text
3000
```

# Assignment Operators

Assignment operators assign values to variables.

# Basic Assignment (=)

Example:

```js
let age = 24;
```

Meaning:

Store 24 inside age

# Addition Assignment (+=)

Example:

```js
let score = 10;

score += 5;

console.log(score);
```

**Output:**

```text
15
```

Equivalent to:

```js
score = score + 5;
```

# Subtraction Assignment (-=)

Example:

```js
let balance = 100;

balance -= 20;

console.log(balance);
```

**Output:**

```text
80
```

# Multiplication Assignment (*=)

Example:

```js
let value = 5;

value *= 3;

console.log(value);
```

**Output:**

```text
15
```

# Division Assignment (/=)

Example:

```js
let value = 20;

value /= 4;

console.log(value);
```

**Output:**

```text
5
```

# Comparison Operators

Comparison operators compare values.

They return:

- true

- or

- false

# Equal To (==)

Example:

```js
console.log(10 == 10);
```

**Output:**

```text
true
```

# Not Equal To (!=)

Example:

```js
console.log(10 != 5);
```

**Output:**

```text
true
```

# Greater Than (>)

Example:

```js
console.log(20 > 10);
```

**Output:**

```text
true
```

# Less Than (<)

Example:

```js
console.log(5 < 10);
```

**Output:**

```text
true
```

# Greater Than or Equal To (>=)

Example:

```js
console.log(18 >= 18);
```

**Output:**

```text
true
```

# Less Than or Equal To (<=)

Example:

```js
console.log(10 <= 20);
```

**Output:**

```text
true
```

# Strict Equality (===)

One of the most important operators.

Example:

```js
console.log(10 === 10);
```

**Output:**

```text
true
```

Example:

```js
console.log("10" === 10);
```

**Output:**

```text
false
```

Because:

String ≠ Number

# Difference Between == and ===

Example:

```js
console.log("10" == 10);
```

**Output:**

```text
true
```

JavaScript converts types automatically.

Example:

```js
console.log("10" === 10);
```

**Output:**

```text
false
```

No conversion occurs.

# Professional Recommendation

Prefer:

===

and

!==

because they are safer and more predictable.

# Logical Operators

Logical operators combine conditions.

# Logical AND (&&)

Returns true only when both conditions are true.

Example:

```js
let isLoggedIn = true;

let isVerified = true;

console.log(isLoggedIn && isVerified);
```

**Output:**

```text
true
```

# Visual Diagram

```text
true  && true

↓

true
```

# Logical OR (||)

Returns true if at least one condition is true.

Example:

```js
console.log(true || false);
```

**Output:**

```text
true
```

# Visual Diagram

```text
true || false

↓

true
```

# Logical NOT (!)

Reverses a Boolean value.

Example:

```js
console.log(!true);
```

**Output:**

```text
false
```

Example:

```js
console.log(!false);
```

**Output:**

```text
true
```

# Real-Life Example

Login System:

```js
let usernameCorrect = true;

let passwordCorrect = true;

console.log(usernameCorrect && passwordCorrect);
```

**Output:**

```text
true
```

User gains access.

# Unary Operators

Unary means:

One Operand

# Increment Operator (++)

Increases value by 1.

Example:

```js
let count = 5;

count++;

console.log(count);
```

**Output:**

```text
6
```

# Decrement Operator (--)

Decreases value by 1.

Example:

```js
let count = 5;

count--;

console.log(count);
```

**Output:**

```text
4
```

# Why Increment and Decrement Exist

Useful for:

- Counters

- Loops

- Game scores

- Tracking clicks

# Ternary Operator

The ternary operator is a short form of if-else.

Syntax:

condition ? value1 : value2

# Example

```js
let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);
```

**Output:**

```text
Adult
```

# Line-by-Line Explanation

Condition:

age >= 18

If true:

"Adult"

If false:

"Minor"

# Visual Diagram

```text
Condition

↓

True ? Adult

↓

False ? Minor
```

# Operator Precedence

Sometimes multiple operators appear together.

Example:

```js
console.log(10 + 5 * 2);
```

**Output:**

```text
20
```

Not:

30

Because multiplication happens first.

# Visual Diagram

```text
10 + 5 * 2

↓

10 + 10

↓

20
```

# Using Parentheses

Parentheses increase clarity.

Example:

```js
console.log((10 + 5) * 2);
```

**Output:**

```text
30
```

# Internal Working

Example:

```js
let result = 10 + 5;
```

Process:

```text
Read Operands

↓

Apply Operator

↓

Calculate Result

↓

Store Value

↓

Continue Execution
```

Memory:

```text
result → 15
```

# Practical Example

Student Marks

```js
let math = 80;

let science = 90;

let total = math + science;

console.log(total);
```

**Output:**

```text
170
```

# Common Beginner Mistakes

## Mistake 1

Using = instead of ==

Wrong:

if(age = 18)

Correct:

if(age == 18)

or

if(age === 18)

## Mistake 2

Confusing == and ===

"10" == 10

returns:

true

"10" === 10

returns:

false

## Mistake 3

Ignoring operator precedence

10 + 5 * 2

is not:

30

It is:

20

## Mistake 4

Using logical operators incorrectly

Remember:

```text
&& → Both True

|| → At Least One True

! → Reverse Value
```

# Best Practices

✓ Prefer === over ==

✓ Use meaningful comparisons

✓ Use parentheses for clarity

✓ Keep expressions simple

✓ Avoid unnecessary complexity

✓ Understand operator precedence

# Mini Exercise

- What is an operator?

- Which operator performs multiplication?

- What does === do?

- What does && mean?

- What is the purpose of the ternary operator?

# Challenge Exercise

Create variables:

```js
let marks1 = 80;
let marks2 = 90;
```

Calculate:

- Total

- Average

Display both results.

# Real-World Scenario

E-commerce Website:

```js
let price = 500;

let quantity = 3;

let total = price * quantity;

let discount = total > 1000;

console.log(total);

console.log(discount);
```

Operators help calculate totals and determine discount eligibility.

# Debugging Section

Problem:

```js
console.log("10" + 5);
```

**Output:**

```text
105
```

Expected:

15

Solution:

```js
console.log(Number("10") + 5);
```

**Output:**

```text
15
```

# Interview Preparation

### Beginner Questions

- What is an operator?

- What are arithmetic operators?

- What is the difference between = and ===?

- What is the modulus operator?

- What are logical operators?

- What is the ternary operator?

- What is operator precedence?

- Why is === preferred over ==?

- Operators perform operations on values.

- Arithmetic operators perform calculations.

- Assignment operators assign values.

- Comparison operators compare values.

- Logical operators combine conditions.

- Unary operators work with one operand.

- Increment and decrement operators change values by one.

- The ternary operator is a shortcut for if-else.

- Operator precedence determines execution order.

- === is preferred over ==.

# Key Terms

- Operator

- Operand

- Arithmetic Operator

- Assignment Operator

- Comparison Operator

- Logical Operator

- Unary Operator

- Ternary Operator

- Equality

- Precedence

# Revision Notes

- +, -, *, /, %, ** are arithmetic operators.

- =, +=, -=, *=, /= are assignment operators.

- == compares values.

- === compares values and types.

- && means AND.

- || means OR.

- ! means NOT.

- ++ increments by 1.

- -- decrements by 1.

- Ternary operator provides short conditional logic.

# MCQs

### 1. Which operator performs exponentiation?

A. ^

B. %

C. **

D. //

Answer: C

### 2. What does === compare?

A. Values only

B. Types only

C. Values and Types

D. Memory

Answer: C

### 3. What does && represent?

A. OR

B. AND

C. NOT

D. Assignment

Answer: B

### 4. What does % return?

A. Product

B. Quotient

C. Remainder

D. Power

Answer: C

### 5. Which operator is a shortcut for if-else?

A. ++

B. ===

C. %

D. ? :

Answer: D

# Coding Exercises

### Exercise 1

Add two numbers and display the result.

### Exercise 2

Compare two values using ===.

### Exercise 3

Use a ternary operator to check whether age is greater than or equal to 18.

### Exercise 4

Increment a variable and display the result.

# Challenge Problems

### Problem 1

Create a simple calculator using arithmetic operators.

### Problem 2

Check whether a student passed using comparison operators.

### Problem 3

Create a login validation example using logical operators.

# Solutions

### Exercise 1

```js
let a = 10;
let b = 5;

console.log(a + b);

### Exercise 2
console.log(10 === 10);

### Exercise 3
let age = 20;

console.log(age >= 18 ? "Adult" : "Minor");

### Exercise 4
let count = 5;

count++;

console.log(count);
```

## Learning Objectives (recorded)

- Understand what operators are
- Use arithmetic operators
- Use assignment operators
- Use comparison operators
- Use logical operators
- Use unary operators
- Use increment and decrement operators
- Use the ternary operator
- Understand operator precedence
- Avoid common mistakes

## Key Takeaways (recorded)

- Operators perform operations on values.
- Arithmetic operators perform calculations.
- Assignment operators assign values.
- Comparison operators compare values.
- Logical operators combine conditions.
- Unary operators work with one operand.
- Increment and decrement operators change values by one.
- The ternary operator is a shortcut for if-else.
- Operator precedence determines execution order.
- === is preferred over ==.

## Self-Assessment (recorded)

- Which operator performs exponentiation?
- What does === compare?
- What does && represent?
- What does % return?
- Which operator is a shortcut for if-else?

