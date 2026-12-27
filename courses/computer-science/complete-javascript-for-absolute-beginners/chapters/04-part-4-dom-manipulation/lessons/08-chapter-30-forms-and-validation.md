---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH04-L08
title: "Chapter 30 — Forms and Validation"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH04
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 8
tags: "form,input,value,submit-event,validation,error-message,preventdefault,required-field,password-validation,email-validation"
original_slug: "chapter-30-forms-and-validation"
---

**Summary.** Forms are one of the most important parts of web development.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand forms
- Handle form submissions
- Access user input
- Validate form data
- Display error messages
- Prevent invalid submissions
- Build professional forms
- Avoid common validation mistakes

---

# Chapter 30 — Forms and Validation

# Chapter Introduction

Forms are one of the most important parts of web development.

Almost every website uses forms.

Examples:

- Login Forms

- Registration Forms

- Contact Forms

- Search Forms

- Checkout Forms

- Feedback Forms

When you log into a website:

```text
Enter Username

↓

Enter Password

↓

Click Login

↓

Form Submitted
```

you are using a form.

However, websites cannot trust all user input.

Imagine a registration form:

- Name: __________

- Email: __________

- Password: __________

What if a user enters:

- Name: (empty)

- Email: abc

- Password: 1

This is invalid data.

JavaScript helps solve this problem using:

Validation

Validation checks whether user input is correct before processing it.

Forms and validation are fundamental skills for every frontend developer.

# What Is a Form?

A form is a collection of input fields used to gather information from users.

Examples:

- Name

- Email

- Password

- Phone Number

- Address

HTML provides the:

<form>

element for creating forms.

# Basic Form Example

- <form>

- <input type="text">

- <button>

- Submit

- </button>

- </form>

# Visual Diagram

```text
User Input

↓

Form

↓

Data Collected

↓

Processing
```

# Real-Life Analogy

Imagine a paper application form.

You fill:

- Name

- Address

- Phone Number

and submit it.

A web form works exactly the same way.

# Form Elements

Common form controls:

- Text Inputs

- Password Inputs

- Email Inputs

- Checkboxes

- Radio Buttons

- Dropdown Menus

- Buttons

# Text Input

Example:

<input type="text">

Used for:

- Names

- Cities

- Search Queries

# Password Input

Example:

<input type="password">

**Output:**

```text
******
```

Characters are hidden.

# Email Input

Example:

<input type="email">

Used for email addresses.

# Example Form

- <form>

- <input

- type="text"

- id="name"

- >

- <input

- type="email"

- id="email"

- >

- <button>

- Submit

- </button>

- </form>

# Selecting Form Elements

JavaScript accesses form fields using DOM selection.

Example:

```js
let nameInput =
document.getElementById("name");
```

# Getting User Input

The value entered by users is stored in:

value

property.

# Example

HTML:

- <input

- type="text"

- id="name"

- >

JavaScript:

```js
let nameInput =
document.getElementById("name");

console.log(
    nameInput.value
);
```

# Visual Diagram

```text
Input Field

↓

User Types

↓

value Property

↓

JavaScript Reads Value
```

# Example

User enters:

Kamraan

**Output:**

```text
Kamraan
```

# Form Submission

Forms are submitted when users click:

Submit Button

# Example

HTML:

- <form id="myForm">

- <input

- type="text"

- id="name"

- >

- <button>

- Submit

- </button>

- </form>

# Handling Submit Event

JavaScript:

```js
let form =
document.getElementById("myForm");

form.addEventListener(
    "submit",
    function(){

        console.log(
            "Form Submitted"
        );

    }
);
```

# Result

When the button is clicked:

Form Submitted

appears in console.

# Visual Diagram

```text
User Clicks Submit

↓

submit Event

↓

JavaScript Executes

↓

Process Form Data
```

# Problem With Forms

By default:

```text
Form Submitted

↓

Page Reloads
```

Sometimes we want JavaScript to validate data first.

# preventDefault()

JavaScript provides:

event.preventDefault()

# What Does It Do?

Stops the browser's default behavior.

# Example

```js
form.addEventListener(
    "submit",
    function(event){

        event.preventDefault();

        console.log(
            "Validation Running"
        );

    }
);
```

# Result

```text
Submit

↓

No Page Reload

↓

Validation Runs
```

# Visual Diagram

```text
Form Submission

↓

preventDefault()

↓

Stop Reload

↓

Run Validation
```

# What Is Validation?

Validation checks whether data is acceptable.

# Examples

Valid:

- Name: Kamraan

- Email:

Invalid:

- Name:

- Email: abc

# Why Validation Matters

Benefits:

- Better User Experience

- Cleaner Data

- Fewer Errors

- Improved Security

# Empty Field Validation

Example HTML:

- <input

- type="text"

- id="name"

- >

JavaScript:

```js
let name =
document.getElementById("name");

if(name.value === ""){

    console.log(
        "Name Required"
    );

}
```

# Visual Diagram

```text
Input Empty?

↓

Yes

↓

Show Error
```

# Example

User enters:

Nothing

**Output:**

```text
Name Required
```

# Length Validation

Example:

```js
if(
    password.value.length < 6
){

    console.log(
        "Password Too Short"
    );

}
```

# Visual Diagram

```text
Password Length

↓

Less Than 6

↓

Invalid
```

# Email Validation

Simple example:

```js
if(
    email.value.includes("@")
){

    console.log(
        "Valid Email"
    );

}
```

# Example

Valid:

Invalid:

kamraangmail.com

# Displaying Error Messages

HTML:

<p id="error"></p>

JavaScript:

```js
document
.getElementById("error")
.textContent =
"Name Required";
```

# Result

Name Required

appears on page.

# Styling Errors

JavaScript:

```js
let error =
document.getElementById("error");

error.style.color =
"red";
```

# Result

Red Error Message

# Complete Validation Example

HTML:

- <form id="form">

- <input

- type="text"

- id="name"

- >

- <p id="error"></p>

- <button>

- Submit

- </button>

- </form>

JavaScript:

```js
let form =
document.getElementById("form");

form.addEventListener(
    "submit",
    function(event){

        event.preventDefault();

        let name =
        document.getElementById(
            "name"
        );

        let error =
        document.getElementById(
            "error"
        );

        if(name.value === ""){

            error.textContent =
            "Name Required";

        }

    }
);
```

# Execution Flow

```text
Submit

↓

Prevent Reload

↓

Read Input

↓

Validate Input

↓

Display Error

↓

Wait For Correction
```

# Practical Example

Login Form

Validation Rules:

- Username Required

- Password Required

- Password ≥ 6 Characters

JavaScript checks each rule before submission.

# Real-World Example

Registration Form

Checks:

- Name

- Email

- Password

- Phone Number

before sending data to a server.

This is how websites like:

- Facebook

- Instagram

- LinkedIn

- Amazon

validate user information.

# Internal Working

Example:

name.value

Process:

```text
User Types

↓

Input Stores Text

↓

value Property Updated

↓

JavaScript Reads Value
```

# Form Validation Flow

```text
User Submits Form

↓

JavaScript Reads Inputs

↓

Validation Rules Applied

↓

Valid?

↓

Yes → Submit

No → Show Errors
```

# Common Validation Rules

### Required Field

value !== ""

### Minimum Length

value.length >= 6

### Email Format

value.includes("@")

### Number Validation

!isNaN(value)

# Common Beginner Mistakes

## Mistake 1

Forgetting preventDefault()

Problem:

```text
Page Reloads

↓

Validation Disappears
```

Correct:

```js
event.preventDefault();
```

## Mistake 2

Using textContent On Input

Wrong:

name.textContent

Correct:

name.value

## Mistake 3

Checking Wrong Element

Wrong:

- document

- .getElementById("wrong")

Returns:

null

## Mistake 4

Ignoring Empty Spaces

User enters:

Looks filled but contains only spaces.

Use:

value.trim()

to remove spaces.

# Best Practices

✓ Always validate user input.

✓ Use preventDefault().

✓ Display clear error messages.

✓ Highlight invalid fields.

✓ Keep validation simple.

✓ Validate both frontend and backend.

✓ Use meaningful messages.

# Mini Exercise

- What is a form?

- What is validation?

- What does value store?

- What does preventDefault() do?

- Why are error messages important?

# Challenge Exercise

Create a registration form with:

- Name

- Email

- Password

Rules:

- Name Required

- Email Must Contain @

- Password Minimum 6 Characters

Display appropriate error messages.

# Real-World Scenario

An online shopping website validates:

- Shipping Address

- Phone Number

- Email

- Payment Information

before processing orders.

Without validation, incorrect data could break the system.

# Debugging Section

Problem:

```js
console.log(
    name.textContent
);
```

**Output:**

```text
Empty
```

Reason:

```text
Input Data

↓

Stored In value

↓

Not textContent
```

Correct:

```js
console.log(
    name.value
);
```

# Interview Preparation

### Beginner Questions

- What is a form?

- What is form validation?

- What does value do?

- What is preventDefault()?

- What is the submit event?

- Why is validation important?

- How do you check empty inputs?

- How do you validate passwords?

- How do you display error messages?

- What is frontend validation?

- Forms collect user information.

- Input values are accessed through the value property.

- Forms trigger submit events.

- preventDefault() prevents page reloads.

- Validation checks data correctness.

- Error messages help users fix mistakes.

- Form validation improves user experience and data quality.

- Professional web applications rely heavily on validation.

# Key Terms

- Form

- Input

- value

- Submit Event

- Validation

- Error Message

- preventDefault()

- Required Field

- Password Validation

- Email Validation

# Revision Notes

- Forms gather user input.

- value stores entered data.

- Submit events occur when forms are submitted.

- preventDefault() stops automatic page reloads.

- Validation ensures correct data.

- Error messages guide users.

- Good validation improves application quality.

# MCQs

### 1. Which property stores user input?

A. textContent

B. innerHTML

C. value

D. data

Answer: C

### 2. Which event occurs when a form is submitted?

A. click

B. submit

C. keydown

D. hover

Answer: B

### 3. preventDefault() is used to:

A. Reload Page

B. Create Elements

C. Stop Default Browser Behavior

D. Remove Forms

Answer: C

### 4. Validation is used to:

A. Delete Data

B. Check Data Correctness

C. Style Elements

D. Create Elements

Answer: B

### 5. Which property returns the length of a string?

A. count

B. size

C. total

D. length

Answer: D

# Coding Exercises

### Exercise 1

Read input value.

```js
let name =
document.getElementById("name");

console.log(name.value);

### Exercise 2
```

Check empty field.

```js
if(name.value === ""){

    console.log("Required");

}

### Exercise 3
```

Prevent form reload.

```js
event.preventDefault();

### Exercise 4
```

Display error message.

```js
error.textContent =
"Invalid Input";
```

# Challenge Problems

### Problem 1

Validate a username field.

### Problem 2

Validate a password field.

### Problem 3

Build a complete registration form validator.

# Solutions

### Problem 1

```js
if(username.value === ""){

    error.textContent =
    "Username Required";

}

### Problem 2
if(password.value.length < 6){

    error.textContent =
    "Password Too Short";

}

### Problem 3
if(
    name.value === "" ||
    email.value === "" ||
    password.value === ""
){

    error.textContent =
    "All Fields Required";

}
```

## Learning Objectives (recorded)

- Understand forms
- Handle form submissions
- Access user input
- Validate form data
- Display error messages
- Prevent invalid submissions
- Build professional forms
- Avoid common validation mistakes

## Key Takeaways (recorded)

- Forms collect user information.
- Input values are accessed through the value property.
- Forms trigger submit events.
- preventDefault() prevents page reloads.
- Validation checks data correctness.
- Error messages help users fix mistakes.
- Form validation improves user experience and data quality.
- Professional web applications rely heavily on validation.

## Self-Assessment (recorded)

- Which property stores user input?
- Which event occurs when a form is submitted?
- preventDefault() is used to:
- Validation is used to:
- Which property returns the length of a string?

