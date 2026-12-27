---
lesson_id: JAVASCRIPT-MASTERY-CH03-L06
title: "Hoisting"
chapter_id: JAVASCRIPT-MASTERY-CH03
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "variable-hoisting,function-hoisting,creation-phase,execution-phase,temporal-dead-zone-tdz,function-declaration,function-expression,initialization,memory-allocation"
original_slug: "chapter-30-hoisting"
---

**Summary.** Have you ever seen code like this? Many beginners expect an error because: name is used before it is declared. But surprisingly, JavaScript outputs: undefined Why does this happen? The answer is: Hoisting is one of the most misunderstood concepts in…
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

# Hoisting

## Chapter Introduction

Have you ever seen code like this?

```js
console.log(name);var name = "Kamraan";
```

Many beginners expect an error because:

name is used before it is declared.

But surprisingly, JavaScript outputs:

undefined

Why does this happen?

The answer is:

Hoisting is one of the most misunderstood concepts in JavaScript.

To understand hoisting properly, we must connect it with what we learned in previous chapters:

Execution ContextCreation PhaseMemory Allocation

Hoisting happens because JavaScript prepares variables and functions during the Creation Phase before executing code.

## Learning Objectives

## Why Hoisting Exists

### Remember the Creation Phase?

Before executing code, JavaScript scans the entire program.

### During this phase:

### Variables Are RegisteredFunctions Are RegisteredMemory Is Allocated

This preparation creates the behavior known as hoisting.

## What Is Hoisting?

### Simple definition:

Hoisting=JavaScript's behavior of moving declarations to memory before code execution.

### Important:

### Declarations Are HoistedAssignments Are Not

## Visual Diagram

### Creation Phase↓Variables Stored↓Functions Stored↓Execution Phase↓Code Runs

## Real-Life Analogy

Imagine a classroom.

### Before class starts:

### Student Names Registered↓Seats Assigned↓Class Begins

### Similarly:

### Variables Registered↓Functions Registered↓Execution Begins

## Variable Hoisting with var

### Consider:

```js
console.log(name);var name = "Kamraan";
```

## What Many Beginners Expect

### ReferenceError

## Actual Output

### undefined

## Why?

### During Creation Phase:

### name↓undefined

stored in memory.

## Visual Diagram

### Creation Phasename → undefined

### Execution Phase:

```js
console.log(name);
```

### Output:

### undefined

because assignment has not happened yet.

### Then:

```js
var name = "Kamraan";
```

### updates:

### name → Kamraan

## Internal Representation

### JavaScript behaves roughly like:

```js
var name;console.log(name);name = "Kamraan";
```

### Important:

### This Is A Conceptual ExplanationJavaScript Does Not Literally Rewrite Your Code

## Another Example

```js
console.log(age);var age = 24;
```

### Output:

### undefined

## Creation Phase

### age → undefined

## Execution Phase

### Display undefined↓Assign 24

## Visual Flow

```js
Creation Phase↓age = undefined↓Execution Phase↓console.log(age)↓undefined↓age = 24
```

## Variable Hoisting with let

### Now consider:

```js
console.log(city);let city = "Srinagar";
```

## Output

### ReferenceError

## Why?

### Unlike var:

```js
let Is HoistedBUTCannot Be Accessed Before Initialization
```

### This behavior is related to the:

### Temporal Dead Zone

## Variable Hoisting with const

### Example:

```js
console.log(country);const country = "India";
```

### Output:

### ReferenceError

## Why?

### Same reason:

```js
const Is HoistedBUTCannot Be Used Before Initialization
```

## Comparing var, let, and const

### Example:

```js
console.log(a);var a = 10;
```

### Output:

### undefined

### Example:

```js
console.log(b);let b = 10;
```

### Output:

### ReferenceError

### Example:

```js
console.log(c);const c = 10;
```

### Output:

### ReferenceError

## Visual Comparison

```js
var↓Hoisted↓undefined
```

```js
let↓Hoisted↓Temporal Dead Zone
```

```js
const↓Hoisted↓Temporal Dead Zone
```

## Function Hoisting

Functions behave differently.

## Example

```js
greet();function greet() { console.log("Hello");}
```

### Output:

### Hello

## Why Does This Work?

### During Creation Phase:

### Entire Function Stored In Memory

### Memory:

### greet↓Complete Function Definition

## Visual Diagram

Creation Phase↓Store Entire Function↓Execution Phase↓Function Can Be Called Anywhere

## Function Hoisting Example

```js
sayHi();function sayHi(){ console.log("Hi");}
```

### Output:

### Hi

No error occurs.

## Why Function Hoisting Is Useful

Functions can be organized anywhere in the file.

### Example:

```js
startApplication();function startApplication(){ console.log("App Started");}
```

This works because of function hoisting.

## Function Expressions and Hoisting

### Consider:

```js
greet();var greet = function(){ console.log("Hello");};
```

## Output

### TypeError

## Why?

### Creation Phase:

### greet → undefined

### Execution Phase:

```js
greet();
```

### becomes:

```js
undefined();
```

### which causes:

### TypeError:greet is not a function

## Visual Diagram

### Creation Phasegreet → undefined

### Execution Phasegreet()↓undefined()↓Error

## Arrow Functions and Hoisting

### Example:

```js
show();const show = () => { console.log("Hello");};
```

## Output

### ReferenceError

## Why?

### Arrow functions assigned to:

### letconst

follow TDZ rules.

## Temporal Dead Zone (TDZ)

One of the most important interview topics.

## What Is TDZ?

### Temporal Dead Zone is the period between:

### Variable CreationandVariable Initialization

during which the variable cannot be accessed.

## Visual Diagram

Program Starts↓Variable Created↓Temporal Dead Zone↓Initialization↓Variable Usable

## Example

```js
console.log(name);let name = "Kamraan";
```

## Timeline

```js
Program Starts↓name Created↓TDZ↓console.log(name)↓Error↓name = "Kamraan"
```

## Another Example

```js
{ console.log(score); let score = 100;}
```

### Output:

### ReferenceError

because score is inside TDZ.

## Why TDZ Exists

TDZ helps developers avoid bugs.

### Without TDZ:

### Variables Could Accidentally Be UsedBefore Initialization

TDZ makes such mistakes obvious.

## Hoisting and Execution Context

### Remember Creation Phase?

### During Creation Phase:

### Variables RegisteredFunctions RegisteredMemory Allocated

This is exactly where hoisting occurs.

## Visual Connection

### Execution Context↓Creation Phase↓Hoisting Happens↓Execution Phase↓Code Runs

## Practical Example

```js
console.log(price);var price = 500;
```

### Creation Phase:

### price → undefined

### Execution Phase:

### Display undefined↓price = 500

### Output:

### undefined

## Real-World Example

Imagine an online store application.

```js
initializeStore();function initializeStore(){ console.log("Store Ready");}
```

### Because of function hoisting:

### Store Ready

appears successfully.

## Internal Working

### Example:

```js
console.log(user);var user = "Kamraan";
```

### Process:

```js
Create Global Context↓Creation Phase↓user = undefined↓Execution Phase↓console.log(user)↓undefined↓user = "Kamraan"
```

## Common Beginner Mistakes

## Mistake 1

### Thinking Variables Move Physically

### Wrong belief:

### JavaScript Moves Code Upward

### Reality:

### Memory Is Prepared During Creation Phase

## Mistake 2

### Assuming let Behaves Like var

### Wrong:

```js
console.log(name);let name = "Kamraan";
```

### Produces:

### ReferenceError

## Mistake 3

### Calling Function Expressions Early

### Wrong:

```js
greet();var greet = function(){};
```

### Produces:

### TypeError

## Mistake 4

### Ignoring TDZ

### Many beginners forget:

### letconst

cannot be used before initialization.

## Best Practices

✓ Declare variables before use.

✓ Prefer let and const over var.

✓ Understand TDZ behavior.

✓ Use function declarations when hoisting is beneficial.

✓ Avoid relying on hoisting intentionally.

✓ Write clear, predictable code.

## Mini Exercise

- What is hoisting?

- Why does hoisting occur?

- What is variable hoisting?

- What is function hoisting?

- What is TDZ?

## Challenge Exercise

### Predict outputs:

### Example 1

```js
console.log(a);var a = 10;
```

### Example 2

```js
console.log(b);let b = 20;
```

### Example 3

```js
greet();function greet(){ console.log("Hello");}
```

## Real-World Scenario

Large applications contain hundreds of functions.

### Understanding hoisting helps developers:

Debug FasterUnderstand Execution OrderAvoid Initialization BugsWrite Reliable Code

## Debugging Section

### Problem:

```js
show();const show = () => { console.log("Hello");};
```

### Error:

### ReferenceError

### Reason:

### show Is In TDZ

### Solution:

```js
const show = () => { console.log("Hello");};show();
```

## Interview Preparation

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

## Chapter Summary

## Key Terms

## Revision Notes

- Hoisting happens before execution.

- JavaScript prepares variables and functions during Creation Phase.

- var → undefined before assignment.

- let and const → TDZ before initialization.

- Function declarations are fully available before their definition.

- Function expressions behave differently.

- TDZ prevents accidental early access to variables.

## Key Takeaways (recorded)

- Hoisting occurs during the Creation Phase of an Execution Context.
- Variable declarations are hoisted.
- Assignments are not hoisted.
- var variables are initialized with undefined.
- let and const variables enter the Temporal Dead Zone.
- Function declarations are fully hoisted.
- Function expressions are not fully hoisted.
- Understanding hoisting helps explain many JavaScript behaviors.

