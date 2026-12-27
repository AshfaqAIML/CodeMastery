---
lesson_id: CPP-CH01-L01
title: "Introduction to C++"
chapter_id: CPP-CH01
course_id: CPP
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 14
order: 1
tags: "cpp,introduction,stl,iostream"
original_slug: "introduction-to-cpp"
---

**Summary.** What C++ is and how it differs from C.
**Prerequisites.** None recorded.

---

# Introduction to C++

C++ was created by Bjarne Stroustrup in 1979 as "C with Classes". It adds object-oriented programming, generics (templates), exceptions, and a rich standard library to C — while preserving low-level performance.

## Your First C++ Program

```cpp
#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}
```

- `#include <iostream>` brings in input/output streams.
- `std::cout` is the standard output stream.
- `std::endl` flushes and inserts a newline.

## C vs C++

| Feature        | C           | C++ |
|----------------|-------------|-----|
| Classes/OOP    | No          | Yes |
| Templates      | No          | Yes |
| Exceptions     | No          | Yes |
| STL containers | No          | Yes |
| Namespaces     | No          | Yes |
| Function overloading | No   | Yes |

C++ is mostly a superset of C — most valid C programs compile as C++.

## Compiling

```bash
g++ hello.cpp -o hello
./hello
```

## Why Learn C++?

- **Performance** — used in games, browsers, trading systems, databases.
- **Control** — direct memory management.
- **Ecosystem** — Unreal Engine, Qt, Boost, ROS.

## Key Takeaways

- C++ extends C with OOP, templates, exceptions, and the STL.
- It is the language of choice when you need both performance and abstraction.
- `std::cout` replaces `printf`; `std::vector` replaces raw arrays.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
