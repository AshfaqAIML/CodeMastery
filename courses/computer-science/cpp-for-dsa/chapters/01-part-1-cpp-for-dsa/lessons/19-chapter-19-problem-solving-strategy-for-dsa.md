---
lesson_id: CPP-FOR-DSA-CH01-L19
title: "Chapter 19 — Problem-Solving Strategy for DSA"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 53
order: 19
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-19-problem-solving-strategy-for-dsa"
---

**Summary.** When you begin DSA, you will see problems like: Given an array, find whether any two numbers add up to a target.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 18, you practiced combining multiple programming concepts in mixed problems. Now we move to the final preparation stage before formal DSA:
- How to approach a new DSA-style problem systematically.
- By the end of this chapter, you will understand:
- how to read a problem statement carefully
- how to identify exactly what is being asked
- how to extract inputs, outputs, constraints, and edge cases
- how to use constraints to estimate what kind of solution is acceptable
- how to start with a brute-force solution
- how to improve a solution by observing repeated work
- how to recognize common beginner DSA patterns
- how to choose the right data representation
- how to decompose a problem into smaller functions

---

# Chapter 19 — Problem-Solving Strategy for DSA

## Why This Matters for DSA

When you begin DSA, you will see problems like:

Given an array, find whether any two numbers add up to a target.

Or:

Given a string, check whether it has all unique characters.

Or:

Given marks of students, print the topper with tie-breaking rules.

At first, these may feel overwhelming.

But experienced problem solvers do not panic. They follow a strategy:

```text
Read carefully
↓
Understand input/output
↓
Check constraints
↓
Solve small examples by hand
↓
Write brute force
↓
Find bottleneck
↓
Optimize
↓
Handle edge cases
↓
Code cleanly
↓
Test and review

```

DSA is not only about knowing data structures.

It is about approaching problems in a disciplined way.

This chapter gives you that discipline.

## Prerequisite

Chapters 1–18:

- Programming mindset

- C++ basics

- Variables, conditions, loops

- Functions

- Arrays and vectors

- Strings

- Pointers and references

- Recursion readiness

- Basic complexity thinking

- DSA-relevant C++ tools

- Mixed problem solving

You should already be able to write basic C++ programs and dry-run them.

Now you will learn how to attack unfamiliar problems strategically.

## Start With Intuition

Imagine you are given a locked box.

A beginner shakes it violently and hopes it opens.

An experienced solver examines:

- What kind of lock is this?

- What clues are visible?

- What tools do I have?

- Should I try the obvious key first?

- If not, what pattern might open it?

DSA problems are similar.

You should not immediately start typing code.

You should first examine the problem:

What exactly is being asked?

What do I know?

What constraints are given?

What is the simplest correct way to solve it?

Can I improve that simple way?

The goal is not to be clever instantly.

The goal is to be systematic.

## Core Concept

## The DSA Problem-Solving Workflow

Use this workflow for almost every DSA-style problem.

- 1. Read the problem statement carefully.

- 2. Identify the exact task.

- 3. Identify input and output.

- 4. Read constraints.

- 5. Solve small examples manually.

- 6. Design a brute-force approach.

- 7. Dry run the brute-force approach.

- 8. Identify repeated or unnecessary work.

- 9. Improve the approach using patterns.

- 10. Choose data representation.

- 11. Break into subproblems/functions.

- 12. Handle edge cases.

- 13. Write clean C++ code.

- 14. Test with normal, boundary, and edge cases.

- 15. Compare approaches and review.

Let us understand each step deeply.

## Step 1: Read the Problem Statement Carefully

Most beginner mistakes start here.

Beginners often read a problem once and immediately think:

“Okay, I know loops. Let me code.”

That is dangerous.

Read the statement slowly. Look for important verbs:

| Verb | Meaning |
| --- | --- |
| count | return a number of items |
| find | return an element, index, or result |
| check / determine | return true/false or valid/invalid |
| print | display output |
| sort | arrange in order |
| maximum / largest | find best according to rule |
| minimum / smallest | find worst/smallest according to rule |
| existence | does something exist? |
| all | every item must satisfy condition |
| any | at least one item must satisfy condition |

These words change the solution.

Example:

Count how many numbers are even.

vs.

Check whether all numbers are even.

These are different.

The first returns a count.

The second returns true/false.

## Step 2: Identify the Exact Task

Ask:

In one sentence, what is the problem asking?

Example problem:

Given an array of integers, determine whether there exist two distinct elements whose sum is equal to a target value.

One-sentence meaning:

Check if any pair of different array elements adds up to target.

Now you know the core task:

- pair checking

- sum condition

- existence result

This prevents you from solving the wrong problem.

## Step 3: Identify Input and Output

Always write:

- Input:

- - what data is given?

- - what types?

- - how many values?

- Output:

- - what must be printed/returned?

- - exact format?

Example:

- Input:

- n

- n integers

- target

- Output:

- YES if pair exists, otherwise NO

This seems simple, but many beginners skip it and later confuse themselves.

## Step 4: Read Constraints

Constraints are extremely important.

They tell you:

- how large the input can be

- what value ranges exist

- what memory/time is realistic

- whether brute force will fail

Common constraint examples:

- 1 ≤ n ≤ 10^5

- 0 ≤ arr[i] ≤ 100

- -10^9 ≤ arr[i] ≤ 10^9

Let us decode them.

### Constraint 1: Size of Input

If:

`n ≤ 1000`

then an `O(n²)` solution may be acceptable.

Why?

`1000² = 1,000,000`

About one million operations, often fine for beginner problems.

If:

`n ≤ 10^5`

then:

`(10^5)² = 10^10`

Ten billion operations is usually too slow.

So you need something closer to:

`O(n)`

or:

`O(n log n)`

You do not need to master `O(n log n)` yet, but understand:

Large `n` usually means avoid nested loops over the full input.

### Constraint 2: Value Range

If values are small, for example:

`0 ≤ arr[i] ≤ 100`

then you can use a frequency array of size 101.

This is often a hint:

Counting or frequency-based solution may be possible.

If values are huge:

`-10^9 ≤ arr[i] ≤ 10^9`

then you cannot create an array of size `10^9`.

You may need sorting, two pointers, or later hash maps.

### Constraint 3: Distinctness

If problem says:

distinct elements

it means indexes must be different.

Example:

- arr = [5]

- target = 10

You cannot use the same `5` twice.

So answer should be false.

### Constraint 4: Empty or Single Element

If constraints say:

`1 ≤ n`

then array is never empty.

If they say:

`0 ≤ n`

then you must handle empty input.

Always check.

## Beginner Constraint Cheat Sheet

For this course, use this rough guide:

| Constraint on n | Likely acceptable work |
| --- | --- |
| n ≤ 10 | brute force often fine |
| n ≤ 100 | O(n²) usually fine |
| n ≤ 1000 | O(n²) may be okay |
| n ≤ 10^5 | avoid O(n²); aim for O(n) or O(n log n) |
| n ≤ 10^6 | usually need O(n) |

This is not exact, but it trains your instinct.

Also remember:

Constraints are hints.

They tell you what kind of solution the problem expects.

## Step 5: Solve Small Examples Manually

Before coding, take tiny inputs and solve by hand.

Example:

- arr = [2, 7, 11, 15]

- target = 9

Ask manually:

`2 + 7 = 9 → yes`

So output:

`YES`

Another:

- arr = [1, 2, 4]

- target = 8

Manual pairs:

- 1+2=3

- 1+4=5

- 2+4=6

No pair gives 8.

**Output:**

`NO`

Doing this by hand helps you understand the real logic.

## Step 6: Design a Brute-Force Approach

Brute force means:

Use the simplest direct method that is correct, even if slow.

Never be ashamed of brute force.

It is often the first correct solution.

For pair sum problem:

- Check every pair (i, j) where i < j.

- If arr[i] + arr[j] == target, return true.

- If no pair works, return false.

This is easy to understand.

It may be slow, but it is correct.

## Step 7: Dry Run the Brute-Force Approach

Use trace tables.

Example:

- arr = [1, 4, 2]

- target = 6

Pairs:

| i | j | arr[i] | arr[j] | sum | condition |
| --- | --- | --- | --- | --- | --- |
| 0 | 1 | 1 | 4 | 5 | false |
| 0 | 2 | 1 | 2 | 3 | false |
| 1 | 2 | 4 | 2 | 6 | true |

Return true.

Dry running reveals whether your loop boundaries are correct.

## Step 8: Identify Repeated or Unnecessary Work

After brute force, ask:

What work am I repeating?

For pair sum brute force:

- for i from 0 to n-1

- for j from i+1 to n-1

This checks all pairs.

Total pairs:

`about n²/2`

If `n` is large, this is too slow.

Now ask:

Can I avoid checking all pairs?

Possible improvements:

- If array is sorted, use two pointers.

- If values are small, use frequency counts.

- Later, use hash map to remember needed complements.

This is optimization thinking.

## Step 9: Improve Using Common Beginner DSA Patterns

You do not need to know all patterns yet, but you should recognize these beginner-friendly ones.

### Pattern 1: Running Best

Use when problem asks for:

- maximum

- minimum

- largest

- smallest

- best student

- longest word

Idea:

- Assume first item is best.

- Loop through remaining items.

- Update best if current is better.

Complexity:

`O(n)`

Example:

```cpp
int maxElement = arr[0];

for (int i = 1; i < n; i++) {
    if (arr[i] > maxElement) {
        maxElement = arr[i];
    }
}

```

### Pattern 2: Counting / Frequency

Use when problem asks:

- how many times

- count occurrences

- duplicates

- missing value

- characters in string

- digits in number

If values are small and bounded:

`0 ≤ x ≤ 100`

use frequency array:

```cpp
vector<int> freq(101, 0);

for (int x : nums) {
    freq[x]++;
}

```

Then:

`freq[value] = count of value`

Complexity:

`O(n + range)`

If range is constant or small, this is effectively linear.

### Pattern 3: Sorting First

Use when:

- order matters

- you need adjacent comparisons

- you want to find duplicates

- you want to use two pointers

- problem mentions “nearest”, “smallest difference”, “pairs after sorting”

Example: check duplicates.

Brute force:

- compare every pair

- O(n²)

Better:

- sort array

- then check adjacent elements

- O(n log n)

Code idea:

```cpp
sort(nums.begin(), nums.end());

for (int i = 1; i < n; i++) {
    if (nums[i] == nums[i - 1]) {
        return true;
    }
}

```

### Pattern 4: Two Pointers

Use when:

- array is sorted

- you need pair with target sum

- you need to check palindrome

- you need to reverse array

- you need to compare from both ends

Basic idea for sorted pair sum:

- left = 0

- right = n - 1

- while left < right:

- sum = arr[left] + arr[right]

- if sum == target:

- found

- else if sum < target:

- left++

- else:

- right--

Why does this work?

Because array is sorted.

If sum is too small, increasing `left` makes sum larger.

If sum is too large, decreasing `right` makes sum smaller.

Complexity:

`O(n)`

after sorting.

### Pattern 5: Prefix Idea (Conceptual)

Use when problem involves:

- sum of subarray

- range queries

- cumulative totals

You do not need full implementation yet, but understand the idea:

Instead of recalculating sum from scratch every time, store cumulative sums.

Example:

- arr = [2, 4, 6]

- prefix = [2, 6, 12]

Then sum from index 1 to 2 can be obtained using prefix values.

This pattern becomes important in DSA.

For now, just recognize:

If you repeatedly calculate sums over ranges, there may be a cumulative-storage trick.

### Pattern 6: State Tracking

Use when processing strings or sequences:

- count words

- detect transitions

- check alternating pattern

- track inside/outside a region

Example:

- inWord = false

- for each character:

- if character is not space:

- if not inWord:

- new word starts

- inWord = true

- else:

- inWord = false

This is extremely common.

## Step 10: Choose Data Representation

Ask:

What is the natural way to store this data?

| Problem Data | Good Representation |
| --- | --- |
| single number | int |
| decimal | double |
| text | string |
| list of numbers | vector<int> |
| list of words | vector<string> |
| coordinate | pair<int,int> or struct Point |
| student record | struct Student |
| frequency of small integers | vector<int> freq |
| matrix/grid | vector<vector<int>> later |

Choosing representation correctly simplifies logic.

Example:

If you need to sort students by marks and name, do not use separate arrays:

- vector<string> names;

- vector<int> marks;

This is error-prone.

Better:

```cpp
struct Student {
    string name;
    int marks;
};

vector<Student> students;

```

Now each student’s data stays together.

## Step 11: Break into Subproblems and Functions

If a problem has multiple rules, create helper functions.

Example: password validation.

Main problem:

`Check if password is valid.`

Subproblems:

- - length >= 8?

- - has digit?

- - has letter?

Helper functions:

- bool hasDigit(const string& s)

- bool hasLetter(const string& s)

Then main logic becomes clear:

`bool valid = password.size() >= 8 && hasDigit(password) && hasLetter(password);`

This is decomposition.

## Step 12: Handle Edge Cases Before Coding

Always ask:

- What if input is empty?

- What if there is one element?

- What if all elements are same?

- What if values are negative?

- What if target is zero?

- What if string has spaces?

- What if number is zero?

- What if maximum appears multiple times?

Edge cases are where many bugs live.

Example:

Problem:

Find maximum element in array.

Edge case:

`array empty`

If constraints guarantee `n ≥ 1`, okay.

If not, handle:

```cpp
if (nums.empty()) {
    cout << "No maximum" << endl;
    return 0;
}

```

## Step 13: Write Clean C++ Code

Use readable style.

Prefer:

```cpp
int sum = 0;

for (int i = 0; i < n; i++) {
    sum += nums[i];
}

```

over unnecessarily clever code.

Use meaningful names:

```cpp
int maxMarks;
bool isPalindrome;
int wordCount;

```

Avoid:

`int x, y, z, flag, temp2;`

unless they are genuinely temporary.

Clean code reduces bugs.

## Step 14: Test with Normal, Boundary, and Edge Cases

Create a test table.

Example problem:

Check if any pair sums to target.

| Test Type | Input | Expected |
| --- | --- | --- |
| Normal | [2,7,11], target 9 | YES |
| No pair | [1,2,3], target 10 | NO |
| Single element | [5], target 10 | NO |
| Empty | [], target 0 | NO |
| Duplicate needed | [5], target 10 | NO |
| Negative numbers | [-3, 2, 5], target 2 | YES |
| Zero target | [0,1], target 1 | YES |

Testing is not optional.

## Step 15: Compare Approaches and Review

After solving, ask:

- Was my solution correct?

- Was it clear?

- Could it be faster?

- Could it use less memory?

- Did I handle edge cases?

- Can I simplify the code?

Compare approaches using:

| Criterion | Question |
| --- | --- |
| Correctness | Does it solve all cases? |
| Time | How much work as n grows? |
| Space | How much extra memory? |
| Readability | Can someone understand it? |
| Simplicity | Is it easy to debug? |

A good solution is not always the shortest one.

It is correct, clear, and efficient enough for constraints.

## Important Terminology

### Brute Force

The simplest direct solution, often checking all possibilities.

### Optimization

Reducing unnecessary work while preserving correctness.

### Constraint

A limit given in the problem, such as maximum input size or value range.

### Bottleneck

The part of the solution that causes too much work.

### Pattern

A reusable logical structure that appears in many problems.

Examples:

- running maximum

- frequency counting

- two pointers

- sorting first

- state tracking

### Data Representation

How you store problem data in code.

Examples:

- vector<int>

- string

- struct

- pair

### Edge Case

An unusual or boundary input that may break a naive solution.

### Worst Case

The input situation that makes your program do the most work.

Big-O usually describes worst case.

### Trade-off

When improving one aspect worsens another.

Example:

- frequency array may be faster but uses extra memory

- sorting may reduce time but modifies original order

## Mental Model

Think of problem solving as climbing stairs.

```text
Understand problem
      ↓
Small examples
      ↓
Brute force
      ↓
Dry run
      ↓
Find bottleneck
      ↓
Optimize
      ↓
Edge cases
      ↓
Code
      ↓
Test

```

Do not jump from “understand” directly to “optimize.”

Most beginners fail because they skip steps.

## C++ Syntax for Problem-Solving Templates

This chapter does not introduce much new syntax.

But you should know common input/output templates.

### Read n and vector

```cpp
int n;
cin >> n;

vector<int> nums(n);

for (int i = 0; i < n; i++) {
    cin >> nums[i];
}

```

### Read string line

- string line;

- getline(cin, line);

If previous input used `cin >>`, remember:

`cin.ignore();`

before `getline`.

### Check existence with boolean flag

```cpp
bool found = false;

for (int i = 0; i < n; i++) {
    if (condition) {
        found = true;
        break;
    }
}

if (found) {
    cout << "YES" << endl;
} else {
    cout << "NO" << endl;
}

```

### Count items

```cpp
int count = 0;

for (int i = 0; i < n; i++) {
    if (condition) {
        count++;
    }
}

cout << count << endl;

```

### Running maximum

```cpp
int best = nums[0];

for (int i = 1; i < nums.size(); i++) {
    if (nums[i] > best) {
        best = nums[i];
    }
}

```

### Frequency array for small bounded values

```cpp
vector<int> freq(101, 0);

for (int x : nums) {
    freq[x]++;
}

```

## First Example: Pair Sum Problem

Let us apply the full workflow.

## Problem

Given an array of integers and a target sum, determine whether there exist two distinct elements whose sum equals the target.

Print:

`YES`

if such a pair exists.

Otherwise print:

`NO`

## Understand the Problem

We need to check if any two different positions in the array contain numbers that add to target.

Important:

- distinct elements means different indexes

- not necessarily different values

Example:

- arr = [5, 5]

- target = 10

Answer:

`YES`

because index 0 and index 1 are distinct.

But:

- arr = [5]

- target = 10

Answer:

`NO`

because only one element exists.

## Input

- n

- n integers

- target

## Output

`YES or NO`

## Constraints

Assume:

- 0 ≤ n ≤ 10^5

- -10^9 ≤ arr[i] ≤ 10^9

- -10^9 ≤ target ≤ 10^9

Interpretation:

- n can be large, so avoid O(n²) if possible.

- values can be huge, so simple frequency array over value range is impossible.

- we need a better strategy.

For this chapter, we will compare approaches conceptually and implement a sorting-based two-pointer solution.

## Observation

Brute force:

`Check all pairs`

works but is too slow for large `n`.

If we sort the array, we can use two pointers.

Sorting changes indexes, but the problem only asks existence of values, not original positions. So sorting is safe.

## Approach 1: Brute Force

- For every i from 0 to n-1:

- For every j from i+1 to n-1:

- if arr[i] + arr[j] == target:

- return YES

- return NO

Complexity:

- Time: O(n²)

- Space: O(1)

Good for small `n`, bad for `n = 10^5`.

## Approach 2: Sort + Two Pointers

- Sort array.

- Set left = 0, right = n-1.

- While left < right:

- sum = arr[left] + arr[right]

- if sum == target:

- return YES

- else if sum < target:

- left++

- else:

- right--

- return NO

Complexity:

- Time: O(n log n) due to sorting

- Space: O(1) extra if sorting in place

Much better for large `n`.

## Algorithm for Sort + Two Pointers

- 1. Read n

- 2. Read array nums

- 3. Read target

- 4. If n < 2, print NO and stop

- 5. Sort nums

- 6. left = 0, right = n - 1

- 7. While left < right:

- sum = nums[left] + nums[right]

- if sum == target:

- print YES

- stop

- else if sum < target:

- left++

- else:

- right--

- 8. Print NO

## Pseudocode

- START

- READ n

- CREATE vector nums of size n

- FOR i = 0 TO n - 1 DO

- READ nums[i]

- ENDFOR

- READ target

- IF n < 2 THEN

- PRINT "NO"

- STOP

- ENDIF

- SORT nums

- SET left = 0

- SET right = n - 1

- WHILE left < right DO

- SET sum = nums[left] + nums[right]

- IF sum == target THEN

- PRINT "YES"

- STOP

- ELSE IF sum < target THEN

- left = left + 1

- ELSE

- right = right - 1

- ENDIF

- ENDWHILE

- PRINT "NO"

- END

## Dry Run

Input:

- 5

- 2 7 11 15 1

- 9

Array:

- [2, 7, 11, 15, 1]

- target = 9

Sort:

`[1, 2, 7, 11, 15]`

Two pointers:

| left | right | nums[left] | nums[right] | sum | action |
| --- | --- | --- | --- | --- | --- |
| 0 | 4 | 1 | 15 | 16 | sum > 9, right-- |
| 0 | 3 | 1 | 11 | 12 | sum > 9, right-- |
| 0 | 2 | 1 | 7 | 8 | sum < 9, left++ |
| 1 | 2 | 2 | 7 | 9 | found YES |

**Output:**

`YES`

## C++ Implementation

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    int target;
    cin >> target;

    if (n < 2) {
        cout << "NO" << endl;
        return 0;
    }

    sort(nums.begin(), nums.end());

    int left = 0;
    int right = n - 1;

    while (left < right) {
        int sum = nums[left] + nums[right];

        if (sum == target) {
            cout << "YES" << endl;
            return 0;
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    cout << "NO" << endl;

    return 0;
}

```

## Line-by-Line Explanation

`vector<int> nums(n);`

Creates vector of size `n`.

```cpp
if (n < 2) {
    cout << "NO" << endl;
    return 0;
}

```

Edge case: need at least two elements to form a pair.

`sort(nums.begin(), nums.end());`

Sorts array ascending.

This enables two-pointer logic.

- int left = 0;

- int right = n - 1;

Start pointers at both ends.

`while (left < right) {`

Ensure two distinct indexes.

If `left == right`, only one element remains, stop.

`int sum = nums[left] + nums[right];`

Check current pair.

```cpp
if (sum == target) {
    cout << "YES" << endl;
    return 0;
}

```

Found valid pair.

```cpp
else if (sum < target) {
    left++;
}

```

Need larger sum, so move left pointer rightward.

```cpp
else {
    right--;
}

```

Need smaller sum, so move right pointer leftward.

## Test Cases

| Input | Expected |
| --- | --- |
| 5 / 2 7 11 15 1 / 9 | YES |
| 3 / 1 2 3 / 10 | NO |
| 1 / 5 / 10 | NO |
| 0 / 10 | NO |
| 2 / 5 5 / 10 | YES |
| 3 / -3 2 5 / 2 | YES |

## Common Mistakes in This Example

### Mistake 1: Using left <= right

Wrong:

`while (left <= right)`

This may compare an element with itself.

Correct:

`while (left < right)`

### Mistake 2: Forgetting to sort

Two-pointer logic depends on sorted order.

If array is unsorted, moving pointers based on sum is invalid.

### Mistake 3: Not handling n < 2

If `n = 1`, `right = 0`, loop may not run, but explicit edge case makes logic clear.

If `n = 0`, `right = -1`, and vector access could be problematic if not guarded.

### Mistake 4: Assuming distinct values

Problem says distinct elements, meaning distinct indexes.

So `[5, 5]` with target 10 is valid.

## Complexity

Brute force:

- Time: O(n²)

- Space: O(1)

Sort + two pointers:

- Time: O(n log n)

- Space: O(1) extra

For large `n`, second approach is much better.

Later, you will learn hash map technique that can solve this in average `O(n)`.

But for now, sorting-based improvement is enough.

## More Examples

Now we apply the strategy to different problem types.

## Example 2: Check Duplicate in Array

### Problem

Given an array of integers, check whether any value appears at least twice.

Print:

`YES`

if duplicate exists, otherwise:

`NO`

### Constraints

- 1 ≤ n ≤ 10^5

- 0 ≤ arr[i] ≤ 100

Important observation:

Value range is small: `0` to `100`.

So frequency array is excellent.

### Approach 1: Brute Force

Check all pairs:

- for i:

- for j = i+1:

- if arr[i] == arr[j]

- duplicate

Complexity:

`O(n²)`

Too slow for `n = 10^5`.

### Approach 2: Sort + Adjacent Check

- Sort array.

- If any adjacent elements are equal, duplicate exists.

Complexity:

`O(n log n)`

Works.

### Approach 3: Frequency Array

Because values are between 0 and 100:

- Create freq[101] initialized to 0.

- For each x:

- freq[x]++

- if freq[x] > 1:

- duplicate

Complexity:

- Time: O(n)

- Space: O(101) = O(1)

Best here because constraints give small value range.

### C++ Code Using Frequency Array

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    vector<int> freq(101, 0);

    for (int i = 0; i < n; i++) {
        int x = nums[i];

        freq[x]++;

        if (freq[x] > 1) {
            cout << "YES" << endl;
            return 0;
        }
    }

    cout << "NO" << endl;

    return 0;
}

```

### Why Constraints Matter

If constraints were:

`-10^9 ≤ arr[i] ≤ 10^9`

then frequency array of size 101 would be impossible.

Then sorting would be a better beginner approach.

This is the key lesson:

Constraints guide solution choice.

## Example 3: Longest Palindromic Word

### Problem

Given `n` words, print the longest word that is a palindrome.

If no palindrome exists, print:

`NONE`

If multiple longest palindromes exist, print the first one encountered.

### Input

- n

- word1

- word2

- ...

- wordn

### Output

Longest palindromic word or `NONE`.

### Subproblems

- Check if a word is palindrome.

- Track longest valid word.

### Helper Function

`bool isPalindrome(const string& s)`

Use two pointers.

### Algorithm

- 1. Read n

- 2. best = ""

- 3. For each word:

- if word is palindrome:

- if best is empty or word.size() > best.size():

- best = word

- 4. If best empty, print NONE

- else print best

### C++ Code

```cpp
#include <iostream>
#include <string>
#include <vector>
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

### Edge Cases

| Case | Behavior |
| --- | --- |
| no palindromes | print NONE |
| one palindrome | print it |
| multiple same length | keep first because only > updates |
| empty word? | if input can contain empty strings, need getline, but typical word input excludes spaces |

### Complexity

Let maximum word length be `L`.

For each word:

`palindrome check: O(L)`

Total:

`O(n * L)`

Space:

`O(1) extra`

This is acceptable if total input size is reasonable.

## Example 4: Count Valid Numbers in a String List

### Problem

You are given `n` strings.

Count how many strings represent valid non-negative integers.

A valid integer string:

- contains only digits

- is not empty

Example:

- Input:

- 5

- 123

- 0012

- abc

- 12a3

- 999

- Output:

- 4

Explanation:

- 123 valid

- 0012 valid (leading zeros allowed unless problem forbids)

- abc invalid

- 12a3 invalid

- 999 valid

### Subproblem

Check if string contains only digits.

Helper:

`bool isNonNegativeInteger(const string& s)`

### Code

```cpp
#include <iostream>
#include <string>
using namespace std;

bool isNonNegativeInteger(const string& s) {
    if (s.empty()) {
        return false;
    }

    for (int i = 0; i < s.size(); i++) {
        if (s[i] < '0' || s[i] > '9') {
            return false;
        }
    }

    return true;
}

int main() {
    int n;
    cin >> n;

    int count = 0;

    for (int i = 0; i < n; i++) {
        string s;
        cin >> s;

        if (isNonNegativeInteger(s)) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

### Lesson

Some problems are not about fancy algorithms.

They are about careful validation and decomposition.

## Common Beginner Mistakes in Problem Solving

### Mistake 1: Starting to Code Immediately

This is the biggest mistake.

You must first understand:

- input

- output

- constraints

- edge cases

Coding too early creates confused logic.

### Mistake 2: Ignoring Constraints

Beginners often write `O(n²)` even when `n = 10^5`.

Always ask:

Will this pass for maximum input?

### Mistake 3: Trying to Find Perfect Solution Instantly

Do not aim for optimal first.

Aim for correct first.

Workflow:

```text
correct brute force
↓
identify bottleneck
↓
optimize

```

### Mistake 4: Memorizing Patterns Without Understanding

Patterns are useful, but not magic.

Ask why a pattern fits.

Example:

Two pointers works for pair sum after sorting because sorted order gives predictable movement.

If you memorize code without understanding, you cannot adapt.

### Mistake 5: Not Testing Small Examples

Always test:

- n = 0

- n = 1

- n = 2

- normal case

- edge case

Many bugs appear only in small cases.

### Mistake 6: Confusing Existence with Counting

Existence:

`Is there at least one?`

Counting:

`How many?`

These are different.

Existence can often stop early with `break` or `return`.

Counting must usually inspect all items.

### Mistake 7: Confusing “any” with “all”

Any:

`at least one satisfies`

All:

`every element satisfies`

Examples:

- Check if any number is negative.

- Check if all numbers are positive.

Different logic.

### Mistake 8: Modifying Data When Original Order Matters

Sorting can simplify problems, but if output requires original indexes, sorting may destroy needed information.

Example:

Find indexes of pair that sums to target.

If you sort values only, you lose original indexes.

Then you need pairs:

- vector<pair<int, int>> indexed;

- // {value, originalIndex}

This is data representation thinking.

### Mistake 9: Forgetting Extra Space Complexity

Frequency array may use extra memory.

If value range is huge, frequency array is not viable.

Always ask:

`Time improved, but at what space cost?`

### Mistake 10: Not Reviewing After Submission/Solution

After solving, ask:

- Can I explain this clearly?

- Can I simplify?

- Did I handle edge cases?

- Is there unnecessary work?

Review builds stronger intuition.

## Edge Cases to Always Consider

Use this checklist.

### Numeric Problems

- zero

- negative numbers

- very large numbers

- overflow possibility

- single element

- empty input

### Array/Vector Problems

- empty vector

- one element

- two elements

- all same elements

- duplicates

- sorted input

- reverse sorted input

### String Problems

- empty string

- one character

- all spaces

- leading/trailing spaces

- uppercase/lowercase

- punctuation

- digits mixed with letters

### Search/Existence Problems

- target absent

- target present once

- target present multiple times

- first occurrence vs any occurrence

- distinct indexes vs distinct values

### Optimization Problems

- multiple best answers

- tie-breaking rule

- no valid answer

- all invalid answers

## Guided Practice

Let us solve a problem together using the full strategy.

## Problem

Given an array of integers, count how many numbers appear exactly once.

Example:

- Input:

- 7

- 3 5 3 8 5 5 9

- Output:

- 2

Explanation:

```text
3 appears 2 times
5 appears 3 times
8 appears 1 time
9 appears 1 time

Numbers appearing exactly once: 8 and 9 → count 2

```

## Step 1: Understand

We need frequency of each number, then count frequencies equal to 1.

## Step 2: Input/Output

Input:

- n

- n integers

**Output:**

`count of values with frequency exactly 1`

## Step 3: Constraints

Assume:

- 1 ≤ n ≤ 10^5

- 0 ≤ arr[i] ≤ 1000

Value range is small enough for frequency array.

## Step 4: Brute Force

For each element, count how many times it appears by scanning whole array.

- for each i:

- frequency = 0

- for each j:

- if arr[i] == arr[j]:

- frequency++

- if frequency == 1 and not already counted?

This becomes messy because duplicates cause repeated counting.

Complexity:

`O(n²)`

Not ideal.

## Step 5: Better Approach

Use frequency array:

`freq[x] = count of x`

Then loop through possible values and count those with freq == 1.

## Algorithm

- 1. Read n

- 2. Create freq vector size 1001 initialized to 0

- 3. For each number x:

- freq[x]++

- 4. count = 0

- 5. For each value v from 0 to 1000:

- if freq[v] == 1:

- count++

- 6. Print count

## C++ Code

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> freq(1001, 0);

    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        freq[x]++;
    }

    int count = 0;

    for (int v = 0; v <= 1000; v++) {
        if (freq[v] == 1) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

## Complexity

- Time: O(n + 1001) ≈ O(n)

- Space: O(1001) ≈ O(1)

Good.

## Reflection

If constraints had been:

`-10^9 ≤ arr[i] ≤ 10^9`

frequency array would not work.

Then we might sort and count adjacent groups:

- sort

- scan groups

- count groups of size 1

This would be:

`O(n log n)`

Same problem, different constraints, different best approach.

This is the essence of DSA strategy.

## Independent Practice

Try these yourself using the workflow.

Do not jump to code.

First write:

- input/output

- constraints interpretation

- brute force

- improved approach

- edge cases

### Practice 1: Check If Array Is Strictly Increasing

Problem:

Given an array, check whether it is strictly increasing.

Strictly increasing means:

`arr[0] < arr[1] < arr[2] < ...`

Print:

`YES`

or:

`NO`

Example:

- Input:

- 5

- 1 2 3 4 5

- Output:

- YES

- Input:

- 4

- 1 2 2 3

- Output:

- NO

Because 2 is not strictly less than 2.

```cpp
Hint 1 Compare each element with the next element. Hint 2 Loop index should go to n - 2 because you access i + 1. Hint 3 Edge cases: n = 0 or n = 1. Usually an array with 0 or 1 element is considered strictly increasing. Solution #include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    bool increasing = true;

    for (int i = 0; i + 1 < n; i++) {
        if (nums[i] >= nums[i + 1]) {
            increasing = false;
            break;
        }
    }

    if (increasing) {
        cout << "YES" << endl;
    } else {
        cout << "NO" << endl;
    }

    return 0;
}

```

### Practice 2: Count Anagram Pairs? Too Advanced? Let's choose simpler.

### Practice 2: Find Missing Number from 1 to n

Problem:

Given an array containing `n - 1` distinct numbers from `1` to `n`, find the missing number.

Example:

- Input:

- 5

- 1 3 5 4

- Output:

- 2

Here full range is 1 to 5, missing is 2.

Constraints:

- 2 ≤ n ≤ 10^5

- array contains n-1 distinct numbers from 1 to n

- Hint 1 Sum of first n natural numbers formula: n * (n + 1) / 2

- Hint 2 Calculate expected total sum, subtract actual sum. Solution #include <iostream>

- #include <vector>

- using namespace std;

- int main() {

- int n;

- cin >> n;

- vector<int> nums(n - 1);

- long long actualSum = 0;

- for (int i = 0; i < n - 1; i++) {

- cin >> nums[i];

- actualSum += nums[i];

- }

- long long expectedSum = 1LL * n * (n + 1) / 2;

- cout << expectedSum - actualSum << endl;

- return 0;

- }

Important:

Use `long long` to avoid overflow when `n` is large.

This teaches constraint-aware data type choice.

### Practice 3: Count Substrings? Maybe too advanced. Use: Reverse Words in Sentence.

Problem:

Given a sentence, print words in reverse order.

Example:

```cpp
Input:
C++ is fun

Output:
fun is C++
 Hint 1 Extract words into a vector. Hint 2 Print vector from last index to first. Solution #include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    vector<string> words;
    string current = "";

    for (int i = 0; i < line.size(); i++) {
        if (line[i] != ' ') {
            current += line[i];
        } else {
            if (!current.empty()) {
                words.push_back(current);
                current = "";
            }
        }
    }

    if (!current.empty()) {
        words.push_back(current);
    }

    for (int i = words.size() - 1; i >= 0; i--) {
        cout << words[i];

        if (i > 0) {
            cout << " ";
        }
    }

    cout << endl;

    return 0;
}

```

Caution:

If `words.size()` is 0, then `words.size() - 1` with unsigned type can become huge. Since we store in `int`, but `words.size()` returns unsigned. Safer:

- int m = words.size();

- for (int i = m - 1; i >= 0; i--)

If `m = 0`, loop starts at -1 and does not run.

Better corrected print section:

```cpp
int m = words.size();

for (int i = m - 1; i >= 0; i--) {
    cout << words[i];
    if (i > 0) cout << " ";
}

```

This is an excellent edge-case lesson.

## Challenge Problems

These require stronger independent thinking.

### Challenge 1: Merge Two Sorted Arrays

Problem:

Given two sorted arrays, merge them into one sorted array.

Example:

- Input:

- 3

- 1 3 5

- 4

- 2 4 6 8

- Output:

- 1 2 3 4 5 6 8

Constraints:

```cpp
Both arrays are sorted ascending.
Total size can be large.
 Hint 1 Do not concatenate and sort if you can use sorted property. Hint 2 Use two pointers, one for each array. Hint 3 Compare current elements, append smaller one, move that pointer. Solution #include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> a(n);

    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }

    int m;
    cin >> m;

    vector<int> b(m);

    for (int i = 0; i < m; i++) {
        cin >> b[i];
    }

    vector<int> merged;

    int i = 0;
    int j = 0;

    while (i < n && j < m) {
        if (a[i] <= b[j]) {
            merged.push_back(a[i]);
            i++;
        } else {
            merged.push_back(b[j]);
            j++;
        }
    }

    while (i < n) {
        merged.push_back(a[i]);
        i++;
    }

    while (j < m) {
        merged.push_back(b[j]);
        j++;
    }

    for (int x : merged) {
        cout << x << " ";
    }

    cout << endl;

    return 0;
}

```

Complexity:

`O(n + m)`

This is better than concatenating and sorting:

`O((n+m) log(n+m))`

because input arrays are already sorted.

Lesson:

Existing order is information. Use it.

### Challenge 2: Count Pairs with Small Value Range

Problem:

Given an array where:

`0 ≤ arr[i] ≤ 100`

count how many pairs `(i, j)` with `i < j` have sum equal to target.

Example:

- Input:

- 6

- 1 2 2 3 2 1

- 4

- Output:

- 4

Pairs summing to 4:

```text
(1,3) indexes 0 and 3 → 1+3
(3,1) indexes 3 and 5 → 3+1
(2,2) choose pairs among three 2s:
indices 1,2 → 2+2
indices 1,4 → 2+2
indices 2,4 → 2+2
Total 1 + 1 + 3 = 5?

```

Let's recalc array `[1,2,2,3,2,1]`, target 4:

Values:

- 1 at idx 0,5

- 2 at idx 1,2,4

- 3 at idx 3

Pairs: 1+3: idx0-3, idx5-3? idx3<idx5 yes pair (3,5): 3+1 = 4 → 2 pairs 2+2: choose 2 among three 2s = 3 pairs Total 5.

So expected output should be 5.

Correct example:

```cpp
Input:
6
1 2 2 3 2 1
4

Output:
5
 Hint 1 Use frequency array because values are small. Hint 2 If target is even, pairs of target/2 with target/2 contribute: freq[x] choose 2 = freq[x] * (freq[x] - 1) / 2
 Hint 3 For x < target-x, contribution is freq[x] * freq[target-x]. Solution #include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> freq(101, 0);

    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        freq[x]++;
    }

    int target;
    cin >> target;

    long long count = 0;

    for (int x = 0; x <= 100; x++) {
        int y = target - x;

        if (y < 0 || y > 100) {
            continue;
        }

        if (x < y) {
            count += 1LL * freq[x] * freq[y];
        } else if (x == y) {
            count += 1LL * freq[x] * (freq[x] - 1) / 2;
        }
    }

    cout << count << endl;

    return 0;
}

```

This is a very important DSA-style optimization:

Instead of checking all pairs:

`O(n²)`

we count using frequencies:

`O(range²) or O(range)`

Here range is 101, constant, so effectively:

`O(n)`

Lesson:

Small value constraints often enable frequency-based solutions.

### Challenge 3: Validate Bracket Sequence

Problem:

Given a string containing only characters:

`( ) [ ] { }`

check whether brackets are balanced.

Examples:

`Input:`
`([]{})`

`Output:`
`Valid`
 `Input:`
`([)]`

`Output:`
`Invalid`
 `Input:`
`((`

`Output:`
`Invalid`
 Hint 1 This naturally uses a stack, which you will learn in DSA. Hint 2 For now, understand the idea: - opening brackets are pushed - closing brackets must match most recent unmatched opening bracket Conceptual approach

Use a stack:

- for char c:

- if c is opening:

- push c

- else:

- if stack empty:

- invalid

- pop top

- if popped does not match c:

- invalid

- after loop:

- valid only if stack empty

You will implement this properly when you study stacks.

This problem shows why data structures matter:

Some problems become natural once you choose the right structure.

## Debugging Practice

Here, debugging means finding flaws in strategy, not only code.

### Debugging 1: Wrong Constraint Interpretation

Problem:

- n ≤ 10^5

- 0 ≤ arr[i] ≤ 10^9

Student writes:

`vector<int> freq(1000000001, 0);`

What is wrong?

Answer

Trying to allocate a frequency array of size over one billion is impractical and may crash.

Small `n` does not mean small value range.

Use sorting or later hash map instead.

### Debugging 2: Sorting When Original Indexes Needed

Problem:

Find indexes of two numbers that sum to target.

Student sorts array and loses original indexes.

What is wrong?

Answer

If output requires original indexes, sorting values alone destroys needed information.

Store pairs:

- vector<pair<int,int>> v;

- // {value, originalIndex}

Then sort by value while preserving index.

### Debugging 3: Using break When Counting All Occurrences

Problem:

Count how many times target appears.

Student writes:

```cpp
for (int i = 0; i < n; i++) {
    if (nums[i] == target) {
        count++;
        break;
    }
}

```

What is wrong?

Answer

`break` stops after first occurrence.

For counting, must scan entire array.

`break` is useful for existence, not counting all occurrences.

### Debugging 4: Confusing Non-Decreasing with Strictly Increasing

Problem:

Check strictly increasing.

Student writes:

```cpp
if (nums[i] > nums[i + 1]) {
    invalid;
}

```

What is wrong?

Answer

This allows equal adjacent elements.

Example:

`1 2 2 3`

`nums[i] > nums[i+1]` is false for 2 and 2, so student says valid, but strictly increasing requires:

```cpp
if (nums[i] >= nums[i + 1]) {
    invalid;
}

```

### Debugging 5: Overflow in Sum Formula

Problem:

Find missing number from 1 to n, `n` up to `10^5` or larger.

Student writes:

`int expected = n * (n + 1) / 2;`

What is wrong?

Answer

`n * (n + 1)` may overflow `int`.

Use `long long`:

`long long expected = 1LL * n * (n + 1) / 2;`

## Predict the Output

These questions test strategy and tracing.

### Question 1

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {4, 1, 3, 2};

    sort(nums.begin(), nums.end());

    int target = 5;
    int left = 0;
    int right = nums.size() - 1;

    while (left < right) {
        int sum = nums[left] + nums[right];

        if (sum == target) {
            cout << "YES";
            return 0;
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    cout << "NO";

    return 0;
}
 Answer
```

Sorted:

`[1,2,3,4]`

left=0,right=3 sum=1+4=5 → YES

**Output:**

`YES`

### Question 2

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> freq(5, 0);
    int nums[6] = {1, 3, 3, 4, 1, 2};

    for (int i = 0; i < 6; i++) {
        freq[nums[i]]++;
    }

    int count = 0;

    for (int i = 0; i < 5; i++) {
        if (freq[i] == 1) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}
 Answer
```

Frequencies:

- freq[0]=0

- freq[1]=2

- freq[2]=1

- freq[3]=2

- freq[4]=1

Values with frequency exactly 1: 2 and 4 → count 2.

**Output:**

`2`

### Question 3

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "aAbB";
    int count = 0;

    for (int i = 0; i < s.size(); i++) {
        if (s[i] >= 'a' && s[i] <= 'z') {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}
 Answer
```

Lowercase letters: a, b → count 2.

**Output:**

`2`

### Question 4

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3, 4};
    int n = nums.size();

    int sum = 0;

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            sum += nums[i] * nums[j];
        }
    }

    cout << sum << endl;

    return 0;
}
 Answer
```

Pairs:

- 1*2=2

- 1*3=3

- 1*4=4

- 2*3=6

- 2*4=8

- 3*4=12

Sum:

`35`

**Output:**

`35`

## Convert Code to Strategy Description

Here is code:

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    sort(nums.begin(), nums.end());

    bool duplicate = false;

    for (int i = 1; i < n; i++) {
        if (nums[i] == nums[i - 1]) {
            duplicate = true;
            break;
        }
    }

    cout << (duplicate ? "YES" : "NO") << endl;

    return 0;
}

```

Describe the strategy in plain English.

Answer

The program checks whether any duplicate exists in an array.

Instead of comparing every pair, it first sorts the array.

After sorting, equal values become adjacent.

Then it scans once and checks adjacent pairs.

If any adjacent pair is equal, duplicate exists.

This improves brute-force `O(n²)` to `O(n log n)` due to sorting plus `O(n)` scan.

## Convert Strategy to Code

Plain English strategy:

- 1. Read n.

- 2. Read n integers into a vector.

- 3. Count frequency of each number assuming numbers are between 0 and 100.

- 4. Print the number that appears most frequently.

- 5. If there is a tie, print the smallest such number.

Convert to C++.

```cpp
Solution #include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> freq(101, 0);

    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        freq[x]++;
    }

    int bestValue = 0;
    int bestCount = freq[0];

    for (int v = 1; v <= 100; v++) {
        if (freq[v] > bestCount) {
            bestCount = freq[v];
            bestValue = v;
        }
    }

    cout << bestValue << endl;

    return 0;
}

```

Tie-breaking by smallest is automatic because we update only on strictly greater count, and scan from small to large.

## Think Before You Code

For each problem below, do not write code immediately.

First answer:

- What is the exact task?

- What are inputs and outputs?

- What constraints matter?

- What is brute force?

- What pattern can improve it?

- What edge cases exist?

### Problem 1: Check If Two Arrays Have Any Common Element

Input:

- n

- n integers

- m

- m integers

**Output:**

`YES if at least one common value exists, otherwise NO`

Think:

- brute force: compare every pair O(n*m)

- better if values small: frequency array

- better general: sort one/both and use two pointers

- later: hash set

### Problem 2: Count Numbers with Unique Digits

Given `n` integers, count how many have no repeated digit.

Think:

- convert number to digits

- track seen digits using frequency array of size 10

- if any digit frequency > 1, invalid

### Problem 3: Find Closest Pair in Sorted Array

Given sorted array, find minimum absolute difference between adjacent elements.

Think:

- if array sorted, closest pair must be adjacent

- scan once

- initialize best difference using first adjacent pair

## Mini Project: Apply Full Strategy to a Multi-Rule Problem

### Problem

You are given `n` participants in a competition.

Each participant has:

- name

- score

You must print:

`Winner: <name>`

Rules:

- Highest score wins.

- If scores tie, younger participant wins.

- If still tie, alphabetically earlier name wins.

Input:

- n

- name score age

- ...

Constraints:

- 1 ≤ n ≤ 10^5

- 0 ≤ score ≤ 100

- 0 ≤ age ≤ 100

- name length ≤ 20

### Step 1: Understand

Need choose best participant according to three criteria:

- higher score better

- lower age better

- lexicographically smaller name better

### Step 2: Data Representation

Use struct:

```cpp
struct Participant {
    string name;
    int score;
    int age;
};

```

Vector:

`vector<Participant> participants(n);`

### Step 3: Pattern

Running best.

Initialize best as first participant.

Loop through rest and update if current is better.

### Step 4: Helper Function

`bool isBetter(const Participant& a, const Participant& b)`

Rules:

- if a.score != b.score:

- return a.score > b.score

- if a.age != b.age:

- return a.age < b.age

- return a.name < b.name

### Step 5: Edge Cases

- n = 1: only participant wins

- n = 0: constraints say not possible, but robust code can handle

- all ties: alphabetically earliest wins

### C++ Code

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Participant {
    string name;
    int score;
    int age;
};

bool isBetter(const Participant& a, const Participant& b) {
    if (a.score != b.score) {
        return a.score > b.score;
    }

    if (a.age != b.age) {
        return a.age < b.age;
    }

    return a.name < b.name;
}

int main() {
    int n;
    cin >> n;

    if (n == 0) {
        cout << "No participants" << endl;
        return 0;
    }

    vector<Participant> participants(n);

    for (int i = 0; i < n; i++) {
        cin >> participants[i].name >> participants[i].score >> participants[i].age;
    }

    Participant best = participants[0];

    for (int i = 1; i < n; i++) {
        if (isBetter(participants[i], best)) {
            best = participants[i];
        }
    }

    cout << "Winner: " << best.name << endl;

    return 0;
}

```

### Complexity

- Time: O(n)

- Space: O(n) for storing participants

Could reduce space to `O(1)` extra by processing one participant at a time and keeping only current best.

That is a good review improvement:

- read first as best

- loop remaining and update

No vector needed.

This shows:

Sometimes you do not need to store all data if only final best is required.

## Self-Check

Answer these mentally.

- What is the first thing you should do when reading a DSA problem?

- Why are constraints important?

- What is brute force?

- Why should you dry run before coding?

- When is frequency array useful?

- When is sorting a useful first step?

- Why do we use two pointers on sorted arrays?

- What is the difference between existence and counting?

- Why should you handle edge cases before coding?

- What does data representation mean?

## Mastery Test

Attempt these without looking back.

### Part 1: Strategy Questions

- You see n ≤ 10^5. What complexity should you usually avoid?

- Values are guaranteed between 0 and 100. What pattern does this hint toward?

- Problem asks whether any pair sums to target in a sorted array. What pattern is natural?

- Problem asks for longest word satisfying multiple rules. What decomposition helps?

- Why should you solve small examples manually?

Answers

- Usually avoid O(n²) unless constants are tiny or problem allows.

- Frequency array/counting.

- Two pointers.

- Helper functions for each rule, plus running best.

- To understand logic and verify approach before coding.

### Part 2: Constraint Analysis

For each constraint set, say whether brute force `O(n²)` is likely acceptable.

- n ≤ 500

- n ≤ 10^5

- n ≤ 2000

- n ≤ 10^6

Answers

- Likely acceptable.

- Likely not acceptable.

- Maybe acceptable depending on time limit, but borderline.

- Not acceptable.

### Part 3: Choose Approach

Problem:

Given an array of integers where `0 ≤ arr[i] ≤ 1000`, count frequency of each value.

Which approach is best?

- Nested loops

- Sort and scan

- Frequency array

- Two pointers

Answer

Frequency array.

Because value range is small and bounded.

### Part 4: Write Pseudocode

Problem:

Given a sentence, count how many words start with uppercase letter.

Write pseudocode only.

- One possible answer START

- READ line

- SET count = 0

- SET inWord = false

- FOR each character c in line DO

- IF c is not space THEN

- IF inWord == false THEN

- IF c is between 'A' and 'Z' THEN

- count = count + 1

- ENDIF

- inWord = true

- ENDIF

- ELSE

- inWord = false

- ENDIF

- ENDFOR

- PRINT count

- END

### Part 5: Find Strategic Bug

Problem:

Find the index of maximum element in array.

Student code:

```cpp
int maxIndex = 0;

for (int i = 0; i < n; i++) {
    if (nums[i] > nums[maxIndex]) {
        maxIndex = i;
    }
}

```

Is there a strategic bug?

Answer

Logic is mostly fine, but if `n == 0`, accessing `nums[maxIndex]` is invalid.

Need handle empty array before loop.

Also if tie-breaking requires first occurrence, current `>` is correct. If tie-breaking requires last occurrence, use `>=`.

So strategy must clarify tie rule.

### Part 6: Implement

Problem:

Given `n` integers, print the second largest distinct value.

If no second largest distinct value exists, print:

`NONE`

Example:

- Input:

- 5

- 5 1 5 3 2

- Output:

- 3

Because largest distinct is 5, second largest distinct is 3.

```cpp
Solution #include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;

    if (n == 0) {
        cout << "NONE" << endl;
        return 0;
    }

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    sort(nums.begin(), nums.end(), greater<int>());

    int largest = nums[0];
    int second = -1;
    bool found = false;

    for (int i = 0; i < n; i++) {
        if (nums[i] != largest) {
            second = nums[i];
            found = true;
            break;
        }
    }

    if (found) {
        cout << second << endl;
    } else {
        cout << "NONE" << endl;
    }

    return 0;
}

```

Alternative without sorting:

track largest and second largest distinct in one pass.

This problem teaches tie/distinct handling.

## DSA Connection

This chapter is the bridge between basic programming and formal DSA.

In DSA, you will repeatedly use this same strategy:

```text
Understand
↓
Constrain
↓
Brute force
↓
Optimize
↓
Edge cases
↓
Implement
↓
Review

```

Future topics will fit into this framework:

- Arrays: traversal, running best, two pointers

- Strings: state tracking, character frequency

- Sorting: enabling efficient comparisons

- Searching: reducing work using order

- Hashing: frequency and existence in average linear time

- Stacks/Queues: stateful processing

- Recursion/Backtracking: exploring choices systematically

- Dynamic Programming: storing subproblem results to avoid repeated work

If your strategy is strong, new DSA topics become easier because you already know how to approach them.

## Learning Objectives (recorded)

- In Chapter 18, you practiced combining multiple programming concepts in mixed problems. Now we move to the final preparation stage before formal DSA:
- How to approach a new DSA-style problem systematically.
- By the end of this chapter, you will understand:
- how to read a problem statement carefully
- how to identify exactly what is being asked
- how to extract inputs, outputs, constraints, and edge cases
- how to use constraints to estimate what kind of solution is acceptable
- how to start with a brute-force solution
- how to improve a solution by observing repeated work
- how to recognize common beginner DSA patterns
- how to choose the right data representation
- how to decompose a problem into smaller functions

## Key Takeaways (recorded)

- This chapter taught you a disciplined strategy for solving DSA-style problems.
- You learned to:
- read problem statements carefully
- identify exact task, input, output, and constraints
- use constraints to estimate acceptable complexity
- solve small examples manually
- begin with brute force
- dry run and verify correctness
- identify bottlenecks
- improve using patterns such as running best, frequency counting, sorting first, two pointers, and state tracking

