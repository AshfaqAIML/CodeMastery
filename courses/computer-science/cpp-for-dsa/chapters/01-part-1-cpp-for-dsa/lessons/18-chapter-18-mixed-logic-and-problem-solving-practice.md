---
lesson_id: CPP-FOR-DSA-CH01-L18
title: "Chapter 18 — Mixed Logic and Problem-Solving Practice"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 50
order: 18
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-18-mixed-logic-and-problem-solving-practice"
---

**Summary.** Real DSA problems rarely use only one concept.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 17, you learned practical C++ tools such as vector, pair, struct, references, const, range-based loops, and basic algorithms like sort and reverse.
- Now we reach a very important stage:
- Combining everything.
- By the end of this chapter, you will practice solving problems that mix:
- conditions
- loops
- functions
- number logic
- arrays and vectors
- strings
- patterns
- problem decomposition

---

# Chapter 18 — Mixed Logic and Problem-Solving Practice

## Why This Matters for DSA

Real DSA problems rarely use only one concept.

For example, a problem may ask you to:

- read a list of strings

- filter some of them based on a condition

- transform characters

- count something

- sort results

- handle empty input

- avoid unnecessary copying

This is exactly what DSA practice looks like.

If you can only solve “pure loop problems” or “pure array problems,” you will struggle when a problem combines:

- arrays + strings

- loops + functions

- number logic + conditions

- patterns + digit extraction

- sorting + custom rules

This chapter builds the mental flexibility required for real algorithm problems.

## Prerequisite

Chapters 1–17:

- Programming mindset

- C++ basics

- Variables and operators

- Conditions

- Loops

- Number logic

- Patterns

- Functions

- Pseudocode

- Dry running

- Debugging

- Arrays

- Strings

- Pointers and references

- Recursion readiness

- Basic complexity thinking

- DSA-relevant C++ tools

You should already be comfortable with:

- writing loops

- using if-else

- creating functions

- using arrays and vectors

- processing strings character by character

- extracting digits from numbers

- basic debugging

- dry running code

This chapter assumes you know the tools. Now you will practice using them together.

## Start With Intuition

Imagine you are preparing a meal.

You do not just “cook.” You combine many small skills:

- wash vegetables

- cut them

- heat oil

- fry spices

- add vegetables

- season

- serve

Each step is simple. The final dish comes from combining steps correctly.

Programming problems are similar.

A mixed problem may look intimidating:

Given a list of words, count how many words start with a vowel, have at least one digit, and are longer than 3 characters.

But if you break it down:

- Read words.

- Check first character.

- Check length.

- Check if any character is a digit.

- Count words satisfying all conditions.

Each part is something you already know.

The skill is combining them without losing track.

## Core Concept

### The Mixed Problem-Solving Workflow

For every mixed problem, use this workflow:

- 1. Understand the exact requirement.

- 2. Identify inputs and outputs.

- 3. Choose data representation.

- 4. Break the problem into subproblems.

- 5. Design helper functions if needed.

- 6. Write pseudocode.

- 7. Dry run with small examples.

- 8. Implement C++ code.

- 9. Test edge cases.

- 10. Debug and improve.

The most important step is:

Do not try to solve the whole problem in one mental jump.

Split it.

### Common Mixed Problem Patterns

Many beginner DSA-style problems use one or more of these patterns.

#### Pattern 1: Filter and Count

Example:

Count how many numbers in an array are prime.

Structure:

- Initialize count = 0

- Loop through elements

- If element satisfies condition

- count++

- Print count

#### Pattern 2: Transform and Aggregate

Example:

Find the sum of reversed digits of all numbers in an array.

Structure:

- Initialize total = 0

- Loop through elements

- Transform element

- Add transformed value to total

- Print total

#### Pattern 3: Search for Best

Example:

Find the student with the highest marks.

Structure:

- Assume first element is best

- Loop through remaining elements

- If current element is better than best

- update best

- Print best

#### Pattern 4: Validate and Reject

Example:

Check whether a password is valid.

Structure:

- Assume valid = true

- Check each rule

- If rule fails

- valid = false

- break

- Print valid

#### Pattern 5: State Tracking

Example:

Count words in a sentence.

Structure:

- Initialize count = 0

- Initialize inWord = false

- Loop through characters

- If character is not space

- If not already inside a word

- count++

- inWord = true

- Else

- inWord = false

- Print count

This pattern is extremely useful in string processing.

## Important Terminology

### Subproblem

A smaller part of the main problem.

Example:

Main problem:

Count valid passwords.

Subproblems:

- check length

- check for digit

- check for letter

### Helper Function

A small function that solves one subproblem.

Example:

`bool hasDigit(string s)`

### Data Representation

How you store the problem data.

Examples:

- single number: int

- list of numbers: vector<int>

- text: string

- list of words: vector<string>

- student record: struct Student

- coordinate: pair<int, int>

### Edge Condition

A condition that appears at boundaries.

Examples:

- empty vector

- one-element vector

- empty string

- string with only spaces

- negative number

- zero

- duplicate maximum values

### Invariant

This is a technical term, but in simple language:

An invariant is something that remains true while your loop runs.

Example:

When finding maximum:

`maxElement is always the largest value seen so far.`

This helps you reason about loops.

You do not need to use the word “invariant” in interviews yet, but the idea is useful.

## Mental Model

Think of a mixed problem as a factory line.

- Input

- |

- v

- Validation Station

- |

- v

- Transformation Station

- |

- v

- Decision Station

- |

- v

- Aggregation Station

- |

- v

- Output

Each station does one job.

Your functions and loops can represent these stations.

For example:

- Read sentence

- |

- v

- Split/track words

- |

- v

- Check word rules

- |

- v

- Count valid words

- |

- v

- Print result

This prevents your mind from becoming tangled.

## C++ Syntax

This chapter does not introduce major new syntax.

But you will often need these headers:

```cpp
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

```

Meaning:

- <iostream>: cin, cout

- <string>: string

- <vector>: vector

- <algorithm>: sort, reverse, min, max, swap

## First Example: Best Student with Tie-Breaking

### Problem

You are given `n` students.

Each student has:

- name

- marks

Find the student with the highest marks.

If multiple students have the same highest marks, choose the one whose name comes first alphabetically.

Example:

- Input:

- 3

- Alice 90

- Bob 95

- Charlie 95

- Output:

- Bob

Why Bob?

Bob and Charlie both have 95 marks.

Alphabetically:

`Bob comes before Charlie`

So Bob is chosen.

### Understand the Problem

We need:

- read number of students

- store each student’s name and marks

- find maximum marks

- if tie, choose lexicographically smaller name

### Input

- n

- name1 marks1

- name2 marks2

- ...

- namen marksn

### Output

Name of the best student.

### Observation

This combines:

- struct

- vector

- loops

- conditions

- string comparison

- function decomposition

### Approach

Use a `struct`:

```cpp
struct Student {
    string name;
    int marks;
};

```

Create a helper function:

`bool isBetter(const Student& a, const Student& b)`

This returns `true` if student `a` should be chosen over student `b`.

Rules:

- if marks are different, higher marks is better

- if marks are same, alphabetically smaller name is better

Then loop through students and keep the best one so far.

### Algorithm

- 1. Read n

- 2. If n == 0, print "No students" and stop

- 3. Create vector of n students

- 4. Read all students

- 5. Set best = first student

- 6. For each remaining student:

- if current student is better than best:

- best = current student

- 7. Print best.name

### Pseudocode

- START

- READ n

- IF n == 0 THEN

- PRINT "No students"

- STOP

- ENDIF

- CREATE vector students of size n

- FOR i = 0 TO n - 1 DO

- READ students[i].name

- READ students[i].marks

- ENDFOR

- SET best = students[0]

- FOR i = 1 TO n - 1 DO

- IF isBetter(students[i], best) THEN

- best = students[i]

- ENDIF

- ENDFOR

- PRINT best.name

- END

### C++ Implementation

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student {
    string name;
    int marks;
};

bool isBetter(const Student& a, const Student& b) {
    if (a.marks != b.marks) {
        return a.marks > b.marks;
    }

    return a.name < b.name;
}

int main() {
    int n;
    cin >> n;

    if (n == 0) {
        cout << "No students" << endl;
        return 0;
    }

    vector<Student> students(n);

    for (int i = 0; i < n; i++) {
        cin >> students[i].name >> students[i].marks;
    }

    Student best = students[0];

    for (int i = 1; i < n; i++) {
        if (isBetter(students[i], best)) {
            best = students[i];
        }
    }

    cout << best.name << endl;

    return 0;
}

```

### Line-by-Line Explanation

```cpp
struct Student {
    string name;
    int marks;
};

```

Groups name and marks into one object.

`bool isBetter(const Student& a, const Student& b) {`

Helper function that compares two students.

It uses `const Student&` to avoid copying and to prevent modification.

```cpp
if (a.marks != b.marks) {
    return a.marks > b.marks;
}

```

If marks differ, the one with higher marks is better.

`return a.name < b.name;`

If marks are equal, alphabetically smaller name is better.

In C++, string comparison with `<` works lexicographically.

Example:

`"Bob" < "Charlie"`

is true.

`vector<Student> students(n);`

Creates a vector that can hold `n` students.

`Student best = students[0];`

Assume the first student is best initially.

`for (int i = 1; i < n; i++) {`

Start from index 1 because index 0 is already the current best.

```cpp
if (isBetter(students[i], best)) {
    best = students[i];
}

```

Update best if current student is better.

### Dry Run

Input:

- 3

- Alice 90

- Bob 95

- Charlie 95

Initial:

- students[0] = Alice 90

- students[1] = Bob 95

- students[2] = Charlie 95

- best = Alice 90

Loop:

| i | Current Student | best Before | isBetter(current, best)? | best After |
| --- | --- | --- | --- | --- |
| 1 | Bob 95 | Alice 90 | 95 > 90 → true | Bob 95 |
| 2 | Charlie 95 | Bob 95 | marks equal, "Charlie" < "Bob"? false | Bob 95 |

**Output:**

`Bob`

### Test Cases

#### Normal Case

- 3

- Alice 90

- Bob 95

- Charlie 95

Expected:

`Bob`

#### Single Student

- 1

- Zara 88

Expected:

`Zara`

#### All Same Marks

- 3

- Charlie 90

- Alice 90

- Bob 90

Expected:

`Alice`

#### Empty Input

`0`

Expected:

`No students`

### Common Mistakes in This Example

- Forgetting tie-breaking by name.

- Using > for name comparison instead of <.

- Not handling n == 0.

- Passing Student by value unnecessarily.

- Starting loop from 0 again and comparing student with itself, which is not wrong but less clean.

## Step-by-Step Execution

Let’s execute the core logic mentally.

Input:

- 3

- Alice 90

- Bob 95

- Charlie 95

Program:

- Reads n = 3.

- Creates vector of size 3.

- Reads:students[0] = {"Alice", 90}

- students[1] = {"Bob", 95}

- students[2] = {"Charlie", 95}

- Sets:best = {"Alice", 90}

- i = 1:isBetter(Bob, Alice)

- marks 95 != 90

- return 95 > 90 = true

- best = Bob

- i = 2:isBetter(Charlie, Bob)

- marks 95 == 95

- return "Charlie" < "Bob" = false

- best remains Bob

- Prints:

`Bob`

## Dry Run

Let’s dry run a smaller version.

Input:

- 2

- Zara 80

- Ali 80

Initial:

`best = Zara 80`

i = 1:

- current = Ali 80

- marks equal

- "Ali" < "Zara"? true

- best = Ali

**Output:**

`Ali`

This confirms tie-breaking works.

## More Examples

Now we move to several mixed problems. Each combines different concepts.

## Example 1: Count Numbers Whose Digit Sum Is Even

### Problem

Given a vector of integers, count how many numbers have an even sum of digits.

Example:

- Input:

- 4

- 12

- 35

- 40

- 123

- Output:

- 2

Explanation:

```text
12 → 1 + 2 = 3 → odd
35 → 3 + 5 = 8 → even
40 → 4 + 0 = 4 → even
123 → 1 + 2 + 3 = 6 → even

```

Wait, that gives 3 even digit sums: 35, 40, 123.

So expected output should be:

`3`

Let’s correct the example:

- Input:

- 4

- 12

- 35

- 40

- 123

- Output:

- 3

### Understand

We need:

- loop through vector

- for each number, compute digit sum

- check if digit sum is even

- count such numbers

### Input

- n

- n integers

### Output

Count of numbers whose digit sum is even.

### Observation

This combines:

- vector traversal

- digit extraction

- modulo condition

- counting

### Helper Function

`int sumDigits(int n)`

Should handle negative numbers by converting to positive.

### Algorithm

- 1. Read n

- 2. Create vector nums(n)

- 3. Read nums

- 4. count = 0

- 5. For each x in nums:

- s = sumDigits(x)

- if s % 2 == 0:

- count++

- 6. Print count

### C++ Code

```cpp
#include <iostream>
#include <vector>
using namespace std;

int sumDigits(int n) {
    if (n < 0) {
        n = -n;
    }

    int sum = 0;

    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }

    return sum;
}

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    int count = 0;

    for (int i = 0; i < n; i++) {
        int digitSum = sumDigits(nums[i]);

        if (digitSum % 2 == 0) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

### Edge Case: Number Is Zero

Current `sumDigits(0)` returns `0` because loop does not run.

That is correct:

`sum of digits of 0 = 0`

And 0 is even.

So zero should be counted.

If input is:

- 1

- 0

**Output:**

`1`

### Dry Run

Input:

- 3

- 12

- 35

- 40

Processing:

| Number | Digit Sum | Even? | Count |
| --- | --- | --- | --- |
| 12 | 3 | no | 0 |
| 35 | 8 | yes | 1 |
| 40 | 4 | yes | 2 |

**Output:**

`2`

## Example 2: Count Words Starting with a Vowel

### Problem

Read one full sentence.

Count how many words start with a vowel.

Consider both uppercase and lowercase vowels.

Example:

- Input:

- Apple is orange

- Output:

- 2

Words:

```text
Apple → starts with A → vowel
is → i → vowel
orange → o → vowel

```

Actually that is 3.

Let’s use:

- Input:

- Apple pie is good

- Output:

- 2

Words:

```text
Apple → vowel
pie → consonant
is → vowel
good → consonant

```

Count = 2.

### Understand

We need:

- read full line

- detect word boundaries

- check first character of each word

- count if vowel

### Input

One string line.

### Output

Integer count.

### Observation

This combines:

- string traversal

- state tracking

- character conditions

- helper function

### Helper Function

`bool isVowel(char c)`

Convert uppercase to lowercase or check both.

### Algorithm

- 1. Read line

- 2. count = 0

- 3. inWord = false

- 4. For each character c in line:

- if c is not space:

- if inWord == false:

- if c is vowel:

- count++

- inWord = true

- else:

- inWord = false

- 5. Print count

### C++ Code

```cpp
#include <iostream>
#include <string>
using namespace std;

bool isVowel(char c) {
    if (c >= 'A' && c <= 'Z') {
        c = c - 'A' + 'a';
    }

    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int main() {
    string line;
    getline(cin, line);

    int count = 0;
    bool inWord = false;

    for (int i = 0; i < line.size(); i++) {
        char c = line[i];

        if (c != ' ') {
            if (!inWord) {
                if (isVowel(c)) {
                    count++;
                }
                inWord = true;
            }
        } else {
            inWord = false;
        }
    }

    cout << count << endl;

    return 0;
}

```

### Dry Run

Input:

`Apple pie is good`

Characters:

`A p p l e   p i e   i s   g o o d`

Trace:

| Character | inWord Before | Action | count | inWord After |
| --- | --- | --- | --- | --- |
| A | false | new word, A is vowel | 1 | true |
| p | true | inside word | 1 | true |
| p | true | inside word | 1 | true |
| l | true | inside word | 1 | true |
| e | true | inside word | 1 | true |
| space | true | word ends | 1 | false |
| p | false | new word, p not vowel | 1 | true |
| i | true | inside word | 1 | true |
| e | true | inside word | 1 | true |
| space | true | word ends | 1 | false |
| i | false | new word, i vowel | 2 | true |
| s | true | inside word | 2 | true |
| space | true | word ends | 2 | false |
| g | false | new word, g not vowel | 2 | true |
| o | true | inside word | 2 | true |
| o | true | inside word | 2 | true |
| d | true | inside word | 2 | true |

**Output:**

`2`

### Edge Cases

#### Empty Line

Loop does not run.

**Output:**

`0`

Correct.

#### Only Spaces

Every character is space.

`inWord` remains false.

**Output:**

`0`

Correct.

#### Multiple Spaces Between Words

`Apple    pie`

State tracking handles this correctly because `inWord` resets on every space and only becomes true when a non-space character appears.

## Example 3: Password Validator

### Problem

Validate a password with these rules:

- Length must be at least 8.

- Must contain at least one digit.

- Must contain at least one letter.

Print:

`Valid`

or:

`Invalid`

Example:

- Input:

- abc12345

- Output:

- Valid

- Input:

- abcdefg

- Output:

- Invalid

Because no digit.

### Understand

This is a validation problem.

We need multiple checks.

### Input

One string password.

### Output

Valid or Invalid.

### Observation

Use helper functions:

- bool hasDigit(const string& s)

- bool hasLetter(const string& s)

Then combine with length check.

### Algorithm

- 1. Read password

- 2. valid = true

- 3. If password length < 8:

- valid = false

- 4. If no digit:

- valid = false

- 5. If no letter:

- valid = false

- 6. Print Valid or Invalid

### C++ Code

```cpp
#include <iostream>
#include <string>
using namespace std;

bool hasDigit(const string& s) {
    for (int i = 0; i < s.size(); i++) {
        if (s[i] >= '0' && s[i] <= '9') {
            return true;
        }
    }

    return false;
}

bool hasLetter(const string& s) {
    for (int i = 0; i < s.size(); i++) {
        char c = s[i];

        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            return true;
        }
    }

    return false;
}

int main() {
    string password;
    cin >> password;

    bool valid = true;

    if (password.size() < 8) {
        valid = false;
    }

    if (!hasDigit(password)) {
        valid = false;
    }

    if (!hasLetter(password)) {
        valid = false;
    }

    if (valid) {
        cout << "Valid" << endl;
    } else {
        cout << "Invalid" << endl;
    }

    return 0;
}

```

### Dry Run

Input:

`abc12345`

Checks:

```text
size = 8 → ok
hasDigit → true
hasLetter → true
valid = true

```

**Output:**

`Valid`

Input:

`12345678`

Checks:

```text
size = 8 → ok
hasDigit → true
hasLetter → false
valid = false

```

**Output:**

`Invalid`

### Common Mistake

Using `cin >> password` is okay if password has no spaces.

If password may contain spaces, use:

`getline(cin, password);`

But for typical password problems, spaces are not allowed.

## Example 4: Pattern Based on Digit Sum

### Problem

For a given `n`, print `n` rows.

In row `i`, print the number `i` repeated `sumDigits(i)` times.

Example:

- Input:

- 5

- Output:

- 1

- 22

- 333

- 4

- 55555

Explanation:

```text
row 1: sumDigits(1) = 1 → print 1 once
row 2: sumDigits(2) = 2 → print 2 twice
row 3: sumDigits(3) = 3 → print 3 three times
row 4: sumDigits(4) = 4 → print 4 four times? Wait expected shows 4 once.

```

Let’s correct.

If row `i` prints `i` repeated `sumDigits(i)` times, then:

- row 4: sumDigits(4)=4 → 4444

- row 5: sumDigits(5)=5 → 55555

So output:

- 1

- 22

- 333

- 4444

- 55555

That is simple.

Let’s make it slightly more mixed:

In row `i`, print `*` repeated `sumDigits(i)` times.

Example:

- Input:

- 12

- Output:

- *

- **

- ***

- ****

- *****

- ******

- *******

- ********

- *********

- *

- **

- ***

Explanation:

```text
row 10: sumDigits(10) = 1 → *
row 11: sumDigits(11) = 2 → **
row 12: sumDigits(12) = 3 → ***

```

This combines patterns and digit sums.

### C++ Code

```cpp
#include <iostream>
using namespace std;

int sumDigits(int n) {
    int sum = 0;

    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }

    return sum;
}

int main() {
    int n;
    cin >> n;

    for (int i = 1; i <= n; i++) {
        int count = sumDigits(i);

        for (int j = 1; j <= count; j++) {
            cout << "*";
        }

        cout << endl;
    }

    return 0;
}

```

### Dry Run for n = 12

Rows:

| i | sumDigits(i) | Output |
| --- | --- | --- |
| 1 | 1 | * |
| 2 | 2 | ** |
| 3 | 3 | *** |
| 4 | 4 | **** |
| 5 | 5 | ***** |
| 6 | 6 | ****** |
| 7 | 7 | ******* |
| 8 | 8 | ******** |
| 9 | 9 | ********* |
| 10 | 1 | * |
| 11 | 2 | ** |
| 12 | 3 | *** |

This demonstrates how number logic can control pattern output.

## Common Beginner Mistakes in Mixed Problems

### Mistake 1: Trying to Solve Everything in main()

Bad:

```cpp
int main() {
    // read
    // validate
    // transform
    // count
    // sort
    // print
}

```

This becomes hard to debug.

Better:

```cpp
bool hasDigit(...)
int sumDigits(...)
bool isBetter(...)
int main() {
    // coordinate small functions
}

```

### Mistake 2: Forgetting Empty Input

Many mixed problems fail when input size is 0.

Example:

- vector<int> nums(n);

- int maxElement = nums[0];

If `n = 0`, this is invalid.

Always check:

```cpp
if (n == 0) {
    cout << "No data" << endl;
    return 0;
}

```

### Mistake 3: Mixing cin >> and getline() Incorrectly

Example:

```cpp
int n;
cin >> n;

string line;
getline(cin, line);

```

The first `getline()` may read an empty leftover newline.

Fix:

`cin.ignore();`

after reading `n`:

```cpp
int n;
cin >> n;
cin.ignore();

string line;
getline(cin, line);

```

### Mistake 4: Modifying a Copy in Range-Based Loop

Wrong if goal is to modify:

```cpp
for (int x : nums) {
    x++;
}

```

Correct:

```cpp
for (int& x : nums) {
    x++;
}

```

### Mistake 5: Passing Large Vectors by Value

Slow:

`void process(vector<int> nums)`

Better:

`void process(const vector<int>& nums)`

or if modifying:

`void process(vector<int>& nums)`

### Mistake 6: Not Resetting State Flags

In word counting, forgetting:

`inWord = false;`

when seeing a space causes wrong word counts.

State tracking requires careful resets.

### Mistake 7: Confusing Digit Extraction with String Processing

For numbers, use:

- n % 10

- n / 10

For strings, use:

`s[i]`

Do not mix them accidentally.

Example:

- int x = 123;

- cout << x[0]; // wrong

### Mistake 8: Forgetting Case Sensitivity

These are different:

- 'A'

- 'a'

If problem says vowels, decide whether uppercase counts.

Usually yes.

Use a helper:

`bool isVowel(char c)`

that handles both cases.

### Mistake 9: Using Wrong Loop Boundary for Strings

Wrong:

`for (int i = 0; i <= s.size(); i++)`

Correct:

`for (int i = 0; i < s.size(); i++)`

### Mistake 10: Not Dry Running Combined Logic

When multiple concepts interact, dry running becomes more important, not less.

Trace:

- variable values

- flags

- loop index

- function return values

- output

## Edge Cases

Always ask these questions in mixed problems.

### Edge Case 1: Empty Vector

`vector<int> nums;`

Operations like maximum, minimum, average, or first element are invalid unless handled.

### Edge Case 2: Single Element

`vector<int> nums = {5};`

Many algorithms assume at least two elements.

Check:

- second largest?

- pair existence?

- sorting?

- reversal?

### Edge Case 3: Empty String

`string s = "";`

Valid:

`s.size() == 0`

Invalid:

`s[0]`

### Edge Case 4: String With Only Spaces

`"     "`

Word count should be 0.

Vowel-starting word count should be 0.

### Edge Case 5: Negative Numbers

Digit extraction loops often assume positive numbers.

Fix:

```cpp
if (n < 0) {
    n = -n;
}

```

or handle according to problem statement.

### Edge Case 6: Zero

Zero often needs special treatment.

Examples:

- sumDigits(0) = 0

- countDigits(0) = 1

- isPrime(0) = false

### Edge Case 7: Duplicates

If finding maximum with tie-breaking, duplicates matter.

If counting frequency, duplicates matter.

If finding second largest, duplicates may matter.

### Edge Case 8: Very Large Input

If `n` is large, avoid unnecessary nested loops.

Ask:

`Is my solution O(n), O(n²), or worse?`

For beginner mixed problems, often a linear solution is expected.

## Guided Practice

### Problem

Given a vector of integers, count how many numbers satisfy both conditions:

- The number is positive.

- The sum of its digits is even.

Example:

- Input:

- 5

- 12

- -35

- 40

- 123

- -2

- Output:

- 2

Explanation:

```text
12 → positive, digit sum 3 odd → no
-35 → not positive → no
40 → positive, digit sum 4 even → yes
123 → positive, digit sum 6 even → yes
-2 → not positive → no

```

Count = 2.

### Step 1: Identify Subproblems

We need:

- check positive

- compute digit sum

- check even

- count

### Step 2: Choose Helper Function

`int sumDigits(int n)`

Already used before.

### Step 3: Algorithm

- 1. Read n

- 2. Read vector nums

- 3. count = 0

- 4. For each x:

- if x > 0:

- s = sumDigits(x)

- if s % 2 == 0:

- count++

- 5. Print count

### Step 4: C++ Code

```cpp
#include <iostream>
#include <vector>
using namespace std;

int sumDigits(int n) {
    int sum = 0;

    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }

    return sum;
}

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    int count = 0;

    for (int i = 0; i < n; i++) {
        if (nums[i] > 0) {
            int digitSum = sumDigits(nums[i]);

            if (digitSum % 2 == 0) {
                count++;
            }
        }
    }

    cout << count << endl;

    return 0;
}

```

### Dry Run

Input:

- 5

- 12

- -35

- 40

- 123

- -2

| Number | Positive? | Digit Sum | Even? | Count |
| --- | --- | --- | --- | --- |
| 12 | yes | 3 | no | 0 |
| -35 | no | - | - | 0 |
| 40 | yes | 4 | yes | 1 |
| 123 | yes | 6 | yes | 2 |
| -2 | no | - | - | 2 |

**Output:**

`2`

## Independent Practice

Try these yourself before looking at hints.

Use the mixed problem-solving workflow.

### Practice 1: Count Palindromic Numbers in a Vector

Write a program that reads `n` integers and counts how many of them are palindromic numbers.

Example:

- Input:

- 5

- 121

- 123

- 404

- 10

- 99

- Output:

- 3

Palindromic numbers:

- 121

- 404

- 99

#### Hint 1

Reuse number reversal logic.

#### Hint 2

Be careful not to destroy the original number before comparison.

Store a copy.

#### Hint 3

Algorithm:

- For each number:

- original = number

- reverse = 0

- while number > 0:

- digit = number % 10

- reverse = reverse * 10 + digit

- number = number / 10

- if original == reverse:

- count++

#### Solution

```cpp
#include <iostream>
#include <vector>
using namespace std;

bool isPalindromeNumber(int n) {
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

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    int count = 0;

    for (int i = 0; i < n; i++) {
        if (isPalindromeNumber(nums[i])) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

### Practice 2: Longest Word in a Sentence

Read a full sentence and print the longest word.

If there is a tie, print the first longest word.

Example:

- Input:

- C++ is very fun

- Output:

- very

#### Hint 1

Traverse character by character.

Track:

- current word

- longest word

#### Hint 2

When you see a space, the current word ends.

Compare its length with longest word.

Then reset current word.

#### Hint 3

At the end of the line, remember to process the last word.

#### Solution

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    string currentWord = "";
    string longestWord = "";

    for (int i = 0; i < line.size(); i++) {
        char c = line[i];

        if (c != ' ') {
            currentWord += c;
        } else {
            if (currentWord.size() > longestWord.size()) {
                longestWord = currentWord;
            }

            currentWord = "";
        }
    }

    if (currentWord.size() > longestWord.size()) {
        longestWord = currentWord;
    }

    cout << longestWord << endl;

    return 0;
}

```

### Practice 3: Count Even-Digit Numbers

Read `n` integers.

Count how many numbers contain at least one even digit.

Example:

- Input:

- 4

- 135

- 246

- 789

- 111

- Output:

- 2

Explanation:

```text
135 → no even digit? digits 1,3,5 all odd → no
246 → 2,4,6 even → yes
789 → 8 even → yes
111 → all odd → no

```

#### Hint 1

Write helper:

`bool hasEvenDigit(int n)`

#### Hint 2

Handle zero carefully.

`0` has one digit, and it is even.

#### Solution

```cpp
#include <iostream>
#include <vector>
using namespace std;

bool hasEvenDigit(int n) {
    if (n < 0) {
        n = -n;
    }

    if (n == 0) {
        return true;
    }

    while (n > 0) {
        int digit = n % 10;

        if (digit % 2 == 0) {
            return true;
        }

        n = n / 10;
    }

    return false;
}

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    int count = 0;

    for (int i = 0; i < n; i++) {
        if (hasEvenDigit(nums[i])) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

## Challenge Problems

These are harder. Try on paper first.

### Challenge 1: Valid Word Counter

Read a sentence.

Count words that satisfy all rules:

- Length at least 3.

- Start with a consonant.

- Contain at least one vowel.

Example:

- Input:

- apple banana cat dog elephant

- Output:

- 3

Explanation:

```text
apple → starts with vowel → no
banana → length >=3, starts consonant, has vowel → yes
cat → yes
dog → yes
elephant → starts vowel → no

```

Count = 3.

#### Hint 1

Break into helper functions:

- bool isVowel(char c)

- bool startsWithConsonant(const string& word)

- bool hasVowel(const string& word)

#### Hint 2

Extract words from sentence using state tracking.

You can store words in a vector:

`vector<string> words;`

Then process each word.

#### Hint 3

Algorithm:

- Read line

- Extract words into vector

- For each word:

- if length >= 3

- and starts with consonant

- and has vowel:

- count++

- Print count

#### One Solution

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

bool isVowel(char c) {
    if (c >= 'A' && c <= 'Z') {
        c = c - 'A' + 'a';
    }

    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

bool startsWithConsonant(const string& word) {
    if (word.empty()) {
        return false;
    }

    char first = word[0];

    if (first >= 'A' && first <= 'Z') {
        first = first - 'A' + 'a';
    }

    if (first < 'a' || first > 'z') {
        return false;
    }

    return !isVowel(first);
}

bool hasVowel(const string& word) {
    for (int i = 0; i < word.size(); i++) {
        if (isVowel(word[i])) {
            return true;
        }
    }

    return false;
}

int main() {
    string line;
    getline(cin, line);

    vector<string> words;
    string currentWord = "";

    for (int i = 0; i < line.size(); i++) {
        char c = line[i];

        if (c != ' ') {
            currentWord += c;
        } else {
            if (!currentWord.empty()) {
                words.push_back(currentWord);
                currentWord = "";
            }
        }
    }

    if (!currentWord.empty()) {
        words.push_back(currentWord);
    }

    int count = 0;

    for (int i = 0; i < words.size(); i++) {
        const string& word = words[i];

        if (word.size() >= 3 &&
            startsWithConsonant(word) &&
            hasVowel(word)) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

### Challenge 2: Sort Students by Marks Descending, Name Ascending

Read `n` students.

Sort them by:

- Higher marks first.

- If marks equal, alphabetically earlier name first.

Print sorted names.

Example:

- Input:

- 4

- Alice 90

- Bob 95

- Charlie 95

- Dave 80

- Output:

- Bob

- Charlie

- Alice

- Dave

#### Hint 1

Use `struct Student`.

Use `sort` with a comparator function.

#### Hint 2

Comparator:

```cpp
bool compareStudents(const Student& a, const Student& b) {
    if (a.marks != b.marks) {
        return a.marks > b.marks;
    }

    return a.name < b.name;
}

```

#### Solution

```cpp
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Student {
    string name;
    int marks;
};

bool compareStudents(const Student& a, const Student& b) {
    if (a.marks != b.marks) {
        return a.marks > b.marks;
    }

    return a.name < b.name;
}

int main() {
    int n;
    cin >> n;

    vector<Student> students(n);

    for (int i = 0; i < n; i++) {
        cin >> students[i].name >> students[i].marks;
    }

    sort(students.begin(), students.end(), compareStudents);

    for (const Student& s : students) {
        cout << s.name << endl;
    }

    return 0;
}

```

### Challenge 3: Array Transformation and Counting

Given a vector of integers, transform each number as follows:

- If number is positive, replace it with its digit sum.

- If number is negative, replace it with its absolute value.

- If number is zero, keep it zero.

After transformation, count how many even numbers are in the vector.

Example:

- Input:

- 5

- 123

- -45

- 0

- 7

- 22

- Transformed:

- 6

- 45

- 0

- 7

- 4

- Output:

- 3

Explanation:

```text
123 → digit sum 6
-45 → absolute value 45
0 → 0
7 → 7
22 → digit sum 4

Even transformed numbers: 6, 0, 4 → count 3

```

#### Hint 1

Write a helper:

`int transform(int x)`

#### Hint 2

Use pass-by-reference vector in a function if you want to modify original.

#### Solution

```cpp
#include <iostream>
#include <vector>
using namespace std;

int sumDigits(int n) {
    int sum = 0;

    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }

    return sum;
}

int transform(int x) {
    if (x > 0) {
        return sumDigits(x);
    } else if (x < 0) {
        return -x;
    } else {
        return 0;
    }
}

void transformVector(vector<int>& nums) {
    for (int i = 0; i < nums.size(); i++) {
        nums[i] = transform(nums[i]);
    }
}

int countEven(const vector<int>& nums) {
    int count = 0;

    for (int i = 0; i < nums.size(); i++) {
        if (nums[i] % 2 == 0) {
            count++;
        }
    }

    return count;
}

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    transformVector(nums);

    cout << countEven(nums) << endl;

    return 0;
}

```

## Debugging Practice

Find and fix the bugs.

### Debugging 1: Longest Word Bug

This program tries to find the longest word, but it fails when the last word is the longest.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    string currentWord = "";
    string longestWord = "";

    for (int i = 0; i < line.size(); i++) {
        char c = line[i];

        if (c != ' ') {
            currentWord += c;
        } else {
            if (currentWord.size() > longestWord.size()) {
                longestWord = currentWord;
            }

            currentWord = "";
        }
    }

    cout << longestWord << endl;

    return 0;
}

```

Input:

`I love C++`

Expected:

`love`

Actually works here.

Try:

`I love programming`

Expected:

`programming`

But output may be:

`love`

Why?

Answer

The last word is not followed by a space, so it is never compared.

Fix:

After loop:

```cpp
if (currentWord.size() > longestWord.size()) {
    longestWord = currentWord;
}

```

### Debugging 2: Palindrome Number Bug

```cpp
#include <iostream>
using namespace std;

bool isPalindrome(int n) {
    int reverse = 0;

    while (n > 0) {
        int digit = n % 10;
        reverse = reverse * 10 + digit;
        n = n / 10;
    }

    return n == reverse;
}

int main() {
    cout << isPalindrome(121) << endl;
    return 0;
}

```

Expected:

`1`

Actual:

- 0

- Answer

`n` becomes 0 after loop.

Need original copy:

```cpp
int original = n;
...
return original == reverse;

```

### Debugging 3: Vector Modification Bug

```cpp
#include <iostream>
#include <vector>
using namespace std;

void addTen(vector<int> nums) {
    for (int i = 0; i < nums.size(); i++) {
        nums[i] += 10;
    }
}

int main() {
    vector<int> nums = {1, 2, 3};

    addTen(nums);

    for (int x : nums) {
        cout << x << " ";
    }

    return 0;
}

```

Expected:

`11 12 13`

Actual:

- 1 2 3

- Answer

Pass by value.

Fix:

`void addTen(vector<int>& nums)`

### Debugging 4: Word Extraction Bug

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string line = "hello   world";
    vector<string> words;
    string current = "";

    for (int i = 0; i < line.size(); i++) {
        if (line[i] != ' ') {
            current += line[i];
        } else {
            words.push_back(current);
            current = "";
        }
    }

    words.push_back(current);

    for (string w : words) {
        cout << "[" << w << "] ";
    }

    return 0;
}

```

Input has multiple spaces.

Expected:

`[hello] [world]`

Actual may include empty words:

- [hello] [] [] [world] []

- Answer

Push only if current is not empty.

Inside space case:

```cpp
if (!current.empty()) {
    words.push_back(current);
    current = "";
}

```

After loop:

```cpp
if (!current.empty()) {
    words.push_back(current);
}

```

### Debugging 5: Password Validator Bug

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string password;
    cin >> password;

    bool hasDigit = false;
    bool hasLetter = false;

    for (int i = 0; i <= password.size(); i++) {
        char c = password[i];

        if (c >= '0' && c <= '9') {
            hasDigit = true;
        }

        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            hasLetter = true;
        }
    }

    if (password.size() >= 8 && hasDigit && hasLetter) {
        cout << "Valid" << endl;
    } else {
        cout << "Invalid" << endl;
    }

    return 0;
}
 Answer
```

Loop condition:

`i <= password.size()`

causes out-of-bounds access.

Fix:

`i < password.size()`

## Predict the Output

Predict without running code.

### Question 1

```cpp
#include <iostream>
#include <vector>
using namespace std;

int sumDigits(int n) {
    int sum = 0;

    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }

    return sum;
}

int main() {
    vector<int> nums = {12, 35, 40};
    int count = 0;

    for (int i = 0; i < nums.size(); i++) {
        if (sumDigits(nums[i]) % 2 == 0) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}
 Answer
```

Digit sums:

```text
12 → 3 odd
35 → 8 even
40 → 4 even

```

Count = 2.

**Output:**

`2`

### Question 2

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "a b aa bbb";
    int count = 0;
    bool inWord = false;

    for (int i = 0; i < s.size(); i++) {
        if (s[i] != ' ') {
            if (!inWord) {
                count++;
                inWord = true;
            }
        } else {
            inWord = false;
        }
    }

    cout << count << endl;

    return 0;
}
 Answer
```

Words:

- a

- b

- aa

- bbb

Count = 4.

**Output:**

`4`

### Question 3

```cpp
#include <iostream>
#include <vector>
using namespace std;

void modify(vector<int>& nums) {
    for (int& x : nums) {
        x = x * 2;
    }
}

int main() {
    vector<int> nums = {1, 2, 3};

    modify(nums);

    for (int x : nums) {
        cout << x << " ";
    }

    return 0;
}
 Answer
```

**Output:**

`2 4 6`

### Question 4

```cpp
#include <iostream>
#include <string>
using namespace std;

bool isVowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int main() {
    string s = "Apple";
    int count = 0;

    for (int i = 0; i < s.size(); i++) {
        if (isVowel(s[i])) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}
 Answer
```

`isVowel` checks only lowercase.

Characters:

`A p p l e`

Only `e` matches.

**Output:**

`1`

### Question 5

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {5, 2, 9, 1};

    sort(nums.begin(), nums.end());
    reverse(nums.begin(), nums.end());

    cout << nums[0] << " " << nums[nums.size() - 1] << endl;

    return 0;
}
 Answer
```

After sort:

`1 2 5 9`

After reverse:

`9 5 2 1`

First = 9, last = 1.

**Output:**

`9 1`

## Convert Code to Logic

Here is code:

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {12, 34, 56};
    int count = 0;

    for (int i = 0; i < nums.size(); i++) {
        int x = nums[i];

        while (x > 0) {
            int digit = x % 10;

            if (digit % 2 == 0) {
                count++;
            }

            x = x / 10;
        }
    }

    cout << count << endl;

    return 0;
}

```

Describe what it does.

Answer

It counts the total number of even digits across all numbers in the vector.

For:

```text
12 → even digits: 2 → 1
34 → even digits: 4 → 1
56 → even digits: 6 → 1

```

Total:

`3`

**Output:**

`3`

## Convert Logic to Code

Plain English logic:

- 1. Read a string.

- 2. Count how many characters are uppercase letters.

- 3. Print the count.

Convert to C++.

```cpp
Solution #include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    int count = 0;

    for (int i = 0; i < s.size(); i++) {
        if (s[i] >= 'A' && s[i] <= 'Z') {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

## Think Before You Code

For each problem below, do not write C++ immediately.

First write:

- Input

- Output

- Subproblems

- Helper functions needed

- Edge cases

- Pseudocode

Then code.

### Problem 1: Count Valid Names

Read `n` names.

Count names that:

- Start with uppercase letter.

- Have length at least 3.

- Contain only letters.

Example:

- Input:

- 4

- Alice

- bob

- Charlie

- A1ice

- Output:

- 2

Valid:

- Alice

- Charlie

### Problem 2: Sum of Even Numbers at Odd Indices

Read `n` integers into a vector.

Print sum of elements that are:

- at odd index

- even number

Example:

- Input:

- 6

- 1 2 3 4 5 6

- Indices:

- 0 1 2 3 4 5

- Odd indices: 1,3,5

- Values: 2,4,6

- All even.

- Output:

- 12

### Problem 3: Reverse Each Word

Read a sentence.

Print each word reversed, preserving word order.

Example:

- Input:

- C++ is fun

- Output:

- ++C si nuf

Hint:

- extract words

- reverse each word manually or using reverse(word.begin(), word.end())

- print with spaces

## Mini Project: Simple Student Report Analyzer

### Goal

Build a program that reads student records and produces a report.

### Requirements

Each student has:

- name

- marks

The program should:

- Read n.

- Read n students.

- Print:

- total students

- average marks

- highest marks

- lowest marks

- number of passed students, pass mark >= 40

- name of topper, tie broken by alphabetically earlier name

Example input:

- 5

- Alice 35

- Bob 80

- Charlie 40

- Dave 90

- Eve 90

Expected output:

- Total students: 5

- Average: 67

- Highest: 90

- Lowest: 35

- Passed: 4

- Topper: Dave

Explanation:

Average:

`(35 + 80 + 40 + 90 + 90) / 5 = 335 / 5 = 67`

Topper:

Dave and Eve both have 90.

Alphabetically:

`Dave comes before Eve`

So Dave.

### Design

Use:

```cpp
struct Student {
    string name;
    int marks;
};

```

Use helper functions:

`bool isBetterStudent(const Student& a, const Student& b)`

for topper selection.

Use one loop to compute:

- sum

- highest

- lowest

- passed count

- best student

This is efficient: `O(n)`.

### Full Code

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student {
    string name;
    int marks;
};

bool isBetterStudent(const Student& a, const Student& b) {
    if (a.marks != b.marks) {
        return a.marks > b.marks;
    }

    return a.name < b.name;
}

int main() {
    int n;
    cin >> n;

    if (n == 0) {
        cout << "No students" << endl;
        return 0;
    }

    vector<Student> students(n);

    for (int i = 0; i < n; i++) {
        cin >> students[i].name >> students[i].marks;
    }

    int sum = 0;
    int highest = students[0].marks;
    int lowest = students[0].marks;
    int passed = 0;
    Student topper = students[0];

    for (int i = 0; i < n; i++) {
        sum += students[i].marks;

        if (students[i].marks > highest) {
            highest = students[i].marks;
        }

        if (students[i].marks < lowest) {
            lowest = students[i].marks;
        }

        if (students[i].marks >= 40) {
            passed++;
        }

        if (isBetterStudent(students[i], topper)) {
            topper = students[i];
        }
    }

    double average = sum / (double)n;

    cout << "Total students: " << n << endl;
    cout << "Average: " << average << endl;
    cout << "Highest: " << highest << endl;
    cout << "Lowest: " << lowest << endl;
    cout << "Passed: " << passed << endl;
    cout << "Topper: " << topper.name << endl;

    return 0;
}

```

### What This Project Combines

This mini project uses:

- struct

- vector

- loops

- conditions

- accumulator

- running maximum

- running minimum

- counting

- tie-breaking

- average with double

- empty input handling

This is exactly the kind of integrated thinking DSA requires.

## Self-Check

Answer these mentally.

- What is the first step when facing a mixed problem?

- Why are helper functions useful?

- When should you use vector instead of fixed array?

- When should you use struct instead of separate variables?

- Why is empty input a common edge case?

- What is the difference between modifying a vector by value and by reference?

- How do you detect the start of a word in a sentence?

- Why is digit extraction different from string indexing?

- What should you do before writing code for a complex problem?

- Why is dry running especially important in mixed problems?

## Mastery Test

Attempt these without looking back.

### Part 1: Conceptual Questions

- Explain problem decomposition in your own words.

- Why should you identify edge cases before coding?

- What is a helper function?

- When would you use a struct?

- Why is const vector<int>& often better than vector<int> as a function parameter?

### Part 2: Predict the Output

```cpp
#include <iostream>
#include <vector>
using namespace std;

int countEvenDigits(int n) {
    if (n < 0) {
        n = -n;
    }

    int count = 0;

    if (n == 0) {
        return 1;
    }

    while (n > 0) {
        int digit = n % 10;

        if (digit % 2 == 0) {
            count++;
        }

        n = n / 10;
    }

    return count;
}

int main() {
    vector<int> nums = {12, -345, 0, 80};
    int total = 0;

    for (int i = 0; i < nums.size(); i++) {
        total += countEvenDigits(nums[i]);
    }

    cout << total << endl;

    return 0;
}
 Answer
```

Process:

```text
12 → even digits: 2 → 1
-345 → absolute 345 → even digit: 4 → 1
0 → 1
80 → 8 and 0 → 2

```

Total:

`1 + 1 + 1 + 2 = 5`

**Output:**

`5`

### Part 3: Find the Bug

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "hello world";
    int wordCount = 0;
    bool inWord = false;

    for (int i = 0; i <= s.size(); i++) {
        if (s[i] != ' ') {
            if (!inWord) {
                wordCount++;
                inWord = true;
            }
        } else {
            inWord = false;
        }
    }

    cout << wordCount << endl;

    return 0;
}
 Answer
```

Problem:

`i <= s.size()`

causes out-of-bounds access.

Fix:

`i < s.size()`

### Part 4: Write Pseudocode

Problem:

Read a vector of integers. Count how many numbers are both positive and divisible by 3.

Write pseudocode only.

- One possible answer START

- READ n

- CREATE vector nums of size n

- FOR i = 0 TO n - 1 DO

- READ nums[i]

- ENDFOR

- SET count = 0

- FOR i = 0 TO n - 1 DO

- IF nums[i] > 0 AND nums[i] % 3 == 0 THEN

- count = count + 1

- ENDIF

- ENDFOR

- PRINT count

- END

### Part 5: Write Code

Write a program that:

- Reads n.

- Reads n strings.

- Prints the string with the greatest length.

- If there is a tie, print the first one encountered.

Example:

```cpp
Input:
4
apple
fig
banana
date

Output:
banana
 Solution #include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    if (n == 0) {
        cout << "" << endl;
        return 0;
    }

    vector<string> words(n);

    for (int i = 0; i < n; i++) {
        cin >> words[i];
    }

    string longest = words[0];

    for (int i = 1; i < n; i++) {
        if (words[i].size() > longest.size()) {
            longest = words[i];
        }
    }

    cout << longest << endl;

    return 0;
}

```

### Part 6: Mixed Debugging

This program is supposed to count how many vector elements have an even digit sum.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int sumDigits(int n) {
    int sum = 0;

    while (n > 0) {
        sum += n % 10;
        n = n / 10;
    }

    return sum;
}

int main() {
    vector<int> nums = {12, 35, 0, -40};
    int count = 0;

    for (int i = 0; i < nums.size(); i++) {
        int digitSum = sumDigits(nums[i]);

        if (digitSum % 2 == 0) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

Expected behavior:

- handle negative numbers

- count zero correctly

What is wrong?

Answer

`sumDigits(-40)` loop does not run because `n > 0` is false, so returns 0. That accidentally treats -40 as digit sum 0.

But more importantly, negative numbers should be converted to positive before digit extraction.

Fix:

```cpp
int sumDigits(int n) {
    if (n < 0) {
        n = -n;
    }

    int sum = 0;

    while (n > 0) {
        sum += n % 10;
        n = n / 10;
    }

    return sum;
}

```

For zero, current function returns 0, which is correct.

## DSA Connection

This chapter is one of the most important bridges into DSA.

DSA problems often require you to combine:

- input reading

- data storage

- traversal

- filtering

- transformation

- comparison

- counting

- sorting

- edge-case handling

For example, a future DSA problem may ask:

Given an array of strings, find the longest string that is a palindrome.

You would combine:

- vector traversal

- string palindrome check

- running maximum with tie handling

Another problem may ask:

Given an array of integers, count how many numbers have prime digit sum.

You would combine:

- digit sum

- prime check

- counting

Another may ask:

Sort students by CGPA descending and roll number ascending.

You would combine:

- struct

- vector

- custom comparator

These are not isolated syntax exercises.

They are mixed logic problems.

This chapter trains exactly that.

## Learning Objectives (recorded)

- In Chapter 17, you learned practical C++ tools such as vector, pair, struct, references, const, range-based loops, and basic algorithms like sort and reverse.
- Now we reach a very important stage:
- Combining everything.
- By the end of this chapter, you will practice solving problems that mix:
- conditions
- loops
- functions
- number logic
- arrays and vectors
- strings
- patterns
- problem decomposition

## Key Takeaways (recorded)

- Mixed problem solving is the ability to combine basic programming concepts into coherent solutions.
- You practiced:
- breaking problems into subproblems
- choosing appropriate data representation
- writing helper functions
- combining arrays, strings, numbers, loops, and conditions
- tracking state while traversing strings
- validating input and handling edge cases
- debugging interactions between multiple concepts
- analyzing small mixed code snippets

