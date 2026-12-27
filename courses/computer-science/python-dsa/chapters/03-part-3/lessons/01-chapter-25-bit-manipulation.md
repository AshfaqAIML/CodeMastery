---
lesson_id: PYTHON-DSA-CH03-L01
title: "Bit Manipulation"
chapter_id: PYTHON-DSA-CH03
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "python-dsa"
original_slug: "chapter-25-bit-manipulation"
---

**Summary.** Computers store and process all information in binary form, using only two digits: 0 and 1. These binary digits are called bits. Bit manipulation refers to techniques used to operate directly on the binary representation of numbers using bitwise operators.…
**Prerequisites.** None recorded.

---

# Bit Manipulation

## Introduction

Computers store and process all information in binary form, using only two digits: 0 and 1. These binary digits are called bits.

Bit manipulation refers to techniques used to operate directly on the binary representation of numbers using bitwise operators.

Bit manipulation is important because it allows algorithms to:

perform operations very quickly

optimize memory usage

solve certain problems efficiently

manipulate data at the lowest level

Bitwise techniques are widely used in:

system programming

cryptography

graphics processing

network protocols

competitive programming

In this chapter we will study:

bitwise operators

common bit manipulation tricks

subset generation using bits

practical examples and applications

Bit manipulation is a common topic in technical interviews and competitive programming contests.

## Intuition Behind Bits

A bit represents the smallest unit of data in computing.

### Example:

### Decimal 5 = Binary 101

Each position represents a power of two.

### Example:

### Binary : 1 0 1Position: 2² 2¹ 2⁰Value : 4 0 1Total : 5

Binary representation allows computers to perform operations efficiently using logic circuits.

## Problem the Concept Solves

Many operations involving numbers can be performed faster using bit manipulation.

### Example tasks include:

- checking if a number is even or odd

- multiplying or dividing by powers of two

- toggling specific bits

- generating subsets of a set

Bit manipulation often provides solutions with very low time complexity.

## Core Theory

## Bitwise Operators

Python supports several bitwise operators.

### | Right shift |

These operators work directly on the binary representation of numbers.

## Bitwise AND (&)

The AND operator returns 1 only if both bits are 1.

### Example:

### = 1013 = 011-----------AND = 001 = 1

### Python example:

```py
print(5 & 3)
```

### Output:

### 1

## Bitwise OR (|)

The OR operator returns 1 if either bit is 1.

### Example:

### = 1013 = 011-----------OR = 111 = 7

### Python example:

```py
print(5 | 3)
```

### Output:

### 7

## Bitwise XOR (^)

The XOR operator returns 1 when bits are different.

### Example:

### = 1013 = 011-----------XOR = 110 = 6

### Python example:

```py
print(5 ^ 3)
```

### Output:

### 6

## Bitwise NOT (~)

The NOT operator inverts all bits.

### Example:

### ~5

Binary representation flips bits.

### Python example:

```py
print(~5)
```

### Output:

### -6

This occurs because Python uses two’s complement representation.

## Bit Shift Operators

Bit shifts move bits left or right.

## Left Shift (<<)

Shifts bits to the left.

Equivalent to multiplying by powers of two.

### Example:

### << 1

### Binary:

### → 1010

### Result:

### 10

### Python example:

```py
print(5 << 1)
```

## Right Shift (>>)

Shifts bits to the right.

Equivalent to dividing by powers of two.

### Example:

### >> 1

### Binary:

### → 0100

### Result:

### 4

### Python example:

```py
print(8 >> 1)
```

## Common Bit Manipulation Tricks

## Check if Number is Even

A number is even if its last bit is 0.

### Example:

```py
def is_even(n): return (n & 1) == 0
```

## Check if Number is Power of Two

### A number is power of two if:

### n & (n-1) == 0

### Example:

```py
def is_power_of_two(n): return n > 0 and (n & (n-1)) == 0
```

## Swap Two Numbers Using XOR

### a = 5b = 3a = a ^ bb = a ^ ba = a ^ b

### Result:

### a = 3b = 5

## Subset Generation Using Bit Manipulation

Bit manipulation can generate all subsets of a set.

### Example set:

### [1,2,3]

### Total subsets:

### 2^n = 8

Binary representation helps generate subsets.

### Example:

000 → []001 → [1]010 → [2]011 → [1,2]100 → [3]101 → [1,3]110 → [2,3]111 → [1,2,3]

## Python Implementation

```py
def generate_subsets(nums): n = len(nums) for mask in range(1 << n): subset = [] for i in range(n): if mask & (1 << i): subset.append(nums[i]) print(subset)generate_subsets([1,2,3])
```

## Visualization

### Example subset generation:

Numbers = [A,B,C]Binary Subset000 []001 [A]010 [B]011 [A,B]100 [C]101 [A,C]110 [B,C]111 [A,B,C]

## Time Complexity

### Subset generation complexity:

### O(2^n)

Bit manipulation makes subset generation simple and efficient.

## Real-World Applications

Bit manipulation is widely used in computing.

## Cryptography

Encryption algorithms use bitwise operations.

## Graphics Processing

Pixel data manipulation.

## Networking

Protocol headers use bit-level operations.

## Game Development

State representation using bit masks.

## Common Mistakes Beginners Make

### Misunderstanding bitwise vs logical operators

### Example:

### & vs and| vs or

### Forgetting binary representation

Understanding binary is essential.

### Incorrect bit shifting

Shifting too many bits may produce unexpected results.

## Interview Tips

Bit manipulation problems frequently appear in coding interviews.

### Common problems include:

- single number problem

- power of two detection

- counting set bits

- subset generation

### Interviewers expect candidates to understand:

- bitwise operators

- XOR properties

- efficient bit tricks.

## Exercises

## Conceptual Questions

- What is a bit in computing?

- What is the difference between AND and OR operations?

- What does XOR represent?

- What are bit shift operators?

- Why are bit operations efficient?

## Coding Exercises

- Check if a number is even using bit manipulation.

- Check if a number is power of two.

- Generate all subsets of a set using bit masks.

## Interview Problems

- Find the single number in an array where every other number appears twice.

- Count number of set bits in an integer.

- Generate all subsets of a set.

## Summary

Bit manipulation techniques provide powerful tools for solving problems efficiently in systems programming, algorithm design, and competitive programming.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- Bit manipulation operates directly on binary representations of numbers.
- Bitwise operators include AND, OR, XOR, NOT, and bit shifts.
- Bit operations are extremely fast and memory-efficient.
- Bit manipulation is useful for subset generation, optimization, and low-level programming.
- Many algorithmic problems can be solved elegantly using bit tricks.

