---
lesson_id: AIML-ENGINEER-CH03-L07
title: "Graphs"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 55
order: 7
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-31-graphs"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Graphs

### Learning Objectives

By the end of this chapter you will be able to:

- Represent graphs using adjacency lists, adjacency matrices, and edge lists

- Implement BFS and DFS from scratch and know when to use each

- Perform topological sorting using both Kahn's algorithm and DFS

- Implement Dijkstra's, Bellman-Ford, and Floyd-Warshall shortest path algorithms

- Build Minimum Spanning Trees using Kruskal's and Prim's algorithms

- Implement Union-Find (Disjoint Set Union) with path compression and union by rank

- Recognize graph problems in AI/ML contexts — knowledge graphs, GNNs, dependency resolution

- Solve graph-based coding interview problems confidently

### Introduction

Graphs are the most expressive data structure in computer science. Every relationship between entities — users and products, words and meanings, cities and roads, neurons and synapses, documents and citations — is naturally a graph.

In AI and ML specifically, graphs appear everywhere: knowledge graphs power RAG systems, dependency graphs control MLOps pipelines, computation graphs are the foundation of PyTorch's autograd engine, social graphs drive recommendation systems, and Graph Neural Networks (GNNs) are one of the fastest-growing research areas in deep learning.

In interviews, graph problems are considered the highest-signal questions. An engineer who solves a graph problem correctly and explains their reasoning clearly demonstrates systems thinking, pattern recognition, and algorithmic depth simultaneously.

This chapter gives you complete mastery: theory, implementation, patterns, and the AI/ML connections that make these concepts immediately relevant to your career.

### 32.1 Graph Representation

### What is a Graph?

A graph G = (V, E) consists of:

- V — a set of vertices (nodes)

- E — a set of edges (connections between nodes)

Types of Graphs:

Undirected:          Directed (Digraph):    Weighted:
  A — B               A → B                A —5— B
  |   |               ↑   ↓                |       |
  C — D               C ← D                3       2
                                            C —1— D

Cyclic:              Acyclic (DAG):         Connected vs Disconnected:
  A → B               A → B                A — B     C — D
  ↑   ↓               ↓   ↓                          (two components)
  D ← C               C   D

### Key Graph Terminology

"""
Vertex (Node):      A point in the graph
Edge:               A connection between two vertices
Degree:             Number of edges connected to a vertex
                    In-degree: edges coming IN (directed graphs)
                    Out-degree: edges going OUT (directed graphs)
Path:               A sequence of vertices connected by edges
Cycle:              A path that starts and ends at the same vertex
DAG:                Directed Acyclic Graph — no cycles, used in MLOps pipelines
Connected Graph:    Every vertex is reachable from every other vertex
Strongly Connected: In a directed graph, every vertex is reachable
                    from every other vertex following edge directions
Bipartite:          Vertices can be split into two groups where
                    edges only connect across groups (e.g. users-items)
Sparse Graph:       |E| << |V|²  — few edges relative to vertices
Dense Graph:        |E| ≈ |V|²   — many edges
"""

### Representation 1: Adjacency List

The most common representation in interview problems and real systems.

```py
from collections import defaultdict, deque
from typing import Dict, List, Set, Tuple, Optional
import heapq

class Graph:
    """
    Adjacency list graph representation.
    Supports both directed and undirected, weighted and unweighted.
    
    Space: O(V + E) — stores each edge once (directed) or twice (undirected)
    
    Best for: sparse graphs, BFS/DFS traversal, most interview problems
    """

    def __init__(self, directed: bool = False):
        self.directed  = directed
        self.adj       = defaultdict(list)   # vertex → [(neighbor, weight)]
        self.vertices  = set()

    def add_vertex(self, v):
        self.vertices.add(v)
        if v not in self.adj:
            self.adj[v] = []

    def add_edge(self, u, v, weight: float = 1):
        self.vertices.add(u)
        self.vertices.add(v)
        self.adj[u].append((v, weight))

        if not self.directed:
            self.adj[v].append((u, weight))    # undirected: add both ways

    def get_neighbors(self, v) -> list:
        return self.adj[v]

    def get_vertices(self) -> set:
        return self.vertices

    def __repr__(self) -> str:
        lines = [f"Graph (directed={self.directed}):"]
        for v in sorted(self.vertices):
            neighbors = [(n, w) for n, w in self.adj[v]]
            lines.append(f"  {v} → {neighbors}")
        return '\n'.join(lines)


# ── Build example graphs ─────────────────────────────────────────
# Undirected graph
g_undirected = Graph(directed=False)
for u, v, w in [(0,1,4), (0,2,1), (1,3,1), (2,3,5), (3,4,3)]:
    g_undirected.add_edge(u, v, w)

print(g_undirected)

# Directed graph (like a DAG for task dependencies)
g_directed = Graph(directed=True)
for u, v in [('data_ingest', 'preprocess'),
              ('preprocess', 'train'),
              ('preprocess', 'validate'),
              ('train', 'evaluate'),
              ('validate', 'evaluate'),
              ('evaluate', 'deploy')]:
    g_directed.add_edge(u, v)

print(g_directed)
```

### Representation 2: Adjacency Matrix

```py
class GraphMatrix:
    """
    Adjacency matrix representation.
    
    matrix[i][j] = weight of edge from i to j (0 if no edge)
    
    Space: O(V²) — stores all possible edges
    
    Best for: dense graphs, O(1) edge existence check,
              Floyd-Warshall algorithm
    """

    def __init__(self, n: int, directed: bool = False):
        self.n        = n
        self.directed = directed
        self.matrix   = [[0] * n for _ in range(n)]

    def add_edge(self, u: int, v: int, weight: float = 1):
        self.matrix[u][v] = weight
        if not self.directed:
            self.matrix[v][u] = weight

    def has_edge(self, u: int, v: int) -> bool:
        return self.matrix[u][v] != 0     # O(1)

    def get_neighbors(self, u: int) -> list:
        return [(v, self.matrix[u][v])
                for v in range(self.n)
                if self.matrix[u][v] != 0]

    def print_matrix(self):
        print("\nAdjacency Matrix:")
        print("  ", "  ".join(str(i) for i in range(self.n)))
        for i, row in enumerate(self.matrix):
            print(f"{i} ", "  ".join(str(v) for v in row))


gm = GraphMatrix(5, directed=False)
for u, v, w in [(0,1,4), (0,2,1), (1,3,1), (2,3,5), (3,4,3)]:
    gm.add_edge(u, v, w)

gm.print_matrix()
print(f"\nEdge (0,1) exists: {gm.has_edge(0, 1)}")
print(f"Edge (0,3) exists: {gm.has_edge(0, 3)}")
```

### Representation 3: Edge List

# Simplest representation — just a list of (u, v, weight) tuples
# Used in Kruskal's MST algorithm

edges = [
    (0, 1, 4),
    (0, 2, 1),
    (1, 3, 1),
    (2, 3, 5),
    (3, 4, 3)
]

# Sort by weight for Kruskal's
edges_sorted = sorted(edges, key=lambda e: e[2])
print("Edges sorted by weight:", edges_sorted)

### Representation Comparison

Adjacency List   Adjacency Matrix   Edge List
──────────────────────────────────────────────────────────────────
Space             O(V + E)         O(V²)              O(E)
Add Edge          O(1)             O(1)               O(1)
Remove Edge       O(E)             O(1)               O(E)
Check Edge (u,v)  O(degree(u))     O(1)               O(E)
Get Neighbors     O(degree(u))     O(V)               O(E)
Best For          Sparse graphs    Dense graphs       Kruskal's MST
                  BFS/DFS          Floyd-Warshall     Sorting edges

### 32.2 BFS and DFS

### BFS — Breadth-First Search

BFS explores a graph level by level, visiting all neighbors of the current node before moving deeper. It uses a queue.

```py
BFS traversal from node 0:
     0
    / \
   1   2
   |   |
   3   4
       |
       5

Queue:  [0]
Visit 0 → Queue: [1, 2]
Visit 1 → Queue: [2, 3]
Visit 2 → Queue: [3, 4]
Visit 3 → Queue: [4]
Visit 4 → Queue: [5]
Visit 5 → Queue: []

BFS order: 0, 1, 2, 3, 4, 5
Level 0: {0}
Level 1: {1, 2}
Level 2: {3, 4}
Level 3: {5}
 def bfs(graph: dict, start) -> List:
    """
    Breadth-First Search traversal.
    
    Time:  O(V + E) — visits every vertex and edge once
    Space: O(V)     — queue and visited set
    
    Use BFS when:
    - Finding shortest path in UNWEIGHTED graph
    - Level-order traversal
    - Finding all nodes within k hops
    - Checking if graph is bipartite
    """
    visited = set([start])
    queue   = deque([start])
    order   = []

    while queue:
        node = queue.popleft()
        order.append(node)

        for neighbor, _ in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return order


def bfs_with_levels(graph: dict, start) -> Dict[int, List]:
    """
    BFS that tracks the level (distance) of each node from start.
    Critical for shortest path in unweighted graphs.
    """
    levels   = {start: 0}
    queue    = deque([start])
    level_map = defaultdict(list)
    level_map[0].append(start)

    while queue:
        node  = queue.popleft()
        level = levels[node]

        for neighbor, _ in graph.get(node, []):
            if neighbor not in levels:
                levels[neighbor]   = level + 1
                level_map[level + 1].append(neighbor)
                queue.append(neighbor)

    return dict(level_map), levels


def bfs_shortest_path(graph: dict, start, end) -> List:
    """
    Find the shortest path (fewest edges) between start and end.
    Only works correctly for unweighted graphs.
    For weighted graphs, use Dijkstra's.
    
    Time:  O(V + E)
    Space: O(V)
    """
    if start == end:
        return [start]

    visited = set([start])
    queue   = deque([(start, [start])])   # (node, path_so_far)

    while queue:
        node, path = queue.popleft()

        for neighbor, _ in graph.get(node, []):
            if neighbor == end:
                return path + [neighbor]

            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, path + [neighbor]))

    return []    # No path exists


# ── Test BFS ─────────────────────────────────────────────────────
graph = defaultdict(list)
edges = [(0,1), (0,2), (1,3), (2,4), (3,5), (4,5)]
for u, v in edges:
    graph[u].append((v, 1))
    graph[v].append((u, 1))

print("BFS order from 0:", bfs(graph, 0))

level_map, distances = bfs_with_levels(graph, 0)
print("\nLevels from node 0:")
for level, nodes in sorted(level_map.items()):
    print(f"  Level {level}: {nodes}")

print("\nShortest path 0→5:", bfs_shortest_path(graph, 0, 5))
```

### DFS — Depth-First Search

DFS explores as deep as possible along one branch before backtracking. It uses a stack (or recursion).

```py
DFS traversal from node 0 (recursive):
     0
    / \
   1   2
   |   |
   3   4

Visit 0 → go deep on 1
Visit 1 → go deep on 3
Visit 3 → backtrack
Backtrack to 1 → backtrack
Visit 2 → go deep on 4
Visit 4 → backtrack

DFS order: 0, 1, 3, 2, 4
 def dfs_recursive(graph: dict, start,
                   visited: Set = None) -> List:
    """
    Recursive DFS traversal.
    
    Time:  O(V + E)
    Space: O(V) — call stack depth = longest path in graph
    
    WARNING: Python has a recursion limit (~1000 by default)
    For large graphs, use iterative DFS.
    
    Use DFS when:
    - Detecting cycles
    - Topological sorting
    - Finding connected components
    - Path existence (not shortest path)
    - Solving maze/puzzle problems
    """
    if visited is None:
        visited = set()

    visited.add(start)
    order = [start]

    for neighbor, _ in graph.get(start, []):
        if neighbor not in visited:
            order.extend(dfs_recursive(graph, neighbor, visited))

    return order


def dfs_iterative(graph: dict, start) -> List:
    """
    Iterative DFS using an explicit stack.
    Avoids Python's recursion limit.
    Preferred for large graphs in production code.
    
    Note: iterative DFS visits neighbors in reverse order
    compared to recursive DFS because a stack is LIFO.
    """
    visited = set()
    stack   = [start]
    order   = []

    while stack:
        node = stack.pop()

        if node in visited:
            continue

        visited.add(node)
        order.append(node)

        # Push neighbors in reverse so leftmost is processed first
        for neighbor, _ in reversed(graph.get(node, [])):
            if neighbor not in visited:
                stack.append(neighbor)

    return order


def dfs_with_timestamps(graph: dict, start) -> Dict:
    """
    DFS with discovery and finish timestamps.
    Used in:
    - Cycle detection (back edge detection)
    - Strongly connected components (Tarjan's, Kosaraju's)
    - Topological sort ordering
    
    Node colors:
    WHITE (0): not visited
    GRAY  (1): currently in DFS call stack (being processed)
    BLACK (2): fully processed
    """
    color     = defaultdict(int)    # 0=WHITE, 1=GRAY, 2=BLACK
    discovery = {}
    finish    = {}
    timer     = [0]

    def dfs_visit(u):
        color[u]     = 1            # GRAY — currently visiting
        timer[0]    += 1
        discovery[u] = timer[0]

        for v, _ in graph.get(u, []):
            if color[v] == 0:       # WHITE — not yet visited
                dfs_visit(v)
            elif color[v] == 1:     # GRAY — back edge = CYCLE!
                print(f"  ⚠️  Back edge {u}→{v}: CYCLE DETECTED")

        color[u]   = 2              # BLACK — fully processed
        timer[0]  += 1
        finish[u]  = timer[0]

    for vertex in graph:
        if color[vertex] == 0:
            dfs_visit(vertex)

    return discovery, finish


# ── Test DFS ─────────────────────────────────────────────────────
print("DFS recursive:", dfs_recursive(graph, 0))
print("DFS iterative:", dfs_iterative(graph, 0))

# Directed graph for cycle detection
graph_cyclic = defaultdict(list)
for u, v in [(0,1), (1,2), (2,3), (3,1)]:  # cycle: 1→2→3→1
    graph_cyclic[u].append((v, 1))

print("\nCycle detection:")
dfs_with_timestamps(graph_cyclic, 0)


def has_cycle_undirected(graph: dict, n: int) -> bool:
    """
    Detect cycle in undirected graph using DFS.
    Track parent to avoid false positives on undirected edges.
    
    Time:  O(V + E)
    Space: O(V)
    """
    visited = set()

    def dfs(node, parent):
        visited.add(node)
        for neighbor, _ in graph.get(node, []):
            if neighbor not in visited:
                if dfs(neighbor, node):
                    return True
            elif neighbor != parent:
                # Found a visited node that is NOT our parent
                # This means we found a back edge = cycle
                return True
        return False

    # Check all components (graph may be disconnected)
    for v in range(n):
        if v not in visited:
            if dfs(v, -1):
                return True
    return False


def has_cycle_directed(graph: dict, vertices: list) -> bool:
    """
    Detect cycle in directed graph using DFS with 3-color marking.
    
    Time:  O(V + E)
    Space: O(V)
    """
    WHITE, GRAY, BLACK = 0, 1, 2
    color = {v: WHITE for v in vertices}

    def dfs(u):
        color[u] = GRAY
        for v, _ in graph.get(u, []):
            if color[v] == GRAY:    # Back edge = cycle
                return True
            if color[v] == WHITE:
                if dfs(v):
                    return True
        color[u] = BLACK
        return False

    return any(dfs(v) for v in vertices if color[v] == WHITE)
```

### BFS vs DFS — When to Use Which

BFS                         DFS
────────────────────────────────────────────────────────────────────
Data Structure      Queue (FIFO)                Stack (LIFO) / Recursion
Traversal Order     Level by level              Branch by branch
Shortest Path       ✓ (unweighted graphs)       ✗ (not guaranteed)
Memory Usage        O(V) — can be large         O(V) — call stack depth
Cycle Detection     ✓                           ✓ (easier with timestamps)
Topological Sort    ✓ (Kahn's algorithm)        ✓ (finish time ordering)
Connected Comps     ✓                           ✓
Bipartite Check     ✓ (natural level coloring)  ✓
Maze Solving        ✓ (shortest path)           ✓ (any path, backtrack)

AI/ML Use Cases:
BFS: Layer-by-layer neural net forward pass visualization,
     finding nodes within k hops in knowledge graphs,
     BFS-based tree search in RL (MCTS level)

DFS: Dependency resolution in MLOps DAGs,
     cycle detection in computation graphs,
     traversing knowledge graph for RAG context gathering

### 32.3 Topological Sort

Topological sort orders the vertices of a DAG such that for every directed edge u→v, u comes before v in the ordering. It is impossible if the graph has a cycle.

MLOps Pipeline DAG:
data_ingest → preprocess → train → evaluate → deploy
                 ↓                    ↑
              validate ───────────────┘

Valid topological orderings:
[data_ingest, preprocess, train, validate, evaluate, deploy]
[data_ingest, preprocess, validate, train, evaluate, deploy]

### Method 1: Kahn's Algorithm (BFS-based)

```py
def topological_sort_kahn(graph: dict, vertices: list) -> List:
    """
    Kahn's Algorithm for topological sort.
    
    Intuition:
    - Repeatedly find vertices with in-degree 0 (no dependencies)
    - Remove them from the graph (decrement neighbors' in-degrees)
    - Add them to the result
    
    If result contains all vertices → valid topological order
    If not → graph has a cycle (some vertices always had in-degree > 0)
    
    Time:  O(V + E)
    Space: O(V)
    
    This is exactly how build systems (Make, Gradle) and
    MLOps orchestrators (Airflow, Prefect) schedule tasks.
    """
    # Compute in-degrees
    in_degree = {v: 0 for v in vertices}
    for v in vertices:
        for neighbor, _ in graph.get(v, []):
            in_degree[neighbor] = in_degree.get(neighbor, 0) + 1

    # Start with all vertices having in-degree 0
    queue  = deque([v for v in vertices if in_degree[v] == 0])
    result = []

    print("Kahn's Algorithm trace:")
    print(f"Initial in-degrees: {dict(in_degree)}")
    print(f"Starting queue: {list(queue)}\n")

    while queue:
        node = queue.popleft()
        result.append(node)
        print(f"Process: {node} → result so far: {result}")

        for neighbor, _ in graph.get(node, []):
            in_degree[neighbor] -= 1
            print(f"  Decrement in_degree[{neighbor}] → {in_degree[neighbor]}")
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
                print(f"  Add {neighbor} to queue")

    if len(result) != len(vertices):
        print("\n⚠️  CYCLE DETECTED — topological sort impossible")
        return []

    return result


# ── MLOps pipeline example ────────────────────────────────────────
pipeline = defaultdict(list)
tasks    = ['ingest', 'preprocess', 'validate', 'train',
            'evaluate', 'deploy']

for u, v in [('ingest',     'preprocess'),
              ('preprocess', 'train'),
              ('preprocess', 'validate'),
              ('train',      'evaluate'),
              ('validate',   'evaluate'),
              ('evaluate',   'deploy')]:
    pipeline[u].append((v, 1))

order = topological_sort_kahn(pipeline, tasks)
print(f"\nExecution order: {order}")
```

### Method 2: DFS-based Topological Sort

```py
def topological_sort_dfs(graph: dict, vertices: list) -> List:
    """
    DFS-based topological sort.
    
    Intuition:
    - Run DFS, adding each node to the result AFTER
      all its descendants are processed (post-order)
    - Reverse the result
    
    Why it works:
    - A node is added to result only after all its
      successors are already in the result
    - Reversing gives the correct order
    
    Time:  O(V + E)
    Space: O(V)
    """
    visited = set()
    result  = []
    has_cycle = [False]

    def dfs(node, in_stack):
        if has_cycle[0]:
            return
        if node in in_stack:
            has_cycle[0] = True
            return
        if node in visited:
            return

        in_stack.add(node)

        for neighbor, _ in graph.get(node, []):
            dfs(neighbor, in_stack)

        in_stack.discard(node)
        visited.add(node)
        result.append(node)     # Add AFTER processing all neighbors

    for v in vertices:
        if v not in visited:
            dfs(v, set())

    if has_cycle[0]:
        return []

    return result[::-1]     # Reverse for correct order


order_dfs = topological_sort_dfs(pipeline, tasks)
print(f"DFS topological order: {order_dfs}")


def find_all_topological_orders(graph: dict, vertices: list) -> List[List]:
    """
    Find ALL valid topological orderings.
    Used in scheduling problems where multiple valid sequences exist.
    Warning: exponential in worst case — use only for small graphs.
    
    Time:  O(V! * (V + E)) — factorial due to all permutations
    """
    in_degree = {v: 0 for v in vertices}
    for v in vertices:
        for n, _ in graph.get(v, []):
            in_degree[n] = in_degree.get(n, 0) + 1

    all_orders = []

    def backtrack(current_order, in_deg):
        if len(current_order) == len(vertices):
            all_orders.append(current_order[:])
            return

        for v in vertices:
            if in_deg[v] == 0 and v not in current_order:
                current_order.append(v)
                # Temporarily reduce in-degrees
                for n, _ in graph.get(v, []):
                    in_deg[n] -= 1

                backtrack(current_order, in_deg)

                # Restore
                current_order.pop()
                for n, _ in graph.get(v, []):
                    in_deg[n] += 1

    backtrack([], dict(in_degree))
    return all_orders


# Small example
small_graph = defaultdict(list)
for u, v in [('A','C'), ('B','C'), ('C','D')]:
    small_graph[u].append((v, 1))

all_orders = find_all_topological_orders(small_graph, ['A','B','C','D'])
print(f"\nAll valid topological orders:")
for order in all_orders:
    print(f"  {order}")
```

### 32.4 Shortest Path Algorithms

### Dijkstra's Algorithm — Single Source, Non-Negative Weights

```py
def dijkstra(graph: dict, start, vertices: list) -> Tuple[Dict, Dict]:
    """
    Dijkstra's shortest path algorithm.
    Finds shortest path from start to ALL other vertices.
    
    Strategy: greedy — always expand the unvisited vertex
              with the smallest known distance.
    
    Time:  O((V + E) log V) with a min-heap
    Space: O(V)
    
    REQUIREMENT: All edge weights must be NON-NEGATIVE.
    For negative weights → use Bellman-Ford.
    
    Real ML Applications:
    - Navigation in knowledge graphs
    - Nearest neighbor search (approximate)
    - Network routing in distributed ML training
    - Finding most semantically similar document paths
    
    The min-heap stores (distance, vertex) tuples.
    Python's heapq is a min-heap.
    """
    INF      = float('inf')
    dist     = {v: INF for v in vertices}
    prev     = {v: None for v in vertices}
    dist[start] = 0

    # Min-heap: (distance, vertex)
    heap = [(0, start)]

    visited = set()

    print(f"Dijkstra from '{start}':\n")
    print(f"{'Step':>5} {'Vertex':>10} {'Dist':>8}  {'Path Update'}")
    print("-" * 55)
    step = 0

    while heap:
        d, u = heapq.heappop(heap)

        if u in visited:
            continue    # Already processed with shorter path

        visited.add(u)
        step += 1
        print(f"{step:>5} {str(u):>10} {d:>8.1f}")

        for v, weight in graph.get(u, []):
            if v in visited:
                continue

            new_dist = dist[u] + weight

            if new_dist < dist[v]:
                dist[v] = new_dist
                prev[v] = u
                heapq.heappush(heap, (new_dist, v))
                print(f"{'':>5} {'':>10} {'':>8}  "
                      f"Update dist[{v}] = {new_dist:.1f} "
                      f"(via {u})")

    return dist, prev


def reconstruct_path(prev: dict, start, end) -> List:
    """Reconstruct shortest path from prev pointers"""
    path = []
    node = end

    while node is not None:
        path.append(node)
        node = prev[node]

    path.reverse()

    if path[0] != start:
        return []    # No path exists

    return path


# ── Test Dijkstra ─────────────────────────────────────────────────
weighted_graph = defaultdict(list)
for u, v, w in [(0,1,4), (0,2,1), (1,3,1), (2,1,2),
                 (2,3,5), (3,4,3), (1,4,10)]:
    weighted_graph[u].append((v, w))
    weighted_graph[v].append((u, w))

vertices = [0, 1, 2, 3, 4]
dist, prev = dijkstra(weighted_graph, 0, vertices)

print(f"\nShortest distances from 0:")
for v in vertices:
    path = reconstruct_path(prev, 0, v)
    print(f"  0 → {v}: distance={dist[v]}, path={path}")
```

### Bellman-Ford — Single Source, Handles Negative Weights

```py
def bellman_ford(edges: list, n: int, start: int) -> Tuple[List, bool]:
    """
    Bellman-Ford shortest path algorithm.
    
    Strategy: relax ALL edges V-1 times.
    After V-1 iterations, if distances still decrease,
    a negative-weight cycle exists.
    
    Time:  O(V * E) — much slower than Dijkstra
    Space: O(V)
    
    Use when:
    - Graph has negative weight edges
    - Need to detect negative cycles
    
    ML Applications:
    - Currency arbitrage detection (finance ML)
    - Reward shaping in Reinforcement Learning
    - Any graph with "benefit" edges (negative cost)
    
    edges: list of (u, v, weight) tuples
    n:     number of vertices
    """
    INF  = float('inf')
    dist = [INF] * n
    prev = [None] * n
    dist[start] = 0

    print(f"Bellman-Ford from vertex {start}:")
    print(f"Initial distances: {dist}\n")

    # Relax all edges V-1 times
    for iteration in range(n - 1):
        updated = False
        for u, v, w in edges:
            if dist[u] != INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                prev[v] = u
                updated = True

        if not updated:
            print(f"Converged early at iteration {iteration + 1}")
            break

        print(f"After iteration {iteration + 1}: {dist}")

    # Check for negative-weight cycles
    has_negative_cycle = False
    for u, v, w in edges:
        if dist[u] != INF and dist[u] + w < dist[v]:
            has_negative_cycle = True
            print(f"\n⚠️  Negative cycle detected involving edge {u}→{v}")
            break

    return dist, has_negative_cycle


# ── Test Bellman-Ford ─────────────────────────────────────────────
# Graph with negative edges (but no negative cycle)
edges_bf = [
    (0, 1,  4),
    (0, 2,  5),
    (1, 3, -3),
    (2, 1,  6),
    (2, 3,  8),
    (3, 4,  2),
]

dist_bf, has_cycle = bellman_ford(edges_bf, n=5, start=0)
print(f"\nFinal distances: {dist_bf}")
print(f"Negative cycle:  {has_cycle}")

# Graph WITH a negative cycle
edges_neg = [(0,1,1), (1,2,-1), (2,3,-1), (3,1,-1)]
print("\n--- Negative Cycle Detection ---")
dist_neg, has_neg = bellman_ford(edges_neg, n=4, start=0)
```

### Floyd-Warshall — All Pairs Shortest Paths

```py
def floyd_warshall(n: int, edges: list) -> Tuple[List[List], List[List]]:
    """
    Floyd-Warshall all-pairs shortest path algorithm.
    
    Finds the shortest path between EVERY pair of vertices.
    
    Strategy: dynamic programming.
    dist[i][j] = shortest path from i to j using
                 only vertices {0, 1, ..., k} as intermediaries.
    
    Recurrence:
    dist[i][j] = min(dist[i][j],
                     dist[i][k] + dist[k][j])
    
    Time:  O(V³) — three nested loops
    Space: O(V²) — V×V distance matrix
    
    Use when:
    - Need shortest paths between ALL pairs
    - Graph is dense (E ≈ V²)
    - V is small (< 500 typically)
    - Need to detect negative cycles (dist[i][i] < 0)
    
    ML Applications:
    - Pairwise similarity in knowledge graphs
    - Computing graph diameter
    - Transitive closure (reachability)
    - Graph-based clustering preprocessing
    """
    INF  = float('inf')
    dist = [[INF] * n for _ in range(n)]
    next_node = [[None] * n for _ in range(n)]

    # Initialize: distance from i to i is 0
    for i in range(n):
        dist[i][i] = 0

    # Initialize edges
    for u, v, w in edges:
        dist[u][v]      = w
        next_node[u][v] = v
        # Undirected: also set reverse
        dist[v][u]      = w
        next_node[v][u] = u

    # Core DP: try all intermediate vertices k
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j]      = dist[i][k] + dist[k][j]
                    next_node[i][j] = next_node[i][k]

    # Check for negative cycles: dist[i][i] < 0
    has_neg_cycle = any(dist[i][i] < 0 for i in range(n))

    return dist, next_node, has_neg_cycle


def fw_reconstruct_path(next_node: list, u: int, v: int) -> List:
    """Reconstruct path from Floyd-Warshall next_node matrix"""
    if next_node[u][v] is None:
        return []

    path = [u]
    while u != v:
        u = next_node[u][v]
        path.append(u)
    return path


# ── Test Floyd-Warshall ───────────────────────────────────────────
fw_edges = [(0,1,3), (0,3,7), (1,0,8), (1,2,2),
             (2,3,1), (3,0,2)]
n_fw     = 4

dist_fw, next_fw, neg_cycle = floyd_warshall(n_fw, fw_edges)

print("Floyd-Warshall Distance Matrix:")
print(f"{'':>5}", "  ".join(f"{j:>6}" for j in range(n_fw)))
for i in range(n_fw):
    row = "  ".join(
        f"{dist_fw[i][j]:>6.0f}" if dist_fw[i][j] != float('inf')
        else f"{'∞':>6}"
        for j in range(n_fw)
    )
    print(f"{i:>5}  {row}")

print("\nShortest paths:")
for i in range(n_fw):
    for j in range(n_fw):
        if i != j:
            path = fw_reconstruct_path(next_fw, i, j)
            d    = dist_fw[i][j]
            d_str = f"{d:.0f}" if d != float('inf') else "∞"
            print(f"  {i}→{j}: dist={d_str}, path={path}")
```

### Algorithm Comparison

Algorithm        Time          Space    Negative Weights   Negative Cycles
──────────────────────────────────────────────────────────────────────────
Dijkstra         O((V+E)logV)  O(V)     ✗ (breaks)         N/A
Bellman-Ford     O(VE)         O(V)     ✓                  Detects
Floyd-Warshall   O(V³)         O(V²)    ✓                  Detects
BFS              O(V+E)        O(V)     Unweighted only     N/A

Use Dijkstra:       Single source, non-negative weights, sparse graph
Use Bellman-Ford:   Single source, negative weights exist, detect neg cycles
Use Floyd-Warshall: All pairs, dense graph, small V
Use BFS:            Unweighted graph, shortest hop count

### 32.5 Minimum Spanning Tree

A Minimum Spanning Tree (MST) connects all vertices of a weighted undirected graph with the minimum total edge weight, using exactly V-1 edges and no cycles.

MST Applications:
- Network cable routing (minimize wire length)
- Cluster analysis (cut MST edges to form clusters)
- Approximation algorithms for NP-hard problems
- Feature clustering in ML (hierarchical clustering)

### Kruskal's Algorithm

```py
class UnionFind:
    """
    Union-Find (Disjoint Set Union) data structure.
    Used by Kruskal's MST and cycle detection.
    Covered in detail in Section 32.6.
    """
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank   = [0] * n
        self.size   = [1] * n

    def find(self, x: int) -> int:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]

    def union(self, x: int, y: int) -> bool:
        px, py = self.find(x), self.find(y)
        if px == py:
            return False    # Already in same set — adding edge would create cycle

        # Union by rank
        if self.rank[px] < self.rank[py]:
            px, py = py, px
        self.parent[py] = px
        self.size[px]  += self.size[py]
        if self.rank[px] == self.rank[py]:
            self.rank[px] += 1
        return True


def kruskal_mst(n: int, edges: list) -> Tuple[List, float]:
    """
    Kruskal's MST algorithm.
    
    Strategy: Greedy — sort edges by weight, add edge if it
              doesn't create a cycle (use Union-Find to check).
    
    Time:  O(E log E) — dominated by sorting
    Space: O(V) — Union-Find structure
    
    Best for: Sparse graphs where E << V²
    """
    # Sort edges by weight
    sorted_edges = sorted(edges, key=lambda e: e[2])
    uf           = UnionFind(n)
    mst_edges    = []
    total_weight = 0

    print(f"Kruskal's MST (n={n} vertices):")
    print(f"Sorted edges: {sorted_edges}\n")
    print(f"{'Edge':>12} {'Weight':>8} {'Action':>15}")
    print("-" * 40)

    for u, v, w in sorted_edges:
        if uf.union(u, v):
            mst_edges.append((u, v, w))
            total_weight += w
            print(f"({u},{v}):  {w:>8}   ✓ Added to MST")

            if len(mst_edges) == n - 1:
                break    # MST complete — exactly n-1 edges
        else:
            print(f"({u},{v}):  {w:>8}   ✗ Skipped (creates cycle)")

    return mst_edges, total_weight


# ── Test Kruskal ──────────────────────────────────────────────────
kruskal_edges = [
    (0, 1, 4), (0, 2, 3), (1, 2, 1),
    (1, 3, 2), (2, 3, 4), (3, 4, 2),
    (4, 5, 6), (3, 5, 5)
]

mst, total = kruskal_mst(6, kruskal_edges)
print(f"\nMST edges: {mst}")
print(f"Total MST weight: {total}")
```

### Prim's Algorithm

```py
def prim_mst(graph: dict, start: int, vertices: list) -> Tuple[List, float]:
    """
    Prim's MST algorithm.
    
    Strategy: Greedy — grow MST one vertex at a time.
    Always add the minimum weight edge that connects
    a vertex in the MST to a vertex outside it.
    
    Time:  O((V + E) log V) with a min-heap
    Space: O(V + E)
    
    Best for: Dense graphs where E ≈ V²
    
    Key difference from Dijkstra:
    - Dijkstra minimizes total path distance from source
    - Prim minimizes edge weight added to tree
    """
    in_mst   = set()
    key      = {v: float('inf') for v in vertices}
    parent   = {v: None for v in vertices}
    key[start] = 0

    # Min-heap: (key_value, vertex)
    heap = [(0, start)]
    mst_edges    = []
    total_weight = 0

    print(f"Prim's MST from vertex {start}:\n")

    while heap:
        k, u = heapq.heappop(heap)

        if u in in_mst:
            continue

        in_mst.add(u)

        if parent[u] is not None:
            mst_edges.append((parent[u], u, k))
            total_weight += k
            print(f"  Add edge ({parent[u]},{u}) weight={k}")

        for v, weight in graph.get(u, []):
            if v not in in_mst and weight < key[v]:
                key[v]    = weight
                parent[v] = u
                heapq.heappush(heap, (weight, v))

    return mst_edges, total_weight


# ── Test Prim ─────────────────────────────────────────────────────
prim_graph = defaultdict(list)
for u, v, w in kruskal_edges:
    prim_graph[u].append((v, w))
    prim_graph[v].append((u, w))

mst_prim, total_prim = prim_mst(prim_graph, 0, list(range(6)))
print(f"\nMST edges: {mst_prim}")
print(f"Total MST weight: {total_prim}")
print(f"\nKruskal == Prim: {total == total_prim}")
```

### 32.6 Union-Find (Disjoint Set Union)

Union-Find is one of the most elegant data structures in computer science. It maintains a collection of disjoint sets and supports two operations in near-O(1) time.

```py
Applications:
- Kruskal's MST (cycle detection)
- Connected components
- Network connectivity
- Image segmentation (connected pixel regions)
- Clustering algorithms
- Percolation problems
 class UnionFind:
    """
    Union-Find with Path Compression and Union by Rank.
    
    Two optimizations that together give near-O(1) operations:
    
    1. PATH COMPRESSION (in find):
       Make every node on the path point directly to root.
       Flattens the tree dramatically.
    
    2. UNION BY RANK (in union):
       Always attach smaller tree under larger tree's root.
       Keeps trees shallow.
    
    With both: O(α(n)) amortized where α is the inverse
    Ackermann function — essentially O(1) for all practical n.
    
    Time:  O(α(n)) ≈ O(1) per operation
    Space: O(n)
    """

    def __init__(self, n: int):
        self.parent     = list(range(n))   # parent[i] = i initially
        self.rank       = [0] * n          # tree height upper bound
        self.size       = [1] * n          # component size
        self.num_components = n

    def find(self, x: int) -> int:
        """
        Find root of x's component with PATH COMPRESSION.
        
        Without compression:  O(log n) amortized
        With compression:     O(α(n)) amortized
        
        Path compression: after finding root,
        make every visited node point directly to root.
        """
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # ← compression
        return self.parent[x]

    def union(self, x: int, y: int) -> bool:
        """
        Merge components of x and y using UNION BY RANK.
        Returns True if they were in different components.
        Returns False if already connected (would create cycle).
        """
        root_x = self.find(x)
        root_y = self.find(y)

        if root_x == root_y:
            return False    # Already same component

        # Attach smaller rank tree under larger rank tree
        if self.rank[root_x] < self.rank[root_y]:
            root_x, root_y = root_y, root_x

        self.parent[root_y]  = root_x
        self.size[root_x]   += self.size[root_y]

        if self.rank[root_x] == self.rank[root_y]:
            self.rank[root_x] += 1

        self.num_components -= 1
        return True

    def connected(self, x: int, y: int) -> bool:
        """Check if x and y are in the same component"""
        return self.find(x) == self.find(y)

    def component_size(self, x: int) -> int:
        """Return size of x's component"""
        return self.size[self.find(x)]

    def get_components(self, n: int) -> Dict[int, List]:
        """Return all connected components"""
        components = defaultdict(list)
        for i in range(n):
            components[self.find(i)].append(i)
        return dict(components)


# ── Union-Find step-by-step trace ────────────────────────────────
def union_find_demo():
    uf = UnionFind(8)
    operations = [(0,1), (1,2), (3,4), (4,5), (6,7), (2,3), (5,6)]

    print("Union-Find Demo (8 nodes: 0-7)")
    print(f"\nInitial: {uf.num_components} components\n")
    print(f"{'Operation':>15} {'Components':>12} {'Result'}")
    print("-" * 55)

    for u, v in operations:
        merged = uf.union(u, v)
        comps  = uf.get_components(8)
        comp_str = str(list(comps.values()))
        action   = "merged" if merged else "already connected"
        print(f"union({u},{v}):  {uf.num_components:>10}   {action}")

    print(f"\nFinal components: {list(uf.get_components(8).values())}")
    print(f"connected(0,5): {uf.connected(0, 5)}")
    print(f"connected(0,7): {uf.connected(0, 7)}")

union_find_demo()


def number_of_connected_components(n: int, edges: list) -> int:
    """
    Count connected components using Union-Find.
    
    LeetCode 323 — classic interview problem.
    
    Time:  O(E * α(n))
    Space: O(n)
    """
    uf = UnionFind(n)
    for u, v in edges:
        uf.union(u, v)
    return uf.num_components


print(number_of_connected_components(5, [[0,1],[1,2],[3,4]]))  # 2
print(number_of_connected_components(5, [[0,1],[1,2],[2,3],[3,4]]))  # 1


def accounts_merge(accounts: list) -> list:
    """
    LeetCode 721 — Accounts Merge.
    
    Given a list of accounts where each account has a name
    and list of emails, merge accounts that share emails.
    
    Strategy: Union-Find where each email is a node.
    Emails that appear in the same account are unioned.
    
    Time:  O(N * K * α(N)) where N=accounts, K=avg emails
    Space: O(N * K)
    """
    email_to_id   = {}
    email_to_name = {}
    uf_id         = 0
    parent        = {}
    rank_map      = {}

    def find_root(x):
        if parent[x] != x:
            parent[x] = find_root(parent[x])
        return parent[x]

    def union_emails(x, y):
        rx, ry = find_root(x), find_root(y)
        if rx == ry:
            return
        if rank_map.get(rx, 0) < rank_map.get(ry, 0):
            rx, ry = ry, rx
        parent[ry] = rx
        if rank_map.get(rx, 0) == rank_map.get(ry, 0):
            rank_map[rx] = rank_map.get(rx, 0) + 1

    for account in accounts:
        name   = account[0]
        emails = account[1:]
        first_email = emails[0]

        for email in emails:
            if email not in email_to_id:
                email_to_id[email]   = uf_id
                email_to_name[email] = name
                parent[uf_id]        = uf_id
                uf_id               += 1

            # Union all emails in this account
            union_emails(email_to_id[first_email],
                         email_to_id[email])

    # Group emails by their root
    components = defaultdict(list)
    for email, eid in email_to_id.items():
        root = find_root(eid)
        components[root].append(email)

    result = []
    for root, emails in components.items():
        name     = email_to_name[emails[0]]
        result.append([name] + sorted(emails))

    return result
```

### 32.7 Graph Applications in AI

### Knowledge Graphs and RAG

```py
class KnowledgeGraph:
    """
    A simple knowledge graph implementation.
    
    Knowledge graphs power:
    - RAG (Retrieval-Augmented Generation) systems
    - Entity linking in NLP
    - Recommendation engines
    - Drug discovery (molecular graphs)
    - Google's Knowledge Panel
    
    Nodes = entities (people, places, concepts)
    Edges = relationships (typed, directed)
    """

    def __init__(self):
        self.entities     = {}           # entity → attributes
        self.relations    = defaultdict(list)  # (entity, relation) → [entities]
        self.adj          = defaultdict(list)  # entity → [(neighbor, relation)]

    def add_entity(self, entity: str, attributes: dict = None):
        self.entities[entity] = attributes or {}

    def add_relation(self, subject: str, relation: str, obj: str):
        self.relations[(subject, relation)].append(obj)
        self.adj[subject].append((obj, relation))

    def query(self, subject: str, relation: str) -> List[str]:
        """Answer a simple triple query: (subject, relation, ?)"""
        return self.relations.get((subject, relation), [])

    def bfs_neighborhood(self, entity: str, hops: int = 2) -> Dict:
        """
        Retrieve k-hop neighborhood of an entity.
        Used in GraphRAG to gather context for LLM generation.
        """
        visited  = {entity: 0}
        queue    = deque([(entity, 0)])
        subgraph = defaultdict(list)

        while queue:
            node, depth = queue.popleft()

            if depth >= hops:
                continue

            for neighbor, relation in self.adj.get(node, []):
                subgraph[node].append((neighbor, relation))

                if neighbor not in visited:
                    visited[neighbor] = depth + 1
                    queue.append((neighbor, depth + 1))

        return dict(subgraph), visited

    def find_path(self, start: str, end: str) -> List:
        """Find relationship path between two entities"""
        if start == end:
            return [start]

        visited = {start}
        queue   = deque([(start, [start])])

        while queue:
            node, path = queue.popleft()
            for neighbor, relation in self.adj.get(node, []):
                if neighbor == end:
                    return path + [f"—[{relation}]→", neighbor]
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append((neighbor,
                                  path + [f"—[{relation}]→", neighbor]))
        return []


# ── Build a simple AI domain knowledge graph ─────────────────────
kg = KnowledgeGraph()

entities = [
    ("PyTorch",      {"type": "framework", "language": "Python"}),
    ("TensorFlow",   {"type": "framework", "language": "Python"}),
    ("Transformer",  {"type": "architecture"}),
    ("BERT",         {"type": "model", "params": "110M"}),
    ("GPT",          {"type": "model"}),
    ("Attention",    {"type": "mechanism"}),
    ("Google",       {"type": "company"}),
    ("OpenAI",       {"type": "company"}),
    ("NLP",          {"type": "field"}),
]

for entity, attrs in entities:
    kg.add_entity(entity, attrs)

relations = [
    ("BERT",        "built_on",     "Transformer"),
    ("GPT",         "built_on",     "Transformer"),
    ("Transformer", "uses",         "Attention"),
    ("BERT",        "created_by",   "Google"),
    ("GPT",         "created_by",   "OpenAI"),
    ("BERT",        "applied_to",   "NLP"),
    ("GPT",         "applied_to",   "NLP"),
    ("PyTorch",     "developed_by", "Meta"),
    ("TensorFlow",  "developed_by", "Google"),
    ("BERT",        "implemented_in", "PyTorch"),
    ("BERT",        "implemented_in", "TensorFlow"),
]

for s, r, o in relations:
    kg.add_relation(s, r, o)

# Query the knowledge graph
print("Knowledge Graph Queries:")
print(f"BERT built_on:        {kg.query('BERT', 'built_on')}")
print(f"GPT created_by:       {kg.query('GPT', 'created_by')}")
print(f"BERT implemented_in:  {kg.query('BERT', 'implemented_in')}")

# Find path
path = kg.find_path("PyTorch", "NLP")
print(f"\nPath PyTorch → NLP: {path}")

# 2-hop neighborhood for RAG context
subgraph, visited = kg.bfs_neighborhood("BERT", hops=2)
print(f"\n2-hop neighborhood of BERT:")
for node, neighbors in subgraph.items():
    print(f"  {node} → {neighbors}")
```

### ML Pipeline DAG (MLOps)

```py
class MLPipelineDAG:
    """
    Represents an ML pipeline as a DAG.
    Used in MLOps orchestration systems like Airflow, Prefect, ZenML.
    
    Features:
    - Validates no cycles exist
    - Determines execution order (topological sort)
    - Finds critical path (longest path = minimum total time)
    - Detects parallelizable steps
    """

    def __init__(self):
        self.tasks    = {}      # task_name → {duration, description}
        self.deps     = defaultdict(list)  # task → [dependent_tasks]
        self.graph    = defaultdict(list)  # task → [(next_task, weight)]

    def add_task(self, name: str, duration: int, description: str = ""):
        self.tasks[name] = {'duration': duration, 'description': description}

    def add_dependency(self, before: str, after: str):
        """before must complete before after can start"""
        self.deps[after].append(before)
        self.graph[before].append((after, self.tasks[after]['duration']))

    def validate(self) -> bool:
        """Check no cycles — topological sort"""
        order = topological_sort_kahn(self.graph,
                                       list(self.tasks.keys()))
        return len(order) == len(self.tasks)

    def get_execution_order(self) -> List[str]:
        return topological_sort_kahn(self.graph,
                                      list(self.tasks.keys()))

    def find_critical_path(self) -> Tuple[List[str], int]:
        """
        Find the critical path — the longest path through the DAG.
        This determines the minimum total pipeline execution time.
        Used in project management (CPM) and MLOps scheduling.
        """
        order  = self.get_execution_order()
        early  = {t: 0 for t in self.tasks}

        for task in order:
            dur = self.tasks[task]['duration']
            for dep in self.deps.get(task, []):
                early[task] = max(early[task],
                                   early[dep] + self.tasks[dep]['duration'])

        # Find task with latest early finish
        critical_end  = max(early[t] + self.tasks[t]['duration']
                             for t in self.tasks)

        # Backtrack to find critical path
        critical_path = []
        current       = max(self.tasks, key=lambda t:
                            early[t] + self.tasks[t]['duration'])

        while current:
            critical_path.append(current)
            predecessors = self.deps.get(current, [])
            if not predecessors:
                break
            current = max(predecessors,
                           key=lambda t: early[t] + self.tasks[t]['duration'])

        return list(reversed(critical_path)), critical_end

    def get_parallelizable_groups(self) -> List[List[str]]:
        """Tasks at the same topological level can run in parallel"""
        order   = self.get_execution_order()
        level   = {}
        for task in order:
            preds = self.deps.get(task, [])
            level[task] = max((level[p] + 1 for p in preds), default=0)

        groups = defaultdict(list)
        for task, lev in level.items():
            groups[lev].append(task)

        return [groups[l] for l in sorted(groups)]


# ── Build an ML pipeline ──────────────────────────────────────────
pipeline = MLPipelineDAG()

pipeline.add_task("ingest",      duration=5,  description="Load raw data")
pipeline.add_task("validate",    duration=3,  description="Validate schema")
pipeline.add_task("clean",       duration=8,  description="Clean data")
pipeline.add_task("feature_eng", duration=10, description="Feature engineering")
pipeline.add_task("split",       duration=2,  description="Train/val/test split")
pipeline.add_task("train",       duration=30, description="Model training")
pipeline.add_task("evaluate",    duration=5,  description="Model evaluation")
pipeline.add_task("register",    duration=2,  description="Register model")
pipeline.add_task("deploy",      duration=5,  description="Deploy to production")

pipeline.add_dependency("ingest",      "validate")
pipeline.add_dependency("validate",    "clean")
pipeline.add_dependency("clean",       "feature_eng")
pipeline.add_dependency("feature_eng", "split")
pipeline.add_dependency("split",       "train")
pipeline.add_dependency("train",       "evaluate")
pipeline.add_dependency("evaluate",    "register")
pipeline.add_dependency("register",    "deploy")

print("ML Pipeline Analysis:")
print(f"Valid (no cycles): {pipeline.validate()}")
print(f"\nExecution order:")
for i, task in enumerate(pipeline.get_execution_order(), 1):
    dur  = pipeline.tasks[task]['duration']
    desc = pipeline.tasks[task]['description']
    print(f"  {i:2d}. {task:<15} ({dur} min) — {desc}")

critical_path, min_time = pipeline.find_critical_path()
print(f"\nCritical path: {' → '.join(critical_path)}")
print(f"Minimum pipeline time: {min_time} minutes")

groups = pipeline.get_parallelizable_groups()
print(f"\nParallelization groups:")
for i, group in enumerate(groups):
    print(f"  Wave {i+1}: {group}")
```

### 32.8 Interview Problems

### Problem 1: Number of Islands

```py
def num_islands(grid: list) -> int:
    """
    LeetCode 200 — Number of Islands.
    Count connected components of '1's in a 2D grid.
    
    Strategy: DFS/BFS from each unvisited '1',
              mark all connected '1's as visited.
    
    Time:  O(m * n)
    Space: O(m * n) — recursion stack
    
    This is the MOST COMMON graph interview problem.
    Master this pattern — it applies to dozens of variants.
    """
    if not grid:
        return 0

    rows, cols = len(grid), len(grid[0])
    count      = 0

    def dfs(r, c):
        # Out of bounds or water or visited
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != '1':
            return

        grid[r][c] = '#'    # Mark visited (modify in-place)

        # Explore all 4 directions
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                dfs(r, c)
                count += 1

    return count


grid1 = [
    ['1','1','1','1','0'],
    ['1','1','0','1','0'],
    ['1','1','0','0','0'],
    ['0','0','0','0','0']
]
grid2 = [
    ['1','1','0','0','0'],
    ['1','1','0','0','0'],
    ['0','0','1','0','0'],
    ['0','0','0','1','1']
]

print(f"Islands in grid1: {num_islands(grid1)}")  # 1
print(f"Islands in grid2: {num_islands(grid2)}")  # 3
```

### Problem 2: Course Schedule (Cycle Detection)

```py
def can_finish(num_courses: int,
               prerequisites: list) -> bool:
    """
    LeetCode 207 — Course Schedule.
    Can you finish all courses given prerequisites?
    Equivalent to: does this directed graph have a cycle?
    
    Time:  O(V + E)
    Space: O(V + E)
    """
    graph     = defaultdict(list)
    for course, prereq in prerequisites:
        graph[prereq].append(course)

    WHITE, GRAY, BLACK = 0, 1, 2
    color = [WHITE] * num_courses

    def dfs(u: int) -> bool:
        color[u] = GRAY

        for v in graph[u]:
            if color[v] == GRAY:     # Back edge = cycle
                return False
            if color[v] == WHITE:
                if not dfs(v):
                    return False

        color[u] = BLACK
        return True

    return all(dfs(c) for c in range(num_courses)
               if color[c] == WHITE)


print(can_finish(2, [[1,0]]))            # True
print(can_finish(2, [[1,0],[0,1]]))      # False (cycle)
print(can_finish(4, [[1,0],[2,1],[3,2]]))  # True


def find_order(num_courses: int,
               prerequisites: list) -> List[int]:
    """
    LeetCode 210 — Course Schedule II.
    Return topological order of courses, or [] if impossible.
    """
    graph     = defaultdict(list)
    in_degree = [0] * num_courses

    for course, prereq in prerequisites:
        graph[prereq].append(course)
        in_degree[course] += 1

    queue  = deque([c for c in range(num_courses) if in_degree[c] == 0])
    result = []

    while queue:
        course = queue.popleft()
        result.append(course)

        for next_course in graph[course]:
            in_degree[next_course] -= 1
            if in_degree[next_course] == 0:
                queue.append(next_course)

    return result if len(result) == num_courses else []


print(find_order(4, [[1,0],[2,0],[3,1],[3,2]]))  # [0,1,2,3] or [0,2,1,3]
```

### Problem 3: Word Ladder (BFS Shortest Path)

```py
def word_ladder(begin_word: str, end_word: str,
                word_list: list) -> int:
    """
    LeetCode 127 — Word Ladder.
    Find shortest transformation sequence from begin to end,
    changing one letter at a time, each intermediate word must
    be in the word list.
    
    Strategy: BFS — each word is a node, edges connect words
              differing by exactly one character.
    
    Time:  O(M² * N) where M=word length, N=word list size
    Space: O(M² * N)
    
    This is a classic BFS shortest path problem in disguise.
    The key insight is modeling it as a graph problem.
    """
    word_set = set(word_list)

    if end_word not in word_set:
        return 0

    queue   = deque([(begin_word, 1)])    # (word, steps)
    visited = {begin_word}

    while queue:
        word, steps = queue.popleft()

        # Try changing each character
        for i in range(len(word)):
            for c in 'abcdefghijklmnopqrstuvwxyz':
                new_word = word[:i] + c + word[i+1:]

                if new_word == end_word:
                    return steps + 1

                if new_word in word_set and new_word not in visited:
                    visited.add(new_word)
                    queue.append((new_word, steps + 1))

    return 0    # No path found


print(word_ladder("hit", "cog",
      ["hot","dot","dog","lot","log","cog"]))  # 5
print(word_ladder("hit", "cog",
      ["hot","dot","dog","lot","log"]))         # 0
```

### Problem 4: Clone Graph

```py
class GraphNode:
    def __init__(self, val=0, neighbors=None):
        self.val       = val
        self.neighbors = neighbors if neighbors is not None else []


def clone_graph(node: 'GraphNode') -> 'GraphNode':
    """
    LeetCode 133 — Clone Graph.
    Deep copy an undirected graph.
    
    Strategy: DFS/BFS with a visited map that maps
    original nodes to their clones.
    
    Time:  O(V + E)
    Space: O(V) — visited map + recursion stack
    
    This tests understanding of graph traversal and
    the visited map pattern to avoid infinite loops.
    """
    if not node:
        return None

    visited = {}    # original node → cloned node

    def dfs(n: 'GraphNode') -> 'GraphNode':
        if n in visited:
            return visited[n]

        clone         = GraphNode(n.val)
        visited[n]    = clone

        for neighbor in n.neighbors:
            clone.neighbors.append(dfs(neighbor))

        return clone

    return dfs(node)
```

### Problem 5: Network Delay Time (Dijkstra)

```py
def network_delay_time(times: list, n: int, k: int) -> int:
    """
    LeetCode 743 — Network Delay Time.
    Find minimum time for signal to reach all nodes from k.
    
    Strategy: Dijkstra's from source k.
    Answer is max of all shortest distances.
    If any node unreachable, return -1.
    
    Time:  O((V + E) log V)
    Space: O(V + E)
    """
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))

    dist = {i: float('inf') for i in range(1, n + 1)}
    dist[k] = 0
    heap    = [(0, k)]

    while heap:
        d, u = heapq.heappop(heap)

        if d > dist[u]:
            continue

        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(heap, (dist[v], v))

    max_dist = max(dist.values())
    return max_dist if max_dist < float('inf') else -1


print(network_delay_time([[2,1,1],[2,3,1],[3,4,1]], n=4, k=2))  # 2
print(network_delay_time([[1,2,1]], n=2, k=1))                   # 1
print(network_delay_time([[1,2,1]], n=2, k=2))                   # -1
```

### Common Mistakes

Not handling disconnected graphs.

# WRONG — misses components not reachable from start
def dfs_wrong(graph, start):
    visited = set()
    dfs(graph, start, visited)
    # Only visits start's component!

# CORRECT — iterate over all vertices
def dfs_all_components(graph, vertices):
    visited = set()
    for v in vertices:
        if v not in visited:
            dfs(graph, v, visited)

Using DFS for shortest path in unweighted graphs.

# WRONG — DFS finds A path, not the SHORTEST path
def shortest_path_dfs_wrong(graph, start, end):
    # DFS explores depth-first, not shortest-first
    # Will find a valid path but not necessarily shortest
    ...

# CORRECT — BFS guarantees shortest path in unweighted graphs
def shortest_path_bfs(graph, start, end):
    queue = deque([(start, [start])])
    ...

Forgetting to mark a node visited BEFORE adding to queue in BFS.

# WRONG — can add the same node multiple times to queue
while queue:
    node = queue.popleft()
    visited.add(node)          # ← marked AFTER dequeue
    for neighbor in graph[node]:
        if neighbor not in visited:
            queue.append(neighbor)  # Same neighbor added multiple times!

# CORRECT — mark visited WHEN adding to queue
visited.add(start)
queue = deque([start])
while queue:
    node = queue.popleft()
    for neighbor in graph[node]:
        if neighbor not in visited:
            visited.add(neighbor)   # ← mark BEFORE enqueue
            queue.append(neighbor)

Using recursive DFS on large graphs — Python recursion limit.

```py
import sys
# Python default recursion limit is 1000
# For graphs with V > 500, use iterative DFS or:
sys.setrecursionlimit(10_000)   # Quick fix (dangerous)
# Better: always use iterative DFS for production code
```

### Interview Questions

### Beginner Level

What is the difference between a directed and undirected graph?

In an undirected graph, edges have no direction — if there is an edge between A and B, you can traverse it in both directions. In a directed graph (digraph), each edge has a direction — an edge A→B means you can go from A to B but not necessarily from B to A. Undirected graphs represent symmetric relationships (friendship, road connections). Directed graphs represent asymmetric ones (follows on Twitter, task dependencies, web page links).

When would you use BFS vs DFS?

BFS uses a queue, explores level by level, and guarantees the shortest path in unweighted graphs. Use BFS for shortest path problems, level-order traversal, finding nodes within k hops, and bipartite checking. DFS uses a stack or recursion, explores one branch fully before backtracking. Use DFS for cycle detection, topological sorting, connected component detection, and maze solving. BFS uses more memory in wide graphs (all nodes of a level), DFS uses more memory in deep graphs (recursion stack depth).

What is a DAG and why is it important in ML?

A DAG (Directed Acyclic Graph) is a directed graph with no cycles. It is fundamental in ML because: computation graphs in PyTorch and TensorFlow are DAGs (enabling automatic differentiation via backpropagation), MLOps pipelines (Airflow, Prefect, ZenML) model task dependencies as DAGs, neural network architectures like ResNet have skip connections making them DAGs not simple chains, and Bayesian networks representing probabilistic dependencies are DAGs.

### Intermediate Level

Explain Dijkstra's algorithm and why it fails with negative weights.

Dijkstra's is a greedy algorithm that maintains a min-heap of (distance, vertex) pairs. It always expands the vertex with the smallest known distance, relaxing its neighbors. It fails with negative weights because it assumes that once a vertex is finalized, its shortest distance cannot decrease. With negative weights, a longer path discovered later might actually be shorter due to a negative edge, violating this assumption. Use Bellman-Ford for graphs with negative edges — it relaxes all edges V-1 times, allowing distances to propagate across negative edges correctly.

How does Union-Find detect cycles and what optimizations make it nearly O(1)?

Union-Find detects cycles by checking if two vertices being connected by a new edge already belong to the same set (same root). If find(u) == find(v), adding edge (u,v) would create a cycle. Two optimizations give near-O(1): (1) Path Compression — in find(), make every node on the path point directly to the root, flattening the tree. (2) Union by Rank — always attach the shorter tree under the taller tree's root, keeping trees shallow. Together, these give O(α(n)) amortized time where α is the inverse Ackermann function, essentially constant for all practical inputs.

What is topological sort and when is it impossible?

Topological sort produces a linear ordering of vertices in a directed graph such that for every edge u→v, u appears before v in the ordering. It is only possible on DAGs — it is impossible when the graph contains a cycle, because cyclic dependencies have no valid ordering (which task runs first?). Detection: Kahn's algorithm identifies a cycle when the result does not contain all vertices (some vertices always had in-degree > 0). DFS detects a cycle when a back edge is found (reaching a GRAY node). Applications: build systems, task scheduling, MLOps pipeline orchestration, course prerequisite ordering.

### Advanced Level

How would you find strongly connected components in a directed graph?

Strongly Connected Components (SCCs) are maximal subsets where every vertex is reachable from every other vertex. Two major algorithms: Kosaraju's runs two DFS passes — first on the original graph recording finish times, then on the reversed graph in decreasing finish time order, each DFS in the second pass produces one SCC. Tarjan's algorithm finds SCCs in a single DFS using a stack and low-link values — it is more elegant and slightly more efficient in practice. Both are O(V+E). SCCs appear in compiler analysis (dead code elimination), social network analysis (tight communities), and web graph analysis (PageRank pre-processing).

Design a graph-based document retrieval system for a RAG pipeline.

Model documents as nodes, with edges representing semantic similarity above a threshold. Use the following design: (1) Build a vector index of all document embeddings. (2) For each query embedding, find top-k similar documents using FAISS (approximate nearest neighbor). (3) Build a local subgraph of these k documents plus their neighbors in the knowledge graph. (4) Run Personalized PageRank or BFS-bounded traversal to score nodes by relevance. (5) Return the top-scoring documents as context. This GraphRAG approach outperforms naive vector search because it captures multi-hop relationships — a document directly related to the query might mention a concept that leads to highly relevant documents not directly similar to the query embedding.

### Practical Exercises

Exercise 1: Implement pacific_atlantic_water_flow(heights) — a matrix problem where water flows to adjacent cells with equal or lower height. Find all cells that can flow to both the Pacific (top/left edges) and Atlantic (bottom/right edges) oceans. Use BFS/DFS from ocean edges inward.

Exercise 2: Write min_cost_to_connect_all_nodes(n, connections) — given n computers and a list of connections with costs, find the minimum cost to connect all computers. Return -1 if impossible. This is a direct MST application.

Exercise 3: Implement alien_dictionary(words) — given a sorted list of words in an alien language, derive the character ordering. Return the topological order of characters, or "" if a cycle exists.

Exercise 4: Write cheapest_flights_within_k_stops(n, flights, src, dst, k) — find the cheapest price from src to dst with at most k stops. This is a modified Dijkstra/Bellman-Ford problem where you track (cost, stops) instead of just cost.

Exercise 5: Implement a GraphRAG class that builds a knowledge graph from a list of text chunks, connects chunks with shared named entities as edges, and answers queries by doing BFS from the most relevant chunk to gather multi-hop context.

### Mini Project: ML Dependency Resolver

```py
# ml_dependency_resolver.py
# Resolves package dependencies and detects conflicts
# Similar to pip's dependency resolver — uses topological sort + Union-Find

from collections import defaultdict, deque
from typing import Dict, List, Tuple, Set, Optional


class Package:
    def __init__(self, name: str, version: str,
                 install_time: int = 1):
        self.name         = name
        self.version      = version
        self.install_time = install_time   # minutes to install

    def __repr__(self):
        return f"{self.name}=={self.version}"


class DependencyResolver:
    """
    Resolves ML package dependencies using graph algorithms.
    
    Features:
    1. Detects circular dependencies (cycle detection)
    2. Determines install order (topological sort)
    3. Finds minimum install time (critical path)
    4. Detects conflicting packages (Union-Find for groups)
    5. Identifies parallel installable packages
    """

    def __init__(self):
        self.packages  = {}                  # name → Package
        self.deps      = defaultdict(list)   # pkg → [dependency_pkgs]
        self.conflicts = defaultdict(set)    # pkg → {conflicting_pkgs}
        self.graph     = defaultdict(list)   # dependency graph
        self.rev_graph = defaultdict(list)   # reverse graph

    def add_package(self, name: str, version: str,
                    install_time: int = 1):
        pkg = Package(name, version, install_time)
        self.packages[name] = pkg
        return self

    def add_dependency(self, package: str, depends_on: str):
        """package requires depends_on to be installed first"""
        self.deps[package].append(depends_on)
        self.graph[depends_on].append(package)
        self.rev_graph[package].append(depends_on)
        return self

    def add_conflict(self, pkg_a: str, pkg_b: str):
        """pkg_a and pkg_b cannot be installed together"""
        self.conflicts[pkg_a].add(pkg_b)
        self.conflicts[pkg_b].add(pkg_a)
        return self

    def detect_cycles(self) -> Optional[List[str]]:
        """
        Detect circular dependency using DFS.
        Returns the cycle path if found, None if no cycle.
        """
        WHITE, GRAY, BLACK = 0, 1, 2
        color = {p: WHITE for p in self.packages}
        cycle = []

        def dfs(pkg: str, path: List[str]) -> bool:
            color[pkg] = GRAY
            path.append(pkg)

            for dep in self.deps.get(pkg, []):
                if dep not in color:
                    continue
                if color[dep] == GRAY:
                    # Found cycle — extract it
                    idx = path.index(dep)
                    cycle.extend(path[idx:] + [dep])
                    return True
                if color[dep] == WHITE:
                    if dfs(dep, path):
                        return True

            path.pop()
            color[pkg] = BLACK
            return False

        for pkg in self.packages:
            if color[pkg] == WHITE:
                if dfs(pkg, []):
                    return cycle

        return None

    def resolve_install_order(self) -> Tuple[List[str], bool]:
        """
        Topological sort to get install order.
        Returns (order, success) — success=False if cycle exists.
        """
        cycle = self.detect_cycles()
        if cycle:
            print(f"⚠️  Circular dependency detected: {' → '.join(cycle)}")
            return [], False

        # Kahn's algorithm
        in_degree = {p: 0 for p in self.packages}
        for pkg in self.packages:
            for dep in self.deps.get(pkg, []):
                if dep in in_degree:
                    in_degree[pkg] += 1

        queue  = deque([p for p, d in in_degree.items() if d == 0])
        result = []

        while queue:
            pkg = queue.popleft()
            result.append(pkg)

            for dependent in self.graph.get(pkg, []):
                if dependent in in_degree:
                    in_degree[dependent] -= 1
                    if in_degree[dependent] == 0:
                        queue.append(dependent)

        return result, True

    def find_critical_path(self) -> Tuple[List[str], int]:
        """Find the critical path (minimum total install time)"""
        order, success = self.resolve_install_order()
        if not success:
            return [], -1

        early_start = {p: 0 for p in self.packages}

        for pkg in order:
            for dep in self.rev_graph.get(pkg, []):
                if dep in self.packages:
                    dep_finish = (early_start[dep]
                                  + self.packages[dep].install_time)
                    early_start[pkg] = max(early_start[pkg], dep_finish)

        # Find minimum total time
        min_time = max(
            early_start[p] + self.packages[p].install_time
            for p in self.packages
        )

        # Trace critical path backwards
        end_pkg = max(
            self.packages,
            key=lambda p: early_start[p] + self.packages[p].install_time
        )

        critical = []
        current  = end_pkg
        while current:
            critical.append(current)
            predecessors = [
                dep for dep in self.rev_graph.get(current, [])
                if dep in self.packages
            ]
            if not predecessors:
                break
            current = max(
                predecessors,
                key=lambda p: early_start[p] + self.packages[p].install_time
            )

        return list(reversed(critical)), min_time

    def get_parallel_install_waves(self) -> List[List[str]]:
        """
        Group packages that can be installed in parallel.
        All packages in a wave have no dependencies on each other.
        """
        order, success = self.resolve_install_order()
        if not success:
            return []

        level = {}
        for pkg in order:
            deps = self.rev_graph.get(pkg, [])
            valid_deps = [d for d in deps if d in self.packages]
            level[pkg] = max(
                (level[d] + 1 for d in valid_deps),
                default=0
            )

        waves = defaultdict(list)
        for pkg, lev in level.items():
            waves[lev].append(pkg)

        return [waves[l] for l in sorted(waves)]

    def check_conflicts(self, packages_to_install: List[str]) -> List[Tuple]:
        """Check for conflicts in the selected packages"""
        pkg_set  = set(packages_to_install)
        found    = []

        for pkg in packages_to_install:
            for conflict in self.conflicts.get(pkg, []):
                if conflict in pkg_set:
                    pair = tuple(sorted([pkg, conflict]))
                    if pair not in found:
                        found.append(pair)
        return found

    def generate_install_report(self):
        """Generate full installation analysis report"""
        print("=" * 60)
        print("  ML PACKAGE DEPENDENCY RESOLUTION REPORT")
        print("=" * 60)

        print(f"\nPackages to install: {len(self.packages)}")
        for name, pkg in self.packages.items():
            print(f"  {pkg}  ({pkg.install_time} min)")

        # Cycle check
        cycle = self.detect_cycles()
        if cycle:
            print(f"\n❌ CIRCULAR DEPENDENCY: {' → '.join(cycle)}")
            return

        print(f"\n✓ No circular dependencies detected")

        # Install order
        order, _ = self.resolve_install_order()
        print(f"\nInstall order:")
        for i, pkg in enumerate(order, 1):
            deps = self.rev_graph.get(pkg, [])
            dep_str = f"(requires: {', '.join(deps)})" if deps else "(no deps)"
            print(f"  {i:2d}. {self.packages[pkg]}  {dep_str}")

        # Critical path
        critical, min_time = self.find_critical_path()
        print(f"\nCritical path ({min_time} min total):")
        print(f"  {' → '.join(critical)}")

        # Parallel waves
        waves = self.get_parallel_install_waves()
        print(f"\nParallel installation waves:")
        for i, wave in enumerate(waves, 1):
            total = sum(self.packages[p].install_time for p in wave)
            print(f"  Wave {i} ({total} min max): {wave}")

        # Conflicts
        all_pkgs   = list(self.packages.keys())
        conflicts  = self.check_conflicts(all_pkgs)
        if conflicts:
            print(f"\n⚠️  Conflicts detected:")
            for a, b in conflicts:
                print(f"  {a} ↔ {b}")
        else:
            print(f"\n✓ No package conflicts")

        print("\n" + "=" * 60)


# ── Build ML environment dependency graph ─────────────────────────
resolver = DependencyResolver()

# Add packages with install times (minutes)
packages = [
    ("numpy",          "1.26.0",  2),
    ("scipy",          "1.11.0",  3),
    ("pandas",         "2.1.0",   2),
    ("scikit-learn",   "1.3.0",   4),
    ("matplotlib",     "3.8.0",   2),
    ("torch",          "2.1.0",   8),
    ("torchvision",    "0.16.0",  3),
    ("transformers",   "4.35.0",  5),
    ("tokenizers",     "0.14.0",  2),
    ("langchain",      "0.1.0",   3),
    ("chromadb",       "0.4.0",   2),
    ("openai",         "1.3.0",   1),
    ("fastapi",        "0.104.0", 1),
    ("uvicorn",        "0.24.0",  1),
]

for name, version, install_time in packages:
    resolver.add_package(name, version, install_time)

# Add dependencies
dependencies = [
    ("scipy",        "numpy"),
    ("pandas",       "numpy"),
    ("scikit-learn", "numpy"),
    ("scikit-learn", "scipy"),
    ("matplotlib",   "numpy"),
    ("torchvision",  "torch"),
    ("torchvision",  "numpy"),
    ("transformers", "torch"),
    ("transformers", "tokenizers"),
    ("langchain",    "openai"),
    ("langchain",    "chromadb"),
    ("chromadb",     "numpy"),
    ("fastapi",      "uvicorn"),
    ("langchain",    "fastapi"),
]

for pkg, dep in dependencies:
    resolver.add_dependency(pkg, dep)

# Generate report
resolver.generate_install_report()

# Test cycle detection
print("\n--- Testing Cycle Detection ---")
resolver_cyclic = DependencyResolver()
for name in ["A", "B", "C"]:
    resolver_cyclic.add_package(name, "1.0.0", 1)

resolver_cyclic.add_dependency("A", "B")
resolver_cyclic.add_dependency("B", "C")
resolver_cyclic.add_dependency("C", "A")   # Creates cycle

cycle = resolver_cyclic.detect_cycles()
print(f"Cycle detected: {cycle}")
```

### Chapter Summary

- Graphs model relationships between entities — vertices connected by directed or undirected, weighted or unweighted edges

- Adjacency lists are O(V+E) space and best for sparse graphs and traversal. Adjacency matrices are O(V²) and best for dense graphs and O(1) edge queries

- BFS uses a queue, explores level by level, and guarantees shortest path in unweighted graphs. DFS uses a stack/recursion, explores deeply first, and is natural for cycle detection and topological sort

- Topological sort orders a DAG's vertices so every edge goes left-to-right. Kahn's algorithm uses BFS with in-degree tracking. DFS-based sort uses post-order reversal. Both are O(V+E)

- Dijkstra's finds single-source shortest paths in O((V+E)logV) but requires non-negative weights. Bellman-Ford handles negative weights in O(VE). Floyd-Warshall finds all-pairs shortest paths in O(V³)

- MST algorithms minimize the total edge weight to connect all vertices. Kruskal's sorts edges and uses Union-Find. Prim's grows the tree greedily with a min-heap. Both are O(E log V)

- Union-Find maintains disjoint sets with near-O(1) operations using path compression and union by rank. Critical for Kruskal's, connected components, and cycle detection

- In AI/ML: knowledge graphs power RAG systems, computation graphs enable autograd, MLOps pipelines are DAGs, GNNs operate on graph-structured data

- The most important patterns: number of islands (DFS/BFS on grid), cycle detection (3-color DFS), shortest path (Dijkstra/BFS), topological sort (Kahn's/DFS)

### Cheat Sheet

```py
# ── Graph Setup ───────────────────────────────────────────────────
from collections import defaultdict, deque
import heapq

graph = defaultdict(list)   # adjacency list: {node: [(neighbor, weight)]}
graph[u].append((v, w))     # add edge u→v with weight w

# ── BFS ──────────────────────────────────────────────────────────
visited = {start}; queue = deque([start])
while queue:
    node = queue.popleft()
    for neighbor, _ in graph[node]:
        if neighbor not in visited:
            visited.add(neighbor)
            queue.append(neighbor)

# ── DFS ──────────────────────────────────────────────────────────
visited = set()
def dfs(node):
    visited.add(node)
    for neighbor, _ in graph[node]:
        if neighbor not in visited:
            dfs(neighbor)

# ── Topological Sort (Kahn's) ─────────────────────────────────────
in_degree = {v: 0 for v in vertices}
for v in vertices:
    for n, _ in graph[v]: in_degree[n] += 1
queue = deque([v for v in vertices if in_degree[v] == 0])
result = []
while queue:
    v = queue.popleft(); result.append(v)
    for n, _ in graph[v]:
        in_degree[n] -= 1
        if in_degree[n] == 0: queue.append(n)
# Has cycle if len(result) != len(vertices)

# ── Dijkstra ─────────────────────────────────────────────────────
dist = {v: float('inf') for v in vertices}; dist[start] = 0
heap = [(0, start)]
while heap:
    d, u = heapq.heappop(heap)
    if d > dist[u]: continue
    for v, w in graph[u]:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
            heapq.heappush(heap, (dist[v], v))

# ── Union-Find ────────────────────────────────────────────────────
parent = list(range(n)); rank = [0] * n
def find(x):
    if parent[x] != x: parent[x] = find(parent[x])
    return parent[x]
def union(x, y):
    px, py = find(x), find(y)
    if px == py: return False
    if rank[px] < rank[py]: px, py = py, px
    parent[py] = px
    if rank[px] == rank[py]: rank[px] += 1
    return True

# ── Cycle Detection (Directed) ────────────────────────────────────
WHITE, GRAY, BLACK = 0, 1, 2; color = defaultdict(int)
def has_cycle(u):
    color[u] = GRAY
    for v, _ in graph[u]:
        if color[v] == GRAY: return True  # back edge
        if color[v] == WHITE and has_cycle(v): return True
    color[u] = BLACK; return False

# ── Number of Islands (Grid DFS) ─────────────────────────────────
def dfs(grid, r, c):
    if r<0 or r>=len(grid) or c<0 or c>=len(grid[0]): return
    if grid[r][c] != '1': return
    grid[r][c] = '#'
    for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]: dfs(grid,r+dr,c+dc)
```

### Revision Notes

- Graph = V (vertices) + E (edges). Sparse: E << V². Dense: E ≈ V²

- Adjacency list: O(V+E) space, good for traversal. Matrix: O(V²), good for edge queries

- BFS = queue + level-by-level = shortest path (unweighted). DFS = stack/recursion + depth-first = cycle/topo

- Mark visited BEFORE enqueuing in BFS (not after dequeuing) to avoid duplicates

- Topological sort only exists for DAGs. Kahn's detects cycles when result size < vertex count

- Dijkstra: greedy, min-heap, non-negative weights only. Bellman-Ford: DP, handles negatives, detects neg cycles. Floyd-Warshall: O(V³), all-pairs

- MST = spanning tree with minimum total weight, exactly V-1 edges. Kruskal (sort edges, UF) = sparse. Prim (grow tree, heap) = dense

- Union-Find: find() with path compression, union() with rank. Together give O(α(n)) ≈ O(1)

- Cycle in undirected graph: back edge to non-parent. Cycle in directed: back edge to GRAY node

- Islands = connected components on grid. Use DFS, mark visited in-place with '#'

### Further Reading

- NeetCode Graph Playlist: https://neetcode.io — best visual explanations of graph problems

- CP-Algorithms: https://cp-algorithms.com — rigorous algorithm proofs and implementations

- Stanford CS161: Graph algorithms lecture notes (available free online)

- Graph Neural Networks: https://distill.pub/2021/gnn-intro/ — beautiful interactive introduction

- GraphRAG Paper: Microsoft Research — using graphs to enhance LLM retrieval

### Assignment

Build a Social Network Analyzer for an AI research community:

Given researchers as nodes and collaboration edges (co-authored papers), implement:

- find_research_communities(graph) — find connected components (research clusters) using Union-Find

- recommend_collaborators(graph, researcher, k) — recommend top-k researchers using BFS 2-hop neighborhood (friends-of-friends not yet connected)

- find_influence_path(graph, src, dst) — shortest collaboration path between two researchers

- compute_centrality(graph) — for each researcher, compute betweenness centrality approximation (how often they appear on shortest paths between others) — use BFS from each node

- detect_gatekeepers(graph) — find articulation points (researchers whose removal disconnects the network) using DFS with low-link values

- Generate a full network analysis report

Test with a synthetic network of 50 researchers and 150 collaboration edges.

CHECKPOINT: Current Position: Part 5 → Chapter 32 Complete Next: Part 5 → Chapter 33: Recursion and Dynamic Programming

Type "Continue" to proceed to Chapter 33.

