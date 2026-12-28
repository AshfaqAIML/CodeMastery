---
lesson_id: DATA-STRUCTURES-CH09-L02
title: "Insert and Extract Operations"
chapter_id: DATA-STRUCTURES-CH09
course_id: DATA-STRUCTURES
status: completed
order: 2
---

# Insert and Extract Operations

## Why this matters

The previous lesson showed that a heap keeps its most important item at the root. Now we need to maintain that promise as items arrive and leave. A help-desk queue, for example, must accept a new urgent ticket and remove the most urgent ticket without sorting the entire collection after every change.

This lesson uses a min-heap. The same steps work for a max-heap if the comparisons are reversed.

## Learning objectives

- Insert an item using sift-up.
- Remove and return the root using sift-down.
- Trace each swap and explain why the heap property is restored.
- State time and space complexity for both operations.

## The two repair movements

A heap operation may disturb the parent-child rule. We repair it by swapping an item with a neighbour.

**Sift-up** means repeatedly moving a newly inserted item toward the root while it is smaller than its parent. Think of a light parcel rising above a heavier parcel.

**Sift-down** means repeatedly moving an item toward the leaves while it is larger than one of its children. Think of a misplaced heavy parcel being moved below the lighter parcel that should be above it.

Because a complete binary heap has O(log n) height, either movement crosses at most O(log n) levels.

## Insertion: add at the end, then sift up

A complete tree must remain filled from left to right. Therefore, insert the new value in the next free array position, which is the end of the array. This preserves the shape, though it may violate the heap property.

Example: insert 3 into the min-heap [4, 7, 6, 10, 9].

1. Append 3: [4, 7, 6, 10, 9, 3].
2. Its index is 5. Parent index is floor((5−1)/2)=2, whose value is 6.
3. Since 3 is smaller than 6, swap them: [4, 7, 3, 10, 9, 6].
4. Index 2 has parent index 0, whose value is 4.
5. Since 3 is smaller than 4, swap: [3, 7, 4, 10, 9, 6].
6. The new value is at the root. Stop.

![Sift-up moves a newly inserted small value toward the root.](./03-sift-up.svg)

Pseudocode:

~~~text
insert(heap, value):
    append value to heap
    i = last index

    while i > 0:
        p = floor((i - 1) / 2)
        if heap[p] <= heap[i]:
            stop
        swap heap[p] and heap[i]
        i = p
~~~

## Extract the root: move the last item to the top, then sift down

For a min-heap, **extract-min** removes and returns the smallest value. The root is the smallest, but simply deleting it would leave a hole at the top and break the complete shape.

Instead:

1. Save the root value.
2. Move the last array value into the root position.
3. Remove the last array position.
4. Sift the replacement value down until the heap property holds.
5. Return the saved value.

Example: extract-min from [2, 5, 3, 9, 7, 8].

- Save 2.
- Move 8 to the root and remove its old final slot: [8, 5, 3, 9, 7].
- Compare 8 with children 5 and 3. Swap with the smaller child, 3: [3, 5, 8, 9, 7].
- The value 8 has no children. Stop.
- Return 2.

![Sift-down swaps a misplaced root with its smaller child.](./04-sift-down.svg)

Why choose the smaller child? If 8 swapped with 5 while the other child was 3, the root's child 3 would still be smaller than its parent and the min-heap property would remain broken.

Pseudocode:

~~~text
extract_min(heap):
    if heap is empty:
        report empty-heap error

    answer = heap[0]
    last = remove and return the final array item

    if heap is not empty:
        heap[0] = last
        i = 0

        while i has at least one child:
            left = 2*i + 1
            right = 2*i + 2
            smaller = left

            if right exists and heap[right] < heap[left]:
                smaller = right

            if heap[i] <= heap[smaller]:
                stop

            swap heap[i] and heap[smaller]
            i = smaller

    return answer
~~~

The single-item case matters: removing the only item leaves an empty heap, so there is no replacement value to sift down.

## Complete Python implementation

~~~python
class MinHeap:
    def __init__(self):
        self.data = []

    def __len__(self):
        return len(self.data)

    def insert(self, value):
        self.data.append(value)
        i = len(self.data) - 1

        while i > 0:
            parent = (i - 1) // 2
            if self.data[parent] <= self.data[i]:
                break
            self.data[parent], self.data[i] = (
                self.data[i], self.data[parent]
            )
            i = parent

    def extract_min(self):
        if not self.data:
            raise IndexError("extract from empty heap")

        answer = self.data[0]
        last = self.data.pop()

        if self.data:
            self.data[0] = last
            i = 0

            while True:
                left = 2 * i + 1
                right = left + 1
                if left >= len(self.data):
                    break

                smaller = left
                if (right < len(self.data)
                        and self.data[right] < self.data[left]):
                    smaller = right

                if self.data[i] <= self.data[smaller]:
                    break

                self.data[i], self.data[smaller] = (
                    self.data[smaller], self.data[i]
                )
                i = smaller

        return answer


heap = MinHeap()
for value in [7, 2, 9, 4, 1]:
    heap.insert(value)

removed = [heap.extract_min() for _ in range(3)]
print(removed)  # [1, 2, 4]
print(heap.data)  # valid heap containing 7 and 9
~~~

The exact internal order of the remaining heap may vary if equal values or different valid swap choices are used. The required property is what matters.

## Complexity

| Operation | Time | Reason |
|---|---:|---|
| Read minimum | O(1) | The root is at index 0. |
| Insert | O(log n) | At most one upward step per tree level. |
| Extract-min | O(log n) | At most one downward step per tree level. |
| Peek without removal | O(1) | No movement is required. |

Both operations use O(1) extra working space in this iterative implementation, excluding the array storage itself. The heap stores n items in O(n) space.

## Practical exercise

Start with the min-heap [2, 6, 4, 10, 8, 7].

1. Insert 1. Write the array after every swap.
2. Extract the minimum from the result. Write every comparison and swap.
3. Implement a max-heap by reversing the comparison signs.
4. Test inserting into an empty heap, extracting from a one-item heap, and extracting from an empty heap.

### Answer guidance

1. Append 1: [2, 6, 4, 10, 8, 7, 1]. Swap with 4: [2, 6, 1, 10, 8, 7, 4]. Swap with 2: [1, 6, 2, 10, 8, 7, 4].
2. Save 1; move 4 to root: [4, 6, 2, 10, 8, 7]. Swap with smaller child 2: [2, 6, 4, 10, 8, 7]. Return 1.
3. For a max-heap, sift-up while the child is greater than its parent; sift-down using the larger child.
4. Empty insertion gives a one-item heap. Extracting that item returns it and leaves an empty heap. Extracting again should raise the documented error.

## Common mistakes

- Appending at the root during insertion: this breaks the complete-tree shape.
- Sifting down with the wrong child: choose the smaller child in a min-heap.
- Forgetting the one-item case: after pop, the heap may be empty.
- Assuming every operation is O(1): only reading the root is constant time.
- Continuing swaps after the property is restored: stop as soon as the parent-child condition holds.

## Summary

Insertion appends at the end and sifts up. Extract-min saves the root, moves the last item to the root, removes the last slot and sifts down. Each operation travels no farther than the heap height, so both take O(log n) time.

## Key terminology

- **Sift-up:** Move an item toward the root to repair a heap after insertion.
- **Sift-down:** Move an item toward the leaves to repair a heap after root replacement.
- **Insert:** Add a new item while preserving heap shape and order.
- **Extract-min:** Remove and return the smallest item from a min-heap.
- **Peek:** Read the root without removing it.
- **Parent index:** For zero-based index i, floor((i−1)/2).
- **Child index:** Left 2i+1 and right 2i+2.

## Knowledge assessment

1. Why is a new value appended at the end?
2. Why does extract-min move the final item to the root?
3. Why must sift-down compare both children?
4. State the time complexity of insert and extract-min.
5. What should extract-min do on an empty heap?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python heapq documentation: https://docs.python.org/3/library/heapq.html
- CLRS, Introduction to Algorithms, heap operations.
