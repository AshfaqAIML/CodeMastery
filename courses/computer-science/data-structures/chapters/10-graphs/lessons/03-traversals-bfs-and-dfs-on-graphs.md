---
lesson_id: DATA-STRUCTURES-CH10-L03
title: "Traversals: BFS and DFS on Graphs"
chapter_id: DATA-STRUCTURES-CH10
course_id: DATA-STRUCTURES
status: completed
order: 3
---

# Traversals: BFS and DFS on Graphs

## Why this matters

A graph may contain thousands or millions of connected objects. To answer questions such as “which places can I reach?” or “is this person connected to that group?”, a program must visit vertices systematically.

A **graph traversal** is a method for visiting vertices while avoiding endless repetition. Two fundamental methods are breadth-first search (BFS) and depth-first search (DFS).

## Learning objectives

- Explain the difference between breadth-first and depth-first exploration.
- Implement BFS with a queue and DFS with a stack or recursion.
- Use a visited set to prevent repeated processing.
- State traversal complexity using adjacency lists.

## A small graph

Consider the undirected graph below, starting at A:

~~~text
A — B — D
|   |
C — E
~~~

![A graph with branches used to compare breadth-first and depth-first traversal.](./03-bfs-dfs-traversal.svg)

The exact visit order can depend on the order in which neighbours are stored. In this lesson, process neighbours alphabetically.

## Breadth-first search

**Breadth-first search (BFS)** explores close neighbours first. Imagine ripples spreading outward from a stone dropped into water: first the starting point, then its neighbours, then the neighbours' neighbours.

BFS uses a **queue**, the first-in, first-out structure from the earlier course chapter. The queue holds vertices waiting to be explored.

Important rule: mark a vertex visited when you enqueue it, not only when you later remove it. This prevents the same vertex being added many times through different routes.

~~~python
from collections import deque


def bfs(graph, start):
    visited = {start}
    order = []
    queue = deque([start])

    while queue:
        vertex = queue.popleft()
        order.append(vertex)

        for neighbour in graph[vertex]:
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append(neighbour)

    return order


graph = {
    "A": ["B", "C"],
    "B": ["A", "D", "E"],
    "C": ["A", "E"],
    "D": ["B"],
    "E": ["B", "C"],
}
print(bfs(graph, "A"))  # ['A', 'B', 'C', 'D', 'E']
~~~

BFS visits vertices in non-decreasing number of edges from the start. In an unweighted graph, it can find a path with the fewest edges from the start to every reachable vertex. It does not automatically minimise a weighted travel cost.

## Depth-first search

**Depth-first search (DFS)** follows one branch as far as it can before returning to explore another. Imagine exploring a maze: keep walking down an available corridor; when blocked, return to the last junction with an unexplored corridor.

DFS uses a stack. The stack may be explicit, or the program's function-call stack can provide the same last-in, first-out behaviour through recursion.

~~~python
def dfs_recursive(graph, start):
    visited = set()
    order = []

    def visit(vertex):
        visited.add(vertex)
        order.append(vertex)

        for neighbour in graph[vertex]:
            if neighbour not in visited:
                visit(neighbour)

    visit(start)
    return order


def dfs_iterative(graph, start):
    visited = {start}
    order = []
    stack = [start]

    while stack:
        vertex = stack.pop()
        order.append(vertex)

        # Reverse so the smallest listed neighbour is processed first.
        for neighbour in reversed(graph[vertex]):
            if neighbour not in visited:
                visited.add(neighbour)
                stack.append(neighbour)

    return order
~~~

For the graph above and the stated neighbour order, recursive DFS visits A, B, D, E, C. Iterative DFS can produce the same order when neighbours are pushed in reverse order. Other neighbour orders produce other valid traversals.

## Why the visited set matters

Graphs can contain cycles. Without a visited set, a traversal could follow A to B to A to B forever. The visited set records which vertices have already been discovered.

The examples assume the start vertex exists in the graph and that every neighbour label is a graph key. A robust implementation should validate the start and input representation.

## Complexity

With an adjacency list, BFS and DFS each take O(V + E) time for the vertices reachable from the start (and O(V+E) for a full traversal of all components). Each vertex is processed at most once, and each adjacency-list entry is examined at most once.

The visited set and queue/stack use O(V) extra space. Recursive DFS also uses call-stack space up to O(V), and very deep graphs may exceed the language's recursion limit; iterative DFS avoids that particular limitation.

With an adjacency matrix, finding all neighbours of one vertex requires scanning an entire row, so traversal takes O(V²).

## BFS versus DFS

| Question | BFS | DFS |
|---|---|---|
| Main idea | Explore by distance in edges | Explore one branch deeply |
| Main helper | Queue | Stack or recursion |
| Unweighted shortest path | Yes, by edge count | Not guaranteed |
| Useful for | Levels, minimum-edge paths, reachability | Cycle-related exploration, components, dependency analysis |
| Adjacency-list time | O(V+E) | O(V+E) |

Both are general exploration tools. DFS is used in many algorithms for cycle detection, topological sorting and component analysis; those algorithms add extra rules beyond simply visiting vertices.

## Practical exercise

Use this graph: A connects to B and C; B connects to D and E; C connects to F.

1. Write the BFS order from A, visiting neighbours alphabetically.
2. Write the recursive DFS order from A.
3. Explain why a visited set is necessary if an edge connects E back to A.
4. Modify BFS to record each vertex's distance in number of edges from A.
5. Run a traversal from a vertex that is not connected to the rest. What does it visit?

### Answer guidance

BFS: A, B, C, D, E, F. Recursive DFS: A, B, D, E, C, F. With an undirected edge E—A, the graph contains a cycle; visited prevents revisiting A and repeating indefinitely. For distances, initialise distance[start]=0 and set distance[neighbour]=distance[vertex]+1 when first discovered. A traversal from an isolated vertex visits only that vertex.

## Common mistakes

- Marking visited only when dequeued or popped, allowing duplicate queue/stack entries.
- Claiming BFS finds the lowest weighted cost. It minimises edge count in unweighted graphs.
- Assuming DFS has one universal visit order. Neighbour ordering affects it.
- Forgetting disconnected components when a task asks to visit the entire graph.
- Using recursive DFS on extremely deep input without considering recursion limits.

## Summary

BFS explores outward in layers with a queue; DFS follows a branch using a stack or recursion. Both require a visited set for cyclic graphs. With adjacency lists, each traversal is O(V+E). BFS finds minimum-edge paths in unweighted graphs; DFS is a flexible foundation for many structural graph algorithms.

## Key terminology

- **Traversal:** A systematic process for visiting graph vertices.
- **BFS:** Breadth-first search; explores by increasing distance in edges.
- **DFS:** Depth-first search; explores one branch before backtracking.
- **Visited set:** Records vertices already discovered.
- **Queue:** First-in, first-out collection.
- **Stack:** Last-in, first-out collection.
- **Backtracking:** Returning to an earlier decision point to explore another option.
- **Distance in edges:** The minimum number of edges in a path between two vertices.

## Knowledge assessment

1. Which data structure does BFS use?
2. Why is BFS suitable for shortest paths in unweighted graphs?
3. What structure supports iterative DFS?
4. What is the purpose of marking vertices visited when enqueued?
5. State adjacency-list traversal complexity.
6. Does BFS guarantee the lowest total weight in a weighted graph?

## Further reading

- NetworkX traversal algorithms: https://networkx.org/documentation/stable/reference/algorithms/traversal.html
- Python collections.deque: https://docs.python.org/3/library/collections.html#collections.deque
- CLRS, Introduction to Algorithms, breadth-first and depth-first search.
