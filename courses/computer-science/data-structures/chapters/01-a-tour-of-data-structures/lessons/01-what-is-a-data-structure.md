---
lesson_id: DATA-STRUCTURES-CH01-L01
title: "What Is a Data Structure?"
chapter_id: DATA-STRUCTURES-CH01
course_id: DATA-STRUCTURES
status: completed
difficulty: "beginner"
estimated_minutes: 22
order: 1
tags: "data-structures,organization,operations,foundations"
---

**Summary.** A data structure organises data so a program can perform useful operations on it. The right choice depends on what the program needs to do and the time and memory those operations require.

**Prerequisites.** None. This lesson starts with everyday examples and uses only a small amount of Python to make the ideas concrete.

# What Is a Data Structure?

## Why this matters

Imagine that you are keeping the marks of every student in a class. You could write the marks on loose pieces of paper, put them in a box, arrange them in a numbered list, or keep a separate card for every student.

All of these methods can hold the same marks. However, they make different jobs easy or difficult.

- Finding the mark written on the fifth card is easy when the cards are numbered.
- Finding one student's mark is easier when the records are organised by student ID.
- Adding a new record may be simple in one arrangement and awkward in another.
- Keeping every record in order may require extra work.

Programs face the same problem. They must store information and perform operations on it. A **data structure** is a way of organising and storing data so that a program can use it effectively.

## The meaning of a data structure

A data structure is an organised way to store data, together with the operations that can be performed on that data and the costs of those operations.

There are three connected ideas in this definition:

1. **Data:** the information a program needs, such as names, prices, marks, dates or messages.
2. **Organisation:** the arrangement used to keep that information, such as a numbered sequence, a chain of connected items or a hierarchy.
3. **Operations and costs:** the jobs the program performs, and the time and memory those jobs require.

A data structure is therefore more than a container. It affects how a program finds, adds, removes, changes and processes information.

![A data structure organises stored data and provides operations; each operation has a time and memory cost.](./01-data-structure-overview.svg)

## What does a program do with stored data?

A program usually performs a small set of common operations. You will meet these words throughout the course.

| Operation | Plain meaning | Everyday example |
|---|---|---|
| Access | Get an item when its position is known | Open the fifth page of a notebook |
| Search | Find an item by checking for a value or condition | Find a student's record by name |
| Insert | Add a new item | Add a new student record |
| Delete | Remove an item | Remove an expired notice |
| Update | Change an existing item | Correct a student's mark |
| Traverse | Visit items one by one | Read every record in a register |

Different data structures support these operations in different ways. For example, an array is good at reaching an item by its position. A linked list makes some insertions and removals convenient when the relevant node is already known. A stack gives access to the most recently added item. A queue gives access to the earliest waiting item.

The operation that matters most depends on the task. There is no single data structure that is best for every situation.

## A familiar analogy: organising a school register

Suppose a school stores the marks of 30 students.

One simple approach is to keep the marks in a numbered row:

| Position | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| Mark | 72 | 85 | 91 | 68 | 77 |

The position tells us where to look. If we need the value at position 3, we can go directly to that position.

But suppose we want to find the mark of a student whose name is "Amina". If the names are not arranged in a useful order, the program may have to check records one at a time until it finds Amina.

The same data can be organised differently to make a different operation easier. A school might use student IDs as keys in a lookup table, or use a tree to keep records ordered. Those structures have their own rules and trade-offs; we will study them later.

**The important lesson:** choose an arrangement based on the work that needs to be done, not merely on the kind of data being stored.

## A first example in Python

Python provides a built-in list. For this example, think of it as a growable, numbered sequence of values.

~~~python
marks = [72, 85, 91, 68, 77]

# Access the item at position 2.
print(marks[2])       # 91

# Add a new mark at the end.
marks.append(88)

# Change the item at position 0.
marks[0] = 75

# Visit every mark.
for mark in marks:
    print(mark)
~~~

The example performs four jobs:

- It stores five marks.
- It accesses one mark by position.
- It adds another mark.
- It changes a stored value and then visits all values.

Python's built-in list behaves as a growable sequence and is commonly implemented as a dynamic array in standard Python implementations. A **dynamic array** is an array-like structure that can grow when more space is needed. We will study arrays properly in the next lesson and return to dynamic arrays later.

Do not worry about memorising the Python syntax. Focus on the jobs the program performs and the arrangement that makes those jobs possible.

## Why do operation costs matter?

Imagine searching through a register containing 10 records. Checking each record is not a big problem. Now imagine checking 10 million records in the same way.

The amount of work can grow as the collection grows. Computer scientists describe how an operation's work changes with the number of stored items. This is called **time complexity**.

For now, remember two simple patterns:

- **Constant-time work:** the operation takes roughly the same number of steps even when the collection becomes much larger.
- **Linear-time work:** the work grows in proportion to the number of items. If the collection becomes about ten times larger, the operation may need about ten times as many checks.

You will later learn the common notation used to describe these patterns, including O(1) and O(n). These symbols describe how work grows; they do not promise an exact number of seconds.

A data structure also uses **memory**: the computer's space for holding data while a program runs. Some structures use extra memory to make certain operations faster. Good design considers both time and memory.

## A first tour of familiar structures

You will study each of these in detail. For now, learn the basic idea and the kind of job it naturally supports.

| Structure | How to picture it | A useful first association |
|---|---|---|
| Array | Numbered lockers placed in a row | Reach an item quickly when its position is known |
| Linked list | Train carriages connected by links | Move from one item to the next through connections |
| Stack | A pile of plates | Take the most recently added item first |
| Queue | A line of people waiting | Serve the earliest waiting item first |
| Tree | Folders inside folders | Represent information with parent-and-child relationships |

A **node** is an individual item in some linked structures. A **pointer** or **reference** is a value that tells the program where another item can be found. A tree has a **root**, the starting item, and may contain **children**, the items directly below another item.

These are previews, not complete definitions. The lessons that follow will explain the structures with diagrams, examples and exercises.

## Worked example: choosing an arrangement for student marks

A teacher stores the marks of students in a class. The teacher performs three main jobs:

1. Open the mark at a known position in the class list.
2. Add a new mark at the end when another student joins.
3. Visit every mark to calculate the class average.

A numbered, growable sequence is a sensible starting choice. Access by position is direct, adding at the end is usually efficient, and visiting every item is straightforward.

Now change the task. The teacher receives hundreds of requests to find a student's marks using a student ID. A plain sequence may require checking records one by one. A separate lookup structure organised by student ID may be more suitable.

Notice what changed: the data is still student marks, but the frequent operation is different. That change can lead to a different data structure.

## Common misunderstandings

- **"A data structure is just a variable."** A variable names a value. A data structure describes how a collection of values is organised and used.
- **"One structure is always the fastest."** No. A structure that is excellent for one operation may be poor for another.
- **"A faster operation always means a better structure."** A faster structure may use more memory or make other operations slower.
- **"Time complexity is an exact time measurement."** It describes how the amount of work grows as the input grows; it is not a stopwatch reading.
- **"The data decides the structure by itself."** The operations the program must perform are just as important as the data being stored.

## Practical exercise

Try the questions before reading the answer guidance.

**Exercise A — Identify the operation.**

For each task, name the main operation: access, search, insert, delete, update or traverse.

1. Read the tenth item in a numbered list.
2. Find the record whose ID is 1042.
3. Add a new item to a collection.
4. Correct a wrongly entered price.
5. Visit every item to calculate a total.
6. Remove a record that is no longer needed.

**Exercise B — Explain the choice.**

A music player keeps a list of 40 songs and often plays the song at a selected position. What kind of arrangement would be a reasonable starting point? Give one reason.

**Exercise C — Think about scale.**

A search checks every item until it finds a match. Explain in your own words why searching 10,000 items may require more work than searching 10 items.

## Answer guidance

**Exercise A**

1. Access.
2. Search.
3. Insert.
4. Update.
5. Traverse.
6. Delete.

**Exercise B**

A numbered sequence such as an array is a reasonable starting point because the player often needs to reach a song by its position. A real music application may need additional structures for playlists, searching and playback history.

**Exercise C**

The program may need to inspect many more items before finding the match. If it must check every item, the amount of work grows with the number of items.

## Summary

A data structure is a way of organising and storing data so a program can perform useful operations. The important operations include access, search, insertion, deletion, update and traversal. Each structure makes some operations easier or less expensive than others, and every choice involves time and memory trade-offs.

Before choosing a structure, ask: **What data must be stored? Which operations will happen most often? How large might the collection become?**

## Key terminology

| Term | Beginner-friendly meaning |
|---|---|
| Data | Information a program stores or works with |
| Data structure | An organised way to store and work with data |
| Operation | A job performed on stored data |
| Access | Getting an item whose position is known |
| Search | Finding an item that matches a value or condition |
| Insert | Adding a new item |
| Delete | Removing an item |
| Update | Changing an item |
| Traverse | Visiting items one by one |
| Time complexity | A description of how an operation's work grows with input size |
| Memory | The computer space used to hold data while a program runs |
| Node | An individual item in a linked structure |
| Reference | A value that identifies or points to another object or item |

## Knowledge check

1. Explain what a data structure is without using the word "container".
2. Name four operations that a program might perform on stored data.
3. Why can two structures that hold the same values behave differently?
4. What is the difference between constant-time and linear-time growth?
5. Why should memory use be considered alongside speed?
6. Give one example of a task that is naturally represented by a stack and one by a queue.

You are ready to move on when you can answer these questions in your own words and explain why the required operations influence the choice of structure.

## Further reading

- Mark Allen Weiss, *Data Structures and Algorithm Analysis* — a standard reference for data structures and their analysis.
- Pat Morin, *Open Data Structures* — a free textbook with explanations and implementations: https://opendatastructures.org/
- Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest and Clifford Stein, *Introduction to Algorithms* — a deeper reference for readers ready for formal analysis.

## Visual Learning Lab

![A data structure combines stored data, supported operations and their time and memory costs.](./01-data-structure-contract.svg)

![The same values can be organised in different ways, changing which operations are convenient.](./01-same-data-different-organisations.svg)

**Explore in 3D:** [Open the interactive playground — compare the structures](../interactive-3d-playground.html#array). Use the structure selector, insert/remove/search controls and orbit the 3D scene.


## Guided Visual Walkthrough

Follow the interactive real-time 3D sequence for this lesson. Three-dimensional objects are rendered with perspective, lighting, depth, shadows and animated state changes. Drag the scene to orbit, scroll to zoom, and select a 3D component to inspect it. The synchronized explanation rail gives the learning goal, explanation, observation and takeaway. Use Previous, Next, Replay or Play/Pause. Keyboard controls: Left/Right arrows, Space, R to replay and 0 to reset the camera.

[Open the guided visual walkthrough for What Is a Data Structure?](../guided-visual-lessons.html?lesson=concept). The 3D workbench uses Three.js and OrbitControls from public CDNs, so an internet connection is required. Static lesson SVGs remain available as fallback material. The existing static SVG diagrams above remain available as a fallback, and the original [free-exploration 3D playground](../interactive-3d-playground.html) is retained as an optional companion.
