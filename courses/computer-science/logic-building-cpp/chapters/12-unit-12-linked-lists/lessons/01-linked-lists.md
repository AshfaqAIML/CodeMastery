---
lesson_id: LOGIC-BUILDING-CPP-CH12-L01
title: "Linked Lists: Operations & Patterns"
chapter_id: LOGIC-BUILDING-CPP-CH12
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "INTERMEDIATE"
estimated_minutes: 46
order: 1
tags: "linked list, pointers, cycle detection"
original_slug: "linked-lists"
---

**Summary.** Master linked list operations.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Design and implement Singly, Doubly, and Circular Linked Lists from scratch.
- Perform core operations: Traversal, Insertion, Deletion, and Searching.
- Master the Iterative and Recursive Reversal of a linked list.
- Implement Floyd’s Cycle-Finding Algorithm (The Tortoise and the Hare).
- Use the Fast and Slow Pointer technique to find the middle node and detect cycles.
- Utilize the Dummy Node (Sentinel) pattern to simplify edge cases in list manipulation.
- Visualize pointer reassignments on paper to prevent "losing" the rest of the list.

---

# Unit 12: Linked Lists

Welcome to the unit that separates those who just memorize code from those who truly understand memory.

Up until now, we’ve used arrays and vectors. They are great, but they have a fatal flaw: their memory must be contiguous (side-by-side). If you want to insert an element in the middle of a vector, you have to shift every single subsequent element.

Enter the Linked List. It is the ultimate rebel data structure. It scatters its data across the heap, connecting the pieces using pointers. In this unit, you will master pointer manipulation, learn to visualize scattered memory, and conquer the most classic interview patterns: Reversal, Cycle Detection, and the Fast & Slow Pointers.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Design and implement Singly, Doubly, and Circular Linked Lists from scratch.
- Perform core operations: Traversal, Insertion, Deletion, and Searching.
- Master the Iterative and Recursive Reversal of a linked list.
- Implement Floyd’s Cycle-Finding Algorithm (The Tortoise and the Hare).
- Use the Fast and Slow Pointer technique to find the middle node and detect cycles.
- Utilize the Dummy Node (Sentinel) pattern to simplify edge cases in list manipulation.
- Visualize pointer reassignments on paper to prevent "losing" the rest of the list.

## 2. Why This Matters

Linked Lists are the ultimate test of your pointer logic. In interviews at companies like Amazon, Microsoft, and Flipkart, linked list questions are used to see if you can hold complex, mutable state in your head.

Unlike arrays, where you can just look at arr[i], a linked list forces you to navigate a maze of pointers. If you update the pointers in the wrong order, you permanently "lose" the rest of the list, causing memory leaks and crashes. Mastering this unit proves to an interviewer that you have meticulous attention to detail and strong spatial reasoning.

## 3. Concept Explanation

### What is a Linked List?

A linked list is a linear data structure where elements (called Nodes) are not stored in contiguous memory. Each node contains two things:
- Data: The actual value (e.g., an integer, a string).
- Pointer (next): The memory address of the next node in the sequence.

### Types of Linked Lists
- Singly Linked List (SLL): Nodes point only forward. The last node points to nullptr. (Like a treasure hunt: one clue leads to the next).
- Doubly Linked List (DLL): Nodes have two pointers: next and prev. You can traverse forward and backward. (Like a web browser: back and forward buttons).
- Circular Linked List: The last node points back to the first node instead of nullptr. (Like a Monopoly board or a music playlist on "repeat all").

### Why not just use std::vector?
- Insertion/Deletion: In a vector, inserting at the beginning is $O(N)$. In a Linked List, it is $O(1)$ because you just update a couple of pointers.
- Dynamic Size: Vectors occasionally need to reallocate and copy their entire contents when they run out of capacity. Linked lists just allocate a new node on the heap whenever needed.
- Memory: Vectors require contiguous memory. If you need 1GB of RAM, the OS must find a single 1GB block. A linked list can use 1,000 scattered 1MB blocks.

## 4. Mental Model
- Singly Linked List = A Scavenger Hunt: You are given the first clue (the head). The clue says, "The next clue is hidden at location X." You go to X, find the next clue, which says, "Go to location Y." You continue until a clue says, "End of hunt" (nullptr). You cannot skip to clue #5 without finding clues 1 through 4 first.
- The "Losing the List" Trap: Imagine you are holding a physical chain. You want to unlink the middle link. If you let go of the chain before you unhook the middle link, the rest of the chain falls to the floor and is lost forever. In code, if you overwrite a next pointer before saving it to a temporary variable, you lose the rest of the list.

## 5. Visual Intuition

### Singly Linked List Memory Layout

```cpp
Head
  |
  v
+---+---+     +---+---+     +---+---+     +---+------+
| 1 | *-+---> | 2 | *-+---> | 3 | *-+---> | 4 | NULL |
+-------+     +-------+     +-------+     +----------+
  (Node A)      (Node B)      (Node C)      (Node D)
```

Notice how Node A might be at memory address 0x100, and Node B is at 0x8F4. They are scattered, but the pointers connect them logically.

### The Fast & Slow Pointers (Tortoise and Hare)

To find the middle of a list, we don't count the length and divide by 2. We use two pointers:
- Slow moves 1 step at a time.
- Fast moves 2 steps at a time. When Fast reaches the end, Slow will be exactly in the middle!

```cpp
Step 1:   S       F
          |       |
[1] -> [2] -> [3] -> [4] -> [5]

Step 2:        S            F
               |            |
[1] -> [2] -> [3] -> [4] -> [5]
```

## 6. C++ Implementation

Let's build a robust Singly Linked List and implement the two most critical algorithms: Reversal and Cycle Detection.

```cpp
#include <iostream>
using namespace std;

// --- 1. THE NODE STRUCTURE ---
struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

// --- 2. REVERSING A LINKED LIST (Iterative) ---
// Time: O(N), Space: O(1)
ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr; // The new "end" of the list
    ListNode* curr = head;    // The node we are currently processing

    while (curr != nullptr) {
        ListNode* nextNode = curr->next; // 1. SAVE the next node (CRITICAL!)
        curr->next = prev;               // 2. REVERSE the pointer
        prev = curr;                     // 3. MOVE prev forward
        curr = nextNode;                 // 4. MOVE curr forward
    }
    return prev; // prev is the new head
}

// --- 3. DETECTING A CYCLE (Floyd's Tortoise & Hare) ---
// Time: O(N), Space: O(1)
bool hasCycle(ListNode* head) {
    if (head == nullptr || head->next == nullptr) return false;

    ListNode* slow = head;
    ListNode* fast = head;

    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;        // Moves 1 step
        fast = fast->next->next;  // Moves 2 steps

        if (slow == fast) {       // They met! A cycle exists.
            return true;
        }
    }
    return false; // Fast hit the end (nullptr), so no cycle.
}

// --- 4. HELPER: Print List ---
void printList(ListNode* head) {
    ListNode* curr = head;
    while (curr != nullptr) {
        cout << curr->val << " -> ";
        curr = curr->next;
    }
    cout << "nullptr\n";
}
```

## 7. Dry Run: Reversing the List

Let's trace reverseList on a small list: 1 -> 2 -> 3 -> nullptr.

Step

```cpp
curr
```

nextNode (saved)

curr->next becomes

prev becomes

curr becomes

List State (Logically)

Init

```cpp
1
```

-

-

```cpp
nullptr
1
1 -> 2 -> 3
```

1

```cpp
1
2
nullptr
1
2
nullptr <- 1 2 -> 3
```

2

```cpp
2
3
1
2
3
nullptr <- 1 <- 2 3
```

3

```cpp
3
nullptr
2
3
nullptr
nullptr <- 1 <- 2 <- 3
```

End

```cpp
nullptr
```

-

-

```cpp
3
```

-

Loop terminates. Return prev (3).

Notice Step 1: If we didn't save nextNode = 2 before changing 1->next to nullptr, we would have lost the address of 2 forever!

## 8. Complexity Analysis

Operation

Singly Linked List

Doubly Linked List

std::vector (for comparison)

Access by Index

$O(N)$

$O(N)$

$O(1)$

Insert at Head

$O(1)$

$O(1)$

$O(N)$

Insert at Tail

$O(1)$* / $O(N)$**

$O(1)$

$O(1)$*

Delete a Node

$O(N)$ to find, $O(1)$ to unlink

$O(N)$ to find, $O(1)$ to unlink

$O(N)$

Space

$O(N)$ + pointer overhead

$O(N)$ + 2 pointers overhead

$O(N)$ (contiguous)

*Assuming we maintain a tail pointer. **Amortized $O(1)$ for vectors.

## 9. Edge Cases

Linked lists are notorious for edge cases. Always ask yourself:
- The Empty List: What if head == nullptr? Does my code crash when I try to access head->val?
- The Single Node: What if the list has only one node? Does my reversal or deletion logic break when head->next is nullptr?
- Deleting the Head: If you delete the first node, the head pointer itself changes. You must pass the head pointer by reference (ListNode*& head) or return the new head.
- Even vs. Odd Length: In Fast/Slow pointer problems, an even-length list will cause fast to land exactly on nullptr. An odd-length list will cause fast->next to be nullptr. Your while loop condition must handle both: while (fast != nullptr && fast->next != nullptr).

## 10. Common Mistakes
- Losing the Rest of the List:// MISTAKE:
curr->next = prev; 
curr = curr->next; // BUG! curr->next is now prev. You moved backwards!

// FIX: Always use a temporary variable.
ListNode* temp = curr->next;
curr->next = prev;
curr = temp;
- Infinite Loops in Cycle Detection: Forgetting to advance both pointers, or advancing fast by 3 steps instead of 2. They will never meet, or fast will skip over nullptr and cause a segmentation fault.
- Forgetting to Update prev in DLL: When inserting into a Doubly Linked List, beginners often update the next pointers but forget to update the prev pointer of the surrounding nodes, breaking backward traversal.
- Memory Leaks: In C++, if you delete a node, you must ensure no other nodes are pointing to it, and you should technically delete the node to free the heap memory (though in interviews, garbage collection is often assumed, it's good practice to know).

## 11. Pattern Recognition

The Linked List Toolkit:
- "Find the middle of the list" $\rightarrow$ Fast & Slow Pointers. (Slow moves 1, Fast moves 2).
- "Is there a cycle?" $\rightarrow$ Fast & Slow Pointers (Floyd's). If they meet, there's a cycle.
- "Reverse the list" $\rightarrow$ 3-Pointer Technique (prev, curr, next).
- "Merge two sorted lists" / "Add two numbers" $\rightarrow$ Dummy Node (Sentinel). Create a fake head node to avoid writing special if/else logic for the very first insertion.
- "Delete the N-th node from the end" $\rightarrow$ Two Pointers with a Gap. Move fast ahead by $N$ steps. Then move slow and fast together. When fast hits the end, slow is at the right spot.

## 12. Practice Problems

Beginner
- Print & Count: Write a function to print all elements and count the total number of nodes in a SLL.
- Search: Write a function to check if a specific integer exists in the list.

Easy 3. Middle Node: Find and return the middle node of a SLL. (If even, return the second middle). 4. Remove Duplicates: Given a sorted SLL, delete all duplicates so that each element appears only once.

Medium 5. Reverse Linked List: Implement both iterative and recursive reversal. 6. Linked List Cycle II: Given a list with a cycle, return the node where the cycle begins. (Requires math based on Floyd's algorithm). 7. Remove N-th Node From End: Remove the $N$-th node from the end of the list and return the head. 8. Merge Two Sorted Lists: Splice together two sorted linked lists into one sorted list. (Use a Dummy Node!).

Hard 9. Reverse Nodes in k-Group: Reverse the nodes of the list $k$ at a time. If the remaining nodes are less than $k$, leave them as is. 10. Copy List with Random Pointer: A linked list has an additional random pointer that points to any node in the list (or nullptr). Return a "deep copy" of the list.

Challenge 11. Flatten a Multilevel Doubly Linked List: You are given a DLL where some nodes have a child pointer to another DLL. Flatten the list so all nodes appear in a single-level DLL.

## 13. Interview Questions
- Core Concept: "What is the difference between an array and a linked list? When would you strictly choose a linked list over a std::vector in a real system?"
- Algorithm: "Explain how Floyd’s Cycle-Finding algorithm works. Why do the fast and slow pointers guarantee to meet if a cycle exists?"
- Edge Cases: "I asked you to delete a node from a Singly Linked List, but I only gave you a pointer to the node to be deleted (not the head). How do you do it?" (Answer: Copy the next node's data into the current node, and delete the next node. "Trick" question, but tests out-of-the-box thinking).
- Complexity: "What is the space complexity of reversing a linked list recursively vs iteratively?" (Answer: Iterative is $O(1)$, Recursive is $O(N)$ due to the call stack).

## 14. Real-World Applications
- Memory Management (OS): Operating systems keep track of free memory blocks using a Linked List (the "Free List"). When a program requests memory, the OS traverses the list to find a large enough block, splits it, and unlinks it.
- Music Playlists (Spotify/Apple Music): The "Up Next" queue is a linked list. Adding a song to the front or back is $O(1)$. The "Shuffle" or "Repeat" feature is easily modeled using a Circular Linked List.
- Browser History: The "Back" and "Forward" buttons in Chrome/Safari are powered by a Doubly Linked List. Every time you click a link, a new node is added. Clicking "Back" just moves the current pointer to prev.
- Hash Tables (Collision Resolution): When two keys hash to the same index in a Hash Map, the standard way to handle it (Chaining) is to store a Singly Linked List at that index.

## 15. Unit Summary
- Linked Lists store data in non-contiguous memory nodes connected by pointers.
- Singly Linked Lists move forward; Doubly Linked Lists move forward and backward; Circular Lists loop infinitely.
- Access is $O(N)$, but Insertion/Deletion at a known position is $O(1)$.
- Reversal requires 3 pointers (prev, curr, next) and strict ordering to avoid losing the list.
- Fast & Slow Pointers are the ultimate hack for finding the middle, detecting cycles, and finding gaps.
- Dummy Nodes eliminate edge-case headaches when modifying the head of a list.
- Always handle the Empty List and Single Node edge cases first.

## 16. Memory Tricks
- The Reversal Dance: "Save Next, Point Back, Move Prev, Move Curr."
- Tortoise and Hare: "Slow takes 1 step, Fast takes 2. If they meet, it's a cheat (cycle)."
- The Dummy Node: "When in doubt, add a fake head. It saves you from writing if (head == nullptr) five times."
- Pointer Loss: "Never break a bridge before you've built the new one." (Always save curr->next before overwriting it).

## 17. YouTube Lesson Mapping

Playlist Title: Linked Lists Masterclass: Pointers, Reversal & Cycles
- Video 1: "Linked Lists Explained: Why Arrays Aren't Always the Answer"
- Video 2: "The 3-Pointer Reversal Trick (Stop Losing Your List!)"
- Video 3: "Fast & Slow Pointers: The Tortoise and the Hare Pattern"
- Coding Session: "Live Coding: Merge Two Sorted Lists using a Dummy Node"
- Problem Solving Session: "Detecting Cycles & Finding the Start Node (Floyd's Algorithm Deep Dive)"
- Short-Form Ideas: "The #1 Linked List Bug Beginners Make", "How to reverse a list in 4 lines of code", "Why Fast & Slow pointers always meet".
- Homework: Draw the "Reverse Nodes in k-Group" pointer manipulations on paper before writing a single line of C++.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-12-linked-lists/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-12-linked-lists/singly-vs-doubly
- /learn/cpp-logic/unit-12-linked-lists/reversal-pattern
- /learn/cpp-logic/unit-12-linked-lists/fast-slow-pointers
- /learn/cpp-logic/unit-12-linked-lists/dummy-node-technique
- Interactive Elements:
- "Pointer Visualizer": An interactive canvas where users write C++ pointer reassignments (e.g., A->next = B) and watch the arrows update in real-time. If they cause a memory leak or infinite loop, the visualizer turns red.
- "Tortoise & Hare Simulator": A visual race track where users can adjust the speed of the Slow and Fast pointers to see how they catch each other inside a circular track.
- Navigation:
- Previous: Unit 11 - STL Containers
- Next: Unit 13 - Stacks, Queues, Deques & Monotonic Structures

End of Unit 12.

*You have conquered the pointer maze. You can now manipulate scattered memory with precision. But what happens when we restrict how we access data? What if we can only add to the top, or remove from the bottom? In the next unit, we explore the restricted access patterns that power everything from browser history to stock market tickers. To continue to UNIT 13 — Stacks, Queues, Deques & Monotonic Structures, please reply with "Next".*

## Learning Objectives (recorded)

- Design and implement Singly, Doubly, and Circular Linked Lists from scratch.
- Perform core operations: Traversal, Insertion, Deletion, and Searching.
- Master the Iterative and Recursive Reversal of a linked list.
- Implement Floyd’s Cycle-Finding Algorithm (The Tortoise and the Hare).
- Use the Fast and Slow Pointer technique to find the middle node and detect cycles.
- Utilize the Dummy Node (Sentinel) pattern to simplify edge cases in list manipulation.
- Visualize pointer reassignments on paper to prevent "losing" the rest of the list.

## Key Takeaways (recorded)

- Linked Lists store data in non-contiguous memory nodes connected by pointers.
- Singly Linked Lists move forward; Doubly Linked Lists move forward and backward; Circular Lists loop infinitely.
- Access is $O(N)$, but Insertion/Deletion at a known position is $O(1)$.
- Reversal requires 3 pointers (prev, curr, next) and strict ordering to avoid losing the list.
- Fast & Slow Pointers are the ultimate hack for finding the middle, detecting cycles, and finding gaps.
- Dummy Nodes eliminate edge-case headaches when modifying the head of a list.
- Always handle the Empty List and Single Node edge cases first.

