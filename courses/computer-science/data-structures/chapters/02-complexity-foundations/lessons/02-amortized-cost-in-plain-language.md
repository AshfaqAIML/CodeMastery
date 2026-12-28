---
lesson_id: DATA-STRUCTURES-CH02-L02
title: "Amortized Cost in Plain Language"
chapter_id: DATA-STRUCTURES-CH02
course_id: DATA-STRUCTURES
status: completed
difficulty: "beginner"
estimated_minutes: 28
order: 2
tags: "amortized-analysis,dynamic-arrays,resizing"
---

**Summary.** An operation can be expensive occasionally but cheap across a long sequence. Amortised analysis explains the total cost per operation across that sequence.

**Prerequisites.** Lesson 1 — Measuring Work: Big-O for Structures.

# Amortized Cost in Plain Language

## Why this matters

Imagine carrying boxes into a storage room. Most boxes fit on the shelf already. Occasionally, the shelf is full and you must move everything to a larger shelf before placing the next box.

That one move is expensive, but it does not happen every time.

A dynamic array behaves in a similar way. Most additions are quick. Once in a while, the array runs out of reserved space and must allocate a larger block and copy its existing elements.

If we inspect only the expensive addition, we misunderstand the overall cost. We need to look at a whole sequence of additions.

## Length and capacity

A **dynamic array** is an array-like structure that can grow when more elements are added. It usually keeps track of two values:

- **Length:** how many elements are currently stored.
- **Capacity:** how many elements can fit in the allocated block before it must grow.

For example, a dynamic array might have length 3 and capacity 4. It stores three values and has room for one more without resizing.

![A dynamic array grows by doubling capacity when the current block becomes full.](./02-dynamic-array-doubling.svg)

The exact growth policy depends on the implementation. Doubling is a useful teaching model.

## An ordinary append

Suppose the array has capacity 4 and stores three values:

| Index | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| Value | 12 | 24 | 36 | empty |

Adding 48 writes it into the free position. No existing item needs to move. This append takes constant work: O(1).

## An append that triggers resizing

Now suppose the array is full:

| Index | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| Value | 12 | 24 | 36 | 48 |

In our doubling model, the dynamic array:

1. Requests a new block with capacity 8.
2. Copies the four existing values into the new block.
3. Places the new value in the next free position.
4. Uses the new block for future appends.

This particular append requires work proportional to the current length, so it costs O(n).

Why, then, do we often say that appending to a dynamic array is O(1) amortised? Resizing happens only occasionally. Most appends are cheap, and the copying cost is spread across many operations.

## What does amortised mean?

**Amortised analysis** studies the total cost of a sequence of operations and divides that total across the operations.

It is not the same as average-case analysis based on random input. Amortised analysis gives a bound for a sequence even if an expensive operation happens at an inconvenient moment.

Imagine a yearly bill. One month may contain a large payment, but spreading the yearly total across all twelve months gives a more useful monthly average.

## Count the copies when capacity doubles

Start with capacity 1 and append 8 values. Whenever the array is full, double its capacity.

| Append number | Capacity before append | Copies required? | Capacity after append |
|---:|---:|---:|---:|
| 1 | 1 | 0 | 1 |
| 2 | 1 | 1 | 2 |
| 3 | 2 | 2 | 4 |
| 4 | 4 | 0 | 4 |
| 5 | 4 | 4 | 8 |
| 6 | 8 | 0 | 8 |
| 7 | 8 | 0 | 8 |
| 8 | 8 | 0 | 8 |

The total number of copied elements is:

1 + 2 + 4 = 7

The eight new values also need to be written. In this simplified count, that is 8 append writes plus 7 copy writes, for 15 writes.

The exact count is not the important point. The important point is that doubling keeps the total copying work proportional to the number of appended items.

## Why total copying stays small

When capacity doubles, the copied sizes form a geometric sequence:

1, 2, 4, 8, 16, ...

The sum of all previous capacities is less than the final capacity. Since the final capacity is less than about twice the number of stored elements, the total copied elements across n appends is O(n).

Add the n ordinary writes, and total work for n appends is still O(n).

The amortised cost per append is:

\`total work / number of appends = O(n) / n = O(1)\`

So append has O(1) amortised cost under this growth model.

## What the guarantee does and does not say

It does say:

- Across a long sequence of appends, total work grows linearly with the number of appends.
- The amortised cost per append is bounded by a constant under the doubling model.
- A single append can still be expensive when it triggers a resize.

It does not say:

- Every append takes O(1) worst-case time.
- Every programming language uses exactly the same growth factor.
- Resizing is free.
- Every implementation physically copies values in exactly the same way.

A real-time system that cannot tolerate a sudden pause may use a fixed-capacity buffer or another design with more predictable individual-operation latency.

## A second example: maintenance costs

Imagine a bicycle that needs a costly service after every 1,000 kilometres. Most short rides need no service. The service bill is large, but across many kilometres the maintenance cost can be spread across the distance travelled.

The same reasoning applies to operations that happen rarely but cost more when they do happen. Examine the sequence rather than judging the system from its most expensive moment.

## A Python demonstration

Python's built-in list grows automatically. The language does not promise that its internal capacity changes exactly according to the doubling model below. This first example demonstrates appending but does not expose internal capacity.

~~~python
values = []

for number in range(8):
    values.append(number)
    print(values)
~~~

Here is a simplified dynamic-array model that explicitly shows capacity changes:

~~~python
class SimpleDynamicArray:
    def __init__(self):
        self.capacity = 1
        self.length = 0
        self.storage = [None] * self.capacity
        self.total_copied = 0

    def append(self, value):
        if self.length == self.capacity:
            new_capacity = self.capacity * 2
            new_storage = [None] * new_capacity

            for index in range(self.length):
                new_storage[index] = self.storage[index]
                self.total_copied += 1

            self.storage = new_storage
            self.capacity = new_capacity

        self.storage[self.length] = value
        self.length += 1


items = SimpleDynamicArray()

for number in range(8):
    items.append(number)
    print(
        "length:", items.length,
        "capacity:", items.capacity,
        "copies so far:", items.total_copied
    )
~~~

This teaching implementation focuses on resizing. It is not a complete production-ready list interface.

## Practical exercise

Assume a dynamic array starts with capacity 2 and doubles whenever it becomes full. Count the copies needed while appending 9 values.

1. Write down the capacity after each resize.
2. Record the number of elements copied at each resize.
3. Add the copy counts.
4. Explain why the total copying grows proportionally to the number of appends.

**Stretch task:** Append 32 values using the provided class. Print the total number of copied elements and compare it with 32.

## Answer guidance

Starting with capacity 2:

| Append number | Action | Copies |
|---:|---|---:|
| 1 | Use free slot | 0 |
| 2 | Use free slot | 0 |
| 3 | Resize 2 to 4 | 2 |
| 4 | Use free slot | 0 |
| 5 | Resize 4 to 8 | 4 |
| 6 | Use free slot | 0 |
| 7 | Use free slot | 0 |
| 8 | Use free slot | 0 |
| 9 | Resize 8 to 16 | 8 |

Total copied elements: 2 + 4 + 8 = 14.

The array performed 9 append writes and 14 copy writes in this simplified count. The total is still proportional to 9, not 9 full-array copies.

For the stretch task, the copy sizes are 1 + 2 + 4 + 8 + 16 = 31 because the provided class starts with capacity 1.

## Common mistakes

- **Confusing amortised and worst-case cost.** A resize-triggering append is still expensive by itself.
- **Thinking amortised means random average.** It is a sequence-based guarantee.
- **Forgetting the initial writes.** Appends also write each new value.
- **Assuming every implementation doubles.** Doubling is a model, not a universal promise.
- **Assuming there is no memory cost.** A larger block may temporarily require extra space while old and new storage coexist.
- **Ignoring latency.** A good total average does not guarantee every individual operation is quick.

## Summary

A dynamic array usually appends quickly while it has spare capacity. When full, it allocates a larger block and copies existing elements. That append can cost O(n). With geometric growth such as doubling, total copying across n appends is O(n), so the amortised cost per append is O(1).

## Key terminology

| Term | Beginner-friendly meaning |
|---|---|
| Dynamic array | An array-like structure that can grow |
| Length | Number of elements currently stored |
| Capacity | Number of elements that fit in the allocated block |
| Resize | Allocate a new block and move existing elements |
| Amortised analysis | Analyse the total cost of a sequence and spread it across operations |
| Aggregate cost | Combined cost of all operations in a sequence |
| Geometric growth | Increase capacity by multiplying it by a fixed factor |
| Latency | Time one particular operation takes |
| Worst-case cost | Largest cost an individual operation may require |

## Knowledge check

1. What is the difference between length and capacity?
2. Why can one append to a dynamic array cost O(n)?
3. Why can appending n items still take O(n) total work when capacity doubles?
4. What does O(1) amortised append cost mean?
5. Is amortised cost the same as average-case analysis?
6. Why might a real-time system care about one resize even if amortised cost is constant?

## Further reading

- Pat Morin, *Open Data Structures*, chapter on array-based lists: https://opendatastructures.org/
- Mark Allen Weiss, *Data Structures and Algorithm Analysis*.
- MIT OpenCourseWare, Introduction to Algorithms: https://ocw.mit.edu/

## Visual Learning Lab

![A dynamic array doubles its capacity when its current block is full.](./02-dynamic-array-resize.svg)

![Most appends are inexpensive while occasional resize appends copy existing elements.](./02-append-cost-sequence.svg)

![Aggregate analysis bounds the total copying work by a geometric series, giving constant amortised append cost.](./02-aggregate-cost.svg)

**Explore in 3D:** [Open the dynamic-array capacity simulation](../complexity-3d-lab.html#array). Change the number of appends and inspect length, capacity, unused slots and resize events.
