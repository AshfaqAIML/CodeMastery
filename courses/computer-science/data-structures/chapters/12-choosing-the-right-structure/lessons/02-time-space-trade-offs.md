---
lesson_id: DATA-STRUCTURES-CH12-L02
title: "Time-Space Trade-offs"
chapter_id: DATA-STRUCTURES-CH12
course_id: DATA-STRUCTURES
status: completed
order: 2
---

# Time-Space Trade-offs

## Why this matters

A program can often run faster by storing extra information. A program can often use less memory by calculating information again when it is needed. This is a **time-space trade-off**: choosing how much memory to spend to reduce work, or how much work to accept to save memory.

There is no free improvement. Extra indexes, caches and lookup tables need memory and must be maintained. Recalculation saves storage but consumes processor time.

## Learning objectives

- Explain time-space trade-offs with concrete examples.
- Compare precomputation, caching, indexing and recomputation.
- Estimate memory growth and operation cost.
- Recognise when extra memory is justified and when it is wasteful.

## An everyday analogy

Imagine keeping a paper directory of every contact's phone number. Finding a number is quick if the directory is organised, but maintaining it takes space and effort. If you throw away the directory, you save space but must ask around every time you need a number.

A computer faces the same choice. An additional data structure is like an index or directory: it can make future operations faster, but it consumes resources.

![Examples of spending memory to save repeated computation.](./02-time-space-options.svg)

## Example: repeated membership checks

Suppose a list contains n values and a program asks q times whether a value exists.

- Searching the list each time costs O(n) per query, or O(qn) overall.
- Building a hash set costs O(n) expected time and O(n) extra space; each later membership query is O(1) expected time.
- Total expected work becomes O(n + q).

If q is very small, building the set may not be worthwhile. If q is large, the one-time construction cost can be repaid many times.

~~~python
values = [12, 7, 31, 4, 18]
wanted = [31, 99, 7, 50]

# Repeated list membership: each check may scan the list.
list_answers = [x in values for x in wanted]

# Build once, then use a hash set for repeated membership checks.
value_set = set(values)
set_answers = [x in value_set for x in wanted]

assert list_answers == set_answers
~~~

The set uses extra memory. The example demonstrates the design choice, not a guaranteed timing result for a tiny list. For small inputs, a simple scan can be faster in practice because it has low overhead.

## Example: prefix sums

Suppose an array contains daily sales and many questions ask for the total from day L through day R.

Without precomputation, each query may scan the selected range. With a **prefix-sum array**, store the cumulative total up to every position. Then a range total can be calculated by subtracting two stored totals.

~~~python
sales = [5, 2, 7, 3, 6]
prefix = [0]

for amount in sales:
    prefix.append(prefix[-1] + amount)

def range_total(left, right):
    # Inclusive indices; validate the requested range.
    if left < 0 or right >= len(sales) or left > right:
        raise ValueError("invalid range")
    return prefix[right + 1] - prefix[left]

assert range_total(1, 3) == 12  # 2 + 7 + 3
~~~

Building the prefix array takes O(n) time and O(n) extra space. Each range query then takes O(1) time. If the underlying sales values change frequently, the stored prefix sums become expensive to maintain; a different structure may be more suitable.

## Caching and indexes

A **cache** keeps recently or frequently used results so the program does not need to recompute or fetch them again. A database **index** stores an additional organised representation of selected fields so searches can avoid scanning every row.

Both can improve response time, but both have costs:
- Extra memory or disk storage.
- Update work when the original data changes.
- Invalidation rules when cached results become outdated.
- More complicated debugging and consistency requirements.

A cache is not automatically beneficial. If items are rarely reused, it may consume memory without avoiding much work.

## Quantify the decision

Suppose a calculation takes 20 milliseconds and the same result is requested 1,000 times. Recomputing costs about 20,000 milliseconds. If calculating and storing it once takes 25 milliseconds and each cached retrieval takes 0.1 milliseconds, the total is about 125 milliseconds, plus memory and maintenance.

The arithmetic is illustrative. Real measurements depend on hardware, data, concurrency, cache misses and implementation details. Always compare equivalent workloads.

## Big-O does not tell the whole story

Two structures can both offer O(1) expected lookup but use very different amounts of memory. A dynamic array stores elements compactly. A hash table also stores buckets, metadata and unused capacity. A linked structure stores references between nodes. Real performance is affected by allocation overhead, cache locality and the language runtime.

Use complexity to understand growth as input grows. Use measurement to understand the actual implementation on the target system.

## Practical exercise

A service has 500,000 product IDs and receives 2 million membership checks each day.

1. Compare scanning a list with building a hash set once.
2. Name the additional memory cost.
3. What changes if product IDs are updated every second?
4. A report asks for thousands of range sums over an array that rarely changes. Would prefix sums help?
5. Give one reason a cache could make a system worse.

### Answer guidance

A hash set is a strong candidate because the number of lookups is large relative to updates. It needs additional storage for the set's table and metadata. Frequent updates require maintaining the set, though insertion and deletion are generally expected O(1). Prefix sums suit many range queries over mostly static values. A cache may waste memory when reuse is rare, or return stale results if invalidation is incorrect.

## Common mistakes

- Treating extra memory as free.
- Assuming caching always improves performance.
- Ignoring the cost of updating an index after source data changes.
- Comparing one-time construction with repeated query costs unfairly.
- Confusing asymptotic complexity with measured latency.
- Forgetting memory overhead beyond the raw values.

## Summary

Time-space trade-offs appear whenever a program stores extra information to avoid repeated work. Hash sets, prefix sums, caches and indexes can make common operations faster, but they require memory and maintenance. Evaluate the number of queries, update frequency, data size, memory budget and correctness requirements together.

## Key terminology

- **Time-space trade-off:** Spending memory to reduce computation, or accepting computation to save memory.
- **Precomputation:** Calculating information before it is needed.
- **Prefix sum:** A cumulative total stored to answer range-sum queries quickly.
- **Cache:** A store of reusable results or data.
- **Index:** An additional structure that speeds up searching or ordering.
- **Cache invalidation:** Ensuring cached data is refreshed or discarded when it becomes outdated.
- **Memory overhead:** Extra memory used by metadata, capacity and references beyond the raw data.

## Knowledge assessment

1. Why can a hash set speed up repeated membership checks?
2. What is the construction cost and extra space of a hash set built from n values?
3. Why are prefix sums useful for repeated range queries?
4. What problem appears when source values change frequently?
5. Give two costs of maintaining a cache.
6. Why should Big-O analysis be combined with benchmarks?

## Further reading

- Python set types: https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset
- Python time complexity notes: https://wiki.python.org/moin/TimeComplexity
- C++ containers: https://en.cppreference.com/w/cpp/container
