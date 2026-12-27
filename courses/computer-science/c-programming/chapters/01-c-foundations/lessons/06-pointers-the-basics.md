---
lesson_id: C-PROGRAMMING-CH01-L06
title: "Pointers: The Basics"
chapter_id: C-PROGRAMMING-CH01
course_id: C-PROGRAMMING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 6
tags: "pointers,memory,addresses,dereference"
original_slug: "pointers-basics"
---

**Summary.** Addresses, dereferencing, and pointer arithmetic.
**Prerequisites.** None recorded.

---

# Pointers in C

A pointer is a variable that stores the **memory address** of another variable. Pointers are C's most powerful — and most dangerous — feature.

## Declaration and the address-of operator

```c
int x = 42;
int *p = &x;   // p stores the address of x

printf("x = %d\n", x);       // 42
printf("&x = %p\n", (void*)&x);
printf("p = %p\n", (void*)p); // same as &x
printf("*p = %d\n", *p);     // 42 — dereference
```

- `&` gives the address of a variable.
- `*` dereferences a pointer (reads the value at that address).

## Pointer Arithmetic

```c
int arr[5] = {10, 20, 30, 40, 50};
int *p = arr;        // points to arr[0]
printf("%d\n", *p);   // 10
printf("%d\n", *(p+1)); // 20 — moves by sizeof(int)
```

Pointer arithmetic scales by the size of the pointed-to type, so `p + 1` advances to the next element of an array.

## NULL Pointers

```c
int *p = NULL;
if (p == NULL) {
    printf("pointer is null, do not dereference\n");
}
```

Dereferencing NULL crashes the program with a segmentation fault.

## Common Pitfalls

1. **Dangling pointers** — using a pointer after the memory it references has been freed.
2. **Uninitialized pointers** — reading a random memory address.
3. **Buffer overruns** — writing past the end of an array.

## Key Takeaways

- A pointer holds an address; `*` reads the value at that address.
- Always initialize pointers (to `NULL` if nothing else).
- Pointer arithmetic moves by element size, not bytes.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
