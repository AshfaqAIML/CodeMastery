---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH05-L01
title: "Algorithms: The Art of Step-by-Step Problem Solving"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH05
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 1
tags: "algorithms,linear-search,binary-search,sorting,selection-sort,recursion,base-case,optimization,problem-solving"
original_slug: "algorithms-searching-sorting-recursion"
---

**Summary.** Parts 7–15 explored the machine. This part returns to the idea at the heart of everything: the algorithm. Part 1 gave you the basic definition. Now we go deeper — what makes an algorithm good, how searching and sorting really work, what recursion is, and what engineers mean by optimization. These ideas are the foundation of the entire DSA subject that follows this course.
**Prerequisites.** label: Part 1 — the basic idea of an algorithm; subjectSlug: computer-science-foundations; tutorialSlug: introduction-to-computer-science; label: Part 9 — the stack (needed for recursion); subjectSlug: computer-science-foundations; tutorialSlug: memory-hierarchy-addresses-stack-heap-virtual; label: Part 14 — variables, conditions, loops, functions; subjectSlug: computer-science-foundations; tutorialSlug: programming-fundamentals-concepts

**Learning objectives.** By the end of this lesson you should be able to:
- The precise definition and properties of algorithms
- Algorithm vs program vs code
- Making tea as an algorithm — and what it teaches
- Searching: linear and binary search
- Sorting: selection sort walkthrough
- Recursion and base cases
- Optimization and trade-offs

---

# Algorithms: The Art of Step-by-Step Problem Solving

## 16.1 What Is an Algorithm, Precisely?

In Part 1 we said an algorithm is a precise, finite sequence of steps that solves a problem. Let us tighten that definition, because precision matters here.

**Algorithm:** A step-by-step procedure that takes some input, follows clearly defined steps, produces an output, and finishes in a limited amount of time.

Every word in that definition is load-bearing. An algorithm must have:

- **Input** — The data it works on. An algorithm can have zero or more inputs.
- **Output** — The result it produces. At least one — an algorithm with no result has no purpose.
- **Definiteness** — Every step is unambiguous. "Add a pinch of salt" fails this test; "add 3 grams of salt" passes it.
- **Finiteness** — The procedure must eventually end. A procedure that runs forever is not an algorithm.
- **Effectiveness** — Each step must be simple enough to actually carry out. "Solve the problem" is not a step.

## 16.2 Algorithm vs Program vs Code

These three words describe three different layers of the same journey:

*Three layers of one idea*
| Term | What it is | Written in | Analogy |
|---|---|---|---|
| Algorithm | The solution idea itself | Human language, diagrams, pseudocode | The blueprint |
| Program | The algorithm expressed for a machine | A programming language | The construction plans in official format |
| Code | The actual text written in that language | Specific syntax (Python, C, Java…) | The bricks and mortar |

> important: Key idea: One algorithm can become many programs. Binary search, which you meet below, is the same algorithm whether written in Python, C, or Java. Algorithms are the durable ideas; code is how we spell them today.

## 16.3 A Warm-Up: Making Tea as an Algorithm

Here is an algorithm for making tea:

```text
1. Fill the kettle with water.
2. Turn the kettle on.
3. Wait until the water boils.
4. Place a tea bag in a cup.
5. Pour the boiled water into the cup.
6. Wait 3 minutes.
7. Remove the tea bag.
```

This looks harmless, but it teaches three deep lessons that professional engineers wrestle with daily:

1. Definiteness: Step 3 says "wait until the water boils." How does the executor check? For a computer, every condition must be measurable — "wait until the temperature sensor reads 100°C." Vague steps break machines.
1. Edge cases: What if there is no water? No cup? No tea bags? A robust algorithm says what to do in every situation, including the unusual ones.
1. Hidden assumptions: This algorithm assumes a working kettle and a heat source. Every algorithm runs on assumptions; good engineers make them explicit.

## 16.4 Why Algorithms Matter: The Phone Book Problem

Here is a question that reveals why algorithms are the core of Computer Science:

> You need to find one name in a phone book of 1,000 names. How do you do it?

There is more than one answer. You could start at the first name and check each one in order. Or you could open the book in the middle, check whether your name comes before or after that page, and throw away half the book. Both methods find the name. But they are dramatically different in effort.

This is the central insight of the subject: **the same problem can have many solutions, and the choice of solution matters more than the speed of the machine.** A clever algorithm on a slow computer often beats a naive algorithm on a fast one.

Let us study those two methods properly. They are our first algorithms.

## 16.5 Searching

**Searching** means finding a target item inside a collection of data. It is one of the most common tasks in computing: databases search, search engines search, your phone searches your contacts.

### Linear Search: Check Every Item

**Linear search:** Start at the first item and check each item in order until the target is found or the collection ends.

```text
FUNCTION linearSearch(list, target)
    index ← 0
    WHILE index < length of list DO
        IF list[index] = target THEN
            RETURN index
        END IF
        index ← index + 1
    END WHILE
    RETURN "not found"
END FUNCTION
```

Linear search works on *any* list — sorted or not. Its cost is simple to understand: for 1,000 items, you may check up to 1,000 items.

### Binary Search: Divide and Conquer

Now imagine the list is **sorted**. That one fact unlocks a dramatically better method.

> analogy: Real-World Analogy Think of the number-guessing game: someone picks a number from 1 to 100, and after each guess says "higher" or "lower." You would never guess 1, 2, 3, 4… in order. You would guess 50, then 75 or 25, halving the possibilities every time. That game is binary search.

**Binary search:** On a sorted collection, check the middle item. If it is the target, stop. If the target is larger, repeat on the right half; if smaller, repeat on the left half. Each step discards half of the remaining items.

### Worked Example: Find 23

```text
List (sorted): [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]

Step 1: middle is 16.  16 < 23 → discard left half.
Step 2: middle of remainder is 56.  56 > 23 → discard right half.
Step 3: middle of remainder is 23.  Found!
```

Three steps found the answer in a list of ten. The halving is what makes binary search extraordinary. Look at the numbers:

*Linear vs binary search — worst-case steps*
| Items | Linear search (max steps) | Binary search (max steps) |
|---|---|---|
| 100 | 100 | 7 |
| 1,000 | 1,000 | 10 |
| 1,000,000 | 1,000,000 | 20 |
| 1,000,000,000 | 1,000,000,000 | 30 |

A billion items, answered in about thirty steps. Each time the data doubles, binary search needs only one extra step. That is why databases and search systems are built around sorted, indexed data — a theme that returns in Part 24.

> warning: Warning: Binary search requires sorted data. Applying it to an unsorted list produces wrong answers silently. This is one of the most common beginner bugs.

## 16.6 Sorting

Binary search gave us a bargain — but it demanded sorted data. So the next natural question is: **how do we sort?**

Sorting is a perfect training ground for algorithmic thinking: the problem is easy to state, yet there are many solutions with very different costs. We will study one simple method completely, so you experience what analyzing an algorithm feels like.

### Selection Sort: Repeatedly Pick the Smallest

**Selection sort:** Scan the unsorted part of the list, find the smallest item, and swap it into the next position. Repeat until the whole list is sorted.

### Worked Example: Sort [29, 10, 14, 37, 13]

```text
Pass 1: smallest is 10 → swap with 29
        [10 | 29, 14, 37, 13]

Pass 2: smallest of the rest is 13 → swap with 29
        [10, 13 | 14, 37, 29]

Pass 3: smallest of the rest is 14 → already in place
        [10, 13, 14 | 37, 29]

Pass 4: smallest of the rest is 29 → swap with 37
        [10, 13, 14, 29 | 37]

Done:   [10, 13, 14, 29, 37]
```

The vertical bar shows the boundary: everything left of it is sorted and never touched again. Each pass grows the sorted region by one item.

Selection sort is easy to understand and prove correct — but slow for large lists, because each pass scans the remaining items again. Computer scientists have invented far faster sorting algorithms (merge sort, quicksort, and others), which you will meet in the dedicated DSA subject. For now, the lesson is the method: state the idea, trace it, then ask what it costs.

## 16.7 Recursion: A Function That Calls Itself

Now one of the most beautiful — and initially confusing — ideas in programming.

**Recursion:** Solving a problem by writing a function that calls a smaller version of itself, until it reaches a case so simple it can be answered directly.

Every correct recursion needs two ingredients:

- **Base case** — The simplest possible input, answered directly with no further calls. This is where the recursion stops.
- **Recursive step** — The call that reduces the problem toward the base case.

> analogy: Real-World Analogy Imagine asking a colleague a task. Instead of doing it, they hand a slightly smaller version to another colleague, who hands an even smaller version onward — until someone receives a task so tiny they just do it, and the answers travel back up the chain. That is recursion.

### Example: Factorial

The factorial of a number n (written n!) is the product of all whole numbers from 1 to n. For example, 4! = 4 × 3 × 2 × 1 = 24.

```text
FUNCTION factorial(n)
    IF n = 1 THEN          ← base case
        RETURN 1
    END IF
    RETURN n * factorial(n - 1)   ← recursive step
END FUNCTION
```

Trace of `factorial(4)`:

```text
factorial(4)
 = 4 × factorial(3)
 = 4 × 3 × factorial(2)
 = 4 × 3 × 2 × factorial(1)
 = 4 × 3 × 2 × 1          ← base case reached
 = 24                       ← answers travel back up
```

Remember Part 9? Each pending call waits on the **stack**. The calls pile up (4, then 3, then 2…) until the base case, then unwind as answers return. If you forget the base case, the calls never stop — the stack fills until the program crashes with the very error named after the website: **stack overflow**.

## 16.8 Optimization: Better, Not Just Working

**Optimization:** Improving an algorithm or system to use less of some resource — usually time (fewer steps) or space (less memory) — while keeping it correct.

Binary search versus linear search was already optimization in action: same problem, same correct answers, wildly different cost. Here is the most important trade-off in all of computing:

> important: Key idea — the space-time trade-off: You can often save time by spending memory, or save memory by spending time. Caches (Part 8) are this trade-off in hardware: a small amount of fast memory saves repeated slow trips to RAM. Lookup tables are the same idea in software: store a precomputed answer instead of recalculating it.

Optimization is never free and never absolute. An optimized algorithm is optimized *for something*: speed, memory, simplicity, energy. Professional engineers ask "optimized for what, and at what cost?" before changing anything.

## 16.9 Algorithms Are Everywhere

These ideas are not abstract exercises. They run the modern world:

- Map navigation uses pathfinding algorithms to find the fastest route among millions of roads.
- Search engines rank billions of pages using sorting and scoring algorithms.
- Recommendation systems search enormous catalogs for items similar to what you liked.
- Database indexes are binary-search structures in disguise — the reason queries return in milliseconds instead of hours.

Part 18 will give us the formal language for measuring all this — Big O notation. But you already have the intuition: count the steps, watch how they grow, and remember that the algorithm choice dominates the hardware.

## Where This Knowledge Is Used Later

- Part 17 — Computational Thinking — the mindset behind algorithm design.
- Part 18 — Complexity — Big O formalizes the step-counting you just practiced.
- Part 19 — Data Structures — structures and algorithms are partners; trees and hash tables exist to make searching faster.
- DSA in C++ — the dedicated course that builds directly on this part.
- Databases (Part 24) — indexes are search structures.
- Interviews — searching, sorting, and recursion are the most-tested topics in technical interviews.

## Common Beginner Mistakes

1. Mistake: Treating the algorithm and the code as the same thing. **Why it happens:** Beginners usually meet algorithms inside code. **Better approach:** Design first, code second. An algorithm written in pseudocode can be reviewed, corrected, and translated into any language. Skipping to code locks in bad designs early.
1. Mistake: Forgetting edge cases. **Why it happens:** The normal case works, so the design feels finished. **Better approach:** Always ask: what if the list is empty? The target is absent? The input is already sorted? There is one item? Robust algorithms answer all of these.
1. Mistake: Using binary search on unsorted data. **Why it happens:** Binary search is faster, so it is tempting everywhere. **Better approach:** Its correctness depends entirely on the sorted guarantee. Unsorted data, unsorted results. Check the precondition first.
1. Mistake: Writing recursion without a reachable base case. **Why it happens:** The recursive step is written first and the stopping condition is an afterthought. **Better approach:** Write the base case first, then verify every recursive call moves toward it. Trace small inputs by hand — exactly like the factorial(4) trace above.

## Check Your Understanding

### Practical Questions

1. Name the five properties an algorithm must satisfy.
1. Why does binary search need sorted data?
1. Why does selection sort get slower as lists grow?
1. What two ingredients does every correct recursion need?
1. Explain the space-time trade-off in one sentence.

### Exercises (answers below)

1. Using binary search on the sorted list [3, 7, 11, 15, 19, 23, 27], how many steps does it take to find 27? Show each midpoint.
1. Apply one pass of selection sort to [45, 12, 89, 33, 7]. What does the list look like afterward?
1. A recursive function has no base case. What happens when it runs, and which concept from Part 9 explains it?
1. A list has 1,000,000 items. Roughly how many steps does binary search need in the worst case?

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>
                        Step 1: middle 15 — too small, go right. Step 2:
                        middle 23 — too small, go right. Step 3: middle
                        27 — found. <strong>3 steps.</strong>
                    </li>
                    <li>
                        The smallest is 7; swap it with 45:
                        <strong>[7, 12, 89, 33, 45]</strong>.
                    </li>
                    <li>
                        It calls itself forever, filling the call stack
                        until the program crashes with a stack overflow.
                    </li>
                    <li>
                        About <strong>20 steps</strong> (each step halves
                        the search space; see the table in 16.5).
                    </li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Write your morning routine as pseudocode, then upgrade it: add one condition and one loop, and list two edge cases it should handle.
1. Trace selection sort on [8, 3, 5, 1] completely — all passes — on paper.
1. Invent a recursive algorithm for counting down from n to 1, printing each number. Identify its base case.

## Summary

- An algorithm is a definite, finite, effective step-by-step procedure with input and output.
- Algorithms are ideas; programs are their machine-readable form; code is the text.
- Linear search checks items one by one; binary search halves a sorted list each step — about 30 steps for a billion items.
- Selection sort grows a sorted region by repeatedly placing the smallest remaining item.
- Recursion solves problems via smaller versions of themselves; the base case stops the chain, and the stack holds the pending calls.
- Optimization trades resources — most famously, space for time.

## Learning Objectives (recorded)

- The precise definition and properties of algorithms
- Algorithm vs program vs code
- Making tea as an algorithm — and what it teaches
- Searching: linear and binary search
- Sorting: selection sort walkthrough
- Recursion and base cases
- Optimization and trade-offs

## Key Takeaways (recorded)

- The choice of algorithm matters more than the speed of the machine.
- Sorted data unlocks dramatically faster searching.
- Every recursion needs a base case and progress toward it.
- Count the steps; watch how they grow as input grows.

## Self-Assessment (recorded)

- State the five properties of an algorithm?
- Explain binary search using the number-guessing game?
- Trace selection sort on a five-item list?
- Define base case and recursive step?
- Explain why missing a base case causes a stack overflow?
- Describe the space-time trade-off with the cache example?

