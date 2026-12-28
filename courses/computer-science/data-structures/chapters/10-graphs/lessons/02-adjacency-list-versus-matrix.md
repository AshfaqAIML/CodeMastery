---
lesson_id: DATA-STRUCTURES-CH10-L02
title: "Adjacency List versus Matrix"
chapter_id: DATA-STRUCTURES-CH10
course_id: DATA-STRUCTURES
status: completed
order: 2
---

# Adjacency List versus Matrix

## Why this matters

Knowing what a graph means is only the first step. A program needs to store its vertices and edges in memory. Two common choices are an **adjacency list** and an **adjacency matrix**. The choice affects memory use and how quickly the program can answer questions about connections.

Think of a contact directory. You could write each person's contacts beside their name, or create a large grid showing whether every possible pair is connected. Those are the two central ideas.

## Learning objectives

- Build an adjacency list and matrix for the same graph.
- Explain their memory and operation trade-offs.
- Implement both representations in Python.
- Choose a representation based on graph density and expected operations.

## A shared example

Use this undirected graph:

~~~text
A — B
|   |
C — D
~~~

Its edges are A—B, A—C, B—D and C—D.

![The same four-vertex graph represented as a list and a matrix.](./02-adjacency-representations.svg)

## Adjacency list

An **adjacency list** stores, for each vertex, the vertices directly connected to it. It is like a personal contact list: each person has a list of neighbours.

~~~python
graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C"],
}
~~~

For an undirected graph, each edge appears in both endpoint lists. The entry A—B therefore appears as B in A's list and A in B's list.

For a directed graph A → B, store B in A's outgoing-neighbour list. Do not automatically add A to B's list.

## Adjacency matrix

An **adjacency matrix** is a two-dimensional grid. Rows and columns represent vertices. The cell at row u and column v records whether an edge from u to v exists.

Using vertex order A, B, C, D:

~~~text
    A B C D
A [ 0 1 1 0 ]
B [ 1 0 0 1 ]
C [ 1 0 0 1 ]
D [ 0 1 1 0 ]
~~~

A 1 means an edge exists; 0 means no edge. For an undirected graph, the matrix is symmetric across its main diagonal. For a directed graph, it need not be symmetric.

A weighted matrix can store the edge weight instead of 1, with a special value such as None representing no edge. Avoid using zero to mean “no edge” if zero is a valid edge weight.

## Python implementations

~~~python
def make_undirected_list(vertices, edges):
    graph = {v: [] for v in vertices}
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    return graph


def make_undirected_matrix(vertices, edges):
    index = {v: i for i, v in enumerate(vertices)}
    n = len(vertices)
    matrix = [[0] * n for _ in range(n)]

    for u, v in edges:
        i, j = index[u], index[v]
        matrix[i][j] = 1
        matrix[j][i] = 1

    return matrix


vertices = ["A", "B", "C", "D"]
edges = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D")]

print(make_undirected_list(vertices, edges))
print(make_undirected_matrix(vertices, edges))
~~~

This example assumes every vertex and edge endpoint is valid and that the graph has no parallel edges. Production code should validate inputs and decide how duplicate edges are handled.

## Complexity comparison

Let V be the number of vertices and E the number of edges.

| Operation or storage | Adjacency list | Adjacency matrix |
|---|---:|---:|
| Space | O(V + E) | O(V²) |
| Check whether u connects to v | O(degree(u)) | O(1) |
| Iterate through u's neighbours | O(degree(u)) | O(V) |
| Add an edge | O(1) amortised | O(1) |
| Remove an edge | O(degree(u)) in a basic list | O(1) |

The degree of a vertex is the number of edges incident to it (for a directed graph, distinguish in-degree and out-degree). In an adjacency list, checking one specific neighbour may require scanning that vertex's list.

An **sparse graph** has relatively few edges compared with the maximum possible. A **dense graph** has many edges. Lists are often a good fit for sparse graphs; matrices can be attractive for dense graphs or when constant-time edge checks matter.

For a simple undirected graph without self-loops, the maximum number of edges is V(V−1)/2. For a directed graph without self-loops, it is V(V−1).

## Weighted graphs

An adjacency list can store pairs such as (neighbour, weight):

~~~python
weighted = {
    "A": [("B", 5), ("C", 2)],
    "B": [("A", 5)],
    "C": [("A", 2)],
}
~~~

A weighted matrix stores the weight in the corresponding cell. Use None for no edge, or another clearly documented sentinel that cannot be confused with a valid weight.

## Practical exercise

1. Draw the graph with vertices P, Q, R, S and edges P—Q, P—R, Q—R, R—S.
2. Write its adjacency list.
3. Write its adjacency matrix in vertex order P, Q, R, S.
4. Which representation uses less space for a graph with 10,000 vertices and 12,000 edges?
5. Which representation makes an edge-existence check constant time?

### Answer guidance

The list is P:[Q,R], Q:[P,R], R:[P,Q,S], S:[R]. The matrix rows are [0,1,1,0], [1,0,1,0], [1,1,0,1], [0,0,1,0]. With 10,000 vertices and 12,000 edges, the graph is sparse; an adjacency list uses O(V+E) storage rather than O(V²). The matrix offers O(1) edge checks.

## Common mistakes

- Forgetting the reverse entry for an undirected edge.
- Adding a reverse edge to a directed graph when the model does not allow it.
- Claiming adjacency-list edge lookup is always O(1). A basic neighbour list may need scanning.
- Allocating a huge matrix for a very sparse graph without considering memory.
- Using 0 as “no edge” when zero-weight edges are valid.

## Summary

An adjacency list stores each vertex's neighbours and usually saves memory for sparse graphs. An adjacency matrix stores pairwise connection information in a V-by-V grid and supports O(1) edge checks. Neither representation is universally best; select it according to graph density and the operations your program performs.

## Key terminology

- **Adjacency:** The relationship of being directly connected.
- **Adjacency list:** A collection of neighbour lists, one per vertex.
- **Adjacency matrix:** A V-by-V grid recording edges or weights.
- **Degree:** Number of edges incident to a vertex.
- **Sparse graph:** A graph with relatively few edges.
- **Dense graph:** A graph with many edges relative to its possible maximum.
- **Parallel edges:** Multiple edges joining the same pair of vertices.
- **Self-loop:** An edge that connects a vertex to itself.

## Knowledge assessment

1. What does one row of an adjacency list contain?
2. Why is an undirected adjacency matrix symmetric?
3. State the space complexity of each representation.
4. When might a matrix be preferable?
5. How should a weighted matrix represent a missing edge if zero is a valid weight?

## Further reading

- NetworkX graph types: https://networkx.org/documentation/stable/reference/classes/index.html
- Open Data Structures: https://opendatastructures.org/
- Python lists: https://docs.python.org/3/tutorial/datastructures.html
