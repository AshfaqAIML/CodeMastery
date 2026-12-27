---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L10
title: "CODING PROBLEMS"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 10
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-34-coding-problems"
---

**Summary.** This chapter contains important coding problems frequently asked in interviews. These problems help build logic, problem-solving ability, and coding confidence. Each problem includes: Problem statement Approach Code Explanation
**Prerequisites.** None recorded.

---

# CODING PROBLEMS

## Introduction

This chapter contains important coding problems frequently asked in interviews. These problems help build logic, problem-solving ability, and coding confidence.

Each problem includes:

Problem statement

Approach

Code

Explanation

## Problem 1: Reverse a String

### Problem

Reverse a given string.

### Approach

- Convert string to array

- Reverse array

- Join back to string

### Code

```js
function reverseString(str) { return str.split("").reverse().join("");}console.log(reverseString("hello"));
```

### Output

### olleh

### Explanation

- split("") → converts string to array

- reverse() → reverses array

- join("") → converts back to string

## Problem 2: Check Palindrome

### Problem

Check if a string is palindrome.

### Code

```js
function isPalindrome(str) { let reversed = str.split("").reverse().join(""); return str === reversed;}console.log(isPalindrome("madam"));
```

### Output

### true

## Problem 3: Find Maximum Number in Array

### Code

```js
function findMax(arr) { return Math.max(...arr);}console.log(findMax([1, 5, 3, 9]));
```

### Output

### 9

## Problem 4: Find Minimum Number

```js
function findMin(arr) { return Math.min(...arr);}
```

## Problem 5: Sum of Array

```js
function sumArray(arr) { return arr.reduce((sum, num) => sum + num, 0);}
```

## Problem 6: Count Vowels

```js
function countVowels(str) { let count = 0; let vowels = "aeiou"; for (let char of str.toLowerCase()) { if (vowels.includes(char)) { count++; } } return count;}
```

## Problem 7: Remove Duplicates from Array

```js
function removeDuplicates(arr) { return [...new Set(arr)];}
```

## Problem 8: Factorial

```js
function factorial(n) { if (n === 0) return 1; return n * factorial(n - 1);}
```

## Problem 9: Check Even or Odd

```js
function isEven(n) { return n % 2 === 0;}
```

## Problem 10: FizzBuzz

```js
function fizzBuzz(n) { for (let i = 1; i <= n; i++) { if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz"); else if (i % 3 === 0) console.log("Fizz"); else if (i % 5 === 0) console.log("Buzz"); else console.log(i); }}
```

## Problem 11: Find Duplicate Elements

```js
function findDuplicates(arr) { let seen = new Set(); let duplicates = []; for (let num of arr) { if (seen.has(num)) { duplicates.push(num); } else { seen.add(num); } } return duplicates;}
```

## Problem 12: Sort Array

```js
function sortArray(arr) { return arr.sort((a, b) => a - b);}
```

## Problem 13: Capitalize First Letter

```js
function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1);}
```

## Problem 14: Count Occurrences

```js
function countOccurrences(arr, value) { return arr.filter(x => x === value).length;}
```

## Problem 15: Flatten Array

```js
function flatten(arr) { return arr.flat();}
```

## Real-World Example

```js
let prices = [100, 200, 300];let total = prices.reduce((sum, price) => sum + price, 0);console.log(total);
```

## Common Mistakes

- Not handling edge cases

- Writing inefficient code

- Forgetting return statement

- Using wrong data structures

- Not understanding problem properly

## Interview Questions

- How to optimize array operations?

- Difference between map, filter, reduce?

- How to remove duplicates?

- How to reverse string?

- How to handle edge cases?

## Practice Exercises

- Reverse words in sentence

- Find second largest number

- Check anagram

- Merge two arrays

- Find missing number

## Mini Practice Task

### Solve:

- Reverse string

- Find max

- Remove duplicates

## Challenge Task

### Solve:

- Implement custom map function

- Implement custom reduce

- Build mini problem solver

