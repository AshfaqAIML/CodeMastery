---
lesson_id: JAVASCRIPT-MASTERY-CH03-L12
title: "Error Handling"
chapter_id: JAVASCRIPT-MASTERY-CH03
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 12
tags: "error,error-object,try,catch,finally,throw,syntaxerror,referenceerror,typeerror,custom-error"
original_slug: "chapter-36-error-handling"
---

**Summary.** No matter how carefully we write code, errors will happen. Examples: Output: ReferenceError:userName is not defined Output: TypeError:num.toUpperCase is not a function Output: SyntaxError:Unexpected end of JSON input Errors are a normal part of programming.…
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

# Error Handling

## Chapter Introduction

No matter how carefully we write code, errors will happen.

Examples:

```js
console.log(userName);
```

Output:

ReferenceError:userName is not defined

```js
let num = 10;num.toUpperCase();
```

Output:

TypeError:num.toUpperCase is not a function

```js
JSON.parse("{");
```

Output:

SyntaxError:Unexpected end of JSON input

Errors are a normal part of programming.

Professional developers do not try to eliminate every error.

Instead, they:

Detect Errors↓Handle Errors↓Recover Gracefully

JavaScript provides special tools for this:

trycatchthrowfinallyCustom Errors

Understanding error handling is essential for building reliable applications.

## Learning Objectives

## Why Error Handling Exists

Imagine a banking application.

A user attempts to transfer money.

### Transfer Request↓Network Failure↓Application Crashes

Bad experience.

### Instead:

### Transfer Request↓Network Failure↓Error Handled↓User Sees Friendly Message

Much better.

Error handling prevents applications from failing unexpectedly.

## What Is an Error?

An error is a problem that prevents code from running correctly.

### Examples:

### Invalid VariableInvalid SyntaxInvalid DataNetwork FailureMissing FileAPI Failure

## Visual Diagram

### Program Running↓Error Occurs↓Error Detected↓Handle Error↓Program Continues

## Types of JavaScript Errors

### Common error types:

### SyntaxErrorReferenceErrorTypeErrorRangeErrorCustom Error

## SyntaxError

Occurs when code breaks JavaScript syntax rules.

### Example:

```js
if(true { console.log("Hello");}
```

### Output:

### SyntaxError

## Why?

### Missing:

### )

## ReferenceError

Occurs when accessing something that does not exist.

### Example:

```js
console.log(username);
```

### Output:

### ReferenceError:username is not defined

## TypeError

Occurs when a value is used incorrectly.

### Example:

```js
let age = 24;age.toUpperCase();
```

### Output:

### TypeError

### Numbers do not have:

### toUpperCase()

## RangeError

Occurs when a value is outside an allowed range.

### Example:

```js
let numbers =new Array(-5);
```

### Output:

### RangeError

## What Is try?

The try block contains code that might produce an error.

### Syntax:

```js
try {}
```

## Visual Diagram

### try↓Run Code↓Error?

## First Example

```js
try { console.log("Hello");}
```

### Output:

### Hello

No error occurs.

## Example With Error

```js
try { console.log(userName);}
```

Error occurs.

### Without handling:

### Program Stops

## What Is catch?

The catch block handles errors.

### Syntax:

```js
try {}catch(error){}
```

## Visual Diagram

### try↓Error Occurs↓catch↓Handle Error

## Example

```js
try { console.log(userName);}catch(error){ console.log( "Something Went Wrong" );}
```

### Output:

### Something Went Wrong

## Execution Flow

### try↓ReferenceError↓catch↓Display Message

## Understanding the Error Object

### The catch block receives:

### error

### Example:

```js
try { console.log(userName);}catch(error){ console.log(error);}
```

### Output:

### ReferenceError:userName is not defined

## Why Use the Error Object?

### It provides information such as:

### Error NameError MessageStack Trace

## Accessing Error Details

### Example:

```js
try { console.log(userName);}catch(error){ console.log(error.name);}
```

### Output:

### ReferenceError

### Example:

```js
try { console.log(userName);}catch(error){ console.log(error.message);}
```

### Output:

### userName is not defined

## Visual Diagram

### Error├── Name├── Message└── Stack

## What Is finally?

Sometimes code must run whether an error happens or not.

### For this JavaScript provides:

### finally

## Syntax

```js
try {}catch(error){}finally {}
```

## Example

```js
try { console.log("Running");}catch(error){ console.log(error);}finally { console.log("Finished");}
```

### Output:

### RunningFinished

## Example With Error

```js
try { console.log(userName);}catch(error){ console.log("Error");}finally { console.log("Finished");}
```

### Output:

### ErrorFinished

## Why finally Exists

### Useful for:

### Closing FilesDisconnecting DatabasesStopping LoadersCleaning Resources

## Visual Diagram

### try↓Success OR Error↓finally↓Cleanup

## What Is throw?

Sometimes we want to create our own errors.

### JavaScript provides:

### throw

## Syntax

```js
throw "Error Message";
```

## Example

```js
throw "Something Went Wrong";
```

### Output:

### UncaughtSomething Went Wrong

## Why throw Exists

Allows developers to create custom validation rules.

## Example

```js
let age = 15;if(age < 18){ throw "Age Must Be 18+";}
```

## Result

### Age Must Be 18+

## Using throw With try...catch

```js
try { let age = 15; if(age < 18){ throw "Age Must Be 18+"; }}catch(error){ console.log(error);}
```

### Output:

### Age Must Be 18+

## Visual Diagram

### Condition Checked↓Invalid↓throw↓catch↓Display Error

## Creating Custom Errors

JavaScript allows custom Error objects.

## Example

```js
throw new Error( "Invalid Password");
```

## Why Better Than Strings?

### Provides:

### NameMessageStack Trace

## Example

```js
try { throw new Error( "Login Failed" );}catch(error){ console.log( error.message );}
```

### Output:

### Login Failed

## Input Validation Example

```js
function register(age){ if(age < 18){ throw new Error( "Must Be 18 Or Older" ); } console.log( "Registration Successful" );}
```

## Usage

```js
try { register(15);}catch(error){ console.log( error.message );}
```

### Output:

### Must Be 18 Or Older

## Real-Life Example

### Login System

### User Login↓Check Credentials↓Invalid Password?↓throw Error↓Display Message

## Error Handling with Async/Await

### Example:

```js
async function test(){ try{ await Promise.reject( "Failed" ); } catch(error){ console.log(error); }}
```

### Output:

### Failed

## Visual Diagram

### Promise Rejected↓catch Error↓Display Error↓Program Continues

## Internal Working

### Example:

```js
try { console.log(userName);}catch(error){ console.log(error);}
```

### Process:

Run try Block↓Error Occurs↓Create Error Object↓Jump To catch↓Handle Error↓Continue Program

## Common Beginner Mistakes

## Mistake 1

### Using try Without catch

### Wrong:

```js
try { console.log("Hello");}
```

### Must be followed by:

### catch

### or:

### finally

## Mistake 2

### Ignoring Errors

### Wrong:

```js
catch(error){}
```

Error disappears.

Difficult to debug.

## Mistake 3

### Throwing Generic Messages

### Weak:

```js
throw "Error";
```

### Better:

```js
throw new Error( "Invalid Email");
```

## Mistake 4

### Using Error Handling for Normal Logic

### Avoid:

### throw

for expected situations.

Use conditions when possible.

## Best Practices

✓ Use try...catch around risky code.

✓ Display meaningful error messages.

✓ Use Error objects.

✓ Use finally for cleanup.

✓ Log errors during development.

✓ Handle Promise rejections properly.

✓ Validate user input carefully.

## Mini Exercise

- What is an error?

- What does try do?

- What does catch do?

- What does throw do?

- What is finally used for?

## Challenge Exercise

### Predict the output:

```js
try { throw new Error( "Invalid Input" );}catch(error){ console.log( error.message );}
```

## Real-World Scenario

An e-commerce website processes payments.

Payment Request↓Payment Gateway Error↓Error Caught↓User Sees Message↓Application Continues

### Without error handling:

### Application Crashes

## Debugging Section

### Problem:

```js
console.log(userName);
```

### Error:

### ReferenceError

### Solution:

```js
try { console.log(userName);}catch(error){ console.log( "Variable Missing" );}
```

## Interview Preparation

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

## Chapter Summary

## Key Terms

## Revision Notes

- Errors are inevitable in software development.

- try...catch prevents application crashes.

- catch receives an Error object.

- throw allows custom error creation.

- finally performs cleanup tasks.

- Async/Await commonly uses try...catch.

- Good error handling improves user experience and application stability.

## Key Takeaways (recorded)

- Errors are problems that interrupt program execution.
- try contains risky code.
- catch handles errors.
- finally runs regardless of success or failure.
- throw creates custom errors.
- Error objects provide useful debugging information.
- Error handling improves application reliability.
- Modern applications rely heavily on proper error management.

