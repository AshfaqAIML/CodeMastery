---
lesson_id: DATA-STRUCTURES-CH10-L01
title: "Graph Vocabulary"
chapter_id: DATA-STRUCTURES-CH10
course_id: DATA-STRUCTURES
status: completed
order: 1
---

# Graph Vocabulary

## Why this matters

A map is more than a picture of places. It describes which places connect to which other places. A social network describes people and their relationships. A computer build system describes which tasks depend on other tasks. All three can be modelled with a **graph**.

A graph is a collection of objects and the connections between them. It is one of the most flexible ways to represent relationships.

## Learning objectives

By the end, you can define vertices, edges, directedness, weights, paths, cycles and connectivity; distinguish directed from undirected graphs; and model a small real-world relationship.

## The basic vocabulary

A **vertex** (plural: vertices) is an object represented in the graph. On a city map, each vertex might be a town or junction. An **edge** is a connection between two vertices, such as a road between towns.

![A simple undirected graph with four vertices and connecting edges.](./01-graph-vocabulary.svg)

A graph is often written as G = (V, E), where V is the set of vertices and E is the set of edges. For example:

~~~text
V = {A, B, C, D}
E = {(A, B), (A, C), (B, D), (C, D)}
~~~

This describes four vertices and four connections. The letters are labels, not special mathematical values.

### Directed and undirected edges

An **undirected edge** works in both directions. A two-way road between A and B allows travel from A to B and from B to A.

A **directed edge** has an arrow and represents a one-way relationship. A follows B on a social platform does not necessarily mean B follows A. We write a directed edge A → B.

A graph is **undirected** when all its edges are undirected, and **directed** when its edges have direction. Some applications use a mixture, but beginners should first identify which rule applies to the model.

### Weighted and unweighted edges

A **weight** is a number attached to an edge to describe something about that connection. A road edge might have a distance of 12 kilometres, a travel time of 18 minutes, or a toll cost. A graph without such values is called unweighted.

The meaning and units of a weight must be stated. A weight of 12 could mean kilometres, minutes or dollars; the number alone is not enough.

### Paths and cycles

A **path** is a sequence of vertices where each consecutive pair is connected by an edge. For example, A → B → D is a path if A connects to B and B connects to D.

A **cycle** is a path that returns to its starting vertex after following at least one edge. In an undirected graph, A—B—C—A is a cycle. Cycles matter in road networks, dependency systems and scheduling because they can create loops.

A **simple path** does not repeat vertices. A path may repeat vertices in some definitions, but when first learning graph traversal, simple paths are easier to reason about.

### Connectivity

In an undirected graph, two vertices are **connected** if a path exists between them. A graph is **connected** if every vertex can reach every other vertex.

A graph may have separate groups with no path between them. Each maximal connected group is called a **connected component**. Think of islands: each island group is internally connected, but there is no bridge between groups.

For directed graphs, reachability depends on arrow direction. If A → B exists, that alone does not mean B can reach A. Strong connectivity is a more specific property: every vertex can reach every other vertex following directions.

## Worked example: a small town map

Suppose four towns are connected by roads:
- A to B
- A to C
- B to D
- C to D

If every road is two-way, the graph is undirected. If each road has a distance, it is weighted. A route A—B—D is a path. A—B—D—C—A is a cycle if all four listed roads exist. Every town is reachable from every other town, so the graph is connected.

Now remove the road B—D. The graph may still be connected because A—C—D and A—B remain. Connectivity depends on whether any path remains, not whether a direct edge exists.

## A second example: course prerequisites

Suppose course B requires course A first. Represent that rule with A → B. If C requires B, add B → C. This is a directed graph. A sequence A → B → C describes the required order.

If a new rule says A requires C, the edges form a directed cycle. That means the prerequisites contradict one another: each course eventually depends on itself. This illustrates why graph cycles are important.

## Common mistakes

- **Vertex versus edge:** A vertex is an object; an edge is the relationship between objects.
- **Assuming direction is reversible:** A → B does not imply B → A.
- **Treating a weight as self-explanatory:** Always state its unit and meaning.
- **Confusing connected with directly adjacent:** A path may contain several edges.
- **Calling every repeated walk a simple path:** A simple path does not repeat vertices.

## Practical exercise

Model a campus with buildings Library, Lab, Hall and Gate.

1. Use buildings as vertices and walkable passages as undirected edges.
2. Add a weight to each edge representing walking minutes.
3. Give one path from Library to Gate.
4. Add a one-way entrance and explain how the graph changes.
5. Add a passage that creates a cycle.
6. Split one building off by removing all its passages. Identify the connected components.

### Answer guidance

One possible model has edges Library—Lab, Lab—Hall, Hall—Gate and Library—Hall. A path is Library—Hall—Gate. The extra Library—Hall passage creates the cycle Library—Lab—Hall—Library. If all passages incident to Gate are removed, Gate becomes its own component while the other three buildings remain connected. Exact weights depend on the imagined campus.

## Summary

A graph models objects and their relationships. Vertices are the objects; edges are the connections. Edges may be directed or undirected, weighted or unweighted. Paths describe routes, cycles return to a starting point, and connectivity describes whether vertices can reach one another.

## Key terminology

- **Graph:** A model made of vertices and edges.
- **Vertex:** An object or point in a graph.
- **Edge:** A connection between two vertices.
- **Directed graph:** A graph whose edges have direction.
- **Undirected graph:** A graph whose edges work in both directions.
- **Weight:** A value attached to an edge, such as distance or cost.
- **Path:** A sequence of vertices joined by edges.
- **Cycle:** A path that returns to its starting vertex.
- **Connected component:** A maximal group of mutually reachable vertices in an undirected graph.
- **Reachability:** Whether a path exists from one vertex to another.

## Knowledge assessment

1. In a friendship graph, what are the vertices and edges?
2. Does A → B imply B → A? Explain.
3. What additional information does a weighted edge carry?
4. How does a path differ from a cycle?
5. What does it mean for an undirected graph to be connected?
6. Give an example of a directed cycle in a prerequisite system.

## Further reading

- Open Data Structures, Graphs: https://opendatastructures.org/
- NetworkX graph basics: https://networkx.org/documentation/stable/reference/classes/index.html
- CLRS, Introduction to Algorithms, graph representations and traversal chapters.
