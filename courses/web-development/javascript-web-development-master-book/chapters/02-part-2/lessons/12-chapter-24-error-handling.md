---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02-L12
title: "ERROR HANDLING"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH02
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 12
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-24-error-handling"
---

**Summary.** Error handling is the process of detecting, managing, and responding to errors in a program. Proper error handling prevents applications from crashing and helps developers debug issues effectively. JavaScript provides built-in mechanisms to handle errors…
**Prerequisites.** None recorded.

---

# ERROR HANDLING

## Introduction

Error handling is the process of detecting, managing, and responding to errors in a program. Proper error handling prevents applications from crashing and helps developers debug issues effectively.

JavaScript provides built-in mechanisms to handle errors safely.

## Types of Errors in JavaScript

- Syntax Errors

- Runtime Errors

- Logical Errors

## Syntax Errors

Errors in code structure.

```js
console.log("Hello"
```

### Explanation:

Missing closing parenthesis causes error.

## Runtime Errors

Errors during execution.

```js
let x = y + 5;
```

### Explanation:

Variable y is not defined.

## Logical Errors

Code runs but produces incorrect output.

```js
let sum = 10 + "5";console.log(sum);
```

### Output:

### "105" instead of 15

## try...catch Statement

Used to handle runtime errors.

```js
try { let result = x + 5;} catch (error) { console.log("Error occurred");}
```

## Example with Error Message

```js
try { let result = x + 5;} catch (error) { console.log(error.message);}
```

## finally Block

Executes regardless of error.

```js
try { console.log("Try block");} catch (error) { console.log("Catch block");} finally { console.log("Finally block");}
```

### Output:

### Try block

### Finally block

## Throwing Custom Errors

```js
function checkAge(age) { if (age < 18) { throw new Error("Not allowed"); } return "Access granted";}try { console.log(checkAge(15));} catch (error) { console.log(error.message);}
```

## Error Object

Provides details about error.

### Properties:

- name

- message

- stack

```js
try { let x = y;} catch (error) { console.log(error.name); console.log(error.message);}
```

## Handling Errors in Async Code

```js
async function fetchData() { try { let response = await fetch("wrong-url"); let data = await response.json(); console.log(data); } catch (error) { console.log("Error:", error.message); }}
```

## Common Error Types

- ReferenceError

- TypeError

- SyntaxError

### Example:

```js
let x = null;console.log(x.toUpperCase());
```

### Output:

### TypeError

## Debugging Techniques

### Using console

```js
console.log("Debugging");
```

### Using Breakpoints

- Open DevTools

- Go to Sources

- Add breakpoint

### Using try-catch for debugging

## Real-World Example

```js
function withdraw(balance, amount) { if (amount > balance) { throw new Error("Insufficient balance"); } return balance - amount;}try { let result = withdraw(1000, 1500); console.log(result);} catch (error) { console.log(error.message);}
```

### Output:

### Insufficient balance

## Best Practices

- Always handle possible errors

- Use meaningful error messages

- Avoid silent failures

- Use try-catch for risky code

- Log errors for debugging

## Common Mistakes

- Ignoring errors

- Using try-catch for normal flow

- Not throwing meaningful errors

- Forgetting finally block when needed

- Not handling async errors

## Interview Questions

- What is error handling?

- Types of errors in JavaScript?

- What is try-catch?

- What is finally block?

- How to throw custom error?

- How to handle async errors?

## Practice Exercises

- Write try-catch example

- Throw custom error

- Handle runtime error

- Print error message

- Handle async error

## Mini Practice Task

### Create function:

- Check if number is negative

- Throw error if true

## Challenge Task

### Create banking system:

- Deposit

- Withdraw

- Handle insufficient balance using errors

