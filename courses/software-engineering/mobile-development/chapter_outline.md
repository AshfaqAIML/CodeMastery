# Mobile Development — Chapter Outline

> Course ID `MOBILE-DEVELOPMENT` · domain `software-engineering` · 10 chapters · 38 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn iOS, Android, and cross-platform development (React Native, Flutter). Master touch interfaces, mobile UX, app lifecycle, and mobile-specific performance and battery considerations. Building native and cross-platform mobile apps. The course is designed as a complete beginner-to-competency journey: What Mobile Development Is → Your First App → Screens and Navigation → State and Data → Talking to the Network → Device Features → Mobile Interface Craft → Quality on Mobile → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain how mobile apps differ from web apps and how the two platforms' ecosystems shape every decision.
- Build a working cross-platform mobile app with screens, navigation and device features.
- Follow a professional mobile workflow: a real device, debugging tools, stores' requirements and release preparation.
- Respect the mobile constraints users feel daily: performance, battery, offline behaviour and permissions.

## Complete Chapter Index

### Chapter 1 — What Mobile Development Is

- **Directory:** `chapters/01-what-mobile-development-is`
- **Purpose:** Set the scene honestly: what mobile apps are, how app stores shape delivery, and how a phone's constraints differ from a laptop's.
- **Learning objectives:**
  - Explain what mobile development is and the careers it offers.
  - Explain the store review, install and update model that replaces web deployment.
  - Explain battery, network, screen and input constraints that change every design decision.
  - Compare native, cross-platform and web-app strategies with trade-offs.
- **Concepts:** mobile app anatomy; the app-store model; mobile constraints.
- **Lessons:**
  - 1. Introduction to Mobile Development *(published)*
  - 2. How Mobile Apps Reach Users *(planned)*
  - 3. How Phones Differ from Laptops *(planned)*
  - 4. Choosing a Development Approach *(planned)*
- **Practical work:** Learners audit three apps on their own phones, mapping each screen and every permission it requests.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what mobile development is and the careers it offers?

### Chapter 2 — Your First App

- **Directory:** `chapters/02-your-first-app`
- **Purpose:** Ship something real in the first study hour: set up the cross-platform toolchain, run on a device, and change something visible.
- **Learning objectives:**
  - Install the framework, emulators and device drivers needed to run a real app.
  - Deploy to a physical device and understand emulator versus device differences.
  - Build and customise a screen with text, images and layout components.
  - Explain the component model and how styles transfer between platforms.
- **Concepts:** toolchain setup; running on devices; hot reload; core components.
- **Lessons:**
  - 1. Setting Up the Toolchain *(planned)*
  - 2. Running on Your Own Device *(planned)*
  - 3. Your First Screen *(planned)*
  - 4. Core Components and Styling *(planned)*
- **Practical work:** Learners create their first app, run it on their own phone, and customise a screen with hot reload.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Mobile Development Is)
- **Expected competencies:** Can you, in your own words and without notes, install the framework, emulators and device drivers needed to run a real app?

### Chapter 3 — Screens and Navigation

- **Directory:** `chapters/03-screens-and-navigation`
- **Purpose:** Structure an app like the platforms expect: stacks, tabs and flows, with state that survives navigation.
- **Learning objectives:**
  - Explain stacks, tabs and drawers with everyday app examples.
  - Implement stack navigation and pass structured parameters between screens.
  - Organise an app's main areas with tabs and keep each tab's state alive.
  - Design onboarding, auth and back behaviour deliberately.
- **Concepts:** navigation stacks; tab and drawer patterns; params and routes; screen state.
- **Lessons:**
  - 1. How Mobile Navigation Works *(planned)*
  - 2. Moving Between Screens *(planned)*
  - 3. Tab-Based Apps *(planned)*
  - 4. Navigation Flows That Feel Right *(planned)*
- **Practical work:** Learners build a three-tab, five-screen app with a stack flow and pass data between screens.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Your First App)
- **Expected competencies:** Can you, in your own words and without notes, explain stacks, tabs and drawers with everyday app examples?

### Chapter 4 — State and Data

- **Directory:** `chapters/04-state-and-data`
- **Purpose:** Give the app a brain: component state, shared state, forms and a local database that survives restarts.
- **Learning objectives:**
  - Manage what a screen remembers while it is visible.
  - Lift state appropriately and avoid the prop-drilling trap.
  - Build forms with validation that respect keyboards and touch.
  - Store data on device and reload it on launch.
- **Concepts:** component state; shared state patterns; forms; local storage.
- **Lessons:**
  - 1. Component State on Mobile *(planned)*
  - 2. Sharing State across Screens *(planned)*
  - 3. Forms and Input on Small Screens *(planned)*
  - 4. Local Data That Persists *(planned)*
- **Practical work:** Learners build a complete note-taking feature: form, list, storage and persistence across app restarts.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Screens and Navigation)
- **Expected competencies:** Can you, in your own words and without notes, manage what a screen remembers while it is visible?

### Chapter 5 — Talking to the Network

- **Directory:** `chapters/05-talking-to-the-network`
- **Purpose:** Make the app live: request APIs, show loading and error states honestly, and cache for offline.
- **Learning objectives:**
  - Fetch data on mobile and handle slow networks from the start.
  - Design the empty, loading and failure versions of every screen.
  - Detect connectivity, queue work and keep the app usable without a network.
  - Cache API responses and decide staleness policies users can understand.
- **Concepts:** API calls; loading and error states; offline handling; caching.
- **Lessons:**
  - 1. Requesting Data from APIs *(planned)*
  - 2. Honest Loading and Error States *(planned)*
  - 3. Working Offline *(planned)*
  - 4. Caching Data Well *(planned)*
- **Practical work:** Learners wire their app to a real public API, then survive airplane mode with cached data and honest messaging.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (State and Data)
- **Expected competencies:** Can you, in your own words and without notes, fetch data on mobile and handle slow networks from the start?

### Chapter 6 — Device Features

- **Directory:** `chapters/06-device-features`
- **Purpose:** Unlock what makes a phone a phone: camera, location, notifications and files — each with its permission conversation.
- **Learning objectives:**
  - Capture and display media with the platform's permission flow.
  - Use location deliberately and explain the battery and privacy costs.
  - Send local and push notifications and design their interruptions carefully.
  - Explain runtime permissions and earn them with in-context requests.
- **Concepts:** camera and media; geolocation; push notifications; the permission model.
- **Lessons:**
  - 1. Camera, Photos and Media *(planned)*
  - 2. Where Am I? Location *(planned)*
  - 3. Notifications That Respect Users *(planned)*
  - 4. The Permission Model *(planned)*
- **Practical work:** Learners add one device feature to their app and write the permission rationale a user would actually accept.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Talking to the Network)
- **Expected competencies:** Can you, in your own words and without notes, capture and display media with the platform's permission flow?

### Chapter 7 — Mobile Interface Craft

- **Directory:** `chapters/07-mobile-interface-craft`
- **Purpose:** Make the app feel native: platform design languages, touch targets, lists that scroll smoothly and gestures.
- **Learning objectives:**
  - Recognise iOS and Android conventions and let the framework adapt.
  - Build efficient scrolling lists and profile frame drops.
  - Add swipes and taps that feel physical and remain discoverable.
  - Support screen readers, dynamic type and touch sizes that fit real hands.
- **Concepts:** platform design languages; lists and performance; gestures; accessibility on mobile.
- **Lessons:**
  - 1. The Two Design Languages *(planned)*
  - 2. Lists That Scroll Smoothly *(planned)*
  - 3. Touch and Gestures *(planned)*
  - 4. Mobile Accessibility *(planned)*
- **Practical work:** Learners restyle their app for each platform's design language and fix a janky list with a performance tool.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Device Features)
- **Expected competencies:** Can you, in your own words and without notes, recognise iOS and Android conventions and let the framework adapt?

### Chapter 8 — Quality on Mobile

- **Directory:** `chapters/08-quality-on-mobile`
- **Purpose:** Test and debug like a mobile professional: on-device debugging, automated smoke tests and the platform's review rules.
- **Learning objectives:**
  - Inspect logs, network and layout live on hardware.
  - Write automated smoke tests for the critical flows.
  - Read the platforms' review guidelines and find the violations in a sample app.
  - Produce a signed release artefact and its store listing.
- **Concepts:** on-device debugging; testing mobile apps; store guidelines; release preparation.
- **Lessons:**
  - 1. Debugging on a Real Device *(planned)*
  - 2. Testing Mobile Apps *(planned)*
  - 3. The Store Rulebook *(planned)*
  - 4. Preparing a Release Build *(planned)*
- **Practical work:** Learners debug a crash on a real device and take their app through a mock store-review checklist.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Mobile Interface Craft)
- **Expected competencies:** Can you, in your own words and without notes, inspect logs, network and layout live on hardware?

### Chapter 9 — Capstone Project

- **Directory:** `chapters/09-capstone-project`
- **Purpose:** Build one complete mobile application from idea to installable release, planned and shipped like a small product.
- **Learning objectives:**
  - Define the app's screens, data sources, device features and success criteria.
  - Implement the app with navigation, persistence, networking and error states.
  - Fix the rough edges, prepare the store listing and ship a release build.
- **Concepts:** app planning; full build; release artefact.
- **Lessons:**
  - 1. Plan Your App *(planned)*
  - 2. Build It End to End *(planned)*
  - 3. Polish and Produce a Release *(planned)*
- **Practical work:** Learners design, build and demo a complete app, ending with a release build installed on a classmate's phone.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Quality on Mobile)
- **Expected competencies:** Can you, in your own words and without notes, define the app's screens, data sources, device features and success criteria?

### Chapter 10 — Final Assessment and Next Steps

- **Directory:** `chapters/10-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and choose the platform-native path that matches the learner's goals.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose native iOS, native Android or cross-platform depth with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Mobile Skills Take You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and demo their capstone on a real device.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Mobile Development Is
  ↓ 2. Your First App
  ↓ 3. Screens and Navigation
  ↓ 4. State and Data
  ↓ 5. Talking to the Network
  ↓ 6. Device Features
  ↓ 7. Mobile Interface Craft
  ↓ 8. Quality on Mobile
  ↓ 9. Capstone Project
  ↓ 10. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners audit three apps on their own phones, mapping each screen and every permission it requests.
- Chapter 2: Learners create their first app, run it on their own phone, and customise a screen with hot reload.
- Chapter 3: Learners build a three-tab, five-screen app with a stack flow and pass data between screens.
- Chapter 4: Learners build a complete note-taking feature: form, list, storage and persistence across app restarts.
- Chapter 5: Learners wire their app to a real public API, then survive airplane mode with cached data and honest messaging.
- Chapter 6: Learners add one device feature to their app and write the permission rationale a user would actually accept.
- Chapter 7: Learners restyle their app for each platform's design language and fix a janky list with a performance tool.
- Chapter 8: Learners debug a crash on a real device and take their app through a mock store-review checklist.
- Chapter 9: Learners design, build and demo a complete app, ending with a release build installed on a classmate's phone.
- Chapter 10: Learners complete the consolidated assessment and demo their capstone on a real device.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Mobile Development terminology (for example: mobile app anatomy, the app-store model, mobile constraints, toolchain setup, running on devices, hot reload, core components, navigation stacks) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- React Native official documentation (reactnative.dev) — the cross-platform path this course uses hands-on.
- Apple Human Interface Guidelines (developer.apple.com/design) and Material Design (m3.material.io) — the two platforms' design systems.
- Android Developers and Apple Developer official portals for store and tooling requirements.
- The Frontend Development course in this repository — the HTML/CSS/JavaScript foundation this course builds on.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches mobile application development with a cross-platform framework. Platform-native iOS (Swift) and Android (Kotlin) internals are follow-on specialisations; UI/UX design theory belongs to the UI/UX course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **10** (programme limit is 25 — within limit).
