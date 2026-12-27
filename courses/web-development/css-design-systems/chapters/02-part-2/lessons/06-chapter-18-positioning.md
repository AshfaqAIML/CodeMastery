---
lesson_id: CSS-DESIGN-SYSTEMS-CH02-L06
title: "Positioning"
chapter_id: CSS-DESIGN-SYSTEMS-CH02
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "position,static,relative,absolute,fixed,sticky,positioning-context,viewport,offset,top,right,bottom,left,z-index,stacking-order"
original_slug: "chapter-18-positioning"
---

**Summary.** By default, HTML elements are displayed in the normal document flow. Consider: The browser places elements one after another. This behavior is called the Normal Flow. Sometimes, however, developers need more control. Examples: Place a badge on a product card…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand how CSS positioning works.
- Learn the different positioning methods.
- Use static, relative, absolute, fixed, and sticky positioning.
- Control element placement precisely.
- Understand positioning contexts.
- Use the z-index property correctly.
- Build common UI components using positioning.

---

# Positioning

## Learning Objectives

## Introduction

By default, HTML elements are displayed in the normal document flow.

Consider:

```html
<h1>Heading</h1><p>Paragraph One</p><p>Paragraph Two</p>
```

The browser places elements one after another.

This behavior is called the Normal Flow.

Sometimes, however, developers need more control.

Examples:

Place a badge on a product card

Create a sticky navigation bar

Create floating action buttons

Build dropdown menus

Create modal windows

Overlay text on images

CSS positioning makes these layouts possible.

## Understanding Positioning

The position property controls how an element is placed within a document.

### Example:

```css
.element { position: relative;}
```

### Positioning determines:

- Where an element appears

- How it interacts with other elements

- Whether it stays in normal flow

## Position Values

### The most important values are:

### staticrelativeabsolutefixedsticky

Each behaves differently.

## Static Positioning

Static is the default positioning method.

### Example:

```css
.element { position: static;}
```

## Characteristics

- Default behavior

- Follows normal document flow

- Ignores positioning offsets

- Does not create positioning contexts

## Example

### HTML:

```html
<div>Box One</div><div>Box Two</div><div>Box Three</div>
```

### CSS:

```css
div { position: static;}
```

### Result:

### Box OneBox TwoBox Three

Elements appear naturally.

## Using Top, Left, Right, Bottom

### Example:

```css
.box { position: static; top: 50px;}
```

### Result:

### No effect

Static elements ignore positioning offsets.

## Relative Positioning

Relative positioning moves an element relative to its original position.

### Example:

```css
.box { position: relative; left: 50px;}
```

## How Relative Positioning Works

The browser first places the element normally.

### Then it shifts the element using:

- top

- right

- bottom

- left

## Example

### HTML:

```html
<div class="box"> Hello</div>
```

### CSS:

```css
.box { position: relative; left: 50px;}
```

### Result:

### Original Position ↓Moved 50px Right

## Important Characteristic

The original space remains reserved.

### Example:

### [Reserved Space] Hello

The element moves visually, but its original space still exists.

## Using Top

### Example:

```css
.box { position: relative; top: 20px;}
```

Moves the element downward.

## Using Bottom

### Example:

```css
.box { position: relative; bottom: 20px;}
```

Moves the element upward.

## Using Right

### Example:

```css
.box { position: relative; right: 20px;}
```

Moves the element left.

## Common Uses

### Relative positioning is frequently used to:

- Create positioning contexts

- Make small adjustments

- Support absolutely positioned children

## Absolute Positioning

Absolute positioning removes an element from the normal flow.

### Example:

```css
.box { position: absolute;}
```

## Characteristics

- Removed from normal flow

- No reserved space

- Positioned relative to a containing element

- Can overlap other elements

## Example

### HTML:

```html
<div class="parent"> <div class="child"> Badge </div></div>
```

### CSS:

```css
.child { position: absolute; top: 0; right: 0;}
```

The child appears in the top-right corner.

## Positioning Context

Absolute elements need a reference point.

### Example:

```css
.parent { position: relative;}
```

Now the absolute child is positioned relative to the parent.

## Why Relative Parents Matter

### Without:

```css
.parent { position: relative;}
```

the browser uses the viewport or another positioned ancestor.

This often causes unexpected results.

## Example: Notification Badge

### HTML:

```html
<div class="card"> Product <span class="badge"> New </span></div>
```

### CSS:

```css
.card { position: relative;}.badge { position: absolute; top: 10px; right: 10px;}
```

Very common pattern in modern interfaces.

## Fixed Positioning

Fixed elements remain attached to the viewport.

### Example:

```css
.navbar { position: fixed;}
```

## Characteristics

- Removed from normal flow

- Positioned relative to viewport

- Remains visible during scrolling

## Example

```css
.navbar { position: fixed; top: 0; left: 0; width: 100%;}
```

### Result:

The navigation bar stays at the top while scrolling.

## Common Uses

- Navigation bars

- Floating buttons

- Chat widgets

- Cookie banners

## Floating Action Button

### Example:

```css
.fab { position: fixed; bottom: 20px; right: 20px;}
```

Appears in the lower-right corner of the screen.

## Sticky Positioning

Sticky positioning combines relative and fixed behavior.

### Example:

```css
.sidebar { position: sticky;}
```

## How Sticky Works

### Initially:

### Acts like Relative

### When a scroll threshold is reached:

### Acts like Fixed

## Example

```css
.sidebar { position: sticky; top: 20px;}
```

The sidebar sticks to the top during scrolling.

## Common Uses

- Sticky headers

- Sticky sidebars

- Table headers

- Documentation navigation

## Sticky Navigation Example

```css
header { position: sticky; top: 0;}
```

The header remains visible while scrolling.

## Understanding Top, Right, Bottom, Left

These properties are called positioning offsets.

## Top

```css
top: 20px;
```

Moves the element downward from the top edge.

## Right

```css
right: 20px;
```

Creates space from the right edge.

## Bottom

```css
bottom: 20px;
```

Creates space from the bottom edge.

## Left

```css
left: 20px;
```

Creates space from the left edge.

## Example

```css
.box { position: absolute; top: 20px; left: 30px;}
```

### The box appears:

### 20px from top30px from left

## Understanding z-index

Sometimes elements overlap.

### Example:

```css
.box1 { position: absolute;}.box2 { position: absolute;}
```

The browser must decide which element appears on top.

## The z-index Property

### Example:

```css
.box1 { z-index: 1;}.box2 { z-index: 2;}
```

### Result:

### box2 appears above box1

### because:

### > 1

## Example

```css
.modal { z-index: 1000;}
```

Modals often require high z-index values.

## Important Rule

z-index only works on positioned elements.

### Example:

```css
position: relative;
```

### or

```css
position: absolute;
```

### or

```css
position: fixed;
```

## Stacking Order

Higher values appear above lower values.

### Example:

### z-index: 1z-index: 10z-index: 100

The largest value appears on top.

## Real-World Example: Modal Window

### HTML:

```html
<div class="modal"> Modal Content</div>
```

### CSS:

```css
.modal { position: fixed; top: 50%; left: 50%; z-index: 1000;}
```

The modal appears above page content.

## Real-World Example: Hero Text Overlay

### HTML:

```html
<div class="hero"> <img src="banner.jpg"> <h1>Welcome</h1></div>
```

### CSS:

```css
.hero { position: relative;}.hero h1 { position: absolute; top: 50%; left: 50%;}
```

The heading appears on top of the image.

## Common Beginner Mistakes

## Forgetting Relative Parent

### Bad:

```css
.child { position: absolute;}
```

Without a positioned parent, placement may be unexpected.

## Excessive z-index Values

### Bad:

```css
z-index: 999999;
```

Large arbitrary values create maintenance problems.

## Using Absolute Positioning for Entire Layouts

### Modern layouts should usually use:

- Flexbox

- Grid

instead.

## Fixed Elements Covering Content

### Fixed navigation bars often require:

### padding-top

on the page content.

## Best Practices

- Use relative positioning for positioning contexts.

- Use absolute positioning for overlays and badges.

- Use fixed positioning for persistent UI.

- Use sticky positioning for scroll-aware interfaces.

- Keep z-index values organized.

- Prefer Flexbox and Grid for primary layouts.

- Use positioning only when necessary.

## Chapter Summary

## Key Terms

## Practice Questions

- What is the default position value?

- What is the difference between relative and absolute positioning?

- Why is a relative parent often used with absolute children?

- What does fixed positioning do?

- What is sticky positioning?

- What are positioning offsets?

- What is z-index?

- Why does z-index require positioned elements?

- What are common uses of absolute positioning?

- When should Flexbox or Grid be preferred over positioning?

## Hands-On Exercise

### Create a webpage containing:

- A navigation bar

- A hero section

- A product card

- A notification badge

- A floating action button

### Apply:

- position: relative

- position: absolute

- position: fixed

- position: sticky

- z-index

### Then:

- Create a badge on a card.

- Create a sticky header.

- Create a floating action button.

- Overlay text on an image.

- Experiment with overlapping elements and z-index values.

Observe how different positioning methods affect layout behavior and user interaction.

## Key Takeaways (recorded)

- Static positioning follows normal document flow.
- Relative positioning shifts elements from their original position.
- Absolute positioning removes elements from normal flow.
- Fixed positioning attaches elements to the viewport.
- Sticky positioning combines relative and fixed behavior.
- Top, right, bottom, and left control placement.
- z-index controls stacking order.
- Positioning is commonly used for overlays, badges, navigation bars, and modals.

