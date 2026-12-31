---
lesson_id: DATA-STRUCTURES-CH19-L05
title: "Storage Index Case Studies"
chapter_id: DATA-STRUCTURES-CH19
course_id: DATA-STRUCTURES
status: completed
order: 5
difficulty: advanced
estimated_minutes: 50
---

# Storage Index Case Studies

## Why this matters

There is no single storage index that is best for every database. A transactional application may need predictable point lookups, ordered scans and frequent updates to existing rows. An event-ingestion service may receive a continuous stream of new records and write far more often than it reads. A time-series analytics platform may scan large ranges by time and compress old data. These workloads place different pressure on the storage layer.

The right question is not “Are B+ trees faster than LSM trees?” It is “Which costs dominate this workload, which guarantees matter, and what happens when the system reaches its target scale?” This lesson uses case studies to turn the structures from earlier lessons into a practical selection method.

![B+ tree and LSM structures use different update and read paths; workload characteristics determine which costs dominate.](./09-btree-versus-lsm.svg)

## Learning objectives

- Compare B+ tree and LSM tree read and write paths.
- Select candidate indexes using workload characteristics rather than slogans.
- Explain the effect of point reads, range scans, update patterns and write bursts.
- Identify caches, filters, compaction and clustering as important secondary factors.
- Write a defensible storage-index recommendation with assumptions and measurements.

## Compare the structures

A B+ tree updates the index by locating the affected leaf page and modifying it. If the page is full, it may split and update parent pages. Database engines commonly use logging and recovery mechanisms to make such page changes durable. The design supports point lookups and ordered range scans through a shallow tree, especially when upper levels remain cached.

An LSM tree puts updates into a log and a memtable, then flushes sorted files and merges them later. It can batch many small writes into larger sequential operations. A lookup may consult memory and multiple files, so filters, indexes and compaction policy are important. The engine may do more total physical writing than the application requested because files are rewritten during compaction.

The comparison is a starting point, not an immutable rule. Some B+ tree engines use write buffers and page-oriented optimisations. LSM engines may cache hot blocks, partition filters, use tiered compaction, or maintain secondary indexes. Many products combine storage techniques or expose multiple table formats.

## Workload dimensions

Before choosing, describe at least these dimensions:

- **Read/write ratio:** what share of operations are reads, inserts, updates and deletes?
- **Read shape:** are reads exact-key lookups, short ranges, long scans, prefix queries or aggregates?
- **Update locality:** do updates affect a narrow set of keys or scatter across the key space?
- **Arrival pattern:** are writes steady, bursty or bulk-loaded?
- **Data size and cache ratio:** what fraction of the active index and data can stay in RAM?
- **Latency objective:** is average throughput enough, or are tail latencies important?
- **Durability and recovery:** when can an update be acknowledged, and how much recovery time is acceptable?
- **Operational budget:** can the system reserve CPU, memory and device bandwidth for background compaction?

A workload description such as “millions of writes” is incomplete. We need the key distribution, value sizes, read pattern, update rate, concurrency and latency objectives before making a recommendation.

![A workload map links dominant query and update needs to candidate index families, while showing where measurement is required.](./10-workload-to-index-map.svg)

## Case study: order processing

Consider a transactional order service. It inserts orders, updates order status, looks up an order by identifier, and lists orders for a customer in time order. It requires predictable transactional behaviour and frequently reads recently updated records.

A B+ tree is a reasonable candidate for the primary order identifier and for a composite index on customer_id followed by created_at. It supports point lookup by order ID and ordered range scans for one customer's orders. If the table rows are clustered by the primary key, row fetches can be efficient for that key order. A secondary composite index may still require fetching base rows, so the schema and clustering strategy matter.

This recommendation is not a guarantee that a B+ tree always wins. A high update rate, random page splits, contention on hot pages or a very large working set can change the result. Measure page splits, cache hit rates, random I/O, transaction latency and write throughput with representative data.

## Case study: event ingestion

Consider an append-heavy event pipeline. It receives new events with keys derived from device and timestamp, writes them continuously, and runs occasional queries over recent time windows. Writes dominate during ingestion, and the system can process queries against a short delay or read-optimised representation.

An LSM tree is a strong candidate because it can batch incoming updates through the WAL and memtable, flush sorted runs, and handle sustained insert volume with sequential file writes. Time-ordered keys can also make range scans efficient within sorted files. Bloom filters can reduce unnecessary reads for exact-key queries against older SSTables.

However, the service must monitor compaction debt. If background merge throughput does not keep pace with ingestion, the number of files can increase, reads can slow, and the engine may apply backpressure. The design memo should specify acceptable write amplification, device bandwidth headroom, compaction concurrency, filter memory and recovery policy.

## Case study: analytics and long scans

A reporting platform may scan millions of records to aggregate activity by day. A B+ tree is useful when queries navigate narrow ordered ranges and need to fetch selected rows. An LSM engine can be effective when data is appended in sorted batches and scans can stream over SSTables. Columnar storage and zone maps may become more important for analytical workloads because they reduce irrelevant columns or blocks; those are additional storage choices beyond the two index families studied here.

A full-table scan may not need a tree index at all. Indexes add storage and update work. Sometimes the best optimisation is partition pruning, clustering, sequential scans or pre-aggregated data. Do not force an index into every query plan.

## Hybrid choices

A production system may use more than one index. A primary key can use a B+ tree while a separate write-heavy event table uses an LSM engine. A search system can combine a term dictionary, inverted lists and immutable segments. A database may store table rows in one organisation and secondary indexes in another. Hybrid designs increase operational complexity but let each structure serve a different access pattern.

The selection should also consider consistency and snapshots. An LSM engine must return the newest visible value when it appears in the memtable and several SSTables. A B+ tree engine must coordinate page updates, locking or latching, logging and recovery. Snapshot isolation, replication and transaction semantics are system-level properties; they cannot be inferred from the index structure alone.

## Build a decision memo

A useful decision memo has five parts:

1. **Workload statement:** record the operation mix, key distribution, range widths, data size, burst pattern and latency target.
2. **Candidates:** name at least two structures and explain how each serves the main operations.
3. **Cost comparison:** estimate page reads, write amplification, read amplification, space needs, cache requirements and background work.
4. **Risks:** identify the bottleneck that could reverse the recommendation, such as compaction backlog or random secondary-row reads.
5. **Validation plan:** define a repeatable benchmark using production-like data, concurrency, warm and cold cache runs, steady state and bursts.

Do not benchmark only the first few seconds of an LSM database. Initial writes may fit in memory and look extremely fast before flushes and compaction become significant. Measure long enough to reach a representative steady state, record device bytes written and monitor pending compaction work. Likewise, do not judge a B+ tree using a tiny dataset that fits completely in RAM if production data will exceed the cache.

## A compact comparison

| Workload characteristic | B+ tree tendency | LSM tree tendency |
|---|---|---|
| Exact point reads | Shallow indexed path; often predictable | May check memory and candidate files; filters and caches matter |
| Ordered range scans | Strong leaf-order traversal | Sorted runs support scans, but multiple runs may add work |
| Sustained write-heavy ingestion | Page updates and splits can create random I/O | Batches writes; compaction creates later I/O |
| Update existing keys | Direct page-level modification | Newer versions may coexist until compaction |
| Background work | Page splits, cleanup and checkpoint/recovery tasks | Flush and compaction are central ongoing processes |
| Main risk | Page contention, random reads/writes, cache misses | Read amplification, write amplification, compaction debt |

These are tendencies, not guarantees. Engine configuration, hardware, key distribution and implementation details can outweigh the family-level pattern.

## Common mistakes

- Choosing an index from a marketing claim or one synthetic benchmark.
- Treating a write-heavy workload as automatically suitable for an LSM without measuring compaction.
- Ignoring range scans, secondary row fetches and key ordering.
- Comparing only average latency while ignoring tail latency and bursts.
- Assuming an index structure determines transaction isolation or durability by itself.
- Forgetting that a full scan can outperform an index scan for low-selectivity queries.
- Failing to state the assumptions behind a recommendation.

## Exercises with answer guidance

1. A service performs 90% inserts, 8% recent-window scans and 2% exact-key lookups over a very large dataset. Which candidate would you test first? **Guidance:** an LSM tree is a reasonable first candidate, but compaction and scan performance must be measured.
2. A customer service performs frequent exact reads and ordered ranges on a composite customer/time key, with moderate updates. Which candidate is a sensible baseline? **Guidance:** a B+ tree composite index, while measuring row clustering and cache behaviour.
3. A benchmark shows an LSM writes faster for five minutes, then its latency spikes while background I/O rises. What should you inspect? **Guidance:** flush rate, pending compaction bytes, write amplification, level sizes and device bandwidth.
4. A report reads 80% of a table. Why might no index be the best plan? **Guidance:** sequential scan can be cheaper than many index lookups and scattered row fetches.
5. What information must accompany a recommendation? **Guidance:** workload mix, key distribution, size, latency objectives, assumptions, cost comparison and validation plan.

## Knowledge check

- What is the primary B+ tree advantage for ordered access? **Answer:** high fan-out and linked sorted leaves support shallow lookups and range scans.
- What is the primary LSM write strategy? **Answer:** log and buffer writes in memory, flush sorted files, and merge them later.
- What is compaction debt? **Answer:** background merge work that has accumulated faster than the engine can complete it.
- Why must benchmarks run through steady state? **Answer:** short tests can measure only the in-memory phase and hide later flush and compaction costs.
- Does an index structure determine transaction isolation? **Answer:** no; transaction semantics are provided by the broader database design.

## Summary

B+ trees are a strong baseline for predictable point lookups and ordered range scans, while LSM trees are designed to batch write-heavy workloads and organise immutable sorted runs. Neither family wins universally. Selection depends on operation mix, key distribution, cache ratio, durability, tail-latency objectives, amplification and operational capacity for background work. A sound recommendation describes the workload, compares competing costs and validates the design under representative steady-state conditions.

## Key terminology

- **Workload:** the actual mix and pattern of operations an application performs.
- **Read/write ratio:** the relative frequency of read and write operations.
- **Tail latency:** a high-percentile response time, such as p95 or p99, rather than the average.
- **Compaction debt:** pending background merge work that may affect future performance.
- **Steady state:** the sustained operating condition after buffers, caches and background processes reach a representative rhythm.
- **Clustered index:** an index whose order is closely aligned with the storage order of base records.
- **Hybrid storage design:** a system that uses different structures for different access patterns.
- **Validation plan:** a repeatable benchmark and monitoring plan used to verify a design under realistic conditions.

## Further reading

- Graefe, “Modern B-Tree Techniques,” 2011.
- O'Neil et al., “The Log-Structured Merge-Tree (LSM-Tree),” 1996.
- RocksDB Wiki, “Performance Benchmarks” and “Tuning Guide”: https://github.com/facebook/rocksdb/wiki
- PostgreSQL documentation, “Indexes”: https://www.postgresql.org/docs/current/indexes.html
- SQLite documentation, “The Database File”: https://www.sqlite.org/fileformat.html
