---
lesson_id: LOGIC-BUILDING-CPP-CH19-L01
title: "Greedy Algorithms"
chapter_id: LOGIC-BUILDING-CPP-CH19
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "ADVANCED"
estimated_minutes: 50
order: 1
tags: "greedy, optimization, activity selection"
original_slug: "greedy"
---

**Summary.** Greedy strategy and proof.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Understand the Greedy Choice Property and Optimal Substructure.
- Differentiate between Local Optimum and Global Optimum.
- Identify exactly when a Greedy approach works, and when it catastrophically fails (requiring Dynamic Programming).
- Master Sorting-Based Greedy patterns, especially for Interval Problems (Activity Selection, Merge Intervals).
- Solve Resource Allocation problems (Fractional Knapsack, Minimum Platforms).
- Formally justify why a greedy choice is correct during a technical interview.

---

# Unit 19: Greedy Algorithms & Optimization Thinking

Welcome to the unit where we learn to be selfish.

Up until now, we’ve explored algorithms that look at the "big picture." Dynamic Programming (which we will cover next) calculates every possible future state to find the absolute best global outcome. But sometimes, calculating the future is too slow, or unnecessary.

Sometimes, the best strategy is to just make the best immediate choice and trust that it will lead to the best overall result. This is the Greedy Paradigm. In this unit, you will learn how to optimize schedules, allocate resources, and manage intervals. More importantly, you will learn the most critical skill in greedy algorithms: knowing when it fails.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Understand the Greedy Choice Property and Optimal Substructure.
- Differentiate between Local Optimum and Global Optimum.
- Identify exactly when a Greedy approach works, and when it catastrophically fails (requiring Dynamic Programming).
- Master Sorting-Based Greedy patterns, especially for Interval Problems (Activity Selection, Merge Intervals).
- Solve Resource Allocation problems (Fractional Knapsack, Minimum Platforms).
- Formally justify why a greedy choice is correct during a technical interview.

## 2. Why This Matters

In the real world, systems are massive. Calculating the absolute perfect global optimum for millions of concurrent tasks takes too much time and compute. Instead, systems use Greedy algorithms to find a "very good, very fast" solution.
- AWS / Cloud Computing uses greedy logic to allocate server instances to users.
- Google Calendar uses interval scheduling to prevent meeting overlaps.
- Uber uses greedy heuristics to assign the nearest driver to a rider in real-time.

In interviews, Greedy questions are tricky. The interviewer won't just ask you to write the code; they will ask, "Prove to me why your greedy choice is correct." If you can't prove it, your solution is wrong. This unit teaches you how to build that proof.

## 3. Concept Explanation

### The Greedy Strategy

A Greedy algorithm builds up a solution piece by piece, always choosing the next piece that offers the most obvious and immediate benefit (the Local Optimum). It never reconsiders past choices.

### When Does Greedy Work?

For a problem to be solvable with a Greedy approach, it must have two properties:
- Greedy Choice Property: A global optimum can be arrived at by selecting a local optimum. (Making the best choice right now doesn't ruin your future choices).
- Optimal Substructure: The optimal solution to the problem contains optimal solutions to subproblems.

### When Does Greedy FAIL?

The classic trap is the Coin Change Problem.
- Goal: Make $6$ using coins of denominations [4, 3, 1].
- Greedy Approach: Take the largest coin first. Take 4. Remaining: 2. Take 1, 1. Total coins: 3 ([4, 1, 1]).
- Optimal Approach: Take 3, 3. Total coins: 2.
- Why Greedy Failed: The greedy choice (4) looked best locally, but it blocked us from the global optimum. Whenever a local choice restricts future choices in a way that can't be undone, Greedy fails, and you must use Dynamic Programming.

## 4. Mental Model
- The Hiker in the Fog: Imagine you are hiking up a mountain in thick fog. You can only see 10 feet ahead.
- If the mountain has only one peak (Greedy Choice Property holds), your strategy of "always take the steepest step upward" will get you to the top.
- If the mountain has multiple peaks (like the Coin Change problem), your greedy strategy will get you stuck on a smaller peak (a local optimum), and you'll never reach the true highest peak (global optimum).
- The Cashier: You need to give a customer $36 in change. You have $20, $10, $5, and $1 bills. You greedily hand them the $20, then the $10, then three $2s (wait, we don't have $2s), so a $1 and... this works because our currency system is specifically designed so the greedy choice always yields the minimum number of bills.

## 5. Visual Intuition

### Interval Scheduling (Activity Selection)

Problem: You have 5 meetings with start and end times. You can only attend one meeting at a time. Maximize the number of meetings you attend.

```cpp
Meetings: 
A: [----]       (1 to 3)
B:   [------]   (2 to 5)
C:      [---]   (4 to 6)
D:        [---] (5 to 7)
E:          [-] (6 to 7)

Greedy Trap: If you pick B first (because it starts early), you can't pick A, C, or D. You only get 2 meetings (B, E).
Greedy Success: Sort by END TIME! 
1. Pick A (ends at 3). 
2. Next available is C (starts at 4, ends at 6). 
3. Next available is E (starts at 6, ends at 7). 
Total: 3 meetings (A, C, E).
```

By sorting by end time, we free up the resource (your time) as early as possible, leaving maximum room for future choices.

## 6. C++ Implementation

Let's solve the Activity Selection Problem (Maximize events attended) and the Minimum Platforms problem.

### Problem 1: Activity Selection (Greedy Interval Scheduling)

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

struct Event {
    int start;
    int end;
};

int maxEventsAttended(vector<Event>& events) {
    if (events.empty()) return 0;

    // CRITICAL GREEDY CHOICE: Sort by END time, not start time!
    sort(events.begin(), events.end(), [](const Event& a, const Event& b) {
        return a.end < b.end;
    });

    int count = 1;
    int lastEndTime = events[0].end;

    for (int i = 1; i < events.size(); i++) {
        // If the current event starts after or exactly when the last one ended
        if (events[i].start >= lastEndTime) {
            count++;
            lastEndTime = events[i].end; // Update the end time
        }
    }
    return count;
}
```

### Problem 2: Minimum Platforms (Resource Allocation)

Given arrival and departure times of trains, find the minimum number of platforms needed so no train has to wait.

```cpp
int findMinPlatforms(vector<int>& arrivals, vector<int>& departures) {
    // Sort both arrays independently. We don't need to keep pairs together!
    sort(arrivals.begin(), arrivals.end());
    sort(departures.begin(), departures.end());

    int platforms_needed = 0;
    int max_platforms = 0;
    int i = 0, j = 0; // i for arrivals, j for departures
    int n = arrivals.size();

    while (i < n && j < n) {
        // If an arrival happens before or at the same time as a departure,
        // we need an extra platform.
        if (arrivals[i] <= departures[j]) {
            platforms_needed++;
            i++;
        } 
        // If a departure happens first, a platform is freed up.
        else {
            platforms_needed--;
            j++;
        }
        // Track the maximum platforms needed at any single point in time
        max_platforms = max(max_platforms, platforms_needed);
    }
    return max_platforms;
}
```

## 7. Dry Run: Minimum Platforms

Let's trace findMinPlatforms with arrivals = [900, 940, 950, 1100] and departures = [910, 1200, 1120, 1150]. (Already sorted for simplicity).

Step

i (Arr)

j (Dep)

Condition (arr[i] <= dep[j])

Action

```cpp
platforms_needed
max_platforms
```

Init

0 (900)

0 (910)

-

-

0

0

1

0 (900)

0 (910)

900 <= 910 (True)

platforms++, i++

1

1

2

1 (940)

0 (910)

940 <= 910 (False)

platforms--, j++

0

1

3

1 (940)

1 (1120)

940 <= 1120 (True)

platforms++, i++

1

1

4

2 (950)

1 (1120)

950 <= 1120 (True)

platforms++, i++

2

2

5

3 (1100)

1 (1120)

1100 <= 1120 (True)

platforms++, i++

3

3

6

4 (End)

1 (1120)

Loop terminates (i == n)

-

-

3

Result: 3 platforms. The logic perfectly tracks the "overlap" of events in time without needing to pair them up!

## 8. Complexity Analysis
- Time Complexity:
- Almost all greedy algorithms require Sorting as a preprocessing step.
- Sorting takes $O(N \log N)$.
- The subsequent single-pass traversal takes $O(N)$.
- Total Time: $O(N \log N)$.
- Space Complexity:
- If we sort in-place (like in Minimum Platforms), space is $O(1)$ or $O(\log N)$ (depending on the STL sort implementation).
- If we create a new sorted structure, it's $O(N)$.

## 9. Edge Cases
- Overlapping Boundaries: In interval problems, does [1, 3] and [3, 4] overlap? Usually, no (one ends exactly when the other starts). You must clarify with the interviewer if the condition is start > last_end or start >= last_end.
- Negative Weights/Values: In Fractional Knapsack, what if an item has a negative value or zero weight? The value/weight ratio will break. Always validate inputs.
- Empty Inputs: Always check if (events.empty()) return 0; before accessing events[0].
- Identical End Times: When sorting intervals by end time, if two events end at the same time, sort them by start time (descending) to ensure the shorter event is picked first.

## 10. Common Mistakes
- Sorting by the Wrong Metric:
- Mistake: Sorting intervals by start time to solve Activity Selection.
- Why it fails: You might pick a massive interval that starts early but blocks 10 smaller intervals later. Always sort by end time to free up the resource ASAP.
- Applying Greedy to 0/1 Knapsack:
- Mistake: Using Fractional Knapsack logic (sorting by value/weight ratio) for the 0/1 Knapsack problem (where you can't break items).
- Why it fails: Taking the highest ratio item might leave empty space in the knapsack that a combination of smaller items could fill perfectly. 0/1 Knapsack requires Dynamic Programming.
- Failing to Prove the Greedy Choice:
- Mistake: Writing the code and saying "it just works."
- The Fix: You must be able to say, "By choosing the interval that ends earliest, we minimize the time the resource is occupied, leaving the maximum possible remaining time for future intervals."

## 11. Pattern Recognition

Memorize these triggers. They are the hallmarks of Greedy problems.
- "Maximize/Minimize overlapping intervals / meetings" $\rightarrow$ Sort by End Time (Activity Selection).
- "Merge overlapping intervals" $\rightarrow$ Sort by Start Time, then iterate and merge.
- "Find minimum resources (platforms, rooms) to handle all tasks" $\rightarrow$ Sort arrivals and departures independently (Two pointers on time).
- "Fractional Knapsack / Maximize value with divisible items" $\rightarrow$ Sort by Value/Weight ratio.
- "Assign cookies to children / Match smaller to larger" $\rightarrow$ Sort both arrays, use two pointers.
- "Coin Change with standard currency / Make change with min coins" $\rightarrow$ Greedy (Sort denominations descending). But if denominations are arbitrary, use DP!

## 12. Practice Problems

Beginner
- Assign Cookies: You have g children and s cookies. Child i will only accept a cookie of size s[j] >= g[i]. Maximize the number of content children. (Sort both, two pointers).
- Best Time to Buy and Sell Stock: Find the maximum profit you can achieve. (Can be solved with a simple greedy state tracker: keep track of min_price and max_profit).

Easy 3. Merge Intervals: Given an array of intervals, merge all overlapping intervals. (Sort by start time). 4. Valid Parenthesis String: Check if a string with (, ), and * is valid. (Greedy tracking of min/max possible open brackets).

Medium 5. Gas Station: Given gas stations in a circle with gas[i] and cost[i], find the starting station to complete the circuit. (Greedy reset: if tank drops below 0, the start must be after this station). 6. Task Scheduler: Given a list of tasks and a cooldown n, find the least number of units of time the CPU will take. (Greedy + Math / Priority Queue). 7. Jump Game: Determine if you can reach the last index of an array where nums[i] represents your max jump length. (Greedy: track the max_reachable index).

Hard 8. Job Sequencing with Deadlines: Given jobs with deadlines and profits, maximize profit. (Sort by profit descending, greedily assign to the latest available slot before the deadline). 9. Minimum Number of Arrows to Burst Balloons: Find the minimum number of vertical arrows to shoot all balloons given their horizontal start/end coordinates. (Identical to Activity Selection!).

Challenge 10. Candy Distribution: Give candies to children based on ratings. Each child must get more than their neighbor if their rating is higher. (Requires a Two-Pass Greedy approach: left-to-right, then right-to-left).

## 13. Interview Questions
- Proof: "You sorted by end time for the Activity Selection problem. Can you prove to me that this guarantees the maximum number of non-overlapping intervals?" (Answer: Use an exchange argument. Show that if an optimal solution doesn't pick the earliest ending interval, we can swap its first interval with the earliest ending one without causing overlaps, proving the greedy choice is always part of an optimal solution).
- Comparison: "What is the difference between the Fractional Knapsack problem and the 0/1 Knapsack problem? Why does Greedy work for one but fail for the other?"
- Design: "How would you design a meeting room scheduler for a corporate office? What data structures and algorithms would you use to prevent double-booking?"
- Edge Cases: "In the Gas Station problem, what happens if the total gas available is less than the total cost? How does your algorithm handle that in $O(N)$ time?" (Answer: If sum(gas) < sum(cost), it's impossible. The algorithm naturally handles this because the final total_tank will be negative).

## 14. Real-World Applications
- Cloud Resource Allocation (AWS/Azure): When spinning up virtual machines, the hypervisor uses greedy algorithms to pack VMs onto physical servers (Bin Packing problem heuristics) to maximize hardware utilization and minimize power costs.
- CPU Scheduling (Operating Systems): The Shortest Job First (SJF) or Shortest Remaining Time First (SRTF) scheduling algorithms are greedy. They always pick the process with the shortest burst time next to minimize average waiting time.
- Data Compression (Huffman Coding): As mentioned in Unit 16, building the Huffman tree is a greedy process of always merging the two least frequent nodes.
- Routing & Navigation: GPS systems often use greedy heuristics (like A* search) to navigate. They don't calculate every possible route to the destination; they greedily explore paths that seem to move closer to the target based on a heuristic function.

## 15. Unit Summary
- Greedy Algorithms build a solution by making the most optimal local choice at each step.
- They work when the problem has the Greedy Choice Property (local optimum leads to global optimum).
- They fail when local choices restrict future choices irreversibly (e.g., 0/1 Knapsack, arbitrary Coin Change). In those cases, use Dynamic Programming.
- Interval Problems: To maximize non-overlapping events, sort by end time. To merge overlapping events, sort by start time.
- Resource Allocation: To find minimum platforms/rooms, sort arrivals and departures independently and use a two-pointer sweep-line approach.
- Complexity: Usually dominated by sorting, making it $O(N \log N)$ time and $O(1)$ auxiliary space.
- The Interview Key: You must be able to mathematically or logically prove why the greedy choice is correct.

## 16. Memory Tricks
- Activity Selection: "Sort by End Time to free the room."
- Merge Intervals: "Sort by Start Time to catch overlaps."
- Minimum Platforms: "Sort arrivals and departures separately. Sweep the timeline."
- Greedy vs DP: "If I can't undo my choice, it's DP. If my choice leaves the maximum room for future choices, it's Greedy."
- Fractional vs 0/1 Knapsack: "Fractional = Greedy (Sort by Ratio). 0/1 = DP (Use a Table)."

## 17. YouTube Lesson Mapping

Playlist Title: Greedy Algorithms: The Art of the Local Optimum
- Video 1: "Greedy Algorithms Explained: When to be Selfish, When to Plan Ahead"
- Video 2: "Interval Scheduling Masterclass: Why You MUST Sort by End Time"
- Video 3: "The Sweep-Line Algorithm: Solving Minimum Platforms in O(N)"
- Coding Session: "Live Coding: Merge Intervals & Activity Selection"
- Problem Solving Session: "The Gas Station Problem: Greedy Reset Trick"
- Short-Form Ideas: "Why Greedy fails the Coin Change problem", "Sort by Start vs Sort by End in 60 seconds", "The 0/1 Knapsack trap".
- Homework: Solve "Candy Distribution" and explain why it requires two passes (left-to-right, then right-to-left).

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-19-greedy/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-19-greedy/greedy-choice-property
- /learn/cpp-logic/unit-19-greedy/interval-scheduling-merge
- /learn/cpp-logic/unit-19-greedy/sweep-line-algorithm
- /learn/cpp-logic/unit-19-greedy/greedy-vs-dynamic-programming
- Interactive Elements:
- "Interval Visualizer": Users input start/end times. The site visually shows the timeline and demonstrates why sorting by start time fails Activity Selection, while sorting by end time succeeds.
- "Sweep-Line Simulator": An interactive timeline where users place arrival and departure events, and watch the "platform counter" go up and down as a vertical line sweeps across the time axis.
- Navigation:
- Previous: Unit 18 - Advanced Graph Algorithms
- Next: Unit 20 - Dynamic Programming I: The Core Mental Model

End of Unit 19.

*You now know how to make fast, optimal decisions when the future is predictable. But what happens when the future is NOT predictable? What happens when making a locally bad choice right now actually leads to a globally optimal outcome later? When Greedy fails, we must look at the entire picture. We must remember our past choices. We must use Dynamic Programming. To continue to UNIT 20 — Dynamic Programming I: The Core Mental Model, please reply with "Next".*

## Learning Objectives (recorded)

- Understand the Greedy Choice Property and Optimal Substructure.
- Differentiate between Local Optimum and Global Optimum.
- Identify exactly when a Greedy approach works, and when it catastrophically fails (requiring Dynamic Programming).
- Master Sorting-Based Greedy patterns, especially for Interval Problems (Activity Selection, Merge Intervals).
- Solve Resource Allocation problems (Fractional Knapsack, Minimum Platforms).
- Formally justify why a greedy choice is correct during a technical interview.

## Key Takeaways (recorded)

- Greedy Algorithms build a solution by making the most optimal local choice at each step.
- They work when the problem has the Greedy Choice Property (local optimum leads to global optimum).
- They fail when local choices restrict future choices irreversibly (e.g., 0/1 Knapsack, arbitrary Coin Change). In those cases, use Dynamic Programming.
- Interval Problems: To maximize non-overlapping events, sort by end time. To merge overlapping events, sort by start time.
- Resource Allocation: To find minimum platforms/rooms, sort arrivals and departures independently and use a two-pointer sweep-line approach.
- Complexity: Usually dominated by sorting, making it $O(N \log N)$ time and $O(1)$ auxiliary space.
- The Interview Key: You must be able to mathematically or logically prove why the greedy choice is correct.

