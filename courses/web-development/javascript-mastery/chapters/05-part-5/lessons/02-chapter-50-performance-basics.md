---
lesson_id: JAVASCRIPT-MASTERY-CH05-L02
title: "Performance Basics"
chapter_id: JAVASCRIPT-MASTERY-CH05
course_id: JAVASCRIPT-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "performance,rendering,dom,reflow,repaint,lazy-loading,debouncing,throttling,optimization,caching"
original_slug: "chapter-50-performance-basics"
---

**Summary.** Imagine you visit two websites. Website A: Loads InstantlySmooth AnimationsFast Responses Website B: Slow LoadingLaggy ScrollingDelayed Interactions Which website provides a better user experience? Most users prefer: Website A The reason is: Performance…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand web performance
- Understand browser rendering
- Write efficient code
- Optimize DOM operations
- Reduce unnecessary work
- Understand reflows and repaints
- Use debouncing and throttling
- Improve application responsiveness

---

# Performance Basics

## Chapter Introduction

Imagine you visit two websites.

Website A:

Loads InstantlySmooth AnimationsFast Responses

Website B:

Slow LoadingLaggy ScrollingDelayed Interactions

Which website provides a better user experience?

Most users prefer:

Website A

The reason is:

Performance

Performance is one of the most important aspects of modern web development.

Users expect websites to be:

FastResponsiveEfficient

Even a small delay can cause users to leave a website.

Professional developers spend significant effort optimizing applications to improve performance.

## Learning Objectives

## What Is Performance?

### Simple definition:

### Performance=How Fast And EfficientlyAn Application Runs

## Why Performance Matters

### Fast applications provide:

### Better User ExperienceHigher EngagementLower Bounce RateImproved Accessibility

### Slow applications cause:

### FrustrationLost UsersPoor Experience

## Visual Diagram

### Fast Website↓Happy Users↓More Engagement

### Slow Website↓Frustrated Users↓Users Leave

## Real-Life Analogy

Imagine a restaurant.

### Restaurant A:

### Order Food↓Receive Food Quickly

### Restaurant B:

### Order Food↓Wait 45 Minutes

Most customers prefer Restaurant A.

Websites work similarly.

## Browser Rendering

### To understand performance, we must understand:

### Browser Rendering

Rendering is the process of displaying a webpage on the screen.

## Simplified Rendering Process

### HTML↓DOM↓CSS↓CSSOM↓Render Tree↓Layout↓Paint↓Screen

## Visual Diagram

### HTML + CSS↓Browser Processing↓Render Page↓User Sees Content

## Understanding the DOM

The DOM is a tree representation of a webpage.

### Example:

```html
<body> <h1>Hello</h1> <p>Welcome</p></body>
```

### DOM:

### body├── h1└── p

## Why DOM Performance Matters

JavaScript often modifies the DOM.

### Example:

```js
document.getElementById( "title").textContent = "Hello";
```

Every modification requires browser work.

Too many modifications can slow applications.

## Efficient DOM Updates

### Bad:

```js
for(let i = 0; i < 1000; i++){ document.body.innerHTML += "<p>Hello</p>";}
```

### Problem:

### DOM Updates

### Better:

```js
let content = "";for(let i = 0; i < 1000; i++){ content += "<p>Hello</p>";}document.body.innerHTML =content;
```

### Benefits:

### One DOM UpdateInstead Of1000 Updates

## Visual Diagram

### Many DOM Updates↓Slower

### Single DOM Update↓Faster

## Efficient Loops

### Bad:

```js
for(let i = 0; i < array.length; i++){}
```

when length is repeatedly calculated.

### Better:

```js
const length =array.length;for(let i = 0; i < length; i++){}
```

### Benefits:

### Less Repeated Work

## Avoid Unnecessary Calculations

### Bad:

```js
calculateTax();calculateTax();calculateTax();
```

### Better:

```js
const tax =calculateTax();
```

Reuse results when possible.

## What Is Reflow?

A reflow occurs when the browser recalculates page layout.

### Example:

```js
element.style.width ="500px";
```

Browser may need to recalculate positions.

## Visual Diagram

### Layout Change↓Recalculate Layout↓Reflow

## Why Reflows Matter

### Too many reflows:

### More Work↓Slower Website

## Example

### Bad:

```js
element.style.width = "100px";element.style.height = "100px";element.style.margin = "10px";
```

Multiple changes.

### Better:

```js
element.style.cssText ="width:100px;height:100px;margin:10px;";
```

Fewer layout recalculations.

## What Is Repaint?

A repaint occurs when visual appearance changes.

### Example:

```js
element.style.color ="red";
```

Layout stays same.

Appearance changes.

## Visual Diagram

### Color Change↓Repaint

## Reflow vs Repaint

### Reflow:

### Layout Recalculation

Usually more expensive.

### Repaint:

### Visual Update Only

Usually less expensive.

## Writing Efficient Code

Efficient code performs tasks using minimal resources.

### Bad:

```js
for(let i = 0; i < 1000000; i++){ console.log(i);}
```

Unnecessary logging slows execution.

### Better:

### Process OnlyRequired Data

## Avoid Global Variables

### Bad:

```js
var total = 0;
```

Global variables remain available everywhere.

### Better:

```js
function calculate(){ let total = 0;}
```

Keep variables within appropriate scope.

## Caching DOM Elements

### Bad:

```js
document.getElementById("title");document.getElementById("title");document.getElementById("title");
```

Repeated lookup.

### Better:

```js
const title =document.getElementById( "title");
```

Reuse reference.

## Visual Diagram

### Repeated Search↓More Work

### Store Reference↓Less Work

## Lazy Loading

### Lazy loading means:

### Load ResourcesOnly When Needed

## Example

### Instead of loading:

### Images

### immediately,

load images as users scroll.

## Visual Diagram

### User Scrolls↓Image Needed↓Load Image

## Benefits

### Faster Initial LoadLower Bandwidth Usage

## Debouncing

Debouncing limits how often a function executes.

### Useful for:

### Search BoxesResize EventsInput Fields

## Problem

### User types:

### HHeHelHellHello

### Without debouncing:

### API Requests

### With debouncing:

### API Request

after typing stops.

## Visual Diagram

### Typing↓Wait↓Execute Once

## Throttling

Throttling limits execution frequency.

### Example:

### Scroll Event↓Hundreds Of Events

### Without throttling:

### Function Runs Hundreds Of Times

### With throttling:

### Run Once Every Second

## Visual Diagram

### Many Events↓Throttle↓Controlled Execution

## Optimizing Images

Large images slow websites.

### Bad:

### 10MB Image

### Better:

### Compressed Image

### Benefits:

### Faster LoadingLower Data Usage

## Minimizing JavaScript Work

### Bad:

### Run Heavy CalculationsEvery Second

### Better:

### Run Only When Necessary

## Real-World Example

### Weather App

### Bad:

### API RequestEvery Key Press

### Better:

### Debounced RequestAfter Typing Stops

## Performance Monitoring

Developers use browser tools to measure performance.

### Examples:

### Performance TabNetwork TabMemory Tab

inside browser developer tools.

## Internal Working

### Example:

```js
button.addEventListener( "click", updateUI);
```

### Process:

### User Clicks↓JavaScript Runs↓DOM Updates↓Browser Repaints↓User Sees Result

## Common Beginner Mistakes

## Mistake 1

### Repeated DOM Queries

### Bad:

### document.getElementById()

called repeatedly.

## Mistake 2

### Too Many DOM Updates

Updating DOM inside large loops.

## Mistake 3

### Ignoring Large Images

Huge assets slow loading.

## Mistake 4

### Unnecessary Calculations

Repeating expensive operations.

## Mistake 5

### Ignoring Performance Testing

Assuming code is fast without measuring.

## Best Practices

✓ Minimize DOM updates.

✓ Cache DOM references.

✓ Compress images.

✓ Use lazy loading.

✓ Use debouncing when appropriate.

✓ Use throttling for frequent events.

✓ Avoid unnecessary calculations.

✓ Measure performance regularly.

## Mini Exercise

- What is web performance?

- What is browser rendering?

- What is a reflow?

- What is a repaint?

- Why is lazy loading useful?

## Challenge Exercise

Suppose a search box sends an API request on every key press.

Explain how debouncing can improve performance.

## Real-World Scenario

### E-Commerce Website:

### Thousands Of ProductsLarge ImagesSearch FunctionalityFilters

Performance optimization ensures pages remain fast and responsive even with large amounts of data.

## Interview Preparation

### Beginner Questions

- What is web performance?

- Why is performance important?

- What is browser rendering?

- What is the DOM?

- What is a reflow?

- What is a repaint?

- What is lazy loading?

- What is debouncing?

- What is throttling?

- How can DOM performance be improved?

## Chapter Summary

## Key Terms

## Revision Notes

- Fast applications provide better user experiences.

- Minimize expensive DOM operations.

- Reflows are more expensive than repaints.

- Cache frequently used DOM elements.

- Lazy loading improves initial page speed.

- Debouncing reduces unnecessary work.

- Throttling controls event frequency.

- Performance should be measured and optimized continuously.

## Key Takeaways (recorded)

- Performance measures how efficiently an application runs.
- Browser rendering converts code into visible content.
- DOM operations can affect performance.
- Reflows and repaints impact rendering speed.
- Lazy loading improves loading times.
- Debouncing reduces unnecessary executions.
- Throttling controls frequent events.
- Performance optimization improves user experience.

