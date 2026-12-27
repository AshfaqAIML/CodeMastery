---
lesson_id: PYTHON-DSA-CH02-L07
title: "Greedy Algorithms"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 7
tags: "python-dsa"
original_slug: "chapter-19-greedy-algorithms"
---

**Summary.** A greedy algorithm is an algorithmic strategy that makes the best possible choice at each step with the hope of finding the global optimal solution. Instead of considering all possible solutions, greedy algorithms make locally optimal decisions and move…
**Prerequisites.** None recorded.

---

# Greedy Algorithms

## Introduction

A greedy algorithm is an algorithmic strategy that makes the best possible choice at each step with the hope of finding the global optimal solution.

Instead of considering all possible solutions, greedy algorithms make locally optimal decisions and move forward without reconsidering previous choices.

Greedy algorithms are widely used in many optimization problems such as:

minimum spanning tree algorithms

shortest path algorithms

scheduling problems

resource allocation problems

Examples of greedy algorithms include:

Activity Selection Problem

Huffman Coding

Prim’s Algorithm

Kruskal’s Algorithm

Dijkstra’s Algorithm

Greedy algorithms are important because they often produce efficient and simple solutions for complex optimization problems.

In this chapter, we will study:

greedy algorithm strategy

properties of greedy algorithms

activity selection problem

coin change problem

advantages and limitations of greedy methods

## Intuition Behind Greedy Algorithms

Imagine you are buying items with limited money and want to maximize value.

Instead of analyzing every possible combination, you might choose the most valuable item available first.

### Example:

### Items:A – value 100B – value 50C – value 20

### Greedy strategy:

### Pick item A firstThen BThen C

The algorithm makes the best immediate decision without worrying about future consequences.

This approach often works for many optimization problems.

## Problem the Concept Solves

Some problems require finding optimal solutions among many possibilities.

### For example:

### Scheduling Tasks

Choose maximum number of activities without overlapping.

### Currency Change

Find minimum number of coins to make an amount.

### Data Compression

Use optimal encoding for characters.

Instead of checking every possible combination, greedy algorithms build solutions step-by-step by selecting the best immediate option.

## Core Theory

Greedy algorithms rely on two important properties.

## Greedy Choice Property

A problem has the greedy choice property if a globally optimal solution can be achieved by choosing the locally optimal choice at each step.

### Example:

Choosing the shortest edge in Kruskal’s algorithm always leads toward the optimal solution.

## Optimal Substructure

A problem exhibits optimal substructure if the optimal solution of the problem contains optimal solutions to its subproblems.

### Example:

Shortest path problems.

### If the shortest path from A to C passes through B, then:

### Shortest(A → B)+Shortest(B → C)

forms the shortest path from A to C.

## Activity Selection Problem

The activity selection problem is a classic greedy algorithm problem.

### Problem:

Given a set of activities with start and finish times, select the maximum number of non-overlapping activities.

### Example:

### Goal:

Select maximum number of activities without overlapping.

## Greedy Strategy

- Sort activities by finish time.

- Select the first activity.

- Select the next activity whose start time is greater than or equal to the previous finish time.

## Visualization

### Sorted activities:

### A1 (1,3)A2 (2,5)A3 (4,7)A4 (6,9)A5 (8,10)

### Selection process:

### Select A1Select A3Select A5

### Maximum activities:

### A1, A3, A5

## Python Implementation

```py
def activity_selection(activities): activities.sort(key=lambda x: x[1]) selected = [activities[0]] last_finish = activities[0][1] for start, finish in activities[1:]: if start >= last_finish: selected.append((start, finish)) last_finish = finish return selectedactivities = [(1,3),(2,5),(4,7),(6,9),(8,10)]print(activity_selection(activities))
```

## Coin Change Problem

### Problem:

Given coins of different denominations, find the minimum number of coins needed to make a given amount.

### Example:

### Coins:

### 1, 5, 10, 25

### Amount:

### 63

### Greedy solution:

### + 25 + 10 + 1 + 1 + 1

### Total coins:

### coins

The greedy algorithm always selects the largest denomination first.

## Python Implementation

```py
def coin_change(coins, amount): coins.sort(reverse=True) result = [] for coin in coins: while amount >= coin: amount -= coin result.append(coin) return resultcoins = [1,5,10,25]amount = 63print(coin_change(coins, amount))
```

## Visualization

### Example coin selection:

Amount = 63Pick 25 → remaining 38Pick 25 → remaining 13Pick 10 → remaining 3Pick 1 → remaining 2Pick 1 → remaining 1Pick 1 → remaining 0

## Time Complexity

### For most greedy algorithms:

### O(n log n)

This often comes from sorting operations.

## Advantages of Greedy Algorithms

Greedy algorithms have several benefits.

### Simple implementation

They are often easier to implement than dynamic programming algorithms.

### Efficient performance

Greedy algorithms typically run faster.

### Low memory usage

They do not store many intermediate states.

## Limitations of Greedy Algorithms

Greedy algorithms do not always produce optimal solutions.

### Example:

### Coin denominations:

### 1, 3, 4

### Amount:

### 6

### Greedy solution:

### + 1 + 1 = 3 coins

### Optimal solution:

### + 3 = 2 coins

Thus greedy strategy fails for this case.

## Real-World Applications

Greedy algorithms are widely used in many systems.

## Network Design

Minimum spanning tree algorithms use greedy strategy.

## Data Compression

Huffman coding uses greedy algorithms to generate optimal codes.

## Scheduling Systems

Operating systems schedule tasks using greedy strategies.

## Routing Systems

Shortest path algorithms often use greedy methods.

## Common Mistakes Beginners Make

### Assuming greedy always works

Some problems require dynamic programming instead.

### Ignoring sorting step

Many greedy algorithms require sorting before selection.

### Not verifying optimal substructure

Greedy only works when specific properties exist.

## Interview Tips

Greedy algorithms frequently appear in coding interviews.

### Common problems include:

- activity selection

- coin change

- job scheduling

- Huffman coding

### Interviewers expect candidates to:

- recognize greedy patterns

- justify greedy choice property

- analyze complexity

## Exercises

## Conceptual Questions

- What is a greedy algorithm?

- What is the greedy choice property?

- What is optimal substructure?

- Why do greedy algorithms work for activity selection?

- When does greedy fail?

## Coding Exercises

- Implement activity selection algorithm.

- Implement coin change using greedy strategy.

- Solve job scheduling problem.

## Interview Problems

- Minimum number of platforms required at a railway station.

- Huffman coding problem.

- Fractional knapsack problem.

## Summary

Greedy algorithms are powerful tools for solving optimization problems efficiently, and they play an important role in many real-world computing systems.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- Greedy algorithms make locally optimal decisions at each step.
- They rely on greedy choice property and optimal substructure.
- Classic examples include activity selection and coin change.
- Greedy algorithms are efficient and easy to implement.
- However, greedy strategies do not always produce optimal solutions.

