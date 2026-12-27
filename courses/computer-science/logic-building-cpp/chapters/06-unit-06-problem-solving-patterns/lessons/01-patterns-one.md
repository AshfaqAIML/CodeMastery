---
lesson_id: LOGIC-BUILDING-CPP-CH06-L01
title: "Classic Problem-Solving Patterns"
chapter_id: LOGIC-BUILDING-CPP-CH06
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "INTERMEDIATE"
estimated_minutes: 50
order: 1
tags: "two pointer, sliding window, gcd, lcm, patterns"
original_slug: "patterns-one"
---

**Summary.** Two pointers, sliding window, and number theory.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Identify and apply the Frequency Counting pattern to optimize lookups.
- Implement the Running Sum / Prefix Sum pattern to answer range queries in $O(1)$ time.
- Master the Two-Variable Traversal (Two Pointers) pattern to eliminate nested loops.
- Use Min/Max Tracking to maintain state efficiently in a single pass.
- Apply Boundary Tracking for subarray and substring problems.
- Contrast a "Naive" (brute-force) solution with an "Optimized" (pattern-based) solution.
- Articulate why a pattern works and when to apply it.

---

# Unit 6: Problem-Solving Patterns I: Numbers, Arrays & Strings

Welcome to the turning point of this book.

Up until now, you have been learning the tools of programming: variables, loops, functions, and arrays. But knowing how to use a hammer doesn't make you a master carpenter. A master carpenter looks at a piece of wood and immediately knows which tool to use and why.

In this unit, we shift our focus from syntax to pattern recognition. You will learn the foundational mental models that professional software engineers use to solve unfamiliar problems. When you recognize a pattern, you stop guessing and start engineering.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Identify and apply the Frequency Counting pattern to optimize lookups.
- Implement the Running Sum / Prefix Sum pattern to answer range queries in $O(1)$ time.
- Master the Two-Variable Traversal (Two Pointers) pattern to eliminate nested loops.
- Use Min/Max Tracking to maintain state efficiently in a single pass.
- Apply Boundary Tracking for subarray and substring problems.
- Contrast a "Naive" (brute-force) solution with an "Optimized" (pattern-based) solution.
- Articulate why a pattern works and when to apply it.

## 2. Why This Matters

In a coding interview at Amazon, Flipkart, or Microsoft, the interviewer does not care if you can write a for loop. They care if you can look at a problem and say, "Ah, this is a variation of the Two Pointer pattern," or "I can optimize this $O(N^2)$ brute-force solution to $O(N)$ using a Frequency Map."

Pattern recognition is the bridge between a junior developer who writes code that barely works, and a senior engineer who writes code that is elegant, efficient, and scalable. This unit builds that bridge.

## 3. Concept Explanation

We will focus on four foundational patterns that solve 80% of beginner-to-intermediate array and string problems.

### Pattern 1: Frequency Counting (The "Bucket" Method)

Instead of searching for an item repeatedly (which is slow), you iterate through the data once and record how many times each item appears in a separate data structure (like an array or hash map).
- Why it works: It trades a little bit of extra memory (space) for a massive reduction in time. You do the heavy lifting upfront.

### Pattern 2: Running Sum / Prefix Sum

If you need to calculate the sum of elements between index i and j multiple times, calculating it from scratch every time is $O(N)$. A Prefix Sum array precomputes the cumulative sum up to every index.
- Why it works: The sum of any range [i, j] can then be found in $O(1)$ time using a simple subtraction: prefix[j] - prefix[i-1].

### Pattern 3: Two-Variable Traversal (Two Pointers)

Instead of using nested loops (one loop inside another, resulting in $O(N^2)$ time), you use two variables (pointers or indices) that traverse the data structure. They can move toward each other (from opposite ends) or in the same direction (fast and slow).
- Why it works: It reduces a quadratic $O(N^2)$ operation into a linear $O(N)$ operation by intelligently skipping unnecessary comparisons.

### Pattern 4: Min/Max Tracking (State Maintenance)

Instead of sorting an array to find the maximum or minimum (which takes $O(N \log N)$ time), you maintain a max_val or min_val variable and update it as you traverse the array once.
- Why it works: You only need to see each element once to know if it's the new extreme. Sorting is overkill for simple extrema.

## 4. Mental Model: The Pattern Toolbox

Imagine you are a mechanic.
- If a customer says, "My car is making a squeaking noise when I brake," you don't randomly replace the engine. You recognize the pattern (squeaking + braking) and reach for the tool (inspect brake pads).
- In coding: If the problem says, "Find if two numbers in an array add up to a target," you shouldn't write nested loops. You recognize the pattern (pair sum) and reach for the tool (Frequency Map / Hash Set).

Your new workflow:
- Read the problem.
- Ask: "What are the constraints? What am I being asked to find?"
- Match it to a pattern in your toolbox.
- Implement the pattern.

## 5. Visual Intuition

### Visualizing Prefix Sum

Array: [3, 1, 4, 2, 5] We want the sum of elements from index 1 to 3 (i.e., 1 + 4 + 2 = 7).

```cpp
Original Array:  [ 3,  1,  4,  2,  5 ]
Prefix Sum Array:[ 3,  4,  8, 10, 15 ]  (Each element is the sum of all previous)

To get sum from index 1 to 3:
Take prefix[3] (which is 10) 
Minus prefix[0] (which is 3, the sum before index 1)
10 - 3 = 7. 
Done in O(1) time!
```

### Visualizing Two Pointers (Meeting in the Middle)

Problem: Check if a string is a palindrome. String: "r a c e c a r"

```cpp
Left Pointer (L) starts at index 0. Right Pointer (R) starts at index 6.

Step 1: L='r', R='r'. Match! Move L right, R left.
Step 2: L='a', R='a'. Match! Move L right, R left.
Step 3: L='c', R='c'. Match! Move L right, R left.
Step 4: L='e', R='e'. Match! L and R cross. 
Result: It's a palindrome. We only touched each character once!
```

## 6. C++ Implementation

Let's solve a classic interview problem using the Two Pointer pattern, contrasting it with the naive approach.

Problem: Given a sorted array of integers and a target sum, find the indices of the two numbers that add up to the target. (Assume exactly one solution exists).

### The Naive Solution (Brute Force)

```cpp
// Time: O(N^2), Space: O(1)
vector<int> twoSumNaive(const vector<int>& nums, int target) {
    for (int i = 0; i < nums.size(); i++) {
        for (int j = i + 1; j < nums.size(); j++) {
            if (nums[i] + nums[j] == target) {
                return {i, j};
            }
        }
    }
    return {}; // Should not reach here per problem constraints
}
```

Why it's bad: If the array has 100,000 elements, the inner loop runs ~5 billion times. It will time out.

### The Optimized Solution (Two Pointers)

Because the array is sorted, we can use two pointers to intelligently narrow down the search space.

```cpp
#include <iostream>
#include <vector>
using namespace std;

vector<int> twoSumOptimized(const vector<int>& nums, int target) {
    int left = 0;                  // Pointer 1: Start of array
    int right = nums.size() - 1;   // Pointer 2: End of array

    while (left < right) {
        int currentSum = nums[left] + nums[right];

        if (currentSum == target) {
            return {left, right}; // Found it!
        } 
        else if (currentSum < target) {
            // Sum is too small. We need a bigger number.
            // Since the array is sorted, moving 'left' rightward increases the sum.
            left++;
        } 
        else {
            // currentSum > target. Sum is too big.
            // Moving 'right' leftward decreases the sum.
            right--;
        }
    }
    return {}; // No solution found
}

int main() {
    vector<int> numbers = {2, 7, 11, 15};
    int target = 9;
    vector<int> result = twoSumOptimized(numbers, target);

    if (!result.empty()) {
        cout << "Indices: " << result[0] << " and " << result[1] << endl;
    }
    return 0;
}
```

## 7. Dry Run

Let's trace twoSumOptimized with nums = {2, 7, 11, 15} and target = 18.

Step

```cpp
left
right
nums[left]
nums[right]
currentSum
```

Comparison to target (18)

Action

1

0

3

2

15

17

17 < 18 (Too small)

left++ (left becomes 1)

2

1

3

7

15

22

22 > 18 (Too big)

right-- (right becomes 2)

3

1

2

7

11

18

18 == 18 (Match!)

Return {1, 2}

Notice how we skipped checking 2+11 and 7+15 entirely because the sorted property allowed us to eliminate them logically. This is the power of patterns.

## 8. Complexity Analysis
- Naive Approach:
- Time: $O(N^2)$ (Nested loops).
- Space: $O(1)$ (No extra memory).
- Two Pointer Approach:
- Time: $O(N)$. In the worst case, the left and right pointers traverse the entire array once, meeting in the middle. $N$ steps total.
- Space: $O(1)$. We only use two integer variables (left and right), regardless of the array size.

Optimization achieved: We reduced the time complexity from quadratic to linear without using extra memory!

## 9. Edge Cases

Patterns break when we don't consider the edges of the data. Always ask:
- Empty or Single-Element Arrays: nums.size() < 2. The Two Pointer while (left < right) loop naturally handles this by not executing, returning {} safely.
- All Negative Numbers: nums = {-5, -2, -1}, target = -3. The logic holds perfectly because the sorted property (most negative to least negative) still applies.
- Duplicate Values: nums = {2, 2, 2, 3}, target = 4. The pointers will correctly identify the first and last 2.
- No Solution Exists: The loop terminates when left >= right, and the function safely returns an empty vector.

## 10. Common Mistakes
- Forgetting the Sorted Prerequisite: Two Pointers (meeting in the middle) only works reliably if the array is sorted. If the problem doesn't guarantee a sorted array, you must sort it first (adding $O(N \log N)$ time) or use a Frequency Map / Hash Set instead.
- Infinite Loops in Two Pointers: Forgetting to increment left or decrement right inside the while loop. The pointers will stay stuck, and the program will hang.
- Off-by-One in Prefix Sum: Calculating prefix[j] - prefix[i] instead of prefix[j] - prefix[i-1]. This accidentally includes the element at i-1 in the subtraction, yielding the wrong range sum.
- Modifying Input When Not Allowed: Some interview problems explicitly state "do not modify the input array." Sorting the array to use Two Pointers violates this. Always clarify constraints.

## 11. Pattern Recognition

Memorize these triggers. When you see the left side, think of the right side.
- "Find a pair/triplet that sums to X" $\rightarrow$ Two Pointers (if sorted) or Frequency Map / Hash Set (if unsorted).
- "Find the maximum/minimum of something in a single pass" $\rightarrow$ Min/Max Tracking (keep a running variable).
- "Answer multiple queries about the sum of a subarray" $\rightarrow$ Prefix Sum.
- "Count occurrences of characters/numbers" $\rightarrow$ Frequency Counting (Array of size 26 for letters, or unordered_map).
- "Check for symmetry (palindrome, mountain array)" $\rightarrow$ Two Pointers (start at both ends and move inward).

## 12. Practice Problems

Beginner
- Max Subarray Sum (Kadane's Intro): Given an array, find the contiguous subarray with the largest sum. (Use Min/Max tracking: keep a current_sum and a max_sum).
- Valid Palindrome: Use the Two Pointer pattern to check if a string is a palindrome, ignoring spaces and punctuation.

Easy 3. Move Zeroes: Given an array, move all 0s to the end while maintaining the relative order of non-zero elements. (Use a Two Pointer approach: one to iterate, one to track the position to place the next non-zero). 4. Running Sum of 1D Array: Given an array, return a new array where each element is the running sum up to that index (Prefix Sum).

Medium 5. Container With Most Water: Given an array of heights, find two lines that form a container with the most water. (Classic Two Pointer: start at ends, move the pointer with the shorter height inward). 6. Subarray Sum Equals K: Given an array and a target k, find the total number of continuous subarrays whose sum equals k. (Requires Prefix Sum + Frequency Map).

Hard 7. Trapping Rain Water: Given an elevation map (array of heights), compute how much water it can trap after raining. (Requires advanced Two Pointer or Prefix Max/Min arrays). 8. Product of Array Except Self: Given an array, return an array where each element is the product of all other elements. Constraint: Do not use division, and do it in $O(N)$ time. (Requires Prefix and Suffix products).

Challenge 9. Sliding Window Introduction: Given an array and a number k, find the maximum sum of any contiguous subarray of size k. (Think: instead of recalculating the sum every time, what happens to the sum when you "slide" the window one step to the right?).

## 13. Interview Questions
- Conceptual: "Explain the Two Pointer technique to me as if I were a junior developer. When does it fail?"
- Optimization: "I have a solution that uses nested loops and runs in $O(N^2)$ time. What are three patterns I could consider to optimize it to $O(N)$ or $O(N \log N)$?"
- Trade-offs: "When would you choose to use a Frequency Map (Hash Map) over sorting the array and using Two Pointers?" (Answer: When you cannot modify the input array, or when $O(N)$ time is strictly required and $O(N)$ space is acceptable).
- Debugging: "My Prefix Sum solution is giving me an 'Index Out of Bounds' error when querying the sum from index 0 to j. How do I fix the math?" (Answer: Handle the i=0 case separately, or use a prefix array of size N+1 with a leading 0).

## 14. Real-World Applications
- Financial Dashboards (Prefix Sum): When a fintech app (like Razorpay or PhonePe) shows your "Total Spending this Month" and you filter by "Week 2 to Week 3", the backend doesn't recalculate every transaction. It uses precomputed prefix sums to fetch the answer in milliseconds.
- Inventory Management (Frequency Counting): An e-commerce warehouse (like Flipkart) needs to know how many units of "Product X" are in each of its 50 zones. It iterates through the daily logs once, updating a frequency map, rather than scanning the logs 50 separate times.
- Database Query Optimization (Two Pointers): When a database merges two sorted indexes (e.g., finding users who are both "Premium" and "Active"), it uses a two-pointer merge algorithm ($O(N+M)$) instead of a nested loop join ($O(N \times M)$).

## 15. Unit Summary
- Pattern Recognition is the key to transitioning from a coder to a problem solver.
- Frequency Counting trades space for time to eliminate nested searches.
- Prefix Sum precomputes cumulative data to answer range queries in $O(1)$ time.
- Two Pointers eliminates nested loops by intelligently traversing sorted data from opposite ends or the same direction.
- Min/Max Tracking finds extremes in a single $O(N)$ pass without expensive sorting.
- Always validate your chosen pattern against the problem's constraints (e.g., is the array sorted? Can I use extra space?).

## 16. Memory Tricks
- Two Pointers: "Sorted? Think Two Pointers." If it's sorted, you have a map of the terrain; you don't need to check every single spot.
- Prefix Sum: "Sum of range [i, j] is Prefix[j] - Prefix[i-1]." (Remember the -1!).
- Frequency Map: "Need to count or find duplicates? Build a bucket."
- The Optimization Mantra: "Can I trade memory for speed? Can I sort to gain order? Can I track state in one pass?"

## 17. YouTube Lesson Mapping

Playlist Title: Algorithmic Patterns: Think Like an Engineer
- Video 1: "Stop Guessing: The 4 Patterns That Solve 80% of Array Problems"
- Video 2: "Two Pointers Explained: From $O(N^2)$ to $O(N)$ in One Step"
- Video 3: "The Magic of Prefix Sums: Answering Range Queries Instantly"
- Coding Session: "Live Coding: Container With Most Water (Two Pointers Deep Dive)"
- Problem Solving Session: "Solving 'Subarray Sum Equals K' (Combining Prefix Sum + Hash Maps)"
- Short-Form Ideas: "Why Nested Loops Are Killing Your Code", "The Prefix Sum -1 Trick", "Two Pointers: Left vs Right".
- Homework: Solve "Trapping Rain Water" using the Two Pointer approach and explain your logic in the comments.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-06-patterns/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-06-patterns/frequency-counting
- /learn/cpp-logic/unit-06-patterns/prefix-sum-technique
- /learn/cpp-logic/unit-06-patterns/two-pointers-meeting
- /learn/cpp-logic/unit-06-patterns/min-max-tracking
- Interactive Elements:
- "Pattern Matcher Quiz": A drag-and-drop game where users match problem descriptions to the correct algorithmic pattern.
- "Two Pointer Visualizer": An interactive array where users can step through the left and right pointers to see how the search space shrinks.
- Navigation:
- Previous: Unit 5 - Arrays, Strings & Fundamental Data Handling
- Next: Unit 7 - Time Complexity, Space Complexity & Performance Thinking

End of Unit 6.

*You now have a toolbox of patterns. But how do you know if your pattern is actually fast enough for a million users? In the next unit, we will learn the universal language of performance: Big-O Notation. To continue to UNIT 7 — Time Complexity, Space Complexity & Performance Thinking, please reply with "Next".*

## Learning Objectives (recorded)

- Identify and apply the Frequency Counting pattern to optimize lookups.
- Implement the Running Sum / Prefix Sum pattern to answer range queries in $O(1)$ time.
- Master the Two-Variable Traversal (Two Pointers) pattern to eliminate nested loops.
- Use Min/Max Tracking to maintain state efficiently in a single pass.
- Apply Boundary Tracking for subarray and substring problems.
- Contrast a "Naive" (brute-force) solution with an "Optimized" (pattern-based) solution.
- Articulate why a pattern works and when to apply it.

## Key Takeaways (recorded)

- Pattern Recognition is the key to transitioning from a coder to a problem solver.
- Frequency Counting trades space for time to eliminate nested searches.
- Prefix Sum precomputes cumulative data to answer range queries in $O(1)$ time.
- Two Pointers eliminates nested loops by intelligently traversing sorted data from opposite ends or the same direction.
- Min/Max Tracking finds extremes in a single $O(N)$ pass without expensive sorting.
- Always validate your chosen pattern against the problem's constraints (e.g., is the array sorted? Can I use extra space?).

