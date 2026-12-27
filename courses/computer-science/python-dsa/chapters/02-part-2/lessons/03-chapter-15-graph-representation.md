---
lesson_id: PYTHON-DSA-CH02-L03
title: "Graph Representation"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 3
tags: "python-dsa"
original_slug: "chapter-15-graph-representation"
---

**Summary.** A graph is a powerful data structure used to represent relationships between objects. Unlike linear data structures such as arrays or trees, graphs can represent complex networks of connections. Graphs are widely used in many real-world systems, including:…
**Prerequisites.** None recorded.

---

# Graph Representation

## Introduction

A graph is a powerful data structure used to represent relationships between objects. Unlike linear data structures such as arrays or trees, graphs can represent complex networks of connections.

Graphs are widely used in many real-world systems, including:

social networks (friends and followers)

transportation networks (roads and flights)

computer networks (routers and connections)

recommendation systems

dependency graphs in compilers

In a graph:

vertices (nodes) represent objects

edges represent connections between objects

For example, in a social network:

each person is a vertex

friendships are edges

In this chapter, we will learn:

basic graph terminology

directed vs undirected graphs

graph representation techniques

adjacency matrix

adjacency list

Graph representation is important because it determines how efficiently graph algorithms can be implemented.

## Intuition Behind Graphs

Consider a map of cities connected by roads.

### Example:

### City A ---- City B | | | |City C ---- City D

Each city represents a vertex, and each road represents an edge.

This network can be modeled using a graph.

### Visualization:

### Vertices: A, B, C, DEdges: (A,B), (A,C), (B,D), (C,D)

Graphs allow us to represent such relationships clearly.

## Problem the Concept Solves

Many problems involve connections between entities.

### Examples include:

### Social Networks

People connected by friendships.

### Navigation Systems

Cities connected by roads.

### Internet

Computers connected through networks.

### Recommendation Systems

Users connected to products or movies.

Using graphs allows algorithms to analyze these relationships efficiently.

## Core Theory

## Basic Graph Terminology

### Vertex (Node)

A vertex represents an entity.

### Example:

### A, B, C, D

### Edge

An edge represents a connection between two vertices.

### Example:

### (A, B)

### Degree

The degree of a vertex is the number of edges connected to it.

### Example:

### A connected to B and CDegree(A) = 2

### Path

A path is a sequence of vertices connected by edges.

### Example:

### A → B → D

### Cycle

A cycle occurs when a path starts and ends at the same vertex.

### Example:

### A → B → C → A

## Directed vs Undirected Graphs

## Undirected Graph

Edges have no direction.

### Example:

### A — B

### This means:

### A connected to BB connected to A

### Visualization:

### A — B| |C — D

## Directed Graph

Edges have a direction.

### Example:

### A → B

### This means:

- A points to B

- B does not necessarily point to A

### Example:

### A → B → C

### Directed graphs are used in:

- web links

- dependency graphs

- task scheduling

## Weighted Graphs

In some graphs, edges have weights or costs.

### Example:

### A --5-- BA --3-- C

### Here numbers represent:

- distance

- cost

- time

### Weighted graphs are used in:

- GPS navigation

- network routing

- shortest path algorithms

## Graph Representation

Graphs must be stored in memory in a way that allows efficient operations.

### Two common representations are:

- Adjacency Matrix

- Adjacency List

## Adjacency Matrix

An adjacency matrix is a 2D matrix used to represent a graph.

If there is an edge between two vertices, the matrix entry is 1.

Otherwise, it is 0.

### Example graph:

### A — B| |C — D

### Adjacency matrix:

### A B C DA [ 0 1 1 0 ]B [ 1 0 0 1 ]C [ 1 0 0 1 ]D [ 0 1 1 0 ]

### Advantages:

- easy to implement

- constant time edge lookup

### Disadvantages:

- consumes more memory

- inefficient for sparse graphs

## Adjacency List

An adjacency list stores neighbors for each vertex.

### Example graph:

### A — B| |C — D

### Adjacency list:

### A → B, CB → A, DC → A, DD → B, C

### Advantages:

- memory efficient

- ideal for sparse graphs

### Disadvantages:

- edge lookup slower than matrix

## Python Implementation

## Adjacency List Implementation

```py
class Graph: def __init__(self): self.graph = {} def add_edge(self, u, v): if u not in self.graph: self.graph[u] = [] self.graph[u].append(v) def display(self): for node in self.graph: print(node, "->", self.graph[node])g = Graph()g.add_edge("A","B")g.add_edge("A","C")g.add_edge("B","D")g.display()
```

### Output:

### A -> ['B', 'C']B -> ['D']

## Visualization

### Example graph:

### A / \ B C \ / D

### Adjacency list:

### A → B, CB → A, DC → A, DD → B, C

### Adjacency matrix:

### A B C DA [ 0 1 1 0 ]B [ 1 0 0 1 ]C [ 1 0 0 1 ]D [ 0 1 1 0 ]

## Time Complexity Comparison

### Where:

### V = number of verticesE = number of edges

## Variations and Related Concepts

Graphs can be classified into several types.

### Examples include:

- directed graphs

- undirected graphs

- weighted graphs

- cyclic graphs

- acyclic graphs

### Special graphs include:

- trees

- directed acyclic graphs (DAGs)

## Real-World Applications

Graphs are used in many computing systems.

## Social Networks

Users connected by friendships.

## Navigation Systems

Cities connected by roads.

## Internet Routing

Routers connected by network links.

## Recommendation Systems

Users connected to items.

## Common Mistakes Beginners Make

### Confusing edges and vertices

Edges represent relationships.

### Choosing wrong representation

Adjacency matrix may waste memory.

### Ignoring graph direction

Directed and undirected graphs behave differently.

## Interview Tips

Graph representation is the foundation for graph algorithms.

### Interview problems often involve:

- BFS traversal

- DFS traversal

- shortest path algorithms

- cycle detection

### Candidates should understand:

- adjacency matrix

- adjacency list

- graph traversal techniques

## Exercises

### Conceptual Questions

- What is a graph data structure?

- What is a vertex and edge?

- What is the difference between directed and undirected graphs?

- What is an adjacency matrix?

- What is an adjacency list?

### Coding Exercises

- Implement a graph using adjacency list in Python.

- Implement adjacency matrix representation.

- Write a program to count the number of edges in a graph.

### Interview Problems

- Detect cycle in an undirected graph.

- Find connected components.

- Implement graph traversal.

## Summary

Graph representation is essential for implementing powerful graph algorithms such as BFS, DFS, and shortest path algorithms.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- A graph represents relationships between objects.
- Graphs consist of vertices and edges.
- Graphs can be directed or undirected.
- Graphs can also be weighted or unweighted.
- Common graph representations include adjacency matrix and adjacency list.
- Graphs are used in many real-world systems such as social networks, navigation systems, and communication networks.

