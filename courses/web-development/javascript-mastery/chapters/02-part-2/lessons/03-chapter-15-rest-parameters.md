---
lesson_id: JAVASCRIPT-MASTERY-CH02-L03
title: "Rest Parameters"
chapter_id: JAVASCRIPT-MASTERY-CH02
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 3
tags: "javascript"
original_slug: "chapter-15-rest-parameters"
---

**Summary.** In the previous chapter, we learned about the Spread Operator (...). Now we will learn another feature that uses the same symbol: ... called: Many beginners get confused because: ... is used for both Spread and Rest. However, they serve different purposes.…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand rest parameters
- Understand why rest parameters exist
- Accept variable numbers of arguments
- Build flexible functions
- Use rest parameters with arrays
- Combine rest parameters with regular parameters
- Understand real-world usage
- Avoid common beginner mistakes

---

# Rest Parameters

## Chapter Introduction

In the previous chapter, we learned about the Spread Operator (...).

Now we will learn another feature that uses the same symbol:

...

called:

Many beginners get confused because:

...

is used for both Spread and Rest.

However, they serve different purposes.

Think of it like this:

Spread Operator↓Expands Values

Rest Parameters↓Collect Values

Spread takes values out.

Rest gathers values together.

Rest parameters are extremely useful when a function must handle an unknown number of arguments.

## Learning Objectives

## Why Rest Parameters Exist

Imagine you want to create a function that adds numbers.

### For two numbers:

```js
function add(a, b){ return a + b;}
```

Works perfectly.

### But what if you need:

### Numbers5 Numbers10 Numbers100 Numbers

The previous function becomes limited.

### Example:

```js
add(10, 20);
```

works.

### But:

```js
add(10, 20, 30, 40);
```

cannot properly handle all values.

Rest parameters solve this problem.

## What Are Rest Parameters?

Rest parameters collect multiple arguments into a single array.

### Visual Diagram:

### 10203040↓Rest Parameter↓[10,20,30,40]

## Real-Life Analogy

Imagine a basket.

### People keep adding fruits:

### AppleBananaMangoOrange

The basket collects everything.

Rest parameters behave similarly.

They collect multiple values into one container.

## Syntax

```js
function functionName(...values){}
```

## Understanding the Syntax

### Example:

```js
function collect(...numbers){}
```

```js
function
```

Creates a function.

### collect

Function name.

### ...numbers

Rest parameter.

Collects all arguments into an array.

## First Example

```js
function collect(...numbers){ console.log(numbers);}collect(10, 20, 30);
```

### Output:

### [10, 20, 30]

## Visual Diagram

### Function Call102030↓Rest Parameter↓[10,20,30]

## Line-by-Line Explanation

```js
function collect(...numbers){ console.log(numbers);}
```

Creates a function.

```js
collect(10, 20, 30);
```

Passes three values.

### JavaScript automatically creates:

### numbers = [10,20,30]

### Output:

### [10,20,30]

## Why Rest Parameters Are Useful

### Without rest parameters:

```js
function add(a,b,c,d,e){}
```

Limited.

### With rest parameters:

```js
function add(...numbers){}
```

Can handle any number of values.

## Example

```js
function add(...numbers){ let total = 0; for(let number of numbers){ total += number; } return total;}console.log(add(10,20,30));
```

### Output:

### 60

## Execution Flow

### 102030↓numbers Array↓Loop↓Calculate Total↓60

## Example With More Values

```js
console.log(add(10,20,30,40,50));
```

### Output:

### 150

Same function.

More flexibility.

## Rest Parameters Are Arrays

### Important fact:

Rest parameters create arrays.

### Example:

```js
function test(...values){ console.log(Array.isArray(values));}test(1,2,3);
```

### Output:

### true

## Why This Matters

Because array methods can be used.

### Example:

```js
function show(...names){ console.log(names.length);}show("Ali", "Kamraan", "Aisha");
```

### Output:

### 3

## Combining Regular Parameters and Rest Parameters

Functions can have normal parameters and rest parameters together.

### Example:

```js
function introduce(name, ...skills){ console.log(name); console.log(skills);}introduce("Kamraan", "HTML", "
```

