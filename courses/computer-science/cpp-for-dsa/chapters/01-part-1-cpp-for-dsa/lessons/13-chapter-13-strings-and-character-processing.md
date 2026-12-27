---
lesson_id: CPP-FOR-DSA-CH01-L13
title: "Chapter 13 — Strings and Character Processing"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 35
order: 13
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-13-strings-and-character-processing"
---

**Summary.** Strings are one of the most commonly used data types in programming.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 12, you learned how to store and process collections of numbers using arrays. Now we apply the same indexed thinking to text.
- By the end of this chapter, you will understand:
- the difference between a char and a string
- how text is stored as a sequence of characters
- how to access characters using indexes
- how to traverse a string using loops
- how to find the length of a string
- how to read words and full lines from the user
- how to count characters, vowels, spaces, and frequencies
- how to reverse a string manually
- how to check whether a string is a palindrome
- how to compare strings correctly

---

# Chapter 13 — Strings and Character Processing

## Why This Matters for DSA

Strings are one of the most commonly used data types in programming.

In DSA, strings appear in problems such as:

- checking palindromes

- counting characters

- finding substrings

- validating input

- pattern matching

- parsing sentences

- comparing text

- working with stacks, such as balanced parentheses

- dynamic programming on strings

- hashing and tries

A string is basically an array of characters. If you understand how to traverse a string using indexes, you are already practicing the same mental model used in array algorithms.

Many DSA problems become easier once you realize:

A string is just a sequence.

You can walk through it one character at a time.

## Prerequisite

Chapters 1–12:

- Variables

- Conditions

- Loops

- Functions

- Dry running

- Arrays

You should already be comfortable with:

- for loops

- if-else

- array indexing

- accumulators

- boolean flags

This chapter builds directly on array thinking.

## Start With Intuition

Imagine a necklace made of colored beads.

Each bead is one character.

The whole necklace is a string.

- Bead 1   Bead 2   Bead 3   Bead 4   Bead 5

- C        o        d        e        !

If someone asks:

What is the third bead?

You count from the beginning:

- 1st: C

- 2nd: o

- 3rd: d

But in C++, we count from zero:

- Index 0: C

- Index 1: o

- Index 2: d

- Index 3: e

- Index 4: !

So the third character is at index `2`.

A string is simply a row of character boxes, where each box has an index.

## Core Concept

### 1. Character vs String

A `char` stores one single character.

`char grade = 'A';`

A `string` stores a sequence of characters.

`string name = "Alice";`

| Type | Holds | Example | Quotes |
| --- | --- | --- | --- |
| char | one character | 'A' | single quotes |
| string | many characters | "Alice" | double quotes |

This is one of the most common beginner confusions.

Correct:

- char c = 'A';

- string s = "A";

Incorrect:

- char c = "A";

- string s = 'A';

### 2. How C++ Stores Text

In this course, we will use C++’s modern `string` type.

#include <string>

using namespace std;

string message = "Hello";

A `string` knows:

- its characters

- its length

- how to grow or shrink when needed

Internally, characters are stored in order.

For:

`string s = "Hello";`

the logical memory view is:

Index:    0     1     2     3     4

+-----+-----+-----+-----+-----+

s       |  H  |  e  |  l  |  l  |  o  |

+-----+-----+-----+-----+-----+

You do not need to manage memory manually when using `string`.

### 3. Zero-Based Indexing

Just like arrays, strings use zero-based indexing.

string s = "Hello";

cout << s[0]; // H

cout << s[1]; // e

cout << s[2]; // l

cout << s[3]; // l

cout << s[4]; // o

If a string has length `n`, valid indexes are:

`0 to n - 1`

For `"Hello"`:

- length = 5

- valid indexes = 0, 1, 2, 3, 4

This means:

`s[5]`

is invalid.

### 4. Length of a String

You can get the number of characters using:

`s.size()`

or:

`s.length()`

Both work.

Example:

string s = "Hello";

int n = s.size();

cout << n; // 5

For beginner code, store the size in an `int`:

`int n = s.size();`

This avoids some unnecessary complexity for now.

### 5. Traversal: Visiting Every Character

To process a string, we usually loop through its indexes.

for (int i = 0; i < n; i++) {

cout << s[i];

}

This visits:

`s[0], s[1], s[2], ..., s[n - 1]`

This is called traversal.

### 6. Reading Strings from User

There are two common ways.

#### Method 1: cin >>

- string word;

- cin >> word;

This reads one word.

It stops at whitespace.

Whitespace includes:

- space

- tab

- newline

Example input:

`John Doe`

With:

`cin >> word;`

`word` becomes:

`John`

`Doe` remains unread.

So `cin >>` is good for single words.

#### Method 2: getline()

- string line;

- getline(cin, line);

This reads an entire line, including spaces.

Example input:

`John Doe`

**Result:**

`line = "John Doe"`

So `getline()` is good for full sentences.

### 7. Common Input Trap

If you first read a number using `cin >>`, then read a line using `getline()`, the newline character may remain in the input buffer.

Example:

int age;

string name;

cin >> age;

getline(cin, name);

If the user enters:

- 21

- Alice

the `getline()` may read an empty line instead of `"Alice"`.

A simple beginner fix:

`cin.ignore();`

after reading the number:

cin >> age;

cin.ignore();

getline(cin, name);

This tells C++:

Ignore the leftover newline character before reading the next full line.

You do not need to understand buffers deeply yet. Just remember this pattern when mixing `cin >>` and `getline()`.

## Important Terminology

### Character

A single symbol such as `'A'`, `'7'`, `'?'`, or `' '`.

### String

A sequence of characters such as `"Hello"`.

### String Literal

Text written directly in code using double quotes.

Example:

`"Data Structures"`

### Whitespace

Characters that represent spacing, such as:

- space ' '

- tab '\t'

- newline '\n'

### Delimiter

A character that separates data.

For `cin >>`, whitespace acts as a delimiter.

### Traversal

Visiting each character in order.

### Case Sensitivity

Uppercase and lowercase characters are different.

- 'a' != 'A'

- "apple" != "Apple"

### Lexicographic Order

Dictionary-like ordering of strings.

C++ compares strings character by character using character codes.

For now, mainly use:

- ==

- !=

for equality checks.

## Mental Model

Think of a string as a train.

Each compartment carries one character.

- Train: "CODE"

- Compartment 0   Compartment 1   Compartment 2   Compartment 3

- C                 o                 d                 e

When you traverse the string, you walk from compartment 0 to compartment `n - 1`.

When you access `s[i]`, you open compartment `i`.

If the train has 4 compartments, there is no compartment 4.

## C++ Syntax

### Include the string library

`#include <string>`

### Declare a string

`string s;`

### Initialize a string

`string s = "Hello";`

### Access a character

`char first = s[0];`

### Modify a character

`s[0] = 'h';`

### Get length

`int n = s.size();`

### Read one word

`cin >> s;`

### Read full line

`getline(cin, s);`

## First Example

Let us write a program that reads a word and prints:

- the word

- its length

- its first character

- its last character

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string word;

    cout << "Enter a word: ";
    cin >> word;

    int n = word.size();

    cout << "Word: " << word << endl;
    cout << "Length: " << n << endl;
    cout << "First character: " << word[0] << endl;
    cout << "Last character: " << word[n - 1] << endl;

    return 0;
}


```
### Sample Run

Input:

`DSA`

**Output:**

```text
Word: DSA
Length: 3
First character: D
Last character: A

```

## Line-by-Line Explanation

- #include <iostream>

- #include <string>

We need:

- <iostream> for cin and cout

- <string> for the string type

`string word;`

Creates an empty string variable.

`cin >> word;`

Reads one word from the user.

`int n = word.size();`

Stores the number of characters.

If `word = "DSA"`, then:

- n = 3

- word[0]

First character.

`word[n - 1]`

Last character.

For `n = 3`:

`word[2]`

is the last character.

## Step-by-Step Execution

Assume input:

`DSA`

State:

- word = "DSA"

- n = 3

Indexes:

- 0 -> D

- 1 -> S

- 2 -> A

Program prints:

- Word: DSA

- Length: 3

- First character: D

- Last character: A

## Dry Run

Let us dry run a vowel-counting program.

### Code

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "education";
    int count = 0;

    for (int i = 0; i < s.size(); i++) {
        char c = s[i];

        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}


```
### String Indexes

- Index: 0 1 2 3 4 5 6 7 8

- Char:  e d u c a t i o n

Vowels are:

`e, u, a, i, o`

So expected output:

`5`

### Trace Table

| i | s[i] | Is vowel? | count before | count after |
| --- | --- | --- | --- | --- |
| 0 | e | yes | 0 | 1 |
| 1 | d | no | 1 | 1 |
| 2 | u | yes | 1 | 2 |
| 3 | c | no | 2 | 2 |
| 4 | a | yes | 2 | 3 |
| 5 | t | no | 3 | 3 |
| 6 | i | yes | 3 | 4 |
| 7 | o | yes | 4 | 5 |
| 8 | n | no | 5 | 5 |

Final output:

`5`

## More Examples

Now we build progressively useful string operations.

## Example 1: Print Every Character Separately

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "Logic";
    int n = s.size();

    for (int i = 0; i < n; i++) {
        cout << s[i] << " ";
    }

    cout << endl;

    return 0;
}

```

**Output:**

`L o g i c`

## Example 2: Count Vowels

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "Programming";
    int vowelCount = 0;

    for (int i = 0; i < s.size(); i++) {
        char c = s[i];

        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            vowelCount++;
        }
    }

    cout << vowelCount << endl;

    return 0;
}

```

For `"Programming"`:

Vowels:

`o, a, i`

**Output:**

`3`

This version is case-sensitive. It does not count uppercase vowels.

To count both lowercase and uppercase vowels:

```cpp
if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' ||
    c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U') {
    vowelCount++;
}

```

## Example 3: Count Occurrences of a Specific Character

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "mississippi";
    char target = 's';
    int count = 0;

    for (int i = 0; i < s.size(); i++) {
        if (s[i] == target) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

**Output:**

`4`

Because `"mississippi"` has four `s` characters.

## Example 4: Frequency of Lowercase Letters

This combines strings and arrays.

Suppose we want to count how many times each lowercase letter appears.

We can use an array of size 26:

- freq[0]  -> count of 'a'

- freq[1]  -> count of 'b'

- ...

- freq[25] -> count of 'z'

Code:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "hello";
    int freq[26] = {0};

    for (int i = 0; i < s.size(); i++) {
        char c = s[i];

        if (c >= 'a' && c <= 'z') {
            int index = c - 'a';
            freq[index]++;
        }
    }

    for (int i = 0; i < 26; i++) {
        if (freq[i] > 0) {
            char letter = 'a' + i;
            cout << letter << ": " << freq[i] << endl;
        }
    }

    return 0;
}

```

Output for `"hello"`:

- e: 1

- h: 1

- l: 2

- o: 1

### Explanation of c - 'a'

Characters have numeric codes internally.

The letters `'a'` through `'z'` are consecutive in common C++ environments.

So:

- 'a' - 'a' = 0

- 'b' - 'a' = 1

- 'c' - 'a' = 2

- ...

- 'z' - 'a' = 25

This maps a character to an array index.

Similarly:

`char letter = 'a' + i;`

maps an index back to a character.

## Example 5: Reverse a String Manually

We do not use built-in reverse yet. We will do it logically.

Idea:

- Use two indexes:

- left starts at 0

- right starts at last index

- Swap characters at left and right

- Move left forward

- Move right backward

- Stop when left >= right

Code:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "apple";
    int left = 0;
    int right = s.size() - 1;

    while (left < right) {
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;

        left++;
        right--;
    }

    cout << s << endl;

    return 0;
}

```

**Output:**

`elppa`

### Dry Run

Initial:

- s = "apple"

- indexes: 0:a 1:p 2:p 3:l 4:e

- left = 0

- right = 4

Iteration 1:

Swap `s[0]` and `s[4]`:

`e p p l a`

Update:

- left = 1

- right = 3

Iteration 2:

Swap `s[1]` and `s[3]`:

`e l p p a`

Update:

- left = 2

- right = 2

Now:

- left < right

- 2 < 2

is false. Stop.

Final string:

`elppa`

## Example 6: Check Palindrome

A palindrome reads the same forward and backward.

Examples:

- madam

- racecar

- level

- 1221

We can check using two indexes.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "madam";

    int left = 0;
    int right = s.size() - 1;
    bool isPalindrome = true;

    while (left < right) {
        if (s[left] != s[right]) {
            isPalindrome = false;
            break;
        }

        left++;
        right--;
    }

    if (isPalindrome) {
        cout << "Palindrome" << endl;
    } else {
        cout << "Not Palindrome" << endl;
    }

    return 0;
}

```

**Output:**

`Palindrome`

### Why This Works

We compare:

- first with last

- second with second-last

- third with third-last

- ...

If any pair mismatches, it is not a palindrome.

If we reach the middle without mismatch, it is a palindrome.

## Example 7: Compare Strings for Equality

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string a = "C++";
    string b = "C++";

    if (a == b) {
        cout << "Equal" << endl;
    } else {
        cout << "Not Equal" << endl;
    }

    return 0;
}

```

**Output:**

`Equal`

Important:

Use `==`, not `=`.

Wrong:

`if (a = b)`

This assigns `b` to `a`.

Correct:

`if (a == b)`

This compares them.

## Example 8: Check If String Contains Only Digits

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "12345";
    bool onlyDigits = true;

    for (int i = 0; i < s.size(); i++) {
        if (s[i] < '0' || s[i] > '9') {
            onlyDigits = false;
            break;
        }
    }

    if (onlyDigits) {
        cout << "All digits" << endl;
    } else {
        cout << "Contains non-digit" << endl;
    }

    return 0;
}

```

**Output:**

`All digits`

This works because character digits `'0'` to `'9'` are consecutive in common environments.

## Common Beginner Mistakes

### Mistake 1: Using Single Quotes for Strings

Wrong:

`string name = 'Alice';`

Correct:

`string name = "Alice";`

Single quotes are for one character only.

### Mistake 2: Using Double Quotes for char

Wrong:

`char grade = "A";`

Correct:

`char grade = 'A';`

### Mistake 3: Forgetting #include <string>

Wrong:

```cpp
#include <iostream>
using namespace std;

int main() {
    string s = "Hello";
}

```

This may fail on some compilers.

Correct:

```cpp
#include <iostream>
#include <string>
using namespace std;

```

### Mistake 4: Using cin >> for Full Sentences

Problem:

- string fullName;

- cin >> fullName;

Input:

`John Doe`

**Result:**

`fullName = "John"`

Fix:

`getline(cin, fullName);`

### Mistake 5: Off-by-One Loop Error

Wrong:

```cpp
for (int i = 0; i <= s.size(); i++) {
    cout << s[i];
}

```

If `s.size()` is 5, this tries to access:

`s[5]`

which is invalid.

Correct:

```cpp
for (int i = 0; i < s.size(); i++) {
    cout << s[i];
}

```

### Mistake 6: Assuming Empty String Has Character at Index 0

Wrong:

- string s = "";

- cout << s[0];

This is invalid.

An empty string has size 0 and no valid indexes.

Correct approach:

```cpp
if (s.size() > 0) {
    cout << s[0];
}

```

### Mistake 7: Comparing Strings with =

Wrong:

`if (s = "Hello")`

Correct:

`if (s == "Hello")`

### Mistake 8: Ignoring Case Sensitivity

These are different:

- "apple"

- "Apple"

- "APPLE"

So:

`if (s == "Apple")`

will not match `"apple"`.

If you need case-insensitive comparison, you must convert characters to the same case first.

### Mistake 9: Modifying String While Looping Over Its Size Carelessly

Example:

```cpp
for (int i = 0; i < s.size(); i++) {
    s += "!";
}

```

This can become an infinite loop because `s.size()` keeps increasing.

For beginner code, avoid changing the size of a string while traversing it unless you fully understand the boundary.

### Mistake 10: Thinking s.size() Returns Last Index

If:

`string s = "Hello";`

then:

- s.size() = 5

- last valid index = 4

So last character is:

`s[s.size() - 1]`

not:

`s[s.size()]`

## Edge Cases

### Edge Case 1: Empty String

`string s = "";`

Length:

`0`

Valid indexes:

`none`

Traversal loop:

`for (int i = 0; i < s.size(); i++)`

does not run.

This is often correct, but you must handle it if the problem expects output.

Example:

```cpp
if (s.empty()) {
    cout << "Empty string" << endl;
}

```

### Edge Case 2: Single Character String

`string s = "A";`

Length:

`1`

Valid index:

`0`

First and last character are the same:

`s[0]`

Palindrome check should return true.

Reverse should leave it unchanged.

### Edge Case 3: String With Spaces

`string s = "C++ is fun";`

Spaces are characters too.

Indexes:

- 0:C

- 1:+

- 2:+

- 3:

- 4:i

- 5:s

- 6:

- 7:f

- 8:u

- 9:n

So length is 10.

If counting vowels, spaces should not be counted.

If counting words, spaces matter.

### Edge Case 4: Punctuation

`string s = "Hello, world!";`

Comma, exclamation mark, and spaces are all characters.

If a problem says:

Count letters only

then you must ignore punctuation.

### Edge Case 5: Uppercase and Lowercase Mix

`string s = "HeLLo";`

If checking vowels case-sensitively, you must include both:

- a e i o u

- A E I O U

## Guided Practice

### Problem

Count the number of spaces in:

`string s = "C++ is fun";`

Expected output:

`2`

### Step 1: Identify Input and Output

Input:

`a string`

**Output:**

`number of spaces`

### Step 2: Observation

A space is the character `' '`.

We traverse the string and increment a counter whenever we see `' '`.

### Step 3: Algorithm

- 1. Start

- 2. Set count = 0

- 3. For each index i from 0 to length - 1:

- if s[i] is space:

- count++

- 4. Print count

- 5. Stop

### Step 4: C++ Code

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "C++ is fun";
    int count = 0;

    for (int i = 0; i < s.size(); i++) {
        if (s[i] == ' ') {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

**Output:**

`2`

## Independent Practice

Try these yourself first.

### Practice 1: Count Vowels Including Uppercase

Write a program that counts vowels in:

`string s = "Education";`

Expected vowels:

`E, u, a, i, o`

**Output:**

`5`
 Hint 1 Check both lowercase and uppercase vowels. Hint 2 Use: `if (c == 'a' || c == 'e' || ... || c == 'A' || c == 'E' || ...)`
 Solution `#include <iostream>`
`#include <string>`
`using namespace std;`

`int main() {`
`    string s = "Education";`
`    int count = 0;`

`    for (int i = 0; i < s.size(); i++) {`
`        char c = s[i];`

`        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' ||`
`            c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U') {`
`            count++;`
`        }`
`    }`

`    cout << count << endl;`

`    return 0;`
`}`

### Practice 2: Find First Index of a Character

Given:

- string s = "mississippi";

- char target = 's';

Find the index of the first occurrence of `target`.

Expected output:

`2`

Because:

- index 0: m

- index 1: i

- index 2: s

If target is not found, print:

```cpp
-1
 Hint Use a boolean flag or return immediately when found. Solution #include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "mississippi";
    char target = 's';

    int foundIndex = -1;

    for (int i = 0; i < s.size(); i++) {
        if (s[i] == target) {
            foundIndex = i;
            break;
        }
    }

    cout << foundIndex << endl;

    return 0;
}

```

### Practice 3: Reverse a String

Write a program that reverses:

`string s = "DSA";`

Expected output:

```cpp
ASD
 Solution #include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "DSA";

    int left = 0;
    int right = s.size() - 1;

    while (left < right) {
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;

        left++;
        right--;
    }

    cout << s << endl;

    return 0;
}

```

## Challenge Problems

These require more thinking.

### Challenge 1: Case-Insensitive Palindrome Check

Check whether this string is a palindrome ignoring case:

`string s = "Madam";`

Expected:

`Palindrome`

Because:

```cpp
M == m
a == a
d == d
a == a
m == M
 Hint 1 Convert both characters to lowercase before comparing. Hint 2 If a character is between 'A' and 'Z', convert it using: c = c - 'A' + 'a';
 One solution #include <iostream>
#include <string>
using namespace std;

char toLowercase(char c) {
    if (c >= 'A' && c <= 'Z') {
        return c - 'A' + 'a';
    }
    return c;
}

int main() {
    string s = "Madam";

    int left = 0;
    int right = s.size() - 1;
    bool isPalindrome = true;

    while (left < right) {
        char a = toLowercase(s[left]);
        char b = toLowercase(s[right]);

        if (a != b) {
            isPalindrome = false;
            break;
        }

        left++;
        right--;
    }

    if (isPalindrome) {
        cout << "Palindrome" << endl;
    } else {
        cout << "Not Palindrome" << endl;
    }

    return 0;
}

```

### Challenge 2: Count Words in a Sentence

Count words in:

`string s = "C++ is      fun";`

Expected output:

`3`

Notice there may be multiple spaces.

```cpp
Hint 1 A word begins when you see a non-space character and the previous character was a space, or when you are at index 0. Hint 2 Use a boolean flag called `inWord`. Solution idea 1. Start
2. Set wordCount = 0
3. Set inWord = false
4. For each character c in string:
      if c is not space:
          if inWord == false:
              wordCount++
              inWord = true
      else:
          inWord = false
5. Print wordCount
 C++ code #include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "C++ is      fun";

    int wordCount = 0;
    bool inWord = false;

    for (int i = 0; i < s.size(); i++) {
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

```

This is an excellent logic-building problem because it tracks state changes.

### Challenge 3: Frequency of Each Lowercase Letter

Given:

`string s = "hello world";`

Print frequency of each lowercase letter.

Expected:

- d: 1

- e: 1

- h: 1

- l: 3

- o: 2

- r: 1

- w: 1

Use the frequency array idea from Example 4.

```cpp
Solution #include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "hello world";
    int freq[26] = {0};

    for (int i = 0; i < s.size(); i++) {
        char c = s[i];

        if (c >= 'a' && c <= 'z') {
            freq[c - 'a']++;
        }
    }

    for (int i = 0; i < 26; i++) {
        if (freq[i] > 0) {
            cout << char('a' + i) << ": " << freq[i] << endl;
        }
    }

    return 0;
}

```

## Debugging Practice

Find and fix the bugs.

### Debugging 1

This program is supposed to store a full name.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string fullName;

    cout << "Enter full name: ";
    cin >> fullName;

    cout << "Hello, " << fullName << endl;

    return 0;
}

```

Input:

`John Doe`

Actual output:

`Hello, John`

Expected output:

- Hello, John Doe

- Answer

Problem:

`cin >>` stops at whitespace.

Fix:

`getline(cin, fullName);`

Corrected:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string fullName;

    cout << "Enter full name: ";
    getline(cin, fullName);

    cout << "Hello, " << fullName << endl;

    return 0;
}

```

### Debugging 2

This program is supposed to print each character.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "Code";

    for (int i = 0; i <= s.size(); i++) {
        cout << s[i] << " ";
    }

    return 0;
}
 Answer
```

Problem:

`i <= s.size()` causes out-of-bounds access.

If size is 4, valid indexes are 0 to 3.

Fix:

`for (int i = 0; i < s.size(); i++)`

### Debugging 3

This program is supposed to check equality.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string a = "C++";
    string b = "C++";

    if (a = b) {
        cout << "Equal" << endl;
    } else {
        cout << "Not Equal" << endl;
    }

    return 0;
}
 Answer
```

Problem:

`a = b` is assignment, not comparison.

Fix:

`if (a == b)`

### Debugging 4

This program is supposed to reverse a string.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "abc";

    int left = 0;
    int right = s.size();

    while (left < right) {
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;

        left++;
        right--;
    }

    cout << s << endl;

    return 0;
}
 Answer
```

Problem:

`right = s.size()` is invalid index.

For `"abc"`:

- size = 3

- last valid index = 2

Fix:

`int right = s.size() - 1;`

### Debugging 5

This program reads age and then full name.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int age;
    string name;

    cout << "Enter age: ";
    cin >> age;

    cout << "Enter full name: ";
    getline(cin, name);

    cout << age << " " << name << endl;

    return 0;
}

```

Problem:

After entering age and pressing Enter, `getline()` may read an empty line.

Fix:

`cin.ignore();`

Corrected:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int age;
    string name;

    cout << "Enter age: ";
    cin >> age;
    cin.ignore();

    cout << "Enter full name: ";
    getline(cin, name);

    cout << age << " " << name << endl;

    return 0;
}

```

## Predict the Output

Try these without running the code.

### Question 1

- #include <iostream>

- #include <string>

- using namespace std;

- int main() {

- string s = "DSA";

- cout << s[0] << s[2] << endl;

- return 0;

- }

- Answer DA

Because:

- s[0] = D

- s[2] = A

### Question 2

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "Logic";
    int count = 0;

    for (int i = 0; i < s.size(); i++) {
        if (s[i] == 'i') {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}
 Answer 1

```

There is one `'i'` in `"Logic"`.

### Question 3

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "abc";
    s[1] = 'X';

    cout << s << endl;

    return 0;
}
 Answer aXc

```

### Question 4

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "racecar";

    int left = 0;
    int right = s.size() - 1;
    bool ok = true;

    while (left < right) {
        if (s[left] != s[right]) {
            ok = false;
            break;
        }
        left++;
        right--;
    }

    cout << ok << endl;

    return 0;
}
 Answer 1

```

In C++, `true` prints as `1` by default.

The string `"racecar"` is a palindrome.

## Convert Logic to Code

Plain English logic:

- 1. Read a string from the user.

- 2. Count how many times the letter 'a' appears.

- 3. Print the count.

Convert to C++.

```cpp
Solution #include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cout << "Enter a string: ";
    cin >> s;

    int count = 0;

    for (int i = 0; i < s.size(); i++) {
        if (s[i] == 'a') {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

## Convert Code to Logic

Here is C++ code:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "hello";
    int n = s.size();

    for (int i = n - 1; i >= 0; i--) {
        cout << s[i];
    }

    cout << endl;

    return 0;
}

```

Describe what it does in plain English.

Answer

The program prints the string in reverse order by starting from the last index and moving backward to index 0.

**Output:**

`olleh`

## Think Before You Code

For each problem below, first write:

- Input

- Output

- Algorithm

- Edge cases

Then write C++.

### Problem 1: Check If String Is Empty

Input:

`string s;`

**Output:**

`Empty`

or:

`Not Empty`

Think:

- What is the size of an empty string?

- Should you access s[0] before checking size?

### Problem 2: Count Consonants

Assume lowercase English letters only.

Vowels:

`a e i o u`

All other letters are consonants.

Input:

`string s = "programming";`

Expected consonants:

`p r g r m m n g`

Count:

`8`

### Problem 3: Find Longest Word Length

This is harder.

Input:

`C++ is very fun`

Expected longest word length:

`3`

Words:

- C++ -> length 3

- is -> length 2

- very -> length 4

- fun -> length 3

Actually longest is `very`, length 4.

Expected output:

`4`

Think:

- How do you detect word boundaries?

- How do you track current word length?

- How do you update maximum when a word ends?

This is excellent preparation for DSA string parsing.

## Mini Project: Simple Text Analyzer

### Goal

Build a program that reads one full line and analyzes it.

### Requirements

Given input:

`C++ is fun`

Print:

- Total characters: 9

- Vowels: 3

- Spaces: 2

- Words: 3

Explanation:

String:

`C + +   i s   f u n`

Characters:

`C, +, +, space, i, s, space, f, u, n`

Wait, count carefully:

`"C++ is fun"`

Characters:

- 0 C

- 1 +

- 2 +

- 3 space

- 4 i

- 5 s

- 6 space

- 7 f

- 8 u

- 9 n

Total characters:

`10`

Vowels:

`i, u`

Only 2 lowercase vowels. If counting uppercase vowels too, none here. So vowels:

`2`

Spaces:

`2`

Words:

`3`

Let us adjust expected output:

- Total characters: 10

- Vowels: 2

- Spaces: 2

- Words: 3

### Algorithm

- 1. Start

- 2. Read full line using getline

- 3. Initialize:

- totalChars = line.size()

- vowelCount = 0

- spaceCount = 0

- wordCount = 0

- inWord = false

- 4. Traverse each character:

- if character is vowel:

- vowelCount++

- if character is space:

- spaceCount++

- inWord = false

- else:

- if inWord == false:

- wordCount++

- inWord = true

- 5. Print results

- 6. Stop

### C++ Code

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string line;

    cout << "Enter a sentence: ";
    getline(cin, line);

    int totalChars = line.size();
    int vowelCount = 0;
    int spaceCount = 0;
    int wordCount = 0;
    bool inWord = false;

    for (int i = 0; i < totalChars; i++) {
        char c = line[i];

        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' ||
            c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U') {
            vowelCount++;
        }

        if (c == ' ') {
            spaceCount++;
            inWord = false;
        } else {
            if (!inWord) {
                wordCount++;
                inWord = true;
            }
        }
    }

    cout << "Total characters: " << totalChars << endl;
    cout << "Vowels: " << vowelCount << endl;
    cout << "Spaces: " << spaceCount << endl;
    cout << "Words: " << wordCount << endl;

    return 0;
}


```
### Sample Run

Input:

`C++ is fun`

**Output:**

```text
Total characters: 10
Vowels: 2
Spaces: 2
Words: 3

```

### What This Project Teaches

This mini project combines:

- full-line input

- traversal

- counting

- boolean state tracking

- word boundary detection

- character classification

These are foundational string-processing skills.

## Self-Check

Answer these mentally.

- What is the difference between 'A' and "A"?

- How do you read a full line containing spaces?

- If s = "Hello", what is s.size()?

- What is the last valid index of s?

- Why is s[5] invalid for "Hello"?

- How do you check if two strings are equal?

- How do you reverse a string manually?

- What happens if you try to access s[0] when s is empty?

- Why does cin >> not read full sentences?

- How do you count vowels case-insensitively?

## Mastery Test

Attempt these without looking back.

### Part 1: Conceptual Questions

- Explain the difference between char and string.

- Why are string indexes zero-based?

- What is the difference between cin >> s and getline(cin, s)?

- What does s.size() return?

- Why is s[s.size()] invalid?

### Part 2: Predict the Output

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "arrays";

    for (int i = 0; i < s.size(); i += 2) {
        cout << s[i];
    }

    cout << endl;

    return 0;
}
 Answer
```

Indexes visited:

`0, 2, 4`

Characters:

- s[0] = a

- s[2] = r

- s[4] = y

**Output:**

`ary`

### Part 3: Find the Bug

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "Code";
    char message = "Welcome";

    cout << message << " " << s << endl;

    return 0;
}
 Answer
```

Problem:

`message` is declared as `char`, but assigned a string literal.

Fix:

`string message = "Welcome";`

### Part 4: Write Code

Write a program that:

- Reads one full line from the user.

- Counts how many digits it contains.

Example input:

`Room 101 has 2 beds`

Expected output:

`4`

Digits:

```cpp
1, 0, 1, 2
 Solution #include <iostream>
#include <string>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    int digitCount = 0;

    for (int i = 0; i < line.size(); i++) {
        if (line[i] >= '0' && line[i] <= '9') {
            digitCount++;
        }
    }

    cout << digitCount << endl;

    return 0;
}

```

### Part 5: Write a Function

Write a function:

`bool isPalindrome(string s)`

that returns `true` if the string is a palindrome, otherwise `false`.

Test it with:

`string s = "level";`

Expected:

```cpp
true
 Solution #include <iostream>
#include <string>
using namespace std;

bool isPalindrome(string s) {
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
    string s = "level";

    if (isPalindrome(s)) {
        cout << "true" << endl;
    } else {
        cout << "false" << endl;
    }

    return 0;
}

```

### Part 6: Edge Case Handling

Modify the palindrome function so that it safely handles an empty string.

Question:

Should an empty string be considered a palindrome?

In many programming contexts, yes.

Answer

The existing two-pointer logic already handles empty strings safely:

- int left = 0;

- int right = s.size() - 1;

If `s.size()` is 0:

`right = -1`

Loop condition:

- left < right

- 0 < -1

is false.

Function returns `true`.

So empty string is treated as palindrome.

However, be careful: if using unsigned types incorrectly, `size() - 1` can become a huge number. That is why storing size in `int` is safer for beginner code.

## DSA Connection

Strings are arrays of characters, and many DSA problems are really array problems in disguise.

When you move into DSA, string skills will be used in:

- Two-pointer techniques

Palindrome checking is a classic two-pointer problem.

- Sliding window

Finding substrings with certain properties often starts with string traversal.

- Hashing

Frequency arrays and character maps are early forms of hashing.

- Stacks

Balanced parentheses problems require scanning strings character by character.

- Pattern matching

Algorithms like KMP and Rabin-Karp process strings intelligently.

- Dynamic programming

Problems like Longest Palindromic Substring and Edit Distance are string-based.

If you can comfortably traverse, compare, count, and modify strings using indexes, these later topics become much easier.

## Learning Objectives (recorded)

- In Chapter 12, you learned how to store and process collections of numbers using arrays. Now we apply the same indexed thinking to text.
- By the end of this chapter, you will understand:
- the difference between a char and a string
- how text is stored as a sequence of characters
- how to access characters using indexes
- how to traverse a string using loops
- how to find the length of a string
- how to read words and full lines from the user
- how to count characters, vowels, spaces, and frequencies
- how to reverse a string manually
- how to check whether a string is a palindrome
- how to compare strings correctly

## Key Takeaways (recorded)

- Strings are sequences of characters. In C++, we use the string type to store and manipulate text. Like arrays, strings use zero-based indexing. You can traverse a string using a loop from index 0 to size() - 1.
- You learned how to:
- distinguish char from string
- read words using cin >>
- read full lines using getline()
- access and modify characters by index
- count vowels, spaces, and character frequencies
- reverse a string manually
- check palindromes
- compare strings using ==

## Self-Assessment (recorded)

- Character vs String
- How C++ Stores Text
- Zero-Based Indexing
- Length of a String
- Traversal: Visiting Every Character
- Reading Strings from User
- Common Input Trap

