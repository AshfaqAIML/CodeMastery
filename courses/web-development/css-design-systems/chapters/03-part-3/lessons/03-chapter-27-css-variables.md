---
lesson_id: CSS-DESIGN-SYSTEMS-CH03-L03
title: "CSS Variables"
chapter_id: CSS-DESIGN-SYSTEMS-CH03
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "css-variable,custom-property,var,root,variable-scope,fallback-value,dynamic-theme,dark-mode,design-token,design-system,global-variable,local-variable,reusability,theme-switching,modern-css"
original_slug: "chapter-27-css-variables"
---

**Summary.** Before CSS Variables existed, developers often repeated the same values throughout a stylesheet. Example: If the brand color changed, every occurrence had to be updated manually. This created: Repetition Maintenance problems Increased risk of mistakes CSS…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand CSS Variables.
- Create custom properties.
- Build reusable styling systems.
- Implement dynamic themes.
- Create dark mode systems.
- Improve maintainability of CSS code.
- Build scalable design systems.

---

# CSS Variables

## Learning Objectives

## Introduction

Before CSS Variables existed, developers often repeated the same values throughout a stylesheet.

Example:

```css
.button { background: blue;}.card { border-color: blue;}.title { color: blue;}
```

If the brand color changed, every occurrence had to be updated manually.

This created:

Repetition

Maintenance problems

Increased risk of mistakes

CSS Variables solve this issue.

## What Are CSS Variables?

CSS Variables are reusable values stored inside custom properties.

### Instead of repeating values:

```css
color: blue;
```

### multiple times,

you define it once and reuse it everywhere.

## Custom Properties

### CSS Variables are officially called:

### Custom Properties

### They begin with:

### --

(two hyphens).

## Example

```css
:root { --primary-color: blue;}
```

### This creates a variable named:

### primary-color

### with a value of:

### blue

## Using Variables

### Variables are accessed using:

```js
var()
```

### Example:

```css
.button { background: var(--primary-color);}
```

### The browser replaces:

```js
var(--primary-color)
```

### with:

### blue

## Why Use Variables?

### Benefits include:

- Reusability

- Consistency

- Easier maintenance

- Dynamic theming

- Cleaner code

## Example Without Variables

```css
.button { background: blue;}.card { border-color: blue;}.heading { color: blue;}
```

## Example With Variables

```css
:root { --primary-color: blue;}.button { background: var(--primary-color);}.card { border-color: var(--primary-color);}.heading { color: var(--primary-color);}
```

The value is defined only once.

## The :root Selector

### Variables are commonly defined inside:

### :root

### Example:

```css
:root { --primary-color: #2563eb; --secondary-color: #f97316; --font-size: 16px;}
```

## Why :root?

:root represents the document root.

Variables defined here become globally available.

## Local Variables

Variables can also be defined inside specific elements.

### Example:

```css
.card { --card-color: lightblue;}
```

Only elements inside the card can access this variable.

## Variable Scope

Variables follow scope rules.

### Example:

```css
.card { --card-color: lightblue;}
```

### Available:

### Inside .card

### Not available:

### Outside .card

unless inherited.

## Fallback Values

Sometimes a variable may not exist.

### Example:

```css
color:var(--text-color, black);
```

### Meaning:

### Use --text-colorOtherwiseUse black

## Dynamic Theming

One of the biggest advantages of CSS Variables is dynamic theming.

### Instead of rewriting styles:

```css
background: black;
```

you simply change variable values.

## Light Theme

```css
:root { --bg-color: white; --text-color: black;}
```

## Usage

```css
body { background: var(--bg-color); color: var(--text-color);}
```

## Creating Dark Mode

Dark mode is one of the most common uses of CSS Variables.

## Dark Theme Variables

```css
.dark { --bg-color: #111; --text-color: white;}
```

## Shared Styles

```css
body { background: var(--bg-color); color: var(--text-color);}
```

Changing only variables updates the entire design.

## Theme Switching

### Example:

```html
<body class="dark">
```

The dark variables become active.

### Removing:

```css
class="dark"
```

returns the light theme.

## Design Systems with Variables

### Professional projects often define:

```css
:root { --primary-color; --secondary-color; --success-color; --warning-color; --error-color;}
```

### Typography:

```css
:root { --font-small; --font-medium; --font-large;}
```

### Spacing:

```css
:root { --spacing-xs; --spacing-sm; --spacing-md; --spacing-lg;}
```

This creates a centralized design system.

## Variables and Media Queries

Variables work inside Media Queries.

### Example:

```css
:root { --font-size: 16px;}
```

```css
@media (max-width: 768px) { :root { --font-size: 14px; }}
```

All elements using the variable update automatically.

## Variables and Animations

Variables can be used inside animations.

### Example:

```css
.button { background: var(--primary-color);}
```

Changing the variable updates every related element.

## Real-World Example

```css
:root { --primary: #2563eb; --radius: 12px;}
```

```css
.card { border-radius: var(--radius);}
```

```css
.button { background: var(--primary);}
```

A single update affects the entire interface.

## Common Beginner Mistakes

### Forgetting var()

### Bad:

```css
color:--primary-color;
```

### Correct:

```css
color:var(--primary-color);
```

### Inconsistent Naming

### Bad:

### --blue--main--primaryColor

Use consistent naming conventions.

### Too Many Variables

Only create variables for reusable values.

### Ignoring Scope

Local variables are not always globally available.

## Best Practices

- Define global variables inside :root.

- Use meaningful names.

- Create design tokens.

- Use variables for colors, spacing, and typography.

- Implement themes using variables.

- Avoid unnecessary variables.

- Keep naming consistent.

## Chapter Summary

## Key Terms

## Practice Questions

- What are CSS Variables?

- Why are CSS Variables useful?

- What is a Custom Property?

- Why is :root commonly used?

- How are variables accessed?

- What is a fallback value?

- How do variables help with theming?

- How can CSS Variables be used for dark mode?

- What is variable scope?

- Why are CSS Variables important in design systems?

## Hands-On Exercise

### Create a webpage containing:

- Navigation Bar

- Hero Section

- Cards

- Buttons

- Footer

### Apply:

- Global Variables

- Local Variables

- Theme Variables

- Dark Mode Variables

- Typography Variables

- Spacing Variables

### Then:

- Create a light theme.

- Create a dark theme.

- Switch themes by changing variables.

- Update colors from a single location.

- Observe how variables improve maintainability.

Analyze how CSS Variables simplify styling, theming, and large-scale project management.

## Key Takeaways (recorded)

- CSS Variables are reusable values.
- Variables are created using custom properties.
- Variables are accessed using var().
- :root provides global scope.
- Variables improve maintainability.
- Dynamic themes become easier.
- Dark mode systems often rely on variables.
- CSS Variables are a foundation of modern design systems.

