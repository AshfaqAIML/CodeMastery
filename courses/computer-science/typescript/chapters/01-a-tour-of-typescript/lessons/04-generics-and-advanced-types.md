---
lesson_id: TYPESCRIPT-CH01-L04
title: "Generics and Advanced Types"
chapter_id: TYPESCRIPT-CH01
course_id: TYPESCRIPT
status: published
published: true
difficulty: "advanced"
estimated_minutes: 20
order: 4
tags: "generics,constraints,union,intersection,mapped"
original_slug: "generics-and-advanced-types"
---

**Summary.** Reusable, type-safe abstractions.
**Prerequisites.** None recorded.

---

# Generics and Advanced Types

Generics let you write reusable, type-safe code that works with any type.

## Generic Functions

```typescript
function first<T>(arr: T[]): T | undefined {
    return arr[0];
}

const n = first([1, 2, 3]);       // number
const s = first(["a", "b"]);      // string
```

## Generic Interfaces

```typescript
interface Box<T> {
    value: T;
}

const numBox: Box<number> = { value: 42 };
const strBox: Box<string> = { value: "hi" };
```

## Type Constraints

```typescript
function lengthOf<T extends { length: number }>(x: T): number {
    return x.length;
}

lengthOf("hello");   // 5
lengthOf([1, 2, 3]); // 3
```

`extends` constrains the type parameter to types satisfying the shape.

## Union and Intersection Types

```typescript
type ID = string | number;
type Admin = User & { permissions: string[] };
```

- `|` (union) — either type.
- `&` (intersection) — combined shape.

## Conditional Types

```typescript
type IsString<T> = T extends string ? true : false;
type A = IsString<"hi">;   // true
type B = IsString<42>;     // false
```

## Mapped Types

```typescript
type Readonly<T> = {
    [K in keyof T]: T[K];
};

type Optional<T> = {
    [K in keyof T]?: T[K];
};
```

## Utility Types

```typescript
Partial<User>          // all fields optional
Required<User>         // all fields required
Pick<User, "id" | "name">
Omit<User, "email">
Record<string, User>
```

## Key Takeaways

- Generics make code reusable across types while staying type-safe.
- Constraints (`extends`) limit what types are allowed.
- Union, intersection, and utility types compose powerful abstractions.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
