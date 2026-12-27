---
lesson_id: CSS-DESIGN-SYSTEMS-CH01-L11
title: "Working with Text"
chapter_id: CSS-DESIGN-SYSTEMS-CH01
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 11
tags: "typography,font-family,font-size,font-weight,font-style,text-align,line-height,letter-spacing,word-spacing,text-transform,text-decoration,readability,contrast,serif,sans-serif"
original_slug: "chapter-11-working-with-text"
---

**Summary.** Text is the most common content on the web. Whether users are reading: Blog articles News websites Product descriptions Documentation Social media posts they spend most of their time interacting with text. Good typography improves: Readability User experience…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand how CSS controls text appearance.
- Learn how to apply fonts and font families.
- Use font sizes, weights, and styles effectively.
- Align and format text professionally.
- Control spacing between lines and characters.
- Transform text using CSS.
- Improve readability and visual hierarchy.
- Create professional typography for web pages.

---

# Working with Text

## Learning Objectives

## Introduction

Text is the most common content on the web.

Whether users are reading:

Blog articles

News websites

Product descriptions

Documentation

Social media posts

they spend most of their time interacting with text.

Good typography improves:

Readability

User experience

Accessibility

Visual hierarchy

Professional appearance

Poor typography can make even a well-designed website difficult to use.

CSS provides powerful tools for controlling how text appears and behaves.

## Understanding Typography

Typography is the art and technique of arranging text to make it readable, attractive, and effective.

### Good typography helps users:

- Read comfortably

- Understand information quickly

- Focus on important content

- Navigate content easily

Typography is one of the most important aspects of modern web design.

## The font-family Property

The font-family property specifies which font should be used.

### Example:

```css
body { font-family: Arial;}
```

All text inside the page will use the Arial font if it is available.

## Font Families

A font family is a group of related fonts.

### Examples:

```css
font-family: Arial;font-family: Verdana;font-family: Georgia;font-family: Times New Roman;
```

Different fonts create different visual impressions.

## Using Multiple Fonts

Browsers may not always have a specific font installed.

For this reason, developers often provide fallback fonts.

### Example:

```css
body { font-family: Arial, Helvetica, sans-serif;}
```

### The browser tries:

- Arial

- Helvetica

- Any available sans-serif font

## Generic Font Families

CSS provides generic font families that work across devices.

### Serif

### Example:

```css
font-family: serif;
```

### Characteristics:

- Decorative strokes

- Traditional appearance

- Common in books and newspapers

### Sans-Serif

### Example:

```css
font-family: sans-serif;
```

### Characteristics:

- Clean appearance

- Modern design

- Common in websites and applications

### Monospace

### Example:

```css
font-family: monospace;
```

### Characteristics:

- Equal character width

- Common for code blocks

### Cursive

### Example:

```css
font-family: cursive;
```

### Characteristics:

- Handwriting appearance

### Fantasy

### Example:

```css
font-family: fantasy;
```

### Characteristics:

- Decorative and artistic

## Choosing Fonts for Websites

### Modern websites often use:

- Arial

- Helvetica

- Inter

- Roboto

- Open Sans

- Poppins

These fonts are clean and highly readable.

Good typography prioritizes readability over decoration.

## The font-size Property

The font-size property controls text size.

### Example:

```css
p { font-size: 18px;}
```

The paragraph text appears larger.

## Common Font Sizes

### Body text:

```css
font-size: 1rem;
```

### Typically:

### 16px

### Headings:

```css
h1 { font-size: 3rem;}h2 { font-size: 2rem;}h3 { font-size: 1.5rem;}
```

## Using rem for Typography

### Modern CSS prefers:

```css
font-size: 1rem;
```

### instead of:

```css
font-size: 16px;
```

### Benefits:

- Better accessibility

- Easier scaling

- More responsive typography

## The font-weight Property

The font-weight property controls text thickness.

### Example:

```css
font-weight: bold;
```

### Common Values

### Normal:

```css
font-weight: 400;
```

### Medium:

```css
font-weight: 500;
```

### Semi-Bold:

```css
font-weight: 600;
```

### Bold:

```css
font-weight: 700;
```

### Extra Bold:

```css
font-weight: 800;
```

## Example

```css
h1 { font-weight: 700;}
```

The heading becomes bold.

## The font-style Property

The font-style property controls italic styling.

### Example:

```css
p { font-style: italic;}
```

### Result:

The text appears italicized.

### Common Values

### Normal:

```css
font-style: normal;
```

### Italic:

```css
font-style: italic;
```

### Oblique:

```css
font-style: oblique;
```

## The text-align Property

The text-align property controls horizontal text alignment.

### Left Alignment

```css
text-align: left;
```

Default in most left-to-right languages.

### Center Alignment

```css
text-align: center;
```

### Often used for:

- Hero sections

- Landing pages

- Banners

### Right Alignment

```css
text-align: right;
```

Useful for certain layouts.

### Justified Text

```css
text-align: justify;
```

Aligns text evenly on both sides.

Common in books and newspapers.

## Example

```css
h1 { text-align: center;}
```

The heading is centered.

## The line-height Property

The line-height property controls spacing between lines of text.

### Example:

```css
p { line-height: 1.6;}
```

### Why Line Height Matters

### Poor:

```css
line-height: 1;
```

Text feels crowded.

### Better:

```css
line-height: 1.5;
```

Text becomes easier to read.

### Recommended Values

### Body text:

```css
line-height: 1.5;
```

### to

```css
line-height: 1.8;
```

These values improve reading comfort.

## The letter-spacing Property

The letter-spacing property controls spacing between characters.

### Example:

```css
h1 { letter-spacing: 2px;}
```

Characters appear farther apart.

### Use Cases

- Headings

- Logos

- Navigation menus

Avoid excessive spacing in paragraphs because it reduces readability.

## The word-spacing Property

The word-spacing property controls spacing between words.

### Example:

```css
p { word-spacing: 5px;}
```

Words appear farther apart.

### Typical Usage

Word spacing is adjusted occasionally for design purposes but is rarely changed dramatically.

## The text-transform Property

The text-transform property changes the capitalization of text.

### Uppercase

```css
text-transform: uppercase;
```

### Example:

### WELCOME

### Lowercase

```css
text-transform: lowercase;
```

### Example:

### welcome

### Capitalize

```css
text-transform: capitalize;
```

### Example:

### Welcome To My Website

### None

```css
text-transform: none;
```

No transformation is applied.

## Example

```css
button { text-transform: uppercase;}
```

Many modern interfaces use uppercase button text.

## The text-decoration Property

The text-decoration property controls decorative lines.

### Underline

```css
text-decoration: underline;
```

### Overline

```css
text-decoration: overline;
```

### Line Through

```css
text-decoration: line-through;
```

### Useful for:

- Discounts

- Completed tasks

### Remove Decoration

```css
text-decoration: none;
```

Commonly used for links.

### Example:

```css
a { text-decoration: none;}
```

## The color Property

The color property controls text color.

### Example:

```css
p { color: navy;}
```

The paragraph text becomes navy.

## Choosing Text Colors

### Good typography usually uses:

```css
color: #222;
```

### instead of:

```css
color: #000;
```

Slightly softer colors often improve readability.

## Text Readability Guidelines

### Maintain Good Contrast

### Good:

### Dark text on light background

### Poor:

### Light gray text on white background

### Avoid Extremely Long Lines

### Recommended:

```css
max-width: 65ch;
```

This improves reading comfort.

### Use Appropriate Font Sizes

Body text should generally be readable without zooming.

### Use Adequate Line Height

Improves reading speed and comprehension.

## Example: Professional Article Styling

### HTML:

```html
<article><h1>Working with Typography</h1><p>Typography is one of the most importantaspects of web design.</p></article>
```

### CSS:

```css
article { max-width: 65ch; font-family: Arial, sans-serif; line-height: 1.6; color: #333;}h1 { font-size: 2.5rem; font-weight: 700;}p { font-size: 1rem;}
```

This creates clean and readable content.

## Common Beginner Mistakes

### Using Too Many Fonts

### Bad:

### Five different fonts on one page

### Good:

### One or two font families

### Tiny Text

### Bad:

```css
font-size: 10px;
```

Difficult to read.

### Excessive Bold Text

Too much bold text reduces emphasis.

### Poor Line Height

Crowded text reduces readability.

### Overusing Text Transformations

Excessive uppercase text can be difficult to read.

## Best Practices

- Use readable fonts.

- Limit the number of font families.

- Use rem for font sizing.

- Maintain proper line height.

- Ensure sufficient contrast.

- Use typography to create hierarchy.

- Prioritize readability over decoration.

Good typography improves nearly every aspect of web design.

## Chapter Summary

## Key Terms

## Practice Questions

- What is typography?

- What does font-family do?

- Why are fallback fonts important?

- What is the difference between serif and sans-serif fonts?

- Why is rem commonly used for font sizes?

- What does line-height control?

- What is the purpose of letter-spacing?

- What does text-transform: uppercase; do?

- Why should readability be prioritized?

- What are some common typography mistakes?

## Hands-On Exercise

### Create a webpage containing:

- A heading

- A subheading

- Two paragraphs

- A button

- A navigation menu

### Apply:

- Different font families

- Various font sizes

- Font weights

- Text alignment

- Line heights

- Letter spacing

- Text transformations

Experiment with different typography settings and observe how they affect readability, hierarchy, and overall visual appearance.

## Key Takeaways (recorded)

- Typography controls the appearance and readability of text.
- font-family specifies fonts.
- font-size controls text size.
- font-weight controls thickness.
- font-style controls italics.
- text-align controls alignment.
- line-height improves readability.
- letter-spacing and word-spacing control spacing.
- text-transform changes capitalization.
- text-decoration controls decorative lines.

