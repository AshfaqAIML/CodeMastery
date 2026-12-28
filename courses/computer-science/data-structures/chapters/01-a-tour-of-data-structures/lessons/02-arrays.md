---
lesson_id: DATA-STRUCTURES-CH01-L02
title: "Arrays"
chapter_id: DATA-STRUCTURES-CH01
course_id: DATA-STRUCTURES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 2
tags: "arrays,complexity,random-access"
original_slug: "arrays"
---

**Summary.** Contiguous storage, O(1) random access.
**Prerequisites.** None recorded.

---

# Arrays

An array is a contiguous block of memory holding elements of the same type. It is the simplest and most important data structure.

## Properties

- **Contiguous memory** — elements are stored back-to-back.
- **O(1) random access** — given an index, the address is computed as `base + index * size`.
- **Fixed size** in low-level languages (C, Java); dynamic in Python (list), JS (Array), C++ (vector).

## Complexity

| Operation   | Complexity |
|-------------|------------|
| Access by index | O(1)   |
| Update by index | O(1)   |
| Insert at end (amortised) | O(1) |
| Insert at front/middle | O(n) |
| Search (unsorted) | O(n)   |
| Search (sorted, binary search) | O(log n) |

## Example (Python)

```python
arr = [10, 20, 30, 40, 50]
print(arr[2])     # 30 — O(1)
arr.append(60)    # amortised O(1)
arr.insert(0, 5)  # O(n) — shifts everything
```

## When to Use

- You need fast indexed access.
- The size is known or grows at the end.
- Cache-friendly (contiguous memory).

## When Not to Use

- Frequent insertions/deletions in the middle — use a linked list instead.

## Key Takeaways

- Arrays give O(1) random access but O(n) middle inserts.
- They are cache-friendly due to contiguous memory.
- Dynamic arrays (Python list, C++ vector, JS Array) grow automatically.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.

## Visual Learning Lab

![Six array elements occupy adjacent indexed cells, with each position labelled.](./02-contiguous-memory-cells.svg)

![Indexed access uses a base address and an index-based offset in the simplified memory model.](./02-array-index-addressing.svg)

**Explore in 3D:** [Open the interactive array simulation](../interactive-3d-playground.html#array). Insert values, remove the final element, search and inspect how indexed cells are arranged.


## Guided Visual Walkthrough

Follow the interactive real-time 3D sequence for this lesson. Three-dimensional objects are rendered with perspective, lighting, depth, shadows and animated state changes. Drag the scene to orbit, scroll to zoom, and select a 3D component to inspect it. The synchronized explanation rail gives the learning goal, explanation, observation and takeaway. Use Previous, Next, Replay or Play/Pause. Keyboard controls: Left/Right arrows, Space, R to replay and 0 to reset the camera.

[Open the guided visual walkthrough for Arrays](../guided-visual-lessons.html?lesson=arrays). The 3D workbench uses Three.js and OrbitControls from public CDNs, so an internet connection is required. Static lesson SVGs remain available as fallback material. The existing static SVG diagrams above remain available as a fallback, and the original [free-exploration 3D playground](../interactive-3d-playground.html) is retained as an optional companion.
