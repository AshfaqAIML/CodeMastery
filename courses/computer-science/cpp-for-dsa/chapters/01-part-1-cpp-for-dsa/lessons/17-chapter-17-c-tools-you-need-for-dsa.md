---
lesson_id: CPP-FOR-DSA-CH01-L17
title: "Chapter 17 — C++ Tools You Need for DSA"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 44
order: 17
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-17-c-tools-you-need-for-dsa"
---

**Summary.** In DSA, you will often need to: store a changing number of values sort data before processing it reverse part of a collection return two values from a function group related data, such as a student’s name and marks represent coordinates, edges, nodes, pairs,…
**Prerequisites.** None recorded.
**Where this fits.** In DSA, you will often need to: store a changing number of values sort data before processing it reverse part of a collection return two values from a function group related data, such as a student’s name and marks repre…

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 16, you learned how to think about efficiency: constant work, linear work, and quadratic work. Now we will add practical C++ tools that make DSA easier to write and understand.
- By the end of this chapter, you will understand:
- why vector is more flexible than a fixed-size array
- how to create, fill, access, resize, and traverse a vector
- how to use pair to store two related values together
- how to use references safely in functions
- how const prevents accidental modification
- how to use range-based for loops
- how to use basic functions from <algorithm>:
- sort
- reverse
- min

---

# Chapter 17 — C++ Tools You Need for DSA

## Why This Matters for DSA

In DSA, you will often need to:

- store a changing number of values

- sort data before processing it

- reverse part of a collection

- return two values from a function

- group related data, such as a student’s name and marks

- represent coordinates, edges, nodes, pairs, or records

- pass large collections into functions without copying them

- protect data from accidental modification using const

C++ provides tools for all of these.

The most important tool is `vector`.

A fixed array is useful for learning, but in real DSA problems, the size is often not known in advance. For example:

Read an integer `n`, then read `n` numbers.

With a fixed array, you must decide the size before reading input. With `vector`, you can grow dynamically.

Also, many DSA problems use:

- pairs of values

- structs for records

- sorting and reversing

- references and const for clean function design

This chapter gives you the practical C++ subset you will use constantly in DSA.

## Prerequisite

Chapters 1–16:

- Variables

- Conditions

- Loops

- Functions

- Arrays

- Strings

- Pointers and references

- Recursion basics

- Basic complexity thinking

You should already understand:

- what an array is

- what a function parameter is

- what pass by reference means

- what indexing means

This chapter builds on those ideas.

## Start With Intuition

Imagine you are packing boxes for a move.

A fixed array is like a shelf with exactly 5 slots.

If you have 5 books, perfect.

If you have 6 books, one does not fit.

If you have 2 books, three slots are wasted.

A `vector` is like a magic shelf that can grow or shrink.

If you add a book, the shelf expands.

If you remove a book, the shelf shrinks.

That is the main difference:

An array has a fixed size.

A `vector` can change size dynamically.

Now imagine a pair of socks.

A `pair` is like tying two related items together.

For example:

- (name, marks)

- (x, y)

- (startIndex, endIndex)

- (weight, value)

Instead of using two separate variables, you can store them as one unit.

A `struct` is like a form with labeled fields.

For example, a student form may have:

- name

- roll number

- marks

A `vector` is a flexible box of values.

A `pair` is a box with two values.

A `struct` is a box with named values.

These three tools appear everywhere in DSA.

## Core Concept

### 1. vector: A Dynamic Array

A `vector` is a container that stores multiple values of the same type, and its size can change during program execution.

Example:

`vector<int> nums;`

This creates an empty vector of integers.

You can add values using `push_back`:

nums.push_back(10);

nums.push_back(20);

nums.push_back(30);

Now `nums` contains:

`[10, 20, 30]`

You can access elements using indexes, just like arrays:

nums[0] // 10

nums[1] // 20

nums[2] // 30

You can get the number of elements using:

`nums.size()`

Important:

`vector` uses zero-based indexing, just like arrays.

### 2. Why vector Is Useful in DSA

With a fixed array:

`int nums[5];`

the size is fixed at compile time.

With a vector:

`vector<int> nums;`

you can add elements as needed.

Example:

int n;

cin >> n;

vector<int> nums(n);

This creates a vector of size `n`.

Or:

vector<int> nums;

for (int i = 0; i < n; i++) {

int x;

cin >> x;

nums.push_back(x);

}

This grows the vector while reading input.

This flexibility is extremely common in DSA.

### 3. pair: Two Values Together

A `pair` stores two values, possibly of different types.

Example:

pair<int, string> student;

student.first = 101;

student.second = "Alice";

Here:

- first  -> roll number

- second -> name

You can also create a pair directly:

`pair<int, string> student = {101, "Alice"};`

Or using `make_pair`:

`pair<int, string> student = make_pair(101, "Alice");`

Pairs are useful for:

- coordinates: (x, y)

- index-value pairs

- weight-value pairs

- start-end ranges

- sorting by one value while carrying another

Example:

pair<int, int> point = {3, 7};

cout << point.first;  // 3

cout << point.second; // 7

### 4. References in DSA Code

You already learned references in Chapter 14.

In DSA, references are often used to avoid copying large objects.

Example:

void printVector(const vector<int>& nums) {

for (int i = 0; i < nums.size(); i++) {

cout << nums[i] << " ";

}

cout << endl;

}

Here:

`const vector<int>& nums`

means:

`nums` is a reference to the original vector, and the function promises not to modify it.

This is better than:

`void printVector(vector<int> nums)`

because passing by value would copy the entire vector.

For large data, copying can waste time and memory.

### 5. const: Do Not Modify This

`const` means:

This value should not be changed.

Example:

`const int MAX_SIZE = 100;`

Now this is invalid:

`MAX_SIZE = 200;`

In functions, `const` is very useful:

void printName(const string& name) {

cout << name << endl;

}

This tells the compiler:

This function can read `name`, but cannot modify it.

Benefits:

- prevents accidental changes

- makes code safer

- allows passing by reference without copying

- clearly communicates intent

You will use `const` frequently in DSA.

### 6. Range-Based for Loop

A range-based `for` loop lets you iterate through all elements without manually managing indexes.

Example:

vector<int> nums = {10, 20, 30};

for (int x : nums) {

cout << x << " ";

}

This prints:

`10 20 30`

Read it as:

For each integer `x` in `nums`, print `x`.

If you want to modify the elements, use a reference:

for (int& x : nums) {

x = x * 2;

}

Without `&`, you are modifying a copy, not the original vector.

Wrong if you want to modify:

for (int x : nums) {

x = x * 2; // changes only local copy x

}

Correct:

for (int& x : nums) {

x = x * 2; // changes actual vector elements

}

Range-based loops are clean and readable, especially when you do not need the index.

### 7. Basic <algorithm> Tools

C++ has a library called `<algorithm>` that provides useful functions.

The most important ones for beginner DSA are:

- sort

- reverse

- min

- max

- swap

To use them:

`#include <algorithm>`

#### sort

Sorts elements in ascending order by default.

- vector<int> nums = {5, 2, 9, 1};

- sort(nums.begin(), nums.end());

After sorting:

`[1, 2, 5, 9]`

What are `begin()` and `end()`?

For beginner purposes:

`nums.begin()` means “start of the vector.”

`nums.end()` means “just after the end of the vector.”

You do not need to understand iterator internals deeply yet.

For now, remember this pattern:

`sort(container.begin(), container.end());`

#### reverse

Reverses the order of elements.

- vector<int> nums = {1, 2, 3, 4};

- reverse(nums.begin(), nums.end());

After reversing:

`[4, 3, 2, 1]`

#### min and max

Return the smaller or larger of two values.

```cpp
int a = 10;
int b = 4;

cout << min(a, b); // 4
cout << max(a, b); // 10

```

These are simple but useful.

#### swap

Swaps two values.

```cpp
int x = 5;
int y = 10;

swap(x, y);

cout << x << " " << y; // 10 5

```

You already learned how to swap manually using a temporary variable.

`swap` does the same thing more cleanly.

### 8. struct: Group Related Data

A `struct` lets you create a custom type with named fields.

Example:

struct Student {

string name;

int rollNumber;

int marks;

};

Now you can create a student:

Student s1;

s1.name = "Alice";

s1.rollNumber = 101;

s1.marks = 92;

Or initialize directly:

`Student s2 = {"Bob", 102, 85};`

You can access fields using the dot operator:

`cout << s2.name << " " << s2.marks << endl;`

Structs are extremely useful in DSA for representing:

- students

- points

- employees

- intervals

- tree nodes

- graph edges

- records with multiple fields

Example:

struct Point {

int x;

int y;

};

Then:

- Point p = {3, 7};

- cout << p.x << " " << p.y;

### 9. Basic class Idea

A `class` is similar to a `struct`, but it can also contain functions and control access to data.

For DSA readiness, you do not need deep object-oriented programming yet.

But you should know the basic difference:

- struct is often used for simple data grouping.

- class is often used when data and functions are bundled together with access rules.

Simple example:

class Counter {

public:

int value;

Counter() {

value = 0;

}

void increment() {

value++;

}

};

Use:

Counter c;

c.increment();

c.increment();

cout << c.value; // 2

Here:

- public means members can be accessed from outside.

- Counter() is a constructor, a special function that runs when an object is created.

- increment() is a member function.

For now, this level is enough.

In many DSA problems, especially early ones, `struct` is sufficient.

## Important Terminology

### Vector

A dynamic array that can grow or shrink.

### push_back

Adds an element to the end of a vector.

### size

Returns the number of elements in a vector.

### empty

Returns `true` if the vector has no elements.

### Pair

A container that stores exactly two values.

### first

The first value in a pair.

### second

The second value in a pair.

### Reference

An alias for an existing object.

### const

A keyword meaning “do not modify.”

### Range-Based for Loop

A loop that directly visits each element in a container.

### Iterator

A position marker used by many C++ container functions.

For this chapter, you only need to understand `begin()` and `end()` as the start and end markers required by functions like `sort` and `reverse`.

### Algorithm

A function from the C++ standard library that operates on data, such as `sort` or `reverse`.

### Struct

A user-defined type that groups related data members.

### Class

A user-defined type that can group data and functions, with access control.

### Object

An instance of a struct or class.

Example:

`Student s1;`

`s1` is an object of type `Student`.

## Mental Model

### Vector Model

Think of a `vector` as a flexible row of boxes.

- nums: [10] [20] [30] [  ] [  ]

- 0    1    2    3    4

The filled portion has size 3.

If you do:

`nums.push_back(40);`

it becomes:

`nums: [10] [20] [30] [40] [  ]`

The vector grows.

### Pair Model

Think of a pair as a two-compartment box.

- pair:

- +---------+----------+

- | first   | second   |

- | 3       | 7        |

- +---------+----------+

### Struct Model

Think of a struct as a form with labeled fields.

- Student

- +-------------+

- | name: Alice |

- | roll: 101   |

- | marks: 92   |

- +-------------+

### Const Reference Model

Think of a `const vector<int>&` as giving someone a read-only view of your notebook.

They can see the contents.

They cannot erase or change anything.

## C++ Syntax

### Include Headers

```cpp
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <utility>
using namespace std;

```

Meaning:

- <iostream>: input/output

- <vector>: vector container

- <string>: string type

- <algorithm>: sort, reverse, min, max, swap

- <utility>: pair

### Create an Empty Vector

`vector<int> nums;`

### Create a Vector with Initial Values

`vector<int> nums = {10, 20, 30};`

### Create a Vector of Fixed Size

`vector<int> nums(5);`

This creates 5 integers, all initialized to `0`.

### Add to End

`nums.push_back(40);`

### Access Element

`nums[2]`

### Get Size

`nums.size()`

### Check Empty

`nums.empty()`

### Pair

`pair<int, int> p = {3, 7};`

Access:

- p.first

- p.second

### Const Reference Function Parameter

```cpp
void printVector(const vector<int>& nums) {
    // read only
}

```

### Range-Based For Loop

```cpp
for (int x : nums) {
    cout << x << " ";
}

```

Modify elements:

```cpp
for (int& x : nums) {
    x++;
}

```

### Sort

`sort(nums.begin(), nums.end());`

### Reverse

`reverse(nums.begin(), nums.end());`

### Min, Max, Swap

```cpp
min(a, b);
max(a, b);
swap(a, b);

```

### Struct

```cpp
struct Student {
    string name;
    int marks;
};

```

Create object:

`Student s = {"Alice", 90};`

Access:

- s.name

- s.marks

## First Example

Let us replace a fixed array with a vector.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums;

    nums.push_back(10);
    nums.push_back(20);
    nums.push_back(30);

    for (int i = 0; i < nums.size(); i++) {
        cout << nums[i] << " ";
    }

    cout << endl;

    return 0;
}


```
### Output

`10 20 30`

### Line-by-Line Explanation

`vector<int> nums;`

Creates an empty vector of integers.

`nums.push_back(10);`

Adds `10` to the end.

`nums.push_back(20);`

Adds `20` to the end.

`nums.push_back(30);`

Adds `30` to the end.

`for (int i = 0; i < nums.size(); i++) {`

Loops from index `0` to `nums.size() - 1`.

Since size is 3, indexes are:

- 0, 1, 2

- cout << nums[i] << " ";

Prints the element at index `i`.

## Step-by-Step Execution

Initial vector:

`[]`

After:

- nums.push_back(10);

- [10]

After:

- nums.push_back(20);

- [10, 20]

After:

- nums.push_back(30);

- [10, 20, 30]

Loop:

| i | Condition i < nums.size() | nums[i] | Output |
| --- | --- | --- | --- |
| 0 | true | 10 | 10 |
| 1 | true | 20 | 20 |
| 2 | true | 30 | 30 |
| 3 | false | - | loop ends |

Final output:

`10 20 30`

## Dry Run

Let us dry run a function that modifies a vector using a reference.

```cpp
#include <iostream>
#include <vector>
using namespace std;

void addBonus(vector<int>& nums, int bonus) {
    for (int i = 0; i < nums.size(); i++) {
        nums[i] = nums[i] + bonus;
    }
}

int main() {
    vector<int> scores = {80, 90, 70};

    addBonus(scores, 5);

    for (int x : scores) {
        cout << x << " ";
    }

    cout << endl;

    return 0;
}


```
### Initial State

- scores = [80, 90, 70]

- bonus = 5

Because the parameter is:

`vector<int>& nums`

`nums` refers to the original `scores` vector.

### Trace

| Step | i | nums[i] before | Action | nums[i] after |
| --- | --- | --- | --- | --- |
| 1 | 0 | 80 | nums[0] = 80 + 5 | 85 |
| 2 | 1 | 90 | nums[1] = 90 + 5 | 95 |
| 3 | 2 | 70 | nums[2] = 70 + 5 | 75 |
| 4 | 3 | loop ends | - | - |

Final vector:

`[85, 95, 75]`

**Output:**

`85 95 75`

### Important Observation

If the function had been declared as:

`void addBonus(vector<int> nums, int bonus)`

without `&`, it would modify a copy, and `scores` in `main` would remain unchanged.

This is why references matter.

## More Examples

Now we build progressively useful DSA-oriented examples.

## Example 1: Read n Values into a Vector

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cout << "Enter number of elements: ";
    cin >> n;

    vector<int> nums(n);

    cout << "Enter " << n << " numbers:" << endl;

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    cout << "You entered: ";

    for (int i = 0; i < n; i++) {
        cout << nums[i] << " ";
    }

    cout << endl;

    return 0;
}


```
### Sample Run

Input:

- 4

- 10 20 30 40

**Output:**

`You entered: 10 20 30 40`

### Explanation

`vector<int> nums(n);`

Creates a vector with `n` elements, all initialized to `0`.

Then we fill it using indexes.

This is a very common DSA input pattern.

## Example 2: Find Sum Using Range-Based Loop

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {3, 7, 2, 9};

    int sum = 0;

    for (int x : nums) {
        sum = sum + x;
    }

    cout << sum << endl;

    return 0;
}

```

**Output:**

`21`

This is cleaner than using indexes when you do not need the index.

## Example 3: Modify Vector Using Range-Based Reference Loop

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3, 4};

    for (int& x : nums) {
        x = x * 10;
    }

    for (int x : nums) {
        cout << x << " ";
    }

    cout << endl;

    return 0;
}

```

**Output:**

`10 20 30 40`

Important:

`int& x`

means `x` is a reference to each actual element.

If you write:

`int x`

you modify only a temporary copy.

## Example 4: Use pair to Store Coordinates

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    pair<int, int> point = {3, 7};

    cout << "x = " << point.first << endl;
    cout << "y = " << point.second << endl;

    vector<pair<int, int>> points;

    points.push_back({1, 2});
    points.push_back({3, 4});
    points.push_back({5, 6});

    for (pair<int, int> p : points) {
        cout << "(" << p.first << ", " << p.second << ") ";
    }

    cout << endl;

    return 0;
}

```

**Output:**

```text
x = 3
y = 7
(1, 2) (3, 4) (5, 6)

```

Vectors of pairs are extremely common in DSA, especially for:

- coordinates

- intervals

- edges

- sorted records

## Example 5: Sort a Vector

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {5, 2, 9, 1, 7};

    sort(nums.begin(), nums.end());

    for (int x : nums) {
        cout << x << " ";
    }

    cout << endl;

    return 0;
}

```

**Output:**

`1 2 5 7 9`

Sorting is one of the most common preprocessing steps in DSA.

Many algorithms become easier after sorting.

## Example 6: Reverse a Vector

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3, 4, 5};

    reverse(nums.begin(), nums.end());

    for (int x : nums) {
        cout << x << " ";
    }

    cout << endl;

    return 0;
}

```

**Output:**

`5 4 3 2 1`

## Example 7: Use min, max, and swap

```cpp
#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int a = 10;
    int b = 4;

    cout << min(a, b) << endl;
    cout << max(a, b) << endl;

    swap(a, b);

    cout << a << " " << b << endl;

    return 0;
}

```

**Output:**

```text
4
10
4 10

```

## Example 8: Sort Pairs

By default, a pair is sorted by:

- first

- if first values are equal, then by second

Example:

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<pair<int, int>> points;

    points.push_back({3, 5});
    points.push_back({1, 9});
    points.push_back({1, 2});
    points.push_back({2, 8});

    sort(points.begin(), points.end());

    for (pair<int, int> p : points) {
        cout << "(" << p.first << ", " << p.second << ") ";
    }

    cout << endl;

    return 0;
}

```

**Output:**

`(1, 2) (1, 9) (2, 8) (3, 5)`

Notice:

- (1, 2) comes before (1, 9) because first values are equal and 2 < 9.

This behavior is very useful in DSA.

## Example 9: Basic Struct

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student {
    string name;
    int marks;
};

int main() {
    Student s1 = {"Alice", 90};
    Student s2 = {"Bob", 85};

    cout << s1.name << " " << s1.marks << endl;
    cout << s2.name << " " << s2.marks << endl;

    vector<Student> class1;

    class1.push_back(s1);
    class1.push_back(s2);

    for (Student st : class1) {
        cout << st.name << " scored " << st.marks << endl;
    }

    return 0;
}

```

**Output:**

```text
Alice 90
Bob 85
Alice scored 90
Bob scored 85

```

Structs let you create custom data types.

In DSA, you will use them for nodes, edges, records, and more.

## Example 10: Sort Structs Using a Comparator Function

Suppose we want to sort students by marks in descending order.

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

bool compareByMarksDescending(const Student& a, const Student& b) {
    return a.marks > b.marks;
}

int main() {
    vector<Student> students;

    students.push_back({"Alice", 90});
    students.push_back({"Bob", 85});
    students.push_back({"Charlie", 95});

    sort(students.begin(), students.end(), compareByMarksDescending);

    for (const Student& s : students) {
        cout << s.name << " " << s.marks << endl;
    }

    return 0;
}

```

**Output:**

```text
Charlie 95
Alice 90
Bob 85

```

### Explanation

The function:

`bool compareByMarksDescending(const Student& a, const Student& b)`

tells `sort` how to compare two students.

Returning:

`a.marks > b.marks`

means:

Put `a` before `b` if `a` has higher marks.

This is a very important DSA pattern.

You do not need to master all sorting theory yet, but you should understand that `sort` can be customized using a comparison rule.

## Example 11: Const Reference in Function

```cpp
#include <iostream>
#include <vector>
using namespace std;

void printVector(const vector<int>& nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> nums = {10, 20, 30};

    printVector(nums);

    return 0;
}

```

This prints:

`10 20 30`

Why use:

`const vector<int>& nums`

instead of:

`vector<int> nums`

Because:

- vector<int> nums copies the whole vector.

- const vector<int>& nums does not copy.

- const prevents modification.

This is the standard way to pass large read-only data to functions.

## Example 12: Very Basic Class

```cpp
#include <iostream>
using namespace std;

class Counter {
public:
    int value;

    Counter() {
        value = 0;
    }

    void increment() {
        value++;
    }

    void print() {
        cout << value << endl;
    }
};

int main() {
    Counter c;

    c.increment();
    c.increment();
    c.increment();

    c.print();

    return 0;
}

```

**Output:**

`3`

### Explanation

`class Counter {`

defines a new type named `Counter`.

`public:`

means the members below can be accessed from outside.

```cpp
Counter() {
    value = 0;
}

```

is a constructor. It runs when an object is created.

```cpp
void increment() {
    value++;
}

```

is a member function.

For DSA readiness, this level of class understanding is enough.

You will not need advanced inheritance or polymorphism yet.

## Common Beginner Mistakes

### Mistake 1: Forgetting #include <vector>

Wrong:

```cpp
#include <iostream>
using namespace std;

int main() {
    vector<int> nums;
}

```

May fail because `vector` is not declared.

Correct:

```cpp
#include <iostream>
#include <vector>
using namespace std;

```

### Mistake 2: Accessing nums[nums.size()]

Wrong:

- vector<int> nums = {10, 20, 30};

- cout << nums[3];

If size is 3, valid indexes are:

`0, 1, 2`

`nums[3]` is out of bounds.

Correct:

`cout << nums[nums.size() - 1];`

This prints the last element.

### Mistake 3: Using nums[0] on an Empty Vector

Wrong:

- vector<int> nums;

- cout << nums[0];

The vector is empty. Index `0` does not exist.

Correct:

```cpp
if (!nums.empty()) {
    cout << nums[0];
}

```

Always check before accessing.

### Mistake 4: Thinking push_back Works Like Assignment

Wrong:

```cpp
vector<int> nums(3);

nums[0] = 10;
nums[1] = 20;
nums[2] = 30;
nums.push_back(40);

```

This is actually valid, but beginners often confuse two patterns.

Pattern 1: create fixed size, then assign indexes:

- vector<int> nums(n);

- nums[0] = 10;

Pattern 2: start empty, then push back:

- vector<int> nums;

- nums.push_back(10);

Do not mix them carelessly.

If you create:

`vector<int> nums(3);`

it already has 3 elements:

`[0, 0, 0]`

If you then do:

`nums.push_back(10);`

it becomes size 4:

`[0, 0, 0, 10]`

This may not be what you wanted.

### Mistake 5: Modifying a Copy in Range-Based Loop

Wrong if goal is to modify vector:

```cpp
for (int x : nums) {
    x = x * 2;
}

```

Correct:

```cpp
for (int& x : nums) {
    x = x * 2;
}

```

Without `&`, `x` is only a copy.

### Mistake 6: Forgetting & and Copying Large Vectors

Slow:

```cpp
void printVector(vector<int> nums) {
    // copies entire vector
}

```

Better:

```cpp
void printVector(const vector<int>& nums) {
    // no copy, read-only
}

```

### Mistake 7: Trying to Modify a const Object

Wrong:

```cpp
void printVector(const vector<int>& nums) {
    nums[0] = 10; // error: nums is const
}

```

If the function promises not to modify, do not modify.

### Mistake 8: Forgetting #include <algorithm>

Wrong:

`sort(nums.begin(), nums.end());`

without:

`#include <algorithm>`

May fail to compile.

### Mistake 9: Confusing pair.first and pair.second

Example:

`pair<string, int> student = {"Alice", 90};`

Then:

- student.first  // "Alice"

- student.second // 90

Do not mix them up.

### Mistake 10: Forgetting Semicolon After Struct Definition

Wrong:

```cpp
struct Student {
    string name;
    int marks
}

```

Correct:

```cpp
struct Student {
    string name;
    int marks;
};

```

Notice:

- semicolon after each member

- semicolon after closing brace of struct

This is a very common beginner error.

## Edge Cases

### Edge Case 1: Empty Vector

`vector<int> nums;`

Valid operations:

```cpp
nums.size()   // 0
nums.empty()  // true
nums.push_back(5);

```

Invalid operations:

- nums[0]

- nums.front()

- nums.back()

Always check:

```cpp
if (!nums.empty()) {
    cout << nums[0];
}

```

### Edge Case 2: One Element

`vector<int> nums = {42};`

Valid:

- nums[0]

- nums.front()

- nums.back()

Here:

`front() and back() both refer to the same element`

### Edge Case 3: Sorting Empty Vector

- vector<int> nums;

- sort(nums.begin(), nums.end());

This is safe.

Nothing happens because there are no elements.

### Edge Case 4: Reversing Empty or Single-Element Vector

Both are safe:

`reverse(nums.begin(), nums.end());`

No crash.

### Edge Case 5: Duplicate Values in Pairs

When sorting pairs:

- (1, 5)

- (1, 2)

- (1, 9)

Default order becomes:

- (1, 2)

- (1, 5)

- (1, 9)

Because first values are equal, second values decide order.

### Edge Case 6: Large Vector

Vectors can grow large, but memory is limited.

If you read:

- int n = 1000000000;

- vector<int> nums(n);

this may fail because it tries to allocate too much memory.

In DSA, constraints matter.

You will learn to read constraints more deeply in Chapter 19.

## Guided Practice

### Problem

Write a program that:

- Reads an integer n.

- Reads n integers into a vector.

- Sorts the vector.

- Prints the largest element.

### Step 1: Identify Input and Output

Input:

- n

- n integers

**Output:**

`largest integer`

### Step 2: Choose Tools

Use:

- vector<int> to store numbers

- sort to arrange them

- last element after sorting as maximum

### Step 3: Algorithm

- 1. Read n

- 2. Create vector nums of size n

- 3. Read n values into nums

- 4. Sort nums

- 5. Print nums[n - 1]

### Step 4: Code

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

    cout << nums[n - 1] << endl;

    return 0;
}


```
### Test

Input:

- 5

- 3 9 1 7 2

After sorting:

`1 2 3 7 9`

**Output:**

`9`

### Edge Case

If `n = 0`, then:

`nums[n - 1]`

becomes:

`nums[-1]`

which is invalid.

So add a check:

```cpp
if (n == 0) {
    cout << "No elements" << endl;
    return 0;
}

```

Better full version:

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;

    if (n == 0) {
        cout << "No elements" << endl;
        return 0;
    }

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    sort(nums.begin(), nums.end());

    cout << nums[n - 1] << endl;

    return 0;
}

```

This teaches an important habit:

Always handle empty input before accessing elements.

## Independent Practice

Try these yourself first.

### Practice 1: Vector Sum and Average

Write a program that:

- Reads n.

- Reads n integers into a vector.

- Prints the sum.

- Prints the average as a double.

Example input:

- 4

- 10 20 30 40

Expected output:

```cpp
Sum: 100
Average: 25
 Hint 1 Use a range-based loop to compute sum. Hint 2 Average = sum / (double)n Solution #include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    int sum = 0;

    for (int x : nums) {
        sum += x;
    }

    double average = 0;

    if (n > 0) {
        average = sum / (double)n;
    }

    cout << "Sum: " << sum << endl;
    cout << "Average: " << average << endl;

    return 0;
}

```

### Practice 2: Pair Input and Output

Write a program that:

- Reads two integers x and y.

- Stores them in a pair<int, int>.

- Prints them as:

`( x , y )`

Example input:

`3 7`

Expected output:

```cpp
( 3 , 7 )
 Solution #include <iostream>
#include <utility>
using namespace std;

int main() {
    int x, y;
    cin >> x >> y;

    pair<int, int> p = {x, y};

    cout << "( " << p.first << " , " << p.second << " )" << endl;

    return 0;
}

```

### Practice 3: Sort Vector in Descending Order

Write a program that:

- Reads n.

- Reads n integers into a vector.

- Sorts the vector in descending order.

- Prints the sorted vector.

Example input:

- 5

- 3 9 1 7 2

Expected output:

```cpp
9 7 3 2 1
 Hint You can sort ascending and then reverse, or use a comparator. Solution using reverse #include <iostream>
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
    reverse(nums.begin(), nums.end());

    for (int x : nums) {
        cout << x << " ";
    }

    cout << endl;

    return 0;
}

```

## Challenge Problems

These require combining multiple tools.

### Challenge 1: Count Frequencies Using a Vector

Suppose numbers are in the range `0` to `9`.

Write a program that:

- Reads n.

- Reads n digits into a vector.

- Counts how many times each digit appears.

- Prints frequencies from 0 to 9.

Example input:

- 7

- 1 2 1 3 2 1 0

Expected output:

```cpp
0: 1
1: 3
2: 2
3: 1
4: 0
5: 0
6: 0
7: 0
8: 0
9: 0
 Hint 1 Create a frequency vector of size 10 initialized to 0. Hint 2 For each number x, do freq[x]++. Solution #include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> freq(10, 0);

    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;

        if (x >= 0 && x <= 9) {
            freq[x]++;
        }
    }

    for (int i = 0; i < 10; i++) {
        cout << i << ": " << freq[i] << endl;
    }

    return 0;
}

```

This is an early form of hashing, which is very important in DSA.

### Challenge 2: Sort Students by Marks

Write a program that:

- Defines a struct Student with name and marks.

- Reads n students.

- Stores them in a vector.

- Sorts them by marks in descending order.

- Prints names and marks.

Example input:

- 3

- Alice 90

- Bob 85

- Charlie 95

Expected output:

```cpp
Charlie 95
Alice 90
Bob 85
 Solution #include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Student {
    string name;
    int marks;
};

bool compareStudents(const Student& a, const Student& b) {
    return a.marks > b.marks;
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
        cout << s.name << " " << s.marks << endl;
    }

    return 0;
}

```

This pattern is extremely useful in DSA.

### Challenge 3: Store Points and Sort by Distance from Origin

Define a struct:

```cpp
struct Point {
    int x;
    int y;
};

```

Read `n` points.

Sort them by increasing value of:

`x^2 + y^2`

This is distance squared from origin.

No need to compute square root.

Example input:

- 3

- 3 4

- 1 1

- 0 5

Values:

- (3,4) -> 9 + 16 = 25

- (1,1) -> 1 + 1 = 2

- (0,5) -> 0 + 25 = 25

Output should place `(1,1)` first. For ties, any order may be acceptable unless specified.

```cpp
Solution #include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Point {
    int x;
    int y;
};

int distanceSquared(const Point& p) {
    return p.x * p.x + p.y * p.y;
}

bool comparePoints(const Point& a, const Point& b) {
    return distanceSquared(a) < distanceSquared(b);
}

int main() {
    int n;
    cin >> n;

    vector<Point> points(n);

    for (int i = 0; i < n; i++) {
        cin >> points[i].x >> points[i].y;
    }

    sort(points.begin(), points.end(), comparePoints);

    for (const Point& p : points) {
        cout << "(" << p.x << ", " << p.y << ") ";
    }

    cout << endl;

    return 0;
}

```

This combines:

- struct

- vector

- function

- const reference

- custom sort comparator

Excellent DSA preparation.

## Debugging Practice

Find and fix the bugs.

### Debugging 1

This program is supposed to print all elements of a vector.

```cpp
#include <iostream>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3};

    for (int i = 0; i <= nums.size(); i++) {
        cout << nums[i] << " ";
    }

    return 0;
}
 Answer
```

Problem:

`i <= nums.size()` causes out-of-bounds access.

If size is 3, valid indexes are 0, 1, 2.

Fix:

`for (int i = 0; i < nums.size(); i++)`

Also need:

`#include <vector>`

### Debugging 2

This function is supposed to double all elements, but it does not.

```cpp
#include <iostream>
#include <vector>
using namespace std;

void doubleAll(vector<int> nums) {
    for (int& x : nums) {
        x = x * 2;
    }
}

int main() {
    vector<int> nums = {1, 2, 3};

    doubleAll(nums);

    for (int x : nums) {
        cout << x << " ";
    }

    return 0;
}

```

Expected:

`2 4 6`

Actual:

- 1 2 3

- Answer

Problem:

The function parameter is pass by value:

`vector<int> nums`

So it modifies a copy.

Fix:

`void doubleAll(vector<int>& nums)`

Now original vector is modified.

### Debugging 3

This program is supposed to print the first element, but it crashes when input is empty.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums;

    cout << nums[0] << endl;

    return 0;
}
 Answer
```

Problem:

Accessing `nums[0]` when vector is empty.

Fix:

```cpp
if (!nums.empty()) {
    cout << nums[0] << endl;
} else {
    cout << "Vector is empty" << endl;
}

```

### Debugging 4

This struct has syntax errors.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Student {
    string name
    int marks
};

int main() {
    Student s = {"Alice", 90};
    cout << s.name;
    return 0;
}
 Answer
```

Problem:

Missing semicolons after members.

Fix:

```cpp
struct Student {
    string name;
    int marks;
};

```

### Debugging 5

This program tries to sort but fails to compile.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {5, 2, 8};

    sort(nums.begin(), nums.end());

    return 0;
}
 Answer
```

Problem:

Missing header:

`#include <algorithm>`

Fix:

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

```

### Debugging 6

This range-based loop is supposed to add 1 to each element, but it does not.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3};

    for (int x : nums) {
        x++;
    }

    for (int x : nums) {
        cout << x << " ";
    }

    return 0;
}

```

Expected:

`2 3 4`

Actual:

- 1 2 3

- Answer

Problem:

`x` is a copy.

Fix:

```cpp
for (int& x : nums) {
    x++;
}

```

## Predict the Output

Try these without running the code.

### Question 1

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums;

    nums.push_back(5);
    nums.push_back(10);
    nums.pop_back();

    cout << nums.size() << " " << nums[0];

    return 0;
}
 Answer
```

After pushes:

`[5, 10]`

After `pop_back()`:

`[5]`

Size is 1, `nums[0]` is 5.

**Output:**

`1 5`

### Question 2

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {4, 1, 3, 2};

    sort(nums.begin(), nums.end());
    reverse(nums.begin(), nums.end());

    for (int x : nums) {
        cout << x << " ";
    }

    return 0;
}
 Answer
```

After sort:

`1 2 3 4`

After reverse:

`4 3 2 1`

**Output:**

`4 3 2 1`

### Question 3

```cpp
#include <iostream>
#include <utility>
using namespace std;

int main() {
    pair<int, string> p;

    p.first = 10;
    p.second = "C++";

    cout << p.second << " " << p.first;

    return 0;
}
 Answer
```

**Output:**

`C++ 10`

### Question 4

```cpp
#include <iostream>
#include <vector>
using namespace std;

void change(vector<int>& nums) {
    nums[0] = 100;
}

int main() {
    vector<int> nums = {1, 2, 3};

    change(nums);

    cout << nums[0] << " " << nums[1];

    return 0;
}
 Answer
```

The function receives a reference, so original vector changes.

**Output:**

`100 2`

### Question 5

```cpp
#include <iostream>
#include <vector>
using namespace std;

void change(vector<int> nums) {
    nums[0] = 100;
}

int main() {
    vector<int> nums = {1, 2, 3};

    change(nums);

    cout << nums[0] << " " << nums[1];

    return 0;
}
 Answer
```

The function receives a copy, so original vector does not change.

**Output:**

`1 2`

## Convert Logic to Code

Plain English logic:

- 1. Read an integer n.

- 2. Create a vector of size n.

- 3. Read n integers into the vector.

- 4. Print the vector in reverse order using indexes.

Convert to C++.

```cpp
Solution #include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    for (int i = n - 1; i >= 0; i--) {
        cout << nums[i] << " ";
    }

    cout << endl;

    return 0;
}

```

## Convert Code to Logic

Here is C++ code:

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {5, 2, 5, 1};

    sort(nums.begin(), nums.end());

    int target = 5;
    bool found = false;

    for (int x : nums) {
        if (x == target) {
            found = true;
            break;
        }
    }

    cout << found << endl;

    return 0;
}

```

Describe what it does in plain English.

Answer

The program:

- Creates a vector {5, 2, 5, 1}.

- Sorts it into {1, 2, 5, 5}.

- Searches for the value 5.

- If found, sets found to true and stops.

- Prints found.

Since `5` exists, it prints:

`1`

because `true` is printed as `1` by default.

## Think Before You Code

For each problem below, first decide:

- Should I use array or vector?

- Do I need indexes?

- Should I pass by value, reference, or const reference?

- Do I need to sort?

- Should I use pair or struct?

- What edge cases must I handle?

### Problem 1: Dynamic List of Numbers

You need to read an unknown number of values until the user enters `-1`, then print their sum.

Question:

Should you use fixed array or vector?

Answer:

Use `vector`, because you do not know how many valid values the user will enter.

### Problem 2: Print Without Modifying

You need a function to print a large vector.

Question:

What parameter type should you use?

Answer:

`const vector<int>& nums`

because you do not want to copy or modify.

### Problem 3: Store Name and Age

You need to store a person’s name and age together.

Question:

Use pair or struct?

Answer:

Either can work, but struct is clearer:

```cpp
struct Person {
    string name;
    int age;
};

```

`pair<string, int>` is possible, but `.first` and `.second` are less readable.

### Problem 4: Sort Coordinates by X

You have many points `(x, y)` and need to sort by `x`.

Question:

Use vector of pairs or vector of structs?

Answer:

Both can work.

If you only need two integers and default sorting by `x` then `y`, `pair<int, int>` is convenient.

If you want named fields `x` and `y`, struct is clearer.

## Mini Project: Simple Contact List Using Vector and Struct

### Goal

Build a small contact list program.

### Requirements

- Define a struct:

```cpp
struct Contact {
    string name;
    string phone;
};


- Allow user to:

- add contact

- display all contacts

- exit

- Use a vector to store contacts.

- Use a menu loop.

```
### Sample Run

- 1. Add contact

- 2. Display contacts

- 3. Exit

- Enter choice: 1

- Enter name: Alice

- Enter phone: 12345

- 1. Add contact

- 2. Display contacts

- 3. Exit

- Enter choice: 2

- Alice : 12345

- 1. Add contact

- 2. Display contacts

- 3. Exit

- Enter choice: 3

- Goodbye

### Code
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Contact {
    string name;
    string phone;
};

void addContact(vector<Contact>& contacts) {
    Contact c;

    cout << "Enter name: ";
    cin >> c.name;

    cout << "Enter phone: ";
    cin >> c.phone;

    contacts.push_back(c);

    cout << "Contact added." << endl;
}

void displayContacts(const vector<Contact>& contacts) {
    if (contacts.empty()) {
        cout << "No contacts." << endl;
        return;
    }

    for (const Contact& c : contacts) {
        cout << c.name << " : " << c.phone << endl;
    }
}

int main() {
    vector<Contact> contacts;

    int choice;

    do {
        cout << "\n1. Add contact\n";
        cout << "2. Display contacts\n";
        cout << "3. Exit\n";
        cout << "Enter choice: ";
        cin >> choice;

        if (choice == 1) {
            addContact(contacts);
        } else if (choice == 2) {
            displayContacts(contacts);
        } else if (choice == 3) {
            cout << "Goodbye" << endl;
        } else {
            cout << "Invalid choice" << endl;
        }

    } while (choice != 3);

    return 0;
}


### What This Project Teaches

This combines:

- struct

- vector

- functions

- pass by reference

- const reference

- menu loop

- empty collection handling

- dynamic data storage

This is exactly the kind of practical C++ thinking DSA requires.

## Self-Check

Answer these mentally.

- What is the main difference between an array and a vector?

- How do you add an element to the end of a vector?

- What is the valid index range for a vector of size n?

- Why is const vector<int>& useful in a function parameter?

- What is the difference between pair<int, int> and struct Point { int x; int y; };?

- How do you sort a vector in ascending order?

- How do you reverse a vector?

- Why does for (int x : nums) not modify the original vector?

- How do you fix it so that it modifies the original vector?

- What header is required for sort and reverse?

## Mastery Test

Attempt these without looking back.

### Part 1: Conceptual Questions

- Explain vector in simple words.

- Explain pair in simple words.

- Explain struct in simple words.

- Why should you avoid passing large vectors by value?

- What does const mean in a function parameter?

### Part 2: Predict the Output

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {3, 1, 4};

    nums.push_back(2);
    sort(nums.begin(), nums.end());

    for (int x : nums) {
        cout << x << " ";
    }

    return 0;
}
 Answer
```

After push:

`[3, 1, 4, 2]`

After sort:

`[1, 2, 3, 4]`

**Output:**

`1 2 3 4`

### Part 3: Find the Bug

```cpp
#include <iostream>
#include <vector>
using namespace std;

void addOne(vector<int> nums) {
    for (int& x : nums) {
        x++;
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

Expected:

`2 3 4`

Actual:

- 1 2 3

- Answer

Problem:

Parameter is pass by value:

`vector<int> nums`

Fix:

`void addOne(vector<int>& nums)`

### Part 4: Write Code

Write a program that:

- Reads n.

- Reads n integers into a vector.

- Sorts the vector.

- Prints the second smallest element.

Assume `n >= 2`.

Example input:

- 5

- 5 1 3 2 4

Expected output:

```cpp
2
 Solution #include <iostream>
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

    cout << nums[1] << endl;

    return 0;
}

```

**Note:**

If duplicates are possible and the problem asks for second distinct smallest, this solution may need adjustment. But for this basic version, assuming normal second element after sorting is fine.

### Part 5: Struct Practice

Define a struct `Item` with:

- string name;

- int price;

Create a vector of 3 items, sort them by price ascending, and print names.

Example input:

- Pen 10

- Book 5

- Bag 20

Expected output:

```cpp
Book
Pen
Bag
 Solution #include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Item {
    string name;
    int price;
};

bool compareByPrice(const Item& a, const Item& b) {
    return a.price < b.price;
}

int main() {
    vector<Item> items(3);

    for (int i = 0; i < 3; i++) {
        cin >> items[i].name >> items[i].price;
    }

    sort(items.begin(), items.end(), compareByPrice);

    for (const Item& item : items) {
        cout << item.name << endl;
    }

    return 0;
}

```

### Part 6: Edge Case Handling

Write a function:

`int getFirst(const vector<int>& nums)`

That returns the first element if the vector is not empty, otherwise returns `-1`.

- Solution int getFirst(const vector<int>& nums) {

- if (nums.empty()) {

- return -1;

- }

- return nums[0];

- }

## DSA Connection

The tools in this chapter are used constantly in DSA.

### 1. Vector

You will use `vector` for:

- storing input arrays

- adjacency lists for graphs

- dynamic programming tables

- result lists

- sliding windows

- two-pointer arrays

Example:

`vector<int> arr(n);`

### 2. Pair

You will use `pair` for:

- coordinates

- edges

- intervals

- index-value storage

- sorting by one attribute while carrying another

Example:

`vector<pair<int, int>> intervals;`

### 3. Struct

You will use `struct` for:

- tree nodes

- graph edges

- list nodes

- records

- custom objects with named fields

Example:

struct Node {

int data;

Node* next;

};

This will appear when you study linked lists.

### 4. Sort

Many DSA solutions begin with sorting.

Examples:

- interval scheduling

- merging intervals

- sweep line algorithms

- sorting by frequency

- preparing data for binary search

### 5. Const Reference

Efficient DSA code often passes large containers like this:

`void solve(const vector<int>& nums)`

This avoids copying and prevents accidental modification.

### 6. Range-Based Loop

Modern C++ DSA code often uses:

`for (int x : nums)`

or:

`for (const auto& x : nums)`

You do not need `auto` deeply yet, but range-based loops are worth using when indexes are not needed.

## Learning Objectives (recorded)

- In Chapter 16, you learned how to think about efficiency: constant work, linear work, and quadratic work. Now we will add practical C++ tools that make DSA easier to write and understand.
- By the end of this chapter, you will understand:
- why vector is more flexible than a fixed-size array
- how to create, fill, access, resize, and traverse a vector
- how to use pair to store two related values together
- how to use references safely in functions
- how const prevents accidental modification
- how to use range-based for loops
- how to use basic functions from <algorithm>:
- sort
- reverse
- min

## Key Takeaways (recorded)

- This chapter introduced the practical C++ tools you will use constantly in DSA.
- You learned:
- vector is a dynamic array that can grow and shrink
- pair stores two related values
- struct groups named values into a custom type
- references avoid copying large objects
- const prevents accidental modification
- range-based loops make traversal cleaner
- <algorithm> provides useful functions like sort, reverse, min, max, and swap
- basic class knowledge helps, but struct is often enough for early DSA

## Self-Assessment (recorded)

- vector: A Dynamic Array
- Why vector Is Useful in DSA
- pair: Two Values Together
- References in DSA Code
- const: Do Not Modify This
- Range-Based for Loop
- Basic <algorithm> Tools
- struct: Group Related Data
- Basic class Idea
- Vector

