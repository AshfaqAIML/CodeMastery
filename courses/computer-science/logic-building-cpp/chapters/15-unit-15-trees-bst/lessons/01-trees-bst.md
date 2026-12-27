---
lesson_id: LOGIC-BUILDING-CPP-CH15-L01
title: "Trees & Binary Search Trees"
chapter_id: LOGIC-BUILDING-CPP-CH15
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "INTERMEDIATE"
estimated_minutes: 53
order: 1
tags: "tree, bst, traversal, bfs, dfs"
original_slug: "trees-bst"
---

**Summary.** Tree traversals and BST operations.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand tree terminology: Root, Leaf, Parent, Child, Height, and Depth.
- Implement a Binary Tree using recursive node structures and pointers.
- Master the three Depth-First Search (DFS) traversals: Preorder, Inorder, and Postorder.
- Implement Breadth-First Search (BFS) / Level-Order traversal using a Queue.
- Understand the Binary Search Tree (BST) property and implement Search, Insert, and Delete.
- Analyze how tree height ($H$) dictates performance, and why "balanced" trees matter.
- Solve classic tree problems using recursive decomposition.

---

# Unit 15: Trees & Binary Search Trees

Welcome to the third dimension of data structures.

Up until now, our data has been linear: arrays, strings, linked lists. They are like a single file of people holding hands. But the real world isn't linear. Your computer's file system is a hierarchy of folders inside folders. A company has a CEO, managers, and employees. A family has ancestors and descendants.

To model hierarchical data, we need Trees. In this unit, we will transition from iterative loops to deep recursive thinking. You will learn how to traverse non-linear structures and master the Binary Search Tree (BST), a structure that combines the instant lookup speed of a Hash Map with the sorted order of an Array.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Understand tree terminology: Root, Leaf, Parent, Child, Height, and Depth.
- Implement a Binary Tree using recursive node structures and pointers.
- Master the three Depth-First Search (DFS) traversals: Preorder, Inorder, and Postorder.
- Implement Breadth-First Search (BFS) / Level-Order traversal using a Queue.
- Understand the Binary Search Tree (BST) property and implement Search, Insert, and Delete.
- Analyze how tree height ($H$) dictates performance, and why "balanced" trees matter.
- Solve classic tree problems using recursive decomposition.

## 2. Why This Matters

Trees are everywhere in computer science.
- When a browser renders a webpage, it builds a DOM Tree.
- When a database indexes your data for fast retrieval, it uses a B-Tree (a cousin of the BST).
- When an AI plays chess, it evaluates a Game Tree of possible future moves.

In interviews, tree problems are the ultimate test of your recursion skills (which you learned in Unit 9). If you can write a clean, 3-line recursive function to solve a tree problem, you prove to the interviewer that you understand how to break a massive problem into identical, smaller sub-problems.

## 3. Concept Explanation

### Tree Terminology
- Node: The fundamental unit, containing data and pointers to other nodes.
- Root: The topmost node. The entry point of the tree.
- Leaf: A node with no children (the bottom of the tree).
- Parent / Child: Nodes connected by a downward edge.
- Height: The number of edges on the longest path from a node to a leaf. (The height of the tree is the height of the root).
- Depth: The number of edges from the root to a specific node. (The root has depth 0).

### Binary Tree vs. Binary Search Tree (BST)
- Binary Tree: A tree where every node has at most two children (called left and right). There is no rule about the data values.
- Binary Search Tree (BST): A binary tree with a strict, magical rule:
- All values in the left subtree are strictly less than the node's value.
- All values in the right subtree are strictly greater than the node's value.
- This rule applies recursively to every single node.

### Traversals: How to Visit Every Node

Because a tree branches out, we can't just use a simple for loop. We must use recursion (DFS) or a queue (BFS).
- Preorder (Node $\rightarrow$ Left $\rightarrow$ Right): Useful for copying a tree.
- Inorder (Left $\rightarrow$ Node $\rightarrow$ Right): Crucial! In a BST, an Inorder traversal visits the nodes in perfectly sorted ascending order.
- Postorder (Left $\rightarrow$ Right $\rightarrow$ Node): Useful for deleting a tree (you must delete children before the parent).
- Level-Order (BFS): Visit the root, then all nodes at depth 1, then depth 2, etc. Uses a Queue.

## 4. Mental Model
- The Recursive Leap of Faith: When writing tree code, do not try to hold the whole tree in your head. Instead, adopt this mindset: "Assume a magical helper function already knows how to solve this exact problem for the left child and the right child. My only job is to combine their answers to solve it for the current root."
- The BST = A Decision Tree: Imagine playing "Guess Who?".
- Root: "Is the person wearing a hat?"
- If Yes, go Left. If No, go Right.
- Every question cuts the remaining possibilities in half. This is exactly how a BST searches for data in $O(\log N)$ time.

## 5. Visual Intuition

### Binary Tree Traversals

```cpp
       [A]
       /   \
     [B]   [C]
     / \     \
   [D] [E]   [F]

Preorder  (Node, L, R): A, B, D, E, C, F
Inorder   (L, Node, R): D, B, E, A, C, F
Postorder (L, R, Node): D, E, B, F, C, A
Level-Order (BFS):      A, B, C, D, E, F
```

### The BST Property

```cpp
         [8]
        /     \
      [3]     [10]
      / \        \
    [1]  [6]     [14]
        /  \     /
      [4]  [7] [13]

Notice: Everything left of 8 is < 8. Everything right of 8 is > 8.
This applies to 3 (1 is left, 6 is right) and 10 (14 is right).
```

## 6. C++ Implementation

Let's build a BST and implement the most critical operations.

```cpp
#include <iostream>
#include <queue>
#include <vector>

using namespace std;

// --- 1. THE NODE STRUCTURE ---
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

// --- 2. BINARY SEARCH TREE CLASS ---
class BST {
private:
    TreeNode* root;

    // Helper: Recursive Insert
    TreeNode* insertRecursive(TreeNode* node, int val) {
        if (node == nullptr) {
            return new TreeNode(val); // Base case: Found the empty spot
        }
        if (val < node->val) {
            node->left = insertRecursive(node->left, val);  // Go Left
        } else if (val > node->val) {
            node->right = insertRecursive(node->right, val); // Go Right
        }
        return node; // Ignore duplicates
    }

    // Helper: Recursive Inorder Traversal
    void inorderRecursive(TreeNode* node, vector<int>& result) {
        if (node == nullptr) return; // Base case
        inorderRecursive(node->left, result);  // Visit Left
        result.push_back(node->val);           // Process Node
        inorderRecursive(node->right, result); // Visit Right
    }

public:
    BST() : root(nullptr) {}

    void insert(int val) {
        root = insertRecursive(root, val);
    }

    vector<int> getSortedElements() {
        vector<int> result;
        inorderRecursive(root, result);
        return result; // Inorder traversal of a BST ALWAYS yields sorted data!
    }

    // --- 3. LEVEL-ORDER TRAVERSAL (BFS) ---
    vector<vector<int>> levelOrder() {
        vector<vector<int>> result;
        if (!root) return result;

        queue<TreeNode*> q;
        q.push(root);

        while (!q.empty()) {
            int levelSize = q.size();
            vector<int> currentLevel;

            for (int i = 0; i < levelSize; i++) {
                TreeNode* curr = q.front();
                q.pop();
                currentLevel.push_back(curr->val);

                if (curr->left) q.push(curr->left);
                if (curr->right) q.push(curr->right);
            }
            result.push_back(currentLevel);
        }
        return result;
    }
};
```

## 7. Dry Run: Inorder Traversal

Let's trace inorderRecursive on a tiny BST:

```cpp
     [2]
     /   \
   [1]   [3]
```

Step

Function Call

```cpp
node
```

Action

Output / State

1

```cpp
inorder(root=2)
2
```

Call Left(1)

-

2

```cpp
inorder(node=1)
1
```

Call Left(nullptr)

-

3

```cpp
inorder(nullptr)
null
```

Return (Base Case)

-

4

Back in node=1

```cpp
1
push(1)
result = [1]
```

5

Back in node=1

```cpp
1
```

Call Right(nullptr)

-

6

```cpp
inorder(nullptr)
null
```

Return

-

7

Back in node=2

```cpp
2
push(2)
result = [1, 2]
```

8

Back in node=2

```cpp
2
```

Call Right(3)

-

9

```cpp
inorder(node=3)
3
```

Call Left(nullptr) -> Return

-

10

Back in node=3

```cpp
3
push(3)
result = [1, 2, 3]
```

11

Back in node=3

```cpp
3
```

Call Right(nullptr) -> Return

-

Final Result: [1, 2, 3]. The Inorder traversal perfectly extracted the sorted elements!

## 8. Complexity Analysis

Let $N$ be the number of nodes, and $H$ be the height of the tree.
- Traversals (DFS & BFS):
- Time: $O(N)$. We must visit every single node exactly once.
- Space: $O(H)$. For DFS, this is the maximum depth of the recursive call stack. For BFS, it's the maximum width of the tree (which can be up to $O(N)$ at the bottom level).
- BST Search / Insert:
- Time: $O(H)$. At each step, we eliminate half the remaining tree.
- Best/Average Case (Balanced Tree): $H = \log N \rightarrow$ $O(\log N)$.
- Worst Case (Skewed Tree): $H = N \rightarrow$ $O(N)$ (It degenerates into a Linked List).
- Space: $O(H)$ for the recursion stack.

## 9. Edge Cases
- The Empty Tree: Always check if (root == nullptr) at the very beginning of your function. Returning 0 for height or false for validity is usually required.
- The Skewed Tree: If you insert [1, 2, 3, 4, 5] into a BST in ascending order, it creates a straight line to the right. The height becomes $N$, and BST operations degrade to $O(N)$. Solution: Use Self-Balancing Trees (AVL / Red-Black Trees), which we touch on in advanced topics.
- Duplicate Values: Standard BSTs don't handle duplicates well. Usually, we either ignore them, or enforce a rule: "Left subtree is $\le$ root".
- Leaf Nodes: Remember that a leaf node has left == nullptr and right == nullptr. Many recursive base cases trigger here.

## 10. Common Mistakes
- Forgetting the Recursive Return:// MISTAKE:
void insert(TreeNode* node, int val) {
    if (!node) node = new TreeNode(val); // BUG! 'node' is a local copy.
    // The actual tree pointer is never updated.
}
// FIX: Return the new node and assign it.
// node->left = insert(node->left, val);
- Confusing Height and Depth:
- Height is measured bottom-up (from a node to its deepest leaf).
- Depth is measured top-down (from the root to a node).
- Modifying the Tree During Traversal: If you delete a node while doing a standard DFS, you will corrupt the pointers and crash the program.
- Assuming all Binary Trees are BSTs: Just because a tree has left and right children doesn't mean it's sorted. Always verify the BST property if the problem requires it.

## 11. Pattern Recognition
- "Find the maximum/minimum depth, or check symmetry" $\rightarrow$ DFS (Recursion).
- "Process nodes level by level, or find the shortest path" $\rightarrow$ BFS (Queue).
- "Find the sorted order of elements" $\rightarrow$ Inorder Traversal (if it's a BST).
- "Search for a value in a hierarchical structure" $\rightarrow$ BST Search (Go left if smaller, right if larger).
- "Serialize/Deserialize or copy a tree" $\rightarrow$ Preorder Traversal.
- "Delete the tree / calculate directory size" $\rightarrow$ Postorder Traversal (process children before parent).

## 12. Practice Problems

Beginner
- Maximum Depth: Given the root of a binary tree, return its maximum depth (height).
- Inorder Traversal: Given the root of a BST, return an array of its elements in sorted order.

Easy 3. Same Tree: Given the roots of two binary trees, check if they are structurally identical and have the same node values. 4. Invert Binary Tree: Flip a binary tree horizontally (left becomes right, right becomes left). 5. Symmetric Tree: Check if a binary tree is a mirror image of itself.

Medium 6. Validate Binary Search Tree: Given a binary tree, determine if it is a valid BST. (Hint: Inorder traversal should be strictly increasing, OR use min/max bounds in recursion). 7. Lowest Common Ancestor (LCA): Given a BST and two nodes, find the lowest common ancestor. (Hint: Use the BST property to navigate left or right). 8. Level Order Traversal: Return the level-order traversal of a tree's nodes' values (using a Queue).

Hard 9. Kth Smallest Element in a BST: Find the $K$-th smallest value in a BST. (Hint: Inorder traversal, stop at the $K$-th step). 10. Serialize and Deserialize Binary Tree: Design an algorithm to convert a tree into a string, and reconstruct the exact same tree from that string.

Challenge 11. Recover Binary Search Tree: Two nodes in a BST have been swapped by mistake. Recover the tree without changing its structure. (Requires deep Inorder analysis).

## 13. Interview Questions
- Conceptual: "What is the difference between a Binary Tree and a Binary Search Tree? Why would I use a Hash Map instead of a BST for lookups?" (Answer: Hash Map is $O(1)$ but unsorted. BST is $O(\log N)$ but maintains sorted order and supports range queries).
- Traversal: "Explain the difference between DFS and BFS. If I need to find the shortest path between two nodes in an unweighted tree, which one do I use and why?" (Answer: BFS, because it explores level by level).
- Edge Cases: "What happens to the time complexity of a BST if I insert already sorted data into it? How do production databases solve this?" (Answer: Degrades to $O(N)$. Solved by using AVL or Red-Black trees that automatically rotate to stay balanced).
- Recursion: "How would you find the Lowest Common Ancestor in a normal binary tree (not a BST)?" (Answer: Post-order traversal, checking if left and right subtrees contain the targets).

## 14. Real-World Applications
- File Systems: Your hard drive's directories are a tree. /Users/Name/Documents is a path from the root to a leaf.
- Databases (B-Trees): MySQL and PostgreSQL use B-Trees (balanced multi-way search trees) for indexing. This allows them to find a specific user record among billions in milliseconds.
- Network Routing: Routers use Trie (prefix trees) to find the best path for IP packets.
- UI Rendering: The Document Object Model (DOM) in web browsers is a tree. HTML tags are nested inside each other, and the browser traverses this tree to render pixels on the screen.

## 15. Unit Summary
- Trees model hierarchical data using nodes connected by edges.
- Binary Trees have at most 2 children per node. BSTs add the rule: Left < Node < Right.
- DFS Traversals: Preorder (Node-L-R), Inorder (L-Node-R), Postorder (L-R-Node).
- BFS Traversal: Level-order, using a Queue to process level by level.
- Inorder Traversal on a BST yields the elements in perfectly sorted order.
- Time Complexity of BST operations depends on Height ($H$). Balanced is $O(\log N)$; skewed is $O(N)$.
- Recursion is the primary tool for tree manipulation. Trust the "Leap of Faith".

## 16. Memory Tricks
- Inorder = In Order: "Inorder traversal of a BST gives you the data In Order (sorted)."
- DFS vs BFS: "DFS uses the Stack (recursion) to go deep. BFS uses the Queue to go wide."
- BST Navigation: "Smaller? Go Left. Larger? Go Right. Equal? Found it."
- Height vs Depth: "Height is how tall the tree is (bottom-up). Depth is how deep a hole is (top-down)."

## 17. YouTube Lesson Mapping

Playlist Title: Trees & BSTs: Mastering Recursive Data Structures
- Video 1: "Binary Trees Explained: Nodes, Edges, and the Recursive Leap of Faith"
- Video 2: "DFS vs BFS: The 3 Traversals vs Level-Order"
- Video 3: "The Magic of the BST: Search, Insert, and the Inorder Secret"
- Coding Session: "Live Coding: Validating a BST and Finding the Lowest Common Ancestor"
- Problem Solving Session: "Solving 'Kth Smallest Element' using Inorder Traversal"
- Short-Form Ideas: "Why Inorder traversal is a superpower", "What happens if you insert sorted data into a BST?", "DFS vs BFS in 60 seconds".
- Homework: Implement "Serialize and Deserialize Binary Tree" and share your string format in the comments.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-15-trees/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-15-trees/tree-terminology-and-structure
- /learn/cpp-logic/unit-15-trees/dfs-traversals-explained
- /learn/cpp-logic/unit-15-trees/bfs-level-order-traversal
- /learn/cpp-logic/unit-15-trees/bst-search-insert-delete
- /learn/cpp-logic/unit-15-trees/balanced-vs-skewed-trees
- Interactive Elements:
- "Tree Builder & Traverser": Users click to add nodes to a visual tree. They can then click "Run Inorder" and watch a highlight trace the exact recursive path the code takes.
- "BST Decision Visualizer": Input a sequence of numbers and watch the BST build itself, visually demonstrating how the left/right rules partition the data.
- Navigation:
- Previous: Unit 14 - Hashing & Maps
- Next: Unit 16 - Heaps, Priority Queues & Scheduling

End of Unit 15.

*You have conquered hierarchical data. You can now navigate trees with recursive elegance. But what if we don't just want to find data; what if we constantly need to find the "maximum" or "minimum" element in a dynamically changing dataset? For that, we need a structure that always keeps the "best" element at the top. To continue to UNIT 16 — Heaps, Priority Queues & Scheduling Problems, please reply with "Next".*

## Learning Objectives (recorded)

- Understand tree terminology: Root, Leaf, Parent, Child, Height, and Depth.
- Implement a Binary Tree using recursive node structures and pointers.
- Master the three Depth-First Search (DFS) traversals: Preorder, Inorder, and Postorder.
- Implement Breadth-First Search (BFS) / Level-Order traversal using a Queue.
- Understand the Binary Search Tree (BST) property and implement Search, Insert, and Delete.
- Analyze how tree height ($H$) dictates performance, and why "balanced" trees matter.
- Solve classic tree problems using recursive decomposition.

## Key Takeaways (recorded)

- Trees model hierarchical data using nodes connected by edges.
- Binary Trees have at most 2 children per node. BSTs add the rule: Left < Node < Right.
- DFS Traversals: Preorder (Node-L-R), Inorder (L-Node-R), Postorder (L-R-Node).
- BFS Traversal: Level-order, using a Queue to process level by level.
- Inorder Traversal on a BST yields the elements in perfectly sorted order.
- Time Complexity of BST operations depends on Height ($H$). Balanced is $O(\log N)$; skewed is $O(N)$.
- Recursion is the primary tool for tree manipulation. Trust the "Leap of Faith".

