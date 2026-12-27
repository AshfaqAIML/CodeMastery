---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L05
title: "CONTROL FLOW"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 5
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-5-control-flow"
---

**Summary.** Control flow determines how a program executes step by step. It allows decision-making and repetition of tasks based on conditions. Without control flow, a program runs line by line without any logic or flexibility. Main types: Conditional statements…
**Prerequisites.** None recorded.

---

# CONTROL FLOW

## Introduction

Control flow determines how a program executes step by step. It allows decision-making and repetition of tasks based on conditions.

Without control flow, a program runs line by line without any logic or flexibility.

Main types:

Conditional statements (decision making)

Loops (repetition)

## Conditional Statements

Conditional statements allow the program to make decisions.

## if Statement

Executes code only if condition is true.

### Syntax:

```js
if (condition) { // code}
```

### Example:

```js
let age = 20;if (age >= 18) { console.log("Eligible to vote");}
```

### Output:

### Eligible to vote

## if-else Statement

Executes one block if condition is true, otherwise another block.

```js
let age = 16;if (age >= 18) { console.log("Adult");} else { console.log("Minor");}
```

### Output:

### Minor

## else-if Ladder

Used when multiple conditions are checked.

```js
let marks = 75;if (marks >= 90) { console.log("A Grade");} else if (marks >= 60) { console.log("B Grade");} else if (marks >= 40) { console.log("C Grade");} else { console.log("Fail");}
```

### Output:

### B Grade

## Nested if

An if inside another if.

```js
let age = 25;let hasID = true;if (age >= 18) { if (hasID) { console.log("Allowed"); }}
```

### Output:

### Allowed

## switch Statement

Used when multiple conditions depend on a single value.

### Syntax:

```js
switch (value) { case x: // code break; default: // code}
```

### Example:

```js
let day = 2;switch (day) { case 1: console.log("Monday"); break; case 2: console.log("Tuesday"); break; case 3: console.log("Wednesday"); break; default: console.log("Invalid");}
```

### Output:

### Tuesday

## Important Notes on switch

- break stops execution

- Without break, all cases below will run

- default runs if no case matches

## Loops

Loops are used to repeat code multiple times.

## for Loop

Used when number of iterations is known.

### Syntax:

```js
for (initialization; condition; update) { // code}
```

### Example:

```js
for (let i = 1; i <= 5; i++) { console.log(i);}
```

### Output:

### 2 3 4 5

## while Loop

Runs while condition is true.

```js
let i = 1;while (i <= 5) { console.log(i); i++;}
```

### Output:

### 2 3 4 5

## do-while Loop

Runs at least once, even if condition is false.

```js
let i = 1;do { console.log(i); i++;} while (i <= 5);
```

### Output:

### 2 3 4 5

## break Statement

Stops loop immediately.

```js
for (let i = 1; i <= 5; i++) { if (i === 3) { break; } console.log(i);}
```

### Output:

### 2

## continue Statement

Skips current iteration.

```js
for (let i = 1; i <= 5; i++) { if (i === 3) { continue; } console.log(i);}
```

### Output:

### 2 4 5

## Real-World Example

### Example: Login Check

```js
let username = "admin";let password = "1234";if (username === "admin" && password === "1234") { console.log("Login successful");} else { console.log("Invalid credentials");}
```

### Output:

### Login successful

### Example: Sum of Numbers

```js
let sum = 0;for (let i = 1; i <= 5; i++) { sum += i;}console.log(sum);
```

### Output:

### 15

## Common Mistakes

- Using = instead of == or ===

### Leads to incorrect conditions

- Infinite loops

### Forgetting update condition

- Missing break in switch

### Causes unexpected outputs

- Wrong loop condition

### Loop may not run or run infinitely

- Confusing while and do-while

## Interview Questions

- What is control flow?

- Difference between if and switch?

- Difference between for and while loop?

- What is infinite loop?

- What is break and continue?

- When do you use do-while loop?

## Practice Exercises

- Check if a number is positive or negative

- Print numbers from 1 to 10 using loop

- Find sum of first 10 numbers

- Print even numbers between 1 to 20

- Create a simple calculator using switch

## Mini Practice Task

### Create a program:

- Take a number

- If number is divisible by 2 → "Even"

- Else → "Odd"

## Challenge Task

### Create a menu-driven program using switch:

- Add

- Subtract

- Multiply

- Exit

