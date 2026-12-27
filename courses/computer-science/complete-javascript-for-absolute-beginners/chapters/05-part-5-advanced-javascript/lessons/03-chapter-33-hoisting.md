---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05-L03
title: "Chapter 33 — Hoisting"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "hoisting,variable-hoisting,function-hoisting,creation-phase,execution-phase,temporal-dead-zone-tdz,function-declaration,function-expression,initialization,memory-allocation"
original_slug: "chapter-33-hoisting"
---

**Summary.** Have you ever seen code like this? console.log(name); var name = "Kamraan"; Many beginners expect an error because: name is used before it is declared.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand hoisting
- Understand variable hoisting
- Understand function hoisting
- Understand Temporal Dead Zone (TDZ)
- Understand differences between var, let, and const
- Predict JavaScript behavior accurately
- Avoid common hoisting mistakes

---

# Chapter 33 — Hoisting

# Chapter Introduction

Have you ever seen code like this?

```js
console.log(name);

var name = "Kamraan";
```

Many beginners expect an error because:

name is used before it is declared.

But surprisingly, JavaScript outputs:

undefined

Why does this happen?

The answer is:

Hoisting

Hoisting is one of the most misunderstood concepts in JavaScript.

To understand hoisting properly, we must connect it with what we learned in previous chapters:

- Execution Context

- Creation Phase

- Memory Allocation

Hoisting happens because JavaScript prepares variables and functions during the Creation Phase before executing code.

# Why Hoisting Exists

Remember the Creation Phase?

Before executing code, JavaScript scans the entire program.

During this phase:

- Variables Are Registered

- Functions Are Registered

- Memory Is Allocated

This preparation creates the behavior known as hoisting.

# What Is Hoisting?

Simple definition:

- Hoisting

- =

- JavaScript's behavior of moving declarations to memory before code execution.

Important:

- Declarations Are Hoisted

- Assignments Are Not

# Visual Diagram

```text
Creation Phase

↓

Variables Stored

↓

Functions Stored

↓

Execution Phase

↓

Code Runs
```

# Real-Life Analogy

Imagine a classroom.

Before class starts:

```text
Student Names Registered

↓

Seats Assigned

↓

Class Begins
```

Similarly:

```text
Variables Registered

↓

Functions Registered

↓

Execution Begins
```

# Variable Hoisting with var

Consider:

```js
console.log(name);

var name = "Kamraan";
```

# What Many Beginners Expect

ReferenceError

# Actual Output

undefined

# Why?

During Creation Phase:

```text
name

↓

undefined
```

stored in memory.

# Visual Diagram

```text
Creation Phase

name → undefined
```

Execution Phase:

```js
console.log(name);
```

**Output:**

```text
undefined
```

because assignment has not happened yet.

Then:

```js
var name = "Kamraan";
```

updates:

```text
name → Kamraan
```

# Internal Representation

JavaScript behaves roughly like:

```js
var name;

console.log(name);

name = "Kamraan";
```

Important:

- This Is A Conceptual Explanation

- JavaScript Does Not Literally Rewrite Your Code

# Another Example

```js
console.log(age);

var age = 24;
```

**Output:**

```text
undefined
```

# Creation Phase

```text
age → undefined
```

# Execution Phase

```text
Display undefined

↓

Assign 24
```

# Visual Flow

```text
Creation Phase

↓

age = undefined

↓

Execution Phase

↓

console.log(age)

↓

undefined

↓

age = 24
```

# Variable Hoisting with let

Now consider:

```js
console.log(city);

let city = "Srinagar";
```

# Output

ReferenceError

# Why?

Unlike var:

```js
let Is Hoisted

BUT

Cannot Be Accessed Before Initialization
```

This behavior is related to the:

Temporal Dead Zone

# Variable Hoisting with const

Example:

```js
console.log(country);

const country = "India";
```

**Output:**

```text
ReferenceError
```

# Why?

Same reason:

```js
const Is Hoisted

BUT

Cannot Be Used Before Initialization
```

# Comparing var, let, and const

Example:

```js
console.log(a);

var a = 10;
```

**Output:**

```text
undefined
```

Example:

```js
console.log(b);

let b = 10;
```

**Output:**

```text
ReferenceError
```

Example:

```js
console.log(c);

const c = 10;
```

**Output:**

```text
ReferenceError
```

# Visual Comparison

```text
var

↓

Hoisted

↓

undefined
let

↓

Hoisted

↓

Temporal Dead Zone
const

↓

Hoisted

↓

Temporal Dead Zone
```

# Function Hoisting

Functions behave differently.

# Example

```js
greet();

function greet() {

    console.log("Hello");

}
```

**Output:**

```text
Hello
```

# Why Does This Work?

During Creation Phase:

Entire Function Stored In Memory

Memory:

```text
greet

↓

Complete Function Definition
```

# Visual Diagram

```text
Creation Phase

↓

Store Entire Function

↓

Execution Phase

↓

Function Can Be Called Anywhere
```

# Function Hoisting Example

```js
sayHi();

function sayHi(){

    console.log("Hi");

}
```

**Output:**

```text
Hi
```

No error occurs.

# Why Function Hoisting Is Useful

Functions can be organized anywhere in the file.

Example:

```js
startApplication();

function startApplication(){

    console.log("App Started");

}
```

This works because of function hoisting.

# Function Expressions and Hoisting

Consider:

```js
greet();

var greet = function(){

    console.log("Hello");

};
```

# Output

TypeError

# Why?

Creation Phase:

```text
greet → undefined
```

Execution Phase:

```js
greet();
```

becomes:

```js
undefined();
```

which causes:

- TypeError:

- greet is not a function

# Visual Diagram

```text
Creation Phase

greet → undefined
Execution Phase

greet()

↓

undefined()

↓

Error
```

# Arrow Functions and Hoisting

Example:

```js
show();

const show = () => {

    console.log("Hello");

};
```

# Output

ReferenceError

# Why?

Arrow functions assigned to:

```js
let

const
```

follow TDZ rules.

# Temporal Dead Zone (TDZ)

One of the most important interview topics.

# What Is TDZ?

Temporal Dead Zone is the period between:

- Variable Creation

- and

- Variable Initialization

during which the variable cannot be accessed.

# Visual Diagram

```text
Program Starts

↓

Variable Created

↓

Temporal Dead Zone

↓

Initialization

↓

Variable Usable
```

# Example

```js
console.log(name);

let name = "Kamraan";
```

# Timeline

```text
Program Starts

↓

name Created

↓

TDZ

↓

console.log(name)

↓

Error

↓

name = "Kamraan"
```

# Another Example

```js
{
    console.log(score);

    let score = 100;
}
```

**Output:**

```text
ReferenceError
```

because score is inside TDZ.

# Why TDZ Exists

TDZ helps developers avoid bugs.

Without TDZ:

- Variables Could Accidentally Be Used

- Before Initialization

TDZ makes such mistakes obvious.

# Hoisting and Execution Context

Remember Creation Phase?

During Creation Phase:

- Variables Registered

- Functions Registered

- Memory Allocated

This is exactly where hoisting occurs.

# Visual Connection

```text
Execution Context

↓

Creation Phase

↓

Hoisting Happens

↓

Execution Phase

↓

Code Runs
```

# Practical Example

```js
console.log(price);

var price = 500;
```

Creation Phase:

```text
price → undefined
```

Execution Phase:

```text
Display undefined

↓

price = 500
```

**Output:**

```text
undefined
```

# Real-World Example

Imagine an online store application.

```js
initializeStore();

function initializeStore(){

    console.log("Store Ready");

}
```

Because of function hoisting:

Store Ready

appears successfully.

# Internal Working

Example:

```js
console.log(user);

var user = "Kamraan";
```

Process:

```text
Create Global Context

↓

Creation Phase

↓

user = undefined

↓

Execution Phase

↓

console.log(user)

↓

undefined

↓

user = "Kamraan"
```

# Common Beginner Mistakes

## Mistake 1

Thinking Variables Move Physically

Wrong belief:

JavaScript Moves Code Upward

Reality:

Memory Is Prepared During Creation Phase

## Mistake 2

Assuming let Behaves Like var

Wrong:

```js
console.log(name);

let name = "Kamraan";
```

Produces:

ReferenceError

## Mistake 3

Calling Function Expressions Early

Wrong:

```js
greet();

var greet = function(){};
```

Produces:

TypeError

## Mistake 4

Ignoring TDZ

Many beginners forget:

```js
let

const
```

cannot be used before initialization.

# Best Practices

✓ Declare variables before use.

✓ Prefer let and const over var.

✓ Understand TDZ behavior.

✓ Use function declarations when hoisting is beneficial.

✓ Avoid relying on hoisting intentionally.

✓ Write clear, predictable code.

# Mini Exercise

- What is hoisting?

- Why does hoisting occur?

- What is variable hoisting?

- What is function hoisting?

- What is TDZ?

# Challenge Exercise

Predict outputs:

### Example 1

```js
console.log(a);

var a = 10;

### Example 2
console.log(b);

let b = 20;

### Example 3
greet();

function greet(){

    console.log("Hello");

}
```

# Real-World Scenario

Large applications contain hundreds of functions.

Understanding hoisting helps developers:

- Debug Faster

- Understand Execution Order

- Avoid Initialization Bugs

- Write Reliable Code

# Debugging Section

Problem:

```js
show();

const show = () => {

    console.log("Hello");

};
```

**Error:**

```text
ReferenceError
```

Reason:

show Is In TDZ

Solution:

```js
const show = () => {

    console.log("Hello");

};

show();
```

# Interview Preparation

### Beginner Questions

- What is hoisting?

- When does hoisting occur?

- What is variable hoisting?

- What is function hoisting?

- What is TDZ?

- Why does var return undefined?

- Why do let and const throw errors?

- Are function declarations hoisted?

- Are function expressions hoisted?

- Why is TDZ useful?

- Hoisting occurs during the Creation Phase of an Execution Context.

- Variable declarations are hoisted.

- Assignments are not hoisted.

- var variables are initialized with undefined.

- let and const variables enter the Temporal Dead Zone.

- Function declarations are fully hoisted.

- Function expressions are not fully hoisted.

- Understanding hoisting helps explain many JavaScript behaviors.

# Key Terms

- Hoisting

- Variable Hoisting

- Function Hoisting

- Creation Phase

- Execution Phase

- Temporal Dead Zone (TDZ)

- Function Declaration

- Function Expression

- Initialization

- Memory Allocation

# Revision Notes

- Hoisting happens before execution.

- JavaScript prepares variables and functions during Creation Phase.

- var → undefined before assignment.

- let and const → TDZ before initialization.

- Function declarations are fully available before their definition.

- Function expressions behave differently.

- TDZ prevents accidental early access to variables.

## Learning Objectives (recorded)

- Understand hoisting
- Understand variable hoisting
- Understand function hoisting
- Understand Temporal Dead Zone (TDZ)
- Understand differences between var, let, and const
- Predict JavaScript behavior accurately
- Avoid common hoisting mistakes

## Key Takeaways (recorded)

- Hoisting occurs during the Creation Phase of an Execution Context.
- Variable declarations are hoisted.
- Assignments are not hoisted.
- var variables are initialized with undefined.
- let and const variables enter the Temporal Dead Zone.
- Function declarations are fully hoisted.
- Function expressions are not fully hoisted.
- Understanding hoisting helps explain many JavaScript behaviors.

