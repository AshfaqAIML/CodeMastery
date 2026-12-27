---
lesson_id: CPP-FOR-DSA-CH01-L05
title: "Chapter 5 — Loops and Repetition"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 5
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-5-loops-and-repetition"
---

**Summary.** Loops are the engine of algorithmic problem-solving.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In previous chapters, your programs executed instructions in a straight line, making decisions along the way. But what if you need to repeat an action 100 times? Writing the same code 100 times is inefficient and prone to errors.
- By the end of this chapter, you will understand:
- Why loops are necessary and how they save time and code.
- The anatomy of the three main C++ loops: for, while, and do-while.
- The three critical components of any loop: Initialization, Condition, and Update.
- How to use counters (to count iterations) and accumulators (to sum values).
- How to trace nested loops (loops inside loops) using detailed trace tables.
- How to identify and fix infinite loops and off-by-one errors.

---

# Chapter 5 — Loops and Repetition

## Why This Matters for DSA

Loops are the engine of algorithmic problem-solving. Almost every Data Structure and Algorithm relies heavily on repetition:

- Traversal: Visiting every element in an Array or Linked List.

- Searching: Checking every item until you find the target (Linear Search).

- Sorting: Repeatedly comparing and swapping elements until the data is ordered (Bubble Sort, Selection Sort).

If you do not deeply understand how a loop initializes, checks its condition, executes its body, and updates its state, you will struggle to understand how algorithms manipulate data. Mastering loops now is non-negotiable for DSA.

## Prerequisite

Chapters 1–4: You must be comfortable with variables, basic arithmetic, and `if-else` conditions.

## Start With Intuition

Imagine your teacher asks you to write "I will pay attention in class" 50 times on the blackboard.

You could write a program with 50 `cout` statements. But what if the teacher changes their mind and asks for 1,000 lines? You would have to rewrite the entire program.

Instead, you need a mechanism that says: "Start a counter at 1. As long as the counter is less than or equal to 50, write the sentence, then add 1 to the counter."

This mechanism is a loop. It allows you to write a small block of code once and instruct the computer to repeat it as many times as needed, based on a logical condition.

## Core Concept

Every effective loop in programming must have three distinct components to work correctly and eventually stop:

- Initialization: Setting up a starting point (usually a counter variable). This happens once before the loop begins.

- Condition: A boolean expression checked before every single iteration. If it is true, the loop runs. If it is false, the loop stops immediately.

- Update: Changing the state of the counter (e.g., adding 1) at the end of each iteration. This ensures the condition will eventually become false.

If you forget the Update, the condition will never become `false`, resulting in an Infinite Loop (the program will run forever or crash).

## Important Terminology

- Iteration: One single execution of the loop's body.

- Loop Body: The block of code (inside { }) that gets repeated.

- Counter: A variable used to keep track of how many times the loop has run (e.g., i, j).

- Accumulator: A variable used to gather a running total or product across iterations (e.g., sum = sum + i).

- Infinite Loop: A loop whose condition never becomes false, causing the program to run endlessly.

- Off-by-One Error: A logical mistake where the loop runs one time too many or one time too few (e.g., using < instead of <=).

## Mental Model

Visualize a `for` loop as a Factory Quality Control Checklist:

- [ 1. Start at Item #1 ]  <-- Initialization (happens once)

- |

- v

- [ 2. Are there more items? ] <-- Condition (Checked every time)

- /               \

- YES                NO (Stop the machine)

- |                  ^

- v                  |

- [ 3. Inspect Item ]  | <-- Loop Body (The actual work)

- |                  |

- [ 4. Move to next ]  | <-- Update (Prepare for the next check)

- |__________________|

## C++ Syntax

### 1. The for Loop

Best used when you know exactly how many times you want to repeat an action.

for (initialization; condition; update) {

// Loop body: Code to repeat

}

### 2. The while Loop

Best used when you want to repeat an action until a condition changes, and you don't know in advance how many times it will take (e.g., reading user input until they type "quit").

initialization;

while (condition) {

// Loop body

update; // MUST be inside the body, or you get an infinite loop!

}

### 3. The do-while Loop

Similar to `while`, but it guarantees the loop body runs at least once, because the condition is checked at the end.

initialization;

do {

// Loop body

update;

} while (condition); // Note the semicolon here!

## First Example

Let's write a program that prints the numbers from 1 to 5 using a `for` loop.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << i << " ";
    }
    cout << endl << "Loop finished!" << endl;
    return 0;
}


```
### Line-by-Line Explanation

- int i = 1;: Initialization. Creates a counter variable i and sets it to 1. This happens only once.

- i <= 5;: Condition. Before every iteration, the computer checks: "Is i less than or equal to 5?"

- i++: Update. After the loop body finishes, i is increased by 1.

- cout << i << " ";: Loop Body. Prints the current value of i followed by a space.

- When i becomes 6, the condition 6 <= 5 is false. The loop terminates, and execution jumps to the line after the closing brace }.

## Step-by-Step Execution

- int i = 1 is executed.

- Check condition: 1 <= 5 is true. Enter loop.

- Execute body: Print 1 .

- Execute update: i becomes 2.

- Check condition: 2 <= 5 is true. Enter loop.

- Execute body: Print 2 .

- Execute update: i becomes 3. ... (repeats) ...

- Check condition: 6 <= 5 is false. Exit loop.

- Print "Loop finished!".

## Dry Run

Dry running loops is the most critical skill you will develop in this chapter. Let's trace a `while` loop that calculates the sum of numbers from 1 to 4.

```cpp
#include <iostream>
using namespace std;

int main() {
    int sum = 0;      // Accumulator
    int i = 1;        // Counter (Initialization)

    while (i <= 4) {  // Condition
        sum = sum + i; // Loop Body (Accumulation)
        i++;           // Update
    }

    cout << "Final sum: " << sum << endl;
    return 0;
}

```

Trace Table:

| Iteration | Condition (i <= 4) | sum (before body) | i (before body) | Action in Body (sum = sum + i) | i after Update (i++) |
| --- | --- | --- | --- | --- | --- |
| Start | N/A | 0 | 1 | N/A | N/A |
| 1 | 1 <= 4 (True) | 0 | 1 | sum = 0 + 1 → sum becomes 1 | i becomes 2 |
| 2 | 2 <= 4 (True) | 1 | 2 | sum = 1 + 2 → sum becomes 3 | i becomes 3 |
| 3 | 3 <= 4 (True) | 3 | 3 | sum = 3 + 3 → sum becomes 6 | i becomes 4 |
| 4 | 4 <= 4 (True) | 6 | 4 | sum = 6 + 4 → sum becomes 10 | i becomes 5 |
| 5 | 5 <= 4 (False) | 10 | 5 | Loop terminates. Body does not run. | N/A |

Final Output: `Final sum: 10`

## More Examples

Example 1: The Accumulator Pattern (Factorial) Calculating 5! (5 × 4 × 3 × 2 × 1). Notice we multiply instead of add, and start the accumulator at 1 (not 0, because anything multiplied by 0 is 0).

```cpp
int n = 5;
int factorial = 1; // Accumulator starts at 1 for multiplication
for (int i = 1; i <= n; i++) {
    factorial = factorial * i;
}
// factorial is now 120

```

Example 2: `do-while` for Input Validation Forcing the user to enter a positive number.

```cpp
int number;
do {
    cout << "Enter a positive number: ";
    cin >> number;
} while (number <= 0); // Repeats AS LONG AS the number is invalid
cout << "You entered: " << number << endl;


```
## Common Beginner Mistakes

- The Infinite Loop (Forgetting the Update)

- Mistake: int i = 1;

- while (i <= 5) {

- cout << i << endl;

- // Forgot i++;

- }

- Why: i remains 1 forever. 1 <= 5 is always true. The program freezes.

- Fix: Always ensure the update step moves the variable toward making the condition false.

- The Accidental Semicolon

- Mistake: for (int i = 1; i <= 5; i++); { cout << i; }

- Why: The semicolon acts as an empty loop body. The loop runs 5 times doing nothing, then the { cout << i; } runs exactly once after the loop finishes (and i is now out of scope or has an unexpected value).

- Fix: Never put a semicolon immediately after the for or while condition.

- Off-by-One Errors

- Mistake: Wanting to print 1 to 5, but writing for (int i = 1; i < 5; i++).

- Why: The loop stops when i is 5, so it only prints 1, 2, 3, 4.

- Fix: Carefully choose between < and <= based on whether the boundary value should be included.

- Re-declaring the Counter in the Update

- Mistake: for (int i = 1; i <= 5; int i++) or i = i++.

- Fix: The update should just be i++ or i = i + 1.

## Edge Cases

- Loop runs zero times: If the condition is false on the very first check (e.g., for (int i = 10; i <= 5; i++)), the loop body never executes. This is sometimes intentional and correct.

- Loop runs exactly once: If the initial value meets the condition, but the update immediately breaks it.

- Negative steps: A loop can count backward! for (int i = 5; i >= 1; i--) is perfectly valid.

## Guided Practice

Problem: Write a program that prints all even numbers from 1 to 20.

Understand: We need to iterate through numbers 1 to 20 and only print the even ones. Approach: We can use a `for` loop from 1 to 20, and an `if` condition inside to check `i % 2 == 0`. Alternatively, we can start at 2 and increment by 2 (`i = i + 2`). Let's use the second, more efficient approach.

<details>

<summary>Click to see the solution</summary>

```cpp
#include <iostream>
using namespace std;

int main() {
    // Start at 2, go up to 20, step by 2
    for (int i = 2; i <= 20; i = i + 2) {
        cout << i << " ";
    }
    cout << endl;
    return 0;
}


```

</details>

## Independent Practice

Problem: Write a C++ program that calculates the sum of all odd numbers between 1 and a given number `N` (inclusive).

- Declare int N = 10;

- Use a loop to find the sum.

- Print the final sum. (For N=10, the odd numbers are 1, 3, 5, 7, 9. Sum = 25).

## Challenge Problems

Problem: The Fibonacci Sequence. The Fibonacci sequence starts with 0 and 1. Each subsequent number is the sum of the previous two: 0, 1, 1, 2, 3, 5, 8, 13... Task: Write a program that prints the first `N` terms of the Fibonacci sequence.

- Declare int N = 7;

- Use variables to keep track of the "previous" and "current" numbers, and update them inside a loop.

<details>

<summary>Click to see Hint 1</summary>

You need three variables: `a` (starts at 0), `b` (starts at 1), and `nextTerm`.


</details>

<details>

<summary>Click to see Hint 2</summary>

Inside the loop, `nextTerm = a + b`. Then, you must shift the values: `a` becomes `b`, and `b` becomes `nextTerm`.



</details>

## Debugging Practice

The following program is supposed to print the numbers 5, 4, 3, 2, 1. Find the two errors and fix them.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 5; i > 0; i++) {
        cout << i << " ";
    }
    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


- Logical Error (Infinite Loop): The loop starts at 5 and the condition is i > 0. But the update is i++ (increasing). i will become 6, 7, 8... forever. It will never be <= 0.

- The Fix: Change the update to decrement: i--.for (int i = 5; i > 0; i--) {

- cout << i << " ";

- }


</details>

## Predict the Output

What will this program print? Trace the nested loops carefully.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 2; i++) {
        for (int j = 1; j <= 3; j++) {
            cout << i << "," << j << " ";
        }
        cout << endl;
    }
    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


**Output:**

- 1,1 1,2 1,3

- 2,1 2,2 2,3

Explanation: The outer loop (`i`) runs twice. For each iteration of `i`, the inner loop (`j`) runs completely from 1 to 3. The `cout << endl` is outside the inner loop, so it only triggers after the inner loop finishes.


</details>

## Think Before You Code

Problem: You are given an integer `N`. You need to count how many numbers between 1 and `N` are divisible by 3. Task: Before writing C++ code, write the Pseudocode for this. Identify your counter, your condition, and your accumulator (the variable that will hold the final count).

## Self-Check

- What are the three components of a for loop, and in what order do they execute?

- What is the difference between a while loop and a do-while loop?

- If a loop is running infinitely, which of the three components is most likely missing or incorrect?

- What is an "off-by-one" error, and how do you prevent it?

## Mastery Test

Task: Write a complete C++ program that acts as a "Digit Counter".

- Take an integer input from the user (e.g., 4502). Assume the input is greater than 0.

- Use a while loop to count how many digits are in the number.

- Print the final count.

(Hint: Recall from Chapter 3 how `/ 10` removes the last digit of a number. Use this as your loop's update step, and loop as long as the number is greater than 0).

## DSA Connection

Nested loops (a loop inside a loop) are the foundation of $O(n^2)$ time complexity, which you will learn about in Chapter 16. Algorithms like Bubble Sort use an outer loop to make multiple passes through an array, and an inner loop to compare adjacent elements. Understanding exactly how the inner loop resets and runs to completion for every single step of the outer loop is critical for analyzing and writing efficient algorithms.

## Learning Objectives (recorded)

- In previous chapters, your programs executed instructions in a straight line, making decisions along the way. But what if you need to repeat an action 100 times? Writing the same code 100 times is inefficient and prone to errors.
- By the end of this chapter, you will understand:
- Why loops are necessary and how they save time and code.
- The anatomy of the three main C++ loops: for, while, and do-while.
- The three critical components of any loop: Initialization, Condition, and Update.
- How to use counters (to count iterations) and accumulators (to sum values).
- How to trace nested loops (loops inside loops) using detailed trace tables.
- How to identify and fix infinite loops and off-by-one errors.

## Key Takeaways (recorded)

- Loops allow programs to repeat actions efficiently. The for loop is ideal when the number of iterations is known, combining initialization, condition, and update into one line. The while loop is best for condition-driven repetition, and do-while guarantees at least one execution. Every loop requires a mechanism to eventually make its condition false, otherwise, it becomes an infinite loop. Dry running loops with trace tables is the most reliable way to ensure your logic is correct before running the code.
- A loop must have: Initialization, Condition, and Update.
- for loops are for known iterations; while loops are for unknown iterations based on a condition.
- An accumulator (like sum = sum + i) is used to gather results across iterations.
- Never put a semicolon immediately after a for or while condition.
- Always dry-run loops with a trace table to catch off-by-one errors and infinite loops.
- Before moving to Chapter 6, ensure you can:
- Write a for loop, a while loop, and a do-while loop from memory.
- Explain the difference between a counter and an accumulator.
- Draw a trace table for a simple loop and predict its final output.

## Self-Assessment (recorded)

- The for Loop
- The while Loop
- The do-while Loop

