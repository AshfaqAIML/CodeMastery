---
lesson_id: LOGIC-BUILDING-CPP-CH17-L01
title: "Graph Representation & Traversal"
chapter_id: LOGIC-BUILDING-CPP-CH17
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "ADVANCED"
estimated_minutes: 60
order: 1
tags: "graph, bfs, dfs, connected components"
original_slug: "graphs"
---

**Summary.** BFS, DFS, and connected components.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand graph terminology: Vertices, Edges, Directed/Undirected, Weighted/Unweighted, Degrees, and Paths.
- Represent graphs in C++ using Adjacency Matrices and Adjacency Lists.
- Implement Breadth-First Search (BFS) and Depth-First Search (DFS) from scratch.
- Solve Connected Components problems (e.g., finding the number of islands).
- Detect Cycles in both directed and undirected graphs.
- Understand the concept of Bipartite Graphs and Topological Sorting.
- Transition from tree-based recursion to graph-based recursion (using a visited array to prevent infinite loops).

---

# Unit 17: Graphs & Network Thinking

Welcome to the data structure that models the real world.

Up until now, our data has been strictly hierarchical (Trees) or linear (Arrays/Lists). But the real world isn't a hierarchy, and it isn't a straight line. It’s a web. Cities are connected by roads. People are connected by friendships. Web pages are connected by hyperlinks.

To model these complex, interconnected relationships, we need Graphs. This unit will fundamentally change how you view data. You will learn to traverse networks, find the shortest paths, and detect infinite loops. If you master graphs, you have mastered the core of modern software engineering.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Understand graph terminology: Vertices, Edges, Directed/Undirected, Weighted/Unweighted, Degrees, and Paths.
- Represent graphs in C++ using Adjacency Matrices and Adjacency Lists.
- Implement Breadth-First Search (BFS) and Depth-First Search (DFS) from scratch.
- Solve Connected Components problems (e.g., finding the number of islands).
- Detect Cycles in both directed and undirected graphs.
- Understand the concept of Bipartite Graphs and Topological Sorting.
- Transition from tree-based recursion to graph-based recursion (using a visited array to prevent infinite loops).

## 2. Why This Matters

Graphs are the ultimate interview filter. When a company like Uber, Swiggy, or Amazon wants to test if you can handle complex system logic, they give you a graph problem.
- Uber uses graphs to model city maps and find the shortest route.
- Swiggy uses graphs to model delivery zones and assign riders.
- Amazon uses graphs to model package routing through fulfillment centers.

In an interview, a tree is just a graph with a strict parent-child rule. If you understand graphs, you automatically understand trees. Furthermore, graph traversals (BFS/DFS) are the foundation for almost all advanced algorithms, including Dijkstra, A*, and network flow.

## 3. Concept Explanation

### Graph Terminology
- Vertex (Node): A data point (e.g., a city, a person, a server).
- Edge: A connection between two vertices (e.g., a road, a friendship, a network cable).
- Directed vs. Undirected:
- Undirected: Two-way streets. If A is connected to B, B is connected to A. (e.g., Facebook friendships).
- Directed: One-way streets. If A points to B, B does not necessarily point to A. (e.g., Instagram followers, web links).
- Weighted vs. Unweighted:
- Unweighted: All edges are equal.
- Weighted: Edges have a cost/distance (e.g., 5 miles, $10 toll).
- Degree: The number of edges connected to a node. (In directed graphs, we split this into In-Degree and Out-Degree).

### Graph Representation

How do we store a graph in C++?
- Adjacency Matrix: A 2D array (vector<vector<int>>) of size $V \times V$. matrix[i][j] = 1 means an edge exists.
- Pros: $O(1)$ edge lookup.
- Cons: Takes $O(V^2)$ space. Terrible for sparse graphs (graphs with few edges).
- Adjacency List: An array of lists (vector<vector<int>>). The index represents the node, and the list contains its neighbors.
- Pros: Takes $O(V + E)$ space. Highly efficient for real-world sparse graphs.
- Cons: $O(\text{degree})$ edge lookup.
- Rule of Thumb: Always use an Adjacency List in interviews unless the graph is guaranteed to be dense (like a complete graph).

### Traversals: BFS vs. DFS

Because graphs have cycles, we cannot just loop through them. We must traverse them carefully.
- Breadth-First Search (BFS): Explores level by level. Uses a Queue. Ideal for finding the shortest path in an unweighted graph.
- Depth-First Search (DFS): Explores as deep as possible down one path before backtracking. Uses a Stack (or recursion). Ideal for maze solving, puzzle solving, and topological sorting.

## 4. Mental Model
- The Graph = A City Map: Intersections are nodes. Roads are edges.
- BFS = A Flood Fill / Ripples in a Pond: Imagine dropping a stone in a pond. The water ripples outward evenly. It reaches all nodes at distance 1, then all nodes at distance 2, etc. This is why BFS guarantees the shortest path.
- DFS = Exploring a Maze: You walk down a path. You keep taking the first left turn available. When you hit a dead end, you backtrack to the last intersection and try the next path.
- The visited Array = Breadcrumbs: In a maze, if you don't leave breadcrumbs, you will walk in circles forever. In a graph, if you don't mark nodes as visited, your traversal will enter an infinite loop.

## 5. Visual Intuition

### Adjacency List Representation

```cpp
Graph:                 Adjacency List:
  (0)---(1)            Index 0: [1, 2]
   |   / |             Index 1: [0, 2, 3]
   |  /  |             Index 2: [0, 1, 3]
  (2)---(3)            Index 3: [1, 2]
```

### BFS vs. DFS Traversal Order

Starting from Node 0:
- BFS (Queue): 0 $\rightarrow$ 1, 2 $\rightarrow$ 3 (Expands outward like a wave).
- DFS (Stack/Recursion): 0 $\rightarrow$ 1 $\rightarrow$ 3 $\rightarrow$ 2 (Dives deep down the left side, then backtracks).

## 6. C++ Implementation

Let's build a Graph class and implement BFS, DFS, and Connected Components (Number of Islands).

```cpp
#include <iostream>
#include <vector>
#include <queue>

using namespace std;

class Graph {
private:
    int vertices;
    vector<vector<int>> adjList; // Adjacency List

public:
    Graph(int v) : vertices(v), adjList(v) {}

    // Add an undirected edge
    void addEdge(int u, int v) {
        adjList[u].push_back(v);
        adjList[v].push_back(u); // Remove this line for a directed graph
    }

    // --- BREADTH-FIRST SEARCH (BFS) ---
    // Finds shortest path in unweighted graph
    void bfs(int startNode) {
        vector<bool> visited(vertices, false); // THE BREADCRUMBS
        queue<int> q;

        visited[startNode] = true;
        q.push(startNode);

        cout << "BFS Traversal: ";
        while (!q.empty()) {
            int curr = q.front();
            q.pop();
            cout << curr << " ";

            for (int neighbor : adjList[curr]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true; // Mark visited BEFORE pushing
                    q.push(neighbor);
                }
            }
        }
        cout << "\n";
    }

    // --- DEPTH-FIRST SEARCH (DFS) ---
    void dfsHelper(int curr, vector<bool>& visited) {
        visited[curr] = true;
        cout << curr << " ";

        for (int neighbor : adjList[curr]) {
            if (!visited[neighbor]) {
                dfsHelper(neighbor, visited);
            }
        }
    }

    void dfs(int startNode) {
        vector<bool> visited(vertices, false);
        cout << "DFS Traversal: ";
        dfsHelper(startNode, visited);
        cout << "\n";
    }

    // --- CONNECTED COMPONENTS (Number of Islands) ---
    int countConnectedComponents() {
        vector<bool> visited(vertices, false);
        int components = 0;

        for (int i = 0; i < vertices; i++) {
            if (!visited[i]) {
                // Found a new unvisited island! Run DFS to mark the whole island.
                dfsHelper(i, visited); 
                components++;
            }
        }
        return components;
    }
};
```

## 7. Dry Run: BFS Shortest Path

Let's trace bfs(0) on a simple graph: 0-1, 0-2, 1-3, 2-3.

Step

Queue State

```cpp
curr
```

Neighbors of curr

Action Taken

visited array

Init

```cpp
[0]
```

-

-

Mark 0 visited

```cpp
[T, F, F, F]
```

1

```cpp
[]
0
1, 2
```

Push 1, 2. Mark visited.

```cpp
[T, T, T, F]
```

2

```cpp
[1, 2]
1
0, 3
```

0 is visited. Push 3. Mark visited.

```cpp
[T, T, T, T]
```

3

```cpp
[2, 3]
2
0, 3
```

Both visited. Do nothing.

```cpp
[T, T, T, T]
```

4

```cpp
[3]
3
1, 2
```

Both visited. Do nothing.

```cpp
[T, T, T, T]
```

5

```cpp
[]
```

-

-

Queue empty. End.

-

Notice how the visited array prevents us from processing node 3 twice (once from 1, once from 2). Without it, the queue would grow infinitely.

## 8. Complexity Analysis

Let $V$ be the number of Vertices (nodes) and $E$ be the number of Edges.
- Time Complexity (BFS & DFS): $O(V + E)$.
- Why? In the worst case, we visit every single node once ($V$). For every node, we iterate through its edges. Since each edge is shared by two nodes (in undirected), the total edge iterations sum up to $2E$. Therefore, $V + 2E \rightarrow O(V + E)$.
- Space Complexity: $O(V)$.
- Why? The visited array takes $O(V)$ space. The BFS Queue or DFS Recursion Stack will hold at most $V$ nodes at any given time.
- Adjacency List Space: $O(V + E)$. (Much better than the $O(V^2)$ Adjacency Matrix for sparse graphs).

## 9. Edge Cases
- Disconnected Graphs: A graph might have "islands" of nodes with no edges connecting them. If you start BFS/DFS from node 0, you will never reach node 5. Fix: Always use an outer loop (like in countConnectedComponents) to ensure you trigger a traversal from every unvisited node.
- Self-Loops: An edge from a node to itself (0-0). If you don't mark a node as visited before pushing it to the queue/stack, a self-loop will cause an infinite loop.
- Multiple Edges: Two nodes might be connected by more than one edge. The visited array handles this gracefully.
- Directed vs. Undirected Cycles: Detecting a cycle in an undirected graph just requires checking if you visit an already-visited node (that isn't your immediate parent). In a directed graph, you need a more complex approach (like maintaining a "recursion stack" array) because going back to a visited node doesn't always mean there's a cycle.

## 10. Common Mistakes
- Forgetting the visited Array:
- The Mistake: Writing a graph DFS exactly like a Tree DFS.
- The Result: The code enters an infinite loop, resulting in a Stack Overflow or Time Limit Exceeded (TLE). Trees don't need visited arrays because edges only point down. Graphs have cycles; they require visited arrays.
- Marking Visited Too Late in BFS:// MISTAKE:
int curr = q.front(); q.pop();
visited[curr] = true; // Too late! Neighbors might have already pushed 'curr' multiple times.

// FIX:
visited[startNode] = true;
q.push(startNode);
// Inside loop:
if (!visited[neighbor]) {
    visited[neighbor] = true; // Mark IMMEDIATELY upon discovery
    q.push(neighbor);
}
- Using Adjacency Matrix for Sparse Graphs: If $V = 100,000$ and $E = 100$, an adjacency matrix requires $10^{10}$ booleans (10 GB of RAM). You will get a Memory Limit Exceeded (MLE) error. Always use an Adjacency List.
- Confusing $V$ and $E$ in Complexity: Saying BFS is $O(V^2)$. It is $O(V + E)$.

## 11. Pattern Recognition

When you see a problem, map it to a graph pattern:
- "Find the shortest path / minimum steps in an unweighted grid" $\rightarrow$ BFS.
- "Explore all possible paths / solve a maze / check connectivity" $\rightarrow$ DFS.
- "Find the number of disconnected groups / islands / provinces" $\rightarrow$ BFS/DFS + Count outer loops.
- "Process nodes in dependency order (e.g., course prerequisites)" $\rightarrow$ Topological Sort (DFS with a stack, or Kahn's Algorithm using In-Degrees).
- "Check if a graph can be colored with 2 colors / divided into two independent groups" $\rightarrow$ Bipartite Graph Check (BFS/DFS coloring).
- "Find the shortest path in a WEIGHTED graph" $\rightarrow$ Dijkstra's Algorithm (Requires a Priority Queue / Min-Heap. We cover this in Unit 18).

## 12. Practice Problems

Beginner
- Number of Provinces: Given an adjacency matrix of cities, find the total number of connected components (provinces).
- Clone Graph: Given a reference to a node in a connected undirected graph, return a deep copy (clone) of the graph. (Use a Hash Map to map original nodes to cloned nodes).

Easy 3. Flood Fill: An image is represented as a 2D grid. Starting at a pixel, change the color of all connected pixels of the same color. (Classic DFS/BFS on a grid). 4. Rotting Oranges: In a grid, fresh oranges become rotten if adjacent to a rotten orange. Find the minimum time to rot all oranges. (Multi-source BFS).

Medium 5. Number of Islands: Given a 2D grid of '1's (land) and '0's (water), count the number of islands. (DFS/BFS + Connected Components). 6. Course Schedule: Given $N$ courses and prerequisite pairs, determine if you can finish all courses. (Detect cycle in a Directed Graph / Topological Sort). 7. Word Ladder: Transform a beginWord into an endWord by changing one letter at a time, such that each intermediate word exists in a dictionary. Find the shortest transformation sequence. (BFS).

Hard 8. Alien Dictionary: Given a sorted dictionary of an alien language, derive the order of characters. (Topological Sort / DFS). 9. Critical Connections in a Network: Find all "bridges" in an undirected graph (edges that, if removed, would disconnect the graph). (Requires Tarjan's Algorithm).

Challenge 10. Graph Valid Tree: Given $N$ nodes and a list of edges, determine if these edges form a valid tree. (Hint: A valid tree must be fully connected AND have exactly $N-1$ edges with NO cycles).

## 13. Interview Questions
- Conceptual: "What is the difference between BFS and DFS? If I want to find the shortest path between two nodes in an unweighted graph, which one do I use and why?"
- Representation: "When would you choose an Adjacency Matrix over an Adjacency List? What are the space complexity trade-offs?"
- Cycle Detection: "How do you detect a cycle in a Directed Graph using DFS? Why can't we just use the standard 'is it visited?' check like we do in undirected graphs?" (Answer: In directed graphs, you need to track nodes currently in the recursion stack, not just globally visited nodes, to distinguish between a cross-edge and a back-edge).
- Grids: "How do you represent a 2D grid as a graph? How do you find the neighbors of a cell at (r, c)?" (Answer: Use directional arrays dr[] = {-1, 1, 0, 0} and dc[] = {0, 0, -1, 1} to calculate neighbor coordinates).

## 14. Real-World Applications
- GPS Navigation (Google Maps): The map is a massive weighted directed graph. Intersections are nodes, roads are edges, and traffic/speed limits are weights. Finding the fastest route requires advanced graph algorithms (like A* or Dijkstra).
- Social Networks (Facebook/LinkedIn): "People you may know" is calculated by finding mutual friends. This is done by traversing the graph of connections and finding intersecting neighborhoods (Graph Triangles).
- Web Crawlers (Google Search): The internet is a directed graph where pages are nodes and hyperlinks are edges. A web crawler uses BFS to traverse the internet, indexing pages level by level.
- Package Routing (Amazon/Flipkart): Fulfillment centers and delivery hubs form a graph. When you order an item, the system uses graph algorithms to route the package through the cheapest and fastest network of hubs to your doorstep.

## 15. Unit Summary
- Graphs model complex, interconnected, non-linear relationships using Vertices (nodes) and Edges.
- Adjacency Lists (vector<vector<int>>) are the standard, most memory-efficient way to store graphs in C++.
- BFS uses a Queue, explores level-by-level, and finds the shortest path in unweighted graphs.
- DFS uses Recursion/Stack, explores as deep as possible, and is used for maze solving and topological sorting.
- The visited array is mandatory in graph traversals to prevent infinite loops caused by cycles.
- Time Complexity for traversals is $O(V + E)$, and space is $O(V)$.
- Grids (2D arrays) are just hidden graphs where cells are nodes and adjacent moves are edges.

## 16. Memory Tricks
- BFS vs DFS: "BFS uses a Queue to go Broad. DFS uses a Stack to go Deep."
- The Golden Rule of Graphs: "If it's a graph, you need a visited array. If it's a tree, you don't."
- Grid Neighbors: "Up, Down, Left, Right. dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1}."
- Complexity: "It's V plus E, not V times E. We visit every node, and traverse every edge once."

## 17. YouTube Lesson Mapping

Playlist Title: Graphs & Network Algorithms: The Real World Data Structure
- Video 1: "Graphs Explained: Matrices vs. Lists (Stop Using Matrices!)"
- Video 2: "BFS vs. DFS: The Flood Fill vs. The Maze Explorer"
- Video 3: "The visited Array: How to Prevent Infinite Loops in Graphs"
- Coding Session: "Live Coding: Number of Islands & Rotting Oranges (Multi-source BFS)"
- Problem Solving Session: "Course Schedule: Detecting Cycles and Topological Sorting"
- Short-Form Ideas: "Why BFS guarantees the shortest path", "The 2D Grid directional array trick", "Adjacency List vs Matrix in 60 seconds".
- Homework: Implement "Word Ladder" and explain why BFS is the only correct choice for this problem.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-17-graphs/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-17-graphs/terminology-and-representation
- /learn/cpp-logic/unit-17-graphs/bfs-and-shortest-paths
- /learn/cpp-logic/unit-17-graphs/dfs-and-maze-solving
- /learn/cpp-logic/unit-17-graphs/connected-components-islands
- /learn/cpp-logic/unit-17-graphs/cycle-detection-directed-undirected
- Interactive Elements:
- "Graph Builder & Traverser": Users draw nodes and edges on a canvas. They can click "Run BFS" or "Run DFS" and watch the algorithm highlight the traversal path step-by-step.
- "Grid to Graph Visualizer": Input a 2D grid (like the Islands problem), and watch the site automatically convert it into a graph network, showing the hidden edges between adjacent cells.
- Navigation:
- Previous: Unit 16 - Heaps & Priority Queues
- Next: Unit 18 - Advanced Graph Algorithms

End of Unit 17.

*You can now traverse any network, find connections, and avoid infinite loops. But what if the roads have distances? What if we need to find the absolute cheapest route across a continent? Basic BFS won't cut it anymore. We need algorithms that understand weights and optimization. To continue to UNIT 18 — Advanced Graph Algorithms, please reply with "Next".*

## Learning Objectives (recorded)

- Understand graph terminology: Vertices, Edges, Directed/Undirected, Weighted/Unweighted, Degrees, and Paths.
- Represent graphs in C++ using Adjacency Matrices and Adjacency Lists.
- Implement Breadth-First Search (BFS) and Depth-First Search (DFS) from scratch.
- Solve Connected Components problems (e.g., finding the number of islands).
- Detect Cycles in both directed and undirected graphs.
- Understand the concept of Bipartite Graphs and Topological Sorting.
- Transition from tree-based recursion to graph-based recursion (using a visited array to prevent infinite loops).

## Key Takeaways (recorded)

- Graphs model complex, interconnected, non-linear relationships using Vertices (nodes) and Edges.
- Adjacency Lists (vector<vector<int>>) are the standard, most memory-efficient way to store graphs in C++.
- BFS uses a Queue, explores level-by-level, and finds the shortest path in unweighted graphs.
- DFS uses Recursion/Stack, explores as deep as possible, and is used for maze solving and topological sorting.
- The visited array is mandatory in graph traversals to prevent infinite loops caused by cycles.
- Time Complexity for traversals is $O(V + E)$, and space is $O(V)$.
- Grids (2D arrays) are just hidden graphs where cells are nodes and adjacent moves are edges.

