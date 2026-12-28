---
lesson_id: DATA-STRUCTURES-CH04-L02
title: "Doubly Linked Lists"
chapter_id: DATA-STRUCTURES-CH04
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 55
order: 2
---

# Doubly Linked Lists

## Why add a second link?

A singly linked list moves forward only. If the program is at a node and needs the previous node, it must start again at the head. A **doubly linked list** adds a previous reference to every node. Think of a two-way street: every location identifies both its next and previous neighbour.

## Learning objectives

- Explain next and previous references.
- Implement insertion and deletion at both ends.
- Insert before or after a known node.
- Explain O(1) unlinking of a known node.
- Compare memory and update costs with singly linked lists.

## Node layout and invariants

Each node stores value, next and prev. The head's prev is null; the tail's next is null.

![Doubly linked nodes have forward and backward references; head.prev and tail.next are null.](./03-doubly-linked-list-links.svg)

For neighbouring nodes x and y, if x.next is y then y.prev must be x. The reverse rule must also hold. These are **invariants**: conditions that remain true after every valid operation.

## Python implementation

~~~python
class Node:
    def __init__(self, value):
        self.value = value
        self.prev = self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = self.tail = None
        self.size = 0

    def append(self, value):
        node = Node(value)
        node.prev = self.tail
        if self.tail is None:
            self.head = node
        else:
            self.tail.next = node
        self.tail = node
        self.size += 1
        return node

    def prepend(self, value):
        node = Node(value)
        node.next = self.head
        if self.head is None:
            self.tail = node
        else:
            self.head.prev = node
        self.head = node
        self.size += 1
        return node

    def insert_after(self, current, value):
        if current is None:
            raise ValueError("current node is required")
        node = Node(value)
        right = current.next
        node.prev, node.next = current, right
        current.next = node
        if right is None:
            self.tail = node
        else:
            right.prev = node
        self.size += 1
        return node

    def remove(self, node):
        if node is None:
            return False
        if node.prev is None:
            self.head = node.next
        else:
            node.prev.next = node.next
        if node.next is None:
            self.tail = node.prev
        else:
            node.next.prev = node.prev
        node.prev = node.next = None
        self.size -= 1
        if self.size == 0:
            self.head = self.tail = None
        return True

    def forward(self):
        out, p = [], self.head
        while p is not None:
            out.append(p.value); p = p.next
        return out

    def backward(self):
        out, p = [], self.tail
        while p is not None:
            out.append(p.value); p = p.prev
        return out

dll = DoublyLinkedList()
a = dll.append(8); dll.append(24)
b = dll.insert_after(a, 16)
assert dll.forward() == [8, 16, 24]
assert dll.backward() == [24, 16, 8]
dll.remove(b)
assert dll.forward() == [8, 24]
assert dll.backward() == [24, 8]
print("Doubly linked-list checks passed.")
~~~

The remove method receives a node reference. It does not search for a value. If the application must first locate a value, that search still costs O(n).

## C++ pointer relinking

~~~cpp
struct Node {
    int value;
    Node* prev = nullptr;
    Node* next = nullptr;
    explicit Node(int v) : value(v) {}
};

void link_between(Node* node, Node* left, Node* right) {
    node->prev = left;
    node->next = right;
    if (left != nullptr) left->next = node;
    if (right != nullptr) right->prev = node;
}
~~~

A complete owning C++ container must additionally update head, tail, size and node lifetime. This helper isolates the four-link relationship.

## Insert between two nodes

Suppose left and right are neighbours. To insert middle:
1. middle.prev = left;
2. middle.next = right;
3. left.next = middle;
4. right.prev = middle.

![Four-link update for inserting a node between two existing nodes.](./04-doubly-insert-between.svg)

At an end, one neighbour is absent. Update head or tail rather than dereferencing null.

## Remove a known node

For node x, connect x.prev to x.next in both directions. If x has no previous node, it is head; if it has no next node, it is tail. Detach x's links and update size. With a valid node in this list, unlinking takes O(1).

| Operation | Time |
|---|---:|
| Read head or tail | O(1) |
| Insert/remove at either end | O(1) |
| Insert before/after known node | O(1) |
| Remove known node | O(1) |
| Search by value | O(n) |
| Access index i | O(n) |
| Traverse either direction | O(n) |

A doubly linked list uses O(n) storage with two link fields per node. Extra links consume memory and create more conditions that code must preserve.

## Tests and exercises

Verify these invariants after each operation:
- head.prev is null and tail.next is null;
- x.next == y implies y.prev == x;
- x.prev == y implies y.next == x;
- forward traversal ends at tail;
- backward traversal ends at head;
- reachable node count equals size.

Exercises:
1. Draw 3 ⇄ 6 ⇄ 9 and insert 7 between 6 and 9.
2. Remove head, then tail, then the only remaining node.
3. Implement insert_before.
4. Write an invariant checker.
5. Explain known-node removal versus removal by value.

**Answer guidance:** For insertion, set 7.prev=6, 7.next=9, 6.next=7 and 9.prev=7. Removing the only node must set both head and tail to null. Value-based removal includes O(n) search.

## Extended walkthrough: local relinking

A doubly linked list stores both next and previous references. The main benefit is that once a node is known, its neighbours can be reached directly in either direction. Inserting a node between two existing nodes therefore changes a small, fixed number of links rather than requiring a scan from the head.

Suppose L and R are adjacent and a new node N must be inserted between them. The final relationship must satisfy four facts: L.next is N, N.prev is L, N.next is R, and R.prev is N. If these updates are incomplete, forward traversal and backward traversal describe different lists. A robust implementation centralises this relinking logic in one helper instead of repeating slightly different pointer updates in several public methods.

Removing a known node X is the reverse operation. Its left neighbour must point forward to its right neighbour, and its right neighbour must point backward to its left neighbour. When X is the head, the list's head reference changes. When X is the tail, the tail reference changes. When X is the only node, both become empty. The removed node can then have its own next and prev fields cleared so that accidental use is easier to detect.

The extra reference has a memory cost and creates more invariants. For every adjacent pair, the forward and backward links must agree. A useful invariant checker walks forward and confirms that each node's previous link matches the node just visited. It then walks backward and performs the symmetric check. Both passes should visit the same number of real nodes.

## Additional practice: check both directions

1. Insert a node between the head and its successor. Which four link relationships must hold afterward?
2. Remove the tail. What should the new tail's next reference contain?
3. Remove the only node. Which list-level references must become empty?
4. Explain why a known-node deletion is O(1), while deleting by value is usually O(n).

A doubly linked list is useful when both-direction navigation or known-node removal is important. It is not automatically preferable to a singly linked list: the second reference and extra updates must earn their cost in the workload.

## Common mistakes

- Updating next but forgetting prev.
- Failing to update head or tail at boundaries.
- Accepting a node that belongs to another list.
- Forgetting to detach removed links.
- Assuming the second link makes search O(1).

## Summary and terminology

Doubly linked lists support forward and backward traversal. Their extra previous reference enables O(1) removal of a known node and local insertion, at the cost of extra memory and more invariants.

| Term | Meaning |
|---|---|
| Doubly linked list | Chain with forward and backward links |
| Previous link | Reference to preceding node |
| Invariant | Rule that must always hold |
| Unlink | Remove a node by reconnecting neighbours |
| Boundary node | Head or tail |
| Ownership | Responsibility for a node's lifetime |

## Knowledge check

1. What extra field does a doubly linked node have?
2. What must hold when x.next is y?
3. Why can a known node be removed in O(1)?
4. Why is search still O(n)?
5. What happens when the only node is removed?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- C++ std::list: https://en.cppreference.com/w/cpp/container/list
- Python collections: https://docs.python.org/3/library/collections.html
