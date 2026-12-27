---
lesson_id: CSS-DESIGN-SYSTEMS-CH02-L07
title: "Flexbox Fundamentals"
chapter_id: CSS-DESIGN-SYSTEMS-CH02
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 7
tags: "flexbox,flex-container,flex-item,main-axis,cross-axis,flex-direction,justify-content,align-items,gap,flex-grow,flex-shrink,flex-basis,flex-shorthand,responsive-layout,one-dimensional-layout"
original_slug: "chapter-19-flexbox-fundamentals"
---

**Summary.** Before Flexbox, creating layouts was difficult. Developers often used: Tables Floats Inline-block hacks Complex positioning These approaches frequently caused: Alignment issues Responsive design problems Difficult maintenance To solve these problems, CSS…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand why Flexbox was created.
- Learn the concepts of flex containers and flex items.
- Understand the main axis and cross axis.
- Align items horizontally and vertically.
- Control spacing and distribution of elements.
- Use flex-grow, flex-shrink, and flex-basis.
- Build modern responsive layouts using Flexbox.

---

# Flexbox Fundamentals

## Learning Objectives

## Introduction

Before Flexbox, creating layouts was difficult.

Developers often used:

Tables

Floats

Inline-block hacks

Complex positioning

These approaches frequently caused:

Alignment issues

Responsive design problems

Difficult maintenance

To solve these problems, CSS introduced Flexbox (Flexible Box Layout).

Flexbox is a one-dimensional layout system designed for arranging elements in:

Rows

Columns

It makes alignment and spacing significantly easier.

Today, Flexbox is one of the most important layout tools in modern web development.

## What is Flexbox?

### Flexbox is a layout system that allows elements to:

- Grow

- Shrink

- Align

- Distribute space automatically

Instead of manually calculating positions, Flexbox lets the browser handle layout intelligently.

## Flexbox Terminology

### Flexbox consists of two major components:

### Flex ContainerFlex Items

## Flex Container

A flex container is the parent element that activates Flexbox.

### Example:

```html
<div class="container"> <div>Item 1</div> <div>Item 2</div> <div>Item 3</div></div>
```

### CSS:

```css
.container { display: flex;}
```

The parent becomes a flex container.

## Flex Items

All direct children of a flex container become flex items.

### Example:

```html
<div class="container"> <div>Item 1</div> <div>Item 2</div> <div>Item 3</div></div>
```

### Items:

### Item 1Item 2Item 3

become flex items automatically.

## First Flexbox Example

### HTML:

```html
<div class="container"> <div>One</div> <div>Two</div> <div>Three</div></div>
```

### CSS:

```css
.container { display: flex;}
```

### Result:

### One Two Three

The items appear side by side.

## Default Flex Direction

### When Flexbox is activated:

```css
display: flex;
```

### the default direction is:

### row

Items are arranged horizontally.

## Understanding Axes

### Flexbox uses two axes:

### Main AxisCross Axis

Understanding these axes is critical.

## Main Axis

The primary direction of layout.

### Default:

### Left → Right

### when:

```css
flex-direction: row;
```

## Cross Axis

Perpendicular to the main axis.

### Default:

### Top ↓ Bottom

### when:

```css
flex-direction: row;
```

## Visualization

### Main Axis←────────────→Item Item Item ↓ ↓Cross Axis

Most Flexbox properties operate along one of these axes.

## flex-direction

Controls the direction of flex items.

## Row

### Default:

```css
flex-direction: row;
```

### Result:

### Item1 Item2 Item3

## Row Reverse

```css
flex-direction: row-reverse;
```

### Result:

### Item3 Item2 Item1

## Column

```css
flex-direction: column;
```

### Result:

### Item1Item2Item3

## Column Reverse

```css
flex-direction: column-reverse;
```

### Result:

### Item3Item2Item1

## Example

```css
.container { display: flex; flex-direction: column;}
```

Items stack vertically.

## Justify Content

Controls alignment along the main axis.

## Flex Start

### Default:

```css
justify-content: flex-start;
```

### Result:

### Item1 Item2 Item3

Items begin at the start.

## Center

```css
justify-content: center;
```

### Result:

### Item1 Item2 Item3

Centered horizontally.

## Flex End

```css
justify-content: flex-end;
```

### Result:

### Item1 Item2 Item3

Items move to the end.

## Space Between

```css
justify-content: space-between;
```

### Result:

### Item1 Item2 Item3

Equal space between items.

## Space Around

```css
justify-content: space-around;
```

### Result:

### Item1 Item2 Item3

Space surrounds each item.

## Space Evenly

```css
justify-content: space-evenly;
```

### Result:

### Item1 Item2 Item3

All spaces become equal.

## Example

```css
.container { display: flex; justify-content: center;}
```

Items appear in the center.

## Align Items

Controls alignment along the cross axis.

## Stretch

### Default:

```css
align-items: stretch;
```

Items stretch to fill available space.

## Flex Start

```css
align-items: flex-start;
```

Items align at the top.

## Center

```css
align-items: center;
```

Items align vertically in the center.

## Flex End

```css
align-items: flex-end;
```

Items align at the bottom.

## Example

```css
.container { display: flex; height: 300px; align-items: center;}
```

Items become vertically centered.

## Perfect Centering

One of Flexbox's greatest advantages is easy centering.

### Example:

```css
.container { display: flex; justify-content: center; align-items: center;}
```

### Result:

### Perfect Horizontal CenterPerfect Vertical Center

Very common in modern web design.

## Gap Property

Creates spacing between flex items.

### Example:

```css
.container { display: flex; gap: 20px;}
```

### Result:

### Item1 Item2 Item3

with 20px spacing.

## Why Gap Is Better

### Instead of:

```css
margin-right: 20px;
```

### you can use:

```css
gap: 20px;
```

which is cleaner and easier to maintain.

## Understanding Flex Grow

The flex-grow property controls how items expand.

### Example:

```css
.item { flex-grow: 1;}
```

The item grows to fill available space.

## Example

### HTML:

```html
<div class="container"> <div class="item">1</div> <div class="item">2</div> <div class="item">3</div></div>
```

### CSS:

```css
.container { display: flex;}.item { flex-grow: 1;}
```

### Result:

### |----1----|----2----|----3----|

All items receive equal space.

## Different Growth Values

### Example:

```css
.item1 { flex-grow: 1;}.item2 { flex-grow: 2;}
```

### Result:

### Item2 becomes twice as wideas Item1

because it receives twice the available space.

## Understanding Flex Shrink

Controls how items shrink when space becomes limited.

### Example:

```css
flex-shrink: 1;
```

Default behavior.

Items shrink if necessary.

## Prevent Shrinking

```css
flex-shrink: 0;
```

The item keeps its size.

### Useful for:

- Logos

- Buttons

- Icons

## Understanding Flex Basis

Defines the initial size of a flex item.

### Example:

```css
flex-basis: 300px;
```

The item starts at 300px before growth or shrinking occurs.

## Example

```css
.card { flex-basis: 250px;}
```

Each card begins at 250px.

## The Flex Shorthand

### Instead of:

```css
flex-grow: 1;flex-shrink: 1;flex-basis: 200px;
```

### you can write:

```css
flex: 1 1 200px;
```

This is a common professional practice.

## Practical Example: Navigation Bar

### HTML:

```html
<nav> <a>Home</a> <a>About</a> <a>Services</a> <a>Contact</a></nav>
```

### CSS:

```css
nav { display: flex; gap: 20px;}
```

Creates a horizontal navigation menu.

## Practical Example: Centered Hero Section

### CSS:

```css
.hero { display: flex; justify-content: center; align-items: center; height: 100vh;}
```

Content becomes perfectly centered.

## Practical Example: Equal Cards

### CSS:

```css
.cards { display: flex; gap: 20px;}.card { flex-grow: 1;}
```

Cards automatically share available space.

## Common Beginner Mistakes

## Forgetting Display Flex

### Bad:

```css
justify-content: center;
```

### Without:

```css
display: flex;
```

nothing happens.

## Confusing Axes

### Remember:

### justify-content=Main Axis

### align-items=Cross Axis

## Using Margins Instead of Gap

### Modern Flexbox layouts often use:

### gap

instead.

## Overusing Fixed Widths

Flexbox works best when allowed to distribute space naturally.

## Best Practices

- Use Flexbox for one-dimensional layouts.

- Use gap for spacing.

- Prefer flexible sizing.

- Learn the difference between main and cross axes.

- Use flex-grow carefully.

- Use Flexbox for navigation bars, cards, toolbars, and alignment tasks.

## Chapter Summary

## Key Terms

## Practice Questions

- What is Flexbox?

- What is a flex container?

- What are flex items?

- What is the difference between the main axis and cross axis?

- What does justify-content control?

- What does align-items control?

- What is the purpose of gap?

- What does flex-grow do?

- What does flex-shrink do?

- What is flex-basis?

## Hands-On Exercise

### Create a webpage containing:

- A navigation bar

- Three cards

- A hero section

- A button group

### Apply:

- display: flex

- flex-direction

- justify-content

- align-items

- gap

- flex-grow

- flex-shrink

- flex-basis

Experiment with different values and observe how Flexbox automatically handles alignment, spacing, and responsiveness.

## Key Takeaways (recorded)

- Flexbox is a modern layout system.
- A flex container uses display: flex.
- Direct children become flex items.
- Flexbox uses a main axis and a cross axis.
- flex-direction controls layout direction.
- justify-content aligns items along the main axis.
- align-items aligns items along the cross axis.
- gap creates spacing between items.
- flex-grow controls expansion.
- flex-shrink controls shrinking.

