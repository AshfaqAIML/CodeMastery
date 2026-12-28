---
lesson_id: DATA-STRUCTURES-CH01-L06
title: "Choosing Structures: A First Taste"
chapter_id: DATA-STRUCTURES-CH01
course_id: DATA-STRUCTURES
status: completed
difficulty: "beginner"
estimated_minutes: 24
order: 6
tags: "choosing-structures,trade-offs,operations,complexity"
---

**Summary.** Choose a data structure by looking at the operations a program performs most often, the size of its data and the trade-offs it can accept.

**Prerequisites.** Complete the earlier lessons in this chapter: arrays, linked lists, stacks and queues, and the introduction to trees.

# Choosing Structures: A First Taste

## Why this matters

You have now met several ways to organise data. An array gives you a numbered sequence. A linked list connects items through references. A stack and a queue organise which item is handled next. A tree represents relationships such as folders inside folders.

The next question is practical: **How do you decide which one to use?**

Choosing a data structure is like choosing a bag for a journey. A small shoulder bag is convenient when you need quick access to a few objects. A suitcase is useful when you need to carry many things. A tool organiser is better when you must find a particular tool quickly. No bag is best for every journey.

In a program, the best choice depends on what the program needs to do with its data.

## Five questions to ask

Before choosing a structure, ask these questions:

1. **What operations are required?** Will the program access items by position, search by value, add or remove items, or process them in a particular order?
2. **Which operations happen most often?** A structure should support the program's common work well. An occasional slow operation may be acceptable.
3. **How large can the collection become?** A choice that works for 20 items may not work well for 20 million.
4. **What rules must the data follow?** Does order matter? Are duplicates allowed? Is the data hierarchical? Must the oldest or newest item be processed first?
5. **What time and memory trade-offs are acceptable?** A structure may save time by using extra memory, or save memory while making some operations slower.

![A five-question decision guide for choosing a data structure based on operations, frequency, size, rules, and time-memory trade-offs.](./06-choosing-a-structure-guide.svg)

Do not try to memorise one perfect answer for every situation. Learn to explain the reason behind a choice.

## A quick comparison

This table is a first guide. The later chapters will teach the exact operations, implementations and costs.

| Structure | Useful when... | Be careful when... |
|---|---|---|
| Array or dynamic array | You need fast access by position and often visit items in order | You frequently insert or remove items near the beginning or middle |
| Linked list | You move through connected items and sometimes insert or remove at a node you already know | You need frequent access by numeric position; finding a node may take a full walk |
| Stack | The newest item must be handled first | You need to reach an arbitrary older item directly |
| Queue | Items should be processed in arrival order | You need to jump to an arbitrary waiting item |
| Tree | Data has parent-child relationships or must be kept in an ordered hierarchy | You need a simple flat sequence, or the chosen tree can become badly unbalanced |

A **trade-off** is a choice where improving one thing can make another thing worse. For example, an array offers quick indexed access, but inserting near the beginning usually requires shifting later items. A linked list can change a connection without shifting a whole row, but reaching a distant position requires following links.

### An important linked-list detail

You may hear that inserting into a linked list is O(1), or constant time. That statement needs a condition: the program must already have a reference to the correct node or the node before the insertion point.

If the program must first walk through the list to find the position, that search can take O(n), or linear time. Do not compare structures using a complexity claim without checking what work is included.

## Worked example: a help-desk ticket system

Imagine a help desk receives support tickets. The rule is simple: handle tickets in the order they arrive.

A queue fits this rule.

1. A new ticket joins at the back.
2. The worker takes the ticket at the front.
3. The next-oldest ticket becomes the front item.
4. The process continues until the queue is empty.

A stack would be the wrong starting choice because it would take the newest ticket first. That would break the arrival-order rule.

The decision is not based on the word "ticket". It is based on the required behaviour: **first in, first out**.

## Six practical scenarios

Read each scenario, identify its most important requirement, and then compare it with the structures you know.

### Scenario 1 — A selected item in a playlist

A music player stores songs in a sequence. The user frequently selects a song by its position, such as the seventh song.

**Reasonable first choice:** an array or dynamic array.

**Why:** the position is known, and arrays are designed for fast access by index. A real player may use other structures for search, shuffle and playback history.

### Scenario 2 — Customers waiting at a service counter

Customers should be served in the same order in which they arrive.

**Reasonable first choice:** a queue.

**Why:** the first customer to arrive is the first customer served. The queue directly represents that rule.

### Scenario 3 — Undo the most recent edit

A text editor records changes. When the user selects Undo, the most recent change should be reversed first.

**Reasonable first choice:** a stack.

**Why:** the newest change is at the top and is removed before older changes. This is last in, first out.

### Scenario 4 — A computer's folder system

A folder can contain files and other folders. Those folders can contain more folders.

**Reasonable first choice:** a tree.

**Why:** the information is hierarchical. A tree represents parent-and-child relationships naturally.

### Scenario 5 — A sequence with known connection points

A program manages a chain of objects. It often inserts or removes an item next to a node it already holds a reference to, and it rarely jumps directly to an item by numeric position.

**Possible choice:** a linked list.

**Why:** changing the neighbouring links can be efficient when the relevant node is already known. If the program must search for the position, that search still takes time. A linked list is not automatically the best choice for every changing sequence.

### Scenario 6 — An ordered catalogue

A catalogue stores items by key and often needs to find a key or report items within a key range.

**Possible choice:** an ordered search tree, provided it is kept balanced.

**Why:** an ordered tree can keep related keys in a searchable order. A balanced tree keeps its height small so search does not degrade into checking every item one by one. The next tree chapters will explain how this works.

## How the answer can change

Consider a list of products.

- If the program mainly displays products in their original order and opens a product by its position, an array-like structure is a natural starting point.
- If the program must process incoming product updates in the order they arrive, it may use a queue for pending updates.
- If the program must undo the most recent product edit, it may use a stack for the undo history.
- If the catalogue must support ordered search by product key, an ordered tree may be useful.

The product data has not changed. The job has changed, so the useful structure may change too. A real application can use several data structures together, with each one serving a different purpose.

## A simple decision routine

Use this routine when you face a new problem:

- If position-based access is frequent, begin by considering an array or dynamic array.
- If items must be processed in arrival order, consider a queue.
- If the newest item must be handled first, consider a stack.
- If the data forms a hierarchy, consider a tree.
- If you often insert or remove items beside nodes you already have, consider a linked list.
- If you need ordered searching, investigate a suitable balanced search tree.

These are starting points, not unbreakable rules. Real programs have details that can change the decision. You should check the expected operation costs, memory use, language libraries and actual workload before finalising a design.

## Common mistakes

- **Choosing by habit:** using the same structure in every program without checking the operations.
- **Ignoring frequency:** optimising an operation that happens once while making the common operation slower.
- **Ignoring collection size:** assuming a solution that works for a few items will remain suitable for millions.
- **Using a slogan without its condition:** saying "linked-list insertion is constant time" without accounting for the time needed to find the insertion point.
- **Assuming one structure must do everything:** larger programs often combine multiple structures.
- **Ignoring the language library:** a well-tested built-in structure is usually preferable to writing a new implementation without a good reason.

## Practical exercise

For each problem, select the most suitable structure from this list: array/dynamic array, linked list, stack, queue or tree. Then write one sentence explaining the operation or rule that guided your choice.

1. A photo viewer needs to open the image at a chosen position in an album.
2. A printer must process documents in the order they were submitted.
3. A calculator needs to process the most recently opened parenthesis first.
4. A company directory represents departments, teams and people in nested levels.
5. A program removes a node after it has already located and retained a reference to that node's predecessor.
6. A game stores a fixed sequence of levels and frequently jumps to a level by its number.

**Stretch question:** Give one scenario in which a program would sensibly use both a queue and a stack. Explain what job each one performs.

## Answer guidance

1. **Array/dynamic array:** the user selects an item by position.
2. **Queue:** documents are processed in arrival order.
3. **Stack:** the most recently opened parenthesis is the first one that must be matched.
4. **Tree:** departments, teams and people form a hierarchy.
5. **Linked list:** the program already knows the predecessor, so it can update the links without first searching for the position.
6. **Array/dynamic array:** numbered levels are reached by index.

**Stretch question example:** A messaging application might use a queue for messages waiting to be sent and a stack for undoing the most recent draft edits. The two structures serve different rules.

Other answers can be correct when their assumptions are explained. The aim is not to guess a memorised label; it is to defend a design choice.

## Summary

Choose a data structure by examining the required operations, how often they happen, the expected size of the data, the rules the data must follow, and the time-memory trade-offs you can accept. Arrays, linked lists, stacks, queues and trees solve different problems. A well-designed program often combines several of them.

## Key terminology

| Term | Beginner-friendly meaning |
|---|---|
| Choice of data structure | Selecting an arrangement that suits the work a program must do |
| Operation profile | The set of operations a program performs and how frequently each occurs |
| Trade-off | Improving one property while accepting a cost in another |
| Ordered data | Data kept according to a defined order |
| Hierarchy | A structure with higher-level items and lower-level items beneath them |
| Balanced tree | A search tree arranged to avoid becoming unnecessarily tall |
| Reference | A value that identifies another object or node |
| Workload | The operations a program actually performs while it runs |

## Knowledge check

1. What five questions should you ask before choosing a data structure?
2. Why is a queue a better fit than a stack for a first-come, first-served service counter?
3. When does linked-list insertion take constant time, and what extra work may still be required?
4. Which structure is a natural starting point for nested folders, and why?
5. Why might a program use more than one data structure?
6. What does it mean to defend a data-structure choice using operation costs?

You are ready for the next chapter when you can justify your choices in terms of the program's operations and explain at least one trade-off for each choice.

## Further reading

- Mark Allen Weiss, *Data Structures and Algorithm Analysis* — comparisons of structure operations and their costs.
- Pat Morin, *Open Data Structures* — free explanations and implementations: https://opendatastructures.org/
- The next chapters in this course — detailed lessons on complexity, arrays, linked lists, stacks, queues and trees.

## Visual Learning Lab

![A workload-first decision map connects common operation needs with suitable introductory data structures.](./06-operation-workload-decision-map.svg)

![A comparison matrix shows the main strengths and trade-offs of arrays, linked lists, stacks, queues and trees.](./06-structure-tradeoff-matrix.svg)

**Explore in 3D:** [Open the interactive playground](../interactive-3d-playground.html#array). Switch among structures and compare how the same insert, remove and search actions behave.


## Guided Visual Walkthrough

Follow the interactive real-time 3D sequence for this lesson. Three-dimensional objects are rendered with perspective, lighting, depth, shadows and animated state changes. Drag the scene to orbit, scroll to zoom, and select a 3D component to inspect it. The synchronized explanation rail gives the learning goal, explanation, observation and takeaway. Use Previous, Next, Replay or Play/Pause. Keyboard controls: Left/Right arrows, Space, R to replay and 0 to reset the camera.

[Open the guided visual walkthrough for Choosing Structures: A First Taste](../guided-visual-lessons.html?lesson=choose). The 3D workbench uses Three.js and OrbitControls from public CDNs, so an internet connection is required. Static lesson SVGs remain available as fallback material. The existing static SVG diagrams above remain available as a fallback, and the original [free-exploration 3D playground](../interactive-3d-playground.html) is retained as an optional companion.
