---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L05
title: "CALCULATOR PROJECT"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 5
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-29-calculator-project"
---

**Summary.** This project builds a basic calculator using HTML, CSS, and JavaScript. It demonstrates: DOM manipulation Event handling Working with user input Implementing logic This is a common beginner project and useful for interviews.
**Prerequisites.** None recorded.

---

# CALCULATOR PROJECT

## Introduction

This project builds a basic calculator using HTML, CSS, and JavaScript. It demonstrates:

DOM manipulation

Event handling

Working with user input

Implementing logic

This is a common beginner project and useful for interviews.

## Problem Statement

### Create a calculator that can:

- Perform addition, subtraction, multiplication, division

- Take input from buttons

- Display result

## Project Structure

### project/│├── index.html├── style.css└── script.js

## Step 1: HTML Structure

<!DOCTYPE html><html><head> <title>Calculator</title></head><body><h2>Calculator</h2><input type="text" id="display" readonly><br><button onclick="appendValue('7')">7</button><button onclick="appendValue('8')">8</button><button onclick="appendValue('9')">9</button><button onclick="appendValue('/')">/</button><br><button onclick="appendValue('4')">4</button><button onclick="appendValue('5')">5</button><button onclick="appendValue('6')">6</button><button onclick="appendValue('*')">*</button><br><button onclick="appendValue('1')">1</button><button onclick="appendValue('2')">2</button><button onclick="appendValue('3')">3</button><button onclick="appendValue('-')">-</button><br><button onclick="appendValue('0')">0</button><button onclick="clearDisplay()">C</button><button onclick="calculate()">=</button><button onclick="appendValue('+')">+</button><script src="script.js"></script></body></html>

## Step 2: JavaScript Logic

```js
let display = document.getElementById("display");function appendValue(value) { display.value += value;}function clearDisplay() { display.value = "";}function calculate() { try { display.value = eval(display.value); } catch { display.value = "Error"; }}
```

## Explanation

- appendValue → adds numbers/operators

- clearDisplay → clears input

- calculate → evaluates expression

## Output

### User clicks buttons → values appear in display

### Press "=" → result is shown

## Step 3: Basic Styling (Optional)

```js
body { font-family: Arial;}button { width: 50px; height: 40px; margin: 5px;}
```

## Improved Version (Without eval)

### Using safer approach:

```js
function calculate() { let exp = display.value; let result = Function("return " + exp)(); display.value = result;}
```

## Adding Keyboard Support

```js
document.addEventListener("keydown", function(e) { if (!isNaN(e.key) || "+-*/.".includes(e.key)) { appendValue(e.key); } if (e.key === "Enter") { calculate(); } if (e.key === "Backspace") { display.value = display.value.slice(0, -1); }});
```

## Real-World Enhancements

- Add decimal support

- Add history

- Add scientific functions

- Add UI improvements

## Common Mistakes

- Using eval without validation

- Not handling invalid expressions

- Not clearing display properly

- Ignoring keyboard input

- Poor UI layout

## Interview Questions

- How does calculator logic work?

- Why is eval risky?

- How to handle invalid input?

- How to improve calculator?

- How to add keyboard support?

## Practice Exercises

- Add decimal support

- Add backspace button

- Add square root function

- Improve UI

- Prevent invalid input

## Mini Practice Task

### Modify calculator:

- Add "%" operator

- Handle percentage

## Challenge Task

### Build advanced calculator:

- History tracking

- Dark mode

- Keyboard support

- Error handling

