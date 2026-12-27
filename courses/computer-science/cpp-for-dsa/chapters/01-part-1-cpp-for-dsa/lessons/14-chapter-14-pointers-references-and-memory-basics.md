---
lesson_id: CPP-FOR-DSA-CH01-L14
title: "Chapter 14 — Pointers, References, and Memory Basics"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 33
order: 14
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-14-pointers-references-and-memory-basics"
---

**Summary.** Pointers and references are one of the biggest “fear factors” for beginners.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 13, you learned how to process strings character by character. Now we will look “under the hood” of variables, arrays, and functions.
- By the end of this chapter, you will understand:
- what memory is at a beginner-friendly level
- what a memory address is
- what a pointer is
- how to use the address-of operator &
- how to use the dereference operator *
- how to declare and initialize pointer variables
- how to modify a variable through a pointer
- what a reference is
- how references differ from pointers
- how pass by reference actually works

---

# Chapter 14 — Pointers, References, and Memory Basics

## Why This Matters for DSA

Pointers and references are one of the biggest “fear factors” for beginners.

But you do not need to master every advanced pointer topic right now.

You only need to understand these ideas:

- A variable lives somewhere in memory.

- A pointer stores the address of another variable.

- Dereferencing a pointer means “go to that address and use the value there.”

- A reference is a safer alias for an existing variable.

- When a function receives a pointer or reference, it can modify the original data.

This understanding becomes essential when you study:

- linked lists

- trees

- graphs

- dynamic memory allocation

- efficient passing of large data

- iterator-like concepts

- node-based data structures

For example, a linked list node is basically:

```cpp
struct Node {
    int data;
    Node* next;
};

```

That `Node* next` is a pointer to the next node.

If pointers feel like magic now, linked lists will feel terrifying later.

This chapter removes the magic.

## Prerequisite

Chapters 1–13:

- Variables

- Functions

- Pass by value

- Arrays

- Strings

- Basic debugging

You already know that functions can receive arguments and return values.

Now you will learn how functions can receive access to the original variables.

## Start With Intuition

Imagine a city.

Each house has:

- an address, such as 123 Main Street

- something inside it, such as a person

In programming:

- the house is a variable

- the person inside is the value

- the address is the memory address

Now suppose you have a piece of paper with `123 Main Street` written on it.

That paper is not the house.

It is not the person inside.

It only tells you where to find the house.

A pointer is like that piece of paper.

It stores an address.

If you want to know who is inside the house, you go to that address.

That action is called dereferencing.

## Core Concept

### 1. Memory and Addresses

When your program runs, variables are stored in memory.

Memory can be imagined as a long row of numbered boxes.

Each box has an address.

Example:

Address      Variable      Value

-------------------------------

1000         x             10

1004         y             20

1008         age           25

The exact addresses in your real program will be different.

They may even change every time you run the program.

The important idea is:

Every variable has an address in memory.

### 2. The Address-of Operator &

In C++, you can ask for the address of a variable using `&`.

- int x = 10;

- cout << &x;

This prints the memory address of `x`.

Example possible output:

`0x7ffee4b3d9ac`

Your output will be different.

Important:

`&x`

means:

Give me the address of variable `x`.

### 3. What Is a Pointer?

A pointer is a variable that stores an address.

If `x` is an integer variable, then a pointer to `x` is declared like this:

`int* p = &x;`

Read it as:

`p` is a pointer to an integer, and it stores the address of `x`.

Memory picture:

Address      Variable      Value

-------------------------------

1000         x             10

2000         p             1000

So:

`p`

is the address `1000`.

And:

`*p`

is the value stored at address `1000`, which is `10`.

### 4. The Dereference Operator *

The symbol `*` has two different meanings depending on context.

#### Meaning 1: Declaring a pointer

`int* p;`

Here, `*` is part of the type.

It means:

`p` is a pointer to int.

#### Meaning 2: Dereferencing a pointer

`cout << *p;`

Here, `*` is an operator.

It means:

Go to the address stored in `p`, and access the value there.

Example:

```cpp
int x = 10;
int* p = &x;

cout << p;   // prints address of x
cout << *p;  // prints value of x

```

This distinction is extremely important.

### 5. Modifying Through a Pointer

Because a pointer knows where another variable lives, you can change that variable through the pointer.

int x = 10;

int* p = &x;

*p = 20;

cout << x; // 20

What happened?

`*p = 20;`

means:

Go to the address stored in `p`, and put `20` there.

Since `p` stores the address of `x`, `x` becomes `20`.

### 6. Null Pointers

A pointer should normally point to a valid object.

But sometimes you may want a pointer that points to nothing.

Use `nullptr`.

`int* p = nullptr;`

This means:

`p` is currently not pointing to any valid variable.

Before dereferencing a pointer, it is often wise to check:

if (p != nullptr) {

cout << *p;

}

Dereferencing a null pointer causes undefined behavior, often a crash.

### 7. References

A reference is an alias for an existing variable.

- int x = 10;

- int& r = x;

Now `r` is another name for `x`.

They are not two separate boxes.

They are two labels for the same box.

x and r

+------+

|  10  |

+------+

If you change `r`, `x` changes.

- r = 20;

- cout << x; // 20

If you change `x`, `r` changes.

- x = 30;

- cout << r; // 30

A reference must be initialized when declared.

This is invalid:

`int& r;`

A reference must refer to something.

### 8. Pointers vs References

Both can be used to modify original variables.

But they are different.

| Feature | Pointer | Reference |
| --- | --- | --- |
| Stores address? | Yes | No, it is an alias |
| Can be null? | Yes | Normally no |
| Can be reseated? | Yes | No |
| Syntax to access value | *p | direct use |
| Safer for beginners? | Less safe | More safe |
| Useful for low-level structures? | Yes | Sometimes |

Example of pointer reseating:

int x = 10;

int y = 20;

int* p = &x;

p = &y; // now p points to y

Example of reference reseating:

int x = 10;

int y = 20;

int& r = x;

r = y; // this does NOT make r refer to y

// this assigns value of y to x

This is a very important difference.

Once a reference is bound to a variable, it stays bound to that variable.

## Important Terminology

### Memory

The place where running programs store variables and data.

### Address

A number that identifies a location in memory.

### Pointer

A variable that stores an address.

### Dereference

Accessing the value at the address stored in a pointer.

### Reference

An alias for an existing variable.

### Alias

Another name for the same thing.

### Null Pointer

A pointer that does not point to any valid object.

### Indirection

Using a pointer to reach another value indirectly.

## Mental Model

### Pointer Model

- Variable x:

- Address: 1000

- Value:   10

- Pointer p:

- Address: 2000

- Value:   1000

Diagram:

- p

- +--------+

- |  1000  |

- +--------+

- |

- | points to

- v

- x

- +------+

- |  10  |

- +------+

So:

- p   // 1000

- *x  // 10

### Reference Model

- int x = 10;

- int& r = x;

Diagram:

- x

- +------+

- |  10  |

- +------+

- ^

- |

- r is another name for x

There is only one box.

## C++ Syntax

### Pointer Declaration

`int* p;`

or:

`int *p;`

Both are valid.

We will use:

`int* p;`

because it emphasizes that the type is “pointer to int”.

### Pointer Initialization

- int x = 10;

- int* p = &x;

### Accessing Pointer Address

`cout << p;`

### Accessing Value Through Pointer

`cout << *p;`

### Modifying Value Through Pointer

`*p = 20;`

### Null Pointer

`int* p = nullptr;`

### Reference Declaration

- int x = 10;

- int& r = x;

### Function Using Reference

```cpp
void increment(int& value) {
    value++;
}

```

Call:

- int n = 5;

- increment(n);

### Function Using Pointer

```cpp
void increment(int* value) {
    if (value != nullptr) {
        (*value)++;
    }
}

```

Call:

- int n = 5;

- increment(&n);

Notice the parentheses:

`(*value)++`

This means:

Increase the value pointed to by `value`.

Without parentheses:

`*value++`

would be confusing and incorrect for this purpose.

## First Example

Let us write a simple pointer program.

```cpp
#include <iostream>
using namespace std;

int main() {
    int age = 25;

    int* ptr = &age;

    cout << "Value of age: " << age << endl;
    cout << "Address of age: " << ptr << endl;
    cout << "Value through pointer: " << *ptr << endl;

    *ptr = 30;

    cout << "After changing through pointer, age = " << age << endl;

    return 0;
}


```
### Possible Output

- Value of age: 25

- Address of age: 0x7ffee3b5a9ac

- Value through pointer: 30

- After changing through pointer, age = 30

The address will be different on your machine.

## Line-by-Line Explanation

`int age = 25;`

Creates an integer variable named `age` with value `25`.

`int* ptr = &age;`

Creates a pointer variable named `ptr`.

`ptr` stores the address of `age`.

`cout << "Value of age: " << age << endl;`

Prints the normal value of `age`.

`cout << "Address of age: " << ptr << endl;`

Prints the address stored in `ptr`.

Since `ptr` contains the address of `age`, this prints the address of `age`.

`cout << "Value through pointer: " << *ptr << endl;`

Dereferences `ptr`.

This means:

Go to the address stored in `ptr` and print the value there.

`*ptr = 30;`

Changes the value at the address stored in `ptr`.

Since that address belongs to `age`, `age` becomes `30`.

## Step-by-Step Execution

Initial memory:

`age = 25`

After:

- int* ptr = &age;

- age lives at address 1000, value 25

- ptr lives at address 2000, value 1000

When we print:

`age`

we get:

`25`

When we print:

`ptr`

we get:

`1000`

When we print:

`*ptr`

we follow the address `1000` and get:

`25`

Then:

`*ptr = 30;`

means:

At address `1000`, store `30`.

So:

`age = 30`

## Dry Run

Let us dry run this code.

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 5;
    int y = 10;

    int* p = &x;

    *p = 7;

    p = &y;

    *p = 9;

    cout << x << " " << y << endl;

    return 0;
}

```

Assume:

- x is at address 1000

- y is at address 1004

- p is at address 2000

### Trace Table

| Step | Code | Meaning | x | y | p stores address |
| --- | --- | --- | --- | --- | --- |
| 1 | int x = 5; | x gets 5 | 5 | - | - |
| 2 | int y = 10; | y gets 10 | 5 | 10 | - |
| 3 | int* p = &x; | p points to x | 5 | 10 | 1000 |
| 4 | *p = 7; | value at p becomes 7 | 7 | 10 | 1000 |
| 5 | p = &y; | p now points to y | 7 | 10 | 1004 |
| 6 | *p = 9; | value at p becomes 9 | 7 | 9 | 1004 |
| 7 | cout << x << " " << y; | print x and y | 7 | 9 | - |

### Final Output

`7 9`

### Key Observation

The pointer `p` first pointed to `x`, then it was changed to point to `y`.

So the second modification affected `y`, not `x`.

## More Examples

Now we build progressively important patterns.

## Example 1: Swap Using Pointers

```cpp
#include <iostream>
using namespace std;

void swapUsingPointers(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 5;
    int y = 10;

    cout << "Before: " << x << " " << y << endl;

    swapUsingPointers(&x, &y);

    cout << "After: " << x << " " << y << endl;

    return 0;
}


```
### Output

- Before: 5 10

- After: 10 5

### Explanation

Inside the function:

- int* a

- int* b

`a` receives the address of `x`.

`b` receives the address of `y`.

Then:

`int temp = *a;`

stores the value of `x` in `temp`.

`*a = *b;`

puts the value of `y` into `x`.

`*b = temp;`

puts the old value of `x` into `y`.

Because the function received addresses, it can modify the original variables.

## Example 2: Swap Using References

```cpp
#include <iostream>
using namespace std;

void swapUsingReferences(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 5;
    int y = 10;

    cout << "Before: " << x << " " << y << endl;

    swapUsingReferences(x, y);

    cout << "After: " << x << " " << y << endl;

    return 0;
}


```
### Output

- Before: 5 10

- After: 10 5

### Explanation

Here:

- int& a

- int& b

mean:

`a` is an alias for the first argument.

`b` is an alias for the second argument.

So inside the function, `a` is literally another name for `x`, and `b` is another name for `y`.

This is usually cleaner than using pointers when you do not need null pointers or reseating.

## Example 3: Pointer vs Reference Syntax Comparison

### Pointer version

```cpp
void incrementByPointer(int* p) {
    if (p != nullptr) {
        (*p)++;
    }
}

```

Call:

- int n = 5;

- incrementByPointer(&n);

### Reference version

```cpp
void incrementByReference(int& r) {
    r++;
}

```

Call:

- int n = 5;

- incrementByReference(n);

Both modify `n`.

The reference version is simpler.

The pointer version allows checking for `nullptr`.

## Example 4: Returning Multiple Values Using References

A function can return only one value directly.

But using references, it can modify multiple variables.

```cpp
#include <iostream>
using namespace std;

void findMinAndMax(int a, int b, int& minVal, int& maxVal) {
    if (a < b) {
        minVal = a;
        maxVal = b;
    } else {
        minVal = b;
        maxVal = a;
    }
}

int main() {
    int x = 8;
    int y = 3;

    int minResult;
    int maxResult;

    findMinAndMax(x, y, minResult, maxResult);

    cout << "Min: " << minResult << endl;
    cout << "Max: " << maxResult << endl;

    return 0;
}


```
### Output

- Min: 3

- Max: 8

### Why This Matters

This is a very common pattern.

Instead of returning a special object, we pass variables by reference and let the function fill them.

Later, you will see similar ideas in DSA functions that modify arrays, nodes, or result containers.

## Example 5: Arrays and Pointers Connection

You already know this function works:

```cpp
void printArray(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
}

```

Behind the scenes, when an array is passed to a function, the function receives access to the original array’s first element.

That is why this modifies the original array:

```cpp
void setFirstToZero(int arr[], int n) {
    if (n > 0) {
        arr[0] = 0;
    }
}

```

Example:

```cpp
#include <iostream>
using namespace std;

void setFirstToZero(int arr[], int n) {
    if (n > 0) {
        arr[0] = 0;
    }
}

int main() {
    int nums[3] = {5, 6, 7};

    setFirstToZero(nums, 3);

    cout << nums[0] << " " << nums[1] << " " << nums[2] << endl;

    return 0;
}


```
### Output

`0 6 7`

You do not need to write pointer syntax here.

But conceptually:

The array passed to the function is not copied element by element.

The function works with the original array data.

This is why array-manipulating functions can modify the caller’s array.

## Common Beginner Mistakes

### Mistake 1: Using an Uninitialized Pointer

Wrong:

- int* p;

- *p = 10;

Problem:

`p` does not point to a valid address yet.

This is dangerous.

Correct:

```cpp
int x;
int* p = &x;
*p = 10;

```

or:

`int* p = nullptr;`

and only dereference after assigning a valid address.

### Mistake 2: Confusing p and *p

Example:

- int x = 10;

- int* p = &x;

Then:

`p`

is the address.

`*p`

is the value.

Wrong:

`cout << p; // prints address`

if you wanted the value.

Correct:

`cout << *p; // prints 10`

### Mistake 3: Assigning Value Instead of Address to Pointer

Wrong:

- int x = 10;

- int* p = x;

Problem:

`p` expects an address, but `x` is a value.

Correct:

`int* p = &x;`

### Mistake 4: Forgetting to Dereference When Modifying

Wrong:

```cpp
void increment(int* p) {
    p++; // this changes the pointer itself, not the value
}

```

Correct:

```cpp
void increment(int* p) {
    (*p)++; // this increases the value pointed to by p
}

```

### Mistake 5: Declaring a Reference Without Initialization

Wrong:

`int& r;`

Correct:

- int x = 10;

- int& r = x;

A reference must be bound to an existing variable immediately.

### Mistake 6: Thinking Reference Reseating Works Like Pointer Reseating

Example:

```cpp
int x = 10;
int y = 20;

int& r = x;
r = y;

```

This does not make `r` refer to `y`.

It assigns the value of `y` to `x`.

So after this:

- x = 20

- y = 20

- r refers to x

If you want reseating behavior, use a pointer.

### Mistake 7: Dereferencing a Null Pointer

Wrong:

- int* p = nullptr;

- cout << *p;

This causes undefined behavior, often a crash.

Correct:

```cpp
int* p = nullptr;

if (p != nullptr) {
    cout << *p;
}

```

### Mistake 8: Returning Pointer to Local Variable

This is dangerous:

```cpp
int* createValue() {
    int x = 10;
    return &x;
}

```

Problem:

`x` is local to the function.

When the function ends, `x` no longer exists.

The returned pointer points to dead memory.

This is called a dangling pointer.

For now, just remember:

Do not return the address of a local variable.

## Edge Cases

### Edge Case 1: Pointer Is Valid but Value Is Garbage

- int x;

- int* p = &x;

`p` is valid.

But `x` is uninitialized.

So:

`cout << *p;`

prints garbage.

Fix:

- int x = 0;

- int* p = &x;

### Edge Case 2: Empty Array Passed to Function

If you write:

```cpp
void process(int arr[], int n) {
    arr[0] = 10;
}

```

and call it with `n = 0`, accessing `arr[0]` is invalid.

Always check:

```cpp
if (n > 0) {
    arr[0] = 10;
}

```

### Edge Case 3: Reference to What?

This is invalid:

`int& r = 10;`

Why?

Because `10` is a temporary literal, not a named variable you can safely alias in this context.

Correct:

- int x = 10;

- int& r = x;

### Edge Case 4: Addresses Change Between Runs

Do not hardcode addresses.

This is meaningless:

`int* p = 0x123456;`

for normal beginner programs.

Addresses are provided by the system at runtime.

## Guided Practice

### Problem

Write a function that takes a pointer to an integer and doubles the value it points to.

Required function:

`void doubleValue(int* p)`

Example:

```cpp
int n = 5;
doubleValue(&n);
cout << n;

```

Expected output:

`10`

### Step 1: Understand

The function receives an address.

It must modify the value at that address.

### Step 2: Safety Check

Before dereferencing, check:

`if (p != nullptr)`

### Step 3: Modify Value

Use:

`*p = (*p) * 2;`

or:

`(*p) *= 2;`

### Solution

```cpp
#include <iostream>
using namespace std;

void doubleValue(int* p) {
    if (p != nullptr) {
        *p = *p * 2;
    }
}

int main() {
    int n = 5;

    doubleValue(&n);

    cout << n << endl;

    return 0;
}

```

**Output:**

`10`

## Independent Practice

Try these yourself first.

### Practice 1: Swap Using References

Write a function:

`void swapValues(int& a, int& b)`

that swaps two integers.

Test it with:

```cpp
int x = 3;
int y = 8;

swapValues(x, y);

cout << x << " " << y << endl;

```

Expected output:

`8 3`
 Hint 1 Use a temporary variable inside the function. Hint 2 Since parameters are references, modifying them modifies the caller’s variables. Solution `#include <iostream>`
`using namespace std;`

`void swapValues(int& a, int& b) {`
`    int temp = a;`
`    a = b;`
`    b = temp;`
`}`

`int main() {`
`    int x = 3;`
`    int y = 8;`

`    swapValues(x, y);`

`    cout << x << " " << y << endl;`

`    return 0;`
`}`

### Practice 2: Function That Returns Two Values Using References

Write a function:

`void computeSumAndProduct(int a, int b, int& sum, int& product)`

That fills `sum` and `product`.

Test with:

```cpp
int s, p;
computeSumAndProduct(4, 5, s, p);

cout << s << " " << p << endl;

```

Expected output:

```cpp
9 20
 Solution #include <iostream>
using namespace std;

void computeSumAndProduct(int a, int b, int& sum, int& product) {
    sum = a + b;
    product = a * b;
}

int main() {
    int s, p;

    computeSumAndProduct(4, 5, s, p);

    cout << s << " " << p << endl;

    return 0;
}

```

## Challenge Problems

### Challenge 1: Find Minimum and Maximum of an Array Using References

Write a function:

`void findMinMax(int arr[], int n, int& minVal, int& maxVal)`

It should set `minVal` and `maxVal` to the minimum and maximum elements of the array.

Assume `n > 0`.

Test with:

```cpp
int nums[5] = {12, 4, 78, 5, 33};

int minVal, maxVal;

findMinMax(nums, 5, minVal, maxVal);

cout << minVal << " " << maxVal << endl;

```

Expected output:

```cpp
4 78
 Hint 1 Initialize minVal and maxVal using arr[0]. Hint 2 Loop from index 1 to n - 1 and update when you find smaller or larger values. Solution #include <iostream>
using namespace std;

void findMinMax(int arr[], int n, int& minVal, int& maxVal) {
    minVal = arr[0];
    maxVal = arr[0];

    for (int i = 1; i < n; i++) {
        if (arr[i] < minVal) {
            minVal = arr[i];
        }

        if (arr[i] > maxVal) {
            maxVal = arr[i];
        }
    }
}

int main() {
    int nums[5] = {12, 4, 78, 5, 33};

    int minVal, maxVal;

    findMinMax(nums, 5, minVal, maxVal);

    cout << minVal << " " << maxVal << endl;

    return 0;
}

```

This problem combines:

- arrays

- loops

- references

- running minimum

- running maximum

Excellent DSA preparation.

### Challenge 2: Implement Your Own swap Using Pointers

Write:

`void mySwap(int* a, int* b)`

Handle null pointers safely.

Test:

```cpp
int x = 10;
int y = 20;

mySwap(&x, &y);

cout << x << " " << y << endl;

```

Expected:

```cpp
20 10
 Solution #include <iostream>
using namespace std;

void mySwap(int* a, int* b) {
    if (a == nullptr || b == nullptr) {
        return;
    }

    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10;
    int y = 20;

    mySwap(&x, &y);

    cout << x << " " << y << endl;

    return 0;
}

```

## Debugging Practice

Find and fix the bugs.

### Debugging 1

This program is supposed to print `10`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int* p = &x;

    cout << p << endl;

    return 0;
}
 Answer
```

Problem:

`p` prints the address, not the value.

Fix:

`cout << *p << endl;`

### Debugging 2

This function is supposed to increment `n`.

```cpp
#include <iostream>
using namespace std;

void increment(int* p) {
    p++;
}

int main() {
    int n = 5;
    increment(&n);

    cout << n << endl;

    return 0;
}

```

Expected:

`6`

Actual may be surprising.

Answer

Problem:

`p++;`

changes the pointer itself, not the value pointed to.

Fix:

`(*p)++;`

Correct function:

```cpp
void increment(int* p) {
    if (p != nullptr) {
        (*p)++;
    }
}

```

### Debugging 3

This reference declaration is invalid.

```cpp
#include <iostream>
using namespace std;

int main() {
    int& r;
    r = 10;

    cout << r << endl;

    return 0;
}
 Answer
```

Problem:

References must be initialized when declared.

Fix:

- int x = 10;

- int& r = x;

Corrected:

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int& r = x;

    cout << r << endl;

    return 0;
}

```

### Debugging 4

This program is supposed to swap using references, but it does not.

```cpp
#include <iostream>
using namespace std;

void swapValues(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 1;
    int y = 2;

    swapValues(x, y);

    cout << x << " " << y << endl;

    return 0;
}

```

Expected:

`2 1`

Actual:

- 1 2

- Answer

Problem:

The function uses pass by value.

Fix:

`void swapValues(int& a, int& b)`

Corrected:

```cpp
#include <iostream>
using namespace std;

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 1;
    int y = 2;

    swapValues(x, y);

    cout << x << " " << y << endl;

    return 0;
}

```

## Predict the Output

Try these without running the code.

### Question 1

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 5;
    int* p = &x;

    *p = *p + 3;

    int& r = x;
    r = 2;

    cout << x << " " << *p << " " << r << endl;

    return 0;
}
 Answer
```

Step by step:

- x = 5

- p points to x

- *p = 5 + 3 = 8

- so x becomes 8

- r is reference to x

- r = 2, so x becomes 2

Final:

- x = 2

- *p = 2

- r = 2

**Output:**

`2 2 2`

### Question 2

```cpp
#include <iostream>
using namespace std;

void change(int* p) {
    *p = 100;
}

int main() {
    int x = 5;
    change(&x);

    cout << x << endl;

    return 0;
}
 Answer
```

The function receives the address of `x` and modifies the value there.

**Output:**

`100`

### Question 3

```cpp
#include <iostream>
using namespace std;

void change(int p) {
    p = 100;
}

int main() {
    int x = 5;
    change(x);

    cout << x << endl;

    return 0;
}
 Answer
```

This is pass by value.

The function modifies its local copy `p`.

Original `x` remains unchanged.

**Output:**

`5`

### Question 4

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 1;
    int b = 2;

    int* p = &a;
    int* q = &b;

    int* temp = p;
    p = q;
    q = temp;

    cout << *p << " " << *q << endl;

    return 0;
}
 Answer
```

Initially:

- p points to a

- q points to b

After swapping pointers:

- p points to b

- q points to a

So:

- *p = 2

- *q = 1

**Output:**

`2 1`

Important:

The values of `a` and `b` did not change.

Only the pointers changed.

## Convert Logic to Code

Plain English logic:

- 1. Create an integer variable n with value 7.

- 2. Create a pointer p that points to n.

- 3. Increase the value pointed to by p by 5.

- 4. Print n.

Convert to C++.

```cpp
Solution #include <iostream>
using namespace std;

int main() {
    int n = 7;
    int* p = &n;

    *p = *p + 5;

    cout << n << endl;

    return 0;
}

```

**Output:**

`12`

## Convert Code to Logic

Here is C++ code:

```cpp
#include <iostream>
using namespace std;

void update(int& x) {
    x = x * 2;
}

int main() {
    int value = 4;
    update(value);

    cout << value << endl;

    return 0;
}

```

Describe what it does in plain English.

Answer

The program creates an integer variable `value` with initial value `4`.

It calls the function `update`, passing `value` by reference.

Inside the function, the original variable is doubled.

So `value` becomes `8`.

The program prints:

`8`

## Think Before You Code

For each scenario, decide whether to use pass by value, pointer, or reference.

### Scenario 1

You want a function to calculate the square of a number and return it, but the original number should not change.

Best choice:

`pass by value and return result`

Example:

```cpp
int square(int x) {
    return x * x;
}

```

### Scenario 2

You want a function to swap two variables.

Best choice:

`pass by reference or pass by pointer`

Reference is usually cleaner:

`void swap(int& a, int& b)`

### Scenario 3

You want a function to optionally receive no object at all.

Best choice:

`pointer`

Because pointers can be `nullptr`.

References cannot normally be null.

### Scenario 4

You want to pass a large array to a function without copying all elements.

Best choice:

`array parameter, which internally behaves like a pointer to first element`

Example:

`void process(int arr[], int n)`

## Mini Project: Pointer-Based Menu Modifier

### Goal

Create a small program that maintains a integer `health` and modifies it using pointer-based functions.

### Requirements

Implement functions:

- void takeDamage(int* health, int amount)

- void heal(int* health, int amount)

Rules:

- takeDamage reduces health by amount.

- Health should never go below 0.

- heal increases health by amount.

- Health should never go above 100.

- Functions should safely handle nullptr.

Test:

```cpp
int health = 50;

takeDamage(&health, 20);
heal(&health, 10);
takeDamage(&health, 100);
heal(&health, 50);

cout << health << endl;

```

Expected final health:

`50`

Let us trace:

- start 50

- damage 20 -> 30

- heal 10 -> 40

- damage 100 -> 0

- heal 50 -> 50

### Solution

```cpp
#include <iostream>
using namespace std;

void takeDamage(int* health, int amount) {
    if (health == nullptr || amount < 0) {
        return;
    }

    *health = *health - amount;

    if (*health < 0) {
        *health = 0;
    }
}

void heal(int* health, int amount) {
    if (health == nullptr || amount < 0) {
        return;
    }

    *health = *health + amount;

    if (*health > 100) {
        *health = 100;
    }
}

int main() {
    int health = 50;

    takeDamage(&health, 20);
    heal(&health, 10);
    takeDamage(&health, 100);
    heal(&health, 50);

    cout << health << endl;

    return 0;
}


```
### What This Project Teaches

This combines:

- pointers

- null checks

- modifying original variables

- boundary clamping

- function decomposition

These are practical patterns used in larger programs.

## Self-Check

Answer these mentally.

- What is the difference between x, &x, and *p?

- If int* p = &x;, what does p store?

- What does *p = 10; do?

- Why must a reference be initialized immediately?

- Can a pointer be null?

- Can a reference be reseated like a pointer?

- What is the difference between swapping values and swapping pointers?

- Why is dereferencing an uninitialized pointer dangerous?

- Why can a function modify an array passed to it?

- When would you prefer reference over pointer?

## Mastery Test

Attempt these without looking back.

### Part 1: Conceptual Questions

- Explain pointer in simple words.

- Explain reference in simple words.

- What is the difference between int* p = &x; and int& r = x;?

- What does nullptr mean?

- Why should you avoid returning &localVariable from a function?

### Part 2: Predict the Output

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 20;

    int* p = &a;
    int* q = &b;

    *p = *p + *q;
    *q = *p - *q;
    *p = *p - *q;

    cout << a << " " << b << endl;

    return 0;
}
 Answer
```

Initial:

- a = 10

- b = 20

- p points to a

- q points to b

Line:

`*p = *p + *q;`

Means:

`a = a + b = 10 + 20 = 30`

Now:

- a = 30

- b = 20

Line:

`*q = *p - *q;`

Means:

`b = a - b = 30 - 20 = 10`

Now:

- a = 30

- b = 10

Line:

`*p = *p - *q;`

Means:

`a = a - b = 30 - 10 = 20`

Final:

- a = 20

- b = 10

**Output:**

`20 10`

This is the arithmetic swap trick using pointers.

### Part 3: Find the Bug

```cpp
#include <iostream>
using namespace std;

void setValue(int* p) {
    p = 100;
}

int main() {
    int x = 5;
    setValue(&x);

    cout << x << endl;

    return 0;
}

```

Expected:

`100`

Actual:

- 5

- Answer

Problem:

`p = 100;`

tries to make the pointer itself store the number `100`, which is wrong.

To modify the pointed-to value, use:

`*p = 100;`

Corrected:

```cpp
void setValue(int* p) {
    if (p != nullptr) {
        *p = 100;
    }
}

```

### Part 4: Write Code

Write a function:

`void makePositive(int& x)`

That converts a negative number to positive.

If `x` is already positive or zero, leave it unchanged.

Test:

```cpp
int n = -7;
makePositive(n);
cout << n << endl;

```

Expected:

```cpp
7
 Solution #include <iostream>
using namespace std;

void makePositive(int& x) {
    if (x < 0) {
        x = -x;
    }
}

int main() {
    int n = -7;
    makePositive(n);

    cout << n << endl;

    return 0;
}

```

### Part 5: Write Pointer Version

Rewrite the previous function using a pointer:

`void makePositivePointer(int* p)`

Handle `nullptr`.

```cpp
Solution #include <iostream>
using namespace std;

void makePositivePointer(int* p) {
    if (p != nullptr && *p < 0) {
        *p = -*p;
    }
}

int main() {
    int n = -7;
    makePositivePointer(&n);

    cout << n << endl;

    return 0;
}

```

### Part 6: Array and Reference Combination

Write a function:

`void addBonus(int arr[], int n, int bonus)`

That adds `bonus` to every element of the array.

Test:

```cpp
int nums[4] = {10, 20, 30, 40};
addBonus(nums, 4, 5);

for (int i = 0; i < 4; i++) {
    cout << nums[i] << " ";
}

```

Expected:

```cpp
15 25 35 45
 Solution #include <iostream>
using namespace std;

void addBonus(int arr[], int n, int bonus) {
    for (int i = 0; i < n; i++) {
        arr[i] = arr[i] + bonus;
    }
}

int main() {
    int nums[4] = {10, 20, 30, 40};

    addBonus(nums, 4, 5);

    for (int i = 0; i < 4; i++) {
        cout << nums[i] << " ";
    }

    cout << endl;

    return 0;
}

```

## DSA Connection

This chapter prepares you for several future DSA ideas.

### 1. Linked Lists

A linked list node contains a pointer to the next node:

struct Node {

int data;

Node* next;

};

Without pointers, linked lists are impossible.

### 2. Trees

A binary tree node contains pointers to children:

struct TreeNode {

int data;

TreeNode* left;

TreeNode* right;

};

### 3. Graphs

Graph representations often use pointers or dynamic collections to refer to neighboring nodes.

### 4. Efficient Function Calls

When working with large data, copying everything can be expensive.

References allow functions to work with original data without unnecessary copying.

You will use this often:

`void process(const vector<int>& nums)`

That `&` means reference.

The `const` part will be explained in Chapter 17.

### 5. Dynamic Memory

Later, you may learn:

- new

- delete

These allocate and deallocate memory dynamically and return pointers.

You do not need them yet.

But your current mental model makes them much easier later.

## Learning Objectives (recorded)

- In Chapter 13, you learned how to process strings character by character. Now we will look “under the hood” of variables, arrays, and functions.
- By the end of this chapter, you will understand:
- what memory is at a beginner-friendly level
- what a memory address is
- what a pointer is
- how to use the address-of operator &
- how to use the dereference operator *
- how to declare and initialize pointer variables
- how to modify a variable through a pointer
- what a reference is
- how references differ from pointers
- how pass by reference actually works

## Key Takeaways (recorded)

- Pointers and references allow a program to work with memory locations indirectly.
- You learned that:
- every variable has a memory address
- &x gives the address of x
- int* p = &x; creates a pointer p that stores the address of x
- p is the address
- *p is the value at that address
- modifying *p modifies the original variable
- a reference is an alias for an existing variable
- references must be initialized and cannot be reseated

## Self-Assessment (recorded)

- Memory and Addresses
- The Address-of Operator &
- What Is a Pointer?
- The Dereference Operator *
- Modifying Through a Pointer
- Null Pointers
- References
- Pointers vs References
- Linked Lists
- Trees

