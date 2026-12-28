---
lesson_id: DATA-STRUCTURES-CH13-L01
title: "Build a Dynamic Array Library"
chapter_id: DATA-STRUCTURES-CH13
course_id: DATA-STRUCTURES
status: completed
order: 1
---

# Build a Dynamic Array Library

## Why this matters

A Python list or C++ vector grows as you add items. You can use one without knowing how it works. In this capstone, you will build a small version yourself.

Imagine a row of numbered lockers. The row has room for a fixed number of items. When every locker is occupied and another item arrives, the caretaker finds a larger row and moves the existing items. That is the central idea behind a dynamic array.

Building it connects arrays, indexing, memory, complexity, testing and invariants. An invariant is a rule that must remain true after every operation.

## Learning objectives

- Explain the difference between size and capacity.
- Implement a dynamic array using a fixed-size backing store.
- Grow capacity when the array becomes full.
- Implement append, indexed access, update, pop and iteration.
- Test normal behaviour, boundary cases and invalid indexes.
- Explain why append is amortised O(1), while a resizing append is O(n).

## Prerequisites

You should understand arrays, indexes, loops, functions, exceptions and Big-O notation. Chapter 12 introduced choosing structures according to workload.

## Size and capacity

A dynamic array has two important numbers:

- **Size:** how many elements are currently stored.
- **Capacity:** how many elements fit in the allocated backing array before it must grow.

If size is 3 and capacity is 8, five slots are unused. They are reserved so future appends do not need to resize immediately.

![A dynamic array separates the number of stored elements from allocated capacity.](./01-dynamic-array-size-capacity.svg)

A common growth strategy doubles capacity when the array becomes full. If capacity is 4, it grows to 8, then 16, then 32. The exact factor is an implementation choice; doubling is convenient for teaching.

## Design the interface

Our class supports append(value), get(index), set(index, value), pop(), length and iteration. The backing store will be a Python list with unused slots containing None. The logical size tells us which slots contain actual elements. This teaching implementation reserves None as the unused-slot marker, so None is not supported as a stored value.

## Build the implementation

~~~python
class DynamicArray:
    def __init__(self, initial_capacity=4):
        if initial_capacity < 1:
            raise ValueError("initial_capacity must be at least 1")
        self._capacity = initial_capacity
        self._size = 0
        self._data = [None] * self._capacity

    def __len__(self):
        return self._size

    def _check_index(self, index):
        if not isinstance(index, int):
            raise TypeError("index must be an integer")
        if index < 0 or index >= self._size:
            raise IndexError("dynamic array index out of range")

    def _resize(self, new_capacity):
        if new_capacity < self._size:
            raise ValueError("new capacity cannot be smaller than size")
        new_data = [None] * new_capacity
        for i in range(self._size):
            new_data[i] = self._data[i]
        self._data = new_data
        self._capacity = new_capacity

    def append(self, value):
        if self._size == self._capacity:
            self._resize(self._capacity * 2)
        self._data[self._size] = value
        self._size += 1

    def get(self, index):
        self._check_index(index)
        return self._data[index]

    def set(self, index, value):
        self._check_index(index)
        self._data[index] = value

    def pop(self):
        if self._size == 0:
            raise IndexError("pop from empty dynamic array")
        last_index = self._size - 1
        value = self._data[last_index]
        self._data[last_index] = None
        self._size -= 1
        return value

    def __iter__(self):
        for i in range(self._size):
            yield self._data[i]

    def __repr__(self):
        return f"DynamicArray({list(self)!r}, capacity={self._capacity})"
~~~

The backing list has exactly capacity slots. Only positions zero through size minus one are part of the logical array. The resize method copies live elements into new storage and replaces the old backing list.

## Trace an append

Start with capacity 2 and size 0.

1. Append A: store at index 0; size becomes 1.
2. Append B: store at index 1; size becomes 2.
3. Append C: size equals capacity, so grow capacity to 4 and copy A and B.
4. Store C at index 2; size becomes 3.

![The backing storage grows and copies elements when the last slot is filled.](./02-dynamic-array-growth.svg)

The third append performs more work than the first two. A single append can be O(n), even though a long sequence of appends is amortised O(1) per append.

## Test it

Tests are executable checks of expected behaviour. They catch mistakes that normal output may hide.

~~~python
def test_dynamic_array():
    arr = DynamicArray(initial_capacity=2)
    assert len(arr) == 0
    arr.append("red")
    arr.append("blue")
    assert len(arr) == 2
    assert arr.get(0) == "red"
    assert arr.get(1) == "blue"

    arr.append("green")
    assert len(arr) == 3
    assert list(arr) == ["red", "blue", "green"]
    assert arr._capacity == 4

    arr.set(1, "gold")
    assert arr.get(1) == "gold"
    assert arr.pop() == "green"
    assert list(arr) == ["red", "gold"]

    try:
        arr.get(2)
    except IndexError:
        pass
    else:
        raise AssertionError("expected IndexError")

    try:
        DynamicArray(0)
    except ValueError:
        pass
    else:
        raise AssertionError("expected ValueError")

    print("All dynamic array tests passed.")

if __name__ == "__main__":
    test_dynamic_array()
~~~

Run the file with Python. It should print All dynamic array tests passed.

## Complexity analysis

| Operation | Time complexity | Reason |
|---|---|---|
| get(index) | O(1) | Calculate the slot directly |
| set(index, value) | O(1) | Replace one slot |
| append(value) | Amortised O(1) | Most appends write one slot; occasional growth copies n items |
| append during resize | O(n) | Every live item is copied |
| pop() | O(1) | Clear the last occupied slot |
| iterate | O(n) | Visit each stored element |
| resize | O(n) | Copy all live elements |

Amortised means we consider total cost across a sequence of operations rather than judging only the most expensive individual operation. With doubling, many appends occur between expensive copies, so average cost per append stays constant as the array grows.

## Practical exercises

1. Add a capacity() method.
2. Add insert(index, value), shifting later elements one position right.
3. Add clear(), removing all logical elements.
4. Change the growth factor from 2 to 1.5 and explain the memory-versus-copying trade-off.
5. Append 100 values and check every value can be retrieved.

### Answer guidance

For insert, validate that index is between zero and size inclusive. Grow if full, then shift elements from the end toward the insertion position. Inserting at the front is O(n); appending remains amortised O(1). A smaller growth factor may reduce unused capacity but cause more frequent copying.

## Common mistakes

- Confusing capacity with the number of stored elements.
- Copying unused slots as if they were real elements.
- Increasing size before writing the new value.
- Forgetting to clear the removed slot after pop.
- Failing to grow before writing at an index equal to capacity.
- Claiming every append is worst-case O(1).

## Summary

A dynamic array combines a fixed-size backing array with a logical size and a growth policy. It provides constant-time indexed access and amortised constant-time append. Resizing is expensive, but geometric growth spreads copying cost across many appends. A correct implementation protects its invariants and tests empty, full and invalid-index cases.

## Key terminology

- **Backing array:** allocated storage where elements are held.
- **Size:** number of live elements.
- **Capacity:** number of elements that fit before resizing.
- **Resize:** allocate new storage and copy existing elements.
- **Amortised analysis:** analyse total cost over a sequence of operations.
- **Invariant:** condition that must remain true after every operation.
- **Geometric growth:** increase capacity by a fixed multiplicative factor.

## Knowledge assessment

1. What is the difference between size and capacity?
2. Why copy only the first size elements during resizing?
3. What is the time complexity of indexed access?
4. Why can one append cost O(n)?
5. Why is append amortised O(1) under geometric growth?
6. What should happen when pop() is called on an empty array?
7. Name two invariants maintained by this implementation.

## Further reading

- Python data model: https://docs.python.org/3/reference/datamodel.html
- Open Data Structures, Array-Based Lists: https://opendatastructures.org/
- C++ std::vector reference: https://en.cppreference.com/w/cpp/container/vector
