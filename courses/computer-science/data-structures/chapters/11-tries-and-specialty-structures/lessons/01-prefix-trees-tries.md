---
lesson_id: DATA-STRUCTURES-CH11-L01
title: "Prefix Trees (Tries)"
chapter_id: DATA-STRUCTURES-CH11
course_id: DATA-STRUCTURES
status: completed
order: 1
---

# Prefix Trees (Tries)

## Why this matters

When you type the first few letters into a search box, a useful system can suggest words that begin with those letters. A phone contact search can narrow thousands of names as you type. One structure designed for this job is a **trie** (pronounced “try”).

A trie is a tree that stores strings by sharing their common prefixes. A **prefix** is the beginning part of a word: “pre” is a prefix of “prefix” and “prevent”. Instead of storing every word as an unrelated item, a trie shares the paths for letters that begin the same way.

## Learning objectives

- Explain how a trie stores words one character at a time.
- Insert, search and test prefixes in a trie.
- Implement a simple trie in Python.
- Analyse operation cost in terms of the string length.
- Identify memory trade-offs and appropriate use cases.

## Prerequisites

You should know the tree vocabulary and recursive thinking from Chapters 7 and 10. A trie is a specialised tree; it is not a binary search tree.

## The central idea

Imagine a library catalogue arranged by the first letter, then the second, then the third. Every word beginning with “ca” shares the same first two steps. A trie works similarly: each edge represents a character, and a path from the root spells a string.

![A trie storing car, cart, cat and dog, with shared prefix paths.](./01-trie-prefix-sharing.svg)

A special marker tells us that a complete word ends at a particular node. This matters because one word may be a prefix of another. For example, “car” and “cart” are both words. The node after r must be marked as the end of a word, even though another character continues from it.

## A worked example

Insert these words in order: car, cart, cat, dog.

1. Start at the root, which represents the empty prefix.
2. For car, create edges c, a, r. Mark the r node as a complete word.
3. For cart, reuse c, a, r; add t and mark the t node as a complete word.
4. For cat, reuse c and a; add t as a different child of a and mark it as a word.
5. For dog, create a separate d, o, g path and mark g as a word.

The shared c-a path is stored once. A trie does not need a separate root-to-leaf copy for every word.

## A simple Python implementation

Each node stores a dictionary of outgoing character edges and a Boolean flag indicating whether a complete word ends there.

~~~python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end_of_word = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end_of_word = True

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.is_end_of_word

    def starts_with(self, prefix):
        return self._walk(prefix) is not None

    def _walk(self, text):
        node = self.root
        for char in text:
            if char not in node.children:
                return None
            node = node.children[char]
        return node


trie = Trie()
for word in ["car", "cart", "cat", "dog"]:
    trie.insert(word)

assert trie.search("car")
assert trie.search("cart")
assert not trie.search("ca")       # path exists, but not a complete word
assert trie.starts_with("ca")
assert not trie.starts_with("cow")
~~~

The distinction between search and starts_with is essential. A path may exist for “ca” because longer words begin with those letters, but “ca” itself was never inserted as a complete word.

This implementation is case-sensitive and treats every character as a separate step. Real systems may normalise case, accents, punctuation or Unicode before insertion. Decide those rules before using a trie for user-entered text.

## Prefix suggestions

To list every word beginning with a prefix, first walk to the prefix node. Then explore its descendants and collect the characters along each path that reaches an end-of-word marker.

~~~python
def words_with_prefix(trie, prefix):
    start = trie._walk(prefix)
    if start is None:
        return []

    results = []

    def collect(node, built):
        if node.is_end_of_word:
            results.append(built)
        for char, child in sorted(node.children.items()):
            collect(child, built + char)

    collect(start, prefix)
    return results


print(words_with_prefix(trie, "ca"))  # ['car', 'cart', 'cat']
~~~

Sorting child characters makes the output predictable. Without sorting, dictionary iteration order determines the traversal order.

## Complexity and memory

Let L be the length of the input word or prefix.

- Insert: O(L) expected time with a hash-map child dictionary.
- Search: O(L) expected time.
- Prefix existence: O(L) expected time.
- Listing suggestions: O(L + output size), with additional traversal work proportional to the matching subtree.

The cost depends primarily on the number of characters, not the number of stored words. However, memory can be substantial: every distinct prefix node and its child map consumes space. A trie is attractive when many words share prefixes and prefix queries are frequent. A hash set may use less memory when the only required operation is exact whole-word lookup.

## Practical exercise

Build a trie containing: star, start, stare, stack, stone and stop.

1. Draw the shared paths.
2. Which words begin with “sta”?
3. Does “sta” count as a complete word?
4. Implement delete as an extension. Consider what happens when a node is shared by several words.
5. Add a method that returns all stored words in alphabetical order.

### Answer guidance

The words beginning with “sta” are star, start, stare and stack. The prefix “sta” is not a complete word unless it was separately inserted. Deletion must first clear the end-of-word marker, then remove nodes from the bottom upward only while they have no children and are not the end of another word. Never remove a shared prefix still needed by another word.

## Common mistakes

- Treating every leaf as the only possible word ending. A word can end at an internal node.
- Confusing prefix existence with exact-word membership.
- Deleting shared nodes that are still needed by other words.
- Claiming a trie always uses less memory than a hash set.
- Ignoring case and text-normalisation rules in user-facing search.

## Summary

A trie stores strings as character paths in a tree. Shared prefixes share nodes. An end-of-word marker distinguishes a complete stored word from a prefix that merely leads to longer words. Insert, exact search and prefix checks take time proportional to the string length, while memory depends on the number of distinct prefixes and node overhead.

## Key terminology

- **Trie:** A tree structure that stores strings through character paths.
- **Prefix:** The starting characters of a string.
- **Root:** The top node representing the empty prefix.
- **Child:** A node reached by following one outgoing character edge.
- **End-of-word marker:** A flag that records a complete stored word.
- **Prefix query:** A request for words beginning with a given sequence.
- **Subtree:** A node and all its descendants.
- **Text normalisation:** Converting text into a consistent form before storing or comparing it.

## Knowledge assessment

1. Why can the words car and cart share nodes?
2. Why does a trie need an end-of-word marker?
3. How does exact search differ from a prefix check?
4. What is the time complexity of searching for a string of length L?
5. Why can deletion be more complicated than insertion?
6. When might a hash set be preferable?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python dictionary documentation: https://docs.python.org/3/library/stdtypes.html#mapping-types-dict
- Stanford CS166 materials on advanced data structures: https://web.stanford.edu/class/cs166/
