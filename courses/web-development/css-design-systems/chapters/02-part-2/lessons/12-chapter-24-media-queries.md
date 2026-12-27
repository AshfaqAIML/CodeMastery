---
lesson_id: CSS-DESIGN-SYSTEMS-CH02-L12
title: "Media Queries"
chapter_id: CSS-DESIGN-SYSTEMS-CH02
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 12
tags: "media-query,breakpoint,max-width,min-width,orientation,portrait,landscape,responsive-layout,device-adaptation,dark-mode,light-mode,prefers-color-scheme,prefers-reduced-motion,accessibility,responsive-design"
original_slug: "chapter-24-media-queries"
---

**Summary.** Responsive Design principles help websites adapt to different screen sizes. However, the browser still needs a way to know: When layouts should change When font sizes should adjust When navigation should transform When columns should stack CSS provides a…
**Prerequisites.** None recorded.
**Where this fits.** Benefits:

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand what Media Queries are.
- Learn Media Query syntax.
- Adapt layouts to different screen sizes.
- Create responsive designs using breakpoints.
- Handle device-specific requirements.
- Improve accessibility using Media Queries.
- Build modern responsive websites.

---

# Media Queries

## Learning Objectives

## Introduction

Responsive Design principles help websites adapt to different screen sizes.

However, the browser still needs a way to know:

When layouts should change

When font sizes should adjust

When navigation should transform

When columns should stack

CSS provides a solution called Media Queries.

Media Queries allow developers to apply styles only when specific conditions are met.

Examples:

Screen width

Screen height

Orientation

User preferences

Accessibility settings

Media Queries are one of the most important tools in responsive web development.

## What Are Media Queries?

A Media Query is a CSS feature that applies styles only when certain conditions are true.

### Example:

```css
@media (max-width: 768px) { body { background: lightblue; }}
```

The background becomes light blue only when the screen width is 768 pixels or smaller.

## Why Media Queries Matter

### Without Media Queries:

### One LayoutFor Every Device

This often creates usability problems.

### With Media Queries:

### Desktop LayoutTablet LayoutMobile Layout

Each device receives an optimized experience.

## Basic Media Query Syntax

### General structure:

```css
@media (condition) { CSS Rules}
```

## Example

```css
@media (max-width: 600px) { h1 { font-size: 2rem; }}
```

### When the viewport becomes 600px or smaller:

```css
font-size: 2rem;
```

is applied.

## Understanding Media Types

Media Queries can target different media types.

### Examples:

### screenprintall

## Screen

Targets digital screens.

### Example:

```css
@media screen { body { background: white; }}
```

Most websites primarily use screen media queries.

## Print

Targets printed documents.

### Example:

```css
@media print { nav { display: none; }}
```

Navigation menus are hidden when printing.

## All

Targets all media types.

### Example:

```css
@media all { body { color: black; }}
```

## Common Media Query Conditions

Media Queries can test many different conditions.

### Some of the most commonly used are:

### max-widthmin-widthorientationprefers-color-schemeprefers-reduced-motion

## Max Width

The max-width condition applies styles when the viewport is smaller than or equal to a specified width.

### Example:

```css
@media (max-width: 768px) { body { background: lightgray; }}
```

### Meaning:

### Apply styles when width ≤ 768px

## Common Use Cases

- Mobile layouts

- Smaller tablets

- Compact navigation menus

## Example

### Desktop:

### Navigation Links Visible

### Mobile:

### Hamburger Menu Visible

Media Queries make this possible.

## Min Width

The min-width condition applies styles when the viewport is larger than or equal to a specified width.

### Example:

```css
@media (min-width: 768px) { .container { width: 90%; }}
```

### Meaning:

### Apply styles when width ≥ 768px

## Mobile-First Example

### Base styles:

```css
.card { width: 100%;}
```

### Enhanced layout:

```css
@media (min-width: 768px) { .card { width: 50%; }}
```

## Combining Conditions

Multiple conditions can be combined.

### Example:

```css
@media (min-width: 768px) and (max-width: 1024px) { body { background: lightgreen; }}
```

### Meaning:

### Apply styles between768pxand1024px

## Understanding Screen Sizes

Responsive websites commonly target several screen categories.

## Mobile Phones

### 0px – 767px

### Typical layouts:

- Single column

- Stacked content

- Compact navigation

## Tablets

### 768px – 1023px

### Typical layouts:

- Two columns

- Expanded navigation

- Larger spacing

## Laptops

### 1024px – 1279px

### Typical layouts:

- Multi-column layouts

- Sidebars

- Larger content areas

## Desktops

### 1280px+

### Typical layouts:

- Full navigation

- Wide content areas

## Mobile First Media Queries

### Modern development usually starts with:

### Base Styles

for mobile devices.

Then larger screens receive enhancements.

### Example:

```css
.container { width: 100%;}
```

### Tablet enhancement:

```css
@media (min-width: 768px) { .container { width: 90%; }}
```

### Desktop enhancement:

```css
@media (min-width: 1200px) { .container { max-width: 1200px; }}
```

## Desktop First Media Queries

### Desktop-first development uses:

### max-width

queries.

### Example:

```css
.container { width: 1200px;}
```

### Tablet:

```css
@media (max-width: 1024px) { .container { width: 90%; }}
```

### Mobile:

```css
@media (max-width: 768px) { .container { width: 100%; }}
```

## Responsive Navigation Example

### Desktop:

```html
<nav> Home About Services Contact</nav>
```

### Mobile CSS:

```css
@media (max-width: 768px) { nav { display: none; }}
```

The navigation can be replaced by a mobile menu.

## Responsive Grid Example

### Base Grid:

```css
.cards { display: grid; grid-template-columns: repeat(4, 1fr);}
```

### Tablet:

```css
@media (max-width: 1024px) { .cards { grid-template-columns: repeat(2, 1fr); }}
```

### Mobile:

```css
@media (max-width: 768px) { .cards { grid-template-columns: 1fr; }}
```

### Result:

### Desktop → 4 ColumnsTablet → 2 ColumnsMobile → 1 Column

## Responsive Typography Example

### Desktop:

```css
h1 { font-size: 4rem;}
```

### Mobile:

```css
@media (max-width: 768px) { h1 { font-size: 2rem; }}
```

Text remains readable on smaller devices.

## Orientation Media Queries

### Devices can be:

### PortraitLandscape

Media Queries can detect orientation.

## Portrait Example

```css
@media (orientation: portrait) { body { background: lightblue; }}
```

## Landscape Example

```css
@media (orientation: landscape) { body { background: lightgreen; }}
```

## Device Adaptation

Responsive websites should adapt to different device capabilities.

### Examples:

- Touch screens

- Small screens

- Large screens

- Foldable devices

- Tablets

Media Queries help provide optimized experiences.

## Accessibility Considerations

Modern Media Queries support user accessibility preferences.

This is one of the most important recent improvements in CSS.

## Prefers Reduced Motion

Some users experience discomfort from animations.

### Example:

```css
@media (prefers-reduced-motion: reduce) { * { animation: none; transition: none; }}
```

Animations become disabled.

## Why It Matters

Benefits:

Reduces motion sickness

Improves accessibility

Supports sensitive users

## Prefers Color Scheme

### Users may prefer:

### Light ModeDark Mode

Media Queries can detect this preference.

## Dark Mode Example

```css
@media (prefers-color-scheme: dark) { body { background: black; color: white; }}
```

The website automatically switches to dark mode.

## Light Mode Example

```css
@media (prefers-color-scheme: light) { body { background: white; color: black; }}
```

## High Contrast Considerations

Users with visual impairments may require stronger contrast.

### Example:

```css
@media (prefers-contrast: more) { body { border-width: 2px; }}
```

## Real-World Example: Responsive Website

```css
.container { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;}
```

### Tablet:

```css
@media (max-width: 1024px) { .container { grid-template-columns: repeat(2, 1fr); }}
```

### Mobile:

```css
@media (max-width: 768px) { .container { grid-template-columns: 1fr; }}
```

The layout automatically adapts to screen size.

## Common Beginner Mistakes

### Too Many Breakpoints

### Bad:

### 400px450px500px550px

Creates maintenance problems.

### Device-Specific Breakpoints

Avoid targeting specific devices.

### Prefer:

### Content-Based Breakpoints

### Ignoring Accessibility

Responsive design should support user preferences.

### Desktop-Only Testing

### Always test:

- Mobile

- Tablet

- Desktop

## Best Practices

- Use Mobile-First development.

- Prefer min-width breakpoints.

- Use content-based breakpoints.

- Support accessibility preferences.

- Test multiple screen sizes.

- Use Flexbox and Grid with Media Queries.

- Keep Media Queries organized.

## Chapter Summary

## Key Terms

## Practice Questions

- What is a Media Query?

- What is the difference between max-width and min-width?

- Why are Media Queries important?

- What are breakpoints?

- What is Mobile-First development?

- What does orientation: portrait mean?

- What is prefers-color-scheme?

- Why is prefers-reduced-motion important?

- What are content-based breakpoints?

- How do Media Queries improve accessibility?

## Hands-On Exercise

### Create a webpage containing:

- Navigation Bar

- Hero Section

- Card Grid

- Image Gallery

- Footer

### Apply:

- Mobile-First Media Queries

- Responsive Typography

- Responsive Grid Layouts

- Dark Mode Support

- Reduced Motion Support

### Then:

- Test on mobile devices.

- Test on tablets.

- Test on desktops.

- Rotate devices between portrait and landscape.

- Enable dark mode and reduced motion settings.

Observe how Media Queries allow websites to adapt intelligently to different screen sizes, devices, and accessibility preferences.

## Key Takeaways (recorded)

- Media Queries apply CSS conditionally.
- max-width targets smaller screens.
- min-width targets larger screens.
- Media Queries enable responsive layouts.
- Orientation queries detect portrait and landscape modes.
- Accessibility Media Queries support user preferences.
- Dark mode can be implemented with prefers-color-scheme.
- Reduced motion can be implemented with prefers-reduced-motion.
- Media Queries are essential for modern responsive web development.

