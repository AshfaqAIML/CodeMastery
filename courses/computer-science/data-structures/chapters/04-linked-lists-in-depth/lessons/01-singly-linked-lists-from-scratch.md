---
lesson_id: DATA-STRUCTURES-CH04-L01
title: "Singly Linked Lists from Scratch"
chapter_id: DATA-STRUCTURES-CH04
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 65
order: 1
---

# Singly Linked Lists from Scratch

## Why this structure matters

Imagine a treasure hunt in which every clue tells you where the next clue is hidden. A **singly linked list** works similarly: each item tells the program where the next item is. Unlike an array, the items do not need to sit in neighbouring memory positions.

A **node** is an object that stores a value and a link to another node. A **reference** is information that lets a program reach an object; in C++, this relationship is commonly represented by a pointer. The first node is the **head**. The final node points to null, meaning “there is no next node.” An empty list has no head.

![Head points to the first node; each next reference points forward; the final next is null.](./01-singly-linked-list-chain.svg)

## Learning objectives

- Draw and explain a node's value and next fields.
- Implement traversal, search, insertion and deletion.
- Trace every link change, including head and tail changes.
- Explain why indexed access is O(n) but insertion after a known node is O(1).
- Test empty, singleton, duplicate and missing-value cases.

## Python implementation

~~~python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class SinglyLinkedList:
    def __init__(self):
        self.head = self.tail = None
        self.size = 0

    def __len__(self):
        return self.size

    def append(self, value):
        node = Node(value)
        if self.head is None:
            self.head = self.tail = node
        else:
            self.tail.next = node
            self.tail = node
        self.size += 1

    def prepend(self, value):
        node = Node(value)
        node.next = self.head
        self.head = node
        if self.tail is None:
            self.tail = node
        self.size += 1

    def search(self, target):
        current = self.head
        index = 0
        while current is not None:
            if current.value == target:
                return index
            current = current.next
            index += 1
        return -1

    def insert_after(self, target, value):
        current = self.head
        while current is not None and current.value != target:
            current = current.next
        if current is None:
            return False
        node = Node(value)
        node.next = current.next
        current.next = node
        if self.tail is current:
            self.tail = node
        self.size += 1
        return True

    def delete_first(self, target):
        previous, current = None, self.head
        while current is not None and current.value != target:
            previous, current = current, current.next
        if current is None:
            return False
        if previous is None:
            self.head = current.next
        else:
            previous.next = current.next
        if self.tail is current:
            self.tail = previous
        self.size -= 1
        if self.size == 0:
            self.head = self.tail = None
        return True

    def to_list(self):
        out, current = [], self.head
        while current is not None:
            out.append(current.value)
            current = current.next
        return out

items = SinglyLinkedList()
items.append(12); items.append(25); items.prepend(5)
assert items.to_list() == [5, 12, 25]
assert items.search(12) == 1
assert items.insert_after(12, 18)
assert items.to_list() == [5, 12, 18, 25]
assert items.delete_first(5) and items.delete_first(25)
assert items.to_list() == [12, 18] and len(items) == 2
print("All singly linked-list checks passed.")
~~~

The tail reference makes append O(1). Without it, append must walk from head to the final node and costs O(n).

## C++ implementation

~~~cpp
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
    explicit Node(int v) : value(v), next(nullptr) {}
};

class SinglyLinkedList {
    Node* head = nullptr;
    Node* tail = nullptr;
    int count = 0;
public:
    ~SinglyLinkedList() {
        Node* p = head;
        while (p != nullptr) {
            Node* following = p->next;
            delete p;
            p = following;
        }
    }
    void append(int value) {
        Node* node = new Node(value);
        if (head == nullptr) head = tail = node;
        else { tail->next = node; tail = node; }
        ++count;
    }
    void prepend(int value) {
        Node* node = new Node(value);
        node->next = head;
        head = node;
        if (tail == nullptr) tail = node;
        ++count;
    }
    int search(int target) const {
        Node* p = head;
        int i = 0;
        while (p != nullptr) {
            if (p->value == target) return i;
            p = p->next; ++i;
        }
        return -1;
    }
    bool insert_after(int target, int value) {
        Node* p = head;
        while (p != nullptr && p->value != target) p = p->next;
        if (p == nullptr) return false;
        Node* node = new Node(value);
        node->next = p->next; p->next = node;
        if (tail == p) tail = node;
        ++count; return true;
    }
    bool delete_first(int target) {
        Node* previous = nullptr;
        Node* p = head;
        while (p != nullptr && p->value != target) {
            previous = p; p = p->next;
        }
        if (p == nullptr) return false;
        if (previous == nullptr) head = p->next;
        else previous->next = p->next;
        if (tail == p) tail = previous;
        delete p; --count;
        if (count == 0) head = tail = nullptr;
        return true;
    }
    void print() const {
        for (Node* p = head; p != nullptr; p = p->next)
            cout << p->value << " -> ";
        cout << "null\n";
    }
};
int main() {
    SinglyLinkedList x;
    x.append(12); x.append(25); x.prepend(5);
    x.insert_after(12, 18); x.delete_first(5); x.print();
    cout << x.search(18) << '\n';
}
~~~

This raw-pointer example owns the nodes it allocates and releases them in its destructor. Real C++ projects should also consider smart pointers and the standard containers.

## Pointer tracing: insert after a known node

For 10 → 20 → 30, insert 25 after 20:

1. Create node 25.
2. Set 25.next to 20.next, which currently points to 30.
3. Set 20.next to 25.
4. The result is 10 → 20 → 25 → 30.

![Connect the new node to the old successor before redirecting the predecessor.](./02-insert-after-pointer-order.svg)

Saving the successor first prevents losing the remaining chain.

## Complexity

| Operation | Time | Explanation |
|---|---:|---|
| Read head or tail | O(1) | Stored reference |
| Prepend | O(1) | Change head and one link |
| Append with tail | O(1) | Change tail link |
| Search by value | O(n) | May inspect every node |
| Access index i | O(n) | Follow i links |
| Insert after known node | O(1) | Relink references |
| Delete by value | O(n) | Search dominates |
| Full traversal | O(n) | Visit every node |

The constant-time insertion claim assumes the insertion node is already known. Searching for it first changes the complete operation to O(n). Storage is O(n), with one link field and object overhead per node.

## Edge cases and exercises

Test an empty list, a single node, prepending to empty, appending to empty, deleting head, deleting tail, a missing value and duplicate values. Decide whether duplicate deletion removes the first occurrence or all occurrences.

Exercises:
1. Trace append 4, append 9, prepend 1, insert 7 after 4.
2. Add indexed access with clear handling of negative and out-of-range indices.
3. Implement deletion by index.
4. Write tests that verify both return values and resulting links.

**Answer guidance:** The first sequence yields 1 → 4 → 7 → 9. Indexed access follows links from head, so it is O(index), worst-case O(n). Deletion by index must track both previous and current and update head/tail at boundaries.

## Extended walkthrough: preserve reachability

When changing links, the safest habit is to draw the current chain and write down which reference must continue to reach each remaining node. Suppose the list is A → B → C and B must be removed. First keep a reference to the node after B. Then change A.next so it points to C. If you simply discard B before saving its successor, the rest of the chain can become unreachable.

The same idea applies to insertion. To place D after A, first make D.next point to the node that currently follows A. Only then change A.next to D. The order is important: overwriting A.next first would lose the reference to the remaining suffix. This is a small example of a general pointer rule: preserve the links you still need before replacing a link.

Head and tail cases need explicit thought. Inserting at the front changes head. Removing the front also changes head. Removing the final node changes tail, and removing the only node changes both head and tail to the empty value. A list with a tail reference can append in O(1), but it must maintain the invariant that tail.next is empty whenever the list is non-circular.

A useful debugging technique is to inspect the sequence from head after every mutation. Check that the expected number of nodes is reachable, that the final node is the stored tail, and that no unexpected cycle has appeared. This catches lost nodes and stale tail references earlier than testing only the final output.

## Additional practice: mutation order

1. Start with A → C. Insert B between them. State which link is written first.
2. Remove the head of a three-node list. Which reference changes?
3. Remove the tail when a predecessor reference is already known. Which two fields need attention if the list stores both head and tail?
4. Append to an empty list. Why must both head and tail become the new node?

The main lesson is that linked-list operations are not magic pointer tricks. They are small, ordered changes that preserve reachability and the list's invariants.

## Common mistakes

- Overwriting current.next before saving the successor.
- Forgetting to update tail when deleting the last node.
- Leaving tail unset when inserting the first node.
- Claiming O(1) insertion while excluding the search needed to find the position.
- Comparing node values when node identity is required.
- Forgetting to release allocated C++ nodes.

## Summary and terminology

A singly linked list is a chain of nodes. Each node stores a value and a next reference. Prepending and insertion after a known node are O(1); searching, indexed access and traversal are O(n).

| Term | Meaning |
|---|---|
| Node | Object containing data and link information |
| Head / tail | First / last node reference |
| Reference / pointer | Way to reach another object |
| Null | Marker that no object is referenced |
| Traversal | Visiting nodes by following links |
| Successor / predecessor | Next / previous node |
| Relinking | Changing references to alter the chain |

## Knowledge check

1. What fields does a singly linked node contain?
2. Why is indexed access O(n)?
3. Under what condition is insertion O(1)?
4. What must change when deleting the tail?
5. Why does a C++ implementation release allocated nodes?
6. Explain the safe order for insertion after a node.

## Further reading

- Open Data Structures: https://opendatastructures.org/
- C++ pointers: https://en.cppreference.com/w/cpp/language/pointer
- Python data model: https://docs.python.org/3/reference/datamodel.html
