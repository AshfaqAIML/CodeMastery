---
lesson_id: DATA-STRUCTURES-CH19-L01
title: "Why Storage Pages Change the Design"
chapter_id: DATA-STRUCTURES-CH19
course_id: DATA-STRUCTURES
status: completed
order: 1
difficulty: advanced
estimated_minutes: 45
---

# Why Storage Pages Change the Design

## Why this matters

Imagine searching a library catalogue that is entirely loaded into your memory. You can jump between records quickly because the information is already close to the processor. Now imagine the same catalogue stored in a large filing room. Walking to a shelf to retrieve one card takes much longer than reading the card once you have reached it. A database faces a similar difference: comparing a key is usually cheap, but fetching the storage page containing that key can be expensive.

This changes the way we judge a data structure. For an in-memory tree, we often count comparisons and pointer operations. For an index stored on an SSD or hard drive, we also count the number of page transfers. A storage-aware tree is designed to keep the number of page reads small, even when it contains hundreds of millions of keys.

![Storage hierarchy from CPU-local memory to persistent devices, showing larger capacity and slower access farther from the processor.](./01-storage-hierarchy-and-access-cost.svg)

## Learning objectives

- Describe the storage hierarchy and distinguish processor cache, RAM and persistent storage.
- Explain pages, blocks, buffering and the external-memory I/O model.
- Calculate an approximate B+ tree fan-out from page and entry sizes.
- Explain why high fan-out reduces tree height and page reads.
- Identify when sequential access and caching change the practical cost.

## The storage hierarchy

A modern computer uses several layers to hold data. CPU registers and processor caches are very small and extremely close to the execution units. Main memory (RAM) is larger but still volatile: its contents are not retained when the machine loses power. SSDs and hard drives provide persistent storage with far greater capacity, but accessing them is much slower than accessing RAM. Remote object storage or network services add communication and service overhead.

The precise latency and bandwidth of each layer depend on hardware, queue depth, operating system, request size, network and workload. Avoid memorising a single fixed latency table. The reliable principle is that moving data from a farther layer is more expensive than performing a few arithmetic operations on data already in a nearby layer.

## Why a page is the unit of work

Persistent storage is usually transferred in blocks or pages rather than one requested field at a time. A database commonly organises its storage in fixed-size pages. A page may contain several index keys, child references, record identifiers, headers and free-space information. When a query needs one key, the engine normally reads the page that contains it.

The operating system and database may cache recently used pages in RAM. A repeated lookup can therefore be served from memory rather than storage. However, a cold lookup or a workload larger than available cache still requires page transfers. Good index design assumes that not every page will remain cached.

This motivates the **external-memory model**. Instead of counting only CPU operations, we estimate how many blocks move between slower storage and faster memory. The notation often uses B for the number of items that fit in one disk block or page, N for the number of stored records, and I/O cost for the number of page transfers required by an operation.

An algorithm with a few extra comparisons can be faster if it avoids even one random page fetch. This is why the shape of a storage index differs from a binary search tree built for RAM.

## Why binary trees are not ideal on disk

A binary search tree has at most two child links per node. If every node is stored in a separate page, descending through a tree with height 25 may require up to 25 page reads when the pages are not cached. The tree has many levels, and each level offers only one binary decision.

A storage-oriented tree places many separator keys and child pointers in a single page. Each internal page can direct a search to one of many child pages. This property is called **fan-out**. A larger fan-out means fewer levels are needed to distinguish among the same number of records.

A balanced tree is still important: without balance, a path might become long. But for disk-oriented structures, high fan-out is just as important as balance. B-trees and B+ trees combine both properties.

![A page-oriented search tree places each group of keys and pointers in a storage page; visiting a child means fetching another page.](./02-page-oriented-tree.svg)

## Estimate page fan-out

A simple estimate starts with the usable page bytes. Suppose a page has P bytes, a header consumes H bytes, each separator key uses K bytes, and each child pointer uses C bytes. The rough maximum number of child pointers is constrained by the space equation:

```text
F * C + (F - 1) * K + H <= P
F <= (P - H + K) / (K + C)
```

Real node formats need care. An internal node with F children normally contains F−1 separator keys, so the formula above models that relationship. Variable-length keys, alignment, checksums, slot arrays and free-space policies reduce the practical maximum. Some systems also compress separators or store prefix-compressed keys, which can increase effective fan-out.

Here is a calculator for the simplified fixed-size case:

```python
def estimate_fanout(page_bytes, header_bytes, key_bytes, child_pointer_bytes):
    """Return maximum child count under a fixed-size page model."""
    if min(page_bytes, key_bytes, child_pointer_bytes) <= 0:
        raise ValueError("Page, key and pointer sizes must be positive")
    if header_bytes < 0 or header_bytes >= page_bytes:
        raise ValueError("Header must be smaller than the page")

    usable = page_bytes - header_bytes
    fanout = (usable + key_bytes) // (key_bytes + child_pointer_bytes)
    return max(2, fanout)


def estimate_height(record_count, fanout):
    """Approximate page levels along a root-to-leaf path."""
    if record_count <= 0 or fanout < 2:
        raise ValueError("record_count must be positive and fanout at least 2")
    levels = 1
    capacity = fanout
    while capacity < record_count:
        capacity *= fanout
        levels += 1
    return levels


fanout = estimate_fanout(16_384, 256, 32, 32)
print("Estimated fan-out:", fanout)
print("Approximate levels for 200 million records:",
      estimate_height(200_000_000, fanout))
```

The calculation is an estimate, not a file-format specification. It assumes that all entries have fixed size and pages are filled to their theoretical limit. A production tree may have fewer entries per page because it reserves space for future inserts or stores variable-length values. Use measured page occupancy and the actual record format when estimating a real database.

## Locality: sequential versus random access

Two workloads can read the same number of bytes and still have different performance. A sequential scan reads pages in neighbouring order. Devices and operating systems can often transfer sequential data efficiently and prefetch upcoming pages. A random lookup may jump to a page far away from the previous one, causing more independent access work.

A B+ tree range scan uses the index to find the first matching leaf, then follows linked leaves in key order. It avoids searching from the root for every next record. An LSM tree can read sorted runs sequentially during compaction. Both structures exploit locality, but in different ways.

Caching also matters. Internal B+ tree pages near the root are frequently used and may remain hot in memory. In an LSM engine, indexes, filters and data blocks may be cached separately. A page read from cache is not a device I/O, but it still consumes CPU and memory bandwidth. When measuring, distinguish cache hits from physical reads.

## Design consequences

Page-oriented design influences several choices. Larger pages can hold more keys and pointers, reducing levels, but may increase the bytes transferred for a small lookup. Compact keys, separator compression and efficient pointer layouts can increase child count. A page left partly empty can absorb future inserts without splitting, trading immediate space for fewer structural changes. A buffer pool reduces repeated I/O, but a cache that is too small may constantly evict useful blocks.

There is no universal best page size or cache ratio. Device characteristics, average key size, write rate, storage engine and query shape all matter. A page size that helps large sequential scans may transfer unnecessary bytes for small random lookups. A high fan-out is useful, but the page must also support the update and recovery operations required by the database.

## A worked estimate

Suppose a database stores 200 million indexed keys and an internal page can address about 250 children. Four child-selection steps are sufficient because 250 cubed is about 15.6 million, while 250 to the fourth power is about 3.9 billion. A root-to-leaf path therefore needs roughly four page levels under the simplified full-fan-out model.

This does not mean every query always causes exactly four device reads. Some upper levels may be cached, pages may be partially full, and the engine may need an additional data page after the index lookup. The estimate tells us that the index height is small, not that the entire query has a fixed physical I/O count.

## Common mistakes

- Counting only key comparisons and ignoring page transfers.
- Assuming every database lookup is a physical disk read even when caching serves it.
- Treating the theoretical maximum fan-out as the measured fan-out.
- Confusing a storage page with a single record.
- Assuming sequential and random access have equal costs.
- Choosing the largest possible page without considering bytes transferred and update patterns.

## Exercises with answer guidance

1. Why can a 4-level B+ tree be preferable to a 25-level binary tree when stored on disk? **Guidance:** each level can require a page fetch; high fan-out reduces the number of levels.
2. A page is 8 KiB, has a 128-byte header, 12-byte separators and 8-byte child pointers. Estimate the maximum fixed-size fan-out using the formula above. **Guidance:** substitute the values and state that actual occupancy will be lower.
3. Explain why a repeated point lookup may be cheaper than a cold lookup. **Guidance:** relevant index pages may already be in the database buffer pool or operating-system cache.
4. Why can a range scan be more efficient than issuing one independent point lookup for every key? **Guidance:** after finding its first leaf, it can follow sequential leaf links and exploit locality.

## Knowledge check

- What does the external-memory model count? **Answer:** block or page transfers between storage and faster memory.
- What is fan-out? **Answer:** the number of child branches an internal node can direct a search into.
- What is the main benefit of high fan-out? **Answer:** fewer tree levels and typically fewer page reads.
- Why is the calculated fan-out only an estimate? **Answer:** real pages contain metadata, variable-size entries and unused space.

## Summary

Storage pages change the cost model. Fetching a page can cost far more than comparing several keys already in memory, so external-memory structures minimise page transfers. B-trees and B+ trees achieve this by storing many separators and pointers per page, producing high fan-out and shallow balanced trees. Caching, sequential access, page occupancy and workload shape still affect the real cost, so theoretical estimates must be checked against actual storage layouts and measurements.

## Key terminology

- **External-memory model:** an algorithmic model that counts transfers between fast memory and block storage.
- **Page/block:** a fixed-size unit of storage transfer and allocation.
- **Fan-out:** the number of child references an internal tree node can contain.
- **Page cache/buffer pool:** memory used to retain recently accessed storage pages.
- **Locality:** the tendency to access nearby or recently accessed data.
- **Fill factor:** the target proportion of a page occupied by entries.
- **Random I/O:** access to pages at unrelated storage locations.
- **Sequential I/O:** access to adjacent pages in order.

## Further reading

- Comer, “The Ubiquitous B-Tree,” ACM Computing Surveys, 1979.
- Graefe, Goetz. “Modern B-Tree Techniques.” Foundations and Trends in Databases, 2011.
- Silberschatz, Korth and Sudarshan, Database System Concepts, storage and indexing chapters.
