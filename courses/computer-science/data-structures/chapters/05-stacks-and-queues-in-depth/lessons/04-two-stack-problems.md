---
lesson_id: DATA-STRUCTURES-CH05-L04
title: "Two-Stack Problems"
chapter_id: DATA-STRUCTURES-CH05
course_id: DATA-STRUCTURES
status: completed
difficulty: intermediate
estimated_minutes: 65
order: 4
---

# Two-Stack Problems

## One structure can simulate another

Stacks and queues remove items in opposite orders: a stack is LIFO; a queue is FIFO. Two stacks can implement a queue by reversing order twice.

## Learning objectives

- Implement a FIFO queue using two stacks.
- Explain why transfer happens only when outgoing is empty.
- Analyse amortised cost.
- Implement a min-stack with an auxiliary stack.
- Define invariants and test operation sequences.

## Queue using two stacks

The incoming stack receives new items. The outgoing stack supplies the next item to dequeue. If outgoing is empty, transfer every item from incoming to outgoing. If both are empty, the queue is empty.

![Two stacks reverse item order during transfer; the oldest item becomes the outgoing top.](./08-queue-using-two-stacks.svg)

~~~python
class QueueWithTwoStacks:
    def __init__(self):
        self.incoming = []
        self.outgoing = []

    def enqueue(self, value):
        self.incoming.append(value)

    def _prepare_outgoing(self):
        if not self.outgoing:
            while self.incoming:
                self.outgoing.append(self.incoming.pop())

    def dequeue(self):
        self._prepare_outgoing()
        if not self.outgoing:
            raise IndexError("dequeue from empty queue")
        return self.outgoing.pop()

    def peek(self):
        self._prepare_outgoing()
        if not self.outgoing:
            raise IndexError("front of empty queue")
        return self.outgoing[-1]

    def is_empty(self):
        return not self.incoming and not self.outgoing

q = QueueWithTwoStacks()
q.enqueue(10); q.enqueue(20); q.enqueue(30)
assert q.dequeue() == 10
q.enqueue(40)
assert q.dequeue() == 20
assert q.peek() == 30
assert [q.dequeue(), q.dequeue()] == [30, 40]
assert q.is_empty()
print("Two-stack queue checks passed.")
~~~

Incoming holds newest items on top. Transfer reverses their order, making the oldest item the outgoing top. Do not transfer while outgoing still contains older items, or FIFO order can break.

## Amortised analysis

One dequeue may trigger a transfer of n items and cost O(n). But each item enters incoming once, transfers to outgoing at most once and leaves outgoing once. Across m operations, total work is O(m), so enqueue/dequeue are amortised O(1). This does not mean every individual dequeue is worst-case O(1).

| Operation | Worst-case individual | Amortised |
|---|---:|---:|
| enqueue | O(1) | O(1) |
| dequeue | O(n) during transfer | O(1) |
| peek | O(n) during transfer | O(1) |
| is_empty | O(1) | O(1) |

Storage is O(n) for n queued items.

## Min stack: constant-time minimum

A **min stack** supports push, pop and minimum lookup. Keep a second stack recording the minimum at each depth.

~~~python
class MinStack:
    def __init__(self):
        self.values = []
        self.minimums = []

    def push(self, value):
        self.values.append(value)
        current = value if not self.minimums else min(value, self.minimums[-1])
        self.minimums.append(current)

    def pop(self):
        if not self.values:
            raise IndexError("pop from empty stack")
        self.minimums.pop()
        return self.values.pop()

    def minimum(self):
        if not self.values:
            raise IndexError("minimum of empty stack")
        return self.minimums[-1]

m = MinStack()
m.push(7); m.push(3); m.push(5)
assert m.minimum() == 3
m.pop()
assert m.minimum() == 3
m.pop()
assert m.minimum() == 7
print("Min-stack checks passed.")
~~~

Every operation including minimum is O(1). The second stack uses O(n) extra space. A compressed variant stores only changes in minimum, but must preserve duplicate minimum occurrences.

## Testing and differential testing

Test empty dequeue, a one-item queue, partial drain followed by new arrivals, alternating operations and duplicates. For the min-stack, push duplicate minimums and pop them one at a time.

**Differential testing** means running the same operation sequence against a trusted reference and comparing outputs. Compare QueueWithTwoStacks with Python collections.deque over generated operation sequences.

## Exercises

1. Trace incoming and outgoing for enqueue A, B, C; dequeue; enqueue D; dequeue twice.
2. Explain why transferring while outgoing contains older values breaks order.
3. Prove each item transfers at most once.
4. Implement a max-stack using an auxiliary stack.
5. Optimise MinStack to store only changed minima while handling duplicates.
6. Generate random operations and compare with collections.deque.

**Answer guidance:** The first three dequeued items are A, B and C; D remains last. Transfer only when outgoing is empty so older queued values stay ahead of newer ones. A compressed minimum history must store duplicate minimum occurrences, for example with a count.

## Extended walkthrough: why the transfer is amortised

A queue built from two stacks has an incoming stack and an outgoing stack. New values are pushed onto incoming. When a dequeue is requested and outgoing is empty, move every incoming value to outgoing by popping one stack and pushing the other. This reverses the order, so the oldest queued value ends up on top of outgoing.

The important optimisation is to transfer only when outgoing is empty. If outgoing already contains older values, they must be removed first. Transferring again too early would reverse the order a second time and could make a newer item appear before an older one.

A single dequeue can trigger a transfer of many items, so its worst-case cost is O(n). However, each item is pushed onto incoming once, transferred to outgoing at most once, and popped from outgoing at most once. Across a long sequence, the total number of these stack operations is proportional to the number of enqueued items. That is why the queue operations are amortised O(1), even though one particular dequeue may be expensive.

A min stack uses a different idea. Alongside the values stack, maintain a second stack containing the minimum value seen at each depth. When a new value is pushed, compare it with the current minimum and push the smaller value onto the minimum stack. On pop, remove from both stacks. The minimum stack's top always answers the current minimum in O(1). If duplicate minima are allowed, the minimum stack must record duplicates too; otherwise popping one copy could incorrectly lose the minimum while another copy remains.

## Additional practice: use an operation trace

1. Enqueue 4, 7, 9 into the two-stack queue. Show incoming and outgoing.
2. Dequeue once. Which stack receives the transferred values, and what is returned?
3. Enqueue 12 while outgoing still contains items. Explain why no transfer happens yet.
4. Push 5, 2, 2, 8 into a min stack. Record the values stack and minimum stack after each push, then pop twice.

The trace should show both logical behaviour and internal state. That is how you verify the invariant rather than merely checking one final answer.

## Common mistakes

- Transferring incoming while outgoing holds older values.
- Reversing the transfer direction.
- Calling a transfer O(1) because it is hidden in a helper.
- Confusing amortised O(1) with worst-case O(1).
- Mishandling duplicate minimum values.
- Testing only one enqueue/dequeue pair.

## Summary and terminology

Two stacks simulate a queue by transferring items only when outgoing is empty. Each item transfers at most once, giving amortised O(1) queue operations. An auxiliary stack can track a running minimum in O(1) per operation.

| Term | Meaning |
|---|---|
| Incoming / outgoing | Stacks for new items / next removals |
| Amortised analysis | Cost averaged over an operation sequence |
| Auxiliary stack | Extra stack storing supporting information |
| Min stack | Stack that returns its minimum in O(1) |
| Invariant | Condition that must remain true |
| Differential testing | Comparison against a trusted reference |

## Knowledge check

1. Why does a two-stack queue preserve FIFO?
2. When should items transfer to outgoing?
3. What is the worst-case cost of a transfer dequeue?
4. Why is dequeue amortised O(1)?
5. How does a second stack track the minimum?
6. Why test duplicate minima?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python collections.deque: https://docs.python.org/3/library/collections.html#collections.deque
- Amortized analysis: https://en.wikipedia.org/wiki/Amortized_analysis
