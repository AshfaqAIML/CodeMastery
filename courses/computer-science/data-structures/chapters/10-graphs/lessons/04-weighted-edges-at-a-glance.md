---
lesson_id: DATA-STRUCTURES-CH10-L04
title: "Weighted Edges at a Glance"
chapter_id: DATA-STRUCTURES-CH10
course_id: DATA-STRUCTURES
status: completed
order: 4
---

# Weighted Edges at a Glance

## Why this matters

The shortest route is not always the route with the fewest roads. One road may be a long motorway; another may be a short but slow street. To model distance, time, cost or risk, graph connections can carry numbers called weights.

This lesson introduces weighted graphs and the shortest-path problem. It does not attempt to teach the full shortest-path algorithms; those belong in the Algorithms course.

## Learning objectives

- Store edge weights in adjacency lists and matrices.
- Distinguish minimum number of edges from minimum total weight.
- Explain the shortest-path problem and why BFS is not generally enough for weighted graphs.
- Recognise the assumptions behind common shortest-path methods.

## Weighted graph representation

A **weighted graph** attaches a value to each edge. For a road network, a weight might represent travel time in minutes. A route's total weight is the sum of its edge weights.

![A weighted road graph with alternative routes and their costs.](./04-weighted-graph.svg)

Example undirected network:

~~~text
A --4-- B
|       |
2       5
|       |
C --1-- D
~~~

The route A—B—D has total weight 4+5=9. The route A—C—D has total weight 2+1=3. Both routes use two edges, but the second is cheaper.

## Store weights in an adjacency list

Store each neighbour together with the weight of the connecting edge:

~~~python
weighted_graph = {
    "A": [("B", 4), ("C", 2)],
    "B": [("A", 4), ("D", 5)],
    "C": [("A", 2), ("D", 1)],
    "D": [("B", 5), ("C", 1)],
}
~~~

Because this example is undirected, each connection appears in both endpoint lists with the same weight. A directed weighted graph stores only the outgoing connections that actually exist.

A weighted adjacency matrix stores each edge's weight at the corresponding row-column position. Use None for no edge if zero is a possible weight.

## The shortest-path problem

A **shortest path** is a path with the smallest total weight under the chosen interpretation of weights. “Shortest” may mean minimum distance, least travel time, lowest price or another quantity. The application must define the metric.

BFS finds a path with the fewest edges when all edges are treated equally. It does not generally find the path with the smallest sum of different weights. In the example, BFS might regard both two-edge routes equally, even though one costs 3 and the other 9.

For graphs with non-negative edge weights, Dijkstra's algorithm is a standard shortest-path method. It repeatedly selects the currently known closest unsettled vertex, commonly using a priority queue. If negative edge weights are allowed, Dijkstra's assumptions no longer hold; algorithms such as Bellman–Ford address a different set of conditions. The details and proofs are studied in algorithms.

## A careful distinction

- Fewest edges: minimise how many connections are used.
- Lowest total weight: minimise the sum of edge values.
- Lowest maximum edge: minimise the largest single edge on the route.

These are different optimisation goals and can produce different routes.

## Python: calculate a route's weight

~~~python
def path_weight(graph, path):
    total = 0
    for u, v in zip(path, path[1:]):
        for neighbour, weight in graph[u]:
            if neighbour == v:
                total += weight
                break
        else:
            raise ValueError(f"No edge from {u} to {v}")
    return total


print(path_weight(weighted_graph, ["A", "B", "D"]))  # 9
print(path_weight(weighted_graph, ["A", "C", "D"]))  # 3
~~~

This function assumes the path is supplied by the caller and sums its edges. It does not search for the best path.

## Practical exercise

Use a network with these weighted undirected edges:
- Home—Shop: 3
- Home—School: 5
- Shop—Park: 6
- School—Park: 1
- Shop—School: 2

1. Write an adjacency list.
2. Calculate the weight of Home—Shop—Park.
3. Calculate the weight of Home—School—Park.
4. Which route has fewer total minutes?
5. Explain why BFS alone cannot decide the lowest-time route in every weighted graph.

### Answer guidance

The two routes have weights 3+6=9 and 5+1=6. The second route has lower total weight, even though both use two edges. BFS sees the same number of edges and has no mechanism for comparing different edge costs.

## Common mistakes

- Confusing fewest edges with lowest total weight.
- Forgetting to state what a weight measures.
- Assuming BFS solves every shortest-path problem.
- Applying Dijkstra's algorithm when negative edge weights violate its assumptions.
- Treating a missing matrix edge as weight zero when zero-cost edges are valid.

## Summary

Weighted edges let graphs represent distance, time, cost and other measurable relationships. A route's total weight is the sum of its edge weights. BFS minimises edge count in an unweighted graph, not arbitrary total weight. Dijkstra's algorithm handles shortest paths with non-negative weights; negative weights require different methods.

## Key terminology

- **Weighted graph:** A graph whose edges carry values.
- **Edge weight:** The value associated with a connection.
- **Path weight:** Sum of the weights along a path.
- **Shortest-path problem:** Find a path with minimum total weight.
- **Non-negative weight:** A value greater than or equal to zero.
- **Dijkstra's algorithm:** A shortest-path algorithm for graphs with non-negative edge weights.
- **Bellman–Ford algorithm:** A shortest-path algorithm that can handle negative edge weights, subject to its cycle conditions.
- **Optimisation objective:** The exact quantity an algorithm is trying to minimise or maximise.

## Knowledge assessment

1. Why can two routes with the same number of edges have different costs?
2. What does BFS minimise in an unweighted graph?
3. What assumption about edge weights does Dijkstra's algorithm require?
4. Why is the meaning and unit of a weight important?
5. What does the path_weight function calculate, and what does it not calculate?

## Further reading

- NetworkX shortest paths overview: https://networkx.org/documentation/stable/reference/algorithms/shortest_paths.html
- Dijkstra's algorithm reference: https://networkx.org/documentation/stable/reference/algorithms/shortest_paths.html
- CLRS, Introduction to Algorithms, shortest-path chapters.
