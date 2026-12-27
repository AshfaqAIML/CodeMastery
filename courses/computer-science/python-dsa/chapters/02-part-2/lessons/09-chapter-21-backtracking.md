---
lesson_id: PYTHON-DSA-CH02-L09
title: "Backtracking"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "python-dsa"
original_slug: "chapter-21-backtracking"
---

**Summary.** Backtracking is a powerful algorithmic technique used to solve problems that require exploring all possible solutions while eliminating invalid ones efficiently. Backtracking works by incrementally building a solution and abandoning a partial solution as soon…
**Prerequisites.** None recorded.

---

# Backtracking

## Introduction

Backtracking is a powerful algorithmic technique used to solve problems that require exploring all possible solutions while eliminating invalid ones efficiently.

Backtracking works by incrementally building a solution and abandoning a partial solution as soon as it determines that the solution cannot lead to a valid final result.

This technique is widely used in problems involving:

permutations and combinations

puzzle solving

constraint satisfaction problems

decision trees

path finding

Some classic problems solved using backtracking include:

N-Queens problem

Sudoku solver

Permutations generation

Subset generation

Maze solving

Backtracking is often described as a systematic trial-and-error method.

In this chapter we will study:

the concept of backtracking

decision trees

constraint solving

classic backtracking problems such as N-Queens and permutations

## Intuition Behind Backtracking

Imagine solving a maze.

At each junction you have several possible paths.

You choose one path and move forward.

### If the path leads to a dead end:

- you go back to the previous junction

- try another path

This process of exploring and reversing decisions is called backtracking.

### Example decision tree:

### Start ├── Path A │ ├── A1 │ └── A2 └── Path B ├── B1 └── B2

If A1 fails, we go back and try A2.

## Problem the Concept Solves

Many problems require checking all possible configurations.

### Example:

### Sudoku

Try numbers in each cell while respecting Sudoku rules.

### N-Queens

Place queens on a chessboard so that no queen attacks another.

### Permutations

Generate all possible arrangements of elements.

A brute force solution would test every possibility.

Backtracking improves this by pruning invalid branches early.

## Core Theory

Backtracking algorithms follow a common structure.

### Steps:

- Choose a candidate solution.

- Check whether the candidate is valid.

- If valid, continue building the solution.

- If invalid, backtrack and try another option.

### General structure:

### chooseexploreunchoose (backtrack)

## Decision Tree Representation

Backtracking problems can be visualized using decision trees.

```py
Example: permutations of {1,2,3}
```

[] / | \ [1] [2] [3] / \ / \ / \ [1,2][1,3] ...

The algorithm explores each branch until all possibilities are tested.

## Example Problem — Permutations

### Problem:

Generate all permutations of a list of numbers.

### Example input:

### [1,2,3]

### Output:

### [1,2,3][1,3,2][2,1,3][2,3,1][3,1,2][3,2,1]

## Python Implementation

```py
def permutations(nums): result = [] def backtrack(path): if len(path) == len(nums): result.append(path[:]) return for num in nums: if num not in path: path.append(num) backtrack(path) path.pop() backtrack([]) return resultprint(permutations([1,2,3]))
```

## N-Queens Problem

The N-Queens problem asks us to place N queens on an N×N chessboard so that no two queens attack each other.

### Rules:

- queens cannot share the same row

- queens cannot share the same column

- queens cannot share the same diagonal

### Example solution for 4 queens:

. Q . .. . . QQ . . .. . Q .

## Python Implementation

```py
def solve_n_queens(n): board = [-1]*n solutions = [] def is_safe(row, col): for i in range(row): if board[i] == col or \ abs(board[i] - col) == abs(i - row): return False return True def backtrack(row): if row == n: solutions.append(board[:]) return for col in range(n): if is_safe(row, col): board[row] = col backtrack(row+1) board[row] = -1 backtrack(0) return solutionsprint(solve_n_queens(4))
```

## Sudoku Solver

Sudoku puzzles can also be solved using backtracking.

### Steps:

- Find an empty cell.

- Try numbers 1–9.

- Check if the number is valid.

- Continue recursively.

- Backtrack if no number works.

Backtracking systematically explores all possibilities until a valid solution is found.

## Time Complexity

Backtracking algorithms often have exponential complexity.

### Example:

However, pruning invalid solutions significantly reduces computation.

## Visualization

```py
Example: generating permutations of {1,2}
```

### [] / \ [1] [2] / \[1,2] [2,1]

Each branch represents a decision.

## Real-World Applications

Backtracking is used in many real-world systems.

## Puzzle Solvers

Sudoku, crossword puzzles, and board games.

## Artificial Intelligence

Game search algorithms explore possible moves.

## Constraint Satisfaction Problems

Scheduling, resource allocation, and planning.

## Combinatorial Optimization

Generating combinations and subsets.

## Common Mistakes Beginners Make

### Forgetting to undo choices

Backtracking requires removing the last decision.

### Incorrect constraint checking

Invalid solutions must be pruned early.

### Inefficient state representation

State variables must represent the current partial solution correctly.

## Interview Tips

Backtracking problems frequently appear in coding interviews.

### Common interview problems include:

- permutations and combinations

- subsets generation

- N-Queens

- Sudoku solver

- word search in grid

### Interviewers expect candidates to:

- build decision trees

- manage recursion carefully

- prune invalid branches efficiently.

## Exercises

## Conceptual Questions

- What is backtracking?

- How does backtracking differ from brute force?

- What is a decision tree in backtracking?

- Why is pruning important?

- What types of problems use backtracking?

## Coding Exercises

- Generate permutations of a list.

- Generate subsets of a set.

- Implement N-Queens solver.

## Interview Problems

- Solve Sudoku puzzle.

- Generate all combinations of numbers.

- Word search in a grid.

## Summary

Backtracking is an essential technique for solving constraint satisfaction and combinatorial problems in computer science.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- Backtracking is a recursive algorithmic technique used to explore possible solutions.
- It builds solutions incrementally and backtracks when a solution becomes invalid.
- Problems solved using backtracking include permutations, N-Queens, and Sudoku.
- Backtracking explores solution spaces using decision trees.
- Although backtracking may have exponential complexity, pruning invalid paths makes it practical.

