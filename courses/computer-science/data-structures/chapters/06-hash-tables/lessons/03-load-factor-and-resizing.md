---
lesson_id: DATA-STRUCTURES-CH06-L03
title: "Load Factor and Resizing"
chapter_id: DATA-STRUCTURES-CH06
course_id: DATA-STRUCTURES
status: completed
difficulty: intermediate
estimated_minutes: 75
order: 3
---

# Load Factor and Resizing

## Why table size matters

A car park with ten spaces works well when three cars arrive. When nine spaces are occupied, finding an empty space becomes harder. Hash tables face a similar problem: as entries fill the available buckets or slots, collisions and probe lengths tend to increase.

The **load factor** measures how full a hash table is.

\[
\alpha = \frac{n}{m}
\]

Here n is the number of stored entries and m is the number of buckets or slots. In a chained table, the load factor can exceed 1. In a conventional open-addressed table, it must remain below 1.

## Learning objectives

- Calculate and interpret load factor.
- Explain why resizing improves performance.
- Rehash entries when capacity changes.
- Distinguish average insertion cost from a resize-triggering insertion.
- Explain amortised insertion cost and practical threshold trade-offs.

## What load factor tells us

Suppose a table has 8 buckets and 6 entries:

\[
\alpha = 6/8 = 0.75
\]

For chaining, this is the average number of entries per bucket, though individual buckets may differ. For open addressing, 75% of slots are occupied, leaving fewer places for new entries and longer probe sequences on average.

![As entries increase, load factor rises; resizing creates more room and redistributes entries.](./04-load-factor-resize.svg)

A low load factor uses more memory than necessary. A high load factor can increase collision work. The best threshold depends on the collision strategy, workload and implementation.

## Why simply copying slots is wrong

When capacity changes, the index formula changes because it uses the capacity. An entry previously at hash(key) mod 8 may belong at hash(key) mod 16. Therefore resizing requires **rehashing**: visit every existing key and insert it into the new table using the new capacity.

## A small chained map that resizes

~~~python
class ResizingHashMap:
    def __init__(self, capacity=4, max_load=0.75):
        if capacity <= 0:
            raise ValueError("capacity must be positive")
        if not 0 < max_load:
            raise ValueError("max_load must be positive")
        self.buckets = [[] for _ in range(capacity)]
        self.count = 0
        self.max_load = max_load

    def _index(self, key):
        return hash(key) % len(self.buckets)

    def _insert_without_resize(self, key, value):
        bucket = self.buckets[self._index(key)]
        for i, (old_key, _) in enumerate(bucket):
            if old_key == key:
                bucket[i] = (key, value)
                return False
        bucket.append((key, value))
        self.count += 1
        return True

    def _resize(self, new_capacity):
        old_entries = [entry for bucket in self.buckets for entry in bucket]
        self.buckets = [[] for _ in range(new_capacity)]
        self.count = 0
        for key, value in old_entries:
            self._insert_without_resize(key, value)

    def set(self, key, value):
        # Updating a key must not increase the entry count.
        if self.get(key, marker) is not marker:
            self._insert_without_resize(key, value)
            return
        if (self.count + 1) / len(self.buckets) > self.max_load:
            self._resize(len(self.buckets) * 2)
        self._insert_without_resize(key, value)

    def get(self, key, default=None):
        for stored_key, value in self.buckets[self._index(key)]:
            if stored_key == key:
                return value
        return default

marker = object()
table = ResizingHashMap(capacity=4, max_load=0.75)
for number in range(20):
    table.set("key-" + str(number), number)
assert table.count == 20
assert len(table.buckets) >= 32
assert table.get("key-7") == 7
old_capacity = len(table.buckets)
table.set("key-7", 700)
assert table.count == 20
assert table.get("key-7") == 700
assert len(table.buckets) == old_capacity
print("Resizing map checks passed.")
~~~

The implementation is intentionally compact and uses separate chaining. Its get operation is written before set for readability; Python resolves the method when it is called. In a production implementation, define the missing-key sentinel at class or module scope, validate all thresholds, and test keys whose values can themselves be None.

## Resize cost and amortisation

A resize from capacity m to 2m must move all n existing entries, so that particular insertion may cost O(n). But if capacity doubles, many ordinary insertions happen between resizes. Across a long sequence, the total resizing work is linear in the number of inserted entries, giving amortised O(1) insertion under the usual assumptions.

![Capacity doubles at each resize; occasional expensive rebuilds are spread across many insertions.](./05-doubling-capacity.svg)

This is the same style of reasoning used for dynamic arrays. An individual operation can be expensive even though the average cost across a sequence is small.

## Thresholds are policy, not laws

A threshold such as 0.75 is a common teaching choice, not a universal rule. Chaining may tolerate load factors above 1 because buckets can grow as lists. Open addressing generally needs a lower threshold because empty slots are required to terminate unsuccessful searches and provide insertion positions. Some implementations also resize based on tombstone counts.

## Complexity

| Operation | Typical expected cost | Important worst case |
|---|---:|---:|
| Lookup | O(1) | O(n) |
| Insert without resize | O(1) | O(n) |
| Insert that triggers rehash | O(n) | O(n) or more |
| Insert over a long sequence | O(1) amortised | One insertion may be O(n) |
| Resize | O(n) | O(n) |

## Exercises

1. A table has 12 buckets and 9 entries. Calculate its load factor.
2. A probing table has capacity 16 and 13 occupied slots. Explain why insertion may be costly.
3. Explain why entries must be rehashed rather than copied to the same numeric indices.
4. Change the example to triple capacity instead of doubling. What trade-offs might follow?
5. Add a method that returns the current load factor.
6. Test updates, collisions, and multiple consecutive resizes.

**Answer guidance:** Exercise 1 gives 0.75. Rehashing is required because modulo capacity changes. Tripling can reduce resize frequency but may allocate more unused memory and make each rebuild larger.

## Common mistakes

- Confusing load factor with the percentage of distinct hash codes.
- Copying entries to their old indices after capacity changes.
- Counting an update as a new entry.
- Resizing on every insertion.
- Assuming resizing makes the hash function better; it only changes the range and distribution may still be poor.
- Treating amortised O(1) as a guarantee that every insertion is O(1).

## Summary and terminology

Load factor describes occupancy. As it rises, collision costs usually rise. Resizing creates a larger table and rehashes entries using the new capacity. Doubling makes occasional O(n) rebuilds affordable over a long insertion sequence.

| Term | Meaning |
|---|---|
| Load factor | Number of entries divided by capacity |
| Capacity | Number of buckets or slots |
| Rehashing | Re-inserting entries using a new table size |
| Resize | Rebuilding the table at a different capacity |
| Threshold | Load-factor level that triggers growth |
| Amortised cost | Average cost across a sequence of operations |

## Knowledge check

1. Write the load-factor formula.
2. Can a chained table have a load factor above 1?
3. Why does open addressing need unused slots?
4. Why must a resize rehash keys?
5. Why can one insertion be O(n) while insertion is amortised O(1)?
6. Is 0.75 a universal threshold?

## Further reading

- Open Data Structures — Hash Tables: https://opendatastructures.org/
- Python dictionary design FAQ: https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented
- C++ unordered_map load factor: https://en.cppreference.com/w/cpp/container/unordered_map/load_factor
