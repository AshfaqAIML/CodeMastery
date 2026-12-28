---
lesson_id: DATA-STRUCTURES-CH12-L04
title: "Case Studies in Structure Choice"
chapter_id: DATA-STRUCTURES-CH12
course_id: DATA-STRUCTURES
status: completed
order: 4
---

# Case Studies in Structure Choice

## Why this matters

Knowing the names of data structures is not enough. Engineers must combine operation frequency, data size, ordering, memory limits and correctness requirements to make a practical choice.

This lesson applies the decision process to four common systems: a cache, a leaderboard, a logger and a social feed. Each case has more than one possible design. The goal is to explain why one design is a reasonable starting point and what would make you change it.

## Learning objectives

- Choose structures for a cache, leaderboard, logger and social feed.
- Identify each system's dominant operations and constraints.
- Combine structures when one structure cannot serve every operation well.
- Explain assumptions, limitations and possible design changes.

## Case study: a least-recently-used cache

A cache stores recently used results so the program can avoid expensive work. Suppose it has a fixed capacity and should evict the **least recently used (LRU)** item when full.

Required operations:
- Find an item by key.
- Mark an item as recently used.
- Insert or update an item.
- Remove the least recently used item.

A hash map gives fast key lookup, but it does not by itself maintain usage order. A doubly linked list can move an item to the front and remove the least recent item at the tail. Combine them:
- Hash map: key → linked-list node.
- Doubly linked list: most recent at the front, least recent at the back.

With direct node references, lookup, moving a node and eviction can all be O(1) expected time. The design uses extra memory for map entries and list links. The key invariant is that every map entry points to the corresponding node in the list.

![LRU cache combines a hash map with a doubly linked recency list.](./04-lru-cache-design.svg)

## Case study: a leaderboard

A game leaderboard needs to update player scores and show the highest-ranked players.

A simple design can use a hash map from player ID to current score and sort all players when a leaderboard page is requested. This is easy to implement and may be enough when updates are frequent but leaderboard reads are rare.

If the system constantly asks for the highest score or top K players, a heap can help with a fixed snapshot or batch. If it needs continuous ordered queries with frequent score changes, an ordered balanced tree keyed by (score, player ID), plus a map from player ID to the current key, can be a better fit. Tie-breaking must be defined explicitly.

There is no single best leaderboard structure. The read/update ratio and exact query requirements decide.

## Case study: a logger

A logger records events in the order they occur. A common design uses a dynamic array or append-oriented buffer:
- Append each event.
- Iterate in insertion order.
- Periodically write a batch to disk or another destination.

A queue can be useful when one thread or process produces events and another consumes them. A bounded queue also provides backpressure: when the queue fills, the producer must wait, reject work or apply a documented overflow policy.

If the system needs fast lookup by event ID, add an index. Do not make every log entry pay the memory cost of an index unless searches justify it.

## Case study: a social feed

A social feed combines several workloads:
- Store users and posts.
- Find a user's relationships.
- Retrieve recent posts.
- Rank candidate posts.
- Avoid showing duplicates.

A graph or adjacency list can represent follow relationships. A hash map can look up users and post IDs. Dynamic arrays or append-oriented storage can hold post histories. A heap can help select high-scoring candidates. A set can prevent duplicate post IDs during feed assembly.

Large production feeds often need databases, distributed indexes, caches and ranking systems as well. The lesson here is not to build an entire social network from these structures, but to map each operation to a suitable representation.

![A social feed workload uses several structures for relationships, lookup, history and ranking.](./05-social-feed-structures.svg)

## Compare the four cases

| System | Core operations | Candidate design | Main trade-off |
|---|---|---|---|
| LRU cache | Key lookup, recency update, eviction | Hash map + doubly linked list | Extra memory for O(1) operations |
| Leaderboard | Score updates, ordered ranking, top K | Hash map + sort, heap, or ordered tree | Simplicity versus continuously maintained order |
| Logger | Append, consume, batch-write | Dynamic array or queue | Buffering and backpressure versus immediate writes |
| Social feed | Relationship lookup, history, ranking, deduplication | Graph/list + maps + arrays + heap + set | Multiple indexes increase complexity and memory |

## Defend a design

A useful design explanation follows this structure:

1. **Workload:** State the operations and their frequency.
2. **Requirements:** State ordering, exactness, latency and memory constraints.
3. **Choice:** Name the data structure or combination.
4. **Complexity:** Give the relevant operation costs and qualifiers.
5. **Limitations:** Identify what the design does poorly.
6. **Alternative:** Explain what workload change would justify another structure.

This format makes the reasoning reviewable. It also makes it easier to revisit a design when requirements change.

## Practical exercise

Design a small library system with:
- Fast lookup by book ISBN.
- Search by author.
- A list of recently borrowed books.
- A way to show the ten most borrowed books.

For each requirement, name a structure. Explain whether you would keep one representation or several coordinated indexes. Identify one consistency problem caused by storing the same information in multiple structures.

### Answer guidance

A hash map keyed by ISBN is suitable for exact lookup. An author-to-book index can be a hash map whose values are sets or lists of ISBNs. A queue or bounded deque can track recent borrowing events, depending on whether repeated events are meaningful. A heap can help select top borrowers, but scores changing frequently may require lazy invalidation or an ordered structure. Multiple indexes must be updated together; otherwise one index may contain stale or missing entries.

## Common mistakes

- Forcing one structure to handle unrelated operations.
- Choosing a heap when arbitrary ordered traversal is required.
- Forgetting tie-breaking and duplicate rules.
- Adding indexes without planning how they stay consistent.
- Ignoring bounded capacity and overflow behaviour in queues.
- Treating a classroom design as a complete production architecture.

## Summary

Real systems often combine structures. An LRU cache pairs a hash map with a doubly linked list. A leaderboard may combine a score map with a heap or ordered tree. A logger favours append and consumption patterns. A social feed uses several representations for relationships, lookup, history, ranking and deduplication. The correct choice follows the workload and its constraints.

## Key terminology

- **Cache:** A store of reusable data or results.
- **LRU:** Least recently used; an eviction policy that removes the item unused for the longest time.
- **Eviction:** Removing an item to make room for another.
- **Leaderboard:** A ranked list of participants or items.
- **Backpressure:** A mechanism that slows or limits producers when consumers cannot keep up.
- **Append-oriented:** A workload that mainly adds items at the end.
- **Deduplication:** Preventing the same logical item from appearing more than once.
- **Index consistency:** Keeping multiple lookup structures aligned with the same underlying records.
- **Invariant:** A condition that must remain true for a data structure or design to work correctly.

## Knowledge assessment

1. Why does an LRU cache commonly combine a hash map and a doubly linked list?
2. Why might sorting a leaderboard on demand be sufficient?
3. What is backpressure in a logging pipeline?
4. Which structure can represent follow relationships in a social network?
5. Why do multiple indexes create consistency work?
6. What information should a design defence include?

## Further reading

- Python collections documentation: https://docs.python.org/3/library/collections.html
- Python heap queue: https://docs.python.org/3/library/heapq.html
- C++ standard containers: https://en.cppreference.com/w/cpp/container
- Redis data structures: https://redis.io/docs/latest/develop/data-types/
