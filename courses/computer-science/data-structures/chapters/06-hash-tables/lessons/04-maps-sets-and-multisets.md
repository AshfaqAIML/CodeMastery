---
lesson_id: DATA-STRUCTURES-CH06-L04
title: "Maps, Sets and Multisets"
chapter_id: DATA-STRUCTURES-CH06
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 70
order: 4
---

# Maps, Sets and Multisets

## Three ways to think about collections

A map is like a contact list: look up a person's name to find a phone number. A set is like a guest list: it answers whether a name is present. A multiset is like an inventory count: it records how many times each item occurs.

Hash tables commonly power all three abstractions.

## Learning objectives

- Distinguish maps, sets and multisets.
- Use Python dict and set for common tasks.
- Implement frequency counting and membership checks.
- Explain uniqueness, equality and hashability requirements.
- Select the right abstraction for a problem.

## Map: key points to value

A **map** stores key-value pairs. Keys are unique according to the collection's equality rules. Setting an existing key replaces its value rather than creating a duplicate key.

~~~python
prices = {"tea": 20, "coffee": 45}
prices["bread"] = 35
prices["tea"] = 22
assert prices["tea"] == 22
assert len(prices) == 3
~~~

A map is useful when each identifier needs an associated record: student ID to student details, username to profile, or product code to price.

## Set: membership without duplicates

A **set** stores unique elements. It is designed for membership tests and set operations such as union, intersection and difference.

~~~python
registered = {"Amina", "Bilal", "Sara"}
registered.add("Bilal")  # no duplicate is added
assert len(registered) == 3
assert "Sara" in registered
assert registered - {"Sara"} == {"Amina", "Bilal"}
~~~

The mathematical set operations are useful for comparing groups. For example, intersection finds users who belong to both groups.

![A map associates keys with values, a set stores unique members, and a multiset stores counts.](./06-map-set-multiset.svg)

## Multiset: count repeated values

A **multiset** (also called a bag) allows repeated values and records their frequency. Python's Counter from collections provides this behaviour.

~~~python
from collections import Counter
votes = Counter(["yes", "no", "yes", "yes", "abstain"])
assert votes["yes"] == 3
assert votes["no"] == 1
assert votes.most_common(1) == [("yes", 3)]
~~~

A multiset is useful for word frequencies, inventory quantities, anagram checks and counting events.

## Build the right tool for the task

~~~python
# Map: store a value for each identifier.
marks = {"student-01": 82, "student-02": 91}

# Set: track unique identifiers.
active_students = {"student-01", "student-02"}

# Multiset: count how often each word appears.
words = Counter("red blue red green blue red".split())

assert marks["student-01"] == 82
assert "student-02" in active_students
assert words["red"] == 3
~~~

## A practical problem: find duplicates

~~~python
def find_duplicates(values):
    seen = set()
    duplicates = set()
    for value in values:
        if value in seen:
            duplicates.add(value)
        else:
            seen.add(value)
    return duplicates

assert find_duplicates([4, 2, 4, 7, 2, 9]) == {2, 4}
~~~

Expected time is O(n) for n values when hash operations are expected O(1). Extra space is O(n). A sorting-based approach uses O(n log n) time and may have different memory characteristics.

## Key requirements

Hash-backed maps and sets need keys or members that are hashable. A tuple of immutable hashable values can be a key; a list cannot. If two objects compare equal, they must have the same hash. If an object's equality-relevant fields change while it is stored, lookup behaviour can become incorrect. This is why mutable lists are not accepted as dictionary keys.

Do not rely on set iteration order as a stable sorting rule. If ordered output matters, explicitly sort it or use an ordered data structure with the required semantics.

## Complexity

| Task | Typical expected time |
|---|---:|
| Map lookup, insert, update, delete | O(1) |
| Set membership, add, remove | O(1) |
| Counter update for one item | O(1) |
| Build map/set/counts from n items | O(n) |
| Compare two sets by membership | O(n) expected |

Worst-case hash behaviour can be slower; complexity claims are expected-case descriptions, not guarantees for every adversarial input.

## Exercises

1. Choose map, set or multiset for a library catalogue, unique email registry and daily sales counts.
2. Count the frequency of each character in a string using Counter.
3. Write a function that returns common elements of two lists without duplicates.
4. Find the first value that appears twice in a sequence.
5. Explain why a list cannot be a dictionary key but a tuple of integers can.
6. Explain why updating a map key does not increase its number of entries.

**Answer guidance:** Use a map for catalogue ID-to-record, a set for unique emails and a multiset for sales counts. A tuple is immutable and hashable when all its elements are hashable. A map key is unique, so assigning again updates the associated value.

## Common mistakes

- Using a list when membership checks dominate and the collection should be unique.
- Using a set when occurrence counts matter.
- Assuming maps can contain duplicate keys.
- Using mutable or unhashable objects as keys.
- Depending on arbitrary set iteration order.
- Claiming every operation is worst-case O(1).

## Summary and terminology

A map associates unique keys with values. A set stores unique members. A multiset stores counts of repeated members. Hash-backed versions support efficient expected lookup, insertion and membership when hashing is well behaved.

| Term | Meaning |
|---|---|
| Map / dictionary | Key-value collection with unique keys |
| Set | Collection of unique elements |
| Multiset / bag | Collection that tracks repeated values |
| Membership | Whether an element is present |
| Frequency | Number of occurrences |
| Hashable | Suitable for use as a hash-backed key or member |

## Knowledge check

1. Which abstraction stores a phone number under a person's name?
2. Which abstraction removes duplicate members?
3. Which abstraction records how many times a word appears?
4. Why must equal keys have equal hashes?
5. Why should you not depend on set iteration order?
6. What is the expected time for n frequency updates?

## Further reading

- Python dictionaries: https://docs.python.org/3/library/stdtypes.html#mapping-types-dict
- Python sets: https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset
- collections.Counter: https://docs.python.org/3/library/collections.html#collections.Counter
- C++ unordered_map: https://en.cppreference.com/w/cpp/container/unordered_map
- C++ unordered_set: https://en.cppreference.com/w/cpp/container/unordered_set
