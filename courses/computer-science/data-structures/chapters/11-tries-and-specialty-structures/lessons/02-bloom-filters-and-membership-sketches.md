---
lesson_id: DATA-STRUCTURES-CH11-L02
title: "Bloom Filters and Membership Sketches"
chapter_id: DATA-STRUCTURES-CH11
course_id: DATA-STRUCTURES
status: completed
order: 2
---

# Bloom Filters and Membership Sketches

## Why this matters

Imagine a web service receiving millions of requests. Before doing an expensive database lookup, it wants a quick answer to the question: “Could this item be in the set?” Keeping every item in a large exact set may be expensive. A **Bloom filter** offers a compact alternative.

A Bloom filter is a space-efficient, probabilistic data structure for testing set membership. It can say “definitely not present” or “possibly present”. It may produce a false positive, but a correctly used standard Bloom filter does not produce false negatives for items that were inserted and not removed.

## Learning objectives

- Explain how a bit array and multiple hash functions form a Bloom filter.
- Insert items and test membership.
- Distinguish false positives from false negatives.
- Understand the memory, accuracy and performance trade-off.
- Identify where a Bloom filter is and is not appropriate.

## The everyday analogy

Imagine a security desk with several numbered indicator lights. To register a visitor, the desk turns on a few lights determined by the visitor's name. Later, if any required light is off, the visitor definitely was not registered. If all are on, the visitor may have been registered—or other visitors may have switched on those same lights.

A Bloom filter uses a **bit array**, an array whose cells contain only 0 or 1, and several hash functions. A hash function maps an item to an array position. Each inserted item turns on several positions.

![Bloom filter insertion and membership query using a bit array and hash positions.](./02-bloom-filter-bits.svg)

## Insert and query

Suppose the bit array has ten positions, all initially zero, and an item maps to positions 1, 4 and 7.

- Insert the item: set bits 1, 4 and 7 to 1.
- Query the same item: calculate the same positions.
- If any queried bit is 0, the item definitely was not inserted.
- If every queried bit is 1, report possibly present.

Why only “possibly”? Another combination of inserted items may already have set all those bits. The filter does not remember which item set a bit.

A **false positive** occurs when an item that was never inserted is reported as possibly present. A **false negative** occurs when an inserted item is reported absent. A standard Bloom filter without deletions has no false negatives, assuming the same hash functions and consistent input encoding are used.

## A small educational implementation

The following version uses Python's built-in hash function to demonstrate the bit operations. Python's hash values for strings are intentionally randomised between some process runs, so this example is not a persistent or production-ready filter. Production systems need stable, well-defined hash functions and careful sizing.

~~~python
class BloomFilter:
    def __init__(self, size=64, hash_count=3):
        if size <= 0 or hash_count <= 0:
            raise ValueError("size and hash_count must be positive")
        self.size = size
        self.hash_count = hash_count
        self.bits = [0] * size

    def _positions(self, item):
        for i in range(self.hash_count):
            value = hash((item, i)) % self.size
            yield value

    def add(self, item):
        for position in self._positions(item):
            self.bits[position] = 1

    def might_contain(self, item):
        return all(self.bits[p] for p in self._positions(item))


filter = BloomFilter(size=100, hash_count=4)
filter.add("srinagar")
filter.add("kashmir")

assert filter.might_contain("srinagar")
~~~

The assertion is safe because the item was inserted. A query for another item may return either False or True. If it returns False, that item is definitely absent from this filter; if it returns True, the result is only a possibility and an exact source may still need checking.

The demonstration uses a list of integer bits for clarity. A production implementation normally packs bits efficiently and uses independent or carefully derived hash positions.

## Why false positives happen

As more items are inserted, more bits become 1. Eventually many positions are already set, so a new item's positions are more likely to all be 1. This raises the false-positive probability.

The main design controls are:
- **m:** number of bits in the filter.
- **n:** number of inserted items.
- **k:** number of hash positions used per item.

For a well-behaved standard Bloom filter, an approximate false-positive probability is:

\[
p \approx \left(1-e^{-kn/m}\right)^k
\]

This is an approximation, not a guarantee for arbitrary poor hash functions. For fixed m and n, the approximate best number of hash functions is:

\[
k \approx \frac{m}{n}\ln 2
\]

More bits per stored item generally reduce false positives. Adding too many hash functions can make the filter slower and can also increase the false-positive rate after a point.

## Where it is useful

A Bloom filter can be used as a fast first check before an expensive lookup, for duplicate screening, cache admission and large-scale data processing. The exact application must tolerate the possibility of a false positive.

Do not use a standard Bloom filter when the answer must be exact and no secondary verification exists. It is also not a replacement for a full set when the application needs to retrieve stored values.

## Membership sketches and related ideas

A **membership sketch** is a compact summary designed to answer approximate questions about a collection. Bloom filters answer approximate membership questions. Other sketches estimate quantities such as distinct counts or frequency. Their answers have error models; they do not preserve all original records.

A standard Bloom filter does not support safe deletion because several inserted items may share bits. Turning a bit off could accidentally erase evidence for another item. A **counting Bloom filter** replaces bits with small counters so that removals can decrement counters, but it uses more memory and needs safeguards against counter underflow and collisions.

## Practical exercise

Create a Bloom filter with 32 bits and three hash positions.

1. Insert five distinct words.
2. Display the bit array after each insertion.
3. Query all inserted words and verify that none returns absent.
4. Query ten words that were not inserted. Record any false positives.
5. Repeat with a larger bit array and compare the results.
6. Explain why a false positive is inconvenient but a false negative would violate the standard filter's guarantee.

### Answer guidance

Every inserted word should return possibly present. Non-inserted words may return absent or possibly present. A larger bit array usually reduces collisions and false positives for the same number of inserted items, though the exact observed result depends on hash positions. The key safety rule is to treat “possibly present” as a prompt for exact verification when correctness matters.

## Common mistakes

- Saying a positive Bloom-filter result proves membership.
- Claiming standard Bloom filters have false negatives under normal insertion/query use.
- Forgetting that more inserted items raise the false-positive probability.
- Assuming a standard bit-based Bloom filter can safely delete an item.
- Using unstable or inconsistent hash functions in a persistent implementation.
- Treating a membership sketch as a replacement for the original data.

## Summary

A Bloom filter uses a compact bit array and multiple hash positions to answer membership questions. A zero bit proves absence; all-one positions mean only possible presence. The structure saves memory at the cost of false positives. Its usefulness depends on sizing, hash quality and whether the application can verify positive results elsewhere.

## Key terminology

- **Bloom filter:** A compact probabilistic structure for set-membership tests.
- **Bit array:** An array whose entries are individual 0 or 1 bits.
- **Hash function:** A function mapping an item to a position or number.
- **False positive:** An absent item is reported as possibly present.
- **False negative:** An inserted item is incorrectly reported absent.
- **Membership:** Whether an item belongs to a set.
- **False-positive probability:** Likelihood that an absent item is reported as possibly present.
- **Counting Bloom filter:** A variant using counters to support carefully managed removals.
- **Sketch:** A compact summary that estimates properties of data.

## Knowledge assessment

1. What does a zero at any queried position tell us?
2. Why can all queried positions being one still be a false positive?
3. Does a standard Bloom filter without deletion produce false negatives for inserted items?
4. What happens to false-positive probability as many more items are inserted into a fixed filter?
5. Why is deletion unsafe in a basic Bloom filter?
6. Give an example of a system that can verify a Bloom filter's positive answer.

## Further reading

- Bloom, “Space/Time Trade-offs in Hash Coding with Allowable Errors” (1970), Communications of the ACM.
- Redis Bloom documentation: https://redis.io/docs/latest/develop/data-types/probabilistic/
- Wikipedia overview for intuition: https://en.wikipedia.org/wiki/Bloom_filter
