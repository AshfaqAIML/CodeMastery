---
lesson_id: LOGIC-BUILDING-CPP-CH16-L01
title: "Heaps & Priority Queues"
chapter_id: LOGIC-BUILDING-CPP-CH16
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "INTERMEDIATE"
estimated_minutes: 43
order: 1
tags: "heap, priority queue, scheduling"
original_slug: "heaps"
---

**Summary.** Heap operations for scheduling.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand the structural and mathematical properties of Min-Heaps and Max-Heaps.
- Master the C++ std::priority_queue and customize it for complex objects.
- Solve "Top K" problems efficiently using a heap of size $K$.
- Process Streaming Data where the entire dataset cannot fit in memory.
- Implement the Merge K Sorted Lists/Arrays pattern.
- Use the Two-Heap Pattern to solve the "Running Median" problem.
- Understand the difference between a Heap and a Binary Search Tree.

---

# Unit 16: Heaps, Priority Queues & Scheduling Problems

Welcome to the unit where we learn how to manage chaos.

In Unit 15, we learned about Binary Search Trees, which keep all data perfectly sorted. But what if you don't care about the entire sorted order? What if you only care about the single most important element at any given moment, and you need to find it instantly, even as new data constantly pours in?

Enter the Heap. It is the ultimate tool for "Top K" problems, streaming data, and task scheduling. If you want to work on backend systems at Swiggy, Uber, or Amazon, you must master the Heap, because it is the engine behind almost every scheduling and dispatch algorithm in the industry.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Understand the structural and mathematical properties of Min-Heaps and Max-Heaps.
- Master the C++ std::priority_queue and customize it for complex objects.
- Solve "Top K" problems efficiently using a heap of size $K$.
- Process Streaming Data where the entire dataset cannot fit in memory.
- Implement the Merge K Sorted Lists/Arrays pattern.
- Use the Two-Heap Pattern to solve the "Running Median" problem.
- Understand the difference between a Heap and a Binary Search Tree.

## 2. Why This Matters

Imagine you are building the backend for Swiggy. Thousands of orders are coming in, and hundreds of drivers are moving around. You need to instantly assign the nearest available driver to a new order. You don't need to sort all 10,000 drivers by distance; you just need the one driver with the minimum distance.

A Hash Map can't do this. A Binary Search Tree takes $O(\log N)$ but maintains unnecessary order. A Heap gives you the minimum element in $O(1)$ time, and inserting a new driver takes just $O(\log N)$ time. In interviews, "Top K" and "Merge K" questions are the primary way companies test if you understand how to optimize for extremes rather than total order.

## 3. Concept Explanation

### What is a Heap?

A Heap is a specialized Complete Binary Tree that satisfies the Heap Property.
- Complete Binary Tree: Every level is fully filled except possibly the last level, which is filled from left to right. (No "gaps" in the tree).
- Max-Heap Property: Every parent node is greater than or equal to its children. The maximum element is always at the root.
- Min-Heap Property: Every parent node is less than or equal to its children. The minimum element is always at the root.

### The Magic of Array Representation

Because a heap is a complete binary tree, we don't need pointers (left, right). We can store it in a simple Array! If a node is at index i:
- Left Child is at 2*i + 1
- Right Child is at 2*i + 2
- Parent is at (i - 1) / 2

### priority_queue in C++

The C++ STL provides std::priority_queue, which is a Max-Heap by default.
- Max-Heap: priority_queue<int> pq; (Largest element at pq.top()).
- Min-Heap: priority_queue<int, vector<int>, greater<int>> pq; (Smallest element at pq.top()).

## 4. Mental Model
- Max-Heap = The "VIP Club": The bouncer only cares about the most VIP person (the maximum). When a new person arrives, they challenge the current VIP. If they are more VIP, they take the top spot, and the old VIP goes down the ranks. We don't care about the exact order of the regular people inside; we just know the absolute VIP is at the front door.
- Min-Heap = The "Emergency Room Triage": Patients arrive constantly. The nurse doesn't sort everyone by exact illness severity. She just ensures the person with the most critical, life-threatening condition (the minimum health score) is always at the front of the line to see the doctor first.

## 5. Visual Intuition

### Heap as an Array

```cpp
Max-Heap Tree:             Array Representation:
        [99]               Index: 0  1  2  3  4  5  6
       /    \              Data: [99, 50, 80, 10, 20, 70, 60]
    [50]    [80]
    /  \    /  \           Let's verify the math for index 1 (Value 50):
 [10] [20][70] [60]        Left child = 2(1)+1 = 3 (Value 10). Correct!
                           Right child = 2(1)+2 = 4 (Value 20). Correct!
```

### Inserting and Extracting (Heapify)
- Insert: Add the new element at the very bottom (to keep the tree complete). Then, "bubble it up" (swap with parent) until the heap property is restored. Time: $O(\log N)$.
- Extract Top: Remove the root. Move the last element in the array to the root. Then, "bubble it down" (swap with the larger/smaller child) until the property is restored. Time: $O(\log N)$.

## 6. C++ Implementation

Let's solve two classic, highly-tested interview problems using Heaps.

### Problem 1: Kth Largest Element in a Stream

Design a class that receives a stream of integers and constantly returns the Kth largest element.

```cpp
#include <iostream>
#include <queue>
#include <vector>

using namespace std;

class KthLargest {
private:
    int k;
    // MIN-HEAP: We use greater<int> so the smallest element is at the top.
    priority_queue<int, vector<int>, greater<int>> minHeap;

public:
    KthLargest(int k, vector<int>& nums) {
        this->k = k;
        for (int num : nums) {
            add(num);
        }
    }

    int add(int val) {
        minHeap.push(val);

        // If the heap size exceeds K, the element at the top is the 
        // (K+1)th largest. We don't need it, so we pop it!
        if (minHeap.size() > k) {
            minHeap.pop();
        }

        // The top of the min-heap of size K is exactly the Kth largest.
        return minHeap.top();
    }
};
```

### Problem 2: Merge K Sorted Lists

Given an array of K sorted linked lists, merge them into one sorted list.

```cpp
struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

// Custom comparator for the priority queue (Min-Heap based on node values)
struct CompareNodes {
    bool operator()(ListNode* a, ListNode* b) {
        return a->val > b->val; // Greater than makes it a Min-Heap
    }
};

ListNode* mergeKLists(vector<ListNode*>& lists) {
    // Priority queue storing ListNode pointers, using our custom comparator
    priority_queue<ListNode*, vector<ListNode*>, CompareNodes> minHeap;

    // 1. Initialize the heap with the head of each list
    for (ListNode* head : lists) {
        if (head) minHeap.push(head);
    }

    ListNode dummy(0);
    ListNode* tail = &dummy;

    // 2. Extract the minimum, add to result, and push its next node
    while (!minHeap.empty()) {
        ListNode* smallest = minHeap.top();
        minHeap.pop();

        tail->next = smallest;
        tail = tail->next;

        if (smallest->next) {
            minHeap.push(smallest->next);
        }
    }

    return dummy.next;
}
```

## 7. Dry Run: Kth Largest in a Stream

Let's trace KthLargest with k = 3 and an initial stream of [4, 5, 8, 2].

Action

Value Added

Min-Heap State (Size $\le 3$)

Popped (if any)

top() (3rd Largest)

Init

4

```cpp
[4]
```

None

N/A

Init

5

```cpp
[4, 5]
```

None

N/A

Init

8

```cpp
[4, 5, 8]
```

None

N/A

Init

2

```cpp
[2, 4, 5, 8]
```

2 (Size > 3)

4

```cpp
add(9)
```

9

```cpp
[4, 5, 8, 9]
```

4

5

```cpp
add(1)
```

1

```cpp
[1, 5, 8, 9]
```

1

5

Notice how the heap acts as a filter. It only ever keeps the 3 largest numbers we've seen so far. The "smallest" of those 3 (the top of the min-heap) is exactly the 3rd largest overall!

## 8. Complexity Analysis
- Insertion / Extraction: $O(\log N)$ (or $O(\log K)$ if we limit the heap size to $K$). The element bubbles up or down the height of the tree.
- Find Top (Min/Max): $O(1)$. It's always at the root (index 0).
- Building a Heap from an Array: $O(N)$.
- Crucial Interview Fact: If you insert $N$ elements one by one, it takes $O(N \log N)$. But if you take an existing unsorted array and call make_heap() (or build it bottom-up), it takes strictly $O(N)$ time!
- Space Complexity: $O(N)$ to store the elements in the underlying array.

## 9. Edge Cases
- $K > N$: If you are asked for the 10th largest element, but the stream only has 5 elements. Fix: Return a specific error code, or wait until the stream size reaches $K$ before returning answers.
- Duplicates in the Stream: If the stream is [5, 5, 5, 4] and $K=2$. The 2nd largest is 5. The min-heap handles duplicates perfectly; it just stores multiple 5s.
- Empty Lists in Merge K: If one of the linked lists in lists is nullptr, trying to push it to the heap will cause a crash. Fix: Always check if (head != nullptr) before pushing.
- Calling top() or pop() on an Empty Heap: This is Undefined Behavior and will crash. Always check if (!pq.empty()).

## 10. Common Mistakes
- Using a Max-Heap for "Kth Largest":
- Mistake: Pushing everything into a Max-Heap and popping $K-1$ times.
- Why it fails: You have to insert all $N$ elements first ($O(N \log N)$), and you use $O(N)$ space.
- Fix: Use a Min-Heap of size $K$. You only ever store $K$ elements ($O(N \log K)$ time, $O(K)$ space).
- Forgetting the greater Syntax:
- Mistake: priority_queue<int> minHeap; (This is a Max-Heap!).
- Fix: priority_queue<int, vector<int>, greater<int>> minHeap;
- Confusing Heaps with BSTs:
- A BST is strictly sorted (Left < Node < Right). A Heap only guarantees the parent-child relationship. The left child of a Max-Heap is not guaranteed to be larger than the right child. You cannot use a Heap for range queries (e.g., "find all elements between 10 and 20").

## 11. Pattern Recognition

Memorize these triggers. They are the hallmarks of Heap problems.
- "Top K elements" (Largest/Smallest/Frequent) $\rightarrow$ Heap of size K. (Min-Heap for Largest, Max-Heap for Smallest).
- "Merge K sorted lists/arrays" $\rightarrow$ Min-Heap of size K (Store the current front element of each list).
- "Find the Median of a stream" $\rightarrow$ Two Heaps (A Max-Heap for the lower half, a Min-Heap for the upper half).
- "Schedule tasks to minimize/maximize..." $\rightarrow$ Priority Queue (Process tasks based on their priority/weight).
- "Connect K ropes/sticks with minimum cost" $\rightarrow$ Min-Heap (Always pick the two smallest, add them, and push the sum back).

## 12. Practice Problems

Beginner
- Last Stone Weight: You have a collection of stones. Each turn, smash the two heaviest stones together. If they are equal, both are destroyed. If not, the difference is added back. Return the last remaining stone. (Max-Heap).
- Kth Largest Element in an Array: Find the Kth largest element in an unsorted array. (Do it without sorting).

Easy 3. K Closest Points to Origin: Given an array of points and an integer $K$, return the $K$ closest points to the origin (0, 0). (Max-Heap of size $K$ storing distances). 4. Top K Frequent Elements: (Revisit from Unit 11, but implement the final step using a Min-Heap instead of sorting).

Medium 5. Merge K Sorted Lists: (Implemented above). 6. Task Scheduler: Given a list of tasks and a cooldown period $N$, find the least number of units of time the CPU will take to finish all tasks. (Max-Heap + Queue). 7. Kth Smallest Element in a Sorted Matrix: Given an $N \times N$ matrix where every row and column is sorted, find the Kth smallest element. (Min-Heap).

Hard 8. Find Median from Data Stream: Design a data structure that supports addNum(int val) and findMedian(). Both must be $O(\log N)$ and $O(1)$ respectively. (Two-Heap pattern). 9. Smallest Range Covering Elements from K Lists: You have $K$ lists of sorted integers. Find the smallest range that includes at least one number from each of the $K$ lists. (Min-Heap + Max tracking).

Challenge 10. Minimum Cost to Connect Sticks: You have an array of stick lengths. Connect them all into one stick. The cost of connecting two sticks is the sum of their lengths. Minimize the total cost. (Greedy + Min-Heap).

## 13. Interview Questions
- Comparison: "What is the difference between a Binary Search Tree and a Heap? When would you use one over the other?" (Answer: BST maintains total sorted order and supports $O(\log N)$ searches/range queries. Heap only maintains the extreme (min/max) and supports $O(1)$ retrieval of the extreme. Use Heap for scheduling/priority, BST for searching/sorting).
- Complexity: "What is the time complexity of building a heap from an unsorted array of size $N$? Why isn't it $O(N \log N)$?" (Answer: It's $O(N)$. The mathematical proof relies on the fact that most nodes are at the bottom of the tree and require very few swaps to heapify).
- Design: "How would you implement a MaxStack that supports push(), pop(), top(), and getMax() all in $O(1)$ time?" (Hint: You don't actually need a heap for this; a standard stack paired with a variable or a secondary stack works. But it tests if you blindly reach for a heap when a simpler structure suffices).
- Internals: "Explain how std::priority_queue is implemented in C++. What underlying container does it use by default?" (Answer: It's an adapter. By default, it uses std::vector as the underlying container and applies heap algorithms (std::push_heap, std::pop_heap) on it).

## 14. Real-World Applications
- Operating System Scheduling: The OS uses a Priority Queue to decide which process gets CPU time. If a high-priority interrupt (like a mouse click) arrives, it is pushed to the top of the Max-Heap and executed immediately.
- Ride-Sharing (Uber/Swiggy): When you request a ride, the system needs to find the nearest drivers. It uses a Min-Heap (often backed by spatial data structures like Quadtrees) to efficiently extract the closest available drivers based on distance/ETA.
- Network Routers: Routers use Priority Queues (like Weighted Fair Queuing) to manage bandwidth. Video streaming packets (high priority) are placed in a Min-Heap to be transmitted before background file downloads (low priority).
- Data Compression (Huffman Coding): The Huffman tree, used in ZIP files and JPEGs, is built using a Min-Heap. It repeatedly extracts the two least frequent characters, merges them, and pushes them back, ensuring the most frequent characters get the shortest binary codes.

## 15. Unit Summary
- Heaps are complete binary trees that enforce a parent-child ordering (Max-Heap or Min-Heap).
- They are typically stored in Arrays, allowing $O(1)$ child/parent index calculations.
- priority_queue in C++ is a Max-Heap by default. Use greater<T> for a Min-Heap.
- Top K Problems: Use a Min-Heap of size $K$ to find the Kth largest (or Max-Heap for Kth smallest). This optimizes space to $O(K)$ and time to $O(N \log K)$.
- Merge K Sorted Lists: Use a Min-Heap of size $K$ to keep track of the "frontier" of the $K$ lists.
- Running Median: Use two heaps (Max-Heap for lower half, Min-Heap for upper half) to balance the data and find the median in $O(1)$.
- Building a Heap from an array takes $O(N)$ time, not $O(N \log N)$.

## 16. Memory Tricks
- Max vs Min Heap: "Default is Max. If you want Min, you must greater."
- Top K Rule: "Kth Largest? Use a Min-Heap of size K. (It keeps the 'big' stuff and throws away the small)."
- Array Math: "Left is 2i+1, Right is 2i+2, Parent is (i-1)/2."
- Heap vs BST: "Heap is for the King (just the max/min). BST is for the Kingdom (the whole sorted order)."

## 17. YouTube Lesson Mapping

Playlist Title: Heaps & Priority Queues: The "Top K" Superpower
- Video 1: "Heaps Explained: The VIP Club and the ER Triage"
- Video 2: "C++ Priority Queue Masterclass: Max-Heap, Min-Heap, and Custom Objects"
- Video 3: "The 'Top K' Pattern: Stop Sorting, Start Heapifying!"
- Coding Session: "Live Coding: Merge K Sorted Lists & Kth Largest in a Stream"
- Problem Solving Session: "The Two-Heap Pattern: Finding the Running Median of a Stream"
- Short-Form Ideas: "Why building a heap is O(N) and not O(N log N)", "The greater<int>() syntax you will forget in interviews", "Max-Heap vs Min-Heap in 60 seconds".
- Homework: Implement "Find Median from Data Stream" and write a short explanation of why the two heaps must be balanced in size.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-16-heaps/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-16-heaps/heap-properties-and-array-math
- /learn/cpp-logic/unit-16-heaps/cpp-priority-queue-guide
- /learn/cpp-logic/unit-16-heaps/top-k-pattern
- /learn/cpp-logic/unit-16-heaps/merge-k-sorted-lists
- /learn/cpp-logic/unit-16-heaps/two-heap-median-pattern
- Interactive Elements:
- "Heap Visualizer": Input numbers and watch them bubble up into a Max/Min heap. See the underlying array update in real-time.
- "Stream Median Simulator": Feed numbers into a stream and watch the Max-Heap (left) and Min-Heap (right) balance themselves, dynamically updating the median line.
- Navigation:
- Previous: Unit 15 - Trees & Binary Search Trees
- Next: Unit 17 - Graphs & Network Thinking

End of Unit 16.

*You have mastered the art of extremes. You can now handle streaming data, prioritize tasks, and solve "Top K" problems with elegance. But all the data structures we've learned so far—arrays, trees, heaps—have a limitation. They model isolated hierarchies or linear paths. The real world is a web. Cities are connected by roads, friends are connected by relationships, and web pages are connected by links. To model the real world, we need the ultimate data structure. To continue to UNIT 17 — Graphs & Network Thinking, please reply with "Next".*

## Learning Objectives (recorded)

- Understand the structural and mathematical properties of Min-Heaps and Max-Heaps.
- Master the C++ std::priority_queue and customize it for complex objects.
- Solve "Top K" problems efficiently using a heap of size $K$.
- Process Streaming Data where the entire dataset cannot fit in memory.
- Implement the Merge K Sorted Lists/Arrays pattern.
- Use the Two-Heap Pattern to solve the "Running Median" problem.
- Understand the difference between a Heap and a Binary Search Tree.

## Key Takeaways (recorded)

- Heaps are complete binary trees that enforce a parent-child ordering (Max-Heap or Min-Heap).
- They are typically stored in Arrays, allowing $O(1)$ child/parent index calculations.
- priority_queue in C++ is a Max-Heap by default. Use greater<T> for a Min-Heap.
- Top K Problems: Use a Min-Heap of size $K$ to find the Kth largest (or Max-Heap for Kth smallest). This optimizes space to $O(K)$ and time to $O(N \log K)$.
- Merge K Sorted Lists: Use a Min-Heap of size $K$ to keep track of the "frontier" of the $K$ lists.
- Running Median: Use two heaps (Max-Heap for lower half, Min-Heap for upper half) to balance the data and find the median in $O(1)$.
- Building a Heap from an array takes $O(N)$ time, not $O(N \log N)$.

