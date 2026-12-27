---
lesson_id: CSS-DESIGN-SYSTEMS-CH01-L10
title: "CSS Units and Measurements"
chapter_id: CSS-DESIGN-SYSTEMS-CH01
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 10
tags: "css-unit,absolute-unit,relative-unit,pixel-px,percentage,em,rem,viewport-width-vw,viewport-height-vh,vmin,vmax,character-unit-ch,responsive-design,typography-scaling,root-element"
original_slug: "chapter-10-css-units-and-measurements"
---

**Summary.** Almost every CSS property requires some form of measurement. Consider the following examples: The values: 40px80%100vh are called units. Units help browsers determine: Size Width Height Spacing Position Typography Choosing the correct unit is extremely…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand why CSS units are important.
- Learn the difference between absolute and relative units.
- Use pixels, percentages, and responsive units effectively.
- Understand em and rem.
- Learn viewport-based units.
- Understand character-based units.
- Choose the right unit for different situations.
- Build more responsive and scalable websites.

---

# CSS Units and Measurements

## Learning Objectives

## Introduction

Almost every CSS property requires some form of measurement.

Consider the following examples:

```css
h1 { font-size: 40px;}.container { width: 80%;}.hero { height: 100vh;}
```

The values:

40px80%100vh

are called units.

Units help browsers determine:

Size

Width

Height

Spacing

Position

Typography

Choosing the correct unit is extremely important because it directly affects responsiveness, accessibility, and user experience.

## Why Units Matter

Imagine a website designed only with fixed sizes.

### Example:

```css
.container { width: 1200px;}
```

This may look perfect on a desktop monitor.

However, on a mobile phone, the layout may break.

Responsive units help websites adapt to different screen sizes and devices.

Modern CSS relies heavily on flexible units.

## Absolute vs Relative Units

### CSS units are generally divided into two categories:

### Absolute Units

Absolute units represent fixed values.

### Examples:

- px

- cm

- mm

- in

These units do not automatically adapt to screen size.

### Relative Units

Relative units depend on another value.

### Examples:

- %

- em

- rem

- vw

- vh

- ch

These units adapt more easily to different devices and user settings.

Modern web design primarily uses relative units.

## Pixels (px)

Pixels are the most commonly used CSS unit.

### Example:

```css
h1 { font-size: 40px;}
```

The browser displays the heading at a fixed size.

## What is a Pixel?

A pixel is the smallest displayable unit on a screen.

### When you specify:

```css
font-size: 20px;
```

the browser attempts to render the text using a size equivalent to 20 CSS pixels.

## Common Uses of Pixels

### Borders

```css
border: 1px solid black;
```

### Shadows

```css
box-shadow: 0 2px 10px gray;
```

### Small UI Elements

```css
border-radius: 8px;
```

## Advantages of Pixels

- Predictable

- Easy to understand

- Precise control

## Disadvantages of Pixels

- Less flexible

- Not ideal for scalable typography

- May not adapt well to user preferences

## Percentages (%)

Percentages are relative units.

They depend on the size of a parent element.

### Example:

```css
.container { width: 80%;}
```

### Meaning:

### 80% of the parent element's width

## Example

### HTML:

```html
<div class="parent"> <div class="child"></div></div>
```

### CSS:

```css
.parent { width: 1000px;}.child { width: 50%;}
```

### Result:

### Child Width = 500px

### because:

### 50% of 1000px = 500px

## Common Uses of Percentages

- Widths

- Responsive layouts

- Flexible containers

- Images

### Example:

```css
img { width: 100%;}
```

The image fills its container.

## Advantages of Percentages

- Responsive

- Flexible

- Easy to scale

## em Unit

The em unit is relative to the font size of the current element.

### Example:

```css
font-size: 2em;
```

## Understanding em

### Suppose:

```css
body { font-size: 16px;}
```

### Then:

```css
p { font-size: 2em;}
```

### Result:

### × 16px = 32px

## Nested em Example

### HTML:

```html
<div> <p>Hello</p></div>
```

### CSS:

```css
div { font-size: 20px;}p { font-size: 2em;}
```

### Result:

### × 20px = 40px

The paragraph uses the parent's font size.

## Advantages of em

- Scalable

- Responsive

- Useful for component sizing

## Potential Problem

Nested em values can become difficult to manage.

### Example:

```css
.parent { font-size: 2em;}.child { font-size: 2em;}
```

Values can grow unexpectedly.

## rem Unit

### The rem unit stands for:

### Root EM

It is based on the root (html) font size.

## Default Root Size

### Browsers typically use:

### 16px

for the root font size.

## Example

```css
h1 { font-size: 2rem;}
```

### Result:

### × 16px = 32px

## Why rem is Popular

Unlike em, rem always references the root font size.

This makes sizing more predictable.

### Example:

```css
padding: 1rem;margin: 2rem;font-size: 1.5rem;
```

All values scale consistently.

## Common Uses of rem

- Typography

- Margins

- Padding

- Layout spacing

Most modern CSS systems rely heavily on rem.

## em vs rem

### em

### Based on:

### Current Element

### rem

### Based on:

### Root Element

### Example

```css
font-size: 2em;
```

Depends on parent size.

```css
font-size: 2rem;
```

Depends on root size.

## Modern Recommendation

### For most projects:

- Use rem for typography.

- Use em for component-specific scaling.

## Viewport Width (vw)

### vw means:

### Viewport Width

## Formula

### 1vw = 1% of viewport width

### Example

```css
width: 50vw;
```

### Meaning:

### 50% of screen width

## Example

### If viewport width is:

### 1200px

### Then:

### 50vw = 600px

## Common Uses

- Hero sections

- Responsive typography

- Full-width layouts

## Viewport Height (vh)

### vh means:

### Viewport Height

## Formula

### 1vh = 1% of viewport height

### Example

```css
height: 100vh;
```

### Meaning:

### Use entire screen height

## Common Uses

### Hero Sections

```css
.hero { height: 100vh;}
```

### Full-Screen Layouts

```css
section { min-height: 100vh;}
```

## vmin Unit

vmin uses the smaller viewport dimension.

### Formula:

### 1vmin = 1% of smaller viewport side

### Example

### Viewport:

### Width: 1200pxHeight: 800px

### Smaller dimension:

### 800px

### Therefore:

### 1vmin = 8px

## Use Cases

- Responsive logos

- Adaptive spacing

- Fluid UI components

## vmax Unit

vmax uses the larger viewport dimension.

### Formula:

### 1vmax = 1% of larger viewport side

### Example

### Viewport:

### Width: 1200pxHeight: 800px

### Larger dimension:

### 1200px

### Therefore:

### 1vmax = 12px

## Use Cases

- Large decorative elements

- Dynamic scaling

## Character Unit (ch)

### The ch unit is based on the width of the character:

### 0

in the current font.

## Example

```css
width: 60ch;
```

This creates a width approximately equal to 60 characters.

## Common Uses

### Readable Text Widths

```css
article { max-width: 65ch;}
```

This improves readability.

### Form Fields

```css
input { width: 30ch;}
```

Useful when field size depends on expected text length.

## Modern Responsive Units

Modern CSS increasingly combines multiple units.

### Example:

```css
font-size: clamp(1rem, 3vw, 2rem);
```

This creates flexible typography that adapts automatically.

You will learn clamp() in a later chapter.

## Choosing the Right Unit

Different situations require different units.

### Typography

### Recommended:

### rem

### Component Scaling

### Recommended:

### em

### Layout Widths

### Recommended:

### %

### or

### vw

### Full Screen Sections

### Recommended:

### vh

### Readable Content Widths

### Recommended:

### ch

### Precise Borders

### Recommended:

### px

## Common Beginner Mistakes

## Using Only Pixels

### Bad:

```css
font-size: 14px;width: 1200px;
```

Creates less responsive layouts.

## Excessive Nested em Values

### Bad:

```css
.parent { font-size: 2em;}.child { font-size: 2em;}
```

May create unexpected scaling.

## Fixed Heights Everywhere

### Bad:

```css
height: 500px;
```

Can create overflow issues.

## Ignoring Viewport Units

Modern responsive designs often benefit from viewport-based sizing.

## Best Practices

- Use rem for typography.

- Use percentages for flexible layouts.

- Use viewport units carefully.

- Use ch for readable text widths.

- Use pixels for small, precise measurements.

- Avoid excessive fixed sizing.

- Build layouts that adapt to different devices.

## Chapter Summary

## Key Terms

## Practice Questions

- What is the difference between absolute and relative units?

- When should pixels be used?

- How do percentages work?

- What is the difference between em and rem?

- Why is rem commonly used for typography?

- What does vw represent?

- What does vh represent?

- What is the purpose of ch?

- When should vmin and vmax be used?

- Which units are most suitable for responsive design?

## Hands-On Exercise

### Create a webpage containing:

- A heading

- A paragraph

- A button

- A card component

- A hero section

### Apply different units:

- px

- %

- em

- rem

- vw

- vh

- ch

Resize the browser window and observe how each unit behaves. Compare fixed units and responsive units to understand how they affect layout adaptability and user experience.

## PART 3 — Typography & Content Styling

## Key Takeaways (recorded)

- CSS units determine the size of elements and content.
- Absolute units are fixed, while relative units adapt.
- Pixels provide precise sizing.
- Percentages create flexible layouts.
- em scales relative to the current element.
- rem scales relative to the root element.
- vw and vh depend on viewport dimensions.
- vmin and vmax depend on the smaller or larger viewport side.
- ch is based on character width.
- Choosing the correct unit improves responsiveness and accessibility.

