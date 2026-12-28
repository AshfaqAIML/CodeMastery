---
lesson_id: DATA-STRUCTURES-CH02-L03
title: "How Structures Live in Memory"
chapter_id: DATA-STRUCTURES-CH02
course_id: DATA-STRUCTURES
status: completed
difficulty: "beginner"
estimated_minutes: 30
order: 3
tags: "memory-layout,ram,arrays,pointers,cache-locality"
---

**Summary.** Data structures are represented in computer memory. Contiguous arrays, linked nodes and object references create different access patterns, memory overheads and cache behaviour.

**Prerequisites.** Lessons 1 and 2 — Big-O and amortised cost. You should understand arrays, linked lists and references.

# How Structures Live in Memory

## Why memory layout matters

Imagine two libraries storing the same 100 books. In the first, books sit in numbered spaces along one shelf. In the second, each book has a note telling you where the next book can be found. Both libraries store the books, but finding and moving through them works differently.

A computer faces a similar choice. Data structures are not only abstract drawings; their values and connections must be represented somewhere in memory.

**Memory layout** means how data is arranged in computer memory and how a program finds the pieces it needs.

## What is RAM?

**RAM** stands for Random Access Memory. It is the computer's fast working memory used by running programs. Picture it as a very large row of numbered storage locations.

A location has an **address**, a number that identifies where information is stored. When a program needs a value, the processor and memory system use addresses to find it.

The details of physical RAM, virtual memory and processor caches are more involved. This lesson uses a simplified model to explain common structures.

## Arrays: items beside one another

In a typical low-level array, elements occupy one continuous block of memory. If each element has the same size, an element's address can be calculated from the starting address and its index.

A simplified formula is:

\`address(i) = base address + i × element size\`

Suppose an integer takes 4 bytes in this model and an array begins at address 1000.

| Index | Address in this simplified example |
|---:|---:|
| 0 | 1000 |
| 1 | 1004 |
| 2 | 1008 |
| 3 | 1012 |
| 4 | 1016 |

The exact byte size depends on the platform and data type; 4 bytes is only an example.

Because the address can be calculated directly, accessing an array element by index is O(1) under the usual array model.

![Simplified memory layout showing contiguous array elements and separately allocated linked-list nodes.](./03-memory-layout-arrays-and-nodes.svg)

## Linked lists: nodes connected by references

A linked list does not require all its nodes to sit next to one another in memory.

Each **node** stores a value and one or more references that identify other nodes. In a singly linked list, each node points to the next node. The first node is reached through the list's head reference.

| Node | Example address | Stored value | Next reference |
|---|---:|---:|---:|
| A | 2400 | 18 | 9100 |
| B | 9100 | 27 | 5300 |
| C | 5300 | 42 | None |

The nodes are not next to one another. The references tell the program where to go next.

This design has consequences:

- To reach the third node, the program follows the first reference, then the second.
- Reaching an arbitrary position requires a walk through the list: O(n).
- Inserting after a node already known can require changing only a small number of references: O(1).
- Each node needs extra space for its reference, and allocation may add further overhead.

The addresses in this table are illustrative, not real addresses from a running program.

## Objects and references

Many languages let you create **objects**, which combine data and behaviour. A variable may hold an object itself, or it may hold a reference that lets the program reach the object. The exact model depends on the language.

For example, in Python:

~~~python
first = [10, 20, 30]
second = first

second.append(40)

print(first)   # [10, 20, 30, 40]
~~~

The variable second does not create a separate copy of the list. It refers to the same list object as first. Changing the object through one reference can therefore be seen through the other.

In languages such as C, pointers can hold memory addresses directly. In managed languages such as Python and Java, references are handled by the runtime; programmers normally do not manually calculate an object's physical address.

## A Python list is not the same as a low-level array of values

This distinction prevents a common misunderstanding.

In a language such as C, an array of fixed-size integers typically stores those integer values directly in a contiguous block.

In CPython, a Python list is a dynamic array of object references. The references are stored in a contiguous array-like block, while the referenced objects are generally stored elsewhere. Other Python implementations may have different internal details.

So the general idea of an array-like sequence still applies, but the exact memory picture depends on the language and implementation.

## Why nearby data can be faster

Processors often fetch data in blocks and keep recently used data in a small, fast area called a **cache**. This is like bringing a whole shelf of nearby books to your desk because you expect to read the next few books too.

When a program visits array elements in order, nearby elements are commonly stored close together. This can make good use of cache lines and improve performance. This advantage is called **cache locality**.

A linked list may jump between nodes scattered across memory. Following those references can involve less predictable memory access and more cache misses.

This is one reason arrays can be faster in practice even when a linked list offers a convenient insertion operation.

It is not a universal speed guarantee. Actual performance depends on element size, memory allocation, processor cache, language runtime, workload and implementation.

## Stack memory and heap memory: two names you may hear

Some programming environments distinguish between a **call stack** and a **heap**:

- The call stack helps manage active function calls and their local execution information.
- The heap is a region used for dynamically allocated objects in many runtime and language models.

Do not confuse these memory regions with the **stack data structure** or **heap data structure** that you will study later. A stack data structure describes last-in, first-out behaviour. A heap data structure is a specialised tree-based structure. The terms overlap because of historical naming, but they are not the same concepts.

Actual memory management varies across languages and runtimes. This lesson uses the common conceptual model rather than promising one physical layout for every program.

## Worked example: visit every value

Consider two structures containing the same values: 10, 20, 30 and 40.

**Array:** the values are stored in adjacent positions in the simplified model. A loop can move through consecutive indices.

**Linked list:** the program starts at the head, reads the first node, follows its reference, reads the next node and continues.

Both traversals visit four items, so both take O(n) time. Yet their real execution times may differ because arrays often have better locality, while linked lists need reference-following and node overhead.

Big-O describes growth. Memory layout helps explain why two O(n) operations may still have different measured performance.

## Common mistakes

- **Assuming every language stores arrays in exactly the same way.** Implementation details differ.
- **Thinking a linked list's next node must be physically next to the current node.** The reference can point elsewhere.
- **Confusing a reference with the object.** A reference identifies how to reach an object; it is not always the object itself.
- **Assuming O(1) means equally fast in practice.** Constant-time operations can have different real costs.
- **Confusing a stack data structure with call-stack memory.** They are not the same concept.
- **Assuming cache locality is the only factor.** Allocation, object size, language runtime and workload also matter.

## Practical exercise

Draw a memory picture for each structure using boxes and arrows.

**Exercise A — Array**

An array of five integers starts at address 2000 in a simplified model where each integer takes 4 bytes.

1. Write the address of each index.
2. Explain how the address of index 4 is calculated.
3. Explain why direct access is O(1).

**Exercise B — Linked list**

Draw three nodes containing 5, 15 and 25. Put them at illustrative addresses 3000, 7600 and 4200. Draw each next reference.

1. Show how the program reaches the third node.
2. Explain why the address values do not need to be adjacent.
3. Explain what must change to insert a new node between the first and second node.

**Exercise C — Language differences**

Explain why a Python list should not be pictured exactly like a C array of integer values.

## Answer guidance

**Exercise A:** The addresses are 2000, 2004, 2008, 2012 and 2016. Index 4 is calculated as 2000 + 4 × 4 = 2016. Direct access is O(1) because the program can calculate the location without visiting earlier elements.

**Exercise B:** The first node's next reference contains 7600, and the second node's next reference contains 4200. The third node's next reference is empty. The program follows two references to reach the third node. To insert a new node between the first and second, the new node must point to the second node, and the first node must point to the new node. The order of reference updates in code matters so the original chain is not lost.

**Exercise C:** A CPython list stores a contiguous sequence of references to objects. The integer objects are generally separate from that references array. A C array of integers commonly stores the integer values directly in consecutive slots.

## Summary

Memory layout affects how a program reaches its data. Low-level arrays commonly place same-sized elements in a contiguous block, making indexed access direct and often improving cache locality. Linked lists use nodes connected by references, making some local insertions convenient but requiring a walk for indexed access. Objects and references vary by language, so distinguish the general data-structure idea from one runtime's implementation details.

## Key terminology

| Term | Beginner-friendly meaning |
|---|---|
| RAM | Fast working memory used by running programs |
| Address | A number used to identify a memory location |
| Memory layout | How data is arranged and reached in memory |
| Contiguous | Stored in one unbroken block |
| Node | An item that stores a value and connection information |
| Pointer | A value that stores or represents a memory address |
| Reference | A value used to reach another object or node |
| Object | A program entity that stores data and may provide operations |
| Cache | Small, fast storage close to the processor for recently or nearby used data |
| Cache locality | A memory-access pattern that makes good use of nearby or recently used data |
| Cache miss | When requested data is not found in the relevant cache and must be fetched from a slower level |
| Call stack | A memory/runtime mechanism used to manage active function calls |
| Heap memory | A common name for memory used for dynamic allocation in many runtime models |

## Knowledge check

1. What is meant by memory layout?
2. Why can an array element's address be calculated from its base address and index?
3. Why does reaching the fifth item in a linked list generally require following earlier links?
4. What extra space does a linked-list node need beyond its stored value?
5. What is cache locality, and why can arrays benefit from it?
6. How does a CPython list differ from a C array of integers?
7. What is the difference between a stack data structure and call-stack memory?

## Further reading

- Pat Morin, *Open Data Structures*: https://opendatastructures.org/
- Python documentation, sequence types: https://docs.python.org/3/library/stdtypes.html#sequence-types-list-tuple-range
- Python documentation, data model: https://docs.python.org/3/reference/datamodel.html
- Mark Allen Weiss, *Data Structures and Algorithm Analysis*.

## Visual Learning Lab

![A contiguous array uses neighbouring slots while linked nodes are separate objects connected by references.](./03-array-vs-linked-memory.svg)

![Sequential access can benefit from spatial locality compared with scattered memory access.](./03-cache-locality.svg)

![A simplified CPython list stores references in a dynamic array while Python objects are represented separately.](./03-python-object-reference.svg)

**Explore in 3D:** [Open the memory-layout simulation](../complexity-3d-lab.html#memory). Rotate the scene to compare contiguous array slots and linked nodes. The layout is illustrative, not a map of physical RAM addresses.
