---
lesson_id: C-PROGRAMMING-CH01-L02
title: "Variables and Data Types"
chapter_id: C-PROGRAMMING-CH01
course_id: C-PROGRAMMING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 2
tags: "variables,types,int,float,char"
original_slug: "variables-and-data-types"
---

**Summary.** Integers, floats, chars, and type modifiers in C.
**Prerequisites.** None recorded.

---

# Variables and Data Types in C

C is statically typed — every variable must be declared with a type before use. This lets the compiler allocate exactly the right amount of memory and catch type errors at compile time.

## Primitive Types

```c
int age = 25;            // typically 4 bytes
short s = 100;           // 2 bytes
long big = 1000000L;     // 4 or 8 bytes
char grade = 'A';        // 1 byte
float pi = 3.14f;        // 4 bytes
double precise = 3.141592653589; // 8 bytes
```

## Type Modifiers

```c
unsigned int count = 42;   // only non-negative
const double PI = 3.14159; // cannot be modified
```

- `signed` / `unsigned` controls whether negative values are allowed.
- `const` makes a variable read-only after initialization.
- `static` changes scope and lifetime (covered later).

## Format Specifiers

```c
printf("Age: %d\n", age);
printf("Pi: %.2f\n", pi);
printf("Grade: %c\n", grade);
```

Common specifiers: `%d` (int), `%f` (float/double), `%c` (char), `%s` (string), `%ld` (long), `%u` (unsigned).

## Sizes and Limits

```c
#include <limits.h>
#include <float.h>
printf("int max: %d\n", INT_MAX);
printf("double max: %e\n", DBL_MAX);
```

## Key Takeaways

- Declare types explicitly — C does not infer them.
- Pick the smallest type that fits your data to save memory.
- Use `const` for values that should not change.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
