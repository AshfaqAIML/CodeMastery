---
lesson_id: CSS-DESIGN-SYSTEMS-CH02-L05
title: "Display Property"
chapter_id: CSS-DESIGN-SYSTEMS-CH02
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 5
tags: "block-element,inline-element,inline-block,display-none,display-contents,layout,visibility,width,height,flow-layout,rendering,structural-elements,inline-content,css-display"
original_slug: "chapter-17-display-property"
---

**Summary.** Every HTML element has a default display behavior. For example: The browser does not display all elements in the same way. Headings and paragraphs start on new lines. Links remain within the current line. This behavior is controlled by the CSS display…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand how browsers display elements.
- Learn the most important display values.
- Understand block and inline behavior.
- Use inline-block effectively.
- Hide elements using display properties.
- Understand the purpose of display: contents.
- Choose the correct display value for different situations.

---

# Display Property

## Learning Objectives

## Introduction

Every HTML element has a default display behavior.

For example:

```html
<h1>Heading</h1><p>Paragraph</p><a href="#">Link</a>
```

The browser does not display all elements in the same way.

Headings and paragraphs start on new lines.

Links remain within the current line.

This behavior is controlled by the CSS display property.

The display property determines:

How elements appear

How much space they occupy

How they interact with surrounding elements

Understanding display is essential before learning Flexbox and Grid.

## What is the Display Property?

The display property controls how an element is rendered in the layout.

### Example:

```css
div { display: block;}
```

The browser follows the specified display behavior.

## Common Display Values

### The most important values are:

### blockinlineinline-blocknonecontents

Each value affects layout differently.

## Block Elements

A block element starts on a new line and occupies the full available width.

### Example:

```html
<h1>Heading</h1><p>Paragraph</p>
```

Both elements appear on separate lines.

## Characteristics of Block Elements

- Start on a new line

- Occupy full available width

- Width and height can be changed

- Margins and padding work normally

## Common Block Elements

### Examples:

```html
<div></div><section></section><article></article><header></header><footer></footer><p></p><h1></h1>
```

These elements are block-level by default.

## Example

### HTML:

```html
<div>Box One</div><div>Box Two</div>
```

### CSS:

```css
div { background: lightblue;}
```

### Result:

### Box OneBox Two

Each box appears on a separate line.

## Inline Elements

Inline elements stay within the current line.

### Example:

```html
<a href="#">Home</a><a href="#">About</a><a href="#">Contact</a>
```

### Result:

### Home About Contact

The elements appear side by side.

## Characteristics of Inline Elements

- Do not start on a new line

- Occupy only necessary width

- Width cannot be set reliably

- Height cannot be set reliably

## Common Inline Elements

### Examples:

```html
<a></a><span></span><strong></strong><em></em>
```

These elements are inline by default.

## Example

### HTML:

```html
<span>One</span><span>Two</span><span>Three</span>
```

### Result:

### One Two Three

All appear on the same line.

## Block vs Inline

### Block:

### ElementElementElement

### Inline:

### Element Element Element

## Example

```css
div { display: block;}
```

### Creates:

### Separate lines

```css
span { display: inline;}
```

### Creates:

### Same line

## Inline-Block Elements

inline-block combines features of both block and inline elements.

### Example:

```css
.card { display: inline-block;}
```

## Characteristics

- Appears on the same line as neighboring elements

- Width can be controlled

- Height can be controlled

- Margins and padding work properly

## Example

### HTML:

```html
<div class="card">Card 1</div><div class="card">Card 2</div><div class="card">Card 3</div>
```

### CSS:

```css
.card { display: inline-block; width: 200px;}
```

### Result:

### Card1 Card2 Card3

while still allowing custom widths.

## Common Uses

### Before Flexbox existed, inline-block was widely used for:

- Navigation menus

- Card layouts

- Galleries

Today, Flexbox is usually preferred.

## Display None

### The value:

```css
display: none;
```

removes an element from the layout entirely.

### Example:

```css
.ad-banner { display: none;}
```

## Result

### The element:

- Is not visible

- Occupies no space

- Does not affect layout

## Example

### HTML:

```html
<p>Paragraph One</p><p class="hidden"> Hidden Paragraph</p><p>Paragraph Two</p>
```

### CSS:

```css
.hidden { display: none;}
```

### Result:

### Paragraph OneParagraph Two

The hidden paragraph disappears completely.

## Common Uses

- Mobile menus

- Modals

- Dynamic interfaces

- Conditional content

## Visibility vs Display

### Example:

```css
visibility: hidden;
```

The element becomes invisible but still occupies space.

### Example:

```css
display: none;
```

The element disappears entirely.

## Comparison

### Visibility Hidden:

### [Empty Space Remains]

### Display None:

### No Space Remains

## Display Contents

### A newer CSS value:

```css
display: contents;
```

removes the element's box while preserving its children.

## Example

### HTML:

```html
<div class="wrapper"> <h2>Title</h2> <p>Content</p></div>
```

### CSS:

```css
.wrapper { display: contents;}
```

The wrapper box disappears, but its children remain visible.

## Use Cases

- Advanced layouts

- Grid systems

- Semantic HTML structures

It is used less frequently than other display values.

## Changing Default Display Behavior

The display property allows elements to behave differently.

## Making a Block Element Inline

### HTML:

```html
<div>One</div><div>Two</div>
```

### CSS:

```css
div { display: inline;}
```

### Result:

### One Two

## Making an Inline Element Block

### HTML:

```html
<a href="#">Home</a>
```

### CSS:

```css
a { display: block;}
```

The link occupies an entire line.

## Practical Example: Navigation Menu

### HTML:

```html
<ul><li>Home</li><li>About</li><li>Contact</li></ul>
```

### CSS:

```css
li { display: inline-block; margin-right: 20px;}
```

### Result:

### Home About Contact

## Practical Example: Buttons

### HTML:

```html
<a href="#" class="btn"> Click Me</a>
```

### CSS:

```css
.btn { display: inline-block; padding: 12px 24px;}
```

This allows proper button sizing.

## Practical Example: Card Grid

### HTML:

```html
<div class="card">1</div><div class="card">2</div><div class="card">3</div>
```

### CSS:

```css
.card { display: inline-block; width: 250px;}
```

Cards appear side by side.

## Common Beginner Mistakes

## Using Inline When Width Is Needed

### Bad:

```css
span { display: inline; width: 200px;}
```

Width will not behave as expected.

## Forgetting Display None Removes Space

Many beginners expect hidden elements to preserve layout.

## Using Inline-Block for Complex Layouts

### Modern projects usually prefer:

- Flexbox

- Grid

for advanced layouts.

## Confusing Visibility and Display

### Remember:

```css
visibility: hidden;
```

keeps space.

```css
display: none;
```

removes space.

## Best Practices

- Use block elements for structural content.

- Use inline elements for text-level content.

- Use inline-block when width control is required.

- Use display none for dynamic interfaces.

- Prefer Flexbox and Grid for modern layouts.

- Keep display behavior predictable.

## Chapter Summary

## Key Terms

## Practice Questions

- What does the display property control?

- What is the difference between block and inline elements?

- Why can't inline elements reliably use width and height?

- What are the advantages of inline-block?

- What does display: none do?

- What is the difference between visibility: hidden and display: none?

- What does display: contents do?

- How can a block element be made inline?

- When should inline-block be used?

- Why are Flexbox and Grid preferred for modern layouts?

## Hands-On Exercise

### Create a webpage containing:

- Headings

- Paragraphs

- Links

- Buttons

- Cards

### Apply:

- display: block

- display: inline

- display: inline-block

- display: none

- display: contents

Observe how each display value changes element behavior and layout. Experiment with width, height, margins, and padding to understand the differences between display modes.

## Key Takeaways (recorded)

- The display property controls element behavior.
- Block elements occupy full width and start new lines.
- Inline elements stay within the current line.
- Inline-block combines inline and block features.
- Display none removes elements from the layout.
- Display contents removes the element box while keeping children.
- Display values can override default element behavior.
- Understanding display is essential before learning Flexbox and Grid.

