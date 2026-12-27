---
lesson_id: CPP-FOR-DSA-CH01-L07
title: "Chapter 7 — Pattern Building and Nested-Loop Thinking"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 15
order: 7
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-7-pattern-building-and-nested-loop-thinking"
---

**Summary.** Pattern problems are not just about printing pretty shapes.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 5, you learned that a loop can be placed inside another loop. In this chapter, we will master the art of Nested Loops by solving visual pattern problems.
- By the end of this chapter, you will understand:
- How to visualize patterns as a grid of Rows and Columns.
- The distinct roles of the Outer Loop (Rows) and Inner Loop (Columns).
- How to derive the relationship between the current row number (i) and the number of symbols/spaces printed in that row (j).
- How to construct complex patterns involving stars (*), numbers, spaces, and characters.
- Why memorizing code templates is dangerous, and how logical derivation prevents bugs.

---

# Chapter 7 — Pattern Building and Nested-Loop Thinking

## Why This Matters for DSA

Pattern problems are not just about printing pretty shapes. They are the primary training ground for Matrix Traversal and Grid-based Algorithms.

- In DSA, a 2D Array (Matrix) is essentially a grid of rows and columns.

- To search for a path in a Maze, or to rotate an Image, you must iterate through every cell (row, col) using nested loops.

- If you cannot control what gets printed in each row based on the row index, you cannot control how data is accessed or modified in a 2D structure. Mastering nested loop logic here builds the spatial reasoning required for Graphs, Trees, and Dynamic Programming on grids later.

## Prerequisite

Chapters 1–6: You must be comfortable with `for` loops, variables, arithmetic operators, and basic conditions. Specifically, you should know how a single loop works before nesting it.

## Start With Intuition

Look at this simple star pyramid:

- *

- **

- ***

- ****

- *****

How do you see this? A beginner sees "lines of stars." A programmer sees a grid.

Imagine a coordinate system where:

- The vertical axis is Row Number (i), starting from 1.

- The horizontal axis is Column Position (j), starting from 1.

Let's map the stars to coordinates:

- Row 1 has a star at Column 1.

- Row 2 has stars at Columns 1, 2.

- Row 3 has stars at Columns 1, 2, 3.

- ...

- Row i has stars at Columns 1 to i.

The Insight: For any given row `i`, we need to print a symbol `i` times. This requires two levels of repetition:

- Repeat for each Row (Outer Loop).

- Inside each row, repeat for each Symbol/Column (Inner Loop).

## Core Concept

### The Anatomy of a Nested Loop

```cpp
// OUTER LOOP: Controls the ROWS
for (int i = 1; i <= total_rows; i++) {

    // INNER LOOP: Controls the WORK INSIDE THE ROW (Columns/Symbols)
    for (int j = 1; j <= work_in_this_row; j++) {
        cout << "*";
    }

    // NEWLINE: Moves cursor to the next row after inner loop finishes
    cout << endl;
}


```
### Critical Rules for Pattern Logic

- The Outer Loop (i) defines the context. It tells us which row we are currently working on.

- The Inner Loop (j) defines the content. It tells us how many items to print in this specific row.

- The Limit of the Inner Loop depends on i. This is the key. In Row 1, the limit is 1. In Row 5, the limit is 5. Therefore, the condition often looks like j <= i or j <= (some formula involving i).

- cout << endl MUST be outside the inner loop but inside the outer loop. If you put it inside the inner loop, you get one star per line. If you put it outside the outer loop, you get all stars on one line.

## Important Terminology

- Nested Loop: A loop contained within another loop.

- Outer Loop: The first loop, typically iterating over rows.

- Inner Loop: The second loop, typically iterating over columns or elements within a row.

- Coordinate Mapping: Assigning (i, j) values to positions in the pattern to find the mathematical relationship.

- Spacing: Empty characters used to align patterns, treated exactly like symbols in the logic.

## Mental Model

Visualize the pattern as a Construction Site Manager:

- The Manager (Outer Loop) walks down the list of floors (Rows 1 to N).

- On Floor i, he shouts: "Workers! Build X bricks!"

- The Workers (Inner Loop) hear the command and build exactly X bricks side-by-side.

- Once the workers finish, the Manager says "Done with this floor," and moves to the next floor (endl).

If the Manager forgets to say "Done" (`endl`), the workers keep building on the same line forever.

## C++ Syntax

Here is the generic template for a Right-Angled Triangle pointing Left:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 5; // Total rows

    // Outer Loop: Iterate through rows 1 to n
    for (int i = 1; i <= n; i++) {

        // Inner Loop: Print 'i' stars in row 'i'
        for (int j = 1; j <= i; j++) {
            cout << "* ";
        }

        // Move to the next line after finishing the current row
        cout << endl;
    }

    return 0;
}


```
## Step-by-Step Execution

Let's trace `n = 3`:

- Outer Loop (i=1):

- Check 1 <= 3 (True). Enter body.

- Inner Loop (j=1): Check 1 <= 1 (True). Print * . Update j=2.

- Inner Loop (j=2): Check 2 <= 1 (False). Exit Inner Loop.

- Print endl. (Cursor moves to next line).

- Outer Loop (i=2):

- Check 2 <= 3 (True). Enter body.

- Inner Loop (j=1): Check 1 <= 2 (True). Print * . Update j=2.

- Inner Loop (j=2): Check 2 <= 2 (True). Print * . Update j=3.

- Inner Loop (j=3): Check 3 <= 2 (False). Exit Inner Loop.

- Print endl.

- Outer Loop (i=3):

- Check 3 <= 3 (True). Enter body.

- Inner Loop: Runs 3 times. Prints * * * .

- Print endl.

- Outer Loop (i=4):

- Check 4 <= 3 (False). Exit Outer Loop. Program ends.

**Output:**

```text
*
* *
* * *

```

## Dry Run

Let's dry run a more complex pattern: Numbers increasing in each row.

Target:

- 1

- 1 2

- 1 2 3

- 1 2 3 4

Logic: In Row `i`, print numbers from `1` to `i`.

```cpp
int n = 4;
for (int i = 1; i <= n; i++) {      // Rows 1 to 4
    for (int j = 1; j <= i; j++) {  // Columns 1 to i
        cout << j << " ";           // Print the column number 'j'
    }
    cout << endl;
}

```

Trace Table for `i=3`:

| Iteration | i (Row) | j (Col) | Condition j <= i | Action | Output so far (Row 3) |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | 1 | 1 <= 3 (True) | Print 1 | 1 |
| 2 | 3 | 2 | 2 <= 3 (True) | Print 2 | 1 2 |
| 3 | 3 | 3 | 3 <= 3 (True) | Print 3 | 1 2 3 |
| 4 | 3 | 4 | 4 <= 3 (False) | Break Inner Loop | 1 2 3 |
| End | 3 | - | - | Print endl | New Line |

## More Examples

### Example 1: Inverted Triangle (Decreasing Stars)

Target:

- *****

- ****

- ***

- **

- *

Analysis:

- Row 1 has 5 stars.

- Row 2 has 4 stars.

- Row i has (n - i + 1) stars.

- Formula: If n=5, Row 1 (i=1) needs 5-1+1 = 5. Row 5 (i=5) needs 5-5+1 = 1.

```cpp
int n = 5;
for (int i = 1; i <= n; i++) {
    // Inner loop runs (n - i + 1) times
    for (int j = 1; j <= n - i + 1; j++) {
        cout << "* ";
    }
    cout << endl;
}


```
### Example 2: Pyramid (Centered Stars)

Target:

- *

- ***

- *****

- *******

- *********

(Assume n=5 rows)

Analysis: This requires TWO inner loops: one for spaces, one for stars.

- Row 1: 4 spaces, 1 star.

- Row 2: 3 spaces, 3 stars.

- Row i: (n-i) spaces, (2*i - 1) stars.

Formula Derivation:

- Spaces decrease as i increases. Max spaces in Row 1 is n-1. So, spaces = n - i.

- Stars increase by 2 each time (1, 3, 5...). This is odd numbers. Formula for k-th odd number is 2k - 1. Here k is i. So, stars = 2*i - 1.

```cpp
int n = 5;
for (int i = 1; i <= n; i++) {

    // 1. Print Spaces
    for (int s = 1; s <= n - i; s++) {
        cout << " ";
    }

    // 2. Print Stars
    for (int st = 1; st <= 2 * i - 1; st++) {
        cout << "*";
    }

    cout << endl;
}


```
### Example 3: Diamond Shape

Target:

- *

- ***

- *****

- *******

- *********

- *******

- *****

- ***

- *

Strategy: Split into Top Half (Pyramid) and Bottom Half (Inverted Pyramid). Don't try to write one giant loop. Write two separate blocks of code.

## Common Beginner Mistakes

- Forgetting endl Outside the Inner Loop

- Symptom: All output appears on a single line.

- Fix: Ensure cout << endl; is indented under the Outer Loop, but NOT under the Inner Loop.

- Incorrect Inner Loop Bounds

- Symptom: Patterns look skewed or incomplete.

- Fix: Always test your formula with i=1 and i=n. Does the math produce the expected number of symbols?

- Confusing i and j Usage

- Symptom: Printing the row number instead of the column number, or vice versa.

- Fix: Remember: i is the Row Index (context), j is the Column Index (content position). Usually, you print j or a function of j.

- Hardcoding Limits Instead of Using Formulas

- Mistake: Writing if (i==1) { print 1 star } else if (i==2) { print 2 stars }...

- Why it's bad: It doesn't scale. If n=100, you'd have 100 else-ifs.

- Fix: Always derive the algebraic relationship between i and the count.

## Edge Cases

- N = 0 or Negative: Your loops usually check i <= n. If n=0, the outer loop condition 1 <= 0 is false immediately. Nothing prints. This is generally acceptable behavior unless specified otherwise.

- Single Row (N=1): Test your formulas. For Pyramid, Row 1 should have 0 spaces and 1 star. n-i -> 1-1=0. 2*i-1 -> 2(1)-1=1. Correct.

## Guided Practice

Problem: Print the following pattern for `N=4`:

- 1

- 22

- 333

- 4444

Steps:

- Identify Rows: i goes from 1 to 4.

- Identify Content: In Row i, we print the digit i, repeated i times.

- Inner Loop: Needs to run i times.

- Print Statement: cout << i; (Note: no space needed based on example, or add space if preferred).

<details>

<summary>Click to see the solution</summary>

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 4;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << i;
        }
        cout << endl;
    }
    return 0;
}


```

</details>

## Independent Practice

Problem: Print the following pattern for `N=5`:

- ABCDE

- ABCD

- ABC

- AB

- A

Hint:

- Outer loop i goes from 1 to 5.

- But notice the rows are decreasing in length.

- Alternatively, let outer loop i represent the row number from top (1) to bottom (5).

- In Row 1, print 5 chars. In Row 2, print 4 chars.

- Formula for chars in Row i: n - i + 1.

- Character mapping: 'A' is ASCII 65. To get the k-th letter, use char('A' + k - 1). Or simpler: Inner loop j goes from 1 to limit, print char('A' + j - 1).

## Challenge Problems

Problem 1: Hollow Square Print a square border of stars with empty space inside.

- *****

- *   *

- *   *

- *   *

- *****

Hint: Use `if` inside the inner loop. Print `*` if it is the first row, last row, first column, or last column. Otherwise, print space.

Problem 2: Pascal’s Triangle (First 5 Rows)

- 1

- 1 1

- 1 2 1

- 1 3 3 1

- 1 4 6 4 1

Warning: This is hard. Do not worry if you can't solve it immediately. It involves combinatorics. Try to just print the shape with 1s first, then figure out the middle numbers.

## Debugging Practice

Find the error in this code intended to print:

```cpp
1
12
123
 #include <iostream>
using namespace std;

int main() {
    int n = 3;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) { // BUG HERE?
            if (j <= i) {
                cout << j;
            }
        }
        cout << endl;
    }
    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


Actually, the code above works, but it is inefficient. It iterates `j` up to `n` (3) every time, even though we only need to go up to `i`. Better Fix: Change inner loop condition to `j <= i`.

```cpp
for (int j = 1; j <= i; j++) {
    cout << j;
}

```

This reduces operations and makes the logic clearer: "Print exactly `i` numbers."


</details>

## Predict the Output

What does this print?

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 3; j++) {
            if (i == j) {
                cout << "#";
            } else {
                cout << ".";
            }
        }
        cout << endl;
    }
    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


**Output:**

```text
#..
.#.
..#

```

Explanation: This prints a diagonal line of `#` from top-left to bottom-right. When row index `i` equals column index `j`, it prints `#`. Otherwise, it prints `.`.


</details>

## Think Before You Code

Problem: Create a "Butterfly Pattern".

- *     *

- **   **

- *** ***

- *******

- *** ***

- **   **

- *     *

(Assume N=4 half-height)

Task:

- Don't write code yet.

- Draw the grid.

- Identify the symmetry. Is it symmetric horizontally? Vertically?

- Break it into Top Half and Bottom Half.

- For the Top Half, what determines the number of left-stars? Right-stars? Middle-spaces?

- Write the formulas for Row i (where i goes 1 to 4).

## Self-Check

- Why can't we use a single loop to print a 2D pattern?

- If Row 1 has 5 stars and Row 5 has 1 star, what is the formula for stars in Row i?

- Where exactly should the newline character be printed in a nested loop structure?

- How do you handle patterns that require both spaces and symbols in the same row?

## Mastery Test

Task: Write a C++ program to print the following Rhombus (Diamond Outline) pattern for `N=5` (max width 9):

- *

- * *

- *   *

- *     *

- *       *

- *     *

- *   *

- * *

- *

Hints:

- Split into Top (including middle) and Bottom.

- Top part: Row i (1 to 5). Leading spaces decrease. Internal spaces increase.

- Be careful with the middle row (no internal spaces, just two stars at edges? No, wait, the example shows solid diamond outline).

- Actually, looking closely:

- Row 1: 4 spaces, 1 star.

- Row 2: 3 spaces, 1 star, 1 space, 1 star.

- Row 3: 2 spaces, 1 star, 3 spaces, 1 star.

- Generalize the gap size: gap = 2*i - 3 for i > 1.

## DSA Connection

When you encounter Matrices in DSA, you will use these exact nested loops to access `matrix[i][j]`.

- Rotating a Matrix 90 degrees involves swapping matrix[i][j] with matrix[j][n-i-1].

- Searching for a target in a Sorted Matrix often involves traversing rows and columns intelligently.

- If you struggle with the indices i and j here, you will struggle with array bounds checking and pointer arithmetic in 2D arrays later.

## Learning Objectives (recorded)

- In Chapter 5, you learned that a loop can be placed inside another loop. In this chapter, we will master the art of Nested Loops by solving visual pattern problems.
- By the end of this chapter, you will understand:
- How to visualize patterns as a grid of Rows and Columns.
- The distinct roles of the Outer Loop (Rows) and Inner Loop (Columns).
- How to derive the relationship between the current row number (i) and the number of symbols/spaces printed in that row (j).
- How to construct complex patterns involving stars (*), numbers, spaces, and characters.
- Why memorizing code templates is dangerous, and how logical derivation prevents bugs.

## Key Takeaways (recorded)

- Pattern problems are exercises in controlling nested loops. The outer loop manages the rows, while the inner loop manages the content within each row. The key skill is deriving the mathematical relationship between the row index (i) and the number of elements to print (stars, spaces, numbers). By treating patterns as coordinate grids (i, j), you can systematically decode even complex shapes without memorization. This spatial reasoning is directly transferable to matrix manipulation in DSA.
- Outer Loop = Rows. Inner Loop = Columns/Elements per row.
- cout << endl belongs to the Outer Loop scope, not the Inner.
- Always derive the formula for the inner loop limit based on i.
- Complex patterns are often combinations of simpler ones (e.g., Pyramid = Spaces + Stars).
- Use char('A' + offset) to generate sequences of letters.
- Before moving to Chapter 8, ensure you can:
- Write a nested loop structure from scratch for a new pattern without copying old code.
- Derive the correct inner loop condition (j <= ...) for increasing, decreasing, and constant-width patterns.
- Handle patterns with mixed content (spaces + symbols).

