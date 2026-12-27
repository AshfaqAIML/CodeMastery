---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH03-L05
title: "Chapter 19 — Arrow Functions"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH03
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 13
order: 5
tags: "default-parameter,argument,parameter,optional-parameter,fallback-value,undefined,null,expression,function-parameter"
original_slug: "chapter-19-arrow-functions"
---

**Summary.** In previous chapters, we learned how to create functions using: function keyword.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand arrow functions
- Learn arrow function syntax
- Convert regular functions to arrow functions
- Understand differences from regular functions
- Know when to use arrow functions
- Know when not to use arrow functions
- Follow best practices
- Avoid common beginner mistakes
- Understand default parameters
- Understand why default parameters exist
- Create functions with default values
- Use multiple default parameters

---

# Chapter 19 — Arrow Functions

# Chapter Introduction

In previous chapters, we learned how to create functions using:

```js
function
```

keyword.

Example:

```js
function greet() {

    console.log("Hello");

}
```

This works perfectly and is still widely used.

However, modern JavaScript introduced a shorter and cleaner way to write functions:

Arrow Functions

Arrow functions are one of the most frequently used features in modern JavaScript.

You will see them everywhere in:

- React

- Next.js

- Vue

- Node.js

- Modern frontend development

Understanding arrow functions is essential for becoming a professional JavaScript developer.

# Why Arrow Functions Exist

Traditional functions are powerful but sometimes verbose.

Example:

```js
function add(a, b) {

    return a + b;

}
```

Modern JavaScript provides a shorter version:

```js
const add = (a, b) => {

    return a + b;

};
```

Less typing.

Cleaner syntax.

Easier to read.

# What Is an Arrow Function?

An arrow function is a shorter way of writing functions.

Visual Diagram:

```text
Regular Function

↓

Shorter Syntax

↓

Arrow Function
```

# Real-Life Analogy

Imagine writing a full address:

- Mohammad Kamraan

- Srinagar

- Jammu & Kashmir

- India

Or writing a short version:

Kamraan, Srinagar

Both communicate information.

One is simply shorter.

Arrow functions work similarly.

# Arrow Function Syntax

Basic Syntax:

```js
const functionName = () => {

};
```

# First Example

Regular Function:

```js
function greet() {

    console.log("Hello");

}
```

Arrow Function:

```js
const greet = () => {

    console.log("Hello");

};
```

# Calling the Function

```js
greet();
```

**Output:**

```text
Hello
```

# Visual Diagram

```text
Function Name

↓

Arrow Function

↓

Execute
```

# Understanding the Syntax

Example:

```js
const greet = () => {

    console.log("Hello");

};
```

### const

Creates a variable.

### greet

Stores the function.

### ()

Parameter section.

### =>

Arrow operator.

### {}

Function body.

# Arrow Functions With Parameters

Regular Function:

```js
function greet(name){

    console.log(name);

}
```

Arrow Function:

```js
const greet = (name) => {

    console.log(name);

};
```

Example:

```js
greet("Kamraan");
```

**Output:**

```text
Kamraan
```

# Multiple Parameters

Example:

```js
const add = (a, b) => {

    console.log(a + b);

};

add(10, 20);
```

**Output:**

```text
30
```

# Visual Diagram

```text
10

20

↓

Parameters

↓

Arrow Function

↓

30
```

# Single Parameter Shortcut

If there is only one parameter:

Normal:

```js
const greet = (name) => {

    console.log(name);

};
```

Shortcut:

```js
const greet = name => {

    console.log(name);

};
```

Both are valid.

# No Parameters

Example:

```js
const greet = () => {

    console.log("Hello");

};
```

Parentheses are required.

# Returning Values

Regular Function:

```js
function add(a, b){

    return a + b;

}
```

Arrow Function:

```js
const add = (a, b) => {

    return a + b;

};
```

**Output:**

```js
console.log(add(10,20));
30
```

# Implicit Return

One of the biggest advantages of arrow functions.

If the function contains only one expression:

```js
const add = (a, b) => a + b;
```

No braces.

No return keyword.

Example:

```js
console.log(add(10,20));
```

**Output:**

```text
30
```

# Visual Diagram

```text
Expression

↓

Automatically Returned

↓

Result
```

# Traditional vs Arrow Function

Regular Function:

```js
function square(number){

    return number * number;

}
```

Arrow Function:

```js
const square = number => number * number;
```

Both produce the same result.

# Arrow Functions With Arrays

Very common in modern JavaScript.

Example:

```js
let numbers = [1,2,3,4];
```

Using forEach:

```js
numbers.forEach(number => {

    console.log(number);

});
```

**Output:**

```text
1
2
3
4
```

# Real-World Example

Product List

```js
let products = ["Laptop", "Phone", "Tablet"];

products.forEach(product => {

    console.log(product);

});
```

**Output:**

```text
Laptop
Phone
Tablet
```

# Differences From Regular Functions

Arrow functions are not simply shorter.

They behave differently in some situations.

# Difference 1 — this Keyword

Regular functions create their own:

this

Arrow functions do not.

They inherit:

this

from surrounding code.

For beginners:

Remember:

```text
Regular Function

↓

Own this
Arrow Function

↓

Uses Parent this
```

We will study this in greater detail later.

# Difference 2 — Constructor Usage

Regular functions can be used with:

new

Example:

```js
function Person(){

}
```

Arrow functions cannot.

Example:

```js
const Person = () => {};
```

Using:

new Person()

produces an error.

# Difference 3 — arguments Object

Regular functions have:

arguments

Arrow functions do not.

Instead, developers usually use:

Rest Parameters

which we learned in the previous chapter.

# When to Use Arrow Functions

Excellent for:

- Callbacks

- Array Methods

- React Components

- Short Functions

- Functional Programming

Example:

```js
numbers.forEach(number => {

    console.log(number);

});
```

Very common.

# When Not to Use Arrow Functions

Avoid when:

- Creating Constructors

- Object Methods Requiring this

- Complex Functions

Example:

```js
const Person = () => {};
```

Not suitable as a constructor.

# Practical Example

Calculate Discount

```js
const calculateDiscount = (price) => {

    return price * 0.10;

};

console.log(calculateDiscount(1000));
```

**Output:**

```text
100
```

# Short Version

```js
const calculateDiscount = price => price * 0.10;
```

Output remains:

100

# Real-World Example (React)

React developers constantly write:

```js
const Header = () => {

    return <h1>Welcome</h1>;

};
```

Arrow functions dominate modern React development.

# Internal Working

Example:

```js
const add = (a, b) => a + b;
```

Process:

```text
Arguments

↓

Parameters

↓

Expression

↓

Automatic Return

↓

Result
```

# Common Beginner Mistakes

## Mistake 1

Forgetting Parentheses for Multiple Parameters

Wrong:

```js
const add = a, b => a + b;
```

Correct:

```js
const add = (a, b) => a + b;
```

## Mistake 2

Forgetting Return With Braces

Wrong:

```js
const add = (a, b) => {

    a + b;

};
```

**Output:**

```text
undefined
```

Correct:

```js
const add = (a, b) => {

    return a + b;

};
```

Chapter 20 — Default Parameters

# Chapter Introduction

Imagine you are ordering a pizza.

The restaurant asks:

Pizza Size?

If you don't choose a size, they automatically select:

Medium Size

This default choice ensures the order can still be processed.

JavaScript functions often face a similar situation.

Sometimes a function expects values, but the user does not provide them.

Example:

```js
function greet(name){

    console.log(name);

}

greet();
```

**Output:**

```text
undefined
```

This may not be desirable.

Modern JavaScript provides a solution called:

Default Parameters

Default parameters allow functions to use predefined values when arguments are missing.

# Why Default Parameters Exist

Consider this function:

```js
function greet(name){

    console.log(`Hello ${name}`);

}

greet();
```

**Output:**

```text
Hello undefined
```

This happens because:

```text
Parameter

↓

No Value Received

↓

undefined
```

Default parameters solve this issue.

# What Are Default Parameters?

Default parameters provide fallback values for function parameters.

If the user does not provide an argument:

Use Default Value

If the user provides an argument:

Use Provided Value

# Visual Diagram

```text
Function Call

↓

Argument Provided?

↓

Yes → Use Argument

No  → Use Default Value
```

# Real-Life Analogy

Imagine a registration form.

If the user does not select:

Country

The system automatically chooses:

India

The program continues smoothly.

Default parameters work in the same way.

# Syntax

```js
function functionName(parameter = value){

}
```

# First Example

```js
function greet(name = "Guest"){

    console.log(`Hello ${name}`);

}

greet();
```

**Output:**

```text
Hello Guest
```

# Line-by-Line Explanation

```js
function greet(name = "Guest")
```

Creates a parameter with a default value.

If no value is supplied:

name = "Guest"

```js
greet();
```

No argument provided.

JavaScript uses:

Guest

**Output:**

```text
Hello Guest
```

# Example With Argument

```js
function greet(name = "Guest"){

    console.log(`Hello ${name}`);

}

greet("Kamraan");
```

**Output:**

```text
Hello Kamraan
```

# Visual Diagram

```text
Argument Exists

↓

Kamraan

↓

Use Kamraan
```

# Multiple Default Parameters

Functions can have multiple default values.

Example:

```js
function createUser(

    name = "Guest",

    city = "Srinagar"

){

    console.log(name);

    console.log(city);

}

createUser();
```

**Output:**

```text
Guest

Srinagar
```

# Example With Partial Arguments

```js
createUser("Kamraan");
```

**Output:**

```text
Kamraan

Srinagar
```

# Execution Flow

```text
name

↓

Kamraan Provided

↓

Use Kamraan

city

↓

Missing

↓

Use Srinagar
```

# Example With All Arguments

```js
createUser(

    "Kamraan",

    "Delhi"

);
```

**Output:**

```text
Kamraan

Delhi
```

# Default Parameters With Numbers

Example:

```js
function multiply(

    number,

    multiplier = 2

){

    return number * multiplier;

}

console.log(multiply(10));
```

**Output:**

```text
20
```

Because:

```text
multiplier

↓

Not Supplied

↓

2 Used
```

# Example

```js
console.log(multiply(10, 5));
```

**Output:**

```text
50
```

# Why This Is Useful

Without default parameters:

```js
function multiply(number, multiplier){

    if(multiplier === undefined){

        multiplier = 2;

    }

    return number * multiplier;

}
```

More code.

Harder to read.

With default parameters:

```js
function multiply(

    number,

    multiplier = 2

){

    return number * multiplier;

}
```

Much cleaner.

# Using Expressions as Defaults

Default values can be expressions.

Example:

```js
function calculate(

    number,

    tax = number * 0.10

){

    return tax;

}

console.log(calculate(1000));
```

**Output:**

```text
100
```

# Visual Diagram

```text
number

↓

1000

↓

1000 × 10%

↓

100
```

# Using Functions as Defaults

Example:

```js
function getDefaultCity(){

    return "Srinagar";

}
function createUser(

    name,

    city = getDefaultCity()

){

    console.log(city);

}

createUser("Kamraan");
```

**Output:**

```text
Srinagar
```

# Default Parameters and Undefined

Important rule:

Default parameters activate only when the value is:

undefined

Example:

```js
function greet(name = "Guest"){

    console.log(name);

}

greet(undefined);
```

**Output:**

```text
Guest
```

# Default Parameters and Null

Example:

```js
greet(null);
```

**Output:**

```text
null
```

Why?

Because:

- null

- ≠

- undefined

JavaScript sees:

Value Was Provided

Therefore the default is not used.

# Visual Diagram

```text
undefined

↓

Default Activated
null

↓

Default Not Activated
```

# Practical Example

Online Shopping Cart

```js
function addItem(

    item,

    quantity = 1

){

    console.log(`${item} x ${quantity}`);

}

addItem("Laptop");
```

**Output:**

```text
Laptop x 1
```

# Example

```js
addItem("Laptop", 3);
```

**Output:**

```text
Laptop x 3
```

# Real-World Example

User Registration

```js
function registerUser(

    username,

    role = "User"

){

    console.log(`${username} - ${role}`);

}
registerUser("Kamraan");
```

**Output:**

```text
Kamraan - User
```

This pattern is used frequently in professional applications.

# Internal Working

Example:

```js
function greet(name = "Guest"){

    console.log(name);

}

greet();
```

Process:

```text
Function Called

↓

Argument Present?

↓

No

↓

Use Default Value

↓

Display Guest
```

# Common Beginner Mistakes

## Mistake 1

Confusing null and undefined

Wrong assumption:

```text
null

↓

Uses Default
```

Reality:

```text
null

↓

Does NOT Use Default
```

## Mistake 2

Using Defaults Unnecessarily

Not every parameter requires a default value.

Use defaults only when they make sense.

## Mistake 3

Expecting Defaults to Override Supplied Values

Example:

```js
function greet(name = "Guest"){

    console.log(name);

}

greet("Kamraan");
```

**Output:**

```text
Kamraan
```

Default is ignored because a value was provided.

## Mistake 4

Forgetting Parameter Order

Example:

```js
function test(a = 10, b){

}
```

Can create confusion.

Usually place required parameters first.

# Best Practices

✓ Use defaults for optional parameters.

✓ Keep default values meaningful.

✓ Place required parameters before optional ones.

✓ Use defaults to simplify code.

✓ Avoid unnecessary defaults.

✓ Use descriptive values.

# Mini Exercise

- What are default parameters?

- Why were default parameters introduced?

- When does a default value activate?

- Does null trigger a default value?

- Can expressions be used as defaults?

# Challenge Exercise

Create a function:

createStudent()

Parameters:

- name

- course = "MSc IT"

- city = "Srinagar"

Display all information.

# Real-World Scenario

A website registration system may automatically assign:

Role = User

if the administrator does not specify a role.

Default parameters make such behavior easy to implement.

# Debugging Section

Problem:

```js
function greet(name = "Guest"){

    console.log(name);

}

greet(null);
```

**Output:**

```text
null
```

Reason:

```text
null

↓

Actual Value

↓

Default Not Used
```

Solution:

```js
greet(undefined);
```

**Output:**

```text
Guest
```

# Interview Preparation

### Beginner Questions

- What are default parameters?

- Why are they useful?

- When do default values activate?

- Can multiple parameters have defaults?

- Can expressions be used as default values?

- Can functions be used as default values?

- Does null activate defaults?

- Does undefined activate defaults?

- Why are defaults better than manual checks?

- Where are default parameters commonly used?

- Default parameters provide fallback values.

- They activate when arguments are undefined.

- They simplify function logic.

- Multiple parameters can have defaults.

- Expressions can be used as defaults.

- Functions can be used as defaults.

- null does not trigger default values.

- Default parameters improve readability and maintainability.

# Key Terms

- Default Parameter

- Argument

- Parameter

- Optional Parameter

- Fallback Value

- Undefined

- Null

- Expression

- Function Parameter

# Revision Notes

- Default values prevent undefined results.

- Defaults activate only for undefined.

- null is treated as a supplied value.

- Multiple defaults are allowed.

- Expressions and functions can be defaults.

- Frequently used in modern JavaScript applications.

# MCQs

### 1. Default parameters provide:

A. Arrays

B. Loops

C. Fallback Values

D. Objects

Answer: C

### 2. Which value activates default parameters?

A. null

B. false

C. 0

D. undefined

Answer: D

### 3. Can multiple parameters have default values?

A. No

B. Yes

C. Only Two

D. Only One

Answer: B

### 4. Can expressions be used as defaults?

A. No

B. Only Numbers

C. Yes

D. Only Strings

Answer: C

### 5. Which value does NOT activate defaults?

A. undefined

B. null

C. Missing Argument

D. Omitted Argument

Answer: B

# Coding Exercises

### Exercise 1

Create a function with one default parameter.

### Exercise 2

Create a function with two default parameters.

### Exercise 3

Use a numeric default value.

### Exercise 4

Use an expression as a default value.

# Challenge Problems

### Problem 1

Create a user registration function.

### Problem 2

Create a shopping cart item function with default quantity.

### Problem 3

Create a student profile function with default city and course.

# Solutions

### Exercise 1

```js
function greet(name = "Guest"){

    console.log(name);

}

greet();

### Exercise 2
function createUser(

    name = "Guest",

    city = "Srinagar"

){

    console.log(name);

    console.log(city);

}

### Exercise 3
function multiply(

    number,

    multiplier = 2

){

    return number * multiplier;

}

### Exercise 4
function calculate(

    amount,

    tax = amount * 0.10

){

    return tax;

}
```

## Learning Objectives (recorded)

- Understand arrow functions
- Learn arrow function syntax
- Convert regular functions to arrow functions
- Understand differences from regular functions
- Know when to use arrow functions
- Know when not to use arrow functions
- Follow best practices
- Avoid common beginner mistakes
- Understand default parameters
- Understand why default parameters exist
- Create functions with default values
- Use multiple default parameters

## Key Takeaways (recorded)

- Default parameters provide fallback values.
- They activate when arguments are undefined.
- They simplify function logic.
- Multiple parameters can have defaults.
- Expressions can be used as defaults.
- Functions can be used as defaults.
- null does not trigger default values.
- Default parameters improve readability and maintainability.

## Self-Assessment (recorded)

- Default parameters provide:
- Which value activates default parameters?
- Can multiple parameters have default values?
- Can expressions be used as defaults?
- Which value does NOT activate defaults?

