---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05-L09
title: "Chapter 39 — Error Handling"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH05
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 9
tags: "error,error-object,try,catch,finally,throw,syntaxerror,referenceerror,typeerror,custom-error"
original_slug: "chapter-39-error-handling"
---

**Summary.** No matter how carefully we write code, errors will happen.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand errors
- Understand try blocks
- Understand catch blocks
- Understand throw statements
- Create custom errors
- Handle runtime failures
- Build more reliable applications

---

# Chapter 39 — Error Handling

# Chapter Introduction

No matter how carefully we write code, errors will happen.

Examples:

```js
console.log(userName);
```

**Output:**

```text
ReferenceError:
userName is not defined
```

```js
let num = 10;

num.toUpperCase();
```

**Output:**

```text
TypeError:
num.toUpperCase is not a function
```

```js
JSON.parse("{");
```

**Output:**

```text
SyntaxError:
Unexpected end of JSON input
```

Errors are a normal part of programming.

Professional developers do not try to eliminate every error.

Instead, they:

```text
Detect Errors

↓

Handle Errors

↓

Recover Gracefully
```

JavaScript provides special tools for this:

- try

- catch

- throw

- finally

- Custom Errors

Understanding error handling is essential for building reliable applications.

# Why Error Handling Exists

Imagine a banking application.

A user attempts to transfer money.

```text
Transfer Request

↓

Network Failure

↓

Application Crashes
```

Bad experience.

Instead:

```text
Transfer Request

↓

Network Failure

↓

Error Handled

↓

User Sees Friendly Message
```

Much better.

Error handling prevents applications from failing unexpectedly.

# What Is an Error?

An error is a problem that prevents code from running correctly.

Examples:

- Invalid Variable

- Invalid Syntax

- Invalid Data

- Network Failure

- Missing File

- API Failure

# Visual Diagram

```text
Program Running

↓

Error Occurs

↓

Error Detected

↓

Handle Error

↓

Program Continues
```

# Types of JavaScript Errors

Common error types:

- SyntaxError

- ReferenceError

- TypeError

- RangeError

- Custom Error

# SyntaxError

Occurs when code breaks JavaScript syntax rules.

Example:

```js
if(true {

    console.log("Hello");

}
```

**Output:**

```text
SyntaxError
```

# Why?

Missing:

)

# ReferenceError

Occurs when accessing something that does not exist.

Example:

```js
console.log(username);
```

**Output:**

```text
ReferenceError:
username is not defined
```

# TypeError

Occurs when a value is used incorrectly.

Example:

```js
let age = 24;

age.toUpperCase();
```

**Output:**

```text
TypeError
```

Numbers do not have:

toUpperCase()

# RangeError

Occurs when a value is outside an allowed range.

Example:

```js
let numbers =
new Array(-5);
```

**Output:**

```text
RangeError
```

# What Is try?

The try block contains code that might produce an error.

Syntax:

```js
try {

}
```

# Visual Diagram

```text
try

↓

Run Code

↓

Error?
```

# First Example

```js
try {

    console.log("Hello");

}
```

**Output:**

```text
Hello
```

No error occurs.

# Example With Error

```js
try {

    console.log(userName);

}
```

Error occurs.

Without handling:

Program Stops

# What Is catch?

The catch block handles errors.

Syntax:

```js
try {

}
catch(error){

}
```

# Visual Diagram

```text
try

↓

Error Occurs

↓

catch

↓

Handle Error
```

# Example

```js
try {

    console.log(userName);

}
catch(error){

    console.log(
        "Something Went Wrong"
    );

}
```

**Output:**

```text
Something Went Wrong
```

# Execution Flow

```text
try

↓

ReferenceError

↓

catch

↓

Display Message
```

# Understanding the Error Object

The catch block receives:

error

Example:

```js
try {

    console.log(userName);

}
catch(error){

    console.log(error);

}
```

**Output:**

```text
ReferenceError:
userName is not defined
```

# Why Use the Error Object?

It provides information such as:

- Error Name

- Error Message

- Stack Trace

# Accessing Error Details

Example:

```js
try {

    console.log(userName);

}
catch(error){

    console.log(error.name);

}
```

**Output:**

```text
ReferenceError
```

Example:

```js
try {

    console.log(userName);

}
catch(error){

    console.log(error.message);

}
```

**Output:**

```text
userName is not defined
```

# Visual Diagram

```text
Error

├── Name

├── Message

└── Stack
```

# What Is finally?

Sometimes code must run whether an error happens or not.

For this JavaScript provides:

finally

# Syntax

```js
try {

}
catch(error){

}
finally {

}
```

# Example

```js
try {

    console.log("Running");

}
catch(error){

    console.log(error);

}
finally {

    console.log("Finished");

}
```

**Output:**

```text
Running

Finished
```

# Example With Error

```js
try {

    console.log(userName);

}
catch(error){

    console.log("Error");

}
finally {

    console.log("Finished");

}
```

**Output:**

```text
Error

Finished
```

# Why finally Exists

Useful for:

- Closing Files

- Disconnecting Databases

- Stopping Loaders

- Cleaning Resources

# Visual Diagram

```text
try

↓

Success OR Error

↓

finally

↓

Cleanup
```

# What Is throw?

Sometimes we want to create our own errors.

JavaScript provides:

throw

# Syntax

```js
throw "Error Message";
```

# Example

```js
throw "Something Went Wrong";
```

**Output:**

```text
Uncaught
Something Went Wrong
```

# Why throw Exists

Allows developers to create custom validation rules.

# Example

```js
let age = 15;

if(age < 18){

    throw "Age Must Be 18+";

}
```

# Result

Age Must Be 18+

# Using throw With try...catch

```js
try {

    let age = 15;

    if(age < 18){

        throw "Age Must Be 18+";

    }

}
catch(error){

    console.log(error);

}
```

**Output:**

```text
Age Must Be 18+
```

# Visual Diagram

```text
Condition Checked

↓

Invalid

↓

throw

↓

catch

↓

Display Error
```

# Creating Custom Errors

JavaScript allows custom Error objects.

# Example

```js
throw new Error(
    "Invalid Password"
);
```

# Why Better Than Strings?

Provides:

- Name

- Message

- Stack Trace

# Example

```js
try {

    throw new Error(
        "Login Failed"
    );

}
catch(error){

    console.log(
        error.message
    );

}
```

**Output:**

```text
Login Failed
```

# Input Validation Example

```js
function register(age){

    if(age < 18){

        throw new Error(
            "Must Be 18 Or Older"
        );

    }

    console.log(
        "Registration Successful"
    );

}
```

# Usage

```js
try {

    register(15);

}
catch(error){

    console.log(
        error.message
    );

}
```

**Output:**

```text
Must Be 18 Or Older
```

# Real-Life Example

Login System

```text
User Login

↓

Check Credentials

↓

Invalid Password?

↓

throw Error

↓

Display Message
```

# Error Handling with Async/Await

Example:

```js
async function test(){

    try{

        await Promise.reject(
            "Failed"
        );

    }
    catch(error){

        console.log(error);

    }

}
```

**Output:**

```text
Failed
```

# Visual Diagram

```text
Promise Rejected

↓

catch Error

↓

Display Error

↓

Program Continues
```

# Internal Working

Example:

```js
try {

    console.log(userName);

}
catch(error){

    console.log(error);

}
```

Process:

```text
Run try Block

↓

Error Occurs

↓

Create Error Object

↓

Jump To catch

↓

Handle Error

↓

Continue Program
```

# Common Beginner Mistakes

## Mistake 1

Using try Without catch

Wrong:

```js
try {

    console.log("Hello");

}
```

Must be followed by:

catch

or:

finally

## Mistake 2

Ignoring Errors

Wrong:

```js
catch(error){

}
```

Error disappears.

Difficult to debug.

## Mistake 3

Throwing Generic Messages

Weak:

```js
throw "Error";
```

Better:

```js
throw new Error(
    "Invalid Email"
);
```

## Mistake 4

Using Error Handling for Normal Logic

Avoid:

throw

for expected situations.

Use conditions when possible.

# Best Practices

✓ Use try...catch around risky code.

✓ Display meaningful error messages.

✓ Use Error objects.

✓ Use finally for cleanup.

✓ Log errors during development.

✓ Handle Promise rejections properly.

✓ Validate user input carefully.

# Mini Exercise

- What is an error?

- What does try do?

- What does catch do?

- What does throw do?

- What is finally used for?

# Challenge Exercise

Predict the output:

```js
try {

    throw new Error(
        "Invalid Input"
    );

}
catch(error){

    console.log(
        error.message
    );

}
```

# Real-World Scenario

An e-commerce website processes payments.

```text
Payment Request

↓

Payment Gateway Error

↓

Error Caught

↓

User Sees Message

↓

Application Continues
```

Without error handling:

Application Crashes

# Debugging Section

Problem:

```js
console.log(userName);
```

**Error:**

```text
ReferenceError
```

Solution:

```js
try {

    console.log(userName);

}
catch(error){

    console.log(
        "Variable Missing"
    );

}
```

# Interview Preparation

### Beginner Questions

- What is an error?

- What is try?

- What is catch?

- What is finally?

- What is throw?

- Why is error handling important?

- What is an Error object?

- What is a ReferenceError?

- What is a TypeError?

- Why should developers create custom errors?

- Errors are problems that interrupt program execution.

- try contains risky code.

- catch handles errors.

- finally runs regardless of success or failure.

- throw creates custom errors.

- Error objects provide useful debugging information.

- Error handling improves application reliability.

- Modern applications rely heavily on proper error management.

# Key Terms

- Error

- Error Object

- try

- catch

- finally

- throw

- SyntaxError

- ReferenceError

- TypeError

- Custom Error

# Revision Notes

- Errors are inevitable in software development.

- try...catch prevents application crashes.

- catch receives an Error object.

- throw allows custom error creation.

- finally performs cleanup tasks.

- Async/Await commonly uses try...catch.

- Good error handling improves user experience and application stability.

## Learning Objectives (recorded)

- Understand errors
- Understand try blocks
- Understand catch blocks
- Understand throw statements
- Create custom errors
- Handle runtime failures
- Build more reliable applications

## Key Takeaways (recorded)

- Errors are problems that interrupt program execution.
- try contains risky code.
- catch handles errors.
- finally runs regardless of success or failure.
- throw creates custom errors.
- Error objects provide useful debugging information.
- Error handling improves application reliability.
- Modern applications rely heavily on proper error management.

