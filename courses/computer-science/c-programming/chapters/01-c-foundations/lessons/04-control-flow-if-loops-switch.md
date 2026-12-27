---
lesson_id: C-PROGRAMMING-CH01-L04
title: "Control Flow: if, loops, switch"
chapter_id: C-PROGRAMMING-CH01
course_id: C-PROGRAMMING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 16
order: 4
tags: "if,else,loops,for,while,switch"
original_slug: "control-flow"
---

**Summary.** Branching and iteration in C.
**Prerequisites.** None recorded.

---

# Control Flow in C

C provides the classic set of control-flow constructs: conditional branching and loops.

## if / else if / else

```c
int score = 85;
if (score >= 90) {
    printf("A\n");
} else if (score >= 80) {
    printf("B\n");
} else {
    printf("C or below\n");
}
```

## Loops

```c
// for loop
for (int i = 0; i < 5; i++) {
    printf("%d\n", i);
}

// while loop
int n = 10;
while (n > 0) {
    n /= 2;
}

// do-while runs at least once
int x;
do {
    x = read_input();
} while (x != 0);
```

## switch

```c
switch (opcode) {
    case 1: printf("add\n"); break;
    case 2: printf("sub\n"); break;
    default: printf("unknown\n");
}
```

**Always use `break`** unless you intentionally want fall-through.

## break and continue

- `break` exits the nearest enclosing loop or switch.
- `continue` skips to the next iteration of the loop.

## Key Takeaways

- C has the same control flow you will find in Java, JavaScript, and C++.
- Forgetting `break` in a switch is a classic bug.
- Prefer `for` when the iteration count is known, `while` otherwise.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
