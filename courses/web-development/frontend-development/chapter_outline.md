# Frontend Development — Chapter Outline

> Course ID `FRONTEND-DEVELOPMENT` · domain `web-development` · 12 chapters · 49 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn HTML, CSS, JavaScript, modern frameworks (React, Vue), accessibility, performance, and the principles of building interfaces that are fast, usable, and inclusive. Building the interfaces users touch. The course is designed as a complete beginner-to-competency journey: What Frontend Development Is → HTML for Real Pages → CSS Layout for Real Interfaces → JavaScript in the Browser → Building Interactive Components → Fetching Data from APIs → State and Data on the Frontend → Tooling and Modern Workflows → Accessibility and Inclusive Design → Performance and Debugging → Frameworks: A Gentle Introduction to React → Capstone Project and Final Assessment.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Build a complete, responsive, interactive web interface from a blank page, using semantic HTML, modern CSS layout and browser JavaScript.
- Fetch data from real APIs and render it safely and efficiently in the browser.
- Use the professional frontend workflow: npm, a bundler, browser developer tools and version control.
- Ship an accessible, fast portfolio project to the public web and explain every technical decision in it.

## Complete Chapter Index

### Chapter 1 — What Frontend Development Is

- **Directory:** `chapters/01-what-frontend-development-is`
- **Purpose:** Orient the learner: what frontend developers actually do, how browsers turn code into pages, and how this course connects to the dedicated HTML, CSS and JavaScript courses.
- **Learning objectives:**
  - Explain what the frontend is, name the three core technologies, and describe what frontend developers deliver.
  - Describe the journey from HTML source to pixels on screen: parsing, the DOM, styling, layout and paint.
  - Set up a working environment with a code editor, browser developer tools and a local project folder.
  - Plan a path through the course and its companion HTML, CSS and JavaScript courses without repeating their content.
- **Concepts:** frontend vs backend; browser rendering; HTML, CSS and JavaScript roles; developer toolkit; URL and HTTP basics.
- **Lessons:**
  - 1. Introduction to Frontend Development *(published)*
  - 2. How Browsers Turn Code into Pages *(planned)*
  - 3. The Frontend Developer's Toolkit *(planned)*
  - 4. How This Course Fits Together *(planned)*
- **Practical work:** Learners sketch the rendering pipeline on paper and identify HTML, CSS and JavaScript in the page source of a real website using browser developer tools.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what the frontend is, name the three core technologies, and describe what frontend developers deliver?

### Chapter 2 — HTML for Real Pages

- **Directory:** `chapters/02-html-for-real-pages`
- **Purpose:** Apply semantic HTML the way working developers use it: structuring real page layouts, collecting data with forms, and embedding media correctly.
- **Learning objectives:**
  - Choose the right landmark elements for a real page layout and justify each choice.
  - Build a working form with labels, input types and validation attributes, and explain how data reaches the server.
  - Embed images, video and icons with correct attributes, alt text and file formats.
  - Run an HTML validator, interpret its errors, and fix a broken page step by step.
- **Concepts:** semantic landmarks; document outlines; forms and inputs; media elements; HTML validation.
- **Lessons:**
  - 1. Semantic Structure in Practice *(planned)*
  - 2. Forms that Collect Data *(planned)*
  - 3. Media and Assets on Real Pages *(planned)*
  - 4. Validating and Debugging HTML *(planned)*
- **Practical work:** Learners build the skeleton of a realistic multi-section page — header, nav, article, sidebar, footer — and validate it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Frontend Development Is)
- **Expected competencies:** Can you, in your own words and without notes, choose the right landmark elements for a real page layout and justify each choice?

### Chapter 3 — CSS Layout for Real Interfaces

- **Directory:** `chapters/03-css-layout-for-real-interfaces`
- **Purpose:** Move from styling single elements to laying out complete responsive interfaces with flexbox and grid.
- **Learning objectives:**
  - Predict exactly how padding, border, margin and box-sizing change an element's rendered size.
  - Arrange navigation bars and toolbars with flexbox and align their children confidently.
  - Build full page layouts and card grids with CSS grid tracks, areas and gaps.
  - Make one layout adapt gracefully from phone to desktop using a mobile-first workflow.
- **Concepts:** the box model; flexbox; CSS grid; responsive media queries; mobile-first design.
- **Lessons:**
  - 1. Box Model and Sizing Intuition *(planned)*
  - 2. Flexbox for One-Dimensional Layouts *(planned)*
  - 3. Grid for Two-Dimensional Layouts *(planned)*
  - 4. Responsive Design with Media Queries *(planned)*
- **Practical work:** Learners rebuild three classic interface patterns — navigation bar, card grid, and two-column layout — first with flexbox, then with grid.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (HTML for Real Pages)
- **Expected competencies:** Can you, in your own words and without notes, predict exactly how padding, border, margin and box-sizing change an element's rendered size?

### Chapter 4 — JavaScript in the Browser

- **Directory:** `chapters/04-javascript-in-the-browser`
- **Purpose:** Connect JavaScript to the page: finding elements, reacting to events, and changing content safely.
- **Learning objectives:**
  - Select elements with querySelector and read or update their text, attributes and classes.
  - Attach event listeners for clicks, input and keyboard actions and explain event flow in plain terms.
  - Change page content without innerHTML injection risks by using textContent and element creation.
  - Build a small interactive widget end to end: markup, styles, script, and a manual test list.
- **Concepts:** the DOM as a tree; querySelector; events and listeners; classList; avoiding innerHTML pitfalls.
- **Lessons:**
  - 1. Finding and Changing Page Elements *(planned)*
  - 2. Reacting to Events *(planned)*
  - 3. Updating the Page Safely *(planned)*
  - 4. A First Interactive Widget *(planned)*
- **Practical work:** Learners wire a small interactive widget — a button that adds items to a list — and trace each DOM change in developer tools.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (CSS Layout for Real Interfaces)
- **Expected competencies:** Can you, in your own words and without notes, select elements with querySelector and read or update their text, attributes and classes?

### Chapter 5 — Building Interactive Components

- **Directory:** `chapters/05-building-interactive-components`
- **Purpose:** Assemble the classic frontend components every developer meets: tabs, accordions, modals and an editable list.
- **Learning objectives:**
  - Build tab panels and accordions that remember their open state and work by keyboard.
  - Open a dialog, trap focus inside it, and restore focus correctly on close.
  - Combine forms, events and DOM updates into a task list the user can add to, complete and delete.
  - Refactor one-off widgets into functions that accept options and can be dropped into any page.
- **Concepts:** component thinking; show/hide state; keyboard support; modals and focus; reusable patterns.
- **Lessons:**
  - 1. Tabs and Accordions *(planned)*
  - 2. Modals and Focus Management *(planned)*
  - 3. An Editable Task List *(planned)*
  - 4. Making Components Reusable *(planned)*
- **Practical work:** Learners build a tab panel and a modal dialog that work with both mouse and keyboard, then reuse them on a second page.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (JavaScript in the Browser)
- **Expected competencies:** Can you, in your own words and without notes, build tab panels and accordions that remember their open state and work by keyboard?

### Chapter 6 — Fetching Data from APIs

- **Directory:** `chapters/06-fetching-data-from-apis`
- **Purpose:** Give pages live data: call real APIs with fetch, handle JSON, show loading and error states gracefully.
- **Learning objectives:**
  - Explain what an API is with a restaurant analogy and read a real JSON response by hand.
  - Request data with fetch and await, then turn the JSON into rendered page content.
  - Design honest loading, empty and error interfaces so the page never silently breaks.
  - Render API results into the DOM safely, including lists, images and links from the data.
- **Concepts:** what an API is; fetch and promises; JSON; loading and error states; CORS in plain language.
- **Lessons:**
  - 1. What an API Gives You *(planned)*
  - 2. fetch, await and JSON *(planned)*
  - 3. Loading and Error States *(planned)*
  - 4. Rendering API Data into the Page *(planned)*
- **Practical work:** Learners load live data from a public API into a card list, including a deliberate network failure to force the error path.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Building Interactive Components)
- **Expected competencies:** Can you, in your own words and without notes, explain what an API is with a restaurant analogy and read a real JSON response by hand?

### Chapter 7 — State and Data on the Frontend

- **Directory:** `chapters/07-state-and-data-on-the-frontend`
- **Purpose:** Teach how to hold and update application state in the browser without losing the page to spaghetti code.
- **Learning objectives:**
  - Define state for a page and separate data that changes from markup that does not.
  - Rebuild an interactive page so every change flows through one state object and re-renders it.
  - Persist state across reloads with localStorage and handle the private-browsing failure case.
  - Compute filtered and sorted views from state without mutating the underlying data.
- **Concepts:** state; single source of truth; render from state; persistence with localStorage; derived data.
- **Lessons:**
  - 1. What State Means on a Page *(planned)*
  - 2. One Source of Truth *(planned)*
  - 3. Remembering State with localStorage *(planned)*
  - 4. Filtering, Sorting, Derived Views *(planned)*
- **Practical work:** Learners refactor the task list so all data lives in one state object that renders the page and persists across reloads.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Fetching Data from APIs)
- **Expected competencies:** Can you, in your own words and without notes, define state for a page and separate data that changes from markup that does not?

### Chapter 8 — Tooling and Modern Workflows

- **Directory:** `chapters/08-tooling-and-modern-workflows`
- **Purpose:** Introduce the professional workflow: npm packages, a bundler, code quality tools, and shipping files to the web.
- **Learning objectives:**
  - Install packages with npm and explain what package.json and lockfiles record.
  - Run a bundler's dev server with hot reload and produce a minified production build.
  - Set up a linter and formatter, interpret their messages, and fix a sample of real warnings.
  - Deploy a production build to a static hosting service and verify it live with cache-busting.
- **Concepts:** npm and package.json; bundlers; development vs production builds; linting and formatting; deployment.
- **Lessons:**
  - 1. npm and package.json *(planned)*
  - 2. Bundlers and Dev Servers *(planned)*
  - 3. Linters and Formatters *(planned)*
  - 4. Deploying a Frontend Project *(planned)*
- **Practical work:** Learners move their project into an npm + bundler setup, add a linter, and deploy a production build to a static host.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (State and Data on the Frontend)
- **Expected competencies:** Can you, in your own words and without notes, install packages with npm and explain what package.json and lockfiles record?

### Chapter 9 — Accessibility and Inclusive Design

- **Directory:** `chapters/09-accessibility-and-inclusive-design`
- **Purpose:** Make interfaces usable by everyone: keyboard users, screen reader users, and people on slow connections.
- **Learning objectives:**
  - Explain who is excluded by inaccessible pages and what the law and guidelines expect.
  - Operate and repair an interface using only the keyboard, including focus order and visible focus.
  - Add ARIA roles, labels and live-region announcements only where semantics fall short.
  - Measure colour contrast, size text readably, and respect reduced-motion preferences.
- **Concepts:** accessibility; semantic advantage; ARIA basics; contrast and readability; WCAG in plain language.
- **Lessons:**
  - 1. Why Accessibility Matters *(planned)*
  - 2. Keyboard-First Interfaces *(planned)*
  - 3. Screen Readers and ARIA *(planned)*
  - 4. Contrast, Readability and Motion *(planned)*
- **Practical work:** Learners audit their own capstone pages with keyboard-only navigation and a screen reader checklist, then fix what fails.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Tooling and Modern Workflows)
- **Expected competencies:** Can you, in your own words and without notes, explain who is excluded by inaccessible pages and what the law and guidelines expect?

### Chapter 10 — Performance and Debugging

- **Directory:** `chapters/10-performance-and-debugging`
- **Purpose:** Measure and fix the two everyday frontend problems: pages that are slow and code that does not do what the learner expected.
- **Learning objectives:**
  - Diagnose a slow page by reading the network panel: large images, blocking scripts and request chains.
  - Apply the standard fixes: compressed images, deferred scripts, fewer requests, and lazy loading.
  - Set breakpoints, step through code, inspect variables and squash a real bug end to end.
  - Quantify a performance change with before/after measurements rather than impressions.
- **Concepts:** performance metrics; network waterfall; rendering cost; breakpoints and console; profiling.
- **Lessons:**
  - 1. How Pages Get Slow *(planned)*
  - 2. Making Pages Fast *(planned)*
  - 3. Debugging JavaScript in the Browser *(planned)*
  - 4. Measuring Before and After *(planned)*
- **Practical work:** Learners take a deliberately slow demo page and cut its load time by half using the network and performance panels.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Accessibility and Inclusive Design)
- **Expected competencies:** Can you, in your own words and without notes, diagnose a slow page by reading the network panel: large images, blocking scripts and request chains?

### Chapter 11 — Frameworks: A Gentle Introduction to React

- **Directory:** `chapters/11-frameworks-a-gentle-introduction-to-react`
- **Purpose:** Introduce component-based thinking with React, so the learner understands what frameworks add and when to reach for one.
- **Learning objectives:**
  - Explain the problem manual DOM updates cause and what declarative rendering solves.
  - Break a page into React components that receive data through props.
  - Add state to a component and predict exactly when and why it re-renders.
  - Rebuild the earlier task list in React and articulate the trade-offs honestly.
- **Concepts:** components; props; state and re-rendering; declarative rendering; when a framework helps.
- **Lessons:**
  - 1. Why Frameworks Exist *(planned)*
  - 2. Components and Props *(planned)*
  - 3. State and Re-Rendering in React *(planned)*
  - 4. Rebuilding the Task List in React *(planned)*
- **Practical work:** Learners rebuild their task list as a small React app with components and props, then compare it with their vanilla version.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Performance and Debugging)
- **Expected competencies:** Can you, in your own words and without notes, explain the problem manual DOM updates cause and what declarative rendering solves?

### Chapter 12 — Capstone Project and Final Assessment

- **Directory:** `chapters/12-capstone-project-and-final-assessment`
- **Purpose:** Integrate everything into one real project — planned, built, tested, accessible, deployed — plus a consolidated assessment across all chapters.
- **Learning objectives:**
  - Turn a rough idea into a page list, a component sketch and a realistic build order.
  - Implement the planned pages with semantic markup, responsive layout and interactive features.
  - Review the project against the course checklists and fix accessibility, performance and code-quality issues.
  - Deploy the final project, write its README, and present it as a portfolio piece.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** project planning; integration of all skills; code review of one's own work; portfolio presentation; final assessment.
- **Lessons:**
  - 1. Planning the Project *(planned)*
  - 2. Building the Core Pages *(planned)*
  - 3. Polishing and Reviewing Your Work *(planned)*
  - 4. Shipping and Presenting the Project *(planned)*
  - 5. Final Assessment and Next Steps *(planned)*
- **Practical work:** Learners design, build and deploy a personal portfolio page with a live data section, then complete the course-wide assessment.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Frameworks: A Gentle Introduction to React)
- **Expected competencies:** Can you, in your own words and without notes, turn a rough idea into a page list, a component sketch and a realistic build order?

## Course Progression Map

```text
START
  ↓ 1. What Frontend Development Is
  ↓ 2. HTML for Real Pages
  ↓ 3. CSS Layout for Real Interfaces
  ↓ 4. JavaScript in the Browser
  ↓ 5. Building Interactive Components
  ↓ 6. Fetching Data from APIs
  ↓ 7. State and Data on the Frontend
  ↓ 8. Tooling and Modern Workflows
  ↓ 9. Accessibility and Inclusive Design
  ↓ 10. Performance and Debugging
  ↓ 11. Frameworks: A Gentle Introduction to React
  ↓ 12. Capstone Project and Final Assessment
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners sketch the rendering pipeline on paper and identify HTML, CSS and JavaScript in the page source of a real website using browser developer tools.
- Chapter 2: Learners build the skeleton of a realistic multi-section page — header, nav, article, sidebar, footer — and validate it.
- Chapter 3: Learners rebuild three classic interface patterns — navigation bar, card grid, and two-column layout — first with flexbox, then with grid.
- Chapter 4: Learners wire a small interactive widget — a button that adds items to a list — and trace each DOM change in developer tools.
- Chapter 5: Learners build a tab panel and a modal dialog that work with both mouse and keyboard, then reuse them on a second page.
- Chapter 6: Learners load live data from a public API into a card list, including a deliberate network failure to force the error path.
- Chapter 7: Learners refactor the task list so all data lives in one state object that renders the page and persists across reloads.
- Chapter 8: Learners move their project into an npm + bundler setup, add a linter, and deploy a production build to a static host.
- Chapter 9: Learners audit their own capstone pages with keyboard-only navigation and a screen reader checklist, then fix what fails.
- Chapter 10: Learners take a deliberately slow demo page and cut its load time by half using the network and performance panels.
- Chapter 11: Learners rebuild their task list as a small React app with components and props, then compare it with their vanilla version.
- Chapter 12: Learners design, build and deploy a personal portfolio page with a live data section, then complete the course-wide assessment.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Frontend Development terminology (for example: frontend vs backend, browser rendering, HTML, CSS and JavaScript roles, developer toolkit, URL and HTTP basics, semantic landmarks, document outlines, forms and inputs) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- MDN Web Docs (developer.mozilla.org) — the authoritative reference for HTML, CSS and JavaScript in the browser.
- web.dev (web.dev) — Google's practical guides on performance, accessibility and modern CSS.
- The Frontend Developer Career Path materials published by the course seeds in this repository.
- React official documentation (react.dev) for the framework chapters.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches how the three core technologies come together in real projects. The dedicated HTML, CSS and JavaScript courses in this domain teach each language in depth; this course applies them at project level and defers to them for language specifics.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
