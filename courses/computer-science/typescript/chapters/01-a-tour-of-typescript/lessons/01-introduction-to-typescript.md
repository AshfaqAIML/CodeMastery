---
lesson_id: TYPESCRIPT-CH01-L01
title: "Introduction to TypeScript"
chapter_id: TYPESCRIPT-CH01
course_id: TYPESCRIPT
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 16
order: 1
tags: "typescript,types,interfaces,compilation"
original_slug: "introduction-to-typescript"
---

**Summary.** Why types, basic types, and compilation.
**Prerequisites.** None recorded.

---

# Introduction to TypeScript

TypeScript is a **superset of JavaScript** that adds static types. It compiles to plain JavaScript, so it runs anywhere JS does.

## Why TypeScript?

- **Catch bugs earlier** — type errors at compile time, not runtime.
- **Better refactoring** — the compiler tells you what broke.
- **Self-documenting** — types document function signatures and data shapes.
- **Editor support** — autocomplete, inline docs, go-to-definition.

## Basic Types

```typescript
let count: number = 42;
let name: string = "Alice";
let active: boolean = true;
let ids: number[] = [1, 2, 3];
let tuple: [string, number] = ["age", 30];
```

## Type Annotations

```typescript
function greet(name: string): string {
    return `Hello, ${name}`;
}
```

## Interfaces

```typescript
interface User {
    id: number;
    name: string;
    email?: string;  // optional
    readonly createdAt: Date;
}

function printUser(u: User) {
    console.log(u.name);
}
```

## Type vs Interface

- `type` — flexible, supports unions, intersections, primitives.
- `interface` — extendable via `extends`, better for object shapes.

Use `interface` for objects, `type` for unions/aliases.

## Compilation

```bash
tsc file.ts          # produces file.js
tsc --watch          # watch mode
```

Most projects use a `tsconfig.json` to configure compiler options.

## Key Takeaways

- TypeScript = JavaScript + static types, compiled to JS.
- Types catch bugs before runtime.
- Use `interface` for object shapes, `type` for unions.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
