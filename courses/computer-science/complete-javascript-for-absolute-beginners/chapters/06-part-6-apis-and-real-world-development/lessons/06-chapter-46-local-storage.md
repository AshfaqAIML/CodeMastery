---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06-L06
title: "Chapter 46 — Local Storage"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "local-storage,setitem,getitem,removeitem,clear,json-stringify,json-parse,browser-storage,key-value-pair,persistent-storage"
original_slug: "chapter-46-local-storage"
---

**Summary.** Imagine you are using a website. You: Add Items To Cart Change Theme Save Notes Remember Login Settings Now imagine you refresh the page.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand Local Storage
- Store data
- Retrieve data
- Update data
- Remove data
- Store objects using JSON
- Understand Local Storage limitations
- Build real-world storage features

---

# Chapter 46 — Local Storage

# Chapter Introduction

Imagine you are using a website.

You:

- Add Items To Cart

- Change Theme

- Save Notes

- Remember Login Settings

Now imagine you refresh the page.

Everything disappears.

That would be frustrating.

Web applications need a way to store information inside the browser.

JavaScript provides:

Local Storage

Local Storage allows websites to save data directly inside the user's browser.

The data remains available even after:

- Page Refresh

- Browser Restart

- Computer Restart

Many modern applications use Local Storage for:

- Dark Mode Settings

- Shopping Carts

- User Preferences

- Draft Notes

- Offline Data

# Why Local Storage Exists

Imagine a notes application.

User writes:

- Learn JavaScript

- Practice Arrays

- Build Projects

Then refreshes the page.

Without Local Storage:

```text
Refresh

↓

Notes Lost
```

With Local Storage:

```text
Refresh

↓

Notes Still Available
```

# What Is Local Storage?

Simple definition:

- Local Storage

- =

- A Browser Storage System

- Used To Save Data Permanently

# Visual Diagram

```text
Website

↓

Local Storage

↓

Browser Storage
```

# Real-Life Analogy

Think of Local Storage as a notebook.

You write information.

Close the notebook.

Open it tomorrow.

The information is still there.

Similarly:

```text
Website

↓

Store Data

↓

Close Browser

↓

Open Browser

↓

Data Still Exists
```

# Where Is Local Storage Stored?

Inside the browser.

Examples:

- Chrome

- Firefox

- Edge

- Safari

Each browser stores its own Local Storage data.

# Visual Diagram

```text
Browser

├── Cookies

├── Session Storage

└── Local Storage
```

# Important Characteristics

Local Storage:

- Stores Data As Strings

- Persists After Refresh

- Persists After Browser Restart

- Persists Until Removed

# Local Storage Methods

JavaScript provides:

- setItem()

- getItem()

- removeItem()

- clear()

# Storing Data

Method:

```js
localStorage.setItem(
    key,
    value
);
```

# Example

```js
localStorage.setItem(
    "name",
    "Kamraan"
);
```

# What Happens?

```text
Key

↓

name
Value

↓

Kamraan
```

Stored inside browser storage.

# Visual Diagram

```text
Local Storage

├── name

│    └── Kamraan
```

# Retrieving Data

Method:

```js
localStorage.getItem(
    key
);
```

# Example

```js
let name =
localStorage.getItem(
    "name"
);

console.log(name);
```

**Output:**

```text
Kamraan
```

# Visual Diagram

```text
Local Storage

↓

Find "name"

↓

Return Value

↓

Kamraan
```

# Complete Example

Store:

```js
localStorage.setItem(
    "city",
    "Srinagar"
);
```

Retrieve:

```js
let city =
localStorage.getItem(
    "city"
);

console.log(city);
```

**Output:**

```text
Srinagar
```

# Updating Data

Simply store a new value using the same key.

Example

```js
localStorage.setItem(
    "theme",
    "light"
);
```

Later:

```js
localStorage.setItem(
    "theme",
    "dark"
);
```

**Result:**

```text
theme

↓

dark
```

Old value replaced.

# Visual Diagram

```text
theme = light

↓

Update

↓

theme = dark
```

# Removing Data

Method:

```js
localStorage.removeItem(
    key
);
```

# Example

```js
localStorage.removeItem(
    "theme"
);
```

**Result:**

```text
theme

↓

Deleted
```

# Visual Diagram

```text
Local Storage

↓

Remove Item

↓

Item Gone
```

# Clearing All Data

Method:

```js
localStorage.clear();
```

# Example

```js
localStorage.clear();
```

**Result:**

```text
All Local Storage Data Removed
```

# Visual Diagram

```text
Local Storage

├── name

├── city

├── theme

↓

clear()

↓

Empty Storage
```

# Understanding Storage Keys

Data is stored using:

```text
Key

↓

Value
```

Example:

```js
localStorage.setItem(
    "language",
    "English"
);
```

Storage:

```text
language

↓

English
```

# Checking Missing Values

Example:

```js
let age =
localStorage.getItem(
    "age"
);

console.log(age);
```

**Output:**

```text
null
```

# Why?

Because:

Key Does Not Exist

# Local Storage Stores Strings

Important rule:

Everything Is Stored As Text

Example

```js
localStorage.setItem(
    "age",
    24
);
```

Stored internally as:

"24"

not:

24

# Visual Diagram

```text
Number

↓

Convert To String

↓

Store
```

# Storing Objects

Local Storage cannot directly store objects.

Wrong:

```js
let user = {

    name: "Kamraan"

};

localStorage.setItem(
    "user",
    user
);
```

**Result:**

```text
[object Object]
```

# Solution

Use:

JSON.stringify()

Example

```js
let user = {

    name: "Kamraan",

    age: 24

};

localStorage.setItem(

    "user",

    JSON.stringify(user)

);
```

# Visual Diagram

```text
Object

↓

JSON.stringify()

↓

String

↓

Store
```

# Retrieving Objects

Use:

JSON.parse()

Example

```js
let user = JSON.parse(

    localStorage.getItem(
        "user"
    )

);

console.log(user.name);
```

**Output:**

```text
Kamraan
```

# Complete Object Flow

Store:

```js
let user = {

    name: "Kamraan",

    age: 24

};

localStorage.setItem(

    "user",

    JSON.stringify(user)

);
```

Retrieve:

```js
let userData =

JSON.parse(

    localStorage.getItem(
        "user"
    )

);

console.log(
    userData.age
);
```

**Output:**

```text
24
```

# Real-World Example — Dark Mode

Save theme:

```js
localStorage.setItem(
    "theme",
    "dark"
);
```

Load theme:

```js
let theme =

localStorage.getItem(
    "theme"
);
```

**Result:**

```text
User Preference Remembered
```

# Real-World Example — Shopping Cart

Store:

Selected Products

inside:

Local Storage

Even after refresh:

Cart Remains

# Real-World Example — Notes App

Save notes:

```js
localStorage.setItem(
    "notes",
    notes
);
```

User refreshes page.

Notes remain available.

# Local Storage Limitations

Local Storage is useful but has limitations.

## Limitation 1

Only stores strings.

## Limitation 2

Storage size limited.

Typically:

5MB – 10MB

depending on browser.

## Limitation 3

Not secure for sensitive data.

Never store:

- Passwords

- Bank Information

- Secret Tokens

## Limitation 4

Only available inside browser.

Cannot be accessed directly by servers.

# Internal Working

Example:

```js
localStorage.setItem(
    "name",
    "Kamraan"
);
```

Process:

```text
JavaScript

↓

Convert To String

↓

Browser Storage

↓

Save Data
```

Retrieval:

```js
localStorage.getItem(
    "name"
);
```

Process:

```text
Find Key

↓

Read Value

↓

Return String
```

# Common Beginner Mistakes

## Mistake 1

Trying To Store Objects Directly

Wrong:

```js
localStorage.setItem(
    "user",
    user
);
```

Correct:

JSON.stringify(user)

## Mistake 2

Forgetting JSON.parse()

Retrieved object data remains a string.

## Mistake 3

Storing Sensitive Data

Never store:

- Passwords

- Credit Card Data

## Mistake 4

Assuming Numbers Remain Numbers

Everything becomes text.

# Best Practices

✓ Use meaningful keys.

✓ Store objects using JSON.

✓ Parse objects when retrieving.

✓ Remove unused data.

✓ Avoid storing sensitive information.

✓ Keep storage organized.

✓ Use Local Storage for user preferences.

# Mini Exercise

- What is Local Storage?

- Where is Local Storage stored?

- What does setItem() do?

- What does getItem() do?

- Why is JSON.stringify() needed?

# Challenge Exercise

Create a program that:

- Stores User Name

- Stores User Age

- Retrieves Values

- Displays Values

using Local Storage.

# Real-World Scenario

To-Do Application:

```text
User Adds Task

↓

Store Task

↓

Refresh Page

↓

Read Local Storage

↓

Display Tasks Again
```

Without Local Storage:

Tasks Lost

With Local Storage:

Tasks Persist

# Interview Preparation

### Beginner Questions

- What is Local Storage?

- Why is Local Storage used?

- What does setItem() do?

- What does getItem() do?

- What does removeItem() do?

- What does clear() do?

- Why use JSON.stringify()?

- Why use JSON.parse()?

- Can Local Storage store objects directly?

- Is Local Storage secure for passwords?

- Local Storage allows browsers to store data permanently.

- Data survives refreshes and browser restarts.

- setItem() stores data.

- getItem() retrieves data.

- removeItem() deletes specific data.

- clear() removes all data.

- Objects must be converted using JSON.stringify().

- Retrieved objects require JSON.parse().

- Local Storage is useful for user preferences and offline data.

# Key Terms

- Local Storage

- setItem()

- getItem()

- removeItem()

- clear()

- JSON.stringify()

- JSON.parse()

- Browser Storage

- Key-Value Pair

- Persistent Storage

# Revision Notes

- Local Storage stores data inside the browser.

- Data persists after refresh and restart.

- Everything is stored as strings.

- JSON is required for storing objects.

- Local Storage is useful for settings, carts, and notes.

- Avoid storing sensitive information.

- Local Storage is widely used in modern web applications.

## Learning Objectives (recorded)

- Understand Local Storage
- Store data
- Retrieve data
- Update data
- Remove data
- Store objects using JSON
- Understand Local Storage limitations
- Build real-world storage features

## Key Takeaways (recorded)

- Local Storage allows browsers to store data permanently.
- Data survives refreshes and browser restarts.
- setItem() stores data.
- getItem() retrieves data.
- removeItem() deletes specific data.
- clear() removes all data.
- Objects must be converted using JSON.stringify().
- Retrieved objects require JSON.parse().
- Local Storage is useful for user preferences and offline data.

