---
lesson_id: CSS-DESIGN-SYSTEMS-CH01-L02
title: "What is CSS?"
chapter_id: CSS-DESIGN-SYSTEMS-CH01
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 2
tags: "css,stylesheet,cascade,selector,property,value,css1,css2,css3,responsive-design,flexbox,grid,css-variables,container-queries,native-nesting,separation-of-concerns"
original_slug: "chapter-2-what-is-css"
---

**Summary.** Imagine opening a website where: Every heading looks the same. There are no colors. No spacing exists between elements. Images appear in random positions. The layout looks broken and unattractive. Without CSS, every website would look like a plain document.…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand what CSS is and why it was created.
- Explain the purpose of CSS in web development.
- Understand the separation of structure and presentation.
- Learn the history and evolution of CSS.
- Understand the importance of CSS in modern websites.
- Recognize how CSS continues to evolve.

---

# What is CSS?

## Learning Objectives

## Introduction

Imagine opening a website where:

Every heading looks the same.

There are no colors.

No spacing exists between elements.

Images appear in random positions.

The layout looks broken and unattractive.

Without CSS, every website would look like a plain document.

CSS transforms basic HTML documents into visually appealing, professional, and interactive web experiences.

Whether it is a personal blog, an e-commerce platform, a social media application, or a business website, CSS plays a crucial role in how users experience the web.

CSS stands for Cascading Style Sheets.

It is a stylesheet language used to describe the appearance and presentation of HTML documents.

While HTML provides the structure of a webpage, CSS controls how that structure looks on the screen.

CSS can control:

Colors

Fonts

Layouts

Spacing

Borders

Animations

Responsive behavior

Visual effects

Simple Example

HTML:

```html
<h1>Welcome to My Website</h1>
```

Without CSS:

The heading appears using the browser's default styling.

With CSS:

```css
h1 { color: blue; font-size: 40px; text-align: center;}
```

Now the heading becomes visually appealing and customized.

## Why CSS Exists

During the early days of the web, HTML was responsible for both content and presentation.

### Developers used HTML tags such as:

```html
<font color="red">Welcome</font>
```

### and

```html
<center>Hello World</center>
```

### This approach created many problems:

- Code became difficult to maintain.

- Design changes required editing every page.

- Websites became inconsistent.

- Development became inefficient.

As websites grew larger, developers needed a better solution.

CSS was introduced to solve these issues by separating content from presentation.

## The Separation of Structure and Presentation

One of the most important concepts in web development is the separation of concerns.

Each technology has a specific responsibility.

### HTML Handles Structure

### HTML defines:

- Headings

- Paragraphs

- Images

- Links

- Forms

- Tables

### Example:

```html
<h1>Our Services</h1><p>We provide web development solutions.</p>
```

### CSS Handles Presentation

### CSS defines:

- Colors

- Typography

- Layout

- Spacing

- Visual appearance

### Example:

```css
h1 { color: navy;}p { color: gray;}
```

### JavaScript Handles Behavior

### JavaScript manages:

- User interactions

- Dynamic content

- Validation

- Animations

- Application logic

### Example:

```css
button.addEventListener("click", function() { alert("Submitted");});
```

### Why Separation Matters

### Benefits include:

- Cleaner code

- Easier maintenance

- Better scalability

- Faster development

- Improved teamwork

- Consistent design

This principle remains a cornerstone of modern web development.

## Understanding the Word "Cascading"

Many beginners wonder why CSS is called Cascading Style Sheets.

The term "cascading" refers to the process by which browsers determine which styles should be applied when multiple style rules target the same element.

### Example:

```css
p { color: blue;}p { color: red;}
```

### The browser applies:

```css
color: red;
```

because the later rule overrides the earlier one.

This cascading behavior allows developers to create flexible and maintainable styling systems.

## Understanding the Word "Style Sheets"

A style sheet is a collection of style rules that define how webpage elements should appear.

### Example:

```css
body { background-color: white;}h1 { color: navy;}p { font-size: 18px;}
```

These rules collectively form a stylesheet.

## A Brief History of CSS

The early web had no dedicated styling language.

Web developers relied heavily on HTML for presentation.

As websites became more complex, maintaining design consistency became increasingly difficult.

### To address this challenge, CSS was proposed by:

### Håkon Wium Lie

in 1994.

### The goal was simple:

Allow developers to control presentation separately from content.

This idea revolutionized web development.

## CSS1

CSS Level 1 was released in 1996.

### It introduced basic styling features such as:

- Colors

- Fonts

- Margins

- Alignment

- Backgrounds

Although limited by today's standards, it laid the foundation for modern CSS.

## CSS2

CSS2 was released in 1998.

### New features included:

- Positioning

- Z-index

- Media types

- Advanced selectors

- Table styling

This version significantly expanded CSS capabilities.

## CSS2.1

### CSS2.1 improved:

- Browser compatibility

- Specification clarity

- Implementation consistency

It became one of the most widely adopted CSS standards.

## CSS3

CSS3 represented a major evolution.

Instead of one large specification, CSS3 introduced modules.

This allowed different features to evolve independently.

### Major additions included:

- Flexbox

- Grid Layout

- Animations

- Transforms

- Transitions

- Media Queries

- Border Radius

- Shadows

- Gradients

CSS3 transformed web design capabilities.

## Modern CSS

Today, CSS continues to evolve rapidly.

### Modern features include:

- CSS Variables

- Container Queries

- Subgrid

- Logical Properties

- Native Nesting

- CSS Layers

- Advanced Color Functions

- Modern Responsive Units

CSS is no longer just a styling language.

It has become a powerful layout and design system.

## Why Modern Websites Need CSS

### Modern users expect:

- Attractive interfaces

- Fast loading experiences

- Responsive layouts

- Accessibility

- Smooth animations

- Professional design

CSS enables all of these capabilities.

### Without CSS:

- Websites would appear plain.

- User experience would suffer.

- Businesses would lose engagement.

- Applications would feel outdated.

CSS is essential for creating modern digital experiences.

## Real-World Applications of CSS

CSS is used in virtually every type of website and web application.

### Examples include:

### Business Websites

### Used for:

- Branding

- Layouts

- Marketing pages

### E-Commerce Websites

### Used for:

- Product grids

- Shopping interfaces

- Checkout pages

### Social Media Platforms

### Used for:

- Feeds

- Messaging interfaces

- Interactive components

### Web Applications

### Used for:

- Dashboards

- Analytics tools

- Productivity applications

### Mobile-Friendly Websites

### Used for:

- Responsive design

- Adaptive layouts

- Cross-device compatibility

## CSS Today and the Future

The role of CSS continues to expand.

Modern browsers increasingly support powerful features that once required JavaScript.

### Emerging areas include:

- Advanced layout systems

- Improved accessibility support

- Better performance optimization

- Enhanced animation capabilities

- Design system integration

- Native theming solutions

The future of CSS focuses on making web design more efficient, maintainable, and powerful.

## Common Misconceptions About CSS

### CSS is Easy

Many beginners believe CSS is simple because basic styling is easy to learn.

### However, mastering:

- Layout systems

- Responsive design

- Architecture

- Accessibility

- Performance

requires significant expertise.

### CSS is Only for Colors

CSS controls much more than colors.

### It manages:

- Layout

- Animations

- Responsive behavior

- Visual effects

- User experience

### CSS is Becoming Obsolete

Some people believe frameworks replace CSS.

This is incorrect.

Frameworks such as Tailwind and Bootstrap are built on CSS.

A strong understanding of CSS remains essential for frontend development.

## Chapter Summary

## Key Terms

## Practice Questions

- What does CSS stand for?

- Why was CSS created?

- What is meant by the separation of structure and presentation?

- Who proposed CSS?

- What is the meaning of the word "cascading" in CSS?

- What are some major features introduced in CSS3?

- Why is CSS important for modern websites?

- How does CSS differ from HTML and JavaScript?

- What are CSS Variables?

- Why is CSS still relevant despite modern frameworks?

## Hands-On Exercise

### Create a simple HTML page containing:

- One heading

- Two paragraphs

- One image

### Then use CSS to:

- Change text colors

- Adjust font sizes

- Center the heading

- Add spacing between elements

- Apply a background color

Observe how CSS transforms the appearance of the page without changing its HTML structure.

## Key Takeaways (recorded)

- CSS stands for Cascading Style Sheets.
- CSS controls the visual presentation of webpages.
- CSS separates design from content structure.
- HTML handles structure, CSS handles presentation, and JavaScript handles behavior.
- CSS was introduced to solve maintainability and design consistency problems.
- CSS evolved from CSS1 to modern modular CSS.
- Modern CSS includes powerful features such as Grid, Flexbox, Variables, Container Queries, and Native Nesting.
- CSS remains one of the core technologies of web development.
- Every modern website relies on CSS for design, responsiveness, and user experience.

