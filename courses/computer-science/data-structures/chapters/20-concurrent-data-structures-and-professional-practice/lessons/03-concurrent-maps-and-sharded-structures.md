---
course_id: DATA-STRUCTURES
chapter_id: DATA-STRUCTURES-CH20
lesson_id: DATA-STRUCTURES-CH20-L03
order: 3
title: "Concurrent Maps and Sharded Structures"
status: completed
---

# Concurrent Maps and Sharded Structures

## Learning objectives

Describe why a normal map needs coordination under concurrent access, compare a single global lock with bucket-level locking, explain sharding, identify resize hazards, and choose a design using workload evidence.

## Why maps are difficult to share

A map stores key-value associations. A typical hash map uses a hash function to choose a bucket, then checks keys in that bucket. Insert, lookup and delete appear independent, but they may change shared structures: bucket chains, table capacity, size counters and resize state.

Two insertions into different buckets might be independent in principle. Two insertions into the same bucket are not. A resize can affect every bucket because entries move into a larger table. This creates a design challenge: protect enough state to preserve correctness without forcing every operation to wait for every other operation.

A normal non-thread-safe map should not be used concurrently merely because the program “usually reads different keys.” Even reads can conflict with a resize or with a write that changes internal links. Use the language's documented concurrent map or protect the entire map with a lock.

![A global lock serialises access to every map bucket.](./05-global-map-lock.svg)

## One global lock

The simplest safe design wraps every map operation in one mutex. Lookup acquires the lock, searches and releases it. Insert and delete do the same. Resize can run while holding the lock, so no other operation sees a partially moved table.

This design is easy to reason about. Its weakness is contention: even operations on unrelated keys wait for one another. If 16 threads access 16 independent buckets, a global lock may still allow only one operation inside the protected region at a time.

A global lock can nevertheless be the right choice for a small map, a low-concurrency workload, or a structure whose invariants span the whole table. Simplicity reduces bugs and may outperform a complex concurrent design when lock overhead is not the bottleneck.

## Bucket-level locking

A more concurrent design partitions the table into buckets or groups of buckets. Each partition has its own lock. Operations that touch different partitions can proceed at the same time. Operations targeting the same partition still coordinate.

![Independent bucket locks allow operations on different shards to proceed concurrently.](./06-sharded-map-locks.svg)

This is sometimes called lock striping. A hash of the key selects the bucket and therefore its lock. The design needs a consistent mapping so all operations for a key use the same lock. If an operation needs to move an entry during resize, it may need to coordinate source and destination partitions. Acquiring multiple locks in inconsistent orders can deadlock.

The number of locks is a trade-off. Too few locks cause contention. Too many locks consume memory and complicate resizing and lifecycle management. If the hash function sends many keys to one bucket, more locks do not help because the hot bucket remains a bottleneck.

## Sharding as a higher-level strategy

Sharding divides a map into several independent maps. A routing function chooses a shard, often using a portion of the key's hash. Each shard can have its own lock, capacity, metrics and even storage. The diagram shows the idea.

Sharding is more than lock striping when shards can be distributed across machines or processes. It introduces routing and data-placement decisions. A key must consistently reach its owning shard. Changing the shard count can require migration or a stable consistent-hashing scheme. Cross-shard operations, such as finding all keys or atomically updating two keys, become more difficult.

A good shard function spreads the expected key distribution. But average distribution is not enough. If one customer, account or device generates a disproportionate share of traffic, that hot key can overload one shard. Possible responses include splitting the hot key's workload, caching reads, batching writes or using a different partition key. Each changes semantics and should be justified.

## Resize and iteration

Resizing a hash map is particularly challenging. A sequential implementation allocates a larger table and redistributes entries. Concurrent operations must not observe a half-migrated state. Designs may stop all operations during resize, migrate one bucket at a time with forwarding markers, or use a specialised algorithm with versioning and careful memory reclamation.

Iteration also needs a documented contract. A snapshot iterator sees a stable view; a weakly consistent iterator may reflect some concurrent changes; a fail-fast iterator may detect modification and stop. These are different promises. Do not assume that iterating a concurrent map gives a transactionally consistent snapshot unless the documentation says so.

Atomicity of one map operation is also not the same as atomicity of a sequence. The sequence “check whether key exists, then insert if absent” must use a provided atomic method such as put-if-absent, not two independent calls. Likewise, reading a balance and then writing a derived value may need a transaction or a lock covering both steps.

## Measuring contention

Benchmark a realistic key distribution. Include uniform keys, skewed keys and a hot-key case. Vary thread count and table size. Measure operations per second, tail latency, lock wait time, resize pauses and memory use. A throughput average can hide a small group of operations with very high latency, so report percentiles such as p50, p95 and p99.

Compare the same workload across a global lock, striped locks and a library concurrent map. Keep the machine, runtime, data size and warm-up consistent. Do not benchmark only empty-map insertion or only reads if production performs mixed updates. Validate results against a sequential reference model to catch lost entries and incorrect values.

## Common mistakes

- Assuming different source-level keys always mean independent internal buckets.
- Ignoring resize and iteration semantics.
- Acquiring multiple locks in arbitrary order.
- Using a shard key that creates a hot partition.
- Treating two individually atomic calls as one atomic transaction.
- Optimising average throughput while ignoring tail latency.

## Exercises

1. Compare a global lock and 32 striped locks for 8 threads and 10,000 uniformly distributed keys.
2. Explain why a hot key can defeat sharding.
3. Describe one safe way to handle a map resize.
4. Give an example of a two-call sequence that needs a single atomic map operation.

### Answer guidance

Striping may allow unrelated buckets to progress together, but the actual gain depends on collisions and overhead. A hot key routes repeatedly to one shard. A design can stop operations during resize or use a documented incremental migration strategy. “Check then insert” should use an atomic put-if-absent operation.

## Knowledge check

1. What does lock striping protect?
2. Why does resizing affect more than one bucket?
3. What is a hot shard?
4. Why is a weakly consistent iterator different from a snapshot?

## Summary

Concurrent maps trade simple global coordination for more parallel access. Bucket locks and sharding can reduce contention, but they add complexity around resizing, iteration, lock ordering and hot keys. Start with a correct library primitive, measure realistic workloads, and use the simplest design that meets the performance requirement.

## Key terminology

- **Concurrent map:** map with documented safe concurrent operations.
- **Lock striping:** use of multiple locks for independent table regions.
- **Shard:** partition that owns a subset of keys.
- **Hot key:** key receiving disproportionate traffic.
- **Resize:** change table capacity and redistribute entries.
- **Snapshot:** stable view of data at a defined point.
- **Tail latency:** high-percentile operation delay.

## Further reading

- Official concurrent-map documentation for your language.
- Herlihy and Shavit, *The Art of Multiprocessor Programming*.
- Research and engineering notes on hash-table resizing and sharded services.
