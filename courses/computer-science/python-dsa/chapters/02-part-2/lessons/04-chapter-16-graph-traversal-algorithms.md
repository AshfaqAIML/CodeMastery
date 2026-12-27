---
lesson_id: PYTHON-DSA-CH02-L04
title: "Graph Traversal Algorithms"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 4
tags: "python-dsa"
original_slug: "chapter-16-graph-traversal-algorithms"
---

**Summary.** Graphs represent relationships between entities, but simply storing a graph is not enough. To analyze a graph, we must visit and process its vertices in a systematic way. This process is called graph traversal. Graph traversal algorithms allow us to explore…
**Prerequisites.** None recorded.

---

# Graph Traversal Algorithms

## Introduction

Graphs represent relationships between entities, but simply storing a graph is not enough. To analyze a graph, we must visit and process its vertices in a systematic way. This process is called graph traversal.

Graph traversal algorithms allow us to explore all vertices and edges in a graph. These algorithms are the foundation for solving many complex problems such as:

shortest path finding

cycle detection

connectivity analysis

network routing

social network analysis

Two fundamental graph traversal algorithms exist:

Breadth-First Search (BFS)

Depth-First Search (DFS)

These algorithms explore graphs in different ways and are used as building blocks for many advanced graph algorithms.

In this chapter we will study:

Breadth-First Search (BFS)

Depth-First Search (DFS)

applications of graph traversal

implementation using Python

## Intuition Behind Graph Traversal

Imagine exploring a maze with multiple paths.

You can explore the maze in two different ways.

### Method 1: Explore Nearby Paths First

You visit all rooms close to the entrance before going deeper.

This is similar to Breadth-First Search (BFS).

### Method 2: Follow One Path Until the End

You choose one path and continue exploring until no further path exists.

This is similar to Depth-First Search (DFS).

Both strategies eventually explore the entire maze, but they follow different exploration patterns.

## Problem the Concept Solves

Suppose we have a network of connected cities.

### Example graph:

### A / \ B C / \ \ D E F

### We may want to answer questions such as:

- Can we reach city F from city A?

- What is the shortest path from A to E?

- Are all cities connected?

Graph traversal algorithms allow us to answer such questions efficiently.

## Breadth-First Search (BFS)

Breadth-First Search explores nodes level by level.

It visits all neighbors of a node before moving to the next level.

BFS uses a queue data structure.

## BFS Algorithm Steps

- Start from the source vertex.

- Mark it as visited.

- Add it to a queue.

- Remove a vertex from the queue.

- Visit all unvisited neighbors.

- Add neighbors to the queue.

- Repeat until the queue becomes empty.

## BFS Visualization

### Example graph:

### A / \ B C / \ \ D E F

### Traversal starting from A:

### Level 1: ALevel 2: B, CLevel 3: D, E, F

### BFS order:

### A → B → C → D → E → F

## BFS Python Implementation

from collections import dequedef bfs(graph, start): visited = set() queue = deque([start]) visited.add(start) while queue: vertex = queue.popleft() print(vertex) for neighbor in graph[vertex]: if neighbor not in visited: visited.add(neighbor) queue.append(neighbor)

### Example graph:

```py
graph = { "A": ["B","C"], "B": ["D","E"], "C": ["F"], "D": [], "E": [], "F": []}bfs(graph, "A")
```

### Output:

### A B C D E F

## Depth-First Search (DFS)

Depth-First Search explores the graph as deep as possible before backtracking.

### DFS uses either:

- recursion, or

- a stack

## DFS Algorithm Steps

- Start from the source node.

- Mark it as visited.

- Visit one unvisited neighbor.

- Continue exploring deeper.

- Backtrack when no neighbors remain.

## DFS Visualization

### Using the same graph:

### A / \ B C / \ \ D E F

### DFS order:

### A → B → D → E → C → F

DFS goes deep before exploring other branches.

## DFS Python Implementation

```py
def dfs(graph, vertex, visited): visited.add(vertex) print(vertex) for neighbor in graph[vertex]: if neighbor not in visited: dfs(graph, neighbor, visited)visited = set()dfs(graph, "A", visited)
```

### Output:

### A B D E C F

## BFS vs DFS

## Time Complexity

Both BFS and DFS visit every vertex and edge once.

### Time complexity:

### O(V + E)

### Where:

### V = number of verticesE = number of edges

## Example Problems

## Path Finding

Determine whether a path exists between two vertices.

## Connected Components

Identify groups of connected vertices.

## Cycle Detection

Detect cycles in directed or undirected graphs.

## Topological Sorting

Used in dependency scheduling problems.

## Real-World Applications

Graph traversal algorithms are widely used.

## Social Networks

Finding friends-of-friends connections.

## Web Crawlers

Search engines use BFS to crawl web pages.

## GPS Navigation

Pathfinding algorithms explore road networks.

## Artificial Intelligence

Game trees use DFS for exploring possible moves.

## Common Mistakes Beginners Make

### Forgetting visited set

Without marking visited nodes, traversal may loop infinitely.

### Incorrect recursion base cases

DFS recursion must handle visited nodes properly.

### Using wrong traversal method

Some problems require BFS instead of DFS.

## Interview Tips

Graph traversal is one of the most frequently tested topics in coding interviews.

### Common interview questions include:

- implement BFS

- implement DFS

- detect cycle in graph

- find shortest path in unweighted graph

- count connected components

### Candidates should understand:

- graph representation

- traversal logic

- complexity analysis

## Exercises

## Conceptual Questions

- What is graph traversal?

- What is Breadth-First Search?

- What is Depth-First Search?

- What data structures are used in BFS and DFS?

- What is the difference between BFS and DFS?

## Coding Exercises

- Implement BFS using Python.

- Implement DFS using recursion.

- Write a program to count connected components in a graph.

## Interview Problems

- Detect a cycle in a graph.

- Find the shortest path in an unweighted graph.

- Determine whether a graph is connected.

## Summary

Understanding BFS and DFS is essential for solving many real-world problems involving networks, navigation, and dependency systems.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- Graph traversal means visiting all nodes of a graph.
- Two main traversal methods are Breadth-First Search (BFS) and Depth-First Search (DFS).
- BFS explores nodes level by level using a queue.
- DFS explores nodes deeply before backtracking using a stack or recursion.
- Both algorithms have O(V + E) complexity.
- Graph traversal forms the foundation for many advanced algorithms.

