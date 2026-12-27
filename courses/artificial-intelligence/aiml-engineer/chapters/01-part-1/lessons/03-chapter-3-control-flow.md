---
lesson_id: AIML-ENGINEER-CH01-L03
title: "Control Flow"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 27
order: 3
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-3-control-flow"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Control Flow

### Learning Objectives

By the end of this chapter you will be able to:

- Write conditional logic using if, elif, and else statements

- Use for loops and while loops confidently and correctly

- Control loop execution with break, continue, and pass

- Write nested loops and understand their performance implications

- Use list comprehensions and generator expressions professionally

- Apply control flow patterns commonly seen in AI/ML codebases

- Recognize and avoid the most common control flow mistakes

### Introduction

Control flow is what transforms a script that runs top-to-bottom into a program that makes decisions, repeats operations, and responds to data. Every machine learning training loop, every data preprocessing pipeline, every agent decision cycle is built on control flow.

In AI/ML specifically, you will write thousands of loops — loops over epochs, over batches, over tokens, over documents, over agent steps. Understanding how to write them efficiently, readably, and correctly is a core engineering skill.

This chapter covers not just the syntax but the professional patterns that separate beginner code from production-quality code.

### Conditional Statements

### The if Statement

The if statement evaluates a condition and executes a block of code only if that condition is True.

# Basic if statement
validation_accuracy = 0.94

if validation_accuracy > 0.90:
    print("Model meets production threshold")
    print("Ready for deployment review")

Python uses indentation to define code blocks. There are no curly braces. The standard is 4 spaces per level. This is enforced by the language — incorrect indentation causes an IndentationError.

### if-elif-else

```py
loss = 0.043

if loss < 0.01:
    status = "Excellent"
    action = "Deploy to production"
elif loss < 0.05:
    status = "Good"
    action = "Run additional validation"
elif loss < 0.10:
    status = "Acceptable"
    action = "Continue training"
elif loss < 0.20:
    status = "Poor"
    action = "Tune hyperparameters"
else:
    status = "Failed"
    action = "Debug model architecture"

print(f"Loss: {loss:.4f}")
print(f"Status: {status}")
print(f"Action: {action}")
```

Key rules:

- Only one if per block

- Zero or more elif clauses

- At most one else clause

- Python evaluates conditions top to bottom and stops at the first True

- The else block runs only if all conditions above were False

### Nested Conditionals

model_type = "classification"
dataset_size = 150_000
has_gpu = True

if model_type == "classification":
    if dataset_size > 100_000:
        if has_gpu:
            recommendation = "Train deep neural network with GPU"
        else:
            recommendation = "Use XGBoost or LightGBM"
    else:
        recommendation = "Use Logistic Regression or SVM"
elif model_type == "regression":
    recommendation = "Use Linear Regression or Random Forest"
else:
    recommendation = "Review problem definition"

print(recommendation)

Deeply nested conditionals hurt readability. A professional pattern is early return or guard clauses to flatten the nesting:

```py
def get_model_recommendation(model_type, dataset_size, has_gpu):
    """Flat structure using guard clauses"""
    
    if model_type not in ("classification", "regression"):
        return "Review problem definition"
    
    if model_type == "regression":
        return "Use Linear Regression or Random Forest"
    
    # Now we know it's classification
    if dataset_size <= 100_000:
        return "Use Logistic Regression or SVM"
    
    if has_gpu:
        return "Train deep neural network with GPU"
    
    return "Use XGBoost or LightGBM"


print(get_model_recommendation("classification", 150_000, True))
```

### The Ternary Expression

Python's one-line conditional:

# Syntax: value_if_true if condition else value_if_false
score = 0.87
label = "positive" if score >= 0.5 else "negative"
print(label)   # positive

# Real ML use cases
split = "train" if is_training else "validation"
activation = "relu" if depth > 3 else "sigmoid"
device = "cuda" if torch.cuda.is_available() else "cpu"

# Can be chained but avoid more than one level
grade = "A" if score >= 0.9 else "B" if score >= 0.8 else "C"
# This works but gets hard to read — use if-elif for 3+ conditions

### Match Statement (Python 3.10+)

Python 3.10 introduced structural pattern matching — similar to switch/case in other languages but far more powerful:

```py
model_name = "bert"

match model_name:
    case "bert" | "roberta" | "distilbert":
        print("Encoder-only transformer (good for classification)")
    case "gpt2" | "gpt-j" | "llama":
        print("Decoder-only transformer (good for generation)")
    case "t5" | "bart":
        print("Encoder-decoder transformer (good for translation/summarization)")
    case _:
        print(f"Unknown model: {model_name}")
 # Pattern matching with data structures
def process_api_response(response):
    match response:
        case {"status": "success", "data": data}:
            return f"Success: {data}"
        case {"status": "error", "message": msg}:
            return f"Error: {msg}"
        case {"status": "pending"}:
            return "Request is still processing"
        case _:
            return "Unknown response format"

print(process_api_response({"status": "success", "data": [1, 2, 3]}))
print(process_api_response({"status": "error", "message": "Timeout"}))
```

### For Loops

The for loop in Python iterates over any iterable — sequences, collections, generators, files, and custom objects.

### Basic For Loop

```py
# Iterating over a list
frameworks = ["PyTorch", "TensorFlow", "JAX", "Keras"]

for framework in frameworks:
    print(f"Framework: {framework}")

# Iterating over a string
for char in "BERT":
    print(char)

# Iterating over a range
for epoch in range(10):      # 0, 1, 2, ..., 9
    print(f"Epoch {epoch}")

# range(start, stop, step)
for i in range(0, 100, 10):  # 0, 10, 20, ..., 90
    print(i)

for i in range(10, 0, -1):   # 10, 9, 8, ..., 1 (countdown)
    print(i)
```

### enumerate() — The Professional Way to Loop with Index

```py
# WRONG — amateur approach
layers = ["embedding", "attention", "feedforward", "output"]
for i in range(len(layers)):
    print(f"Layer {i}: {layers[i]}")

# CORRECT — Pythonic approach
for i, layer in enumerate(layers):
    print(f"Layer {i}: {layer}")

# enumerate with custom start
for i, layer in enumerate(layers, start=1):
    print(f"Layer {i}: {layer}")
```

### zip() — Iterating Multiple Sequences Together

```py
# Iterating over parallel lists
epochs =     [1,      2,      3,      4,      5]
train_loss = [2.341,  1.876,  1.432,  1.108,  0.891]
val_loss =   [2.412,  1.943,  1.521,  1.234,  1.012]

for epoch, t_loss, v_loss in zip(epochs, train_loss, val_loss):
    overfit_flag = "⚠️ Overfitting" if v_loss > t_loss * 1.1 else "✓ Good"
    print(f"Epoch {epoch:2d} | Train: {t_loss:.3f} | Val: {v_loss:.3f} | {overfit_flag}")
 # zip stops at the shortest iterable by default
# Use itertools.zip_longest to pad shorter iterables
from itertools import zip_longest

a = [1, 2, 3]
b = ["a", "b"]

for x, y in zip_longest(a, b, fillvalue=None):
    print(x, y)
# 1 a
# 2 b
# 3 None
```

### Iterating Over Dictionaries

```py
hyperparams = {
    "learning_rate": 0.001,
    "batch_size": 32,
    "epochs": 100,
    "dropout": 0.3
}

# Iterate over keys (default)
for key in hyperparams:
    print(key)

# Iterate over values
for value in hyperparams.values():
    print(value)

# Iterate over key-value pairs (most common)
for key, value in hyperparams.items():
    print(f"{key}: {value}")

# Building a new dict from an existing one
scaled_params = {k: v * 10 for k, v in hyperparams.items()
                 if isinstance(v, float)}
print(scaled_params)
```

### Useful Built-in Functions for Loops

```py
scores = [0.82, 0.91, 0.78, 0.95, 0.88, 0.73]

# sorted() — returns new sorted list
for score in sorted(scores, reverse=True):
    print(f"{score:.2f}")

# reversed() — iterates in reverse without creating new list
for score in reversed(scores):
    print(score)

# filter() — filters elements based on function
high_scores = list(filter(lambda s: s > 0.85, scores))
print(high_scores)   # [0.91, 0.95, 0.88]

# map() — applies function to each element
percentages = list(map(lambda s: f"{s:.0%}", scores))
print(percentages)   # ['82%', '91%', '78%', '95%', '88%', '73%']

# any() and all()
print(any(s > 0.90 for s in scores))    # True — at least one above 0.90
print(all(s > 0.70 for s in scores))    # True — all above 0.70
print(all(s > 0.85 for s in scores))    # False

# min(), max(), sum() with iterables
print(f"Best:    {max(scores):.2f}")
print(f"Worst:   {min(scores):.2f}")
print(f"Average: {sum(scores)/len(scores):.2f}")
```

### While Loops

The while loop executes as long as its condition remains True. Use it when you do not know in advance how many iterations are needed.

### Basic While Loop

```py
# Training until convergence
loss = 10.0
target_loss = 0.01
epoch = 0
max_epochs = 1000

while loss > target_loss and epoch < max_epochs:
    loss *= 0.85     # Simulate loss decreasing each epoch
    epoch += 1
    
    if epoch % 100 == 0:
        print(f"Epoch {epoch:4d} | Loss: {loss:.6f}")

print(f"\nStopped at epoch {epoch}")
print(f"Final loss: {loss:.6f}")
if loss <= target_loss:
    print("Converged successfully")
else:
    print("Reached max epochs without convergence")
```

### While with User Input

```py
def get_valid_learning_rate():
    """Keep asking until valid input is provided"""
    while True:
        try:
            lr = float(input("Enter learning rate (e.g. 0.001): "))
            if 1e-6 <= lr <= 1.0:
                return lr
            else:
                print(f"Learning rate must be between 1e-6 and 1.0")
        except ValueError:
            print("Please enter a valid number")

# learning_rate = get_valid_learning_rate()
```

### Infinite Loops with Break

```py
# Polling loop — common in agent systems and servers
import random

def check_model_status():
    """Simulates checking if async model training is complete"""
    return random.random() > 0.7   # 30% chance of being ready

attempt = 0
max_attempts = 20

while True:
    attempt += 1
    is_ready = check_model_status()
    
    print(f"Attempt {attempt}: {'Ready!' if is_ready else 'Still training...'}")
    
    if is_ready:
        print("Model training complete!")
        break
    
    if attempt >= max_attempts:
        print("Timeout: model training took too long")
        break
```

### Loop Control: break, continue, pass

### break — Exit the Loop Immediately

```py
# Search for first model exceeding threshold
model_scores = [0.72, 0.81, 0.69, 0.93, 0.88, 0.95]
threshold = 0.90
found_model = None

for i, score in enumerate(model_scores):
    print(f"Checking model {i}: {score:.2f}")
    if score >= threshold:
        found_model = i
        break   # Stop searching once found

if found_model is not None:
    print(f"\nFirst model exceeding threshold: Model {found_model}")
else:
    print("\nNo model exceeded the threshold")
```

### continue — Skip to the Next Iteration

```py
# Process only valid data points — skip corrupted ones
dataset = [
    {"text": "Great product!", "label": 1},
    {"text": None,             "label": 1},   # corrupted
    {"text": "",               "label": 0},   # empty
    {"text": "Terrible",      "label": 0},
    {"text": "Amazing!",      "label": 1},
    {"text": "Bad quality",   "label": None}, # missing label
]

valid_samples = []

for i, sample in enumerate(dataset):
    # Skip samples with missing text
    if not sample["text"]:
        print(f"Sample {i}: Skipping — missing text")
        continue
    
    # Skip samples with missing label
    if sample["label"] is None:
        print(f"Sample {i}: Skipping — missing label")
        continue
    
    # Valid sample — process it
    valid_samples.append(sample)
    print(f"Sample {i}: ✓ Added to dataset")

print(f"\nValid samples: {len(valid_samples)}/{len(dataset)}")
```

### pass — Do Nothing (Placeholder)

# pass is used as a placeholder when syntax requires a block
# but you have nothing to put there yet

class CustomTransformer:
    """Placeholder class to be implemented later"""
    pass

def train_model():
    """TODO: Implement training logic"""
    pass

# Also useful in exception handling when you intentionally
# want to ignore an exception
for item in [1, 2, "three", 4, "five"]:
    try:
        result = item * 2.0
        print(result)
    except TypeError:
        pass   # Silently skip non-numeric items

### for-else and while-else

Python has an unusual feature: else clauses on loops. The else block runs if the loop completed without hitting a break.

```py
# Search for a hyperparameter combination that works
param_combinations = [
    {"lr": 0.1,   "dropout": 0.5},
    {"lr": 0.01,  "dropout": 0.3},
    {"lr": 0.001, "dropout": 0.2},
]

TARGET_ACCURACY = 0.95

for params in param_combinations:
    # Simulate training with these params
    simulated_accuracy = 1 / (1 + params["lr"] * 10) * (1 - params["dropout"])
    print(f"Params: {params} → Accuracy: {simulated_accuracy:.3f}")
    
    if simulated_accuracy >= TARGET_ACCURACY:
        print(f"Found working params: {params}")
        break
else:
    # This runs only if no break occurred
    print("No combination achieved target accuracy — expand search space")
```

### Nested Loops

### Basic Nested Loops

```py
# Confusion matrix display
classes = ["Cat", "Dog", "Bird"]
confusion_matrix = [
    [45, 3,  2],
    [4,  38, 8],
    [1,  5,  44]
]

print(f"{'':>8}", end="")
for cls in classes:
    print(f"{cls:>8}", end="")
print()

for i, row in enumerate(confusion_matrix):
    print(f"{classes[i]:>8}", end="")
    for val in row:
        print(f"{val:>8}", end="")
    print()
```

### Performance Warning with Nested Loops

```py
# O(n²) — gets slow quickly
# Fine for small datasets, problematic for large ones

import time

n = 1000
data = list(range(n))

# Nested loop — O(n²)
start = time.time()
pairs = []
for i in data:
    for j in data:
        if i < j:
            pairs.append((i, j))
elapsed = time.time() - start
print(f"Nested loop: {elapsed:.3f}s, {len(pairs)} pairs")

# In AI/ML: always prefer vectorized NumPy/PyTorch operations
# over nested Python loops for numerical computations
```

### List Comprehensions

List comprehensions are one of Python's most powerful and readable features. They are heavily used in AI/ML code for data transformation.

### Basic Syntax

# Traditional loop
squares = []
for x in range(10):
    squares.append(x ** 2)

# List comprehension — equivalent, more readable
squares = [x ** 2 for x in range(10)]
print(squares)   # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

### With Conditions

```py
# [expression for item in iterable if condition]
scores = [0.82, 0.91, 0.78, 0.95, 0.88, 0.73, 0.62, 0.97]

# Filter: only high scores
high_scores = [s for s in scores if s > 0.85]
print(high_scores)   # [0.91, 0.95, 0.88, 0.97]

# Filter and transform: convert high scores to percentage strings
high_pct = [f"{s:.0%}" for s in scores if s > 0.85]
print(high_pct)      # ['91%', '95%', '88%', '97%']

# Multiple conditions
valid_scores = [s for s in scores if 0.70 <= s <= 0.95]
```

### Nested List Comprehensions

# Flatten a 2D list
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

# Traditional
flat = []
for row in matrix:
    for val in row:
        flat.append(val)

# Comprehension
flat = [val for row in matrix for val in row]
print(flat)   # [1, 2, 3, 4, 5, 6, 7, 8, 9]

# Create a 2D grid
grid = [[i * j for j in range(1, 4)] for i in range(1, 4)]
for row in grid:
    print(row)
# [1, 2, 3]
# [2, 4, 6]
# [3, 6, 9]

### Dictionary and Set Comprehensions

```py
# Dictionary comprehension
model_names = ["ResNet50", "VGG16", "EfficientNetB0", "MobileNetV3"]
param_counts = [25_557_032, 138_357_544, 5_330_564, 5_483_032]

model_params = {name: params for name, params in zip(model_names, param_counts)}
print(model_params)

# Filter dictionary
lightweight = {name: params for name, params in model_params.items()
               if params < 10_000_000}
print(lightweight)

# Set comprehension
texts = ["Hello world", "hello Python", "World of AI", "hello world"]
unique_words = {word.lower() for text in texts for word in text.split()}
print(unique_words)
```

### When NOT to Use Comprehensions

# Comprehensions should be readable in ONE glance
# If it requires more than ~80 characters or mental gymnastics, use a loop

# TOO COMPLEX — use a regular loop instead
result = [transform(x) for x in data
          if condition_1(x) and condition_2(x)
          and not condition_3(x)]

# BETTER — readable loop with clear logic
result = []
for x in data:
    if not condition_1(x):
        continue
    if not condition_2(x):
        continue
    if condition_3(x):
        continue
    result.append(transform(x))

### Generator Expressions

Generator expressions look like list comprehensions but use () instead of []. They are lazy — they compute values one at a time instead of building the entire list in memory.

# List comprehension — builds entire list in memory immediately
squares_list = [x**2 for x in range(1_000_000)]   # Uses ~8MB RAM

# Generator expression — computes on demand
squares_gen = (x**2 for x in range(1_000_000))    # Uses ~120 bytes RAM

# Both produce the same values when iterated
print(next(squares_gen))    # 0
print(next(squares_gen))    # 1
print(next(squares_gen))    # 4

### Generators in AI/ML

```py
# Processing a large dataset without loading it all into memory
def batch_generator(data, batch_size=32):
    """
    Yields batches of data for ML training.
    Critical pattern for large datasets that don't fit in RAM.
    """
    for i in range(0, len(data), batch_size):
        yield data[i:i + batch_size]

# Simulate a large dataset
large_dataset = list(range(1000))

total_processed = 0
for batch_num, batch in enumerate(batch_generator(large_dataset, batch_size=32)):
    batch_size_actual = len(batch)
    total_processed += batch_size_actual
    # Normally you would: loss = model.train_step(batch)
    print(f"Batch {batch_num:3d}: samples {batch[0]:4d}-{batch[-1]:4d} "
          f"(size: {batch_size_actual})")

print(f"\nTotal processed: {total_processed} samples")
 # Generator for reading large files line by line
def read_large_text_corpus(filepath):
    """Memory-efficient file reader for NLP preprocessing"""
    with open(filepath, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if line:   # Skip empty lines
                yield line

# Usage — only one line in memory at a time
# for text in read_large_text_corpus("corpus.txt"):
#     tokens = tokenize(text)
#     process(tokens)
```

### Control Flow Patterns in AI/ML

### The Training Loop Pattern

```py
def train_model(model, train_data, val_data, config):
    """
    Standard ML training loop structure.
    This pattern appears in virtually every ML codebase.
    """
    best_val_loss = float('inf')
    patience_counter = 0
    history = {"train_loss": [], "val_loss": [], "val_accuracy": []}

    for epoch in range(1, config["epochs"] + 1):

        # --- Training Phase ---
        train_losses = []
        for batch_idx, (inputs, targets) in enumerate(train_data):
            loss = model.train_step(inputs, targets)
            train_losses.append(loss)

            # Log every N batches
            if batch_idx % config["log_every"] == 0:
                print(f"  Epoch {epoch} | Batch {batch_idx} | Loss: {loss:.4f}")

        avg_train_loss = sum(train_losses) / len(train_losses)

        # --- Validation Phase ---
        val_losses, val_accuracies = [], []
        for inputs, targets in val_data:
            val_loss, accuracy = model.evaluate(inputs, targets)
            val_losses.append(val_loss)
            val_accuracies.append(accuracy)

        avg_val_loss = sum(val_losses) / len(val_losses)
        avg_val_acc = sum(val_accuracies) / len(val_accuracies)

        # --- Logging ---
        history["train_loss"].append(avg_train_loss)
        history["val_loss"].append(avg_val_loss)
        history["val_accuracy"].append(avg_val_acc)

        print(f"Epoch {epoch:3d}/{config['epochs']} | "
              f"Train Loss: {avg_train_loss:.4f} | "
              f"Val Loss: {avg_val_loss:.4f} | "
              f"Val Acc: {avg_val_acc:.2%}")

        # --- Early Stopping ---
        if avg_val_loss < best_val_loss:
            best_val_loss = avg_val_loss
            patience_counter = 0
            model.save("best_model.pt")
            print(f"  ✓ New best model saved (val_loss: {best_val_loss:.4f})")
        else:
            patience_counter += 1
            print(f"  ⚠ No improvement ({patience_counter}/{config['patience']})")

            if patience_counter >= config["patience"]:
                print(f"\nEarly stopping triggered at epoch {epoch}")
                break

    return history
```

### The Data Preprocessing Pipeline Pattern

```py
def preprocess_dataset(raw_data, config):
    """
    Typical data preprocessing control flow.
    Shows how conditions and loops combine in real pipelines.
    """
    processed = []
    skipped = {"missing_text": 0, "missing_label": 0,
               "too_short": 0, "too_long": 0}

    for idx, record in enumerate(raw_data):

        # --- Validation Guards ---
        if "text" not in record or record["text"] is None:
            skipped["missing_text"] += 1
            continue

        if "label" not in record or record["label"] is None:
            skipped["missing_label"] += 1
            continue

        text = record["text"].strip()

        if len(text) < config["min_length"]:
            skipped["too_short"] += 1
            continue

        if len(text) > config["max_length"]:
            if config["truncate"]:
                text = text[:config["max_length"]]
            else:
                skipped["too_long"] += 1
                continue

        # --- Transformation ---
        if config["lowercase"]:
            text = text.lower()

        processed.append({
            "id": idx,
            "text": text,
            "label": int(record["label"]),
            "length": len(text)
        })

    # --- Summary Report ---
    total = len(raw_data)
    valid = len(processed)

    print(f"\nPreprocessing Complete:")
    print(f"  Total records:   {total}")
    print(f"  Valid records:   {valid} ({valid/total:.1%})")
    print(f"  Skipped:")
    for reason, count in skipped.items():
        if count > 0:
            print(f"    {reason}: {count}")

    return processed
```

### Common Mistakes

### Off-by-One Errors

# range(n) gives 0 to n-1, not 1 to n
for i in range(5):
    print(i)   # 0, 1, 2, 3, 4 — NOT 1, 2, 3, 4, 5

# If you want 1 to 5:
for i in range(1, 6):
    print(i)

### Modifying a List While Iterating

# WRONG — modifying a list while iterating causes skipped items
scores = [0.9, 0.5, 0.8, 0.4, 0.7]
for score in scores:
    if score < 0.6:
        scores.remove(score)   # BUG: items get skipped
print(scores)   # [0.9, 0.8, 0.4, 0.7] — 0.4 was not removed!

# CORRECT — iterate over a copy, or build a new list
scores = [0.9, 0.5, 0.8, 0.4, 0.7]
scores = [s for s in scores if s >= 0.6]
print(scores)   # [0.9, 0.8, 0.7]

### Infinite While Loop

# WRONG — forgetting to update the loop variable
count = 0
# while count < 10:
#     print(count)
#     # Forgot count += 1 — infinite loop!

# ALWAYS make sure the condition can become False
count = 0
while count < 10:
    print(count)
    count += 1   # Must update!

### Using range(len()) Instead of enumerate()

items = ["bert", "gpt", "t5"]

# WRONG — unnecessarily verbose
for i in range(len(items)):
    print(i, items[i])

# CORRECT — Pythonic
for i, item in enumerate(items):
    print(i, item)

### Interview Questions

### Beginner Level

What is the difference between break and continue?

break exits the loop entirely and resumes execution after the loop block. continue skips the rest of the current iteration and moves to the next one. break terminates the loop; continue only skips one iteration.

What does the else clause on a for loop do?

The else block on a for or while loop executes only if the loop completed normally — that is, without hitting a break statement. It is commonly used to handle the case where a search loop did not find what it was looking for.

What is the difference between a list comprehension and a generator expression?

Both produce sequences of values from an expression. A list comprehension [x for x in ...] computes all values immediately and stores them in a list in memory. A generator expression (x for x in ...) is lazy — it computes one value at a time when iterated, using constant memory regardless of size. Use generators for large datasets.

### Intermediate Level

Why is it dangerous to modify a list while iterating over it?

Python's for loop maintains an internal index counter. When you remove items, the list shrinks and the index skips over the next item. For example, if you remove index 2, what was at index 3 shifts to index 2, but the loop counter moves to index 3, skipping the item that shifted. The safe alternatives are iterating over a copy, or building a new list with a comprehension.

What is the time complexity of a nested loop over n elements?

A single loop over n elements is O(n). Two nested loops each running over n elements is O(n²). Three levels deep is O(n³). In ML contexts, O(n²) can become a serious bottleneck — for example, computing pairwise distances between 100,000 embeddings would require 10 billion operations. This is why vectorized NumPy operations are essential.

How does Python's for loop work under the hood?

Python's for loop calls iter() on the iterable to get an iterator object, then repeatedly calls next() on it until a StopIteration exception is raised. This protocol (__iter__ and __next__ methods) is how custom iterable classes work and is the foundation of generators.

### Advanced Level

What is the difference between yield and return in a generator function?

return exits the function and returns a value. yield suspends the function, saves its state (local variables, instruction pointer), and returns a value to the caller. When next() is called again, execution resumes from right after the yield statement. A function containing yield becomes a generator function — calling it returns a generator object without executing any code until the first next() call.

### Practical Exercises

Exercise 1: Write a function that takes a list of model evaluation scores and returns a dictionary with keys "excellent" (≥0.95), "good" (0.85–0.95), "acceptable" (0.70–0.85), and "poor" (<0.70), where each value is a list of scores in that category.

Exercise 2: Using a while loop, simulate a learning rate scheduler that halves the learning rate every time validation loss does not improve for 3 consecutive epochs. Run for 20 epochs with simulated losses and print when the rate is adjusted.

Exercise 3: Write a list comprehension that takes a list of strings representing model names and returns only those that contain a number, converted to uppercase. Example: ["ResNet50", "BERT", "VGG16", "GPT"] → ["RESNET50", "VGG16"].

Exercise 4: Write a generator function sliding_window(data, window_size) that yields overlapping windows of a sequence. For data=[1,2,3,4,5] and window_size=3, it should yield [1,2,3], [2,3,4], [3,4,5]. This is used in time series processing.

Exercise 5: Rewrite the following using a comprehension:

```py
result = {}
for i, name in enumerate(["accuracy", "precision", "recall", "f1"]):
    if i % 2 == 0:
        result[name] = 0.0
```

### Mini Project: ML Experiment Runner

```py
# experiment_runner.py
# Simulates running a grid search over hyperparameters
# Demonstrates control flow in a real ML context

import random
import time

def simulate_training(learning_rate, batch_size, dropout, epochs):
    """
    Simulates training a model with given hyperparameters.
    Returns (val_loss, val_accuracy, training_time)
    """
    random.seed(int(learning_rate * 10000 + batch_size + dropout * 100))
    
    # Simulate training dynamics
    base_accuracy = 0.70 + random.uniform(0, 0.25)
    
    # Penalize bad hyperparameter combinations
    if learning_rate > 0.1:
        base_accuracy -= 0.15  # Too high LR hurts
    if dropout > 0.6:
        base_accuracy -= 0.10  # Too much dropout hurts
    if batch_size < 8:
        base_accuracy -= 0.05  # Very small batches are unstable
    
    val_accuracy = min(max(base_accuracy, 0.50), 0.99)
    val_loss = -val_accuracy + 1.0 + random.uniform(0, 0.05)
    train_time = epochs * batch_size * 0.001 * random.uniform(0.8, 1.2)
    
    return val_loss, val_accuracy, train_time

def run_grid_search(param_grid, epochs=50):
    """
    Runs grid search over all hyperparameter combinations.
    """
    print("=" * 70)
    print("  HYPERPARAMETER GRID SEARCH")
    print("=" * 70)
    
    # Generate all combinations
    combinations = [
        {"lr": lr, "batch_size": bs, "dropout": do}
        for lr in param_grid["learning_rates"]
        for bs in param_grid["batch_sizes"]
        for do in param_grid["dropouts"]
    ]
    
    total = len(combinations)
    print(f"Total combinations to try: {total}\n")
    
    results = []
    best_result = None
    
    for i, params in enumerate(combinations, 1):
        print(f"[{i:3d}/{total}] Testing: lr={params['lr']:.4f} | "
              f"batch={params['batch_size']:3d} | "
              f"dropout={params['dropout']:.1f}", end=" → ")
        
        val_loss, val_acc, train_time = simulate_training(
            params["lr"], params["batch_size"],
            params["dropout"], epochs
        )
        
        result = {
            **params,
            "val_loss": val_loss,
            "val_accuracy": val_acc,
            "train_time": train_time
        }
        results.append(result)
        
        status = "⭐" if val_acc > 0.90 else "✓" if val_acc > 0.80 else "✗"
        print(f"Acc: {val_acc:.4f} | Loss: {val_loss:.4f} {status}")
        
        # Track best
        if best_result is None or val_acc > best_result["val_accuracy"]:
            best_result = result
    
    return results, best_result

def print_top_results(results, top_n=5):
    """Print top N results sorted by validation accuracy"""
    sorted_results = sorted(results, key=lambda r: r["val_accuracy"], reverse=True)
    
    print(f"\n{'='*70}")
    print(f"  TOP {top_n} CONFIGURATIONS")
    print(f"{'='*70}")
    print(f"{'Rank':<6} {'LR':<8} {'Batch':<8} {'Dropout':<10} "
          f"{'Val Acc':<10} {'Val Loss':<10}")
    print("-" * 70)
    
    for rank, result in enumerate(sorted_results[:top_n], 1):
        print(f"{rank:<6} {result['lr']:<8.4f} {result['batch_size']:<8} "
              f"{result['dropout']:<10.1f} {result['val_accuracy']:<10.4f} "
              f"{result['val_loss']:<10.4f}")

def main():
    # Define hyperparameter search space
    param_grid = {
        "learning_rates": [0.1, 0.01, 0.001, 0.0001],
        "batch_sizes":    [8, 32, 64, 128],
        "dropouts":       [0.1, 0.3, 0.5]
    }
    
    start_time = time.time()
    results, best = run_grid_search(param_grid, epochs=50)
    elapsed = time.time() - start_time
    
    print_top_results(results, top_n=5)
    
    print(f"\n{'='*70}")
    print("  BEST CONFIGURATION")
    print(f"{'='*70}")
    print(f"  Learning Rate:  {best['lr']}")
    print(f"  Batch Size:     {best['batch_size']}")
    print(f"  Dropout:        {best['dropout']}")
    print(f"  Val Accuracy:   {best['val_accuracy']:.4f}")
    print(f"  Val Loss:       {best['val_loss']:.4f}")
    print(f"\nGrid search completed in {elapsed:.2f}s")
    print(f"Configurations tested: {len(results)}")
    
    # Analysis using comprehensions and control flow
    excellent = [r for r in results if r["val_accuracy"] >= 0.90]
    good = [r for r in results if 0.80 <= r["val_accuracy"] < 0.90]
    poor = [r for r in results if r["val_accuracy"] < 0.80]
    
    print(f"\nResults breakdown:")
    print(f"  Excellent (≥90%): {len(excellent)}")
    print(f"  Good (80-90%):    {len(good)}")
    print(f"  Poor (<80%):      {len(poor)}")

if __name__ == "__main__":
    main()
```

### Chapter Summary

- if-elif-else evaluates conditions top to bottom and executes only the first matching block

- The ternary expression value_if_true if condition else value_if_false is clean for simple two-way choices

- Python 3.10+ match statements handle complex branching cleanly

- for loops iterate over any iterable — use enumerate() for index access and zip() for parallel iteration

- while loops run until a condition becomes False — always ensure the condition can terminate

- break exits the loop; continue skips to the next iteration; pass is a no-op placeholder

- The else clause on a loop runs only when no break occurred

- List comprehensions are compact and fast for transformations and filtering

- Generator expressions are memory-efficient — use them for large data or one-time iteration

- Never modify a list while iterating over it — use comprehensions or iterate over a copy

### Cheat Sheet

```py
# Conditionals
if condition:
    pass
elif other:
    pass
else:
    pass

# Ternary
x = "yes" if condition else "no"

# For loop patterns
for item in iterable:             pass
for i, item in enumerate(items):  pass
for a, b in zip(list1, list2):    pass
for k, v in dict.items():         pass

# While loop
while condition:
    if done: break
    if skip: continue

# Comprehensions
[expr for x in iterable]
[expr for x in iterable if condition]
{k: v for k, v in items}
{expr for x in iterable}
(expr for x in iterable)    # generator

# Useful built-ins in loops
enumerate(iterable, start=0)
zip(iter1, iter2)
range(start, stop, step)
sorted(iterable, key=fn, reverse=True)
filter(fn, iterable)
map(fn, iterable)
any(condition for x in iterable)
all(condition for x in iterable)
```

### Revision Notes

- Python uses indentation (4 spaces) to define blocks — not curly braces

- for loops use the iterator protocol (__iter__, __next__, StopIteration)

- enumerate() and zip() are preferred over range(len())

- List comprehension = eager (all at once); Generator = lazy (one at a time)

- for-else / while-else: the else runs only if no break occurred

- Never modify a collection while iterating over it

- Generator functions use yield to suspend and resume execution

- continue skips current iteration; break exits the entire loop; pass does nothing

### Further Reading

- Python Docs — Control Flow: https://docs.python.org/3/tutorial/controlflow.html

- PEP 634 — Structural Pattern Matching: https://peps.python.org/pep-0634/

- Real Python — List Comprehensions: https://realpython.com/list-comprehension-python/

- Python Generators: https://realpython.com/introduction-to-python-generators/

### Assignment

Build a Token Budget Manager for an LLM application:

- You have a list of documents, each with a text field and a priority field ("high", "medium", "low")

- You have a total token budget (e.g., 4096 tokens)

- Assume each character is approximately 0.25 tokens

- Write a function select_documents(docs, token_budget) that:

- Processes "high" priority documents first, then "medium", then "low"

- Includes each document fully if it fits within the remaining budget

- Truncates a document if including it partially would use the remaining budget

- Stops adding documents once the budget is exhausted

- Uses continue and break appropriately

- Returns a list of selected (and possibly truncated) documents with a summary of tokens used

