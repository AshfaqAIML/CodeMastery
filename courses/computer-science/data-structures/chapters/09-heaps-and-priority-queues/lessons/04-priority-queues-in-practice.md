---
lesson_id: DATA-STRUCTURES-CH09-L04
title: "Priority Queues in Practice"
chapter_id: DATA-STRUCTURES-CH09
course_id: DATA-STRUCTURES
status: completed
order: 4
---

# Priority Queues in Practice

## Why this matters

A printer may receive many jobs, but an urgent document should be printed before routine reports. A navigation system may repeatedly need the next closest unexplored location. A data analyst may need the ten largest sales records without sorting every row.

These tasks share one need: repeatedly select the item with the best priority. A **priority queue** is an abstract data type for this job, and a binary heap is a common way to implement it.

## Learning objectives

- Explain a priority queue and distinguish it from an ordinary queue.
- Use a heap to schedule tasks by priority.
- Find the largest or smallest k items without sorting everything.
- Recognise ties, changing priorities and the limits of a basic heap.

## Priority queue: the behaviour, not the storage

An ordinary queue usually follows FIFO: first in, first out. A **priority queue** removes the item with the highest or lowest priority according to a rule chosen by the application. Arrival order may break ties, but it is not the main rule.

The priority queue is an **abstract data type**: it describes the operations users can perform, not the internal implementation. A binary heap is one implementation. Other implementations are possible, each with different costs.

Common operations:
- Insert an item with a priority.
- Peek at the next item without removing it.
- Remove the highest-priority item.
- Check whether the queue is empty.

For a min-priority queue, smaller priority numbers come out first. For a max-priority queue, larger priority numbers come out first. Always document which convention the application uses.

## Scheduling worked example

Suppose a support team has these jobs. Priority 1 means most urgent.

| Job | Priority |
|---|---:|
| Restore payment service | 1 |
| Reply to routine query | 4 |
| Investigate data delay | 2 |
| Prepare weekly report | 5 |

Insert each job into a min-priority queue. The internal heap rearranges items as needed, but the important behaviour is the removal order:

1. Restore payment service (priority 1).
2. Investigate data delay (priority 2).
3. Reply to routine query (priority 4).
4. Prepare weekly report (priority 5).

The queue does not need to sort all jobs after every insertion. It maintains the heap property and removes the root efficiently.

![A priority queue returns the lowest-priority-number task first.](./07-priority-queue-scheduling.svg)

### Handling equal priorities

If two tasks have priority 2, a basic heap may return either one first. If the application requires first-arrived-first-served behaviour among equal priorities, store a second field such as an increasing sequence number.

A record can be compared by (priority, sequence). The priority decides first; the sequence decides ties. This is a common pattern for deterministic scheduling.

## Top-k: keep only the best few

A **top-k problem** asks for the k largest or k smallest items. For example, “show the five highest-scoring applicants” is a top-5-largest problem.

If n is very large and k is small, sorting all n items may do unnecessary work. To find the k largest:
1. Keep a min-heap containing at most k items.
2. Insert the first k values.
3. For each later value, compare it with the heap root, which is the smallest value currently among the selected k.
4. If the new value is larger, remove the root and insert the new value.
5. At the end, the heap contains the k largest values, though not necessarily in sorted order.

Why a min-heap? Among the current top k candidates, the root is the easiest candidate to replace: it is the smallest of the selected group.

![A size-k min-heap keeps the best k candidates and exposes the weakest selected candidate at the root.](./08-top-k.svg)

Complexity:
- Initial heap construction can be O(k).
- Each of the remaining n−k values needs at most a root comparison and, when selected, an O(log k) replacement.
- The worst-case bound is O(n log k) time and O(k) extra space.
- If the final k results must be sorted, add O(k log k) time.

For k close to n, sorting all values may be simpler and competitive. The heap method is most attractive when k is much smaller than n.

## Python example: top-k largest

~~~python
import heapq


def top_k_largest(values, k):
    if k < 0:
        raise ValueError("k must be non-negative")
    if k == 0:
        return []

    heap = []
    for value in values:
        if len(heap) < k:
            heapq.heappush(heap, value)
        elif value > heap[0]:
            heapq.heapreplace(heap, value)

    return sorted(heap, reverse=True)


scores = [71, 95, 82, 88, 99, 76, 91]
print(top_k_largest(scores, 3))  # [99, 95, 91]
~~~

The function returns an empty list for k=0. If k is larger than the number of input values, it returns all available values in descending order. Duplicate values are retained because they represent separate input entries.

Python's heapq module is a min-heap. Its official documentation describes heap operations and useful helpers: https://docs.python.org/3/library/heapq.html.

## Real-world uses

- **Operating systems:** choose among runnable tasks according to scheduling policy. Real schedulers may use more advanced structures and fairness rules than one simple heap.
- **Event simulation:** process the event with the earliest scheduled time.
- **Graph algorithms:** repeatedly select the currently cheapest candidate in algorithms such as Dijkstra's shortest-path algorithm.
- **Streaming analytics:** maintain a small heap to track top-k values as records arrive.
- **Merging sorted streams:** repeatedly select the smallest current item among several sorted sources.

A heap is a tool, not a complete policy. A real scheduler may need ageing (increasing the priority of tasks that wait too long), cancellation, priority updates, fairness, or deadlines. A basic heap does not automatically solve those requirements.

## Practical project: schedule a day

Create a priority queue for at least eight tasks. Each task should have a description, numeric priority and arrival sequence. Implement:
1. Add a task.
2. View the next task.
3. Complete and remove the next task.
4. Preserve arrival order when priorities tie.
5. Print the completion order and explain why it differs from FIFO.

Then extend the program to return the top three highest-scoring tasks from a list of at least twenty scores.

### Answer guidance

Represent each task as a tuple such as (priority, sequence, description). Use the priority and sequence fields for ordering. Assign a new sequence number each time a task arrives. For top-k, use a min-heap of size three and replace its root only when a larger score arrives.

## Common mistakes

- Calling a priority queue FIFO. Priority determines removal; arrival order only matters if explicitly used as a tie-breaker.
- Choosing a max-heap for a top-k-largest method that needs the smallest selected candidate at the root.
- Sorting the heap array and assuming the heap still has its original structure. A heap array is not a sorted array.
- Ignoring equal priorities when deterministic behaviour is required.
- Assuming a basic heap efficiently supports arbitrary deletion or priority changes. Extra indexing or a different structure may be needed.

## Summary

A priority queue returns the item with the best priority, rather than simply the oldest item. A heap supports insertion and removal in O(log n), and peek in O(1). A size-k min-heap can find the k largest values in O(n log k) time and O(k) space. Applications must define tie-breaking and consider updates, cancellation and fairness.

## Key terminology

- **Priority queue:** An abstract data type that removes an item according to priority.
- **FIFO:** First in, first out.
- **Abstract data type:** A description of supported behaviour independent of implementation.
- **Tie-breaker:** A secondary rule used when priorities are equal.
- **Top-k:** The k largest or smallest items in a collection.
- **Streaming data:** Values processed as they arrive rather than all being stored first.
- **Ageing:** A scheduling policy that improves the priority of items that have waited.
- **heapq:** Python's standard-library min-heap module.

## Knowledge assessment

1. How does a priority queue differ from an ordinary queue?
2. Why is a min-heap useful for retaining the k largest values?
3. What are the time and extra-space bounds of the size-k method?
4. How can a system preserve arrival order among equal priorities?
5. Name one real-world requirement that a basic binary heap does not handle by itself.

## Further reading

- Python heapq documentation: https://docs.python.org/3/library/heapq.html
- Open Data Structures: https://opendatastructures.org/
- CLRS, Introduction to Algorithms, priority queues and graph algorithms.
