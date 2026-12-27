---
lesson_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01-L12
title: "Trees & Graphs"
chapter_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01
course_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 12
tags: "advanced-backend-and-system-design"
original_slug: "chapter-12-trees-graphs"
---

**Summary.** Trees and graphs are not just theory — they are used in real backend systems.
**Prerequisites.** None recorded.

---

# Trees & Graphs

### (BFS, DFS, Traversals, Graph Representation, Backend Use Cases)

## Introduction (Why This Matters in Backend)

Trees and graphs are not just theory — they are used in real backend systems.

### 🔹 Where Used in Backend?

- File systems (tree structure)

- Social networks (graph relationships)

- Recommendation systems

- Routing systems

### 🔹 Interview Reality:

### Questions often include:

- Tree traversal

- Graph traversal

- Path finding

### 👉 If you master this:

- You solve complex problems

- You perform well in interviews

- You understand real systems

## Core Concepts

## What is a Tree?

### Tree = hierarchical data structure

### 🔹 Example:

### A / \ B C / \ D E

### 🔹 Key Terms:

- Root → top node

- Parent → node above

- Child → node below

- Leaf → no children

## Binary Tree

### Each node has at most 2 children

### Example:

### / \ 2 3

## Tree Traversals (Very Important)

### 🔹 1. Inorder (Left → Root → Right)

```py
def inorder(node): if node: inorder(node.left) print(node.val) inorder(node.right)
```

### 🔹 2. Preorder (Root → Left → Right)

```py
def preorder(node): if node: print(node.val) preorder(node.left) preorder(node.right)
```

### 🔹 3. Postorder (Left → Right → Root)

```py
def postorder(node): if node: postorder(node.left) postorder(node.right) print(node.val)
```

### Backend Insight:

- Used in hierarchical data

## What is a Graph?

### Graph = collection of nodes + edges

### Example:

### A → B → C| |→ D ← ← ←

### Types:

- Directed

- Undirected

## Graph Representation

### 🔹 1. Adjacency List (Most Used)

```text
graph = { "A": ["B", "D"], "B": ["C"], "C": [], "D": []}
```

### 🔹 2. Adjacency Matrix

### Less common

## BFS (Breadth-First Search)

### 🔹 Idea:

### Visit level by level

### Example:

from collections import dequedef bfs(graph, start): visited = set() queue = deque([start]) while queue: node = queue.popleft() if node not in visited: print(node) visited.add(node) queue.extend(graph[node])

### 🔹 Use Cases:

- Shortest path

- Level traversal

## DFS (Depth-First Search)

### 🔹 Idea:

### Go deep first

### Example:

```py
def dfs(graph, node, visited=set()): if node not in visited: print(node) visited.add(node) for neighbor in graph[node]: dfs(graph, neighbor, visited)
```

### 🔹 Use Cases:

- Path finding

- Cycle detection

## BFS vs DFS

## Cycle Detection

### Example:

```py
def has_cycle(graph, node, visited, parent): visited.add(node) for neighbor in graph[node]: if neighbor not in visited: if has_cycle(graph, neighbor, visited, node): return True elif neighbor != parent: return True return False
```

## Tree vs Graph

## Real-World Examples

### Example 1: File System

### Root → Folder → Files

### Example 2: Social Network

### User → Friends

### Example 3: Routing System

### Shortest path

### Example 4: Recommendation System

### Graph relationships

## Code Examples (Important Patterns)

### Pattern 1: BFS

### queue

### Pattern 2: DFS

### recursion

### Pattern 3: Graph

### dict of lists

### Pattern 4: Traversal

### visit nodes

## Common Mistakes

### ❌ Not tracking visited nodes

### ❌ Infinite loops

### ❌ Wrong traversal

### ❌ Confusing BFS and DFS

### ❌ Ignoring edge cases

## Interview Questions with Answers

### Q1: What is BFS?

### Level-order traversal

### Q2: What is DFS?

### Depth-first traversal

### Q3: BFS vs DFS?

### Queue vs stack

### Q4: What is graph?

### Nodes + edges

### Q5: What is tree?

### Hierarchical structure

### Q6: What is adjacency list?

### Graph representation

### Q7: Use of BFS?

### Shortest path

### Q8: Use of DFS?

### Path finding

## Summary (Quick Revision)

- Tree = hierarchical data

- Graph = network of nodes

- Traversals:

- BFS

- DFS

- Use:

- BFS → shortest path

- DFS → deep search

### 👉 Master trees & graphs =

### ✔ Solve complex problems

### ✔ Strong backend logic

### ✔ Interview success 🚀

