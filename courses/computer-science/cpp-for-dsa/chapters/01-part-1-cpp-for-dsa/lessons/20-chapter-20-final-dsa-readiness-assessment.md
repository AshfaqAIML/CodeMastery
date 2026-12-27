---
lesson_id: CPP-FOR-DSA-CH01-L20
title: "Chapter 20 — Final DSA Readiness Assessment"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 36
order: 20
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-20-final-dsa-readiness-assessment"
---

**Summary.** Many beginners start DSA too early. They know syntax, but they cannot trace logic.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- This is the final chapter of the course.
- It is not meant to teach a new C++ concept.
- It is meant to answer one important question:
- Are you ready to begin Data Structures and Algorithms confidently?
- By the end of this chapter, you will:
- take a structured practical assessment of your readiness for DSA
- evaluate your skills in:
- C++ fundamentals
- logic building
- conditions
- loops
- functions

---

# Chapter 20 — Final DSA Readiness Assessment

## Why This Matters for DSA

Many beginners start DSA too early.

They know syntax, but they cannot trace logic.

They can write loops, but they cannot debug boundaries.

They can memorize definitions, but they cannot decompose a new problem.

That leads to frustration.

DSA becomes painful when the foundation is weak.

This assessment helps you avoid that.

It tells you, honestly and practically:

Do you have the thinking tools required for DSA?

If yes, you can begin DSA with confidence.

If not, you will know exactly what to repair before moving forward.

## Prerequisite

Chapters 1–19.

You should already have studied:

- programming mindset

- C++ basics

- variables and operators

- conditions

- loops

- number logic

- patterns

- functions

- pseudocode

- dry running

- debugging

- arrays

- strings

- pointers and references

- recursion readiness

- basic complexity thinking

- DSA-relevant C++ tools

- mixed problem solving

- DSA problem-solving strategy

This chapter tests all of those together.

## Start With Intuition

Imagine you are learning to drive.

Before driving on a highway, you need to know whether you can safely:

- start the car

- use brakes

- steer

- check mirrors

- respond to signals

- handle emergencies

A driving test does not ask you to memorize the name of every car part.

It tests whether you can operate the car safely.

This chapter is similar.

It is not a vocabulary test.

It is a practical driving test for DSA.

## Core Concept

### What Does “Ready for DSA” Mean?

You are ready for DSA if you can consistently do the following:

| Skill | What It Means |
| --- | --- |
| C++ fundamentals | You can write basic programs without constant syntax confusion |
| Logic building | You can translate a problem into steps |
| Conditions | You can use if, else, and logical operators correctly |
| Loops | You can traverse, count, accumulate, and control repetition |
| Functions | You can decompose problems and pass data correctly |
| Arrays/vectors | You can index, traverse, search, count, and modify collections |
| Strings | You can process text character by character |
| Pointers/references | You understand addresses, mutation, and pass-by-reference |
| Recursion | You understand base case, recursive case, and call stack intuition |
| Complexity | You can distinguish O(1), O(n), and O(n²) work |
| Debugging | You can find logical mistakes systematically |
| Dry running | You can trace code manually |
| Problem solving | You can solve unfamiliar beginner-level problems independently |

You do not need to be perfect.

But you need to be functional.

### Assessment Design

This final assessment has five parts.

| Part | Focus | Marks |
| --- | --- | --- |
| Part 1 | Core Concepts | 10 |
| Part 2 | Predict Output and Dry Running | 15 |
| Part 3 | Debugging | 15 |
| Part 4 | Coding Problems | 40 |
| Part 5 | Strategy and Complexity | 10 |
| Total |  | 100 |

### How to Take This Assessment

Follow these rules for an honest result.

- Do not use a compiler first.

- Do not search for solutions.

- Use paper and pen for tracing and pseudocode.

- Attempt all parts before checking answers.

- Score yourself strictly.

- For coding problems, partial credit is allowed.

- If you peek at hints before trying, deduct honesty from your score.

Recommended time:

`2 to 3 hours`

You may split it into two sessions, but try not to check answers between sessions.

### Verdict Rules

After scoring, use this rule:

| Total Score | Section Performance | Verdict |
| --- | --- | --- |
| 85–100 | At least 60% in every part | READY FOR DSA |
| 75–84 | Any pattern | NEEDS TARGETED PRACTICE |
| 60–74 | Any pattern | NEEDS TARGETED PRACTICE |
| Below 60 | Any pattern | NEEDS TARGETED PRACTICE |

Additionally, you are not ready if you scored:

- below 6/10 in Part 1

- below 9/15 in Part 2

- below 9/15 in Part 3

- below 24/40 in Part 4

- below 6/10 in Part 5

This ensures you do not pass by luck in one area while being weak in another.

## Important Terminology

### Diagnostic Assessment

A test used to identify strengths and weaknesses.

### Threshold

The minimum score required to pass.

### Gate Condition

A mandatory minimum score in a specific section.

Example:

`You must score at least 60% in debugging.`

### Partial Credit

Getting some marks for a partially correct solution.

### Rubric

A scoring guide that explains how marks are awarded.

## Mental Model

Think of DSA readiness as a bridge with seven pillars.

- READY FOR DSA

- |

- |

- -------------------------

- |   |   |   |   |   |   |

- L   C   A   S   P   R   D

- O   O   R   T   O   E   E

- G   G   R   R   I   C   B

- I   I   A   I   N   U   U

- C   C   Y   N   G   G   G

- |   |   |   |   |   |   |

- C++ LOGIC ARRAY STRING MEM RECUR DEBUG

- THINKING S     S   ORYSION ING

If one pillar is weak, the bridge becomes unstable.

This assessment checks all pillars.

## C++ Syntax

For the coding part, you may use the following headers:

```cpp
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

```

You may write either:

- complete programs, or

- functions, depending on the question.

Use clear variable names.

Avoid unnecessarily clever syntax.

## First Example: How an Assessment Item Is Evaluated

Consider this prediction question.

```cpp
int x = 7;
int y = 2;
double result = x / y;
cout << result << endl;


```
### Correct Answer

`3`

or more precisely:

`3.0`

depending on formatting.

### Why?

Because:

`x / y`

is integer division:

`7 / 2 = 3`

Only after that is the result assigned to `double`.

So `result` becomes:

`3.0`

### Scoring

| Response | Marks |
| --- | --- |
| Says 3 or 3.0 and explains integer division | Full credit |
| Says 3.5 | No credit |
| Says 3 but cannot explain why | Partial credit |

This is how you should evaluate yourself.

## Step-by-Step Execution

Use this protocol for the assessment.

### For Concept Questions

- Read carefully.

- Answer in your own words.

- Check against the answer key.

### For Predict Output Questions

- Create a trace table.

- Track variables line by line.

- Track loop conditions.

- Track function return values.

- Write final output.

### For Debugging Questions

- Identify the symptom.

- Locate the suspicious line.

- Form a hypothesis.

- Explain the bug.

- Provide the fix.

### For Coding Questions

- Restate the problem.

- Identify input and output.

- Handle edge cases.

- Write pseudocode.

- Write C++ code.

- Dry run with a small example.

- Score using the rubric.

### For Strategy Questions

- Read constraints.

- Decide whether brute force is acceptable.

- Identify a better pattern if needed.

- State time and space complexity.

- Mention edge cases.

## Dry Run

Before taking the final test, practice one dry run.

### Sample Code

```cpp
int sum = 0;

for (int i = 1; i <= 4; i++) {
    if (i % 2 == 0) {
        sum += i;
    }
}

cout << sum << endl;


```
### Trace Table

| i | i % 2 == 0 | sum before | Action | sum after |
| --- | --- | --- | --- | --- |
| 1 | false | 0 | skip | 0 |
| 2 | true | 0 | add 2 | 2 |
| 3 | false | 2 | skip | 2 |
| 4 | true | 2 | add 4 | 6 |

### Final Output

`6`

This is the kind of manual tracing expected in Part 2.

## More Examples: Warm-Up Calibration

These are not part of the final score.

They help you calibrate before the real assessment.

### Warm-Up 1: Conditions and Loops

#### Problem

What does this print?

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        if (i == 3) {
            continue;
        }
        cout << i << " ";
    }

    return 0;
}
```
<details>

<summary>Click to see answer</summary>


**Output:**

`1 2 4 5`

`continue` skips the rest of the loop body when `i == 3`.


</details>

### Warm-Up 2: Vector Traversal

#### Problem

What does this print?

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {10, 20, 30};

    for (int i = nums.size() - 1; i >= 0; i--) {
        cout << nums[i] << " ";
    }

    return 0;
}
```
<details>

<summary>Click to see answer</summary>


**Output:**

`30 20 10`

The loop starts from the last valid index and moves backward.


</details>

### Warm-Up 3: Pass by Reference

#### Problem

What does this print?

```cpp
#include <iostream>
using namespace std;

void change(int& x) {
    x = x + 5;
}

int main() {
    int a = 10;
    change(a);
    cout << a << endl;
    return 0;
}
```
<details>

<summary>Click to see answer</summary>


**Output:**

`15`

Because the function receives `a` by reference.


</details>

## Common Beginner Mistakes

During this assessment, watch for these mistakes.

### Mistake 1: Skipping Dry Runs

You may think you know the output, but small boundary errors change everything.

Always trace.

### Mistake 2: Ignoring Empty Input

Many coding problems fail when:

`n = 0`

or:

`vector is empty`

or:

`string is empty`

Always ask:

What if there is no data?

### Mistake 3: Confusing = and ==

This is still one of the most common bugs.

Use:

`if (x == 5)`

not:

`if (x = 5)`

### Mistake 4: Using Out-of-Bounds Indexes

For size `n`, valid indexes are:

`0 to n - 1`

Do not access:

`arr[n]`

### Mistake 5: Passing Large Objects by Value Unnecessarily

If a function only reads a vector, use:

`const vector<int>& nums`

not:

`vector<int> nums`

### Mistake 6: Forgetting Base Cases in Recursion

Every recursive function needs a stopping condition.

### Mistake 7: Memorizing Patterns Without Understanding

If a problem says:

sorted array

ask why that matters.

Sorted data enables two pointers and binary search.

Unsorted data may require frequency counting or hashing later.

## Edge Cases

Before solving any coding problem, check these:

### Numeric Edge Cases

- zero

- negative numbers

- single-digit numbers

- very large numbers

- overflow possibility

### Array/Vector Edge Cases

- empty vector

- one element

- two elements

- all equal elements

- duplicates

- negative values

- maximum at beginning

- maximum at end

### String Edge Cases

- empty string

- one character

- all spaces

- leading/trailing spaces

- uppercase/lowercase differences

- punctuation

- digits mixed with letters

### Recursion Edge Cases

- base case reached immediately

- input moves away from base case

- stack overflow risk for large input

### Complexity Edge Cases

- small n may hide inefficiency

- large n may make O(n²) unacceptable

- extra memory may be constrained

## Guided Practice

These guided tasks prepare you for the final assessment.

### Guided Task 1: Count Vowels in a String

#### Problem

Write a function:

`int countVowels(const string& s)`

that counts vowels, both lowercase and uppercase.

#### Hint 1

Traverse using indexes.

#### Hint 2

Check:

`a e i o u A E I O U`

#### Solution

```cpp
#include <iostream>
#include <string>
using namespace std;

int countVowels(const string& s) {
    int count = 0;

    for (int i = 0; i < s.size(); i++) {
        char c = s[i];

        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' ||
            c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U') {
            count++;
        }
    }

    return count;
}

```

### Guided Task 2: Find Maximum in Vector

#### Problem

Write a function:

`int findMax(const vector<int>& nums)`

Assume `nums` is not empty.

#### Hint

Initialize maximum using `nums[0]`, not `0`.

#### Solution

```cpp
#include <iostream>
#include <vector>
using namespace std;

int findMax(const vector<int>& nums) {
    int maxElement = nums[0];

    for (int i = 1; i < nums.size(); i++) {
        if (nums[i] > maxElement) {
            maxElement = nums[i];
        }
    }

    return maxElement;
}

```

## Independent Practice

Try these without looking at solutions immediately.

### Independent Task 1: Reverse a Vector In Place

Write a function:

`void reverseVector(vector<int>& nums)`

that reverses the vector without creating a new vector.

Hint 1 Use two indexes: left and right. Hint 2 Swap while left < right. Solution `void reverseVector(vector<int>& nums) {`
`    int left = 0;`
`    int right = nums.size() - 1;`

`    while (left < right) {`
`        int temp = nums[left];`
`        nums[left] = nums[right];`
`        nums[right] = temp;`

`        left++;`
`        right--;`
`    }`
`}`

### Independent Task 2: Check Palindrome Number

Write a function:

`bool isPalindromeNumber(int n)`

Negative numbers are not palindromes.

```cpp
Hint Reverse the number mathematically and compare with original. Solution bool isPalindromeNumber(int n) {
    if (n < 0) {
        return false;
    }

    int original = n;
    int reverse = 0;

    while (n > 0) {
        int digit = n % 10;
        reverse = reverse * 10 + digit;
        n = n / 10;
    }

    return original == reverse;
}

```

## Challenge Problems

These are harder warm-ups.

### Challenge 1: Count Numbers with Even Digit Sum

Write a function:

`int countEvenDigitSumNumbers(const vector<int>& nums)`

It counts how many numbers have an even sum of digits.

Assume numbers are non-negative.

Example:

`nums = [12, 35, 40]`

Digit sums:

- 12 -> 3 odd

- 35 -> 8 even

- 40 -> 4 even

Return:

- 2

- Hint 1 Write helper: int sumDigits(int n)

- Hint 2 Use: if (sumDigits(x) % 2 == 0)

- Solution int sumDigits(int n) {

- int sum = 0;

- while (n > 0) {

- sum += n % 10;

- n /= 10;

- }

- return sum;

- }

- int countEvenDigitSumNumbers(const vector<int>& nums) {

- int count = 0;

- for (int i = 0; i < nums.size(); i++) {

- if (sumDigits(nums[i]) % 2 == 0) {

- count++;

- }

- }

- return count;

- }

**Note:**

For `n = 0`, `sumDigits(0)` returns `0`, which is even.

If you want to count zero correctly, this works.

### Challenge 2: First Non-Repeating Character

Write a function:

`char firstNonRepeating(const string& s)`

Assume the string contains only lowercase English letters.

If every character repeats, return:

`'#'`

Example:

- input:  "swiss"

- output: 'w'

Because:

`s repeats`
`w appears once`
`i repeats`
`s repeats`
`s repeats`
 Hint 1 Use a frequency array of size 26. Hint 2 First pass: count frequencies. Second pass: find first character with frequency 1. Solution `char firstNonRepeating(const string& s) {`
`    vector<int> freq(26, 0);`

`    for (int i = 0; i < s.size(); i++) {`
`        freq[s[i] - 'a']++;`
`    }`

`    for (int i = 0; i < s.size(); i++) {`
`        if (freq[s[i] - 'a'] == 1) {`
`            return s[i];`
`        }`
`    }`

`    return '#';`
`}`

## Debugging Practice

These are warm-up debugging tasks.

### Debugging Warm-Up 1

This program is supposed to print the sum of a vector.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3};
    int sum;

    for (int i = 0; i < nums.size(); i++) {
        sum += nums[i];
    }

    cout << sum << endl;

    return 0;
}
 Answer
```

Bug:

`sum` is uninitialized.

Fix:

`int sum = 0;`

### Debugging Warm-Up 2

This function is supposed to double every element.

```cpp
void doubleAll(vector<int> nums) {
    for (int i = 0; i < nums.size(); i++) {
        nums[i] *= 2;
    }
}

```

But the original vector does not change.

Answer

Bug:

Pass by value.

Fix:

`void doubleAll(vector<int>& nums)`

### Debugging Warm-Up 3

This loop is supposed to print all characters.

- string s = "Code";

- for (int i = 0; i <= s.size(); i++) {

- cout << s[i];

- }

- Answer

Bug:

`i <= s.size()` causes out-of-bounds access.

Fix:

`for (int i = 0; i < s.size(); i++)`

## Predict the Output

These are warm-up prediction tasks.

### Prediction Warm-Up 1

- int x = 10;

- if (x > 5) {

- x = x - 2;

- } else {

- x = x + 2;

- }

- x = x * 2;

- cout << x << endl;

- Answer 16

Trace:

- x = 10

- x > 5 true

- x = 8

- x = 16

### Prediction Warm-Up 2

- for (int i = 0; i < 3; i++) {

- for (int j = 0; j < 2; j++) {

- cout << i << j << " ";

- }

- }

- Answer 00 01 10 11 20 21

### Prediction Warm-Up 3

- int f(int n) {

- if (n == 0) {

- return 1;

- }

- return n * f(n - 1);

- }

- cout << f(4) << endl;

- Answer 24

This is factorial.

## Think Before You Code

Before starting the final assessment, practice answering these on paper.

### Prompt 1

Problem:

Count how many numbers in a vector are prime.

Questions:

- What helper function do you need?

- What is the brute-force prime check?

- What edge cases exist?

- What is the complexity if each prime check goes up to n/2?

### Prompt 2

Problem:

Find the longest word in a sentence.

Questions:

- How will you detect word boundaries?

- What variables do you need?

- What happens if the sentence is empty?

- What happens if the last word is the longest?

### Prompt 3

Problem:

Check whether two arrays have any common element.

Questions:

- What is the brute-force approach?

- What is its complexity?

- If values are between 0 and 100, what better approach can you use?

- What edge cases matter?

# Self-Check

Before attempting the final assessment, ask yourself:

- Can I trace a loop without running code?

- Can I explain why an index is out of bounds?

- Can I write a helper function for a subproblem?

- Can I distinguish O(1), O(n), and O(n²)?

- Can I handle empty input?

- Can I explain pass by reference?

- Can I identify a missing base case in recursion?

- Can I debug a wrong-output program systematically?

If many answers are “no,” do not worry.

That is what this assessment is for.

# Mastery Test: Final DSA Readiness Assessment

## Instructions

- Total marks: 100

- Recommended time: 2–3 hours

- Use paper and pen first.

- Do not check the answer key until you finish all parts.

- Score strictly.

## Part 1: Core Concepts

Marks: 10

1 mark each

Answer briefly.

### Q1

What is the difference between `=` and `==` in C++?

### Q2

For a vector of size `6`, what are the valid indexes?

### Q3

What does this function parameter mean?

`void change(int& x)`

### Q4

What is the purpose of a base case in recursion?

### Q5

What is the value of:

`7 / 2`

and what is the value of:

`7.0 / 2`

### Q6

Why is this loop dangerous for a vector of size `n`?

`for (int i = 0; i <= n; i++)`

### Q7

Why is this often better?

`const vector<int>& nums`

than:

`vector<int> nums`

as a function parameter?

### Q8

What is the approximate time complexity of one loop that runs from `0` to `n - 1`?

### Q9

What is the approximate time complexity of two nested loops, both running from `0` to `n - 1`?

### Q10

What is dry running?

## Part 2: Predict Output and Dry Running

Marks: 15

3 marks each

Predict the output. Show your trace if possible.

### Q11

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 5;
    int b = 3;

    a = a + b;
    b = a - b;
    a = a - b;

    cout << a << " " << b << endl;

    return 0;
}

```

### Q12

```cpp
#include <iostream>
using namespace std;

int main() {
    int sum = 0;

    for (int i = 1; i <= 5; i++) {
        if (i % 2 == 1) {
            sum += i;
        }
    }

    cout << sum << endl;

    return 0;
}

```

### Q13

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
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

### Q14

```cpp
#include <iostream>
using namespace std;

int f(int n) {
    if (n <= 1) {
        return n;
    }

    return n + f(n - 1);
}

int main() {
    cout << f(4) << endl;
    return 0;
}

```

### Q15

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "abc";

    for (int i = (int)s.size() - 1; i >= 0; i--) {
        cout << s[i];
    }

    cout << endl;

    return 0;
}

```

## Part 3: Debugging

Marks: 15

5 marks each

For each question:

- Identify the bug.

- Explain why it is wrong.

- Provide the fix.

### Q16

This program is supposed to find the maximum element.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {-5, -2, -9};

    int maxElement = 0;

    for (int i = 0; i < nums.size(); i++) {
        if (nums[i] > maxElement) {
            maxElement = nums[i];
        }
    }

    cout << maxElement << endl;

    return 0;
}

```

Expected output:

`-2`

Actual output:

`0`

### Q17

This function is supposed to add 1 to every element of the original vector.

```cpp
#include <iostream>
#include <vector>
using namespace std;

void addOne(vector<int> nums) {
    for (int i = 0; i < nums.size(); i++) {
        nums[i]++;
    }
}

int main() {
    vector<int> nums = {1, 2, 3};

    addOne(nums);

    for (int x : nums) {
        cout << x << " ";
    }

    return 0;
}

```

Expected output:

`2 3 4`

Actual output:

`1 2 3`

### Q18

This function is supposed to check whether a string is a palindrome.

```cpp
#include <iostream>
#include <string>
using namespace std;

bool isPalindrome(string s) {
    int left = 0;
    int right = s.size();

    while (left < right) {
        if (s[left] != s[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}

int main() {
    cout << isPalindrome("madam") << endl;
    return 0;
}

```

Expected output:

`1`

But the program may behave incorrectly or crash.

## Part 4: Coding Problems

Marks: 40

10 marks each

Write clean C++ code.

You may write functions unless a full program is requested.

Use edge-case handling where specified.

### Q19: Count Even Digits Across a Vector

Write a function:

`int countEvenDigits(const vector<int>& nums)`

It should return the total number of even digits across all numbers in the vector.

Rules:

- Negative numbers should be treated as their absolute value.

- The number 0 has one digit, and that digit is even.

- Example:

`nums = [12, -345, 0, 80]`

Digit analysis:

- 12   -> even digits: 2       -> 1

- -345 -> absolute 345 -> even digits: 4 -> 1

- 0    -> even digit: 0        -> 1

- 80   -> even digits: 8, 0    -> 2

Expected return:

`5`

### Q20: Check Unique Lowercase Characters

Write a function:

`bool hasUniqueCharacters(const string& s)`

Assume the string contains only lowercase English letters `'a'` to `'z'`.

Return `true` if all characters are unique, otherwise `false`.

Examples:

- "abc"  -> true

- "abca" -> false

- ""     -> true

### Q21: Second Largest Distinct Value

Write a function:

`int secondLargestDistinct(const vector<int>& nums)`

Assume all numbers in `nums` are non-negative.

Return the second largest distinct value.

If no second largest distinct value exists, return `-1`.

Examples:

`nums = [5, 1, 5, 3, 2]`

Largest distinct:

`5`

Second largest distinct:

`3`

Return:

`3`

Another example:

`nums = [7, 7, 7]`

Return:

`-1`

Another example:

`nums = []`

Return:

`-1`

### Q22: Longest Palindromic Word

Write a complete program that:

- Reads an integer n.

- Reads n words.

- Prints the longest word that is a palindrome.

- If there are multiple longest palindromic words, print the first one encountered.

- If no palindromic word exists, print:

`NONE`

You must use a helper function:

`bool isPalindrome(const string& s)`

Example input:

- 5

- abc

- madam

- level

- xy

- racecar

Palindromes:

- madam

- level

- racecar

Longest:

`racecar`

**Output:**

`racecar`

Example input:

```text
3
abc
def
ghi

```

**Output:**

`NONE`

## Part 5: Strategy and Complexity

Marks: 10

5 marks each

### Q23

You are given this constraint:

- 1 ≤ n ≤ 10^5

- 0 ≤ arr[i] ≤ 100

Problem:

Check whether any duplicate value exists in the array.

Questions:

- Would a brute-force nested-loop solution be acceptable? Why or why not?

- Suggest a better approach using the constraints.

- State its time complexity and space complexity.

### Q24

You are given a sorted array of integers and a target sum.

Problem:

Determine whether any two distinct elements add up to the target.

Questions:

- What pattern can you use efficiently?

- Briefly explain how it works.

- What is its time complexity?

- Mention at least two edge cases you must handle.

# Answer Key and Scoring

Attempt the full assessment before opening this section.

## Part 1 Answer Key

### Q1

`=` is assignment.

`==` is comparison for equality.

Example:

`x = 5;`

assigns 5 to `x`.

`x == 5`

checks whether `x` is equal to 5.

### Q2

Valid indexes:

`0, 1, 2, 3, 4, 5`

### Q3

`int& x` means `x` is a reference to the original variable passed by the caller.

Modifying `x` inside the function modifies the caller’s variable.

### Q4

A base case stops recursion and returns a direct answer.

Without it, recursion may continue forever and cause stack overflow.

### Q5

`7 / 2`

is integer division:

- 3

- 7.0 / 2

is floating-point division:

`3.5`

### Q6

For size `n`, valid indexes are:

`0 to n - 1`

The loop:

`i <= n`

accesses:

`arr[n]`

which is out of bounds.

### Q7

`const vector<int>& nums`

avoids copying the vector and prevents modification.

`vector<int> nums`

copies the entire vector, which can be slow and memory-heavy.

### Q8

`O(n)`

### Q9

`O(n²)`

### Q10

Dry running is manually tracing code step by step, tracking variables, conditions, loops, and outputs, to predict behavior or find bugs.

## Part 2 Answer Key

### Q11

**Output:**

`3 5`

Trace:

```text
a = 5, b = 3
a = 5 + 3 = 8
b = 8 - 3 = 5
a = 8 - 5 = 3

```

### Q12

**Output:**

`9`

Odd numbers from 1 to 5:

`1 + 3 + 5 = 9`

### Q13

**Output:**

```text
#..
.#.
..#

```

This prints a diagonal of `#`.

### Q14

**Output:**

`10`

Trace:

```text
f(4) = 4 + f(3)
f(3) = 3 + f(2)
f(2) = 2 + f(1)
f(1) = 1

```

So:

- f(2) = 3

- f(3) = 6

- f(4) = 10

### Q15

**Output:**

`cba`

The loop prints characters from last index to first index.

## Part 3 Answer Key

### Q16

Bug:

`maxElement` is initialized to `0`, but all array values are negative.

So no array element is greater than `0`, and the answer incorrectly remains `0`.

Fix:

Initialize using the first array element.

Also handle empty vector if needed.

Corrected:

```cpp
if (nums.empty()) {
    cout << "No elements" << endl;
    return 0;
}

int maxElement = nums[0];

for (int i = 1; i < nums.size(); i++) {
    if (nums[i] > maxElement) {
        maxElement = nums[i];
    }
}

```

### Q17

Bug:

The function receives the vector by value:

`void addOne(vector<int> nums)`

So it modifies a copy.

Fix:

Receive by reference:

`void addOne(vector<int>& nums)`

Corrected function:

```cpp
void addOne(vector<int>& nums) {
    for (int i = 0; i < nums.size(); i++) {
        nums[i]++;
    }
}

```

### Q18

Bug:

`int right = s.size();`

is invalid because the last valid index is:

`s.size() - 1`

So:

`s[right]`

accesses out of bounds.

Fix:

`int right = s.size() - 1;`

Better function signature:

`bool isPalindrome(const string& s)`

Corrected:

```cpp
bool isPalindrome(const string& s) {
    int left = 0;
    int right = s.size() - 1;

    while (left < right) {
        if (s[left] != s[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}

```

## Part 4 Answer Key and Rubrics

For coding problems, award marks as follows:

| Criterion | Marks |
| --- | --- |
| Correct logic | 4 |
| Edge cases handled | 2 |
| Clean syntax | 2 |
| Efficient/reasonable approach | 1 |
| Readability | 1 |
| Total | 10 |

Deduct marks for:

- out-of-bounds access

- missing empty input handling where required

- incorrect return value

- unnecessary copying when reference is expected

- unreadable code

- failure to compile due to basic syntax errors

### Q19 Sample Solution

```cpp
#include <iostream>
#include <vector>
using namespace std;

int countEvenDigitsInNumber(int n) {
    long long x = n;

    if (x < 0) {
        x = -x;
    }

    if (x == 0) {
        return 1;
    }

    int count = 0;

    while (x > 0) {
        int digit = x % 10;

        if (digit % 2 == 0) {
            count++;
        }

        x = x / 10;
    }

    return count;
}

int countEvenDigits(const vector<int>& nums) {
    int total = 0;

    for (int i = 0; i < nums.size(); i++) {
        total += countEvenDigitsInNumber(nums[i]);
    }

    return total;
}


```
### Key Points

- Handles negative numbers.

- Treats 0 as one even digit.

- Uses helper function for clarity.

- Uses const vector<int>& to avoid copying.

### Q20 Sample Solution

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

bool hasUniqueCharacters(const string& s) {
    vector<bool> seen(26, false);

    for (int i = 0; i < s.size(); i++) {
        int index = s[i] - 'a';

        if (seen[index]) {
            return false;
        }

        seen[index] = true;
    }

    return true;
}


```
### Key Points

- Empty string returns true.

- Uses frequency/seen array of size 26.

- Runs in O(n) time.

- Uses O(1) extra space because 26 is constant.

### Q21 Sample Solution

```cpp
#include <iostream>
#include <vector>
using namespace std;

int secondLargestDistinct(const vector<int>& nums) {
    if (nums.empty()) {
        return -1;
    }

    int largest = -1;
    int second = -1;

    for (int i = 0; i < nums.size(); i++) {
        int x = nums[i];

        if (x > largest) {
            second = largest;
            largest = x;
        } else if (x < largest && x > second) {
            second = x;
        }
    }

    return second;
}


```
### Key Points

- Ignores duplicates of largest using x < largest.

- Returns -1 if no second distinct largest exists.

- Handles empty vector.

- Runs in O(n) time.

- Uses O(1) extra space.

### Q22 Sample Solution

```cpp
#include <iostream>
#include <string>
using namespace std;

bool isPalindrome(const string& s) {
    int left = 0;
    int right = s.size() - 1;

    while (left < right) {
        if (s[left] != s[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}

int main() {
    int n;
    cin >> n;

    string best = "";

    for (int i = 0; i < n; i++) {
        string word;
        cin >> word;

        if (isPalindrome(word)) {
            if (best.empty() || word.size() > best.size()) {
                best = word;
            }
        }
    }

    if (best.empty()) {
        cout << "NONE" << endl;
    } else {
        cout << best << endl;
    }

    return 0;
}


```
### Key Points

- Uses helper function isPalindrome.

- Tracks longest palindromic word.

- Preserves first occurrence on tie by using strict >.

- Handles no palindrome with NONE.

- Handles n = 0 naturally because best remains empty.

## Part 5 Answer Key

### Q23

A brute-force nested-loop solution checks all pairs:

`O(n²)`

For:

`n = 10^5`

this is:

`10^10`

operations, which is usually too slow.

Better approach:

Because values are in range:

`0 to 100`

use a frequency array of size 101.

Algorithm:

- Create freq[101] initialized to 0.

- For each value x:

- freq[x]++

- if freq[x] > 1:

- duplicate exists

Complexity:

- Time: O(n)

- Space: O(101) = O(1)

### Q24

Efficient pattern:

`Two pointers`

How it works:

- left = 0

- right = n - 1

- while left < right:

- sum = arr[left] + arr[right]

- if sum == target:

- return true

- else if sum < target:

- left++

- else:

- right--

Because the array is sorted:

- if sum is too small, moving left rightward increases sum

- if sum is too large, moving right leftward decreases sum

Time complexity:

`O(n)`

Edge cases:

- array has fewer than two elements

- target may be formed by duplicate values at different indexes

- negative numbers may exist

- no pair exists

- pair exists at ends or middle

# Final Score Calculation

Add your marks:

- Part 1: ___ / 10

- Part 2: ___ / 15

- Part 3: ___ / 15

- Part 4: ___ / 40

- Part 5: ___ / 10

- -------------------

- Total:  ___ / 100

Now check gate conditions:

| Part | Minimum Required |
| --- | --- |
| Part 1 | 6 / 10 |
| Part 2 | 9 / 15 |
| Part 3 | 9 / 15 |
| Part 4 | 24 / 40 |
| Part 5 | 6 / 10 |

# Final Verdict

## READY FOR DSA

You are ready if:

`Total score >= 85`

AND

`You met all minimum gate conditions.`

This means:

- your C++ fundamentals are stable

- you can trace logic manually

- you can debug systematically

- you can write simple collection-based programs

- you understand references, recursion basics, and complexity basics

- you can approach unfamiliar problems strategically

You may now begin formal DSA.

Recommended first DSA topics:

- Array traversal patterns

- Linear search

- Binary search

- Two-pointer techniques

- Basic sorting: bubble, selection, insertion

- Strings as character arrays

- Stack and queue basics

- Recursion deeper practice

- Linked lists

- Hashing basics

## NEEDS TARGETED PRACTICE

You need targeted practice if:

`Total score < 85`

OR

`You failed any gate condition.`

This is not failure.

It is diagnosis.

Use the table below to identify what to revise.

# Targeted Revision Map

## If Part 1 is weak

Revise:

- Chapter 2: First C++ Programs

- Chapter 3: Variables and Basic Operations

- Chapter 4: Conditions

- Chapter 17: C++ Tools for DSA

Focus on:

- syntax

- operators

- vector indexing

- references

- basic complexity vocabulary

## If Part 2 is weak

Revise:

- Chapter 10: Dry Running and Mental Execution

Focus on:

- trace tables

- loop tracing

- recursion tracing

- predicting output without running code

Practice daily:

- Take one small code snippet.

- Trace it on paper.

- Predict output.

- Then run it to verify.

## If Part 3 is weak

Revise:

- Chapter 11: Debugging and Error Solving

Focus on:

- identifying symptoms

- isolating bugs

- fixing root cause

- testing edge cases

Practice:

- Intentionally introduce one bug into your code.

- Then find and fix it systematically.

## If Q19 or Q21 is weak

Revise:

- Chapter 6: Number Logic

- Chapter 12: Arrays

- Chapter 17: Vectors

Focus on:

- digit extraction

- modulo and division

- traversal

- running maximum

- distinct value handling

## If Q20 is weak

Revise:

- Chapter 13: Strings

- Chapter 12: Arrays

- Chapter 17: Vectors

Focus on:

- character indexing

- frequency arrays

- state tracking

- empty string handling

## If Q22 is weak

Revise:

- Chapter 8: Functions

- Chapter 13: Strings

- Chapter 18: Mixed Problem Solving

- Chapter 19: Problem-Solving Strategy

Focus on:

- decomposition

- helper functions

- running best pattern

- tie-breaking

- input/output structure

## If Part 5 is weak

Revise:

- Chapter 16: Basic Efficiency and Complexity Thinking

- Chapter 19: Problem-Solving Strategy

Focus on:

- reading constraints

- recognizing when O(n²) is unsafe

- frequency array hints

- sorted array hints

- two-pointer pattern

# What to Do If You Are Close to Ready

If your score is:

`75 to 84`

and you passed most gate conditions, you are close.

You have two options.

## Option 1: Safe Path

Spend 7–10 days doing targeted revision, then retake this assessment.

## Option 2: Accelerated Path

Begin very easy DSA while simultaneously repairing weak areas.

For example:

- start with array traversal and linear search

- avoid complex recursion and graph topics until debugging/dry running improve

But if your score is below 75, do not start DSA yet.

Repair fundamentals first.

# Retake Policy

If you need targeted practice, retake this assessment after revision.

When retaking:

- use new variations of problems if possible

- do not memorize answers

- focus on explaining your reasoning

- require yourself to dry run before coding

A good second-attempt score is:

`85 or above`

with all gate conditions passed.

# DSA Connection

This chapter is the bridge between prerequisite training and actual DSA.

If you are ready, DSA will feel challenging but manageable.

You will be able to:

- understand array-based algorithms

- trace loop invariants

- debug boundary errors

- reason about time complexity

- use strings and vectors confidently

- understand recursion when it appears in trees and backtracking

- learn hashing, stacks, queues, linked lists, trees, and graphs on top of a stable foundation

If you are not ready, DSA may feel like memorization.

That is why this assessment matters.

# Course Completion Note

This completes the course:

`Logic Building + C++ Prerequisites for DSA`

You have moved from:

`What is programming?`

to:

`How do I approach a DSA-style problem strategically?`

That is the foundation required for real DSA.

If you passed the final assessment, begin DSA with confidence.

If you did not, use the targeted revision map, retake the assessment, and then begin.

Either way, you now know exactly where you stand.

## Learning Objectives (recorded)

- This is the final chapter of the course.
- It is not meant to teach a new C++ concept.
- It is meant to answer one important question:
- Are you ready to begin Data Structures and Algorithms confidently?
- By the end of this chapter, you will:
- take a structured practical assessment of your readiness for DSA
- evaluate your skills in:
- C++ fundamentals
- logic building
- conditions
- loops
- functions

## Key Takeaways (recorded)

- This chapter prepared you for the final readiness assessment.
- You reviewed:
- what DSA readiness means
- how to take a practical diagnostic test
- how to score yourself honestly
- how to dry run, debug, code, and reason about complexity
- common mistakes and edge cases
- warm-up exercises across all major topics
- The main idea is:
- Readiness is not about finishing chapters.

