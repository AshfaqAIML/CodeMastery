---
lesson_id: DATA-STRUCTURES-CH13-L02
title: "Build a Hash Map from Scratch"
chapter_id: DATA-STRUCTURES-CH13
course_id: DATA-STRUCTURES
status: completed
order: 2
---

# Build a Hash Map from Scratch

## Why this matters

A hash map stores pairs: a key and the value associated with that key. It is like a set of labelled mailboxes. You use a name or number to decide where to look, rather than checking every box one by one.

Python dictionaries and C++ unordered maps are built on this idea. In this lesson, you will build a small map using **separate chaining**: each table slot holds a short list of entries. When two keys point to the same slot, both entries share that list.

## Learning objectives

- Explain hashing, buckets, collisions and load factor.
- Implement a hash map with separate chaining.
- Support set, get, contains and delete operations.
- Resize the table when the load factor becomes too high.
- Test collisions, updates, missing keys and resizing.
- Explain average-case and worst-case complexity.

## Prerequisites

You should understand arrays, lists, key-value pairs, equality, functions and the dynamic array from Lesson 1. That lesson showed how a table can grow; now we use an array of buckets to organise key-value entries.

## Hashing and buckets

A **hash function** converts a key into an integer-like hash value. The map turns that value into a bucket index, usually by taking the remainder after division by table capacity.

A **bucket** is one position in the table. A **collision** happens when different keys are assigned to the same bucket. Collisions are normal; a correct map must handle them.

![Different keys can map to the same bucket, where a chain stores their entries.](./03-hash-map-collisions.svg)

For this implementation, each bucket is a Python list of key-value pairs. To find a key, calculate its bucket and scan only that bucket's chain, comparing keys for equality.

## The load factor

The **load factor** is:

\[
\alpha = \frac{\text{number of stored entries}}{\text{number of buckets}}
\]

If a table has 8 buckets and 6 entries, its load factor is 0.75. As the load factor grows, chains tend to become longer. We resize when the load factor exceeds 0.75.

Resizing creates a larger bucket array and redistributes every existing entry using the new capacity. We must recompute bucket positions because the modulus changes.

## Implement the map

~~~python
class HashMap:
    def __init__(self, capacity=8, max_load_factor=0.75):
        if capacity < 1:
            raise ValueError("capacity must be positive")
        if max_load_factor <= 0:
            raise ValueError("max_load_factor must be positive")
        self._buckets = [[] for _ in range(capacity)]
        self._size = 0
        self._max_load_factor = max_load_factor

    def __len__(self):
        return self._size

    def _index(self, key):
        return hash(key) % len(self._buckets)

    def _find_entry(self, bucket, key):
        for position, (stored_key, value) in enumerate(bucket):
            if stored_key == key:
                return position
        return -1

    def _resize(self, new_capacity):
        old_buckets = self._buckets
        self._buckets = [[] for _ in range(new_capacity)]
        for bucket in old_buckets:
            for key, value in bucket:
                self._buckets[self._index(key)].append((key, value))

    def set(self, key, value):
        index = self._index(key)
        bucket = self._buckets[index]
        position = self._find_entry(bucket, key)

        if position >= 0:
            bucket[position] = (key, value)
            return

        bucket.append((key, value))
        self._size += 1
        if self._size / len(self._buckets) > self._max_load_factor:
            self._resize(len(self._buckets) * 2)

    def get(self, key, default=None):
        bucket = self._buckets[self._index(key)]
        position = self._find_entry(bucket, key)
        if position < 0:
            return default
        return bucket[position][1]

    def contains(self, key):
        bucket = self._buckets[self._index(key)]
        return self._find_entry(bucket, key) >= 0

    def delete(self, key):
        bucket = self._buckets[self._index(key)]
        position = self._find_entry(bucket, key)
        if position < 0:
            return False
        del bucket[position]
        self._size -= 1
        return True

    def items(self):
        for bucket in self._buckets:
            for key, value in bucket:
                yield key, value
~~~

Python's built-in hash() is used for hashing, but table organisation, collision handling, updates and resizing are implemented here. Keys must be hashable and must obey Python's rule that equal keys have equal hash values. Do not modify a key in a way that changes its hash while it is stored.

## Understand each operation

- **set:** calculate the bucket; replace an existing value if the key is already there; otherwise append a new pair.
- **get:** calculate the same bucket and scan for an equal key.
- **contains:** report whether a matching key exists.
- **delete:** remove the matching pair and reduce the size.
- **resize:** create more buckets and redistribute entries.

Updating an existing key does not increase size. The map stores one entry per distinct key.

## Test normal behaviour and collisions

~~~python
def test_hash_map():
    data = HashMap(capacity=2)

    data.set("name", "Amina")
    data.set("city", "Srinagar")
    assert data.get("name") == "Amina"
    assert data.get("missing") is None
    assert data.contains("city")

    old_size = len(data)
    data.set("name", "Zoya")
    assert data.get("name") == "Zoya"
    assert len(data) == old_size

    # Force different keys into the same bucket.
    class SameHash:
        def __init__(self, label):
            self.label = label
        def __hash__(self):
            return 1
        def __eq__(self, other):
            return isinstance(other, SameHash) and self.label == other.label

    first = SameHash("first")
    second = SameHash("second")
    data.set(first, 100)
    data.set(second, 200)
    assert data.get(first) == 100
    assert data.get(second) == 200

    assert data.delete("city") is True
    assert data.contains("city") is False
    assert data.delete("not-present") is False

    for number in range(100):
        data.set(f"key-{number}", number)
    for number in range(100):
        assert data.get(f"key-{number}") == number

    print("All hash map tests passed.")

if __name__ == "__main__":
    test_hash_map()
~~~

The custom SameHash keys deliberately return the same hash value. This creates collisions and checks that the chain scan compares actual keys rather than assuming one bucket contains only one entry.

## Complexity analysis

| Operation | Average expected | Worst case |
|---|---:|---:|
| set | O(1) | O(n) |
| get | O(1) | O(n) |
| contains | O(1) | O(n) |
| delete | O(1) | O(n) |
| resize | O(n) | O(n) |
| iterate over all entries | O(n) | O(n) |

Average expected constant-time operations depend on suitable hash distribution and a controlled load factor. If many keys collide into one bucket, operations can become linear. Separate chaining means a collision does not overwrite an earlier entry.

## Important design limits

- The table does not shrink after deletions. A production design may add a lower threshold and a safe shrink policy.
- The implementation does not support a custom hash function.
- Python hash values can vary across processes for some built-in types. Do not persist bucket indexes between runs.
- This teaching map is not thread-safe.
- get(key, default=None) cannot distinguish a missing key from a key whose stored value is None; a production API can use a unique sentinel object.

## Practical exercises

1. Add keys() and values() methods.
2. Add clear(), emptying every bucket.
3. Add load_factor().
4. Test several distinct keys with identical hashes, then delete the middle key in their chain.
5. Explain why resizing must redistribute every entry rather than merely copy bucket lists.

### Answer guidance

keys() can yield each key while traversing all buckets. A load-factor method returns size divided by bucket count. During resize, each key's new bucket is based on the new capacity, so the old bucket index cannot be reused. Deleting one chain entry must leave the other colliding entries reachable.

## Common mistakes

- Assuming collisions cannot happen.
- Replacing a bucket's old entry when a different key collides.
- Increasing size when updating an existing key.
- Forgetting to recompute bucket indexes after resizing.
- Comparing only hash values instead of keys for equality.
- Claiming worst-case O(1) for hash map operations.
- Using mutable keys whose hash or equality behaviour changes after insertion.

## Summary

A hash map combines a bucket array, a hash function and a collision strategy. Separate chaining stores colliding entries in the same bucket list. The load factor helps decide when to resize. Under suitable hash distribution, lookup and update are expected O(1), but poor distribution can produce O(n) worst-case operations.

## Key terminology

- **Hash function:** converts a key into a hash value.
- **Bucket:** a slot in the hash table.
- **Collision:** two distinct keys map to the same bucket.
- **Separate chaining:** stores colliding entries in a list at a bucket.
- **Load factor:** entries divided by number of buckets.
- **Rehashing:** redistributing entries when table capacity changes.
- **Hashable:** a key type whose hash and equality behaviour remains stable while used in a map.

## Knowledge assessment

1. What does a hash function do?
2. What is a collision, and why must a map handle it?
3. How does separate chaining resolve collisions?
4. What does a load factor of 1.0 mean?
5. Why must entries be redistributed after resizing?
6. Why is average O(1) not a worst-case guarantee?
7. Why must updating an existing key leave map size unchanged?

## Further reading

- Python data model — hash support: https://docs.python.org/3/reference/datamodel.html#object.__hash__
- Python dictionary types: https://docs.python.org/3/library/stdtypes.html#mapping-types-dict
- Open Data Structures, Hash Tables: https://opendatastructures.org/
- C++ std::unordered_map: https://en.cppreference.com/w/cpp/container/unordered_map
