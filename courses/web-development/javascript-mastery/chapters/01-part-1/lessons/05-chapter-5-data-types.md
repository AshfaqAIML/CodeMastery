---
lesson_id: JAVASCRIPT-MASTERY-CH01-L05
title: "Data Types"
chapter_id: JAVASCRIPT-MASTERY-CH01
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 5
tags: "data-type,primitive-type,reference-type,string,number,boolean,undefined,null,symbol,bigint,typeof,type-conversion,type-coercion"
original_slug: "chapter-5-data-types"
---

**Summary.** Imagine you have several containers. One container stores water. Another stores sugar. Another stores rice. Although all of them are containers, the type of content inside them is different. Similarly, variables store data, but not all data is the same.…
**Prerequisites.** None recorded.
**Where this fits.** Imagine a bank application.

**Learning objectives.** By the end of this lesson you should be able to:
- Explain what a data type is
- Differentiate between primitive and reference types
- Work with strings
- Work with numbers
- Work with Boolean values
- Understand undefined and null
- Understand Symbol and BigInt
- Check data types using typeof
- Convert one type into another
- Avoid common beginner mistakes

---

# Data Types

## Chapter Introduction

Imagine you have several containers.

One container stores water.

Another stores sugar.

Another stores rice.

Although all of them are containers, the type of content inside them is different.

Similarly, variables store data, but not all data is the same.

Examples:

```js
let name = "Kamraan";let age = 24;let isStudent = true;
```

Here:

"Kamraan" is text.

24 is a number.

true is a Boolean value.

JavaScript needs to know what type of data it is working with because different types of data behave differently.

This is where Data Types become important.

In this chapter, you will learn:

What data types are

Why they matter

Primitive data types

Reference data types

Type checking

Type conversion

Type coercion

Common mistakes and best practices

## Learning Objectives

## Why This Topic Matters

Imagine a bank application.

The application stores:

Customer NameAccount BalanceAccount StatusAccount Number

These values are different.

For example:

```js
let customerName = "Ali";let balance = 25000;let isActive = true;
```

If JavaScript treated everything the same way, many operations would fail.

For example:

Adding two numbers:

+ 20

should produce:

30

But joining two strings:

"10" + "20"

produces:

1020

Therefore JavaScript must know the type of data it is handling.

## What Is a Data Type?

A data type defines the kind of value stored in memory.

### Visual Diagram:

### Variable↓Data Type↓Value

### Example:

```js
let age = 24;
```

### Here:

### Variable → ageData Type → NumberValue → 24

## Real-Life Analogy

Imagine a warehouse.

### Boxes have labels:

### FoodElectronicsClothing

The label tells workers what is inside.

### Similarly:

### StringNumberBoolean

tell JavaScript what kind of value is stored.

## Two Main Categories of Data Types

JavaScript data types are divided into two groups.

### Data Types│├── Primitive└── Reference

## Primitive Data Types

Primitive values are simple values.

JavaScript has seven primitive data types.

### StringNumberBooleanUndefinedNullSymbolBigInt

Let's study each one.

## String

A String represents text.

### Examples:

```js
let name = "Kamraan";let city = "Srinagar";let course = "JavaScript";
```

## Why Strings Exist

Programs often need to store text.

### Examples:

- Names

- Emails

- Addresses

- Messages

Strings make this possible.

## Creating Strings

### Using double quotes:

```js
let name = "Kamraan";
```

### Using single quotes:

```js
let name = 'Kamraan';
```

Both are valid.

## Output Example

```js
let city = "Srinagar";console.log(city);
```

### Output:

### Srinagar

## Internal Representation

### Memorycity → "Srinagar"

## Common String Mistake

### Wrong:

```js
let name = Kamraan;
```

### JavaScript thinks:

### Kamraan

is a variable.

### Correct:

```js
let name = "Kamraan";
```

## Number

A Number represents numeric values.

### Examples:

```js
let age = 24;let marks = 95;let price = 999.99;
```

## Number Types

### JavaScript uses one Number type for:

- Integers

- Decimals

### Examples:

### 101005.599.99

All are Numbers.

## Output Example

```js
let marks = 95;console.log(marks);
```

### Output:

### 95

## Number Operations

```js
let result = 10 + 5;console.log(result);
```

### Output:

### 15

## Boolean

### A Boolean represents:

### truefalse

Only these two values exist.

## Why Booleans Exist

Programs constantly make decisions.

### Examples:

### User Logged In?Payment Successful?Email Verified?Form Submitted?

### These questions have only two answers:

### YesNo

### or

### truefalse

## Example

```js
let isStudent = true;console.log(isStudent);
```

### Output:

### true

## Real-Life Analogy

Imagine a light switch.

### ONOFF

A Boolean works similarly.

### truefalse

## Undefined

### A variable that exists but has not received a value is:

### undefined

### Example:

```js
let name;console.log(name);
```

### Output:

### undefined

## Why Undefined Exists

### JavaScript needs a way to indicate:

### Variable existsBut no value assigned

## Visual Diagram

### Memoryname → undefined

## Null

### Null means:

### No value intentionally assigned

### Example:

```js
let user = null;
```

## Difference Between Undefined and Null

### Undefined:

### No value assigned yet

### Null:

### Value intentionally set to nothing

### Example:

```js
let user = null;
```

### Meaning:

There is currently no user.

## Symbol

Symbol is a unique value.

### Example:

```js
let id = Symbol();
```

Every Symbol is unique.

### Even:

### Symbol() === Symbol()

### returns:

### false

because each Symbol is different.

## Why Symbols Exist

### Used mainly for:

- Unique identifiers

- Advanced programming

As a beginner, simply know they exist.

## BigInt

JavaScript Numbers have limits.

Very large numbers can cause problems.

BigInt was introduced to handle extremely large integers.

### Example:

```js
let bigNumber = 123456789012345678901234567890n;
```

### Notice:

### n

at the end.

## Why BigInt Exists

### Useful when working with:

- Scientific calculations

- Financial systems

- Large identifiers

## Reference Types

Primitive values store actual data.

Reference types store references to data.

### Main reference types include:

### ObjectsArraysFunctions

We will study these in later chapters.

### For now remember:

### Primitive → Stores ValueReference → Stores Reference

## Visual Diagram

### Primitiveage → 24Referenceuser → Memory Address

## Checking Data Types

### JavaScript provides:

### typeof

## Example

```js
let name = "Kamraan";console.log(typeof name);
```

### Output:

### string

## More Examples

```js
let age = 24;console.log(typeof age);
```

### Output:

### number

```js
let isStudent = true;console.log(typeof isStudent);
```

### Output:

### boolean

## Type Conversion

Sometimes we need to convert one data type into another.

## String to Number

### Example:

```js
let age = "25";console.log(Number(age));
```

### Output:

### 25

Now it becomes a Number.

## Number to String

### Example:

```js
let age = 25;console.log(String(age));
```

### Output:

### "25"

## Why Type Conversion Matters

### Suppose a user enters:

### 25

through a form.

Most forms provide data as Strings.

If we want mathematical calculations, conversion is necessary.

## Type Coercion

JavaScript sometimes converts values automatically.

### This is called:

### Type Coercion

## Example

### "5" + 2

### Output:

### 52

### JavaScript converts:

### 2

### into:

### "2"

and joins the strings.

## Another Example

### "10" - 5

### Output:

### 5

### JavaScript converts:

### "10"

into a Number.

## Why Type Coercion Can Be Dangerous

Sometimes the result is unexpected.

### Example:

### "100" + 50

### Output:

### 10050

### Many beginners expect:

### 150

This causes bugs.

## Internal Working

### When JavaScript executes:

```js
let age = 24;
```

### Process:

### Variable Created↓Memory Allocated↓Number Stored↓Type Recorded

### Memory:

### age → Number → 24

## Practical Example

### Student Information

```js
let studentName = "Ali";let age = 20;let isEnrolled = true;console.log(studentName);console.log(age);console.log(isEnrolled);
```

### Output:

### Ali20true

## Common Beginner Mistakes

## Mistake 1

Forgetting quotes.

### Wrong:

```js
let city = Srinagar;
```

### Correct:

```js
let city = "Srinagar";
```

## Mistake 2

Confusing numbers and strings.

### "10" + 5

### Result:

### 105

### Not:

### 15

## Mistake 3

Confusing null and undefined.

### Remember:

### undefined → no value assignednull → intentionally empty

## Mistake 4

### Ignoring typeof

Always verify data types when debugging.

## Best Practices

✓ Use meaningful values.

✓ Check types using typeof.

✓ Convert values explicitly.

✓ Avoid relying on automatic coercion.

✓ Use strings for text.

✓ Use numbers for calculations.

✓ Use Booleans for decisions.

## Mini Exercise

- What is a data type?

- What is a String?

- What is a Number?

- What is a Boolean?

- What is the difference between undefined and null?

## Challenge Exercise

### Create variables for:

### NameAgeIs StudentCountry

### Use:

### typeof

to display each type.

## Real-World Scenario

### An online registration form stores:

```js
let fullName = "Ali Khan";let age = 22;let isVerified = true;
```

Different types of information require different data types.

Without proper data types, applications would not function correctly.

## Debugging Section

### Problem:

```js
let age = "20";console.log(age + 5);
```

### Output:

### 205

### Expected:

### 25

### Solution:

```js
let age = Number("20");console.log(age + 5);
```

### Output:

### 25

## Interview Preparation

### Beginner Questions

- What is a data type?

- What are primitive data types?

- What is a String?

- What is a Boolean?

- What is undefined?

- What is null?

- What is Symbol?

- What is BigInt?

- What is typeof?

- What is type coercion?

## Chapter Summary

## Key Terms

## Revision Notes

- Strings store text.

- Numbers store numeric values.

- Booleans store true or false.

- Undefined = no assigned value.

- Null = intentionally empty.

- typeof checks data types.

- Convert types explicitly when possible.

- Avoid relying on type coercion.

## MCQs

**Which data type stores text?**

- A. Number

- B. Boolean

- C. String

- D. Null

- **Answer: C**

**Which value represents "intentionally empty"?**

- A. undefined

- B. null

- C. false

- D. 0

- **Answer: B**

**What does typeof 10 return?**

- A. integer

- B. value

- C. number

- D. digit

- **Answer: C**

**Which Boolean values exist?**

- A. yes/no

- B. on/off

- C. true/false

- D. 1/0

- **Answer: C**

**What is type coercion?**

- A. Error handling

- B. Automatic type conversion

- C. Variable declaration

- D. Memory allocation

- **Answer: B**

## Coding Exercises

### Exercise 1

Create a String variable named name.

### Exercise 2

Create a Number variable named marks.

### Exercise 3

Create a Boolean variable named isPassed.

### Exercise 4

Use typeof on all three variables.

## Challenge Problems

### Problem 1

Create one variable for each primitive data type.

### Problem 2

Convert a String "50" into a Number.

### Problem 3

Explain the difference between Primitive and Reference data types.

## Solutions

### Exercise 1

```js
let name = "Kamraan";
```

### Exercise 2

```js
let marks = 95;
```

### Exercise 3

```js
let isPassed = true;
```

### Exercise 4

```js
console.log(typeof name);console.log(typeof marks);console.log(typeof isPassed);
```

## Key Takeaways (recorded)

- Data types define the kind of value stored in memory.
- JavaScript has Primitive and Reference data types.
- Primitive types include String, Number, Boolean, Undefined, Null, Symbol, and BigInt.
- Strings store text.
- Numbers store numeric values.
- Booleans store true or false.
- Undefined means no value assigned.
- Null means intentionally empty.
- typeof checks data types.
- Type conversion changes one type into another.

## Self-Assessment (recorded)

- Which data type stores text? (Answer: C)
- Which value represents "intentionally empty"? (Answer: B)
- What does typeof 10 return? (Answer: C)
- Which Boolean values exist? (Answer: C)
- What is type coercion? (Answer: B)

