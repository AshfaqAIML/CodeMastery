---
lesson_id: AIML-ENGINEER-CH01-L07
title: "File Handling and I/O"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 38
order: 7
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-7-file-handling-and-i-o"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# File Handling and I/O

### Learning Objectives

By the end of this chapter you will be able to:

- Read and write text files using Python's built-in file handling

- Work professionally with CSV, JSON, and YAML data formats

- Use binary files and Python's pickle module for serialization

- Build robust file handling with context managers and error handling

- Navigate the filesystem with os and pathlib modules

- Apply file I/O patterns used throughout real AI/ML pipelines

- Handle large files efficiently without loading them entirely into memory

### Introduction

Every AI/ML project lives in files. Your training data is in CSV files or JSON files. Your model weights are in binary checkpoint files. Your configuration is in YAML files. Your experiment logs are in text files. Your embeddings are in numpy binary format.

File handling is not glamorous but it is absolutely critical. Poorly written file code causes data corruption, memory crashes, permission errors, and path bugs that waste hours of debugging. Professionally written file code is robust, cross-platform, memory-efficient, and handles every edge case.

This chapter teaches you file handling the way it is done in production ML systems — not just the happy path, but the complete picture including error handling, large file processing, cross-platform paths, and atomic writes.

### Reading and Writing Text Files

### The open() Function

# open(file, mode, encoding, errors, buffering, ...)

# Modes:
# 'r'  — read (default)
# 'w'  — write (creates new or OVERWRITES existing)
# 'a'  — append (adds to end of file)
# 'x'  — exclusive creation (fails if file exists)
# 'b'  — binary mode (add to r/w/a: 'rb', 'wb')
# '+'  — read and write (add to r/w/a: 'r+', 'w+')

# Always specify encoding explicitly
file = open("data.txt", "r", encoding="utf-8")
content = file.read()
file.close()   # Must close to flush and release the file handle

### The Right Way: Context Managers

# ALWAYS use 'with' statement — auto-closes even if exception occurs
with open("training_log.txt", "r", encoding="utf-8") as f:
    content = f.read()
# File is automatically closed here

# Multiple files at once
with open("input.txt", "r", encoding="utf-8") as infile, \
     open("output.txt", "w", encoding="utf-8") as outfile:
    for line in infile:
        processed = line.strip().upper()
        outfile.write(processed + "\n")

### Reading Methods

```py
# Create a sample file for demonstration
sample_content = """Model: BERT-base
Accuracy: 0.921
Loss: 0.234
Epochs: 3
Dataset: SST-2
Training time: 847 seconds
"""

with open("experiment.txt", "w", encoding="utf-8") as f:
    f.write(sample_content)


# Method 1: read() — entire file as one string
with open("experiment.txt", "r", encoding="utf-8") as f:
    content = f.read()
    print(f"Type: {type(content)}")
    print(f"Length: {len(content)} characters")
    print(content)


# Method 2: readline() — one line at a time
with open("experiment.txt", "r", encoding="utf-8") as f:
    first_line = f.readline()    # "Model: BERT-base\n"
    second_line = f.readline()   # "Accuracy: 0.921\n"
    print(f"First: {first_line.strip()}")
    print(f"Second: {second_line.strip()}")


# Method 3: readlines() — all lines as a list
with open("experiment.txt", "r", encoding="utf-8") as f:
    lines = f.readlines()
    print(f"Number of lines: {len(lines)}")
    for line in lines:
        print(repr(line))   # Shows \n characters


# Method 4: iterate directly — BEST for large files
# Does NOT load entire file into memory
with open("experiment.txt", "r", encoding="utf-8") as f:
    for line_num, line in enumerate(f, start=1):
        line = line.strip()   # Remove trailing \n
        if line:              # Skip empty lines
            print(f"Line {line_num}: {line}")


# Method 5: read in chunks — for very large files
def process_large_file(filepath, chunk_size=8192):
    """Process a large file in chunks"""
    with open(filepath, "r", encoding="utf-8") as f:
        while True:
            chunk = f.read(chunk_size)
            if not chunk:
                break
            yield chunk

for chunk in process_large_file("experiment.txt"):
    print(f"Processing chunk of {len(chunk)} chars")
```

### Writing Methods

# write() — write a string
with open("output.txt", "w", encoding="utf-8") as f:
    f.write("First line\n")
    f.write("Second line\n")

# writelines() — write a list of strings (no auto newlines)
lines = ["Line 1\n", "Line 2\n", "Line 3\n"]
with open("output.txt", "w", encoding="utf-8") as f:
    f.writelines(lines)

# Append mode — add to existing file
with open("training_log.txt", "a", encoding="utf-8") as f:
    f.write("Epoch 4: loss=0.189, accuracy=0.941\n")

# Print to file — useful for reports
import sys
with open("report.txt", "w", encoding="utf-8") as f:
    print("Training Report", file=f)
    print("=" * 40, file=f)
    print(f"Final accuracy: 0.921", file=f)

### File Position and Seeking

```py
with open("experiment.txt", "r", encoding="utf-8") as f:
    print(f.tell())         # Current position (0 = start)
    first = f.read(20)      # Read 20 characters
    print(f.tell())         # 20
    
    f.seek(0)               # Go back to start
    all_content = f.read()
    
    f.seek(0, 2)            # Seek to end (2 = SEEK_END)
    file_size = f.tell()
    print(f"File size: {file_size} bytes")
```

### Practical Text File Patterns

```py
def parse_experiment_log(filepath: str) -> dict:
    """
    Parse a key-value experiment log file.
    Handles missing values and type conversion.
    """
    config = {}
    
    with open(filepath, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            
            # Skip empty lines and comments
            if not line or line.startswith("#"):
                continue
            
            # Parse key: value pairs
            if ":" in line:
                key, _, value = line.partition(":")
                key = key.strip().lower().replace(" ", "_")
                value = value.strip()
                
                # Smart type conversion
                try:
                    value = int(value)
                except ValueError:
                    try:
                        value = float(value)
                    except ValueError:
                        pass   # Keep as string
                
                config[key] = value
    
    return config


def write_experiment_results(filepath: str, results: dict) -> None:
    """
    Write experiment results to a log file.
    Uses atomic write to prevent corruption.
    """
    import os
    import tempfile
    
    # Write to temp file first, then rename (atomic operation)
    dir_path = os.path.dirname(filepath) or "."
    
    with tempfile.NamedTemporaryFile(
        mode="w",
        encoding="utf-8",
        dir=dir_path,
        delete=False,
        suffix=".tmp"
    ) as tmp:
        tmp.write(f"# Experiment Results\n")
        tmp.write(f"# Generated: {__import__('datetime').datetime.now()}\n\n")
        
        for key, value in results.items():
            if isinstance(value, float):
                tmp.write(f"{key}: {value:.6f}\n")
            else:
                tmp.write(f"{key}: {value}\n")
        
        tmp_path = tmp.name
    
    # Atomic rename — prevents partial writes from corrupting the file
    os.replace(tmp_path, filepath)
    print(f"Results saved to {filepath}")


# Usage
results = parse_experiment_log("experiment.txt")
print(results)

write_experiment_results("results.txt", {
    "model": "BERT-base",
    "accuracy": 0.9213,
    "f1_score": 0.9187,
    "training_time_seconds": 847,
    "dataset": "SST-2"
})
```

### Working with CSV Files

CSV (Comma-Separated Values) is the most common format for tabular data in ML.

### Python's csv Module

```py
import csv
import io

# Sample ML dataset
sample_data = [
    ["id", "age", "income", "label"],
    [1, 25, 45000, 0],
    [2, 34, 72000, 1],
    [3, 28, 51000, 0],
    [4, 45, 95000, 1],
    [5, 31, 63000, 1],
]

# Writing CSV
with open("dataset.csv", "w", newline="", encoding="utf-8") as f:
    # newline="" is REQUIRED for csv module on Windows
    writer = csv.writer(f)
    writer.writerows(sample_data)
    print("CSV written")


# Reading CSV
with open("dataset.csv", "r", newline="", encoding="utf-8") as f:
    reader = csv.reader(f)
    header = next(reader)   # Read header row
    print(f"Columns: {header}")
    
    for row in reader:
        print(row)


# DictReader — rows as dictionaries (much cleaner)
with open("dataset.csv", "r", newline="", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    
    for row in reader:
        print(f"ID: {row['id']}, Age: {row['age']}, Label: {row['label']}")


# DictWriter — write from dictionaries
fieldnames = ["id", "model", "accuracy", "f1", "training_time"]
experiments = [
    {"id": 1, "model": "BERT", "accuracy": 0.921, "f1": 0.918, "training_time": 847},
    {"id": 2, "model": "RoBERTa", "accuracy": 0.938, "f1": 0.935, "training_time": 923},
    {"id": 3, "model": "DistilBERT", "accuracy": 0.895, "f1": 0.891, "training_time": 412},
]

with open("experiments.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(experiments)
```

### Handling Real-World CSV Complexity

```py
def robust_csv_reader(filepath: str,
                       delimiter: str = ",",
                       encoding: str = "utf-8",
                       skip_errors: bool = False):
    """
    Production-grade CSV reader that handles:
    - Different delimiters (comma, tab, semicolon)
    - Quoted fields with embedded delimiters
    - Encoding issues
    - Malformed rows
    - Missing values
    """
    import csv
    
    valid_rows = []
    error_rows = []
    
    try:
        with open(filepath, "r", newline="", encoding=encoding) as f:
            # Sniff delimiter if not specified
            sample = f.read(1024)
            f.seek(0)
            
            try:
                dialect = csv.Sniffer().sniff(sample)
                reader = csv.DictReader(f, dialect=dialect)
            except csv.Error:
                reader = csv.DictReader(f, delimiter=delimiter)
            
            for row_num, row in enumerate(reader, start=2):  # start=2 (header=1)
                try:
                    # Check for completely empty rows
                    if all(v is None or v == "" for v in row.values()):
                        continue
                    
                    # Convert types where possible
                    cleaned = {}
                    for key, value in row.items():
                        if key is None:
                            continue
                        key = key.strip()
                        value = value.strip() if value else None
                        
                        if value == "" or value is None:
                            cleaned[key] = None
                        else:
                            try:
                                cleaned[key] = int(value)
                            except (ValueError, TypeError):
                                try:
                                    cleaned[key] = float(value)
                                except (ValueError, TypeError):
                                    cleaned[key] = value
                    
                    valid_rows.append(cleaned)
                    
                except Exception as e:
                    if skip_errors:
                        error_rows.append({"row": row_num, "error": str(e)})
                    else:
                        raise
    
    except UnicodeDecodeError:
        # Try fallback encoding
        return robust_csv_reader(filepath, delimiter, "latin-1", skip_errors)
    
    print(f"Loaded {len(valid_rows)} valid rows, {len(error_rows)} errors")
    return valid_rows, error_rows


valid, errors = robust_csv_reader("dataset.csv", skip_errors=True)
for row in valid:
    print(row)
```

### Large CSV Processing

```py
def process_large_csv_in_batches(filepath: str,
                                   batch_size: int = 1000,
                                   process_fn=None):
    """
    Process a large CSV file in batches.
    Critical for datasets that do not fit in RAM.
    """
    import csv
    
    batch = []
    total_processed = 0
    batch_count = 0
    
    with open(filepath, "r", newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        
        for row in reader:
            batch.append(row)
            
            if len(batch) >= batch_size:
                batch_count += 1
                total_processed += len(batch)
                
                if process_fn:
                    process_fn(batch, batch_count)
                else:
                    print(f"Batch {batch_count}: "
                          f"rows {total_processed-batch_size+1}-{total_processed}")
                
                batch = []   # Clear batch
        
        # Process remaining rows
        if batch:
            batch_count += 1
            total_processed += len(batch)
            if process_fn:
                process_fn(batch, batch_count)
    
    print(f"Total: {total_processed} rows in {batch_count} batches")
    return total_processed


def my_processor(batch, batch_num):
    """Process one batch of rows"""
    print(f"Processing batch {batch_num}: {len(batch)} rows")
    # In real code: clean, transform, store to database, etc.

process_large_csv_in_batches("dataset.csv", batch_size=2,
                              process_fn=my_processor)
```

### Working with JSON Files

JSON is the standard format for API responses, model configurations, and structured metadata.

### Basic JSON Operations

```py
import json

# Python objects → JSON
python_data = {
    "experiment": {
        "name": "bert_finetune_v3",
        "model": "bert-base-uncased",
        "created_at": "2026-01-15T10:30:00",
        "config": {
            "learning_rate": 2e-5,
            "epochs": 3,
            "batch_size": 32,
            "max_length": 512
        },
        "metrics": {
            "train_loss": [0.523, 0.341, 0.234],
            "val_accuracy": [0.871, 0.901, 0.921],
            "val_f1": [0.868, 0.898, 0.918]
        },
        "tags": ["nlp", "classification", "production"],
        "is_deployed": False,
        "deployment_score": None
    }
}

# Serialize to JSON string
json_string = json.dumps(python_data, indent=2, ensure_ascii=False)
print(json_string[:200])

# Write to file
with open("experiment_config.json", "w", encoding="utf-8") as f:
    json.dump(python_data, f, indent=2, ensure_ascii=False)
print("JSON file written")


# Read from file
with open("experiment_config.json", "r", encoding="utf-8") as f:
    loaded_data = json.load(f)

# Access nested data
print(f"Model: {loaded_data['experiment']['model']}")
print(f"Final val accuracy: {loaded_data['experiment']['metrics']['val_accuracy'][-1]}")
print(f"Tags: {loaded_data['experiment']['tags']}")


# Deserialize from JSON string
json_str = '{"model": "GPT-4", "temperature": 0.7, "max_tokens": 1000}'
config = json.loads(json_str)
print(config)
```

### JSON with Non-Standard Types

```py
import json
import datetime
import math

class MLJSONEncoder(json.JSONEncoder):
    """
    Custom JSON encoder for ML-specific types.
    Handles: datetime, sets, numpy arrays, custom objects.
    """
    
    def default(self, obj):
        # datetime → ISO string
        if isinstance(obj, (datetime.datetime, datetime.date)):
            return obj.isoformat()
        
        # set → sorted list
        if isinstance(obj, set):
            return sorted(list(obj))
        
        # Handle numpy types (if numpy is available)
        try:
            import numpy as np
            if isinstance(obj, np.integer):
                return int(obj)
            if isinstance(obj, np.floating):
                return float(obj)
            if isinstance(obj, np.ndarray):
                return obj.tolist()
        except ImportError:
            pass
        
        # Handle NaN and Infinity
        if isinstance(obj, float):
            if math.isnan(obj):
                return "NaN"
            if math.isinf(obj):
                return "Infinity" if obj > 0 else "-Infinity"
        
        # Handle objects with to_dict method
        if hasattr(obj, 'to_dict'):
            return obj.to_dict()
        
        # Handle objects with __dict__
        if hasattr(obj, '__dict__'):
            return obj.__dict__
        
        return super().default(obj)


# Test with non-standard types
data_with_special_types = {
    "timestamp": datetime.datetime.now(),
    "unique_labels": {0, 1, 2, 3},
    "best_loss": float('nan'),
    "unlimited": float('inf'),
    "model_name": "BERT"
}

json_str = json.dumps(data_with_special_types,
                       cls=MLJSONEncoder,
                       indent=2)
print(json_str)
```

### JSON Lines (JSONL) Format

JSONL is the preferred format for large ML datasets — one JSON object per line.

```py
def write_jsonl(records: list, filepath: str) -> None:
    """
    Write records to JSON Lines format.
    Each line is a complete, valid JSON object.
    Ideal for streaming large datasets.
    """
    with open(filepath, "w", encoding="utf-8") as f:
        for record in records:
            f.write(json.dumps(record, ensure_ascii=False) + "\n")
    print(f"Wrote {len(records)} records to {filepath}")


def read_jsonl(filepath: str, max_records: int = None):
    """
    Read JSON Lines file lazily (generator).
    Memory-efficient: one record in memory at a time.
    """
    count = 0
    with open(filepath, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                yield json.loads(line)
                count += 1
                if max_records and count >= max_records:
                    break
            except json.JSONDecodeError as e:
                print(f"Skipping malformed line: {e}")


def append_jsonl(record: dict, filepath: str) -> None:
    """Append a single record to a JSONL file"""
    with open(filepath, "a", encoding="utf-8") as f:
        f.write(json.dumps(record, ensure_ascii=False) + "\n")


# Usage
training_samples = [
    {"text": "Great product!", "label": 1, "source": "amazon"},
    {"text": "Terrible quality", "label": 0, "source": "amazon"},
    {"text": "Best purchase ever!", "label": 1, "source": "yelp"},
    {"text": "Would not recommend", "label": 0, "source": "yelp"},
]

write_jsonl(training_samples, "training_data.jsonl")

print("\nReading back:")
for record in read_jsonl("training_data.jsonl"):
    print(f"  [{record['label']}] {record['text']}")

# Append new sample
append_jsonl({"text": "Excellent service!", "label": 1, "source": "google"},
             "training_data.jsonl")
```

### Working with YAML Files

YAML is human-readable and the standard for ML configuration files (used by Hydra, PyTorch Lightning, HuggingFace, and more).

```py
# Install: pip install pyyaml
import yaml

# ML training configuration
training_config = {
    "model": {
        "name": "bert-base-uncased",
        "hidden_size": 768,
        "num_layers": 12,
        "dropout": 0.1,
        "max_length": 512
    },
    "training": {
        "epochs": 3,
        "batch_size": 32,
        "learning_rate": 2.0e-5,
        "weight_decay": 0.01,
        "warmup_steps": 500,
        "gradient_clip": 1.0,
        "mixed_precision": True
    },
    "data": {
        "train_file": "data/train.jsonl",
        "val_file": "data/val.jsonl",
        "test_file": "data/test.jsonl",
        "num_workers": 4,
        "max_samples": None
    },
    "logging": {
        "log_every_n_steps": 100,
        "save_checkpoints": True,
        "checkpoint_dir": "checkpoints/",
        "experiment_name": "bert_sst2_v3"
    }
}

# Write YAML
with open("config.yaml", "w", encoding="utf-8") as f:
    yaml.dump(training_config, f,
              default_flow_style=False,   # Human-readable block style
              allow_unicode=True,
              sort_keys=False)            # Preserve key order

print("YAML config written:")
with open("config.yaml", "r") as f:
    print(f.read())


# Read YAML
with open("config.yaml", "r", encoding="utf-8") as f:
    loaded_config = yaml.safe_load(f)    # safe_load prevents code execution

print(f"Model: {loaded_config['model']['name']}")
print(f"LR: {loaded_config['training']['learning_rate']}")


# Multi-document YAML (multiple configs in one file)
configs = [
    {"env": "development", "debug": True, "batch_size": 8},
    {"env": "production", "debug": False, "batch_size": 256}
]

with open("multi_config.yaml", "w") as f:
    yaml.dump_all(configs, f, default_flow_style=False)

with open("multi_config.yaml", "r") as f:
    all_configs = list(yaml.safe_load_all(f))
    for cfg in all_configs:
        print(cfg)
```

### Configuration Management

```py
from pathlib import Path
from typing import Any, Optional

class ConfigManager:
    """
    Production-grade configuration manager.
    Supports YAML configs with environment variable overrides.
    """
    
    def __init__(self, config_path: str):
        self._path = Path(config_path)
        self._config = {}
        self._load()
    
    def _load(self) -> None:
        """Load configuration from YAML file"""
        if not self._path.exists():
            raise FileNotFoundError(f"Config file not found: {self._path}")
        
        with open(self._path, "r", encoding="utf-8") as f:
            self._config = yaml.safe_load(f) or {}
        
        # Apply environment variable overrides
        self._apply_env_overrides()
    
    def _apply_env_overrides(self) -> None:
        """
        Override config values with environment variables.
        E.g., TRAINING_LEARNING_RATE=0.0001 overrides training.learning_rate
        """
        import os
        for key, value in os.environ.items():
            # Look for keys matching CONFIG_SECTION_KEY pattern
            parts = key.lower().split("_", 1)
            if len(parts) == 2 and parts[0] in self._config:
                section, param = parts
                if param in self._config.get(section, {}):
                    # Convert to appropriate type
                    original_value = self._config[section][param]
                    try:
                        if isinstance(original_value, bool):
                            self._config[section][param] = value.lower() == "true"
                        elif isinstance(original_value, int):
                            self._config[section][param] = int(value)
                        elif isinstance(original_value, float):
                            self._config[section][param] = float(value)
                        else:
                            self._config[section][param] = value
                    except ValueError:
                        pass
    
    def get(self, key_path: str, default: Any = None) -> Any:
        """
        Get config value using dot notation.
        E.g., config.get("training.learning_rate")
        """
        keys = key_path.split(".")
        value = self._config
        
        for key in keys:
            if isinstance(value, dict):
                value = value.get(key)
                if value is None:
                    return default
            else:
                return default
        
        return value
    
    def set(self, key_path: str, value: Any) -> None:
        """Set config value using dot notation"""
        keys = key_path.split(".")
        config = self._config
        
        for key in keys[:-1]:
            config = config.setdefault(key, {})
        
        config[keys[-1]] = value
    
    def save(self, filepath: Optional[str] = None) -> None:
        """Save current configuration to file"""
        save_path = Path(filepath) if filepath else self._path
        with open(save_path, "w", encoding="utf-8") as f:
            yaml.dump(self._config, f, default_flow_style=False)
        print(f"Config saved to {save_path}")
    
    def __getitem__(self, key: str) -> Any:
        return self._config[key]
    
    def __repr__(self) -> str:
        return f"ConfigManager(path='{self._path}')"


# Usage
config = ConfigManager("config.yaml")
print(f"LR: {config.get('training.learning_rate')}")
print(f"Model: {config.get('model.name')}")
config.set("training.epochs", 5)
```

### Binary Files and Pickling

### Python Pickle

```py
import pickle
from typing import Any

def save_model(model: Any, filepath: str) -> None:
    """
    Save any Python object to a binary file.
    Pickle preserves the complete object state.
    """
    with open(filepath, "wb") as f:  # 'wb' = write binary
        pickle.dump(model, f, protocol=pickle.HIGHEST_PROTOCOL)
    
    import os
    size_kb = os.path.getsize(filepath) / 1024
    print(f"Saved to {filepath} ({size_kb:.1f} KB)")


def load_model(filepath: str) -> Any:
    """Load a pickled object from file"""
    with open(filepath, "rb") as f:  # 'rb' = read binary
        model = pickle.load(f)
    print(f"Loaded from {filepath}")
    return model


# Pickle any Python object
class SimpleModel:
    def __init__(self, weights, bias):
        self.weights = weights
        self.bias = bias
        self.is_trained = True
    
    def predict(self, x):
        return sum(w * xi for w, xi in zip(self.weights, x)) + self.bias

model = SimpleModel(weights=[0.5, -0.3, 0.8], bias=0.1)
print(f"Before: {model.predict([1, 2, 3]):.4f}")

save_model(model, "model.pkl")

loaded_model = load_model("model.pkl")
print(f"After: {loaded_model.predict([1, 2, 3]):.4f}")  # Same result
print(f"Is trained: {loaded_model.is_trained}")


# Pickle limitations
# ❌ Cannot pickle: lambda functions, generators, file handles,
#                  database connections, network sockets
# ⚠️ Security risk: never unpickle data from untrusted sources
#    (pickle can execute arbitrary code)
# Use joblib for numpy arrays and sklearn models (faster)
```

### Joblib for ML Models

```py
# joblib is much faster than pickle for large numpy arrays
# pip install joblib

import joblib
import os

def save_ml_artifact(artifact: Any, filepath: str,
                      compress: int = 3) -> None:
    """
    Save ML artifacts (models, arrays) using joblib.
    compress: 0=no compression, 9=max compression
    """
    joblib.dump(artifact, filepath, compress=compress)
    size_kb = os.path.getsize(filepath) / 1024
    print(f"Saved: {filepath} ({size_kb:.1f} KB, compress={compress})")


def load_ml_artifact(filepath: str) -> Any:
    """Load a joblib artifact"""
    artifact = joblib.load(filepath)
    print(f"Loaded: {filepath}")
    return artifact


# Save a model and scaler together
artifacts = {
    "model": model,
    "scaler_mean": [0.5, 1.2, -0.3],
    "scaler_std": [1.0, 0.8, 1.2],
    "feature_names": ["age", "income", "score"],
    "metadata": {
        "version": "1.0",
        "accuracy": 0.921,
        "trained_on": "2026-01-15"
    }
}

save_ml_artifact(artifacts, "model_package.joblib", compress=3)
loaded = load_ml_artifact("model_package.joblib")
print(f"Feature names: {loaded['feature_names']}")
print(f"Accuracy: {loaded['metadata']['accuracy']}")
```

### The pathlib Module

pathlib provides an object-oriented approach to filesystem paths. It is the modern standard, replacing os.path.

```py
from pathlib import Path

# Creating Path objects
current = Path(".")              # Current directory
home = Path.home()               # Home directory
data_dir = Path("data/raw")      # Relative path

# Path from string parts (os.path.join equivalent)
model_path = Path("models") / "bert" / "checkpoint_epoch3.pt"
print(model_path)                # models/bert/checkpoint_epoch3.pt

# Absolute path
abs_path = model_path.resolve()
print(abs_path)


# ── Path Properties ───────────────────────────────────────────
filepath = Path("experiments/bert_v3/checkpoint_best.pt")

print(filepath.name)       # checkpoint_best.pt
print(filepath.stem)       # checkpoint_best
print(filepath.suffix)     # .pt
print(filepath.suffixes)   # ['.pt'] (or ['.tar', '.gz'] for multi)
print(filepath.parent)     # experiments/bert_v3
print(filepath.parents[0]) # experiments/bert_v3
print(filepath.parents[1]) # experiments
print(filepath.parts)      # ('experiments', 'bert_v3', 'checkpoint_best.pt')


# ── Path Tests ────────────────────────────────────────────────
config_path = Path("config.yaml")

print(config_path.exists())        # True/False
print(config_path.is_file())       # True if it's a file
print(config_path.is_dir())        # True if it's a directory
print(config_path.is_absolute())   # True if absolute path


# ── Creating Directories ──────────────────────────────────────
output_dir = Path("outputs/experiment_001/checkpoints")
output_dir.mkdir(parents=True, exist_ok=True)
# parents=True: creates all intermediate dirs
# exist_ok=True: no error if already exists


# ── Listing Files ─────────────────────────────────────────────
data_dir = Path(".")

# List all files in directory
all_files = list(data_dir.iterdir())
print([f.name for f in all_files if f.is_file()])

# Glob patterns
python_files = list(data_dir.glob("*.py"))
all_json = list(data_dir.rglob("*.json"))   # Recursive
all_checkpoints = list(data_dir.rglob("checkpoint_*.pt"))


# ── Reading and Writing with pathlib ─────────────────────────
config_file = Path("experiment_config.json")

# Read
content = config_file.read_text(encoding="utf-8")
config_data = json.loads(content)

# Write
config_file.write_text(
    json.dumps(config_data, indent=2),
    encoding="utf-8"
)

# Binary
binary_data = Path("model.pkl").read_bytes()
Path("model_backup.pkl").write_bytes(binary_data)


# ── Path Manipulation ─────────────────────────────────────────
base = Path("models/bert/checkpoint_epoch3.pt")

# Change extension
new_ext = base.with_suffix(".onnx")
print(new_ext)   # models/bert/checkpoint_epoch3.onnx

# Change name
new_name = base.with_name("best_model.pt")
print(new_name)  # models/bert/best_model.pt

# Change stem (name without extension)
new_stem = base.with_stem("checkpoint_final")
print(new_stem)  # models/bert/checkpoint_final.pt


# ── Practical ML Project Path Manager ────────────────────────
class ProjectPaths:
    """
    Centralized path management for ML projects.
    All paths relative to project root.
    """
    
    def __init__(self, root: str = "."):
        self.root = Path(root).resolve()
        self._create_structure()
    
    def _create_structure(self) -> None:
        """Create standard ML project directory structure"""
        dirs = [
            self.data_raw,
            self.data_processed,
            self.models,
            self.logs,
            self.outputs,
            self.notebooks,
            self.src
        ]
        for d in dirs:
            d.mkdir(parents=True, exist_ok=True)
    
    @property
    def data_raw(self) -> Path:
        return self.root / "data" / "raw"
    
    @property
    def data_processed(self) -> Path:
        return self.root / "data" / "processed"
    
    @property
    def models(self) -> Path:
        return self.root / "models"
    
    @property
    def logs(self) -> Path:
        return self.root / "logs"
    
    @property
    def outputs(self) -> Path:
        return self.root / "outputs"
    
    @property
    def notebooks(self) -> Path:
        return self.root / "notebooks"
    
    @property
    def src(self) -> Path:
        return self.root / "src"
    
    def experiment_dir(self, name: str) -> Path:
        """Create and return a directory for a specific experiment"""
        exp_dir = self.outputs / name
        exp_dir.mkdir(parents=True, exist_ok=True)
        return exp_dir
    
    def checkpoint_path(self, model_name: str, epoch: int) -> Path:
        """Path for a model checkpoint"""
        self.models.mkdir(exist_ok=True)
        return self.models / f"{model_name}_epoch{epoch:03d}.pt"
    
    def find_latest_checkpoint(self, model_name: str) -> Path:
        """Find the most recent checkpoint for a model"""
        pattern = f"{model_name}_epoch*.pt"
        checkpoints = sorted(self.models.glob(pattern))
        if not checkpoints:
            raise FileNotFoundError(f"No checkpoints found for {model_name}")
        return checkpoints[-1]
    
    def __repr__(self) -> str:
        return f"ProjectPaths(root='{self.root}')"


paths = ProjectPaths("./my_project")
print(paths)
print(f"Raw data: {paths.data_raw}")
print(f"Checkpoint: {paths.checkpoint_path('bert', 3)}")
```

### The os Module

```py
import os

# Environment variables
api_key = os.environ.get("OPENAI_API_KEY", "not_set")
print(f"API key set: {api_key != 'not_set'}")

# Set environment variable
os.environ["ML_DEVICE"] = "cuda"

# Current directory
print(os.getcwd())

# Change directory
original_dir = os.getcwd()
# os.chdir("/tmp")
# os.chdir(original_dir)

# File and directory operations
os.makedirs("test_dir/sub_dir", exist_ok=True)
os.rename("old_name.txt", "new_name.txt") if Path("old_name.txt").exists() else None
# os.remove("file.txt")          # Delete file
# os.rmdir("empty_dir")          # Delete empty directory
# shutil.rmtree("dir_with_files") # Delete directory and contents

# File information
if Path("experiment_config.json").exists():
    stat = os.stat("experiment_config.json")
    print(f"Size: {stat.st_size} bytes")
    print(f"Modified: {stat.st_mtime}")

# List directory contents
for entry in os.scandir("."):
    if entry.is_file():
        print(f"File: {entry.name} ({entry.stat().st_size} bytes)")
    elif entry.is_dir():
        print(f"Dir:  {entry.name}/")

# Walk directory tree
for root, dirs, files in os.walk("."):
    # Skip hidden directories
    dirs[:] = [d for d in dirs if not d.startswith('.')]
    level = root.replace(".", "").count(os.sep)
    indent = "  " * level
    print(f"{indent}{os.path.basename(root)}/")
    for file in files:
        print(f"{indent}  {file}")
```

### Context Managers for File Operations

### Custom File Context Manager

```py
from contextlib import contextmanager
import tempfile
import os
import shutil

@contextmanager
def atomic_write(filepath: str, encoding: str = "utf-8"):
    """
    Context manager for atomic file writes.
    Writes to a temporary file, then renames — prevents
    partial writes from corrupting the destination file.
    
    Usage:
        with atomic_write("output.json") as f:
            json.dump(data, f)
    """
    path = Path(filepath)
    tmp_fd, tmp_path = tempfile.mkstemp(
        dir=path.parent,
        suffix=".tmp"
    )
    
    try:
        with os.fdopen(tmp_fd, "w", encoding=encoding) as f:
            yield f
        # Success: rename temp file to target
        os.replace(tmp_path, filepath)
        
    except Exception:
        # Failure: clean up temp file
        try:
            os.unlink(tmp_path)
        except OSError:
            pass
        raise


@contextmanager
def safe_open(filepath: str, mode: str = "r",
              encoding: str = "utf-8",
              create_parents: bool = False):
    """
    Enhanced file opener with automatic directory creation
    and better error messages.
    """
    path = Path(filepath)
    
    if create_parents and "w" in mode:
        path.parent.mkdir(parents=True, exist_ok=True)
    
    try:
        if "b" in mode:
            f = open(filepath, mode)
        else:
            f = open(filepath, mode, encoding=encoding)
        try:
            yield f
        finally:
            f.close()
    
    except FileNotFoundError:
        raise FileNotFoundError(
            f"File not found: '{filepath}'\n"
            f"Current directory: {os.getcwd()}\n"
            f"Did you mean: {_find_similar_files(filepath)}?"
        )
    except PermissionError:
        raise PermissionError(
            f"Permission denied: '{filepath}'\n"
            f"Check file permissions with: ls -la {path.parent}"
        )
    except IsADirectoryError:
        raise IsADirectoryError(
            f"'{filepath}' is a directory, not a file"
        )


def _find_similar_files(filepath: str) -> list:
    """Find files with similar names in the same directory"""
    target = Path(filepath)
    if not target.parent.exists():
        return []
    
    target_name = target.stem.lower()
    similar = [
        f.name for f in target.parent.iterdir()
        if f.is_file() and
        target_name[:3] in f.stem.lower()
    ]
    return similar[:3]


# Usage
with atomic_write("safe_output.json") as f:
    json.dump({"status": "success", "score": 0.921}, f, indent=2)
print("Atomic write complete")

with safe_open("experiment_config.json", create_parents=True) as f:
    data = json.load(f)
    print(f"Loaded: {data['experiment']['name']}")
```

### Real-World ML File Patterns

### Dataset Manifest

```py
class DatasetManifest:
    """
    Manages a dataset manifest — a JSON file tracking
    all data files, splits, and preprocessing status.
    Standard pattern in production ML pipelines.
    """
    
    def __init__(self, manifest_path: str):
        self.path = Path(manifest_path)
        self._manifest = self._load_or_create()
    
    def _load_or_create(self) -> dict:
        if self.path.exists():
            with open(self.path, "r", encoding="utf-8") as f:
                return json.load(f)
        return {
            "version": "1.0",
            "created_at": str(__import__("datetime").datetime.now()),
            "files": {},
            "splits": {},
            "statistics": {}
        }
    
    def register_file(self, name: str, filepath: str,
                      split: str = "train",
                      **metadata) -> None:
        """Register a data file in the manifest"""
        path = Path(filepath)
        
        if not path.exists():
            raise FileNotFoundError(f"File not found: {filepath}")
        
        file_info = {
            "path": str(path.resolve()),
            "size_bytes": path.stat().st_size,
            "split": split,
            "format": path.suffix.lstrip("."),
            **metadata
        }
        
        self._manifest["files"][name] = file_info
        
        if split not in self._manifest["splits"]:
            self._manifest["splits"][split] = []
        
        if name not in self._manifest["splits"][split]:
            self._manifest["splits"][split].append(name)
        
        self._save()
        print(f"Registered: {name} ({split}, {file_info['size_bytes']} bytes)")
    
    def get_split_files(self, split: str) -> list:
        """Get all file paths for a given split"""
        file_names = self._manifest["splits"].get(split, [])
        return [self._manifest["files"][name]["path"]
                for name in file_names
                if name in self._manifest["files"]]
    
    def update_statistics(self, stats: dict) -> None:
        self._manifest["statistics"].update(stats)
        self._save()
    
    def _save(self) -> None:
        self._manifest["updated_at"] = str(
            __import__("datetime").datetime.now()
        )
        with atomic_write(str(self.path)) as f:
            json.dump(self._manifest, f, indent=2)
    
    def summary(self) -> None:
        print(f"\nDataset Manifest: {self.path.name}")
        print(f"  Files: {len(self._manifest['files'])}")
        print(f"  Splits: {list(self._manifest['splits'].keys())}")
        for split, names in self._manifest["splits"].items():
            print(f"    {split}: {len(names)} files")


manifest = DatasetManifest("dataset_manifest.json")
manifest.register_file("train_data", "training_data.jsonl",
                        split="train", records=4)
manifest.register_file("experiment_config", "experiment_config.json",
                        split="config")
manifest.update_statistics({"total_samples": 4, "classes": 2})
manifest.summary()
```

### Common Mistakes

### Not Using Context Managers

# WRONG — file may not be closed if an exception occurs
f = open("data.txt", "r")
content = f.read()
process(content)   # If this raises, f.close() is never called!
f.close()

# CORRECT
with open("data.txt", "r") as f:
    content = f.read()
    process(content)
# File always closed, even if process() raises

### Forgetting newline="" for CSV

# WRONG on Windows — extra blank rows in CSV
with open("data.csv", "w") as f:
    writer = csv.writer(f)
    writer.writerow(["a", "b"])

# CORRECT — always use newline="" with csv module
with open("data.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["a", "b"])

### Using os.path Instead of pathlib

```py
import os

# OLD STYLE — verbose and error-prone
path = os.path.join(os.path.dirname(__file__), "data", "train.csv")

# MODERN STYLE — readable and cross-platform
path = Path(__file__).parent / "data" / "train.csv"
```

### Loading Huge Files Entirely

# WRONG — crashes for large files
with open("huge_corpus.txt", "r") as f:
    all_text = f.read()   # 10GB file → out of memory!

# CORRECT — process line by line
with open("huge_corpus.txt", "r", encoding="utf-8") as f:
    for line in f:
        process(line)   # Only one line in memory at a time

### Interview Questions

### Beginner Level

What is the difference between 'r', 'w', 'a', and 'x' file modes?

'r' opens for reading — raises FileNotFoundError if file does not exist. 'w' opens for writing — creates the file if it does not exist and overwrites it if it does. 'a' opens for appending — creates if not exists, adds to the end without overwriting existing content. 'x' opens for exclusive creation — creates the file but raises FileExistsError if it already exists, preventing accidental overwrites.

Why should you always use with when opening files?

The with statement uses the context manager protocol (__enter__ and __exit__). When the with block exits — whether normally or due to an exception — __exit__ automatically calls file.close(). Without with, if an exception occurs between open() and close(), the file handle is never released, potentially causing data corruption, resource leaks, and hitting OS file handle limits.

What is the difference between json.dumps() and json.dump()?

json.dumps() serializes a Python object to a JSON string (the s stands for string). json.dump() serializes and writes directly to a file object. Similarly, json.loads() parses a JSON string to Python, and json.load() reads and parses from a file object.

### Intermediate Level

What is the difference between pickle and JSON for serialization?

JSON is a text format, human-readable, language-agnostic, and supports only basic types (strings, numbers, lists, dicts, booleans, null). Pickle is Python-specific binary format that can serialize almost any Python object — including custom classes, functions, and numpy arrays — preserving their complete state. JSON is safer (no code execution risk), more portable, and better for configuration and data exchange. Pickle is better for saving Python-specific ML artifacts like trained models. Never unpickle data from untrusted sources as it can execute arbitrary code.

What is an atomic write and why is it important in ML systems?

An atomic write writes data to a temporary file first, then uses os.replace() to rename it to the target path. The rename operation is atomic on POSIX systems — it either fully succeeds or does not happen. This ensures that if a crash occurs during writing, the target file either contains the old complete content or the new complete content — never a partial write. In ML systems, this prevents corrupted checkpoint files, config files, and experiment logs.

Explain the difference between pathlib.Path and os.path.

Both handle filesystem paths, but pathlib.Path is object-oriented and modern (Python 3.4+). pathlib paths support the / operator for joining, have properties like .name, .stem, .suffix, .parent, and methods like .exists(), .mkdir(), .read_text(), .write_text() directly on the path object. os.path is a collection of functions that operate on strings. pathlib produces cleaner, more readable, cross-platform code and is the recommended approach in modern Python.

### Advanced Level

How would you efficiently process a 100GB CSV file on a machine with 16GB RAM?

Three strategies: First, use Python's csv.DictReader in a for loop — it reads one line at a time without loading the entire file. Second, implement batch processing — accumulate rows into batches of a few thousand, process each batch, then discard. Third, use pandas.read_csv() with the chunksize parameter which returns an iterator of DataFrames. For extremely large files, consider tools like Apache Spark, Dask, or DuckDB which are designed for out-of-core processing. Also check if a columnar format like Parquet would be more appropriate for repeated reads of the same data.

### Practical Exercises

Exercise 1: Write a function merge_jsonl_files(input_files, output_file) that merges multiple JSONL files into one, deduplicating records based on an id field. Report how many duplicates were removed.

Exercise 2: Create a function rotate_logs(log_dir, max_files=5) that uses pathlib to keep only the 5 most recent log files in a directory, deleting older ones. Log files follow the naming pattern training_YYYYMMDD_HHMMSS.log.

Exercise 3: Implement a ConfigLoader that: reads a base config from YAML, accepts an optional override config file, merges them (override takes precedence), validates that all required keys are present, and saves the final merged config.

Exercise 4: Write a DataSplitter class that reads a JSONL dataset, shuffles it with a configurable random seed, splits it into train/val/test proportions, and writes three separate JSONL files with a manifest JSON recording the split details.

Exercise 5: Build a CheckpointManager using pathlib that: saves model state to a numbered checkpoint file, keeps only the last N checkpoints, maintains a best_checkpoint.json pointing to the checkpoint with the best metric, and provides a restore_best() method.

### Mini Project: ML Experiment File Manager

```py
# experiment_file_manager.py
# Complete file I/O system for managing ML experiments
# Uses: pathlib, JSON, YAML, pickle, context managers

import json
import yaml
import pickle
import shutil
import hashlib
import datetime
from pathlib import Path
from contextlib import contextmanager
from typing import Any, Optional, Dict, List


class ExperimentFileManager:
    """
    Complete file management system for ML experiments.
    
    Manages:
    - Experiment directories
    - Configuration files
    - Checkpoints (with rotation)
    - Metrics logging
    - Artifacts (models, datasets)
    - Experiment registry
    """
    
    REGISTRY_FILE = "experiment_registry.json"
    
    def __init__(self, base_dir: str = "experiments"):
        self.base_dir = Path(base_dir)
        self.base_dir.mkdir(parents=True, exist_ok=True)
        self._registry_path = self.base_dir / self.REGISTRY_FILE
        self._registry = self._load_registry()
    
    # ── Registry ──────────────────────────────────────────────────────────
    
    def _load_registry(self) -> dict:
        if self._registry_path.exists():
            with open(self._registry_path, "r") as f:
                return json.load(f)
        return {"experiments": {}, "version": "1.0"}
    
    def _save_registry(self) -> None:
        with open(self._registry_path, "w") as f:
            json.dump(self._registry, f, indent=2)
    
    # ── Experiment Creation ────────────────────────────────────────────────
    
    def create_experiment(self, name: str,
                           config: dict,
                           description: str = "") -> "ExperimentHandle":
        """Create a new experiment with its directory structure"""
        
        # Ensure unique name
        if name in self._registry["experiments"]:
            raise ValueError(
                f"Experiment '{name}' already exists. "
                f"Use a different name or delete the existing one."
            )
        
        # Create directory structure
        exp_dir = self.base_dir / name
        (exp_dir / "checkpoints").mkdir(parents=True, exist_ok=True)
        (exp_dir / "artifacts").mkdir(parents=True, exist_ok=True)
        (exp_dir / "logs").mkdir(parents=True, exist_ok=True)
        
        # Save configuration
        config_path = exp_dir / "config.yaml"
        with open(config_path, "w") as f:
            yaml.dump(config, f, default_flow_style=False)
        
        # Register experiment
        timestamp = datetime.datetime.now().isoformat()
        self._registry["experiments"][name] = {
            "name": name,
            "description": description,
            "created_at": timestamp,
            "status": "created",
            "dir": str(exp_dir),
            "config_path": str(config_path),
            "best_metric": None,
            "best_checkpoint": None
        }
        self._save_registry()
        
        print(f"Created experiment: '{name}'")
        print(f"  Directory: {exp_dir}")
        
        return ExperimentHandle(name, exp_dir, self)
    
    def load_experiment(self, name: str) -> "ExperimentHandle":
        """Load an existing experiment"""
        if name not in self._registry["experiments"]:
            available = list(self._registry["experiments"].keys())
            raise ValueError(f"Experiment '{name}' not found. "
                           f"Available: {available}")
        
        info = self._registry["experiments"][name]
        exp_dir = Path(info["dir"])
        return ExperimentHandle(name, exp_dir, self)
    
    def list_experiments(self) -> List[Dict]:
        """List all experiments with their status"""
        experiments = []
        for name, info in self._registry["experiments"].items():
            experiments.append({
                "name": name,
                "status": info["status"],
                "created_at": info["created_at"],
                "best_metric": info.get("best_metric")
            })
        return sorted(experiments, key=lambda x: x["created_at"], reverse=True)
    
    def delete_experiment(self, name: str,
                           confirm: bool = False) -> None:
        """Delete an experiment and all its files"""
        if not confirm:
            raise ValueError("Set confirm=True to delete an experiment")
        
        if name not in self._registry["experiments"]:
            raise ValueError(f"Experiment '{name}' not found")
        
        exp_dir = Path(self._registry["experiments"][name]["dir"])
        if exp_dir.exists():
            shutil.rmtree(exp_dir)
        
        del self._registry["experiments"][name]
        self._save_registry()
        print(f"Deleted experiment: '{name}'")
    
    def update_status(self, name: str, status: str,
                      **kwargs) -> None:
        """Update experiment status in registry"""
        if name in self._registry["experiments"]:
            self._registry["experiments"][name]["status"] = status
            self._registry["experiments"][name].update(kwargs)
            self._save_registry()


class ExperimentHandle:
    """
    Handle to a specific experiment.
    Provides all file operations for that experiment.
    """
    
    def __init__(self, name: str, exp_dir: Path,
                 manager: ExperimentFileManager):
        self.name = name
        self.exp_dir = exp_dir
        self._manager = manager
        self._metrics_file = exp_dir / "logs" / "metrics.jsonl"
        self._events_file = exp_dir / "logs" / "events.log"
    
    # ── Configuration ─────────────────────────────────────────────────────
    
    def load_config(self) -> dict:
        """Load experiment configuration"""
        config_path = self.exp_dir / "config.yaml"
        with open(config_path, "r") as f:
            return yaml.safe_load(f)
    
    def update_config(self, updates: dict) -> None:
        """Update experiment configuration"""
        config = self.load_config()
        config.update(updates)
        with open(self.exp_dir / "config.yaml", "w") as f:
            yaml.dump(config, f, default_flow_style=False)
    
    # ── Checkpoints ───────────────────────────────────────────────────────
    
    def save_checkpoint(self, model_state: Any,
                        epoch: int,
                        metric_value: float,
                        metric_name: str = "val_loss",
                        keep_last_n: int = 3) -> Path:
        """
        Save a model checkpoint.
        Automatically keeps only the last N checkpoints.
        Updates best checkpoint tracking.
        """
        checkpoint_dir = self.exp_dir / "checkpoints"
        checkpoint_path = checkpoint_dir / f"checkpoint_epoch{epoch:04d}.pkl"
        
        checkpoint_data = {
            "epoch": epoch,
            "model_state": model_state,
            "metric_name": metric_name,
            "metric_value": metric_value,
            "timestamp": datetime.datetime.now().isoformat()
        }
        
        with open(checkpoint_path, "wb") as f:
            pickle.dump(checkpoint_data, f, protocol=pickle.HIGHEST_PROTOCOL)
        
        # Rotate checkpoints — keep only last N
        all_checkpoints = sorted(checkpoint_dir.glob("checkpoint_epoch*.pkl"))
        if len(all_checkpoints) > keep_last_n:
            for old_checkpoint in all_checkpoints[:-keep_last_n]:
                old_checkpoint.unlink()
                print(f"  Removed old checkpoint: {old_checkpoint.name}")
        
        # Update best checkpoint
        registry_info = self._manager._registry["experiments"][self.name]
        current_best = registry_info.get("best_metric")
        
        # For loss: lower is better; for accuracy: higher is better
        is_better = (current_best is None or
                     (metric_name.endswith("loss") and
                      metric_value < current_best) or
                     (not metric_name.endswith("loss") and
                      metric_value > current_best))
        
        if is_better:
            # Copy as best checkpoint
            best_path = checkpoint_dir / "checkpoint_best.pkl"
            shutil.copy2(checkpoint_path, best_path)
            
            self._manager.update_status(
                self.name,
                status="training",
                best_metric=metric_value,
                best_checkpoint=str(best_path),
                best_epoch=epoch
            )
            print(f"  ★ New best checkpoint: epoch={epoch}, "
                  f"{metric_name}={metric_value:.4f}")
        
        return checkpoint_path
    
    def load_checkpoint(self, checkpoint_path: Optional[str] = None) -> dict:
        """Load a checkpoint (defaults to best checkpoint)"""
        if checkpoint_path is None:
            best_path = self.exp_dir / "checkpoints" / "checkpoint_best.pkl"
            if not best_path.exists():
                raise FileNotFoundError("No best checkpoint found")
            checkpoint_path = best_path
        
        with open(checkpoint_path, "rb") as f:
            return pickle.load(f)
    
    def list_checkpoints(self) -> List[Dict]:
        """List all available checkpoints"""
        checkpoint_dir = self.exp_dir / "checkpoints"
        checkpoints = []
        
        for cp in sorted(checkpoint_dir.glob("checkpoint_epoch*.pkl")):
            stat = cp.stat()
            checkpoints.append({
                "path": str(cp),
                "name": cp.name,
                "size_kb": stat.st_size / 1024,
                "modified": datetime.datetime.fromtimestamp(
                    stat.st_mtime
                ).isoformat()
            })
        
        return checkpoints
    
    # ── Metrics Logging ───────────────────────────────────────────────────
    
    def log_metrics(self, metrics: dict, step: int,
                    phase: str = "train") -> None:
        """Append metrics to the JSONL metrics log"""
        record = {
            "step": step,
            "phase": phase,
            "timestamp": datetime.datetime.now().isoformat(),
            **metrics
        }
        
        with open(self._metrics_file, "a", encoding="utf-8") as f:
            f.write(json.dumps(record) + "\n")
    
    def load_metrics(self, phase: Optional[str] = None) -> List[Dict]:
        """Load all logged metrics"""
        if not self._metrics_file.exists():
            return []
        
        metrics = []
        with open(self._metrics_file, "r", encoding="utf-8") as f:
            for line in f:
                record = json.loads(line.strip())
                if phase is None or record.get("phase") == phase:
                    metrics.append(record)
        
        return metrics
    
    def log_event(self, message: str, level: str = "INFO") -> None:
        """Log a text event"""
        timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        entry = f"[{timestamp}] [{level}] {message}\n"
        
        with open(self._events_file, "a", encoding="utf-8") as f:
            f.write(entry)
        
        print(f"  [{level}] {message}")
    
    # ── Artifacts ─────────────────────────────────────────────────────────
    
    def save_artifact(self, artifact: Any, name: str,
                      format: str = "pickle") -> Path:
        """Save an artifact (model, dataset, results, etc.)"""
        artifacts_dir = self.exp_dir / "artifacts"
        
        if format == "pickle":
            path = artifacts_dir / f"{name}.pkl"
            with open(path, "wb") as f:
                pickle.dump(artifact, f, protocol=pickle.HIGHEST_PROTOCOL)
        
        elif format == "json":
            path = artifacts_dir / f"{name}.json"
            with open(path, "w", encoding="utf-8") as f:
                json.dump(artifact, f, indent=2)
        
        elif format == "text":
            path = artifacts_dir / f"{name}.txt"
            with open(path, "w", encoding="utf-8") as f:
                f.write(str(artifact))
        
        else:
            raise ValueError(f"Unsupported format: {format}")
        
        size_kb = path.stat().st_size / 1024
        print(f"  Saved artifact: {name} ({size_kb:.1f} KB, {format})")
        return path
    
    # ── Reporting ─────────────────────────────────────────────────────────
    
    def generate_report(self) -> str:
        """Generate a text report of the experiment"""
        config = self.load_config()
        metrics = self.load_metrics()
        checkpoints = self.list_checkpoints()
        registry = self._manager._registry["experiments"][self.name]
        
        # Compute metric summaries
        val_metrics = [m for m in metrics if m.get("phase") == "val"]
        train_metrics = [m for m in metrics if m.get("phase") == "train"]
        
        report_lines = [
            "=" * 60,
            f"  EXPERIMENT REPORT: {self.name}",
            "=" * 60,
            f"  Status:    {registry['status']}",
            f"  Created:   {registry['created_at'][:19]}",
            f"  Directory: {self.exp_dir}",
            "",
            "  CONFIGURATION:",
            "-" * 60
        ]
        
        for section, values in config.items():
            if isinstance(values, dict):
                report_lines.append(f"  {section}:")
                for k, v in values.items():
                    report_lines.append(f"    {k}: {v}")
            else:
                report_lines.append(f"  {section}: {values}")
        
        report_lines.extend([
            "",
            "  METRICS SUMMARY:",
            "-" * 60,
            f"  Total logged steps: {len(metrics)}",
            f"  Train steps: {len(train_metrics)}",
            f"  Val steps:   {len(val_metrics)}",
        ])
        
        if registry.get("best_metric"):
            report_lines.append(
                f"  Best metric: {registry['best_metric']:.4f} "
                f"(epoch {registry.get('best_epoch', 'N/A')})"
            )
        
        report_lines.extend([
            "",
            f"  CHECKPOINTS: {len(checkpoints)}",
            "-" * 60
        ])
        
        for cp in checkpoints:
            report_lines.append(
                f"  {cp['name']} ({cp['size_kb']:.1f} KB)"
            )
        
        report_lines.append("=" * 60)
        return "\n".join(report_lines)
    
    @contextmanager
    def run(self):
        """
        Context manager for running an experiment.
        Handles status updates and error logging.
        """
        self._manager.update_status(self.name, status="running")
        self.log_event(f"Experiment '{self.name}' started")
        
        try:
            yield self
            self._manager.update_status(self.name, status="completed")
            self.log_event("Experiment completed successfully")
        
        except Exception as e:
            self._manager.update_status(self.name, status="failed",
                                        error=str(e))
            self.log_event(f"Experiment FAILED: {e}", level="ERROR")
            raise
    
    def __repr__(self) -> str:
        return f"ExperimentHandle(name='{self.name}', dir='{self.exp_dir}')"


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import random
    import math
    
    # Initialize the file manager
    manager = ExperimentFileManager("ml_experiments")
    
    # Create an experiment
    config = {
        "model": {
            "name": "bert-base-uncased",
            "hidden_size": 768,
            "dropout": 0.1
        },
        "training": {
            "epochs": 5,
            "batch_size": 32,
            "learning_rate": 2e-5
        },
        "data": {
            "dataset": "SST-2",
            "max_length": 128
        }
    }
    
    exp = manager.create_experiment(
        name="bert_sst2_experiment",
        config=config,
        description="Fine-tuning BERT on SST-2 sentiment classification"
    )
    
    # Run the experiment
    with exp.run():
        exp.log_event("Loading dataset")
        exp.log_event("Starting training loop")
        
        best_val_accuracy = 0.0
        
        # Simulate training loop
        for epoch in range(1, 6):
            # Simulate training metrics
            train_loss = 2.0 * math.exp(-0.4 * epoch) + random.uniform(-0.02, 0.02)
            val_loss = train_loss + random.uniform(0.01, 0.05)
            val_accuracy = min(0.99, 0.75 + epoch * 0.04 + random.uniform(-0.01, 0.01))
            
            # Log metrics
            exp.log_metrics({"loss": train_loss}, step=epoch, phase="train")
            exp.log_metrics({"loss": val_loss, "accuracy": val_accuracy},
                           step=epoch, phase="val")
            
            print(f"\nEpoch {epoch}/5:")
            print(f"  Train loss: {train_loss:.4f}")
            print(f"  Val loss:   {val_loss:.4f}")
            print(f"  Val acc:    {val_accuracy:.4f}")
            
            # Save checkpoint
            fake_model_state = {
                "weights": [random.random() for _ in range(10)],
                "bias": random.random()
            }
            
            exp.save_checkpoint(
                model_state=fake_model_state,
                epoch=epoch,
                metric_value=val_accuracy,
                metric_name="val_accuracy",
                keep_last_n=3
            )
        
        exp.log_event("Training complete")
        
        # Save a final artifact
        results = {
            "best_accuracy": max(
                m["accuracy"] for m in exp.load_metrics("val")
            ),
            "total_epochs": 5
        }
        exp.save_artifact(results, "final_results", format="json")
    
    # List all experiments
    print("\n" + "=" * 60)
    print("  ALL EXPERIMENTS")
    print("=" * 60)
    for exp_info in manager.list_experiments():
        print(f"  {exp_info['name']}: {exp_info['status']}")
    
    # Load and use the experiment
    loaded_exp = manager.load_experiment("bert_sst2_experiment")
    
    # Load best checkpoint
    best_ckpt = loaded_exp.load_checkpoint()
    print(f"\nBest checkpoint epoch: {best_ckpt['epoch']}")
    print(f"Best metric: {best_ckpt['metric_value']:.4f}")
    
    # Generate report
    report = loaded_exp.generate_report()
    print("\n" + report)
    
    # Save report to file
    report_path = loaded_exp.exp_dir / "final_report.txt"
    report_path.write_text(report, encoding="utf-8")
    print(f"\nReport saved to: {report_path}")
    
    # Clean up demo
    # manager.delete_experiment("bert_sst2_experiment", confirm=True)
```

### Chapter Summary

- Always use with statements when opening files — guarantees cleanup even on exceptions

- Always specify encoding="utf-8" explicitly — never rely on system defaults

- Use readline() iteration or generators for large files — never load everything with read()

- CSV: always use newline="" and prefer DictReader/DictWriter over raw reader/writer

- JSON: json.dump()/json.load() for files, json.dumps()/json.loads() for strings

- YAML: always use yaml.safe_load() — never yaml.load() (security risk)

- JSONL (one JSON per line) is the best format for large ML datasets

- Pickle can serialize any Python object but is Python-specific and a security risk from untrusted sources

- Use joblib instead of pickle for numpy arrays and scikit-learn models

- pathlib.Path is the modern standard — use it instead of os.path

- Atomic writes (write to temp, then rename) prevent file corruption in production

- os.environ.get() for reading environment variables — essential for API keys and cloud configs

### Cheat Sheet

# Text files
with open("file.txt", "r", encoding="utf-8") as f:
    content = f.read()          # Entire file
    lines = f.readlines()       # List of lines
    for line in f: ...          # Line by line (memory efficient)

with open("file.txt", "w", encoding="utf-8") as f:
    f.write("text\n")
    f.writelines(["a\n", "b\n"])

# CSV
import csv
with open("data.csv", "r", newline="") as f:
    for row in csv.DictReader(f): ...

with open("data.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["a","b"])
    writer.writeheader()
    writer.writerows(records)

# JSON
import json
with open("f.json", "r") as f: data = json.load(f)
with open("f.json", "w") as f: json.dump(data, f, indent=2)
json.loads(string) / json.dumps(obj)

# YAML
import yaml
with open("f.yaml") as f: cfg = yaml.safe_load(f)
with open("f.yaml", "w") as f: yaml.dump(cfg, f)

# Pickle / Joblib
import pickle, joblib
pickle.dump(obj, open("f.pkl","wb"))
obj = pickle.load(open("f.pkl","rb"))
joblib.dump(obj, "f.joblib")
obj = joblib.load("f.joblib")

# pathlib
from pathlib import Path
p = Path("dir") / "subdir" / "file.txt"
p.exists() / p.is_file() / p.is_dir()
p.mkdir(parents=True, exist_ok=True)
p.read_text() / p.write_text(content)
list(p.glob("*.py")) / list(p.rglob("*.json"))
p.name / p.stem / p.suffix / p.parent

### Revision Notes

- "r" read, "w" write (overwrites), "a" append, "x" exclusive create

- "b" suffix for binary mode: "rb", "wb", "ab"

- with open() as f: → always use this pattern

- newline="" is required for csv module on Windows

- json.safe_load() → for YAML (prevent code injection)

- JSONL = one JSON object per line → ideal for streaming datasets

- Path objects: / operator joins paths, .resolve() for absolute

- pickle = Python-only binary; json = universal text

- Atomic write: write temp → os.replace() → never corrupt target

- os.environ.get("KEY", "default") → read env vars safely

### Further Reading

- Python Docs — File I/O: https://docs.python.org/3/tutorial/inputoutput.html

- Python Docs — pathlib: https://docs.python.org/3/library/pathlib.html

- Python Docs — csv: https://docs.python.org/3/library/csv.html

- Real Python — Working with Files: https://realpython.com/working-with-files-in-python/

- Real Python — JSON: https://realpython.com/python-json/

### Assignment

Build a Complete ML Dataset Pipeline using file handling:

- DatasetDownloader — downloads a dataset from a URL (use urllib) and saves to data/raw/, computing and verifying MD5 checksum

- DatasetPreprocessor — reads raw JSONL/CSV, cleans text (strip, lowercase, remove special chars), filters by length, and writes to data/processed/ in JSONL format

- DatasetSplitter — reads processed JSONL and splits into train/val/test (70/15/15), writes three files with a manifest JSON

- DatasetStats — reads any JSONL file and produces a statistics report (label distribution, text length stats, vocabulary size) saved as both JSON and human-readable TXT

- All classes should use pathlib.Path, proper context managers, atomic writes, and structured logging to a pipeline.log file

