---
lesson_id: AIML-ENGINEER-CH01-L09
title: "Advanced Python for AI/ML"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 43
order: 9
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-9-advanced-python-for-ai-ml"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Advanced Python for AI/ML

### Learning Objectives

By the end of this chapter you will be able to:

- Use iterators and generators to build memory-efficient data pipelines

- Create custom context managers for resource management

- Apply all forms of comprehensions fluently and appropriately

- Understand functional programming concepts and apply them in Python

- Use type hints and annotations to write self-documenting, tooling-friendly code

- Work with dataclasses for clean data modeling

- Use enums for representing fixed sets of values

- Understand Python's concurrency model: threading, multiprocessing, and asyncio

- Profile and optimize Python code for AI/ML workloads

### Introduction

The previous chapters gave you Python's fundamentals. This chapter covers the advanced features that separate Python beginners from Python engineers. These are the features you will see constantly in production AI/ML codebases — in PyTorch's data loading system, in LangChain's chain architecture, in FastAPI's async request handling, in HuggingFace's dataset streaming.

Understanding these features does not just make you a better Python programmer. It gives you the ability to read and extend the frameworks you depend on, write code that scales to large datasets, build APIs that handle concurrent requests, and design systems that are both fast and maintainable.

### Iterators and Generators

### The Iterator Protocol

Python's for loop works with any object that implements the iterator protocol — two methods: __iter__() and __next__().

```py
# What a for loop actually does under the hood
data = [1, 2, 3]

# Python translates this:
for item in data:
    print(item)

# Into this:
iterator = iter(data)       # Calls data.__iter__()
while True:
    try:
        item = next(iterator)   # Calls iterator.__next__()
        print(item)
    except StopIteration:
        break


# Building a custom iterator class
class EpochIterator:
    """
    Iterates over training data in epochs.
    Demonstrates the iterator protocol directly.
    """
    
    def __init__(self, data: list, num_epochs: int):
        self._data = data
        self._num_epochs = num_epochs
        self._current_epoch = 0
        self._current_idx = 0
    
    def __iter__(self):
        """Returns self — this object IS the iterator"""
        return self
    
    def __next__(self):
        """Returns next item or raises StopIteration"""
        if self._current_epoch >= self._num_epochs:
            raise StopIteration
        
        if self._current_idx >= len(self._data):
            self._current_epoch += 1
            self._current_idx = 0
            if self._current_epoch >= self._num_epochs:
                raise StopIteration
        
        item = self._data[self._current_idx]
        self._current_idx += 1
        return {
            "epoch": self._current_epoch + 1,
            "item": item,
            "step": self._current_epoch * len(self._data) + self._current_idx
        }
    
    def __len__(self):
        return len(self._data) * self._num_epochs


data = ["batch_0", "batch_1", "batch_2"]
for sample in EpochIterator(data, num_epochs=2):
    print(f"Epoch {sample['epoch']}, Step {sample['step']}: {sample['item']}")
```

### Iterable vs Iterator

# KEY DISTINCTION
# Iterable: has __iter__() — can be looped over (list, tuple, str, dict)
# Iterator: has both __iter__() AND __next__() — produces values one at a time

# A list is ITERABLE but NOT an iterator
my_list = [1, 2, 3]
print(hasattr(my_list, '__iter__'))    # True
print(hasattr(my_list, '__next__'))    # False

# Getting an iterator FROM an iterable
my_iter = iter(my_list)
print(hasattr(my_iter, '__iter__'))    # True
print(hasattr(my_iter, '__next__'))    # True

print(next(my_iter))   # 1
print(next(my_iter))   # 2
print(next(my_iter))   # 3
# next(my_iter)        # StopIteration!

# You can iterate a list multiple times (creates new iterator each time)
for x in my_list: pass
for x in my_list: pass   # Works fine

# An iterator is exhausted after one pass
my_iter = iter(my_list)
for x in my_iter: pass
for x in my_iter: pass   # Nothing — iterator is exhausted!

### Generator Functions

A generator function uses yield instead of return. Calling it returns a generator object — an iterator that computes values lazily.

```py
# Regular function — computes all values, stores in memory
def get_batches_eager(dataset, batch_size):
    batches = []
    for i in range(0, len(dataset), batch_size):
        batches.append(dataset[i:i+batch_size])
    return batches   # All batches in memory at once

# Generator function — computes one batch at a time
def get_batches(dataset, batch_size):
    """
    Yields batches of data one at a time.
    Only one batch exists in memory at any moment.
    Critical for large datasets.
    """
    for i in range(0, len(dataset), batch_size):
        yield dataset[i:i+batch_size]
        # Execution PAUSES here until next() is called again


# Generator usage
dataset = list(range(1000))
batch_gen = get_batches(dataset, batch_size=32)

print(type(batch_gen))                    # <class 'generator'>
print(hasattr(batch_gen, '__next__'))     # True

first_batch = next(batch_gen)             # Get first batch
print(f"First batch: {first_batch[:3]}... (size: {len(first_batch)})")

second_batch = next(batch_gen)
print(f"Second batch: {second_batch[:3]}... (size: {len(second_batch)})")

# Use in for loop — most common usage
total_batches = 0
for batch in get_batches(dataset, batch_size=32):
    total_batches += 1
    # Process batch here

print(f"Total batches: {total_batches}")
```

### Generator Pipeline Pattern

Generators can be chained to build memory-efficient data pipelines:

```py
from pathlib import Path
import json
import re

# Each function is a generator — they form a pipeline
# Data flows through lazily — only processed when consumed

def read_jsonl(filepath: str):
    """Stage 1: Read records from file one at a time"""
    with open(filepath, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    yield json.loads(line)
                except json.JSONDecodeError:
                    continue   # Skip malformed lines


def filter_records(records, min_length: int = 10):
    """Stage 2: Filter out records that are too short"""
    for record in records:
        text = record.get("text", "")
        if len(text) >= min_length:
            yield record


def preprocess_text(records):
    """Stage 3: Clean and normalize text"""
    for record in records:
        text = record["text"]
        text = text.strip().lower()
        text = re.sub(r'\s+', ' ', text)         # Normalize whitespace
        text = re.sub(r'[^\w\s]', '', text)      # Remove punctuation
        record["processed_text"] = text
        yield record


def create_batches(records, batch_size: int = 32):
    """Stage 4: Group records into batches"""
    batch = []
    for record in records:
        batch.append(record)
        if len(batch) == batch_size:
            yield batch
            batch = []
    if batch:   # Yield final partial batch
        yield batch


def build_pipeline(filepath: str, batch_size: int = 32,
                   min_length: int = 10):
    """
    Compose the pipeline stages.
    Nothing is computed until the result is consumed.
    """
    records = read_jsonl(filepath)
    filtered = filter_records(records, min_length)
    preprocessed = preprocess_text(filtered)
    batched = create_batches(preprocessed, batch_size)
    return batched


# Create sample file for demo
sample_records = [
    {"text": "The transformer architecture revolutionized NLP", "label": 1},
    {"text": "Hi", "label": 0},           # Too short — filtered
    {"text": "BERT uses bidirectional attention mechanisms", "label": 1},
    {"text": "Deep learning requires large datasets", "label": 1},
    {"text": "", "label": 0},             # Empty — filtered
    {"text": "Neural networks learn representations", "label": 1},
]

with open("sample_pipeline.jsonl", "w") as f:
    for record in sample_records:
        f.write(json.dumps(record) + "\n")

# Run the pipeline — zero RAM overhead regardless of file size
print("Running generator pipeline:")
for batch_num, batch in enumerate(build_pipeline("sample_pipeline.jsonl",
                                                   batch_size=2), 1):
    print(f"\nBatch {batch_num} ({len(batch)} records):")
    for record in batch:
        print(f"  '{record['processed_text'][:40]}'")
```

### yield from and Delegating Generators

```py
def flatten_nested(nested):
    """
    Recursively flatten a nested structure using yield from.
    yield from delegates iteration to another iterable/generator.
    """
    for item in nested:
        if isinstance(item, (list, tuple)):
            yield from flatten_nested(item)   # Delegate to recursive call
        else:
            yield item


nested_batches = [[1, 2, [3, 4]], [5, [6, [7, 8]]], 9]
flat = list(flatten_nested(nested_batches))
print(flat)   # [1, 2, 3, 4, 5, 6, 7, 8, 9]


def multi_source_data(*filepaths: str):
    """
    Yield records from multiple files as one stream.
    yield from makes this clean and efficient.
    """
    for filepath in filepaths:
        yield from read_jsonl(filepath)   # Delegate to per-file generator


# Combines multiple datasets into one stream
# combined = multi_source_data("train.jsonl", "val.jsonl", "extra.jsonl")
```

### Generator Expressions vs List Comprehensions

```py
import sys

data = list(range(1_000_000))

# List comprehension — all values computed and stored immediately
list_comp = [x**2 for x in data]
print(f"List size: {sys.getsizeof(list_comp):,} bytes")   # ~8MB

# Generator expression — computes values on demand
gen_expr = (x**2 for x in data)
print(f"Generator size: {sys.getsizeof(gen_expr)} bytes")  # ~104 bytes!

# Both produce the same values when consumed
print(sum(list_comp) == sum(gen_expr))   # True

# When to use generator expressions:
# ✓ sum(), any(), all(), max(), min() — consume once
# ✓ Large sequences that do not fit in memory
# ✓ Values used in one pass
# ✓ Feeding into another function

# When to use list comprehensions:
# ✓ Need to iterate multiple times
# ✓ Need indexing or slicing
# ✓ Need len()
# ✓ Need to inspect individual elements

# Practical: compute total token count without loading all tokens
texts = ["Hello world", "AI is amazing", "Python rocks"]
total_tokens = sum(len(text.split()) for text in texts)   # Generator expression
print(f"Total tokens: {total_tokens}")
```

### send(), throw(), and Two-Way Generators

```py
def running_statistics():
    """
    A coroutine generator that maintains running statistics.
    Receives values via send() and yields current stats.
    Used in real-time ML monitoring.
    """
    count = 0
    total = 0.0
    sum_squares = 0.0
    min_val = float('inf')
    max_val = float('-inf')
    
    while True:
        value = yield {          # yield both receives AND sends
            "count": count,
            "mean": total / count if count > 0 else 0,
            "min": min_val if count > 0 else None,
            "max": max_val if count > 0 else None,
            "std": ((sum_squares / count - (total/count)**2) ** 0.5
                   if count > 0 else 0)
        }
        
        if value is None:
            break
        
        count += 1
        total += value
        sum_squares += value ** 2
        min_val = min(min_val, value)
        max_val = max(max_val, value)


# Using a coroutine
stats = running_statistics()
next(stats)   # Prime the generator (advance to first yield)

# Simulate streaming loss values during training
import random
losses = [2.0 * (0.9 ** i) + random.uniform(-0.05, 0.05) for i in range(10)]

for loss in losses:
    current_stats = stats.send(loss)   # Send value, receive stats
    print(f"Loss: {loss:.4f} | "
          f"Mean: {current_stats['mean']:.4f} | "
          f"Std: {current_stats['std']:.4f}")

stats.close()   # Clean up the generator
```

### Custom Context Managers

### Using contextlib

```py
from contextlib import contextmanager, asynccontextmanager
import time
import os


@contextmanager
def timer(name: str = "operation"):
    """Simple timing context manager"""
    start = time.perf_counter()
    print(f"⏱ Starting: {name}")
    try:
        yield
    finally:
        elapsed = time.perf_counter() - start
        print(f"⏱ Finished: {name} in {elapsed:.4f}s")


@contextmanager
def temporary_directory(prefix: str = "ml_temp_"):
    """
    Create a temporary directory and clean it up automatically.
    Used for intermediate processing files.
    """
    import tempfile
    import shutil
    
    tmpdir = tempfile.mkdtemp(prefix=prefix)
    print(f"Created temp dir: {tmpdir}")
    
    try:
        yield tmpdir
    finally:
        shutil.rmtree(tmpdir, ignore_errors=True)
        print(f"Cleaned up temp dir: {tmpdir}")


@contextmanager
def managed_gpu_memory():
    """
    Context manager for GPU memory management.
    Ensures GPU memory is cleared after operations.
    """
    try:
        yield
    finally:
        try:
            import torch
            if torch.cuda.is_available():
                torch.cuda.empty_cache()
                print("GPU memory cache cleared")
        except ImportError:
            pass


@contextmanager
def numpy_random_seed(seed: int):
    """
    Temporarily set numpy random seed, then restore original state.
    Useful for reproducible sections within a larger experiment.
    """
    import numpy as np
    
    original_state = np.random.get_state()   # Save current state
    np.random.seed(seed)
    
    try:
        yield
    finally:
        np.random.set_state(original_state)   # Restore original state


# Usage
with timer("data preprocessing"):
    import time
    time.sleep(0.1)   # Simulate work

with temporary_directory("experiment_") as tmpdir:
    # Do work in temporary directory
    output_file = os.path.join(tmpdir, "results.json")
    with open(output_file, "w") as f:
        json.dump({"status": "done"}, f)
    print(f"Created {output_file}")
# Directory automatically cleaned up here

with numpy_random_seed(42):
    import numpy as np
    sample = np.random.randn(5)
    print(f"Reproducible sample: {sample}")
```

### Stacking and Combining Context Managers

```py
from contextlib import ExitStack

def process_multiple_files(input_files: list,
                            output_file: str) -> None:
    """
    Open a dynamic number of files using ExitStack.
    All files are properly closed even if an error occurs.
    """
    with ExitStack() as stack:
        # Open all input files
        file_handles = [
            stack.enter_context(
                open(f, "r", encoding="utf-8")
            )
            for f in input_files
        ]
        
        # Open output file
        output = stack.enter_context(
            open(output_file, "w", encoding="utf-8")
        )
        
        # Process all files
        for fh in file_handles:
            for line in fh:
                output.write(line.strip() + "\n")
    
    # All files closed here regardless of errors
    print(f"Processed {len(input_files)} files → {output_file}")
```

### Functional Programming Concepts

### Pure Functions and Immutability

from typing import Tuple
import math

# Pure function: same inputs → same outputs, no side effects
def normalize_features(features: tuple,
                       mean: float,
                       std: float) -> tuple:
    """
    Pure normalization function.
    Takes immutable input, returns immutable output.
    No modification of external state.
    """
    if std == 0:
        return tuple(0.0 for _ in features)
    return tuple((f - mean) / std for f in features)


# Contrast with impure function (has side effects)
results_log = []   # External state

def impure_normalize(features: list) -> list:
    """IMPURE: modifies external state"""
    result = [f / max(features) for f in features]
    results_log.append(result)   # Side effect!
    return result


# In ML, favor pure functions for:
# - Transformations
# - Feature engineering
# - Loss computation
# - Metric calculation
# They are easier to test, parallelize, and reason about

### functools Module

```py
import functools
from typing import Callable, TypeVar, Any

T = TypeVar('T')


# partial — fix some arguments of a function
def create_batches_with_size(data: list, batch_size: int,
                              shuffle: bool = False) -> list:
    import random
    if shuffle:
        data = data.copy()
        random.shuffle(data)
    return [data[i:i+batch_size] for i in range(0, len(data), batch_size)]


# Create specialized versions with fixed batch sizes
create_small_batches = functools.partial(create_batches_with_size,
                                          batch_size=16)
create_large_batches = functools.partial(create_batches_with_size,
                                          batch_size=256, shuffle=True)

data = list(range(100))
print(f"Small batches: {len(create_small_batches(data))}")
print(f"Large batches: {len(create_large_batches(data))}")


# reduce — accumulate a sequence with a binary function
from functools import reduce

# Combine multiple metric dictionaries
metrics_per_batch = [
    {"tp": 28, "fp": 4, "fn": 2, "tn": 30},
    {"tp": 31, "fp": 3, "fn": 3, "tn": 27},
    {"tp": 25, "fp": 6, "fn": 5, "tn": 28},
]

def combine_confusion_matrix(acc: dict, batch: dict) -> dict:
    return {k: acc[k] + batch[k] for k in acc}

totals = reduce(combine_confusion_matrix, metrics_per_batch)
precision = totals["tp"] / (totals["tp"] + totals["fp"])
recall = totals["tp"] / (totals["tp"] + totals["fn"])
f1 = 2 * precision * recall / (precision + recall)

print(f"Precision: {precision:.4f}")
print(f"Recall:    {recall:.4f}")
print(f"F1 Score:  {f1:.4f}")


# lru_cache — memoize expensive computations
@functools.lru_cache(maxsize=1024)
def compute_embedding_similarity(text1: str, text2: str) -> float:
    """
    Expensive embedding similarity — cached to avoid recomputation.
    Cache key is the (text1, text2) tuple.
    Note: inputs must be hashable (strings, ints, tuples — not lists/dicts)
    """
    # Simulate expensive embedding computation
    words1 = set(text1.lower().split())
    words2 = set(text2.lower().split())
    intersection = words1 & words2
    union = words1 | words2
    return len(intersection) / len(union) if union else 0.0


# First calls compute, repeated calls use cache
print(compute_embedding_similarity("machine learning is great",
                                    "deep learning is powerful"))
print(compute_embedding_similarity("machine learning is great",
                                    "deep learning is powerful"))   # Cached!

print(compute_embedding_similarity.cache_info())


# cache (Python 3.9+) — unbounded lru_cache
@functools.cache
def fibonacci(n: int) -> int:
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(100))
```

### Function Composition and Pipelines

```py
from typing import Callable, TypeVar, List, Any

T = TypeVar('T')


def compose(*functions: Callable) -> Callable:
    """
    Compose functions right to left.
    compose(f, g, h)(x) = f(g(h(x)))
    """
    def composed(x):
        result = x
        for fn in reversed(functions):
            result = fn(result)
        return result
    return composed


def pipe(*functions: Callable) -> Callable:
    """
    Pipe functions left to right.
    pipe(f, g, h)(x) = h(g(f(x)))
    """
    def piped(x):
        result = x
        for fn in functions:
            result = fn(result)
        return result
    return piped


# Build text preprocessing as function composition
def strip_text(text: str) -> str:
    return text.strip()

def lowercase(text: str) -> str:
    return text.lower()

def remove_punctuation(text: str) -> str:
    import string
    return text.translate(str.maketrans("", "", string.punctuation))

def normalize_spaces(text: str) -> str:
    return " ".join(text.split())

def tokenize(text: str) -> list:
    return text.split()


# Compose into a pipeline (left to right with pipe)
preprocess = pipe(
    strip_text,
    lowercase,
    remove_punctuation,
    normalize_spaces
)

full_pipeline = pipe(
    strip_text,
    lowercase,
    remove_punctuation,
    normalize_spaces,
    tokenize
)


texts = [
    "  BERT is a Transformer Model!  ",
    "  Deep Learning > Traditional ML...  ",
    "  GPT-4 uses Chain-of-Thought Prompting  "
]

for text in texts:
    cleaned = preprocess(text)
    tokens = full_pipeline(text)
    print(f"Input:  '{text.strip()}'")
    print(f"Clean:  '{cleaned}'")
    print(f"Tokens: {tokens}")
    print()
```

### Type Hints and Annotations

Type hints make code self-documenting, enable IDE autocompletion, and allow static analysis tools like mypy to catch bugs before runtime.

```py
from typing import (
    List, Dict, Tuple, Set, Optional, Union,
    Callable, Iterator, Generator, Any,
    TypeVar, Generic, overload
)
from collections.abc import Sequence


# Basic type hints
def compute_accuracy(y_true: List[int],
                     y_pred: List[int]) -> float:
    if not y_true:
        return 0.0
    return sum(t == p for t, p in zip(y_true, y_pred)) / len(y_true)


# Optional — either the type or None
def load_model(path: str,
               device: Optional[str] = None) -> Optional[object]:
    if device is None:
        device = "cpu"
    # Load model...
    return None


# Union — one of several types
def process_input(data: Union[str, List[str], Dict]) -> List[str]:
    if isinstance(data, str):
        return [data]
    elif isinstance(data, list):
        return data
    elif isinstance(data, dict):
        return list(data.keys())
    return []


# Python 3.10+ union syntax (cleaner)
def process_input_new(data: str | list | dict) -> list:
    if isinstance(data, str):
        return [data]
    elif isinstance(data, list):
        return data
    return list(data.keys()) if isinstance(data, dict) else []


# Callable type hints
def apply_to_batch(batch: List[str],
                   transform_fn: Callable[[str], str],
                   filter_fn: Callable[[str], bool] = None) -> List[str]:
    results = [transform_fn(item) for item in batch]
    if filter_fn:
        results = [r for r in results if filter_fn(r)]
    return results


# TypeVar for generic functions
T = TypeVar('T')

def first_n(sequence: List[T], n: int) -> List[T]:
    """Works with list of any type"""
    return sequence[:n]

# Type narrowing
def get_prediction(model_output: Union[int, float, None]) -> int:
    if model_output is None:
        return -1   # mypy knows model_output is None here
    if isinstance(model_output, float):
        return int(model_output > 0.5)   # mypy knows it's float here
    return model_output   # mypy knows it's int here


# Annotating generators
def batch_generator(data: List[Any],
                    batch_size: int) -> Generator[List[Any], None, None]:
    """Return type: Generator[YieldType, SendType, ReturnType]"""
    for i in range(0, len(data), batch_size):
        yield data[i:i+batch_size]


# Type aliases for complex types
LabeledSample = Tuple[str, int]
Dataset = List[LabeledSample]
MetricsDict = Dict[str, float]
BatchProcessor = Callable[[List[str]], List[int]]


def train(dataset: Dataset,
          processor: BatchProcessor) -> MetricsDict:
    """Clean, self-documenting signature using type aliases"""
    texts = [text for text, _ in dataset]
    labels = [label for _, label in dataset]
    predictions = processor(texts)
    accuracy = compute_accuracy(labels, predictions)
    return {"accuracy": accuracy, "samples": len(dataset)}
```

### Protocol for Duck Typing

from typing import Protocol, runtime_checkable


@runtime_checkable
class Predictor(Protocol):
    """
    Structural subtyping — any class with these methods
    satisfies this protocol, without explicit inheritance.
    This is how frameworks like Scikit-learn work.
    """
    
    def fit(self, X: List, y: List) -> "Predictor":
        ...
    
    def predict(self, X: List) -> List:
        ...


class MyCustomModel:
    """Does NOT inherit from Predictor, but satisfies its interface"""
    
    def fit(self, X, y):
        return self
    
    def predict(self, X):
        return [0] * len(X)


model = MyCustomModel()
print(isinstance(model, Predictor))   # True — duck typing with Protocol

def evaluate(model: Predictor, X: List, y: List) -> float:
    """Accepts ANY object satisfying the Predictor protocol"""
    predictions = model.predict(X)
    return sum(p == t for p, t in zip(predictions, y)) / len(y)

### Dataclasses

Dataclasses reduce boilerplate for classes that primarily hold data.

```py
from dataclasses import dataclass, field, asdict, astuple
from typing import List, Optional, Dict
import json


@dataclass
class ModelConfig:
    """
    Configuration for an ML model.
    Dataclass auto-generates __init__, __repr__, __eq__.
    """
    model_name: str
    hidden_size: int = 768
    num_layers: int = 12
    num_heads: int = 12
    dropout: float = 0.1
    max_length: int = 512
    vocab_size: int = 30522
    
    def __post_init__(self):
        """Validation after __init__ is called"""
        if self.hidden_size % self.num_heads != 0:
            raise ValueError(
                f"hidden_size ({self.hidden_size}) must be divisible "
                f"by num_heads ({self.num_heads})"
            )
        if not (0.0 <= self.dropout <= 1.0):
            raise ValueError(f"dropout must be in [0, 1], got {self.dropout}")
    
    def to_json(self) -> str:
        return json.dumps(asdict(self), indent=2)
    
    @classmethod
    def from_json(cls, json_str: str) -> "ModelConfig":
        data = json.loads(json_str)
        return cls(**data)
    
    @classmethod
    def bert_base(cls) -> "ModelConfig":
        """Factory method for BERT base configuration"""
        return cls(
            model_name="bert-base-uncased",
            hidden_size=768,
            num_layers=12,
            num_heads=12
        )
    
    @classmethod
    def bert_large(cls) -> "ModelConfig":
        return cls(
            model_name="bert-large-uncased",
            hidden_size=1024,
            num_layers=24,
            num_heads=16
        )


config = ModelConfig.bert_base()
print(config)
print(config.to_json())

# Equality comparison (auto-generated)
config2 = ModelConfig.bert_base()
print(config == config2)   # True


@dataclass
class TrainingState:
    """
    Mutable training state.
    field(default_factory=...) for mutable defaults.
    """
    epoch: int = 0
    global_step: int = 0
    best_metric: float = float('inf')
    best_epoch: int = 0
    
    train_losses: List[float] = field(default_factory=list)
    val_losses: List[float] = field(default_factory=list)
    val_metrics: Dict[str, List[float]] = field(default_factory=dict)
    
    # Field not included in __repr__ or comparisons
    _internal_cache: Dict = field(
        default_factory=dict,
        repr=False,
        compare=False
    )
    
    def update(self, train_loss: float,
               val_loss: float,
               val_accuracy: float) -> bool:
        """Update state and return True if this is a new best"""
        self.epoch += 1
        self.train_losses.append(train_loss)
        self.val_losses.append(val_loss)
        
        if "accuracy" not in self.val_metrics:
            self.val_metrics["accuracy"] = []
        self.val_metrics["accuracy"].append(val_accuracy)
        
        if val_loss < self.best_metric:
            self.best_metric = val_loss
            self.best_epoch = self.epoch
            return True
        return False
    
    @property
    def is_improving(self) -> bool:
        if len(self.val_losses) < 2:
            return True
        return self.val_losses[-1] < self.val_losses[-2]


@dataclass(frozen=True)   # Immutable dataclass (like a named tuple)
class DataSplit:
    """Immutable record of a data split — cannot be modified after creation"""
    train_size: int
    val_size: int
    test_size: int
    random_seed: int = 42
    
    @property
    def total(self) -> int:
        return self.train_size + self.val_size + self.test_size
    
    @property
    def train_ratio(self) -> float:
        return self.train_size / self.total
    
    def __str__(self) -> str:
        return (f"DataSplit: {self.train_size} train "
                f"({self.train_ratio:.0%}) / "
                f"{self.val_size} val / {self.test_size} test")


split = DataSplit(train_size=8000, val_size=1000, test_size=1000)
print(split)
# split.train_size = 9000   # FrozenInstanceError — cannot modify!
```

### Enums

Enums represent a fixed set of named values — better than magic strings or integers.

```py
from enum import Enum, IntEnum, auto, unique


@unique   # Ensures no duplicate values
class TaskType(Enum):
    """ML task types"""
    CLASSIFICATION = "classification"
    REGRESSION = "regression"
    CLUSTERING = "clustering"
    GENERATION = "generation"
    EMBEDDING = "embedding"
    
    @property
    def is_supervised(self) -> bool:
        return self in (TaskType.CLASSIFICATION, TaskType.REGRESSION)
    
    @property
    def requires_labels(self) -> bool:
        return self.is_supervised
    
    def __str__(self) -> str:
        return self.value


class ModelSize(Enum):
    """Model size categories with parameter counts"""
    TINY =   ("tiny",   10_000_000)
    SMALL =  ("small",  100_000_000)
    BASE =   ("base",   300_000_000)
    LARGE =  ("large",  700_000_000)
    XL =     ("xl",     1_500_000_000)
    XXL =    ("xxl",    10_000_000_000)
    
    def __init__(self, label: str, params: int):
        self.label = label
        self.params = params
    
    @property
    def params_billions(self) -> float:
        return self.params / 1_000_000_000
    
    def __str__(self) -> str:
        return f"{self.label} ({self.params_billions:.1f}B params)"
    
    @classmethod
    def from_param_count(cls, count: int) -> "ModelSize":
        """Determine size category from parameter count"""
        for size in sorted(cls, key=lambda s: s.params, reverse=True):
            if count >= size.params:
                return size
        return cls.TINY


class TrainingPhase(Enum):
    """Training phases using auto() for automatic values"""
    WARMUP = auto()
    TRAINING = auto()
    VALIDATION = auto()
    TESTING = auto()
    INFERENCE = auto()


class LogLevel(IntEnum):
    """Integer enum for comparison"""
    DEBUG = 10
    INFO = 20
    WARNING = 30
    ERROR = 40
    CRITICAL = 50


# Usage
task = TaskType.CLASSIFICATION
print(f"Task: {task}")
print(f"Supervised: {task.is_supervised}")
print(f"Requires labels: {task.requires_labels}")

# Enum in match statement (Python 3.10+)
def get_loss_function(task: TaskType) -> str:
    match task:
        case TaskType.CLASSIFICATION:
            return "cross_entropy"
        case TaskType.REGRESSION:
            return "mse"
        case TaskType.GENERATION:
            return "cross_entropy"
        case _:
            return "custom"

print(get_loss_function(TaskType.REGRESSION))

model_size = ModelSize.from_param_count(110_000_000)
print(f"Model size: {model_size}")

# Enum comparison
current_level = LogLevel.WARNING
print(current_level >= LogLevel.WARNING)   # True
print(current_level >= LogLevel.ERROR)     # False

# Iterate over all enum values
print("All task types:")
for task in TaskType:
    print(f"  {task.name}: supervised={task.is_supervised}")
```

### Concurrency: Threading, Multiprocessing, and AsyncIO

### Understanding Python's Concurrency Model

┌─────────────────────────────────────────────────────────┐
│           PYTHON CONCURRENCY OPTIONS                    │
├─────────────────────────────────────────────────────────┤
│  threading    → I/O-bound tasks (API calls, file I/O)   │
│               → GIL limits CPU-bound parallelism        │
│                                                         │
│  multiprocessing → CPU-bound tasks (data processing)    │
│               → Each process has its own Python         │
│                 interpreter and GIL                     │
│                                                         │
│  asyncio      → Many concurrent I/O operations          │
│               → Single thread, event loop               │
│               → Perfect for LLM API calls               │
└─────────────────────────────────────────────────────────┘

### Threading for I/O-Bound Tasks

```py
import threading
import time
import requests
from concurrent.futures import ThreadPoolExecutor, as_completed
from typing import List, Dict


def fetch_model_info(model_name: str) -> Dict:
    """Simulate fetching model info from an API"""
    time.sleep(0.1)   # Simulate network latency
    return {
        "model": model_name,
        "params": len(model_name) * 10_000_000,
        "status": "available"
    }


# Sequential — slow for I/O bound tasks
def fetch_all_sequential(model_names: List[str]) -> List[Dict]:
    """Fetches one by one — total time = sum of all times"""
    start = time.perf_counter()
    results = [fetch_model_info(name) for name in model_names]
    elapsed = time.perf_counter() - start
    print(f"Sequential: {elapsed:.2f}s for {len(model_names)} requests")
    return results


# Concurrent with ThreadPoolExecutor
def fetch_all_concurrent(model_names: List[str],
                          max_workers: int = 8) -> List[Dict]:
    """
    Fetches concurrently — total time ≈ max single request time.
    ThreadPoolExecutor manages a pool of threads automatically.
    """
    start = time.perf_counter()
    results = []
    errors = []
    
    with ThreadPoolExecutor(max_workers=max_workers) as executor:
        # Submit all tasks
        future_to_model = {
            executor.submit(fetch_model_info, name): name
            for name in model_names
        }
        
        # Collect results as they complete
        for future in as_completed(future_to_model):
            model_name = future_to_model[future]
            try:
                result = future.result()
                results.append(result)
            except Exception as e:
                errors.append({"model": model_name, "error": str(e)})
    
    elapsed = time.perf_counter() - start
    print(f"Concurrent ({max_workers} threads): {elapsed:.2f}s "
          f"for {len(model_names)} requests "
          f"({len(errors)} errors)")
    return results


models = ["bert-base", "gpt2", "t5-small", "roberta-base",
          "distilbert", "albert-base", "xlnet-base", "electra"]

fetch_all_sequential(models[:4])
fetch_all_concurrent(models)
```

### Multiprocessing for CPU-Bound Tasks

```py
import multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor
import numpy as np


def compute_features_for_batch(batch_data: tuple) -> List[Dict]:
    """
    CPU-bound feature computation.
    Runs in a separate process — bypasses the GIL.
    Must be a top-level function (not lambda or nested).
    """
    batch_id, texts = batch_data
    
    features = []
    for text in texts:
        words = text.split()
        feature = {
            "length": len(text),
            "word_count": len(words),
            "avg_word_length": sum(len(w) for w in words) / max(len(words), 1),
            "unique_words": len(set(words)),
            "batch_id": batch_id
        }
        features.append(feature)
    
    return features


def parallel_feature_extraction(texts: List[str],
                                  n_workers: int = None) -> List[Dict]:
    """
    Extract features from texts in parallel using multiple processes.
    """
    if n_workers is None:
        n_workers = min(mp.cpu_count(), 4)
    
    # Split texts into batches for each worker
    batch_size = max(1, len(texts) // n_workers)
    batches = [
        (i, texts[i:i+batch_size])
        for i in range(0, len(texts), batch_size)
    ]
    
    start = time.perf_counter()
    
    with ProcessPoolExecutor(max_workers=n_workers) as executor:
        batch_results = list(executor.map(
            compute_features_for_batch,
            batches
        ))
    
    # Flatten results
    all_features = [
        feature
        for batch in batch_results
        for feature in batch
    ]
    
    elapsed = time.perf_counter() - start
    print(f"Parallel ({n_workers} processes): {elapsed:.3f}s "
          f"for {len(texts)} texts")
    
    return all_features


sample_texts = [
    f"This is sample text number {i} for feature extraction testing"
    for i in range(100)
]

if __name__ == "__main__":   # Required for multiprocessing on Windows/macOS
    features = parallel_feature_extraction(sample_texts, n_workers=2)
    print(f"Extracted features for {len(features)} texts")
    print(f"Sample feature: {features[0]}")
```

### AsyncIO for LLM API Calls

```py
import asyncio
import aiohttp
import time
from typing import List, Dict


async def async_llm_call(session: aiohttp.ClientSession,
                          prompt: str,
                          model: str = "gpt-4o") -> Dict:
    """
    Async LLM API call.
    While waiting for the API response, other coroutines can run.
    """
    # Simulate async API call
    await asyncio.sleep(0.1)   # Non-blocking wait
    
    return {
        "prompt": prompt[:50],
        "response": f"Response to: {prompt[:30]}...",
        "model": model,
        "tokens": len(prompt.split()) * 2
    }


async def process_prompts_async(prompts: List[str],
                                 max_concurrent: int = 10) -> List[Dict]:
    """
    Process multiple prompts concurrently with rate limiting.
    semaphore limits the number of simultaneous API calls.
    """
    semaphore = asyncio.Semaphore(max_concurrent)
    results = []
    
    async def bounded_call(prompt: str) -> Dict:
        async with semaphore:   # Limit concurrent calls
            # In real code: async with aiohttp.ClientSession() as session:
            result = await async_llm_call(None, prompt)
            return result
    
    # Create all tasks and run concurrently
    tasks = [bounded_call(prompt) for prompt in prompts]
    results = await asyncio.gather(*tasks, return_exceptions=True)
    
    # Separate successful results from errors
    successful = [r for r in results if not isinstance(r, Exception)]
    failed = [r for r in results if isinstance(r, Exception)]
    
    print(f"Async batch: {len(successful)} success, {len(failed)} failed")
    return successful


async def streaming_llm_response(prompt: str):
    """
    Handle streaming responses from LLM APIs.
    Yields tokens as they arrive rather than waiting for full response.
    """
    # Simulate streaming
    words = f"This is a streaming response to: {prompt}".split()
    
    for word in words:
        await asyncio.sleep(0.05)   # Simulate token generation delay
        yield word + " "


async def main_async_demo():
    """Main async entry point"""
    prompts = [
        "Explain transformer attention",
        "What is gradient descent?",
        "How does backpropagation work?",
        "Describe BERT architecture",
        "What is RAG in LLMs?",
    ]
    
    start = time.perf_counter()
    results = await process_prompts_async(prompts, max_concurrent=5)
    elapsed = time.perf_counter() - start
    
    print(f"\nProcessed {len(results)} prompts in {elapsed:.2f}s")
    
    # Streaming demo
    print("\nStreaming response:")
    async for token in streaming_llm_response("What is AI?"):
        print(token, end="", flush=True)
    print()


# Run the async code
asyncio.run(main_async_demo())
```

### Memory Management and Profiling

### Memory Profiling

```py
import sys
import tracemalloc
from typing import List
import gc


def get_object_size(obj) -> str:
    """Get memory size of a Python object"""
    size_bytes = sys.getsizeof(obj)
    
    # For containers, include the content
    if isinstance(obj, (list, tuple, set)):
        size_bytes += sum(sys.getsizeof(item) for item in obj)
    elif isinstance(obj, dict):
        size_bytes += sum(
            sys.getsizeof(k) + sys.getsizeof(v)
            for k, v in obj.items()
        )
    
    if size_bytes < 1024:
        return f"{size_bytes} bytes"
    elif size_bytes < 1024**2:
        return f"{size_bytes/1024:.1f} KB"
    else:
        return f"{size_bytes/1024**2:.1f} MB"


# Compare memory of different data structures
n = 10_000

python_list = list(range(n))
python_tuple = tuple(range(n))
python_set = set(range(n))

print(f"list({n}):  {get_object_size(python_list)}")
print(f"tuple({n}): {get_object_size(python_tuple)}")
print(f"set({n}):   {get_object_size(python_set)}")

# tracemalloc for detailed memory profiling
def profile_memory(func, *args, **kwargs):
    """Profile memory usage of a function"""
    tracemalloc.start()
    
    result = func(*args, **kwargs)
    
    current, peak = tracemalloc.get_traced_memory()
    tracemalloc.stop()
    
    print(f"Memory: current={current/1024:.1f}KB, peak={peak/1024:.1f}KB")
    return result


def create_large_dataset(n: int) -> List[Dict]:
    return [{"id": i, "text": f"sample text {i}", "label": i % 2}
            for i in range(n)]


profile_memory(create_large_dataset, 10_000)


# Memory-efficient alternatives
def memory_efficient_approach():
    """Using generators instead of lists"""
    
    # Memory-heavy: list of all processed items
    heavy = [str(i**2) for i in range(100_000)]
    print(f"List: {get_object_size(heavy)}")
    del heavy
    gc.collect()
    
    # Memory-light: generator processes one at a time
    light = (str(i**2) for i in range(100_000))
    print(f"Generator: {sys.getsizeof(light)} bytes")
    
    # Process without loading all into memory
    total_length = sum(len(s) for s in light)
    print(f"Total length (computed lazily): {total_length}")


memory_efficient_approach()
```

### Performance Profiling

```py
import cProfile
import pstats
import io
import timeit
from contextlib import contextmanager


@contextmanager
def profile_code(sort_by: str = "cumulative", top_n: int = 10):
    """Context manager for profiling a code block"""
    profiler = cProfile.Profile()
    profiler.enable()
    
    try:
        yield profiler
    finally:
        profiler.disable()
        
        stream = io.StringIO()
        stats = pstats.Stats(profiler, stream=stream)
        stats.sort_stats(sort_by)
        stats.print_stats(top_n)
        
        print("Performance Profile:")
        print(stream.getvalue())


def benchmark(func, *args, number: int = 1000,
              **kwargs) -> Dict:
    """Benchmark a function's execution time"""
    
    # Warm up
    func(*args, **kwargs)
    
    # Time it
    timer = timeit.Timer(lambda: func(*args, **kwargs))
    times = timer.repeat(repeat=5, number=number)
    
    avg_time = min(times) / number   # Use minimum (most stable)
    
    return {
        "function": func.__name__,
        "calls": number,
        "avg_time_ms": avg_time * 1000,
        "total_time_s": min(times)
    }


# Compare implementations
def slow_tokenize(text: str) -> list:
    """Slow: string concatenation in loop"""
    result = []
    current = ""
    for char in text:
        if char == " ":
            if current:
                result.append(current)
                current = ""
        else:
            current += char
    if current:
        result.append(current)
    return result


def fast_tokenize(text: str) -> list:
    """Fast: built-in split"""
    return text.split()


sample_text = "The quick brown fox jumps over the lazy dog " * 100

slow_result = benchmark(slow_tokenize, sample_text, number=1000)
fast_result = benchmark(fast_tokenize, sample_text, number=1000)

print(f"Slow tokenize: {slow_result['avg_time_ms']:.4f}ms")
print(f"Fast tokenize: {fast_result['avg_time_ms']:.4f}ms")
speedup = slow_result['avg_time_ms'] / fast_result['avg_time_ms']
print(f"Speedup: {speedup:.1f}x")
```

### Common Mistakes

### Exhausting Generators

data = [1, 2, 3, 4, 5]
gen = (x**2 for x in data)

# First pass works
results1 = list(gen)
print(results1)   # [1, 4, 9, 16, 25]

# Second pass — generator is exhausted!
results2 = list(gen)
print(results2)   # [] — empty!

# Solution: recreate generator or use a function
def squares(data):
    return (x**2 for x in data)

results1 = list(squares(data))
results2 = list(squares(data))   # New generator each time

### Mutable Default in Dataclass

from dataclasses import dataclass, field

# WRONG
@dataclass
class WrongConfig:
    tags: list = []   # TypeError! Mutable default not allowed

# CORRECT
@dataclass
class CorrectConfig:
    tags: list = field(default_factory=list)   # Creates new list each time

### Thread Safety with Shared State

```py
import threading

# WRONG — race condition
counter = 0

def increment_wrong():
    global counter
    for _ in range(10_000):
        counter += 1   # Not atomic! Race condition!

# CORRECT — use threading.Lock
counter = 0
lock = threading.Lock()

def increment_correct():
    global counter
    for _ in range(10_000):
        with lock:
            counter += 1   # Atomic under lock
```

### Interview Questions

### Beginner Level

What is the difference between an iterable and an iterator?

An iterable is any object that can be looped over — it implements __iter__() which returns an iterator. Examples: lists, tuples, strings, dicts. An iterator is an object that produces values one at a time — it implements both __iter__() and __next__(). When __next__() runs out of values it raises StopIteration. You get an iterator from an iterable by calling iter(). Key difference: an iterable can be iterated multiple times; an iterator is typically exhausted after one pass.

What is a generator and why is it memory-efficient?

A generator is a function that uses yield to produce values lazily — one at a time on demand rather than computing all values upfront. It is memory-efficient because it only holds one value in memory at a time, regardless of the total sequence length. A list comprehension of 1 million items uses ~8MB; an equivalent generator uses ~100 bytes. Generators are essential in ML for processing large datasets that do not fit in RAM.

What is the difference between threading and multiprocessing?

Threading runs multiple threads in one Python process. Due to the GIL (Global Interpreter Lock), only one thread executes Python bytecode at a time — so threading does not provide true CPU parallelism. It is useful for I/O-bound tasks (API calls, file reads) where threads spend most time waiting. Multiprocessing runs separate Python processes, each with its own GIL and interpreter. It provides true CPU parallelism for CPU-bound tasks (data processing, feature computation) but has higher overhead for process creation and inter-process communication.

### Intermediate Level

Explain the difference between asyncio, threading, and multiprocessing for LLM applications.

For LLM applications: asyncio is best for making many concurrent API calls — it uses a single thread with an event loop, switching between coroutines whenever one is waiting for I/O. It is lightweight and efficient. threading can also handle concurrent API calls but uses actual OS threads with more overhead. multiprocessing is rarely the right choice for API calls — it is designed for CPU-bound work. In practice, use asyncio for LLM API calls with asyncio.gather() for concurrent requests and a Semaphore for rate limiting.

How does functools.lru_cache work and what are its limitations?

lru_cache is a decorator that stores function results in a dictionary keyed by the function's arguments. When called with the same arguments, it returns the cached result instead of recomputing. LRU (Least Recently Used) means when the cache is full (maxsize reached), it evicts the least recently accessed entry. Limitations: only works with hashable arguments (no lists, dicts, or numpy arrays as arguments); cache is per-process (not shared between processes); does not work well with methods on instances (the self argument changes the cache key); cached results prevent garbage collection of referenced objects.

### Advanced Level

How would you design a memory-efficient data pipeline for training a model on a 500GB text corpus?

Use a generator-based pipeline: a read_file_generator yields lines from each file without loading the entire file; a filter_generator removes empty or invalid lines; a preprocess_generator tokenizes and normalizes; a batch_generator groups into training batches. Use yield from to chain multiple source files. For tokenization, use a background thread or process with a queue to overlap I/O and processing. Store preprocessed data in memory-mapped files (numpy memmap or HuggingFace datasets with Arrow format) for fast random access without loading everything into RAM. Use multiprocessing.Pool with imap_unordered for CPU-bound tokenization across multiple files simultaneously.

### Practical Exercises

Exercise 1: Implement an InfiniteDataLoader generator that: cycles through a dataset indefinitely, shuffles the dataset at the start of each epoch, yields batches with epoch number and batch index metadata, and accepts a max_steps parameter to stop after N total batches.

Exercise 2: Build a Pipeline class using the generator pattern that: accepts a list of transformation functions, chains them lazily, processes records one at a time, tracks statistics (processed, skipped, errors), and supports forking (splitting the stream into two outputs).

Exercise 3: Create a complete type-annotated EmbeddingCache dataclass with: a Protocol defining the embedding interface, lru_cache for repeated lookups, async methods for batch embedding, and proper __eq__ and __hash__ for use in sets/dicts.

Exercise 4: Write an async batch processor that: accepts a list of prompts, calls a mock LLM API concurrently, limits to N concurrent requests with asyncio.Semaphore, retries failed requests with exponential backoff, and returns results in original order.

Exercise 5: Profile two implementations of TF-IDF computation — one using nested loops and one using generator expressions and Counter — using both timeit and tracemalloc. Document the speedup and memory savings.

### Mini Project: Production Data Pipeline Engine

```py
# data_pipeline_engine.py
# Complete data pipeline using generators, type hints, dataclasses,
# enums, context managers, and async processing

import asyncio
import json
import time
import logging
import sys
from dataclasses import dataclass, field
from enum import Enum, auto
from pathlib import Path
from typing import (
    Generator, Iterator, List, Dict, Optional,
    Callable, Any, AsyncGenerator, Tuple
)
from contextlib import contextmanager
from concurrent.futures import ThreadPoolExecutor
import re


# ── Enums ─────────────────────────────────────────────────────────────────────

class RecordStatus(Enum):
    PENDING = auto()
    PROCESSED = auto()
    FILTERED = auto()
    ERRORED = auto()


class PipelineStage(Enum):
    LOAD = "load"
    FILTER = "filter"
    TRANSFORM = "transform"
    BATCH = "batch"
    OUTPUT = "output"


# ── Data Classes ──────────────────────────────────────────────────────────────

@dataclass
class PipelineRecord:
    id: int
    data: Dict[str, Any]
    status: RecordStatus = RecordStatus.PENDING
    error: Optional[str] = None
    stage: PipelineStage = PipelineStage.LOAD
    processing_time_ms: float = 0.0
    
    @property
    def is_valid(self) -> bool:
        return self.status == RecordStatus.PROCESSED
    
    def mark_filtered(self, reason: str) -> None:
        self.status = RecordStatus.FILTERED
        self.error = reason
    
    def mark_error(self, error: str) -> None:
        self.status = RecordStatus.ERRORED
        self.error = error


@dataclass
class PipelineStats:
    total_loaded: int = 0
    total_processed: int = 0
    total_filtered: int = 0
    total_errors: int = 0
    total_batches: int = 0
    start_time: float = field(default_factory=time.perf_counter)
    
    @property
    def elapsed_seconds(self) -> float:
        return time.perf_counter() - self.start_time
    
    @property
    def throughput(self) -> float:
        elapsed = self.elapsed_seconds
        return self.total_processed / elapsed if elapsed > 0 else 0
    
    def summary(self) -> str:
        return (
            f"Pipeline Stats:\n"
            f"  Loaded:    {self.total_loaded}\n"
            f"  Processed: {self.total_processed}\n"
            f"  Filtered:  {self.total_filtered}\n"
            f"  Errors:    {self.total_errors}\n"
            f"  Batches:   {self.total_batches}\n"
            f"  Duration:  {self.elapsed_seconds:.2f}s\n"
            f"  Throughput: {self.throughput:.1f} records/s"
        )


@dataclass
class PipelineConfig:
    min_text_length: int = 10
    max_text_length: int = 512
    batch_size: int = 16
    num_workers: int = 2
    max_errors: int = 100
    shuffle: bool = False
    lowercase: bool = True
    remove_punctuation: bool = False
    required_fields: List[str] = field(
        default_factory=lambda: ["text", "label"]
    )


# ── Logger ────────────────────────────────────────────────────────────────────

def get_logger(name: str) -> logging.Logger:
    logger = logging.getLogger(name)
    if not logger.handlers:
        logger.setLevel(logging.DEBUG)
        handler = logging.StreamHandler(sys.stdout)
        handler.setFormatter(logging.Formatter(
            "%(asctime)s | %(levelname)-8s | %(message)s",
            datefmt="%H:%M:%S"
        ))
        logger.addHandler(handler)
    return logger


# ── Pipeline Stages (Generator Functions) ────────────────────────────────────

def load_stage(filepaths: List[str],
               stats: PipelineStats,
               logger: logging.Logger
               ) -> Generator[PipelineRecord, None, None]:
    """Stage 1: Load records from JSONL files"""
    record_id = 0
    
    for filepath in filepaths:
        path = Path(filepath)
        
        if not path.exists():
            logger.warning(f"File not found: {filepath}")
            continue
        
        logger.info(f"Loading: {filepath}")
        
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                
                try:
                    data = json.loads(line)
                    record = PipelineRecord(id=record_id, data=data)
                    stats.total_loaded += 1
                    record_id += 1
                    yield record
                
                except json.JSONDecodeError as e:
                    logger.warning(f"JSON error in {filepath}: {e}")
                    stats.total_errors += 1


def filter_stage(records: Iterator[PipelineRecord],
                 config: PipelineConfig,
                 stats: PipelineStats,
                 logger: logging.Logger
                 ) -> Generator[PipelineRecord, None, None]:
    """Stage 2: Filter records based on validation rules"""
    
    for record in records:
        record.stage = PipelineStage.FILTER
        filtered = False
        
        # Check required fields
        for field_name in config.required_fields:
            if field_name not in record.data or record.data[field_name] is None:
                record.mark_filtered(f"Missing required field: '{field_name}'")
                stats.total_filtered += 1
                filtered = True
                break
        
        if filtered:
            yield record
            continue
        
        # Check text field
        text = record.data.get("text", "")
        
        if not isinstance(text, str):
            record.mark_filtered(f"'text' is not a string: {type(text).__name__}")
            stats.total_filtered += 1
            yield record
            continue
        
        text = text.strip()
        
        if len(text) < config.min_text_length:
            record.mark_filtered(
                f"Text too short: {len(text)} < {config.min_text_length}"
            )
            stats.total_filtered += 1
            yield record
            continue
        
        if len(text) > config.max_text_length:
            # Truncate rather than filter
            record.data["text"] = text[:config.max_text_length]
            logger.debug(f"Record {record.id}: truncated text")
        
        yield record


def transform_stage(records: Iterator[PipelineRecord],
                    config: PipelineConfig,
                    stats: PipelineStats
                    ) -> Generator[PipelineRecord, None, None]:
    """Stage 3: Apply transformations to valid records"""
    
    for record in records:
        # Skip already filtered/errored records
        if record.status != RecordStatus.PENDING:
            yield record
            continue
        
        record.stage = PipelineStage.TRANSFORM
        start = time.perf_counter()
        
        try:
            text = record.data["text"]
            
            if config.lowercase:
                text = text.lower()
            
            if config.remove_punctuation:
                text = re.sub(r'[^\w\s]', '', text)
            
            # Normalize whitespace
            text = " ".join(text.split())
            
            record.data["text"] = text
            record.data["word_count"] = len(text.split())
            record.data["char_count"] = len(text)
            
            record.status = RecordStatus.PROCESSED
            record.processing_time_ms = (time.perf_counter() - start) * 1000
            stats.total_processed += 1
        
        except Exception as e:
            record.mark_error(f"Transform error: {e}")
            stats.total_errors += 1
        
        yield record


def batch_stage(records: Iterator[PipelineRecord],
                batch_size: int,
                stats: PipelineStats
                ) -> Generator[List[PipelineRecord], None, None]:
    """Stage 4: Group records into batches"""
    batch = []
    
    for record in records:
        if record.is_valid:
            batch.append(record)
            
            if len(batch) >= batch_size:
                stats.total_batches += 1
                yield batch
                batch = []
    
    if batch:
        stats.total_batches += 1
        yield batch


# ── Context Manager for Pipeline ─────────────────────────────────────────────

@contextmanager
def pipeline_context(name: str, logger: logging.Logger):
    """Context manager wrapping entire pipeline execution"""
    logger.info(f"{'='*50}")
    logger.info(f"  PIPELINE: {name}")
    logger.info(f"{'='*50}")
    
    start = time.perf_counter()
    stats = PipelineStats()
    
    try:
        yield stats
        elapsed = time.perf_counter() - start
        logger.info(f"\n{stats.summary()}")
        logger.info(f"Pipeline completed in {elapsed:.2f}s")
    
    except Exception as e:
        logger.error(f"Pipeline failed: {type(e).__name__}: {e}")
        raise
    
    finally:
        logger.info(f"{'='*50}")


# ── Async Processing ──────────────────────────────────────────────────────────

async def async_encode_batch(batch: List[PipelineRecord],
                               model_name: str = "mock-encoder"
                               ) -> List[Dict]:
    """Async batch encoding — simulates calling an embedding API"""
    await asyncio.sleep(0.01)   # Simulate API latency
    
    return [
        {
            "id": record.id,
            "text": record.data["text"],
            "embedding": [hash(record.data["text"]) % 100 / 100] * 4,
            "model": model_name
        }
        for record in batch
        if record.is_valid
    ]


async def process_batches_async(batches: List[List[PipelineRecord]],
                                 max_concurrent: int = 5
                                 ) -> List[Dict]:
    """Process multiple batches concurrently"""
    semaphore = asyncio.Semaphore(max_concurrent)
    all_results = []
    
    async def process_one(batch):
        async with semaphore:
            return await async_encode_batch(batch)
    
    tasks = [process_one(batch) for batch in batches]
    batch_results = await asyncio.gather(*tasks)
    
    for batch_result in batch_results:
        all_results.extend(batch_result)
    
    return all_results


# ── Main Pipeline ─────────────────────────────────────────────────────────────

class DataPipelineEngine:
    """
    Complete production data pipeline engine.
    Combines generators, dataclasses, enums, and async processing.
    """
    
    def __init__(self, config: PipelineConfig = None):
        self.config = config or PipelineConfig()
        self.logger = get_logger("pipeline_engine")
    
    def run(self, input_files: List[str],
            output_file: str = None) -> PipelineStats:
        """
        Run the complete synchronous pipeline.
        Returns pipeline statistics.
        """
        with pipeline_context("ML Data Pipeline", self.logger) as stats:
            
            # Build the pipeline (lazy — nothing executes yet)
            loaded = load_stage(input_files, stats, self.logger)
            filtered = filter_stage(loaded, self.config, stats, self.logger)
            transformed = transform_stage(filtered, self.config, stats)
            batched = batch_stage(transformed, self.config.batch_size, stats)
            
            # Consume the pipeline
            all_batches = []
            
            for batch_num, batch in enumerate(batched, 1):
                valid_records = [r for r in batch if r.is_valid]
                
                self.logger.info(
                    f"Batch {batch_num}: {len(valid_records)} valid records"
                )
                
                all_batches.append(batch)
                
                # Check error threshold
                if stats.total_errors > self.config.max_errors:
                    self.logger.error(
                        f"Too many errors ({stats.total_errors}). Stopping."
                    )
                    break
            
            # Async encoding of all batches
            if all_batches:
                self.logger.info(
                    f"\nAsync encoding {len(all_batches)} batches..."
                )
                encoded = asyncio.run(
                    process_batches_async(all_batches, max_concurrent=3)
                )
                self.logger.info(f"Encoded {len(encoded)} records")
                
                # Write output
                if output_file:
                    self._write_output(encoded, output_file)
            
            return stats
    
    def _write_output(self, records: List[Dict],
                       output_file: str) -> None:
        """Write encoded records to output file"""
        Path(output_file).parent.mkdir(parents=True, exist_ok=True)
        
        with open(output_file, "w", encoding="utf-8") as f:
            for record in records:
                f.write(json.dumps(record) + "\n")
        
        self.logger.info(
            f"Output written: {len(records)} records → {output_file}"
        )


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    
    # Create sample data
    Path("data").mkdir(exist_ok=True)
    
    sample_data = [
        {"text": "Transformers changed natural language processing forever", "label": 1},
        {"text": "BERT uses bidirectional encoder representations", "label": 1},
        {"text": "Hi", "label": 0},                    # Too short
        {"text": "Deep learning requires substantial data", "label": 1},
        {"label": 1},                                   # Missing text
        {"text": None, "label": 0},                     # None text
        {"text": "GPT models are decoder-only transformers", "label": 1},
        {"text": "   ", "label": 0},                    # Whitespace only
        {"text": "Attention mechanisms are fundamental to modern AI", "label": 1},
        {"text": "INVALID JSON LINE"},                  # Will be fine
        {"text": "Gradient descent optimizes neural network weights", "label": 1},
        {"text": "Python is the primary language for machine learning", "label": 1},
        {"text": "Fine-tuning adapts pretrained models to new tasks", "label": 1},
        {"text": "Bad", "label": 0},                    # Too short
        {"text": "Vector databases enable semantic similarity search", "label": 1},
    ]
    
    with open("data/pipeline_input.jsonl", "w") as f:
        for record in sample_data:
            f.write(json.dumps(record) + "\n")
    
    # Configure and run pipeline
    config = PipelineConfig(
        min_text_length=15,
        max_text_length=256,
        batch_size=4,
        lowercase=True,
        remove_punctuation=False,
        required_fields=["text", "label"]
    )
    
    engine = DataPipelineEngine(config=config)
    
    stats = engine.run(
        input_files=["data/pipeline_input.jsonl"],
        output_file="data/pipeline_output.jsonl"
    )
    
    print("\nFinal Statistics:")
    print(stats.summary())
```

### Chapter Summary

- Iterators implement __iter__() and __next__(); iterables only need __iter__(); generators are the easiest way to create iterators

- Generator functions use yield to produce values lazily — they pause and resume, holding only current state in memory

- Generator pipelines chain generators to process data lazily — memory usage is O(1) regardless of dataset size

- yield from delegates iteration to another iterable, enabling clean recursive generators

- contextlib.contextmanager creates context managers from generator functions — cleaner than implementing __enter__/__exit__

- functools: partial for pre-filling arguments, lru_cache for memoization, reduce for accumulation

- Type hints make code self-documenting and enable static analysis — use Protocol for structural subtyping

- Dataclasses auto-generate __init__, __repr__, __eq__ — use field(default_factory=...) for mutable defaults

- Enums represent fixed sets of named values — better than magic strings or integers, support methods and properties

- Threading for I/O-bound concurrency, multiprocessing for CPU-bound parallelism, asyncio for many concurrent I/O operations

- asyncio with asyncio.gather() and Semaphore is the right tool for concurrent LLM API calls

- Profile with timeit for timing and tracemalloc for memory — measure before optimizing

### Cheat Sheet

# Generator function
def gen_fn():
    for item in data:
        yield item         # Pauses here, resumes on next()

# Generator expression
gen = (x**2 for x in range(n))   # Lazy, use once
lst = [x**2 for x in range(n)]   # Eager, reusable

# yield from
def chain(*iterables):
    for it in iterables:
        yield from it

# Context manager
from contextlib import contextmanager
@contextmanager
def managed():
    setup()
    try:
        yield resource
    finally:
        cleanup()

# functools
import functools
@functools.lru_cache(maxsize=128)  # Memoize
def expensive(n): ...

functools.partial(fn, fixed_arg=val)   # Pre-fill args
functools.reduce(fn, iterable)         # Accumulate

# Type hints
from typing import Optional, Union, List, Dict, Callable
from typing import Generator, Iterator, Protocol

# Dataclass
from dataclasses import dataclass, field
@dataclass
class Config:
    name: str
    values: list = field(default_factory=list)
    def __post_init__(self): ...   # Post-init validation

# Enum
from enum import Enum, auto
class Status(Enum):
    READY = auto()
    RUNNING = auto()

# Threading
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(max_workers=8) as ex:
    futures = [ex.submit(fn, arg) for arg in args]
    results = [f.result() for f in futures]

# AsyncIO
async def main():
    results = await asyncio.gather(
        async_fn(a), async_fn(b), async_fn(c)
    )
asyncio.run(main())

### Revision Notes

- Generator: lazy, computed on demand, exhausted after one pass, O(1) memory

- yield suspends function state; yield from delegates to sub-iterator

- send(value) sends a value INTO a generator (coroutine pattern)

- lru_cache requires hashable arguments — no lists/dicts as function args

- Dataclass field(default_factory=list) — ALWAYS use for mutable defaults

- @dataclass(frozen=True) makes the class immutable (like a named tuple)

- Protocol enables structural subtyping without explicit inheritance

- GIL: allows only one thread to execute Python at a time; does not affect I/O wait

- asyncio.Semaphore limits concurrent coroutines — essential for API rate limiting

- ProcessPoolExecutor requires top-level functions (not lambdas or nested functions)

- Always if __name__ == "__main__": guard for multiprocessing code

### Further Reading

- Python Docs — Iterators: https://docs.python.org/3/glossary.html#term-iterator

- Python Docs — asyncio: https://docs.python.org/3/library/asyncio.html

- Python Docs — typing: https://docs.python.org/3/library/typing.html

- PEP 557 — Dataclasses: https://peps.python.org/pep-0557/

- Real Python — Generators: https://realpython.com/introduction-to-python-generators/

- Real Python — AsyncIO: https://realpython.com/async-io-python/

### Assignment

Build a Production-Grade Async Dataset Processor that combines everything in this chapter:

- A DataRecord frozen dataclass with text, label, metadata, and computed properties

- A ProcessingStatus enum with states: PENDING, VALID, INVALID, PROCESSED, CACHED

- A generator pipeline: stream_records → validate_records → transform_records → batch_records

- A RecordCache using lru_cache that stores embeddings keyed by normalized text

- An async EmbeddingService that: processes batches concurrently, limits to 5 concurrent requests, retries failed requests with exponential backoff

- A PipelineOrchestrator class that: uses @contextmanager for resource management, runs the sync pipeline to produce batches, feeds batches to the async embedding service, writes results to JSONL with type-annotated methods throughout

- Full type annotations on every function and method

