---
lesson_id: DATA-STRUCTURES-CH16-L03
title: "Longest Common Prefix Arrays and Kasai's Algorithm"
chapter_id: DATA-STRUCTURES-CH16
course_id: DATA-STRUCTURES
status: completed
order: 3
difficulty: advanced
estimated_minutes: 40
---

# Longest Common Prefix Arrays and Kasai's Algorithm

## Why this matters

A suffix array gives us the order of every suffix, but it does not tell us how much two neighbouring suffixes have in common. That shared beginning is useful information. It helps detect repeated substrings, compare suffixes more efficiently and build more advanced text-search operations.

A **longest common prefix**, shortened to **LCP**, is the length of the longest sequence of characters that appears at the beginning of two strings. An LCP array records this value for neighbouring suffixes in suffix-array order. The direct way to calculate every value compares characters again and again. Kasai's algorithm reuses work from one suffix to the next and computes the complete LCP array in linear time.

## Learning objectives

- Define an LCP value for two strings.
- State the exact meaning of each LCP-array position.
- Calculate an LCP array by direct comparison for a short text.
- Implement Kasai's algorithm using the inverse suffix-array rank.
- Explain why the carried common-prefix length can decrease by at most one between adjacent text positions.
- Find a longest repeated substring using the largest adjacent LCP value.
- Test the implementation against a direct reference calculation.

## Prerequisites

You should understand suffix arrays, zero-based indexing and loops. Lesson 2 built a suffix array using prefix doubling. This lesson uses that suffix array as input.

## What does an LCP value describe?

Consider two suffixes:

~~~text
anana
ana
~~~

Their common beginning is ana, so their LCP length is 3. The next characters differ or one suffix ends, so the common prefix cannot be extended.

For a suffix array SA, define LCP[0] as zero. For every later position i:

~~~text
LCP[i] = LCP(text[SA[i - 1]:], text[SA[i]:])
~~~

In other words, LCP[i] compares the suffix at the previous suffix-array position with the suffix at the current position. The array has the same length as the suffix array. Its first entry is zero because there is no previous suffix to compare.

![Each LCP value is written between two neighbouring suffixes in sorted suffix-array order.](./05-lcp-neighbour-comparison.svg)

For banana, the suffix array is [5, 3, 1, 0, 4, 2]. The sorted suffixes and their LCP values are:

| Suffix-array position | Start | Suffix | LCP with previous |
|---:|---:|---|---:|
| 0 | 5 | a | 0 |
| 1 | 3 | ana | 1 |
| 2 | 1 | anana | 3 |
| 3 | 0 | banana | 0 |
| 4 | 4 | na | 0 |
| 5 | 2 | nana | 2 |

Therefore the LCP array is [0, 1, 3, 0, 0, 2].

## A direct reference implementation

The clearest method compares each neighbouring pair of suffixes from the beginning:

~~~python
def common_prefix_length(text, first, second):
    length = 0
    while (
        first + length < len(text)
        and second + length < len(text)
        and text[first + length] == text[second + length]
    ):
        length += 1
    return length


def build_lcp_naive(text, suffix_array):
    lcp = [0] * len(suffix_array)
    for order in range(1, len(suffix_array)):
        lcp[order] = common_prefix_length(
            text,
            suffix_array[order - 1],
            suffix_array[order],
        )
    return lcp


text = "banana"
sa = [5, 3, 1, 0, 4, 2]
print(build_lcp_naive(text, sa))
# [0, 1, 3, 0, 0, 2]
~~~

This version is a good correctness reference. However, consider a text made of many repeated characters, such as a long sequence of a characters. Neighbouring suffixes share long prefixes. Comparing from the beginning for every pair repeats much of the same work.

## Kasai's algorithm: reuse the previous comparison

Kasai's algorithm starts from the original text positions rather than walking through suffix-array order. It builds an inverse rank array:

- rank[start] tells us where the suffix beginning at text position start occurs in the suffix array.
- If that rank is zero, the suffix has no predecessor in sorted order.
- Otherwise, its predecessor is SA[rank[start] - 1].

The important observation is that nearby suffixes in the original text share a useful relationship. If the suffix beginning at position i has a common prefix of length h with its predecessor, then the suffix beginning at position i + 1 has at least h - 1 common characters with the corresponding predecessor candidate, unless it is the first suffix in sorted order. The first character is removed from both compared suffixes, so the known shared portion can shrink by one, not reset to zero.

Kasai's algorithm carries this known length forward. It begins comparisons at the carried position instead of checking the first characters again.

## Implement Kasai's algorithm

~~~python
def build_lcp(text, suffix_array):
    n = len(text)
    if n == 0:
        return []

    rank = [0] * n
    for order, start in enumerate(suffix_array):
        rank[start] = order

    lcp = [0] * n
    shared = 0

    for start in range(n):
        order = rank[start]

        if order == 0:
            shared = 0
            continue

        previous_start = suffix_array[order - 1]

        while (
            start + shared < n
            and previous_start + shared < n
            and text[start + shared] == text[previous_start + shared]
        ):
            shared += 1

        lcp[order] = shared

        if shared > 0:
            shared -= 1

    return lcp


text = "banana"
sa = [5, 3, 1, 0, 4, 2]
print(build_lcp(text, sa))
# [0, 1, 3, 0, 0, 2]
~~~

The rank array is the bridge between text order and suffix-array order. The outer loop visits starting positions from left to right. For each position, it finds the previous suffix in sorted order and extends the shared prefix from the carried length.

When the current suffix is first in suffix-array order, it has no predecessor. The algorithm resets the carried length to zero. After a normal comparison, it reduces the carried length by one before moving to the next text position.

## Why is the algorithm linear?

The outer loop visits n text positions. The carried shared length does not restart from zero after every comparison. Across the full run, it can increase only when the while-loop discovers new matching characters, and it decreases by at most one when the algorithm moves to the next text position.

A full accounting argument shows that the total number of successful character extensions is O(n), and the number of outer-loop iterations is also O(n). Therefore, after the suffix array is available, Kasai's algorithm constructs the LCP array in O(n) time using O(n) auxiliary storage.

The suffix-array construction cost is separate. If the prefix-doubling implementation from the previous lesson is used, the total pipeline is dominated by that construction rather than the LCP pass.

## Find a longest repeated substring

The largest LCP value identifies the longest common prefix between two neighbouring suffixes. Because those suffixes are both part of the same original text, that common prefix is a repeated substring.

~~~python
def longest_repeated_substring(text, suffix_array, lcp):
    if not text or not lcp:
        return ""

    best_order = max(range(len(lcp)), key=lcp.__getitem__)
    best_length = lcp[best_order]

    if best_length == 0:
        return ""

    start = suffix_array[best_order]
    return text[start:start + best_length]


text = "banana"
sa = [5, 3, 1, 0, 4, 2]
lcp = build_lcp(text, sa)
print(longest_repeated_substring(text, sa, lcp))
# ana
~~~

For banana, the largest LCP value is 3. It occurs between suffixes anana and ana, so the longest repeated substring is ana. It appears at original text positions 1 and 3.

![The maximum adjacent LCP value highlights the longest repeated substring shared by two suffixes.](./06-repeated-substring-from-lcp.svg)

If several repeated substrings have the same maximum length, this function returns one of them. A production requirement that asks for every longest repeated substring must collect all positions with the maximum LCP value and account for duplicates.

## Validation strategy

A good way to test an optimised algorithm is to compare it with a simple reference implementation on small inputs.

~~~python
def validate_lcp(text):
    sa = sorted(range(len(text)), key=lambda start: text[start:])
    fast = build_lcp(text, sa)
    slow = build_lcp_naive(text, sa)
    assert fast == slow
    return sa, fast


for sample in ["a", "aaaa", "banana", "mississippi", "abracadabra"]:
    sa, lcp = validate_lcp(sample)
    print(sample, sa, lcp)
~~~

This test set includes one-character text, repeated characters, repeated substrings and mixed characters. More thorough testing should also include the empty string, a text with no repeated characters, punctuation and non-ASCII text.

## Practical exercises

1. Calculate the LCP array for the suffixes of mississippi.
2. Run both the naive and Kasai implementations and compare their outputs.
3. Find one longest repeated substring in abracadabra.
4. Explain why Kasai's algorithm stores the inverse rank array.
5. Create a random short string from three letters and compare the two implementations for at least 100 examples.

### Answer guidance

For mississippi, use the suffix array from your implementation rather than guessing the order. The two LCP functions must return identical arrays. For abracadabra, abra is a repeated substring of length four. The inverse rank allows the algorithm to find the predecessor of the suffix beginning at the current text position in constant time.

## Common mistakes

- Defining LCP[i] against the next suffix when the implementation expects the previous suffix.
- Forgetting that LCP[0] is zero.
- Storing a common-prefix length at a text position instead of its suffix-array rank.
- Failing to reset the carried length when rank is zero.
- Forgetting to decrease the carried length before the next text position.
- Claiming the complete suffix-array-plus-LCP pipeline is O(n) when the chosen suffix-array construction is slower.
- Reporting only one longest repeat when the task asks for every maximum-length match.

## Summary

An LCP array records the shared-prefix length between neighbouring suffixes in suffix-array order. Kasai's algorithm builds it in O(n) time by translating text positions into suffix-array ranks and reusing a carried common-prefix length. The maximum LCP value reveals a longest repeated substring.

## Key terminology

- **LCP:** the length of the longest common prefix of two strings.
- **LCP array:** the shared-prefix lengths between neighbouring suffixes in suffix-array order.
- **Inverse rank:** a mapping from original text position to suffix-array position.
- **Kasai's algorithm:** a linear-time algorithm for constructing an LCP array from a text and its suffix array.
- **Longest repeated substring:** a longest continuous sequence that occurs at least twice in a text.

## Knowledge assessment

1. What two suffixes does LCP[i] compare?
2. Why is the first LCP entry zero?
3. What information does the inverse rank array store?
4. Why can the carried prefix length decrease by one rather than restarting from zero?
5. What is the time complexity of Kasai's algorithm after the suffix array is available?
6. How does the maximum LCP value identify a repeated substring?
7. Why should an optimised implementation be compared with a naive reference?
8. What additional work is needed to report every longest repeated substring when several ties exist?

## Further reading

- CP-Algorithms, Suffix Array and LCP: https://cp-algorithms.com/string/suffix-array.html
- Kasai, T. et al. (2001), “Linear-time longest-common-prefix computation in suffix arrays and its applications,” CPM 2001.
