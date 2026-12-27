---
lesson_id: COMPUTER-ARCHITECTURE-CH01-L03
title: "The Memory Hierarchy"
chapter_id: COMPUTER-ARCHITECTURE-CH01
course_id: COMPUTER-ARCHITECTURE
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 3
tags: "memory,cache,hierarchy,locality"
original_slug: "memory-hierarchy"
---

**Summary.** Registers, caches, RAM, disk — and why it matters.
**Prerequisites.** None recorded.

---

# The Memory Hierarchy

Modern computers use a hierarchy of memory technologies, trading speed for size and cost.

## The Levels

| Level     | Size       | Latency (typical) |
|-----------|------------|-------------------|
| Registers | ~1 KB      | < 1 ns             |
| L1 cache  | 32-64 KB   | ~1 ns              |
| L2 cache  | 256 KB-1 MB| ~4 ns              |
| L3 cache  | 8-32 MB    | ~12 ns             |
| RAM       | 8-64 GB    | ~100 ns            |
| SSD       | TBs        | ~100 µs            |
| HDD       | TBs        | ~10 ms             |

Each level is ~10x slower (and ~10x larger) than the one above.

## Locality

Programs exploit two principles:

- **Temporal locality** — if you access X now, you'll likely access X again soon. (Caches keep recently-used data.)
- **Spatial locality** — if you access X, you'll likely access X+1 soon. (Caches fetch blocks, not single bytes.)

This is why **array traversal is faster than linked-list traversal** — sequential memory hits the cache.

## Cache Lines

Caches move data in **lines** (typically 64 bytes). Reading one byte pulls the whole line. If you then read neighbouring bytes, they are already cached.

## Cache Misses

- **Compulsory (cold)** — first access; unavoidable.
- **Capacity** — working set bigger than cache.
- **Conflict** — multiple addresses map to the same cache set.

## Why This Matters for Programmers

- Loop over arrays in the order they are laid out in memory (row-major in C/Python).
- Avoid pointer-chasing data structures (linked lists) when cache locality matters.
- Use struct-of-arrays vs array-of-structs deliberately for SIMD-friendly layouts.

## Key Takeaways

- Memory is a hierarchy; each level is ~10x slower than the one above.
- Locality (temporal + spatial) makes caches effective.
- Cache-friendly data layout can speed up code more than algorithmic tuning.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
