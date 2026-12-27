---
lesson_id: PYTHON-DSA-CH02-L05
title: "Shortest Path Algorithms"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 5
tags: "python-dsa"
original_slug: "chapter-17-shortest-path-algorithms"
---

**Summary.** In many real-world applications, we often need to find the shortest path between two points. For example: finding the fastest route in GPS navigation determining the shortest network path between computers optimizing delivery routes in logistics systems…
**Prerequisites.** None recorded.

---

# Shortest Path Algorithms

## Introduction

In many real-world applications, we often need to find the shortest path between two points. For example:

finding the fastest route in GPS navigation

determining the shortest network path between computers

optimizing delivery routes in logistics systems

routing packets in the internet

Graphs are commonly used to model these problems, where:

vertices (nodes) represent locations or systems

edges represent connections between them

weights represent distance, cost, or time

A shortest path algorithm determines the path between two vertices that has the minimum total cost.

In this chapter we will study three important shortest path algorithms:

Dijkstra’s Algorithm

Bellman–Ford Algorithm

Floyd–Warshall Algorithm

These algorithms are widely used in networking, transportation systems, and optimization problems.

## Intuition Behind Shortest Path Problems

Consider a map of cities connected by roads with distances.

### Example graph:

### A / \ 4/ \2 B C | \ | 5| 1\ |3 D E

Suppose we want to find the shortest route from A to E.

### Possible paths:

### A → C → E = 2 + 3 = 5A → B → D → E = 4 + 5 + 3 = 12

### The shortest path is:

### A → C → E

Shortest path algorithms automate this process efficiently even for very large graphs.

## Problem the Concept Solves

In large networks, manually calculating paths is impossible.

### Examples include:

### GPS Navigation

Maps may contain millions of roads.

### Internet Routing

Routers must quickly determine the shortest path for data packets.

### Logistics

Companies must optimize delivery routes.

Shortest path algorithms allow systems to compute optimal routes efficiently.

## Core Theory

## Types of Shortest Path Problems

Shortest path problems can be categorized into three types.

### Single Source Shortest Path

Find shortest paths from one node to all other nodes.

### Example algorithm:

### Dijkstra’s Algorithm

### Single Source with Negative Edges

If edges may have negative weights.

### Example algorithm:

### Bellman-Ford Algorithm

### All-Pairs Shortest Path

Find shortest paths between every pair of vertices.

### Example algorithm:

### Floyd-Warshall Algorithm

## Dijkstra’s Algorithm

Dijkstra’s algorithm computes the shortest paths from a single source node to all other nodes in a graph with non-negative edge weights.

The algorithm works by repeatedly selecting the vertex with the smallest tentative distance.

## Algorithm Steps

- Assign distance 0 to the source node.

- Assign infinity to all other nodes.

- Select the node with the smallest distance.

- Update distances of its neighbors.

- Repeat until all nodes are processed.

## Visualization

### Example graph:

### A / \ 4 1 B C \ / 2 3 D

Start from A.

### Initial distances:

### A = 0B = ∞C = ∞D = ∞

### After updates:

### A → C = 1A → B = 4A → C → D = 1 + 3 = 4

### Final shortest distances:

### A = 0B = 4C = 1D = 4

## Python Implementation (Dijkstra)

```py
import heapqdef dijkstra(graph, start): distances = {node: float('inf') for node in graph} distances[start] = 0 priority_queue = [(0, start)] while priority_queue: current_distance, current_node = heapq.heappop(priority_queue) for neighbor, weight in graph[current_node]: distance = current_distance + weight if distance < distances[neighbor]: distances[neighbor] = distance heapq.heappush(priority_queue, (distance, neighbor)) return distances
```

## Time Complexity

### Using a priority queue:

### O((V + E) log V)

### Where:

### V = verticesE = edges

## Bellman–Ford Algorithm

Bellman–Ford also computes shortest paths from a single source.

Unlike Dijkstra’s algorithm, it can handle negative edge weights.

However, it is slower.

## Algorithm Idea

Relax all edges repeatedly.

If a shorter path is found, update the distance.

## Algorithm Steps

- Initialize distances.

- Relax all edges V-1 times.

- Check for negative cycles.

## Python Implementation (Bellman–Ford)

```py
def bellman_ford(vertices, edges, source): distance = [float('inf')] * vertices distance[source] = 0 for _ in range(vertices - 1): for u, v, w in edges: if distance[u] + w < distance[v]: distance[v] = distance[u] + w return distance
```

## Negative Cycles

A negative cycle occurs when the total weight of a cycle is negative.

### Example:

### A → B → C → ATotal weight = -5

In such cases, shortest paths cannot be determined.

Bellman–Ford detects such cycles.

## Floyd–Warshall Algorithm

Floyd–Warshall computes shortest paths between all pairs of vertices.

It uses dynamic programming.

## Algorithm Idea

Try every vertex as an intermediate point.

### Example:

### distance[i][j] = min(distance[i][j], distance[i][k] + distance[k][j])

## Python Implementation (Floyd–Warshall)

```py
def floyd_warshall(graph): n = len(graph) dist = graph for k in range(n): for i in range(n): for j in range(n): dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) return dist
```

## Algorithm Comparison

## Real-World Applications

Shortest path algorithms are widely used.

## GPS Navigation

Applications like Google Maps compute shortest routes.

## Internet Routing

Protocols determine shortest network paths.

## Transportation Systems

Airline routes and train networks.

## Robotics

Robots navigate environments using shortest path planning.

## Common Mistakes Beginners Make

### Using Dijkstra with negative weights

This leads to incorrect results.

### Incorrect relaxation step

Distance updates must follow algorithm rules.

### Ignoring graph representation

Efficiency depends on data structures used.

## Interview Tips

Shortest path problems appear frequently in technical interviews.

### Common questions include:

- implement Dijkstra’s algorithm

- detect negative cycles

- find shortest path in grid

- minimum cost path problems

### Interviewers expect candidates to:

- understand graph traversal

- choose appropriate algorithm

- analyze complexity

## Exercises

## Conceptual Questions

- What is the shortest path problem?

- What is the difference between Dijkstra and Bellman–Ford?

- Why does Dijkstra fail with negative weights?

- What is a negative cycle?

- What is the Floyd–Warshall algorithm used for?

## Coding Exercises

- Implement Dijkstra’s algorithm.

- Implement Bellman–Ford algorithm.

- Implement Floyd–Warshall algorithm.

## Interview Problems

- Find the shortest path in a weighted graph.

- Detect negative cycle in graph.

- Solve minimum cost path in a grid.

## Summary

Shortest path algorithms are essential tools for solving network optimization and routing problems in modern computing systems.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- Shortest path algorithms find the minimum distance between nodes in a graph.
- Dijkstra’s algorithm works for graphs with non-negative weights.
- Bellman–Ford works with negative weights and detects negative cycles.
- Floyd–Warshall finds shortest paths between all vertex pairs.
- These algorithms are widely used in navigation systems, networking, and optimization problems.

