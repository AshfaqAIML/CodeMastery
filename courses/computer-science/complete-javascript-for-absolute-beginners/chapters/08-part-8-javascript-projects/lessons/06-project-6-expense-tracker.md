---
lesson_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08-L06
title: "Project 6 — Expense Tracker"
chapter_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS-CH08
course_id: COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "transaction,income,expense,balance,array-of-objects,local-storage,crud,state-management,json-stringify,json-parse"
original_slug: "project-6-expense-tracker"
---

**Summary.** Project 6 — Expense Tracker
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Work with Arrays of Objects
- Perform Calculations
- Manage Application State
- Use Local Storage
- Create Dynamic Interfaces
- Build Real-World Applications
- Handle User Input
- Update the DOM Efficiently

---

# Project 6 — Expense Tracker

# Project Overview

An Expense Tracker helps users record and monitor their income and expenses.

Examples:

- Salary

- Freelance Income

- Food Expenses

- Transportation

- Shopping

- Bills

This project is very useful because it resembles real financial applications.

Examples of similar applications:

- Personal Finance Apps

- Budget Management Systems

- Accounting Software

- Business Expense Trackers

In this project, users will be able to:

- Add Transactions

- Track Expenses

- Track Income

- View Total Balance

- Delete Transactions

- Store Data Permanently

# Final Project Features

Users can:

- Add Income

- Add Expenses

- View Balance

- Delete Transactions

- Save Data After Refresh

# Example

- Income

- Salary     +50000

- Freelancing +10000

- Expenses

- Food       -5000

- Travel     -2000

- -----------------

- Balance

- 53000

# Project Folder Structure

```text
expense-tracker

├── index.html

├── style.css

└── script.js
```

# Project Planning

The application requires:

- Description Input

- Amount Input

- Add Button

- Transaction List

- Balance Display

- Delete Functionality

- Local Storage

# Visual Layout

- --------------------------------

- Current Balance

- 53000

- --------------------------------

- Description: [Salary]

- Amount: [50000]

- [Add Transaction]

- --------------------------------

- Salary      50000   [Delete]

- Food       -5000    [Delete]

- Travel     -2000    [Delete]

- --------------------------------

# Step 1 — Create HTML Structure

## index.html

- <!DOCTYPE html>

- <html>

- <head>

- <title>Expense Tracker</title>

- <link rel="stylesheet"

- href="style.css">

- </head>

- <body>

- <h1>Expense Tracker</h1>

- <h2 id="balance">

- Balance: ₹0

- </h2>

- <input

- type="text"

- id="description"

- placeholder="Description">

- <input

- type="number"

- id="amount"

- placeholder="Amount">

- <button

- onclick="addTransaction()">

- Add Transaction

- </button>

- <ul id="transactionList">

- </ul>

- <script src="script.js">

- </script>

- </body>

- </html>

# HTML Explanation

Balance:

<h2 id="balance">

Purpose:

Display Current Balance

Description Input:

<input id="description">

Purpose:

Store Transaction Name

Amount Input:

<input id="amount">

Purpose:

Store Money Amount

Transaction List:

<ul id="transactionList">

Purpose:

Display All Transactions

# Step 2 — Add Styling

## style.css

```js
body{

    font-family:Arial;

    text-align:center;

    margin-top:50px;

}

input{

    padding:10px;

    margin:5px;

}

button{

    padding:10px;

}

li{

    margin:10px;

}
```

# Step 3 — Create Data Structure

## script.js

```js
let transactions = [];
```

# Why Use an Array?

Because users may add many transactions.

Example:

```js
[
    {
        description:"Salary",

        amount:50000
    },

    {
        description:"Food",

        amount:-5000
    }
]
```

# Why Use Objects?

Each transaction contains:

- Description

- Amount

Visual Diagram

```text
transactions

├── Salary

│    50000

├── Food

│   -5000

└── Travel

│   -2000
```

# Step 4 — Add Transaction

```js
function addTransaction(){

    let description =

    document
    .getElementById(
        "description"
    ).value;

    let amount =

    Number(

        document
        .getElementById(
            "amount"
        ).value

    );

    let transaction = {

        description:

        description,

        amount:

        amount

    };

    transactions.push(
        transaction
    );

}
```

# Line-by-Line Explanation

Read description:

description

Example:

Salary

Read amount:

amount

Example:

50000

Create object:

```js
{
 description:"Salary",

 amount:50000
}
```

Push into array:

transactions.push()

Stores transaction.

# Visual Diagram

Before:

- transactions

- (empty)

After:

```text
transactions

├── Salary

│    50000
```

# Step 5 — Display Transactions

```js
function displayTransactions(){

    let list =

    document
    .getElementById(
        "transactionList"
    );

    list.innerHTML = "";

    transactions.forEach(

    function(transaction){

        let li =

        document
        .createElement(
            "li"
        );

        li.textContent =

        transaction.description +

        " : ₹" +

        transaction.amount;

        list.appendChild(li);

    });

}
```

# Execution Flow

```text
Array

↓

Loop

↓

Create List Item

↓

Display Transaction
```

# Example Output

- Salary : ₹50000

- Food : ₹-5000

# Update addTransaction()

```js
transactions.push(
transaction
);

displayTransactions();
```

Now UI updates automatically.

# Step 6 — Calculate Balance

Balance equals:

- Total Income

- -

- Total Expenses

Create function:

```js
function updateBalance(){

    let balance = 0;

    transactions.forEach(

    function(transaction){

        balance +=

        transaction.amount;

    });

    document
    .getElementById(
    "balance"
    )

    .textContent =

    "Balance: ₹"

    + balance;

}
```

# Example

Transactions:

- Salary

- 50000

- Food

- -5000

- Travel

- -2000

Calculation:

- 50000

- -5000

- -2000

- =

- 43000

Display:

Balance: ₹43000

# Update addTransaction()

```js
transactions.push(
transaction
);

displayTransactions();

updateBalance();
```

# Step 7 — Add Delete Button

Inside displayTransactions():

```js
let deleteButton =

document
.createElement(
"button"
);

deleteButton.textContent =

"Delete";
```

Add click event:

```js
deleteButton.onclick =

function(){

    deleteTransaction(
        index
    );

};
```

# Create Delete Function

```js
function deleteTransaction(
index
){

    transactions.splice(

        index,

        1

    );

    displayTransactions();

    updateBalance();

}
```

# Visual Diagram

Before:

- Salary

- Food

- Travel

Delete Food

After:

- Salary

- Travel

# Step 8 — Save Data

Without Local Storage:

```text
Refresh

↓

Everything Lost
```

We need:

```text
Refresh

↓

Data Preserved
```

# Save Transactions

```js
function saveTransactions(){

    localStorage.setItem(

        "transactions",

        JSON.stringify(

            transactions

        )

    );

}
```

# Load Transactions

```js
function loadTransactions(){

    let data =

    localStorage.getItem(

        "transactions"

    );

    if(data){

        transactions =

        JSON.parse(data);

        displayTransactions();

        updateBalance();

    }

}
```

# Update addTransaction()

```js
transactions.push(
transaction
);

saveTransactions();

displayTransactions();

updateBalance();
```

# Update deleteTransaction()

```js
transactions.splice(
index,
1
);

saveTransactions();

displayTransactions();

updateBalance();
```

# Load On Startup

```js
loadTransactions();
```

# Execution Flow

```text
Add Transaction

↓

Save To Storage

↓

Refresh Page

↓

Load From Storage

↓

Display Data
```

# Testing Checklist

Test:

Add Income

Expected:

Appears In List

Test:

Add Expense

Expected:

Balance Updated

Test:

Delete Transaction

Expected:

Removed Successfully

Test:

Refresh Page

Expected:

Transactions Remain

# Common Errors

## Error 1

Forgetting Number()

Problem:

"5000" + "3000"

**Output:**

```text
50003000
```

Instead of:

8000

## Error 2

Forgetting saveTransactions()

Data disappears after refresh.

## Error 3

Wrong Property Names

Example:

transaction.money

instead of:

transaction.amount

## Error 4

Not Updating Balance

Balance remains incorrect.

# Debugging Guide

Problem:

Balance Wrong

Check:

Number()

used correctly?

Problem:

Transactions Missing

Check:

displayTransactions()

called?

Problem:

Storage Not Working

Check:

saveTransactions()

and

loadTransactions()

# Possible Improvements

Add:

- Expense Categories

- Income Categories

- Charts

- Monthly Reports

- Dark Mode

- Search Transactions

- Transaction Filters

- Export To PDF

# Portfolio Tips

Expense Trackers are excellent portfolio projects.

They demonstrate:

- CRUD Operations

- State Management

- Local Storage

- DOM Manipulation

- Financial Calculations

# What Recruiters Learn

This project shows:

- Working With Objects

- Data Management

- Business Logic

- UI Updates

- Persistent Storage

# Project Summary

In this project, you learned how to:

- Store transactions using objects.

- Manage application state.

- Calculate balances.

- Delete records.

- Use Local Storage.

- Build a practical finance application.

# Key Terms

- Transaction

- Income

- Expense

- Balance

- Array of Objects

- Local Storage

- CRUD

- State Management

- JSON.stringify()

- JSON.parse()

# Revision Notes

- Arrays of objects are useful for real-world data.

- Financial applications rely on calculations and state management.

- Local Storage preserves user data.

- CRUD operations are fundamental to many applications.

- Dynamic DOM updates improve user experience.

- Expense trackers are practical portfolio projects.

- Business logic is separated from UI logic.

- This project introduces patterns used in larger financial systems.

## Learning Objectives (recorded)

- Work with Arrays of Objects
- Perform Calculations
- Manage Application State
- Use Local Storage
- Create Dynamic Interfaces
- Build Real-World Applications
- Handle User Input
- Update the DOM Efficiently

