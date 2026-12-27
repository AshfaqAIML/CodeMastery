---
lesson_id: CSS-DESIGN-SYSTEMS-CH03-L01
title: "Container Queries"
chapter_id: CSS-DESIGN-SYSTEMS-CH03
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "container-query,query-container,container-type,container-name,component-responsiveness,cqw,cqh,cqi,cqb,cqmin,cqmax,responsive-component,adaptive-layout,media-query,modern-css"
original_slug: "chapter-25-container-queries"
---

**Summary.** For many years, responsive design relied heavily on Media Queries. Example: Media Queries work by checking the size of the viewport. However, modern websites often use reusable components. Examples: Cards Dashboards Sidebars Product Tiles Widgets Navigation…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand what Container Queries are.
- Learn why Container Queries were introduced.
- Create query containers.
- Use Container Query units.
- Build reusable responsive components.
- Understand the difference between Media Queries and Container Queries.
- Apply Container Queries in real-world projects.

---

# Container Queries

## Learning Objectives

## Introduction

For many years, responsive design relied heavily on Media Queries.

Example:

```css
@media (max-width: 768px) { .card { width: 100%; }}
```

Media Queries work by checking the size of the viewport.

However, modern websites often use reusable components.

Examples:

Cards

Dashboards

Sidebars

Product Tiles

Widgets

Navigation Components

Sometimes a component needs to adapt based on the size of its container rather than the entire screen.

This is the problem Container Queries solve.

## Why Container Queries Matter

Imagine a card component.

### On one page:

### Wide Container

The card has plenty of space.

### On another page:

### Narrow Sidebar

The same card has limited space.

### Using only Media Queries:

### @media (max-width: 768px)

the card responds to screen size, not its available space.

This can create inconsistent designs.

## What Are Container Queries?

Container Queries allow components to respond to the size of their parent container.

### Instead of asking:

### How large is the viewport?

### Container Queries ask:

### How large is my container?

This creates more flexible and reusable components.

## Media Queries vs Container Queries

## Media Queries

### React to:

### Viewport Size

### Example:

### @media (max-width: 768px)

### React to:

### Container Size

### Example:

### @container (max-width: 400px)

## Comparison

### Media Query:

### Entire Browser Window

### Container Query:

### Specific Component Area

## Creating a Container

Before using Container Queries, an element must be declared as a container.

### Example:

```css
.sidebar { container-type: inline-size;}
```

### This tells the browser:

### Monitor this container's width

## Understanding Container Types

### The most common value is:

```css
container-type: inline-size;
```

This enables width-based queries.

## Example

```css
.card-wrapper { container-type: inline-size;}
```

The wrapper becomes a query container.

## Container Names

Containers can be named.

### Example:

```css
.dashboard { container-type: inline-size; container-name: dashboard;}
```

This makes targeting easier in complex layouts.

## Basic Container Query Syntax

### General structure:

```css
@container (condition) { CSS Rules}
```

## Example

```css
@container (max-width: 400px) { .card { font-size: 14px; }}
```

### When the container becomes smaller than 400px:

```css
font-size: 14px;
```

is applied.

## Creating Your First Container Query

### HTML:

```html
<div class="wrapper"> <div class="card"> Content </div></div>
```

### CSS:

```css
.wrapper { container-type: inline-size;}
```

### Container Query:

```css
@container (max-width: 500px) { .card { padding: 10px; }}
```

The card responds to container size rather than viewport size.

## Real-World Example: Responsive Card

### Desktop Container:

### Wide Card

### Small Sidebar Container:

### Narrow Card

### CSS:

```css
.card-wrapper { container-type: inline-size;}
```

### Query:

```css
@container (max-width: 350px) { .card { flex-direction: column; }}
```

The card layout changes automatically.

## Building Responsive Components

### Container Queries are ideal for:

- Cards

- Product Tiles

- Dashboards

- Widgets

- Profile Components

Each component becomes independently responsive.

## Example: Product Card

### HTML:

```html
<div class="product"> <img> <div> Product Details </div></div>
```

### CSS:

```css
.product { display: flex;}
```

### Container Query:

```css
@container (max-width: 400px) { .product { flex-direction: column; }}
```

The product card adapts based on available space.

## Understanding Container Query Units

Container Queries introduce special units.

These units are based on container dimensions.

## cqw

### Container Width Percentage

```css
width: 50cqw;
```

### Means:

### 50% of container width

## cqh

### Container Height Percentage

```css
height: 50cqh;
```

### Means:

### 50% of container height

## cqi

### Container Inline Size

```css
font-size: 5cqi;
```

Scales according to container width.

## cqb

### Container Block Size

```css
padding: 2cqb;
```

Scales according to container height.

## cqmin

Uses the smaller container dimension.

### Example:

```css
font-size: 5cqmin;
```

## cqmax

Uses the larger container dimension.

### Example:

```css
font-size: 5cqmax;
```

## Responsive Typography with Container Units

### Example:

```css
.title { font-size: 6cqi;}
```

The text scales according to the container rather than the screen.

## Example: Adaptive Dashboard Widget

### HTML:

```html
<div class="widget"> Revenue</div>
```

### CSS:

```css
.widget { container-type: inline-size;}
```

### Query:

```css
@container (max-width: 300px) { .widget { font-size: 14px; }}
```

Small widgets become more compact automatically.

## Example: Sidebar Components

### A card inside:

### Main Content

### may appear differently than the same card inside:

### Sidebar

Container Queries allow both situations to be handled automatically.

## Real-World Example: Dashboard

### HTML:

```html
<div class="dashboard"> <div class="widget"> Sales </div></div>
```

### CSS:

```css
.dashboard { display: grid;}
```

### Container Query:

```css
@container (max-width: 250px) { .widget { padding: 8px; }}
```

The widget adapts when dashboard columns shrink.

## Real-World Example: Blog Cards

### Desktop:

### Image | Text

### Narrow Container:

### ImageText

### Container Query:

```css
@container (max-width: 500px) { .blog-card { flex-direction: column; }}
```

No viewport-based query is required.

## Combining Media Queries and Container Queries

Modern projects often use both.

## Media Queries

### Control:

### Page Layout

### Examples:

- Navigation

- Page Structure

- Global Layout

### Control:

### Component Layout

### Examples:

- Cards

- Widgets

- Product Tiles

## Professional Pattern

Media Queries↓Page Level ResponsivenessContainer Queries↓Component Level Responsiveness

This combination creates highly adaptable interfaces.

## Browser Support

Container Queries are supported in modern browsers.

However, always test compatibility when working on production projects.

Older browsers may not support all features.

## Common Beginner Mistakes

### Forgetting Container Type

### Bad:

### @container (max-width: 400px)

### without:

```css
container-type:inline-size;
```

The query will not work.

### Using Container Queries Everywhere

Media Queries remain useful for page-level responsiveness.

### Ignoring Browser Support

Always test across target browsers.

### Overcomplicating Components

Keep component responsiveness simple and maintainable.

## Best Practices

- Use Media Queries for page layouts.

- Use Container Queries for components.

- Name containers when projects become large.

- Use container units carefully.

- Test responsive behavior thoroughly.

- Build reusable components.

- Prefer maintainable solutions over complexity.

## Chapter Summary

## Key Terms

## Practice Questions

- What problem do Container Queries solve?

- How do Container Queries differ from Media Queries?

- What is a query container?

- Why is container-type required?

- What does @container do?

- What is the purpose of container units?

- What does cqw represent?

- When should Container Queries be preferred?

- Why are Container Queries useful for reusable components?

- How can Media Queries and Container Queries work together?

## Hands-On Exercise

### Create a webpage containing:

- Product Cards

- Blog Cards

- Dashboard Widgets

- Sidebar Components

### Apply:

- container-type

- @container

- Container Names

- Container Units

- Responsive Typography

### Then:

- Resize containers without changing the viewport.

- Observe component behavior.

- Compare Media Queries and Container Queries.

- Build reusable responsive components.

- Test layouts in different container sizes.

Analyze how Container Queries make components more flexible, reusable, and independent of overall page layout.

## Key Takeaways (recorded)

- Container Queries allow components to respond to container size.
- They solve limitations of viewport-based responsiveness.
- Containers must be explicitly defined.
- @container creates responsive component rules.
- Container units scale relative to container dimensions.
- Container Queries are ideal for reusable UI components.
- Modern projects often combine Media Queries and Container Queries.
- Container Queries represent a major advancement in responsive design.

