---
chapter_id: DATA-STRUCTURES-CH16
chapter_number: 16
title: "Advanced String Indexes"
course_id: DATA-STRUCTURES
status: completed
difficulty: advanced
order: 16
---

# Chapter 16 — Advanced String Indexes

## Chapter overview

A trie organises words by their prefixes. That makes autocomplete and dictionary lookup natural, but many text-processing tasks ask a different question: where does a pattern occur anywhere inside a long text, and which substrings repeat? Advanced string indexes organise all suffixes of a text so that substring searches and repeated-substring analysis can reuse precomputed order and shared-prefix information.

This chapter develops the ideas in a careful sequence. Learners begin with suffixes, then construct suffix arrays, add longest-common-prefix information, explore suffix trees and suffix automata, and finally select an index for a real search workload. The implementations use Python and small strings so that every intermediate result can be inspected.

## Why this chapter matters

A search program that checks every possible starting position may be sufficient for a short note. It becomes expensive when a large document, genome sequence, source-code archive or log collection is searched repeatedly. A suffix array stores the starting positions of suffixes in lexicographic order. Once built, this ordering supports binary-search-style pattern lookup. An LCP array records how much adjacent suffixes share, which helps reveal repeated substrings and supports more advanced operations.

Suffix trees and suffix automata offer different ways to represent substring structure. They are powerful, but their memory layout and construction rules are more involved. A professional engineer should understand the ideas and their trade-offs before choosing one.

## Learning objectives

By the end of this chapter, learners can:

- Distinguish a prefix, suffix, substring and subsequence.
- List and sort every suffix of a short text.
- Explain why a suffix index can support substring search.
- Construct a suffix array using prefix doubling.
- Search for a pattern using suffix-array ordering.
- Define an LCP array and compute it using Kasai's algorithm.
- Use adjacent LCP values to find a longest repeated substring.
- Explain compressed suffix-tree edges, suffix links and suffix-automaton states.
- Compare suffix arrays, LCP arrays, suffix trees, suffix automata, tries and hash-based methods.
- Select an index using workload, preprocessing, memory, update and query requirements.

## Prerequisites

Learners should understand strings, arrays, sorting, binary search, hash tables and Big-O notation. Chapter 6 introduced hashing and Chapter 11 introduced tries. This chapter revisits the relevant ideas when needed. The Python examples use zero-based string positions.

## Lessons

1. [From Tries to Suffix Indexes](./lessons/01-from-tries-to-suffix-indexes.md) — completed
2. [Suffix Arrays: Ordering Every Starting Position](./lessons/02-suffix-arrays.md) — completed
3. [Longest Common Prefix Arrays and Kasai's Algorithm](./lessons/03-lcp-arrays-and-kasai.md) — completed
4. [Suffix Trees and Suffix Automata](./lessons/04-suffix-trees-and-automata.md) — completed
5. [String-Index Case Studies and Structure Selection](./lessons/05-string-index-case-studies.md) — completed

## Practical activities

- List and sort all suffixes of a short word by hand.
- Build a suffix array using prefix doubling and compare it with Python's direct suffix sort.
- Search for several patterns, including a missing pattern and a pattern that occurs more than once.
- Build an LCP array and identify a longest repeated substring.
- Draw a compressed suffix-tree fragment and trace a suffix link.
- Compare a suffix array, trie and hash-based approach for a document-search workload.

## Assessment design

Learners complete increasingly independent tasks: suffix enumeration, suffix-array construction, pattern search, LCP calculation and structure selection. The practical assessment requires tested implementations on small inputs and a written explanation of the chosen index. Answers must distinguish worst-case guarantees from assumptions about typical data and alphabet size.

## Visual assets

Eleven original SVG diagrams are embedded in the lessons. Most lessons have two; the suffix-array lesson has three so prefix doubling and binary-search pattern lookup each receive a dedicated visual.

| Lesson | SVG asset | Visual purpose |
|---|---|---|
| 1 | `01-suffixes-of-a-string.svg` | Shows every suffix beginning at each text position. |
| 1 | `02-prefix-index-versus-suffix-index.svg` | Contrasts a word trie with a full-text suffix index. |
| 2 | `03-suffix-array-order.svg` | Maps lexicographically sorted suffixes to their starts. |
| 2 | `11-prefix-doubling-ranks.svg` | Shows rank-pair rounds and doubling prefix length. |
| 2 | `04-suffix-array-pattern-search.svg` | Shows the contiguous pattern interval and its bounds. |
| 3 | `05-lcp-neighbour-comparison.svg` | Shows LCP values between adjacent suffixes. |
| 3 | `06-repeated-substring-from-lcp.svg` | Highlights the maximum LCP and a longest repeat. |
| 4 | `07-suffix-tree-compression.svg` | Shows compressed suffix-tree edges for aba$. |
| 4 | `08-suffix-automaton-states.svg` | Shows labelled transitions and suffix links conceptually. |
| 5 | `09-string-index-selection.svg` | Maps search workloads to suitable structures. |
| 5 | `10-text-search-pipeline.svg` | Shows index build, query and update-handling stages. |

Each diagram has a descriptive title, accessible description, responsive viewBox and no external dependencies.

## Further reading

- CP-Algorithms, Suffix Array: https://cp-algorithms.com/string/suffix-array.html
- CP-Algorithms, Suffix Automaton: https://cp-algorithms.com/string/suffix-automaton.html
- Gusfield, Dan. *Algorithms on Strings, Trees, and Sequences*. Cambridge University Press.
- MIT OpenCourseWare materials on string algorithms and data structures.

## Status

All five learner-facing lessons and eleven original SVG diagrams are authored. The chapter is marked completed. Chapters 17–20 remain planned until their own manuscripts, diagrams and validation work are complete.
