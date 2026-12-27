---
lesson_id: CSS-DESIGN-SYSTEMS-CH02-L08
title: "CSS Grid Fundamentals"
chapter_id: CSS-DESIGN-SYSTEMS-CH02
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 8
tags: "css-grid,grid-container,grid-item,grid-track,column,row,fraction-unit-fr,gap,repeat,minmax,auto-fit,responsive-grid,two-dimensional-layout,dashboard-layout,gallery-layout"
original_slug: "chapter-20-css-grid-fundamentals"
---

**Summary.** Flexbox is excellent for arranging items in a single direction: Row Column However, many layouts require control over both: Rows Columns Examples: Dashboards Magazine layouts Photo galleries Admin panels E-commerce product grids For these types of layouts,…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand why CSS Grid was created.
- Learn the difference between Flexbox and Grid.
- Create grid containers and grid items.
- Build layouts using rows and columns.
- Control spacing using gaps.
- Create responsive grid layouts.
- Build professional two-dimensional layouts.

---

# CSS Grid Fundamentals

## Learning Objectives

## Introduction

Flexbox is excellent for arranging items in a single direction:

Row

Column

However, many layouts require control over both:

Rows

Columns

Examples:

Dashboards

Magazine layouts

Photo galleries

Admin panels

E-commerce product grids

For these types of layouts, CSS Grid is often a better choice.

CSS Grid is a two-dimensional layout system.

It allows developers to control:

Horizontal placement

Vertical placement

simultaneously.

Grid is one of the most powerful features in modern CSS.

## Why CSS Grid Exists

### Before Grid, developers often used:

- Floats

- Tables

- Positioning

- Complex Flexbox structures

These approaches could become difficult to manage.

Grid was created to provide a simpler and more powerful solution.

## Flexbox vs Grid

### Flexbox

### Best for:

### One-Dimensional Layouts

### Examples:

- Navigation bars

- Toolbars

- Menus

- Button groups

### Grid

### Best for:

### Two-Dimensional Layouts

### Examples:

- Dashboards

- Galleries

- Complex page layouts

## Visual Comparison

### Flexbox:

### Item Item Item Item

Single direction.

### Grid:

### Item Item ItemItem Item ItemItem Item Item

Rows and columns together.

## Understanding Grid Containers

A grid layout begins with a grid container.

### Example:

```html
<div class="container"> <div>1</div> <div>2</div> <div>3</div></div>
```

### CSS:

```css
.container { display: grid;}
```

The parent becomes a grid container.

## Understanding Grid Items

All direct children become grid items.

### Example:

```html
<div class="container"> <div>Card 1</div> <div>Card 2</div> <div>Card 3</div></div>
```

Each child automatically becomes a grid item.

## Your First Grid Layout

### HTML:

```html
<div class="container"> <div>One</div> <div>Two</div> <div>Three</div></div>
```

### CSS:

```css
.container { display: grid; grid-template-columns: 200px 200px 200px;}
```

### Result:

### One Two Three

Three columns are created.

## Understanding Columns

### Columns are defined using:

### grid-template-columns

This property controls horizontal tracks.

## Example

```css
grid-template-columns:200px200px200px;
```

### Creates:

### |200|200|200|

Three equal columns.

## Fractional Units (fr)

### One of Grid's most powerful features is the:

### fr

unit.

It represents a fraction of available space.

## Example

```css
grid-template-columns:1fr1fr1fr;
```

### Result:

### |----|----|----|

Each column receives equal space.

## Why fr Is Useful

### Instead of:

### 33%33%33%

### you can use:

### 1fr1fr1fr

which is cleaner and easier to maintain.

## Different Fraction Values

### Example:

```css
grid-template-columns:1fr2fr1fr;
```

### Result:

### |---|------|---|

The middle column becomes twice as large.

## Understanding Rows

### Rows are defined using:

### grid-template-rows

## Example

```css
grid-template-rows:100px100px100px;
```

Creates three rows.

## Visualization

-------------Row 1--------------------------Row 2--------------------------Row 3-------------

## Creating a Grid

### Example:

```css
.container { display: grid; grid-template-columns: 1fr 1fr 1fr; grid-template-rows: 150px 150px;}
```

### Result:

### |----|----|----||----|----|----|

Two rows and three columns.

## Gap Property

Grid uses the same gap property as Flexbox.

### Example:

```css
.container { display: grid; gap: 20px;}
```

## Result

### Item Item ItemItem Item Item

with consistent spacing.

## Why Gap Is Important

### Without gap:

### Items touch each other

### With gap:

### Clean spacing

Improves readability and design.

## Building a Simple Grid Layout

### HTML:

```html
<div class="gallery"> <div>1</div> <div>2</div> <div>3</div> <div>4</div> <div>5</div> <div>6</div></div>
```

### CSS:

```css
.gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;}
```

### Result:

### 2 34 5 6

## Understanding Repeat()

### Instead of:

### 1fr 1fr 1fr

### you can write:

### repeat(3, 1fr)

### Meaning:

### Repeat 3 times

This is cleaner and more scalable.

## Example

```css
grid-template-columns:repeat(4, 1fr);
```

Creates four equal columns.

## Responsive Grids

### A common modern pattern:

```css
grid-template-columns:repeat(auto-fit,minmax(250px, 1fr));
```

This creates highly responsive layouts.

## Understanding Minmax()

### Example:

### minmax(250px, 1fr)

### Meaning:

### Minimum = 250pxMaximum = 1fr

The column never becomes smaller than 250px.

## Auto-Fit

### auto-fit

automatically determines how many columns fit in available space.

## Example

### Desktop:

### Card Card Card Card

### Tablet:

### Card CardCard Card

### Mobile:

### CardCardCard

No media queries required.

## Aligning Grid Items

Grid provides alignment properties similar to Flexbox.

## justify-items

Controls horizontal alignment.

### Example:

```css
justify-items: center;
```

Items align horizontally within cells.

## align-items

Controls vertical alignment.

### Example:

```css
align-items: center;
```

Items align vertically.

## Example

```css
.container { display: grid; justify-items: center; align-items: center;}
```

Items become centered inside their grid cells.

## Real-World Example: Product Grid

### HTML:

```html
<div class="products"> <div class="product"> Product 1 </div> <div class="product"> Product 2 </div> <div class="product"> Product 3 </div></div>
```

### CSS:

```css
.products { display: grid; grid-template-columns: repeat( auto-fit, minmax(250px, 1fr) ); gap: 20px;}
```

Used frequently in e-commerce websites.

## Real-World Example: Dashboard Cards

```css
.dashboard { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;}
```

Creates a dashboard with four equal columns.

## Real-World Example: Image Gallery

```css
.gallery { display: grid; grid-template-columns: repeat( auto-fit, minmax(200px, 1fr) ); gap: 15px;}
```

Images automatically reorganize as the screen size changes.

## Common Beginner Mistakes

## Using Fixed Columns Everywhere

### Bad:

```css
grid-template-columns:300px 300px 300px;
```

May break on smaller screens.

## Forgetting Gap

Items become crowded.

## Overusing Media Queries

Grid's responsive features often reduce the need for many breakpoints.

## Using Grid for Simple Alignment

Flexbox may be simpler for one-dimensional layouts.

## Flexbox vs Grid Revisited

### Use Flexbox when:

- Layout is primarily a row.

- Layout is primarily a column.

- Alignment is the main goal.

### Use Grid when:

- Rows and columns are both important.

- Building dashboards.

- Creating galleries.

- Creating page layouts.

## Best Practices

- Use Grid for two-dimensional layouts.

- Use fr units instead of fixed widths when possible.

- Use gap for spacing.

- Learn repeat() and minmax().

- Build responsive grids using auto-fit.

- Combine Grid and Flexbox when appropriate.

## Chapter Summary

## Key Terms

## Practice Questions

- What is CSS Grid?

- How does Grid differ from Flexbox?

- What is a grid container?

- What is a grid item?

- What does the fr unit represent?

- Why is gap useful?

- What does repeat() do?

- What is the purpose of minmax()?

- What does auto-fit do?

- When should Grid be preferred over Flexbox?

## Hands-On Exercise

### Create a webpage containing:

- A product grid

- An image gallery

- A dashboard card section

- A team member section

### Apply:

- display: grid

- grid-template-columns

- grid-template-rows

- fr

- gap

- repeat()

- minmax()

- auto-fit

### Then:

- Test on desktop.

- Test on tablet.

- Test on mobile.

- Observe automatic column adjustments.

- Compare fixed-width grids with responsive grids.

Analyze how CSS Grid simplifies the creation of modern, responsive two-dimensional layouts.

## Key Takeaways (recorded)

- CSS Grid is a two-dimensional layout system.
- Grid containers use display: grid.
- Direct children become grid items.
- Columns are defined with grid-template-columns.
- Rows are defined with grid-template-rows.
- fr units distribute available space.
- gap creates spacing between items.
- repeat() simplifies grid definitions.
- minmax() enables responsive sizing.
- Grid is ideal for dashboards, galleries, and page layouts.

