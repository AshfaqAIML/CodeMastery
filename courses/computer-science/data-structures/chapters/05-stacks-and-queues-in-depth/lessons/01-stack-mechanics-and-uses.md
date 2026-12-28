---
lesson_id: DATA-STRUCTURES-CH05-L01
title: "Stack Mechanics and Uses"
chapter_id: DATA-STRUCTURES-CH05
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 60
order: 1
---

# Stack Mechanics and Uses

## Why stacks matter

A stack is a collection where the most recently added item is the first one removed. Imagine a pile of plates: place a plate on top and take the top plate first. This is **LIFO** — Last In, First Out. Stacks appear in undo features, expression parsing and function-call management.

## Learning objectives

- Define LIFO and identify core operations.
- Implement a stack using a dynamic array.
- Distinguish peek from pop and define underflow.
- Analyse operation costs and trace a stack.

## The stack contract

A **stack ADT** (abstract data type) defines behaviour independently of storage.

| Operation | Meaning |
|---|---|
| push(x) | Add x to the top |
| pop() | Remove and return the top |
| peek() | Read the top without removing it |
| is_empty() | Check whether no items remain |
| size() | Return item count |

![Push adds to the top; pop removes from the top; the last pushed item leaves first.](./01-stack-lifo-operations.svg)

Removing or reading from an empty stack is **underflow**. A robust implementation raises an exception or returns an explicit empty result.

## Python implementation

~~~python
class Stack:
    def __init__(self):
        self._items = []

    def push(self, value):
        self._items.append(value)

    def pop(self):
        if self.is_empty():
            raise IndexError("pop from empty stack")
        return self._items.pop()

    def peek(self):
        if self.is_empty():
            raise IndexError("peek from empty stack")
        return self._items[-1]

    def is_empty(self):
        return len(self._items) == 0

    def size(self):
        return len(self._items)

s = Stack()
for item in ["A", "B", "C"]:
    s.push(item)
assert s.peek() == "C"
assert [s.pop(), s.pop(), s.pop()] == ["C", "B", "A"]
assert s.is_empty()
print("Stack tests passed.")
~~~

Python lists are dynamic arrays. Append and remove at the end are amortised O(1). Removing index zero shifts remaining items and costs O(n).

## C++ implementation

~~~cpp
#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;
class Stack {
    vector<int> items;
public:
    void push(int x) { items.push_back(x); }
    int pop() {
        if (items.empty()) throw underflow_error("empty stack");
        int x = items.back(); items.pop_back(); return x;
    }
    int peek() const {
        if (items.empty()) throw underflow_error("empty stack");
        return items.back();
    }
    bool empty() const { return items.empty(); }
};
int main() {
    Stack s; s.push(4); s.push(9); s.push(15);
    cout << s.pop() << " " << s.peek() << "\n";
}
~~~

A linked stack can push and pop at its head in O(1), but each node needs allocation and a link. A dynamic array often has lower overhead and better locality.

## Trace a stack

Apply push(3), push(8), pop(), push(5), peek(), pop().

| Step | Operation | Bottom → top | Result |
|---:|---|---|---|
| 1 | push(3) | 3 | — |
| 2 | push(8) | 3, 8 | — |
| 3 | pop() | 3 | 8 |
| 4 | push(5) | 3, 5 | — |
| 5 | peek() | 3, 5 | 5 |
| 6 | pop() | 3 | 5 |

The final stack contains 3.

## Practical use: reverse text

~~~python
def reverse_text(text):
    stack = list(text)
    result = []
    while stack:
        result.append(stack.pop())
    return "".join(result)

assert reverse_text("STACK") == "KCATS"
~~~

This takes O(n) time and O(n) extra space.

## Complexity

| Operation | Dynamic array at end | Singly linked at head |
|---|---:|---:|
| push | O(1) amortised | O(1) |
| pop | O(1) | O(1) |
| peek | O(1) | O(1) |
| is_empty | O(1) | O(1) |

## Exercises

1. Trace push(2), push(4), push(6), pop(), push(9), pop(), peek().
2. Implement a stack with linked nodes.
3. Return a copy of the stack without changing the original.
4. Use a stack to check balanced parentheses.
5. Explain why removing the first Python-list element is unsuitable for a stack.

**Answer guidance:** Exercise 1 pops 6 then 9; peek returns 4 and the final stack is [2, 4]. For parentheses, push opening brackets; each closing bracket must match the opener at the top. The stack must be empty at the end.

## Extended walkthrough: reason from the top

Suppose a stack starts empty and receives push(10), push(20), push(30). Its visible order from bottom to top is 10, 20, 30. A pop returns 30, because it was the last value added. The next pop returns 20. The remaining top is 10. This trace is the easiest way to check whether an implementation is truly LIFO: the most recently inserted item must be the first removed.

The same rule explains function-call stacks. When a function calls another function, the current work is paused and a new call frame is placed on top. The called function finishes first, so its frame is removed before the caller resumes. Deep recursion can therefore use a large amount of call-stack memory even when each individual frame is small. The stack structure is not merely an academic example; it is part of how programs manage nested work.

A stack can also support bracket matching. Read the input from left to right. Push an opening bracket. When a closing bracket appears, the top must contain the matching opening type; otherwise the sequence is invalid. At the end, the stack must be empty. This works because the most recently opened bracket must close first. For multiple bracket types, store the actual opening symbols rather than just a count.

The stack interface should define empty behaviour explicitly. Some libraries raise an exception on pop or peek when empty; others return an optional result. Either design can work, but silently returning an arbitrary value is dangerous because the caller cannot tell whether the structure was empty or the value was genuinely stored.

## Additional practice: test the contract

1. Push 2, 4, 6; peek; pop twice; then peek again. Write every return value.
2. Explain why the bracket sequence ([{}]) is balanced but ([)] is not.
3. Give an example where a stack is useful but a queue would produce the wrong order.
4. Compare a linked-node stack with an array-backed stack in terms of memory locality and resizing.

The purpose of these exercises is to connect the abstract LIFO rule to the exact state transitions performed by the implementation.

## Common mistakes

- Removing from the wrong end.
- Confusing peek with pop.
- Leaving empty-stack behaviour undefined.
- Calling every dynamic-array push worst-case O(1); it is amortised O(1).
- Exposing internal storage unnecessarily.

## Summary and terminology

A stack follows LIFO. Push and pop operate at the top. Dynamic arrays and linked nodes can both implement the same stack contract.

| Term | Meaning |
|---|---|
| LIFO | Last In, First Out |
| Top | End where push and pop occur |
| Push / pop | Add / remove the top item |
| Peek | Read top without removal |
| Underflow | Remove/read from an empty stack |
| ADT | Behavioural contract independent of implementation |

## Knowledge check

1. What does LIFO mean?
2. How does peek differ from pop?
3. What is underflow?
4. Why is removing from the end of a dynamic array efficient?
5. Name two uses of stacks.
6. Why is stack an ADT rather than a particular array?

## Further reading

- Python data structures: https://docs.python.org/3/tutorial/datastructures.html
- C++ std::stack: https://en.cppreference.com/w/cpp/container/stack
- Open Data Structures: https://opendatastructures.org/
