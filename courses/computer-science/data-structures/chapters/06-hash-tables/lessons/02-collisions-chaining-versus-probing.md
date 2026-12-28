---
lesson_id: DATA-STRUCTURES-CH06-L02
title: "Collisions: Chaining versus Probing"
chapter_id: DATA-STRUCTURES-CH06
course_id: DATA-STRUCTURES
status: completed
difficulty: intermediate
estimated_minutes: 80
order: 2
---

# Collisions: Chaining versus Probing

## Why collisions are normal

A table has a limited number of buckets, while the possible keys may be practically unlimited. Eventually different keys must map to the same bucket. This is called a **collision**. It is not a failure: a hash table is correct when it can store, find and remove colliding keys without mixing up their values.

Two major strategies are **separate chaining** and **open addressing**.

## Learning objectives

- Explain why collisions are unavoidable.
- Implement separate chaining with bucket lists.
- Implement linear probing with tombstones.
- Compare memory, cache behaviour and deletion complexity.
- Explain clustering and why a search must follow the same probe sequence used by insertion.

## Separate chaining

Each bucket stores a small collection of entries. If several keys map to bucket 2, they share that bucket's chain. A lookup checks only the entries in the selected chain.

![Separate chaining stores colliding entries together inside the same bucket.](./02-separate-chaining.svg)

~~~python
class ChainedHashMap:
    def __init__(self, capacity=8):
        self.buckets = [[] for _ in range(capacity)]
        self.count = 0

    def _index(self, key):
        return hash(key) % len(self.buckets)

    def set(self, key, value):
        bucket = self.buckets[self._index(key)]
        for i, (stored_key, _) in enumerate(bucket):
            if stored_key == key:
                bucket[i] = (key, value)
                return
        bucket.append((key, value))
        self.count += 1

    def get(self, key, default=None):
        for stored_key, value in self.buckets[self._index(key)]:
            if stored_key == key:
                return value
        return default

    def delete(self, key):
        bucket = self.buckets[self._index(key)]
        for i, (stored_key, _) in enumerate(bucket):
            if stored_key == key:
                del bucket[i]
                self.count -= 1
                return True
        return False

table = ChainedHashMap(2)
table.set("red", 1)
table.set("blue", 2)
table.set("green", 3)
assert table.get("red") == 1
assert table.get("green") == 3
assert table.delete("blue")
assert table.get("blue") is None
~~~

This implementation uses Python's built-in hash and equality. With a well-distributed hash, the expected chain length is controlled by the load factor. If every key lands in one bucket, search becomes O(n).

## Open addressing

In **open addressing**, all entries live directly inside the table array. When a target bucket is occupied, the algorithm checks another position according to a **probe sequence**. In **linear probing**, it checks the next slot, wrapping around at the end.

![Linear probing checks consecutive slots until it finds the key or an empty slot.](./03-linear-probing.svg)

~~~python
class LinearProbingMap:
    EMPTY = object()
    DELETED = object()

    def __init__(self, capacity=8):
        self.slots = [self.EMPTY] * capacity
        self.count = 0

    def _start(self, key):
        return hash(key) % len(self.slots)

    def set(self, key, value):
        first_deleted = None
        start = self._start(key)
        for step in range(len(self.slots)):
            i = (start + step) % len(self.slots)
            entry = self.slots[i]
            if entry is self.EMPTY:
                target = first_deleted if first_deleted is not None else i
                self.slots[target] = (key, value)
                self.count += 1
                return
            if entry is self.DELETED:
                if first_deleted is None:
                    first_deleted = i
            elif entry[0] == key:
                self.slots[i] = (key, value)
                return
        if first_deleted is not None:
            self.slots[first_deleted] = (key, value)
            self.count += 1
            return
        raise OverflowError("table is full")

    def get(self, key, default=None):
        start = self._start(key)
        for step in range(len(self.slots)):
            i = (start + step) % len(self.slots)
            entry = self.slots[i]
            if entry is self.EMPTY:
                return default
            if entry is not self.DELETED and entry[0] == key:
                return entry[1]
        return default

    def delete(self, key):
        start = self._start(key)
        for step in range(len(self.slots)):
            i = (start + step) % len(self.slots)
            entry = self.slots[i]
            if entry is self.EMPTY:
                return False
            if entry is not self.DELETED and entry[0] == key:
                self.slots[i] = self.DELETED
                self.count -= 1
                return True
        return False

m = LinearProbingMap(5)
m.set("A", 10)
m.set("B", 20)
m.set("C", 30)
assert m.get("A") == 10
assert m.delete("B")
assert m.get("C") == 30
m.set("D", 40)
assert m.get("D") == 40
~~~

A **tombstone** is a marker meaning a slot used to contain an entry but was deleted. Search must continue past a tombstone: the missing key may be farther along the probe sequence. Insertion remembers the first tombstone but continues searching for an existing equal key before reusing it; otherwise it could create duplicate keys.

## A crucial deletion example

Suppose A, B and C all begin at slot 3 and occupy slots 3, 4 and 0. If B is removed by marking slot 4 as completely empty, a lookup for C stops at slot 4 and incorrectly reports that C is missing. A tombstone preserves the search path.

## Compare the strategies

| Property | Separate chaining | Linear probing |
|---|---|---|
| Storage | Bucket collections | One table array |
| Collision handling | Add to bucket chain | Search next slot |
| Deletion | Remove from chain | Mark tombstone |
| Memory overhead | Per-bucket and entry references | Empty slots and tombstones |
| Locality | Bucket traversal | Often good sequential locality |
| Main risk | Long chains | Primary clustering |

**Primary clustering** means consecutive occupied slots attract more keys and make probe runs longer. Linear probing is simple and cache-friendly, but high occupancy can make it slow.

## Complexity

Both strategies usually offer expected O(1) search, insertion and deletion when hashing is good and load is controlled. Their worst case is O(n). Open addressing must resize before the table becomes full; chaining can technically continue beyond capacity, although long chains become costly.

## Exercises

1. Insert four keys that all hash to bucket 1 in a chained table. Draw the bucket.
2. For linear probing with capacity 7, insert keys whose initial index is 5, 5, 6 and 5. Show final positions.
3. Explain why a tombstone cannot be treated as an empty slot during search.
4. Implement a contains method for both classes.
5. Add a test where updating an existing key does not increase count.
6. Compare both structures under a deliberately poor hash function.

**Answer guidance:** With linear probing, the four entries beginning at 5 occupy 5, 6, 0 and 1. A tombstone preserves the evidence that a probe chain continues. Updating an existing key must replace its value without adding a second entry.

## Common mistakes

- Stopping a probe search at a tombstone.
- Reusing a tombstone before checking whether the key already exists later.
- Forgetting wraparound with modulo.
- Counting updates as new entries.
- Failing to distinguish EMPTY from DELETED.
- Claiming either collision strategy guarantees O(1) worst-case lookup.

## Summary and terminology

Chaining stores colliding entries in a bucket collection. Open addressing searches for another table slot. Linear probing is easy to implement but can cluster. Tombstones are essential for correct deletion in open-addressed tables.

| Term | Meaning |
|---|---|
| Collision | Different keys map to the same bucket |
| Separate chaining | Each bucket holds a collection of entries |
| Open addressing | Entries remain inside the table array |
| Probe sequence | Order of slots checked for a key |
| Linear probing | Check consecutive slots |
| Tombstone | Deleted marker that preserves a probe path |
| Clustering | Groups of occupied slots that increase probe work |

## Knowledge check

1. Why are collisions unavoidable?
2. How does chaining store two keys with the same index?
3. What is open addressing?
4. Why is a tombstone needed?
5. What is primary clustering?
6. What happens to worst-case search if all keys collide?

## Further reading

- Open Data Structures — Hash Tables: https://opendatastructures.org/
- Python dictionary implementation notes: https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented
- C++ unordered_map: https://en.cppreference.com/w/cpp/container/unordered_map
