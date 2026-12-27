---
lesson_id: PYTHON-DSA-CH02-L06
title: "Minimum Spanning Trees (MST)"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "python-dsa"
original_slug: "chapter-18-minimum-spanning-trees-mst"
---

**Summary.** In many real-world systems, we need to connect multiple locations while minimizing the total cost of the connections. For example: connecting cities using roads with minimum construction cost building a network of computers with minimum cable length designing…
**Prerequisites.** None recorded.

---

# Minimum Spanning Trees (MST)

## Introduction

In many real-world systems, we need to connect multiple locations while minimizing the total cost of the connections. For example:

connecting cities using roads with minimum construction cost

building a network of computers with minimum cable length

designing electrical power grids

laying pipelines between oil stations

These problems can be modeled using graphs, where:

vertices represent locations

edges represent possible connections

weights represent the cost of the connection

A Minimum Spanning Tree (MST) is a subset of edges that connects all vertices of a graph with the minimum possible total weight, without forming cycles.

Minimum spanning trees are very important in computer science, networking, and optimization.

In this chapter, we will study:

the concept of minimum spanning trees

properties of spanning trees

Prim’s algorithm

Kruskal’s algorithm

real-world applications of MST

## Intuition Behind Minimum Spanning Trees

Imagine connecting several cities using roads.

### Example graph:

### A / \ 4/ \3 B C \ / 2 5 D

We want to connect all cities while minimizing total cost.

### Possible connections:

### A–B = 4A–C = 3B–D = 2C–D = 5

### If we select the edges:

### A–C (3)C–D (5)B–D (2)

### Total cost:

### + 5 + 2 = 10

### But if we choose:

### A–C (3)B–D (2)A–B (4)

### Total cost:

### + 2 + 4 = 9

This is the minimum spanning tree.

## Problem the Concept Solves

Suppose we have a network with n nodes.

If we connect every node to every other node, the cost becomes extremely high.

Instead, we want to connect all nodes with minimum number of edges and minimum total cost.

### Properties of a spanning tree:

### Connects all vertices2. Contains no cycles3. Has exactly (V - 1) edges

### Where:

### V = number of vertices

### Minimum spanning tree ensures:

- full connectivity

- minimum cost

## Core Theory

## Spanning Tree

A spanning tree is a subgraph that connects all vertices of the graph without forming cycles.

### Example graph:

### A -- B| / |C -- D

### Possible spanning tree:

### A -- B|C -- D

## Minimum Spanning Tree

A minimum spanning tree is the spanning tree with the smallest total edge weight.

### Important characteristics:

### Unique if all edge weights are different2. Contains exactly (V - 1) edges3. No cycles

## Prim’s Algorithm

Prim’s algorithm builds the MST by expanding from a starting node.

It always selects the minimum weight edge connecting the tree to a new vertex.

## Algorithm Steps

- Start from any vertex.

- Add the smallest edge connecting the tree to a new vertex.

- Repeat until all vertices are included.

## Prim’s Algorithm Visualization

### Example graph:

### A / \ 2/ \3 B C \ / 1 4 D

### Step 1:

### Start from A

### Step 2:

### Select smallest edge:

### A–B (2)

### Step 3:

### Next smallest edge:

### B–D (1)

### Step 4:

### Next smallest edge:

### A–C (3)

### MST edges:

### A–BB–DA–C

### Total cost:

### + 1 + 3 = 6

## Python Implementation (Prim’s Algorithm)

```py
import heapqdef prim(graph, start): visited = set() min_heap = [(0, start)] total_cost = 0 while min_heap: weight, node = heapq.heappop(min_heap) if node not in visited: visited.add(node) total_cost += weight for neighbor, cost in graph[node]: if neighbor not in visited: heapq.heappush(min_heap, (cost, neighbor)) return total_cost
```

## Kruskal’s Algorithm

Kruskal’s algorithm builds the MST by selecting edges in increasing order of weight.

It uses the Union-Find (Disjoint Set) data structure to avoid cycles.

## Algorithm Steps

- Sort all edges by weight.

- Add the smallest edge.

- Check if it forms a cycle.

- If no cycle, include the edge.

- Repeat until V-1 edges are selected.

## Kruskal’s Algorithm Visualization

### Example edges:

### (A,B) = 4(A,C) = 3(B,D) = 2(C,D) = 5

### Sort edges:

### (B,D) = 2(A,C) = 3(A,B) = 4(C,D) = 5

### Select edges:

### (B,D)(A,C)(A,B)

Stop after V-1 edges.

## Python Implementation (Kruskal)

```py
def kruskal(vertices, edges): edges.sort(key=lambda x: x[2]) parent = list(range(vertices)) def find(v): if parent[v] != v: parent[v] = find(parent[v]) return parent[v] def union(u, v): parent[find(u)] = find(v) mst = [] cost = 0 for u, v, w in edges: if find(u) != find(v): union(u, v) mst.append((u, v, w)) cost += w return mst, cost
```

## Algorithm Comparison

## Visualization Example

### Graph:

### A / \ 2 3 B C \ / 1 4 D

### Minimum Spanning Tree:

### A / \ 2 3 B \ 1 D

## Real-World Applications

Minimum spanning trees are used in many real systems.

## Network Design

Connecting computers with minimum cable cost.

## Electrical Grid Design

Power stations connected efficiently.

## Transportation Networks

Designing railway or road networks.

## Clustering in Machine Learning

Used in hierarchical clustering algorithms.

## Common Mistakes Beginners Make

### Confusing MST with shortest path

MST minimizes total cost of network, not path length between nodes.

### Ignoring cycle detection in Kruskal

Cycles must be avoided.

### Incorrect edge sorting

Edges must be sorted before Kruskal’s algorithm.

## Interview Tips

Minimum spanning tree problems frequently appear in coding interviews.

### Common interview topics include:

- implement Prim’s algorithm

- implement Kruskal’s algorithm

- understand Union-Find data structure

### Candidates should understand:

- graph representation

- greedy algorithm strategy

- cycle detection

## Exercises

## Conceptual Questions

- What is a spanning tree?

- What is a minimum spanning tree?

- What is the difference between Prim’s and Kruskal’s algorithms?

- Why must MST have V−1 edges?

- Why must MST not contain cycles?

## Coding Exercises

- Implement Prim’s algorithm in Python.

- Implement Kruskal’s algorithm.

- Implement Union-Find data structure.

## Interview Problems

- Find MST of a weighted graph.

- Connect cities with minimum cost.

- Design minimum cost network.

## Summary

Minimum spanning trees provide efficient solutions for network optimization problems in many real-world systems.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- A Minimum Spanning Tree (MST) connects all vertices with minimum total edge weight.
- MST contains V−1 edges and has no cycles.
- Two main algorithms are Prim’s algorithm and Kruskal’s algorithm.
- Prim’s algorithm grows the tree from a starting node.
- Kruskal’s algorithm selects edges based on smallest weight.
- MST algorithms are widely used in network design, transportation systems, and machine learning.

