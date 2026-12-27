---
lesson_id: JAVASCRIPT-MASTERY-CH01-L08
title: "Conditional Statements"
chapter_id: JAVASCRIPT-MASTERY-CH01
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 8
tags: "conditional-statement,if,else,else-if,nested-condition,switch,case,break,default,truthy,falsy"
original_slug: "chapter-8-conditional-statements"
---

**Summary.** Imagine you are standing at a traffic signal. You follow different actions depending on the color of the light. Green Light → GoYellow Light → Slow DownRed Light → Stop You make decisions based on conditions. Computers also need to make decisions. For…
**Prerequisites.** None recorded.
**Where this fits.** Imagine a login system.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand conditional statements
- Use the if statement
- Use if-else statements
- Use else-if ladders
- Use nested conditions
- Use switch statements
- Understand truthy and falsy values
- Build decision-making programs
- Avoid common beginner mistakes

---

# Conditional Statements

## Chapter Introduction

Imagine you are standing at a traffic signal.

You follow different actions depending on the color of the light.

Green Light → GoYellow Light → Slow DownRed Light → Stop

You make decisions based on conditions.

Computers also need to make decisions.

For example:

If the password is correct, allow login.

If the user is 18 or older, allow registration.

If the product is in stock, allow purchase.

If the score is above 50, mark the student as passed.

Without decision-making, programs would execute every instruction regardless of the situation.

Conditional statements allow JavaScript to make decisions.

They are one of the most important concepts in programming.

## Learning Objectives

## Why This Topic Matters

Imagine a login system.

The system must decide:

Password Correct?↓Yes → LoginNo → Reject Access

Or an online store:

Product Available?↓Yes → Buy ProductNo → Show Out of Stock

These decisions are made using conditional statements.

Almost every application in the world uses conditions.

## What Is a Conditional Statement?

A conditional statement allows a program to execute code only when a certain condition is true.

### Visual Diagram:

### Condition↓True ?↓Execute Code↓Otherwise Skip

## Real-Life Analogy

Imagine an ATM.

### Correct PIN?↓Yes → ContinueNo → Reject Access

The ATM makes a decision based on a condition.

JavaScript works similarly.

## The if Statement

### The simplest conditional statement is:

### if

### Syntax:

```js
if (condition) { // code}
```

### Meaning:

### If condition is true↓Execute Code

## First Example

```js
let age = 20;if (age >= 18) { console.log("You are an adult");}
```

### Output:

### You are an adult

## Line-by-Line Explanation

```js
let age = 20;
```

### Stores:

### 20

### inside:

### age

### if (age >= 18)

### Checks:

### >= 18

### Result:

### true

### Since the condition is true:

```js
console.log("You are an adult");
```

executes.

## Visual Diagram

### age = 20↓20 >= 18↓true↓Display Message

## When Condition Is False

### Example:

```js
let age = 15;if (age >= 18) { console.log("You are an adult");}
```

### Output:

### No Output

### Because:

### >= 18↓false

The code inside the block does not execute.

## Understanding Code Blocks

### Everything inside:

```js
{}
```

belongs to the condition.

### Example:

```js
if (true) { console.log("Line 1"); console.log("Line 2");}
```

### Output:

### Line 1Line 2

## The if-else Statement

Sometimes we want two possible outcomes.

### Example:

### AdultorMinor

### For this, JavaScript provides:

### else

## Syntax

```js
if (condition) {}else {}
```

## Example

```js
let age = 16;if (age >= 18) { console.log("Adult");}else { console.log("Minor");}
```

### Output:

### Minor

## Execution Flow

### age = 16↓16 >= 18↓false↓else Block Executes↓Minor

## Another Example

```js
let password = "12345";if (password === "12345") { console.log("Login Successful");}else { console.log("Wrong Password");}
```

### Output:

### Login Successful

## Why else Is Useful

### Without else:

```js
if (condition) { // code}
```

Only one outcome exists.

### With else:

```js
if (condition) { // code}else { // alternative code}
```

Now the program can handle both situations.

## The else-if Statement

Sometimes we need more than two possibilities.

### Example:

### Student grades:

### 90+ → A80+ → B70+ → CBelow 70 → D

### For this, we use:

### else if

## Syntax

```js
if (condition1) {}else if (condition2) {}else {}
```

## Example

```js
let marks = 85;if (marks >= 90) { console.log("Grade A");}else if (marks >= 80) { console.log("Grade B");}else if (marks >= 70) { console.log("Grade C");}else { console.log("Grade D");}
```

### Output:

### Grade B

## Execution Flow

### marks = 85↓85 >= 90 ?↓No↓85 >= 80 ?↓Yes↓Grade B

The remaining conditions are skipped.

## Important Rule

JavaScript stops checking once it finds a true condition.

### Example:

```js
let marks = 95;
```

### First condition:

### marks >= 90

### Result:

### true

### JavaScript executes:

### Grade A

and ignores the rest.

## Nested Conditions

A condition can exist inside another condition.

This is called nesting.

## Example

```js
let age = 20;let hasID = true;if (age >= 18) { if (hasID) { console.log("Entry Allowed"); }}
```

### Output:

### Entry Allowed

## Visual Diagram

### Age Check↓Passed↓ID Check↓Passed↓Entry Allowed

## Real-Life Example

### Movie Theater:

### Age ≥ 18 ?↓Yes↓Ticket Available ?↓Yes↓Allow Entry

Multiple conditions are checked one after another.

## The switch Statement

Sometimes we compare one value against many options.

### Example:

### MondayTuesdayWednesdayThursdayFriday

Using many else-if statements can become messy.

### JavaScript provides:

### switch

## Syntax

```js
switch (value) { case option1: code; break; case option2: code; break; default: code;}
```

## Example

```js
let day = "Monday";switch (day) { case "Monday": console.log("Start of Week"); break; case "Friday": console.log("Weekend Coming"); break; default: console.log("Regular Day");}
```

### Output:

### Start of Week

## Understanding break

The break statement stops execution.

### Without break:

```js
switch (day) { case "Monday": console.log("Monday"); case "Friday": console.log("Friday");}
```

### Output:

### MondayFriday

This is usually not desired.

### Therefore:

```js
break;
```

is important.

## Understanding default

The default block executes when no case matches.

### Example:

```js
let day = "Sunday";
```

### Output:

### Regular Day

### Because:

### No Matching Case Found

## Truthy and Falsy Values

Not all conditions use true or false directly.

### Example:

```js
if ("Hello") { console.log("Executed");}
```

### Output:

### Executed

### Because:

### "Hello"

is truthy.

## What Is Truthy?

### A value treated as:

### true

inside conditions.

### Examples:

```js
"Hello"100-5[]{}true
```

## What Is Falsy?

### A value treated as:

### false

inside conditions.

### Examples:

### false0""nullundefinedNaN

## Example

```js
if (0) { console.log("Hello");}
```

### Output:

### No Output

### Because:

### 0

is falsy.

## Example

```js
if ("JavaScript") { console.log("Learning");}
```

### Output:

### Learning

### Because:

### "JavaScript"

is truthy.

## Practical Example

### Login Validation

```js
let username = "Kamraan";if (username) { console.log("Username Entered");}else { console.log("Username Missing");}
```

### Output:

### Username Entered

## Internal Working

### Example:

```js
if (age >= 18) { console.log("Adult");}
```

### Process:

### Evaluate Condition↓true ?↓Execute Block↓Continue Program

## Common Beginner Mistakes

## Mistake 1

### Using = instead of ===

### Wrong:

### if (age = 18)

### Correct:

### if (age === 18)

## Mistake 2

### Forgetting Braces

### Wrong:

```js
if (age >= 18)console.log("Adult");console.log("Allowed");
```

Only the first statement belongs to the if block.

## Mistake 3

### Incorrect Condition Order

### Wrong:

```js
let marks = 95;if (marks >= 70)
```

This may prevent later conditions from running correctly.

Always check higher values first.

## Mistake 4

### Forgetting break in switch

This can cause unexpected outputs.

## Best Practices

✓ Use meaningful conditions.

✓ Prefer === over ==.

✓ Keep nesting minimal.

✓ Use switch when checking one value against many options.

✓ Use proper indentation.

✓ Place more specific conditions first.

## Mini Exercise

- What is a conditional statement?

- What is the purpose of if?

- What is else used for?

- What is else-if?

- What does switch do?

## Challenge Exercise

### Create a program that:

- Takes marks from the user.

- Displays:

### 90+ → A80+ → B70+ → CBelow 70 → D

using conditional statements.

## Real-World Scenario

### Online Shopping Website:

```js
let stock = 10;if (stock > 0) { console.log("Product Available");}else { console.log("Out of Stock");}
```

Conditional statements help websites make decisions automatically.

## Debugging Section

### Problem:

```js
let age = 18;if(age = 18){ console.log("Adult");}
```

### Issue:

### =

assigns a value.

It does not compare values.

### Correct:

```js
if(age === 18){ console.log("Adult");}
```

## Interview Preparation

### Beginner Questions

- What is a conditional statement?

- What is the difference between if and if-else?

- What is else-if?

- What is a nested condition?

- What is switch?

- Why is break important?

- What is default?

- What are truthy values?

- What are falsy values?

- Why is === preferred over ==?

## Chapter Summary

## Key Terms

## Revision Notes

- Use if for single conditions.

- Use if-else for two outcomes.

- Use else-if for multiple outcomes.

- Use switch for many comparisons.

- Truthy values behave as true.

- Falsy values behave as false.

- Prefer === over ==.

## MCQs

**Which statement handles alternative execution?**

- A. if

- B. switch

- C. else

- D. break

- **Answer: C**

**Which keyword is used for multiple conditions?**

- A. break

- B. else if

- C. default

- D. case

- **Answer: B**

**Which statement is used for many value comparisons?**

- A. while

- B. if

- C. switch

- D. for

- **Answer: C**

**Which value is falsy?**

- A. "Hello"

- B. 100

- C. true

- D. 0

- **Answer: D**

**What does break do?**

- A. Starts execution

- B. Stops execution of a switch case

- C. Creates loops

- D. Creates variables

- **Answer: B**

## Coding Exercises

### Exercise 1

Check whether a number is positive.

### Exercise 2

Check whether a user is eligible to vote.

### Exercise 3

Create a simple login validation program.

### Exercise 4

Use switch to display the name of a day.

## Challenge Problems

### Problem 1

Build a grading system using else-if.

### Problem 2

Create a movie ticket eligibility checker.

### Problem 3

Create a menu-driven program using switch.

## Solutions

### Exercise 1

```js
let number = 10;if (number > 0) { console.log("Positive");}
```

### Exercise 2

```js
let age = 20;if (age >= 18) { console.log("Eligible to Vote");}else { console.log("Not Eligible");}
```

### Exercise 3

```js
let password = "12345";if (password === "12345") { console.log("Login Successful");}else { console.log("Wrong Password");}
```

### Exercise 4

```js
let day = "Monday";switch(day) { case "Monday": console.log("Start of Week"); break; default: console.log("Another Day");}
```

## Key Takeaways (recorded)

- Conditional statements allow programs to make decisions.
- if executes code when a condition is true.
- else handles alternative outcomes.
- else-if handles multiple conditions.
- Nested conditions place one condition inside another.
- switch simplifies multiple comparisons.
- break prevents unwanted execution.
- default executes when no case matches.
- Truthy values act like true.
- Falsy values act like false.

## Self-Assessment (recorded)

- Which statement handles alternative execution? (Answer: C)
- Which keyword is used for multiple conditions? (Answer: B)
- Which statement is used for many value comparisons? (Answer: C)
- Which value is falsy? (Answer: D)
- What does break do? (Answer: B)

