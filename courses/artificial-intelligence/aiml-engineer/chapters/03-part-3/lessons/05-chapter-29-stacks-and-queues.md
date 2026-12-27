---
lesson_id: AIML-ENGINEER-CH03-L05
title: "Stacks and Queues"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 5
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-29-stacks-and-queues"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Stacks and Queues

### Learning Objectives

By the end of this chapter you will be able to:

- Understand the stack and queue abstract data types at a deep conceptual level

- Implement stacks and queues from scratch using Python lists and linked lists

- Use Python's built-in deque, queue, and heapq modules correctly

- Understand priority queues and heaps and when to use them

- Apply the monotonic stack pattern to solve a class of interview problems

- Recognize stack and queue patterns in real AI/ML system code

- Solve the most frequently asked stack and queue interview problems with confidence

### Introduction

Stacks and queues are the two most fundamental ordered data structures after arrays. They appear everywhere — not just in textbook algorithms, but in the actual internals of systems you use daily as an AI/ML engineer.

The Python call stack that executes your code is a stack. The message queue that feeds data to your training pipeline is a queue. The priority queue that schedules GPU jobs in a cluster is a heap. The depth-first search that traverses your knowledge graph is powered by a stack. The breadth-first search that finds the shortest path in a graph is powered by a queue.

Understanding these structures deeply — not just their API but their mechanics and their failure modes — gives you the mental models to debug tricky systems problems and to approach a wide class of interview questions with a recognizable pattern.

### The Stack

### Conceptual Model

A stack is a Last In, First Out (LIFO) data structure. The last element you put in is the first element you take out. Think of a stack of plates — you add to the top and remove from the top. You never interact with the middle.

Push 1 → [1]
Push 2 → [1, 2]
Push 3 → [1, 2, 3]
Pop    → returns 3, stack is [1, 2]
Pop    → returns 2, stack is [1]
Peek   → returns 1, stack is [1] (no removal)

### Core Stack Operations and Complexity

All stack operations are O(1). This is what makes stacks powerful — constant time access to the most recently added element regardless of how large the stack is.

### Stack Implementation Using Python List

Python's list is already a stack. append() is push, pop() is pop, and list[-1] is peek. But building a proper Stack class clarifies the interface and prevents misuse.

```py
class Stack:
    """
    Stack implementation using Python list as the underlying storage.
    LIFO — Last In, First Out.
    All operations are O(1) amortized.
    """

    def __init__(self):
        self._data = []

    def push(self, item):
        """Add item to the top of the stack."""
        self._data.append(item)

    def pop(self):
        """
        Remove and return the top item.
        Raises IndexError if stack is empty.
        """
        if self.is_empty():
            raise IndexError("pop from empty stack")
        return self._data.pop()

    def peek(self):
        """
        Return top item without removing it.
        Raises IndexError if stack is empty.
        """
        if self.is_empty():
            raise IndexError("peek at empty stack")
        return self._data[-1]

    def is_empty(self) -> bool:
        """Return True if the stack has no elements."""
        return len(self._data) == 0

    def size(self) -> int:
        """Return the number of elements in the stack."""
        return len(self._data)

    def __len__(self):
        return self.size()

    def __repr__(self):
        return f"Stack({self._data})"


# ─── Usage ─────────────────────────────────────────────────────

stack = Stack()

stack.push(10)
stack.push(20)
stack.push(30)

print(stack)           # Stack([10, 20, 30])
print(stack.peek())    # 30 — top of stack, not removed
print(stack.pop())     # 30 — removed
print(stack.pop())     # 20 — removed
print(stack.size())    # 1
print(stack.is_empty()) # False
print(stack.pop())     # 10
print(stack.is_empty()) # True

# Empty stack — handled gracefully
try:
    stack.pop()
except IndexError as e:
    print(f"Error: {e}")   # Error: pop from empty stack
```

### Stack Implementation Using Linked List

The list-based implementation is fine for most purposes. However, a linked list implementation avoids the occasional O(n) resize that Python lists perform when they grow beyond their allocated capacity.

```py
class _Node:
    """Internal node for the linked list stack."""
    __slots__ = ["value", "next"]  # Memory optimization

    def __init__(self, value, next_node=None):
        self.value = value
        self.next = next_node


class LinkedStack:
    """
    Stack implemented using a singly linked list.
    Every operation is strictly O(1) — no amortized cost.
    The top of the stack is the head of the linked list.
    """

    def __init__(self):
        self._head = None
        self._size = 0

    def push(self, item):
        """Add a new node at the head — O(1)."""
        self._head = _Node(item, self._head)
        self._size += 1

    def pop(self):
        """Remove and return the head node's value — O(1)."""
        if self.is_empty():
            raise IndexError("pop from empty stack")
        value = self._head.value
        self._head = self._head.next
        self._size -= 1
        return value

    def peek(self):
        """Return head value without removing — O(1)."""
        if self.is_empty():
            raise IndexError("peek at empty stack")
        return self._head.value

    def is_empty(self) -> bool:
        return self._head is None

    def size(self) -> int:
        return self._size

    def __len__(self):
        return self._size

    def __repr__(self):
        elements = []
        current = self._head
        while current:
            elements.append(str(current.value))
            current = current.next
        return f"LinkedStack([{' → '.join(elements)}] ← top)"


# ─── Verification ──────────────────────────────────────────────

ls = LinkedStack()
ls.push("a")
ls.push("b")
ls.push("c")
print(ls)           # LinkedStack([c → b → a] ← top)
print(ls.pop())     # c
print(ls.peek())    # b
print(ls.size())    # 2
```

### Classic Stack Applications

### Balanced Parentheses / Bracket Matching

One of the most important real-world uses of a stack. Every code editor, every JSON parser, every HTML validator uses this algorithm.

```py
def is_balanced(expression: str) -> bool:
    """
    Check if brackets in an expression are properly balanced.

    Works for: (), [], {}, and any combination.
    Used in: code editors, JSON/XML parsers, formula validators,
             LLM output parsers that validate structured output.

    Time:  O(n)
    Space: O(n) worst case (all opens before any close)
    """
    stack = []
    matching = {')': '(', ']': '[', '}': '{'}
    openers = set('([{')

    for char in expression:
        if char in openers:
            stack.append(char)
        elif char in matching:
            if not stack or stack[-1] != matching[char]:
                return False
            stack.pop()

    # Stack must be empty — all opens were closed
    return len(stack) == 0


# Test cases
test_cases = [
    ("(())",          True),
    ("()[]{}}",       False),
    ("{[()]}",        True),
    ("([)]",          False),
    ("",              True),
    ("(((",           False),
    ("{model: [1,2]}", True),
]

for expr, expected in test_cases:
    result = is_balanced(expr)
    status = "✓" if result == expected else "✗"
    print(f"{status} '{expr}' → {result}")
```

### Evaluating Expressions: Reverse Polish Notation

RPN (postfix notation) removes the need for parentheses and is how calculators and compilers evaluate expressions internally.

```py
def evaluate_rpn(tokens: list) -> float:
    """
    Evaluate a Reverse Polish Notation expression.

    Example: ["2", "3", "4", "*", "+"] = 2 + (3 * 4) = 14

    Algorithm:
    - Scan tokens left to right
    - If number → push onto stack
    - If operator → pop two operands, apply operator, push result

    Time:  O(n)
    Space: O(n)
    """
    stack = []
    operators = {
        '+': lambda a, b: a + b,
        '-': lambda a, b: a - b,
        '*': lambda a, b: a * b,
        '/': lambda a, b: a / b,
        '**': lambda a, b: a ** b
    }

    for token in tokens:
        if token in operators:
            if len(stack) < 2:
                raise ValueError(f"Insufficient operands for operator '{token}'")
            b = stack.pop()   # Second operand popped first
            a = stack.pop()   # First operand
            result = operators[token](a, b)
            stack.append(result)
        else:
            stack.append(float(token))

    if len(stack) != 1:
        raise ValueError("Invalid RPN expression")

    return stack[0]


# Test
print(evaluate_rpn(["2", "1", "+", "3", "*"]))   # (2+1)*3 = 9
print(evaluate_rpn(["4", "13", "5", "/", "+"]))  # 4+(13/5) = 6.6
print(evaluate_rpn(["2", "3", "**"]))             # 2^3 = 8.0
```

### Function Call Stack Simulation

This illustrates exactly what Python does when it executes your code — each function call pushes a frame, each return pops one.

```py
def simulate_call_stack():
    """
    Simulates the Python call stack for a recursive fibonacci call.
    Illustrates why deep recursion causes RecursionError.
    """

    class Frame:
        def __init__(self, func_name, args, local_vars=None):
            self.func_name = func_name
            self.args = args
            self.local_vars = local_vars or {}

        def __repr__(self):
            return f"Frame({self.func_name}{self.args})"

    call_stack = Stack()

    def push_call(name, args):
        frame = Frame(name, args)
        call_stack.push(frame)
        depth = call_stack.size()
        indent = "  " * (depth - 1)
        print(f"{indent}→ CALL {name}{args}  [stack depth: {depth}]")

    def pop_call(return_value):
        frame = call_stack.pop()
        depth = call_stack.size()
        indent = "  " * depth
        print(f"{indent}← RETURN {frame.func_name} = {return_value}  [stack depth: {depth}]")

    # Simulate: fib(4)
    def trace_fib(n):
        push_call("fib", (n,))
        if n <= 1:
            pop_call(n)
            return n
        left = trace_fib(n - 1)
        right = trace_fib(n - 2)
        result = left + right
        pop_call(result)
        return result

    print("Call stack trace for fib(4):")
    print("─" * 45)
    result = trace_fib(4)
    print(f"─" * 45)
    print(f"Final result: fib(4) = {result}")

simulate_call_stack()
```

### Undo/Redo System

Used in every text editor, design tool, and notebook environment — including Jupyter.

```py
class UndoRedoSystem:
    """
    Generic undo/redo system using two stacks.
    Used in text editors, drawing apps, config managers.

    State changes are pushed onto the undo stack.
    Undoing moves the state to the redo stack.
    Redoing moves it back.
    Any new action clears the redo stack.
    """

    def __init__(self, initial_state):
        self._undo_stack = Stack()
        self._redo_stack = Stack()
        self._current_state = initial_state

    def execute(self, new_state, description: str = ""):
        """Perform a new action — clears redo history."""
        self._undo_stack.push((self._current_state, description))
        self._current_state = new_state
        # Any new action invalidates the redo stack
        self._redo_stack = Stack()
        print(f"  Action: {description or 'update'} → state: {self._current_state}")

    def undo(self):
        """Undo the last action."""
        if self._undo_stack.is_empty():
            print("  Nothing to undo")
            return self._current_state
        prev_state, desc = self._undo_stack.pop()
        self._redo_stack.push((self._current_state, desc))
        self._current_state = prev_state
        print(f"  Undo '{desc}' → state: {self._current_state}")
        return self._current_state

    def redo(self):
        """Redo the last undone action."""
        if self._redo_stack.is_empty():
            print("  Nothing to redo")
            return self._current_state
        next_state, desc = self._redo_stack.pop()
        self._undo_stack.push((self._current_state, desc))
        self._current_state = next_state
        print(f"  Redo '{desc}' → state: {self._current_state}")
        return self._current_state

    @property
    def state(self):
        return self._current_state


# Simulate a hyperparameter tuning session
print("Hyperparameter Tuning with Undo/Redo")
print("─" * 40)
config = UndoRedoSystem({"lr": 0.01, "batch_size": 32, "dropout": 0.3})

config.execute({"lr": 0.001, "batch_size": 32, "dropout": 0.3}, "decrease lr")
config.execute({"lr": 0.001, "batch_size": 64, "dropout": 0.3}, "increase batch")
config.execute({"lr": 0.001, "batch_size": 64, "dropout": 0.5}, "increase dropout")

config.undo()   # Undo dropout increase
config.undo()   # Undo batch increase
config.redo()   # Redo batch increase

config.execute({"lr": 0.0001, "batch_size": 64, "dropout": 0.3}, "decrease lr more")
config.redo()   # Nothing to redo — new action cleared redo stack
```

### The Monotonic Stack

The monotonic stack is a pattern where elements in the stack are always maintained in either strictly increasing or strictly decreasing order. It solves a class of problems about finding the next greater, next smaller, previous greater, or previous smaller element in linear time.

```py
def next_greater_element(nums: list) -> list:
    """
    For each element, find the next element to the right that is greater.
    Returns -1 if no greater element exists.

    Classic monotonic stack pattern.

    Time:  O(n) — each element pushed and popped at most once
    Space: O(n)

    Real use: stock price analysis, histogram problems,
              attention score processing in LLM systems.

    Example: [2, 1, 2, 4, 3] → [4, 2, 4, -1, -1]
    """
    n = len(nums)
    result = [-1] * n
    stack = []   # Stores indices, not values

    for i in range(n):
        # While stack is not empty AND current element > element at stack top
        # We found the next greater element for the stack's top index
        while stack and nums[i] > nums[stack[-1]]:
            idx = stack.pop()
            result[idx] = nums[i]
        stack.append(i)

    # Remaining indices in stack have no greater element → stays -1
    return result


def next_smaller_element(nums: list) -> list:
    """
    Monotonic increasing stack variant.
    For each element, find the next smaller element to its right.
    """
    n = len(nums)
    result = [-1] * n
    stack = []

    for i in range(n):
        while stack and nums[i] < nums[stack[-1]]:
            idx = stack.pop()
            result[idx] = nums[i]
        stack.append(i)

    return result


def largest_rectangle_in_histogram(heights: list) -> int:
    """
    Given bar heights in a histogram, find the largest rectangle area.
    LeetCode #84 — Classic hard monotonic stack problem.

    Key insight: for each bar, find how far left and right it can extend
    as the shortest bar. The monotonic stack tracks which bars are still
    candidates for being the shortest.

    Time:  O(n)
    Space: O(n)
    """
    stack = []   # Monotonic increasing stack of indices
    max_area = 0
    n = len(heights)

    for i in range(n + 1):
        # Sentinel: treat index n as height 0 to flush the stack
        current_height = heights[i] if i < n else 0

        while stack and current_height < heights[stack[-1]]:
            height = heights[stack.pop()]
            # Width: from current position back to the new stack top
            width = i if not stack else i - stack[-1] - 1
            max_area = max(max_area, height * width)

        stack.append(i)

    return max_area


# Tests
print("Next Greater Element:")
print(next_greater_element([2, 1, 2, 4, 3]))    # [4, 2, 4, -1, -1]
print(next_greater_element([1, 3, 2, 4]))        # [3, 4, 4, -1]

print("\nNext Smaller Element:")
print(next_smaller_element([4, 3, 2, 1]))        # [-1, -1, -1, -1] (all decrease)
print(next_smaller_element([1, 3, 2, 4]))        # [-1, 2, -1, -1]

print("\nLargest Rectangle in Histogram:")
print(largest_rectangle_in_histogram([2,1,5,6,2,3]))  # 10
print(largest_rectangle_in_histogram([2,4]))           # 4
```

### The Queue

### Conceptual Model

A queue is a First In, First Out (FIFO) data structure. The first element added is the first one removed. Think of a line at a checkout counter — you join at the back and leave from the front.

Enqueue A → [A]
Enqueue B → [A, B]
Enqueue C → [A, B, C]
Dequeue   → returns A, queue is [B, C]
Dequeue   → returns B, queue is [C]

### Core Queue Operations and Complexity

### Why Not Use a Plain Python List as a Queue?

# WRONG — O(n) dequeue because list.pop(0) shifts all elements
queue = []
queue.append("a")    # enqueue — O(1)
queue.pop(0)         # dequeue — O(n) ← bad for large queues

# CORRECT — use collections.deque
from collections import deque
queue = deque()
queue.append("a")    # enqueue — O(1)
queue.popleft()      # dequeue — O(1) always

### Queue Implementation Using collections.deque

```py
from collections import deque

class Queue:
    """
    Queue implementation using collections.deque.
    FIFO — First In, First Out.
    All operations are O(1).

    deque (double-ended queue) supports O(1) appends and pops
    from both ends, making it the correct underlying structure for queues.
    """

    def __init__(self):
        self._data = deque()

    def enqueue(self, item):
        """Add item to the rear of the queue — O(1)."""
        self._data.append(item)

    def dequeue(self):
        """
        Remove and return the front item — O(1).
        Raises IndexError if queue is empty.
        """
        if self.is_empty():
            raise IndexError("dequeue from empty queue")
        return self._data.popleft()

    def front(self):
        """Return the front item without removing it — O(1)."""
        if self.is_empty():
            raise IndexError("front of empty queue")
        return self._data[0]

    def rear(self):
        """Return the rear item without removing it — O(1)."""
        if self.is_empty():
            raise IndexError("rear of empty queue")
        return self._data[-1]

    def is_empty(self) -> bool:
        return len(self._data) == 0

    def size(self) -> int:
        return len(self._data)

    def __len__(self):
        return self.size()

    def __repr__(self):
        return f"Queue(front → {list(self._data)} ← rear)"


# ─── Usage ─────────────────────────────────────────────────────

q = Queue()
q.enqueue("request_1")
q.enqueue("request_2")
q.enqueue("request_3")

print(q)                 # Queue(front → ['request_1', 'request_2', 'request_3'] ← rear)
print(q.front())         # request_1
print(q.dequeue())       # request_1 — served first
print(q.dequeue())       # request_2
print(q.size())          # 1
```

### Queue Implementation Using Linked List

```py
class LinkedQueue:
    """
    Queue implemented using a linked list.
    Maintains a head pointer (front) and tail pointer (rear)
    for O(1) enqueue and dequeue.
    """

    class _Node:
        __slots__ = ["value", "next"]
        def __init__(self, value):
            self.value = value
            self.next = None

    def __init__(self):
        self._head = None   # Front (dequeue from here)
        self._tail = None   # Rear  (enqueue here)
        self._size = 0

    def enqueue(self, item):
        """Add to tail — O(1)."""
        new_node = self._Node(item)
        if self._tail is None:
            # Empty queue — head and tail both point to new node
            self._head = self._tail = new_node
        else:
            self._tail.next = new_node
            self._tail = new_node
        self._size += 1

    def dequeue(self):
        """Remove from head — O(1)."""
        if self.is_empty():
            raise IndexError("dequeue from empty queue")
        value = self._head.value
        self._head = self._head.next
        if self._head is None:
            self._tail = None   # Queue is now empty
        self._size -= 1
        return value

    def front(self):
        if self.is_empty():
            raise IndexError("empty queue")
        return self._head.value

    def is_empty(self) -> bool:
        return self._head is None

    def size(self) -> int:
        return self._size
```

### Deque — Double-Ended Queue

A deque (pronounced "deck") allows O(1) insertions and deletions at both ends. Python's collections.deque is the production-ready implementation.

```py
from collections import deque

dq = deque()

# Add to both ends
dq.append("right_1")      # Add to right
dq.append("right_2")
dq.appendleft("left_1")   # Add to left
dq.appendleft("left_2")

print(dq)   # deque(['left_2', 'left_1', 'right_1', 'right_2'])

# Remove from both ends
print(dq.pop())       # right_2 — remove from right
print(dq.popleft())   # left_2  — remove from left

# Rotation — O(n)
dq2 = deque([1, 2, 3, 4, 5])
dq2.rotate(2)    # Rotate right by 2: [4, 5, 1, 2, 3]
print(dq2)

dq2.rotate(-1)   # Rotate left by 1: [5, 1, 2, 3, 4]
print(dq2)

# maxlen — automatic eviction of old elements
# Perfect for sliding window and recency-limited caches
window = deque(maxlen=3)
for val in [10, 20, 30, 40, 50]:
    window.append(val)
    print(f"Added {val}: {list(window)}")
# Output: [10], [10,20], [10,20,30], [20,30,40], [30,40,50]
# Oldest element automatically evicted when maxlen exceeded
```

### Sliding Window Maximum Using Deque

A classic problem that combines deque with monotonic properties. Finding the maximum in every window of size k in O(n).

```py
def sliding_window_maximum(nums: list, k: int) -> list:
    """
    Return the maximum of every sliding window of size k.

    Naive approach: O(n*k) — scan every window
    Deque approach: O(n) — maintain a decreasing monotonic deque

    The deque stores INDICES. It is always:
    - Non-empty
    - Front holds the index of the window's maximum
    - Elements are in decreasing order of their values

    Real AI/ML use: computing rolling max of loss values,
    attention score windows, time series feature extraction.
    """
    if not nums or k == 0:
        return []

    result = []
    dq = deque()   # Monotonic decreasing deque of indices

    for i in range(len(nums)):
        # Remove indices that are out of the current window
        while dq and dq[0] < i - k + 1:
            dq.popleft()

        # Remove indices whose values are smaller than current
        # (they can never be the maximum while current element exists)
        while dq and nums[dq[-1]] < nums[i]:
            dq.pop()

        dq.append(i)

        # Window is fully formed starting at index k-1
        if i >= k - 1:
            result.append(nums[dq[0]])   # Front is always the max

    return result


print(sliding_window_maximum([1, 3, -1, -3, 5, 3, 6, 7], k=3))
# [3, 3, 5, 5, 6, 7]

print(sliding_window_maximum([9, 11], k=2))
# [11]
```

### Priority Queue and Heap

A priority queue is a queue where each element has a priority. The element with the highest priority is dequeued first, regardless of insertion order.

A heap is the most efficient data structure for implementing a priority queue. Python's heapq module implements a min-heap — the smallest element is always at the top.

### Core heapq Operations

```py
import heapq

# Min-heap (default in Python)
min_heap = []

heapq.heappush(min_heap, 5)
heapq.heappush(min_heap, 1)
heapq.heappush(min_heap, 8)
heapq.heappush(min_heap, 3)

print(min_heap)                   # [1, 3, 8, 5] — heap-ordered list
print(heapq.heappop(min_heap))    # 1 — always pops minimum
print(heapq.heappop(min_heap))    # 3
print(min_heap[0])                # peek at min without removing — O(1)

# Build heap from existing list — O(n)
data = [5, 1, 8, 3, 9, 2]
heapq.heapify(data)
print(data)   # [1, 3, 2, 5, 9, 8] — heap property satisfied

# n largest / n smallest — very efficient
scores = [0.82, 0.95, 0.73, 0.91, 0.88, 0.67, 0.99]
print(heapq.nlargest(3, scores))   # [0.99, 0.95, 0.91]
print(heapq.nsmallest(3, scores))  # [0.67, 0.73, 0.82]
```

### Max-Heap Using Negation

Python only has a min-heap. To simulate a max-heap, negate the values.

```py
max_heap = []

def push_max(heap, val):
    heapq.heappush(heap, -val)

def pop_max(heap):
    return -heapq.heappop(heap)

def peek_max(heap):
    return -heap[0]

push_max(max_heap, 5)
push_max(max_heap, 1)
push_max(max_heap, 8)
push_max(max_heap, 3)

print(pop_max(max_heap))  # 8 — maximum first
print(pop_max(max_heap))  # 5
```

### Priority Queue for AI/ML Job Scheduling

```py
import heapq
import time

class MLJobScheduler:
    """
    Priority queue based job scheduler for ML training tasks.
    Higher priority jobs run first.
    Equal priority: FIFO (First In, First Out).

    Real use: Kubernetes ML job scheduling, SageMaker training queues,
              GPU cluster management.
    """

    def __init__(self):
        self._heap = []
        self._counter = 0   # Tiebreaker for equal priorities — ensures FIFO

    def submit_job(self, job_name: str, priority: int,
                   estimated_gpu_hours: float):
        """
        Submit a job to the scheduler.
        Higher priority number = runs sooner.
        """
        # Negate priority for max-heap behavior
        # Counter ensures FIFO within same priority level
        entry = (-priority, self._counter, job_name, estimated_gpu_hours)
        heapq.heappush(self._heap, entry)
        self._counter += 1
        print(f"  Submitted: '{job_name}' "
              f"(priority={priority}, gpu_hrs={estimated_gpu_hours})")

    def run_next(self):
        """Dequeue and run the highest-priority job."""
        if not self._heap:
            print("  No jobs in queue")
            return None
        neg_priority, _, job_name, gpu_hours = heapq.heappop(self._heap)
        priority = -neg_priority
        print(f"  Running: '{job_name}' "
              f"(priority={priority}, gpu_hrs={gpu_hours})")
        return job_name

    def queue_size(self) -> int:
        return len(self._heap)

    def peek_next(self):
        """See what job is next without running it."""
        if not self._heap:
            return None
        neg_p, _, name, gpu = self._heap[0]
        return {"job": name, "priority": -neg_p, "gpu_hours": gpu}


# Simulation
print("ML Job Scheduler Simulation")
print("─" * 40)

scheduler = MLJobScheduler()

print("\nSubmitting jobs:")
scheduler.submit_job("bert_fine_tune",    priority=3, estimated_gpu_hours=8.0)
scheduler.submit_job("data_preprocessing", priority=5, estimated_gpu_hours=1.0)
scheduler.submit_job("rag_evaluation",    priority=2, estimated_gpu_hours=0.5)
scheduler.submit_job("llama_fine_tune",   priority=5, estimated_gpu_hours=24.0)
scheduler.submit_job("hyperpar_search",   priority=3, estimated_gpu_hours=12.0)

print(f"\nQueue size: {scheduler.queue_size()}")
print(f"Next up: {scheduler.peek_next()}")

print("\nRunning jobs in priority order:")
while scheduler.queue_size() > 0:
    scheduler.run_next()
```

### K Largest Elements

```py
def k_largest_models(model_scores: list, k: int) -> list:
    """
    Return the k highest-scoring models from an evaluation run.

    Uses a min-heap of size k — more memory efficient than sorting
    when k << n.

    Time:  O(n log k)
    Space: O(k)
    """
    # Maintain a min-heap of size k
    # When a new score exceeds the smallest in our heap, swap it in
    heap = []

    for name, score in model_scores:
        if len(heap) < k:
            heapq.heappush(heap, (score, name))
        elif score > heap[0][0]:  # Better than current worst in top-k
            heapq.heapreplace(heap, (score, name))

    # Sort by score descending for clean output
    return sorted(heap, key=lambda x: x[0], reverse=True)


# Evaluate 10 model variants, return top 3
model_evaluations = [
    ("bert-base",     0.874),
    ("bert-large",    0.901),
    ("roberta-base",  0.889),
    ("roberta-large", 0.921),
    ("distilbert",    0.856),
    ("albert-base",   0.878),
    ("deberta-v3",    0.934),
    ("xlnet-base",    0.867),
    ("electra-base",  0.892),
    ("funnel-base",   0.863),
]

top_3 = k_largest_models(model_evaluations, k=3)
print("Top 3 Models:")
for rank, (score, name) in enumerate(top_3, 1):
    print(f"  {rank}. {name}: {score:.3f}")
```

### Python's queue Module for Thread-Safe Queues

When working with concurrent ML pipelines — producer/consumer patterns, data loading workers, async inference — you need thread-safe queues.

```py
import queue
import threading
import time
import random

def data_loader_pipeline():
    """
    Producer-consumer pattern using thread-safe Queue.
    Models a real ML data loading pipeline:
    - Producer threads load and preprocess data batches
    - Consumer thread (training loop) consumes batches

    This is exactly how PyTorch's DataLoader works internally.
    """

    # thread-safe FIFO queue with max size
    # maxsize prevents the producer from getting too far ahead
    # (prevents memory overflow when producer > consumer speed)
    batch_queue = queue.Queue(maxsize=5)
    SENTINEL = None   # Signal for consumer to stop

    def producer(worker_id: int, num_batches: int):
        """Simulates loading and preprocessing data batches."""
        for i in range(num_batches):
            # Simulate I/O (file read, image decode, tokenization)
            time.sleep(random.uniform(0.05, 0.15))
            batch = {
                "worker": worker_id,
                "batch_id": i,
                "data": [random.random() for _ in range(32)]
            }
            batch_queue.put(batch)   # Blocks if queue is full
            print(f"  [Worker {worker_id}] Loaded batch {i} "
                  f"(queue size: {batch_queue.qsize()})")

    def consumer(total_batches: int):
        """Simulates the training loop consuming batches."""
        consumed = 0
        while consumed < total_batches:
            batch = batch_queue.get(timeout=5)   # Blocks if queue is empty
            if batch is SENTINEL:
                break
            # Simulate training step
            time.sleep(0.1)
            loss = 1.0 / (1 + consumed * 0.1)
            print(f"  [Trainer]   Trained on batch {batch['batch_id']} "
                  f"from worker {batch['worker']} | loss: {loss:.4f}")
            batch_queue.task_done()
            consumed += 1

    print("Starting ML Data Pipeline (Producer-Consumer)")
    print("─" * 50)

    # 2 producer workers, 1 consumer (trainer)
    workers = [
        threading.Thread(target=producer, args=(0, 5)),
        threading.Thread(target=producer, args=(1, 5)),
    ]
    trainer = threading.Thread(target=consumer, args=(10,))

    trainer.start()
    for w in workers:
        w.start()
    for w in workers:
        w.join()
    trainer.join()

    print("\n✓ Pipeline complete")

# data_loader_pipeline()  # Uncomment to run
```

### Stacks and Queues in AI/ML Systems

### Where Stacks Appear

Python call stack: Every recursive model forward pass, every chain of middleware in LangChain, every nested function call uses the call stack.

DFS in knowledge graphs: When traversing knowledge graphs or document hierarchies for RAG, depth-first search uses a stack explicitly or implicitly through recursion.

LLM token generation: Autoregressive generation maintains a stack-like context — each new token depends on all previous tokens in a last-in-relevant manner.

Backpropagation: The computation graph in PyTorch tracks operations on a stack-like structure. During the backward pass, operations are reversed in LIFO order — the last operation applied is the first one differentiated.

### Where Queues Appear

Data loading pipelines: PyTorch DataLoader with num_workers > 0 uses inter-process queues to feed batches from worker processes to the training loop.

LLM inference request queues: Production LLM serving systems (vLLM, TGI) queue incoming requests and serve them in order, with priority queues for different service tiers.

BFS in agent planning: When an AI agent explores possible action sequences, breadth-first search uses a queue to explore all options at each depth before going deeper.

Message queues in MLOps: Systems like Kafka, RabbitMQ, and AWS SQS are industrial-strength queues that decouple data ingestion from model training in streaming ML pipelines.

### Common Mistakes

### Using List as a Queue

# WRONG — O(n) per dequeue
queue = []
queue.append(item)
queue.pop(0)       # Shifts entire list — catastrophic for large queues

# CORRECT — O(1) per dequeue
from collections import deque
queue = deque()
queue.append(item)
queue.popleft()

### Not Checking for Empty Before Pop

# WRONG — raises IndexError or returns wrong result
def process(stack):
    return stack.pop()   # What if stack is empty?

# CORRECT — always guard
def process(stack):
    if not stack:
        return None
    return stack.pop()

### Confusing heapq as a Max-Heap

# WRONG — heapq is a MIN-heap in Python
import heapq
heap = []
heapq.heappush(heap, 5)
heapq.heappush(heap, 1)
heapq.heappush(heap, 9)
print(heapq.heappop(heap))   # 1, not 9 — it's a MIN-heap

# CORRECT for max-heap — negate values
heapq.heappush(heap, -val)
max_val = -heapq.heappop(heap)

### Modifying a List While Using It as a Stack in a Loop

# WRONG — confusing stack manipulation with list iteration
for item in stack:
    stack.pop()   # Modifying the collection being iterated

# CORRECT — drain stack explicitly
while stack:
    item = stack.pop()
    process(item)

### Interview Questions

### Beginner Level

What is the difference between a stack and a queue?

A stack is Last In, First Out (LIFO) — the most recently added element is the first one removed. A queue is First In, First Out (FIFO) — the oldest element is removed first. Stack analogy: a stack of plates. Queue analogy: a checkout line. In Python, both can be implemented with collections.deque — use append and pop for a stack, and append and popleft for a queue.

Why should you not use a Python list as a queue?

Because list.pop(0) is O(n) — it removes the first element and shifts every remaining element one position left. For a list of 1 million items, each dequeue takes 1 million operations. collections.deque uses a doubly-linked list internally, making both append and popleft O(1) always.

What is a priority queue and how does Python implement one?

A priority queue is a data structure where elements are dequeued in priority order rather than insertion order. Python implements it through the heapq module, which provides a min-heap. The smallest element is always at index 0 and is returned first by heappop. To implement a max-heap (largest first), negate the values before pushing.

### Intermediate Level

Explain the monotonic stack pattern and give a use case.

A monotonic stack maintains elements in either strictly increasing or strictly decreasing order. When a new element violates the monotonic property, elements are popped until the property is restored. This lets us find the next greater or next smaller element for every position in O(n) instead of O(n²). A real use case is computing the daily temperatures problem — for each day, find how many days until a warmer day. Another is finding the maximum area rectangle in a histogram.

How would you implement a queue using two stacks?

Maintain two stacks: inbox and outbox. Enqueue pushes onto inbox. Dequeue first checks if outbox is empty — if so, pop all elements from inbox and push them onto outbox (reversing the order). Then pop from outbox. Each element is moved at most once between stacks, so dequeue is amortized O(1). This is a classic interview question that tests understanding of both amortized complexity and the relationship between stacks and queues.

```py
class QueueUsingTwoStacks:
    def __init__(self):
        self.inbox = []
        self.outbox = []

    def enqueue(self, val):
        self.inbox.append(val)

    def dequeue(self):
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        if not self.outbox:
            raise IndexError("dequeue from empty queue")
        return self.outbox.pop()
```

### Advanced Level

What is the time complexity of building a heap from n elements using heapify vs inserting n elements one by one?

Inserting n elements one by one with heappush takes O(n log n) — each push is O(log n) and there are n pushes. heapq.heapify() on an existing list takes O(n) — this is a non-obvious result. The key insight is that the sift-down operation required by heapify is cheaper for nodes near the leaves (which dominate numerically) — most nodes require O(1) work, and only the root requires O(log n). The total work sums to O(n) by a geometric series argument. Always use heapify when building a heap from an existing list.

How does Python's asyncio.Queue differ from queue.Queue?

queue.Queue is thread-safe, using locks internally. It is designed for multi-threaded producer-consumer patterns where threads block when the queue is full or empty. asyncio.Queue is designed for async coroutines — await queue.get() and await queue.put() suspend the coroutine without blocking the event loop thread. Use queue.Queue with threading. Use asyncio.Queue with async/await coroutines. In ML systems, asyncio.Queue is used in async LLM serving code (like FastAPI with streaming responses), while queue.Queue is used in PyTorch's multi-process DataLoader.

### Practical Exercises

Exercise 1: Implement a function min_stack() that supports push(), pop(), peek(), and get_min() all in O(1) time. The trick is maintaining a second auxiliary stack that tracks the minimum at each state.

Exercise 2: Given a string containing only ( and ), find the length of the longest valid parentheses substring. Use a stack approach. Example: "(()" → 2, ")()())" → 4.

Exercise 3: Implement a circular queue (ring buffer) with a fixed capacity using a Python list (no deque). Support enqueue, dequeue, is_full, and is_empty. Use two pointers: head and tail.

Exercise 4: Given a stream of integers, design a data structure that supports add(num) and get_median(). Use two heaps: a max-heap for the lower half and a min-heap for the upper half. Both operations should be O(log n).

Exercise 5: Implement BFS (breadth-first search) on a grid — starting from a source cell, find the shortest path to a destination cell. The grid has walls (1) and open cells (0). Use a queue explicitly.

### Mini Project: LLM Request Queue with Priority and Rate Limiting

```py
# llm_request_queue.py
# Simulates a production LLM inference request queue
# Features: priority tiers, rate limiting, request timeout, metrics

import heapq
import time
import random
import threading
from dataclasses import dataclass, field
from typing import Optional
from collections import deque

@dataclass
class LLMRequest:
    """Represents an incoming LLM inference request."""
    request_id: str
    prompt: str
    priority: int          # 1=low, 2=medium, 3=high (enterprise)
    max_tokens: int
    submitted_at: float = field(default_factory=time.time)
    timeout_seconds: float = 30.0

    def is_expired(self) -> bool:
        return time.time() - self.submitted_at > self.timeout_seconds

    def __lt__(self, other):
        # For heapq: higher priority = comes first (negate for min-heap)
        return self.priority > other.priority


class LLMRequestQueue:
    """
    Production-style LLM request queue with:
    - Priority tiers (enterprise > standard > free)
    - Timeout handling (expired requests are dropped)
    - Rate limiting per tier
    - Throughput metrics
    """

    TIER_NAMES = {3: "Enterprise", 2: "Standard", 1: "Free"}
    RATE_LIMITS = {3: 100, 2: 20, 1: 5}   # Requests per minute per tier

    def __init__(self):
        self._heap = []                 # Priority queue
        self._metrics = {
            "submitted": 0,
            "served": 0,
            "dropped_timeout": 0,
            "dropped_rate_limit": 0
        }
        self._rate_windows = {tier: deque() for tier in [1, 2, 3]}
        self._lock = threading.Lock()

    def _check_rate_limit(self, priority: int) -> bool:
        """Check if request is within rate limit for its tier."""
        now = time.time()
        window = self._rate_windows[priority]
        limit = self.RATE_LIMITS[priority]

        # Remove timestamps older than 60 seconds
        while window and now - window[0] > 60:
            window.popleft()

        if len(window) >= limit:
            return False   # Rate limit exceeded

        window.append(now)
        return True

    def submit(self, request: LLMRequest) -> bool:
        """Submit a request to the queue. Returns True if accepted."""
        with self._lock:
            if not self._check_rate_limit(request.priority):
                self._metrics["dropped_rate_limit"] += 1
                tier = self.TIER_NAMES[request.priority]
                print(f"  ✗ [{request.request_id}] RATE LIMITED "
                      f"({tier} tier)")
                return False

            # Push as negative priority for max-heap behavior
            heapq.heappush(self._heap, (-request.priority,
                                         request.submitted_at,
                                         request))
            self._metrics["submitted"] += 1
            tier = self.TIER_NAMES[request.priority]
            print(f"  ✓ [{request.request_id}] Queued "
                  f"({tier}, {request.max_tokens} tokens, "
                  f"queue_size={len(self._heap)})")
            return True

    def get_next(self) -> Optional[LLMRequest]:
        """Get the highest-priority non-expired request."""
        with self._lock:
            while self._heap:
                _, _, request = heapq.heappop(self._heap)

                if request.is_expired():
                    self._metrics["dropped_timeout"] += 1
                    print(f"  ⏱ [{request.request_id}] EXPIRED — dropped")
                    continue

                self._metrics["served"] += 1
                return request
        return None

    def queue_size(self) -> int:
        return len(self._heap)

    def metrics(self) -> dict:
        return {**self._metrics, "queue_size": len(self._heap)}


def simulate_inference(request: LLMRequest) -> dict:
    """Simulate LLM inference — returns a response."""
    # Simulate token generation time proportional to max_tokens
    generation_time = request.max_tokens * 0.002 + random.uniform(0, 0.05)
    time.sleep(generation_time)
    tokens_generated = min(request.max_tokens,
                           random.randint(50, request.max_tokens))
    return {
        "request_id": request.request_id,
        "tokens": tokens_generated,
        "latency_ms": round(generation_time * 1000, 1)
    }


def main():
    print("=" * 55)
    print("  LLM REQUEST QUEUE SIMULATION")
    print("=" * 55)

    queue = LLMRequestQueue()

    # Simulate incoming requests of different priorities
    requests = [
        LLMRequest("req_001", "Summarize this document", 3, 512),
        LLMRequest("req_002", "Write a Python function", 1, 256),
        LLMRequest("req_003", "Translate to French",     2, 128),
        LLMRequest("req_004", "Generate a marketing email", 3, 1024),
        LLMRequest("req_005", "Explain quantum computing", 1, 512),
        LLMRequest("req_006", "Debug this SQL query",    2, 256),
        LLMRequest("req_007", "Write unit tests",        3, 768),
        LLMRequest("req_008", "Classify this text",      1, 64),
    ]

    print("\n[1] Submitting requests:")
    for req in requests:
        queue.submit(req)
        time.sleep(0.01)

    print(f"\n[2] Serving {queue.queue_size()} requests "
          f"in priority order:")
    print("─" * 55)

    results = []
    while queue.queue_size() > 0:
        req = queue.get_next()
        if req:
            tier = LLMRequestQueue.TIER_NAMES[req.priority]
            print(f"  Serving [{req.request_id}] ({tier}): "
                  f"'{req.prompt[:35]}...'")
            result = simulate_inference(req)
            results.append(result)
            print(f"    → {result['tokens']} tokens in "
                  f"{result['latency_ms']}ms")

    print("\n[3] Queue Metrics:")
    print("─" * 55)
    m = queue.metrics()
    for key, val in m.items():
        print(f"  {key:25s}: {val}")

    if results:
        avg_latency = sum(r["latency_ms"] for r in results) / len(results)
        total_tokens = sum(r["tokens"] for r in results)
        print(f"\n  avg_latency_ms           : {avg_latency:.1f}")
        print(f"  total_tokens_generated   : {total_tokens}")

    print("\n✓ Simulation complete")

if __name__ == "__main__":
    main()
```

### Chapter Summary

- A stack is LIFO — push and pop from the same end. All operations O(1). Used in: call stack, DFS, undo systems, expression evaluation, backpropagation

- A queue is FIFO — enqueue at the rear, dequeue from the front. All operations O(1) with deque. Used in: BFS, data pipelines, request queues, message brokers

- Never use list.pop(0) as a queue dequeue — it is O(n). Always use collections.deque.popleft()

- A deque is double-ended — O(1) at both ends. maxlen parameter enables automatic eviction for sliding windows and caches

- A priority queue (heap) dequeues by priority, not insertion order. Python's heapq is a min-heap — negate values for max-heap behavior

- heapq.heapify() builds a heap in O(n); inserting n elements one by one is O(n log n)

- The monotonic stack maintains increasing or decreasing order and solves next-greater/smaller problems in O(n)

- Use queue.Queue for thread-safe multi-threaded pipelines; use asyncio.Queue for async coroutine-based systems

### Cheat Sheet

# Stack — using list
stack = []
stack.append(val)   # push — O(1)
stack.pop()         # pop  — O(1)
stack[-1]           # peek — O(1)
not stack           # is_empty

# Queue — using deque (CORRECT)
from collections import deque
q = deque()
q.append(val)       # enqueue — O(1)
q.popleft()         # dequeue — O(1)
q[0]                # front   — O(1)
deque(maxlen=k)     # auto-evict oldest when full

# Priority Queue (min-heap)
import heapq
heap = []
heapq.heappush(heap, val)    # O(log n)
heapq.heappop(heap)          # O(log n) — returns minimum
heap[0]                      # peek min — O(1)
heapq.heapify(list)          # O(n) — in-place
heapq.nlargest(k, iterable)  # O(n log k)
heapq.nsmallest(k, iterable) # O(n log k)

# Max-heap trick
heapq.heappush(heap, -val)
max_val = -heapq.heappop(heap)

# Thread-safe queue
import queue
q = queue.Queue(maxsize=10)
q.put(item)    # blocks if full
q.get()        # blocks if empty
q.task_done()  # signal task complete
q.join()       # wait for all tasks

# Monotonic stack pattern
stack = []
for i, val in enumerate(nums):
    while stack and val > nums[stack[-1]]:   # or < for increasing
        idx = stack.pop()
        result[idx] = val
    stack.append(i)

### Revision Notes

- Stack = LIFO; Queue = FIFO; Priority Queue = highest priority first

- list.pop() = O(1); list.pop(0) = O(n) — never use list as a queue

- collections.deque = O(1) at both ends — use for both stacks and queues

- Python heapq = min-heap; negate values for max-heap

- heapify = O(n); n × heappush = O(n log n) — prefer heapify for batch builds

- Monotonic stack: pop when property violated → each element pushed/popped at most once → O(n)

- queue.Queue = threads; asyncio.Queue = async coroutines

- Backprop uses implicit stack (PyTorch autograd graph reversed in LIFO order)

- BFS uses queue; DFS uses stack (explicit or recursion call stack)

### Further Reading

- Python collections.deque: https://docs.python.org/3/library/collections.html#collections.deque

- Python heapq module: https://docs.python.org/3/library/heapq.html

- LeetCode Stack Problems: https://leetcode.com/tag/stack

- LeetCode Queue Problems: https://leetcode.com/tag/queue

- Monotonic Stack Patterns: https://leetcode.com/discuss/study-guide/2347639

### Assignment

Build a complete Notebook Cell Execution Engine that simulates how Jupyter executes cells:

- Cells are stored in a queue — they execute in the order they were run

- Support run_cell(cell_id, code, priority) — priority 1 is normal, priority 2 is "run immediately" (like restarting kernel)

- Support undo_last() — undo the last executed cell using a stack (restore prior output state)

- Support get_execution_history() — return all executed cells in order using the history stack

- Implement clear_queue() — drop all pending cells from the queue

- Track metrics: cells executed, cells undone, average execution time

- Simulate 10 cell executions including 2 priority cells and 3 undos and print the execution trace

CHECKPOINT: Current Position: Part 5 → Chapter 30 Complete Next: Part 5 → Chapter 31: Trees

Type "Continue" to proceed to Chapter 31.

