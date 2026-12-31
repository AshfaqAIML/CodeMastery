---
lesson_id: DATA-STRUCTURES-CH19-L04
title: "Compaction, Filters and Write Amplification"
chapter_id: DATA-STRUCTURES-CH19
course_id: DATA-STRUCTURES
status: completed
order: 4
difficulty: advanced
estimated_minutes: 55
---

# Compaction, Filters and Write Amplification

## Why this matters

An LSM tree can accept a large number of writes by placing them in memory and flushing sorted batches. But each newly flushed file may overlap older files. If the engine never merges those files, a read could need to inspect many candidates and old values would occupy storage indefinitely. Compaction solves these problems by merging sorted files and producing a better-organised set of runs.

Compaction is also the hidden cost behind many LSM performance surprises. A write may be acknowledged after entering the log and memtable, while later background work reads and rewrites the same data several times. To reason about an LSM engine, we must understand not only how fast it accepts a write, but how many bytes it eventually moves.

![Two sorted input runs are merged into a newer output run; obsolete versions and safe-to-remove tombstones can be discarded.](./07-compaction-merge.svg)

## Learning objectives

- Explain how compaction merges sorted SSTables.
- Distinguish leveled and tiered compaction at a high level.
- Explain write, read and space amplification.
- Describe Bloom-filter membership results and false positives.
- Explain why Bloom filters can rule out a file but cannot prove membership.
- Calculate a simple write-amplification example.
- Build and test a small Bloom filter.

## Compaction as a merge

Each SSTable is sorted by key, so two or more files can be merged in key order. A merge process compares the next key from each input and writes the smallest next entry to the output. If the same key appears in multiple inputs, the engine keeps the version that is newest for the current visibility rules. Sequence numbers or timestamps help establish update order.

Compaction can also remove obsolete entries. Suppose an older file says customer-7 is active, while a newer file says customer-7 is suspended. If no retained snapshot needs the older value, the output can keep only suspended. A tombstone is more delicate: it represents deletion and must not be discarded while an older copy could become visible again. The engine can remove the tombstone only when its compaction and snapshot rules prove that no older value can resurface.

Compaction is often incremental. The engine selects files according to its policy, reads them, merges overlapping key ranges and writes new files. During that work, input and output files may coexist. Space can temporarily increase before old inputs are removed.

## Leveled and tiered organisation

In a **leveled** strategy, the engine keeps separate levels with target size limits. Files in a lower level are often arranged so that their key ranges do not overlap one another, while a file may overlap several files in the next level. This limits the number of lower-level candidates for a key, helping reads. The cost is that newly written data can be rewritten as it moves through several levels.

In a **tiered** or size-tiered strategy, the engine allows several sorted runs of a similar size to accumulate, then merges them together. This can reduce repeated rewriting of data, but a read may need to inspect more runs. Space usage can also rise because multiple versions and overlapping runs coexist longer.

These are families of policies, not universal settings. Real engines may combine approaches, adjust level sizes and prioritise some key ranges. The best strategy depends on the acceptable balance among write throughput, read latency, temporary space, device bandwidth and compaction debt.

![A Bloom filter can reject an SSTable when a bit test says definitely absent; a possible match continues to the file index and data block.](./08-bloom-filter-read-path.svg)

## Amplification: bytes moved beyond the logical request

Amplification describes how much physical work a storage engine performs compared with the useful logical work requested by the application.

**Write amplification** is the total bytes written to storage divided by the logical bytes written by the application over the same interval. If the application writes 10 GB but flush and compaction produce 30 GB of storage writes, write amplification is 3.0. The metric helps reveal how much extra device bandwidth is consumed.

**Read amplification** describes how much data or how many candidate structures are examined to satisfy a read. The exact metric varies by engine: it may count storage bytes read, files consulted, or blocks checked relative to the useful result. State the measurement definition before comparing results.

**Space amplification** compares physical space occupied by the storage engine with the logical live data size. Temporary compaction output, old versions, tombstones, metadata and partially filled files can all contribute.

These costs interact. Reducing the number of overlapping files can improve read behaviour but increase rewrite work. Keeping extra copies can improve some recovery or snapshot guarantees but increase space. A good comparison always states the workload and the measurement method.

## A simple write-amplification calculation

Suppose an event-ingestion service writes 8 GB of new logical data in an hour. During that hour the storage device reports 28 GB written for this database's workload. The observed write amplification is:

```text
write_amplification = physical_bytes_written / logical_bytes_written
                    = 28 GB / 8 GB
                    = 3.5
```

This does not tell us whether the result is acceptable. We must compare it with device endurance, total write bandwidth, latency and workload objectives. We should also make sure the physical-write measurement excludes unrelated processes and that both counters cover the same interval.

## Bloom filters in the read path

A Bloom filter is a compact probabilistic structure for set membership. It answers one of two things:
- **Definitely absent:** the queried key is not in the represented set.
- **Possibly present:** the key may be present, so the engine should check the SSTable.

A correctly constructed Bloom filter has no false negatives for keys that were inserted: it should never say definitely absent for an inserted key. It can have false positives: it may say possibly present for an absent key. A false positive wastes a candidate file lookup but does not return an incorrect database value because the real index and data block still confirm membership.

A Bloom filter uses a bit array and several hash positions per key. Inserting a key sets its positions to one. A query checks the same positions. If any required bit is zero, the key was not inserted. If all are one, the key is a candidate. Different keys can set the same bits, which explains false positives.

The standard approximate false-positive probability after inserting n items into m bits with k independent hash functions is:

```text
p ≈ (1 - e^(-k n / m))^k
```

Increasing the bits per key generally reduces false positives but consumes memory. Increasing the number of hash functions is not always better; there is an approximate optimum near (m/n) multiplied by ln(2). The filter should be sized for the expected number of keys in the file.

## A runnable teaching Bloom filter

This implementation uses double hashing to derive several bit positions from a SHA-256 digest. It is not intended to replace the tuned, cache-aware Bloom filters in a database engine, but it demonstrates the contract and lets us test inserted and absent keys.

```python
from hashlib import sha256


class BloomFilter:
    def __init__(self, bit_count=512, hash_count=5):
        if bit_count <= 0 or hash_count <= 0:
            raise ValueError("bit_count and hash_count must be positive")
        self.bit_count = bit_count
        self.hash_count = hash_count
        self.bits = bytearray(bit_count)

    def _positions(self, value):
        if not isinstance(value, str):
            raise TypeError("BloomFilter keys must be strings")
        digest = sha256(value.encode("utf-8")).digest()
        first = int.from_bytes(digest[:8], "big")
        second = int.from_bytes(digest[8:16], "big") | 1
        for index in range(self.hash_count):
            yield (first + index * second) % self.bit_count

    def add(self, value):
        for position in self._positions(value):
            self.bits[position] = 1

    def might_contain(self, value):
        return all(self.bits[position] for position in self._positions(value))


filter_ = BloomFilter(bit_count=1024, hash_count=6)
known = ["alpha", "beta", "gamma", "delta"]
for key in known:
    filter_.add(key)

assert all(filter_.might_contain(key) for key in known)
print("present keys pass:", [filter_.might_contain(k) for k in known])
print("absent-key result:", filter_.might_contain("omega"))
```

The absent-key result may be either false or true. A false result is a definite rejection. A true result is only a possible match, not proof. Try increasing the number of inserted keys while keeping the bit array fixed; the false-positive rate will rise as more bits become set.

## What filters cannot do

A Bloom filter does not store the matching value, return the record location or order keys for a range scan. It is not a replacement for an SSTable index. It cannot safely handle arbitrary deletion by simply clearing the bits because a bit may be shared by other inserted keys. Counting Bloom filters and other variants exist for deletion-aware membership, but they add complexity and space.

Many LSM engines also use block-level indexes, filter partitions and caches. A Bloom filter can prevent a storage read when a file definitely lacks a key, but the benefit depends on the filter being loaded and on its false-positive probability. For a range scan, Bloom filters are generally less useful because the query asks for a range of keys rather than one exact key.

## Common mistakes

- Treating compaction as a free background task.
- Deleting a tombstone before older values are guaranteed to be irrelevant.
- Comparing write-amplification numbers from different measurement definitions.
- Believing that Bloom-filter positives prove a key exists.
- Assuming a Bloom filter is an index or can return the record itself.
- Increasing the number of hash functions without considering filter size and workload.
- Ignoring temporary space required while compaction inputs and outputs coexist.

## Exercises with answer guidance

1. A workload writes 5 GB logically and the database writes 17.5 GB physically. Calculate write amplification. **Guidance:** 17.5 / 5 = 3.5.
2. Why can a tombstone not always be discarded immediately? **Guidance:** an older file might still contain the value; removing the tombstone could make the deleted key appear again.
3. A Bloom filter returns possibly present for an absent key. Is that a correctness failure? **Guidance:** no; it is a false positive and the SSTable lookup confirms absence.
4. What can happen when compaction falls behind? **Guidance:** more candidate files, increased read amplification and space usage, and eventually backpressure.
5. Why might tiered compaction reduce writes but increase reads? **Guidance:** fewer repeated rewrites can leave more overlapping runs to consult.

## Knowledge check

- What does compaction merge? **Answer:** selected sorted SSTables or runs.
- What is write amplification? **Answer:** physical bytes written divided by logical bytes written, under a stated measurement definition.
- Can a standard Bloom filter have false negatives? **Answer:** not for correctly inserted keys when the filter is built and queried consistently.
- What does possibly present mean? **Answer:** the key may exist; a real index and data lookup is still required.

## Summary

Compaction merges sorted runs, resolves old versions and controls the number and size of SSTables. Its policy creates a trade-off among read, write and space amplification. Bloom filters reduce unnecessary point lookups by identifying files that definitely do not contain a key. Their positive answers can be false, so they are only a screening structure. Correct storage design measures the full physical work, protects tombstone semantics and budgets memory and device bandwidth for filters and compaction.

## Key terminology

- **Compaction:** merging sorted files and discarding obsolete entries when safe.
- **Leveled compaction:** organisation that maintains progressively larger levels, often with non-overlapping files within a level.
- **Tiered compaction:** organisation that accumulates several runs and merges groups of similar size.
- **Tombstone:** a deletion marker that hides older stored values.
- **Write amplification:** physical writes divided by logical application writes.
- **Read amplification:** extra file or byte work required to answer a read.
- **Space amplification:** physical storage divided by logical live data size.
- **Bloom filter:** a probabilistic set-membership structure with possible false positives and no false negatives for inserted keys.

## Further reading

- O'Neil et al., “The Log-Structured Merge-Tree (LSM-Tree),” 1996.
- Bloom, Burton H. “Space/Time Trade-offs in Hash Coding with Allowable Errors,” Communications of the ACM, 1970.
- RocksDB Wiki, “Compaction” and “Bloom Filter”: https://github.com/facebook/rocksdb/wiki
- LevelDB source and design notes: https://github.com/google/leveldb
