---
lesson_id: CSS-DESIGN-SYSTEMS-CH01-L03
title: "How Browsers Render Web Pages"
chapter_id: CSS-DESIGN-SYSTEMS-CH01
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 3
tags: "browser,rendering,parsing,dom,cssom,render-tree,layout,paint,composite,reflow,repaint,critical-rendering-path,render-blocking,gpu-acceleration,lazy-loading,incremental-rendering"
original_slug: "chapter-3-how-browsers-render-web-pages"
---

**Summary.** When you open a website, the browser does much more than simply display HTML files. Behind the scenes, the browser performs a complex series of operations: Downloads files Parses HTML Parses CSS Executes JavaScript Calculates layouts Paints pixels on the…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand how browsers convert code into visible web pages.
- Learn the browser rendering pipeline.
- Understand the Document Object Model (DOM).
- Understand the CSS Object Model (CSSOM).
- Learn how the Render Tree is created.
- Understand Layout, Paint, and Composite processes.
- Learn about the Critical Rendering Path.
- Understand how rendering performance affects user experience.

---

# How Browsers Render Web Pages

## Learning Objectives

## Introduction

When you open a website, the browser does much more than simply display HTML files.

Behind the scenes, the browser performs a complex series of operations:

Downloads files

Parses HTML

Parses CSS

Executes JavaScript

Calculates layouts

Paints pixels on the screen

Updates the page when changes occur

All of this happens within milliseconds.

Understanding how browsers render web pages is important because it helps developers write faster, more efficient, and more responsive websites.

Many performance problems arise because developers do not understand how browsers actually work.

## What is a Browser?

A browser is software that retrieves, interprets, and displays web content.

### Popular browsers include:

- Google Chrome

- Mozilla Firefox

- Microsoft Edge

- Safari

### A browser's job is to transform:

```html
<h1>Hello World</h1>
```

into a visual webpage that users can see and interact with.

## The Browser Rendering Pipeline

The browser rendering pipeline is the sequence of steps a browser follows to display a webpage.

### The simplified process looks like this:

### HTML ↓DOM ↓CSS ↓CSSOM ↓Render Tree ↓Layout ↓Paint ↓Composite ↓Screen Display

Each stage plays an important role in transforming code into a visual interface.

## Downloading Resources

The rendering process begins when the browser requests resources from the server.

### Common resources include:

- HTML files

- CSS files

- JavaScript files

- Images

- Fonts

- Videos

### Example:

```html
<link rel="stylesheet" href="style.css"><script src="app.js"></script><img src="logo.png">
```

The browser downloads all required resources before rendering the page completely.

## Parsing HTML

After receiving the HTML document, the browser begins reading it from top to bottom.

### Example:

```html
<html><head> <title>Website</title></head><body> <h1>Hello</h1> <p>Welcome</p></body></html>
```

The browser analyzes every element and understands the structure of the page.

This process is called parsing.

## Understanding the DOM

DOM stands for Document Object Model.

The DOM is a tree-like representation of an HTML document.

### Example HTML:

```html
<body> <h1>Hello</h1> <p>Welcome</p></body>
```

### DOM Structure:

### Document └── html ├── head └── body ├── h1 └── p

Each HTML element becomes a node in the DOM tree.

The browser uses this structure to understand relationships between elements.

## Why the DOM is Important

### The DOM allows:

- Browsers to render webpages

- JavaScript to manipulate content

- CSS to target elements

- Dynamic updates without reloading pages

### Example:

```css
document.querySelector("h1").textContent = "New Title";
```

JavaScript modifies the DOM, causing the browser to update the page.

## Parsing CSS

After processing HTML, the browser parses CSS files.

### Example:

```css
h1 { color: blue;}p { font-size: 18px;}
```

The browser reads each selector and style rule.

## Understanding the CSSOM

CSSOM stands for CSS Object Model.

Just as HTML becomes the DOM, CSS becomes the CSSOM.

### Example:

```css
body { background: white;}h1 { color: navy;}
```

### CSSOM Structure:

### Stylesheet ├── body │ └── background └── h1 └── color

The CSSOM contains all styling information needed to render the page.

## Why the CSSOM is Important

### The CSSOM helps the browser:

- Determine styles

- Apply inherited properties

- Resolve conflicts

- Calculate final visual appearance

Without the CSSOM, the browser would know what elements exist but would not know how they should look.

## Combining DOM and CSSOM

### The browser now has:

### DOM+CSSOM

These two structures are combined to create the Render Tree.

This is where visual rendering truly begins.

## Understanding the Render Tree

The Render Tree contains only the elements that need to be displayed on the screen.

### Example:

```html
<body> <h1>Hello</h1> <p>Welcome</p></body>
```

### Render Tree:

### body ├── h1 └── p

### The browser combines:

- Element structure from the DOM

- Style information from the CSSOM

to create this tree.

## Elements Excluded from the Render Tree

Not every DOM element appears in the Render Tree.

### Example:

```css
.hidden { display: none;}<p class="hidden">Invisible Text</p>
```

Because the element is not visible, it is excluded from the Render Tree.

This improves rendering efficiency.

## Understanding Layout

After building the Render Tree, the browser calculates the size and position of every visible element.

This process is called Layout.

### The browser determines:

- Width

- Height

- Margins

- Padding

- Position

### Example:

```css
div { width: 300px; height: 100px;}
```

The browser calculates exactly where this element should appear on the page.

## Why Layout is Expensive

Layout calculations can become expensive because changing one element may affect many others.

### Example:

```css
.container { width: 100%;}
```

If the browser window changes size, the layout may need to be recalculated.

Large pages require more work during layout updates.

## Understanding Paint

Once layout calculations are complete, the browser begins painting pixels.

Paint is the process of converting layout information into visible pixels.

### The browser paints:

- Text

- Colors

- Borders

- Shadows

- Images

- Backgrounds

### Example:

```css
h1 { color: blue;}
```

The browser paints the heading using blue pixels.

## Understanding Composite

Modern browsers use layers to improve performance.

After painting, the browser combines these layers into the final image displayed on the screen.

This process is called Compositing.

### Example:

```css
transform: translateX(100px);
```

The browser may move the element using compositing instead of repainting the entire page.

This makes animations smoother.

## Rendering Pipeline Example

### Consider:

```html
<h1>Hello World</h1>h1 { color: red; font-size: 40px;}
```

### Browser process:

HTML Downloaded ↓DOM Created ↓CSS Downloaded ↓CSSOM Created ↓Render Tree Created ↓Layout Calculated ↓Pixels Painted ↓Layers Composited ↓Displayed on Screen

## Reflow and Repaint

Two important rendering concepts are Reflow and Repaint.

### Reflow

Occurs when layout changes.

### Examples:

- Width changes

- Height changes

- Window resizing

- Element insertion

### Example:

```css
width: 500px;
```

The browser recalculates layout positions.

Reflow is expensive.

### Repaint

Occurs when visual appearance changes without affecting layout.

### Examples:

- Color changes

- Background changes

- Border color changes

### Example:

```css
color: red;
```

Only painting is required.

Repaint is usually cheaper than reflow.

## JavaScript and Rendering

JavaScript can affect rendering significantly.

### Example:

```css
element.style.width = "500px";
```

### This may trigger:

- Layout

- Paint

- Composite

Poorly written JavaScript can cause rendering performance problems.

## The Critical Rendering Path

The Critical Rendering Path (CRP) is the sequence of steps required before a webpage becomes visible.

### The path includes:

### HTML ↓DOM ↓CSS ↓CSSOM ↓Render Tree ↓Layout ↓Paint

The faster these steps occur, the faster the page appears.

## Why CSS Can Block Rendering

CSS is considered render-blocking.

### Example:

```html
<link rel="stylesheet" href="style.css">
```

The browser must download and parse CSS before it can display styled content.

Large CSS files can slow page rendering.

## Why JavaScript Can Block Rendering

### Example:

```html
<script src="app.js"></script>
```

The browser may pause rendering while JavaScript executes.

This ensures scripts can safely access the DOM.

However, excessive JavaScript can delay page display.

## Modern Browser Optimizations

### Modern browsers use many techniques to improve performance:

### Caching

Stores previously downloaded resources.

### Parallel Downloads

Downloads multiple resources simultaneously.

### Incremental Rendering

Displays content as soon as possible.

### GPU Acceleration

Uses graphics hardware for animations and compositing.

### Lazy Loading

Loads resources only when needed.

## Why Frontend Developers Should Understand Rendering

### Understanding rendering helps developers:

- Build faster websites

- Improve user experience

- Create smooth animations

- Optimize CSS

- Reduce rendering bottlenecks

- Improve performance scores

Many advanced CSS and performance techniques rely on understanding how browsers render pages.

## Chapter Summary

## Key Terms

## Practice Questions

- What is the browser rendering pipeline?

- What is the DOM?

- What is the CSSOM?

- How is the Render Tree created?

- What happens during Layout?

- What happens during Paint?

- What is Compositing?

- What is the difference between Reflow and Repaint?

- Why can CSS block rendering?

- What is the Critical Rendering Path?

## Hands-On Exercise

- Create a simple HTML page with headings, paragraphs, and images.

- Open the page in your browser.

- Open Developer Tools.

- Inspect the DOM structure.

- View applied CSS styles.

- Modify element styles live in the browser.

- Observe how changes trigger rendering updates.

- Experiment with changing colors, sizes, and layouts to understand how the browser re-renders the page.

## Key Takeaways (recorded)

- Browsers convert HTML, CSS, and JavaScript into visual webpages.
- HTML is parsed into the DOM.
- CSS is parsed into the CSSOM.
- DOM and CSSOM combine to create the Render Tree.
- Layout calculates element sizes and positions.
- Paint converts visual information into pixels.
- Composite combines layers for final display.
- Reflow occurs when layout changes.
- Repaint occurs when visual styles change.
- The Critical Rendering Path determines how quickly content appears.

