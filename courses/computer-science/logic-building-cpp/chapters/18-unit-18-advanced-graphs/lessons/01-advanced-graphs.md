---
lesson_id: LOGIC-BUILDING-CPP-CH18-L01
title: "Advanced Graph Algorithms"
chapter_id: LOGIC-BUILDING-CPP-CH18
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "ADVANCED"
estimated_minutes: 60
order: 1
tags: "dijkstra, bellman-ford, mst, topological sort"
original_slug: "advanced-graphs"
---

**Summary.** Shortest paths and minimum spanning trees.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Implement Dijkstra’s Algorithm to find the shortest path in weighted graphs.
- Understand the intuition behind Bellman-Ford and Floyd-Warshall, and when to use them over Dijkstra.
- Define a Minimum Spanning Tree (MST) and implement both Kruskal’s and Prim’s algorithms.
- Master the Disjoint Set Union (DSU) / Union-Find data structure to efficiently track dynamic connectivity.
- Analyze the trade-offs between different shortest-path and MST algorithms based on graph density and edge weights.
- Solve complex routing, networking, and clustering problems.

---

# Unit 18: Advanced Graph Algorithms

Welcome to the heavyweights of computer science.

In Unit 17, we learned how to traverse graphs and find paths when all roads are equal (unweighted). But the real world isn't equal. Some roads are 10 miles long; others are 1,000 miles long. Some network cables have high latency; others are instant.

In this unit, we introduce Weights. We will learn how to find the absolute shortest path across a continent, how to connect a global network of servers with the minimum amount of cable, and how to dynamically track which nodes are connected as the network changes. These are the algorithms that run the internet.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Implement Dijkstra’s Algorithm to find the shortest path in weighted graphs.
- Understand the intuition behind Bellman-Ford and Floyd-Warshall, and when to use them over Dijkstra.
- Define a Minimum Spanning Tree (MST) and implement both Kruskal’s and Prim’s algorithms.
- Master the Disjoint Set Union (DSU) / Union-Find data structure to efficiently track dynamic connectivity.
- Analyze the trade-offs between different shortest-path and MST algorithms based on graph density and edge weights.
- Solve complex routing, networking, and clustering problems.

## 2. Why This Matters

If you get a "Hard" level graph question at Amazon, Uber, or Google, it is almost certainly from this unit.
- Uber/Google Maps uses variations of Dijkstra and A* to calculate your ETA.
- Network Engineers use MST algorithms to design telecom and fiber-optic networks with minimal cable costs.
- Distributed Systems (like AWS or Kafka) use Union-Find to detect network partitions and manage cluster connectivity.

Mastering this unit proves you can handle complex state, optimization, and real-world system constraints. It is the bridge between academic computer science and production-level engineering.

## 3. Concept Explanation

### Part 1: Shortest Path Algorithms
- Dijkstra’s Algorithm: A greedy approach. We maintain a "frontier" of reachable nodes using a Min-Heap. We always expand the node that is currently closest to the start.
- Rule: Fails if there are negative edge weights. (Because the greedy assumption that "a shorter path so far means a shorter total path" breaks down).
- Bellman-Ford Algorithm: A dynamic programming approach. We relax all edges $V-1$ times.
- Superpower: Can handle negative weights and can detect negative weight cycles. It is slower ($O(V \times E)$) but more robust.
- Floyd-Warshall Algorithm: Computes the shortest path between all pairs of nodes.
- Use case: When you need a matrix of distances between every single city, not just from one source. Time: $O(V^3)$.

### Part 2: Minimum Spanning Tree (MST)

An MST connects all vertices in a graph together with the minimum possible total edge weight, without forming any cycles.
- Kruskal’s Algorithm (Edge-Centric): Sort all edges by weight. Iterate through them, adding the edge to the tree unless it forms a cycle. (Uses Union-Find to detect cycles).
- Prim’s Algorithm (Node-Centric): Start at an arbitrary node. Always add the cheapest edge that connects a node already in the tree to a node outside the tree. (Uses a Min-Heap).

### Part 3: Disjoint Set Union (Union-Find)

A data structure that tracks a set of elements partitioned into disjoint (non-overlapping) subsets. It supports two operations near-instantly:
- Find: Which subset does element $X$ belong to?
- Union: Merge the subset containing $X$ with the subset containing $Y$.

Optimization: We use Path Compression (flattening the tree during find) and Union by Rank (attaching the shorter tree to the taller one) to make operations effectively $O(1)$.

## 4. Mental Model
- Dijkstra = Exploring with a Flashlight: You are in a dark city. You have a map of distances. You always walk to the closest unvisited intersection. Once you reach an intersection, you "lock in" its shortest distance and shine your flashlight on its neighbors.
- MST = Paving Roads: You are the mayor. You have 10 cities and a list of possible roads with construction costs. You want to ensure a car can drive from any city to any other city, but you want to spend the absolute minimum amount of money. You don't need every road; you just need enough to connect them all without loops.
- Union-Find = Holding Hands: Imagine 100 people in a field. Some are holding hands, forming groups.
- Find: "Who is the leader of your group?" (You trace the holding hands up the chain to the person at the very top).
- Union: "Group A, go hold hands with Group B." (The leader of A holds hands with the leader of B).

## 5. Visual Intuition

### Dijkstra’s Algorithm

```cpp
Graph: (0) --1-- (1) --2-- (2)
        |                   |
        +--------4----------+

Start at 0. Distances: [0, INF, INF]
1. Pop 0 (dist 0). Neighbors: 1 (dist 1), 2 (dist 4).
   Update distances: [0, 1, 4]. Push 1 and 2 to Min-Heap.
2. Pop 1 (dist 1). Neighbors: 0 (dist 1+1=2 > 0, ignore), 2 (dist 1+2=3).
   3 < 4, so update dist[2] = 3. Push 2 to Min-Heap.
3. Pop 2 (dist 3). No better paths.
Final shortest distances from 0: [0, 1, 3].
```

### Kruskal’s with Union-Find

```cpp
Edges sorted by weight: (0-1, wt 1), (1-2, wt 2), (0-2, wt 4)

1. Edge (0-1, wt 1): Find(0) != Find(1). Union(0, 1). Add to MST.
2. Edge (1-2, wt 2): Find(1) != Find(2). Union(1, 2). Add to MST.
3. Edge (0-2, wt 4): Find(0) == Find(2). CYCLE DETECTED! Skip edge.
```

## 6. C++ Implementation

Let's implement the two most critical algorithms: Dijkstra and Union-Find (used in Kruskal's).

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <algorithm>
#include <numeric>

using namespace std;

// ==========================================
// 1. DIJKSTRA'S ALGORITHM (Shortest Path)
// ==========================================
// Graph is represented as an Adjacency List: adj[u] = {v, weight}
vector<int> dijkstra(int n, const vector<vector<pair<int, int>>>& adj, int src) {
    vector<int> dist(n, INT_MAX);
    // Min-Heap: stores {distance, node}
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> minHeap;

    dist[src] = 0;
    minHeap.push({0, src});

    while (!minHeap.empty()) {
        auto [d, u] = minHeap.top();
        minHeap.pop();

        // Optimization: If we already found a shorter path to 'u', skip
        if (d > dist[u]) continue;

        for (auto& [neighbor, weight] : adj[u]) {
            if (dist[u] + weight < dist[neighbor]) {
                dist[neighbor] = dist[u] + weight;
                minHeap.push({dist[neighbor], neighbor});
            }
        }
    }
    return dist;
}

// ==========================================
// 2. DISJOINT SET UNION (Union-Find)
// ==========================================
class DSU {
    vector<int> parent;
    vector<int> rank;

public:
    DSU(int n) {
        parent.resize(n);
        rank.resize(n, 0);
        iota(parent.begin(), parent.end(), 0); // parent[i] = i
    }

    // Find with Path Compression
    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]); // Flattens the tree
        }
        return parent[x];
    }

    // Union by Rank
    bool unite(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);

        if (rootX == rootY) return false; // Already in the same set (Cycle!)

        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
        return true;
    }
};

// ==========================================
// 3. KRUSKAL'S ALGORITHM (Minimum Spanning Tree)
// ==========================================
int kruskalMST(int n, vector<vector<int>>& edges) {
    // edges format: {u, v, weight}

    // 1. Sort edges by weight
    sort(edges.begin(), edges.end(), [](const vector<int>& a, const vector<int>& b) {
        return a[2] < b[2];
    });

    DSU dsu(n);
    int mstWeight = 0;
    int edgesUsed = 0;

    // 2. Iterate through sorted edges
    for (const auto& edge : edges) {
        int u = edge[0], v = edge[1], weight = edge[2];

        // 3. If they are in different components, unite them and add weight
        if (dsu.unite(u, v)) {
            mstWeight += weight;
            edgesUsed++;
            if (edgesUsed == n - 1) break; // MST is complete
        }
    }
    return mstWeight;
}
```

## 7. Dry Run: Dijkstra's Algorithm

Let's trace Dijkstra on a graph with 3 nodes: 0-1 (wt 4), 0-2 (wt 1), 2-1 (wt 2). Source = 0.

Step

Min-Heap {dist, node}

Popped {d, u}

dist Array

Action / Relaxation

Init

```cpp
{0, 0}
```

-

```cpp
[0, INF, INF]
```

Push source.

1

```cpp
{0, 0}
{0, 0}
[0, INF, INF]
```

Neighbors of 0: 1 (wt 4), 2 (wt 1). Update dist. Push {4, 1}, {1, 2}.

2

{1, 2}, {4, 1}

```cpp
{1, 2}
[0, INF, 1]
```

Neighbors of 2: 0 (1+1=2 > 0, ignore), 1 (1+2=3). 3 < INF. Update dist[1] = 3. Push {3, 1}.

3

{3, 1}, {4, 1}

```cpp
{3, 1}
[0, 3, 1]
```

Neighbors of 1: 0 (3+4=7 > 0), 2 (3+2=5 > 1). No updates.

4

```cpp
{4, 1}
{4, 1}
[0, 3, 1]
```

d (4) > dist[1] (3). Skip! (Stale entry in heap).

End

Empty

-

```cpp
[0, 3, 1]
```

Done. Shortest paths from 0: to 1 is 3, to 2 is 1.

Notice Step 4: The heap still had {4, 1} from the first step, but we found a shorter path {3, 1} later. The if (d > dist[u]) continue; check elegantly ignores the stale data!

## 8. Complexity Analysis

Algorithm

Time Complexity

Space Complexity

Best Used For

Dijkstra (Min-Heap)

$O((V + E) \log V)$

$O(V)$

Single-source shortest path, non-negative weights.

Bellman-Ford

$O(V \times E)$

$O(V)$

Single-source, graphs with negative weights.

Floyd-Warshall

$O(V^3)$

$O(V^2)$

All-pairs shortest path (dense graphs).

Kruskal's MST

$O(E \log E)$

$O(V + E)$

Sparse graphs (few edges).

Prim's MST

$O((V + E) \log V)$

$O(V)$

Dense graphs (many edges).

DSU (Union-Find)

$O(\alpha(N)) \approx O(1)$

$O(V)$

Dynamic connectivity, Kruskal's cycle detection.

(Note: $\alpha(N)$ is the Inverse Ackermann function, which grows so slowly it is effectively constant time).

## 9. Edge Cases
- Negative Weight Cycles: If a graph has a cycle where the sum of weights is negative, the "shortest path" is undefined (you can loop forever to get $-\infty$). Dijkstra will fail silently or loop infinitely. Bellman-Ford will detect it.
- Disconnected Graphs: If you run Dijkstra from node 0, and node 5 is on a disconnected island, dist[5] will remain INT_MAX. Always check for this in your return logic.
- Self-Loops in MST: An edge from 0 to 0 with weight -5. Kruskal's will see Find(0) == Find(0) and safely ignore it.
- Multiple Edges between Same Nodes: Dijkstra and Kruskal's handle this naturally. The algorithm will simply pick the edge with the minimum weight and ignore the rest.

## 10. Common Mistakes
- Using Dijkstra with Negative Weights:
- Mistake: Applying Dijkstra to a graph with negative edges.
- Why it fails: Dijkstra "locks in" a node's distance once it's popped from the Min-Heap. A negative edge later on could provide a shorter path, but Dijkstra won't re-evaluate it.
- Forgetting the "Stale Entry" Check in Dijkstra:
- Mistake: Not checking if (d > dist[u]) continue;.
- Why it fails: The Min-Heap can contain multiple entries for the same node with outdated, larger distances. Processing them wastes time and can cause TLE.
- Not using Path Compression in DSU:
- Mistake: Writing a basic find() without parent[x] = find(parent[x]).
- Why it fails: The tree can degenerate into a linked list, making find() take $O(N)$ time instead of $O(1)$, causing Kruskal's to TLE.
- Confusing MST with Shortest Path:
- An MST minimizes the total weight of all edges to connect the graph. It does not guarantee the shortest path between any two specific nodes.

## 11. Pattern Recognition
- "Find the shortest path / minimum cost from A to B in a weighted graph" $\rightarrow$ Dijkstra.
- "Graph has negative weights" $\rightarrow$ Bellman-Ford.
- "Find shortest paths between ALL pairs of nodes" $\rightarrow$ Floyd-Warshall.
- "Connect all nodes with minimum total cost / minimum cable" $\rightarrow$ MST (Kruskal's or Prim's).
- "Are these two nodes connected? / Merge two groups / Count connected components dynamically" $\rightarrow$ Union-Find (DSU).
- "Find the minimum cost to connect N points in a 2D plane" $\rightarrow$ Calculate all pairwise distances (complete graph) $\rightarrow$ Prim's or Kruskal's.

## 12. Practice Problems

Beginner
- Network Delay Time: Given a directed weighted graph and a starting node, find the time it takes for a signal to reach all nodes. (Dijkstra).
- Redundant Connection: Given a graph that is a tree plus one extra edge, find the edge that creates a cycle. (Union-Find).

Easy 3. Min Cost to Connect All Points: Given an array of 2D points, find the minimum cost to connect all of them (cost is Manhattan distance). (MST). 4. Find if Path Exists in Graph: Given a graph and a source/destination, check if a path exists. (Union-Find or DFS/BFS).

Medium 5. Path With Minimum Effort: Find a path from top-left to bottom-right in a 2D grid that minimizes the maximum absolute difference in heights between adjacent cells. (Modified Dijkstra / Min-Heap). 6. Cheapest Flights Within K Stops: Find the cheapest flight from source to destination with at most $K$ stops. (Bellman-Ford / Modified Dijkstra). 7. Swim in Rising Water: Find the minimum time to swim from top-left to bottom-right as water level rises. (Dijkstra / Min-Heap).

Hard 8. Accounts Merge: Given a list of accounts (name + emails), merge accounts that share common emails. (Union-Find on emails). 9. Minimum Cost to Reach City With Discounts: Find the shortest path where you can use up to $K$ discounts to halve the cost of an edge. (State-space Dijkstra).

Challenge 10. Critical Connections in a Network: Find all bridges in a graph (edges that disconnect the graph if removed). (Requires Tarjan's Algorithm / Advanced DFS).

## 13. Interview Questions
- Comparison: "Why does Dijkstra's algorithm fail with negative edge weights? How does Bellman-Ford solve this, and what is the trade-off?"
- Internals: "Explain how Path Compression and Union by Rank work in Disjoint Set Union. Why is the time complexity considered $O(1)$ amortized?"
- Design: "If you are building a GPS navigation system, would you use Dijkstra or A* search? Why?" (Answer: A, because it uses a heuristic to guide the search towards the destination, drastically reducing the search space).*
- MST: "What is the difference between Prim's and Kruskal's algorithm? In what scenario would you strictly choose one over the other?" (Answer: Kruskal's is better for sparse graphs (few edges) because sorting edges is fast. Prim's is better for dense graphs (many edges) because it focuses on nodes).

## 14. Real-World Applications
- GPS & Navigation (Dijkstra/A):* Google Maps uses Dijkstra (and its optimized variant, A*) to find the fastest route. The "weights" are not just distance, but a combination of distance, speed limit, and real-time traffic.
- Telecom & Utilities (MST): When laying fiber optic cables or power lines across a country, companies use Kruskal's or Prim's to ensure every city is connected while minimizing the millions of dollars spent on physical cable.
- Network Routing (Bellman-Ford): The internet uses routing protocols like BGP (Border Gateway Protocol), which is based on Bellman-Ford, because internet paths can have complex "costs" and policies that act like negative weights or constraints.
- Image Segmentation (MST): In computer vision, pixels are nodes, and edges represent color similarity. An MST can be used to group similar pixels together to identify objects in an image.
- Percolation & Clustering (Union-Find): Used in physics to simulate fluid flowing through porous material, and in machine learning for hierarchical clustering of data points.

## 15. Unit Summary
- Dijkstra’s finds the single-source shortest path in $O((V+E) \log V)$ using a Min-Heap. It fails with negative weights.
- Bellman-Ford handles negative weights and detects negative cycles in $O(V \times E)$.
- Floyd-Warshall finds all-pairs shortest paths in $O(V^3)$.
- Minimum Spanning Tree (MST) connects all nodes with minimum total edge weight without cycles.
- Kruskal’s sorts edges and uses Union-Find (DSU) to prevent cycles. Best for sparse graphs.
- Prim’s grows a single tree using a Min-Heap. Best for dense graphs.
- Union-Find (DSU) with Path Compression and Union by Rank provides near $O(1)$ time complexity for dynamic connectivity and cycle detection.

## 16. Memory Tricks
- Dijkstra vs Bellman-Ford: "Dijkstra is Dumb about Negatives. Bellman is Brave."
- Kruskal vs Prim: "Kruskal looks at Kables (Edges). Prim looks at Points (Nodes)."
- DSU Optimizations: "Compress the path, Rank the roots."
- MST vs Shortest Path: "MST connects the whole kingdom cheaply. Shortest Path finds the fastest road between two castles."

## 17. YouTube Lesson Mapping

Playlist Title: Advanced Graph Algorithms: Dijkstra, MST & Union-Find
- Video 1: "Dijkstra’s Algorithm: The GPS Engine Explained Visually"
- Video 2: "Why Dijkstra Fails with Negative Weights (And How Bellman-Ford Fixes It)"
- Video 3: "Union-Find (DSU): The Magic Data Structure for Kruskal’s & Connectivity"
- Coding Session: "Live Coding: Dijkstra with Min-Heap & Kruskal’s with DSU"
- Problem Solving Session: "Solving 'Network Delay Time' & 'Min Cost to Connect Points'"
- Short-Form Ideas: "The Stale Entry trick in Dijkstra", "Path Compression in 60 seconds", "Prim vs Kruskal: Which is faster?".
- Homework: Implement the "Accounts Merge" problem using Union-Find and explain how you mapped emails to integer IDs.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-18-advanced-graphs/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-18-advanced-graphs/dijkstra-shortest-path
- /learn/cpp-logic/unit-18-advanced-graphs/bellman-ford-and-floyd-warshall
- /learn/cpp-logic/unit-18-advanced-graphs/union-find-dsu
- /learn/cpp-logic/unit-18-advanced-graphs/kruskals-mst
- /learn/cpp-logic/unit-18-advanced-graphs/prims-mst
- Interactive Elements:
- "Dijkstra Visualizer": Draw a weighted graph and watch the algorithm "relax" edges, highlighting the Min-Heap state and the dist array at every step.
- "Kruskal's Edge Sorter": Watch edges light up from thinnest to thickest, and see the Union-Find trees merge in real-time to form the MST.
- Navigation:
- Previous: Unit 17 - Graphs & Network Thinking
- Next: Unit 19 - Greedy Algorithms & Optimization Thinking

End of Unit 18.

*You have conquered the heaviest algorithms in graph theory. You can route packets, lay fiber-optic cables, and track dynamic networks. But notice something about Kruskal's algorithm? It makes the locally optimal choice (picking the smallest edge) at every step to achieve the global optimum. This is the essence of a powerful problem-solving paradigm. To continue to UNIT 19 — Greedy Algorithms & Optimization Thinking, please reply with "Next".*

## Learning Objectives (recorded)

- Implement Dijkstra’s Algorithm to find the shortest path in weighted graphs.
- Understand the intuition behind Bellman-Ford and Floyd-Warshall, and when to use them over Dijkstra.
- Define a Minimum Spanning Tree (MST) and implement both Kruskal’s and Prim’s algorithms.
- Master the Disjoint Set Union (DSU) / Union-Find data structure to efficiently track dynamic connectivity.
- Analyze the trade-offs between different shortest-path and MST algorithms based on graph density and edge weights.
- Solve complex routing, networking, and clustering problems.

## Key Takeaways (recorded)

- Dijkstra’s finds the single-source shortest path in $O((V+E) \log V)$ using a Min-Heap. It fails with negative weights.
- Bellman-Ford handles negative weights and detects negative cycles in $O(V \times E)$.
- Floyd-Warshall finds all-pairs shortest paths in $O(V^3)$.
- Minimum Spanning Tree (MST) connects all nodes with minimum total edge weight without cycles.
- Kruskal’s sorts edges and uses Union-Find (DSU) to prevent cycles. Best for sparse graphs.
- Prim’s grows a single tree using a Min-Heap. Best for dense graphs.
- Union-Find (DSU) with Path Compression and Union by Rank provides near $O(1)$ time complexity for dynamic connectivity and cycle detection.

