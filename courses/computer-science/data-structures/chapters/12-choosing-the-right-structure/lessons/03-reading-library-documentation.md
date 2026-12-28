---
lesson_id: DATA-STRUCTURES-CH12-L03
title: "Reading Library Documentation"
chapter_id: DATA-STRUCTURES-CH12
course_id: DATA-STRUCTURES
status: completed
order: 3
---

# Reading Library Documentation

## Why this matters

Professional programmers rarely build every data structure from scratch. They use standard libraries and third-party packages. But choosing a container by its name alone is risky. Documentation explains what operations are available, what they cost, how ordering works and which guarantees are provided.

Reading documentation is the skill of turning a library's description and complexity table into a prediction about how your program will behave.

## Learning objectives

- Find the relevant section of official library documentation.
- Read operation complexity and understand its qualifiers.
- Identify ordering, invalidation, duplicate and error-handling rules.
- Compare Python and C++ container guarantees without assuming they are identical.

## Read the contract

A library container has a **contract**: the behaviour that users can rely on. A contract may describe:
- Which values it stores.
- How items are accessed.
- Whether duplicates are allowed.
- Whether order is preserved or sorted.
- Whether keys must be unique.
- The complexity of common operations.
- What happens when an operation fails.
- Whether references, pointers or iterators remain valid after modification.

An **iterator** is an object used to move through a collection, similar to a bookmark that advances from one item to the next. Some operations can invalidate iterators, meaning an old iterator may no longer be safe to use.

![A checklist for extracting guarantees from library documentation.](./03-documentation-reading-checklist.svg)

## Example: Python list and set

The Python list documentation describes an ordered, mutable sequence. A list supports indexing and slicing, and can contain duplicates. The set documentation describes an unordered collection of distinct hashable objects, designed for membership testing and set operations.

~~~python
items = ["pear", "apple", "pear"]
unique = set(items)

print(items[0])          # positional access
print("apple" in unique) # membership test
print(unique)            # no promised sorted order
~~~

Do not infer alphabetical order from a set's output. If order is required, sort explicitly.

Python's official documentation describes behaviour, while the Python wiki's complexity table gives common implementation costs. Treat implementation-specific complexity notes as guidance for the relevant Python implementation and version, not as a universal language guarantee.

## Example: choosing a C++ container

The C++ standard library offers several containers with different contracts.

| Container | Typical strength | Important detail |
|---|---|---|
| std::vector | Fast indexed access and compact storage | Insertion in the middle shifts elements; reallocation can invalidate references and iterators |
| std::list | Insertion and deletion at a known position | No constant-time random indexing; extra node memory |
| std::deque | Fast access by index and efficient operations at both ends | Storage is not one single contiguous block |
| std::map | Ordered key-value lookup | Search, insertion and deletion are logarithmic |
| std::unordered_map | Hash-based key-value lookup | Average constant-time operations; worst case can be linear |
| std::priority_queue | Access to the largest element by default | Does not expose all elements in sorted order |

A container's complexity is only one part of the contract. For example, a vector may be preferable to a list even when both can insert at a position, because vector's contiguous storage often gives better iteration performance. But vector's middle insertion requires shifting elements.

## How to inspect documentation

Use this repeatable process:

1. Open the official documentation for the language and version you use.
2. Confirm the container's purpose and supported value types.
3. Find the exact operation you plan to call.
4. Read its complexity, including words such as average, amortised, worst-case or logarithmic.
5. Check ordering and duplicate rules.
6. Check invalidation rules if you store iterators, references or pointers.
7. Check exceptions, return values and boundary behaviour.
8. Build a small test for assumptions that matter to your application.

Do not rely on an old blog post when current official documentation is available. Version differences can change APIs, guarantees or implementation details.

## Complexity words matter

- **Average-case:** expected cost over a stated distribution or model.
- **Worst-case:** an upper bound for the most expensive allowed input.
- **Amortised:** a bound averaged over a sequence of operations, even if individual operations sometimes cost more.
- **Constant time:** cost does not grow with input size under the stated model; it does not mean zero time.
- **Invalidation:** an iterator, pointer or reference no longer refers safely to the expected element.

For a hash map, “average constant time” does not mean every lookup is guaranteed O(1). Collisions can make an operation slower. For a dynamic array, append is often amortised O(1), but an individual append that triggers reallocation can take O(n).

## Practical exercise

For a small program that stores unique usernames and needs fast membership checks:

1. Find the official Python documentation for set.
2. Find the official C++ documentation for std::unordered_set.
3. Record whether duplicates are stored.
4. Record the stated complexity of membership testing.
5. Identify whether order is guaranteed.
6. Explain what you would use if sorted iteration became a requirement.

### Answer guidance

Both set abstractions store unique keys and support membership checks. Python set iteration order is not a sorted-order guarantee. C++ unordered containers do not maintain sorted order and describe average and worst-case complexity. If sorted iteration is required in C++, consider std::set; in Python, sort the values when producing the ordered output or use an appropriate maintained representation.

## Common mistakes

- Reading only the container name and not its contract.
- Treating average-case complexity as a worst-case guarantee.
- Assuming hash-based containers preserve sorted order.
- Ignoring iterator and reference invalidation.
- Copying complexity claims from another language or version.
- Forgetting that a documented guarantee may be weaker than a particular observed implementation.

## Summary

Documentation is part of engineering, not an optional extra. Read the exact operation, complexity qualifiers, ordering rules, invalidation behaviour and version-specific details. Select a container based on its documented contract, then test the assumptions that matter to your program.

## Key terminology

- **Library:** Reusable code supplied by a language or package.
- **Contract:** The behaviour and guarantees users can rely on.
- **Iterator:** An object used to traverse a collection.
- **Invalidation:** Loss of validity of an iterator, reference or pointer after a change.
- **Average-case complexity:** Expected cost under a stated model.
- **Worst-case complexity:** Maximum cost over allowed inputs.
- **Amortised complexity:** Cost bound averaged across a sequence of operations.
- **Container:** A library type that stores and organises values.

## Knowledge assessment

1. Why should you read the contract rather than infer behaviour from a container's name?
2. What does average O(1) mean for a hash map?
3. Why can one dynamic-array append take O(n)?
4. What is iterator invalidation?
5. Which C++ container maintains keys in sorted order: std::map or std::unordered_map?
6. Why must documentation be checked for the language version in use?

## Further reading

- Python data structures: https://docs.python.org/3/tutorial/datastructures.html
- Python built-in types: https://docs.python.org/3/library/stdtypes.html
- C++ containers library: https://en.cppreference.com/w/cpp/container
- C++ container requirements: https://eel.is/c++draft/containers
