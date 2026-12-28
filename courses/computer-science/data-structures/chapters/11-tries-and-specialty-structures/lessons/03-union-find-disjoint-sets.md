---
lesson_id: DATA-STRUCTURES-CH11-L03
title: "Union-Find (Disjoint Sets)"
chapter_id: DATA-STRUCTURES-CH11
course_id: DATA-STRUCTURES
status: completed
order: 3
---

# Union-Find (Disjoint Sets)

## Why this matters

Suppose a school has clubs, and students can belong to groups that merge after joint activities. You need to answer quickly: “Are these two students now in the same group?” You do not need every route between them. You only need to know which connected group each belongs to.

**Union-find**, also called the **disjoint-set union (DSU)** data structure, maintains a collection of non-overlapping groups. It supports two central operations: find which group contains an item, and union two groups into one.

## Learning objectives

- Explain disjoint sets and their representative elements.
- Implement find and union.
- Apply path compression and union by size.
- Use DSU to maintain connectivity as edges are added.
- Explain why DSU is not a general replacement for graph traversal.

## The central idea

Imagine every club has a leader who represents the club. Each member can ask who their leader is. When two clubs merge, one leader becomes the representative of the combined group.

In union-find, every item points to a parent. A group is represented by its **root**, a node whose parent is itself. The parent links form a forest: a collection of separate trees. Items are in the same set when they have the same root.

![Union-find forest before and after merging sets, with path compression.](./03-union-find-forest.svg)

## Operations

- **make-set(x):** create a new set containing only x.
- **find(x):** return the representative root for x.
- **union(a, b):** merge the sets containing a and b, if they are different.

A basic implementation can form long chains. Two improvements keep the trees shallow.

**Path compression** changes parent links during find so visited nodes point directly to the root. **Union by size** attaches the smaller tree below the larger tree. Union by rank is a related strategy that uses an estimate of tree height.

## Python implementation

~~~python
class DisjointSet:
    def __init__(self, n):
        if n < 0:
            raise ValueError("n must be non-negative")
        self.parent = list(range(n))
        self.size = [1] * n
        self.components = n

    def find(self, x):
        if x < 0 or x >= len(self.parent):
            raise IndexError("item out of range")
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        root_a = self.find(a)
        root_b = self.find(b)

        if root_a == root_b:
            return False

        # Keep the larger tree as the parent.
        if self.size[root_a] < self.size[root_b]:
            root_a, root_b = root_b, root_a

        self.parent[root_b] = root_a
        self.size[root_a] += self.size[root_b]
        self.components -= 1
        return True

    def connected(self, a, b):
        return self.find(a) == self.find(b)


dsu = DisjointSet(6)
dsu.union(0, 1)
dsu.union(2, 3)
dsu.union(1, 2)

assert dsu.connected(0, 3)
assert not dsu.connected(0, 5)
assert dsu.components == 3
~~~

The method returns False from union when both items already belong to the same set. That means no merge occurred. The components counter decreases only after a real merge.

The recursive find shown here is concise. Because union by size keeps trees shallow, recursion depth remains small in normal use. An iterative implementation can be used when recursion is undesirable.

## Trace a sequence

Start with six separate sets: {0}, {1}, {2}, {3}, {4}, {5}.

1. union(0, 1) merges {0} and {1}.
2. union(2, 3) merges {2} and {3}.
3. union(1, 2) merges the two groups containing 1 and 2.
4. connected(0, 3) is True because both find operations return the same root.
5. connected(0, 5) is False because 5 remains separate.

There are now three components: {0,1,2,3}, {4}, and {5}.

## Complexity

With path compression and union by size or rank, a sequence of operations has near-constant amortised cost per operation. More precisely, the total cost over a sequence is expressed using the inverse Ackermann function, commonly written O(α(n)) amortised per operation. This function grows so slowly that it is at most a tiny number for any practical input size.

The arrays holding parents and sizes use O(n) space. The structure is particularly effective when connections are added over time and the program repeatedly asks whether two items are connected.

## Applying it to a graph

In an undirected graph, each vertex begins in its own component. For every edge (u, v), perform union(u, v). At the end, two vertices are connected exactly when find(u) and find(v) return the same representative.

DSU is especially useful when edges are added and connectivity queries are frequent. It does not directly answer shortest-path questions, list a route, or efficiently support arbitrary edge removals. For those tasks, other graph algorithms or structures are needed.

## Practical exercise

There are seven devices numbered 0 through 6. Add links in this order: (0,1), (1,2), (3,4), (5,6), (2,4).

1. How many components exist initially?
2. How many remain after all links?
3. Are 0 and 4 connected?
4. Are 0 and 6 connected?
5. Add (4,5). What changes?
6. Try adding (0,6) after that. Should the component count change?

### Answer guidance

There are seven components initially. Each successful union reduces the count by one. The five listed links each merge two previously separate groups, leaving two components: {0,1,2,3,4} and {5,6}. Thus 0 and 4 are connected, while 0 and 6 are not. Adding (4,5) merges the remaining groups, leaving one component. Adding (0,6) afterward changes nothing because they are already connected.

## Common mistakes

- Treating the representative as a permanent, meaningful label. It is an implementation choice and may change after union.
- Decreasing the component count when union finds both items already in the same set.
- Forgetting path compression or union by size and creating unnecessarily tall trees.
- Using DSU to find a shortest route. It only tracks component membership.
- Assuming ordinary DSU handles arbitrary deletions of edges.

## Summary

Union-find maintains disjoint groups using parent pointers and representative roots. Find identifies a root; union merges two sets. Path compression and union by size make operations extremely efficient over a sequence. DSU is a natural tool for incremental undirected connectivity, but it does not provide paths or shortest distances.

## Key terminology

- **Disjoint sets:** Sets that share no elements.
- **Union-find / DSU:** A structure for merging sets and finding their representatives.
- **Representative:** The root identifying a set.
- **Parent pointer:** A reference to the next node toward the root.
- **Path compression:** Rewriting parent pointers to point closer to or directly at the root.
- **Union by size:** Attach the smaller tree below the larger tree.
- **Forest:** A collection of separate trees.
- **Connected component:** A maximal group of vertices connected by paths.
- **Inverse Ackermann function:** A very slowly growing function used to describe DSU's amortised complexity.

## Knowledge assessment

1. What does find(x) return?
2. Why do two items belong to the same set when their roots match?
3. What does path compression change?
4. Why does union by size help?
5. What is the amortised complexity with both optimisations?
6. Name one graph problem DSU cannot solve by itself.

## Further reading

- Open Data Structures, Disjoint Set Data Structures: https://opendatastructures.org/
- CP-Algorithms, Disjoint Set Union: https://cp-algorithms.com/data_structures/disjoint_set_union.html
- Princeton Algorithms, Union-Find: https://algs4.cs.princeton.edu/15uf/
