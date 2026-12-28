---
lesson_id: DATA-STRUCTURES-CH03-L03
title: "Dynamic Arrays and Resizing"
chapter_id: DATA-STRUCTURES-CH03
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 60
order: 3
---

**Summary.** Distinguish length from capacity, implement a dynamic array, grow storage safely, analyse append and insertion, and test boundary cases.

**Prerequisites.** Lessons 1–2 and Chapter 2 Lesson 2 — Amortized Cost in Plain Language.

# Dynamic Arrays and Resizing

## Why fixed storage is not always enough

A fixed-size array is like a shelf with exactly ten spaces. If an eleventh item arrives, you need a larger shelf and must move the stored items. A **dynamic array** manages storage that can grow when required. Python lists and C++ vectors are common examples.

## Length and capacity

- **Length:** number of elements currently stored.
- **Capacity:** number of elements the allocated storage can hold before growing.

A shelf may have eight spaces but only five books. Its capacity is 8 and its length is 5. Unused capacity is not part of the logical sequence and must not be read as a valid element.

![Five live values occupy a dynamic array with capacity eight; length is five and capacity is eight.](./05-length-versus-capacity.svg)

## How geometric growth works

Assume initial capacity 2 and a doubling policy. Append two values and the array is full. A third append allocates a block of capacity 4, copies the two live values and stores the new value. When capacity 4 is full, the next resize grows to 8.

Doubling is a teaching model, not a universal rule.

| Operation | Values | Length | Capacity | Elements copied |
|---|---|---:|---:|---:|
| Start | [] | 0 | 2 | 0 |
| Append 10 | [10] | 1 | 2 | 0 |
| Append 20 | [10, 20] | 2 | 2 | 0 |
| Append 30 | [10, 20, 30] | 3 | 4 | 2 |
| Append 40 | [10, 20, 30, 40] | 4 | 4 | 0 |
| Append 50 | [10, 20, 30, 40, 50] | 5 | 8 | 4 |

## Implement a dynamic array

Python's built-in list is used below only as internal storage. The class tracks logical length and capacity separately so the policy is visible.

~~~python
class DynamicArray:
    def __init__(self, initial_capacity=2):
        if initial_capacity < 1:
            raise ValueError("capacity must be at least 1")
        self._capacity = initial_capacity
        self._length = 0
        self._data = [None] * self._capacity

    def __len__(self):
        return self._length

    @property
    def capacity(self):
        return self._capacity

    def _resize(self, new_capacity):
        new_data = [None] * new_capacity
        for index in range(self._length):
            new_data[index] = self._data[index]
        self._data = new_data
        self._capacity = new_capacity

    def append(self, value):
        if self._length == self._capacity:
            self._resize(self._capacity * 2)
        self._data[self._length] = value
        self._length += 1

    def get(self, index):
        if index < 0 or index >= self._length:
            raise IndexError("index out of range")
        return self._data[index]

    def set(self, index, value):
        if index < 0 or index >= self._length:
            raise IndexError("index out of range")
        self._data[index] = value

    def insert(self, index, value):
        if index < 0 or index > self._length:
            raise IndexError("insert index out of range")
        if self._length == self._capacity:
            self._resize(self._capacity * 2)
        for position in range(self._length, index, -1):
            self._data[position] = self._data[position - 1]
        self._data[index] = value
        self._length += 1

    def pop(self):
        if self._length == 0:
            raise IndexError("pop from empty array")
        last = self._length - 1
        value = self._data[last]
        self._data[last] = None
        self._length -= 1
        return value

    def to_list(self):
        return self._data[:self._length]


items = DynamicArray(2)
for value in [10, 20, 30, 40, 50]:
    items.append(value)
    print(items.to_list(), len(items), items.capacity)

items.insert(1, 15)
print(items.to_list())  # [10, 15, 20, 30, 40, 50]
print(items.pop())      # 50
~~~

This is an educational implementation, not a replacement for the optimised built-in list. It omits iteration protocols, slicing, shrinking, equality and production memory optimisations.

## Understand each method

**Constructor:** allocate the initial block and set logical length to zero.

**Resize:** allocate a larger block, copy only live elements, then replace the old storage.

**Append:** resize only if full, write at index length, then increase length.

**Get and set:** validate against length, not capacity. Spare slots are not live elements.

**Insert:** shift the suffix from right to left. This prevents overwriting values that have not moved yet.

**Pop:** return the final live value, clear the slot and decrease length. This version does not automatically shrink capacity.

## Why insertion shifts right-to-left

Suppose storage contains [10, 20, 30, empty] and we insert 15 at index 1. Move 30 from index 2 to index 3, then move 20 from index 1 to index 2, then write 15 at index 1. The result is [10, 15, 20, 30].

![To insert at index one, move existing values right from the final occupied position toward the insertion point.](./06-dynamic-array-insertion.svg)

## Complexity analysis

| Operation | Cost | Explanation |
|---|---:|---|
| Get by index | O(1) | Direct position |
| Set by index | O(1) | Direct position |
| Append without resize | O(1) | One write |
| Append that resizes | O(n) | Copy existing values |
| Append over a long sequence | O(1) amortised | Geometric growth bounds copying |
| Insert at index 0 | O(n) | Shift all values |
| Insert at index i | O(n - i) | Shift suffix |
| Pop last value | O(1) | Reduce logical length |
| Search by value | O(n) | May inspect every element |

## Why append is O(1) amortised

With doubling, copy counts form a geometric sequence such as 1 + 2 + 4 + 8 + ... . Across n appends, total copied elements are bounded by a constant multiple of n. The n writes for new values are also linear. Total work is O(n), so amortised work per append is O(1).

This does not mean every append is O(1) worst-case. The append that triggers resizing still copies O(n) elements.

## Should capacity shrink?

A dynamic array that once held 1,000 values may later contain only 10. It can retain unused memory. Some implementations shrink when length becomes sufficiently small.

Shrinking after every deletion would be wasteful: repeated delete and append operations could trigger repeated allocations. A policy might shrink only when the array is at most one-quarter full. Exact policies vary. This lesson omits shrinking to focus on the core mechanism.

## C++ std::vector

~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> values;
    values.reserve(2);

    for (int value : {10, 20, 30, 40, 50}) {
        values.push_back(value);
        std::cout << "size=" << values.size()
                  << " capacity=" << values.capacity() << '\n';
    }
}
~~~

size() is the number of elements. capacity() is the number that can fit before reallocation is needed. reserve(2) requests capacity but does not create two logical elements. The C++ standard does not require a particular growth factor.

## Test edge cases

~~~python
def test_dynamic_array():
    values = DynamicArray(1)
    assert len(values) == 0
    assert values.capacity == 1

    values.append(7)
    values.append(9)
    assert values.to_list() == [7, 9]
    assert values.capacity >= 2

    values.insert(1, 8)
    assert values.to_list() == [7, 8, 9]
    assert values.pop() == 9
    assert values.to_list() == [7, 8]

    values.set(0, 6)
    assert values.get(0) == 6

    try:
        values.get(2)
    except IndexError:
        pass
    else:
        raise AssertionError("Expected IndexError")

    print("All tests passed")

test_dynamic_array()
~~~

Also test insertion at the beginning and end, popping an empty array, and many consecutive resizes. A data structure is not complete merely because its happy path works.

## Practical exercise

1. Create an array with initial capacity 2.
2. Append 5, 10, 15, 20 and 25. Record length and capacity.
3. Insert 12 at index 2.
4. Set index 0 to 3.
5. Pop the final value.
6. Test an invalid index.
7. Explain why append is O(1) amortised but front insertion is O(n).

### Answer guidance

After five appends, values are [5, 10, 15, 20, 25] and capacity is 8. Inserting 12 gives [5, 10, 12, 15, 20, 25]. Setting index 0 gives [3, 10, 12, 15, 20, 25]. Pop returns 25 and leaves [3, 10, 12, 15, 20].

Append spreads occasional copying across a sequence. Front insertion shifts the existing sequence each time.

## Common mistakes

- Confusing length with capacity.
- Reading unused slots as live values.
- Copying only part of the live data during resize.
- Shifting left-to-right during insertion.
- Forgetting to update length.
- Claiming every append is worst-case O(1).
- Assuming vector must double its capacity.
- Shrinking too aggressively.

## Summary

A dynamic array combines indexed access with managed growth. It tracks logical length separately from allocated capacity. When full, it allocates a larger block and copies live values. Geometric growth makes append O(1) amortised; insertion near the front remains O(n) because values shift.

## Key terminology

| Term | Meaning |
|---|---|
| Dynamic array | Array-like structure that grows when needed |
| Length | Number of live elements |
| Capacity | Number of elements the allocation can hold |
| Resize | Allocate a new block and move live elements |
| Reallocation | Replace one allocation with another |
| Growth factor | Multiplier used to choose larger capacity |
| Amortised cost | Sequence-based average cost guarantee |
| Spare capacity | Allocated slots not occupied by live elements |
| reserve | C++ vector request for capacity without changing size |
| Edge case | Boundary input or state, such as an empty array |

## Knowledge check

1. Explain length versus capacity.
2. Why does resizing copy existing elements?
3. Distinguish one append's worst-case cost from amortised append cost.
4. Why does insertion shift from right to left?
5. Why validate get against length rather than capacity?
6. Does vector reserve(10) make its size 10?
7. Why might shrinking use a threshold?

## Further reading

- Python list methods: https://docs.python.org/3/tutorial/datastructures.html
- C++ std::vector: https://en.cppreference.com/w/cpp/container/vector
- Open Data Structures: https://opendatastructures.org/


## Visual Learning Lab

The following original diagrams reinforce the lesson concepts. They are embedded as portable relative SVG assets so they render in GitHub Markdown and can be resolved by the later website importer.

![Concept diagram for 03 dynamic arrays and resizing](03-length-capacity.svg)

![Worked visual model for 03 dynamic arrays and resizing](03-geometric-growth.svg)

![Operation and layout illustration for 03 dynamic arrays and resizing](03-insertion-shift.svg)

**Interactive experiment:** [Open the Arrays in Depth 3D lab](../arrays-3d-lab.html). Live length versus allocated capacity, geometric growth, and safe right-to-left insertion. The lab uses a Three.js CDN for its 3D view; the static SVGs and lesson explanations remain available if the external library cannot load.
