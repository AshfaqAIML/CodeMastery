---
lesson_id: JAVASCRIPT-MASTERY-CH01-L12
title: "Template Literals"
chapter_id: JAVASCRIPT-MASTERY-CH01
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 12
tags: "template-literal,backticks,string-interpolation,dynamic-content,expression,multi-line-string,placeholder,concatenation"
original_slug: "chapter-12-template-literals"
---

**Summary.** In previous chapters, we learned how to work with strings. Example: Output: Hello Kamraan This works perfectly. However, when programs become larger, combining strings using: + can become difficult to read and maintain. Modern JavaScript introduced a better…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand template literals
- Understand string interpolation
- Create multi-line strings
- Insert dynamic values into strings
- Build readable string templates
- Understand real-world usage
- Avoid common beginner mistakes

---

# Template Literals

## Chapter Introduction

In previous chapters, we learned how to work with strings.

Example:

```js
let name = "Kamraan";console.log("Hello " + name);
```

Output:

Hello Kamraan

This works perfectly.

However, when programs become larger, combining strings using:

+

can become difficult to read and maintain.

Modern JavaScript introduced a better solution called:

Template literals make string creation easier, cleaner, and more powerful.

They are heavily used in modern JavaScript frameworks such as:

React

Next.js

Vue

Angular

Understanding template literals is an essential step toward professional JavaScript development.

## Learning Objectives

## Why Template Literals Exist

### Before template literals, developers wrote strings like this:

```js
let name = "Kamraan";let city = "Srinagar";console.log("My name is " + name + " and I live in " + city);
```

### Output:

### My name is Kamraan and I live in Srinagar

As the number of variables increases, readability decreases.

Template literals solve this problem.

## What Are Template Literals?

Template literals are a modern way of creating strings.

### Instead of using quotation marks:

### " "

### or

### ' '

### they use:

### ` `

### called:

### Backticks

## Syntax

### `Text Here`

## Example

```js
let message = `Hello JavaScript`;console.log(message);
```

### Output:

### Hello JavaScript

## Visual Diagram

### Traditional String"Hello"↓Template Literal`Hello`

## String Interpolation

### The most powerful feature of template literals is:

### String Interpolation

## What Is String Interpolation?

String interpolation means inserting variables directly inside a string.

### Syntax:

```js
${variable}
```

## Example

```js
let name = "Kamraan";console.log(`Hello ${name}`);
```

### Output:

### Hello Kamraan

## Line-by-Line Explanation

```js
let name = "Kamraan";
```

### Stores:

### Kamraan

### inside:

### name

```js
`Hello ${name}`
```

### JavaScript replaces:

```js
${name}
```

### with:

### Kamraan

## Visual Diagram

```js
TemplateHello ${name}↓Replace Variable↓Hello Kamraan
```

## Multiple Variables

### Example:

```js
let name = "Kamraan";let city = "Srinagar";console.log(`My name is ${name} and I live in ${city}`);
```

### Output:

### My name is Kamraan and I live in Srinagar

## Why Interpolation Is Better

### Old Method:

### "My name is " + name + " and I live in " + city

### Modern Method:

```js
`My name is ${name} and I live in ${city}`
```

Cleaner.

More readable.

Easier to maintain.

## Expressions Inside Template Literals

Template literals can evaluate expressions.

### Example:

```js
let a = 10;let b = 20;console.log(`Sum = ${a + b}`);
```

### Output:

### Sum = 30

## Visual Diagram

```js
${a + b}↓10 + 20↓30
```

## Practical Example

```js
let price = 500;let quantity = 3;console.log(`Total = ${price * quantity}`);
```

### Output:

### Total = 1500

## Multi-Line Strings

Before template literals, creating multi-line strings was difficult.

### Old Method:

```js
let message ="Hello\n" +"Welcome\n" +"JavaScript";
```

Difficult to read.

## Template Literal Solution

```js
let message = `HelloWelcomeJavaScript`;console.log(message);
```

### Output:

### HelloWelcomeJavaScript

## Visual Diagram

### Backticks↓Allow Multiple Lines↓Preserve Formatting

## Real-Life Example

### Website Welcome Message:

```js
let username = "Kamraan";let message = `Welcome ${username}Thank you for joining our platform.`;console.log(message);
```

### Output:

Welcome KamraanThank you for joining our platform.

## Dynamic Content

Modern websites constantly generate dynamic content.

### Example:

```js
let product = "Laptop";let price = 50000;console.log(`${product} costs ₹${price}`);
```

### Output:

### Laptop costs ₹50000

## E-Commerce Example

```js
let item = "Phone";let quantity = 2;let price = 25000;console.log(`Item: ${item}Quantity: ${quantity}Total: ₹${quantity * price}`);
```

### Output:

### Item: PhoneQuantity: 2Total: ₹50000

## Internal Working

### Example:

```js
let name = "Kamraan";`Hello ${name}`
```

### Process:

```js
Template Literal↓Find ${}↓Evaluate Expression↓Replace Value↓Create Final String
```

## Common Beginner Mistakes

## Mistake 1

### Using Quotes Instead of Backticks

### Wrong:

```js
"Hello ${name}"
```

### Output:

```js
Hello ${name}
```

### Correct:

```js
`Hello ${name}`
```

### Output:

### Hello Kamraan

## Mistake 2

### Forgetting Curly Braces

### Wrong:

### `Hello $name`

### Correct:

```js
`Hello ${name}`
```

## Mistake 3

### Using Template Literals Unnecessarily

Simple strings do not always require interpolation.

### Example:

### `Hello`

### can simply be:

### "Hello"

## Best Practices

✓ Use template literals for dynamic strings.

✓ Use interpolation instead of string concatenation.

✓ Use multi-line strings when formatting text.

✓ Keep templates readable.

✓ Prefer template literals in modern JavaScript.

## Mini Exercise

- What is a template literal?

- What character is used to create template literals?

- What is string interpolation?

- How do you insert variables?

- Why are template literals useful?

## Challenge Exercise

### Create variables:

### namecoursecollege

### Display:

### Student InformationName: ___Course: ___College: ___

using a template literal.

## Real-World Scenario

In React applications, developers frequently create dynamic UI content.

### Example:

```js
let username = "Kamraan";let greeting = `Welcome ${username}`;
```

The displayed content changes automatically depending on the user.

This is one reason template literals are heavily used in frontend development.

## Debugging Section

### Problem:

```js
let name = "Kamraan";console.log("Hello ${name}");
```

### Output:

```js
Hello ${name}
```

### Reason:

Quotes were used instead of backticks.

### Solution:

```js
console.log(`Hello ${name}`);
```

### Output:

### Hello Kamraan

## Interview Preparation

### Beginner Questions

- What is a template literal?

- What are backticks?

- What is string interpolation?

- Why are template literals better than concatenation?

- How do you insert variables into template literals?

- Can expressions be used inside template literals?

- How are multi-line strings created?

- Why are template literals important in modern JavaScript?

- How does React use template literals?

- What happens inside ${}?

## Chapter Summary

## Key Terms

## Revision Notes

- Use backticks instead of quotes.

- Insert variables using ${}.

- Expressions can be evaluated inside templates.

- Multi-line strings are supported.

- Template literals improve code readability.

- Widely used in React and modern JavaScript.

## MCQs

**Which symbol is used for template literals?**

- A. "

- B. '

- C. `

- D. #

- **Answer: C**

**What is used to insert variables?**

- A. ()

- B. {}

- C. []

- D. ${}

- **Answer: D**

**What is string interpolation?**

- A. Creating arrays

- B. Inserting variables into strings

- C. Creating objects

- D. Creating loops

- **Answer: B**

**Template literals support:**

- A. Multi-line strings

- B. Arrays

- C. Loops

- D. Classes

- **Answer: A**

**Which is correct?**

A.

**"Hello ${name}"**

B.

**`Hello ${name}`**

C.

**'Hello ${name}'**

D.

**Hello ${name}**

- **Answer: B**

## Coding Exercises

### Exercise 1

Create a template literal displaying your name.

### Exercise 2

Display two variables inside a string.

### Exercise 3

Create a multi-line string.

### Exercise 4

Display the result of a calculation using interpolation.

## Challenge Problems

### Problem 1

Create a student profile card using template literals.

### Problem 2

Create an invoice generator.

### Problem 3

Create a dynamic welcome message for website users.

## Solutions

### Exercise 1

```js
let name = "Kamraan";console.log(`Hello ${name}`);
```

### Exercise 2

```js
let city = "Srinagar";let country = "India";console.log(`${city}, ${country}`);
```

### Exercise 3

```js
let message = `HelloJavaScript`;console.log(message);
```

### Exercise 4

```js
let a = 10;let b = 20;console.log(`Sum = ${a + b}`);
```

## Key Takeaways (recorded)

- Template literals use backticks.
- They support string interpolation.
- Variables are inserted using ${}.
- Expressions can be evaluated inside templates.
- Multi-line strings become easy to create.
- Template literals improve readability.
- Modern JavaScript applications use them extensively.

## Self-Assessment (recorded)

- Which symbol is used for template literals? (Answer: C)
- What is used to insert variables? (Answer: D)
- What is string interpolation? (Answer: B)
- Template literals support: (Answer: A)
- Which is correct?
- "Hello ${name}"
- `Hello ${name}`
- 'Hello ${name}'
- Hello ${name} (Answer: B)

