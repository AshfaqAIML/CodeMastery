---
lesson_id: DATA-STRUCTURES-CH16-L02
title: "Suffix Arrays: Ordering Every Starting Position"
chapter_id: DATA-STRUCTURES-CH16
course_id: DATA-STRUCTURES
status: completed
order: 2
difficulty: advanced
estimated_minutes: 45
---

# Suffix Arrays: Ordering Every Starting Position

## Why this matters

In the previous lesson, you discovered that a substring is a prefix of one or more suffixes. Sorting all suffixes therefore puts suffixes that match a pattern next to one another. A suffix array stores that order using starting positions, so it avoids storing a separate full copy of every suffix.

This lesson turns that idea into an algorithm. First, we build a small suffix array using the obvious method so the result is easy to inspect. Then we construct it with **prefix doubling**, which repeatedly sorts suffixes by longer and longer prefixes. Finally, we use binary search to find the interval of suffixes that begin with a requested pattern.

## Learning objectives

- Define a suffix array precisely.
- Construct a suffix array for a short string by direct sorting.
- Explain the prefix-doubling idea and the role of ranks.
- Implement suffix-array construction with prefix doubling.
- Search for a pattern by finding its lower and upper suffix-array bounds.
- Explain the complexity and limitations of the teaching implementation.

## Prerequisites

You should understand suffixes, lexicographic order, arrays, sorting and binary search. Lesson 1 constructed the suffix array of banana by sorting sliced suffix strings.

## The suffix array representation

For a text of length n, the suffix array contains the n starting positions sorted by the suffixes beginning at those positions. The suffix array for banana is:

~~~python
text = "banana"
suffix_array = [5, 3, 1, 0, 4, 2]

for start in suffix_array:
    print(start, text[start:])
~~~

Output:

~~~text
5 a
3 ana
1 anana
0 banana
4 na
2 nana
~~~

The values are positions in the original text. The suffix strings are not stored in the suffix array itself; they are represented by their starting positions and the original text.

![Suffix-array entries are starting positions arranged in lexicographic suffix order.](./03-suffix-array-order.svg)

This representation is compact: the array stores n integers rather than copying O(n²) characters of suffix strings. The original text must still be available because suffix comparisons and search use it.

## The direct construction

The simplest implementation is also the most obvious:

~~~python
def build_suffix_array_naive(text):
    suffixes = [(text[i:], i) for i in range(len(text))]
    suffixes.sort()
    return [start for suffix, start in suffixes]


print(build_suffix_array_naive("banana"))
# [5, 3, 1, 0, 4, 2]
~~~

This version is useful as a reference implementation for testing. It creates every suffix and sorts the resulting strings. Because many characters are copied and compared repeatedly, it is not a suitable construction method for very large texts.

A more efficient family of algorithms avoids sorting complete suffix strings again and again. Prefix doubling is a good method to study because its central invariant is easy to explain.

## Prefix doubling: compare ranks, not whole suffixes

At the start, each suffix can be ranked by its first character. If two suffixes begin with different characters, their order is already known. If their first characters are equal, we need to look further.

The algorithm works in rounds. In a round with span k, each suffix is sorted using a pair:

- the rank of the first k-character block;
- the rank of the next k-character block, or a special value when the suffix has ended.

After sorting these pairs, the algorithm assigns new ranks. The next round doubles k. The compared prefix length grows from 1 to 2, then 4, then 8, and so on. When every suffix has a distinct rank, the suffix order is complete.

![Each round combines two ranked blocks; the compared prefix length doubles from one to two to four characters.](./11-prefix-doubling-ranks.svg)

The special rank −1 sorts before all real ranks. It marks a suffix that has no second block. It does not represent an ordinary character in the source text.

## Implement prefix doubling in Python

~~~python
def build_suffix_array(text):
    n = len(text)
    if n == 0:
        return []

    suffixes = list(range(n))
    rank = [ord(character) for character in text]
    span = 1

    while span < n:
        def key(start):
            second = rank[start + span] if start + span < n else -1
            return (rank[start], second)

        suffixes.sort(key=key)

        new_rank = [0] * n
        for position in range(1, n):
            previous = suffixes[position - 1]
            current = suffixes[position]
            if key(previous) != key(current):
                new_rank[current] = new_rank[previous] + 1
            else:
                new_rank[current] = new_rank[previous]

        rank = new_rank
        if rank[suffixes[-1]] == n - 1:
            break
        span *= 2

    return suffixes


print(build_suffix_array("banana"))
# [5, 3, 1, 0, 4, 2]
~~~

The rank array is indexed by the original text position. Its value describes the order of the prefix currently known for the suffix beginning at that position.

The nested key function creates a pair from the current position and the position span characters later. Python sorts tuples lexicographically, so the pair ordering is exactly the order needed for the next round. After sorting, new_rank gives equal ranks to equal pairs and increasing ranks to larger pairs.

This implementation uses Python's comparison sort in each round. It is a clear educational prefix-doubling implementation, but it is not the fastest possible suffix-array algorithm. With comparison sorting, a common bound for this approach is O(n log² n) time and O(n) auxiliary storage, ignoring text representation details. Specialised integer-sorting variants can reach O(n log n), and linear-time algorithms also exist under suitable assumptions.

## Search for a pattern with two binary searches

Once suffixes are sorted, all suffixes beginning with a pattern form one contiguous interval. We can find the first matching position and the first position after the matching interval.

To compare one suffix with a pattern, inspect at most the pattern's length in the original text:

~~~python
def compare_suffix_to_pattern(text, start, pattern):
    piece = text[start:start + len(pattern)]
    if piece == pattern:
        return 0
    return -1 if piece < pattern else 1


def find_pattern_interval(text, suffix_array, pattern):
    if pattern == "":
        raise ValueError("pattern must not be empty")

    def lower_bound():
        left, right = 0, len(suffix_array)
        while left < right:
            middle = (left + right) // 2
            comparison = compare_suffix_to_pattern(
                text, suffix_array[middle], pattern
            )
            if comparison < 0:
                left = middle + 1
            else:
                right = middle
        return left

    def upper_bound():
        left, right = 0, len(suffix_array)
        while left < right:
            middle = (left + right) // 2
            comparison = compare_suffix_to_pattern(
                text, suffix_array[middle], pattern
            )
            if comparison <= 0:
                left = middle + 1
            else:
                right = middle
        return left

    return lower_bound(), upper_bound()


text = "banana"
sa = build_suffix_array(text)
left, right = find_pattern_interval(text, sa, "ana")
matches = sa[left:right]
print(matches)  # [3, 1]
~~~

The interval contains suffix-array positions, not sorted text positions. The returned starts [3, 1] mean the pattern occurs at text positions 3 and 1. If an application wants occurrences in text order, it can sort those positions before returning them.

A lower bound finds the first comparison that is not smaller than the pattern. An upper bound finds the first comparison that is greater than the pattern. Treating a suffix that begins with the pattern as equal is important: the suffix may continue after the pattern ends.

![The pattern matches form a contiguous interval in the suffix-array order, found with two binary searches.](./04-suffix-array-pattern-search.svg)

## Complexity and practical limits

Let n be the text length and m the pattern length.

| Operation | Cost in this lesson's implementation |
|---|---:|
| Naive suffix generation and sorting | High copying cost; not recommended for large text |
| Prefix-doubling construction with comparison sort | O(n log² n) time, O(n) auxiliary arrays |
| One suffix/pattern comparison | O(m) character work |
| Binary-search interval | O(m log n) character work |
| Report k occurrences | O(k) to copy result positions |
| Suffix-array storage | O(n) integer positions |

A suffix array is usually static. Editing the original text can change the order of many suffixes. For text that changes frequently, consider whether rebuilding, indexing chunks or using a different data structure is more appropriate.

The code uses Python's Unicode code-point ordering. A production system should define how it handles case, accents, normalisation, token boundaries and text offsets. A case-sensitive search will not find a differently cased spelling unless the text or query is normalised consistently.

## Practical exercises

1. Build the suffix array for mississippi.
2. Search for issi and report every matching text position.
3. Search for xyz and confirm that the resulting interval is empty.
4. Explain why matching suffixes form a contiguous interval.
5. Compare the prefix-doubling result with direct suffix sorting for a, aaaa, abab and the empty string.

### Answer guidance

The substring issi appears at position 1 in mississippi. The search interval contains one suffix. The pattern xyz has no matching suffix, so the lower and upper bounds are equal. For short test strings, the direct and prefix-doubling implementations should return identical arrays. Repeated characters are useful tests because many suffixes share long prefixes.

## Common mistakes

- Sorting suffix strings and forgetting that the suffix array should contain starting positions.
- Replacing the missing second rank with zero, which may collide with a real rank.
- Forgetting to update all ranks after each sorting round.
- Doubling the span before the current rank pairs have been processed.
- Confusing suffix-array indexes with positions in the original text.
- Returning only one occurrence when the matching interval contains several.
- Ignoring the cost of comparing up to m characters during each binary-search step.

## Summary

A suffix array stores all starting positions in lexicographic suffix order. Prefix doubling builds this order by sorting pairs of ranks for progressively longer prefixes. Once built, two binary searches find the contiguous interval of suffixes that begin with a pattern. This gives a compact foundation for repeated text searches.

## Key terminology

- **Suffix array:** starting positions sorted by their suffix strings.
- **Rank:** an integer representing the relative order of a suffix prefix.
- **Prefix doubling:** a construction method that doubles the compared prefix length each round.
- **Lower bound:** the first sorted position whose value is not smaller than a target.
- **Upper bound:** the first sorted position whose value is greater than a target.
- **Pattern interval:** the contiguous suffix-array range whose suffixes begin with the pattern.

## Knowledge assessment

1. What does each suffix-array entry represent?
2. Why is the second rank sometimes set to −1?
3. What is the purpose of doubling the span?
4. Why do equal rank pairs receive equal new ranks?
5. Why are two binary searches needed?
6. What is the difference between a suffix-array index and a text position?
7. Why can prefix-doubling construction use O(n) auxiliary storage?
8. What additional factor appears in pattern-search cost when each suffix comparison inspects up to m characters?

## Further reading

- CP-Algorithms, Suffix Array: https://cp-algorithms.com/string/suffix-array.html
- Manber, U. and Myers, G. (1993), “Suffix arrays: a new method for on-line string searches,” SIAM Journal on Computing, 22(5), 935–948.
