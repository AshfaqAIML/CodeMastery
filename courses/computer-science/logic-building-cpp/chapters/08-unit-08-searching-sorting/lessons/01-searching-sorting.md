---
lesson_id: LOGIC-BUILDING-CPP-CH08-L01
title: "Binary Search & Sorting Algorithms"
chapter_id: LOGIC-BUILDING-CPP-CH08
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "INTERMEDIATE"
estimated_minutes: 53
order: 1
tags: "binary search, merge sort, quick sort"
original_slug: "searching-sorting"
---

**Summary.** Search in O(log n) and sort in O(n log n).
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Implement and analyze Linear Search and Binary Search.
- Understand the mechanics, intuition, and trade-offs of Bubble, Selection, Insertion, Merge, and Quick Sort.
- Explain the concept of Stability in sorting algorithms.
- Leverage C++ STL utilities (std::sort, std::lower_bound, std::upper_bound).
- Master the Binary Search on Answer pattern to solve complex optimization problems.
- Avoid classic binary search pitfalls (infinite loops, integer overflow).

---

# Unit 8: Searching & Sorting Foundations

Welcome to the core of classical computer science.

If algorithms were a martial art, Searching and Sorting would be the basic stances and punches. You cannot advance to complex data structures or dynamic programming without absolute mastery over how to find data and how to organize it.

In this unit, we will transition from writing basic loops to implementing foundational algorithms. We will also introduce a massive "aha!" moment in problem-solving: Binary Search on Answer, a pattern that turns seemingly impossible math problems into simple search problems.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Implement and analyze Linear Search and Binary Search.
- Understand the mechanics, intuition, and trade-offs of Bubble, Selection, Insertion, Merge, and Quick Sort.
- Explain the concept of Stability in sorting algorithms.
- Leverage C++ STL utilities (std::sort, std::lower_bound, std::upper_bound).
- Master the Binary Search on Answer pattern to solve complex optimization problems.
- Avoid classic binary search pitfalls (infinite loops, integer overflow).

## 2. Why This Matters

Sorting and searching are everywhere. When you sort your Spotify playlist by "Recently Added," you are using a sorting algorithm. When you use Ctrl+F to find a word in a document, you are using a searching algorithm.

In interviews, Binary Search is arguably the most frequently tested algorithmic concept. Interviewers love it because it tests your ability to handle edge cases, manage loop boundaries, and think logarithmically. Furthermore, Binary Search on Answer is a favorite for "Hard" level questions at companies like Amazon and Google because it requires a paradigm shift in how you view the "search space."

## 3. Concept Explanation

### Part 1: Searching
- Linear Search: Check every element one by one. Time: $O(N)$. Works on any array.
- Binary Search: The "Dictionary Method". If your data is sorted, you don't check every element. You look at the middle. If the target is smaller, you discard the right half. If it's larger, you discard the left half. You repeat this until you find it. Time: $O(\log N)$.

### Part 2: Sorting

Why sort? Because sorting reduces searching time from $O(N)$ to $O(\log N)$. The trade-off is the time it takes to sort.
- The $O(N^2)$ Sorts (Basic):
- Bubble Sort: Repeatedly swap adjacent elements if they are in the wrong order. (Like heavy bubbles sinking to the bottom).
- Selection Sort: Find the minimum element and place it at the beginning. Repeat for the rest of the array.
- Insertion Sort: Build the sorted array one element at a time, inserting each new element into its correct position (like sorting playing cards in your hand).
- The $O(N \log N)$ Sorts (Advanced / Divide & Conquer):
- Merge Sort: Divide the array in half recursively until you have single elements. Then, merge the sorted halves back together. (Stable).
- Quick Sort: Pick a "pivot" element. Partition the array so everything smaller is on the left, and everything larger is on the right. Recursively sort the halves. (Unstable, but often faster in practice than Merge Sort due to cache locality).

### Part 3: What is Stability?

A sorting algorithm is stable if it preserves the relative order of equal elements. Example: If you sort a list of users by age, and two users are both 25, a stable sort ensures the user who appeared first in the original list still appears first in the sorted list. (Merge Sort is stable; Quick Sort is not).

## 4. Mental Model
- Binary Search = The "Guess the Number" Game: Think of the game where I think of a number between 1 and 100, and you guess. If I say "Higher," you instantly eliminate 1-50. You never guess them again. Binary search is just playing this game with an array.
- Merge Sort = The Tournament: Imagine 16 tennis players. You pair them up (8 matches). The winners pair up (4 matches). Then 2 matches. Then the final. Merge sort works backwards: it starts with individual elements (players), pairs them up and sorts them, then merges the pairs into groups of 4, and so on, until the whole array is sorted.

## 5. Visual Intuition

### Binary Search Trace

Array: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]. Target: 23.

```cpp
Step 1: left=0, right=9. mid=4. arr[4]=16. 
        16 < 23. Target is in right half. -> left = mid + 1 = 5.

Step 2: left=5, right=9. mid=7. arr[7]=56. 
        56 > 23. Target is in left half. -> right = mid - 1 = 6.

Step 3: left=5, right=6. mid=5. arr[5]=23. 
        23 == 23. FOUND! Return index 5.
```

### Merge Sort Divide & Conquer

```cpp
Array: [38, 27, 43, 3]

      [38, 27, 43, 3]
       /            \
  [38, 27]        [43, 3]
   /    \          /    \
 [38]  [27]      [43]  [3]
   \    /          \    /
  [27, 38]        [3, 43]
       \            /
      [3, 27, 38, 43]  <-- Merged and Sorted!
```

## 6. C++ Implementation

Here are the clean, modern implementations of the most critical algorithms.

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// ==========================================
// 1. BINARY SEARCH (Iterative)
// ==========================================
int binarySearch(const vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;

    while (left <= right) {
        // CRITICAL: Prevent integer overflow!
        int mid = left + (right - left) / 2; 

        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1; // Not found
}

// ==========================================
// 2. MERGE SORT (Recursive)
// ==========================================
void merge(vector<int>& arr, int left, int mid, int right) {
    // Create temporary arrays for left and right halves
    vector<int> leftArr(arr.begin() + left, arr.begin() + mid + 1);
    vector<int> rightArr(arr.begin() + mid + 1, arr.begin() + right + 1);

    int i = 0, j = 0, k = left;

    // Merge the temp arrays back into arr[left..right]
    while (i < leftArr.size() && j < rightArr.size()) {
        if (leftArr[i] <= rightArr[j]) {
            arr[k++] = leftArr[i++]; // <= ensures stability
        } else {
            arr[k++] = rightArr[j++];
        }
    }
    // Copy remaining elements
    while (i < leftArr.size()) arr[k++] = leftArr[i++];
    while (j < rightArr.size()) arr[k++] = rightArr[j++];
}

void mergeSort(vector<int>& arr, int left, int right) {
    if (left >= right) return; // Base case: 1 element is sorted
    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}

// ==========================================
// 3. QUICK SORT (Recursive)
// ==========================================
int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high]; // Choose last element as pivot
    int i = low - 1;       // Index of smaller element

    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]); // Put pivot in correct place
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}
```

## 7. Dry Run: Quick Sort Partition

Let's trace partition on arr = [7, 2, 1, 6, 8, 5]. low = 0, high = 5. Pivot = arr[5] = 5.

Step

```cpp
j
arr[j]
```

< pivot (5)?

Action

Array State

```cpp
i
```

Init

-

-

-

```cpp
i = -1
[7, 2, 1, 6, 8, 5]
```

-1

1

0

7

No

None

```cpp
[7, 2, 1, 6, 8, 5]
```

-1

2

1

2

Yes

i=0, swap arr[0], arr[1]

```cpp
[2, 7, 1, 6, 8, 5]
```

0

3

2

1

Yes

i=1, swap arr[1], arr[2]

```cpp
[2, 1, 7, 6, 8, 5]
```

1

4

3

6

No

None

```cpp
[2, 1, 7, 6, 8, 5]
```

1

5

4

8

No

None

```cpp
[2, 1, 7, 6, 8, 5]
```

1

End

-

-

-

swap arr[2], arr[5]

```cpp
[2, 1, 5, 6, 8, 7]
```

2

Result: Pivot 5 is at index 2. Everything to its left is smaller, everything to its right is larger. The partition is successful!

## 8. Complexity Analysis

Algorithm

Time (Best)

Time (Average)

Time (Worst)

Space

Stable?

Linear Search

$O(1)$

$O(N)$

$O(N)$

$O(1)$

N/A

Binary Search

$O(1)$

$O(\log N)$

$O(\log N)$

$O(1)$

N/A

Bubble Sort

$O(N)$

$O(N^2)$

$O(N^2)$

$O(1)$

Yes

Selection Sort

$O(N^2)$

$O(N^2)$

$O(N^2)$

$O(1)$

No

Insertion Sort

$O(N)$

$O(N^2)$

$O(N^2)$

$O(1)$

Yes

Merge Sort

$O(N \log N)$

$O(N \log N)$

$O(N \log N)$

$O(N)$

Yes

Quick Sort

$O(N \log N)$

$O(N \log N)$

$O(N^2)$

$O(\log N)$*

No

*Quick sort space is $O(\log N)$ due to the recursion stack.

When to use what?
- Need a stable sort? $\rightarrow$ Merge Sort.
- Need fastest average time and low memory? $\rightarrow$ Quick Sort (or std::sort, which uses IntroSort, a hybrid).
- Almost sorted data? $\rightarrow$ Insertion Sort.
- In an interview? $\rightarrow$ Never write Bubble/Selection sort unless explicitly asked. Use std::sort().

## 9. Edge Cases
- Binary Search Infinite Loop: If you use int mid = (left + right) / 2; and left + right exceeds the maximum limit for an integer (approx 2.1 billion), it overflows to a negative number, causing an out-of-bounds crash. Fix: Always use left + (right - left) / 2.
- Empty Array: Always check if (arr.empty()) return -1; before binary searching.
- Duplicates in Binary Search: Standard binary search finds an occurrence of the target. If the array is [2, 2, 2, 2, 3] and target is 2, it might return index 2. If you need the first or last occurrence, you must modify the logic to keep searching left/right even after finding a match (or use std::lower_bound).
- Sorting an Already Sorted Array: QuickSort with a naive pivot choice (like the last element) degrades to $O(N^2)$ on an already sorted array. Fix: Use a random pivot or std::sort.

## 10. Common Mistakes
- Forgetting to Sort: Using Binary Search or std::lower_bound on an unsorted array. The results will be garbage.
- Wrong Loop Condition: Using while (left < right) instead of while (left <= right). This will cause the loop to terminate prematurely and miss the target if the search space narrows down to exactly one element (left == right).
- Modifying the Array While Iterating: Trying to sort or search while simultaneously adding/removing elements from the underlying vector.

## 11. Pattern Recognition: Binary Search on Answer

This is the most powerful pattern in this unit.

The Paradigm Shift: Standard Binary Search looks for a value inside a sorted array. Binary Search on Answer looks for a value inside a mathematical range of possible answers.

How to recognize it: The problem will ask you to "Minimize the maximum..." or "Maximize the minimum...". You are not searching an array. You are searching the answer space.

The Framework:
- Identify the Search Space: What is the minimum possible answer (low)? What is the maximum possible answer (high)?
- Define the Predicate (Condition): Write a function bool isPossible(int candidate_answer). This function checks if a specific candidate answer is valid.
- Apply Binary Search:
- Calculate mid.
- If isPossible(mid) is true, mid is a valid answer. But since we want to minimize/maximize, we store it and search the remaining half (high = mid - 1 or low = mid + 1).
- If false, search the other half.

Example Problem: You have $N$ books with varying pages. You have $M$ students. Allocate books such that the maximum pages assigned to any student is minimized.
- Search Space: low = max single book pages (a student must read at least one book). high = sum of all pages (one student reads everything).
- Predicate: isPossible(mid) $\rightarrow$ Can we distribute the books so no student reads more than mid pages, using $\le M$ students?
- Binary Search: We binary search the page count, not the books array!

## 12. Practice Problems

Beginner
- Basic Binary Search: Implement iterative binary search to find a target in a sorted array.
- STL Practice: Given a sorted array, use std::lower_bound to find the first element $\ge X$, and std::upper_bound to find the first element $> X$.

Easy 3. First and Last Position: Given a sorted array with duplicates, find the starting and ending position of a given target. (Time: $O(\log N)$). 4. Search Insert Position: Given a sorted array and a target, return the index if found, or the index where it would be inserted to maintain order.

Medium 5. Search in Rotated Sorted Array: An array was sorted and then rotated at an unknown pivot (e.g., [4,5,6,7,0,1,2]). Find the target in $O(\log N)$ time. 6. Koko Eating Bananas (BS on Answer): Koko has $N$ piles of bananas. She has $H$ hours to eat them all. She can eat $K$ bananas per hour. Find the minimum integer $K$ such that she can eat all bananas in time. 7. Aggressive Cows (BS on Answer): Place $C$ cows in $N$ stalls such that the minimum distance between any two cows is maximized.

Hard 8. Median of Two Sorted Arrays: Find the median of two sorted arrays of sizes $M$ and $N$ in $O(\log(M+N))$ time. 9. Painters Partition Problem (BS on Answer): Similar to the book allocation problem. Partition an array of board lengths among $K$ painters to minimize the maximum sum assigned to any painter.

Challenge 10. Implement QuickSort: Write QuickSort from scratch. Then, modify it to use the "Median of Three" pivot selection to prevent $O(N^2)$ worst-case behavior on sorted arrays.

## 13. Interview Questions
- Conceptual: "Why is QuickSort generally preferred over MergeSort for arrays, even though both are $O(N \log N)$ on average?" (Answer: QuickSort has better cache locality and $O(1)$ auxiliary space, whereas MergeSort requires $O(N)$ extra space).
- STL: "What is the difference between std::lower_bound and std::upper_bound? How would you use them to count the occurrences of a number in a sorted array?"
- Pattern: "Explain how you would identify that a problem requires 'Binary Search on Answer' rather than standard Binary Search."
- Debugging: "I wrote a binary search, but it's stuck in an infinite loop when the array has 2 elements. What did I do wrong?" (Likely used mid = (left+right)/2 and right = mid instead of mid - 1 when left=0, right=1).

## 14. Real-World Applications
- Version Control (Git Bisect): When a bug is introduced in a codebase, developers use git bisect. This is literally Binary Search applied to commit history. It checks the middle commit; if it's broken, it searches the first half; if clean, it searches the second half.
- Database Indexing: SQL databases use B-Trees (a type of balanced binary search tree) to index columns. This turns a full table scan $O(N)$ into a tree traversal $O(\log N)$.
- Resource Allocation (BS on Answer): Cloud providers (like AWS) use variations of the "Book Allocation" problem to allocate virtual machines or memory blocks to users while minimizing the maximum load on any single physical server.

## 15. Unit Summary
- Linear Search is $O(N)$; Binary Search is $O(\log N)$ but requires sorted data.
- Basic Sorts ($O(N^2)$) are easy to write but too slow for large data.
- Advanced Sorts ($O(N \log N)$) use Divide & Conquer. Merge Sort is stable but uses $O(N)$ space. Quick Sort is unstable but highly cache-efficient.
- Always use std::sort in practice unless asked to implement a specific algorithm.
- Binary Search on Answer is used for "minimize the maximum" or "maximize the minimum" problems. You binary search the range of possible answers, using a helper function to validate each candidate.
- Beware of integer overflow in mid calculation and infinite loops in boundary updates.

## 16. Memory Tricks
- The Overflow Fix: "Left plus half the difference" $\rightarrow$ left + (right - left) / 2.
- Stability Check: "Merge is Stable, Quick is Quirky (unstable)."
- BS on Answer Trigger: "Minimize the Max, Maximize the Min $\rightarrow$ Binary Search the Answer Space."
- Lower vs Upper Bound: "Lower is $\ge$ (inclusive), Upper is $>$ (exclusive)."

## 17. YouTube Lesson Mapping

Playlist Title: Searching & Sorting: From Basics to Binary Search on Answer
- Video 1: "Sorting Algorithms Explained Visually (Bubble to QuickSort)"
- Video 2: "Binary Search: The Only Math You Need to Master"
- Video 3: "The mid Overflow Bug That Fails Interviews"
- Coding Session: "Implementing Merge Sort & Quick Sort in C++"
- Problem Solving Session: "Binary Search on Answer: Koko Eating Bananas & Aggressive Cows"
- Short-Form Ideas: "Why QuickSort is faster than MergeSort", "lower_bound vs upper_bound in 60 seconds", "How Git finds bugs using Binary Search".
- Homework: Implement the "Search in Rotated Sorted Array" and explain how you found the pivot point.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-08-searching-sorting/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-08-searching-sorting/binary-search-mastery
- /learn/cpp-logic/unit-08-searching-sorting/merge-vs-quick-sort
- /learn/cpp-logic/unit-08-searching-sorting/stl-sorting-utilities
- /learn/cpp-logic/unit-08-searching-sorting/binary-search-on-answer
- Interactive Elements:
- "Sorting Algorithm Race": Visualizer showing Bubble, Merge, and Quick sort running simultaneously on the same dataset, highlighting the number of operations.
- "BS on Answer Simulator": An interactive tool where users define a search space and a predicate function, and watch the binary search narrow down the optimal answer.
- Navigation:
- Previous: Unit 7 - Time & Space Complexity
- Next: Unit 9 - Recursion & Backtracking

End of Unit 8.

*You have mastered the art of organizing and finding data. But some problems cannot be solved by just looping or dividing an array in half. Some problems require a function to call itself, exploring every possible path until it finds the right one. To continue to UNIT 9 — Recursion & Backtracking, please reply with "Next".*

## Learning Objectives (recorded)

- Implement and analyze Linear Search and Binary Search.
- Understand the mechanics, intuition, and trade-offs of Bubble, Selection, Insertion, Merge, and Quick Sort.
- Explain the concept of Stability in sorting algorithms.
- Leverage C++ STL utilities (std::sort, std::lower_bound, std::upper_bound).
- Master the Binary Search on Answer pattern to solve complex optimization problems.
- Avoid classic binary search pitfalls (infinite loops, integer overflow).

## Key Takeaways (recorded)

- Linear Search is $O(N)$; Binary Search is $O(\log N)$ but requires sorted data.
- Basic Sorts ($O(N^2)$) are easy to write but too slow for large data.
- Advanced Sorts ($O(N \log N)$) use Divide & Conquer. Merge Sort is stable but uses $O(N)$ space. Quick Sort is unstable but highly cache-efficient.
- Always use std::sort in practice unless asked to implement a specific algorithm.
- Binary Search on Answer is used for "minimize the maximum" or "maximize the minimum" problems. You binary search the range of possible answers, using a helper function to validate each candidate.
- Beware of integer overflow in mid calculation and infinite loops in boundary updates.

