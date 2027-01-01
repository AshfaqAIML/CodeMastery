---
lesson_id: DATA-STRUCTURES-CH16-L05
title: "String-Index Case Studies and Structure Selection"
chapter_id: DATA-STRUCTURES-CH16
course_id: DATA-STRUCTURES
status: completed
order: 5
difficulty: advanced
estimated_minutes: 45
---

# String-Index Case Studies and Structure Selection

## Why this matters

A search requirement rarely arrives as “please build a suffix array.” A product manager might ask for exact search in a document, a monitoring team might need to find any of thousands of phrases in a log stream, or a researcher might want to discover repeated fragments in a genome sequence.

The data structure should follow from the workload. Sometimes a direct scan or a well-known pattern-matching algorithm is the right answer. Sometimes a suffix array is a good static index. A suffix tree or suffix automaton may be more suitable when the application needs richer substring operations. This lesson compares those choices and brings the chapter together in a practical selection process.

## Learning objectives

- Translate a text-search requirement into a concrete workload.
- Distinguish one-off pattern matching from indexing a static text for many queries.
- Compare direct scanning, KMP, tries, Aho–Corasick, rolling hashes and suffix-based indexes.
- Explain the difference between preprocessing cost and per-query cost.
- Identify when an index must be rebuilt after text changes.
- Design a small benchmark that measures both build time and query time.
- Select an appropriate representation and justify the choice.

## Prerequisites

You should understand tries and hash tables, the suffix array and LCP array, and the conceptual suffix-tree and suffix-automaton models. The previous four lessons provide those foundations.

## Start with the real question

Before selecting a structure, write down the operations the system performs:

- Is there one text or a collection of documents?
- Is the text static, appended to, or edited in arbitrary places?
- Is there one search pattern or a large dictionary of patterns?
- Does the application need all match positions, only the first match, or the number of matches?
- Does it need exact matches, prefix matches, approximate matches or repeated-substring discovery?
- How often does the index get queried compared with how often it is rebuilt?

These questions are more important than the name of the algorithm. A suffix array is useful for a large static text that receives many substring queries. It is excessive for checking one pattern in a short message. A trie or Aho–Corasick automaton may be preferable when the system searches for many known patterns. An approximate-search requirement may need edit-distance algorithms or specialised indexes that are outside this chapter.

![A text-search workload passes through requirement analysis before choosing an algorithm or index.](./09-string-index-selection.svg)

## Compare the main approaches

| Approach | Best fit | Main cost or limitation |
|---|---|---|
| Direct scan | One or a few searches in a short text | O(nm) worst-case comparisons for text length n and pattern length m |
| KMP | One exact pattern searched in one text or stream | O(n + m) time; does not create a reusable full-text index |
| Trie | Prefix queries over a dictionary or set of keys | Memory grows with stored characters and branching |
| Aho–Corasick | Search for many known patterns in one text | Build a multi-pattern automaton; output work depends on matches |
| Rolling hash | Fast candidate matching or substring comparison | Hash collisions must be handled when exact correctness is required |
| Suffix array | Many substring queries over a mostly static text | Preprocessing and O(n) index storage; text edits can invalidate order |
| Suffix tree | Rich suffix and substring operations | More complex construction and memory management |
| Suffix automaton | Substring membership and substring statistics | More involved state construction and transition management |

KMP is a pattern-matching algorithm rather than a full-text data structure. It uses a prefix-function table to avoid rechecking characters after a partial match. It is often the best tool for one exact pattern, especially when the text arrives as a stream and cannot be indexed in advance.

Aho–Corasick extends trie ideas for multiple patterns. It combines a trie of patterns with failure links so the text can be scanned once while reporting matches. It is a more natural choice than building a suffix array when the question is “find any of these known phrases.”

A suffix array is more attractive when the text is fixed and many different patterns will be searched. It also supports LCP-based analysis and repeated-substring tasks. A suffix automaton is worth investigating when the required queries are naturally expressed through substring states, such as membership or counting distinct substrings.

## One-off search versus repeated search

Consider two situations.

**Situation A: one short message.** A user submits a message of a few hundred characters and the service checks whether it contains one prohibited phrase. Building a suffix array would cost more than searching directly. A straightforward scan or KMP is simpler, easier to test and has no index to maintain.

**Situation B: a large archive.** A service stores a fixed text archive containing millions of characters and answers many different substring queries throughout the day. Building a suffix array once may be worthwhile. Each request can use binary search over the suffix order. The build cost is shared across many queries.

The break-even point depends on the size of the text, the query rate, implementation overhead, memory limits, text changes and language runtime. Complexity analysis tells us how the work grows, but benchmarking is needed to compare real implementations.

## A reproducible benchmark design

A benchmark should measure the work that the application actually performs. Do not time only the query and ignore construction. Do not include file loading in one implementation but exclude it from another.

A simple benchmark plan is:

1. Prepare one fixed text and a list of search patterns.
2. Validate that each method returns the same match positions on a small sample.
3. Measure index construction separately from query execution.
4. Run the same query set through each approach.
5. Include patterns that exist, patterns that do not exist and patterns with repeated occurrences.
6. Repeat each measurement to reduce noise and report the median.
7. Record memory use as well as elapsed time.
8. Repeat with larger text sizes to observe how the costs grow.

The suffix-array approach from Lesson 2 has a comparison-sort prefix-doubling build of O(n log² n) time and O(n) auxiliary arrays. Its simple binary-search pattern lookup performs O(log n) suffix comparisons, each examining up to m characters, so the direct bound for that implementation is O(m log n). LCP-aware search methods can reduce repeated character comparisons, but they require additional query logic.

A benchmark should also define the meaning of a match. Does it return suffix-array order or text-position order? Does it count overlapping matches? For example, the pattern ana occurs twice in banana, and those matches overlap at the middle a. An exact test suite should preserve that behaviour.

## A small correctness reference

Use a direct scan as a reference implementation when testing a faster index. This function returns every occurrence, including overlapping matches:

~~~python
def find_all_occurrences(text, pattern):
    if pattern == "":
        raise ValueError("pattern must not be empty")

    matches = []
    start = 0

    while True:
        found = text.find(pattern, start)
        if found == -1:
            return matches
        matches.append(found)
        start = found + 1


print(find_all_occurrences("banana", "ana"))
# [1, 3]
~~~

The search resumes one position after the previous match, not after the end of the pattern. That is what allows overlapping occurrences to be returned. It is a useful oracle for testing a suffix-array implementation on small inputs.

When testing a suffix-array result, remember that its matching interval is in lexicographic order. The text positions should be sorted before comparison with the output of the direct function:

~~~python
def suffix_array_matches_in_text_order(text, suffix_array, pattern):
    left, right = find_pattern_interval(text, suffix_array, pattern)
    return sorted(suffix_array[left:right])
~~~

The function refers to the suffix-array search helper from Lesson 2. Keeping a single trusted implementation in a project is better than maintaining several slightly different copies.

## Case study: searchable application logs

Imagine an incident-response tool that stores a large, mostly immutable log snapshot. Analysts may search different error codes, service names and message fragments. They also want to discover repeated fragments that may indicate a common failure path.

A suffix array is a sensible candidate because the snapshot is relatively static and the query set changes. The application can build the suffix array once, retain the original text and answer many substring queries. LCP information can support repeated-fragment analysis.

However, the design changes if logs are appended every second and analysts need immediate search over the newest records. A single static suffix array becomes stale after each edit. One option is to maintain a small recent buffer that is scanned directly while a larger immutable archive has its own suffix index. Another option is to index time-based segments and periodically rebuild or merge them. The correct choice depends on update volume, query latency and memory budgets.

A privacy requirement may also affect the design. Search indexes can make sensitive text easier to locate. Access control, retention, encryption and deletion procedures must cover both the original text and every derived index. Removing a document from the main store is not sufficient if its contents remain in a separate suffix index or cached search structure.

![A static text archive is indexed once; queries use the index while new data can be handled separately.](./10-text-search-pipeline.svg)

## Structure-selection checklist

Use this quick decision process:

- One short text and one pattern: start with a direct scan.
- One exact pattern in a long text or stream: investigate KMP.
- Many patterns known in advance: investigate Aho–Corasick.
- Prefix completion over a dictionary: use a trie or a compact trie variant.
- Many different substring searches over static text: consider a suffix array.
- Repeated-substring and suffix-neighbour analysis: combine a suffix array with an LCP array.
- Rich branching over all suffixes: investigate a suffix tree.
- Substring-state statistics and distinct-substring counting: investigate a suffix automaton.

These are starting points, not rigid laws. Real systems may combine approaches, such as a trie over document identifiers and a suffix array inside each document or archive segment.

## Practical exercise

Choose a structure for each situation and justify your answer:

1. Check one pattern in a short user message.
2. Search for 20,000 known error phrases in one large log file.
3. Provide autocomplete for a dictionary of product names.
4. Search many different patterns in a fixed, large document archive.
5. Count distinct substrings of a static text.
6. Search a growing stream where new text arrives continuously and must be searchable immediately.

### Answer guidance

A direct scan or KMP is reasonable for the first situation. Aho–Corasick is a natural candidate for many known phrases. A trie is suitable for autocomplete. A suffix array is a strong candidate for repeated searches over a fixed archive. A suffix automaton can count distinct substrings through its state-length and suffix-link information. For a growing stream, consider streaming pattern matching or segmented indexes; a static suffix array alone does not handle arbitrary updates for free.

## Common mistakes

- Building a sophisticated index before counting how many queries will use it.
- Comparing query time while ignoring preprocessing and memory.
- Using a suffix array for a problem that is really many-pattern matching.
- Forgetting that suffix-array results are returned in suffix order.
- Failing to define overlapping-match behaviour.
- Ignoring text edits and index invalidation.
- Benchmarking implementations with different input loading or output work.
- Forgetting that derived indexes must follow the same security and retention policies as the original text.

## Summary

String-index selection starts with the workload. Direct scans and KMP are often better for one-off exact searches. Tries and Aho–Corasick suit prefix and multi-pattern tasks. Suffix arrays, trees and automata become useful when many substring queries or richer substring properties justify their preprocessing and memory. Benchmark the complete workflow, test correctness against a simple reference, and account for updates and security requirements.

## Key terminology

- **Pattern matching:** finding occurrences of a requested sequence in a text.
- **KMP:** Knuth–Morris–Pratt pattern-matching algorithm.
- **Aho–Corasick:** a multi-pattern matching automaton built from trie and failure-link ideas.
- **Preprocessing:** work performed before the query phase.
- **Break-even point:** the workload size at which preprocessing becomes worthwhile.
- **Overlapping matches:** occurrences whose character ranges share one or more positions.
- **Index invalidation:** the need to rebuild or update an index after its source data changes.

## Knowledge assessment

1. Why can a direct scan be better than a suffix array for one short message?
2. What type of workload naturally fits Aho–Corasick?
3. Why must index construction time be included in a benchmark?
4. What is the difference between a pattern-matching algorithm and a full-text index?
5. Why does a suffix array become stale after text edits?
6. Why should suffix-array results be sorted before comparing them with a direct text-order search?
7. What is one way to combine a static suffix index with continuously arriving text?
8. Why must derived indexes be covered by data-retention and access-control policies?

## Further reading

- CP-Algorithms, String Processing: https://cp-algorithms.com/string/
- Knuth, D. E., Morris, J. H. and Pratt, V. R. (1977), “Fast pattern matching in strings,” SIAM Journal on Computing, 6(2), 323–350.
- Aho, A. V. and Corasick, M. J. (1975), “Efficient string matching: an aid to bibliographic search,” Communications of the ACM, 18(6), 333–340.
