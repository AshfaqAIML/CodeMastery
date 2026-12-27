---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06-L07
title: "Chapter 47 — Session Storage"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH06
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 7
tags: "session-storage,session,setitem,getitem,removeitem,clear,json-stringify,json-parse,temporary-storage,browser-tab"
original_slug: "chapter-47-session-storage"
---

**Summary.** In the previous chapter, we learned about: Local Storage Local Storage keeps data even after: Page Refresh Browser Restart Computer Restart Sometimes this behavior is useful.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand Session Storage
- Store data in Session Storage
- Retrieve data
- Update data
- Remove data
- Understand Session Lifecycle
- Compare Session Storage and Local Storage
- Use Session Storage in real applications

---

# Chapter 47 — Session Storage

# Chapter Introduction

In the previous chapter, we learned about:

Local Storage

Local Storage keeps data even after:

- Page Refresh

- Browser Restart

- Computer Restart

Sometimes this behavior is useful.

Sometimes it is not.

Imagine an online banking website.

Suppose a user closes the browser.

Should temporary session information remain forever?

Usually:

No

We need storage that exists only during the current browser session.

JavaScript provides:

Session Storage

Session Storage stores data temporarily.

When the browser tab closes, the data disappears automatically.

# Why Session Storage Exists

Imagine an online examination website.

Student enters:

- Name

- Roll Number

- Answers

The user refreshes the page.

The data should remain available.

However:

```text
After Closing The Tab

↓

Data Should Disappear
```

Session Storage solves this problem.

# What Is Session Storage?

Simple definition:

- Session Storage

- =

- A Browser Storage System

- That Stores Data For The Current Session

# Visual Diagram

```text
Website

↓

Session Storage

↓

Browser Tab
```

# Real-Life Analogy

Imagine a whiteboard inside a classroom.

During class:

Information Available

After class ends:

Whiteboard Erased

Similarly:

```text
Session Starts

↓

Store Data

↓

Session Ends

↓

Data Removed
```

# What Is a Session?

A session represents:

- The Time Between

- Opening A Browser Tab

- And

- Closing That Browser Tab

# Visual Diagram

```text
Open Tab

↓

Session Starts

↓

Use Website

↓

Close Tab

↓

Session Ends
```

# Session Lifecycle

Session Storage exists only while the tab remains open.

# Example

```text
Open Website

↓

Store Data

↓

Refresh Page

↓

Data Still Exists

↓

Close Tab

↓

Data Deleted
```

# Important Characteristics

Session Storage:

- Stores Data As Strings

- Survives Refresh

- Survives Navigation

- Removed When Tab Closes

# Local Storage vs Session Storage

Local Storage:

```text
Refresh → Data Exists

Restart Browser → Data Exists

Close Browser → Data Exists
```

Session Storage:

```text
Refresh → Data Exists

Close Tab → Data Deleted
```

# Visual Comparison

```text
Local Storage

↓

Long-Term Storage
Session Storage

↓

Temporary Storage
```

# Session Storage Methods

The API is almost identical to Local Storage.

Methods:

- setItem()

- getItem()

- removeItem()

- clear()

# Storing Data

Method:

```js
sessionStorage.setItem(
    key,
    value
);
```

# Example

```js
sessionStorage.setItem(
    "username",
    "Kamraan"
);
```

# What Happens?

```text
username

↓

Kamraan
```

stored inside Session Storage.

# Visual Diagram

```text
Session Storage

├── username

│     └── Kamraan
```

# Retrieving Data

Method:

```js
sessionStorage.getItem(
    key
);
```

# Example

```js
let username =

sessionStorage.getItem(
    "username"
);

console.log(username);
```

**Output:**

```text
Kamraan
```

# Visual Diagram

```text
Session Storage

↓

Find username

↓

Return Value

↓

Kamraan
```

# Updating Data

Store another value using the same key.

Example:

```js
sessionStorage.setItem(
    "theme",
    "light"
);
```

Later:

```js
sessionStorage.setItem(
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
sessionStorage.removeItem(
    key
);
```

# Example

```js
sessionStorage.removeItem(
    "theme"
);
```

**Result:**

```text
theme Removed
```

# Clearing Storage

Method:

```js
sessionStorage.clear();
```

# Example

```js
sessionStorage.clear();
```

**Result:**

```text
All Session Storage Data Deleted
```

# Visual Diagram

```text
Session Storage

├── name

├── theme

├── city

↓

clear()

↓

Empty
```

# Storing Numbers

Example:

```js
sessionStorage.setItem(
    "age",
    24
);
```

Internally:

"24"

is stored.

# Important Rule

Like Local Storage:

Everything Is Stored As Text

# Storing Objects

Objects cannot be stored directly.

Wrong:

```js
let user = {

    name: "Kamraan"

};

sessionStorage.setItem(
    "user",
    user
);
```

**Result:**

```text
[object Object]
```

# Correct Approach

Use:

JSON.stringify()

Example

```js
let user = {

    name: "Kamraan",

    age: 24

};

sessionStorage.setItem(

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

    sessionStorage.getItem(
        "user"
    )

);

console.log(user.name);
```

**Output:**

```text
Kamraan
```

# Complete Object Example

Store:

```js
let product = {

    name: "Laptop",

    price: 50000

};

sessionStorage.setItem(

    "product",

    JSON.stringify(product)

);
```

Retrieve:

```js
let data =

JSON.parse(

    sessionStorage.getItem(
        "product"
    )

);

console.log(data.price);
```

**Output:**

```text
50000
```

# Session Storage in Multi-Tab Browsing

Important difference:

Each browser tab gets its own Session Storage.

Example:

Tab 1:

username = Kamraan

Tab 2:

username = null

unless stored separately.

# Visual Diagram

```text
Tab 1

↓

Own Session Storage
Tab 2

↓

Own Session Storage
```

# Real-World Example — Multi-Step Forms

Imagine a registration process.

Step 1:

Name

Step 2:

Email

Step 3:

Address

Session Storage stores information temporarily until submission.

# Real-World Example — Online Examination

Store:

Current Answers

during the exam.

If page refreshes:

Answers Remain

After tab closes:

Answers Removed

# Real-World Example — Shopping Checkout

Store:

Current Checkout Data

temporarily.

After purchase:

Session Ends

Data no longer needed.

# Session Storage vs Local Storage

| Feature | Session Storage | Local Storage |
| --- | --- | --- |
| Persists After Refresh | Yes | Yes |
| Persists After Tab Close | No | Yes |
| Persists After Browser Restart | No | Yes |
| Storage Type | String | String |
| Good For Temporary Data | Yes | No |
| Good For Preferences | No | Yes |

# When To Use Session Storage

Use Session Storage for:

- Temporary Forms

- Exam Answers

- Checkout Process

- Temporary User Data

- Session-Specific Settings

# When To Use Local Storage

Use Local Storage for:

- Theme Preferences

- Language Preferences

- Shopping Cart

- Saved Notes

- Remembered Settings

# Internal Working

Example:

```js
sessionStorage.setItem(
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

Store In Current Session

↓

Data Available
```

After:

Tab Closed

Process:

```text
Session Ends

↓

Storage Destroyed

↓

Data Removed
```

# Common Beginner Mistakes

## Mistake 1

Thinking Session Storage Survives Tab Closure

Wrong assumption.

Closing the tab removes data.

## Mistake 2

Trying To Store Objects Directly

Wrong:

```js
sessionStorage.setItem(
    "user",
    user
);
```

Use:

JSON.stringify()

instead.

## Mistake 3

Forgetting JSON.parse()

Stored objects must be parsed when retrieved.

## Mistake 4

Using Session Storage For Permanent Settings

Better:

Local Storage

# Best Practices

✓ Use Session Storage for temporary information.

✓ Use Local Storage for long-term preferences.

✓ Store objects using JSON.

✓ Remove unnecessary data.

✓ Avoid storing sensitive information.

✓ Use meaningful keys.

# Mini Exercise

- What is Session Storage?

- What is a browser session?

- What happens when a tab closes?

- What does setItem() do?

- What is the difference between Session Storage and Local Storage?

# Challenge Exercise

Create a program that:

- Stores User Name

- Stores Current Course

- Retrieves Both Values

- Displays Them

using Session Storage.

# Real-World Scenario

Online Exam System:

```text
Student Starts Exam

↓

Store Answers

↓

Refresh Page

↓

Answers Still Available

↓

Submit Exam

↓

Close Tab

↓

Session Ends

↓

Data Removed
```

This is a perfect use case for Session Storage.

# Interview Preparation

### Beginner Questions

- What is Session Storage?

- What is a session?

- How does Session Storage differ from Local Storage?

- What happens when the browser tab closes?

- Does Session Storage survive refreshes?

- Can Session Storage store objects directly?

- Why use JSON.stringify()?

- Why use JSON.parse()?

- Is Session Storage shared across tabs?

- When should Session Storage be used?

- Session Storage stores data temporarily.

- Data survives page refreshes.

- Data is removed when the tab closes.

- Session Storage uses key-value pairs.

- setItem() stores data.

- getItem() retrieves data.

- removeItem() removes data.

- clear() removes all data.

- Objects require JSON.stringify() and JSON.parse().

- Session Storage is useful for temporary user data.

# Key Terms

- Session Storage

- Session

- setItem()

- getItem()

- removeItem()

- clear()

- JSON.stringify()

- JSON.parse()

- Temporary Storage

- Browser Tab

# Revision Notes

- Session Storage is browser-based temporary storage.

- Data remains during the current session.

- Closing the tab destroys Session Storage.

- Objects must be converted to JSON strings.

- Session Storage is useful for forms, exams, and temporary workflows.

- Local Storage is for long-term persistence.

- Understanding browser storage is essential for modern web development.

## Learning Objectives (recorded)

- Understand Session Storage
- Store data in Session Storage
- Retrieve data
- Update data
- Remove data
- Understand Session Lifecycle
- Compare Session Storage and Local Storage
- Use Session Storage in real applications

## Key Takeaways (recorded)

- Session Storage stores data temporarily.
- Data survives page refreshes.
- Data is removed when the tab closes.
- Session Storage uses key-value pairs.
- setItem() stores data.
- getItem() retrieves data.
- removeItem() removes data.
- clear() removes all data.
- Objects require JSON.stringify() and JSON.parse().
- Session Storage is useful for temporary user data.

