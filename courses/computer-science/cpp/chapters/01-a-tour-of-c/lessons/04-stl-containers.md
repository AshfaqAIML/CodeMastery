---
lesson_id: CPP-CH01-L04
title: "STL Containers"
chapter_id: CPP-CH01
course_id: CPP
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 4
tags: "stl,vector,map,set,containers"
original_slug: "stl-containers"
---

**Summary.** vector, map, set, and friends.
**Prerequisites.** None recorded.

---

# STL Containers

The C++ Standard Template Library (STL) provides battle-tested, generic containers.

## Sequential Containers

```cpp
#include <vector>
#include <deque>
#include <list>

std::vector<int> v = {1, 2, 3};   // dynamic array, O(1) back ops
std::deque<int> dq;                // double-ended queue
std::list<int> lst;                // doubly linked list
```

`std::vector` is the default — use it unless you have a specific reason not to.

## Associative Containers

```cpp
#include <map>
#include <set>

std::map<std::string, int> ages;   // ordered key→value, O(log n)
std::set<int> unique_nums;          // ordered unique values

ages["Alice"] = 30;
```

## Unordered (Hashed) Containers

```cpp
#include <unordered_map>
#include <unordered_set>

std::unordered_map<std::string, int> fast_ages;  // O(1) average
std::unordered_set<int> fast_set;
```

Faster average lookup than ordered versions, but no ordering guarantee.

## Iterating

```cpp
for (const auto& [name, age] : ages) {
    std::cout << name << ": " << age << "\n";
}
```

Range-based for loops work with all STL containers.

## Choosing a Container

| Need                          | Use |
|-------------------------------|-----|
| Dynamic array                 | `std::vector` |
| Frequent front insert         | `std::deque` or `std::list` |
| Ordered key→value             | `std::map` |
| Fast key→value                | `std::unordered_map` |
| Unique ordered values        | `std::set` |
| Unique unordered values      | `std::unordered_set` |

## Key Takeaways

- `std::vector` is the default container — fast, cache-friendly, dynamic.
- Use ordered containers when you need sorted iteration; unordered for speed.
- Pass containers by `const&` to avoid expensive copies.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
