---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01-L04
title: "OPERATORS AND EXPRESSIONS"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH01
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 4
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-4-operators-and-expressions"
---

**Summary.** Operators are symbols used to perform operations on values and variables. Expressions are combinations of values, variables, and operators that produce a result. Example: Explanation: 10 + 5 is an expression. + is an operator. Output: 15
**Prerequisites.** None recorded.

---

# OPERATORS AND EXPRESSIONS

## Introduction

Operators are symbols used to perform operations on values and variables.

Expressions are combinations of values, variables, and operators that produce a result.

Example:

```js
let result = 10 + 5;
```

Explanation:

10 + 5 is an expression. + is an operator.

Output:

15

## Types of Operators in JavaScript

- Arithmetic Operators

- Assignment Operators

- Comparison Operators

- Logical Operators

- Unary Operators

- Ternary Operator

## Arithmetic Operators

Used for mathematical calculations.

### Examples

```js
let a = 10;let b = 3;console.log(a + b); // 13console.log(a - b); // 7console.log(a * b); // 30console.log(a / b); // 3.33console.log(a % b); // 1console.log(a ** 2); // 100
```

## Assignment Operators

Used to assign values to variables.

### Example

```js
let x = 10;x += 5;console.log(x); // 15x *= 2;console.log(x); // 30
```

## Comparison Operators

Used to compare values. Returns true or false.

### Example

```js
console.log(5 == "5"); // trueconsole.log(5 === "5"); // falseconsole.log(10 > 5); // trueconsole.log(3 <= 2); // false
```

### Explanation:

== compares value only, while === compares value and type.

## Logical Operators

Used to combine conditions.

### Example

```js
let age = 20;console.log(age > 18 && age < 30); // trueconsole.log(age < 18 || age > 25); // falseconsole.log(!(age > 18)); // false
```

## Unary Operators

Operate on a single operand.

### Example

```js
let x = 5;x++;console.log(x); // 6x--;console.log(x); // 5
```

## Increment Types

### Post Increment

```js
let x = 5;console.log(x++); // 5console.log(x); // 6
```

### Pre Increment

```js
let x = 5;console.log(++x); // 6
```

## Ternary Operator

Short form of if-else.

### Syntax:

```js
condition ? value1 : value2;
```

### Example

```js
let age = 18;let result = (age >= 18) ? "Adult" : "Minor";console.log(result);
```

### Output:

### Adult

## Operator Precedence

Operators are executed based on priority.

### Example:

```js
let result = 10 + 5 * 2;console.log(result);
```

### Output:

### 20

### Explanation:

Multiplication happens before addition.

### Use brackets to control order:

```js
let result = (10 + 5) * 2;console.log(result);
```

### Output:

### 30

## Expressions in JavaScript

An expression is any valid combination that produces a value.

### Examples:

### + 10x * ytrue && false

## Real-World Example

```js
let price = 200;let discount = 10;let finalPrice = price - (price * discount / 100);console.log(finalPrice);
```

### Output:

### 180

## Common Mistakes

- Using == instead of ===

### May cause unexpected results

- Forgetting operator precedence

### Leads to wrong calculations

- Misusing increment operators

### Confusing pre and post increment

- Using assignment (=) instead of comparison (== or ===)

- Ignoring type conversion in expressions

## Interview Questions

- What is an operator?

- Difference between == and ===?

- What is operator precedence?

- What are logical operators?

- Explain ternary operator.

- Difference between pre and post increment?

## Practice Exercises

- Perform all arithmetic operations on two numbers

- Use assignment operators and update values

- Compare two numbers using different operators

- Write a program using logical operators

- Convert if-else into ternary operator

## Mini Practice Task

### Create a program:

- Take marks as input

- If marks >= 50 → "Pass"

- Else → "Fail"

- Use ternary operator

Now write Chapter 5: Control Flow in full detail following the same rules.

