---
chapter_id: DATA-STRUCTURES-CH19
chapter_number: 19
title: "External-Memory and Storage-Engine Structures"
course_id: DATA-STRUCTURES
status: completed
difficulty: advanced
order: 19
---

# Chapter 19 — External-Memory and Storage-Engine Structures

## Chapter overview

A data structure that is fast when every node fits in RAM can behave very differently when its records live on an SSD or hard drive. Storage devices transfer data in blocks or pages, and fetching one small item may require reading a much larger region. The cost of moving pages can dominate the cost of comparing keys. Storage engines therefore organise indexes to minimise expensive page transfers, make writes durable, and keep frequently used data close to the processor.

This chapter studies two major families. **B-trees and B+ trees** keep a balanced, page-oriented search structure. Their high fan-out keeps the number of page reads small, while linked leaves make ordered range scans efficient. **Log-structured merge trees (LSM trees)** collect incoming writes in memory, flush sorted files to storage, and periodically merge those files through compaction. They can make write-heavy workloads efficient, but compaction introduces extra I/O and read paths may consult several files.

The chapter also connects these structures to database indexes, write-ahead logs, Bloom filters, caches and amplification metrics. The aim is not to memorise one database product's implementation. It is to understand the design choices well enough to inspect a workload, estimate its bottlenecks and explain why a storage engine might choose one structure or a hybrid.

## Why this chapter matters

Databases, key-value stores, search systems, event platforms and embedded storage libraries depend on indexes that operate beyond the CPU cache and RAM. A poor index can force many random page reads. A write-heavy design can appear fast until compaction saturates the device. A Bloom filter can avoid unnecessary file reads, but it cannot prove that a key is present. Understanding the underlying structures makes performance symptoms easier to diagnose.

## Learning objectives

By the end of this chapter, learners can:

- Explain why external-memory algorithms count page transfers rather than only CPU operations.
- Estimate B+ tree fan-out and height from page and entry sizes.
- Trace B-tree and B+ tree search, splitting and range scans.
- Describe an LSM write path from a write-ahead log to a memtable and sorted string tables.
- Explain flush, compaction, tombstones and level organisation.
- Describe Bloom-filter false positives and why a correct filter has no false negatives.
- Calculate and compare read, write and space amplification.
- Recommend a storage index for a stated read/write workload and defend the trade-offs.

## Prerequisites

Learners should be comfortable with arrays, trees, binary search, hashing, heaps, recursion, Bloom filters and asymptotic complexity. Chapters 6, 8, 9, 11 and 15 provide useful foundations. Examples use Python to make the sequence of operations explicit; production database engines also manage concurrency, checksums, file formats, crash recovery and operating-system I/O.

## Lessons

1. [Why Storage Pages Change the Design](./lessons/01-why-storage-pages-change-the-design.md) — completed
2. [B-Trees and B+ Trees](./lessons/02-b-trees-and-b-plus-trees.md) — completed
3. [Log-Structured Merge Trees](./lessons/03-log-structured-merge-trees.md) — completed
4. [Compaction, Filters and Write Amplification](./lessons/04-compaction-filters-and-write-amplification.md) — completed
5. [Storage Index Case Studies](./lessons/05-storage-index-case-studies.md) — completed

## Practical activities

- Estimate the number of index pages needed for a dataset under several entry sizes and fan-outs.
- Trace a B+ tree lookup and a range scan, identifying each page that must be visited.
- Simulate an LSM memtable, flush two sorted runs, and merge them while retaining the newest value for each key.
- Build a small Bloom filter and test inserted keys and absent keys.
- Prepare a one-page design memo recommending an index for a write-heavy event log and a separate transactional workload.

## Assessment design

The assessment asks learners to show a B+ tree path and leaf scan, simulate an LSM flush and compaction, explain the purpose of a write-ahead log and Bloom filter, and calculate simple amplification values from a workload. A final design memo must state assumptions, identify the dominant operation, compare at least two candidate indexes and describe the operational cost that could invalidate the recommendation.

## Visual assets

Ten original, dependency-free SVG diagrams are embedded in the lessons, two for each lesson.

| Lesson | SVG asset | Visual purpose |
|---|---|---|
| 1 | 01-storage-hierarchy-and-access-cost.svg | Shows the hierarchy from processor-local memory to persistent storage and the increasing cost of moving data. |
| 1 | 02-page-oriented-tree.svg | Shows a tree whose nodes are stored in pages and whose fan-out reduces page reads. |
| 2 | 03-bplus-node-fanout.svg | Shows separator keys and child pointers inside an internal page. |
| 2 | 04-linked-leaf-range-scan.svg | Shows how a B+ tree range scan continues across linked leaf pages. |
| 3 | 05-lsm-write-path.svg | Follows a write through the log, memtable, flush and sorted files. |
| 3 | 06-lsm-levels-and-sstables.svg | Shows sorted-string-table runs organised by levels. |
| 4 | 07-compaction-merge.svg | Shows overlapping sorted runs merged into a cleaned output run. |
| 4 | 08-bloom-filter-read-path.svg | Shows how a Bloom filter can reject a file lookup or allow a candidate read. |
| 5 | 09-btree-versus-lsm.svg | Compares the read and write paths of B+ tree and LSM designs. |
| 5 | 10-workload-to-index-map.svg | Maps workload priorities to candidate storage index families. |

Every SVG has a descriptive title and description, readable labels, a responsive viewBox and no external dependencies.

## Further reading

- Bayer, Rudolf and Edward McCreight. “Organization and Maintenance of Large Ordered Indexes.” Acta Informatica, 1972.
- Comer, Douglas. “The Ubiquitous B-Tree.” ACM Computing Surveys, 1979.
- O'Neil, Patrick, Edward Cheng, Dieter Gawlick and Elizabeth O'Neil. “The Log-Structured Merge-Tree (LSM-Tree).” Acta Informatica, 1996.
- RocksDB Wiki, “Basic Operations” and “RocksDB Tuning Guide”: https://github.com/facebook/rocksdb/wiki
- LevelDB implementation notes: https://github.com/google/leveldb
