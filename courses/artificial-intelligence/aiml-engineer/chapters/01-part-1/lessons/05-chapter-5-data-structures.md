---
lesson_id: AIML-ENGINEER-CH01-L05
title: "Data Structures"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 32
order: 5
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-5-data-structures"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Data Structures

### Learning Objectives

By the end of this chapter you will be able to:

- Work confidently with Python's four core built-in data structures

- Understand the internal implementation and time complexity of each structure

- Choose the right data structure for every situation

- Use advanced operations, methods, and patterns on each structure

- Apply data structures to real AI/ML data processing problems

- Understand memory implications of each structure

- Write professional data structure code that handles edge cases

### Introduction

Data structures are the containers that hold your data as it flows through an AI/ML system. Raw text documents, model predictions, training batches, configuration parameters, vocabulary mappings, tokenized sequences — all of these live in Python data structures at some point in their lifecycle.

Choosing the wrong data structure is one of the most common causes of slow, buggy, and hard-to-read ML code. A lookup that should take one microsecond takes one second because someone used a list instead of a set. A configuration that should be immutable gets accidentally modified because someone used a list instead of a tuple.

This chapter goes deep into Python's four core data structures — lists, tuples, sets, and dictionaries — plus strings as sequences, and collections module extras. You will understand not just how to use them but why they behave the way they do.

### Lists

A list is an ordered, mutable, heterogeneous sequence. It is the most versatile Python data structure and the one you will use most often in AI/ML code.

### Internal Implementation

Python lists are implemented as dynamic arrays. They store references (pointers) to objects, not the objects themselves. When the array fills up, Python allocates a new larger array and copies all references — this is why appending to a list is O(1) amortized but occasionally O(n).

List in memory:
[ref0][ref1][ref2][ref3][ref4][....][....][....]
  ↓     ↓     ↓     ↓     ↓
obj0  obj1  obj2  obj3  obj4

### Creating Lists

```py
# Empty list
empty = []
empty = list()

# With initial values
numbers = [1, 2, 3, 4, 5]
mixed = [42, "hello", 3.14, True, None, [1, 2]]

# From other iterables
from_range = list(range(10))
from_string = list("BERT")           # ['B', 'E', 'R', 'T']
from_tuple = list((1, 2, 3))
from_set = list({3, 1, 2})           # Order not guaranteed

# List comprehension (most Pythonic)
squares = [x**2 for x in range(10)]
even_squares = [x**2 for x in range(10) if x % 2 == 0]

# Repetition
zeros = [0] * 10
# WARNING: for nested lists, use comprehension not repetition
matrix_wrong = [[0] * 3] * 3    # All rows point to SAME list
matrix_correct = [[0] * 3 for _ in range(3)]   # Independent rows

# Demonstrate the bug
matrix_wrong[0][0] = 99
print(matrix_wrong)  # [[99,0,0],[99,0,0],[99,0,0]] — all rows changed!

matrix_correct[0][0] = 99
print(matrix_correct)  # [[99,0,0],[0,0,0],[0,0,0]] — only first row
```

### Indexing and Slicing

tokens = ["The", "quick", "brown", "fox", "jumps", "over", "the", "lazy", "dog"]

# Positive indexing (0-based from left)
print(tokens[0])     # "The"
print(tokens[4])     # "jumps"

# Negative indexing (from right)
print(tokens[-1])    # "dog"
print(tokens[-3])    # "the"

# Slicing: [start:stop:step]
# stop is EXCLUSIVE
print(tokens[1:4])   # ['quick', 'brown', 'fox']
print(tokens[:3])    # ['The', 'quick', 'brown']
print(tokens[5:])    # ['over', 'the', 'lazy', 'dog']
print(tokens[::2])   # Every other: ['The', 'brown', 'jumps', 'the', 'dog']
print(tokens[::-1])  # Reversed: ['dog', 'lazy', 'the', ...]

# Slicing creates a SHALLOW COPY
first_three = tokens[:3]
first_three[0] = "A"
print(tokens[0])     # "The" — original unchanged

# Slice assignment (in-place modification)
tokens[1:3] = ["fast", "red"]
print(tokens)        # ['The', 'fast', 'red', 'fox', 'jumps', ...]

# Delete via slice
del tokens[1:3]
print(tokens)

### List Methods — Complete Reference

data = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]

# Adding elements
data.append(7)          # Add to end — O(1) amortized
data.insert(0, 0)       # Insert at index — O(n)
data.extend([8, 9, 10]) # Add multiple — O(k)
data += [11, 12]        # Same as extend

# Removing elements
data.remove(1)          # Remove first occurrence of value — O(n)
popped = data.pop()     # Remove and return last element — O(1)
popped = data.pop(2)    # Remove and return element at index — O(n)
del data[0]             # Delete by index — O(n)
data.clear()            # Remove all elements

# Searching
data = [3, 1, 4, 1, 5, 9, 2, 6]
print(data.index(1))    # Index of first occurrence — O(n)
print(data.count(1))    # Count occurrences — O(n)
print(5 in data)        # Membership test — O(n)

# Ordering
data.sort()                          # In-place sort — O(n log n)
data.sort(reverse=True)              # Descending
data.sort(key=lambda x: abs(x-5))   # Sort by distance from 5
sorted_copy = sorted(data)           # Returns new sorted list

# Other
data.reverse()          # In-place reversal — O(n)
copy = data.copy()      # Shallow copy — O(n)
copy = data[:]          # Equivalent shallow copy

print(len(data))        # Length — O(1)
print(min(data))        # Minimum — O(n)
print(max(data))        # Maximum — O(n)
print(sum(data))        # Sum — O(n)

### Time Complexity Summary

Operation              Average    Worst
──────────────────────────────────────
Index access (list[i])  O(1)       O(1)
Append                  O(1)       O(n)  ← occasional resize
Insert at beginning     O(n)       O(n)
Delete at beginning     O(n)       O(n)
Search (in)             O(n)       O(n)
Sort                    O(n log n) O(n log n)
Length (len)            O(1)       O(1)
Slice [i:j]             O(k)       O(k)

### Deep vs Shallow Copy

```py
import copy

original = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

# Shallow copy — copies the list but not the nested objects
shallow = original.copy()
shallow[0][0] = 99      # Modifies the SHARED inner list!
print(original[0][0])   # 99 — original affected

# Deep copy — copies everything recursively
original = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
deep = copy.deepcopy(original)
deep[0][0] = 99
print(original[0][0])   # 1 — original NOT affected

# In ML: be careful with deepcopy on large objects like model weights
# Use model.state_dict() and copy.deepcopy(state_dict) patterns
```

### Lists in AI/ML

```py
# Collecting training metrics across epochs
train_losses = []
val_losses = []
learning_rates = []

num_epochs = 10
for epoch in range(1, num_epochs + 1):
    # Simulate values
    import math
    train_loss = 2.0 * math.exp(-0.3 * epoch)
    val_loss = train_loss * 1.05
    lr = 0.001 * (0.95 ** epoch)

    train_losses.append(train_loss)
    val_losses.append(val_loss)
    learning_rates.append(lr)

# Analysis
best_epoch = val_losses.index(min(val_losses)) + 1
print(f"Best epoch: {best_epoch}")
print(f"Best val loss: {min(val_losses):.4f}")
print(f"Final train loss: {train_losses[-1]:.4f}")

# Batching
def create_batches(dataset, batch_size):
    """Split dataset into batches for training"""
    return [dataset[i:i+batch_size]
            for i in range(0, len(dataset), batch_size)]

samples = list(range(100))
batches = create_batches(samples, batch_size=16)
print(f"Batches: {len(batches)}")
print(f"Last batch size: {len(batches[-1])}")
```

### Tuples

A tuple is an ordered, immutable, heterogeneous sequence. Once created, its contents cannot be changed.

### Why Immutability Matters

```py
# Tuples signal intent: "this data should not change"
RGB_RED   = (255, 0, 0)
RGB_GREEN = (0, 255, 0)
RGB_BLUE  = (0, 0, 255)

# Tuples can be used as dictionary keys (lists cannot)
color_names = {
    (255, 0, 0): "red",
    (0, 255, 0): "green",
    (0, 0, 255): "blue"
}

# Tuples can be stored in sets (lists cannot)
unique_pairs = {(1, 2), (3, 4), (1, 2)}   # {(1, 2), (3, 4)}

# Lists raise TypeError as dict keys or set elements
# {[1, 2]: "value"}   # TypeError: unhashable type: 'list'
```

### Creating Tuples

# Various creation methods
empty = ()
empty = tuple()
single = (42,)          # Comma is required for single-element tuple
single_wrong = (42)     # This is just the integer 42 in parentheses!

coordinates = (40.7128, -74.0060)   # NYC coordinates
rgb = (255, 128, 0)
model_info = ("BERT", 110_000_000, 0.921)

# From iterable
from_list = tuple([1, 2, 3])
from_range = tuple(range(5))

# Packing and unpacking
point = 3, 4            # Tuple packing (no parentheses needed)
x, y = point            # Tuple unpacking
print(x, y)             # 3, 4

# Extended unpacking
first, *middle, last = (1, 2, 3, 4, 5)
print(first)    # 1
print(middle)   # [2, 3, 4]
print(last)     # 5

# Swap using tuple packing/unpacking
a, b = 10, 20
a, b = b, a
print(a, b)     # 20, 10

### Named Tuples

Named tuples add field names to tuples, making code more readable without the overhead of a full class:

from collections import namedtuple
from typing import NamedTuple

# Classic style
ModelResult = namedtuple('ModelResult',
                         ['model_name', 'accuracy', 'loss', 'inference_ms'])

result = ModelResult("BERT", 0.921, 0.234, 12.4)

# Access by name (readable)
print(result.model_name)      # BERT
print(result.accuracy)        # 0.921

# Access by index (backward compatible with tuple)
print(result[0])              # BERT

# Convert to dict
print(result._asdict())

# Replace a field (creates new tuple)
updated = result._replace(accuracy=0.935)
print(updated)


# Modern style with type hints (Python 3.6+)
class TrainingConfig(NamedTuple):
    model_name: str
    learning_rate: float = 0.001
    epochs: int = 10
    batch_size: int = 32
    device: str = "cpu"

config = TrainingConfig(model_name="ResNet50", epochs=50)
print(config.model_name)       # ResNet50
print(config.learning_rate)    # 0.001 (default)
print(config)

### Tuples in AI/ML

```py
# Shape representation (like in NumPy/PyTorch)
image_shape = (3, 224, 224)     # (channels, height, width)
batch_shape = (32, 3, 224, 224) # (batch, channels, height, width)

# Functions returning multiple values
def compute_metrics(predictions, targets):
    """Returns multiple metrics as a named tuple"""
    Metrics = namedtuple('Metrics', ['accuracy', 'precision', 'recall', 'f1'])

    # Simulated computation
    accuracy = 0.923
    precision = 0.918
    recall = 0.929
    f1 = 2 * (precision * recall) / (precision + recall)

    return Metrics(accuracy, precision, recall, f1)

metrics = compute_metrics([], [])
print(f"F1: {metrics.f1:.4f}")
print(f"All metrics: {metrics}")

# Storing hyperparameter combinations
hyperparams = [
    (0.001, 32, 0.1),    # (lr, batch_size, dropout)
    (0.01,  64, 0.2),
    (0.0001, 16, 0.3)
]

for lr, bs, dropout in hyperparams:
    print(f"lr={lr}, batch_size={bs}, dropout={dropout}")
```

### Sets

A set is an unordered, mutable collection of unique hashable elements. Sets are implemented as hash tables, giving O(1) average-case lookup, insertion, and deletion.

### Creating Sets

```py
# Empty set — must use set(), NOT {} (that creates empty dict)
empty = set()
wrong_empty = {}    # This is an empty DICTIONARY

# With values
numbers = {1, 2, 3, 4, 5}
mixed_types = {1, "hello", 3.14, (1, 2)}   # Hashable types only
# {[1, 2]}   # TypeError — lists are not hashable

# From iterable
from_list = set([1, 2, 2, 3, 3, 3])   # {1, 2, 3} — duplicates removed
from_string = set("MISSISSIPPI")        # {'M', 'I', 'S', 'P'}
vocab = set("the quick brown fox".split())  # Unique words

# Frozenset — immutable set (can be used as dict key)
frozen = frozenset([1, 2, 3])
```

### Set Operations — Mathematical Set Theory

```py
A = {1, 2, 3, 4, 5}
B = {3, 4, 5, 6, 7}

# Union — all elements in A OR B
print(A | B)            # {1, 2, 3, 4, 5, 6, 7}
print(A.union(B))       # Same

# Intersection — elements in A AND B
print(A & B)            # {3, 4, 5}
print(A.intersection(B))

# Difference — elements in A but NOT in B
print(A - B)            # {1, 2}
print(A.difference(B))

# Symmetric difference — elements in A OR B but NOT both
print(A ^ B)            # {1, 2, 6, 7}
print(A.symmetric_difference(B))

# Subset and superset
C = {3, 4}
print(C.issubset(A))      # True — all of C is in A
print(A.issuperset(C))    # True — A contains all of C
print(A.isdisjoint({8, 9}))  # True — no common elements
```

### Set Methods

```py
vocab = {"the", "quick", "brown", "fox"}

# Adding
vocab.add("jumps")           # Add single element — O(1)
vocab.update(["over", "lazy", "dog"])  # Add multiple — O(k)

# Removing
vocab.remove("the")          # Remove element — raises KeyError if missing
vocab.discard("missing")     # Remove if present — NO error if missing
popped = vocab.pop()         # Remove and return ARBITRARY element

# Checking
print("fox" in vocab)        # O(1) — much faster than list!
print(len(vocab))

# Copying
copy = vocab.copy()
vocab.clear()
```

### Sets in AI/ML

```py
# Vocabulary building for NLP
corpus = [
    "the cat sat on the mat",
    "the dog sat on the log",
    "cats and dogs are pets"
]

# Build vocabulary
vocab = set()
for sentence in corpus:
    vocab.update(sentence.lower().split())

print(f"Vocabulary size: {len(vocab)}")
print(f"Vocabulary: {sorted(vocab)}")

# Find common words between documents (shared vocabulary)
doc1_words = set("machine learning is powerful and useful".split())
doc2_words = set("deep learning is powerful for computer vision".split())

shared = doc1_words & doc2_words
unique_to_doc1 = doc1_words - doc2_words
all_words = doc1_words | doc2_words
jaccard_similarity = len(shared) / len(all_words)

print(f"Shared words: {shared}")
print(f"Jaccard similarity: {jaccard_similarity:.3f}")


# Deduplication — extremely common in data cleaning
raw_labels = [1, 0, 1, 1, 2, 0, 2, 1, 3, 0, 3]
unique_labels = sorted(set(raw_labels))
print(f"Unique classes: {unique_labels}")
num_classes = len(unique_labels)

# Remove duplicate documents from a dataset
def deduplicate_dataset(documents):
    """Remove exact duplicate texts from a dataset"""
    seen = set()
    unique_docs = []

    for doc in documents:
        # Use text as fingerprint
        fingerprint = doc["text"].lower().strip()
        if fingerprint not in seen:
            seen.add(fingerprint)
            unique_docs.append(doc)

    removed = len(documents) - len(unique_docs)
    print(f"Removed {removed} duplicates ({removed/len(documents):.1%})")
    return unique_docs

documents = [
    {"text": "AI is amazing", "id": 1},
    {"text": "Python is great", "id": 2},
    {"text": "AI is amazing", "id": 3},   # Duplicate
    {"text": "ai is amazing", "id": 4},   # Duplicate (case-insensitive)
]

unique = deduplicate_dataset(documents)
```

### Dictionaries

A dictionary is an unordered (insertion-ordered in Python 3.7+), mutable mapping of unique keys to values. It is implemented as a hash table.

Dictionaries are perhaps the most important data structure in Python. JSON objects, model configurations, label encodings, feature maps, API responses, word-to-index mappings — virtually everything in AI/ML uses dictionaries.

### Creating Dictionaries

```py
# Literal syntax
model_config = {
    "name": "BERT-base",
    "hidden_size": 768,
    "num_layers": 12,
    "num_heads": 12,
    "vocab_size": 30522,
    "max_position_embeddings": 512,
    "dropout": 0.1
}

# dict() constructor
config = dict(name="BERT", layers=12, heads=12)

# From list of tuples
items = [("accuracy", 0.921), ("loss", 0.234), ("f1", 0.918)]
metrics = dict(items)

# Dict comprehension
word_lengths = {word: len(word) for word in ["apple", "banana", "cherry"]}
print(word_lengths)   # {'apple': 5, 'banana': 6, 'cherry': 6}

# word-to-index mapping (fundamental in NLP)
vocabulary = ["<PAD>", "<UNK>", "the", "quick", "brown", "fox"]
word_to_idx = {word: idx for idx, word in enumerate(vocabulary)}
idx_to_word = {idx: word for word, idx in word_to_idx.items()}

print(word_to_idx)
print(f"Token 'the': {word_to_idx['the']}")
print(f"Index 3: {idx_to_word[3]}")
```

### Accessing and Modifying

```py
config = {"model": "GPT-4", "tokens": 8192, "temperature": 0.7}

# Access by key — raises KeyError if missing
print(config["model"])

# .get() — returns None (or default) if key missing — SAFE
print(config.get("top_p"))           # None
print(config.get("top_p", 1.0))      # 1.0 (default)

# Check key existence
print("model" in config)             # True — O(1)
print("missing_key" in config)       # False

# Adding and modifying
config["max_tokens"] = 1000          # Add new key
config["temperature"] = 0.9          # Modify existing

# Deleting
del config["tokens"]                 # Delete — raises KeyError if missing
removed = config.pop("temperature")  # Delete and return value
removed = config.pop("missing", None)  # Safe: returns None if missing

# setdefault — set value only if key does NOT exist
config.setdefault("temperature", 0.7)   # Sets it since we deleted it
config.setdefault("temperature", 0.9)   # No effect — already exists
print(config["temperature"])             # 0.7
```

### Dictionary Methods

```py
model_stats = {
    "accuracy": 0.921,
    "precision": 0.918,
    "recall": 0.929,
    "f1": 0.923,
    "auc_roc": 0.971
}

# Iteration
for key in model_stats:               # Over keys
    print(key)

for value in model_stats.values():    # Over values
    print(value)

for key, value in model_stats.items():  # Over key-value pairs
    print(f"{key}: {value:.3f}")

# Bulk operations
keys = list(model_stats.keys())
values = list(model_stats.values())
items = list(model_stats.items())

# Merging dictionaries
defaults = {"lr": 0.001, "epochs": 10, "batch_size": 32}
overrides = {"lr": 0.0001, "epochs": 50}

# Method 1: update() — modifies in place
merged = defaults.copy()
merged.update(overrides)

# Method 2: ** unpacking — creates new dict (Python 3.5+)
merged = {**defaults, **overrides}   # overrides wins on conflicts

# Method 3: | operator (Python 3.9+)
merged = defaults | overrides

print(merged)
# {'lr': 0.0001, 'epochs': 50, 'batch_size': 32}
```

### Nested Dictionaries

```py
# Experiment tracking structure
experiments = {
    "exp_001": {
        "config": {
            "model": "BERT-base",
            "lr": 2e-5,
            "epochs": 3
        },
        "metrics": {
            "train": {"loss": 0.342, "accuracy": 0.871},
            "val":   {"loss": 0.289, "accuracy": 0.912}
        },
        "status": "completed"
    },
    "exp_002": {
        "config": {
            "model": "RoBERTa",
            "lr": 1e-5,
            "epochs": 5
        },
        "metrics": {
            "train": {"loss": 0.298, "accuracy": 0.889},
            "val":   {"loss": 0.251, "accuracy": 0.931}
        },
        "status": "completed"
    }
}

# Deep access
val_acc = experiments["exp_002"]["metrics"]["val"]["accuracy"]
print(f"exp_002 val accuracy: {val_acc:.3f}")

# Safe deep access with .get()
score = (experiments
         .get("exp_003", {})
         .get("metrics", {})
         .get("val", {})
         .get("accuracy", None))
print(f"exp_003 val accuracy: {score}")   # None — safely handled


# Find best experiment
best_exp = max(
    experiments.items(),
    key=lambda item: item[1]["metrics"]["val"]["accuracy"]
)
print(f"Best experiment: {best_exp[0]}")
print(f"Best accuracy: {best_exp[1]['metrics']['val']['accuracy']:.3f}")
```

### The collections Module

```py
from collections import defaultdict, Counter, OrderedDict, deque

# ── defaultdict ────────────────────────────────────────────────
# Automatically creates a default value for missing keys

# Without defaultdict
word_counts = {}
for word in "the cat sat on the mat the cat".split():
    if word not in word_counts:
        word_counts[word] = 0
    word_counts[word] += 1

# With defaultdict — cleaner
word_counts = defaultdict(int)
for word in "the cat sat on the mat the cat".split():
    word_counts[word] += 1   # No KeyError — defaults to 0

print(dict(word_counts))

# defaultdict with list — group items
from collections import defaultdict

label_to_samples = defaultdict(list)
dataset = [
    ("positive", "Great product"),
    ("negative", "Terrible quality"),
    ("positive", "Excellent value"),
    ("neutral", "Average product"),
    ("negative", "Poor quality")
]

for label, text in dataset:
    label_to_samples[label].append(text)

for label, texts in label_to_samples.items():
    print(f"{label}: {len(texts)} samples")


# ── Counter ────────────────────────────────────────────────────
# Count hashable objects

tokens = "the quick brown fox jumps over the lazy dog the fox".split()
token_counts = Counter(tokens)

print(token_counts)
print(token_counts.most_common(3))   # [(the, 3), (fox, 2), ...]
print(token_counts["the"])           # 3
print(token_counts["missing"])       # 0 — no KeyError

# Counter arithmetic
counter_a = Counter({"a": 3, "b": 2, "c": 1})
counter_b = Counter({"b": 1, "c": 2, "d": 3})

print(counter_a + counter_b)   # {'d': 3, 'a': 3, 'c': 3, 'b': 3}
print(counter_a - counter_b)   # {'a': 3, 'b': 1}
print(counter_a & counter_b)   # Intersection (min): {'b': 1, 'c': 1}
print(counter_a | counter_b)   # Union (max): {'a': 3, 'c': 2, 'd': 3, 'b': 2}


# ── deque ──────────────────────────────────────────────────────
# Double-ended queue — O(1) append and pop from both ends
# Lists have O(n) for insert/remove at the beginning

from collections import deque

# Sliding window of recent losses
window_size = 5
recent_losses = deque(maxlen=window_size)

all_losses = [2.1, 1.9, 1.7, 1.5, 1.4, 1.3, 1.2, 1.15, 1.1, 1.08]
for loss in all_losses:
    recent_losses.append(loss)   # Auto-removes oldest when full
    smoothed = sum(recent_losses) / len(recent_losses)
    print(f"Loss: {loss:.2f} | Smoothed: {smoothed:.3f}")

# BFS queue — O(1) popleft vs O(n) list.pop(0)
queue = deque(["node_1", "node_2", "node_3"])
queue.appendleft("node_0")    # Add to front
front = queue.popleft()       # Remove from front — O(1)
```

### Strings as Sequences

Strings are immutable sequences of Unicode characters. They share many behaviors with lists and tuples but with important differences.

### String Operations

text = "Transformers: Attention is All You Need"

# Sequence operations (same as list)
print(len(text))          # 38
print(text[0])            # T
print(text[-1])           # d
print(text[13:22])        # Attention
print(text[::-1])         # deeN uoY llA si...

# String-specific methods
print(text.upper())
print(text.lower())
print(text.title())
print(text.swapcase())

# Splitting and joining
words = text.split()          # Split on whitespace
words = text.split(": ")      # Split on delimiter
print(words)

sentence = " ".join(words)    # Join with separator

lines = "line1\nline2\nline3".splitlines()   # Split on newlines

# Searching
print(text.find("Attention"))       # Returns index or -1
print(text.index("Attention"))      # Returns index or raises ValueError
print(text.count("e"))
print(text.startswith("Trans"))     # True
print(text.endswith("Need"))        # True
print("Attention" in text)          # True

# Replacing and stripping
clean = "  hello world  ".strip()           # Remove whitespace
clean = "  hello  ".lstrip()               # Left strip
clean = "  hello  ".rstrip()               # Right strip
replaced = text.replace("All", "Everything")
translated = text.maketrans("aeiou", "12345")  # Character translation

# Validation
"123".isdigit()         # True
"hello".isalpha()       # True
"hello123".isalnum()    # True
"  ".isspace()          # True
"Hello".istitle()       # True

### String Formatting for ML Reports

```py
def format_training_report(experiment_name, metrics, config):
    """
    Professional report formatting using various string techniques.
    """
    separator = "─" * 60

    # Header
    header = f"{'TRAINING REPORT':^60}"

    # Config section
    config_lines = [f"  {k:<20} {v}" for k, v in config.items()]
    config_section = "\n".join(config_lines)

    # Metrics table
    metric_header = f"  {'Metric':<20} {'Value':>10} {'Grade':>8}"
    metric_rows = []
    for name, value in metrics.items():
        grade = "A" if value > 0.90 else "B" if value > 0.80 else "C"
        metric_rows.append(f"  {name:<20} {value:>10.4f} {grade:>8}")
    metrics_section = "\n".join(metric_rows)

    report = f"""
{separator}
{header}
{separator}
Experiment: {experiment_name}
{separator}
CONFIGURATION:
{config_section}
{separator}
METRICS:
{metric_header}
{separator.replace('─', '-')}
{metrics_section}
{separator}
"""
    return report


report = format_training_report(
    experiment_name="bert_finetuning_v3",
    metrics={"accuracy": 0.921, "precision": 0.918,
             "recall": 0.924, "f1": 0.921},
    config={"model": "BERT-base", "lr": "2e-5",
            "epochs": 3, "batch_size": 32}
)
print(report)
```

### Choosing the Right Data Structure

┌─────────────────────────────────────────────────────────┐
│          WHICH DATA STRUCTURE TO USE?                   │
├─────────────────────────────────────────────────────────┤
│  Need ordered, mutable collection?                      │
│  → List                                                 │
│                                                         │
│  Need ordered, immutable collection?                    │
│  → Tuple (use as dict key, function return)             │
│                                                         │
│  Need uniqueness? Set operations? Fast lookup?          │
│  → Set                                                  │
│                                                         │
│  Need key-value mapping?                                │
│  → Dictionary                                           │
│                                                         │
│  Need to count occurrences?                             │
│  → Counter                                              │
│                                                         │
│  Need dict with auto-default values?                    │
│  → defaultdict                                          │
│                                                         │
│  Need fast append/pop from both ends?                   │
│  → deque                                                │
│                                                         │
│  Need named fields without full class?                  │
│  → NamedTuple or namedtuple                             │
└─────────────────────────────────────────────────────────┘

### Lookup Time Comparison

```py
import time
import random

n = 100_000
data = list(range(n))
target = n - 1   # Worst case — at the end

# List lookup: O(n)
data_list = list(range(n))
start = time.perf_counter()
for _ in range(1000):
    _ = target in data_list
list_time = time.perf_counter() - start

# Set lookup: O(1)
data_set = set(range(n))
start = time.perf_counter()
for _ in range(1000):
    _ = target in data_set
set_time = time.perf_counter() - start

# Dict lookup: O(1)
data_dict = {i: True for i in range(n)}
start = time.perf_counter()
for _ in range(1000):
    _ = target in data_dict
dict_time = time.perf_counter() - start

print(f"List lookup:   {list_time:.4f}s")
print(f"Set lookup:    {set_time:.4f}s  ({list_time/set_time:.0f}x faster)")
print(f"Dict lookup:   {dict_time:.4f}s  ({list_time/dict_time:.0f}x faster)")
```

### Common Mistakes

### Using a List When You Should Use a Set

# SLOW — O(n) lookup
visited_urls = []
if url not in visited_urls:   # Searches entire list
    visited_urls.append(url)

# FAST — O(1) lookup
visited_urls = set()
if url not in visited_urls:   # Hash table lookup
    visited_urls.add(url)

### Modifying a Dictionary While Iterating

```py
config = {"a": 1, "b": 2, "c": 3, "d": 4}

# WRONG — RuntimeError in Python 3
# for key in config:
#     if config[key] < 3:
#         del config[key]

# CORRECT — iterate over a copy of keys
for key in list(config.keys()):
    if config[key] < 3:
        del config[key]

# OR build new dict
config = {k: v for k, v in config.items() if v >= 3}
```

### Confusing dict.keys(), dict.values(), dict.items()

```py
d = {"a": 1, "b": 2}

# These return VIEW OBJECTS — they reflect changes to the dict
keys_view = d.keys()
d["c"] = 3
print(keys_view)   # dict_keys(['a', 'b', 'c']) — updated!

# Convert to list if you need a snapshot
keys_snapshot = list(d.keys())
d["d"] = 4
print(keys_snapshot)   # ['a', 'b', 'c'] — not updated
```

### Interview Questions

### Beginner Level

What is the difference between a list and a tuple?

Both are ordered sequences. A list is mutable — elements can be added, removed, or changed after creation. A tuple is immutable — once created, it cannot be modified. Tuples are faster and use less memory than lists. Tuples can be used as dictionary keys and set elements; lists cannot. Use tuples when the data should not change (coordinates, RGB values, function return of multiple values) and lists when you need to modify the collection.

What makes a dictionary key valid?

A dictionary key must be hashable — it must implement __hash__() and __eq__() methods, and its hash value must not change during its lifetime. Immutable types (int, float, str, tuple, frozenset) are hashable and valid as keys. Mutable types (list, dict, set) are not hashable and cannot be used as keys.

What is the time complexity of in for lists vs sets vs dicts?

For lists, in is O(n) — Python must check each element one by one. For sets and dictionary keys, in is O(1) average case — Python computes the hash of the target value and directly looks up the hash table bucket. This makes sets and dicts dramatically faster for membership testing on large collections.

### Intermediate Level

How does Python's dict maintain insertion order?

Since Python 3.7, dictionaries are guaranteed to maintain insertion order as part of the language specification. This is implemented using a combination of a hash table for O(1) lookups and a compact array that stores key-value pairs in insertion order. Before Python 3.7, you needed collections.OrderedDict for ordered behavior.

What is the difference between dict.copy() and copy.deepcopy(dict)?

dict.copy() creates a shallow copy — a new dictionary object with the same key-value references. If values are mutable objects (lists, other dicts), both the original and the copy point to the same objects, so modifying a nested object affects both. copy.deepcopy() recursively copies all nested objects, creating completely independent copies. For flat dicts with immutable values, shallow copy is sufficient. For nested structures like experiment configs, deepcopy is safer.

When would you use defaultdict over a regular dict?

Use defaultdict when you are building a collection where you will be accessing or modifying values for keys that may not yet exist, and you want a sensible default value rather than a KeyError. Common use cases: counting (default int → 0), grouping (default list → []), building graphs (default set → empty set). It eliminates the if key not in dict: dict[key] = default_value boilerplate.

### Advanced Level

Explain how Python's hash table works and why worst-case dict lookup is O(n).

Python dictionaries use open addressing with pseudo-random probing. When inserting a key, Python computes hash(key) % table_size to find a slot. If the slot is occupied (collision), Python probes other slots using a pseudo-random sequence until an empty slot is found. For lookup, the same process finds the key or confirms absence. With a good hash function and low load factor (Python maintains load factor < 2/3), collisions are rare and average lookup is O(1). However, if all keys hash to the same value (adversarial input or poor hash function), every lookup probes all n occupied slots — O(n) worst case. This is why Python randomizes hash seeds between runs (PYTHONHASHSEED).

### Practical Exercises

Exercise 1: Write a function flatten(nested_list) that takes an arbitrarily deep nested list and returns a flat list. Example: flatten([1, [2, [3, [4]], 5]]) → [1, 2, 3, 4, 5].

Exercise 2: Given a list of dictionaries representing ML experiments (each with name, accuracy, training_time), write a function that groups experiments by performance tier: "excellent" (≥0.95), "good" (0.85-0.95), "needs_work" (<0.85). Return a defaultdict(list).

```py
Exercise 3: Write a function top_k_words(text, k) that returns the k most common words in a text, excluding stopwords. Use Counter. Stopwords: {"the", "a", "an", "is", "are", "was", "were", "in", "on", "at", "to", "of"}.
```

Exercise 4: Implement a simple vocabulary builder class using only dictionaries and sets. It should support: add_token(token), get_id(token), get_token(id), __len__(), and save_to_file(path) / load_from_file(path) using JSON.

```py
Exercise 5: Write a function merge_configs(*configs) that merges any number of configuration dictionaries. Later configs override earlier ones, but nested dictionaries should be merged recursively (not replaced). Example: merging {"db": {"host": "localhost", "port": 5432}} and {"db": {"port": 5433}} should produce {"db": {"host": "localhost", "port": 5433}}.
```

### Mini Project: Dataset Statistics Analyzer

```py
# dataset_analyzer.py
# Comprehensive dataset analysis using all four core data structures
# Produces a full statistical report on any list-of-dict dataset

from collections import Counter, defaultdict
from typing import List, Dict, Any, Optional
import json


def analyze_dataset(records: List[Dict[str, Any]]) -> Dict:
    """
    Analyze a dataset and produce comprehensive statistics.

    Args:
        records: List of dictionaries representing data records

    Returns:
        Dictionary containing full analysis results
    """
    if not records:
        return {"error": "Empty dataset"}

    total = len(records)
    all_keys = set()
    key_presence = Counter()
    type_distribution = defaultdict(Counter)
    value_distribution = defaultdict(Counter)
    numeric_stats = defaultdict(list)
    missing_by_field = defaultdict(int)

    # ── Pass 1: Collect all information ──────────────────────────
    for record in records:
        all_keys.update(record.keys())

        for key, value in record.items():
            key_presence[key] += 1

            # Track type distribution
            type_name = type(value).__name__
            type_distribution[key][type_name] += 1

            # Handle missing / None
            if value is None or value == "" or value == []:
                missing_by_field[key] += 1
                continue

            # Track value distribution for categorical fields
            if isinstance(value, (str, bool, int)) and not isinstance(value, bool):
                if isinstance(value, str) and len(value) < 50:
                    value_distribution[key][str(value)] += 1
                elif isinstance(value, int) and value < 1000:
                    value_distribution[key][str(value)] += 1

            # Collect numeric values
            if isinstance(value, (int, float)) and not isinstance(value, bool):
                numeric_stats[key].append(float(value))

    # ── Pass 2: Compute statistics ────────────────────────────────
    field_stats = {}
    for key in sorted(all_keys):
        present = key_presence[key]
        missing = total - present + missing_by_field.get(key, 0)

        stats = {
            "present": present,
            "missing": missing,
            "missing_pct": round(missing / total * 100, 2),
            "coverage": round(present / total * 100, 2),
            "types": dict(type_distribution[key]),
            "dominant_type": type_distribution[key].most_common(1)[0][0]
                             if type_distribution[key] else "unknown"
        }

        # Add numeric statistics if applicable
        if key in numeric_stats and numeric_stats[key]:
            values = numeric_stats[key]
            values_sorted = sorted(values)
            n = len(values)

            stats["numeric"] = {
                "count": n,
                "min": round(min(values), 6),
                "max": round(max(values), 6),
                "mean": round(sum(values) / n, 6),
                "median": round(values_sorted[n // 2], 6),
                "range": round(max(values) - min(values), 6),
                "std": round(
                    (sum((v - sum(values)/n)**2 for v in values) / n) ** 0.5,
                    6
                )
            }

        # Add top values for categorical fields
        if key in value_distribution and value_distribution[key]:
            top_values = value_distribution[key].most_common(5)
            stats["top_values"] = [
                {"value": v, "count": c,
                 "pct": round(c / total * 100, 1)}
                for v, c in top_values
            ]
            stats["unique_count"] = len(value_distribution[key])

        field_stats[key] = stats

    # ── Dataset-level summary ────────────────────────────────────
    complete_records = sum(
        1 for r in records
        if all(r.get(k) not in (None, "", []) for k in all_keys)
    )

    summary = {
        "total_records": total,
        "total_fields": len(all_keys),
        "complete_records": complete_records,
        "completeness": round(complete_records / total * 100, 2),
        "fields": sorted(all_keys)
    }

    return {"summary": summary, "fields": field_stats}


def print_analysis_report(analysis: Dict) -> None:
    """Print a formatted analysis report"""

    if "error" in analysis:
        print(f"Error: {analysis['error']}")
        return

    summary = analysis["summary"]
    fields = analysis["fields"]

    print("\n" + "═" * 65)
    print("  DATASET ANALYSIS REPORT")
    print("═" * 65)
    print(f"  Total Records:     {summary['total_records']:,}")
    print(f"  Total Fields:      {summary['total_fields']}")
    print(f"  Complete Records:  {summary['complete_records']:,} "
          f"({summary['completeness']}%)")
    print(f"  Fields: {', '.join(summary['fields'])}")

    print("\n" + "─" * 65)
    print("  FIELD-LEVEL ANALYSIS")
    print("─" * 65)

    for field_name, stats in fields.items():
        print(f"\n  📊 {field_name.upper()}")
        print(f"     Coverage:  {stats['coverage']}% "
              f"| Missing: {stats['missing']} ({stats['missing_pct']}%)")
        print(f"     Type:      {stats['dominant_type']} "
              f"| Types: {stats['types']}")

        if "numeric" in stats:
            num = stats["numeric"]
            print(f"     Range:     [{num['min']} → {num['max']}]")
            print(f"     Mean:      {num['mean']} | Median: {num['median']}")
            print(f"     Std Dev:   {num['std']}")

        if "top_values" in stats:
            print(f"     Unique:    {stats['unique_count']}")
            print(f"     Top values:")
            for item in stats["top_values"][:3]:
                bar = "█" * int(item["pct"] / 5)
                print(f"       {str(item['value']):<15} {item['count']:>4} "
                      f"({item['pct']:>5.1f}%) {bar}")

    print("\n" + "═" * 65)


# ── Sample Usage ─────────────────────────────────────────────────

if __name__ == "__main__":
    # Simulate a real ML dataset
    import random

    random.seed(42)

    sentiments = ["positive", "negative", "neutral"]
    categories = ["technology", "sports", "politics", "entertainment", None]
    sample_texts = [
        "Great product, highly recommend!",
        "Terrible experience, never again",
        "It was okay, nothing special",
        "Absolutely amazing quality",
        "Poor customer service",
        None,  # Missing
        "",    # Empty
        "Best purchase of the year"
    ]

    dataset = []
    for i in range(200):
        dataset.append({
            "id": i + 1,
            "text": random.choice(sample_texts),
            "sentiment": random.choice(sentiments),
            "category": random.choice(categories),
            "confidence": round(random.uniform(0.5, 1.0), 4)
                          if random.random() > 0.1 else None,
            "word_count": random.randint(3, 50)
                          if random.random() > 0.05 else None,
            "is_verified": random.choice([True, False])
        })

    # Analyze and print
    analysis = analyze_dataset(dataset)
    print_analysis_report(analysis)

    # Save analysis to JSON
    with open("dataset_analysis.json", "w") as f:
        json.dump(analysis, f, indent=2)
    print("\n  ✓ Analysis saved to dataset_analysis.json")
```

### Chapter Summary

- Lists are ordered, mutable dynamic arrays — O(1) append, O(n) search and insert-at-start

- Tuples are ordered, immutable sequences — use when data should not change, as dict keys, or for function multiple returns

- Sets are unordered hash tables of unique elements — O(1) lookup, perfect for deduplication and membership testing

- Dictionaries are ordered hash-table key-value mappings — O(1) lookup/insert, the backbone of Python data handling

- list * n for nested lists creates aliases — always use list comprehension for independent rows

- copy() is shallow — for nested mutable structures use copy.deepcopy()

- dict.get(key, default) is safer than dict[key] for missing keys

- defaultdict, Counter, deque, and NamedTuple from collections extend the core four for specific use cases

- For membership testing on large collections, always prefer set or dict over list

- Never modify a list or dictionary while iterating over it

### Cheat Sheet

```py
# LIST
lst = [1, 2, 3]
lst.append(4)         # O(1) add to end
lst.insert(0, 0)      # O(n) insert at index
lst.pop()             # O(1) remove last
lst.pop(i)            # O(n) remove at index
lst.remove(val)       # O(n) remove first occurrence
lst.sort()            # O(n log n) in-place
sorted(lst)           # O(n log n) new list
lst[1:3]              # Slice (shallow copy)
lst[::-1]             # Reverse

# TUPLE
t = (1, 2, 3)
a, b, c = t           # Unpacking
first, *rest = t      # Extended unpacking

# SET
s = {1, 2, 3}
s.add(4)              # O(1)
s.discard(val)        # O(1) — no error if missing
s.remove(val)         # O(1) — KeyError if missing
A | B   # Union
A & B   # Intersection
A - B   # Difference
A ^ B   # Symmetric difference

# DICT
d = {"key": "value"}
d.get("key", default) # Safe access
d.setdefault("k", v)  # Set only if missing
d.update(other)       # Merge (in-place)
{**d1, **d2}          # Merge (new dict)
d.items()             # Key-value pairs
d.keys() / d.values() # Views

# COLLECTIONS
from collections import Counter, defaultdict, deque
Counter(iterable)                  # Count elements
defaultdict(int/list/set)         # Auto-default
deque(maxlen=n)                   # Fixed-size queue
```

### Revision Notes

- List: ordered, mutable, O(n) search — use for sequences that change

- Tuple: ordered, immutable, hashable — use for fixed data, dict keys, multiple returns

- Set: unordered, unique, O(1) lookup — use for deduplication and fast membership

- Dict: key-value mapping, O(1) lookup — use for mappings and configuration

- All Python containers store references, not values — mutation affects all references

- Shallow copy (copy(), [:]) only copies the top level

- Deep copy (copy.deepcopy()) copies all nested levels recursively

- Counter, defaultdict, deque solve specific patterns cleanly

- Dict maintains insertion order since Python 3.7

### Further Reading

- Python Docs — Data Structures: https://docs.python.org/3/tutorial/datastructures.html

- Python Docs — collections module: https://docs.python.org/3/library/collections.html

- Time Complexity: https://wiki.python.org/moin/TimeComplexity

- Real Python — Dictionaries: https://realpython.com/python-dicts/

### Assignment

Build a Token Frequency Analyzer for NLP preprocessing:

- Accept a list of raw text documents

- Build a word frequency Counter across all documents

- Build a document frequency dictionary (how many documents each word appears in)

- Compute TF-IDF scores manually using only Python data structures (no NumPy)

- Return the top-k terms by TF-IDF for each document

- Build a vocabulary (word → index mapping) from words appearing in at least min_df documents

- Convert each document to a bag-of-words vector (list of counts indexed by vocabulary)

- Save the vocabulary and vectors to a JSON file

This exercise combines all four data structures in a realistic NLP preprocessing task.

