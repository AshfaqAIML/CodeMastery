---
lesson_id: JAVASCRIPT-MASTERY-CH04-L07
title: "Local Storage"
chapter_id: JAVASCRIPT-MASTERY-CH04
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 7
tags: "setitem,getitem,removeitem,clear,json-stringify,json-parse,browser-storage,key-value-pair,persistent-storage"
original_slug: "chapter-43-local-storage"
---

**Summary.** Imagine you are using a website. You: Add Items To CartChange ThemeSave NotesRemember Login Settings Now imagine you refresh the page. Everything disappears. That would be frustrating. Web applications need a way to store information inside the browser.…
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

# Local Storage

## Chapter Introduction

Imagine you are using a website.

You:

Add Items To CartChange ThemeSave NotesRemember Login Settings

Now imagine you refresh the page.

Everything disappears.

That would be frustrating.

Web applications need a way to store information inside the browser.

JavaScript provides:

Local Storage allows websites to save data directly inside the user's browser.

The data remains available even after:

Page RefreshBrowser RestartComputer Restart

Many modern applications use Local Storage for:

Dark Mode SettingsShopping CartsUser PreferencesDraft NotesOffline Data

## Learning Objectives

## Why Local Storage Exists

Imagine a notes application.

### User writes:

### Learn JavaScriptPractice ArraysBuild Projects

Then refreshes the page.

### Without Local Storage:

### Refresh↓Notes Lost

### With Local Storage:

### Refresh↓Notes Still Available

## What Is Local Storage?

### Simple definition:

### Local Storage=A Browser Storage SystemUsed To Save Data Permanently

## Visual Diagram

### Website↓Local Storage↓Browser Storage

## Real-Life Analogy

Think of Local Storage as a notebook.

You write information.

Close the notebook.

Open it tomorrow.

The information is still there.

### Similarly:

### Website↓Store Data↓Close Browser↓Open Browser↓Data Still Exists

## Where Is Local Storage Stored?

Inside the browser.

### Examples:

### ChromeFirefoxEdgeSafari

Each browser stores its own Local Storage data.

## Visual Diagram

### Browser├── Cookies├── Session Storage└── Local Storage

## Important Characteristics

### Local Storage:

Stores Data As StringsPersists After RefreshPersists After Browser RestartPersists Until Removed

## Local Storage Methods

### JavaScript provides:

### setItem()getItem()removeItem()clear()

## Storing Data

### Method:

```js
localStorage.setItem( key, value);
```

## Example

```js
localStorage.setItem( "name", "Kamraan");
```

## What Happens?

### Key↓name

### Value↓Kamraan

Stored inside browser storage.

## Visual Diagram

### Local Storage├── name│ └── Kamraan

## Retrieving Data

### Method:

```js
localStorage.getItem( key);
```

## Example

```js
let name =localStorage.getItem( "name");console.log(name);
```

### Output:

### Kamraan

## Visual Diagram

### Local Storage↓Find "name"↓Return Value↓Kamraan

## Complete Example

### Store:

```js
localStorage.setItem( "city", "Srinagar");
```

### Retrieve:

```js
let city =localStorage.getItem( "city");console.log(city);
```

### Output:

### Srinagar

## Updating Data

Simply store a new value using the same key.

### Example

```js
localStorage.setItem( "theme", "light");
```

### Later:

```js
localStorage.setItem( "theme", "dark");
```

### Result:

### theme↓dark

Old value replaced.

## Visual Diagram

### theme = light↓Update↓theme = dark

## Removing Data

### Method:

```js
localStorage.removeItem( key);
```

## Example

```js
localStorage.removeItem( "theme");
```

### Result:

### theme↓Deleted

## Visual Diagram

### Local Storage↓Remove Item↓Item Gone

## Clearing All Data

### Method:

```js
localStorage.clear();
```

## Example

```js
localStorage.clear();
```

### Result:

### All Local Storage Data Removed

## Visual Diagram

### Local Storage├── name├── city├── theme↓clear()↓Empty Storage

## Understanding Storage Keys

### Data is stored using:

### Key↓Value

### Example:

```js
localStorage.setItem( "language", "English");
```

### Storage:

### language↓English

## Checking Missing Values

### Example:

```js
let age =localStorage.getItem( "age");console.log(age);
```

### Output:

### null

## Why?

### Because:

### Key Does Not Exist

## Local Storage Stores Strings

### Important rule:

### Everything Is Stored As Text

### Example

```js
localStorage.setItem( "age", 24);
```

### Stored internally as:

### "24"

### not:

### 24

## Visual Diagram

### Number↓Convert To String↓Store

## Storing Objects

Local Storage cannot directly store objects.

### Wrong:

```js
let user = { name: "Kamraan"};localStorage.setItem( "user", user);
```

### Result:

### [object Object]

## Solution

### Use:

### JSON.stringify()

### Example

```js
let user = { name: "Kamraan", age: 24};localStorage.setItem( "user", JSON.stringify(user));
```

## Visual Diagram

### Object↓JSON.stringify()↓String↓Store

## Retrieving Objects

### Use:

### JSON.parse()

### Example

```js
let user = JSON.parse( localStorage.getItem( "user" ));console.log(user.name);
```

### Output:

### Kamraan

## Complete Object Flow

### Store:

```js
let user = { name: "Kamraan", age: 24};localStorage.setItem( "user", JSON.stringify(user));
```

### Retrieve:

```js
let userData =JSON.parse( localStorage.getItem( "user" ));console.log( userData.age);
```

### Output:

### 24

## Real-World Example — Dark Mode

### Save theme:

```js
localStorage.setItem( "theme", "dark");
```

### Load theme:

```js
let theme =localStorage.getItem( "theme");
```

### Result:

### User Preference Remembered

## Real-World Example — Shopping Cart

### Store:

### Selected Products

### inside:

### Even after refresh:

### Cart Remains

## Real-World Example — Notes App

### Save notes:

```js
localStorage.setItem( "notes", notes);
```

User refreshes page.

Notes remain available.

## Local Storage Limitations

Local Storage is useful but has limitations.

## Limitation 1

Only stores strings.

## Limitation 2

Storage size limited.

### Typically:

### 5MB – 10MB

depending on browser.

## Limitation 3

Not secure for sensitive data.

### Never store:

### PasswordsBank InformationSecret Tokens

## Limitation 4

Only available inside browser.

Cannot be accessed directly by servers.

## Internal Working

### Example:

```js
localStorage.setItem( "name", "Kamraan");
```

### Process:

### JavaScript↓Convert To String↓Browser Storage↓Save Data

### Retrieval:

```js
localStorage.getItem( "name");
```

### Process:

### Find Key↓Read Value↓Return String

## Common Beginner Mistakes

## Mistake 1

### Trying To Store Objects Directly

### Wrong:

```js
localStorage.setItem( "user", user);
```

### Correct:

### JSON.stringify(user)

## Mistake 2

### Forgetting JSON.parse()

Retrieved object data remains a string.

## Mistake 3

### Storing Sensitive Data

### Never store:

### PasswordsCredit Card Data

## Mistake 4

### Assuming Numbers Remain Numbers

Everything becomes text.

## Best Practices

✓ Use meaningful keys.

✓ Store objects using JSON.

✓ Parse objects when retrieving.

✓ Remove unused data.

✓ Avoid storing sensitive information.

✓ Keep storage organized.

✓ Use Local Storage for user preferences.

## Mini Exercise

- What is Local Storage?

- Where is Local Storage stored?

- What does setItem() do?

- What does getItem() do?

- Why is JSON.stringify() needed?

## Challenge Exercise

### Create a program that:

### Stores User NameStores User AgeRetrieves ValuesDisplays Values

using Local Storage.

## Real-World Scenario

### To-Do Application:

### User Adds Task↓Store Task↓Refresh Page↓Read Local Storage↓Display Tasks Again

### Without Local Storage:

### Tasks Lost

### With Local Storage:

### Tasks Persist

## Interview Preparation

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

## Chapter Summary

## Key Terms

## Revision Notes

- Local Storage stores data inside the browser.

- Data persists after refresh and restart.

- Everything is stored as strings.

- JSON is required for storing objects.

- Local Storage is useful for settings, carts, and notes.

- Avoid storing sensitive information.

- Local Storage is widely used in modern web applications.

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

