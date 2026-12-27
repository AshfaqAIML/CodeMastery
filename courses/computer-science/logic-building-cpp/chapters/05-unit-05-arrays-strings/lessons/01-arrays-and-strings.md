---
lesson_id: LOGIC-BUILDING-CPP-CH05-L01
title: "Arrays & String Manipulation"
chapter_id: LOGIC-BUILDING-CPP-CH05
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "BEGINNER"
estimated_minutes: 46
order: 1
tags: "arrays, strings, 2d arrays, data handling"
original_slug: "arrays-and-strings"
---

**Summary.** Store and process collections of data.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Store and manage collections of data using std::vector (modern C++ arrays).
- Traverse, search, update, and count elements in 1D and 2D collections.
- Understand and manipulate text using std::string and ASCII values.
- Master the concept of 0-based indexing and boundary limits.
- Track state (like frequencies or running maximums) while iterating through data.
- Identify and avoid the most common array and string bugs (like out-of-bounds errors).
- Solve foundational logic problems involving lists and text.

---

# Unit 5: Arrays, Strings & Fundamental Data Handling

Up until now, our variables have been like single boxes. We had one box for a user's age, one box for their score. But what if you need to store the ages of 10,000 users? What if you need to process a sentence of text, or a grid of pixels in an image?

You cannot create 10,000 individual variables. You need Collections.

In this unit, we transition from single variables to Arrays (Vectors) and Strings. This is where data structures truly begin. You will learn how to store, traverse, search, and manipulate lists of data—the exact skills required to solve 70% of beginner and intermediate coding interview questions.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Store and manage collections of data using std::vector (modern C++ arrays).
- Traverse, search, update, and count elements in 1D and 2D collections.
- Understand and manipulate text using std::string and ASCII values.
- Master the concept of 0-based indexing and boundary limits.
- Track state (like frequencies or running maximums) while iterating through data.
- Identify and avoid the most common array and string bugs (like out-of-bounds errors).
- Solve foundational logic problems involving lists and text.

## 2. Why This Matters

In the real world, data rarely comes one piece at a time.
- Amazon doesn't store just one product; it stores a list of millions.
- Instagram doesn't process one pixel; it processes a 2D grid of millions of pixels to apply a filter.
- WhatsApp doesn't send single letters; it sends strings of text.

If you cannot confidently iterate through a list, find a specific item, or reverse a string, you cannot pass a technical screening. Arrays and strings are the "Hello World" of Data Structures and Algorithms (DSA). Mastering them is non-negotiable.

## 3. Concept Explanation

### Arrays & Vectors (The 1D List)

An array is a collection of items of the same data type stored in contiguous (side-by-side) memory locations.
- Note on Modern C++: In older C++, you used raw arrays (int arr[10];). In modern C++ and in all coding interviews, we use std::vector. A vector is a "smart array" that can grow dynamically and knows its own size. We will use vector exclusively.

Key Properties:
- 0-Based Indexing: The first element is at index 0, not 1. The last element is at index size - 1.
- Random Access: Because the memory is contiguous, the computer can calculate the exact memory address of any element instantly. Accessing vec[5] takes the exact same amount of time as accessing vec[0].

### Strings (The Text Array)

A string is simply an array of characters (char).
- Under the hood, every character is represented by a number called its ASCII value (e.g., 'A' is 65, 'a' is 97, '0' is 48).
- Because a string is just an array of chars, you can use the exact same logic to traverse a string as you do a vector! text[0] gives you the first letter.

### 2D Arrays / Matrices (The Grid)

Sometimes data is naturally a grid. An image is a 2D array of pixels. A chessboard is an 8x8 2D array. In C++, a 2D vector is simply a vector of vectors. It’s a list where every single element is itself a list (a row).

## 4. Mental Model
- The Vector = A Row of Post Office Boxes: Imagine a long street with 10 post office boxes. They are numbered 0 to 9. If you want the mail in box 5, you don't start at box 0 and walk down. You just walk directly to box 5. This is Random Access.
- The String = A Necklace of Beads: A string is a necklace where each bead is a character. You can look at the 3rd bead, swap the 3rd bead, or count how many red beads there are. But you can't easily insert a new bead in the middle without unstringing the rest (which is why inserting into the middle of a string is slow).
- The 2D Vector = A Theater Seating Chart: Rows and columns. To find seat (Row 2, Col 4), you first go to Row 2, then count 4 seats down.

## 5. Visual Intuition

Let's visualize a vector<int> and how 0-based indexing works.

Code: vector<int> scores = {85, 90, 78, 92};

Memory Layout:

```cpp
Index (Address):   [ 0 ]   [ 1 ]   [ 2 ]   [ 3 ]
                   +-----+ +-----+ +-----+ +-----+
Value (Data):      | 85  | | 90  | | 78  | | 92  |
                   +-----+ +-----+ +-----+ +-----+

Size = 4. 
Valid Indices = 0, 1, 2, 3.
If you ask for scores[4], you are looking at empty memory! (CRASH).
```

2D Vector Visualization:

```cpp
vector<vector<int>> matrix = {
    {1, 2, 3},  // Row 0
    {4, 5, 6},  // Row 1
    {7, 8, 9}   // Row 2
};
      Col 0  Col 1  Col 2
Row 0 [ 1  ] [ 2  ] [ 3  ]
Row 1 [ 4  ] [ 5  ] [ 6  ]
Row 2 [ 7  ] [ 8  ] [ 9  ]
```

To get the number 6, you access matrix[1][2] (Row 1, Col 2).

## 6. C++ Implementation

Let's write a program that processes a list of student scores and analyzes a string of text.

```cpp
#include <iostream>
#include <vector>
#include <string>
#include <algorithm> // For std::sort, std::max_element
using namespace std;

// --- FUNCTION 1: Analyze Scores (1D Vector) ---
void analyzeScores(const vector<int>& scores) {
    if (scores.empty()) {
        cout << "No scores provided." << endl;
        return; // Edge case: empty vector
    }

    int sum = 0;
    int maxScore = scores[0]; // Initialize with first element

    // Traversal using a standard for-loop (when we need the index)
    for (int i = 0; i < scores.size(); i++) {
        sum += scores[i]; // Accumulator

        if (scores[i] > maxScore) {
            maxScore = scores[i]; // State tracking: Max
        }
    }

    double average = static_cast<double>(sum) / scores.size();

    cout << "Average: " << average << ", Max: " << maxScore << endl;
}

// --- FUNCTION 2: Analyze Text (String) ---
void countVowels(const string& text) {
    int vowelCount = 0;

    // Traversal using a range-based for-loop (cleaner when index isn't needed)
    for (char c : text) {
        // Convert to lowercase to handle both 'A' and 'a'
        char lowerC = tolower(c); 

        if (lowerC == 'a' || lowerC == 'e' || lowerC == 'i' || 
            lowerC == 'o' || lowerC == 'u') {
            vowelCount++; // Counter
        }
    }
    cout << "Vowels in '" << text << "': " << vowelCount << endl;
}

int main() {
    // 1D Vector usage
    vector<int> studentScores = {85, 90, 78, 92, 88};
    analyzeScores(studentScores);

    // String usage
    string message = "Hello World";
    countVowels(message);

    // 2D Vector usage
    vector<vector<int>> grid = {{1, 2}, {3, 4}};
    cout << "Top-left element: " << grid[0][0] << endl;
    cout << "Bottom-right element: " << grid[1][1] << endl;

    return 0;
}
```

## 7. Dry Run

Let's dry run the analyzeScores function to find the maxScore. Input: scores = {85, 90, 78}

Step

```cpp
i
i < size()?
scores[i]
```

maxScore (Before)

Condition scores[i] > maxScore?

maxScore (After)

Init

-

-

-

85 (scores[0])

-

85

1

0

Yes

85

85

85 > 85? False

85

2

1

Yes

90

85

90 > 85? True

90

3

2

Yes

78

90

78 > 90? False

90

4

3

No

-

-

Loop terminates

90

Final maxScore is 90. The logic is correct.

## 8. Complexity Analysis
- Time Complexity:
- Accessing an element (vec[i]): $O(1)$ (Constant time). The math to find the memory address is instant.
- Searching for an element (Looping through to find a value): $O(N) (Linear time). In the worst case, you check every single item.
- Traversing the whole list: $O(N).
- Space Complexity:
- Storing $N$ elements requires $O(N)$ space.
- If we just traverse and use a few variables (sum, maxScore), the auxiliary (extra) space is $O(1)$.

## 9. Edge Cases
- The Empty Collection: What if the vector has 0 elements?
- If you try to access vec[0] or vec.back(), your program will crash (Segmentation Fault). Always check if (vec.empty()) first.
- Out of Bounds: Accessing vec[vec.size()].
- Because indexing is 0-based, the last index is size - 1. Asking for size looks at memory you don't own. Result: Crash or garbage data.
- Strings with Spaces: Using cin >> myString; will only read the first word. If the user types "New York", myString only gets "New". Fix: Use getline(cin, myString);
- Case Sensitivity: 'A' and 'a' have different ASCII values. If you are comparing characters, you must normalize them (e.g., convert everything to lowercase first).

## 10. Common Mistakes
- The Off-By-One Error (OBOE):// MISTAKE: Using <= instead of <
for (int i = 0; i <= vec.size(); i++) { 
    cout << vec[i]; // Crashes on the last iteration!
}
// FIX: Always use i < vec.size() or i <= vec.size() - 1
- Modifying a Collection While Iterating:// MISTAKE: Deleting elements while looping forward
for(int i=0; i<vec.size(); i++) {
    if(vec[i] < 0) vec.erase(vec.begin() + i); 
    // This shifts all elements left, messing up your index 'i'!
}
- Initializing Max/Min incorrectly:// MISTAKE: 
int maxVal = 0; // What if all numbers in the array are negative?
// FIX: Initialize with the first element: int maxVal = vec[0];
- Confusing size() with the last index:
- vec.size() is the count of elements. The last index is vec.size() - 1.

## 11. Pattern Recognition

When should you use these structures?
- "I need to store a fixed or dynamic list of items (numbers, objects)." $\rightarrow$ Use std::vector.
- "I need to process, reverse, or count characters in text." $\rightarrow$ Use std::string.
- "I need to represent a grid, board, matrix, or image." $\rightarrow$ Use std::vector<std::vector<T>> (2D Vector).
- "I need to count the frequency of items (like letters in a string)." $\rightarrow$ Use an array/vector of size 26 (for alphabets) as a Frequency Map.

## 12. Practice Problems

Beginner
- Sum & Average: Write a function that takes a vector<int> and returns the sum and average of its elements.
- Reverse String: Write a function that takes a string and returns the reversed version. (Hint: Loop from size()-1 down to 0, appending to a new string).
- Find the Target: Write a function that takes a vector<int> and a target integer. Return the index of the target if it exists, or -1 if it doesn't.

Easy 4. Count Evens: Write a function that counts how many even numbers are in a vector<int>. 5. First Unique Char: Given a string, find the index of the first character that does not repeat. (e.g., "swiggy" $\rightarrow$ 's' is at index 0). 6. Matrix Sum: Write a function that takes a 2D vector (matrix) and calculates the sum of all its elements.

Medium 7. Frequency Array: Write a function that takes a string of lowercase letters and prints the frequency of each letter (e.g., "a: 3, b: 1..."). Use a vector of size 26. 8. Transpose Matrix: Given an $N \times N$ 2D vector, write a function to transpose it in place (swap rows and columns. Element at [i][j] swaps with [j][i]). 9. Move Zeroes: Given a vector<int>, move all the 0s to the end of the array while maintaining the relative order of the non-zero elements. (Do this without creating a second array).

Hard 10. Rotate Array: Given a vector<int> and an integer k, rotate the array to the right by k steps. (e.g., [1,2,3,4,5] rotated by 2 becomes [4,5,1,2,3]). 11. Valid Palindrome: Given a string, check if it is a palindrome considering only alphanumeric characters and ignoring cases. (e.g., "A man, a plan, a canal: Panama" is true).

Challenge 12. Spiral Matrix: Given an $M \times N$ 2D vector, return all elements of the matrix in spiral order (clockwise, starting from the top-left). This requires tracking 4 boundaries: top, bottom, left, right.

## 13. Interview Questions
- Core Concept: "What is the difference between a raw C-style array and a std::vector in C++? Why do we prefer vectors in interviews?"
- Memory: "How does a computer calculate the memory address of arr[5] if it only knows the address of arr[0]? Why is this $O(1)$?"
- Strings: "How are strings stored in memory? What is the significance of the null character \0?"
- Debugging: "I wrote for(int i=0; i<=arr.size(); i++) and my program crashed on the last iteration. Why?"
- Design: "If you need to frequently insert elements at the beginning of a list, is a vector the right choice? Why or why not?" (Answer: No, because inserting at the front requires shifting all existing elements, taking $O(N)$ time. A deque or list would be better, which we cover in Unit 11).

## 14. Real-World Applications
- Image Processing (2D Arrays): An image is just a 2D vector of pixels. A grayscale image is a vector<vector<int>> where each int is a brightness value from 0 to 255. Applying a blur filter is just doing math on a 2D array!
- Database Records (Vectors of Structs): In backend systems, a database query returns a list of records. In C++, this is modeled as a vector<User> or vector<Product>, where each element is a custom object containing multiple variables.
- Bioinformatics (Strings): DNA sequencing involves analyzing massive strings composed of only four characters: 'A', 'C', 'G', 'T'. Finding patterns in DNA is essentially advanced string manipulation.

## 15. Unit Summary
- Vectors are dynamic, contiguous arrays. Use them for almost all list-based problems.
- Strings are arrays of characters. Treat them exactly like vectors in your logic.
- 0-Based Indexing: The first element is 0, the last is size() - 1.
- Random Access: Accessing any index in an array/vector is $O(1)$ time.
- State Tracking: Use accumulators (sum), counters (count), and max/min trackers while traversing.
- 2D Vectors are vectors of vectors, used for grids and matrices.
- Beware of Edge Cases: Empty collections, out-of-bounds indices, and case-sensitivity in strings.

## 16. Memory Tricks
- The Last Index: "Size minus one!" (size() - 1). Always repeat this when writing loop conditions.
- Range-based loop: for (auto x : vec) reads as "For each item x in vec". Use this when you don't need the index. It's cleaner and prevents off-by-one errors.
- Frequency Array: For lowercase English letters, char - 'a' gives you the exact 0-25 index! (e.g., 'c' - 'a' = 2).
- Empty Check: "If it's empty, return early." Make if (vec.empty()) your very first line in any array function.

## 17. YouTube Lesson Mapping

Playlist Title: Data Structures 101: Arrays, Strings & Matrices
- Video 1: "Vectors vs Arrays: Why Modern C++ Uses Vectors"
- Video 2: "0-Based Indexing & Memory: How Computers Actually Store Lists"
- Video 3: "String Manipulation Masterclass (ASCII, Reversing, Palindromes)"
- Coding Session: "Live Coding: Matrix Traversal & 2D Vector Logic"
- Problem Solving Session: "Solving the 'Frequency Array' Trick for String Problems"
- Short-Form Ideas: "The Off-By-One Error That Fails Interviews", "Why cin >> Fails on Spaces", "The char - 'a' Trick".
- Homework: Implement the "Spiral Matrix" challenge and draw the boundary updates on paper.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-05-arrays-strings/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-05-arrays-strings/vectors-and-memory
- /learn/cpp-logic/unit-05-arrays-strings/string-manipulation-ascii
- /learn/cpp-logic/unit-05-arrays-strings/2d-vectors-matrices
- /learn/cpp-logic/unit-05-arrays-strings/common-pitfalls-edge-cases
- Interactive Elements:
- "Memory Array Visualizer": Type in vector operations (push_back, pop_back, access) and watch the contiguous memory blocks update in real-time.
- "String ASCII Decoder": Type a character and see its binary, integer, and char representations instantly.
- Navigation:
- Previous: Unit 4 - Functions & Modular Thinking
- Next: Unit 6 - Problem-Solving Patterns I

End of Unit 5.

*You now know how to store and traverse lists of data. But knowing the syntax of a loop isn't enough; you need to recognize the underlying logic patterns. In the next unit, we shift from learning "tools" to learning "techniques." To continue to UNIT 6 — Problem-Solving Patterns I: Numbers, Arrays & Strings, please reply with "Next".*

## Learning Objectives (recorded)

- Store and manage collections of data using std::vector (modern C++ arrays).
- Traverse, search, update, and count elements in 1D and 2D collections.
- Understand and manipulate text using std::string and ASCII values.
- Master the concept of 0-based indexing and boundary limits.
- Track state (like frequencies or running maximums) while iterating through data.
- Identify and avoid the most common array and string bugs (like out-of-bounds errors).
- Solve foundational logic problems involving lists and text.

## Key Takeaways (recorded)

- Vectors are dynamic, contiguous arrays. Use them for almost all list-based problems.
- Strings are arrays of characters. Treat them exactly like vectors in your logic.
- 0-Based Indexing: The first element is 0, the last is size() - 1.
- Random Access: Accessing any index in an array/vector is $O(1)$ time.
- State Tracking: Use accumulators (sum), counters (count), and max/min trackers while traversing.
- 2D Vectors are vectors of vectors, used for grids and matrices.
- Beware of Edge Cases: Empty collections, out-of-bounds indices, and case-sensitivity in strings.

