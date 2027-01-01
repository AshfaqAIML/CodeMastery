---
lesson_id: DATA-STRUCTURES-CH19-L03
title: "Log-Structured Merge Trees"
chapter_id: DATA-STRUCTURES-CH19
course_id: DATA-STRUCTURES
status: completed
order: 3
difficulty: advanced
estimated_minutes: 50
---

# Log-Structured Merge Trees

## Why this matters

A database that updates millions of records every second has a challenge: changing an existing page in place can cause many small random writes. Random writes are not always the most efficient way to use persistent storage, especially when many updates arrive continuously. A log-structured merge tree (LSM tree) takes a different approach. It first records writes sequentially, keeps a recent working set in memory, and later writes sorted batches to storage.

The design makes write handling efficient by transforming many small updates into larger sorted writes. It does not eliminate storage work. It moves some of that work into background merging, called compaction. This lesson follows the full path so that the later discussion of compaction and amplification has a clear foundation.

![An LSM write is appended to a durable log, placed in a memtable, flushed as an SSTable and later compacted.](./05-lsm-write-path.svg)

## Learning objectives

- Describe the purpose of the write-ahead log and the memtable.
- Explain how immutable sorted string tables (SSTables) are created.
- Trace a read across the memtable and stored runs.
- Explain why LSM levels require compaction.
- Identify benefits and costs of batching and sequential writes.
- Build a small in-memory model of a write, flush and lookup.

## The main components

An LSM tree is a family of structures rather than one exact file format. A common design includes:

- A **write-ahead log (WAL)** or commit log that records updates durably before they are acknowledged.
- A mutable in-memory **memtable** that collects recent key-value changes.
- An immutable memtable created when the active one reaches a configured size.
- An **SSTable**, or sorted string table, written as an immutable ordered file.
- One or more levels or collections of SSTables.
- Background **compaction** that merges files and controls how many runs a read must consult.

The WAL and the SSTable serve different purposes. The WAL is an append-only recovery record. It makes acknowledged writes recoverable after a crash, subject to the engine's durability settings. An SSTable is an organised immutable data file used for normal lookups and scans. A flush writes the in-memory sorted table to an SSTable; it does not simply rename the WAL.

## Write path step by step

Consider an application storing order-1042 as shipped.

1. The engine appends the update to the WAL according to its durability policy. Depending on configuration, the record may be synchronised to stable storage before success is returned.
2. The engine places the new key and value in the active memtable.
3. A later update for the same key replaces the visible memtable value. The log may still contain both operations because it is a history of changes.
4. When the memtable reaches its size threshold, it becomes immutable. A fresh mutable memtable accepts new writes.
5. A background flush sorts the immutable table by key and writes an SSTable.
6. The SSTable is installed in the database's metadata and becomes part of the read path. Once recovery requirements allow, old WAL segments can be discarded.

The write acknowledgement point depends on the durability policy. A system that reports success before the WAL is safely persisted has a different failure guarantee from one that forces the log to stable storage. Performance, latency and durability settings must be considered together.

## SSTables and levels

An SSTable is immutable after it is written. It commonly contains sorted key-value entries, an index that helps locate blocks, checksums, metadata and sometimes a Bloom filter. The exact layout differs among engines. Because keys are sorted, the file can support point lookups, range scans and efficient merging with another sorted file.

A newly flushed SSTable often enters a recent level or an L0 collection. Several files can overlap in key range. Over time, the engine merges them into larger files in lower levels. In a leveled organisation, files within a level are commonly arranged to have non-overlapping key ranges, while overlap can exist across levels. This helps bound the number of candidate files for a lookup.

![SSTables are immutable sorted runs. The newest level can contain overlapping key ranges, while lower levels are merged and organised.](./06-lsm-levels-and-sstables.svg)

## Read path

A read must find the newest visible value for a key. It often checks the active memtable first, then any immutable memtables that have not yet been flushed, then recent SSTables and older levels. If the same key appears in several places, the newest version wins. A deletion may be represented by a **tombstone**, a marker that hides an older value until compaction can safely remove it.

Without additional metadata, an engine might have to inspect several files to prove that a key is absent. SSTable indexes narrow the search to a block. Bloom filters can say that a file definitely does not contain a key, or that it might. A positive Bloom-filter result is only a candidate; the engine still checks the file's index and data block.

Read performance therefore depends on the number of candidate runs, filter quality, index and block cache hit rates, and whether the key is present. A point lookup for a missing key can be particularly expensive if there are many files and weak filters.

## A teaching simulation

The following model is deliberately small. It uses Python dictionaries rather than real files, so it demonstrates the logical newest-value rule and the change from a mutable table to immutable sorted runs. It does not provide crash recovery, concurrency, disk pages, tombstones or production compaction.

```python
class MiniLSM:
    def __init__(self):
        self.memtable = {}
        self.sstables = []  # newest run first

    def put(self, key, value):
        if not isinstance(key, str):
            raise TypeError("This teaching model uses string keys")
        self.memtable[key] = value

    def flush(self):
        if not self.memtable:
            return
        # A real engine writes a sorted immutable file.
        run = tuple(sorted(self.memtable.items()))
        self.sstables.insert(0, dict(run))
        self.memtable = {}

    def get(self, key):
        if key in self.memtable:
            return self.memtable[key]
        for run in self.sstables:
            if key in run:
                return run[key]
        raise KeyError(key)


db = MiniLSM()
db.put("session-1", "open")
db.put("session-2", "open")
db.flush()

db.put("session-1", "closed")
assert db.get("session-1") == "closed"

db.flush()
assert db.get("session-1") == "closed"
assert db.get("session-2") == "open"
print("runs:", len(db.sstables))
```

The model searches the newest run first. That is essential: an older file may contain an earlier value for the same key. The example uses a dictionary for fast membership checks, but an actual SSTable is an ordered file that is searched with indexes and block reads.

## Why compaction exists

Every flush can add another SSTable. If an engine kept every run forever, reads might need to inspect many files and old values would occupy storage indefinitely. Compaction merges selected sorted runs, retains the newest visible values, handles tombstones when safe, and produces new SSTables.

Compaction is necessary work, not an optional cleanup task. A system may write quickly into its memtable but later spend substantial bandwidth merging files. The balance between foreground writes and background compaction determines whether the storage engine can sustain its target workload. Chapter 19 Lesson 4 studies this cost in detail.

## Operational considerations

Memtable size determines how often flushes happen and how much memory the write path consumes. Larger memtables can create larger flushes but consume more memory and can increase recovery work if the WAL must be replayed. Frequent small flushes create more files and potentially more compaction work. WAL policy changes the point at which a write can safely be acknowledged. Snapshots and long-running readers can keep old versions alive longer, preventing compaction from discarding them.

An engine must also control **backpressure**. If compaction falls behind incoming writes, file counts and pending bytes can grow. The engine may slow or pause new writes to avoid unbounded metadata, space and read costs. This is not necessarily a bug: it is a way to protect the system when background work cannot keep pace.

## Common mistakes

- Treating the WAL as the same thing as an SSTable.
- Assuming a memtable flush merges all existing SSTables.
- Assuming SSTables are mutable after being written.
- Returning the first matching value without checking that a newer version is not present.
- Assuming Bloom filters prove a key exists.
- Describing LSM writes as free of random I/O without examining WAL policy, metadata, compaction and device behaviour.

## Exercises with answer guidance

1. Put key A with value 1, flush, then put A with value 2 in the memtable. Which value should a read return? **Guidance:** value 2, because the active memtable is newer.
2. Why does an engine retain a WAL if it also stores SSTables? **Guidance:** the WAL supports recovery of acknowledged updates not yet represented in installed SSTables.
3. Why is an SSTable sorted? **Guidance:** ordering supports indexed lookup, range scans and efficient merges.
4. What can happen if flushes create files faster than compaction can merge them? **Guidance:** reads consult more files, space and I/O increase, and the engine may apply backpressure.
5. Does a Bloom filter positive result prove a key is in an SSTable? **Guidance:** no; it means the file is a candidate and must be checked.

## Knowledge check

- What is stored in a memtable? **Answer:** recent key-value changes, typically in an ordered in-memory structure.
- Why does the WAL exist? **Answer:** to make updates recoverable after a crash according to the configured durability policy.
- What is an SSTable? **Answer:** an immutable sorted file containing key-value data and supporting metadata.
- Which copy wins when multiple runs contain the same key? **Answer:** the newest visible version, subject to snapshot and sequence-number rules.

## Summary

An LSM tree accepts writes through a durable log and an in-memory table. When the table fills, it becomes immutable and is flushed as a sorted SSTable. Reads consult recent memory and stored runs, ensuring that the newest version is returned. Compaction merges runs, controls file growth and reclaims obsolete versions when safe. The design batches writes effectively, but it moves work into background I/O and can increase the number of places a read must inspect.

## Key terminology

- **Write-ahead log (WAL):** an append-only recovery log of database changes.
- **Memtable:** a mutable in-memory table that collects recent writes.
- **Immutable memtable:** a completed in-memory table waiting to be flushed.
- **SSTable:** an immutable sorted string table file.
- **Flush:** writing an immutable memtable to a new SSTable.
- **Compaction:** merging SSTables and removing obsolete entries when safe.
- **Tombstone:** a deletion marker that masks older values.
- **LSM tree:** a storage structure that batches writes in memory and merges sorted runs on storage.

## Further reading

- O'Neil et al., “The Log-Structured Merge-Tree (LSM-Tree),” Acta Informatica, 1996.
- LevelDB documentation and implementation: https://github.com/google/leveldb
- RocksDB Wiki, “Write Ahead Log” and “MemTable”: https://github.com/facebook/rocksdb/wiki
