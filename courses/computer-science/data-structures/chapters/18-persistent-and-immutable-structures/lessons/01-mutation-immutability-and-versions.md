---
lesson_id: DATA-STRUCTURES-CH18-L01
title: "Mutation, Immutability and Versions"
chapter_id: DATA-STRUCTURES-CH18
course_id: DATA-STRUCTURES
status: completed
order: 1
difficulty: advanced
estimated_minutes: 40
---

# Mutation, Immutability and Versions

## Why this matters

Think about an editor with an undo button. When a user deletes a paragraph, the application must still know what the document looked like before the deletion. A normal mutable list or tree may overwrite the old state. The application can copy the entire document before each edit, but that can use a lot of memory. A persistent data structure offers another approach: preserve earlier states while sharing the parts that did not change.

This lesson establishes the vocabulary. The most important distinction is between changing an object and creating a new version that reuses safe, unchanged structure.

![Mutation overwrites the current value while an immutable update creates a separate value.](./01-mutation-versus-immutability.svg)

## Learning objectives

- Distinguish mutation from immutable updates.
- Explain what makes a data structure persistent.
- Compare ephemeral, partially persistent and fully persistent structures.
- Describe structural sharing and identify its safety requirements.

## Mutation: update the existing object

A mutable data structure allows an operation to change the structure that already exists. For example, a dynamic array may replace the value at index 2. A linked list may redirect a next reference. A binary search tree may update a node or reconnect child pointers.

The advantage is that the change can be small. Replacing one array value is normally O(1). But the old value is gone unless the program recorded it separately. Any code holding a reference to the same mutable object sees the new state. This can be surprising when several components expect to read the old state.

Mutation is not automatically bad. It is often the simplest and fastest choice when the application only needs the latest state and can control access. The problem appears when the design requires stable historical views.

## Immutability: create a new value

An immutable object cannot be changed after it is created. An update operation returns a new object rather than altering the existing object. If a program stores a reference to the original value, that reference continues to represent the old state.

Immutability simplifies reasoning because a value cannot quietly change underneath a reader. It is useful for caching, concurrent reads, event processing and state comparison. However, immutability alone does not guarantee efficiency. A naive update might copy every element into a new array. If the structure contains one million elements and only one changes, copying all one million values may be wasteful.

There is also a subtle distinction between shallow and deep immutability. A frozen Python record prevents assigning to its fields, but a field may still reference a mutable list. If the list is changed through another reference, the apparent immutable record can expose changed data. A persistent structure must either store immutable values, defensively copy mutable payloads, or clearly define ownership so that shared data is never mutated.

![Version roots preserve earlier values and can branch when updates are allowed from any version.](./02-persistence-version-timeline.svg)

## Persistence: retain old versions

A data structure is **persistent** when an update creates a new version while previous versions remain available. Think of each version as a root reference into a collection of nodes. The root identifies the state; nodes are the internal building blocks.

An **ephemeral** data structure only exposes its current version. It can be mutable or internally copy data, but older versions are not part of its interface.

A **partially persistent** structure permits queries against old versions, but updates are allowed only from the newest version. Its history forms a line: version 0 creates version 1, then version 2, and so on.

A **fully persistent** structure allows an update to start from any retained version. The history can branch. For example, an experiment may create two different configurations from the same baseline. Both branches can remain valid.

Some advanced systems discuss **confluent persistence**, where two versions can be combined into a new version. That is a more demanding capability and is outside the implementations in this chapter.

## Structural sharing: avoid copying everything

Suppose a linked list contains A → B → C. A new version that prepends X can be represented as X → A → B → C. Only the X node is new; the tail beginning at A is shared with the old version. Both roots point into the same unchanged nodes.

This is **structural sharing**. It reduces copying because unchanged parts are reused. It is safe only when shared nodes are treated as immutable. If the new version changed B in place, the old version would also appear to change. That would break persistence.

The same idea works in trees. If an update changes a leaf, create new nodes along the path from the root to that leaf. Every sibling subtree that was not changed can be shared. The old root still reaches the old path; the new root reaches the new path and reused siblings.

## A small immutable value example

A tuple is a simple immutable sequence in Python. An update can produce a new tuple using slicing and concatenation:

```python
original = ("draft", "review", "publish")
updated = original[:1] + ("approve",) + original[2:]

print(original)  # ('draft', 'review', 'publish')
print(updated)   # ('draft', 'approve', 'publish')
```

This example is immutable, but it does not demonstrate efficient structural sharing of the tuple's internal storage. It creates a new tuple. Persistent linked structures and trees can share nodes explicitly, which is what the next lessons implement.

## When persistence is useful

A text editor can retain document roots for undo history. A compiler can keep an earlier symbol-table version while exploring a branch of analysis. A configuration service can let a request use one stable snapshot while a newer configuration is published. A persistent segment tree can answer a query about an earlier array state without reconstructing the entire array.

The benefit increases when versions share most of their data and many versions must remain readable. If only the latest state is needed, ordinary mutation may be simpler. If every update changes nearly everything, sharing may be small and full copying may be competitive.

## Common mistakes

- Assuming every immutable object is automatically persistent and efficient.
- Sharing a node that can still be mutated through another reference.
- Confusing partial persistence with full persistence.
- Copying the entire structure when only a short path changed.
- Keeping every version root forever, then wondering why memory grows.
- Claiming persistence makes updates free; new nodes and bookkeeping still have a cost.

## Exercises with answer guidance

1. A structure allows reads of versions 0, 1 and 2, but only version 2 can be updated. What kind of persistence is this? **Guidance:** partial persistence.
2. An application creates two new versions from version 1. What capability does it need? **Guidance:** full persistence, because updates can branch from a non-latest version.
3. Why must shared nodes be immutable? **Guidance:** mutating one shared node would alter the apparent contents of every version that reaches it.
4. Does a frozen record containing a list guarantee deep immutability? **Guidance:** no; the list can still be mutated through a reference.

## Knowledge check

- What is the defining property of a persistent data structure? **Answer:** an update creates a new version while old versions remain available.
- What does structural sharing reuse? **Answer:** unchanged nodes or substructures that are safe to share.
- What makes a structure fully persistent? **Answer:** an update may start from any retained version, so version history can branch.

## Summary

Mutation changes the current object. Immutability creates new values. Persistence adds a history guarantee: older versions remain valid after updates. Structural sharing makes that history more memory-efficient by reusing unchanged nodes. The design works only when shared data is not mutated unexpectedly, and its memory cost depends on which versions remain reachable.

## Key terminology

- **Mutation:** changing an existing object or structure.
- **Immutability:** a property that prevents an object from being changed after creation.
- **Persistence:** retaining access to older versions after updates.
- **Ephemeral structure:** a structure whose interface exposes only the current state.
- **Partial persistence:** old versions can be queried, but only the newest version can be updated.
- **Full persistence:** any retained version can be used as the starting point for a new update.
- **Structural sharing:** reusing unchanged nodes between versions.
- **Root:** a reference that identifies one version of a tree or linked structure.

## Further reading

- Driscoll et al., “Making Data Structures Persistent,” 1989.
- Okasaki, Purely Functional Data Structures, 1998.
- Python documentation, “Data model”: https://docs.python.org/3/reference/datamodel.html
