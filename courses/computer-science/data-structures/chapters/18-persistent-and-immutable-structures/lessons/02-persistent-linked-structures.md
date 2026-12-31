---
lesson_id: DATA-STRUCTURES-CH18-L02
title: "Persistent Linked Structures and Stacks"
chapter_id: DATA-STRUCTURES-CH18
course_id: DATA-STRUCTURES
status: completed
order: 2
difficulty: advanced
estimated_minutes: 45
---

# Persistent Linked Structures and Stacks

## Why this matters

A stack stores items in last-in, first-out order. In an ordinary mutable stack, pushing an item changes the stack, and popping removes the top item. Imagine instead that every operation returned a new stack while leaving the old one untouched. A caller could keep several roots and move between historical stack states without copying all stored items.

A linked stack is a natural first persistent structure because pushing needs only one new node. The remainder of the old stack can be reused directly.

![A new list prefix points to the same tail nodes as the previous version.](./03-persistent-list-structural-sharing.svg)

## Learning objectives

- Explain how a linked list supports structural sharing.
- Implement push, pop and peek as operations that return new persistent states.
- State the time and allocation cost of each operation.
- Explain why stored values must also be immutable or treated as immutable.

## The ordinary linked stack

A linked stack is a chain of nodes. The stack's top reference points to the first node. Each node stores a value and a reference to the next node. Push creates a node before the current head; pop moves the head to the next node.

In a mutable stack, the stack object replaces its head reference. In a persistent stack, the operation returns a new stack object with a new head. The original stack object continues to refer to the original head.

The key observation is that pushing does not require rewriting the existing nodes. The new node can point to the old head. This means the old stack and new stack share the entire tail.

## A frozen node and stack value

Python's frozen dataclass prevents ordinary reassignment of a node's fields. The stack value also stores only a head reference and a size. The code below treats payload values as immutable; a production API should document this or make defensive copies of mutable payloads.

```python
from dataclasses import dataclass
from typing import Generic, TypeVar

T = TypeVar("T")


@dataclass(frozen=True)
class Node(Generic[T]):
    value: T
    next: "Node[T] | None" = None


@dataclass(frozen=True)
class PersistentStack(Generic[T]):
    head: Node[T] | None = None
    size: int = 0

    def push(self, value: T) -> "PersistentStack[T]":
        return PersistentStack(Node(value, self.head), self.size + 1)

    def peek(self) -> T:
        if self.head is None:
            raise IndexError("peek from empty stack")
        return self.head.value

    def pop(self) -> tuple[T, "PersistentStack[T]"]:
        if self.head is None:
            raise IndexError("pop from empty stack")
        return self.head.value, PersistentStack(
            self.head.next, self.size - 1
        )


empty = PersistentStack[int]()
first = empty.push(10)
second = first.push(20)
third = second.push(30)

value, after_pop = third.pop()
print(value, after_pop.peek())  # 30 20
print(third.peek(), second.peek())  # 30 20
```

The pop method returns two things: the removed value and the new stack state. This matters because the old stack remains valid. The caller must keep the returned state if it wants to continue from the popped result.

## Read the version diagram

![Persistent stack roots show push and pop results while older versions remain available.](./04-persistent-stack-versions.svg)

In the diagram, empty has no node. first points to a node containing 10. second points to a new node containing 20, whose next reference points to the node for 10. third adds a node for 30 and reuses the earlier chain. Popping third simply returns a stack whose root is the node for 20. It does not remove the node for 30 from the original version.

Each version root is just a reference. Keeping first, second and third alive preserves access to each corresponding stack. Releasing a root does not immediately delete shared nodes if another version still reaches them.

## Complexity

A push creates one new node and one new stack value. Its time is O(1), and its additional node allocation is O(1). A pop creates a new stack value referencing the next node; it does not need to copy the rest of the chain. Its time and additional node allocation are also O(1), aside from the returned tuple or wrapper object.

Peek is O(1) and creates no new stack node. The size field is stored explicitly, so reading the size is O(1). This small stack is an example where persistence has almost no extra algorithmic cost compared with a linked mutable stack. The main additional cost is retaining several roots and allocating a small wrapper for each version.

The cost of keeping all values is not O(1) per version forever. If a program performs n pushes and retains every version, it retains n newly created nodes plus the version wrappers. That is still O(n) total space for n pushes, rather than copying the complete stack on each step, which would require O(n²) total copied elements.

## Tests that prove persistence

A useful test must check old roots after later operations. It is not enough to test only the newest stack:

```python
assert empty.size == 0
assert first.peek() == 10
assert second.peek() == 20
assert third.peek() == 30

popped_value, fourth = third.pop()
assert popped_value == 30
assert fourth.peek() == 20
assert fourth.size == 2

# Every previous version still answers as before.
assert third.peek() == 30
assert second.peek() == 20
assert first.peek() == 10
```

These checks also make the intended API clear. The operation returns a value; it does not secretly change the original stack.

## Important edge cases

An empty stack has no head and size zero. Popping or peeking it should raise a clear error or return an optional result according to the API contract. The example raises IndexError. A stack with one item pops to an empty stack. If the same value is pushed twice, there are still two nodes, even if both values compare equal.

The immutable node stores a reference to the value. If the value is a mutable list and code changes that list later, all versions that reference the value can observe the change. Structural sharing of payloads is safe only when the payload itself is immutable or ownership rules prevent mutation. For generic persistent collections, this is an important API design decision.

## Common mistakes

- Updating a node's next pointer in place.
- Returning a popped value but forgetting to return the new stack root.
- Assuming an immutable node makes a mutable payload deeply immutable.
- Copying the entire linked chain during push or pop.
- Writing tests only against the newest version.
- Counting only nodes and ignoring the references that keep historical versions alive.

## Exercises with answer guidance

1. A stack contains 500 items. How many new linked nodes does a persistent push need? **Guidance:** one node; the existing 500-node tail is shared.
2. After popping a persistent stack, should the original root still show its old top item? **Guidance:** yes, because pop returns a different stack value.
3. What is the cumulative node allocation after n pushes when all versions are retained? **Guidance:** n new nodes, plus small stack-version wrappers.
4. Why is a mutable list a risky payload for a persistent node? **Guidance:** all versions sharing the same list reference may observe later mutations.

## Knowledge check

- What does a persistent push change? **Answer:** it creates a new node and a new stack root while pointing to the previous head.
- What is the time complexity of this linked persistent push? **Answer:** O(1).
- Does popping a newer version destroy the node that was at its top? **Answer:** no; the older version still reaches that node if its root is retained.

## Summary

A linked stack can be persistent with one new node per push and a new root per operation. Pop returns a new stack that points to the old top's successor. Earlier roots remain valid because shared nodes are never changed. This design offers a simple, practical example of structural sharing.

## Key terminology

- **Linked node:** a record that stores a value and a reference to the next node.
- **Head:** the first node in a linked list or stack.
- **Persistent stack:** a stack whose operations create new versions rather than changing older roots.
- **Root reference:** the value that points to the first node of a version.
- **Payload:** the value stored in a node.
- **Allocation:** obtaining memory for a new object or node.
- **Structural sharing:** reusing an existing tail across versions.
- **LIFO:** last-in, first-out ordering.

## Further reading

- Okasaki, Purely Functional Data Structures, 1998.
- Python documentation, dataclasses: https://docs.python.org/3/library/dataclasses.html
