---
lesson_id: JAVASCRIPT-MASTERY-CH05-L04
title: "JavaScript Interview Questions"
chapter_id: JAVASCRIPT-MASTERY-CH05
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 4
tags: "javascript"
original_slug: "chapter-52-javascript-interview-questions"
---

**Summary.** Learning JavaScript is only one part of becoming a developer. The next step is: Getting InterviewsPassing InterviewsLanding Your First Job Most JavaScript interviews test: Core ConceptsProblem SolvingDOM KnowledgeES6 FeaturesAsynchronous…
**Prerequisites.** None recorded.

---

# JavaScript Interview Questions

## Chapter Introduction

Learning JavaScript is only one part of becoming a developer.

The next step is:

Getting InterviewsPassing InterviewsLanding Your First Job

Most JavaScript interviews test:

Core ConceptsProblem SolvingDOM KnowledgeES6 FeaturesAsynchronous JavaScriptProjectsCommunication Skills

This chapter covers common interview questions from beginner to advanced level.

## Beginner Questions

## What is JavaScript?

JavaScript is a programming language used to create interactive and dynamic web pages.

## What is the difference between HTML, CSS, and JavaScript?

### HTML → StructureCSS → StylingJavaScript → Functionality

## What are variables?

Variables are containers used to store data.

### Example:

```js
let name = "Kamraan";
```

## Difference between var, let, and const?

```js
var
```

```js
var age = 25;
```

- Function scoped

- Can be redeclared

- Can be reassigned

```js
let
```

```js
let age = 25;
```

- Block scoped

- Cannot be redeclared

- Can be reassigned

```js
const
```

```js
const PI = 3.14;
```

- Block scoped

- Cannot be redeclared

- Cannot be reassigned

## What are data types in JavaScript?

### Primitive Types:

### StringNumberBooleanUndefinedNullSymbolBigInt

### Reference Types:

### ObjectArrayFunction

## What is an array?

An array stores multiple values in a single variable.

### Example:

```js
let fruits = [ "Apple", "Mango", "Orange"];
```

## What is an object?

An object stores data as key-value pairs.

### Example:

```js
let person = { name:"Kamraan", age:24};
```

## What is a function?

A reusable block of code designed to perform a task.

### Example:

```js
function greet(){ console.log("Hello");}
```

## What is the DOM?

### DOM stands for:

### Document Object Model

It represents an HTML page as a tree structure.

## What is an event?

An action performed by the user.

### Examples:

### ClickScrollTypingHoverSubmit

## What is Local Storage?

Browser storage used to save data permanently.

### Example:

```js
localStorage.setItem("theme","dark");
```

## What is JSON?

### JSON stands for:

### JavaScript Object Notation

Used for data exchange between systems.

## Difference between null and undefined?

### undefined

Variable declared but no value assigned.

```js
let x;
```

### null

Intentional absence of value.

```js
let user = null;
```

## What is a loop?

Used to repeat code.

### Example:

```js
for(let i=0;i<5;i++){ console.log(i);}
```

## What is the difference between == and ===?

### ==

Checks value only.

### == "5"

### Returns:

### true

### ===

Checks value and type.

### === "5"

### Returns:

### false

## Intermediate Questions

## What is Scope?

Scope determines where variables can be accessed.

### Types:

### Global ScopeFunction ScopeBlock Scope

## What is Hoisting?

JavaScript moves declarations to the top before execution.

### Example:

```js
console.log(name);var name = "John";
```

### Equivalent to:

```js
var name;console.log(name);name = "John";
```

## What is the Temporal Dead Zone?

### The period between variable declaration and initialization when using:

### letconst

## What is a Closure?

A closure is a function that remembers variables from its outer scope.

### Example:

```js
function outer(){ let count = 0; return function(){ count++; console.log(count); };}
```

## What is Event Bubbling?

Events move from child elements to parent elements.

### Example:

### Button Click↓Div↓Body↓Document

## What is Event Delegation?

Using one parent event listener to manage child events.

Improves performance.

## What is Destructuring?

Extracting values from arrays or objects.

### Example:

```js
const person = { name:"John", age:25};const { name, age} = person;
```

## What is the Spread Operator?

Copies or merges data.

### Example:

```js
const arr1 = [1,2];const arr2 = [ ...arr1, 3, 4];
```

## What is a Promise?

Represents a future result.

### States:

### PendingFulfilledRejected

## Difference between Synchronous and Asynchronous Code?

### Synchronous

Runs one task at a time.

### Asynchronous

Allows waiting operations without blocking execution.

## What is Async/Await?

Modern syntax for working with promises.

### Example:

```js
const data =await fetch(url);
```

## What is the Fetch API?

Used to make HTTP requests.

### Example:

```js
fetch(url);
```

## What is Callback Hell?

Deeply nested callbacks that become difficult to read and maintain.

## What is Local Storage vs Session Storage?

### Local Storage

Persists after browser closes.

### Session Storage

Removed when tab closes.

## What are Arrow Functions?

Shorter syntax for functions.

### Example:

```js
const greet = () => { console.log("Hello");};
```

## Advanced Questions

## What is Execution Context?

The environment where JavaScript code executes.

### Types:

### Global ContextFunction Context

## What is the Call Stack?

A stack that tracks function execution.

### Example:

### main()↓first()↓second()

Functions are removed after completion.

## What is the Event Loop?

Handles asynchronous operations.

### Process:

### Call Stack↓Web APIs↓Callback Queue↓Event Loop↓Call Stack

## Explain Closures Internally

Closures retain access to variables from outer scopes even after outer functions finish execution.

## What is Prototypal Inheritance?

Objects inherit properties from other objects through prototypes.

## What is Currying?

### Transforming:

### add(a,b,c)

### into:

### add(a)(b)(c)

## What is Memoization?

Caching results of expensive function calls.

Improves performance.

## What is Debouncing?

Delays execution until user activity stops.

### Used for:

### Search InputsResize Events

## What is Throttling?

Limits execution frequency.

### Used for:

### ScrollingMouse Movement

## What is a Memory Leak?

Memory that is no longer needed but remains allocated.

## What is Garbage Collection?

Automatic memory cleanup performed by JavaScript engines.

## What is the Difference Between Deep Copy and Shallow Copy?

### Shallow Copy

Copies top-level values only.

### Deep Copy

Copies all nested structures.

## What is a JavaScript Engine?

Software that executes JavaScript.

### Examples:

- V8

- SpiderMonkey

## What is the Difference Between call(), apply(), and bind()?

### Used to control the value of:

### this

inside functions.

## Explain the Event Loop in Detail

### The event loop continuously checks:

### Call Stack Empty?↓Yes↓Move Callback To Stack↓Execute Callback

This enables asynchronous behavior.

## Coding Challenges

## Reverse a String

```js
function reverseString(str){ return str .split("") .reverse() .join("");}
```

## Check Palindrome

```js
function palindrome(str){ return str === str .split("") .reverse() .join("");}
```

## Find Largest Number

```js
function largest(arr){ return Math.max(...arr);}
```

## Find Factorial

```js
function factorial(n){ if(n === 0){ return 1; } return n * factorial(n - 1);}
```

## Count Vowels

```js
function countVowels(str){ let count = 0; let vowels = "aeiouAEIOU"; for(let char of str){ if( vowels.includes(char) ){ count++; } } return count;}
```

## Remove Duplicates

```js
const unique =[...new Set(array)];
```

## FizzBuzz

```js
for( let i=1; i<=100; i++){ if(i%15===0){ console.log("FizzBuzz"); } else if(i%3===0){ console.log("Fizz"); } else if(i%5===0){ console.log("Buzz"); } else{ console.log(i); }}
```

## Find Missing Number

```js
function missing(arr){ let n = arr.length + 1; let total = (n*(n+1))/2; let sum = arr.reduce( (a,b)=>a+b, 0 ); return total - sum;}
```

## Flatten Array

```js
const flat = arr.flat(Infinity);
```

## Capitalize First Letter

```js
function capitalize(str){ return str.charAt(0) .toUpperCase() + str.slice(1);}
```

## Interview Success Tips

✓ Understand concepts instead of memorizing answers.

✓ Practice coding daily.

✓ Build projects.

✓ Explain your thought process clearly.

✓ Practice speaking confidently.

✓ Revise JavaScript fundamentals regularly.

✓ Be prepared to discuss your projects in detail.

✓ Solve coding challenges consistently.

## Chapter Summary

## Key Takeaways (recorded)

- JavaScript interviews test theory and practical skills.
- Beginner questions focus on fundamentals.
- Intermediate questions cover modern JavaScript concepts.
- Advanced questions focus on internals and optimization.
- Coding challenges test problem-solving ability.
- Projects are often discussed during interviews.
- Communication skills are as important as coding skills.
- Consistent practice is the key to interview success.

