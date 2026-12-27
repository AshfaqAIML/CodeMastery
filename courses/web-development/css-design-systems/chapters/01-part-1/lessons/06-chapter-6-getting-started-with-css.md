---
lesson_id: CSS-DESIGN-SYSTEMS-CH01-L06
title: "Getting Started with CSS"
chapter_id: CSS-DESIGN-SYSTEMS-CH01
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "css,stylesheet,inline-css,internal-css,external-css,selector,property,value,declaration,rule,comment,browser-default-styles,user-agent-styles,link-element,style-element"
original_slug: "chapter-6-getting-started-with-css"
---

**Summary.** HTML provides the structure of a webpage, but structure alone is not enough to create attractive and engaging websites. Consider a webpage that contains: Headings Paragraphs Images Links Without CSS, these elements appear using the browser's default styling.…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand what CSS is and why it is used.
- Learn the different ways to apply CSS to a webpage.
- Understand CSS syntax and structure.
- Link external stylesheets correctly.
- Understand browser default styles.
- Write your first CSS rules with confidence.
- Follow basic CSS best practices.

---

# Getting Started with CSS

## Learning Objectives

## Introduction

HTML provides the structure of a webpage, but structure alone is not enough to create attractive and engaging websites.

Consider a webpage that contains:

Headings

Paragraphs

Images

Links

Without CSS, these elements appear using the browser's default styling. While functional, the page lacks personality, branding, and visual appeal.

CSS allows developers to control how web pages look and feel. It gives websites colors, spacing, layouts, typography, animations, and responsiveness.

Before learning advanced topics such as Flexbox, Grid, and animations, you must first understand how CSS is added to web pages and how browsers interpret CSS rules.

## What is a Stylesheet?

A stylesheet is a collection of CSS rules that define how HTML elements should be displayed.

### Example:

```css
h1 { color: blue;}p { color: gray;}
```

### This stylesheet tells the browser:

- Display all headings in blue.

- Display all paragraphs in gray.

A stylesheet acts as a visual instruction manual for a webpage.

## How CSS Works

### When a browser loads a webpage:

- It reads the HTML structure.

- It loads the CSS styles.

- It matches CSS rules to HTML elements.

- It applies the styles.

- It displays the final result.

### Example:

### HTML:

```html
<h1>Welcome</h1>
```

### CSS:

```css
h1 { color: blue;}
```

### Result:

The heading appears in blue.

## Ways to Add CSS

### There are three primary ways to apply CSS:

- Inline CSS

- Internal CSS

- External CSS

Each approach has advantages and disadvantages.

## Inline CSS

Inline CSS is written directly inside an HTML element using the style attribute.

### Example:

```html
<h1 style="color: blue;">Welcome</h1>
```

The style applies only to that specific element.

### How Inline CSS Works

```html
<p style="color: red;"> This paragraph is red.</p>
```

The browser reads the style attribute and immediately applies the specified styles.

### Advantages of Inline CSS

- Easy for quick testing

- Useful for very small modifications

- No separate stylesheet needed

### Disadvantages of Inline CSS

- Difficult to maintain

- Repetitive code

- Poor scalability

- Breaks separation of structure and presentation

Because of these limitations, inline CSS is rarely used in professional projects.

## Internal CSS

Internal CSS is written inside a <style> element within the HTML document.

### Example:

```css
<!DOCTYPE html><html><head><style>h1 { color: blue;}p { color: gray;}</style></head><body><h1>Welcome</h1><p>Hello World</p></body></html>
```

### How Internal CSS Works

The browser reads the styles inside the <style> tag and applies them to matching elements throughout the page.

### Advantages of Internal CSS

- Simple for small projects

- No separate CSS file required

- Easy for experimentation

### Disadvantages of Internal CSS

- Cannot easily be reused across multiple pages

- Makes HTML files larger

- Becomes difficult to manage as projects grow

Internal CSS is commonly used for learning and small demonstrations.

## External CSS

External CSS stores styles inside a separate .css file.

### Example:

### style.css

```css
h1 { color: blue;}p { color: gray;}
```

### Linking External CSS

### HTML:

```html
<head> <link rel="stylesheet" href="style.css"></head>
```

The browser downloads the stylesheet and applies the styles to the webpage.

### Project Structure

### project/├── index.html└── style.css

This structure is commonly used in web development.

### Advantages of External CSS

- Easy maintenance

- Better organization

- Reusable across multiple pages

- Cleaner HTML

- Scalable for large projects

### Disadvantages of External CSS

- Requires an additional file request

- Incorrect file paths can cause styles not to load

Despite these minor drawbacks, external CSS is the standard approach used in professional development.

## Why External CSS is Preferred

### Imagine a website containing:

- 100 pages

- 500 buttons

- Hundreds of headings

If the company changes its brand color, updating inline styles would require editing hundreds of elements.

With external CSS, a single change in the stylesheet updates the entire website.

This saves time and reduces errors.

## Linking Stylesheets Correctly

The <link> element is used to connect an HTML document with a stylesheet.

### Example:

```html
<link rel="stylesheet" href="style.css">
```

### Understanding the Attributes

### rel

### rel="stylesheet"

Tells the browser that the linked file is a stylesheet.

### href

### href="style.css"

Specifies the location of the stylesheet.

### Linking Stylesheets in Subfolders

### Project Structure:

### project/├── index.html└── css/ └── style.css

### HTML:

```html
<link rel="stylesheet" href="css/style.css">
```

The browser follows the path and loads the file.

## Understanding CSS Syntax

Every CSS rule follows a specific structure.

### Example:

```css
h1 { color: blue;}
```

### A CSS rule contains three main parts:

- Selector

- Property

- Value

### Selector

The selector identifies which element should receive the styles.

### Example:

### h1

This targets all <h1> elements.

### Property

The property specifies what should be changed.

### Example:

### color

The property controls text color.

### Value

The value specifies how the property should be applied.

### Example:

### blue

The browser uses blue as the text color.

### Complete Rule

```css
h1 { color: blue;}
```

### Meaning:

Apply a blue text color to all <h1> elements.

## Multiple Declarations

A selector can contain multiple declarations.

### Example:

```css
h1 { color: blue; font-size: 40px; text-align: center;}
```

The browser applies all declarations to the heading.

## Understanding Curly Braces

Curly braces contain the declarations for a selector.

### Example:

```css
p { color: gray;}
```

Everything inside the braces belongs to the selector.

## Understanding Semicolons

Each declaration ends with a semicolon.

### Example:

```css
p { color: gray; font-size: 18px;}
```

Semicolons separate declarations and improve readability.

## CSS Comments

Comments allow developers to leave notes within CSS files.

### Example:

```css
/* Main Heading Styles */h1 { color: navy;}
```

The browser ignores comments during rendering.

### Multi-Line Comments

### /*Primary Brand ColorsBlue: Main ColorGray: Secondary Color*/

Comments help document code and improve maintainability.

## Browser Default Styles

Every browser includes built-in styles known as default styles or user-agent styles.

### Example:

```html
<h1>Welcome</h1><p>Hello World</p>
```

### Even without CSS, the browser displays:

- Large headings

- Margins around elements

- Underlined links

- Bulleted lists

These styles are provided automatically.

## Why Browser Defaults Exist

Default styles ensure that plain HTML documents remain readable.

Without them, web pages would appear difficult to understand.

## Examples of Browser Defaults

### Heading:

```html
<h1>Heading</h1>
```

### Typically appears:

- Large

- Bold

- With spacing

### Link:

```html
<a href="#">Click Here</a>
```

### Typically appears:

- Blue

- Underlined

### List:

```html
<ul> <li>Item</li></ul>
```

### Typically appears:

- With bullets

- Indented

## Inspecting Browser Default Styles

Modern browsers provide Developer Tools that allow you to inspect applied styles.

### You can view:

- Browser default styles

- Author styles

- Computed styles

This makes debugging much easier.

## Your First CSS Project

### index.html

<!DOCTYPE html><html><head> <link rel="stylesheet" href="style.css"></head><body><h1>My First CSS Page</h1><p>Learning CSS is exciting.</p></body></html>

### style.css

```css
body { background-color: #f5f5f5;}h1 { color: navy;}p { color: gray;}
```

When the page loads, the browser applies the stylesheet and displays a styled webpage.

## Common Beginner Mistakes

### Missing Semicolons

### Incorrect:

```css
h1 { color: blue}
```

### Correct:

```css
h1 { color: blue;}
```

### Missing Curly Braces

### Incorrect:

```css
h1 color: blue;
```

### Correct:

```css
h1 { color: blue;}
```

### Incorrect File Paths

### Incorrect:

```html
<link rel="stylesheet" href="styles.css">
```

### when the file is actually:

### style.css

Always verify file names and folder locations.

### Mixing HTML and CSS Incorrectly

### Incorrect:

```html
<head>h1 { color: blue;}</head>
```

### Correct:

```html
<style>h1 { color: blue;}</style>
```

## Best Practices

- Prefer external stylesheets for real projects.

- Keep CSS organized and readable.

- Use comments when necessary.

- Maintain consistent formatting.

- Avoid excessive inline styles.

- Separate structure from presentation.

- Test styles in multiple browsers.

Developing these habits early will make advanced CSS much easier to learn.

## Chapter Summary

## Key Terms

## Practice Questions

- What is a stylesheet?

- What are the three ways to apply CSS?

- Why is external CSS preferred in professional projects?

- What is a selector?

- What is a property?

- What is a value?

- Why are semicolons important?

- What are browser default styles?

- How do you link an external stylesheet?

- What are some common beginner mistakes when writing CSS?

## Hands-On Exercise

### Create an HTML page containing:

- One heading

- Two paragraphs

- One link

### Create a separate stylesheet and:

- Change the heading color.

- Change paragraph colors.

- Add a background color to the page.

- Change the font size of the heading.

- Add comments to the stylesheet.

Observe how CSS changes the appearance of the page while the HTML structure remains unchanged.

## Key Takeaways (recorded)

- CSS controls the visual presentation of web pages.
- Stylesheets contain collections of CSS rules.
- CSS can be applied using inline, internal, or external methods.
- External CSS is the preferred approach for professional projects.
- CSS rules consist of selectors, properties, and values.
- Curly braces contain declarations.
- Semicolons separate declarations.
- Browsers provide default styles for HTML elements.
- Understanding CSS syntax is essential before learning advanced styling techniques.

