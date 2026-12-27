---
lesson_id: JAVASCRIPT-MASTERY-CH02-L05
title: "Default Parameters"
chapter_id: JAVASCRIPT-MASTERY-CH02
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 5
tags: "default-parameter,argument,parameter,optional-parameter,fallback-value,undefined,null,expression,function-parameter"
original_slug: "chapter-17-default-parameters"
---

**Summary.** Imagine you are ordering a pizza. The restaurant asks: Pizza Size? If you don't choose a size, they automatically select: Medium Size This default choice ensures the order can still be processed. JavaScript functions often face a similar situation. Sometimes…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand default parameters
- Understand why default parameters exist
- Create functions with default values
- Use multiple default parameters
- Use expressions as default values
- Understand real-world usage
- Avoid common beginner mistakes

---

# Default Parameters

## Chapter Introduction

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
function greet(name){ console.log(name);}greet();
```

Output:

undefined

This may not be desirable.

Modern JavaScript provides a solution called:

Default parameters allow functions to use predefined values when arguments are missing.

## Learning Objectives

## Why Default Parameters Exist

### Consider this function:

```js
function greet(name){ console.log(`Hello ${name}`);}greet();
```

### Output:

### Hello undefined

### This happens because:

### Parameter↓No Value Received↓undefined

Default parameters solve this issue.

## What Are Default Parameters?

Default parameters provide fallback values for function parameters.

### If the user does not provide an argument:

### Use Default Value

### If the user provides an argument:

### Use Provided Value

## Visual Diagram

### Function Call↓Argument Provided?↓Yes → Use ArgumentNo → Use Default Value

## Real-Life Analogy

Imagine a registration form.

### If the user does not select:

### Country

### The system automatically chooses:

### India

The program continues smoothly.

Default parameters work in the same way.

## Syntax

```js
function functionName(parameter = value){}
```

## First Example

```js
function greet(name = "Guest"){ console.log(`Hello ${name}`);}greet();
```

### Output:

### Hello Guest

## Line-by-Line Explanation

```js
function greet(name = "Guest")
```

Creates a parameter with a default value.

### If no value is supplied:

### name = "Guest"

```js
greet();
```

No argument provided.

### JavaScript uses:

### Guest

### Output:

### Hello Guest

## Example With Argument

```js
function greet(name = "Guest"){ console.log(`Hello ${name}`);}greet("Kamraan");
```

### Output:

### Hello Kamraan

## Visual Diagram

### Argument Exists↓Kamraan↓Use Kamraan

## Multiple Default Parameters

Functions can have multiple default values.

### Example:

```js
function createUser( name = "Guest", city = "Srinagar"){ console.log(name); console.log(city);}createUser();
```

### Output:

### GuestSrinagar

## Example With Partial Arguments

```js
createUser("Kamraan");
```

### Output:

### KamraanSrinagar

## Execution Flow

### name↓Kamraan Provided↓Use Kamraancity↓Missing↓Use Srinagar

## Example With All Arguments

```js
createUser( "Kamraan", "Delhi");
```

### Output:

### KamraanDelhi

## Default Parameters With Numbers

### Example:

```js
function multiply( number, multiplier = 2){ return number * multiplier;}console.log(multiply(10));
```

### Output:

### 20

### Because:

### multiplier↓Not Supplied↓2 Used

## Example

```js
console.log(multiply(10, 5));
```

### Output:

### 50

## Why This Is Useful

### Without default parameters:

```js
function multiply(number, multiplier){ if(multiplier === undefined){ multiplier = 2; } return number * multiplier;}
```

More code.

Harder to read.

### With default parameters:

```js
function multiply( number, multiplier = 2){ return number * multiplier;}
```

Much cleaner.

## Using Expressions as Defaults

Default values can be expressions.

### Example:

```js
function calculate( number, tax = number * 0.10){ return tax;}console.log(calculate(1000));
```

### Output:

### 100

## Visual Diagram

### number↓1000↓1000 × 10%↓100

## Using Functions as Defaults

### Example:

```js
function getDefaultCity(){ return "Srinagar";}
```

```js
function createUser( name, city = getDefaultCity()){ console.log(city);}createUser("Kamraan");
```

### Output:

### Srinagar

## Default Parameters and Undefined

### Important rule:

### Default parameters activate only when the value is:

### undefined

### Example:

```js
function greet(name = "Guest"){ console.log(name);}greet(undefined);
```

### Output:

### Guest

## Default Parameters and Null

### Example:

```js
greet(null);
```

### Output:

### null

### Why?

### Because:

### null≠undefined

### JavaScript sees:

### Value Was Provided

Therefore the default is not used.

## Visual Diagram

### undefined↓Default Activated

### null↓Default Not Activated

## Practical Example

### Online Shopping Cart

```js
function addItem( item, quantity = 1){ console.log(`${item} x ${quantity}`);}addItem("Laptop");
```

### Output:

### Laptop x 1

## Example

```js
addItem("Laptop", 3);
```

### Output:

### Laptop x 3

## Real-World Example

### User Registration

```js
function registerUser( username, role = "User"){ console.log(`${username} - ${role}`);}
```

```js
registerUser("Kamraan");
```

### Output:

### Kamraan - User

This pattern is used frequently in professional applications.

## Internal Working

### Example:

```js
function greet(name = "Guest"){ console.log(name);}greet();
```

### Process:

### Function Called↓Argument Present?↓No↓Use Default Value↓Display Guest

## Common Beginner Mistakes

## Mistake 1

### Confusing null and undefined

### Wrong assumption:

### null↓Uses Default

### Reality:

### null↓Does NOT Use Default

## Mistake 2

### Using Defaults Unnecessarily

Not every parameter requires a default value.

Use defaults only when they make sense.

## Mistake 3

### Expecting Defaults to Override Supplied Values

### Example:

```js
function greet(name = "Guest"){ console.log(name);}greet("Kamraan");
```

### Output:

### Kamraan

Default is ignored because a value was provided.

## Mistake 4

### Forgetting Parameter Order

### Example:

```js
function test(a = 10, b){}
```

Can create confusion.

Usually place required parameters first.

## Best Practices

✓ Use defaults for optional parameters.

✓ Keep default values meaningful.

✓ Place required parameters before optional ones.

✓ Use defaults to simplify code.

✓ Avoid unnecessary defaults.

✓ Use descriptive values.

## Mini Exercise

- What are default parameters?

- Why were default parameters introduced?

- When does a default value activate?

- Does null trigger a default value?

- Can expressions be used as defaults?

## Challenge Exercise

### Create a function:

### createStudent()

### Parameters:

### namecourse = "MSc IT"city = "Srinagar"

Display all information.

## Real-World Scenario

### A website registration system may automatically assign:

### Role = User

if the administrator does not specify a role.

Default parameters make such behavior easy to implement.

## Debugging Section

### Problem:

```js
function greet(name = "Guest"){ console.log(name);}greet(null);
```

### Output:

### null

### Reason:

### null↓Actual Value↓Default Not Used

### Solution:

```js
greet(undefined);
```

### Output:

### Guest

## Interview Preparation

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

## Chapter Summary

## Key Terms

## Revision Notes

- Default values prevent undefined results.

- Defaults activate only for undefined.

- null is treated as a supplied value.

- Multiple defaults are allowed.

- Expressions and functions can be defaults.

- Frequently used in modern JavaScript applications.

## MCQs

**Default parameters provide:**

- A. Arrays

- B. Loops

- C. Fallback Values

- D. Objects

- **Answer: C**

**Which value activates default parameters?**

- A. null

- B. false

- C. 0

- D. undefined

- **Answer: D**

**Can multiple parameters have default values?**

- A. No

- B. Yes

- C. Only Two

- D. Only One

- **Answer: B**

**Can expressions be used as defaults?**

- A. No

- B. Only Numbers

- C. Yes

- D. Only Strings

- **Answer: C**

**Which value does NOT activate defaults?**

- A. undefined

- B. null

- C. Missing Argument

- D. Omitted Argument

- **Answer: B**

## Coding Exercises

### Exercise 1

Create a function with one default parameter.

### Exercise 2

Create a function with two default parameters.

### Exercise 3

Use a numeric default value.

### Exercise 4

Use an expression as a default value.

## Challenge Problems

### Problem 1

Create a user registration function.

### Problem 2

Create a shopping cart item function with default quantity.

### Problem 3

Create a student profile function with default city and course.

## Solutions

### Exercise 1

```js
function greet(name = "Guest"){ console.log(name);}greet();
```

### Exercise 2

```js
function createUser( name = "Guest", city = "Srinagar"){ console.log(name); console.log(city);}
```

### Exercise 3

```js
function multiply( number, multiplier = 2){ return number * multiplier;}
```

### Exercise 4

```js
function calculate( amount, tax = amount * 0.10){ return tax;}
```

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

- Default parameters provide: (Answer: C)
- Which value activates default parameters? (Answer: D)
- Can multiple parameters have default values? (Answer: B)
- Can expressions be used as defaults? (Answer: C)
- Which value does NOT activate defaults? (Answer: B)

