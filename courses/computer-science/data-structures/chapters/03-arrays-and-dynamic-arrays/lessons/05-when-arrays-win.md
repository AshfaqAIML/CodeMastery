---
lesson_id: DATA-STRUCTURES-CH03-L05
title: "When Arrays Win"
chapter_id: DATA-STRUCTURES-CH03
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 45
order: 5
---

**Summary.** Decide when arrays are a good fit and when their weaknesses matter. Consider indexed access, contiguous storage, cache locality, operation frequency, memory and real workload.

**Prerequisites.** All earlier lessons in this chapter and Chapter 2.

# When Arrays Win

## A structure is a tool

A hammer is excellent for driving nails but not for every repair. Data structures work the same way. Arrays are excellent for some workloads and inconvenient for others.

Instead of asking “Are arrays fast?”, ask: “Which operations will this program perform, how often, and under what constraints?”

## Direct indexed access

If a program knows the position it needs, an array can reach it directly. This is useful for pixels, daily measurements, game-board cells and ordered records.

For a conventional array, indexed access is O(1). The program does not need to search from the first element to reach index i.

## Compact and predictable storage

In a low-level array of fixed-size values, elements occupy a contiguous block. A linked list stores additional references in its nodes. Arrays therefore often have less per-element structural overhead.

A dynamic array may reserve unused capacity. A high-level language may store references rather than packed values. Compare the actual implementation, not just the abstract name.

## Cache locality

A processor uses a small, fast storage area called a **cache** to keep recently used or nearby data. Think of reading a book: if you need pages 20, 21 and 22, it is convenient to have them together rather than travelling to distant shelves.

When a program processes an array in order, nearby elements are commonly stored near each other. This supports **spatial locality**: accessing one location makes nearby locations likely to be useful soon.

![Sequential array traversal visits neighbouring memory locations; linked traversal follows references between nodes that may be separated.](./09-cache-locality-arrays.svg)

Cache behaviour also depends on hardware, cache-line size, prefetching, object representation and workload. Locality explains why arrays often perform well; it does not guarantee every array program is fastest.

## Sequential traversal

~~~python
def total(values):
    result = 0
    for value in values:
        result += value
    return result
~~~

This visits n elements: O(n) time and O(1) extra space. An array-like sequence is natural when values are processed in order and there are few middle insertions or deletions.

## Where arrays are weaker

**Front insertion:** later elements shift right, so one insertion may be O(n).

**Middle deletion:** later elements shift left to close the gap, so deletion may be O(n).

**Growth:** a fixed-size array cannot grow in place. A dynamic array manages growth but occasionally copies values and reserves extra memory.

**Stable node identity:** some applications need references to individual nodes that remain stable while a collection changes. A resizing array may not provide the required address stability.

## Compare arrays and linked lists

| Workload | Array / dynamic array | Linked list |
|---|---|---|
| Access known index | O(1) | O(n) |
| Unsorted search | O(n) | O(n) |
| Full traversal | O(n), often good locality | O(n), follows links |
| Insert at front | O(n) shifts | O(1) with head reference |
| Insert after known node | Usually O(n) shifting | O(1) relinking |
| Per-element links | Usually no next pointer | One or more references |
| Growth | Occasional reallocation | Allocate additional nodes |

Linked-list insertion is O(1) only after the insertion location is already known. Finding a node by position can still take O(n).

## A practical decision framework

1. **Frequent indexed access?** An array is a strong candidate.
2. **Mostly sequential traversal?** Arrays are often strong because of compact layout and locality.
3. **Frequent front or middle insertions?** Consider a deque, linked structure or specialised design.
4. **Unknown or changing number of values?** A dynamic array may fit if occasional resizing is acceptable.
5. **Different row lengths?** A jagged collection may be clearer than padding every row.
6. **Strict memory constraints?** Compare the actual element representation and overhead.
7. **Need stable references to elements?** Check language rules about reallocation and reference invalidation.

## Case study: sensor dashboard

A dashboard receives one temperature reading every minute and stores the day's readings. A dynamic array is a sensible starting choice: new readings append at the end, the dashboard scans chronologically, and a particular minute can be accessed by index.

If the application constantly inserts historical readings at the beginning, the workload changes and another design may deserve consideration.

## Case study: playlist

A playlist may insert tracks, remove selected tracks and move items. A dynamic array can still be excellent for a modest playlist: shifting a few hundred references may be cheap, while indexed access is convenient.

If the application frequently adds and removes items at both ends, a deque may fit better. If stable node references and frequent local relinking matter, a linked structure may be worth evaluating.

## Case study: chessboard

A chessboard has eight rows and eight columns. The shape is fixed, and the program frequently reads or updates a cell using row and column coordinates. A rectangular two-dimensional array is a natural representation.

## Measure the real workload

Complexity analysis helps reason about growth. Benchmarking reveals practical behaviour on a particular system.

A fair comparison performs equivalent work. If comparing insertion, both structures must insert the same values at equivalent positions. Include the cost of finding a position if the real application must do that work.

A complex structure is not automatically faster. A simple dynamic array often wins because it is easy to use and supported by highly optimised language libraries.

## Decision matrix

| Requirement | Array suitability | Reason |
|---|---|---|
| Frequent indexed reads | Excellent | Direct position calculation |
| Sequential scans | Excellent in many workloads | Compact layout and locality |
| Frequent append | Very good for dynamic arrays | O(1) amortised |
| Frequent front insertion | Weak | Shifts existing elements |
| Frequent middle deletion | Weak to moderate | Later elements move |
| Fixed rectangular grid | Excellent | Natural row/column indexing |
| Variable-length rows | Good with nested/jagged arrays | Rows can differ in length |
| Stable references to nodes | Depends on representation | Reallocation and identity matter |

These are qualitative judgements, not universal speed measurements.

## Practical exercise: choose a structure

Choose an array, dynamic array, jagged array, linked list or deque. Explain why and name one alternative.

1. A fixed 12-by-12 board accessed by row and column.
2. A log that continuously appends records and is later scanned.
3. A task queue that adds and removes at both ends.
4. People with different numbers of phone numbers.
5. A collection that inserts after a node already located by the application.
6. A small playlist with frequent numbered-position access and occasional moves.

### Answer guidance

1. Rectangular array: fixed dimensions and two-index access.
2. Dynamic array: append and traversal are natural.
3. Deque: designed for both ends.
4. Jagged or nested arrays: each person can have a different number.
5. A linked list may fit if local relinking and stable node references matter; finding the node still costs time.
6. Dynamic array is a reasonable default; occasional shifting may be cheaper than a more complex structure.

More than one answer can be defensible. The explanation matters more than memorising one pairing.

## Common mistakes

- Declaring one structure universally fastest.
- Ignoring memory layout and constant factors.
- Forgetting the condition behind O(1) linked-list insertion.
- Assuming dynamic arrays have no resizing cost.
- Overengineering small workloads.
- Benchmarking unlike operations.
- Treating cache locality as a guarantee.

## Summary

Arrays are strong when workloads need indexed access, sequential traversal, predictable layout and efficient appends. Frequent front or middle insertion and deletion are weaker because elements shift. Choose from the operation mix, memory constraints and implementation details, then benchmark when performance matters.

## Key terminology

| Term | Meaning |
|---|---|
| Cache | Small, fast storage close to the processor |
| Cache locality | Access pattern benefiting from nearby or recently used data |
| Spatial locality | Nearby memory locations are likely to be accessed soon |
| Operation mix | Types and frequency of operations |
| Workload | Actual pattern of inputs and operations |
| Trade-off | Benefit gained at the cost of another property |
| Deque | Double-ended queue supporting operations at both ends |
| Memory overhead | Extra memory beyond stored values |
| Benchmark | Controlled measurement of a program task |

## Knowledge check

1. Give two reasons arrays often perform well during sequential traversal.
2. Why can front insertion be expensive?
3. Define spatial locality.
4. When is linked-list insertion after a known node O(1)?
5. Why can a dynamic array be a good default?
6. Give a case where jagged storage is more natural.
7. Why should benchmarks reproduce the real operation mix?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python collections: https://docs.python.org/3/library/collections.html
- C++ std::vector: https://en.cppreference.com/w/cpp/container/vector
- What Every Programmer Should Know About Memory: https://people.freebsd.org/~lstewart/articles/cpumemory.pdf


## Visual Learning Lab

The following original diagrams reinforce the lesson concepts. They are embedded as portable relative SVG assets so they render in GitHub Markdown and can be resolved by the later website importer.

![Concept diagram for 05 when arrays win](05-cache-locality.svg)

![Worked visual model for 05 when arrays win](05-operation-workload.svg)

![Operation and layout illustration for 05 when arrays win](05-structure-tradeoffs.svg)

**Interactive experiment:** [Open the Arrays in Depth 3D lab](../arrays-3d-lab.html). Sequential locality, workload-driven structure choice, and array versus linked-list trade-offs. The lab uses a Three.js CDN for its 3D view; the static SVGs and lesson explanations remain available if the external library cannot load.
