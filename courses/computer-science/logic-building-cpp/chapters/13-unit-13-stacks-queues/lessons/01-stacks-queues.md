---
lesson_id: LOGIC-BUILDING-CPP-CH13-L01
title: "Stacks, Queues & Monotonic Structures"
chapter_id: LOGIC-BUILDING-CPP-CH13
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "INTERMEDIATE"
estimated_minutes: 46
order: 1
tags: "stack, queue, monotonic, deque"
original_slug: "stacks-queues"
---

**Summary.** LIFO, FIFO, and monotonic stack/queue patterns.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Apply Stack (LIFO) and Queue (FIFO) logic to solve parsing and simulation problems.
- Utilize a Deque to optimize sliding window problems.
- Master the Monotonic Stack pattern to find the "Next Greater" or "Next Smaller" elements in $O(N)$ time.
- Understand Amortized Analysis to prove why a nested-looking loop is actually $O(N)$.
- Implement the Monotonic Deque (Sliding Window Maximum) to track extremes in a moving window.
- Avoid the critical trap of storing values instead of indices in monotonic structures.

---

# Unit 13: Stacks, Queues, Deques & Monotonic Structures

Welcome to the unit where we transform basic containers into algorithmic superpowers.

In Unit 11, you learned the syntax of Stacks, Queues, and Deques. But knowing how to use a push() and pop() is like knowing how to hold a hammer. In this unit, we learn how to build a house.

We will tackle classic parsing problems (like balancing parentheses) and then dive into one of the most beautiful and frequently tested patterns in software engineering interviews: The Monotonic Stack. This pattern will allow you to solve seemingly impossible $O(N^2)$ array problems in a blazing-fast $O(N)$ time.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Apply Stack (LIFO) and Queue (FIFO) logic to solve parsing and simulation problems.
- Utilize a Deque to optimize sliding window problems.
- Master the Monotonic Stack pattern to find the "Next Greater" or "Next Smaller" elements in $O(N)$ time.
- Understand Amortized Analysis to prove why a nested-looking loop is actually $O(N)$.
- Implement the Monotonic Deque (Sliding Window Maximum) to track extremes in a moving window.
- Avoid the critical trap of storing values instead of indices in monotonic structures.

## 2. Why This Matters

If you apply for a job at Amazon, Google, or a high-frequency trading firm, you will almost certainly face a "Monotonic Stack" or "Sliding Window" question.

Why? Because these patterns test your ability to eliminate redundant work. A junior developer uses nested loops to compare every element to every other element. A senior engineer uses a Monotonic Stack to remember only the "useful" elements, discarding the rest. This unit teaches you how to think about data retention and elimination.

## 3. Concept Explanation

### The Basics: LIFO and FIFO
- Stack (LIFO - Last In, First Out): The last item added is the first one removed. Think of a stack of plates. Used for reversing, backtracking, and parsing.
- Queue (FIFO - First In, First Out): The first item added is the first one removed. Think of a line at a grocery store. Used for processing in order and breadth-first search.
- Deque (Double-Ended Queue): Allows insertion and deletion at both ends. It is the ultimate hybrid, serving as the underlying structure for both std::stack and std::queue in C++.

### The Monotonic Stack Pattern

A Monotonic Stack is a standard stack with one strict rule: The elements inside the stack must always be strictly increasing or strictly decreasing from bottom to top.

When a new element arrives, we check it against the top of the stack.
- If it violates the rule (e.g., we want an increasing stack, but the new element is smaller), we pop elements from the stack until the rule is restored.
- The Magic: The exact moment we pop an element, the new incoming element is its "Next Greater Element"!

### The Monotonic Deque (Sliding Window)

Similar to the stack, but applied to a Deque. As a "window" of size $K$ slides across an array, we maintain a deque of indices where the corresponding values are strictly decreasing. This allows us to find the maximum element in any sliding window in $O(1)$ time.

## 4. Mental Model
- The Monotonic Stack = The "Tallest Person in the Room" Analogy: Imagine a line of people of varying heights standing in a dark room, all facing a wall.
- Person A is 5ft tall. Person B is 4ft tall, standing directly behind A.
- Because B is shorter than A, B's view of the wall is completely blocked by A.
- If we are looking for the "Next taller person blocking the view", B is blocked by A.
- If Person C (6ft) walks in behind B, C is taller than B. B is no longer the "tallest" blocking the view for anyone behind C. We can completely forget about B! We only care about A and C now.
- This is exactly how a Monotonic Stack works. It pops the "shorter" people because they are no longer relevant.

## 5. Visual Intuition: Next Greater Element

Problem: Given [2, 1, 2, 4, 3], find the next greater element for each number.

```cpp
Array: [ 2, 1, 2, 4, 3 ]
Result:[ _, _, _, _, _ ] (Initialize with -1)
Stack: [] (Stores INDICES, not values!)

i=0, val=2: Stack empty. Push index 0.
            Stack: [0(2)]

i=1, val=1: 1 < 2. Rule maintained. Push index 1.
            Stack: [0(2), 1(1)]

i=2, val=2: 2 > 1. Violation! 
            Pop index 1. The "Next Greater" for arr[1] is 2.
            Result[1] = 2.
            Now top is 0(2). 2 is not > 2. Stop popping. Push index 2.
            Stack: [0(2), 2(2)]

i=3, val=4: 4 > 2. Violation!
            Pop index 2. Result[2] = 4.
            Pop index 0. Result[0] = 4.
            Stack empty. Push index 3.
            Stack: [3(4)]

i=4, val=3: 3 < 4. Rule maintained. Push index 4.
            Stack: [3(4), 4(3)]

End of array. Pop remaining and assign -1.
Result[4] = -1, Result[3] = -1.

Final Result: [4, 2, 4, -1, -1]
```

Notice how we never compared an element to everything before it. We only compared it to the "useful" elements left in the stack!

## 6. C++ Implementation

Let's implement the Next Greater Element using a Monotonic Stack.

```cpp
#include <iostream>
#include <vector>
#include <stack>

using namespace std;

vector<int> nextGreaterElement(const vector<int>& nums) {
    int n = nums.size();
    vector<int> result(n, -1); // Default to -1 if no greater element exists
    stack<int> st;             // Monotonic stack storing INDICES

    for (int i = 0; i < n; i++) {
        // While stack is not empty AND current element is greater than 
        // the element at the index stored at the top of the stack
        while (!st.empty() && nums[st.top()] < nums[i]) {
            int idx = st.top();
            st.pop();
            result[idx] = nums[i]; // nums[i] is the "Next Greater" for nums[idx]
        }
        st.push(i); // Push the current index
    }

    return result;
}

int main() {
    vector<int> nums = {2, 1, 2, 4, 3};
    vector<int> res = nextGreaterElement(nums);

    cout << "Array: [ ";
    for (int num : nums) cout << num << " ";
    cout << "]\nNGE:   [ ";
    for (int num : res) cout << num << " ";
    cout << "]\n";

    return 0;
}
```

## 7. Dry Run: Amortized Analysis

Why is the while loop inside the for loop not $O(N^2)$? Let's count the exact operations for an array of size $N$.
- Every element is pushed onto the stack exactly once. (Total pushes = $N$).
- Every element is popped from the stack at most once. (Total pops $\le N$).
- Therefore, the total number of stack operations across the entire execution of the algorithm is at most $2N$.
- $2N$ operations simplifies to $O(N)$ time complexity.

This is called Amortized Analysis. Even though the inner while loop might run $N$ times in a single iteration, it can only do so if the stack was full, which means it won't run again for a long time. The average cost per element is $O(1)$.

## 8. Complexity Analysis

Pattern

Time Complexity

Space Complexity

Use Case

Standard Stack/Queue

$O(N)$

$O(N)$

Parsing, BFS/DFS, Simulation

Monotonic Stack

$O(N)$ (Amortized)

$O(N)$

Next Greater/Smaller, Histograms

Monotonic Deque

$O(N)$ (Amortized)

$O(K)$

Sliding Window Maximum/Minimum

## 9. Edge Cases
- Strictly Decreasing Array: [5, 4, 3, 2, 1]. The while loop condition nums[st.top()] < nums[i] will never be true. The stack will just grow to size $N$. All results will be -1. The code handles this perfectly.
- Strictly Increasing Array: [1, 2, 3, 4, 5]. The while loop will trigger on every single iteration, popping the previous element. The stack will never hold more than 1 element. Results will be [2, 3, 4, 5, -1].
- Duplicate Elements: [2, 2, 2]. If you use < (strictly less than), duplicates won't pop each other. If you want the "Next Greater or Equal", change the condition to <=.
- Empty Input: Always check if (nums.empty()) return {}; at the start of your function.

## 10. Common Mistakes
- Storing Values Instead of Indices:
- Mistake: stack<int> st; st.push(nums[i]);
- Why it fails: If you have duplicates (e.g., [2, 2]), you won't know which 2 you are popping, and you won't know where to put the answer in the result array.
- Fix: Always store indices. st.push(i);
- Forgetting to Initialize the Result Array:
- If an element doesn't have a "Next Greater", it should remain -1. If you don't initialize result with -1, it will contain garbage memory values.
- Using std::stack for Sliding Window:
- A standard stack only lets you access the top. A sliding window requires you to remove elements from the front (as they slide out of the window) and the back (to maintain monotonicity). You must use std::deque for a Monotonic Queue.

## 11. Pattern Recognition

Memorize these triggers. They are guaranteed to appear in interviews.
- "Find the next greater/smaller element" $\rightarrow$ Monotonic Stack.
- "Evaluate a mathematical expression / Balance parentheses" $\rightarrow$ Standard Stack.
- "Find the maximum/minimum in a sliding window of size K" $\rightarrow$ Monotonic Deque.
- "Find the largest rectangular area in a histogram" $\rightarrow$ Monotonic Stack (Find next smaller on left and right for every bar).
- "Implement a Queue using Stacks" $\rightarrow$ Two Stacks (One for input, one for output).

## 12. Practice Problems

Beginner
- Valid Parentheses: Given a string containing just ()[]{}, determine if it is valid. (Use a Stack).
- Implement Queue using Stacks: Implement a FIFO queue using only two LIFO stacks.

Easy 3. Min Stack: Design a stack that supports push, pop, top, and getMin all in $O(1)$ time. 4. Baseball Game: Evaluate a list of string operations representing a baseball game score (using a Stack).

Medium 5. Daily Temperatures: Given an array of daily temperatures, return an array where each element is the number of days you have to wait until a warmer temperature. (Classic Monotonic Stack). 6. Next Greater Element II (Circular Array): Find the next greater number for every element in a circular array. (Hint: Traverse the array twice, or use modulo arithmetic i % n). 7. Evaluate Reverse Polish Notation: Evaluate an array of strings representing an expression in Reverse Polish Notation (e.g., ["2", "1", "+", "3", "*"]).

Hard 8. Sliding Window Maximum: Given an array and a window size k, return the maximum element in every sliding window. (Requires a Monotonic Deque). 9. Largest Rectangle in Histogram: Given an array of bar heights, find the area of the largest rectangle that can be formed. (Requires finding the "Next Smaller Element" on both the left and right). 10. Trapping Rain Water: Given an elevation map, compute how much water it can trap. (Can be solved with a Monotonic Stack, though Two Pointers is also common).

Challenge 11. Sum of Subarray Minimums: Find the sum of the minimum element of all possible contiguous subarrays. (Requires a Monotonic Stack to find the "span" of influence for each element).

## 13. Interview Questions
- Amortized Analysis: "Your Monotonic Stack code has a while loop inside a for loop. Doesn't that make it $O(N^2)$? Prove to me why it is $O(N)$."
- Design: "How would you design a system that constantly receives stock prices and needs to instantly return the 'maximum price in the last 5 minutes'?" (Answer: Monotonic Deque / Sliding Window Maximum).
- Variations: "How would you modify the Next Greater Element code to find the Next Greater Element to the Left instead of the Right?" (Answer: Iterate the array backwards, or change the logic to pop when nums[i] > nums[st.top()] while iterating forwards).
- Internals: "Why does std::stack in C++ not allow iteration? What is the underlying container?" (Answer: It enforces the LIFO abstraction. Under the hood, it defaults to std::deque).

## 14. Real-World Applications
- Stock Trading Platforms: The "Next Greater Element" pattern is used to trigger price alerts. "Alert me when AAPL goes above $150." The system uses a monotonic structure to efficiently track pending alerts as the price stream updates.
- Browser History & Undo/Redo: The "Back" button is a Stack. When you click a link, the current page is pushed. When you click "Back", it is popped. "Undo" in Word/Photos is exactly the same: every action is pushed to a stack.
- CPU Task Scheduling: Operating systems use Queues to manage processes waiting for CPU time. The printer spooler uses a Queue to print documents in the exact order they were received.
- Financial Analytics: Calculating the "Moving Average" or "Maximum Drawdown" over a rolling 30-day window in a trading algorithm relies heavily on Sliding Window (Deque) techniques to maintain $O(1)$ updates per new data point.

## 15. Unit Summary
- Stacks (LIFO) are for reversing, backtracking, and parsing. Queues (FIFO) are for ordered processing and BFS.
- Monotonic Stack maintains elements in strictly increasing/decreasing order. It is the ultimate tool for "Next Greater/Smaller" problems.
- Always store indices in a Monotonic Stack, not values.
- Amortized Analysis proves that Monotonic Stack operations are $O(N)$, not $O(N^2)$, because each element is pushed and popped at most once.
- Monotonic Deque is used for Sliding Window Maximum/Minimum, allowing $O(1)$ retrieval of the extreme value in a moving window.
- Never use a standard stack when you need to remove elements from the front (use deque).

## 16. Memory Tricks
- LIFO vs FIFO: Last In First Out = Undo button. First In First Out = Line at a store.
- Monotonic Stack Rule: "Store Indices, Pop Violators."
- Amortized $O(N)$: "Pushed once, popped once. Total work is $2N$."
- Sliding Window Extremes: "Need max/min in a window? Don't sort. Use a Monotonic Deque."

## 17. YouTube Lesson Mapping

Playlist Title: Stacks, Queues & The Monotonic Superpower
- Video 1: "Stacks & Queues: Parsing Parentheses & Implementing Queue with Stacks"
- Video 2: "The Monotonic Stack: Solving $O(N^2)$ Problems in $O(N)$ Time"
- Video 3: "Amortized Analysis: Proving the Monotonic Stack is $O(N)$"
- Coding Session: "Live Coding: Daily Temperatures & Next Greater Element"
- Problem Solving Session: "Sliding Window Maximum using a Monotonic Deque"
- Short-Form Ideas: "Why you must store INDICES in a stack", "The Tallest Person analogy", "Stack vs Queue in 60 seconds".
- Homework: Solve "Largest Rectangle in Histogram" and draw the monotonic stack states on paper for every step.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-13-stacks-queues/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-13-stacks-queues/parsing-and-simulation
- /learn/cpp-logic/unit-13-stacks-queues/monotonic-stack-pattern
- /learn/cpp-logic/unit-13-stacks-queues/amortized-analysis-explained
- /learn/cpp-logic/unit-13-stacks-queues/monotonic-deque-sliding-window
- Interactive Elements:
- "Monotonic Stack Visualizer": Input an array, and watch the algorithm push and pop indices in real-time, highlighting the "Next Greater" connections with arrows.
- "Sliding Window Deque": Drag a window across an array and watch the deque maintain the maximum element at its front.
- Navigation:
- Previous: Unit 12 - Linked Lists
- Next: Unit 14 - Hashing, Maps & Frequency-Based Problem Solving

End of Unit 13.

*You have mastered the art of restricted access and monotonic ordering. You can now look at an array and instantly see the "Next Greater" relationships. But what if we need to find relationships based on exact values, frequencies, or arbitrary keys? For that, we need the ultimate lookup tool. To continue to UNIT 14 — Hashing, Maps & Frequency-Based Problem Solving, please reply with "Next".*

## Learning Objectives (recorded)

- Apply Stack (LIFO) and Queue (FIFO) logic to solve parsing and simulation problems.
- Utilize a Deque to optimize sliding window problems.
- Master the Monotonic Stack pattern to find the "Next Greater" or "Next Smaller" elements in $O(N)$ time.
- Understand Amortized Analysis to prove why a nested-looking loop is actually $O(N)$.
- Implement the Monotonic Deque (Sliding Window Maximum) to track extremes in a moving window.
- Avoid the critical trap of storing values instead of indices in monotonic structures.

## Key Takeaways (recorded)

- Stacks (LIFO) are for reversing, backtracking, and parsing. Queues (FIFO) are for ordered processing and BFS.
- Monotonic Stack maintains elements in strictly increasing/decreasing order. It is the ultimate tool for "Next Greater/Smaller" problems.
- Always store indices in a Monotonic Stack, not values.
- Amortized Analysis proves that Monotonic Stack operations are $O(N)$, not $O(N^2)$, because each element is pushed and popped at most once.
- Monotonic Deque is used for Sliding Window Maximum/Minimum, allowing $O(1)$ retrieval of the extreme value in a moving window.
- Never use a standard stack when you need to remove elements from the front (use deque).

