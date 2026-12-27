---
lesson_id: LOGIC-BUILDING-CPP-CH14-L01
title: "Hashing & Frequency Counting"
chapter_id: LOGIC-BUILDING-CPP-CH14
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "INTERMEDIATE"
estimated_minutes: 43
order: 1
tags: "hashing, hash map, frequency"
original_slug: "hashing"
---

**Summary.** Hash maps for O(1) lookups.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand the internal mechanics of Hash Tables, Hash Functions, and Collisions.
- Master unordered_map and unordered_set for $O(1)$ average-time lookups.
- Implement Frequency Maps to solve counting, grouping, and deduplication problems.
- Solve "Pair Sum" and "Lookup-Driven" problems by replacing nested loops with hash lookups.
- Tackle complex string problems like Anagrams using hash-based grouping.
- Recognize the exact moment a problem requires you to "trade memory for speed."

---

# Unit 14: Hashing, Maps & Frequency-Based Problem Solving

Welcome to the unit that will fundamentally change how you optimize code.

Up until now, if you wanted to find if an item existed in a list, you had to search through it. If you wanted to count items, you had to loop through the data multiple times. This unit introduces the most important data structure in modern software engineering: The Hash Table.

With hashing, you will learn the ultimate engineering trade-off: Trading memory for speed. You will learn how to turn agonizingly slow $O(N^2)$ brute-force solutions into blazing-fast $O(N)$ masterpieces.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Understand the internal mechanics of Hash Tables, Hash Functions, and Collisions.
- Master unordered_map and unordered_set for $O(1)$ average-time lookups.
- Implement Frequency Maps to solve counting, grouping, and deduplication problems.
- Solve "Pair Sum" and "Lookup-Driven" problems by replacing nested loops with hash lookups.
- Tackle complex string problems like Anagrams using hash-based grouping.
- Recognize the exact moment a problem requires you to "trade memory for speed."

## 2. Why This Matters

If you look at the backend of almost any major tech company—Amazon, Swiggy, Uber, or Google—you will find Hash Tables everywhere. They are the backbone of caching systems (like Redis), database indexing, routing tables, and compiler design.

In coding interviews, the Hash Map is your "get out of jail free" card for Time Limit Exceeded (TLE) errors. When an interviewer sees you writing a nested loop to find a pair of numbers, they are waiting for you to realize, "Wait, I can just use a Hash Map to look up the complement in $O(1)$ time." Mastering this unit proves you understand algorithmic optimization.

## 3. Concept Explanation

### What is a Hash Table?

A Hash Table is simply an Array combined with a Hash Function. Instead of using sequential indices (0, 1, 2, 3), you pass your data (the "Key") through a mathematical formula (the "Hash Function"). This formula spits out an integer, which becomes the index in the array where your data (the "Value") is stored.

### The Hash Function & Collisions

A good hash function distributes keys evenly across the array. But what happens when two different keys (e.g., "apple" and "mango") produce the exact same index? This is called a Collision.
- Chaining: The most common solution. Each index in the array holds a Linked List. If a collision occurs, the new item is just appended to the list at that index.
- Open Addressing: If the index is taken, the hash function probes (searches) for the next empty slot in the array.

### unordered_map vs map
- std::map: Implemented as a Balanced Binary Search Tree (Red-Black Tree). Keys are sorted. Lookups take $O(\log N)$.
- std::unordered_map: Implemented as a Hash Table. Keys are unsorted. Lookups take $O(1)$ on average.
- Rule of thumb: Always default to unordered_map unless the problem explicitly requires the keys to be sorted.

## 4. Mental Model
- The Magical Coat Check: Imagine a coat check at a theater.
- In a map (Library), the attendant alphabetizes every coat. Finding yours takes time because they have to search the alphabet.
- In an unordered_map (Coat Check), you hand them your coat. They run your name through a magical calculator (Hash Function) that instantly spits out a locker number (Index). They put it in locker 42. When you return, you give them your name, the calculator instantly says "42", and they hand you your coat in $O(1)$ time.
- The "Trade Memory for Speed" Philosophy: A Hash Table uses extra memory (the underlying array and linked lists for collisions) to achieve instant lookups. In the real world, memory is cheap; CPU time is expensive. Always ask: "Can I build a lookup table to avoid recalculating or searching?"

## 5. Visual Intuition

### How a Hash Map Stores Data

Let's insert "apple" -> 5 and "banana" -> 3 into an unordered_map.

```cpp
Key: "apple"  ---> [ Hash Function ] ---> Index: 2
Key: "banana" ---> [ Hash Function ] ---> Index: 7

Underlying Array (Buckets):
Index 0: [ nullptr ]
Index 1: [ nullptr ]
Index 2: [ "apple" | 5 ] -> next
Index 3: [ nullptr ]
...
Index 7: [ "banana" | 3 ] -> next
```

### The "Two Sum" Lookup

Array: [2, 7, 11, 15], Target: 9

```cpp
i=0, val=2. Complement needed: 9 - 2 = 7. Is 7 in Map? No. 
          Map becomes: {2: 0}

i=1, val=7. Complement needed: 9 - 7 = 2. Is 2 in Map? YES! 
          It's at index 0. We found our pair: [0, 1].
```

Instead of checking every pair (nested loops), we only traverse the array once, using the map as a memory of what we've already seen.

## 6. C++ Implementation

Let's solve two classic interview problems using Hash Maps.

### Problem 1: Two Sum (Lookup Optimization)

```cpp
#include <iostream>
#include <vector>
#include <unordered_map>

using namespace std;

vector<int> twoSum(const vector<int>& nums, int target) {
    // Map stores: value -> index
    unordered_map<int, int> numMap;

    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];

        // .count() checks if the key exists in O(1) time
        if (numMap.count(complement)) {
            return {numMap[complement], i};
        }

        // Store the current number and its index for future lookups
        numMap[nums[i]] = i;
    }
    return {}; // No solution found
}
```

### Problem 2: Group Anagrams (Frequency/Grouping Map)

```cpp
#include <string>
#include <vector>
#include <unordered_map>
#include <algorithm>

vector<vector<string>> groupAnagrams(const vector<string>& strs) {
    // Map stores: sorted_string -> list of original strings
    unordered_map<string, vector<string>> anagramMap;

    for (const string& s : strs) {
        string key = s;
        sort(key.begin(), key.end()); // "eat" and "tea" both become "aet"

        // Automatically creates an empty vector if "key" doesn't exist yet
        anagramMap[key].push_back(s); 
    }

    // Extract the grouped vectors into the final result
    vector<vector<string>> result;
    for (const auto& pair : anagramMap) {
        result.push_back(pair.second);
    }
    return result;
}
```

## 7. Dry Run: Two Sum

Let's trace twoSum with nums = [3, 2, 4], target = 6.

Step

```cpp
i
nums[i]
```

complement (6 - val)

```cpp
numMap.count(comp)?
```

Action Taken

numMap State

1

0

3

3

No

```cpp
numMap[3] = 0
{3: 0}
```

2

1

2

4

No

```cpp
numMap[2] = 1
{3: 0, 2: 1}
```

3

2

4

2

Yes (at index 1)

Return {1, 2}

-

The algorithm elegantly avoids comparing 3 with 2, 3 with 4, and 2 with 4. It finds the answer in a single pass.

## 8. Complexity Analysis
- Time Complexity:
- unordered_map operations: $O(1)$ on average.
- Two Sum: We loop through $N$ elements, doing $O(1)$ work each time. Total Time: $O(N)$.
- Group Anagrams: We loop through $N$ strings. For each string of length $K$, we sort it ($O(K \log K)$). Total Time: $O(N \cdot K \log K)$.
- Space Complexity:
- Two Sum: In the worst case, we store all $N$ elements in the map. Space: $O(N)$.
- Group Anagrams: We store all strings in the map. Space: $O(N \cdot K)$.
- The Trade-off: We successfully reduced the time complexity of Two Sum from $O(N^2)$ to $O(N)$, but we "paid" for it by using $O(N)$ extra memory.

## 9. Edge Cases
- Hash Collisions (The Worst-Case Trap): If an interviewer intentionally feeds your unordered_map with data designed to cause massive collisions, the $O(1)$ lookups degrade to $O(N)$ (because it has to traverse a long linked list at that index). Total time degrades to $O(N^2)$. Fix: In highly adversarial environments, use a custom hash function or fall back to std::map ($O(\log N)$ guaranteed).
- The [] Operator Trap: In C++, if you access a key using map[key] and the key doesn't exist, the map automatically creates it with a default value (0 for ints, "" for strings). This can silently bloat your map's memory and cause bugs.
- Fix: Use .count(key) or .find(key) to check for existence, or use .at(key) which throws an error if the key is missing.
- Modifying While Iterating: If you insert or erase elements from an unordered_map while looping through it with an iterator, the map might "rehash" (resize its underlying array), instantly invalidating your iterator and crashing the program.

## 10. Common Mistakes
- Using map when unordered_map is sufficient:
- Mistake: Using map<string, int> to count word frequencies.
- Why it fails: You don't need the words sorted, but map forces $O(\log N)$ insertion. For 100,000 words, this will cause a Time Limit Exceeded error.
- Fix: Always use unordered_map unless sorting is explicitly required.
- Using Floating-Point Keys:
- Mistake: unordered_map<double, string>.
- Why it fails: Floating-point math has precision issues (0.1 + 0.2 might equal 0.30000000000000004). The hash function will treat 0.3 and 0.30000000000000004 as completely different keys.
- Fix: Use integers or strings as keys.
- Forgetting to Handle Custom Structs:
- Mistake: Trying to use unordered_map<pair<int,int>, string>.
- Why it fails: The STL doesn't know how to hash a pair or a custom struct by default.
- Fix: You must write a custom Hash Functor (a struct with an operator()), which we will cover in the practice problems.

## 11. Pattern Recognition

Memorize these triggers. They are the hallmarks of Hash Map problems.
- "Find if a pair/triplet exists that sums to X" $\rightarrow$ Hash Set / Map (Store complements).
- "Count the frequency of elements / Group items by a property" $\rightarrow$ Frequency Map (unordered_map<T, int>).
- "Find duplicates / Check for existence" $\rightarrow$ Hash Set (unordered_set).
- "Find the first unique / most frequent element" $\rightarrow$ Frequency Map + Iteration.
- "Cache previously computed results" $\rightarrow$ Hash Map (Memoization).

## 12. Practice Problems

Beginner
- Contains Duplicate: Given an integer array, return true if any value appears at least twice. (Use an unordered_set).
- Valid Anagram: Given two strings, determine if they are anagrams of each other. (Use a Frequency Map).

Easy 3. First Unique Character: Given a string, find the first non-repeating character and return its index. (Use a Frequency Map). 4. Intersection of Two Arrays: Given two arrays, return an array of their intersection (unique elements present in both).

Medium 5. Subarray Sum Equals K: Given an array and an integer k, find the total number of continuous subarrays whose sum equals k. (Requires Prefix Sum + Hash Map). 6. Longest Consecutive Sequence: Given an unsorted array of integers, find the length of the longest consecutive elements sequence. (Must run in $O(N)$ time. Hint: Put everything in a Hash Set, then iterate and expand). 7. Find All Anagrams in a String: Given a string and a non-empty word, find all the start indices of the word's anagrams in the string. (Combines Hash Map with Sliding Window).

Hard 8. Minimum Window Substring: Given two strings s and t, find the minimum window in s that contains all characters of t. (The ultimate combination of Hash Maps and Sliding Window). 9. Number of Submatrices That Sum to Target: Given a matrix and a target, return the number of submatrices that sum to target. (Requires 2D Prefix Sums + Hash Map).

Challenge 10. Design a Hash Map: Implement a MyHashMap class from scratch without using any built-in hash table libraries. You must handle collisions (chaining) and dynamic resizing. 11. Custom Hash Function: Write a custom hash function so that you can use std::pair<int, int> as a key in an unordered_map.

## 13. Interview Questions
- Internals: "Explain how unordered_map handles collisions. What is the difference between Chaining and Open Addressing?"
- Trade-offs: "When would you strictly choose a std::map over an std::unordered_map in a production system?" (Answer: When you need the keys sorted for iteration, or when you need guaranteed $O(\log N)$ worst-case time to prevent hash collision DDoS attacks).
- Complexity: "What is the worst-case time complexity of inserting $N$ elements into an unordered_map? How do you prevent it?"
- Design: "How would you design a Hash Map that supports get(key), put(key, value), and remove(key) in $O(1)$ time, but also supports getRandomKey() in $O(1)$ time?" (Hint: Combine a Hash Map with a dynamic array/vector).

## 14. Real-World Applications
- Caching (Redis / Memcached): Web applications use massive, distributed Hash Maps to cache database queries. When a user requests a profile, the app checks the Hash Map first. If it's there (a "Cache Hit"), it returns in $O(1)$ time. If not (a "Cache Miss"), it queries the slow database and stores the result in the Hash Map.
- Database Indexing: While B-Trees are common for range queries, Hash Indexes are used for exact-match lookups (e.g., SELECT * FROM users WHERE email = 'x@y.com'). The database hashes the email to find the exact disk block in $O(1)$ time.
- Compilers & Interpreters: When you write C++ code, the compiler uses a "Symbol Table" (a Hash Map) to store every variable and function you declare. When you use a variable, it looks it up in the Hash Map to check its type and scope.
- Routing Tables: Routers use Hash Tables to map IP addresses to network interfaces, allowing them to forward packets at lightning speed.

## 15. Unit Summary
- Hash Tables combine an Array with a Hash Function to achieve $O(1)$ average lookups.
- Collisions occur when two keys map to the same index; they are resolved via Chaining (Linked Lists) or Open Addressing.
- unordered_map / set are $O(1)$ but unsorted. map / set are $O(\log N)$ but sorted.
- Frequency Maps are the ultimate tool for counting, grouping, and deduplication.
- Lookup Optimization replaces $O(N^2)$ nested loops with a single $O(N)$ loop and a Hash Map.
- Always be aware of the [] operator trap (it creates default entries) and the Worst-Case Collision trap.
- The core philosophy: Trade memory for speed.

## 16. Memory Tricks
- Unordered vs Ordered: "Unordered is Fast but messy. Ordered is Slow but neat."
- The [] Trap: "Bracket [] creates. Dot .at() checks."
- Pattern Trigger: "Need to count? Map it. Need to check existence? Set it. Need it sorted? Use std::map."
- The Golden Question: "Can I build a lookup table to avoid searching?"

## 17. YouTube Lesson Mapping

Playlist Title: Hash Maps & Frequency Patterns: The $O(1)$ Superpower
- Video 1: "Hash Tables Explained: The Magical Coat Check Analogy"
- Video 2: "Stop Using Nested Loops! The Lookup Optimization Pattern"
- Video 3: "Frequency Maps: Solving Grouping & Counting Problems"
- Coding Session: "Live Coding: Two Sum, Group Anagrams, and Subarray Sum"
- Problem Solving Session: "Custom Hash Functions: How to use Pairs as Keys"
- Short-Form Ideas: "The [] operator trap that ruins your code", "Map vs Unordered Map in 60 seconds", "Why floating-point keys are evil".
- Homework: Implement the "Design a Hash Map" challenge from scratch and post your collision resolution logic in the comments.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-14-hashing/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-14-hashing/hash-tables-and-collisions
- /learn/cpp-logic/unit-14-hashing/unordered-vs-ordered
- /learn/cpp-logic/unit-14-hashing/frequency-maps
- /learn/cpp-logic/unit-14-hashing/lookup-optimization
- /learn/cpp-logic/unit-14-hashing/custom-hash-functions
- Interactive Elements:
- "Hash Function Visualizer": Type in different strings and watch how various hash algorithms (like DJB2 or Murmur) distribute them across an array of buckets. Toggle "Collision Mode" to see how chaining works.
- "Pattern Matcher": A quiz where users are given a problem description and must choose whether to use a Frequency Map, a Hash Set, or a Lookup Map.
- Navigation:
- Previous: Unit 13 - Stacks, Queues & Monotonic Structures
- Next: Unit 15 - Trees & Binary Search Trees

End of Unit 14.

*You now possess the ultimate tool for $O(1)$ lookups and frequency tracking. You can optimize almost any brute-force array problem. But what happens when data isn't just a flat list? What if data has a hierarchy, like a file system or an organizational chart? In the next unit, we step into the third dimension of data structures. To continue to UNIT 15 — Trees & Binary Search Trees, please reply with "Next".*

## Learning Objectives (recorded)

- Understand the internal mechanics of Hash Tables, Hash Functions, and Collisions.
- Master unordered_map and unordered_set for $O(1)$ average-time lookups.
- Implement Frequency Maps to solve counting, grouping, and deduplication problems.
- Solve "Pair Sum" and "Lookup-Driven" problems by replacing nested loops with hash lookups.
- Tackle complex string problems like Anagrams using hash-based grouping.
- Recognize the exact moment a problem requires you to "trade memory for speed."

## Key Takeaways (recorded)

- Hash Tables combine an Array with a Hash Function to achieve $O(1)$ average lookups.
- Collisions occur when two keys map to the same index; they are resolved via Chaining (Linked Lists) or Open Addressing.
- unordered_map / set are $O(1)$ but unsorted. map / set are $O(\log N)$ but sorted.
- Frequency Maps are the ultimate tool for counting, grouping, and deduplication.
- Lookup Optimization replaces $O(N^2)$ nested loops with a single $O(N)$ loop and a Hash Map.
- Always be aware of the [] operator trap (it creates default entries) and the Worst-Case Collision trap.
- The core philosophy: Trade memory for speed.

