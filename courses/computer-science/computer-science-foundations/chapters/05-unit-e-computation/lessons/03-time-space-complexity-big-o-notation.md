---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH05-L03
title: "Time and Space Complexity: How to Measure Algorithm Efficiency"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH05
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 28
order: 3
tags: "big-o,time-complexity,space-complexity,efficiency,o-1,o-log-n,o-n,o-n-log-n,o-n-squared,o-2-n,algorithm-analysis"
original_slug: "time-space-complexity-big-o-notation"
---

**Summary.** Part 16 showed that binary search needs about 30 steps for a billion items while linear search needs a billion steps. But how do we express such comparisons precisely, for any algorithm, without running it? This part introduces the language of efficiency: time complexity, space complexity, and Big O notation — intuition first, mathematics second.
**Prerequisites.** label: Part 16 — algorithms, searching, sorting, recursion; subjectSlug: computer-science-foundations; tutorialSlug: algorithms-searching-sorting-recursion; label: Part 9 — the stack (for recursion's memory cost); subjectSlug: computer-science-foundations; tutorialSlug: memory-hierarchy-addresses-stack-heap-virtual

**Learning objectives.** By the end of this lesson you should be able to:
- What efficiency means and how to measure it fairly
- Big O notation, explained in plain language
- The six complexity classes that matter most
- Reading complexity from the shape of code
- Space complexity and the cost of recursion
- Simplification rules and practical judgment

---

# Time and Space Complexity: How to Measure Algorithm Efficiency

## 18.1 What Is Efficiency — and Why Not Use a Stopwatch?

The most obvious way to compare two algorithms is to run both and time them. But that fails as a general method, for three reasons:

1. Hardware differs. A slow algorithm on a fast machine can beat a fast algorithm on an old one. The stopwatch measured the machine, not the algorithm.
1. Languages and settings differ. The same algorithm runs at different speeds in different languages and configurations.
1. Inputs differ. An algorithm might be fast on 100 items and catastrophic on 10 million.

We need a measure that is independent of machines, languages, and luck. Computer science found one:

> important: Key idea: Measure an algorithm by counting how many basic steps it takes — and, above all, by asking how that count grows as the input grows .

We write **n** for the size of the input: the number of items in a list, the number of users in a system, the number of characters in a text. The central question of algorithm analysis is:

> When n doubles, what happens to the work?

That question is everything. The answer classifies the algorithm.

## 18.2 Big O Notation: The Language of Growth

**Big O notation:** A notation that describes how the step count (or memory use) of an algorithm grows as the input size grows, focusing on the dominant trend and ignoring small details.

When we say an algorithm is **O(n)** — read "order of n" — we mean: as the input grows, the work grows in proportion to it, up to a constant factor. The notation deliberately ignores two things:

- **Constants** — An algorithm taking 2n steps and one taking 50n steps are both O(n). Doubling the input doubles the work for both; the 50× difference is real but secondary.
- **Lower-order terms** — An algorithm taking n² + 5n + 100 steps is O(n²). For large n, the n² term swallows everything else.

Why throw away information? Because Big O answers the question that matters at scale: **the shape of growth**. A linear algorithm (O(n)) will eventually beat a quadratic one (O(n²)) no matter how clever the constants are. The shape wins in the long run — and real systems eventually face large inputs.

> analogy: Real-World Analogy Imagine comparing two savings plans. Plan A adds $1,000 every month. Plan B doubles your balance every month, starting from $1. In the first months, Plan A looks better. But growth shape decides the ending: doubling wins overwhelmingly, given time. Big O is about recognizing which "plan" an algorithm follows.

One convention: Big O usually describes the **worst case** — the most work the algorithm could face on any input of size n. This is the guarantee engineers can rely on.

## 18.3 The Six Classes That Matter Most

Nearly every algorithm you meet for years will land in one of six classes. Let us build each from intuition.

### O(1) — Constant Time

The work is the same no matter how big the input is.

Example: reading the first element of a list, or checking whether a number is even. Whether the list holds 10 items or 10 billion, "give me item number 0" is one step.

```text
firstItem ← list[0]     ← one step, for any list size
```

### O(log n) — Logarithmic Time

First, the word "logarithm" in plain terms:

**log₂ n (read "log n"):** The number of times you can divide n in half before you reach 1. For example, log₂ of 8 is 3, because 8 → 4 → 2 → 1 takes three halvings.

O(log n) appears whenever each step throws away half of the remaining work. You already know the champion: **binary search** (Part 16). Each comparison discards half the list, so a billion items cost about 30 steps. Doubling the input adds just one step.

### O(n) — Linear Time

The work grows in direct proportion to the input. Double the input, double the work.

The classic shape is a single loop over the input:

```text
FOR each item IN list DO
    PRINT item
END FOR
```

Linear search (Part 16) is O(n): worst case, every item is checked. So is finding the largest item, counting items, or summing a list — one pass each.

### O(n log n) — The Sorting Sweet Spot

The best general-purpose sorting algorithms — merge sort and its relatives — work at this rate. Intuition: each of the n items participates in about log n levels of halving and merging. For a million items, that is roughly 20 million operations — large, but manageable.

You will see how this works inside the dedicated DSA subject; for now, remember the association: **efficient sorting lives at O(n log n)**.

### O(n²) — Quadratic Time

The work grows with the input multiplied by itself. Double the input, *quadruple* the work.

The classic shape is a loop inside a loop, both over the input:

```text
FOR each item i IN list DO
    FOR each item j IN list DO
        compare i with j
    END FOR
END FOR
```

Selection sort (Part 16) is O(n²): n passes, each scanning up to n remaining items. Fine for 100 items; painful for 100,000.

### O(2ⁿ) — Exponential Time

Each extra item *doubles* the work. This growth is explosive:

```text
n = 10  →  1,024 steps
n = 20  →  1,048,576 steps
n = 30  →  over a billion steps
n = 100 →  more steps than atoms in the observable universe
```

Exponential complexity appears when an algorithm explores all combinations — for example, listing every subset of a set (n items produce 2ⁿ subsets), or the naive recursive Fibonacci calculation, which re-solves the same subproblems again and again. Such algorithms are practical only for tiny inputs.

## 18.4 Seeing the Differences Side by Side

*Steps by input size — the intuition table*
| Class | n = 10 | n = 1,000 | n = 1,000,000 | Feeling |
|---|---|---|---|---|
| O(1) | 1 | 1 | 1 | Instant, always |
| O(log n) | ~3 | ~10 | ~20 | Barely notices growth |
| O(n) | 10 | 1,000 | 1,000,000 | Fair — proportional |
| O(n log n) | ~33 | ~10,000 | ~20,000,000 | Good, at scale |
| O(n²) | 100 | 1,000,000 | 10¹² | Fine small, painful large |
| O(2ⁿ) | 1,024 | ≈ 10³⁰¹ | impossible | Explodes |

And the growth curves, sketched:

```text
Steps
  ↑                        .· O(2ⁿ)
  │                     .·
  │                  .·  O(n²)
  │               .·
  │            .·   O(n log n)
  │         .·— O(n)
  │     .·—  O(log n)
  │ .·—  O(1)
  └──────────────────────────→  Input size n
```

Study this table until it feels obvious. It is the single most useful intuition in algorithm work.

## 18.5 Reading Complexity from the Shape of Code

With practice, complexity is visible at a glance:

*Code shapes and their usual complexity*
| Code shape | Typical complexity |
|---|---|
| A few simple operations, no loop | O(1) |
| Input halved each step | O(log n) |
| One loop over the input | O(n) |
| A loop containing another loop over the input | O(n²) |
| Efficient sorting, then a scan | O(n log n) |
| Two recursive calls that shrink the problem slowly | Often exponential — check carefully |

> tip: Tip: Sequential steps add; nested loops multiply. Two O(n) steps in a row stay O(n). An O(n) loop containing an O(n) loop becomes O(n²).

## 18.6 Space Complexity: The Other Half of Efficiency

Time is not the only resource. Algorithms also consume memory, and that cost grows with input too.

**Space complexity:** How much extra memory an algorithm needs as the input size grows — measured with the same Big O notation.

Examples make it concrete:

- Linear search needs only a few variables, whatever the list size: O(1) space .
- Making a full copy of a list needs memory proportional to the list: O(n) space .
- Binary search keeps only a few index variables: O(1) space — one reason it is so beloved.

Recursion has a special relationship with space. Remember Part 9: every pending recursive call waits on the stack. A recursion that goes n levels deep uses **O(n) stack space**. Our factorial function (Part 16) is O(n) in time *and* O(n) in stack depth. Deep recursion can exhaust the stack — another reason the base case matters.

## 18.7 The Trade-Off, Revisited

Part 16 introduced the space-time trade-off. Big O makes it precise. Consider finding whether a word appears in a list, asked thousands of times:

- Save time, spend space: copy all words into a fast lookup structure once (O(n) space), then answer each question quickly.
- Save space, spend time: keep nothing; scan the whole list (O(n) time) for every question.

Neither is universally right. Engineers choose based on what is scarce: memory, time, or simplicity.

## 18.8 Why This Matters in the Real World

- Databases: an index turns a full table scan (O(n)) into a tree lookup (O(log n)). Part 24 shows how; this is why.
- Scaling: code that feels instant for 100 users can collapse at 100,000 if its complexity is quadratic or worse. Complexity analysis is how engineers predict that collapse before it happens.
- Interviews: nearly every coding interview asks for the complexity of your solution. It is the shared vocabulary of the profession.

> info: A note on small inputs: For tiny n, constants genuinely matter — an O(n²) algorithm with small overhead can beat an O(n log n) one on 20 items. Big O is about scale. Professional judgment uses both: complexity for the long run, measurement for the details.

## Where This Knowledge Is Used Later

- Part 19 — Data Structures — every structure is advertised by its operation complexities.
- DSA in C++ — complexity analysis is the daily language of that entire subject.
- Databases (Part 24) — index design is applied O(log n).
- System design (Part 32 onward) — capacity planning asks "what happens when n grows 100×?" — exactly the Big O question.
- Interviews — state the complexity of every solution you propose.

## Common Beginner Mistakes

1. Mistake: Judging algorithms by running them on one machine. **Why it happens:** Timers feel objective. **Better approach:** Timings measure the machine, the language, and the specific input. Count steps and study growth instead — then measure only to confirm.
1. Mistake: Reading Big O as an exact step count. **Why it happens:** The notation looks like a formula. **Better approach:** Big O describes growth shape, ignoring constants. O(n) could be 3n steps or 300n steps. The shape tells you what happens when the input doubles; the constant tells you the rest.
1. Mistake: Ignoring space complexity. **Why it happens:** Time feels more dramatic than memory. **Better approach:** Every algorithm has both costs. Copy-heavy solutions and deep recursion spend memory invisibly — until the machine runs out.
1. Mistake: Declaring O(n²) "always bad." **Why it happens:** The intuition table is memorable. **Better approach:** Complexity is judged against realistic input sizes. Quadratic is fine for small, bounded data and terrible for unbounded growth. Ask "how big does n get?" before judging.

## Check Your Understanding

### Practical Questions

1. Why can't we rely on stopwatch timing to compare algorithms?
1. In plain language, what does log₂ n count?
1. What happens to the work of an O(n²) algorithm when the input doubles?
1. Why is binary search O(log n) — and O(1) space?
1. Why does deep recursion consume memory even if it creates no lists or objects?

### Exercises (answers below)

Name the time complexity of each pseudocode fragment (input size = n):

1. PRINT list[n - 1]
1. FOR each item IN list DO PRINT item END FOR
1. A loop over the list containing another loop over the list.
1. WHILE n > 1 DO n ← n / 2 END WHILE
1. Creating a copy of the entire list, then printing the copy once.
1. What is the space complexity of exercise 5?

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li><strong>O(1)</strong> — one step, any size.</li>
                    <li><strong>O(n)</strong> — one pass.</li>
                    <li><strong>O(n²)</strong> — nested loops multiply.</li>
                    <li>
                        <strong>O(log n)</strong> — the value halves each
                        iteration.
                    </li>
                    <li>
                        <strong>O(n)</strong> — the copy costs O(n) space
                        to create and O(n) time to print; the larger term
                        dominates.
                    </li>
                    <li>
                        <strong>O(n)</strong> — the copy holds n items.
                    </li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Using the intuition table, estimate: binary search over 1 billion items vs linear search over the same list. How many steps each?
1. Take selection sort from Part 16 and argue, pass by pass, why its total work is O(n²).
1. Look at the recursive factorial from Part 16. State its time complexity and its stack-space complexity, and explain both in one sentence each.

## Summary

- Efficiency is measured by how step counts grow with input size — not by stopwatches.
- Big O describes growth shape, ignoring constants and lower-order terms, usually for the worst case.
- O(1) is constant; O(log n) halves; O(n) is proportional; O(n log n) is efficient sorting; O(n²) is nested loops; O(2ⁿ) explodes.
- Code shapes reveal complexity: no loop → O(1), one loop → O(n), nested loops → O(n²), halving → O(log n).
- Space complexity tracks extra memory; recursion pays in stack depth.
- Time and space trade against each other; engineers choose based on what is scarce.

## Learning Objectives (recorded)

- What efficiency means and how to measure it fairly
- Big O notation, explained in plain language
- The six complexity classes that matter most
- Reading complexity from the shape of code
- Space complexity and the cost of recursion
- Simplification rules and practical judgment

## Key Takeaways (recorded)

- The question is always: when n doubles, what happens to the work?
- Growth shape beats constants at scale.
- The intuition table (18.4) is worth memorizing — it powers most real judgment.
- Every algorithm has two prices: time and space.

## Self-Assessment (recorded)

- Explain why timing measurements mislead?
- Define Big O in plain language?
- Give one real example for each of the six classes?
- Look at simple code and estimate its complexity?
- Explain the memory cost of copying and of recursion?
- Describe the space-time trade-off with a concrete example?

