---
lesson_id: DATA-STRUCTURES-CH04-L03
title: "List Algorithms: Reversal, Middle and Cycles"
chapter_id: DATA-STRUCTURES-CH04
course_id: DATA-STRUCTURES
status: completed
difficulty: intermediate
estimated_minutes: 65
order: 3
---

# List Algorithms: Reversal, Middle and Cycles

## Why pointer algorithms matter

A linked list is a useful place to practise algorithms in which every step changes what can be reached next. Three classic tasks are reversing links, finding the middle without counting first, and detecting a cycle.

## Learning objectives

- Reverse a singly linked list iteratively.
- Find its middle with slow and fast references.
- Detect a cycle with Floyd's algorithm.
- Find the cycle entry after a meeting.
- Explain time and auxiliary-space costs.

## Reverse a chain

For 10 → 20 → 30 → null, the desired result is 30 → 20 → 10 → null. Maintain three references:

- previous: the already reversed part;
- current: the node being processed;
- following: the unprocessed remainder.

![Reversal tracks previous, current and following before redirecting each next link.](./05-reversal-three-pointers.svg)

~~~python
def reverse(head):
    previous = None
    current = head
    while current is not None:
        following = current.next
        current.next = previous
        previous = current
        current = following
    return previous
~~~

Save following before changing current.next. Otherwise the unprocessed nodes can become unreachable. At the end, previous is the new head. The algorithm is O(n) time and O(1) extra space.

## Find the middle with two speeds

A **slow pointer** advances one link per loop; a **fast pointer** advances two. When fast cannot advance two more links, slow is at the middle.

~~~python
def middle_node(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    return slow
~~~

![Slow advances one link while fast advances two; slow reaches the middle as fast reaches the end.](./06-slow-fast-middle.svg)

For an even number of nodes this convention returns the second middle. State the convention in an API because “the middle” is ambiguous for even lengths. Time O(n), extra space O(1).

## Detect a cycle

A **cycle** exists if following next eventually revisits a node rather than reaching null. Floyd's tortoise-and-hare algorithm uses slow and fast references. If no cycle exists, fast reaches null. If a cycle exists, fast gains on slow until they meet.

~~~python
def has_cycle(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
~~~

Compare object identity, not stored values: two different nodes may contain equal values.

![Fast and slow references move through a chain; in a cycle, the faster reference eventually catches the slower one.](./07-floyd-cycle-detection.svg)

Time O(n), extra space O(1). A set of visited node identities is simpler for some learners but needs O(n) extra memory.

## Find the cycle entry

After a meeting proves that a cycle exists, reset one reference to head. Move both references one step at a time. They meet at the first node of the cycle.

~~~python
def cycle_entry(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            seeker = head
            while seeker is not slow:
                seeker = seeker.next
                slow = slow.next
            return seeker
    return None
~~~

Do not run the second phase unless the first phase found a meeting.

## Runnable tests

~~~python
class Node:
    def __init__(self, value):
        self.value, self.next = value, None

def build(values):
    head = tail = None
    for value in values:
        node = Node(value)
        if head is None: head = tail = node
        else: tail.next = node; tail = node
    return head

def values_of(head):
    out = []
    while head is not None:
        out.append(head.value); head = head.next
    return out

head = build([10, 20, 30, 40, 50])
assert middle_node(head).value == 30
assert values_of(reverse(head)) == [50, 40, 30, 20, 10]
assert middle_node(build([1, 2, 3, 4])).value == 3
head = build([7, 8, 9, 10])
tail = head.next.next.next
tail.next = head.next
assert has_cycle(head)
assert cycle_entry(head) is head.next
assert not has_cycle(build([]))
assert not has_cycle(build([1]))
print("Pointer algorithm checks passed.")
~~~

## Edge cases and exercises

| Input | Middle convention | Cycle? |
|---|---|---|
| Empty | null | No |
| One node | That node | No, unless self-linked |
| Two nodes | Second node | No |
| Odd count | Exact centre | No |
| Even count | Second centre | No |
| Tail points to earlier node | Guard ordinary traversal | Yes |

Exercises:
1. Trace previous/current/following for A → B → C.
2. How many slow advances occur for seven nodes?
3. Create a tail-to-second-node cycle and find its entry.
4. Explain why values cannot identify node equality.
5. Compare Floyd's algorithm with a visited set.

**Answer guidance:** Reversal grows the reversed prefix one node at a time. For seven nodes slow advances three times. Floyd uses O(1) extra space; a set uses O(n).

## Extended trace: three pointer algorithms

Consider reversing A → B → C. At the beginning, previous is empty and current is A. Save A.next (B) as following, point A.next backward to previous, then move previous to A and current to B. Repeat for B and C. At the end, previous points to C, which is the new head. The original head A is now the tail and its next reference is empty. Saving following before changing current.next is the key safety step.

For the middle-node algorithm, slow advances one step and fast advances two. When fast reaches the end, slow has moved about half as far. With an even number of nodes, the exact returned middle depends on whether the loop condition checks fast.next or fast.next.next. Both conventions can be valid, but the method's contract must state which middle is returned. Test odd and even lengths so the behaviour is deliberate.

Floyd's cycle detector uses the same speed difference. If a cycle exists, fast gains one node of distance on slow during each iteration. Once both are inside the cycle, their relative position changes by one around a finite loop, so they must eventually meet. After the meeting, move one reference back to the head and advance both one step at a time; they meet at the cycle entry. This provides a way to locate the first node of the loop without storing a visited set.

These algorithms assume the list may be mutated only when the caller has exclusive control over the links. Concurrent mutation can invalidate the reasoning because a reference may change between reads. For ordinary single-threaded exercises, the important requirement is to guard every fast-pointer dereference and handle empty and one-node lists.

## Additional practice: choose the right edge cases

- Reverse an empty list, a one-node list and a two-node list.
- Find the middle of lists with 5 and 6 nodes and state the convention.
- Detect a cycle that begins at the head and another that begins in the middle.
- Confirm that a list with no cycle terminates and returns a negative result.

After each operation, verify reachability and node count. Correct pointer code should work on boundary cases without a special patch for each example.

## Common mistakes

- Changing current.next before saving following.
- Returning the old head after reversal.
- Reading fast.next.next without checking fast.next.
- Comparing values instead of identity.
- Forgetting the even-length middle convention.
- Traversing a cyclic list without a stopping rule.

## Summary and terminology

Reversal uses three references and takes O(n) time with O(1) extra space. Slow/fast references find the middle in one pass. Floyd's algorithm detects a cycle and locates its entry without storing visited nodes.

| Term | Meaning |
|---|---|
| In-place | Modify the existing structure |
| Slow/fast pointers | References advancing at different speeds |
| Cycle | A chain that revisits a node |
| Cycle entry | First node in the loop |
| Floyd's algorithm | Cycle detection using two speeds |
| Identity | Whether references point to the same object |
| Auxiliary space | Extra memory beyond the input |

## Knowledge check

1. Why does reversal need three references?
2. What does previous reference after the loop ends?
3. Which middle is returned for even length?
4. Why compare nodes by identity?
5. State Floyd detection's time and extra-space costs.

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Cycle detection overview: https://en.wikipedia.org/wiki/Cycle_detection
