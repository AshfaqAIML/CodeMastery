---
lesson_id: JAVASCRIPT-MASTERY-CH01-L11
title: "Objects"
chapter_id: JAVASCRIPT-MASTERY-CH01
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 11
tags: "object,property,method,key,value,dot-notation,bracket-notation,nested-object,object-manipulation,reference-type"
original_slug: "chapter-11-objects"
---

**Summary.** In the previous chapter, we learned that arrays help store multiple values. Example: Arrays are excellent when values belong to the same category. But what if we want to store information about a student? A student has: NameAgeCityCourseMarks Using an array:…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand what objects are
- Create objects
- Access properties
- Use object methods
- Work with nested objects
- Add properties
- Update properties
- Delete properties
- Understand real-world object usage
- Avoid common beginner mistakes

---

# Objects

## Chapter Introduction

In the previous chapter, we learned that arrays help store multiple values.

Example:

```js
let fruits = ["Apple", "Banana", "Mango"];
```

Arrays are excellent when values belong to the same category.

But what if we want to store information about a student?

A student has:

NameAgeCityCourseMarks

Using an array:

```js
let student = ["Kamraan", 24, "Srinagar", "MSc IT", 85];
```

This works, but it is difficult to understand.

Questions arise:

What is Index 0?What is Index 1?What is Index 2?

Someone reading the code must remember every position.

JavaScript provides a better solution:

Object

Objects allow us to store data using meaningful names.

Objects are one of the most important concepts in JavaScript and modern web development.

Almost everything in JavaScript revolves around objects.

## Learning Objectives

## Why Objects Exist

Imagine a student record.

### Without objects:

```js
let studentName = "Kamraan";let studentAge = 24;let studentCity = "Srinagar";let studentCourse = "MSc IT";
```

Many variables are required.

### As applications grow:

### Hundreds of Variables↓Messy Code↓Difficult Maintenance

Objects solve this problem.

## What Is an Object?

An object is a collection of related data stored as key-value pairs.

### Visual Diagram:

### Student ObjectName → KamraanAge → 24City → Srinagar

### Each piece of data has:

### Key↓Value

## Real-Life Analogy

Imagine an identity card.

### Name : KamraanAge : 24City : SrinagarCourse : MSc IT

### The labels:

### NameAgeCityCourse

are like keys.

The information beside them is like values.

Objects work exactly this way.

## Creating Objects

### Objects use:

```js
{}
```

called curly braces.

## Syntax

```js
let objectName = {};
```

## Example

```js
let student = { name: "Kamraan", age: 24, city: "Srinagar"};
```

## Understanding the Structure

### name: "Kamraan"

### Key:

### name

### Value:

### Kamraan

### age: 24

### Key:

### age

### Value:

### 24

## Visual Diagram

### student├── name → Kamraan├── age → 24└── city → Srinagar

## Output Example

```js
let student = { name: "Kamraan", age: 24, city: "Srinagar"};console.log(student);
```

### Output:

```js
{ name: "Kamraan", age: 24, city: "Srinagar"}
```

## Why Objects Are Better Than Arrays

### Array:

```js
let student = ["Kamraan", 24, "Srinagar"];
```

### Question:

### What is Index 1?

Not obvious.

### Object:

```js
let student = { name: "Kamraan", age: 24, city: "Srinagar"};
```

Much clearer.

## Accessing Properties

To access data inside objects, JavaScript provides two methods.

## Dot Notation

Most common approach.

### Syntax:

### objectName.propertyName

## Example

```js
let student = { name: "Kamraan", age: 24};console.log(student.name);
```

### Output:

### Kamraan

## Example

```js
console.log(student.age);
```

### Output:

### 24

## Visual Diagram

### student↓name↓Kamraan

## Bracket Notation

Another method.

### Syntax:

### objectName["property"]

## Example

```js
let student = { name: "Kamraan"};console.log(student["name"]);
```

### Output:

### Kamraan

## Why Bracket Notation Exists

Sometimes property names are dynamic.

### Example:

```js
let property = "name";
```

```js
console.log(student[property]);
```

### Output:

### Kamraan

## Dot vs Bracket Notation

### Dot:

### student.name

### Bracket:

### student["name"]

Both return the same value.

Dot notation is usually preferred because it is cleaner.

## Updating Properties

Object values can be changed.

### Example:

```js
let student = { name: "Kamraan", age: 24};student.age = 25;console.log(student);
```

### Output:

```js
{ name: "Kamraan", age: 25}
```

## Visual Diagram

### Before:

### age → 24

### After:

### age → 25

## Adding Properties

Objects can grow dynamically.

### Example:

```js
let student = { name: "Kamraan"};student.city = "Srinagar";console.log(student);
```

### Output:

```js
{ name: "Kamraan", city: "Srinagar"}
```

## Visual Diagram

### Before:

### student└── name

### After:

### student├── name└── city

## Deleting Properties

### JavaScript provides:

### delete

## Example

```js
let student = { name: "Kamraan", age: 24};delete student.age;console.log(student);
```

### Output:

```js
{ name: "Kamraan"}
```

## Object Methods

Objects can store functions.

### Functions inside objects are called:

### Methods

## Example

```js
let student = { name: "Kamraan", greet: function() { console.log("Hello"); }};
```

## Calling the Method

```js
student.greet();
```

### Output:

### Hello

## Visual Diagram

### student├── name└── greet() ↓ Function

## Why Methods Exist

Objects often represent real-world things.

### Example:

### CarProperties:ColorBrandSpeedMethods:Start()Stop()Accelerate()

## Real-Life Example

```js
let car = { brand: "Toyota", start: function(){ console.log("Car Started"); }};
```

```js
car.start();
```

### Output:

### Car Started

## Nested Objects

Objects can contain other objects.

### Example:

```js
let student = { name: "Kamraan", address: { city: "Srinagar", country: "India" }};
```

## Visual Diagram

### student├── name└── address ├── city └── country

## Accessing Nested Properties

### Example:

```js
console.log(student.address.city);
```

### Output:

### Srinagar

## Example

```js
console.log(student.address.country);
```

### Output:

### India

## Real-World Example

### User Profile

```js
let user = { name: "Kamraan", address: { city: "Srinagar", state: "J&K" }};
```

Nested objects help organize related information.

## Object Manipulation Example

```js
let product = { name: "Laptop", price: 50000};
```

## Add Property

```js
product.brand = "Dell";
```

## Update Property

```js
product.price = 55000;
```

## Delete Property

```js
delete product.brand;
```

## Final Object

```js
{ name: "Laptop", price: 55000}
```

## Internal Working

### Example:

```js
let student = { name: "Kamraan"};
```

### Memory:

### student↓Object↓name → Kamraan

Objects are stored as reference types.

The variable stores a reference to the object's location in memory.

## Practical Example

### Student Profile

```js
let student = { name: "Kamraan", age: 24, course: "MSc IT"};console.log(student.name);console.log(student.course);
```

### Output:

### KamraanMSc IT

## Common Beginner Mistakes

## Mistake 1

### Using Dot Notation Incorrectly

### Wrong:

```js
student.name();
```

When name is not a function.

### Correct:

### student.name

## Mistake 2

### Accessing Missing Properties

```js
console.log(student.phone);
```

### Output:

### undefined

Property does not exist.

## Mistake 3

### Forgetting Quotes in Bracket Notation

### Wrong:

### student[name]

Unless name is a variable.

### Correct:

### student["name"]

## Mistake 4

### Confusing Methods and Properties

### Property:

### name

### Method:

### greet()

Methods require parentheses.

## Best Practices

✓ Use meaningful property names.

✓ Prefer dot notation when possible.

✓ Group related data together.

✓ Keep objects organized.

✓ Use nested objects when appropriate.

✓ Avoid unnecessary complexity.

## Mini Exercise

- What is an object?

- What is a property?

- What is a method?

- What is dot notation?

- What is a nested object?

## Challenge Exercise

Create an object representing a book.

### Store:

### TitleAuthorPricePublisher

Display all properties.

### Add a new property called:

### Pages

Update the price and display the final object.

## Real-World Scenario

Social media websites store user profiles as objects.

### Example:

```js
let user = { username: "kamraan", followers: 500, verified: true};
```

Instead of separate variables, all user information is stored inside one organized object.

This approach is used in modern web applications worldwide.

## Debugging Section

### Problem:

```js
let student = { name: "Kamraan"};console.log(student.age);
```

### Output:

### undefined

### Reason:

### age Property Does Not Exist

### Solution:

```js
student.age = 24;
```

## Interview Preparation

### Beginner Questions

- What is an object?

- Why are objects useful?

- What is a property?

- What is a method?

- What is the difference between arrays and objects?

- What is dot notation?

- What is bracket notation?

- What is a nested object?

- How do you add a property?

- How do you delete a property?

## Chapter Summary

## Key Terms

## Revision Notes

- Objects store related information.

- Properties are key-value pairs.

- Methods are functions inside objects.

- Use dot notation whenever possible.

- Objects can contain other objects.

- Properties can be added, updated, and removed.

- Objects are reference types.

## MCQs

**What is an object?**

- A. A loop

- B. A collection of key-value pairs

- C. A function

- D. A condition

- **Answer: B**

**What is a property?**

- A. A loop

- B. A function

- C. Data stored inside an object

- D. A variable keyword

- **Answer: C**

**What is a method?**

- A. Function inside an object

- B. Array element

- C. Variable

- D. Loop

- **Answer: A**

**Which notation is most commonly used?**

- A. Bracket

- B. Dot

- C. Slash

- D. Colon

- **Answer: B**

**Which keyword removes a property?**

- A. remove

- B. delete

- C. erase

- D. pop

- **Answer: B**

## Coding Exercises

### Exercise 1

Create an object representing a student.

### Exercise 2

Display the student's name.

### Exercise 3

Add a city property.

### Exercise 4

Create a method that displays a greeting.

## Challenge Problems

### Problem 1

Create an object representing a car.

### Problem 2

Create a nested object representing a user profile.

### Problem 3

Build a product object and perform add, update, and delete operations.

## Solutions

### Exercise 1

```js
let student = { name: "Kamraan", age: 24};
```

### Exercise 2

```js
console.log(student.name);
```

### Exercise 3

```js
student.city = "Srinagar";
```

### Exercise 4

```js
student.greet = function(){ console.log("Hello");};student.greet();
```

## PART 3 — Modern JavaScript

## Key Takeaways (recorded)

- Objects store related data as key-value pairs.
- Properties hold values.
- Methods are functions inside objects.
- Dot notation accesses properties.
- Bracket notation also accesses properties.
- Objects can contain nested objects.
- Properties can be added, updated, and deleted.
- Objects are widely used in real-world applications.
- Objects improve code organization and readability.

## Self-Assessment (recorded)

- What is an object? (Answer: B)
- What is a property? (Answer: C)
- What is a method? (Answer: A)
- Which notation is most commonly used? (Answer: B)
- Which keyword removes a property? (Answer: B)

