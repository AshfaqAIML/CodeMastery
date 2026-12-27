---
lesson_id: CSS-DESIGN-SYSTEMS-CH02-L04
title: "Borders, Shadows, and Effects"
chapter_id: CSS-DESIGN-SYSTEMS-CH02
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 4
tags: "border,border-width,border-style,border-color,border-radius,rounded-corners,box-shadow,text-shadow,glassmorphism,neumorphism,blur-effect,visual-hierarchy,depth,hover-effect,modern-ui"
original_slug: "chapter-16-borders-shadows-and-effects"
---

**Summary.** Modern websites are no longer simple collections of text and images. Today's interfaces use visual effects to: Create depth Improve hierarchy Draw attention Enhance user experience Build modern aesthetics CSS provides powerful tools for creating these…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Create and customize borders.
- Use border radius to build modern UI components.
- Apply box shadows for depth and visual hierarchy.
- Create text shadows for emphasis and effects.
- Understand Glassmorphism design.
- Understand Neumorphism design.
- Build modern UI effects using CSS.
- Apply visual effects without harming usability.

---

# Borders, Shadows, and Effects

## Learning Objectives

## Introduction

Modern websites are no longer simple collections of text and images.

Today's interfaces use visual effects to:

Create depth

Improve hierarchy

Draw attention

Enhance user experience

Build modern aesthetics

CSS provides powerful tools for creating these effects.

Some of the most important include:

Borders

Rounded corners

Shadows

Glassmorphism

Neumorphism

Modern visual effects

When used correctly, these techniques make interfaces feel professional and polished.

## Understanding Borders

A border is a line surrounding an element.

### Example:

```css
.card { border: 2px solid black;}
```

### Result:

### +------------+| Content |+------------+

Borders help separate elements from their surroundings.

## Border Components

### Every border contains three parts:

### WidthStyleColor

### Example:

```css
border: 3px solid blue;
```

### Meaning:

### Width = 3pxStyle = SolidColor = Blue

## Border Width

Controls border thickness.

### Example:

```css
border-width: 5px;
```

### Result:

A thicker border.

## Common Values

```css
border-width: 1px;
```

Thin border.

```css
border-width: 3px;
```

Medium border.

```css
border-width: 8px;
```

Thick border.

## Border Style

Determines border appearance.

### Solid

```css
border-style: solid;
```

Most common style.

### Dashed

```css
border-style: dashed;
```

Creates dashed lines.

### Dotted

```css
border-style: dotted;
```

Creates dotted lines.

### Double

```css
border-style: double;
```

Creates double borders.

### Groove

```css
border-style: groove;
```

Creates a carved appearance.

### Ridge

```css
border-style: ridge;
```

Creates a raised appearance.

### None

```css
border-style: none;
```

Removes the border.

## Border Color

Controls border color.

### Example:

```css
border-color: red;
```

### Example:

```css
border: 2px solid #2563eb;
```

Creates a blue border.

## Individual Borders

You can style each side separately.

### Top Border

```css
border-top: 2px solid blue;
```

### Right Border

```css
border-right: 2px solid blue;
```

### Bottom Border

```css
border-bottom: 2px solid blue;
```

### Left Border

```css
border-left: 2px solid blue;
```

## Example

```css
.card { border-left: 5px solid #2563eb;}
```

Common in alert boxes and feature cards.

## Border Radius

The border-radius property creates rounded corners.

### Example:

```css
.card { border-radius: 20px;}
```

### Result:

Corners become rounded.

## Why Border Radius Matters

### Without radius:

### Sharp corners

### With radius:

### Smooth modern corners

Modern UI design frequently uses rounded corners.

## Common Radius Values

### Small:

```css
border-radius: 4px;
```

### Medium:

```css
border-radius: 12px;
```

### Large:

```css
border-radius: 24px;
```

### Extra Large:

```css
border-radius: 50px;
```

## Creating Circles

### Example:

```css
.avatar { width: 100px; height: 100px; border-radius: 50%;}
```

### Result:

A perfect circle.

## Common Uses

- Profile images

- Icons

- Status indicators

## Box Shadow

The box-shadow property creates shadows around elements.

### Example:

```css
.card { box-shadow: 0 4px 10px gray;}
```

### Result:

The card appears elevated.

## Why Shadows Matter

### Shadows create:

- Depth

- Hierarchy

- Separation

- Focus

They help elements stand out from the background.

## Box Shadow Syntax

```css
box-shadow:horizontal-offsetvertical-offsetblur-radiuscolor;
```

## Example

```css
box-shadow:0 8px 20px rgba(0,0,0,0.15);
```

### Meaning:

### Horizontal = 0Vertical = 8pxBlur = 20px

## Soft Card Shadow

### Example:

```css
.card { box-shadow: 0 2px 8px rgba(0,0,0,0.1);}
```

### Common in:

- Dashboards

- SaaS websites

- Admin panels

## Strong Shadow

### Example:

```css
.card { box-shadow: 0 20px 40px rgba(0,0,0,0.3);}
```

Creates dramatic depth.

## Multiple Shadows

CSS supports multiple shadows.

### Example:

```css
box-shadow:0 2px 4px rgba(0,0,0,0.1),0 10px 20px rgba(0,0,0,0.1);
```

This creates more realistic depth.

## Text Shadow

The text-shadow property applies shadows to text.

### Example:

```css
h1 { text-shadow: 2px 2px 4px gray;}
```

### Result:

Text appears elevated.

## Text Shadow Syntax

```css
text-shadow:horizontal-offsetvertical-offsetblur-radiuscolor;
```

## Example

```css
text-shadow:0 2px 10px rgba(0,0,0,0.3);
```

Creates subtle depth.

## Use Cases

- Hero headings

- Banners

- Promotional content

Use text shadows carefully to preserve readability.

## Understanding Glassmorphism

Glassmorphism is a modern design trend that creates a frosted-glass appearance.

### Characteristics:

- Transparency

- Blur

- Soft borders

- Light shadows

## Glassmorphism Example

```css
.glass { background: rgba(255,255,255,0.15); backdrop-filter: blur(10px); border: 1px solid rgba( 255, 255, 255, 0.3 );}
```

### Result:

A translucent glass effect.

## Common Uses

- Login forms

- Hero cards

- Modern dashboards

- Landing pages

## Benefits

- Modern appearance

- Attractive aesthetics

- Strong visual appeal

## Drawbacks

- Can reduce readability

- May impact performance

- Not suitable for every design

## Understanding Neumorphism

Neumorphism creates soft, extruded UI elements.

### Characteristics:

- Soft shadows

- Subtle highlights

- Minimal contrast

- Smooth surfaces

## Neumorphism Example

```css
.card { background: #e0e0e0; box-shadow: 10px 10px 20px #bebebe, -10px -10px 20px #ffffff;}
```

### Result:

A soft raised appearance.

## Common Uses

- Experimental UI designs

- Mobile interfaces

- Creative portfolios

## Benefits

- Elegant appearance

- Unique visual style

## Drawbacks

- Accessibility concerns

- Reduced contrast

- Not ideal for large applications

## Modern UI Effects

Modern CSS provides many creative possibilities.

## Gradient Borders

### Example:

```css
.card { border: 2px solid transparent;}
```

Combined with gradients for modern aesthetics.

## Hover Elevation

### Example:

```css
.card:hover { transform: translateY(-5px);}
```

The card appears to lift upward.

## Shadow Animation

### Example:

```css
.card:hover { box-shadow: 0 20px 40px rgba( 0, 0, 0, 0.2 );}
```

Creates interactive depth.

## Glowing Effects

### Example:

```css
.button { box-shadow: 0 0 20px #2563eb;}
```

### Often used for:

- Call-to-action buttons

- Gaming interfaces

- Promotional content

## Frosted Cards

### Example:

```css
.card { backdrop-filter: blur(15px);}
```

Creates a modern glass effect.

## Real-World Card Example

### HTML:

```html
<div class="card"> <h2>Premium Plan</h2> <p> Access all features. </p></div>
```

### CSS:

```css
.card { background: white; border-radius: 16px; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.1);}
```

This design pattern appears in thousands of modern websites.

## Common Beginner Mistakes

## Using Excessive Shadows

### Bad:

```css
box-shadow:0 30px 80px black;
```

Creates unrealistic depth.

## Overusing Border Radius

Large radius values may look inconsistent.

## Poor Contrast in Glassmorphism

Text can become difficult to read.

## Excessive Visual Effects

Too many effects create visual clutter.

## Best Practices

- Use subtle shadows.

- Maintain readability.

- Use border radius consistently.

- Prioritize usability over decoration.

- Test effects on multiple devices.

- Ensure accessibility remains intact.

- Keep designs clean and purposeful.

Modern visual effects should enhance user experience rather than distract from content.

## Chapter Summary

## Key Terms

## Practice Questions

- What are the three components of a border?

- What does border-radius do?

- How can a circle be created using CSS?

- What is the purpose of box-shadow?

- What is the difference between box-shadow and text-shadow?

- What is Glassmorphism?

- What is Neumorphism?

- What are some drawbacks of Neumorphism?

- Why should shadows be used carefully?

- What are some best practices for modern UI effects?

## Hands-On Exercise

### Create a webpage containing:

- A card component

- A profile avatar

- A pricing section

- A button

- A hero heading

### Apply:

- Borders

- Border radius

- Box shadows

- Text shadows

- Hover effects

### Then:

- Create a Glassmorphism card.

- Create a Neumorphism card.

- Compare both styles.

- Experiment with shadow intensity.

- Test readability and accessibility.

Observe how borders, shadows, and visual effects influence depth, hierarchy, and overall user experience.

## PART 5 — Modern Layout Systems

Modern websites are built using layout systems that organize content efficiently across different screen sizes.

### In the early days of web development, developers used:

- Tables

- Floats

- Positioning hacks

to create layouts.

These methods were difficult to maintain and often produced inconsistent results.

### Modern CSS provides powerful layout tools such as:

- Display

- Positioning

- Flexbox

- CSS Grid

These technologies make it possible to create responsive and professional layouts with much less code.

Before learning Flexbox and Grid, you must first understand how elements are displayed and positioned.

## Key Takeaways (recorded)

- Borders visually separate elements.
- Border radius creates rounded corners.
- Box shadows add depth and hierarchy.
- Text shadows enhance text appearance.
- Glassmorphism creates frosted-glass effects.
- Neumorphism creates soft extruded surfaces.
- Modern UI effects improve visual appeal.
- Subtle effects generally produce better results.
- Accessibility should always remain a priority.

