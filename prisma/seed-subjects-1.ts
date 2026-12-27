import type { SubjectInput } from "./seed-types"

// Base-catalog stub subjects, part 1 of 4.
// Combined by prisma/seed.ts into the full `subjects` array; the full
// inventory and audit notes live in content/catalog.md.
export const subjectsPart1: SubjectInput[] = [
  // ---------------- C PROGRAMMING ----------------
  {
    slug: "c-programming",
    name: "C Programming",
    tagline: "The foundational language of systems programming.",
    description:
      "Learn C — the language behind operating systems, compilers, and embedded devices. Master memory, pointers, and low-level control.",
    icon: "Binary",
    color: "oklch(0.62 0.15 162)",
    category: "Programming",
    order: 1,
    modules: [
      {
        slug: "fundamentals",
        title: "C Fundamentals",
        summary: "Syntax, types, control flow, and functions.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 90,
        tutorials: [
          {
            slug: "introduction-to-c",
            title: "Introduction to C",
            summary: "What C is, why it matters, and your first program.",
            learningObjectives: [
              "Explain what C is and why it remains relevant in modern computing.",
              "Identify the key characteristics of C: compiled, statically typed, low-level.",
              "Write, compile, and run a basic C program using GCC.",
              "Describe the role of the main() function and the return 0 statement.",
              "Recognise real-world systems that are written in C.",
            ],
            prerequisites: [
              { label: "Basic familiarity with using a terminal / command line" },
              { label: "A C compiler installed (GCC or Clang)" },
            ],
            whereItFits:
              "This is the very first tutorial in the C Fundamentals module and the Computer Science domain. It assumes no prior programming experience. After this tutorial you will move on to Variables and Data Types, where you will learn how C stores and represents information.",
            keyTakeaways: [
              "C is a compiled, statically-typed, general-purpose language created in 1972.",
              "It sits one step above assembly, giving direct memory and hardware control.",
              "The Linux kernel, SQLite, Git, and CPython are all written in C.",
              "Every C program starts execution from the main() function.",
              "return 0 signals to the operating system that the program succeeded.",
            ],
            selfAssessment: [
              "I can explain in one sentence what C is and why it is still used.",
              "I can write and compile a Hello World program without referencing notes.",
              "I can describe what the preprocessor, compiler, and linker each do.",
              "I can list at least three real-world systems written in C.",
            ],
            content: `# Introduction to C

C is a general-purpose, compiled, statically-typed programming language created by Dennis Ritchie at Bell Labs in 1972. It sits one step above assembly language, giving programmers direct control over memory and hardware while remaining portable across platforms.

## Why C Still Matters

C is the foundation of modern computing. The Linux kernel, SQLite, Git, the Python interpreter (CPython), and most operating systems are written in C. Learning C teaches you how memory actually works, how the CPU executes your code, and why higher-level languages behave the way they do.

> analogy: Think of C as the engine of a car. You may drive a Python or JavaScript "car" every day, but underneath, the engine that makes everything run is written in C. Understanding the engine makes you a better driver — and lets you build one yourself.

## Your First Program

\`\`\`c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\\n");
    return 0;
}
\`\`\`

### How the Code Works

- \`#include <stdio.h>\` is a **preprocessor directive** that brings in the standard input/output library — this is where \`printf\` is declared.
- \`main\` is the **entry point** — every C program starts executing here. The \`int\` before it means the function returns an integer status code to the operating system.
- \`printf("Hello, World!\\n")\` writes formatted text to standard output. The \`\\n\` is an escape sequence for a newline.
- \`return 0;\` tells the operating system the program succeeded. A non-zero value signals an error.

When you run the compiled program, the output is:

\`\`\`output
Hello, World!
\`\`\`

## Compiling and Running

Save the file as \`hello.c\` and compile it with GCC:

\`\`\`bash
gcc hello.c -o hello
./hello
\`\`\`

> diagram: The C compilation pipeline — source (.c) → preprocessor → compiler → assembler → object file (.o) → linker → executable.

The compiler does not run your code directly. It translates your source through several stages:

| Stage | Input | Output | Purpose |
|-------|-------|--------|---------|
| Preprocessor | \`hello.c\` | expanded source | Handles \`#include\` and \`#define\` |
| Compiler | expanded source | assembly | Translates C into assembly |
| Assembler | assembly | \`hello.o\` | Converts assembly to machine code |
| Linker | \`hello.o\` + libraries | \`hello\` executable | Resolves external symbols |

## Common Mistakes

1. **Forgetting the semicolon.** Every statement in C ends with \`;\`. Omitting it produces a compile error.
2. **Missing \`#include <stdio.h>\`.** Without it, \`printf\` is undeclared and the compiler warns about an implicit declaration.
3. **Using \`"\"\` instead of \`'\`** for single characters. Double quotes create a string; single quotes denote a single \`char\`.

> best-practice: Always compile with warnings enabled — \`gcc -Wall -Wextra hello.c -o hello\`. Treat warnings as errors early; they almost always indicate a real bug.

## Real-World Applications

- **Operating systems** — Linux, macOS, and Windows kernels are largely C.
- **Embedded systems** — microcontrollers in cars, appliances, and IoT devices.
- **Databases** — SQLite, PostgreSQL, and MySQL are written in C.
- **Interpreters** — CPython (Python), PHP, and Ruby are implemented in C.
- **Network infrastructure** — nginx, Redis, and the Curl library.

## Interview Questions

<details>
<summary>Why is C still used when we have modern languages like Python and Go?</summary>

C offers three things modern high-level languages trade away: **direct memory access** (via pointers), **deterministic performance** (no garbage collector pauses), and **tiny runtime footprint**. This makes it indispensable for operating systems, embedded firmware, and performance-critical infrastructure where you must control every byte and every cycle.
</details>

<details>
<summary>What is the difference between compiled and interpreted languages?</summary>

A **compiled** language (like C) is translated entirely into machine code *before* it runs, producing a standalone executable. An **interpreted** language (like Python) is read and executed line-by-line at runtime by another program (the interpreter). Compilation gives C faster startup and execution, while interpretation gives Python flexibility and portability at the cost of speed.
</details>

<details>
<summary>What does return 0 in main() actually do?</summary>

\`return 0;\` sends an exit status of \`0\` to the operating system. By convention, \`0\` means **success** and any non-zero value indicates an error type. Other programs or shell scripts can check this status (via \`$?\` in bash) to decide whether to continue. Returning a non-zero code lets you signal failures to automation pipelines.
</details>

## Practice Exercises

1. Modify the Hello World program to print your own name on a new line below "Hello, World!".
2. Change \`return 0\` to \`return 1\`, compile, and run the program. Then run \`echo $?\` in your shell — observe what value is printed.
3. Remove the \`#include <stdio.h>\` line, recompile with \`-Wall\`, and read the warning the compiler produces.

## Summary

C is a compiled, statically-typed language that gives you direct control over memory and hardware. It remains the lingua franca of systems programming — understanding it makes every higher-level language easier to reason about. In this tutorial you wrote, compiled, and ran your first C program and learned the compilation pipeline that turns source into an executable.

## Next Steps

Continue to **Variables and Data Types** to learn how C represents and stores information in memory.`,
            difficulty: "beginner",
            estimatedMinutes: 12,
            tags: "introduction,setup,hello-world",
            order: 1,
            quizzes: [
              {
                title: "C Introduction Quiz",
                description: "Test your understanding of C basics.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "Who created the C programming language?",
                    options: ["Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum", "James Gosling"],
                    answerIndex: 0,
                    explanation: "Dennis Ritchie created C at Bell Labs in 1972.",
                    order: 0,
                  },
                  {
                    prompt: "What does the `return 0;` in main() signify?",
                    options: [
                      "An error occurred",
                      "The program ran successfully",
                      "The program printed zero",
                      "Nothing — it is optional syntax",
                    ],
                    answerIndex: 1,
                    explanation: "Returning 0 from main tells the OS the program completed successfully.",
                    order: 1,
                  },
                  {
                    prompt: "Which header is required for printf?",
                    options: ["<stdlib.h>", "<string.h>", "<stdio.h>", "<math.h>"],
                    answerIndex: 2,
                    explanation: "printf is declared in <stdio.h>.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "variables-and-data-types",
            title: "Variables and Data Types",
            summary: "Integers, floats, chars, and type modifiers in C.",
            content: `# Variables and Data Types in C

C is statically typed — every variable must be declared with a type before use. This lets the compiler allocate exactly the right amount of memory and catch type errors at compile time.

## Primitive Types

\`\`\`c
int age = 25;            // typically 4 bytes
short s = 100;           // 2 bytes
long big = 1000000L;     // 4 or 8 bytes
char grade = 'A';        // 1 byte
float pi = 3.14f;        // 4 bytes
double precise = 3.141592653589; // 8 bytes
\`\`\`

## Type Modifiers

\`\`\`c
unsigned int count = 42;   // only non-negative
const double PI = 3.14159; // cannot be modified
\`\`\`

- \`signed\` / \`unsigned\` controls whether negative values are allowed.
- \`const\` makes a variable read-only after initialization.
- \`static\` changes scope and lifetime (covered later).

## Format Specifiers

\`\`\`c
printf("Age: %d\\n", age);
printf("Pi: %.2f\\n", pi);
printf("Grade: %c\\n", grade);
\`\`\`

Common specifiers: \`%d\` (int), \`%f\` (float/double), \`%c\` (char), \`%s\` (string), \`%ld\` (long), \`%u\` (unsigned).

## Sizes and Limits

\`\`\`c
#include <limits.h>
#include <float.h>
printf("int max: %d\\n", INT_MAX);
printf("double max: %e\\n", DBL_MAX);
\`\`\`

## Key Takeaways

- Declare types explicitly — C does not infer them.
- Pick the smallest type that fits your data to save memory.
- Use \`const\` for values that should not change.`,
            difficulty: "beginner",
            estimatedMinutes: 14,
            tags: "variables,types,int,float,char",
            order: 2,
          },
          {
            slug: "control-flow",
            title: "Control Flow: if, loops, switch",
            summary: "Branching and iteration in C.",
            content: `# Control Flow in C

C provides the classic set of control-flow constructs: conditional branching and loops.

## if / else if / else

\`\`\`c
int score = 85;
if (score >= 90) {
    printf("A\\n");
} else if (score >= 80) {
    printf("B\\n");
} else {
    printf("C or below\\n");
}
\`\`\`

## Loops

\`\`\`c
// for loop
for (int i = 0; i < 5; i++) {
    printf("%d\\n", i);
}

// while loop
int n = 10;
while (n > 0) {
    n /= 2;
}

// do-while runs at least once
int x;
do {
    x = read_input();
} while (x != 0);
\`\`\`

## switch

\`\`\`c
switch (opcode) {
    case 1: printf("add\\n"); break;
    case 2: printf("sub\\n"); break;
    default: printf("unknown\\n");
}
\`\`\`

**Always use \`break\`** unless you intentionally want fall-through.

## break and continue

- \`break\` exits the nearest enclosing loop or switch.
- \`continue\` skips to the next iteration of the loop.

## Key Takeaways

- C has the same control flow you will find in Java, JavaScript, and C++.
- Forgetting \`break\` in a switch is a classic bug.
- Prefer \`for\` when the iteration count is known, \`while\` otherwise.`,
            difficulty: "beginner",
            estimatedMinutes: 16,
            tags: "if,else,loops,for,while,switch",
            order: 3,
          },
        ],
      },
      {
        slug: "pointers-and-memory",
        title: "Pointers & Memory",
        summary: "The defining feature of C — direct memory access.",
        order: 2,
        difficulty: "intermediate",
        estimatedMinutes: 120,
        tutorials: [
          {
            slug: "pointers-basics",
            title: "Pointers: The Basics",
            summary: "Addresses, dereferencing, and pointer arithmetic.",
            content: `# Pointers in C

A pointer is a variable that stores the **memory address** of another variable. Pointers are C's most powerful — and most dangerous — feature.

## Declaration and the address-of operator

\`\`\`c
int x = 42;
int *p = &x;   // p stores the address of x

printf("x = %d\\n", x);       // 42
printf("&x = %p\\n", (void*)&x);
printf("p = %p\\n", (void*)p); // same as &x
printf("*p = %d\\n", *p);     // 42 — dereference
\`\`\`

- \`&\` gives the address of a variable.
- \`*\` dereferences a pointer (reads the value at that address).

## Pointer Arithmetic

\`\`\`c
int arr[5] = {10, 20, 30, 40, 50};
int *p = arr;        // points to arr[0]
printf("%d\\n", *p);   // 10
printf("%d\\n", *(p+1)); // 20 — moves by sizeof(int)
\`\`\`

Pointer arithmetic scales by the size of the pointed-to type, so \`p + 1\` advances to the next element of an array.

## NULL Pointers

\`\`\`c
int *p = NULL;
if (p == NULL) {
    printf("pointer is null, do not dereference\\n");
}
\`\`\`

Dereferencing NULL crashes the program with a segmentation fault.

## Common Pitfalls

1. **Dangling pointers** — using a pointer after the memory it references has been freed.
2. **Uninitialized pointers** — reading a random memory address.
3. **Buffer overruns** — writing past the end of an array.

## Key Takeaways

- A pointer holds an address; \`*\` reads the value at that address.
- Always initialize pointers (to \`NULL\` if nothing else).
- Pointer arithmetic moves by element size, not bytes.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "pointers,memory,addresses,dereference",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- DATA STRUCTURES ----------------
  {
    slug: "data-structures",
    name: "Data Structures",
    tagline: "How data is organised — the heart of computer science.",
    description:
      "Arrays, linked lists, stacks, queues, trees, heaps, and graphs. Learn the structures every engineer must know.",
    icon: "Layers",
    color: "oklch(0.7 0.13 200)",
    category: "Data",
    order: 3,
    modules: [
      {
        slug: "linear-structures",
        title: "Linear Data Structures",
        summary: "Arrays, linked lists, stacks, queues.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 120,
        tutorials: [
          {
            slug: "arrays",
            title: "Arrays",
            summary: "Contiguous storage, O(1) random access.",
            content: `# Arrays

An array is a contiguous block of memory holding elements of the same type. It is the simplest and most important data structure.

## Properties

- **Contiguous memory** — elements are stored back-to-back.
- **O(1) random access** — given an index, the address is computed as \`base + index * size\`.
- **Fixed size** in low-level languages (C, Java); dynamic in Python (list), JS (Array), C++ (vector).

## Complexity

| Operation   | Complexity |
|-------------|------------|
| Access by index | O(1)   |
| Update by index | O(1)   |
| Insert at end (amortised) | O(1) |
| Insert at front/middle | O(n) |
| Search (unsorted) | O(n)   |
| Search (sorted, binary search) | O(log n) |

## Example (Python)

\`\`\`python
arr = [10, 20, 30, 40, 50]
print(arr[2])     # 30 — O(1)
arr.append(60)    # amortised O(1)
arr.insert(0, 5)  # O(n) — shifts everything
\`\`\`

## When to Use

- You need fast indexed access.
- The size is known or grows at the end.
- Cache-friendly (contiguous memory).

## When Not to Use

- Frequent insertions/deletions in the middle — use a linked list instead.

## Key Takeaways

- Arrays give O(1) random access but O(n) middle inserts.
- They are cache-friendly due to contiguous memory.
- Dynamic arrays (Python list, C++ vector, JS Array) grow automatically.`,
            difficulty: "beginner",
            estimatedMinutes: 14,
            tags: "arrays,complexity,random-access",
            order: 1,
            quizzes: [
              {
                title: "Arrays Quiz",
                description: "Test array fundamentals.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "What is the time complexity of accessing an array element by index?",
                    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
                    answerIndex: 0,
                    explanation: "Address is computed arithmetically: base + index * size.",
                    order: 0,
                  },
                  {
                    prompt: "Why are arrays cache-friendly?",
                    options: [
                      "They use linked nodes",
                      "Memory is contiguous",
                      "They are hash-based",
                      "They use pointers",
                    ],
                    answerIndex: 1,
                    explanation: "Contiguous memory means sequential access hits the CPU cache.",
                    order: 1,
                  },
                  {
                    prompt: "What is the cost of inserting at the front of an array of size n?",
                    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                    answerIndex: 2,
                    explanation: "All n existing elements must shift right by one.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "linked-lists",
            title: "Linked Lists",
            summary: "Nodes connected by pointers; O(1) insert/delete at known positions.",
            content: `# Linked Lists

A linked list is a sequence of nodes, each holding a value and a pointer to the next node. Unlike arrays, nodes are not contiguous in memory.

## Singly Linked List

\`\`\`python
class Node:
    def __init__(self, val):
        self.val = val
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def prepend(self, val):
        node = Node(val)
        node.next = self.head
        self.head = node

    def traverse(self):
        cur = self.head
        while cur:
            print(cur.val, end=" -> ")
            cur = cur.next
        print("None")
\`\`\`

## Complexity

| Operation                | Complexity |
|--------------------------|------------|
| Access by index          | O(n)       |
| Insert/delete at head    | O(1)       |
| Insert/delete at tail    | O(1) (with tail pointer) / O(n) without |
| Insert/delete in middle  | O(1) given the node pointer |

## Doubly Linked Lists

Each node has a \`prev\` and \`next\` pointer, enabling backward traversal and O(1) deletion given a node.

## When to Use

- Frequent insertions/deletions at the ends or middle (with a pointer).
- Unknown size, growing dynamically.
- Implementing other structures (stacks, queues, LRU caches).

## When Not to Use

- You need random access by index — use an array.
- Cache performance matters heavily (linked lists are cache-unfriendly).

## Key Takeaways

- Linked lists trade random access for fast insert/delete.
- Singly lists use one pointer per node; doubly uses two.
- Watch out for memory overhead per node.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "linked-list,nodes,pointers,singly,doubly",
            order: 2,
          },
          {
            slug: "stacks-and-queues",
            title: "Stacks and Queues",
            summary: "LIFO and FIFO — the simplest linear abstractions.",
            content: `# Stacks and Queues

## Stack — Last In, First Out (LIFO)

A stack supports push and pop from one end (the top).

\`\`\`python
stack = []
stack.append(1)    # push
stack.append(2)
stack.pop()        # 2 — pop
\`\`\`

**Uses**: function call stack, undo/redo, expression evaluation, backtracking.

## Queue — First In, First Out (FIFO)

A queue supports enqueue at the back and dequeue from the front.

\`\`\`python
from collections import deque
q = deque()
q.append(1)        # enqueue
q.append(2)
q.popleft()        # 1 — dequeue
\`\`\`

**Uses**: BFS, task scheduling, producer-consumer buffers.

## Complexity (with proper implementation)

| Operation | Stack (list) | Queue (deque) |
|-----------|--------------|---------------|
| Push/Enqueue | O(1)      | O(1)          |
| Pop/Dequeue  | O(1)      | O(1)          |
| Peek         | O(1)      | O(1)          |

**Never use \`list.pop(0)\`** for a queue — it is O(n). Use \`collections.deque\`.

## Variants

- **Deque** — double-ended queue; insert/remove at both ends.
- **Priority queue** — elements have priorities; highest-priority removed first (usually a heap).
- **Circular queue** — fixed-size queue that wraps around.

## Key Takeaways

- Stacks are LIFO; queues are FIFO.
- Use \`deque\` for O(1) queue operations in Python.
- Stacks underpin recursion, expression parsing, and backtracking.`,
            difficulty: "beginner",
            estimatedMinutes: 14,
            tags: "stack,queue,lifo,fifo,deque",
            order: 3,
          },
          {
            slug: "trees",
            title: "Trees and Binary Search Trees",
            summary: "Hierarchical structures and ordered lookup.",
            content: `# Trees

A tree is a hierarchical structure of nodes. Each node has a value and a list of child nodes. The top node is the **root**; nodes with no children are **leaves**.

## Binary Tree

Each node has at most two children: \`left\` and \`right\`.

\`\`\`python
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
\`\`\`

## Binary Search Tree (BST)

A BST maintains the invariant: for every node, all values in the left subtree are smaller, and all in the right subtree are larger.

\`\`\`python
def insert(root, val):
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = insert(root.left, val)
    else:
        root.right = insert(root.right, val)
    return root
\`\`\`

## Traversals

\`\`\`python
def inorder(node):
    if node:
        inorder(node.left)
        print(node.val)
        inorder(node.right)
\`\`\`

- **In-order** (left, root, right): visits BST nodes in sorted order.
- **Pre-order** (root, left, right): useful for serialising.
- **Post-order** (left, right, root): useful for deleting/freeing.
- **Level-order**: BFS using a queue.

## Complexity (balanced BST)

| Operation | Complexity |
|-----------|------------|
| Search    | O(log n)   |
| Insert    | O(log n)   |
| Delete    | O(log n)   |

An unbalanced BST degrades to O(n). Self-balancing variants (AVL, Red-Black) guarantee O(log n).

## Key Takeaways

- Trees model hierarchical data.
- BSTs give O(log n) search when balanced.
- Traversal order matters — in-order visits a BST in sorted order.`,
            difficulty: "intermediate",
            estimatedMinutes: 20,
            tags: "trees,bst,binary,traversal",
            order: 4,
          },
        ],
      },
    ],
  },


  // ---------------- ALGORITHMS ----------------
  {
    slug: "algorithms",
    name: "Algorithms",
    tagline: "Step-by-step recipes for solving problems.",
    description:
      "Complexity analysis, sorting, searching, recursion, dynamic programming, and graphs. The toolkit of every serious engineer.",
    icon: "FunctionSquare",
    color: "oklch(0.68 0.2 305)",
    category: "Data",
    order: 4,
    modules: [
      {
        slug: "complexity",
        title: "Time and Space Complexity",
        summary: "Big-O notation and how to analyse algorithms.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 80,
        tutorials: [
          {
            slug: "big-o-notation",
            title: "Big-O Notation",
            summary: "How we describe algorithm efficiency.",
            content: `# Big-O Notation

Big-O describes how an algorithm's runtime or memory grows as the input size **n** grows. It is an **upper bound** on growth (ignoring constants and lower-order terms).

## Common Complexities

| Complexity | Name       | Example |
|------------|------------|---------|
| O(1)       | Constant   | Array index access |
| O(log n)   | Logarithmic | Binary search |
| O(n)       | Linear     | Single loop over input |
| O(n log n) | Linearithmic | Merge sort, heap sort |
| O(n²)      | Quadratic  | Nested loops, bubble sort |
| O(2ⁿ)      | Exponential | Naive recursion (Fibonacci) |
| O(n!)      | Factorial  | Permutations |

## Analysing Code

\`\`\`python
def example(arr):
    total = 0                       # O(1)
    for x in arr:                   # O(n)
        total += x                  # O(1) inside loop
    for i in range(len(arr)):       # O(n)
        for j in range(len(arr)):   # O(n)
            if arr[i] == arr[j]:    # O(1)
                total += 1
    return total                    # Overall: O(n²) dominates
\`\`\`

We keep only the **dominant** term and drop constants.

## Space Complexity

Same idea, but for memory. A recursive Fibonacci uses O(n) stack space; an iterative version uses O(1).

## Key Takeaways

- Big-O describes **growth**, not exact runtime.
- Always look at the dominant term.
- Optimising constant factors matters in practice but does not change Big-O.`,
            difficulty: "beginner",
            estimatedMinutes: 14,
            tags: "big-o,complexity,analysis",
            order: 1,
            quizzes: [
              {
                title: "Big-O Quiz",
                description: "Test complexity analysis.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "What is the complexity of binary search?",
                    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                    answerIndex: 1,
                    explanation: "Each step halves the search space.",
                    order: 0,
                  },
                  {
                    prompt: "What is the complexity of this loop: for i in range(n): for j in range(n): ...?",
                    options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
                    answerIndex: 2,
                    explanation: "Two nested loops each running n times give n² operations.",
                    order: 1,
                  },
                  {
                    prompt: "What does Big-O describe?",
                    options: [
                      "Exact runtime in seconds",
                      "Growth rate of an algorithm as input grows",
                      "Memory usage in bytes",
                      "Number of lines of code",
                    ],
                    answerIndex: 1,
                    explanation: "Big-O is an asymptotic upper bound on growth.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "sorting-algorithms",
            title: "Sorting Algorithms",
            summary: "Bubble, insertion, merge, and quick sort.",
            content: `# Sorting Algorithms

Sorting is one of the most studied problems in computer science. Different algorithms trade off speed, memory, and simplicity.

## Bubble Sort — O(n²)

\`\`\`python
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
\`\`\`

Simple but slow. Only useful for tiny or nearly-sorted inputs.

## Insertion Sort — O(n²)

\`\`\`python
def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j+1] = arr[j]
            j -= 1
        arr[j+1] = key
\`\`\`

Excellent for small or nearly-sorted inputs.

## Merge Sort — O(n log n), stable

\`\`\`python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(a, b):
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    out.extend(a[i:]); out.extend(b[j:])
    return out
\`\`\`

Guaranteed O(n log n). Uses O(n) extra space.

## Quick Sort — avg O(n log n), in-place

\`\`\`python
def quick_sort(arr, lo=0, hi=None):
    if hi is None: hi = len(arr) - 1
    if lo < hi:
        p = partition(arr, lo, hi)
        quick_sort(arr, lo, p-1)
        quick_sort(arr, p+1, hi)

def partition(arr, lo, hi):
    pivot = arr[hi]
    i = lo
    for j in range(lo, hi):
        if arr[j] < pivot:
            arr[i], arr[j] = arr[j], arr[i]
            i += 1
    arr[i], arr[hi] = arr[hi], arr[i]
    return i
\`\`\`

Average O(n log n) but worst case O(n²) on bad pivots.

## Comparison

| Algorithm      | Best      | Average   | Worst     | Space    | Stable |
|----------------|-----------|-----------|-----------|----------|--------|
| Bubble sort    | O(n)      | O(n²)     | O(n²)     | O(1)     | Yes    |
| Insertion sort | O(n)      | O(n²)     | O(n²)     | O(1)     | Yes    |
| Merge sort     | O(n log n)| O(n log n)| O(n log n)| O(n)     | Yes    |
| Quick sort     | O(n log n)| O(n log n)| O(n²)     | O(log n) | No     |

## Key Takeaways

- Use merge sort when you need guaranteed O(n log n) and stability.
- Use quick sort for average-case speed and in-place operation.
- Real-world libraries use hybrid algorithms (Timsort, introsort).`,
            difficulty: "intermediate",
            estimatedMinutes: 22,
            tags: "sorting,bubble,insertion,merge,quick",
            order: 2,
          },
          {
            slug: "searching-algorithms",
            title: "Searching Algorithms",
            summary: "Linear search and binary search.",
            content: `# Searching Algorithms

## Linear Search — O(n)

\`\`\`python
def linear_search(arr, target):
    for i, x in enumerate(arr):
        if x == target:
            return i
    return -1
\`\`\`

Works on any iterable; no preconditions.

## Binary Search — O(log n)

Requires a **sorted** array. Repeatedly halves the search range.

\`\`\`python
def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
\`\`\`

## Comparing

| Algorithm      | Sorted? | Complexity |
|----------------|---------|------------|
| Linear search  | No      | O(n)       |
| Binary search  | Yes     | O(log n)   |

## Common Bug: Integer Overflow

In languages with fixed ints, \`mid = (lo + hi) // 2\` can overflow. Use \`mid = lo + (hi - lo) // 2\` instead. Python ints are arbitrary precision, so it is safe.

## Key Takeaways

- Linear search works anywhere; binary search needs sorted input.
- Binary search is exponentially faster for large n.
- Many problems reduce to binary search (search over answer space).`,
            difficulty: "intermediate",
            estimatedMinutes: 14,
            tags: "searching,linear,binary",
            order: 3,
          },
          {
            slug: "dynamic-programming",
            title: "Dynamic Programming",
            summary: "Optimising recursive problems via memoisation.",
            content: `# Dynamic Programming

Dynamic programming (DP) solves problems by breaking them into overlapping subproblems and storing results to avoid recomputation.

## When to Use DP

1. **Optimal substructure** — the optimal solution contains optimal solutions to subproblems.
2. **Overlapping subproblems** — the same subproblems recur.

## Example: Fibonacci

Naive recursion — exponential:

\`\`\`python
def fib(n):
    if n < 2: return n
    return fib(n-1) + fib(n-2)  # O(2^n)
\`\`\`

Memoised — O(n):

\`\`\`python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n < 2: return n
    return fib(n-1) + fib(n-2)
\`\`\`

Bottom-up — O(n), O(1) space:

\`\`\`python
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
\`\`\`

## Example: 0/1 Knapsack

\`\`\`python
def knapsack(weights, values, capacity):
    n = len(weights)
    dp = [[0]*(capacity+1) for _ in range(n+1)]
    for i in range(1, n+1):
        for c in range(capacity+1):
            if weights[i-1] <= c:
                dp[i][c] = max(dp[i-1][c], dp[i-1][c-weights[i-1]] + values[i-1])
            else:
                dp[i][c] = dp[i-1][c]
    return dp[n][capacity]
\`\`\`

## Approaches

- **Top-down with memoisation** — recursion + cache.
- **Bottom-up tabulation** — iterative, fills a table.

## Key Takeaways

- DP trades space for time — store subproblem results.
- Identify the recurrence first, then choose top-down or bottom-up.
- Always ask: "what is the smallest version of this problem?"`,
            difficulty: "advanced",
            estimatedMinutes: 24,
            tags: "dp,memoization,recursion,knapsack",
            order: 4,
          },
        ],
      },
    ],
  },


  // ---------------- OPERATING SYSTEMS ----------------
  {
    slug: "operating-systems",
    name: "Operating Systems",
    tagline: "How software talks to hardware.",
    description:
      "Processes, threads, memory, scheduling, file systems, and concurrency. The layer between your code and the machine.",
    icon: "Cpu",
    color: "oklch(0.72 0.16 162)",
    category: "Systems",
    order: 5,
    modules: [
      {
        slug: "processes-and-threads",
        title: "Processes and Threads",
        summary: "Programs in execution and units of concurrency.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 90,
        tutorials: [
          {
            slug: "processes-and-threads",
            title: "Processes and Threads",
            summary: "Definitions, context switching, and concurrency basics.",
            content: `# Processes and Threads

## Process

A **process** is an instance of a program in execution. Each process has its own:

- **Address space** (code, data, heap, stack)
- **Open file descriptors**
- **Security context** (UID, permissions)
- **At least one thread** of execution

## Thread

A **thread** is the smallest unit of CPU execution within a process. Threads in the same process share:

- The address space
- Open files
- Heap memory

But each thread has its own:

- Program counter and registers
- Stack

## Why Threads?

- **Concurrency** — multiple tasks in flight (e.g., handle many requests).
- **Responsiveness** — keep UI responsive while doing work.
- **Performance** — utilise multiple CPU cores.

## Context Switch

Switching the CPU from one thread/process to another requires saving and restoring state. Thread switches are cheaper than process switches because less state changes.

## Concurrency vs Parallelism

- **Concurrency** — multiple tasks in progress (may interleave on one core).
- **Parallelism** — multiple tasks executing simultaneously (multiple cores).

## Creating Threads (Python)

\`\`\`python
import threading

def worker(n):
    print(f"worker {n}")

threads = [threading.Thread(target=worker, args=(i,)) for i in range(4)]
for t in threads: t.start()
for t in threads: t.join()
\`\`\`

## Key Takeaways

- A process owns memory; threads share a process's memory.
- Context switching has a cost — too many threads can hurt performance.
- Concurrency is about structure; parallelism is about execution.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "processes,threads,concurrency,context-switch",
            order: 1,
            quizzes: [
              {
                title: "Processes and Threads Quiz",
                description: "Process vs thread basics.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "What do threads in the same process share?",
                    options: [
                      "Stack memory",
                      "Address space and heap",
                      "Program counter",
                      "CPU registers",
                    ],
                    answerIndex: 1,
                    explanation: "Threads share the process's address space, including the heap. Each has its own stack and registers.",
                    order: 0,
                  },
                  {
                    prompt: "Which is cheaper — a process context switch or a thread context switch?",
                    options: [
                      "Process switch",
                      "Thread switch",
                      "They cost the same",
                      "Depends on the language",
                    ],
                    answerIndex: 1,
                    explanation: "Threads share memory so less state must be saved/restored.",
                    order: 1,
                  },
                  {
                    prompt: "Concurrency is best described as:",
                    options: [
                      "Executing multiple tasks at the same instant",
                      "Multiple tasks in progress, possibly interleaved",
                      "Using multiple CPU cores",
                      "Single-threaded execution",
                    ],
                    answerIndex: 1,
                    explanation: "Concurrency is about structure and progress; parallelism is about simultaneous execution.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "memory-management",
            title: "Memory Management",
            summary: "Virtual memory, paging, and segmentation.",
            content: `# Memory Management

Operating systems give each process the illusion of a large, private memory space. This is **virtual memory**.

## Virtual Memory

Each process sees a contiguous virtual address space starting at 0. The OS + hardware (MMU) translates virtual addresses to physical ones.

Benefits:
- **Isolation** — processes cannot read each other's memory.
- **Protection** — pages have permission bits.
- **Overcommit** — more virtual memory than physical RAM.

## Paging

Memory is divided into fixed-size **pages** (typically 4 KB). Virtual pages map to physical **frames** via a **page table**.

- **Page fault** — accessing a virtual page not currently in RAM; the OS fetches it from disk.
- **TLB** — translation lookaside buffer caches recent translations for speed.

## Segmentation

An older scheme dividing memory into variable-size segments (code, data, stack). Mostly replaced by paging; some systems use a hybrid.

## Swapping

When RAM is full, the OS evicts pages to disk (swap). If a process accesses an evicted page, a page fault brings it back. Excessive swapping causes **thrashing** — system spends more time paging than computing.

## Memory Layout of a Process

\`\`\`
+----------------+  high addresses
| Stack          |  grows down
| ↓              |
| ...            |
| Heap           |  grows up (malloc/new)
| BSS            |  uninitialized globals
| Data           |  initialized globals
| Text (code)    |  the program instructions
+----------------+  low addresses
\`\`\`

## Key Takeaways

- Virtual memory isolates and protects processes.
- Paging maps fixed-size virtual pages to physical frames.
- Page faults are slow — minimise them by being cache-friendly.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "memory,virtual-memory,paging,page-fault",
            order: 2,
          },
          {
            slug: "cpu-scheduling",
            title: "CPU Scheduling",
            summary: "How the OS decides which thread runs next.",
            content: `# CPU Scheduling

The OS scheduler decides which thread runs on each CPU core, and for how long. The goal is fair, responsive, high-throughput execution.

## Metrics

- **Throughput** — tasks completed per unit time.
- **Turnaround time** — total time from submission to completion.
- **Waiting time** — time spent in the ready queue.
- **Response time** — time to first response (interactive).

These often conflict — optimising throughput may hurt response time.

## Algorithms

### FCFS (First-Come, First-Served)

Non-preemptive, simple, but suffers from the **convoy effect** (short jobs wait behind a long one).

### SJF (Shortest Job First)

Optimal average waiting time, but requires knowing job lengths in advance. Non-preemptive variant.

### Round Robin

Each thread runs for a **time quantum** (e.g., 10 ms), then is preempted and moved to the back of the ready queue. Fair and responsive, but context-switch overhead if the quantum is too small.

### Priority Scheduling

Threads have priorities; the highest-priority ready thread runs. Risk: **starvation** of low-priority threads. Fix: **aging** (gradually increase priority over time).

### Multilevel Feedback Queue

Threads move between queues of different priorities based on behaviour (CPU-bound vs I/O-bound). This is what real OS schedulers approximate.

## Preemption

- **Non-preemptive** — once a thread starts, it runs until it blocks or finishes.
- **Preemptive** — the scheduler can interrupt a running thread at any time slice.

## Key Takeaways

- No single scheduler is best at everything — schedulers trade off metrics.
- Round robin is the classic fair preemptive algorithm.
- Modern schedulers are multilevel feedback queues tuned for interactivity and throughput.`,
            difficulty: "intermediate",
            estimatedMinutes: 16,
            tags: "scheduling,cpu,fcfs,round-robin,priority",
            order: 3,
          },
          {
            slug: "file-systems",
            title: "File Systems",
            summary: "How data is organised on disk.",
            content: `# File Systems

A file system manages how data is stored, named, organised, and retrieved on a storage device.

## Files and Directories

- **File** — a named collection of bytes with metadata (size, timestamps, permissions).
- **Directory** — a special file that maps names to inodes.

## Inodes

On Unix-like systems, a file's metadata lives in an **inode** (index node). The inode stores:

- File size
- Block pointers (where the data is)
- Permissions, timestamps
- Link count

The file **name** lives in a directory entry pointing to the inode. This is why **hard links** work — multiple names, same inode.

## Allocation Strategies

| Strategy  | Description |
|-----------|-------------|
| Contiguous | Each file occupies a single contiguous block range. Fast, but suffers fragmentation. |
| Linked     | Each block points to the next. No fragmentation, but random access is slow. |
| Indexed    | An index block lists all data blocks (e.g., Unix inodes). |

## Journaled File Systems

Modern file systems (ext4, APFS, NTFS) write changes to a **journal** before applying them. On crash, the journal is replayed, preventing corruption.

## Common File Systems

| FS    | OS              | Notes |
|-------|-----------------|-------|
| ext4  | Linux           | Default, journaled |
| APFS  | macOS/iOS       | Copy-on-write, snapshots |
| NTFS  | Windows         | Journaled, ACLs |
| ZFS   | Servers         | Copy-on-write, checksums, pools |
| FAT32 | USB, cameras    | Simple, portable, 4 GB file limit |

## Key Takeaways

- Files are inode + name; directories map names to inodes.
- Indexed allocation balances performance and random access.
- Journaling prevents corruption after crashes.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "files,filesystems,inodes,journaling",
            order: 4,
          },
        ],
      },
    ],
  },


  // ---------------- SQL ----------------
  {
    slug: "sql",
    name: "SQL",
    tagline: "The language of relational data.",
    description:
      "Query, filter, join, and aggregate data with SQL — the universal language of databases.",
    icon: "Database",
    color: "oklch(0.75 0.16 85)",
    category: "Data",
    order: 6,
    modules: [
      {
        slug: "fundamentals",
        title: "SQL Fundamentals",
        summary: "SELECT, WHERE, JOIN, and aggregates.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 90,
        tutorials: [
          {
            slug: "select-and-where",
            title: "SELECT and WHERE",
            summary: "The basic query and filtering.",
            content: `# SELECT and WHERE

SQL (Structured Query Language) is the standard language for relational databases. Almost every query starts with SELECT.

## Basic SELECT

\`\`\`sql
SELECT name, email FROM users;
\`\`\`

Select specific columns. Use \`*\` to select all columns (avoid in production — be explicit).

## WHERE — Filtering

\`\`\`sql
SELECT name, email
FROM users
WHERE active = 1
  AND age >= 18
  AND country IN ('IN', 'US', 'UK');
\`\`\`

Common operators:

| Operator | Meaning |
|----------|---------|
| \`=\`, \`<>\`, \`!=\` | equality / inequality |
| \`>\`, \`<\`, \`>=\`, \`<=\` | comparison |
| \`BETWEEN x AND y\` | range (inclusive) |
| \`IN (...)\` | set membership |
| \`LIKE\` | pattern matching (% any, _ one) |
| \`IS NULL\` / \`IS NOT NULL\` | null checks |
| \`AND\`, \`OR\`, \`NOT\` | logical |

## LIKE Patterns

\`\`\`sql
SELECT * FROM users WHERE name LIKE 'A%';   -- starts with A
SELECT * FROM users WHERE name LIKE '%son';  -- ends with 'son'
SELECT * FROM users WHERE email LIKE '%@gmail.com';
\`\`\`

## Ordering and Limiting

\`\`\`sql
SELECT name, created_at
FROM users
ORDER BY created_at DESC
LIMIT 10;
\`\`\`

## Key Takeaways

- SELECT picks columns; WHERE filters rows.
- Use IN for set membership, LIKE for patterns.
- Always ORDER BY explicitly — rows have no inherent order.`,
            difficulty: "beginner",
            estimatedMinutes: 14,
            tags: "select,where,filter,order-by,limit",
            order: 1,
            quizzes: [
              {
                title: "SELECT and WHERE Quiz",
                description: "Basic SQL queries.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "Which clause filters rows in a SELECT?",
                    options: ["FROM", "WHERE", "HAVING", "GROUP BY"],
                    answerIndex: 1,
                    explanation: "WHERE filters rows before grouping; HAVING filters after.",
                    order: 0,
                  },
                  {
                    prompt: "What does `name LIKE 'A%'` match?",
                    options: [
                      "Names ending in A",
                      "Names starting with A",
                      "Names containing A",
                      "Names exactly equal to A%",
                    ],
                    answerIndex: 1,
                    explanation: "% matches any sequence, so 'A%' means starts with A.",
                    order: 1,
                  },
                  {
                    prompt: "Why avoid SELECT * in production?",
                    options: [
                      "It is a syntax error",
                      "It returns more columns than needed and breaks when schema changes",
                      "It is slower than DROP TABLE",
                      "It only works on small tables",
                    ],
                    answerIndex: 1,
                    explanation: "Be explicit about columns to avoid fetching unused data and to survive schema additions.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "joins",
            title: "JOINs",
            summary: "Combine data from multiple tables.",
            content: `# SQL JOINs

A JOIN combines rows from two tables based on a related column.

## Setup

\`\`\`sql
CREATE TABLE users (id INT PRIMARY KEY, name TEXT);
CREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id), total NUMERIC);
\`\`\`

## INNER JOIN

Returns rows that have matching values in both tables.

\`\`\`sql
SELECT u.name, o.total
FROM users u
INNER JOIN orders o ON u.id = o.user_id;
\`\`\`

## LEFT JOIN

All rows from the left table, with matching right rows (NULL if none).

\`\`\`sql
SELECT u.name, o.total
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;
\`\`\`

Returns every user, even those with no orders.

## RIGHT JOIN

Mirror of LEFT JOIN — all rows from the right table.

## FULL OUTER JOIN

All rows from both tables; NULLs where there is no match. (Not supported by MySQL.)

## CROSS JOIN

Cartesian product — every left row paired with every right row.

## Self JOIN

A table joined to itself, useful for hierarchical data.

\`\`\`sql
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;
\`\`\`

## Key Takeaways

- INNER JOIN keeps matching rows only.
- LEFT JOIN keeps all left rows; useful for "users and their orders".
- Always qualify columns with table aliases in joins.`,
            difficulty: "intermediate",
            estimatedMinutes: 16,
            tags: "join,inner,left,right,outer",
            order: 2,
          },
          {
            slug: "aggregations",
            title: "GROUP BY and Aggregations",
            summary: "Summarise data with COUNT, SUM, AVG, GROUP BY.",
            content: `# GROUP BY and Aggregations

Aggregation functions summarise many rows into one.

## Aggregate Functions

\`\`\`sql
SELECT COUNT(*) FROM users;
SELECT AVG(age) FROM users;
SELECT SUM(total) FROM orders;
SELECT MIN(created_at), MAX(created_at) FROM orders;
\`\`\`

## GROUP BY

Group rows by a column, then aggregate each group.

\`\`\`sql
SELECT country, COUNT(*) AS user_count
FROM users
GROUP BY country;
\`\`\`

## HAVING

Filter groups (after GROUP BY). WHERE filters rows before grouping.

\`\`\`sql
SELECT country, COUNT(*) AS n
FROM users
GROUP BY country
HAVING COUNT(*) > 100;
\`\`\`

## Order of Clauses

\`\`\`sql
SELECT   ...      -- 5. pick columns / aggregates
FROM     ...      -- 1. source tables
JOIN     ...      -- 1b. joins
WHERE    ...      -- 2. filter rows
GROUP BY ...      -- 3. group
HAVING   ...      -- 4. filter groups
ORDER BY ...      -- 6. sort
LIMIT    ...      -- 7. limit
\`\`\`

## Key Takeaways

- Aggregate functions collapse many rows to one.
- GROUP BY produces one row per group.
- Use HAVING (not WHERE) to filter on aggregated values.`,
            difficulty: "intermediate",
            estimatedMinutes: 16,
            tags: "group-by,aggregation,count,sum,avg,having",
            order: 3,
          },
        ],
      },
    ],
  },


  // ---------------- MACHINE LEARNING ----------------
  {
    slug: "machine-learning",
    name: "Machine Learning",
    tagline: "Teaching computers to learn from data.",
    description:
      "From linear regression to neural networks. Learn how machines learn — supervised, unsupervised, and the math behind it.",
    icon: "Brain",
    color: "oklch(0.72 0.16 162)",
    category: "AI/ML",
    order: 8,
    modules: [
      {
        slug: "fundamentals",
        title: "ML Fundamentals",
        summary: "What ML is, types of learning, and basic models.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 110,
        tutorials: [
          {
            slug: "introduction-to-ml",
            title: "Introduction to Machine Learning",
            summary: "What ML is, types, and the basic workflow.",
            content: `# Introduction to Machine Learning

Machine Learning (ML) is the field of building systems that improve at a task with experience (data) rather than explicit programming.

## Types of Learning

- **Supervised** — learn from labelled examples (input → output). Predict outputs for new inputs.
- **Unsupervised** — find structure in unlabelled data (clustering, dimensionality reduction).
- **Reinforcement** — learn by interacting with an environment to maximise reward.

## The ML Workflow

1. **Define the problem** — what are you predicting? What is success?
2. **Collect data** — quality data beats clever algorithms.
3. **Clean & prepare** — handle missing values, scale features, encode categoricals.
4. **Split** — train/validation/test sets.
5. **Choose a model** — start simple (linear/logistic regression), then iterate.
6. **Train** — fit the model to training data.
7. **Evaluate** — measure on the validation/test set with the right metric.
8. **Tune** — adjust hyperparameters.
9. **Deploy** — serve predictions; monitor for drift.

## Supervised Learning Examples

| Task                | Algorithm                |
|---------------------|--------------------------|
| Predict house price | Linear regression         |
| Spam classification | Logistic regression, Naive Bayes |
| Image classification | CNN / deep learning       |
| Customer churn      | Random forest, gradient boosting |

## The Bias-Variance Tradeoff

- **Underfitting (high bias)** — model too simple; misses patterns.
- **Overfitting (high variance)** — model too complex; memorises noise.
- The art is finding the sweet spot that generalises.

## Key Takeaways

- ML learns patterns from data instead of explicit rules.
- Always start with a simple baseline.
- Generalisation (good test performance) is the goal — not memorising training data.`,
            difficulty: "beginner",
            estimatedMinutes: 16,
            tags: "introduction,machine-learning,supervised,workflow",
            order: 1,
            quizzes: [
              {
                title: "Intro to ML Quiz",
                description: "ML basics.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "Which type of learning uses labelled data?",
                    options: ["Supervised", "Unsupervised", "Reinforcement", "Self-supervised"],
                    answerIndex: 0,
                    explanation: "Supervised learning trains on input→output pairs.",
                    order: 0,
                  },
                  {
                    prompt: "What does overfitting mean?",
                    options: [
                      "Model is too simple and misses patterns",
                      "Model memorises training data and fails to generalise",
                      "Model has too few parameters",
                      "Training loss is high",
                    ],
                    answerIndex: 1,
                    explanation: "Overfitting = high variance; the model fits noise instead of signal.",
                    order: 1,
                  },
                  {
                    prompt: "Which is the correct workflow order?",
                    options: [
                      "Train, collect data, evaluate, split",
                      "Collect data, split, train, evaluate",
                      "Evaluate, train, split, collect",
                      "Split, evaluate, collect, train",
                    ],
                    answerIndex: 1,
                    explanation: "Collect → split → train → evaluate prevents data leakage.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "linear-regression",
            title: "Linear Regression",
            summary: "Fitting a line to data — the foundation of ML.",
            content: `# Linear Regression

Linear regression fits a straight line (or hyperplane) that best predicts a continuous output from input features.

## The Model

\`\`\`
y = w1*x1 + w2*x2 + ... + wn*xn + b
\`\`\`

- \`xi\` are features, \`wi\` are weights, \`b\` is the bias.
- The model predicts \`y\` as a linear combination of features.

## Loss Function: Mean Squared Error

\`\`\`
MSE = (1/n) * Σ (y_true - y_pred)²
\`\`\`

Training minimises MSE by adjusting weights — typically via **gradient descent**.

## Training with scikit-learn

\`\`\`python
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = LinearRegression()
model.fit(X_train, y_train)
print("R²:", model.score(X_test, y_test))
\`\`\`

## Assumptions

1. **Linearity** — relationship is linear.
2. **Independence** — observations are independent.
3. **Homoscedasticity** — constant variance of errors.
4. **Normality** — residuals are roughly normal.

If these break, transform features (log, polynomial) or use a different model.

## Regularisation

- **Ridge (L2)** — shrinks weights toward zero; reduces variance.
- **Lasso (L1)** — drives some weights to exactly zero; performs feature selection.

## Key Takeaways

- Linear regression is the simplest supervised model — a great baseline.
- MSE measures average squared error; gradient descent minimises it.
- Ridge/Lasso regularise to prevent overfitting.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "regression,linear,mse,gradient-descent,ridge,lasso",
            order: 2,
          },
          {
            slug: "classification",
            title: "Classification",
            summary: "Logistic regression and decision boundaries.",
            content: `# Classification

Classification predicts a **discrete label** (e.g., spam vs not-spam) rather than a continuous value.

## Logistic Regression

Despite the name, logistic regression is a **classification** model. It outputs a probability via the sigmoid function:

\`\`\`
p = 1 / (1 + e^(-z))    where z = w·x + b
\`\`\`

Predict class 1 if p ≥ 0.5 (or another threshold).

\`\`\`python
from sklearn.linear_model import LogisticRegression
model = LogisticRegression()
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
\`\`\`

## Evaluation Metrics

| Metric     | Meaning |
|------------|---------|
| Accuracy   | Fraction correct. Misleading on imbalanced data. |
| Precision  | Of predicted positives, how many are true. TP / (TP + FP) |
| Recall     | Of actual positives, how many we caught. TP / (TP + FN) |
| F1         | Harmonic mean of precision and recall. |
| ROC-AUC    | Area under ROC curve; measures ranking quality. |

## Confusion Matrix

\`\`\`
              Predicted
              Pos    Neg
Actual Pos   TP     FN
       Neg   FP     TN
\`\`\`

## Class Imbalance

If 99% of samples are negative, accuracy is misleading. Use precision/recall/F1 or resample (oversample minority, undersample majority, SMOTE).

## Other Classifiers

- **k-Nearest Neighbors** — lazy, simple, sensitive to scale.
- **Decision Tree** — interpretable, prone to overfitting.
- **Random Forest** — ensemble of trees, robust.
- **Gradient Boosting (XGBoost, LightGBM)** — state-of-the-art on tabular data.

## Key Takeaways

- Logistic regression outputs probabilities via sigmoid.
- Choose metrics based on the problem — accuracy alone is often wrong.
- For tabular data, gradient boosting usually wins.`,
            difficulty: "intermediate",
            estimatedMinutes: 20,
            tags: "classification,logistic,precision,recall,f1",
            order: 3,
          },
          {
            slug: "model-evaluation",
            title: "Model Evaluation and Cross-Validation",
            summary: "How to know if your model actually works.",
            content: `# Model Evaluation

A model that performs well on training data might be useless. Proper evaluation tells you whether your model **generalises**.

## Train / Validation / Test

- **Train** — fit the model.
- **Validation** — tune hyperparameters.
- **Test** — used ONCE at the end to estimate real-world performance.

Never touch the test set during tuning.

## Cross-Validation

k-fold cross-validation splits the data into k folds, trains on k-1, validates on the remaining fold, and repeats.

\`\`\`python
from sklearn.model_selection import cross_val_score
scores = cross_val_score(model, X, y, cv=5, scoring="f1")
print(scores.mean(), scores.std())
\`\`\`

Gives a more robust estimate than a single split.

## Common Pitfalls

- **Data leakage** — scaling on the whole dataset before splitting leaks test statistics into training. Always fit preprocessors on training data only (use \`Pipeline\`).
- **Imbalanced data** — accuracy is misleading. Use stratified splits and proper metrics.
- **Overfitting to validation** — if you try many hyperparameter combos, your best validation score is optimistically biased. Hold out a final test set.

## Metrics Cheat Sheet

| Problem        | Metric                    |
|----------------|---------------------------|
| Regression     | MSE, RMSE, MAE, R²         |
| Binary class   | precision, recall, F1, AUC |
| Multiclass     | macro/micro F1, confusion  |
| Imbalanced     | PR-AUC, F1, balanced acc.  |

## Key Takeaways

- Always keep a held-out test set.
- Use cross-validation for robust estimates.
- Pick metrics that match the business goal, not just accuracy.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "evaluation,cross-validation,metrics,leakage",
            order: 4,
          },
        ],
      },
    ],
  },


  // ---------------- DBMS ----------------
  {
    slug: "dbms",
    name: "DBMS",
    tagline: "Designing databases that scale.",
    description:
      "Normalization, ACID, indexing, transactions, and concurrency. How real databases are designed.",
    icon: "Database",
    color: "oklch(0.7 0.13 200)",
    category: "Data",
    order: 9,
    modules: [
      {
        slug: "fundamentals",
        title: "DBMS Fundamentals",
        summary: "Normalization, ACID, and transactions.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 80,
        tutorials: [
          {
            slug: "normalization",
            title: "Normalization",
            summary: "1NF, 2NF, 3NF, BCNF — and when to denormalize.",
            content: `# Normalization

Normalization is the process of organising tables to reduce **redundancy** and **anomalies** (insert/update/delete inconsistencies).

## The Normal Forms

### 1NF — Atomic values

Each column holds a single, atomic value. No lists, no repeating groups.

Bad:
\`\`\`
orders: id | items
1 | "apple, banana, cherry"
\`\`\`

Good (1NF):
\`\`\`
order_items: order_id | item
1 | apple
1 | banana
1 | cherry
\`\`\`

### 2NF — No partial dependencies

Already 1NF, and every non-key column depends on the **whole** primary key (relevant for composite keys).

### 3NF — No transitive dependencies

Already 2NF, and non-key columns depend **only** on the primary key, not on other non-key columns.

Bad (3NF violation):
\`\`\`
students: id | name | dept_id | dept_name
\`\`\`

\`dept_name\` depends on \`dept_id\`, not directly on the student. Split:

\`\`\`
students: id | name | dept_id
departments: dept_id | dept_name
\`\`\`

### BCNF — Stricter 3NF

Every determinant is a candidate key.

## When to Denormalize

Normalized schemas are clean but require JOINs. For read-heavy workloads, **denormalizing** (duplicating some data) can dramatically speed up reads at the cost of update complexity.

## Key Takeaways

- Normalization reduces redundancy and anomalies.
- 3NF is a good default; BCNF is stricter.
- Denormalize deliberately, only when read performance demands it.`,
            difficulty: "intermediate",
            estimatedMinutes: 16,
            tags: "normalization,1nf,2nf,3nf,bcnf",
            order: 1,
            quizzes: [
              {
                title: "Normalization Quiz",
                description: "Normal forms.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "What does 1NF require?",
                    options: [
                      "No partial dependencies",
                      "Atomic column values",
                      "A single-column primary key",
                      "All tables joinable",
                    ],
                    answerIndex: 1,
                    explanation: "1NF requires each column to hold a single atomic value.",
                    order: 0,
                  },
                  {
                    prompt: "A table (id, name, dept_id, dept_name) violates which NF?",
                    options: ["1NF", "2NF", "3NF", "BCNF"],
                    answerIndex: 2,
                    explanation: "dept_name transitively depends on id via dept_id, violating 3NF.",
                    order: 1,
                  },
                  {
                    prompt: "Why denormalize?",
                    options: [
                      "To save disk space",
                      "To speed up writes",
                      "To speed up reads at the cost of update complexity",
                      "To enforce referential integrity",
                    ],
                    answerIndex: 2,
                    explanation: "Denormalization duplicates data to avoid joins for faster reads.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "acid-and-transactions",
            title: "ACID and Transactions",
            summary: "Atomicity, Consistency, Isolation, Durability.",
            content: `# ACID and Transactions

A **transaction** is a sequence of operations executed as a single logical unit. ACID properties guarantee reliable transactions.

## The ACID Properties

### A — Atomicity
All operations in a transaction succeed, or none do. If one fails, the entire transaction rolls back.

### C — Consistency
A transaction takes the database from one valid state to another, respecting constraints and triggers.

### I — Isolation
Concurrent transactions behave as if executed serially (to a degree controlled by isolation level).

### D — Durability
Once committed, a transaction's changes survive crashes.

## SQL Example

\`\`\`sql
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
-- or ROLLBACK; if something failed
\`\`\`

## Isolation Levels (from weakest to strongest)

| Level              | Prevents |
|--------------------|----------|
| Read Uncommitted   | (nothing) |
| Read Committed     | dirty reads |
| Repeatable Read    | dirty + non-repeatable reads |
| Serializable       | dirty + non-repeatable + phantom reads |

Stronger isolation = safer but slower. Most OLTP uses Read Committed.

## Concurrency Anomalies

- **Dirty read** — reading uncommitted data from another transaction.
- **Non-repeatable read** — same query returns different rows on re-read.
- **Phantom read** — new rows appear on re-read due to another insert.

## Key Takeaways

- ACID guarantees reliable transactions.
- Stronger isolation prevents more anomalies but reduces concurrency.
- Always wrap multi-step writes in transactions.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "acid,transactions,isolation,concurrency",
            order: 2,
          },
          {
            slug: "indexing",
            title: "Indexing",
            summary: "B-trees and how indexes speed up queries.",
            content: `# Indexing

An index is a separate data structure that lets the database find rows quickly without scanning the whole table.

## Why Indexes Matter

Without an index, a query like \`WHERE email = 'x'\` scans every row — O(n). With an index, lookup is O(log n).

## Creating Indexes

\`\`\`sql
CREATE INDEX idx_users_email ON users(email);
CREATE UNIQUE INDEX idx_users_email_unique ON users(email);
CREATE INDEX idx_orders_user_date ON orders(user_id, created_at);
\`\`\`

## B-Tree Indexes (the default)

A balanced tree where each lookup traverses log(n) nodes. Good for equality, range, and prefix queries.

## Composite Indexes

\`(user_id, created_at)\` is useful for:
- \`WHERE user_id = ?\`
- \`WHERE user_id = ? AND created_at > ?\`

But NOT for \`WHERE created_at > ?\` alone — the leading column must be filtered first (**leftmost prefix rule**).

## When Indexes Hurt

- **Writes** — every INSERT/UPDATE/DELETE must update indexes.
- **Small tables** — a scan may be faster than index lookup.
- **Wide result sets** — if a query returns most rows, the index is useless.

## EXPLAIN

Always check the query plan:

\`\`\`sql
EXPLAIN SELECT * FROM users WHERE email = 'alice@example.com';
\`\`\`

Look for **Seq Scan** (bad) vs **Index Scan** (good).

## Key Takeaways

- Indexes turn O(n) scans into O(log n) lookups.
- Composite indexes follow the leftmost-prefix rule.
- Index for read patterns, but watch write overhead.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "indexing,btree,explain,composite",
            order: 3,
          },
        ],
      },
    ],
  },

]
