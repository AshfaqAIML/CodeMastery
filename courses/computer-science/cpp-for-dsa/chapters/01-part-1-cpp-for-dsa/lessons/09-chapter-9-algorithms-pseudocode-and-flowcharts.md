---
lesson_id: CPP-FOR-DSA-CH01-L09
title: "Chapter 9 — Algorithms, Pseudocode, and Flowcharts"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 40
order: 9
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-9-algorithms-pseudocode-and-flowcharts"
---

**Summary.** In DSA, the hardest part is rarely typing the code.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 8, you learned how to break code into functions. Now we take one step further back and learn how to break thinking into structured plans before writing any code at all.
- By the end of this chapter, you will understand:
- What a well-designed algorithm really looks like.
- How to convert a problem statement into clear, numbered steps.
- How to write pseudocode, a plain-English version of code.
- How to draw simple flowcharts to visualize program flow.
- How to distinguish between:
- the problem,
- the algorithm,
- the pseudocode,
- the flowchart,
- and the final C++ code.

---

# Chapter 9 — Algorithms, Pseudocode, and Flowcharts

## Why This Matters for DSA

In DSA, the hardest part is rarely typing the code.

The hardest part is answering questions like:

- What should my program do first?

- What should it repeat?

- When should it stop?

- What if the input is invalid?

- What if the list is empty?

- What if the number is negative?

- Can I solve this with fewer steps?

If you start coding immediately without a plan, you will often end up with:

- half-written logic,

- confused variable names,

- infinite loops,

- wrong conditions,

- and frustration.

Professional programmers and competitive programmers rarely start by writing code.

They start by designing the algorithm.

This chapter trains that habit.

## Prerequisite

Chapters 1–8:

- Basic programming mindset

- Variables

- Conditions

- Loops

- Number logic

- Functions

You do not need to know arrays or strings yet.

## Start With Intuition

Imagine you are building a house.

Would you start by pouring cement randomly and hoping a wall appears?

No.

You would first look at a blueprint.

A blueprint shows:

- where the rooms are,

- where the doors go,

- where the electrical wiring runs,

- and the order in which things must be built.

In programming:

- The problem is the house you want to build.

- The algorithm is the blueprint.

- The pseudocode is the written description of the blueprint.

- The flowchart is the visual diagram of the blueprint.

- The C++ code is the actual construction.

If the blueprint is wrong, the house will collapse.

If the algorithm is wrong, the program will fail.

## Core Concept

### 1. What Is an Algorithm?

An algorithm is a finite, clear, step-by-step method for solving a problem.

A good algorithm must have these properties:

| Property | Meaning |
| --- | --- |
| Input | It takes zero or more inputs. |
| Output | It produces at least one output. |
| Definiteness | Each step must be clear and unambiguous. |
| Finiteness | It must stop after a finite number of steps. |
| Effectiveness | Each step must be simple enough to be carried out. |

Let’s examine a bad algorithm:

`1. Fix the program.`

This is not an algorithm.

Why?

- What does “fix” mean?

- Which program?

- What is wrong with it?

- How do I know when it is fixed?

Now compare it with a better version:

1. Read the number entered by the user.

2. If the number is less than 0, print "Invalid input".

3. Otherwise, print "Valid input".

4. Stop.

This is much clearer.

### 2. What Is Pseudocode?

Pseudocode is a plain-English way of writing an algorithm using a structure that resembles code.

It is not real C++.

It will not compile.

But it is much easier to convert into C++ than vague English sentences.

Good pseudocode uses consistent keywords such as:

- START

- END

- READ

- PRINT

- SET

- IF

- ELSE

- ENDIF

- WHILE

- ENDWHILE

- FOR

- ENDFOR

- CALL

- RETURN

Example:

START

READ number

IF number % 2 == 0 THEN

PRINT "Even"

ELSE

PRINT "Odd"

ENDIF

END

This is not C++, but you can almost see the C++ inside it.

### 3. What Is a Flowchart?

A flowchart is a diagram that shows the flow of a program using shapes and arrows.

It is useful when you want to see:

- where the program starts,

- where decisions happen,

- where loops repeat,

- and where the program ends.

#### Basic Flowchart Symbols

| Symbol | Shape | Meaning |
| --- | --- | --- |
| Start / End | Oval | Beginning or end of program |
| Input / Output | Parallelogram | Reading input or printing output |
| Process | Rectangle | Calculation or assignment |
| Decision | Diamond | Yes/No question |
| Arrow | Line with arrowhead | Direction of flow |

Example:

- ( Start )

- |

- v

- / Read n /

- |

- v

- < n > 0 ? >

- /       \

- Yes        No

- /           \

- v             v

- / Print Positive / / Print Not Positive /

- \             /

- \           /

- v         v

- ( End )

Flowcharts are especially helpful for beginners because they make the structure of logic visible.

### 4. Algorithm vs Pseudocode vs Flowchart vs C++

| Stage | Purpose | Example |
| --- | --- | --- |
| Problem | What we need to solve | “Find whether a number is even or odd.” |
| Algorithm | Step-by-step English plan | “Read number. Check remainder when divided by 2.” |
| Pseudocode | Structured plain-English code-like plan | IF number % 2 == 0 THEN PRINT "Even" |
| Flowchart | Visual plan | Diamond decision box for even/odd |
| C++ Code | Actual executable instructions | if (number % 2 == 0) cout << "Even"; |

You should see these as different representations of the same idea.

## Important Terminology

Here are the key terms introduced in this chapter, explained simply.

### Problem Statement

The description of what needs to be solved.

Example:

Print the sum of the first N natural numbers.

### Input

The data given to the program.

Example:

N = 5

### Output

The result the program must produce.

Example:

15

### Constraint

A limitation on the input or behavior.

Example:

N will be between 1 and 1000.

Constraints matter because they affect:

- how large your loops can be,

- what data type you should use,

- whether your solution is efficient enough.

You will use constraints heavily in DSA.

### Edge Case

An unusual or boundary input that might break a naive solution.

Examples:

- N = 0

- N = 1

- negative input

- extremely large input

### Control Flow

The order in which statements are executed.

In simple programs, control flow is top to bottom.

With conditions and loops, control flow branches or repeats.

### Sentinel Value

A special input value used to stop a loop.

Example:

Keep reading marks until the user enters `-1`.

Here `-1` is a sentinel value.

### Validation

Checking whether input is acceptable before using it.

Example:

If age is negative, ask again.

## Mental Model

Think of problem solving as a pipeline:

```text
Problem Statement
      ↓
Understand Inputs and Outputs
      ↓
Identify Edge Cases
      ↓
Design Algorithm
      ↓
Write Pseudocode
      ↓
Draw Flowchart (optional but helpful)
      ↓
Dry Run the Logic
      ↓
Convert to C++
      ↓
Test and Debug

```

Never skip the early stages.

Most beginner bugs come from rushing past the planning stage.

## Mapping Pseudocode to C++

Since this chapter focuses on design, we will not introduce new C++ syntax.

Instead, we will learn how pseudocode maps to C++.

| Pseudocode | C++ Equivalent |
| --- | --- |
| START | beginning of main() or a function |
| END | end of function or return |
| READ x | cin >> x; |
| PRINT x | cout << x; |
| SET sum = 0 | int sum = 0; or sum = 0; |
| IF condition THEN | if (condition) { |
| ELSE | } else { |
| ENDIF | } |
| WHILE condition DO | while (condition) { |
| ENDWHILE | } |
| FOR i = 1 TO n DO | for (int i = 1; i <= n; i++) { |
| ENDFOR | } |
| CALL functionName(...) | functionName(...); |
| RETURN value | return value; |

This mapping is extremely useful.

Once your pseudocode is clear, writing C++ becomes mostly translation.

## First Example

Let’s solve a classic beginner problem using the full workflow.

## Problem

Write a program that prints the sum of the first `N` natural numbers.

Natural numbers are:

`1, 2, 3, 4, 5, ...`

Example:

- Input:

- N = 5

- Output:

- 15

- Because:

- 1 + 2 + 3 + 4 + 5 = 15

## Understand the Problem

We are given a number `N`.

We need to add all numbers from `1` to `N`.

If `N = 5`, we add:

`1 + 2 + 3 + 4 + 5`

If `N = 1`, we add:

`1`

If `N = 0`, there are no natural numbers to add, so the sum should be:

`0`

## Input

One integer: `N`

Example:

`5`

## Output

One integer: the sum of numbers from `1` to `N`.

Example:

`15`

## Observation

We need repetition.

We cannot manually write:

`sum = 1 + 2 + 3 + 4 + 5`

because `N` may be large.

We can use a loop.

We also need an accumulator variable, usually called `sum`, that starts at `0`.

## Approach

- Start with sum = 0.

- Loop from i = 1 to N.

- In each iteration, add i to sum.

- After the loop finishes, print sum.

This is a standard pattern:

Initialize accumulator → Loop → Update accumulator → Output result

## Algorithm

- 1. Start

- 2. Read N

- 3. Set sum = 0

- 4. For i from 1 to N:

- sum = sum + i

- 5. Print sum

- 6. Stop

## Pseudocode

- START

- READ N

- SET sum = 0

- FOR i = 1 TO N DO

- sum = sum + i

- ENDFOR

- PRINT sum

- END

## Flowchart

- ( Start )

- |

- v

- / Read N /

- |

- v

- [ sum = 0 ]

- |

- v

- [ i = 1 ]

- |

- v

- < i <= N ? >

- /          \

- Yes            No

- /                \

- v                  v

- [ sum = sum + i ]    / Print sum /

- |                  |

- v                  v

- [ i = i + 1 ]        ( End )

- |

- +-----------------> back to < i <= N ? >

## Dry Run

Let’s trace the algorithm for `N = 4`.

Initial values:

- N = 4

- sum = 0

- i = 1

| Step | i | Condition i <= N | Action | sum after action |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 <= 4 → True | sum = 0 + 1 | 1 |
| 2 | 2 | 2 <= 4 → True | sum = 1 + 2 | 3 |
| 3 | 3 | 3 <= 4 → True | sum = 3 + 3 | 6 |
| 4 | 4 | 4 <= 4 → True | sum = 6 + 4 | 10 |
| 5 | 5 | 5 <= 4 → False | Loop ends | 10 |

Final output:

`10`

Correct, because:

`1 + 2 + 3 + 4 = 10`

## C++ Implementation

```cpp
#include <iostream>
using namespace std;

int main() {
    int N;

    cout << "Enter N: ";
    cin >> N;

    int sum = 0;

    for (int i = 1; i <= N; i++) {
        sum = sum + i;
    }

    cout << "Sum = " << sum << endl;

    return 0;
}

```

## Line-by-Line Explanation

`#include <iostream>`

Includes the input-output library so we can use `cin` and `cout`.

`using namespace std;`

Allows us to write `cout` instead of `std::cout`.

`int main() {`

The program starts here.

`int N;`

Creates a variable to store the user’s input.

`cout << "Enter N: ";`

Displays a prompt.

`cin >> N;`

Reads the integer entered by the user.

`int sum = 0;`

Creates the accumulator and initializes it to zero.

This is critical.

If `sum` were not initialized, it could contain garbage.

`for (int i = 1; i <= N; i++) {`

Starts a loop from `1` to `N`.

`sum = sum + i;`

Adds the current number `i` to the running total.

`}`

End of loop body.

`cout << "Sum = " << sum << endl;`

Prints the final result.

`return 0;`

Indicates successful termination.

## Test Cases

Let’s test properly.

### Normal Case

Input:

`5`

Expected output:

`Sum = 15`

### Minimum Positive Case

Input:

`1`

Expected output:

`Sum = 1`

### Edge Case: Zero

Input:

`0`

Expected output:

`Sum = 0`

Our loop:

`for (int i = 1; i <= 0; i++)`

never runs, so `sum` remains `0`. Correct.

### Invalid Case: Negative Number

Input:

`-3`

Current program outputs:

`Sum = 0`

Is that acceptable?

It depends on the problem statement.

If the problem says:

N is a positive integer

then negative input is outside the valid range.

But a robust program should validate input:

`If N < 0, print "Invalid input".`

This is an important DSA habit: always ask what the problem guarantees and what it does not.

## Common Mistakes in This Example

### Mistake 1: Forgetting to initialize sum

Bad:

`int sum;`

Then:

`sum = sum + i;`

This uses garbage value.

Good:

`int sum = 0;`

### Mistake 2: Starting loop from 0

`for (int i = 0; i <= N; i++)`

This still gives the correct sum because adding 0 does not change the total.

But it is conceptually less precise if the problem asks for sum of first N natural numbers.

Better:

`for (int i = 1; i <= N; i++)`

### Mistake 3: Updating sum incorrectly

Bad:

`sum = i;`

This overwrites `sum` instead of accumulating.

Good:

`sum = sum + i;`

or shorthand:

`sum += i;`

## Review: Can We Do Better?

Yes.

There is a direct mathematical formula:

`Sum of first N natural numbers = N * (N + 1) / 2`

For `N = 5`:

`5 * 6 / 2 = 15`

This avoids the loop entirely.

C++ version:

```cpp
#include <iostream>
using namespace std;

int main() {
    int N;
    cin >> N;

    int sum = N * (N + 1) / 2;

    cout << sum << endl;
    return 0;
}


```
### Which approach is better?

For small `N`, both are fine.

For very large `N`, the formula is better because it does constant work instead of repeating `N` times.

You do not need to master complexity notation yet.

Just notice this important idea:

Sometimes a smarter observation can reduce a loop to a single calculation.

This kind of thinking is central to DSA.

## More Examples

Now let’s look at more problems and design them properly before coding.

## Example 2: Largest of Three Numbers

### Problem

Given three integers `A`, `B`, and `C`, print the largest one.

### Understand

We need to compare three values and output the maximum.

### Input

Three integers:

`A, B, C`

### Output

One integer: the largest of the three.

### Observation

We can use a “current maximum” approach.

Start by assuming `A` is the largest.

Then compare with `B`.

Then compare with `C`.

### Algorithm

- 1. Start

- 2. Read A, B, C

- 3. Set max = A

- 4. If B > max, set max = B

- 5. If C > max, set max = C

- 6. Print max

- 7. Stop

### Pseudocode

- START

- READ A, B, C

- SET max = A

- IF B > max THEN

- SET max = B

- ENDIF

- IF C > max THEN

- SET max = C

- ENDIF

- PRINT max

- END

### Flowchart

- ( Start )

- |

- v

- / Read A, B, C /

- |

- v

- [ max = A ]

- |

- v

- < B > max ? >

- /          \

- Yes            No

- /                \

- [ max = B ]             |

- \                /

- \              /

- v            v

- < C > max ? >

- /          \

- Yes            No

- /                \

- [ max = C ]             |

- \                /

- \              /

- v            v

- / Print max /

- |

- v

- ( End )

### C++ Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int A, B, C;
    cin >> A >> B >> C;

    int max = A;

    if (B > max) {
        max = B;
    }

    if (C > max) {
        max = C;
    }

    cout << max << endl;

    return 0;
}

```

### Why This Pattern Matters

This is called the running maximum pattern.

Later, when you work with arrays, you will use the exact same idea:

- assume the first element is maximum,

- compare with the rest,

- update when you find a larger value.

This is one of the most fundamental algorithmic patterns.

## Example 3: Input Validation Using a Loop

### Problem

Ask the user to enter a positive integer.

If the user enters zero or a negative number, keep asking until they enter a valid positive number.

### Understand

We do not know in advance how many times the user will enter invalid data.

So we need a loop that continues until the input becomes valid.

### Input

An integer entered repeatedly by the user.

### Output

A valid positive integer accepted from the user.

### Observation

This is a perfect use case for a `do-while` loop because we want to ask at least once.

### Algorithm

- 1. Start

- 2. Do:

- Print "Enter a positive number:"

- Read number

- While number <= 0

- 3. Print "Valid number accepted:"

- 4. Print number

- 5. Stop

### Pseudocode

- START

- DO

- PRINT "Enter a positive number:"

- READ number

- WHILE number <= 0

- PRINT "Valid number accepted:"

- PRINT number

- END

### C++ Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int number;

    do {
        cout << "Enter a positive number: ";
        cin >> number;
    } while (number <= 0);

    cout << "Valid number accepted: " << number << endl;

    return 0;
}

```

### Edge Cases

| Input Sequence | Behavior |
| --- | --- |
| 5 | Accepts immediately |
| -2, 5 | Rejects -2, accepts 5 |
| 0, -1, 3 | Keeps asking until 3 |

This kind of validation is extremely common in real programs and DSA problem interfaces.

## Example 4: Designing a Menu-Driven Program

### Problem

Design a simple menu-driven calculator that:

- Shows a menu:

- Add

- Subtract

- Multiply

- Divide

- Exit

- Takes user choice.

- If choice is not exit, takes two numbers.

- Performs the selected operation.

- Repeats until user chooses Exit.

### Understand

This is not just one calculation.

It is a repeating interaction.

We need:

- an outer loop for the menu,

- a condition or switch-like structure for the operation,

- input validation for choice,

- special handling for division by zero.

### Input

- menu choice

- two numbers, if needed

### Output

- result of operation

- repeated menu until exit

### Observation

We can break this into smaller functions:

- showMenu()

- add(a, b)

- subtract(a, b)

- multiply(a, b)

- divide(a, b)

This is decomposition.

### Algorithm

- 1. Start

- 2. Set choice = 0

- 3. While choice != 5:

- Call showMenu()

- Read choice

- If choice == 1:

- Read a, b

- Print add(a, b)

- Else if choice == 2:

- Read a, b

- Print subtract(a, b)

- Else if choice == 3:

- Read a, b

- Print multiply(a, b)

- Else if choice == 4:

- Read a, b

- If b == 0:

- Print "Cannot divide by zero"

- Else:

- Print divide(a, b)

- Else if choice != 5:

- Print "Invalid choice"

- 4. Print "Goodbye"

- 5. Stop

### Pseudocode

- START

- SET choice = 0

- WHILE choice != 5 DO

- CALL showMenu()

- READ choice

- IF choice == 1 THEN

- READ a, b

- PRINT add(a, b)

- ELSE IF choice == 2 THEN

- READ a, b

- PRINT subtract(a, b)

- ELSE IF choice == 3 THEN

- READ a, b

- PRINT multiply(a, b)

- ELSE IF choice == 4 THEN

- READ a, b

- IF b == 0 THEN

- PRINT "Cannot divide by zero"

- ELSE

- PRINT divide(a, b)

- ENDIF

- ELSE IF choice != 5 THEN

- PRINT "Invalid choice"

- ENDIF

- ENDWHILE

- PRINT "Goodbye"

- END

### Why This Is Useful

This example shows how a seemingly complex program is really just:

- a loop,

- a set of decisions,

- and small reusable functions.

That is how real software is built.

## Common Beginner Mistakes in Algorithm Design

### Mistake 1: Writing Vague Steps

Bad:

- 1. Process the data.

- 2. Give output.

This is not an algorithm.

Good:

- 1. Read number N.

- 2. Set sum = 0.

- 3. For i from 1 to N, add i to sum.

- 4. Print sum.

Every step must be specific.

### Mistake 2: Forgetting Initialization

Bad:

- 1. Loop from 1 to N.

- 2. Add i to sum.

Where did `sum` come from?

Good:

- 1. Set sum = 0.

- 2. Loop from 1 to N.

- 3. Add i to sum.

### Mistake 3: Forgetting Loop Update

Bad:

- 1. Set i = 1.

- 2. While i <= N:

- print i

This will repeat forever because `i` never changes.

Good:

- 1. Set i = 1.

- 2. While i <= N:

- print i

- i = i + 1

### Mistake 4: Ambiguous Conditions

Bad:

`If the number is good, print yes.`

What does “good” mean?

Good:

- If number >= 18, print "Eligible".

- Else, print "Not eligible".

### Mistake 5: Ignoring Edge Cases

Many beginners design algorithms only for happy inputs.

Always ask:

- What if input is 0?

- What if input is negative?

- What if there is no input?

- What if division by zero occurs?

- What if the loop should run zero times?

### Mistake 6: Confusing Pseudocode with Real Code

Pseudocode should be readable.

Do not worry about semicolons, braces, or exact syntax.

Bad pseudocode:

`int main(){cin>>n;if(n%2==0)cout<<"Even";}`

That is just compressed C++.

Good pseudocode:

- READ n

- IF n is divisible by 2 THEN

- PRINT "Even"

- ELSE

- PRINT "Odd"

- ENDIF

### Mistake 7: Drawing Flowcharts with Missing Arrows

A common beginner flowchart error:

- decision box has only one outgoing arrow,

- loop has no exit path,

- end symbol is missing.

Every decision must have clearly labeled branches, usually:

- Yes

- No

Every path should eventually lead to `End` or a valid loop continuation.

## Edge Cases You Should Always Consider

When designing algorithms, ask these questions:

### 1. Empty Input

What if the user enters nothing?

In beginner console programs, this may not happen often, but in DSA it matters.

Example:

Find the maximum element in an array.

If the array is empty, there is no maximum.

Your algorithm must handle that.

### 2. Single Element

What if there is only one item?

Example:

Find the second largest number.

If there is only one number, there is no second largest.

### 3. Zero

Zero is not always a normal positive number.

Examples:

- sum of first 0 natural numbers = 0

- factorial of 0 = 1

- division by zero is invalid

### 4. Negative Numbers

Many numeric algorithms assume positive input.

Always check whether negative values are allowed.

### 5. Duplicates

If a problem asks for:

- largest,

- smallest,

- unique values,

- count of occurrences,

duplicates can change the answer.

### 6. Very Large Inputs

If `N` is huge, a loop may be too slow.

This is where efficiency thinking begins.

You will formalize this in Chapter 16.

## Guided Practice

### Problem

Write pseudocode for the following:

Read an integer `N`.

If `N` is divisible by both 3 and 5, print `"FizzBuzz"`.

Else if divisible by 3, print `"Fizz"`.

Else if divisible by 5, print `"Buzz"`.

Else print the number itself.

This is the famous FizzBuzz logic.

### Step 1: Identify Input and Output

Input:

`N`

**Output:**

```text
One of:
"FizzBuzz"
"Fizz"
"Buzz"
N

```

### Step 2: Identify Conditions

- divisible by 3 and 5:N % 3 == 0 AND N % 5 == 0

- divisible by 3:N % 3 == 0

- divisible by 5:N % 5 == 0

Important: check the combined condition first.

Why?

Because if you check divisible by 3 first, then `15` would incorrectly print only `"Fizz"` instead of `"FizzBuzz"`.

### Step 3: Write Pseudocode

<details>

<summary>Click to see one possible pseudocode solution</summary>

START


- READ N

- IF N % 3 == 0 AND N % 5 == 0 THEN

- PRINT "FizzBuzz"

- ELSE IF N % 3 == 0 THEN

- PRINT "Fizz"

- ELSE IF N % 5 == 0 THEN

- PRINT "Buzz"

- ELSE

- PRINT N

- ENDIF

- END


</details>

## Independent Practice

Try these on paper first. Do not jump into C++.

### Practice 1: Factorial

Write an algorithm and pseudocode for:

Read a non-negative integer `N`.

Compute `N!` (N factorial).

Print the result.

Recall:

`0! = 1`
`1! = 1`
`2! = 2 × 1 = 2`
`3! = 3 × 2 × 1 = 6`
`5! = 5 × 4 × 3 × 2 × 1 = 120`
 Hint 1 Use a loop and an accumulator. But this time, the accumulator should start at 1, not 0, because we are multiplying. Hint 2 Algorithm: 1. Read N 2. Set fact = 1 3. Loop i from 1 to N 4. fact = fact * i 5. Print fact Pseudocode `START`
`    READ N`
`    SET fact = 1`

`    FOR i = 1 TO N DO`
`        fact = fact * i`
`    ENDFOR`

`    PRINT fact`
`END`

### Practice 2: Count Digits

Write pseudocode for:

Read a positive integer `N`.

Count how many digits it has.

Print the count.

Example:

`Input: 452`
`Output: 3`
 Hint Repeatedly remove the last digit using integer division by 10. Count how many times you can do this until the number becomes 0. Pseudocode `START`
`    READ N`
`    SET count = 0`

`    WHILE N > 0 DO`
`        count = count + 1`
`        N = N / 10`
`    ENDWHILE`

`    PRINT count`
`END`

Important edge case:

If `N = 0`, the loop above does not run, so count becomes `0`.

But `0` has one digit.

So a better algorithm handles that explicitly:

- IF N == 0 THEN

- PRINT 1

- ELSE

- count = 0

- WHILE N > 0 DO

- count = count + 1

- N = N / 10

- ENDWHILE

- PRINT count

- ENDIF

This is exactly the kind of edge-case thinking DSA requires.

### Practice 3: Convert Pseudocode to C++

Convert this pseudocode into C++:

```cpp
START
    READ N
    SET sum = 0

    FOR i = 1 TO N DO
        sum = sum + i
    ENDFOR

    PRINT sum
END
```
<details>

<summary>Click to see C++ solution</summary>

#include <iostream>

using namespace std;

int main() {
    int N;
    cin >> N;

    int sum = 0;

    for (int i = 1; i <= N; i++) {
        sum = sum + i;
    }

    cout << sum << endl;

    return 0;
}



</details>

## Challenge Problems

These problems require more thought. Try them on paper first.

### Challenge 1: Print All Prime Numbers from 2 to N

#### Problem

Read an integer `N`.

Print all prime numbers from `2` to `N`.

Example:

- Input:

- 10

- Output:

- 2 3 5 7

#### Hint 1

You already know how to check whether a single number is prime.

Now use a loop:

- For each number x from 2 to N:

- if x is prime:

- print x

#### Hint 2

Create a function:

`bool isPrime(int x)`

Then in `main`, loop from `2` to `N` and call it.

#### Partial Pseudocode

- START

- READ N

- FOR x = 2 TO N DO

- IF isPrime(x) THEN

- PRINT x

- ENDIF

- ENDFOR

- END

#### C++ Skeleton

```cpp
#include <iostream>
using namespace std;

bool isPrime(int n) {
    if (n <= 1) return false;

    for (int i = 2; i <= n / 2; i++) {
        if (n % i == 0) {
            return false;
        }
    }

    return true;
}

int main() {
    int N;
    cin >> N;

    for (int x = 2; x <= N; x++) {
        if (isPrime(x)) {
            cout << x << " ";
        }
    }

    cout << endl;
    return 0;
}


```
#### Improvement Thought

For prime checking, looping up to `n / 2` works, but it is not optimal.

Later, when you learn complexity, you will see that looping only up to `sqrt(n)` is much better.

For now, just recognize that there may be multiple approaches with different efficiency.

### Challenge 2: Number Guessing Game Design

#### Problem

Design an algorithm for a simple number guessing game.

Rules:

- The program has a secret number, for example 7.

- The user guesses repeatedly.

- If guess is too high, print "Too high".

- If guess is too low, print "Too low".

- If guess is correct, print "Congratulations" and stop.

- The user gets at most 5 attempts.

- If attempts run out, print "Game over".

#### Task

Write:

- algorithm

- pseudocode

- flowchart

Do not worry about C++ yet.

#### Hint

You need:

- a counter for attempts,

- a loop that continues while attempts are less than 5 and the guess is wrong,

- conditions for high/low/correct.

#### Sample Pseudocode

- START

- SET secret = 7

- SET attempts = 0

- SET guessedCorrectly = false

- WHILE attempts < 5 AND guessedCorrectly == false DO

- PRINT "Enter your guess:"

- READ guess

- attempts = attempts + 1

- IF guess == secret THEN

- PRINT "Congratulations"

- guessedCorrectly = true

- ELSE IF guess > secret THEN

- PRINT "Too high"

- ELSE

- PRINT "Too low"

- ENDIF

- ENDWHILE

- IF guessedCorrectly == false THEN

- PRINT "Game over"

- ENDIF

- END

This example combines:

- loops,

- conditions,

- boolean flags,

- counters,

- and early termination logic.

All of these appear constantly in DSA.

### Challenge 3: Student Marks Analyzer

#### Problem

Design an algorithm for a program that:

- Reads student marks one by one.

- Stops when the user enters -1.

- Counts how many valid marks were entered.

- Computes the average of valid marks.

- Counts how many students passed, assuming pass mark is 40.

- Handles the case where no valid marks are entered.

Example:

- Input:

- 50

- 30

- 80

- -1

- Output:

- Count = 3

- Average = 53.33

- Passed = 2

#### Important Edge Case

If the first input is `-1`, then:

- count = 0

- average is undefined

You must not divide by zero.

#### Algorithm Sketch

- 1. Start

- 2. Set count = 0

- 3. Set sum = 0

- 4. Set passed = 0

- 5. Loop:

- Read mark

- If mark == -1, exit loop

- If mark < 0 or mark > 100, print invalid and continue? (depends on requirements)

- count = count + 1

- sum = sum + mark

- If mark >= 40, passed = passed + 1

- 6. If count == 0:

- Print "No records"

- Else:

- average = sum / count

- Print count, average, passed

- 7. Stop

#### Pseudocode

- START

- SET count = 0

- SET sum = 0

- SET passed = 0

- WHILE TRUE DO

- READ mark

- IF mark == -1 THEN

- BREAK

- ENDIF

- count = count + 1

- sum = sum + mark

- IF mark >= 40 THEN

- passed = passed + 1

- ENDIF

- ENDWHILE

- IF count == 0 THEN

- PRINT "No records"

- ELSE

- average = sum / count

- PRINT count

- PRINT average

- PRINT passed

- ENDIF

- END

This is a very realistic beginner DSA-style input-processing problem, even though it uses no arrays yet.

## Debugging Practice

Here are flawed designs. Find the problem.

### Debugging 1: Broken Pseudocode

- START

- READ N

- SET i = 1

- WHILE i <= N DO

- PRINT i

- ENDWHILE

- END

#### Problem

The loop never updates `i`.

If `N >= 1`, this becomes an infinite loop.

#### Fix

- START

- READ N

- SET i = 1

- WHILE i <= N DO

- PRINT i

- i = i + 1

- ENDWHILE

- END

### Debugging 2: Ambiguous Decision

- START

- READ age

- IF age >= 18 THEN

- PRINT "Eligible"

- PRINT "Done"

- END

#### Problem

It is unclear whether `"Done"` should print in both cases or only after the `IF`.

In pseudocode, structure matters.

#### Better Version

- START

- READ age

- IF age >= 18 THEN

- PRINT "Eligible"

- ELSE

- PRINT "Not eligible"

- ENDIF

- PRINT "Done"

- END

### Debugging 3: Flowchart with Missing Branch

Imagine a decision diamond:

`< is valid ? >`

with only one outgoing arrow labeled `Yes`.

#### Problem

What happens if the answer is `No`?

The flow is incomplete.

#### Fix

Every decision must handle all possible outcomes.

- Yes → continue

- No  → ask again / print error / exit

### Debugging 4: Wrong Order of Conditions

- START

- READ N

- IF N % 3 == 0 THEN

- PRINT "Fizz"

- ELSE IF N % 5 == 0 THEN

- PRINT "Buzz"

- ELSE IF N % 3 == 0 AND N % 5 == 0 THEN

- PRINT "FizzBuzz"

- ELSE

- PRINT N

- ENDIF

- END

#### Problem

For `N = 15`, the first condition `N % 3 == 0` is true, so it prints `"Fizz"` and never reaches `"FizzBuzz"`.

#### Fix

Check the most specific condition first:

- IF N % 3 == 0 AND N % 5 == 0 THEN

- PRINT "FizzBuzz"

- ELSE IF N % 3 == 0 THEN

- PRINT "Fizz"

- ELSE IF N % 5 == 0 THEN

- PRINT "Buzz"

- ELSE

- PRINT N

- ENDIF

This teaches an important lesson:

Order of conditions can change correctness.

## Predict the Output

Trace this pseudocode manually.

- START

- SET x = 5

- SET y = 2

- SET z = 0

- WHILE x > y DO

- z = z + x

- x = x - 1

- ENDWHILE

- PRINT z

- END

What is printed?

<details>

<summary>Click to see solution</summary>


Initial:

- x = 5

- y = 2

- z = 0

Loop:

| Step | x > y? | z update | x update |
| --- | --- | --- | --- |
| 1 | 5 > 2 True | z = 0 + 5 = 5 | x = 4 |
| 2 | 4 > 2 True | z = 5 + 4 = 9 | x = 3 |
| 3 | 3 > 2 True | z = 9 + 3 = 12 | x = 2 |
| 4 | 2 > 2 False | stop | - |

**Output:**

`12`


</details>

## Convert Logic to Code

Here is a plain-English algorithm:

- 1. Read a number N.

- 2. If N is less than 0, print "Invalid".

- 3. Otherwise, print all numbers from 0 to N.

Convert it into pseudocode first, then C++.

```cpp
Pseudocode START
    READ N

    IF N < 0 THEN
        PRINT "Invalid"
    ELSE
        FOR i = 0 TO N DO
            PRINT i
        ENDFOR
    ENDIF
END
 C++ #include <iostream>
using namespace std;

int main() {
    int N;
    cin >> N;

    if (N < 0) {
        cout << "Invalid" << endl;
    } else {
        for (int i = 0; i <= N; i++) {
            cout << i << " ";
        }
        cout << endl;
    }

    return 0;
}

```

## Convert Code to Logic

Here is C++ code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 10;
    int count = 0;

    for (int i = 1; i <= n; i++) {
        if (n % i == 0) {
            count++;
        }
    }

    cout << count << endl;
    return 0;
}

```

Describe what it does in plain English.

Answer

The program counts how many numbers from `1` to `10` divide `10` evenly.

In other words, it counts the number of factors of `10`.

Factors of 10 are:

`1, 2, 5, 10`

So output is:

`4`

## Think Before You Code

For each problem below, do not write C++ immediately.

First write:

- Input

- Output

- Edge cases

- Algorithm

- Pseudocode

Then optionally convert to C++.

### Problem A: Reverse a Number

Read an integer and print its reverse.

Example:

- Input: 1234

- Output: 4321

Think about:

- negative numbers

- trailing zeros

Example:

- Input: 1200

- Output: 21

Is that acceptable?

The problem statement should clarify whether leading zeros are preserved. Numerically, `0021` is just `21`.

### Problem B: Check Armstrong Number

Read a 3-digit number and check whether it is an Armstrong number.

Example:

- Input: 153

- Output: Armstrong

Because:

`1^3 + 5^3 + 3^3 = 153`

Design the algorithm before coding.

### Problem C: Simple ATM Withdrawal

Simulate an ATM withdrawal:

- Read current balance.

- Read withdrawal amount.

- If amount is less than or equal to 0, print invalid.

- If amount is greater than balance, print insufficient funds.

- Otherwise, subtract amount from balance and print new balance.

This is a perfect example of condition ordering.

## Mini Project: Design a Console-Based Quiz Program

### Goal

Design, not necessarily fully code yet, a simple quiz program.

### Requirements

- Ask 5 questions.

- Each question has 4 options.

- User enters choice: 1, 2, 3, or 4.

- Program checks if answer is correct.

- Keep score.

- At the end, print total score.

- Handle invalid choices.

### Example

- Q1: What is 2 + 2?

- 1) 3

- 2) 4

- 3) 5

- 4) 6

- Your answer: 2

- Correct!

- ...

- Final Score: 4/5

### Design Tasks

Write:

- algorithm

- pseudocode

- flowchart for one question loop

### Hint

You need:

- a loop for questions,

- a score accumulator,

- conditions for correct/incorrect/invalid.

### Sample Pseudocode for One Question

- START

- PRINT question

- PRINT options

- READ choice

- IF choice == correctAnswer THEN

- score = score + 1

- PRINT "Correct"

- ELSE IF choice < 1 OR choice > 4 THEN

- PRINT "Invalid choice"

- ELSE

- PRINT "Wrong"

- ENDIF

- END

This mini project combines nearly everything you have learned so far.

## Self-Check

Answer these mentally or on paper.

- What is the difference between an algorithm and pseudocode?

- Why is flowchart useful?

- What are the five properties of a good algorithm?

- Why should you check the most specific condition first in FizzBuzz?

- What is a sentinel value?

- Why is division by zero an important edge case?

- What is wrong with this step: “Process the data”?

- Why is dry running important before writing C++?

## Mastery Test

Try to complete this without looking back.

### Part 1: Conceptual Questions

- Define algorithm in your own words.

- What is pseudocode?

- What does a diamond shape represent in a flowchart?

- What is an edge case?

- Why is initialization important in loop-based algorithms?

### Part 2: Write Algorithm and Pseudocode

Problem:

Read an integer `N`.

Print all even numbers from `2` to `N`.

If `N` is less than 2, print `"No even numbers"`.

Write:

- Algorithm

- Pseudocode

- Flowchart outline

One possible solution

#### Algorithm

- 1. Start

- 2. Read N

- 3. If N < 2:

- Print "No even numbers"

- Else:

- For i from 2 to N:

- If i is even:

- Print i

- 4. Stop

#### Pseudocode

- START

- READ N

- IF N < 2 THEN

- PRINT "No even numbers"

- ELSE

- FOR i = 2 TO N DO

- IF i % 2 == 0 THEN

- PRINT i

- ENDIF

- ENDFOR

- ENDIF

- END

### Part 3: Debug the Pseudocode

Find the error:

- START

- READ N

- SET sum = 0

- SET i = 1

- WHILE i <= N DO

- sum = sum + i

- ENDWHILE

- PRINT sum

- END

- Answer

The loop never updates `i`, so it becomes infinite if `N >= 1`.

Fix:

`i = i + 1`

inside the loop.

### Part 4: Convert Pseudocode to C++

Convert:

```cpp
START
    READ N
    SET fact = 1

    FOR i = 1 TO N DO
        fact = fact * i
    ENDFOR

    PRINT fact
END
 C++ solution #include <iostream>
using namespace std;

int main() {
    int N;
    cin >> N;

    int fact = 1;

    for (int i = 1; i <= N; i++) {
        fact = fact * i;
    }

    cout << fact << endl;
    return 0;
}

```

### Part 5: Edge Case Analysis

For the factorial program above:

- What happens if N = 0?

- What happens if N = -5?

- How would you modify the algorithm to handle negative input safely?

Answer

- If N = 0, the loop does not run, fact remains 1, which is correct because 0! = 1.

- If N = -5, the loop does not run, and the program prints 1, which is wrong because factorial is not defined for negative integers.

- Add validation:

- IF N < 0 THEN

- PRINT "Invalid input"

- ELSE

- compute factorial

- ENDIF

## DSA Connection

This chapter is one of the most important “invisible” chapters for DSA.

In DSA, you will constantly face problems like:

- Find the maximum element.

- Search for a target.

- Count occurrences.

- Reverse a sequence.

- Check if a sequence is sorted.

- Find duplicates.

- Compute prefix sums.

- Traverse trees and graphs.

Before writing any of those algorithms in C++, you must be able to express them clearly as:

- steps,

- pseudocode,

- or diagrams.

DSA interviews and competitive programming are not only about knowing data structures.

They are about communicating a solution clearly.

If you can design a correct algorithm on paper, translating it into C++ becomes much easier.

## Learning Objectives (recorded)

- In Chapter 8, you learned how to break code into functions. Now we take one step further back and learn how to break thinking into structured plans before writing any code at all.
- By the end of this chapter, you will understand:
- What a well-designed algorithm really looks like.
- How to convert a problem statement into clear, numbered steps.
- How to write pseudocode, a plain-English version of code.
- How to draw simple flowcharts to visualize program flow.
- How to distinguish between:
- the problem,
- the algorithm,
- the pseudocode,
- the flowchart,
- and the final C++ code.

## Key Takeaways (recorded)

- This chapter taught you how to plan before programming.
- You learned that:
- an algorithm is a clear, finite, step-by-step solution,
- pseudocode is a structured plain-English version of an algorithm,
- flowcharts visually show program flow,
- C++ code is the final translation of a well-designed plan.
- You also practiced the full problem-solving workflow:
- Understand → Identify Input/Output → Observe Pattern → Design Algorithm →
- Write Pseudocode → Dry Run → Convert to C++ → Test → Improve
- Most beginner mistakes do not come from not knowing syntax.

## Self-Assessment (recorded)

- What Is an Algorithm?
- What Is Pseudocode?
- What Is a Flowchart?
- Algorithm vs Pseudocode vs Flowchart vs C++
- Empty Input
- Single Element
- Zero
- Negative Numbers
- Duplicates
- Very Large Inputs

