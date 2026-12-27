---
lesson_id: CSS-DESIGN-SYSTEMS-CH01-L01
title: "Introduction to the Web"
chapter_id: CSS-DESIGN-SYSTEMS-CH01
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "internet,world-wide-web,website,web-page,url,domain-name,dns,client,server,http,https,html,css,javascript,frontend,backend,full-stack-development,browser,deployment,framework,repository,version-control,web-application"
original_slug: "chapter-1-introduction-to-the-web"
---

**Summary.** The World Wide Web (WWW) is a system of interconnected web pages and resources that can be accessed through the Internet using a web browser.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand what the World Wide Web is.
- Explain how websites work.
- Understand client-server architecture.
- Differentiate between HTML, CSS, and JavaScript.
- Distinguish frontend development from backend development.
- Understand the modern web development ecosystem.
- Build a strong foundation for learning CSS and frontend development.

---

# Introduction to the Web

## Learning Objectives

## What is the Web?

The World Wide Web (WWW) is a system of interconnected web pages and resources that can be accessed through the Internet using a web browser.

When people say they are "using the internet," they are often referring to the web.

### Examples of websites:

- Google

- YouTube

- Facebook

- Amazon

- Wikipedia

- Netflix

### The web allows users to:

- Read information

- Watch videos

- Shop online

- Learn new skills

- Communicate with others

- Use web applications

The web is one of the most important technologies ever created because it connects billions of people and devices worldwide.

## Internet vs Web

Many beginners think the Internet and the Web are the same thing, but they are different.

### Internet

The Internet is a global network of connected computers and devices.

It provides the infrastructure that allows devices to communicate.

### Web

The Web is a service that runs on top of the Internet.

It allows users to access websites through browsers.

### Simple Analogy

### Think of:

- Internet = Roads

- Web = Cars traveling on those roads

Without roads, cars cannot move.

Without the Internet, websites cannot function.

## What is a Website?

A website is a collection of related web pages stored on a server and accessible through a domain name.

### Examples:

- google.com

- amazon.com

- wikipedia.org

### A website may contain:

- Text

- Images

- Videos

- Forms

- Interactive features

- Databases

Modern websites often behave like software applications.

### Examples:

- Gmail

- Google Docs

- ChatGPT

- Canva

These are called web applications.

## What Happens When You Visit a Website?

### Suppose you enter:

```css
https://www.example.com
```

in your browser.

Several processes occur behind the scenes.

### Step 1: User Requests a Website

You type a URL into the browser.

### Example:

```css
https://www.example.com
```

The browser begins locating the website.

### Step 2: DNS Lookup

Humans remember names.

Computers use IP addresses.

### The browser asks a DNS (Domain Name System) server:

### "Which IP address belongs to this domain?"

### Example:

### www.example.com↓93.184.216.34

DNS acts like the phonebook of the Internet.

### Step 3: Browser Contacts the Server

The browser sends a request to the server hosting the website.

The request is usually made using HTTP or HTTPS.

### Example request:

### GET / HTTP/1.1

### The browser asks:

### "Please send me the homepage."

### Step 4: Server Processes Request

The server receives the request.

### It may:

- Retrieve files

- Access databases

- Execute backend code

- Generate content

### Step 5: Server Sends Response

### The server returns resources such as:

- HTML files

- CSS files

- JavaScript files

- Images

- Videos

### Step 6: Browser Renders the Page

### The browser:

- Reads HTML

- Applies CSS

- Executes JavaScript

- Displays the page

The user finally sees the website.

## Understanding URLs

A URL (Uniform Resource Locator) is the address of a resource on the web.

### Example:

```css
https://www.example.com/products/index.html
```

### URL Components

### Protocol

```css
https://
```

Specifies how communication occurs.

### Domain Name

### www.example.com

Identifies the website.

### Path

### /products/index.html

Specifies the resource location.

## Client–Server Architecture

The web operates using a client-server model.

### Client

The client is the device requesting information.

### Examples:

- Chrome

- Firefox

- Safari

- Edge

The browser acts as the client.

### Server

The server stores and provides website resources.

It responds to client requests.

### Examples:

- Apache

- Nginx

- Node.js Servers

### Communication Flow

### Client ↓ RequestServer ↓ ResponseClient

This communication happens constantly while using websites.

## Request and Response Cycle

Every website interaction follows the same pattern.

### Request

Sent by the client.

### Examples:

- Open homepage

- Submit form

- Search product

### Response

Returned by the server.

### Examples:

- HTML page

- JSON data

- Images

- Error messages

### Example

### User clicks:

### Login

### Browser sends:

### POST Request

### Server responds:

### Login Success

### or

### Invalid Credentials

## Static Websites vs Dynamic Websites

## Static Websites

Static websites send pre-created pages.

### Characteristics:

- Fast

- Simple

- Easy to host

### Examples:

- Portfolio websites

- Documentation sites

- Landing pages

## Dynamic Websites

Dynamic websites generate content based on user interactions.

### Characteristics:

- Interactive

- Database-driven

- Personalized

### Examples:

- Facebook

- Amazon

- Netflix

- Gmail

## The Role of HTML, CSS, and JavaScript

Every modern website is built using three core technologies.

## HTML — Structure

HTML (HyperText Markup Language) provides the structure of a webpage.

### Example:

```html
<h1>Welcome</h1><p>This is a website.</p>
```

### HTML defines:

- Headings

- Paragraphs

- Images

- Links

- Forms

- Tables

Think of HTML as the skeleton of a human body.

## CSS — Presentation

CSS (Cascading Style Sheets) controls appearance.

### Example:

```css
h1 { color: blue; font-size: 40px;}
```

### CSS controls:

- Colors

- Layouts

- Fonts

- Spacing

- Animations

- Responsive design

Think of CSS as clothing, makeup, and decoration.

## JavaScript — Behavior

JavaScript adds functionality and interactivity.

### Example:

```css
button.onclick = function() { alert("Hello!");};
```

### JavaScript controls:

- User interactions

- Animations

- Dynamic content

- API communication

- Application logic

Think of JavaScript as muscles and the nervous system.

## How HTML, CSS, and JavaScript Work Together

### Example:

### HTML

```html
<button>Click Me</button>
```

### CSS

```css
button { background: blue; color: white;}
```

### JavaScript

```css
button.onclick = function() { alert("Button Clicked");};
```

### Result:

- HTML creates the button.

- CSS styles the button.

- JavaScript makes it interactive.

## Frontend vs Backend Development

Modern web development is divided into two major areas.

## Frontend Development

Frontend refers to everything users see and interact with.

### Responsibilities:

- User Interface (UI)

- Layouts

- Navigation

- Forms

- Responsiveness

- Animations

### Common Technologies:

- HTML

- CSS

- JavaScript

- React

- Vue

- Angular

## Backend Development

Backend refers to everything running on the server.

### Responsibilities:

- Databases

- Authentication

- APIs

- Business Logic

- Security

### Common Technologies:

- Node.js

- Python

- Java

- PHP

- C#

- PostgreSQL

- MySQL

## Comparison

## Full-Stack Development

A Full-Stack Developer works with both frontend and backend technologies.

### Skills include:

### Frontend:

- HTML

- CSS

- JavaScript

- React

### Backend:

- APIs

- Databases

- Authentication

### Deployment:

- Hosting

- Cloud Platforms

- CI/CD

Full-stack developers can build complete web applications independently.

## Modern Web Development Ecosystem

Modern websites involve many tools beyond HTML, CSS, and JavaScript.

### Version Control

Tracks code changes.

### Example:

- Git

### Code Hosting

Stores repositories online.

### Example:

- GitHub

### Code Editors

Used for writing code.

### Examples:

- Visual Studio Code

- WebStorm

### CSS Frameworks

Speed up styling.

### Examples:

- Bootstrap

- Tailwind CSS

### JavaScript Frameworks

Used for building modern applications.

### Examples:

- React

- Vue.js

- Angular

### Deployment Platforms

Used to host websites.

### Examples:

- Vercel

- Netlify

## Chapter Summary

## Key Terms

## Key Takeaways (recorded)

- The World Wide Web allows users to access websites through browsers.
- Websites work using a client-server architecture.
- Browsers request resources from servers and render them for users.
- HTML provides structure.
- CSS provides styling and visual presentation.
- JavaScript provides behavior and interactivity.
- Frontend development focuses on the user interface.
- Backend development focuses on server-side functionality.
- Full-stack developers work with both frontend and backend technologies.
- Modern web development includes frameworks, build tools, version control systems, and deployment platforms.

