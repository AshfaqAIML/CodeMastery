---
lesson_id: AIML-ENGINEER-CH03-L04
title: "Linked Lists"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 41
order: 4
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-28-linked-lists"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Linked Lists

### Learning Objectives

By the end of this chapter you will be able to:

- Implement singly, doubly, and circular linked lists from scratch in Python

- Analyze the time and space complexity of every linked list operation

- Recognize when a linked list is the right data structure choice versus an array

- Apply the classic linked list interview patterns: reversal, cycle detection, merging

- Solve common linked list coding interview problems with optimal time/space complexity

- Connect linked list concepts to real systems you'll encounter in ML infrastructure

### Why Linked Lists for AI/ML Engineers

"""
Linked lists rarely appear directly in day-to-day ML model code — you
will not typically build a linked list to hold training data (NumPy
arrays and Pandas DataFrames dominate there, for excellent reasons
covered in Chapter 10/11: contiguous memory, cache locality,
vectorization).

WHY THIS CHAPTER STILL MATTERS FOR YOU:

1. INTERVIEWS: linked list problems remain one of the most common
   topics in technical screens for ML/AI engineering roles, precisely
   because they test fundamental pointer manipulation and edge-case
   reasoning skills cleanly, without requiring domain knowledge

2. UNDERLYING SYSTEMS: many systems you'll use are built on linked
   structures internally — LRU caches (used in KV-caching for LLM
   inference!), certain hash table implementations (separate chaining
   for collision resolution), and the computational graph construction
   in autograd systems (Chapter 18's `Value` class builds a graph using
   parent/child references — conceptually a generalized linked structure)

3. CONCEPTUAL FOUNDATION: understanding linked lists deeply builds the
   pointer/reference reasoning skills needed for trees (Chapter 31) and
   graphs (Chapter 32) — both heavily used in ML (decision trees, neural
   network computational graphs, knowledge graphs for RAG systems)
"""

### Singly Linked List

### Structure and Implementation

```py
"""
A SINGLY LINKED LIST is a sequence of nodes where each node holds a
value and a reference ("pointer") to the NEXT node. Unlike an array,
elements are NOT stored in contiguous memory — each node can live
anywhere in memory, connected only by these references.

    [ data | next ] → [ data | next ] → [ data | next ] → None
       Node 1              Node 2              Node 3
"""

class ListNode:
    """A single node in a singly linked list"""
    
    def __init__(self, value):
        self.value = value
        self.next = None
    
    def __repr__(self):
        return f"ListNode({self.value})"


class SinglyLinkedList:
    """
    A complete singly linked list implementation with all
    standard operations, each annotated with its time complexity.
    """
    
    def __init__(self):
        self.head = None
        self._size = 0
    
    def __len__(self):
        return self._size
    
    def is_empty(self) -> bool:
        return self.head is None
    
    def append(self, value) -> None:
        """Add to the END of the list — O(n) without a tail pointer"""
        new_node = ListNode(value)
        
        if self.is_empty():
            self.head = new_node
        else:
            current = self.head
            while current.next is not None:
                current = current.next
            current.next = new_node
        
        self._size += 1
    
    def prepend(self, value) -> None:
        """Add to the FRONT of the list — O(1), always fast"""
        new_node = ListNode(value)
        new_node.next = self.head
        self.head = new_node
        self._size += 1
    
    def insert_at(self, index: int, value) -> None:
        """Insert at a specific position — O(n) to reach the position"""
        if index < 0 or index > self._size:
            raise IndexError(f"Index {index} out of bounds for size {self._size}")
        
        if index == 0:
            self.prepend(value)
            return
        
        new_node = ListNode(value)
        current = self.head
        for _ in range(index - 1):
            current = current.next
        
        new_node.next = current.next
        current.next = new_node
        self._size += 1
    
    def delete_value(self, value) -> bool:
        """Delete the FIRST node matching value — O(n)"""
        if self.is_empty():
            return False
        
        if self.head.value == value:
            self.head = self.head.next
            self._size -= 1
            return True
        
        current = self.head
        while current.next is not None:
            if current.next.value == value:
                current.next = current.next.next
                self._size -= 1
                return True
            current = current.next
        
        return False
    
    def find(self, value) -> int:
        """Return index of first occurrence, or -1 — O(n)"""
        current = self.head
        index = 0
        while current is not None:
            if current.value == value:
                return index
            current = current.next
            index += 1
        return -1
    
    def get(self, index: int):
        """Get value at index — O(n), NO direct/random access like arrays"""
        if index < 0 or index >= self._size:
            raise IndexError(f"Index {index} out of bounds for size {self._size}")
        
        current = self.head
        for _ in range(index):
            current = current.next
        return current.value
    
    def to_list(self) -> list:
        """Convert to a Python list — useful for testing/debugging"""
        result = []
        current = self.head
        while current is not None:
            result.append(current.value)
            current = current.next
        return result
    
    def __repr__(self):
        return " -> ".join(str(v) for v in self.to_list()) + " -> None"


# Demonstration
ll = SinglyLinkedList()
ll.append(10)
ll.append(20)
ll.append(30)
ll.prepend(5)
print(ll)                          # 5 -> 10 -> 20 -> 30 -> None
print(f"Length: {len(ll)}")
print(f"Find 20: index {ll.find(20)}")

ll.insert_at(2, 15)
print(ll)                          # 5 -> 10 -> 15 -> 20 -> 30 -> None

ll.delete_value(15)
print(ll)                          # 5 -> 10 -> 20 -> 30 -> None
```

### Time and Space Complexity Summary

"""
OPERATION                  SINGLY LINKED LIST    PYTHON LIST (array)
─────────────────────────────────────────────────────────────────────
Access by index             O(n)                   O(1)
Search by value              O(n)                   O(n)
Insert at HEAD                O(1)                   O(n) [shifts everything]
Insert at TAIL                O(n)*                  O(1) amortized
Insert at MIDDLE              O(n)                   O(n)
Delete at HEAD                 O(1)                   O(n)
Delete at TAIL                  O(n)                   O(1)
Delete at MIDDLE                O(n)                   O(n)
Space overhead                  Extra pointer per node  None (contiguous)

* O(1) if you maintain a tail pointer (common optimization, shown below)

KEY INSIGHT: Linked lists trade away O(1) random access (their biggest
weakness vs arrays) for O(1) insertion/deletion AT THE HEAD (a real
strength). This is exactly why linked lists are rarely the right choice
for ML data (which needs fast random access and vectorized operations)
but remain useful for certain systems-level structures (queues, LRU
caches) where head/tail operations dominate.
"""

### Optimized: Singly Linked List with Tail Pointer

```py
class OptimizedLinkedList:
    """
    Maintains both head AND tail pointers, making append() O(1)
    instead of O(n) — a standard real-world optimization.
    """
    
    def __init__(self):
        self.head = None
        self.tail = None
        self._size = 0
    
    def append(self, value) -> None:
        """O(1) now, thanks to the tail pointer"""
        new_node = ListNode(value)
        
        if self.head is None:
            self.head = new_node
            self.tail = new_node
        else:
            self.tail.next = new_node
            self.tail = new_node
        
        self._size += 1
    
    def prepend(self, value) -> None:
        new_node = ListNode(value)
        new_node.next = self.head
        self.head = new_node
        
        if self.tail is None:    # List was empty
            self.tail = new_node
        
        self._size += 1
    
    def __len__(self):
        return self._size
    
    def to_list(self) -> list:
        result, current = [], self.head
        while current:
            result.append(current.value)
            current = current.next
        return result
    
    def __repr__(self):
        return " -> ".join(str(v) for v in self.to_list()) + " -> None"


opt_ll = OptimizedLinkedList()
for i in range(5):
    opt_ll.append(i)
print(opt_ll)
print(f"Head: {opt_ll.head.value}, Tail: {opt_ll.tail.value}")
```

### Doubly Linked List

```py
"""
A DOUBLY LINKED LIST adds a `prev` pointer to each node, enabling
traversal in BOTH directions and O(1) deletion when you already have
a reference to the node (no need to find its predecessor first, unlike
singly linked lists).

    None ← [prev|data|next] ↔ [prev|data|next] ↔ [prev|data|next] → None
"""

class DoublyListNode:
    def __init__(self, value):
        self.value = value
        self.next = None
        self.prev = None
    
    def __repr__(self):
        return f"DoublyListNode({self.value})"


class DoublyLinkedList:
    """
    Complete doubly linked list with O(1) operations at both ends —
    this is EXACTLY the structure used to implement an LRU cache
    efficiently (covered in this chapter's mini project).
    """
    
    def __init__(self):
        self.head = None
        self.tail = None
        self._size = 0
    
    def __len__(self):
        return self._size
    
    def append(self, value) -> DoublyListNode:
        """Add to tail — O(1). Returns the new node for direct reference."""
        new_node = DoublyListNode(value)
        
        if self.head is None:
            self.head = new_node
            self.tail = new_node
        else:
            new_node.prev = self.tail
            self.tail.next = new_node
            self.tail = new_node
        
        self._size += 1
        return new_node
    
    def prepend(self, value) -> DoublyListNode:
        """Add to head — O(1)"""
        new_node = DoublyListNode(value)
        
        if self.head is None:
            self.head = new_node
            self.tail = new_node
        else:
            new_node.next = self.head
            self.head.prev = new_node
            self.head = new_node
        
        self._size += 1
        return new_node
    
    def remove_node(self, node: DoublyListNode) -> None:
        """
        Remove a SPECIFIC node given a direct reference — O(1)!
        This is the key advantage over singly linked lists, which
        need O(n) just to FIND the predecessor before deleting.
        """
        if node.prev is not None:
            node.prev.next = node.next
        else:
            self.head = node.next   # node was the head
        
        if node.next is not None:
            node.next.prev = node.prev
        else:
            self.tail = node.prev    # node was the tail
        
        node.prev = None
        node.next = None
        self._size -= 1
    
    def to_list_forward(self) -> list:
        result, current = [], self.head
        while current:
            result.append(current.value)
            current = current.next
        return result
    
    def to_list_backward(self) -> list:
        """Traverse from tail to head — demonstrates bidirectional capability"""
        result, current = [], self.tail
        while current:
            result.append(current.value)
            current = current.prev
        return result
    
    def __repr__(self):
        return " <-> ".join(str(v) for v in self.to_list_forward())


dll = DoublyLinkedList()
node_a = dll.append("A")
node_b = dll.append("B")
node_c = dll.append("C")
dll.append("D")

print(f"Forward:  {dll.to_list_forward()}")
print(f"Backward: {dll.to_list_backward()}")

dll.remove_node(node_b)   # O(1) removal — we have a DIRECT reference to node_b
print(f"After removing 'B': {dll.to_list_forward()}")
```

### Circular Linked List

"""
A CIRCULAR LINKED LIST has its tail node point BACK to the head
(instead of None), forming a loop. Useful for round-robin scheduling,
circular buffers, and repeating sequences.

    [A] → [B] → [C] → [D] → (back to A)
"""

class CircularLinkedList:
    """Circular singly linked list — the tail's `next` points to the head"""
    
    def __init__(self):
        self.head = None
        self._size = 0
    
    def __len__(self):
        return self._size
    
    def append(self, value) -> None:
        new_node = ListNode(value)
        
        if self.head is None:
            self.head = new_node
            new_node.next = self.head   # Points to itself
        else:
            current = self.head
            while current.next != self.head:
                current = current.next
            current.next = new_node
            new_node.next = self.head    # Close the loop
        
        self._size += 1
    
    def to_list(self, max_iterations: int = None) -> list:
        """
        Traverse the circle. max_iterations prevents infinite loops
        if you want to see the cycle repeat for demonstration.
        """
        if self.head is None:
            return []
        
        result = []
        current = self.head
        count = 0
        limit = max_iterations or self._size
        
        while count < limit:
            result.append(current.value)
            current = current.next
            count += 1
        
        return result
    
    def __repr__(self):
        items = self.to_list()
        return " -> ".join(str(v) for v in items) + " -> (back to start)"


cll = CircularLinkedList()
for item in ["Process A", "Process B", "Process C"]:
    cll.append(item)

print(cll)
print(f"\nSimulating round-robin scheduling (10 'time slices'):")
print(cll.to_list(max_iterations=10))
print("→ Notice the sequence repeats — exactly how round-robin CPU")
print("  scheduling or rotating buffer systems use this structure")

### Common Operations and Complexities — Full Comparison Table

"""
                          Singly LL    Doubly LL    Circular LL    Array
─────────────────────────────────────────────────────────────────────────
Access by index              O(n)         O(n)         O(n)          O(1)
Insert at head                O(1)         O(1)         O(1)          O(n)
Insert at tail                O(n)/O(1)†   O(1)         O(n)          O(1)*
Insert at known node           O(n)‡        O(1)         O(n)‡         O(n)
Delete at head                  O(1)         O(1)         O(n)§         O(n)
Delete at tail                   O(n)         O(1)         O(n)          O(1)*
Delete given node reference       O(n)‡        O(1)         O(n)‡         O(n)
Search by value                    O(n)         O(n)         O(n)          O(n)
Reverse traversal                    No           Yes          No (unless    Yes
                                                                two-pass)
Memory per element                    +1 pointer   +2 pointers  +1 pointer    none
                                       (next)       (next,prev)  (next)        (contiguous)

†  O(1) WITH a tail pointer maintained; O(n) without one
‡  O(n) to traverse and find the predecessor first, even with a node
   reference, UNLESS it's a doubly linked list (predecessor is directly
   accessible via .prev)
§  O(n) for circular list deletion at head, since you must find the
   TAIL (to update its `next` pointer) by traversing the full circle
* Amortized — occasional O(n) resize operations average out
"""

### Classic Interview Problem 1: Reverse a Linked List

```py
"""
PROBLEM: Reverse a singly linked list in place.

THE CORE TECHNIQUE: maintain three pointers as you walk through the
list — `prev` (what comes before, initially None), `current` (the node
you're processing), and a temporary `next_node` (to avoid losing the
rest of the list once you redirect current.next).

This is THE most asked linked list interview question — master it.
"""

def reverse_linked_list(head: ListNode) -> ListNode:
    """
    Iterative reversal — O(n) time, O(1) space.
    """
    prev = None
    current = head
    
    while current is not None:
        next_node = current.next   # Save before we overwrite it
        current.next = prev         # Reverse the pointer
        prev = current               # Advance prev
        current = next_node          # Advance current
    
    return prev   # prev is now the new head


def reverse_linked_list_recursive(head: ListNode) -> ListNode:
    """
    Recursive reversal — O(n) time, O(n) space (call stack).
    Elegant, but uses more memory than the iterative version — a
    common interview follow-up question is to ask for BOTH approaches
    and discuss the space tradeoff.
    """
    if head is None or head.next is None:
        return head    # Base case: empty list or single node
    
    new_head = reverse_linked_list_recursive(head.next)
    
    head.next.next = head
    head.next = None
    
    return new_head


def build_linked_list(values: list) -> ListNode:
    """Helper to quickly build a linked list from a Python list"""
    if not values:
        return None
    head = ListNode(values[0])
    current = head
    for v in values[1:]:
        current.next = ListNode(v)
        current = current.next
    return head


def linked_list_to_list(head: ListNode) -> list:
    """Helper to convert back for easy printing/testing"""
    result = []
    while head:
        result.append(head.value)
        head = head.next
    return result


# Test both implementations
original = build_linked_list([1, 2, 3, 4, 5])
print(f"Original: {linked_list_to_list(original)}")

reversed_iterative = reverse_linked_list(original)
print(f"Reversed (iterative): {linked_list_to_list(reversed_iterative)}")

original2 = build_linked_list([1, 2, 3, 4, 5])
reversed_recursive = reverse_linked_list_recursive(original2)
print(f"Reversed (recursive): {linked_list_to_list(reversed_recursive)}")


# ── Follow-up: Reverse only a SUBLIST between positions left and right ─────
def reverse_between(head: ListNode, left: int, right: int) -> ListNode:
    """
    Reverse nodes from position `left` to `right` (1-indexed), leaving
    the rest of the list untouched. A common, trickier follow-up.
    """
    if not head or left == right:
        return head
    
    dummy = ListNode(0)
    dummy.next = head
    prev = dummy
    
    for _ in range(left - 1):
        prev = prev.next
    
    current = prev.next
    for _ in range(right - left):
        next_node = current.next
        current.next = next_node.next
        next_node.next = prev.next
        prev.next = next_node
    
    return dummy.next

test_list = build_linked_list([1, 2, 3, 4, 5])
result = reverse_between(test_list, 2, 4)
print(f"\nReverse positions 2-4 of [1,2,3,4,5]: {linked_list_to_list(result)}")
```

### Classic Interview Problem 2: Detect a Cycle

```py
"""
PROBLEM: Given a linked list, determine if it contains a cycle (some
node's `next` eventually points back to an earlier node, creating an
infinite loop if you tried to traverse to the "end").

THE CLASSIC SOLUTION: Floyd's Cycle Detection Algorithm ("Tortoise
and Hare") — use two pointers moving at different speeds. If there's
a cycle, the faster pointer will eventually "lap" the slower one and
they'll meet. If there's no cycle, the faster pointer reaches None first.

WHY THIS WORKS (intuition): imagine two runners on a circular track,
one running twice as fast as the other. The faster runner will
eventually catch up to and pass the slower one — they MUST meet at
some point if the track is circular (has a cycle).
"""

def has_cycle(head: ListNode) -> bool:
    """
    Floyd's algorithm — O(n) time, O(1) space.
    This O(1) SPACE is the key advantage over the naive approach of
    storing visited nodes in a set (which would be O(n) space).
    """
    if head is None:
        return False
    
    slow = head
    fast = head
    
    while fast is not None and fast.next is not None:
        slow = slow.next          # Moves 1 step
        fast = fast.next.next     # Moves 2 steps
        
        if slow is fast:           # They met — cycle detected!
            return True
    
    return False   # fast reached None — no cycle


def has_cycle_naive(head: ListNode) -> bool:
    """
    Naive approach using a visited set — O(n) time, O(n) SPACE.
    Useful to know as a baseline, and as the answer to "can you do
    this with less memory?" which leads into Floyd's algorithm.
    """
    visited = set()
    current = head
    
    while current is not None:
        if id(current) in visited:
            return True
        visited.add(id(current))
        current = current.next
    
    return False


# Build a list WITH a cycle for testing (node 5 points back to node 2)
def build_list_with_cycle(values: list, cycle_start_index: int) -> ListNode:
    nodes = [ListNode(v) for v in values]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    
    if cycle_start_index is not None:
        nodes[-1].next = nodes[cycle_start_index]
    
    return nodes[0]

cyclic_list = build_list_with_cycle([1, 2, 3, 4, 5], cycle_start_index=1)
acyclic_list = build_list_with_cycle([1, 2, 3, 4, 5], cycle_start_index=None)

print(f"Cyclic list has cycle: {has_cycle(cyclic_list)}")
print(f"Acyclic list has cycle: {has_cycle(acyclic_list)}")


# ── Follow-up: find WHERE the cycle begins ────────────────────────────────
def find_cycle_start(head: ListNode) -> ListNode:
    """
    Find the exact node where the cycle begins.
    
    MATHEMATICAL PROOF SKETCH: let the distance from head to cycle
    start be 'a', and the cycle length be 'c'. When slow and fast meet,
    slow has traveled 'a + b' steps (b = distance into the cycle where
    they meet), and fast has traveled 2(a+b) steps, which also equals
    a + b + n*c for some integer n (fast has lapped the cycle n extra
    times). Solving: a + b = n*c → a = n*c - b = (n-1)*c + (c-b).
    This means: if you reset ONE pointer to head and advance BOTH
    pointers one step at a time, they will meet EXACTLY at the cycle's
    start — a beautiful and non-obvious result.
    """
    if head is None:
        return None
    
    slow = fast = head
    
    # Phase 1: detect if a cycle exists (same as has_cycle)
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            break
    else:
        return None   # No cycle found
    
    # Phase 2: find the start of the cycle
    slow = head
    while slow is not fast:
        slow = slow.next
        fast = fast.next
    
    return slow

cycle_start_node = find_cycle_start(cyclic_list)
print(f"\nCycle starts at node with value: {cycle_start_node.value}")
```

### Classic Interview Problem 3: Merge Two Sorted Linked Lists

```py
"""
PROBLEM: Given two sorted linked lists, merge them into a single
sorted linked list.

This is the linked-list analog of the "merge" step in merge sort
(covered fully in Chapter 34) — recognizing this connection helps you
see DSA topics as a connected web rather than isolated tricks.
"""

def merge_two_sorted_lists(l1: ListNode, l2: ListNode) -> ListNode:
    """
    Iterative merge using a dummy head node — a very common and
    useful pattern that avoids messy special-casing of "what if the
    result list is initially empty?"
    """
    dummy = ListNode(0)
    tail = dummy
    
    while l1 is not None and l2 is not None:
        if l1.value <= l2.value:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next
    
    # Attach whichever list still has remaining nodes
    tail.next = l1 if l1 is not None else l2
    
    return dummy.next   # Skip the dummy node itself


list1 = build_linked_list([1, 3, 5, 7])
list2 = build_linked_list([2, 4, 6, 8, 10])

merged = merge_two_sorted_lists(list1, list2)
print(f"Merged: {linked_list_to_list(merged)}")


# ── Follow-up: Merge K sorted lists (uses a heap — preview of Chapter 30) ──
import heapq

def merge_k_sorted_lists(lists: list) -> ListNode:
    """
    Merge K sorted lists efficiently using a min-heap.
    O(N log K) where N is total nodes, K is number of lists —
    much better than repeatedly merging pairs (O(N*K)).
    
    This EXACT pattern appears in distributed systems merging sorted
    shards of data, and in database query engines merging sorted
    indexes — not just an interview puzzle.
    """
    dummy = ListNode(0)
    tail = dummy
    heap = []
    
    # Initialize heap with the head of each list
    # (use id(node) as tiebreaker since ListNode isn't directly comparable)
    for i, lst in enumerate(lists):
        if lst is not None:
            heapq.heappush(heap, (lst.value, i, lst))
    
    while heap:
        value, list_idx, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        
        if node.next is not None:
            heapq.heappush(heap, (node.next.value, list_idx, node.next))
    
    return dummy.next

lists_to_merge = [
    build_linked_list([1, 4, 7]),
    build_linked_list([2, 5, 8]),
    build_linked_list([3, 6, 9, 10])
]
merged_k = merge_k_sorted_lists(lists_to_merge)
print(f"Merged K lists: {linked_list_to_list(merged_k)}")
```

### Additional Essential Patterns

### Finding the Middle Node (Fast/Slow Pointers Again)

```py
def find_middle_node(head: ListNode) -> ListNode:
    """
    The SAME fast/slow pointer technique from cycle detection solves
    this completely different-looking problem — when fast reaches the
    end, slow is exactly at the middle. O(n) time, O(1) space, single pass.
    """
    slow = fast = head
    
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    
    return slow

middle_test = build_linked_list([1, 2, 3, 4, 5, 6, 7])
middle = find_middle_node(middle_test)
print(f"Middle of [1..7]: {middle.value}")   # 4

middle_test_even = build_linked_list([1, 2, 3, 4, 5, 6])
middle_even = find_middle_node(middle_test_even)
print(f"Middle of [1..6]: {middle_even.value}")   # 4 (second middle, by convention)
```

### Removing the Nth Node From the End

```py
def remove_nth_from_end(head: ListNode, n: int) -> ListNode:
    """
    A classic application of maintaining a FIXED GAP between two
    pointers — O(n) time, O(1) space, SINGLE PASS (no need to first
    count the list length, then make a second pass).
    """
    dummy = ListNode(0)
    dummy.next = head
    slow = fast = dummy
    
    # Advance fast n+1 steps ahead, creating the gap
    for _ in range(n + 1):
        fast = fast.next
    
    # Move both until fast reaches the end — slow now sits right
    # before the node to remove
    while fast is not None:
        slow = slow.next
        fast = fast.next
    
    slow.next = slow.next.next
    return dummy.next

remove_test = build_linked_list([1, 2, 3, 4, 5])
result = remove_nth_from_end(remove_test, 2)
print(f"Remove 2nd from end of [1,2,3,4,5]: {linked_list_to_list(result)}")
```

### Detecting a Palindrome Linked List

```py
def is_palindrome_linked_list(head: ListNode) -> bool:
    """
    Combines THREE techniques covered in this chapter: find the
    middle (fast/slow pointers), reverse the second half, then
    compare both halves. O(n) time, O(1) extra space (beyond the
    pointers themselves) — elegant because it avoids the naive O(n)
    space approach of copying values into an array first.
    """
    if head is None or head.next is None:
        return True
    
    # Step 1: find the middle
    slow = fast = head
    while fast.next is not None and fast.next.next is not None:
        slow = slow.next
        fast = fast.next.next
    
    # Step 2: reverse the second half
    second_half_start = reverse_linked_list(slow.next)
    
    # Step 3: compare first half against reversed second half
    first_ptr = head
    second_ptr = second_half_start
    is_palindrome = True
    
    while second_ptr is not None:
        if first_ptr.value != second_ptr.value:
            is_palindrome = False
            break
        first_ptr = first_ptr.next
        second_ptr = second_ptr.next
    
    return is_palindrome

palindrome_test = build_linked_list([1, 2, 3, 2, 1])
not_palindrome_test = build_linked_list([1, 2, 3, 4, 5])

print(f"[1,2,3,2,1] is palindrome: {is_palindrome_linked_list(palindrome_test)}")
print(f"[1,2,3,4,5] is palindrome: {is_palindrome_linked_list(not_palindrome_test)}")
```

### Common Mistakes

### Losing the Reference to the Rest of the List

"""
WRONG (classic bug when reversing):
    current.next = prev   # Overwrites current.next BEFORE saving it!
    prev = current
    current = current.next   # This is now WRONG — current.next was
                              # already overwritten above

CORRECT order (as shown in reverse_linked_list):
    next_node = current.next   # SAVE first
    current.next = prev         # THEN overwrite
    prev = current
    current = next_node          # Use the SAVED reference
"""

### Forgetting Edge Cases: Empty List and Single Node

"""
ALWAYS test your linked list functions against:
1. Empty list (head = None)
2. Single-node list
3. Two-node list
4. The "normal" multi-node case

Many interview solutions that look correct fail on these edge cases —
e.g., find_middle_node and is_palindrome_linked_list both need to
handle head=None or head.next=None gracefully (shown in this chapter's
implementations) or they will crash with an AttributeError on None.
"""

### Off-by-One Errors in Pointer Gaps

"""
In remove_nth_from_end, advancing `fast` by exactly `n+1` steps
(not n) before starting the synchronized walk is ESSENTIAL — this is
exactly the kind of off-by-one mistake that's easy to make under
interview pressure. Always trace through a small example by hand
(e.g., n=2 on a 5-node list) to verify your gap size is correct
before trusting the general logic.
"""

### Using == Instead of is for Node Identity

"""
When checking "have these two pointers reached the SAME node"
(as in cycle detection), use `is` (identity comparison), not `==`
(value comparison) — you want to know if they reference the EXACT
SAME object in memory, not merely whether their .value attributes
happen to be equal (two DIFFERENT nodes could coincidentally hold
the same value).

    if slow is fast:    # CORRECT — same node in memory
    if slow == fast:     # WRONG (unless you've defined __eq__ to compare
                          # identity, which would be unusual) — and even
                          # then, 'is' is the clearer, idiomatic choice
"""

### Interview Questions

### Beginner Level

What is the main advantage of a linked list over an array, and what is the main disadvantage?

The main advantage is O(1) insertion and deletion at the head (and at any position if you already have a direct node reference, for doubly linked lists), since no shifting of subsequent elements is required — unlike an array, where inserting at the front requires shifting every other element, taking O(n). The main disadvantage is the loss of O(1) random access by index — finding the k-th element requires traversing from the head, taking O(n), whereas arrays support direct indexed access in O(1) due to contiguous memory addressing.

What is the difference between a singly linked list and a doubly linked list?

A singly linked list node holds a value and a single pointer to the next node, allowing traversal in only one direction (forward). A doubly linked list node additionally holds a pointer to the previous node, enabling traversal in both directions and allowing O(1) deletion of a given node (since you can directly access its predecessor via .prev, without needing to traverse from the head to find it, as a singly linked list would require).

Why can't you use simple indexing (like list[5]) on a linked list the way you can on a Python list?

A Python list (array-backed) stores elements in contiguous memory, so the address of the k-th element can be computed directly with simple arithmetic (base_address + k * element_size), giving O(1) access. A linked list's nodes are scattered throughout memory, connected only by pointers — there's no way to compute the k-th node's location directly; you must start at the head and follow .next pointers one at a time, which inherently takes O(n) time in the worst case.

### Intermediate Level

Explain Floyd's Cycle Detection Algorithm and why it uses O(1) space, in contrast to the naive approach.

Floyd's algorithm uses two pointers — a "slow" pointer advancing one node per step and a "fast" pointer advancing two nodes per step. If the list contains a cycle, the fast pointer will eventually "lap" the slow pointer within the cycle and they will end up pointing to the exact same node, which can be detected with a simple identity check (slow is fast) inside the traversal loop. This requires only two extra pointer variables regardless of the list's size, giving O(1) space complexity. The naive alternative — storing every visited node's identity in a set and checking for repeats — requires O(n) space in the worst case, since it must remember every node visited so far.

How would you find the middle node of a linked list in a single pass, without first counting the total number of nodes?

Use the fast/slow pointer technique: initialize two pointers at the head, advance the slow pointer one node per step and the fast pointer two nodes per step. Because the fast pointer moves twice as quickly, by the time it reaches the end of the list (or the last node, depending on even/odd length), the slow pointer will have covered exactly half the distance, landing precisely on the middle node. This solves the problem in a single O(n) pass with O(1) extra space, compared to the naive two-pass approach of first counting the length, then traversing again to the n/2-th node.

Why is a dummy head node a useful pattern when implementing operations like merging two sorted linked lists or removing a node?

A dummy (sentinel) head node is a placeholder node created before the actual list begins, whose .next ultimately points to the real head. Its main benefit is eliminating special-case handling for operations affecting the very first node of the list — without it, code must constantly check "is this the head? if so, update self.head differently than if it's any other node," cluttering the logic with conditionals. With a dummy node, every real node (including what will become the new head) has a uniform predecessor, so the exact same pointer-manipulation logic applies whether you're removing/inserting at the front, middle, or end — you simply return dummy.next at the end to get the real head, skipping the placeholder.

### Advanced Level

Prove mathematically why, after detecting a cycle with Floyd's algorithm, resetting one pointer to the head and advancing both pointers one step at a time causes them to meet exactly at the cycle's starting node.

Let a be the distance from the head to the start of the cycle, b be the distance from the cycle's start to the meeting point (where slow and fast first collide), and c be the total length of the cycle. When slow and fast meet, the slow pointer has traveled a + b total steps. The fast pointer, moving twice as fast, has traveled 2(a+b) steps in the same time. Since the fast pointer is moving within the cycle and may have lapped it multiple times, its total distance also equals a + b + n·c for some non-negative integer n (the extra full cycle loops it completed beyond reaching the meeting point once). Setting these equal: 2(a+b) = a + b + nc, which simplifies to a + b = nc, or equivalently a = nc - b = (n-1)c + (c - b). This says: starting from the meeting point, traveling a further distance of c - b reaches the cycle's start (since c - b is exactly the remaining distance around the cycle back to its start from the meeting point); and a equals some whole number of additional full cycle loops ((n-1)c) plus that same c - b distance. Therefore, a pointer starting at the head and moving a steps lands exactly at the cycle's start, and a pointer starting at the meeting point and moving a steps (which, due to the cycle, is equivalent to moving (n-1)c + (c-b) steps, landing back at the same point reached by c - b steps from the meeting point) also lands exactly at the cycle's start. Since both pointers move at the same speed (one step at a time) starting from these two positions, they arrive at the cycle's start SIMULTANEOUSLY, proving the algorithm's correctness.

Design a system using a doubly linked list combined with a hash map to implement an LRU (Least Recently Used) cache with O(1) get and put operations. Explain why each data structure is necessary.

An LRU cache needs to support three operations, all in O(1): retrieving a value by key, inserting a new key-value pair, and — when capacity is exceeded — evicting the LEAST recently used entry. A hash map alone gives O(1) key lookup but has no inherent way to track "recency of use" or efficiently remove the least-recently-used entry from an unordered structure. A doubly linked list alone gives O(1) insertion/removal at both ends (ideal for moving an entry to the "most recently used" end and evicting from the "least recently used" end) and O(1) removal of an ARBITRARY node GIVEN A DIRECT REFERENCE to it (the key doubly linked list advantage covered in this chapter) — but has no way to find a specific node by key without an O(n) search. Combining both structures solves the complete problem: the hash map maps each key directly to its corresponding doubly linked list NODE (giving O(1) lookup), and the doubly linked list maintains the recency ordering (head = most recently used, tail = least recently used, or vice versa by convention). On get(key): look up the node via the hash map in O(1), then move it to the "most recently used" end of the list in O(1) (since we have a direct node reference, no traversal needed, exactly the doubly linked list's key advantage). On put(key, value): if at capacity, remove the tail node (least recently used) in O(1) and also delete its entry from the hash map in O(1); insert the new node at the "most recently used" end in O(1) and add it to the hash map in O(1). This exact combination is precisely how production LRU caches — including the KV-cache eviction policies used in some LLM inference serving systems — are implemented.

### Practical Exercises

Exercise 1: Implement a function remove_duplicates(head) that removes duplicate values from an UNSORTED singly linked list, preserving the first occurrence of each value, in O(n) time using a hash set (then implement a follow-up O(1)-extra-space version that only works correctly if the list IS sorted).

Exercise 2: Implement add_two_numbers(l1, l2) where each linked list represents a non-negative integer with digits stored in REVERSE order (e.g., [2,4,3] represents 342), returning the sum as a new linked list in the same reversed-digit format.

Exercise 3: Implement intersection_node(headA, headB) that finds the node where two singly linked lists intersect (if they share a common tail), without using extra space proportional to the list lengths (hint: consider the two-pointer technique with a length-difference adjustment, or another clever O(1)-space approach).

Exercise 4: Implement a flatten_multilevel_list function for a linked list where each node may have an additional child pointer to a separate sub-list, flattening the entire structure into a single-level doubly linked list in depth-first order.

Exercise 5: Implement rotate_right(head, k) that rotates a linked list to the right by k places (e.g., [1,2,3,4,5] rotated by 2 becomes [4,5,1,2,3]), in O(n) time and O(1) extra space, handling the case where k is larger than the list length.

### Mini Project: LRU Cache for LLM Inference Optimization

```py
# lru_cache_for_llm.py
# A complete, production-quality LRU cache built from a doubly linked
# list + hash map, motivated by a REAL ML infrastructure use case:
# caching repeated LLM prompt completions to avoid redundant API costs

from typing import Any, Optional, Dict
import time


class LRUCacheNode:
    """A node in the LRU cache's internal doubly linked list"""
    
    def __init__(self, key: Any = None, value: Any = None):
        self.key = key
        self.value = value
        self.prev: Optional["LRUCacheNode"] = None
        self.next: Optional["LRUCacheNode"] = None
        self.access_count = 0
        self.created_at = time.time()


class LRUCache:
    """
    A complete LRU (Least Recently Used) cache implementation,
    achieving O(1) for both get() and put() by combining:
    
    1. A hash map: key → doubly linked list node (O(1) lookup)
    2. A doubly linked list: maintains recency order
       (head = most recently used, tail = least recently used)
    
    REAL-WORLD MOTIVATION: caching LLM API responses for repeated/
    identical prompts is one of the highest-leverage cost optimizations
    in production GenAI systems (covered conceptually in Part 11). An
    LRU eviction policy ensures the cache doesn't grow unbounded while
    keeping the most useful (recently/frequently accessed) entries.
    """
    
    def __init__(self, capacity: int):
        if capacity <= 0:
            raise ValueError("Capacity must be positive")
        
        self.capacity = capacity
        self.cache: Dict[Any, LRUCacheNode] = {}
        
        # Sentinel (dummy) head and tail nodes — eliminates edge-case
        # handling for "list is empty" or "removing the actual head/tail"
        self.head = LRUCacheNode()    # head.next = most recently used
        self.tail = LRUCacheNode()    # tail.prev = least recently used
        self.head.next = self.tail
        self.tail.prev = self.head
        
        # Metrics for monitoring cache effectiveness — essential in
        # production to justify and tune cache size
        self.hits = 0
        self.misses = 0
        self.evictions = 0
    
    def _remove_node(self, node: LRUCacheNode) -> None:
        """Detach a node from the linked list — O(1), the key doubly
        linked list advantage covered in this chapter"""
        node.prev.next = node.next
        node.next.prev = node.prev
    
    def _add_to_front(self, node: LRUCacheNode) -> None:
        """Insert a node right after the sentinel head (most recently used position) — O(1)"""
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node
    
    def _move_to_front(self, node: LRUCacheNode) -> None:
        """Mark a node as most-recently-used by moving it to the front — O(1)"""
        self._remove_node(node)
        self._add_to_front(node)
    
    def get(self, key: Any) -> Optional[Any]:
        """
        Retrieve a value by key — O(1).
        Accessing a key marks it as recently used.
        """
        if key not in self.cache:
            self.misses += 1
            return None
        
        node = self.cache[key]
        node.access_count += 1
        self._move_to_front(node)   # Mark as most recently used
        self.hits += 1
        return node.value
    
    def put(self, key: Any, value: Any) -> None:
        """
        Insert or update a key-value pair — O(1).
        Evicts the least recently used entry if capacity is exceeded.
        """
        if key in self.cache:
            # Update existing entry's value and recency
            node = self.cache[key]
            node.value = value
            self._move_to_front(node)
            return
        
        if len(self.cache) >= self.capacity:
            self._evict_lru()
        
        new_node = LRUCacheNode(key, value)
        self.cache[key] = new_node
        self._add_to_front(new_node)
    
    def _evict_lru(self) -> None:
        """Remove the least recently used entry — O(1)"""
        lru_node = self.tail.prev
        if lru_node is self.head:
            return   # Cache is empty
        
        self._remove_node(lru_node)
        del self.cache[lru_node.key]
        self.evictions += 1
    
    def __len__(self) -> int:
        return len(self.cache)
    
    def __contains__(self, key: Any) -> bool:
        return key in self.cache
    
    def get_recency_order(self) -> list:
        """Debug helper: return keys from most to least recently used"""
        result = []
        current = self.head.next
        while current is not self.tail:
            result.append(current.key)
            current = current.next
        return result
    
    def stats(self) -> dict:
        total_requests = self.hits + self.misses
        hit_rate = self.hits / total_requests if total_requests > 0 else 0
        return {
            "size": len(self.cache),
            "capacity": self.capacity,
            "hits": self.hits,
            "misses": self.misses,
            "hit_rate": round(hit_rate, 4),
            "evictions": self.evictions
        }


class LLMResponseCache:
    """
    A practical wrapper applying the LRU cache to the real use case
    of caching LLM API responses by prompt hash — avoiding redundant
    (and costly) API calls for repeated or duplicate prompts.
    """
    
    def __init__(self, capacity: int = 1000):
        self._cache = LRUCache(capacity)
        self._api_call_count = 0
    
    def _hash_prompt(self, prompt: str, model: str, temperature: float) -> str:
        """Create a deterministic cache key from the full request signature"""
        import hashlib
        key_string = f"{model}|{temperature}|{prompt}"
        return hashlib.sha256(key_string.encode()).hexdigest()
    
    def _call_llm_api(self, prompt: str, model: str) -> str:
        """Simulates an actual (costly, slow) LLM API call"""
        self._api_call_count += 1
        time.sleep(0.01)   # Simulate network latency
        return f"[{model} response to: '{prompt[:40]}...']"
    
    def get_completion(self, prompt: str, model: str = "gpt-4o-mini",
                       temperature: float = 0.0) -> str:
        """
        Get an LLM completion, using the cache to avoid redundant
        API calls for identical (prompt, model, temperature) requests.
        Note: caching only makes sense for temperature=0 (deterministic)
        or near-zero — caching non-deterministic, high-temperature
        generations would return STALE/incorrect "randomness" on repeat
        calls, an important practical caveat for real systems.
        """
        cache_key = self._hash_prompt(prompt, model, temperature)
        
        cached_response = self._cache.get(cache_key)
        if cached_response is not None:
            return cached_response
        
        response = self._call_llm_api(prompt, model)
        self._cache.put(cache_key, response)
        return response
    
    def report(self) -> None:
        stats = self._cache.stats()
        print(f"\n{'='*55}")
        print("  LLM RESPONSE CACHE REPORT")
        print(f"{'='*55}")
        print(f"  Actual API calls made:     {self._api_call_count}")
        print(f"  Cache hits:                {stats['hits']}")
        print(f"  Cache misses:              {stats['misses']}")
        print(f"  Hit rate:                  {stats['hit_rate']:.1%}")
        print(f"  Current cache size:        {stats['size']}/{stats['capacity']}")
        print(f"  Evictions:                 {stats['evictions']}")
        print(f"  API calls SAVED by cache:  {stats['hits']}")
        print(f"{'='*55}")


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    print("=" * 55)
    print("  PART 1: CORE LRU CACHE MECHANICS")
    print("=" * 55)
    
    cache = LRUCache(capacity=3)
    
    cache.put("a", 1)
    cache.put("b", 2)
    cache.put("c", 3)
    print(f"After inserting a,b,c: {cache.get_recency_order()}")
    
    cache.get("a")   # Access 'a' — moves it to most-recently-used
    print(f"After accessing 'a': {cache.get_recency_order()}")
    
    cache.put("d", 4)   # Cache is full (capacity=3) — evicts LRU ('b')
    print(f"After inserting 'd' (triggers eviction): {cache.get_recency_order()}")
    print(f"Is 'b' still in cache? {'b' in cache}")
    print(f"\nCache stats: {cache.stats()}")
    
    print("\n" + "=" * 55)
    print("  PART 2: REALISTIC LLM RESPONSE CACHING SCENARIO")
    print("=" * 55)
    
    llm_cache = LLMResponseCache(capacity=50)
    
    # Simulate realistic traffic: a mix of unique and REPEATED prompts
    # (very common in production — e.g., FAQ-style queries, repeated
    # test/eval runs, or popular user queries in a chatbot)
    sample_prompts = [
        "What is machine learning?",
        "Explain neural networks",
        "What is machine learning?",          # Repeat
        "How does backpropagation work?",
        "Explain neural networks",              # Repeat
        "What is machine learning?",            # Repeat again
        "What is a transformer model?",
        "How does backpropagation work?",        # Repeat
        "Explain neural networks",                # Repeat
    ]
    
    print(f"\nProcessing {len(sample_prompts)} requests "
          f"({len(set(sample_prompts))} unique prompts)...\n")
    
    start_time = time.perf_counter()
    for prompt in sample_prompts:
        response = llm_cache.get_completion(prompt, model="gpt-4o-mini")
    elapsed = time.perf_counter() - start_time
    
    llm_cache.report()
    print(f"\n  Total wall-clock time: {elapsed:.3f}s")
    print(f"  (Each simulated API call takes ~10ms; cache hits are near-instant)")
    print(f"\n→ In production, every cache hit represents an avoided API")
    print(f"  call — directly translating to real cost savings and lower")
    print(f"  latency, especially valuable for high-traffic, repeated-query")
    print(f"  patterns common in customer-facing GenAI applications")
```

### Chapter Summary

- Linked lists trade O(1) random access (an array strength) for O(1) head insertion/deletion (a linked list strength) — choose based on which operations dominate your use case

- Singly linked lists traverse forward only; doubly linked lists add backward traversal and O(1) deletion given a direct node reference

- A tail pointer turns append() from O(n) to O(1) — a simple, standard optimization

- The fast/slow ("tortoise and hare") two-pointer technique solves cycle detection, middle-finding, and palindrome-checking, all in O(n) time and O(1) space

- Reversing a linked list requires carefully saving the next pointer BEFORE overwriting it — the single most common bug in this entire topic

- Dummy/sentinel head nodes eliminate special-case handling for operations affecting the list's head, simplifying merge, insert, and delete logic uniformly

- Merging K sorted lists efficiently uses a min-heap, achieving O(N log K) — a preview of Chapter 30's heap structure

- The combination of a hash map (O(1) key lookup) and a doubly linked list (O(1) recency-order updates and removal) is exactly how production LRU caches are built — directly applicable to caching LLM API responses and KV-cache eviction in inference serving systems

- Always test linked list code against empty lists, single-node lists, and two-node lists — these edge cases are where most bugs hide

### Cheat Sheet

# Node definition
class ListNode:
    def __init__(self, value):
        self.value = value
        self.next = None

# Reverse a linked list
def reverse(head):
    prev = None
    while head:
        next_node = head.next   # SAVE before overwriting
        head.next = prev
        prev = head
        head = next_node
    return prev

# Detect cycle (Floyd's algorithm)
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False

# Find middle node
def find_middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow

# Merge two sorted lists (dummy head pattern)
def merge(l1, l2):
    dummy = ListNode(0)
    tail = dummy
    while l1 and l2:
        if l1.value <= l2.value:
            tail.next, l1 = l1, l1.next
        else:
            tail.next, l2 = l2, l2.next
        tail = tail.next
    tail.next = l1 or l2
    return dummy.next

# Doubly linked list O(1) node removal (given direct reference)
def remove_node(node):
    node.prev.next = node.next
    node.next.prev = node.prev

### Revision Notes

- Array: O(1) access, O(n) insert/delete at front. Linked list: O(n) access, O(1) insert/delete at front

- Doubly linked list: O(1) deletion given a node reference (singly linked list needs O(n) to find the predecessor)

- Maintain a tail pointer to make append() O(1) instead of O(n)

- Fast/slow pointers: cycle detection, middle-finding, palindrome check — all O(n) time, O(1) space

- Reverse: save next BEFORE overwriting current.next — the #1 bug source

- Dummy head node pattern: simplifies merge/insert/delete by removing head-specific special cases

- Cycle start proof: reset one pointer to head after detection, advance both by 1 — they meet at the cycle start

- LRU cache = hash map (O(1) lookup) + doubly linked list (O(1) recency updates/removal)

- Always test: empty list, single node, two nodes — edge cases hide most bugs

- is for node identity comparison, never == (which compares values, not object identity)

### Further Reading

- "Cracking the Coding Interview" by Gayle Laakmann McDowell — Linked Lists chapter

- NeetCode — Linked List problem set (free, video explanations): https://neetcode.io/

- VisuAlgo — Linked List visualizations: https://visualgo.net/en/list

- LeetCode Linked List tag: https://leetcode.com/tag/linked-list/

- Python functools.lru_cache source — see how Python's own standard library implements LRU caching internally

### Assignment

Build a Complete Multi-Level Caching System for an ML Feature Store:

- Implement a generic LRUCache class (extending this chapter's implementation) that also supports a Time-To-Live (TTL) per entry — entries older than their TTL should be treated as cache misses even if still present, requiring you to store and check a timestamp per node

- Implement an LFUCache (Least Frequently Used, rather than least RECENTLY used) using a combination of hash maps and doubly linked lists, where eviction removes the entry with the lowest access count (with ties broken by recency)

- Build a TieredFeatureCache class that wraps TWO cache levels: a small, fast LRU cache (L1) and a larger LRU cache (L2) — on a miss in L1, check L2; on a hit in L2, promote the entry to L1; on a miss in both, compute the feature value (simulate with a slow function) and insert into both levels

- Write a benchmark comparing hit rates of LRU vs LFU eviction policies on a simulated realistic access pattern (e.g., a Zipfian distribution where a small number of "popular" feature keys are accessed far more often than the rest)

- Document, with concrete numbers from your benchmark, which eviction policy performs better for the simulated access pattern and explain WHY in terms of the underlying data structure operations each policy relies on

CHECKPOINT: Current Position: Part 5 → Chapter 29 Complete Next: Part 5 → Chapter 30: Stacks and Queues

Type "Continue" to proceed to Chapter 30, or specify another chapter/part to jump to.

