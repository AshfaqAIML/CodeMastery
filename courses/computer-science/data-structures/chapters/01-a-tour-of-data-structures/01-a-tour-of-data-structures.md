---
chapter_id: DATA-STRUCTURES-CH01
chapter_number: 1
title: "A Tour of Data Structures"
course_id: DATA-STRUCTURES
status: completed
difficulty: "beginner"
order: 1
---

# Chapter 1 — A Tour of Data Structures

## Chapter Overview

This chapter introduces the purpose of data structures before examining the most familiar examples. Learners discover that the same information can be organised in different ways, and that each arrangement makes some operations easier than others.

## Why This Chapter Matters

Every program that handles collections of information must decide how to organise that information. That decision affects how quickly the program can find, add, remove, update and process items. This chapter gives learners the vocabulary and first decision-making habits needed for the rest of the course.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Define a data structure as an organised way to store data, together with its operations and their costs.
- Identify the common operations: access, search, insert, delete, update and traverse.
- Explain how arrays store data side by side and what operations are efficient.
- Explain how linked nodes trade direct indexed access for flexible connections.
- Explain the LIFO and FIFO disciplines and identify real systems that use each.
- Explain how trees represent hierarchies and how ordered trees support searching.
- Match practical scenarios to structures and defend the choice using operation requirements.

## Prerequisites

None. The course starts from zero. Each lesson introduces its own terminology and examples.

## Chapter Concepts

1. What a data structure is: data, organisation, operations and costs.
2. Common operations: access, search, insertion, deletion, update and traversal.
3. First examples: arrays, linked lists, stacks, queues and trees.
4. Time and memory as design considerations.
5. Choosing a structure from the work a program performs.

## Lessons

1. [What Is a Data Structure?](./lessons/01-what-is-a-data-structure.md) — **completed**
2. [Arrays](./lessons/02-arrays.md) — **published** (intro lesson live on the website; preserved verbatim)
3. [Linked Lists](./lessons/03-linked-lists.md) — **published** (intro lesson live on the website; preserved verbatim)
4. [Stacks and Queues](./lessons/04-stacks-and-queues.md) — **published** (intro lesson live on the website; preserved verbatim)
5. [Trees and Binary Search Trees](./lessons/05-trees-and-binary-search-trees.md) — **published** (intro lesson live on the website; preserved verbatim)
6. [Choosing Structures: A First Taste](./lessons/06-choosing-structures-a-first-taste.md) — **completed**

## Practical Activities

Learners work through six scenarios and explain the operation or rule that makes a structure suitable:

1. Select a song by position in a playlist — consider an array or dynamic array.
2. Serve help-desk tickets in arrival order — consider a queue.
3. Reverse the most recent edit first — consider a stack.
4. Represent folders inside folders — consider a tree.
5. Insert or remove an item beside a node that is already known — consider a linked list, while accounting for the cost of finding a node.
6. Search an ordered catalogue by key and range — consider a balanced ordered tree.

Learners then design one small example that uses two different structures for two different jobs.

## Knowledge Check

A learner has mastered this chapter when they can answer these questions without notes:

- What is a data structure, and why is it more than a variable?
- Which operations can a program perform on stored data?
- Why can the same values be organised in different ways?
- What is the difference between constant-time and linear-time growth?
- Why should a program consider memory as well as speed?
- Why does a queue fit arrival-order processing while a stack fits newest-first processing?
- When does linked-list insertion take constant time, and what work may come before it?
- What five questions help guide the choice of a data structure?

## Key Takeaways

- A data structure organises data so a program can perform useful operations.
- Common operations include access, search, insertion, deletion, update and traversal.
- No single structure is best for every operation.
- Arrays, linked lists, stacks, queues and trees represent different storage or access rules.
- Operation frequency, input size, ordering rules, time and memory all influence the choice.
- A program can combine several structures, giving each one a specific responsibility.

## Further Reading

- Mark Allen Weiss, *Data Structures and Algorithm Analysis* — standard reference text.
- Pat Morin, *Open Data Structures* — free online textbook with explanations and implementations: https://opendatastructures.org/
- Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest and Clifford Stein, *Introduction to Algorithms* — further theory and analysis.
- The lesson manuscripts in this chapter, which form the primary learning sequence.


## Guided Visual Learning Experience

Chapter 1 now has a guided, lesson-by-lesson visual experience. It contains six tutorials with six controlled steps each (36 guided steps total). The visual scene changes with each step, while the explanation panel presents the learning goal, what to notice, and a concise takeaway. Selected steps also include code or formulas.

[Open the Chapter 1 Guided Visual Lessons](./guided-visual-lessons.html). The page includes lesson navigation, step progress, Previous/Next, Replay, Auto play/Pause and keyboard controls (Left/Right, Space and Home). Its isometric-style SVG scenes are generated locally in the page; no external graphics library is required.

### Optional free-exploration 3D playground

[Open the original Chapter 1 Interactive 3D Data Structures Playground](./interactive-3d-playground.html). This separate playground remains available for free exploration of arrays, singly linked lists, stacks, queues and binary search trees. It uses Three.js from a public CDN and requires an internet connection.

The guided lessons are the primary instructional experience. The original lesson diagrams remain embedded in Markdown as static fallbacks and continue to render on GitHub. The website importer should serve the guided HTML as a navigable interactive lesson resource rather than attempting to execute its JavaScript inside Markdown.
