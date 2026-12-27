---
lesson_id: CSS-DESIGN-SYSTEMS-CH03-L08
title: "CSS Animations"
chapter_id: CSS-DESIGN-SYSTEMS-CH03
course_id: CSS-DESIGN-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 8
tags: "css-animation,keyframes,animation-name,duration,delay,iteration-count,timing-function,fill-mode,spinner,loading-animation,fade-in,slide-in,bounce,pulse,ui-animation"
original_slug: "chapter-32-css-animations"
---

**Summary.** Transitions animate changes between two states. Example: Transitions work well for: Hover Effects Focus Effects State Changes However, some animations require more control. Examples: Loading Spinners Moving Objects Progress Indicators Floating Elements…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand CSS Animations.
- Create animations using Keyframes.
- Control animation behavior with animation properties.
- Build loading animations.
- Create UI animations.
- Improve user engagement.
- Design smooth and professional motion effects.

---

# CSS Animations

## Learning Objectives

## Introduction

Transitions animate changes between two states.

Example:

```css
button:hover { background: blue;}
```

Transitions work well for:

Hover Effects

Focus Effects

State Changes

However, some animations require more control.

Examples:

Loading Spinners

Moving Objects

Progress Indicators

Floating Elements

Continuous Effects

For these situations, CSS provides Animations.

CSS Animations allow developers to create complex motion without JavaScript.

## What Are CSS Animations?

CSS Animations allow elements to move through multiple stages over time.

### Instead of:

### Start↓End

### Animations can define:

### Start↓Middle↓End

or many intermediate stages.

## Why CSS Animations Matter

### Benefits include:

- Improved user experience

- Better visual feedback

- Increased engagement

- Professional interfaces

- Reduced JavaScript dependency

## Understanding Keyframes

### The foundation of CSS Animations is:

### @keyframes

Keyframes define animation stages.

## Basic Syntax

```css
@keyframes animation-name { from { } to { }}
```

## First Animation

### Example:

```css
@keyframes moveRight { from { transform: translateX(0); } to { transform: translateX(200px); }}
```

### The element moves from:

### 0pxto200px

## Applying an Animation

### Example:

```css
.box { animation: moveRight 2s;}
```

### The animation runs for:

### Seconds

## Understanding Animation Flow

### Step 1:

### @keyframes

defines the animation.

### Step 2:

### animation

applies it.

## Using Percentages

### Instead of:

### from

### and

### to

you can use percentages.

### Example:

```css
@keyframes move { 0% { transform: translateX(0); } 50% { transform: translateX(100px); } 100% { transform: translateX(200px); }}
```

This creates multiple stages.

## Why Percentages Matter

### They allow:

- Complex motion

- Multiple animation states

- Fine-grained control

## Example: Fade In

```css
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; }}
```

### Apply:

```css
.hero { animation: fadeIn 1s;}
```

### Result:

### Invisible↓Visible

## Example: Slide Up

```css
@keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; }}
```

### Common for:

- Hero Sections

- Cards

- Modals

## Understanding Animation Properties

The animation shorthand combines several properties.

### Example:

```css
animation:fadeIn1sease0s1normalforwards;
```

## Animation Name

Specifies the keyframes.

### Example:

```css
animation-name:fadeIn;
```

## Animation Duration

Controls animation speed.

### Example:

```css
animation-duration:2s;
```

### Animation lasts:

### Seconds

## Animation Delay

Delays the animation start.

### Example:

```css
animation-delay:1s;
```

### Meaning:

### Wait 1 SecondThen Start

## Animation Timing Function

Controls motion speed.

### Common values:

### easelinearease-inease-outease-in-out

## Animation Iteration Count

Controls repetition.

### Example:

```css
animation-iteration-count:3;
```

Runs three times.

### Infinite animation:

```css
animation-iteration-count:infinite;
```

Runs forever.

## Animation Direction

Controls playback direction.

### Example:

```css
animation-direction:normal;
```

### Reverse:

```css
animation-direction:reverse;
```

### Alternate:

```css
animation-direction:alternate;
```

### Animation plays:

### Forward↓Backward↓Forward

## Animation Fill Mode

Determines what happens before and after the animation.

### Example:

```css
animation-fill-mode:forwards;
```

The element keeps its final state.

## Example

```css
@keyframes grow { from { transform: scale(1); } to { transform: scale(1.5); }}
```

```css
.box { animation: grow 1s forwards;}
```

The box remains enlarged.

## Loading Animations

Loading animations are extremely common.

### Examples:

- Spinners

- Dots

- Progress Indicators

## Spinner Example

### HTML:

```html
<div class="spinner"></div>
```

### CSS:

```css
.spinner { width: 50px; height: 50px; border: 5px solid lightgray; border-top-color: blue; border-radius: 50%; animation: spin 1s linear infinite;}
```

### Keyframes:

```css
@keyframes spin { to { transform: rotate(360deg); }}
```

### Result:

### Rotating Spinner

## Pulsing Loader

```css
@keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.2); } 100% { transform: scale(1); }}
```

Creates a heartbeat-like effect.

## Bouncing Dot Loader

```css
@keyframes bounce { 0% { transform: translateY(0); } 50% { transform: translateY(-15px); } 100% { transform: translateY(0); }}
```

Frequently used in chat applications.

## UI Animations

User Interface animations improve usability.

### Examples:

- Menus

- Modals

- Notifications

- Tooltips

## Modal Animation

```css
@keyframes modalEnter { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); }}
```

Creates a smooth appearance effect.

## Notification Animation

```css
@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); }}
```

### Used for:

- Toast Messages

- Alerts

- Notifications

## Floating Animation

```css
@keyframes float { 0% { transform: translateY(0); } 50% { transform: translateY(-10px); } 100% { transform: translateY(0); }}
```

### Popular in:

- Hero Graphics

- Illustrations

- Decorative Elements

## Text Animation

```css
@keyframes fadeText { from { opacity: 0; } to { opacity: 1; }}
```

Common for headings and hero sections.

## Combining Transformations

### Example:

```css
@keyframes zoomRotate { from { transform: scale(1) rotate(0deg); } to { transform: scale(1.2) rotate(360deg); }}
```

Multiple transformations can animate simultaneously.

## Common Animation Patterns

### Examples:

### Fade InSlide InScale UpBounceSpinFloat

These patterns appear across modern websites.

## Performance Considerations

### For smooth animations, prefer:

### transform

### and

### opacity

These properties are highly optimized.

## Avoid Animating

### Examples:

### widthheightmargintop

These may trigger layout recalculations.

## Animation vs Transition

## Transition

### Used when:

### User Interaction↓HoverFocusClick

## Animation

### Used when:

### Automatic MotionRepeated EffectsComplex Sequences

## Real-World Example: Hero Section

```css
.hero { animation: fadeIn 1s ease-out;}
```

Creates a smooth page introduction.

## Real-World Example: CTA Button

```css
.cta { animation: pulse 2s infinite;}
```

Draws attention to important actions.

## Common Beginner Mistakes

### Excessive Motion

Too many animations can overwhelm users.

### Long Durations

### Bad:

```css
animation:fadeIn 10s;
```

Feels sluggish.

### Infinite Animations Everywhere

Can become distracting.

### Animating Layout Properties

Can hurt performance.

### Ignoring Accessibility

Some users prefer reduced motion.

## Best Practices

- Use animations purposefully.

- Prefer transform and opacity.

- Keep motion subtle.

- Use loading animations sparingly.

- Test on mobile devices.

- Respect accessibility preferences.

- Focus on usability rather than decoration.

## Chapter Summary

## Key Terms

## Practice Questions

- What is a CSS Animation?

- What is the purpose of @keyframes?

- What is the difference between transitions and animations?

- What does animation duration control?

- What is animation iteration count?

- What does infinite mean?

- What is animation fill mode?

- Why are loading animations useful?

- Why are transform and opacity preferred for animations?

- How do animations improve user experience?

## Hands-On Exercise

### Create a webpage containing:

- Hero Section

- Loading Spinner

- Notification Banner

- Buttons

- Cards

### Apply:

- Fade In Animation

- Slide In Animation

- Spinner Animation

- Pulse Animation

- Floating Animation

### Then:

- Create custom keyframes.

- Experiment with timing functions.

- Build a loading screen.

- Animate hero content.

- Compare transitions and animations.

Analyze how CSS Animations create engaging, interactive, and professional user experiences.

## Key Takeaways (recorded)

- CSS Animations create complex motion effects.
- @keyframes defines animation stages.
- Animations can use percentages for multiple steps.
- Animation properties control behavior.
- Loading animations improve perceived performance.
- UI animations enhance user experience.
- Transform and opacity provide the best performance.
- Professional interfaces use subtle and purposeful animations.

