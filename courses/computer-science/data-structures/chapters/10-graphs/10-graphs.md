---
chapter_id: DATA-STRUCTURES-CH10
chapter_number: 10
title: "Graphs"
course_id: DATA-STRUCTURES
status: completed
difficulty: "intermediate"
order: 10
---

# Chapter 10 — Graphs

## Chapter overview

Graphs model connected information: places joined by roads, people linked by relationships, and tasks connected by dependencies. This chapter introduces graph vocabulary, the two standard storage layouts, the traversals reused by graph algorithms, weighted edges and practical modelling.

## Why this chapter matters

Many important systems are not simple lists or trees. A road can connect to several roads; a person can connect to many people; a task may depend on several other tasks. Graphs represent these many-to-many relationships directly.

## Learning objectives

By the end of this chapter, learners can:
- Define vertices, edges, directedness, weights, cycles and connectivity with examples.
- Implement adjacency lists and adjacency matrices and choose between them.
- Implement BFS and DFS and explain their different strengths.
- Represent weighted graphs and distinguish minimum-edge paths from minimum-weight paths.
- Identify graph structures in maps, social networks and dependency systems.

## Prerequisites

Chapter 9 — Heaps and Priority Queues. Learners should be comfortable with arrays, lists, queues, stacks and basic Big-O reasoning.

## Lessons

1. [Graph Vocabulary](./lessons/01-graph-vocabulary.md) — completed
2. [Adjacency List versus Matrix](./lessons/02-adjacency-list-versus-matrix.md) — completed
3. [Traversals: BFS and DFS on Graphs](./lessons/03-traversals-bfs-and-dfs-on-graphs.md) — completed
4. [Weighted Edges at a Glance](./lessons/04-weighted-edges-at-a-glance.md) — completed
5. [Graphs in the Real World](./lessons/05-graphs-in-the-real-world.md) — completed

## Practical project

Choose a road network, club relationship network or software dependency system. Model at least eight vertices and ten edges. Document direction and weights, implement both an adjacency list and adjacency matrix, run BFS and DFS, and explain which representation is more appropriate for the workload.

## Chapter knowledge check

- Define vertex, edge, path, cycle and connected component.
- Explain when an edge should be directed or weighted.
- Construct an adjacency list and matrix for the same graph.
- Compare their space costs and edge lookup behaviour.
- Trace BFS and DFS with a visited set.
- Explain why BFS finds fewest-edge paths in unweighted graphs but not necessarily lowest-weight paths.
- Identify a dependency cycle and explain why it prevents a valid prerequisite order.

## Key terminology

Graph, vertex, edge, directed graph, undirected graph, weight, path, cycle, connected component, reachability, adjacency list, adjacency matrix, degree, sparse graph, dense graph, traversal, BFS, DFS, visited set, shortest path, DAG, topological ordering.

## Visual assets

Five original SVG diagrams are stored beside the lesson manuscripts and embedded with descriptive alt text and relative Markdown paths. They illustrate graph vocabulary, adjacency representations, BFS/DFS traversal, weighted routes and real-world graph models.

## Further reading

- Open Data Structures, Graphs: https://opendatastructures.org/
- NetworkX documentation: https://networkx.org/documentation/stable/
- NetworkX traversal algorithms: https://networkx.org/documentation/stable/reference/algorithms/traversal.html
- NetworkX shortest paths: https://networkx.org/documentation/stable/reference/algorithms/shortest_paths.html
- CLRS, Introduction to Algorithms, graph algorithms chapters.

## Status

All five learner-facing lesson manuscripts are complete. The chapter is marked completed. The overall course website remains marked Coming Soon until content is deliberately published through the deployment pipeline.
