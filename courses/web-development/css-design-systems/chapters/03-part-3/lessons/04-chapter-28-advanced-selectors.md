---
lesson_id: CSS-DESIGN-SYSTEMS-CH03-L04
title: "Advanced Selectors"
chapter_id: CSS-DESIGN-SYSTEMS-CH03
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 4
tags: "attribute-selector,pseudo-class,pseudo-element,hover,focus,active,nth-child,first-child,last-child,before,after,selection,placeholder,is,has"
original_slug: "chapter-28-advanced-selectors"
---

**Summary.** Selectors are one of the most important parts of CSS. They determine: Which elements receive styles How styles are applied How components are customized Basic selectors include: element.class#id Modern CSS provides much more powerful selector capabilities.…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand advanced CSS selectors.
- Use Attribute Selectors effectively.
- Work with Pseudo-Classes.
- Use Pseudo-Elements.
- Apply modern selector techniques.
- Write cleaner and more maintainable CSS.
- Reduce unnecessary HTML classes.

---

# Advanced Selectors

## Learning Objectives

## Introduction

Selectors are one of the most important parts of CSS.

They determine:

Which elements receive styles

How styles are applied

How components are customized

Basic selectors include:

element.class#id

Modern CSS provides much more powerful selector capabilities.

These advanced selectors help developers:

Target specific elements

Reduce HTML clutter

Create interactive effects

Build scalable CSS architectures

## Attribute Selectors

Attribute Selectors target elements based on their HTML attributes.

### Instead of:

```html
<button class="primary">
```

you can target attributes directly.

## Basic Attribute Selector

### Example:

```css
input[type="text"] { border: 1px solid gray;}
```

### Targets:

```html
<input type="text">
```

Only text inputs receive the style.

## Why Attribute Selectors Matter

### Useful for:

- Forms

- Accessibility

- Data attributes

- External links

- Custom components

## Targeting Specific Attributes

### Example:

```css
input[type="email"] { border-color: blue;}
```

### Targets:

```html
<input type="email">
```

## Password Fields

```css
input[type="password"] { border-color: red;}
```

Targets password inputs only.

## Attribute Exists Selector

Targets elements that contain a specific attribute.

### Example:

```css
[required] { border: 2px solid red;}
```

### Targets:

```html
<input required>
```

## Exact Match Selector

### Example:

```css
a[target="_blank"] { color: green;}
```

### Targets:

```html
<a target="_blank">
```

only.

## Begins With Selector

### Example:

```css
a[href^="https"] { color: green;}
```

### The symbol:

### ^=

### means:

### Starts With

## Example

### Targets:

```html
<a href="https://example.com">
```

## Ends With Selector

### Example:

```css
a[href$=".pdf"] { color: red;}
```

### The symbol:

### $=

### means:

### Ends With

### Targets:

```html
<a href="guide.pdf">
```

## Contains Selector

### Example:

```css
a[href*="github"] { color: black;}
```

### The symbol:

### *=

### means:

### Contains

### Targets:

```html
<a href="https://github.com">
```

## Data Attribute Selectors

### Modern applications frequently use:

```html
<div data-theme="dark">
```

### CSS:

```css
[data-theme="dark"] { background: black; color: white;}
```

Very common in JavaScript frameworks.

## Understanding Pseudo-Classes

Pseudo-Classes target elements in a particular state.

### Example:

### button:hover

Targets a button while the mouse is hovering over it.

## Hover

### Example:

```css
button:hover { background: blue;}
```

The style appears when the cursor moves over the button.

## Active

### Example:

```css
button:active { transform: scale(0.95);}
```

Applied while the button is being clicked.

## Focus

### Example:

```css
input:focus { outline: 2px solid blue;}
```

Applied when the element receives focus.

## Why Focus Matters

### Important for:

- Accessibility

- Keyboard navigation

- Forms

## Visited

### Example:

```css
a:visited { color: purple;}
```

Styles previously visited links.

## First Child

### Example:

```css
li:first-child { font-weight: bold;}
```

Targets the first child element.

## Example

### HTML:

```html
<ul> <li>Item 1</li> <li>Item 2</li> <li>Item 3</li></ul>
```

### Only:

### Item 1

receives the style.

## Last Child

### Example:

```css
li:last-child { color: red;}
```

Targets the final child element.

## nth-child()

One of the most powerful pseudo-classes.

### Example:

```css
li:nth-child(2) { color: blue;}
```

Targets the second item.

## Alternating Rows

### Example:

```css
tr:nth-child(even) { background: #f5f5f5;}
```

Creates striped tables.

### Odd rows:

### tr:nth-child(odd)

## Not Selector

### Example:

```css
button:not(.primary) { opacity: 0.8;}
```

### Targets buttons that do not have the class:

### primary

## Empty Selector

### Example:

```css
div:empty { display: none;}
```

Targets empty elements.

## Checked Selector

### Example:

```css
input:checked { accent-color: green;}
```

Targets checked checkboxes and radio buttons.

## Disabled Selector

### Example:

```css
button:disabled { opacity: 0.5;}
```

Targets disabled buttons.

## Understanding Pseudo-Elements

Pseudo-Elements target specific parts of an element.

### They begin with:

### ::

(double colon).

## Before

### Example:

```css
h1::before { content: "★ ";}
```

### Result:

### ★ Heading

The star appears before the text.

## After

### Example:

```css
h1::after { content: " ✓";}
```

### Result:

### Heading ✓

## Why Before and After Matter

### Common uses:

- Icons

- Decorative elements

- Labels

- Visual indicators

Without adding extra HTML.

## First Letter

### Example:

```css
p::first-letter { font-size: 3rem;}
```

Creates magazine-style drop caps.

## First Line

### Example:

```css
p::first-line { font-weight: bold;}
```

Styles only the first line.

## Selection

### Example:

```css
::selection { background: yellow;}
```

Changes text highlighting appearance.

## Placeholder

### Example:

```css
input::placeholder { color: gray;}
```

Styles placeholder text.

## Marker

### Example:

```css
li::marker { color: red;}
```

Styles list bullets or numbers.

## Modern Selector Techniques

Modern CSS includes several powerful selectors.

## :is()

Reduces repetition.

### Without:

```css
h1,h2,h3 { color: blue;}
```

### With:

```css
:is(h1, h2, h3) { color: blue;}
```

Cleaner and easier to maintain.

## :where()

### Similar to:

### :is()

but contributes zero specificity.

### Example:

```css
:where(section, article) { margin-bottom: 2rem;}
```

Useful in large projects.

## :has()

Often called the parent selector.

### Example:

```css
.card:has(img) { border: 1px solid gray;}
```

Targets cards containing images.

## Why :has() Is Important

### Before:

### JavaScript Often Required

### Now:

### Pure CSS Solution

for many use cases.

## Example: Form Validation

```css
form:has(input:invalid) { border: 2px solid red;}
```

The form reacts when invalid inputs exist.

## Example: Card Layout

```css
.card:has(.featured) { background: gold;}
```

Featured cards automatically receive special styling.

## Combining Advanced Selectors

### Example:

```css
.card:hover::before { content: "New";}
```

### Combines:

- Class Selector

- Hover Pseudo-Class

- Before Pseudo-Element

## Real-World Example

```css
a[target="_blank"]::after { content: " ↗";}
```

External links automatically display an icon.

## Real-World Example

```css
table tr:nth-child(even) { background: #f5f5f5;}
```

Creates professional table designs.

## Common Beginner Mistakes

### Overusing IDs

### Bad:

### #header

Classes are usually more reusable.

### Excessive Selector Complexity

### Bad:

### body div section article p span

Difficult to maintain.

### Ignoring Accessibility States

### Always style:

### :focus

for keyboard users.

### Using Extra HTML Unnecessarily

Pseudo-elements often eliminate the need for extra markup.

## Best Practices

- Use Attribute Selectors for forms and metadata.

- Use Pseudo-Classes for interactions.

- Use Pseudo-Elements for decorative content.

- Style focus states properly.

- Use :is() and :where() to reduce repetition.

- Use :has() when appropriate.

- Keep selectors readable and maintainable.

## Chapter Summary

## Key Terms

## Practice Questions

- What is an Attribute Selector?

- What does [type="text"] target?

- What is a Pseudo-Class?

- What is the difference between :hover and :focus?

- What does nth-child() do?

- What is a Pseudo-Element?

- What is the purpose of ::before?

- What is the difference between :is() and :where()?

- Why is :has() considered powerful?

- How can advanced selectors reduce HTML complexity?

## Hands-On Exercise

### Create a webpage containing:

- Navigation Links

- Forms

- Tables

- Cards

- Lists

### Apply:

- Attribute Selectors

- Pseudo-Classes

- Pseudo-Elements

- :is()

- :where()

- :has()

### Then:

- Style form inputs based on type.

- Add hover and focus effects.

- Create striped tables using nth-child().

- Add icons using ::before and ::after.

- Highlight cards using :has().

Analyze how advanced selectors improve flexibility, reduce HTML complexity, and create more maintainable CSS.

## Key Takeaways (recorded)

- Attribute Selectors target HTML attributes.
- Pseudo-Classes target element states.
- Pseudo-Elements target parts of elements.
- :hover, :focus, and :active are widely used.
- ::before and ::after create content without extra HTML.
- :is() reduces selector repetition.
- :where() helps manage specificity.
- :has() enables powerful parent-based styling.
- Advanced selectors improve maintainability and flexibility.

