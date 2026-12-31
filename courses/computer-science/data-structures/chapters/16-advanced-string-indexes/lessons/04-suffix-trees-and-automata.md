---
lesson_id: DATA-STRUCTURES-CH16-L04
title: "Suffix Trees and Suffix Automata"
chapter_id: DATA-STRUCTURES-CH16
course_id: DATA-STRUCTURES
status: completed
order: 4
difficulty: advanced
estimated_minutes: 45
---

# Suffix Trees and Suffix Automata

## Why this matters

Suffix arrays store the order of suffixes in a compact array. Sometimes an application needs a richer representation of how substrings branch and repeat. Two important structures provide that view: the **suffix tree** and the **suffix automaton**.

Both are built from one text and both represent information about its substrings, but they organise it differently. A suffix tree is a compressed trie of all suffixes. A suffix automaton is a directed acyclic state machine that recognises the substrings of a text. This lesson explains their shapes, the role of suffix links and the kinds of questions each structure makes easier.

The goal is to understand the data models and their trade-offs. Full production implementations involve subtle construction invariants, so this lesson uses small, carefully labelled diagrams and traces rather than hiding the complexity behind a large code listing.

## Learning objectives

- Explain how a suffix tree is related to a suffix trie.
- Explain why a unique terminal symbol is added when representing every suffix explicitly.
- Distinguish explicit nodes from compressed edge labels.
- Explain what a suffix link represents.
- Describe how a suffix automaton groups substrings by end-position behaviour.
- Explain the role of transitions and suffix links in a suffix automaton.
- Compare suffix trees, suffix arrays and suffix automata by representation and use case.

## Prerequisites

You should understand tries, suffixes, suffix arrays and LCP values. The earlier lessons established that every substring is a prefix of one or more suffixes.

## From suffix trie to suffix tree

Imagine inserting every suffix of a text into an ordinary trie. Every suffix starts at one text position, and every path from the root spells a suffix. Because all substrings are prefixes of suffixes, every substring can be followed as a path in the trie.

The problem is size. If we store every suffix character as a separate edge, the trie can require O(n²) character-level storage. A **suffix tree** compresses every path through a node that has only one child. Instead of storing one edge per character, it stores one edge labelled by a whole substring.

For example, use the text aba and append a terminal symbol that does not occur in the original text:

~~~text
aba$
ba$
a$
$
~~~

The terminal symbol makes the end of each suffix explicit. In a real implementation, it must be selected or represented so that it cannot be confused with an ordinary input character. For a Unicode text-processing system, an out-of-band integer sentinel is often safer than assuming that a visible punctuation symbol never occurs.

The compact suffix tree for this small example has a root branch labelled a. After that first character, one suffix continues with ba$ and another ends with $. The other root branches are ba$ and $. A whole run of characters is represented by one edge label.

![A compressed suffix tree stores whole edge-label substrings and branches where suffixes diverge.](./07-suffix-tree-compression.svg)

A suffix tree has O(n) nodes and edges. In standard constructions, edge labels are typically represented as ranges into the original text rather than copied strings. This is important: storing every edge label as a new string could waste memory and undermine the compact representation.

## Suffix links

A suffix tree contains internal nodes that represent repeated prefixes of multiple suffixes. A **suffix link** connects an internal node representing a string aX to the node representing X, where the first character a has been removed.

For example, an internal path label of ana may link to the node for na, if that node is an explicit internal node in the tree. The exact links depend on the tree and the text.

Suffix links help construction algorithms avoid restarting from the root after every extension. They are also useful in algorithms that move between related repeated contexts. They are not ordinary parent pointers: a parent link removes a final edge segment from the path, while a suffix link removes the first character from the represented path label.

## How a suffix automaton represents substrings

A suffix automaton takes a different approach. It is a deterministic acyclic automaton whose paths from the initial state spell substrings of the text. It does not create one separate state for every substring. Instead, it groups substrings that have the same set of ending positions in the original text.

Each state stores information such as:

- the length of the longest substring represented by that state;
- a suffix link to a state representing a shorter suffix class;
- transitions labelled by characters that extend a represented substring.

The suffix link of a state points toward the state for its longest proper suffix that belongs to a different end-position class. When a new character is appended to the text, a construction algorithm adds or redirects transitions and may create a clone state to preserve the automaton's invariants.

![A suffix automaton uses labelled transitions to extend substrings and suffix links to connect related suffix classes.](./08-suffix-automaton-states.svg)

A suffix automaton for a text of length n has O(n) states and O(n) transitions under the standard construction, with a constant-alphabet or suitably bounded transition representation. For a text of length n ≥ 2, the number of states is at most 2n − 1; a one-character text has two states (the initial state and one accepting state). These bounds explain why it can represent all substrings without one state per substring.

## A mathematical use: counting distinct substrings

A useful property of suffix automata is that they can count the number of distinct substrings without listing all of them.

For each non-initial state v, let len(v) be the maximum length associated with that state, and let link(v) be its suffix link. The number of new distinct substrings contributed by that state is:

~~~text
len(v) - len(link(v))
~~~

Adding this contribution over all non-initial states counts every distinct substring exactly once.

Why does this work? A state represents a range of substring lengths. Its shortest represented length is one greater than the maximum length of its suffix-link state. Its longest represented length is len(v). Therefore the number of lengths in that interval is the difference shown above.

This formula is useful in algorithm design, but it relies on the suffix automaton's end-position equivalence classes being constructed correctly. It is not a formula that can be applied to an arbitrary graph.

## Compare the two structures

| Property | Suffix tree | Suffix automaton |
|---|---|---|
| Main representation | Compressed trie of suffixes | Directed acyclic automaton |
| What is stored | Branching paths and edge-label ranges | States, transitions and suffix links |
| Natural viewpoint | Where suffixes branch | Which substrings share end-position behaviour |
| Typical strengths | Pattern matching, repeated contexts, suffix-based queries | Substring membership, distinct-substring counting, occurrence-related queries |
| Construction complexity | Linear-time algorithms exist under standard assumptions | Linear-time online construction exists for suitable transition handling |
| Implementation difficulty | High | High; clones and transition invariants require care |

Suffix arrays are often simpler to store and serialise. Suffix trees provide an explicit branching structure. Suffix automata are especially attractive for substring properties that can be expressed through their states and links. No structure is best for every workload.

## Why this lesson does not provide a full implementation

A short suffix-tree implementation that omits edge splitting, active-point management, suffix links or terminal-symbol rules would be misleading. Ukkonen's suffix-tree construction and the standard online suffix-automaton construction are algorithmically rich topics. A professional codebase should use a tested implementation or implement the complete algorithm with invariant-focused tests.

You can still test your understanding with a small brute-force reference:

~~~python
def distinct_substrings_bruteforce(text):
    return {
        text[start:end]
        for start in range(len(text))
        for end in range(start + 1, len(text) + 1)
    }


print(len(distinct_substrings_bruteforce("ababa")))
# 9
~~~

This method is intentionally slow and stores many strings. It is useful for validating the answer of an advanced suffix-automaton implementation on small inputs.

## Practical exercises

1. Write all suffixes of aba$ and explain what the terminal symbol achieves.
2. Draw the compressed suffix-tree fragment described in the lesson.
3. Explain the difference between a parent edge and a suffix link.
4. Describe what a suffix-automaton state represents.
5. Use the brute-force function to count the distinct substrings of aba and ababa.
6. Explain why a suffix automaton needs clone states during some extensions.

### Answer guidance

The distinct non-empty substrings of aba are a, b, ab, ba and aba, giving five. For ababa, the distinct substrings are a, b, ab, ba, aba, bab, abab, baba and ababa, giving nine. A terminal symbol makes each suffix end at an explicit point. A suffix link removes the first character from the represented string, while a parent edge describes how a path is extended from the root. Clone states allow the automaton to separate end-position classes that would otherwise be incorrectly merged.

## Common mistakes

- Confusing a suffix tree with a plain trie containing the original text only once.
- Forgetting the terminal-symbol requirement when all suffixes must end explicitly.
- Copying long edge-label strings instead of storing ranges into the original text.
- Treating suffix links as ordinary parent links.
- Assuming a suffix automaton has one state for every substring.
- Applying the distinct-substring formula to arbitrary graph states rather than a valid suffix automaton.
- Presenting an incomplete construction algorithm as production-ready code.

## Summary

A suffix tree compresses the trie of all suffixes by storing whole substrings on edges. A suffix automaton groups substrings by their end-position behaviour and represents extensions with labelled transitions and suffix links. Both use O(n)-scale representations, but their states and operations mean different things. Their construction invariants are important enough that production implementations should be complete and tested.

## Key terminology

- **Suffix tree:** a compressed trie of all suffixes of a text.
- **Terminal symbol:** a unique marker that makes suffix endings explicit.
- **Compressed edge:** an edge labelled by a sequence rather than one character.
- **Suffix link:** a link from a represented string to the state or node associated with the string after removing its first character.
- **Suffix automaton:** an acyclic automaton representing all substrings of a text.
- **End-position class:** the set of text positions where a represented substring can end.
- **Clone state:** a state created during suffix-automaton construction to preserve end-position distinctions.

## Knowledge assessment

1. Why can an uncompressed suffix trie require quadratic space?
2. What does path compression remove?
3. Why are edge labels often stored as ranges into the source text?
4. What does a suffix link remove from the represented string?
5. What does a suffix-automaton state group together?
6. What are clone states used for?
7. How does a suffix automaton count distinct substrings?
8. Which structure would you investigate for a compact sorted index of starting positions, and which for state-based substring counting?

## Further reading

- CP-Algorithms, Suffix Automaton: https://cp-algorithms.com/string/suffix-automaton.html
- CP-Algorithms, Suffix Array: https://cp-algorithms.com/string/suffix-array.html
- Ukkonen, E. (1995), “On-line construction of suffix trees,” Algorithmica, 14, 249–260.
- Gusfield, Dan. *Algorithms on Strings, Trees, and Sequences*. Cambridge University Press.
