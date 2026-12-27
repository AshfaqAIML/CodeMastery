---
lesson_id: AIML-ENGINEER-CH01-L04
title: "Functions and Scope"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 29
order: 4
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-4-functions-and-scope"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Functions and Scope

### Learning Objectives

By the end of this chapter you will be able to:

- Define and call functions with confidence

- Understand all argument types: positional, keyword, default, *args, **kwargs

- Explain Python's scoping rules using the LEGB model

- Write lambda functions and use them effectively

- Use higher-order functions: map, filter, reduce

- Build and apply decorators for real AI/ML use cases

- Write clean, reusable, production-quality functions

- Understand recursion and when to use it

### Introduction

Functions are the fundamental unit of reusable code. Every major AI/ML library you will ever use — PyTorch, LangChain, Scikit-learn, FastAPI — is built from thousands of carefully designed functions and methods.

The difference between a beginner who writes scripts and a professional who builds systems comes down largely to how they design functions. Good functions are small, focused, testable, and composable. They have clear inputs, predictable outputs, and no hidden side effects.

This chapter will take you from writing basic functions to understanding closures, decorators, and the functional programming patterns that appear throughout modern AI/ML codebases.

### Defining and Calling Functions

### Basic Function Structure

```py
def function_name(parameters):
    """
    Docstring: describes what the function does,
    its parameters, and what it returns.
    """
    # Function body
    result = some_computation(parameters)
    return result
 def calculate_accuracy(correct_predictions, total_predictions):
    """
    Calculate classification accuracy.

    Args:
        correct_predictions (int): Number of correct predictions
        total_predictions (int): Total number of predictions

    Returns:
        float: Accuracy as a value between 0.0 and 1.0

    Raises:
        ValueError: If total_predictions is zero
    """
    if total_predictions == 0:
        raise ValueError("total_predictions cannot be zero")

    return correct_predictions / total_predictions


# Calling the function
accuracy = calculate_accuracy(850, 1000)
print(f"Accuracy: {accuracy:.2%}")   # Accuracy: 85.00%
```

### Functions Are First-Class Objects

This is one of the most important concepts in Python. Functions can be:

- Assigned to variables

- Passed as arguments to other functions

- Returned from other functions

- Stored in data structures

```py
def relu(x):
    return max(0, x)

def sigmoid(x):
    import math
    return 1 / (1 + math.exp(-x))

def tanh(x):
    import math
    return math.tanh(x)

# Functions stored in a dictionary
activations = {
    "relu": relu,
    "sigmoid": sigmoid,
    "tanh": tanh
}

# Select activation function by name
chosen = "relu"
activation_fn = activations[chosen]

# Apply to values
values = [-2.0, -1.0, 0.0, 1.0, 2.0]
outputs = [activation_fn(v) for v in values]
print(f"Activation: {chosen}")
print(f"Inputs:  {values}")
print(f"Outputs: {outputs}")
```

### Function Arguments

### Positional Arguments

```py
def train(model, dataset, epochs):
    """Positional arguments — order matters"""
    print(f"Training {model} on {dataset} for {epochs} epochs")

# Must be passed in order
train("ResNet50", "ImageNet", 100)

# This means something different
train(100, "ResNet50", "ImageNet")  # Wrong but no error
```

### Keyword Arguments

# Keyword arguments — order does not matter
train(epochs=100, model="ResNet50", dataset="ImageNet")

# Mix positional and keyword — positional MUST come first
train("ResNet50", epochs=100, dataset="ImageNet")

### Default Arguments

```py
def build_optimizer(model_params, lr=0.001, weight_decay=1e-4,
                    optimizer_type="adam"):
    """
    Default arguments allow callers to omit common parameters.
    Defaults should be the most sensible/common values.
    """
    print(f"Building {optimizer_type} optimizer")
    print(f"  Learning rate:  {lr}")
    print(f"  Weight decay:   {weight_decay}")
    return {"type": optimizer_type, "lr": lr, "wd": weight_decay}

# Use all defaults
opt = build_optimizer(model_params=[])

# Override specific defaults
opt = build_optimizer(model_params=[], lr=0.0001)

# Override all
opt = build_optimizer(model_params=[], lr=0.01,
                      weight_decay=0.0, optimizer_type="sgd")
```

### The Mutable Default Argument Trap (Again — It Matters)

# DANGEROUS — this is one of Python's most common bugs
def add_layer(layer, architecture=[]):
    architecture.append(layer)
    return architecture

print(add_layer("conv1"))    # ['conv1']
print(add_layer("conv2"))    # ['conv1', 'conv2'] — WRONG! Should be ['conv2']
print(add_layer("pool1"))    # ['conv1', 'conv2', 'pool1'] — accumulating!

# The list is created ONCE when the function is defined
# and reused across all calls that do not pass architecture

# CORRECT pattern
def add_layer(layer, architecture=None):
    if architecture is None:
        architecture = []
    architecture.append(layer)
    return architecture

print(add_layer("conv1"))    # ['conv1']
print(add_layer("conv2"))    # ['conv2'] — correct

### *args — Variable Positional Arguments

```py
def ensemble_predict(*models, data):
    """
    Accept any number of model predictions.
    *args collects extra positional arguments into a tuple.
    """
    print(f"Ensembling {len(models)} models")
    predictions = [model.predict(data) for model in models]
    # Average the predictions
    avg = sum(predictions) / len(predictions)
    return avg

# Can pass any number of models
# ensemble_predict(model1, model2, model3, data=test_data)
 def log_metrics(*metric_names, prefix=""):
    """
    Practical *args example for logging.
    """
    for name in metric_names:
        full_name = f"{prefix}/{name}" if prefix else name
        print(f"Logging metric: {full_name}")

log_metrics("loss", "accuracy", "f1")
log_metrics("loss", "accuracy", "precision", "recall", prefix="val")
```

### **kwargs — Variable Keyword Arguments

```py
def create_model_config(**kwargs):
    """
    **kwargs collects extra keyword arguments into a dictionary.
    Common in ML frameworks for flexible configuration.
    """
    defaults = {
        "hidden_size": 768,
        "num_layers": 12,
        "num_heads": 12,
        "dropout": 0.1,
        "activation": "gelu",
        "vocab_size": 30522
    }

    # Override defaults with provided values
    config = {**defaults, **kwargs}

    print("Model Configuration:")
    for key, value in config.items():
        marker = " ← custom" if key in kwargs else ""
        print(f"  {key}: {value}{marker}")

    return config

# Use all defaults
config = create_model_config()

# Override some
config = create_model_config(hidden_size=512, num_layers=6,
                             dropout=0.2)
```

### Combining All Argument Types

```py
def full_training_pipeline(model_name,           # positional
                           dataset,              # positional
                           *augmentations,       # *args
                           epochs=10,            # keyword-only default
                           learning_rate=0.001,  # keyword-only default
                           **training_kwargs):   # **kwargs
    """
    Demonstrates the complete argument signature.

    Argument order rule:
    positional → *args → keyword-only → **kwargs
    """
    print(f"Model:         {model_name}")
    print(f"Dataset:       {dataset}")
    print(f"Augmentations: {augmentations}")
    print(f"Epochs:        {epochs}")
    print(f"LR:            {learning_rate}")
    print(f"Extra config:  {training_kwargs}")

full_training_pipeline(
    "BERT",                          # model_name
    "SST-2",                         # dataset
    "random_flip", "color_jitter",   # augmentations (*args)
    epochs=20,                       # keyword-only
    learning_rate=2e-5,              # keyword-only
    warmup_steps=1000,               # goes into **kwargs
    gradient_clip=1.0,               # goes into **kwargs
    mixed_precision=True             # goes into **kwargs
)
```

### Keyword-Only Arguments

```py
# Arguments after * or *args are keyword-only
# They MUST be passed as keyword arguments

def normalize(data, *, method="zscore", clip=False):
    """
    The * enforces that method and clip must be keyword arguments.
    This prevents bugs from positional argument order confusion.
    """
    print(f"Normalizing with method={method}, clip={clip}")

normalize([1, 2, 3], method="minmax", clip=True)   # OK
# normalize([1, 2, 3], "minmax", True)  # TypeError!
```

### Return Values

```py
# No return — returns None implicitly
def log_loss(loss_value):
    print(f"[LOG] Loss: {loss_value:.4f}")
    # Implicit return None

# Return single value
def compute_f1(precision, recall):
    if precision + recall == 0:
        return 0.0
    return 2 * (precision * recall) / (precision + recall)

# Return multiple values (returned as tuple)
def train_epoch(model, data):
    # Simulate training
    train_loss = 0.342
    train_accuracy = 0.891
    samples_processed = 1024

    return train_loss, train_accuracy, samples_processed

# Unpack multiple return values
loss, accuracy, samples = train_epoch(None, None)
print(f"Loss: {loss}, Acc: {accuracy}, Samples: {samples}")

# Return named results as a dictionary (better for many values)
def evaluate_model(model, test_data):
    return {
        "accuracy": 0.923,
        "precision": 0.918,
        "recall": 0.929,
        "f1": 0.923,
        "auc_roc": 0.971,
        "inference_time_ms": 12.4
    }

metrics = evaluate_model(None, None)
print(f"F1 Score: {metrics['f1']:.3f}")
print(f"AUC-ROC: {metrics['auc_roc']:.3f}")
```

### The LEGB Scope Rule

Python resolves variable names by searching four scopes in order:

```py
L — Local:     Variables defined inside the current function
E — Enclosing: Variables in enclosing functions (closures)
G — Global:    Variables defined at module level
B — Built-in:  Python's built-in names (len, print, range, etc.)
 # Built-in scope
x = len([1, 2, 3])   # 'len' is in built-in scope

# Global scope
MODEL_VERSION = "2.0"          # Global variable
LEARNING_RATE = 0.001

def train():
    # Local scope
    epochs = 100               # Local variable
    loss = 0.5

    print(f"Training v{MODEL_VERSION}")  # Accessing global
    print(f"Epochs: {epochs}")           # Accessing local
    print(f"LR: {LEARNING_RATE}")        # Accessing global

train()
# print(epochs)   # NameError — 'epochs' is local to train()
```

### The global Keyword

```py
total_training_steps = 0

def training_step(batch):
    global total_training_steps   # Declare intent to modify global

    # Simulate processing
    loss = 0.5 - (total_training_steps * 0.001)
    total_training_steps += 1     # Modifies the global variable

    return loss

for i in range(5):
    loss = training_step(None)
    print(f"Step {total_training_steps}: loss={loss:.4f}")

print(f"Total steps run: {total_training_steps}")
```

Important: Using global is often a code smell. Better alternatives:

- Pass values as arguments and return new values

- Use a class to encapsulate shared state

- Use a configuration object

### Closures and the Enclosing Scope

A closure is a function that remembers the variables from its enclosing scope even after that scope has finished executing.

```py
def make_learning_rate_scheduler(initial_lr, decay_factor):
    """
    Returns a scheduler function that closes over
    initial_lr and decay_factor.
    """
    step_count = [0]   # Use list to allow mutation in closure

    def get_lr():
        current_lr = initial_lr * (decay_factor ** step_count[0])
        step_count[0] += 1
        return current_lr

    return get_lr   # Return the inner function

# Create two independent schedulers
scheduler_adam = make_learning_rate_scheduler(0.001, 0.95)
scheduler_sgd = make_learning_rate_scheduler(0.1, 0.90)

print("Adam LR schedule:")
for epoch in range(5):
    print(f"  Epoch {epoch}: lr = {scheduler_adam():.6f}")

print("\nSGD LR schedule:")
for epoch in range(5):
    print(f"  Epoch {epoch}: lr = {scheduler_sgd():.6f}")
```

### The nonlocal Keyword

```py
def make_early_stopper(patience):
    """
    Creates an early stopping checker using closure.
    Demonstrates nonlocal for modifying enclosing scope variables.
    """
    best_loss = float('inf')
    counter = 0

    def check(current_loss):
        nonlocal best_loss, counter   # Access enclosing variables

        if current_loss < best_loss:
            best_loss = current_loss
            counter = 0
            return False   # Do not stop
        else:
            counter += 1
            if counter >= patience:
                return True   # Stop training
            return False

    def reset():
        nonlocal best_loss, counter
        best_loss = float('inf')
        counter = 0

    return check, reset

# Usage
early_stop, reset = make_early_stopper(patience=3)

val_losses = [0.9, 0.8, 0.75, 0.76, 0.77, 0.78, 0.79]

for epoch, loss in enumerate(val_losses, 1):
    should_stop = early_stop(loss)
    print(f"Epoch {epoch}: val_loss={loss:.2f} → {'STOP' if should_stop else 'continue'}")
    if should_stop:
        print("Early stopping triggered!")
        break
```

### Lambda Functions

Lambda functions are anonymous single-expression functions. They are useful for short, throwaway functions — especially as arguments to higher-order functions.

# Syntax: lambda parameters: expression

# Regular function
def square(x):
    return x ** 2

# Equivalent lambda
square = lambda x: x ** 2

print(square(5))   # 25

### Lambda in Practice

```py
# Sorting with custom key — extremely common in ML code
models = [
    {"name": "BERT",    "accuracy": 0.921, "params": 110_000_000},
    {"name": "DistilBERT", "accuracy": 0.895, "params": 66_000_000},
    {"name": "RoBERTa", "accuracy": 0.938, "params": 125_000_000},
    {"name": "ALBERT",  "accuracy": 0.915, "params": 12_000_000},
]

# Sort by accuracy descending
by_accuracy = sorted(models, key=lambda m: m["accuracy"], reverse=True)
for m in by_accuracy:
    print(f"{m['name']:15} Acc: {m['accuracy']:.3f}")

print()

# Sort by efficiency: accuracy per million parameters
by_efficiency = sorted(
    models,
    key=lambda m: m["accuracy"] / (m["params"] / 1_000_000),
    reverse=True
)
for m in by_efficiency:
    efficiency = m["accuracy"] / (m["params"] / 1_000_000)
    print(f"{m['name']:15} Efficiency: {efficiency:.4f} acc/M params")
 # Lambda with map and filter
scores = [0.82, 0.91, 0.78, 0.95, 0.88, 0.62]

# Convert to letter grades
grades = list(map(
    lambda s: "A" if s >= 0.90 else "B" if s >= 0.80 else "C",
    scores
))
print(grades)   # ['B', 'A', 'C', 'A', 'B', 'C']

# Filter passing scores
passing = list(filter(lambda s: s >= 0.75, scores))
print(passing)  # [0.82, 0.91, 0.78, 0.95, 0.88]
```

### When NOT to Use Lambda

# WRONG — complex lambda is unreadable
process = lambda x: x.strip().lower().replace("-", "_") if isinstance(x, str) else str(x)

# CORRECT — use a named function
def normalize_feature_name(x):
    """Normalize feature name to snake_case string"""
    if isinstance(x, str):
        return x.strip().lower().replace("-", "_")
    return str(x)

### Higher-Order Functions

A higher-order function either takes a function as an argument or returns a function.

### map()

from functools import reduce

texts = ["  Hello World  ", "  PYTHON  ", "  ai/ml  "]

# Apply a function to every element
cleaned = list(map(str.strip, texts))
lowered = list(map(str.lower, cleaned))
print(lowered)   # ['hello world', 'python', 'ai/ml']

# With lambda
token_lengths = list(map(lambda t: len(t.split()), lowered))
print(token_lengths)   # [2, 1, 1]

# In modern Python, list comprehensions are often preferred over map
# but map is useful when passing existing functions directly

### filter()

```py
dataset = [
    {"text": "Great product", "label": 1, "length": 13},
    {"text": "",              "label": 0, "length": 0},
    {"text": "Terrible",     "label": 0, "length": 8},
    {"text": None,           "label": 1, "length": None},
    {"text": "Amazing!",     "label": 1, "length": 8},
]

def is_valid_sample(sample):
    """Filter function for dataset cleaning"""
    if not sample["text"]:
        return False
    if sample["length"] is None or sample["length"] < 3:
        return False
    return True

valid = list(filter(is_valid_sample, dataset))
print(f"Valid samples: {len(valid)}/{len(dataset)}")
```

### reduce()

```py
from functools import reduce

# Combine multiple metric dictionaries
batch_metrics = [
    {"loss": 0.34, "correct": 28, "total": 32},
    {"loss": 0.29, "correct": 30, "total": 32},
    {"loss": 0.31, "correct": 27, "total": 32},
    {"loss": 0.27, "correct": 31, "total": 32},
]

def combine_metrics(acc, batch):
    return {
        "loss": acc["loss"] + batch["loss"],
        "correct": acc["correct"] + batch["correct"],
        "total": acc["total"] + batch["total"]
    }

combined = reduce(combine_metrics, batch_metrics)
print(f"Total loss:     {combined['loss']:.4f}")
print(f"Total accuracy: {combined['correct']/combined['total']:.2%}")
```

### Decorators

A decorator is a function that wraps another function to add behavior before or after it runs — without modifying the original function's code.

### Understanding Decorators From Scratch

```py
# Step 1: A simple wrapper
def add_logging(func):
    """Wraps a function to add logging"""
    def wrapper(*args, **kwargs):
        print(f"Calling: {func.__name__}")
        result = func(*args, **kwargs)
        print(f"Finished: {func.__name__} → {result}")
        return result
    return wrapper

def compute_loss(predictions, targets):
    return sum((p - t) ** 2 for p, t in zip(predictions, targets)) / len(predictions)

# Manual decoration
logged_compute_loss = add_logging(compute_loss)
loss = logged_compute_loss([0.8, 0.6, 0.9], [1.0, 0.5, 1.0])
 # Step 2: Using the @ syntax (syntactic sugar for the above)
@add_logging
def compute_accuracy(predictions, targets):
    correct = sum(p == t for p, t in zip(predictions, targets))
    return correct / len(predictions)

accuracy = compute_accuracy([1, 0, 1, 1], [1, 0, 0, 1])
```

### Practical ML Decorators

```py
import time
import functools

def timer(func):
    """Measure execution time of any function"""
    @functools.wraps(func)   # Preserves the original function's metadata
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"⏱ {func.__name__} took {elapsed:.4f}s")
        return result
    return wrapper


def retry(max_attempts=3, delay=1.0):
    """Retry a function on failure — useful for API calls to LLMs"""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts:
                        raise
                    print(f"Attempt {attempt} failed: {e}. Retrying in {delay}s...")
                    time.sleep(delay)
        return wrapper
    return decorator


def validate_inputs(func):
    """Validate that numeric inputs are in valid range"""
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        for arg in args:
            if isinstance(arg, (int, float)):
                if not (-1e9 < arg < 1e9):
                    raise ValueError(f"Input {arg} is out of valid range")
        return func(*args, **kwargs)
    return wrapper


# Apply multiple decorators — they stack bottom to top
@timer
@validate_inputs
def train_step(learning_rate, batch_size, num_features):
    """Simulated training step"""
    time.sleep(0.1)   # Simulate work
    loss = learning_rate * num_features / batch_size
    return loss

result = train_step(0.001, 32, 768)
print(f"Loss: {result:.6f}")
 # Decorator with arguments — the three-level pattern
def log_to_file(filename="training.log"):
    """
    Decorator factory: returns a decorator.
    Three levels:
    1. Outer function receives decorator configuration
    2. Middle function receives the function to decorate
    3. Inner function is the actual wrapper
    """
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            result = func(*args, **kwargs)
            with open(filename, "a") as f:
                f.write(f"{time.strftime('%Y-%m-%d %H:%M:%S')} | "
                        f"{func.__name__} | result={result}\n")
            return result
        return wrapper
    return decorator


@log_to_file(filename="experiment.log")
def evaluate(model_name, dataset):
    """Simulated evaluation"""
    return 0.923


@retry(max_attempts=3, delay=0.5)
def call_llm_api(prompt):
    """Simulated LLM API call that might fail"""
    import random
    if random.random() < 0.6:   # 60% chance of failure for demo
        raise ConnectionError("API timeout")
    return f"Response to: {prompt[:30]}..."
```

### Class-Based Decorators

```py
class ModelCache:
    """
    A decorator class that caches model predictions.
    Avoids redundant computation for repeated inputs.
    """
    def __init__(self, func):
        functools.update_wrapper(self, func)
        self.func = func
        self.cache = {}
        self.hits = 0
        self.misses = 0

    def __call__(self, *args):
        cache_key = str(args)

        if cache_key in self.cache:
            self.hits += 1
            return self.cache[cache_key]

        self.misses += 1
        result = self.func(*args)
        self.cache[cache_key] = result
        return result

    def stats(self):
        total = self.hits + self.misses
        hit_rate = self.hits / total if total > 0 else 0
        return f"Cache: {self.hits} hits, {self.misses} misses ({hit_rate:.0%} hit rate)"


@ModelCache
def expensive_embedding(text):
    """Simulate computing a text embedding"""
    time.sleep(0.1)   # Simulate expensive computation
    return hash(text) % 1000   # Fake embedding


# First calls are slow (misses), repeated calls are instant (hits)
texts = ["hello world", "AI is amazing", "hello world", "hello world"]
for text in texts:
    embedding = expensive_embedding(text)
    print(f"'{text[:20]}' → {embedding}")

print(expensive_embedding.stats())
```

### Recursion

A function that calls itself is recursive. Recursion is elegant for problems with self-similar structure.

```py
def factorial(n):
    """
    Classic recursive function.
    Base case + recursive case pattern.
    """
    if n <= 1:       # Base case — stops recursion
        return 1
    return n * factorial(n - 1)   # Recursive case

print(factorial(5))   # 120

# Tree of calls:
# factorial(5)
#   → 5 * factorial(4)
#         → 4 * factorial(3)
#               → 3 * factorial(2)
#                     → 2 * factorial(1)
#                           → 1
 # Recursive directory traversal — real use case
import os

def list_python_files(directory, depth=0):
    """Recursively list all .py files in a directory"""
    indent = "  " * depth

    try:
        items = os.listdir(directory)
    except PermissionError:
        return

    for item in sorted(items):
        path = os.path.join(directory, item)

        if os.path.isdir(path) and not item.startswith('.'):
            print(f"{indent}📁 {item}/")
            list_python_files(path, depth + 1)

        elif item.endswith('.py'):
            size = os.path.getsize(path)
            print(f"{indent}📄 {item} ({size} bytes)")

# list_python_files(".")
 # Memoized recursion — essential for performance
from functools import lru_cache

@lru_cache(maxsize=None)
def fibonacci(n):
    """
    Without memoization: O(2^n) time complexity
    With @lru_cache: O(n) time complexity
    """
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

# This would be impossibly slow without caching
print(fibonacci(100))    # 354224848179261915075

# lru_cache stats
print(fibonacci.cache_info())
```

### Python Recursion Limit

```py
import sys
print(sys.getrecursionlimit())   # Default: 1000

# For deep recursion, convert to iterative or increase limit
sys.setrecursionlimit(10000)

# Better: convert recursion to iteration using a stack
def iterative_tree_traversal(root):
    """Iterative DFS — avoids recursion limit for deep trees"""
    stack = [root]
    visited = []

    while stack:
        node = stack.pop()
        visited.append(node)

        # Add children to stack
        for child in node.get("children", []):
            stack.append(child)

    return visited
```

### Real-World Applications

### Function Design for ML Pipelines

```py
from typing import Optional, Union, List, Dict, Callable, Tuple
import random

def create_ml_pipeline(
    preprocessors: List[Callable],
    model: Callable,
    postprocessors: Optional[List[Callable]] = None,
    *,
    batch_size: int = 32,
    device: str = "cpu"
) -> Callable:
    """
    Factory function that builds a complete ML inference pipeline.

    Args:
        preprocessors: List of functions to apply to input data
        model: The model's inference function
        postprocessors: Optional list of post-processing functions
        batch_size: Number of samples to process at once
        device: Computation device

    Returns:
        A pipeline function ready for inference
    """
    if postprocessors is None:
        postprocessors = []

    def pipeline(raw_input: Union[str, List[str]]) -> Dict:
        # Normalize input to list
        if isinstance(raw_input, str):
            raw_input = [raw_input]

        results = []

        # Process in batches
        for i in range(0, len(raw_input), batch_size):
            batch = raw_input[i:i + batch_size]

            # Apply preprocessors sequentially
            processed = batch
            for preprocess_fn in preprocessors:
                processed = [preprocess_fn(x) for x in processed]

            # Run model inference
            predictions = model(processed)

            # Apply postprocessors
            for postprocess_fn in postprocessors:
                predictions = [postprocess_fn(p) for p in predictions]

            results.extend(predictions)

        return {
            "inputs": raw_input,
            "outputs": results,
            "count": len(results),
            "device": device
        }

    # Attach metadata to the pipeline
    pipeline.__name__ = "ml_pipeline"
    pipeline.preprocessors = preprocessors
    pipeline.model = model
    pipeline.config = {"batch_size": batch_size, "device": device}

    return pipeline


# Build a simple text classification pipeline
def lowercase(text): return text.lower()
def strip_whitespace(text): return text.strip()
def fake_model(texts): return [random.choice(["positive", "negative"]) for _ in texts]
def add_confidence(label): return {"label": label, "confidence": random.uniform(0.7, 0.99)}

classifier = create_ml_pipeline(
    preprocessors=[strip_whitespace, lowercase],
    model=fake_model,
    postprocessors=[add_confidence],
    batch_size=16,
    device="cuda"
)

output = classifier(["  Great product!  ", "Terrible quality", "Amazing value"])
for inp, out in zip(output["inputs"], output["outputs"]):
    print(f"'{inp}' → {out}")
```

### Common Mistakes

### Forgetting functools.wraps

```py
import functools

def my_decorator(func):
    # WITHOUT @functools.wraps — loses metadata
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

def my_decorator_correct(func):
    # WITH @functools.wraps — preserves metadata
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@my_decorator
def train(): """Train the model"""

@my_decorator_correct
def evaluate(): """Evaluate the model"""

print(train.__name__)      # 'wrapper' — WRONG
print(evaluate.__name__)   # 'evaluate' — CORRECT
```

### Returning vs Printing

```py
# WRONG — function prints instead of returning
def calculate_bmi(weight, height):
    bmi = weight / (height ** 2)
    print(f"BMI: {bmi:.1f}")   # Can't use this value elsewhere!

# CORRECT — function returns, caller decides what to do
def calculate_bmi(weight, height):
    return weight / (height ** 2)

bmi = calculate_bmi(70, 1.75)
print(f"BMI: {bmi:.1f}")          # Caller prints
if bmi > 25: print("Overweight")  # Caller uses for logic
```

### Too Many Arguments

```py
# WRONG — hard to call, hard to read
def train(model, data, labels, epochs, lr, wd,
          momentum, scheduler, warmup, grad_clip,
          device, mixed_precision, log_every, save_path):
    pass

# CORRECT — group related args into a config object
from dataclasses import dataclass

@dataclass
class TrainingConfig:
    epochs: int = 10
    learning_rate: float = 0.001
    weight_decay: float = 1e-4
    momentum: float = 0.9
    warmup_steps: int = 0
    grad_clip: float = 1.0
    device: str = "cpu"
    mixed_precision: bool = False
    log_every: int = 100
    save_path: str = "checkpoints/"

def train(model, data, labels, config: TrainingConfig):
    print(f"Training for {config.epochs} epochs on {config.device}")
```

### Interview Questions

### Beginner Level

What is the difference between a parameter and an argument?

A parameter is the variable listed in the function definition. An argument is the actual value passed to the function when it is called. In def add(x, y), x and y are parameters. In add(3, 5), 3 and 5 are arguments.

What does *args and **kwargs do?

*args collects any extra positional arguments into a tuple inside the function. **kwargs collects any extra keyword arguments into a dictionary. They allow functions to accept a variable number of arguments. The names args and kwargs are conventions — the * and ** are what matter syntactically.

What is a lambda function and when should you use it?

A lambda is an anonymous single-expression function. Use it for short, simple functions passed as arguments to sorted(), map(), or filter(). Do not use lambdas for complex logic — use a named function with a docstring instead.

### Intermediate Level

Explain Python's LEGB scope rule with an example.

Python resolves names by searching four scopes in order: Local (inside current function), Enclosing (in outer functions for closures), Global (module level), Built-in (Python builtins like len, print). If a name is not found in any scope, Python raises a NameError. The global keyword allows a function to modify a global variable. The nonlocal keyword allows an inner function to modify a variable in an enclosing function's scope.

What is a closure and how is it used in ML?

A closure is a function that retains access to variables from its enclosing scope even after that scope has finished executing. In ML, closures are used to create factory functions — for example, make_lr_scheduler(initial_lr, decay) returns a scheduler function that remembers initial_lr and decay. Each call to the factory creates an independent scheduler with its own state.

How do decorators work, and what is @functools.wraps for?

A decorator is a function that takes a function as input and returns a modified function. The @decorator syntax is equivalent to func = decorator(func). @functools.wraps(func) is applied to the wrapper function inside a decorator to copy the original function's __name__, __doc__, and other metadata to the wrapper. Without it, tools like help(), logging, and debugging see the wrapper's metadata instead of the original function's.

### Advanced Level

What is the difference between a decorator and a decorator factory?

A decorator takes a function and returns a function: @my_decorator. A decorator factory is a function that takes configuration arguments and returns a decorator: @my_decorator(param=value). When you use @retry(max_attempts=3), retry(max_attempts=3) is called first and must return a decorator function, which is then applied to the decorated function. This is the three-level pattern: outer (config) → middle (receives function) → inner (wrapper).

### Practical Exercises

Exercise 1: Write a function moving_average(data, window_size) that returns a list of moving averages. Use only built-in Python (no NumPy). For a window of 3 over [1, 2, 3, 4, 5, 6], output should be [2.0, 3.0, 4.0, 5.0].

Exercise 2: Write a decorator @type_check that validates the types of the first two arguments of any function against expected types passed to the decorator factory. Example: @type_check(str, int) should raise TypeError if the first arg is not str or the second is not int.

Exercise 3: Create a function compose(*functions) that returns a new function applying all given functions right to left. For example compose(double, increment, square)(3) should compute double(increment(square(3))).

Exercise 4: Write a memoization decorator @memoize from scratch (without using functools.lru_cache) that caches function results. Include a method to clear the cache and print cache statistics.

Exercise 5: Create a pipeline(*functions) function that returns a function applying functions left to right (opposite of compose). Use it to build a text preprocessing pipeline: strip → lowercase → remove_punctuation → split_words.

### Mini Project: Function-Based ML Experiment Framework

```py
# experiment_framework.py
# A lightweight experiment tracking framework built entirely with functions
# Demonstrates closures, decorators, higher-order functions, and *args/**kwargs

import time
import functools
from typing import Callable, Dict, Any, List

# ── Experiment Registry ──────────────────────────────────────────────────────

_experiments: Dict[str, Dict] = {}

def experiment(name: str, tags: List[str] = None):
    """
    Decorator factory that registers a function as an ML experiment.
    Tracks execution time, parameters, and results automatically.
    """
    def decorator(func: Callable) -> Callable:
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            print(f"\n{'='*60}")
            print(f"  EXPERIMENT: {name}")
            print(f"  Tags: {tags or []}")
            print(f"{'='*60}")

            start_time = time.perf_counter()
            try:
                result = func(*args, **kwargs)
                status = "SUCCESS"
            except Exception as e:
                result = None
                status = f"FAILED: {e}"
                raise
            finally:
                elapsed = time.perf_counter() - start_time
                _experiments[name] = {
                    "status": status,
                    "duration": elapsed,
                    "tags": tags or [],
                    "result": result,
                    "kwargs": kwargs
                }
                print(f"\n  Duration: {elapsed:.3f}s | Status: {status}")
                print(f"{'='*60}")

            return result
        return wrapper
    return decorator


# ── Metric Tracker ───────────────────────────────────────────────────────────

def make_metric_tracker():
    """
    Closure-based metric tracker.
    Each call creates an independent tracker with its own state.
    """
    _metrics: Dict[str, List] = {}

    def log(metric_name: str, value: float, step: int = None):
        if metric_name not in _metrics:
            _metrics[metric_name] = []
        _metrics[metric_name].append({
            "value": value,
            "step": step or len(_metrics[metric_name])
        })

    def get(metric_name: str) -> List:
        return _metrics.get(metric_name, [])

    def best(metric_name: str, mode: str = "min") -> float:
        values = [entry["value"] for entry in get(metric_name)]
        if not values:
            return None
        return min(values) if mode == "min" else max(values)

    def summary() -> None:
        print("\n  Metrics Summary:")
        print("  " + "-" * 40)
        for name, entries in _metrics.items():
            values = [e["value"] for e in entries]
            print(f"  {name}:")
            print(f"    Steps logged: {len(values)}")
            print(f"    Last:  {values[-1]:.6f}")
            print(f"    Best:  {min(values):.6f}")
            print(f"    Worst: {max(values):.6f}")

    return log, get, best, summary


# ── Pipeline Builder ─────────────────────────────────────────────────────────

def build_pipeline(*steps: Callable) -> Callable:
    """
    Build a data pipeline from a sequence of functions.
    Each function's output becomes the next function's input.
    """
    def pipeline(data: Any) -> Any:
        result = data
        for step in steps:
            step_name = getattr(step, '__name__', str(step))
            result = step(result)
            print(f"  ✓ {step_name}: {type(result).__name__}")
        return result

    pipeline.__name__ = " → ".join(
        getattr(s, '__name__', '?') for s in steps
    )
    return pipeline


# ── Experiments ──────────────────────────────────────────────────────────────

import random

@experiment(name="linear_baseline", tags=["baseline", "linear"])
def run_linear_baseline(dataset_size=1000, features=10, **training_kwargs):
    """Simulated linear model experiment"""
    log, get, best, summary = make_metric_tracker()

    print(f"\n  Dataset: {dataset_size} samples, {features} features")
    print(f"  Config:  {training_kwargs}")

    for epoch in range(1, training_kwargs.get("epochs", 20) + 1):
        # Simulate training
        train_loss = 2.0 * (0.92 ** epoch) + random.uniform(-0.01, 0.01)
        val_loss = train_loss + random.uniform(0.01, 0.05)
        accuracy = 1.0 - val_loss / 2.0

        log("train_loss", train_loss, epoch)
        log("val_loss", val_loss, epoch)
        log("accuracy", accuracy, epoch)

        if epoch % 5 == 0:
            print(f"  Epoch {epoch:3d} | train_loss={train_loss:.4f} "
                  f"| val_loss={val_loss:.4f} | acc={accuracy:.4f}")

    summary()
    return {"best_val_loss": best("val_loss"), "best_accuracy": best("accuracy", mode="max")}


@experiment(name="neural_network", tags=["deep_learning", "mlp"])
def run_neural_network(hidden_sizes=(128, 64), dropout=0.2, **training_kwargs):
    """Simulated neural network experiment"""
    log, get, best, summary = make_metric_tracker()

    print(f"\n  Architecture: {hidden_sizes}, dropout={dropout}")

    # Build preprocessing pipeline
    def normalize(x): return x
    def augment(x): return x
    def batch(x): return x

    preprocessing = build_pipeline(normalize, augment, batch)
    preprocessing("training data")

    for epoch in range(1, training_kwargs.get("epochs", 20) + 1):
        complexity_bonus = sum(hidden_sizes) / 1000
        train_loss = 1.5 * (0.90 ** epoch) + random.uniform(-0.02, 0.02)
        val_loss = train_loss + random.uniform(0.005, 0.03)
        accuracy = min(0.99, 0.65 + complexity_bonus + (1 - val_loss))

        log("train_loss", train_loss, epoch)
        log("val_loss", val_loss, epoch)
        log("accuracy", accuracy, epoch)

        if epoch % 5 == 0:
            print(f"  Epoch {epoch:3d} | train_loss={train_loss:.4f} "
                  f"| val_loss={val_loss:.4f} | acc={accuracy:.4f}")

    summary()
    return {"best_val_l
oss": best("val_loss"), "best_accuracy": best("accuracy", mode="max")}


# ── Experiment Comparison ────────────────────────────────────────────────────

def compare_experiments(*experiment_names: str) -> None:
    """Compare results of registered experiments"""
    print(f"\n{'='*60}")
    print("  EXPERIMENT COMPARISON")
    print(f"{'='*60}")
    print(f"  {'Experiment':<25} {'Duration':>10} {'Status':<15}")
    print(f"  {'-'*50}")
    for name in experiment_names:
        if name not in _experiments:
            print(f"  {name:<25} {'NOT FOUND':>10}")
            continue
        exp = _experiments[name]
        print(f"  {name:<25} {exp['duration']:>8.3f}s   {exp['status']:<15}")

        if exp["result"] and isinstance(exp["result"], dict):
            for key, value in exp["result"].items():
                print(f"    └─ {key}: {value:.4f}")


# ── Main ─────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    # Run experiments
    run_linear_baseline(
        dataset_size=5000,
        features=20,
        epochs=20,
        learning_rate=0.01
    )

    run_neural_network(
        hidden_sizes=(256, 128, 64),
        dropout=0.3,
        epochs=20,
        learning_rate=0.001
    )

    # Compare
    compare_experiments("linear_baseline", "neural_network")
```

### Chapter Summary

- Functions are first-class objects in Python — they can be assigned, passed, returned, and stored

- Argument types in order: positional → *args → keyword-only → **kwargs

- Never use mutable objects as default arguments — use None and initialize inside

- Python resolves names using LEGB: Local → Enclosing → Global → Built-in

- global modifies module-level variables; nonlocal modifies enclosing function variables

- Closures retain access to enclosing scope variables — powerful for factory functions

- Lambda functions are anonymous single-expression functions — use for short, simple cases only

- map(), filter(), reduce() apply functions to iterables — often replaced by comprehensions

- Decorators wrap functions to add behavior — always use @functools.wraps inside decorators

- Decorator factories add configuration to decorators using the three-level pattern

- @lru_cache memoizes recursive functions and eliminates redundant computation

- Recursion requires a base case and a recursive case — Python defaults to 1000 call depth

### Cheat Sheet

# Function definition
def func(pos, /, normal, *, kw_only, **kwargs):
    return result

# Lambda
fn = lambda x, y: x + y

# Scope modifiers
global var_name      # Modify global variable
nonlocal var_name    # Modify enclosing variable

# Decorator template
import functools
def decorator(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        # before
        result = func(*args, **kwargs)
        # after
        return result
    return wrapper

# Decorator factory template
def decorator_factory(config):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            return func(*args, **kwargs)
        return wrapper
    return decorator

# Higher-order functions
map(fn, iterable)          # Apply fn to each element
filter(fn, iterable)       # Keep elements where fn is True
reduce(fn, iterable)       # Accumulate with fn

# Memoization
from functools import lru_cache
@lru_cache(maxsize=128)
def expensive(n): ...

### Revision Notes

- def defines a function; the body runs only when called

- return exits the function; bare return or no return → None

- Positional args must come before keyword args in a call

- *args → tuple, **kwargs → dict inside the function

- LEGB: search order for name resolution in Python

- A closure = inner function + remembered enclosing variables

- @decorator is syntactic sugar for func = decorator(func)

- @functools.wraps is mandatory inside decorators to preserve metadata

- lru_cache converts exponential recursion to linear with memoization

- Python recursion limit = 1000 by default; use iteration for deep trees

### Further Reading

- Python Docs — Defining Functions: https://docs.python.org/3/tutorial/controlflow.html#defining-functions

- PEP 3107 — Function Annotations: https://peps.python.org/pep-3107/

- Real Python — Decorators: https://realpython.com/primer-on-python-decorators/

- Real Python — Closures: https://realpython.com/inner-functions-what-are-they-good-for/

- Fluent Python (Book) — Chapter 7: Functions as First-Class Objects

### Assignment

Build a Decorator Library for ML Projects containing four production-quality decorators:

- @timeout(seconds) — raises TimeoutError if a function runs longer than seconds

- @rate_limit(calls_per_second) — limits how frequently a function can be called (useful for API rate limiting)

- @track_memory — logs memory usage before and after the function call using the tracemalloc module

- @deprecated(message, replacement) — prints a deprecation warning with a migration message when the function is called, but still calls it

Each decorator must:

- Use @functools.wraps

- Accept the decorated function with any *args and **kwargs

- Work correctly when multiple decorators are stacked

- Include a docstring explaining its purpose and parameters

