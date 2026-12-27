---
lesson_id: PYTHON-DSA-CH03-L02
title: "String Pattern Matching Algorithms"
chapter_id: PYTHON-DSA-CH03
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "python-dsa"
original_slug: "chapter-26-string-pattern-matching-algorithms"
---

**Summary.** Strings are one of the most commonly used data types in programming. Many applications require searching for patterns or substrings within larger text data. Examples include: searching keywords in documents DNA sequence matching in bioinformatics plagiarism…
**Prerequisites.** None recorded.

---

# String Pattern Matching Algorithms

## Introduction

Strings are one of the most commonly used data types in programming. Many applications require searching for patterns or substrings within larger text data.

Examples include:

searching keywords in documents

DNA sequence matching in bioinformatics

plagiarism detection

search engines finding relevant content

text editors implementing find-and-replace functionality

The task of locating a pattern within a larger text is called string pattern matching.

A string pattern matching algorithm determines whether a smaller string (pattern) exists within a larger string (text) and identifies its position.

In this chapter we will study two important pattern matching algorithms:

Knuth–Morris–Pratt (KMP) Algorithm

Rabin–Karp Algorithm

These algorithms improve efficiency compared to simple brute-force searching.

## Intuition Behind Pattern Matching

Suppose we want to find a word inside a paragraph.

### Example:

### Text: AABAACAADAABAABAPattern: AABA

We slide the pattern across the text and compare characters.

### Visualization:

### AABAACAADAABAABAAABA AABA AABA AABA

Whenever characters match completely, the pattern is found.

However, naive matching can be inefficient because it repeatedly compares characters that were already matched before.

Advanced algorithms avoid this unnecessary repetition.

## Problem the Concept Solves

Suppose a text contains millions of characters.

Searching a pattern repeatedly using naive methods becomes inefficient.

### Example:

### Text length = nPattern length = m

### Naive algorithm complexity:

### O(n × m)

Efficient algorithms reduce redundant comparisons and improve performance.

### For example:

### KMP algorithm → O(n)

This makes pattern matching feasible for large-scale text processing.

## Naive Pattern Matching

Before studying advanced algorithms, it is useful to understand the naive approach.

The naive method compares the pattern with every possible substring in the text.

## Example

### Text:

### ABABDABACDABABCABAB

### Pattern:

### ABABCABAB

The algorithm checks each position until a match is found.

## Python Implementation

```py
def naive_search(text, pattern): n = len(text) m = len(pattern) for i in range(n - m + 1): if text[i:i+m] == pattern: print("Pattern found at index", i)
```

## Time Complexity

### Worst case: O(n × m)

This becomes inefficient for large inputs.

## Knuth–Morris–Pratt (KMP) Algorithm

The KMP algorithm improves pattern matching by avoiding unnecessary comparisons.

Instead of restarting from the beginning after a mismatch, KMP uses information about previous matches.

The key idea is to precompute a table called the Longest Prefix Suffix (LPS) array.

## Longest Prefix Suffix (LPS)

The LPS array stores the length of the longest prefix which is also a suffix.

### Example pattern:

### ABABCABAB

### LPS array:

### [0,0,1,2,0,1,2,3,4]

This table helps determine how far the pattern should shift after a mismatch.

## KMP Algorithm Steps

- Compute the LPS array.

- Compare pattern with text.

- If mismatch occurs, use LPS to shift pattern.

- Continue until pattern is found or text ends.

## Python Implementation (KMP)

```py
def compute_lps(pattern): lps = [0] * len(pattern) length = 0 i = 1 while i < len(pattern): if pattern[i] == pattern[length]: length += 1 lps[i] = length i += 1 else: if length != 0: length = lps[length - 1] else: lps[i] = 0 i += 1 return lpsdef kmp_search(text, pattern): lps = compute_lps(pattern) i = 0 j = 0 while i < len(text): if pattern[j] == text[i]: i += 1 j += 1 if j == len(pattern): print("Pattern found at index", i-j) j = lps[j-1] elif i < len(text) and pattern[j] != text[i]: if j != 0: j = lps[j-1] else: i += 1
```

## Time Complexity (KMP)

### O(n + m)

### Where:

### n = length of textm = length of pattern

This makes KMP very efficient.

## Rabin–Karp Algorithm

The Rabin–Karp algorithm uses hashing to find patterns.

Instead of comparing characters directly, the algorithm compares hash values.

If the hash of the pattern matches the hash of a substring, a detailed comparison is performed.

## Rabin–Karp Idea

### Example:

### Text: GEEKSFORGEEKSPattern: GEEK

### Compute hash values:

### Hash(GEEK)Hash(GEEK)

If hashes match, verify characters.

This approach significantly reduces comparisons.

## Python Implementation (Rabin–Karp)

```py
def rabin_karp(text, pattern): n = len(text) m = len(pattern) pattern_hash = hash(pattern) for i in range(n - m + 1): substring = text[i:i+m] if hash(substring) == pattern_hash: if substring == pattern: print("Pattern found at index", i)
```

## Time Complexity

Worst case occurs due to hash collisions.

## Algorithm Comparison

## Visualization

### Example:

### Text: ABCDABCDABEEPattern: ABCDABE

Pattern shifts based on LPS values instead of restarting.

## Real-World Applications

String pattern matching is widely used.

## Search Engines

Finding keywords in documents.

## Bioinformatics

DNA and protein sequence matching.

## Text Editors

Find-and-replace operations.

## Cybersecurity

Detecting malware signatures.

## Common Mistakes Beginners Make

### Incorrect LPS array computation

This leads to incorrect pattern shifts.

### Ignoring hash collisions in Rabin–Karp

Hash matches must be verified.

### Incorrect boundary conditions

Index calculations must be handled carefully.

## Interview Tips

String matching problems frequently appear in coding interviews.

### Common interview questions include:

- implement KMP algorithm

- implement Rabin–Karp

- find repeated substring patterns

- longest prefix-suffix problems

### Candidates should understand:

- prefix tables

- hashing techniques

- string manipulation.

## Exercises

## Conceptual Questions

- What is string pattern matching?

- What is the limitation of naive pattern matching?

- What is the LPS array in KMP?

- How does Rabin–Karp use hashing?

- Why is KMP more efficient than naive search?

## Coding Exercises

- Implement naive pattern matching.

- Implement KMP algorithm.

- Implement Rabin–Karp algorithm.

## Interview Problems

- Find first occurrence of pattern in string.

- Detect repeated substring pattern.

- Longest prefix which is also suffix.

## Summary

String matching algorithms play a crucial role in text processing and large-scale information retrieval systems.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- String pattern matching finds a pattern within a text.
- The naive algorithm compares characters sequentially.
- KMP algorithm improves efficiency using the LPS table.
- Rabin–Karp algorithm uses hashing for faster comparisons.
- Efficient pattern matching is essential for search engines, text processing, and bioinformatics.

