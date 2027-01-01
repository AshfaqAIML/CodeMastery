---
lesson_id: DATA-STRUCTURES-CH16-L01
title: "From Tries to Suffix Indexes"
chapter_id: DATA-STRUCTURES-CH16
course_id: DATA-STRUCTURES
status: completed
order: 1
difficulty: advanced
estimated_minutes: 35
---

# From Tries to Suffix Indexes

## Why this matters

A dictionary application may need to complete a word after a user types its first few letters. A trie is a natural structure for that job because words that share a prefix also share part of the path through the trie.

Now imagine a different request: “Find every place where the letters ana occur in the text banana.” The pattern is not necessarily at the beginning of the text or at the beginning of a stored word. It can begin at any position. A prefix-oriented index does not automatically organise every possible starting position of a long text.

This lesson introduces suffixes and explains how placing every suffix into an ordered index turns substring search into a more structured problem.

## Learning objectives

- Distinguish a prefix, suffix, substring and subsequence.
- List the suffixes of a short string and retain their starting positions.
- Explain why a collection of suffixes can represent every substring.
- Sort suffixes lexicographically and interpret the result.
- Explain what a suffix index adds beyond an ordinary trie.
- Identify when a simple scan is sufficient and when repeated queries justify an index.

## Prerequisites

You should understand strings as ordered sequences of characters, zero-based indexes, arrays and the basic idea of a trie. A **prefix** is a sequence at the beginning of a string. A **suffix** is a sequence at the end. A **substring** is a continuous section. A **subsequence** keeps order but may skip characters.

## Four related string terms

Take the word banana.

- Prefixes include b, ba, ban and banana.
- Suffixes include a, na, ana, nana, anana and banana.
- Substrings include ana, nan, ban and anana.
- Subsequences include bnn and baa, even though the selected characters are not necessarily adjacent.

A substring must be continuous. A subsequence does not. This chapter focuses on suffixes because every substring is a prefix of at least one suffix.

For example, ana occurs in banana at starting positions 1 and 3. It is a prefix of the suffix beginning at position 1 (anana) and also a prefix of the suffix beginning at position 3 (ana). Therefore, searching for a substring can be reframed as searching for suffixes that begin with the requested pattern.

![Every starting position creates one suffix; a substring is a prefix of one or more suffixes.](./01-suffixes-of-a-string.svg)

## Generate every suffix

For a string of length n, there are n non-empty suffixes if empty suffixes are excluded. A suffix beginning at position i is the slice text[i:].

~~~python
def all_suffixes(text):
    return [(index, text[index:]) for index in range(len(text))]


for start, suffix in all_suffixes("banana"):
    print(start, suffix)
~~~

Output:

~~~text
0 banana
1 anana
2 nana
3 ana
4 na
5 a
~~~

The starting index is essential. Two suffixes may share characters, and the same pattern may occur at multiple starting positions. Keeping the index lets the search result point back into the original text.

A direct implementation creates each suffix by slicing. The total number of characters copied is n + (n - 1) + ... + 1 = n(n + 1) / 2. That is O(n²) copied characters. This simple method is excellent for learning and for short strings, but it is not an efficient storage strategy for very large texts.

## Sort the suffixes

A **lexicographic order** is the dictionary-like order used to compare sequences. Compare characters from left to right. At the first position where they differ, the character that comes earlier determines the smaller string. If one string is a complete prefix of another, the shorter string comes first.

~~~python
def naive_suffix_array(text):
    suffixes = [(text[index:], index) for index in range(len(text))]
    suffixes.sort()
    return [start for suffix, start in suffixes]


text = "banana"
order = naive_suffix_array(text)
print(order)  # [5, 3, 1, 0, 4, 2]
for start in order:
    print(start, text[start:])
~~~

The sorted suffixes are:

~~~text
5  a
3  ana
1  anana
0  banana
4  na
2  nana
~~~

The array [5, 3, 1, 0, 4, 2] is the suffix array for banana. It stores positions, not complete copies of all suffix strings. Later lessons build this ordering more efficiently.

## Why a suffix index helps with substring search

Suppose the requested pattern is ana. Rather than checking every character position in the text, consider the suffixes in sorted order. The suffixes beginning with ana appear together:

- a is too short to contain the full pattern.
- ana begins with the complete pattern.
- anana also begins with the complete pattern.
- banana, na and nana do not begin with it.

The matching suffixes form one contiguous interval in lexicographic order. This is the key observation behind binary-search pattern lookup in the next lesson.

A trie and a suffix index organise different relationships. A normal word trie shares prefixes among a selected collection of words. A suffix trie inserts every suffix of one text, so every substring appears along a path. That creates many nodes. A suffix array stores the same starting positions in sorted order using a much more compact representation.

![A word trie groups dictionary entries by shared prefixes; a suffix index orders every starting position in one text.](./02-prefix-index-versus-suffix-index.svg)

## A practical comparison

| Question | Prefix trie | Suffix index |
|---|---|---|
| Main input | A set of words or keys | One text or sequence |
| Relationship shared | Common prefixes | Common prefixes among all suffixes |
| Natural query | Does a key begin with this prefix? | Where does this pattern occur in the text? |
| Typical examples | Autocomplete, routing prefixes | Search, repeated substrings, sequence analysis |
| Update model | Insert or remove keys | Usually built for a text; edits may require rebuilding or a dynamic method |

There are multiple suffix indexes, and they do not all have the same query and update costs. The suffix array is especially useful when the text is mostly static and a compact index is important. Suffix trees and automata can support other operations, but they require more involved construction and implementation.

## When should you build an index?

For one short search, a simple scan is often the best engineering choice. A suffix index requires preprocessing and memory. Its value appears when the same large text receives many queries or when you need structural information such as repeated substrings.

Think about a server that stores millions of characters of logs and receives search requests all day. A single scan for every request repeats a large amount of work. A precomputed suffix index can reuse the ordering from one build. On the other hand, if new text is appended or old text is edited continuously, the cost of maintaining an index must be part of the design.

Text encoding also matters. Python strings are sequences of Unicode code points. In other environments, strings may be represented as UTF-8 bytes or UTF-16 code units. Before indexing real multilingual text, decide whether positions should refer to bytes, code units, Unicode code points or user-perceived grapheme clusters. Normalisation and case-folding may also be needed when the search should treat equivalent spellings as equal.

## Practical exercise

Use mississippi.

1. Write down every suffix with its starting index.
2. Sort the suffixes lexicographically.
3. Find the suffixes that begin with issi.
4. Explain why those matching suffixes appear together in sorted order.
5. Describe a situation where a direct scan is preferable to building a suffix index.

### Answer guidance

There are 11 non-empty suffixes. The suffixes beginning with issi start at positions 1 and 4. In lexicographic order, all strings with the same prefix occupy a contiguous region because the comparison reads characters from left to right. A direct scan is sensible when the text is small or only one or two searches are expected.

## Common mistakes

- Calling every ordered selection of characters a substring. A substring must be continuous.
- Forgetting that a suffix has to reach the end of the original string.
- Dropping starting positions when generating suffixes.
- Treating a normal word trie as if it automatically indexed every substring of one long text.
- Assuming suffix indexing is always better than scanning.
- Ignoring text encoding and normalisation when real-world positions must be reported.

## Summary

A suffix is the part of a string that begins at a position and continues to the end. Every substring is a prefix of one or more suffixes. Sorting all suffixes groups equal-prefix matches together, allowing a substring search to be narrowed to a contiguous interval. This observation leads to suffix arrays and LCP structures.

## Key terminology

- **Prefix:** a sequence at the beginning of a string.
- **Suffix:** a sequence from a starting position through the end of a string.
- **Substring:** a continuous section of a string.
- **Subsequence:** an ordered selection that may skip characters.
- **Lexicographic order:** dictionary-like ordering of sequences.
- **Suffix array:** an array of starting positions sorted by the suffixes beginning there.
- **Suffix index:** a data structure that organises suffixes to support text queries.

## Knowledge assessment

1. How does a suffix differ from a prefix?
2. Why is ana a substring of banana at two positions?
3. Why must a suffix include every character from its start to the end?
4. What does a suffix array store?
5. Why do suffixes beginning with the same pattern form a contiguous interval after sorting?
6. What is the main difference between a word trie and a suffix index?
7. Why is generating all suffix strings by slicing O(n²) in total copied characters?
8. Name two text-encoding details that matter when indexing multilingual content.

## Further reading

- CP-Algorithms, Suffix Array: https://cp-algorithms.com/string/suffix-array.html
- Gusfield, Dan. *Algorithms on Strings, Trees, and Sequences*. Cambridge University Press.
