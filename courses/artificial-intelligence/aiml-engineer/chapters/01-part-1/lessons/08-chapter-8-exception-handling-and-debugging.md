---
lesson_id: AIML-ENGINEER-CH01-L08
title: "Exception Handling and Debugging"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 42
order: 8
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-8-exception-handling-and-debugging"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Exception Handling and Debugging

### Learning Objectives

By the end of this chapter you will be able to:

- Understand Python's exception hierarchy and how exceptions propagate

- Write robust try/except/else/finally blocks correctly

- Create custom exception classes for AI/ML systems

- Use Python's logging module professionally instead of print statements

- Debug Python code using pdb, VS Code debugger, and systematic techniques

- Write unit tests with pytest for ML code

- Apply defensive programming patterns used in production AI systems

- Handle the most common exceptions in ML pipelines gracefully

### Introduction

Production AI systems fail. Networks time out. Files are missing. Data is malformed. Models receive unexpected inputs. APIs return errors. GPU memory runs out. A system that crashes on the first unexpected input is not a production system — it is a prototype.

The difference between a junior engineer's code and a senior engineer's code is often not the happy path — it is how they handle everything that can go wrong. Senior engineers anticipate failure modes, write informative error messages, log the right information, and build systems that degrade gracefully.

This chapter teaches you to write code that is honest about what can go wrong, communicates failures clearly, and gives you the tools to find and fix bugs quickly.

### Python's Exception Hierarchy

Every exception in Python is an object that inherits from BaseException. Understanding the hierarchy helps you catch the right exceptions at the right level.

```py
BaseException
├── SystemExit                    ← sys.exit() — do not catch
├── KeyboardInterrupt             ← Ctrl+C — do not catch usually
├── GeneratorExit                 ← Generator close() — do not catch
└── Exception                    ← Catch this or its subclasses
    ├── ArithmeticError
    │   ├── ZeroDivisionError     ← 1/0
    │   ├── OverflowError         ← Number too large
    │   └── FloatingPointError
    ├── LookupError
    │   ├── IndexError            ← list[99] out of range
    │   └── KeyError              ← dict["missing_key"]
    ├── NameError                 ← Undefined variable
    │   └── UnboundLocalError
    ├── TypeError                 ← Wrong type
    ├── ValueError                ← Right type, wrong value
    ├── AttributeError            ← obj.missing_attr
    ├── ImportError               ← import fails
    │   └── ModuleNotFoundError
    ├── OSError (IOError)         ← File/IO operations
    │   ├── FileNotFoundError
    │   ├── PermissionError
    │   └── IsADirectoryError
    ├── RuntimeError              ← General runtime error
    │   └── RecursionError
    ├── StopIteration             ← Iterator exhausted
    ├── MemoryError               ← Out of memory
    └── NotImplementedError       ← Abstract method not implemented
 # Demonstrating the hierarchy
def demonstrate_exceptions():
    examples = [
        ("ZeroDivisionError", lambda: 1/0),
        ("IndexError",        lambda: [][5]),
        ("KeyError",          lambda: {}["key"]),
        ("TypeError",         lambda: "a" + 1),
        ("ValueError",        lambda: int("not_a_number")),
        ("AttributeError",    lambda: None.upper()),
        ("NameError",         lambda: undefined_var),
    ]
    
    for name, trigger in examples:
        try:
            trigger()
        except Exception as e:
            print(f"{name:25} → {type(e).__name__}: {e}")

demonstrate_exceptions()
```

### try / except / else / finally

### Basic Structure

# Complete syntax
try:
    # Code that might raise an exception
    result = risky_operation()

except SpecificError as e:
    # Handle a specific exception
    handle_error(e)

except (TypeError, ValueError) as e:
    # Handle multiple exceptions the same way
    handle_type_or_value_error(e)

except Exception as e:
    # Catch-all for unexpected errors (use sparingly)
    log_unexpected_error(e)

else:
    # Runs ONLY if NO exception was raised
    # Use for code that should only run on success
    process_result(result)

finally:
    # ALWAYS runs — exception or not
    # Use for cleanup: close files, release locks, etc.
    cleanup()

### Practical Examples

```py
def load_dataset(filepath: str) -> list:
    """
    Load a JSONL dataset with comprehensive error handling.
    Demonstrates all four exception handling clauses.
    """
    import json
    
    records = []
    file_handle = None
    
    try:
        file_handle = open(filepath, "r", encoding="utf-8")
        
        for line_num, line in enumerate(file_handle, start=1):
            line = line.strip()
            if not line:
                continue
            
            try:
                # Inner try for per-line errors
                record = json.loads(line)
                
                # Validate required fields
                if "text" not in record:
                    raise ValueError(
                        f"Missing 'text' field in record at line {line_num}"
                    )
                if "label" not in record:
                    raise ValueError(
                        f"Missing 'label' field in record at line {line_num}"
                    )
                
                records.append(record)
                
            except json.JSONDecodeError as e:
                print(f"Warning: Skipping malformed JSON at line {line_num}: {e}")
                continue
            except ValueError as e:
                print(f"Warning: Validation error at line {line_num}: {e}")
                continue
    
    except FileNotFoundError:
        raise FileNotFoundError(
            f"Dataset file not found: '{filepath}'\n"
            f"Make sure the file exists and the path is correct."
        )
    
    except PermissionError:
        raise PermissionError(
            f"Cannot read '{filepath}': permission denied.\n"
            f"Check file permissions."
        )
    
    except UnicodeDecodeError as e:
        raise ValueError(
            f"Encoding error in '{filepath}': {e}\n"
            f"Try specifying a different encoding (e.g., 'latin-1')"
        )
    
    else:
        # Only runs if no exception was raised
        print(f"✓ Successfully loaded {len(records)} records from '{filepath}'")
    
    finally:
        # Always close the file, even if an exception occurred
        if file_handle and not file_handle.closed:
            file_handle.close()
    
    return records
```

### Exception Chaining

```py
def parse_config_value(value: str, expected_type: type):
    """
    Demonstrates exception chaining with 'raise ... from ...'
    Creates a clear cause-and-effect chain in the traceback.
    """
    try:
        return expected_type(value)
    except (ValueError, TypeError) as e:
        # Chain exceptions to preserve original context
        raise ValueError(
            f"Cannot convert '{value}' to {expected_type.__name__}"
        ) from e   # 'from e' preserves the original exception


def load_config(config_dict: dict) -> dict:
    """Load and validate a configuration dictionary"""
    validated = {}
    
    type_map = {
        "learning_rate": float,
        "epochs": int,
        "batch_size": int,
        "dropout": float
    }
    
    for key, expected_type in type_map.items():
        if key in config_dict:
            try:
                validated[key] = parse_config_value(
                    config_dict[key], expected_type
                )
            except ValueError as e:
                # Add context about which config key failed
                raise ValueError(
                    f"Invalid configuration for '{key}': {e}"
                ) from e
    
    return validated


# Test
try:
    config = load_config({
        "learning_rate": "not_a_float",
        "epochs": 10,
        "batch_size": 32
    })
except ValueError as e:
    print(f"Config error: {e}")
    print(f"Caused by: {e.__cause__}")
```

### Re-raising Exceptions

```py
def process_batch(batch: list, model) -> list:
    """
    Process a batch — re-raises after logging.
    """
    try:
        results = model.predict(batch)
        return results
    
    except MemoryError as e:
        # Log critical error, cannot recover — re-raise
        print(f"CRITICAL: Out of memory processing batch of {len(batch)}")
        raise   # Re-raises the same exception with full traceback
    
    except Exception as e:
        # Log unexpected error, add context, re-raise
        print(f"ERROR: Unexpected failure processing batch: {type(e).__name__}: {e}")
        raise RuntimeError(
            f"Batch processing failed for {len(batch)} samples"
        ) from e


def safe_process_batch(batch: list, model,
                       fallback_value=None) -> list:
    """
    Version that returns fallback on error instead of raising.
    Use when partial results are acceptable.
    """
    try:
        return process_batch(batch, model)
    except Exception as e:
        print(f"Warning: Batch failed, returning fallback: {e}")
        return [fallback_value] * len(batch)
```

### Context Managers for Exception Handling

```py
from contextlib import suppress, contextmanager

# suppress — silently ignore specific exceptions
from contextlib import suppress

with suppress(FileNotFoundError):
    import os
    os.remove("temp_file_that_may_not_exist.tmp")
# No exception raised even if file does not exist


# Custom context manager for ML training errors
@contextmanager
def graceful_training_step(step_name: str, reraise: bool = True):
    """
    Context manager that adds context to training errors.
    """
    try:
        yield
    except MemoryError:
        print(f"OUT OF MEMORY during {step_name}")
        print("Try reducing batch size or model size")
        if reraise:
            raise
    except RuntimeError as e:
        if "CUDA" in str(e):
            print(f"CUDA ERROR during {step_name}: {e}")
            print("Try: torch.cuda.empty_cache()")
        if reraise:
            raise
    except Exception as e:
        print(f"UNEXPECTED ERROR during {step_name}: {type(e).__name__}: {e}")
        if reraise:
            raise


# Usage
with graceful_training_step("forward pass"):
    output = some_model_forward_pass()
```

### Custom Exceptions

Custom exceptions make your code self-documenting and allow callers to handle specific error conditions precisely.

```py
# ── Exception Hierarchy for ML System ────────────────────────────────────────

class MLBaseException(Exception):
    """
    Base exception for all custom ML exceptions.
    All custom exceptions should inherit from this.
    Allows callers to catch all ML errors with one except clause.
    """
    def __init__(self, message: str, details: dict = None):
        super().__init__(message)
        self.message = message
        self.details = details or {}
    
    def __str__(self) -> str:
        if self.details:
            detail_str = ", ".join(f"{k}={v}" for k, v in self.details.items())
            return f"{self.message} [{detail_str}]"
        return self.message


# ── Data Exceptions ───────────────────────────────────────────────────────────

class DataException(MLBaseException):
    """Base class for data-related errors"""
    pass


class DataValidationError(DataException):
    """Raised when input data fails validation checks"""
    
    def __init__(self, field: str, issue: str,
                 value=None, expected=None):
        details = {"field": field, "issue": issue}
        if value is not None:
            details["value"] = repr(value)
        if expected is not None:
            details["expected"] = expected
        
        message = f"Data validation failed for field '{field}': {issue}"
        super().__init__(message, details)
        self.field = field
        self.issue = issue


class DataNotFoundError(DataException):
    """Raised when required data is missing"""
    
    def __init__(self, data_name: str, search_paths: list = None):
        message = f"Required data not found: '{data_name}'"
        details = {}
        if search_paths:
            details["searched"] = str(search_paths)
        super().__init__(message, details)


class DataShapeError(DataException):
    """Raised when data has unexpected shape"""
    
    def __init__(self, expected_shape: tuple,
                 actual_shape: tuple, context: str = ""):
        message = (f"Shape mismatch{' in ' + context if context else ''}: "
                  f"expected {expected_shape}, got {actual_shape}")
        super().__init__(message, {
            "expected": str(expected_shape),
            "actual": str(actual_shape)
        })


# ── Model Exceptions ──────────────────────────────────────────────────────────

class ModelException(MLBaseException):
    """Base class for model-related errors"""
    pass


class ModelNotFittedError(ModelException):
    """Raised when predict() is called before fit()"""
    
    def __init__(self, model_name: str):
        super().__init__(
            f"Model '{model_name}' is not fitted. "
            f"Call fit() before predict().",
            {"model": model_name}
        )


class ModelConvergenceError(ModelException):
    """Raised when model fails to converge"""
    
    def __init__(self, model_name: str, epochs_run: int,
                 final_loss: float, target_loss: float):
        super().__init__(
            f"Model '{model_name}' failed to converge after {epochs_run} epochs. "
            f"Final loss: {final_loss:.4f}, target: {target_loss:.4f}",
            {
                "model": model_name,
                "epochs": epochs_run,
                "final_loss": final_loss,
                "target_loss": target_loss
            }
        )


class ModelConfigError(ModelException):
    """Raised for invalid model configuration"""
    
    def __init__(self, param_name: str, issue: str,
                 value=None, valid_range=None):
        details = {"parameter": param_name}
        if value is not None:
            details["value"] = str(value)
        if valid_range:
            details["valid_range"] = str(valid_range)
        
        super().__init__(
            f"Invalid model configuration for '{param_name}': {issue}",
            details
        )


# ── Pipeline Exceptions ───────────────────────────────────────────────────────

class PipelineException(MLBaseException):
    """Base class for pipeline errors"""
    pass


class PipelineStepError(PipelineException):
    """Raised when a specific pipeline step fails"""
    
    def __init__(self, step_name: str, step_index: int,
                 original_error: Exception):
        super().__init__(
            f"Pipeline step '{step_name}' (index {step_index}) failed: "
            f"{type(original_error).__name__}: {original_error}",
            {"step": step_name, "index": step_index}
        )
        self.step_name = step_name
        self.original_error = original_error


# ── API Exceptions ────────────────────────────────────────────────────────────

class APIException(MLBaseException):
    """Base class for API-related errors"""
    pass


class RateLimitError(APIException):
    """Raised when API rate limit is exceeded"""
    
    def __init__(self, service: str, retry_after: int = None):
        details = {"service": service}
        if retry_after:
            details["retry_after_seconds"] = retry_after
        
        message = f"Rate limit exceeded for {service}"
        if retry_after:
            message += f". Retry after {retry_after} seconds."
        
        super().__init__(message, details)
        self.retry_after = retry_after


class TokenLimitError(APIException):
    """Raised when input exceeds model's token limit"""
    
    def __init__(self, model: str, token_count: int, token_limit: int):
        super().__init__(
            f"Input exceeds token limit for {model}: "
            f"{token_count} tokens > {token_limit} limit",
            {"model": model, "count": token_count, "limit": token_limit}
        )


# ── Using Custom Exceptions ───────────────────────────────────────────────────

def validate_training_data(X: list, y: list,
                            feature_names: list = None) -> None:
    """Validate training data with informative custom errors"""
    
    if not X:
        raise DataValidationError(
            field="X",
            issue="Training features cannot be empty",
            value=X
        )
    
    if not y:
        raise DataValidationError(
            field="y",
            issue="Training labels cannot be empty",
            value=y
        )
    
    if len(X) != len(y):
        raise DataShapeError(
            expected_shape=(len(X),),
            actual_shape=(len(y),),
            context="X and y must have same number of samples"
        )
    
    if len(X) < 10:
        raise DataValidationError(
            field="X",
            issue=f"Too few samples for reliable training",
            value=len(X),
            expected="at least 10 samples"
        )
    
    if feature_names and len(feature_names) != len(X[0]):
        raise DataValidationError(
            field="feature_names",
            issue="Number of feature names does not match number of features",
            value=len(feature_names),
            expected=len(X[0])
        )


# Test custom exceptions
try:
    validate_training_data([], [])
except DataValidationError as e:
    print(f"Caught DataValidationError: {e}")
    print(f"Field: {e.field}")
    print(f"Details: {e.details}")

try:
    validate_training_data([[1,2],[3,4],[5,6]], [1,2])
except DataShapeError as e:
    print(f"\nCaught DataShapeError: {e}")

try:
    # Catch all ML errors with base class
    raise ModelNotFittedError("RandomForest")
except MLBaseException as e:
    print(f"\nCaught MLBaseException: {e}")
    print(f"Type: {type(e).__name__}")
```

### Logging

Logging is the professional alternative to print(). It provides levels, timestamps, file output, and structured information without cluttering production output.

### Setting Up Logging

```py
import logging
import sys
from pathlib import Path


def setup_logger(name: str,
                 log_file: str = None,
                 level: str = "INFO",
                 format_style: str = "detailed") -> logging.Logger:
    """
    Create and configure a logger for ML applications.
    
    Args:
        name: Logger name (use __name__ in modules)
        log_file: Optional file path for log output
        level: Logging level (DEBUG, INFO, WARNING, ERROR, CRITICAL)
        format_style: 'simple', 'detailed', or 'json'
    
    Returns:
        Configured logger instance
    """
    logger = logging.getLogger(name)
    logger.setLevel(getattr(logging, level.upper()))
    
    # Avoid adding duplicate handlers
    if logger.handlers:
        logger.handlers.clear()
    
    # Format strings
    formats = {
        "simple": "%(levelname)s: %(message)s",
        "detailed": (
            "%(asctime)s | %(name)s | %(levelname)-8s | "
            "%(filename)s:%(lineno)d | %(message)s"
        ),
        "production": (
            "%(asctime)s | %(levelname)-8s | %(name)s | %(message)s"
        )
    }
    
    formatter = logging.Formatter(
        formats.get(format_style, formats["detailed"]),
        datefmt="%Y-%m-%d %H:%M:%S"
    )
    
    # Console handler
    console_handler = logging.StreamHandler(sys.stdout)
    console_handler.setLevel(getattr(logging, level.upper()))
    console_handler.setFormatter(formatter)
    logger.addHandler(console_handler)
    
    # File handler (optional)
    if log_file:
        Path(log_file).parent.mkdir(parents=True, exist_ok=True)
        file_handler = logging.FileHandler(log_file, encoding="utf-8")
        file_handler.setLevel(logging.DEBUG)   # Log everything to file
        file_handler.setFormatter(formatter)
        logger.addHandler(file_handler)
    
    return logger


# Create loggers
logger = setup_logger(
    name="ml_pipeline",
    log_file="logs/training.log",
    level="DEBUG"
)

# The five logging levels (in order of severity)
logger.debug("Batch loaded: shape=(32, 768)")          # Detailed debugging
logger.info("Epoch 3/10: loss=0.234, acc=0.921")       # Normal progress
logger.warning("Validation loss plateaued for 3 epochs")  # Something unusual
logger.error("Failed to load checkpoint: FileNotFoundError")  # Error occurred
logger.critical("CUDA out of memory — training cannot continue")  # Fatal
```

### Structured Logging for ML

```py
import logging
import json
import time
from typing import Any

class MLStructuredLogger:
    """
    Structured logger for ML experiments.
    Outputs JSON-formatted logs for easy parsing and monitoring.
    """
    
    def __init__(self, experiment_name: str,
                 log_file: str = None):
        self.experiment_name = experiment_name
        self._logger = setup_logger(
            name=f"experiment.{experiment_name}",
            log_file=log_file,
            level="DEBUG",
            format_style="production"
        )
        self._step = 0
        self._epoch = 0
    
    def _log_structured(self, level: str,
                        event: str,
                        **kwargs) -> None:
        """Log a structured JSON event"""
        record = {
            "experiment": self.experiment_name,
            "event": event,
            "epoch": self._epoch,
            "step": self._step,
            "timestamp": time.strftime("%Y-%m-%dT%H:%M:%S"),
            **kwargs
        }
        
        log_fn = getattr(self._logger, level.lower())
        log_fn(json.dumps(record))
    
    def log_epoch_start(self, epoch: int, total_epochs: int) -> None:
        self._epoch = epoch
        self._step = 0
        self._log_structured(
            "INFO", "epoch_start",
            epoch=epoch,
            total_epochs=total_epochs
        )
    
    def log_batch(self, loss: float, learning_rate: float = None) -> None:
        self._step += 1
        kwargs = {"loss": round(loss, 6)}
        if learning_rate:
            kwargs["lr"] = learning_rate
        self._log_structured("DEBUG", "batch", **kwargs)
    
    def log_epoch_end(self, train_loss: float,
                      val_loss: float = None,
                      val_accuracy: float = None,
                      **extra_metrics) -> None:
        kwargs = {"train_loss": round(train_loss, 6)}
        if val_loss is not None:
            kwargs["val_loss"] = round(val_loss, 6)
        if val_accuracy is not None:
            kwargs["val_accuracy"] = round(val_accuracy, 6)
        kwargs.update(extra_metrics)
        
        self._log_structured("INFO", "epoch_end", **kwargs)
    
    def log_checkpoint(self, checkpoint_path: str,
                       metric: float, is_best: bool) -> None:
        self._log_structured(
            "INFO", "checkpoint_saved",
            path=checkpoint_path,
            metric=round(metric, 6),
            is_best=is_best
        )
    
    def log_error(self, error: Exception,
                  context: str = "") -> None:
        self._log_structured(
            "ERROR", "training_error",
            error_type=type(error).__name__,
            error_message=str(error),
            context=context
        )
    
    def log_hyperparams(self, params: dict) -> None:
        self._log_structured("INFO", "hyperparameters", **params)


# Usage
exp_logger = MLStructuredLogger(
    "bert_finetune_v3",
    log_file="logs/experiment.jsonl"
)

exp_logger.log_hyperparams({
    "model": "bert-base-uncased",
    "lr": 2e-5,
    "epochs": 3,
    "batch_size": 32
})

for epoch in range(1, 4):
    exp_logger.log_epoch_start(epoch, total_epochs=3)
    
    for batch in range(10):
        exp_logger.log_batch(
            loss=2.0 * (0.9 ** (epoch * 10 + batch)),
            learning_rate=2e-5
        )
    
    exp_logger.log_epoch_end(
        train_loss=0.234,
        val_loss=0.267,
        val_accuracy=0.921
    )
```

### Logging Best Practices

```py
import logging

# Use module-level logger — one per file
# This creates a hierarchy: parent.child.grandchild
logger = logging.getLogger(__name__)

# WRONG — using print for important information
def train_wrong(model, data):
    print("Starting training")           # Will not appear in log files
    print(f"Accuracy: 0.92")            # No timestamp, no level, no context

# CORRECT — using logger
def train_correct(model, data):
    logger.info("Starting training")
    logger.debug(f"Training data size: {len(data)}")
    
    try:
        result = model.fit(data)
        logger.info(f"Training complete. Accuracy: {result['accuracy']:.4f}")
        return result
    except MemoryError:
        logger.error("Out of memory during training", exc_info=True)
        # exc_info=True appends the full traceback to the log
        raise
    except Exception as e:
        logger.exception(f"Unexpected error during training")
        # logger.exception() automatically includes traceback
        raise


# Log with extra context using 'extra' dict
logger.info(
    "Model training started",
    extra={
        "model_name": "bert",
        "dataset_size": 50000,
        "device": "cuda"
    }
)

# Avoid f-strings in log calls when the message might not be logged
# WRONG — string is always formatted, even if DEBUG is disabled
logger.debug(f"Processing {len(large_list)} items")  # Expensive!

# CORRECT — formatting only happens if the message is actually logged
logger.debug("Processing %d items", len(large_list))
```

### Debugging Techniques

### Print Debugging (Quick and Dirty)

```py
# Use when you need a quick look — but use logging in production
def debug_tensor_shapes(inputs, labels, predictions):
    """Quick shape debugging for ML tensors"""
    print(f"DEBUG inputs:      type={type(inputs)}, "
          f"shape={getattr(inputs, 'shape', len(inputs))}")
    print(f"DEBUG labels:      type={type(labels)}, "
          f"shape={getattr(labels, 'shape', len(labels))}")
    print(f"DEBUG predictions: type={type(predictions)}, "
          f"shape={getattr(predictions, 'shape', len(predictions))}")

# icecream library (pip install icecream) — better debugging
# from icecream import ic
# ic(variable_name)   # Prints: ic| variable_name: <value>
```

### Python Debugger (pdb)

```py
import pdb

def complex_preprocessing(data: list) -> list:
    """
    pdb lets you pause execution and inspect state.
    """
    processed = []
    
    for i, record in enumerate(data):
        # Set a breakpoint here to inspect each record
        # pdb.set_trace()   # Uncomment to activate debugger
        
        text = record.get("text", "")
        label = record.get("label", -1)
        
        if label == -1:
            continue
        
        processed.append({"text": text.lower().strip(), "label": label})
    
    return processed

# Python 3.7+: use built-in breakpoint() instead of pdb.set_trace()
# breakpoint()   # Drops into pdb at this line


# pdb commands:
# n  (next)       — execute next line
# s  (step)       — step into function call
# c  (continue)   — continue until next breakpoint
# l  (list)       — show current code
# p expr          — print expression value
# pp expr         — pretty print expression
# w  (where)      — show call stack
# u  (up)         — go up in call stack
# d  (down)       — go down in call stack
# q  (quit)       — quit debugger
# h  (help)       — show help
```

### Post-Mortem Debugging

```py
import pdb
import sys

def run_with_postmortem(func, *args, **kwargs):
    """
    Runs a function and drops into debugger if it raises an exception.
    Useful for investigating crashes without modifying the code.
    """
    try:
        return func(*args, **kwargs)
    except Exception:
        # Drop into pdb at the point of the exception
        pdb.post_mortem(sys.exc_info()[2])


# Also useful: python -m pdb script.py
# This runs the entire script in the debugger
```

### Systematic Debugging Strategy

```py
class MLDebugger:
    """
    Systematic debugging toolkit for ML pipelines.
    Implements the rubber duck debugging process in code.
    """
    
    @staticmethod
    def inspect_data(data: list, name: str = "data",
                     sample_size: int = 3) -> None:
        """Thoroughly inspect a dataset"""
        print(f"\n{'='*50}")
        print(f"  INSPECTING: {name}")
        print(f"{'='*50}")
        print(f"  Type:   {type(data).__name__}")
        print(f"  Length: {len(data)}")
        
        if not data:
            print("  ⚠ EMPTY!")
            return
        
        print(f"\n  First {sample_size} records:")
        for i, record in enumerate(data[:sample_size]):
            print(f"    [{i}] {record}")
        
        if len(data) > sample_size:
            print(f"  ...")
            print(f"    [{len(data)-1}] {data[-1]}")
        
        # Check types
        types = set(type(r).__name__ for r in data)
        print(f"\n  Types found: {types}")
        
        # Check for None values
        none_count = sum(1 for r in data if r is None)
        if none_count:
            print(f"  ⚠ None values: {none_count}")
        
        # If records are dicts
        if data and isinstance(data[0], dict):
            all_keys = set()
            for record in data:
                all_keys.update(record.keys())
            print(f"\n  Keys: {sorted(all_keys)}")
            
            # Check for missing keys
            for key in sorted(all_keys):
                missing = sum(1 for r in data if key not in r or r[key] is None)
                if missing:
                    print(f"  ⚠ '{key}': {missing} missing values")
    
    @staticmethod
    def trace_function(func):
        """
        Decorator that traces function calls for debugging.
        Shows inputs, outputs, and exceptions.
        """
        import functools
        
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            # Format arguments for display
            args_repr = [repr(a)[:50] for a in args]
            kwargs_repr = [f"{k}={repr(v)[:30]}" for k, v in kwargs.items()]
            all_args = ", ".join(args_repr + kwargs_repr)
            
            print(f"\n→ Calling {func.__name__}({all_args})")
            
            try:
                result = func(*args, **kwargs)
                result_repr = repr(result)[:100]
                print(f"← {func.__name__} returned: {result_repr}")
                return result
            
            except Exception as e:
                print(f"✗ {func.__name__} raised {type(e).__name__}: {e}")
                raise
        
        return wrapper
    
    @staticmethod
    def check_invariants(data: list, invariants: dict) -> list:
        """
        Check data invariants — properties that should always hold.
        Returns list of violations found.
        
        invariants: dict of {description: check_function}
        """
        violations = []
        
        for i, record in enumerate(data):
            for description, check_fn in invariants.items():
                try:
                    if not check_fn(record):
                        violations.append({
                            "index": i,
                            "record": record,
                            "violation": description
                        })
                except Exception as e:
                    violations.append({
                        "index": i,
                        "record": record,
                        "violation": f"{description} (check error: {e})"
                    })
        
        if violations:
            print(f"⚠ Found {len(violations)} invariant violations:")
            for v in violations[:5]:
                print(f"  [{v['index']}] {v['violation']}")
        else:
            print(f"✓ All {len(invariants)} invariants satisfied")
        
        return violations


# Usage
debugger = MLDebugger()

dataset = [
    {"text": "Great!", "label": 1, "score": 0.9},
    {"text": "", "label": 0, "score": 0.2},
    {"text": None, "label": 1, "score": 0.8},
    {"text": "Good", "label": 2, "score": 1.5},   # Invalid label and score
]

debugger.inspect_data(dataset, "training_data")

violations = debugger.check_invariants(
    dataset,
    invariants={
        "text must be non-empty string": lambda r: isinstance(r.get("text"), str) and len(r["text"]) > 0,
        "label must be 0 or 1": lambda r: r.get("label") in (0, 1),
        "score must be between 0 and 1": lambda r: 0.0 <= r.get("score", -1) <= 1.0,
    }
)
```

### Testing with pytest

### Basic pytest Tests

```py
# test_ml_functions.py
# Run with: pytest test_ml_functions.py -v

import pytest


# ── Functions to test ─────────────────────────────────────────────────────────

def compute_accuracy(y_true: list, y_pred: list) -> float:
    if not y_true:
        raise ValueError("y_true cannot be empty")
    if len(y_true) != len(y_pred):
        raise ValueError(f"Length mismatch: {len(y_true)} vs {len(y_pred)}")
    correct = sum(t == p for t, p in zip(y_true, y_pred))
    return correct / len(y_true)


def normalize_text(text: str) -> str:
    if not isinstance(text, str):
        raise TypeError(f"Expected str, got {type(text).__name__}")
    return text.strip().lower()


def create_batches(data: list, batch_size: int) -> list:
    if batch_size <= 0:
        raise ValueError(f"batch_size must be positive, got {batch_size}")
    return [data[i:i+batch_size] for i in range(0, len(data), batch_size)]


# ── Basic tests ───────────────────────────────────────────────────────────────

class TestComputeAccuracy:
    """Tests for compute_accuracy function"""
    
    def test_perfect_accuracy(self):
        """All predictions correct → 1.0"""
        y_true = [1, 0, 1, 1, 0]
        y_pred = [1, 0, 1, 1, 0]
        assert compute_accuracy(y_true, y_pred) == 1.0
    
    def test_zero_accuracy(self):
        """All predictions wrong → 0.0"""
        y_true = [1, 1, 1]
        y_pred = [0, 0, 0]
        assert compute_accuracy(y_true, y_pred) == 0.0
    
    def test_partial_accuracy(self):
        """Half correct → 0.5"""
        y_true = [1, 0, 1, 0]
        y_pred = [1, 0, 0, 1]   # 2 correct out of 4
        assert compute_accuracy(y_true, y_pred) == 0.5
    
    def test_single_sample(self):
        """Single sample works correctly"""
        assert compute_accuracy([1], [1]) == 1.0
        assert compute_accuracy([1], [0]) == 0.0
    
    def test_empty_input_raises(self):
        """Empty y_true raises ValueError"""
        with pytest.raises(ValueError, match="cannot be empty"):
            compute_accuracy([], [])
    
    def test_length_mismatch_raises(self):
        """Mismatched lengths raise ValueError"""
        with pytest.raises(ValueError, match="Length mismatch"):
            compute_accuracy([1, 0, 1], [1, 0])
    
    def test_return_type_is_float(self):
        """Result should always be float"""
        result = compute_accuracy([1, 0], [1, 0])
        assert isinstance(result, float)
    
    def test_accuracy_bounds(self):
        """Accuracy must always be between 0 and 1"""
        import random
        for _ in range(100):
            n = random.randint(1, 50)
            y_true = [random.randint(0, 1) for _ in range(n)]
            y_pred = [random.randint(0, 1) for _ in range(n)]
            acc = compute_accuracy(y_true, y_pred)
            assert 0.0 <= acc <= 1.0, f"Accuracy {acc} out of bounds"


class TestNormalizeText:
    
    def test_strips_whitespace(self):
        assert normalize_text("  hello  ") == "hello"
    
    def test_converts_to_lowercase(self):
        assert normalize_text("BERT") == "bert"
    
    def test_strips_and_lowercases(self):
        assert normalize_text("  HELLO WORLD  ") == "hello world"
    
    def test_empty_string(self):
        assert normalize_text("") == ""
    
    def test_already_normalized(self):
        assert normalize_text("hello") == "hello"
    
    def test_wrong_type_raises(self):
        with pytest.raises(TypeError, match="Expected str"):
            normalize_text(42)
        
        with pytest.raises(TypeError):
            normalize_text(None)


class TestCreateBatches:
    
    def test_exact_division(self):
        """Data divides evenly into batches"""
        batches = create_batches([1,2,3,4,5,6], batch_size=2)
        assert batches == [[1,2], [3,4], [5,6]]
        assert len(batches) == 3
    
    def test_last_batch_smaller(self):
        """Last batch can be smaller than batch_size"""
        batches = create_batches([1,2,3,4,5], batch_size=2)
        assert batches[-1] == [5]
    
    def test_batch_larger_than_data(self):
        """Single batch when batch_size > len(data)"""
        batches = create_batches([1, 2, 3], batch_size=10)
        assert len(batches) == 1
        assert batches[0] == [1, 2, 3]
    
    def test_empty_data(self):
        """Empty data returns empty list"""
        assert create_batches([], batch_size=32) == []
    
    def test_batch_size_one(self):
        """Batch size 1 gives one item per batch"""
        batches = create_batches([1, 2, 3], batch_size=1)
        assert batches == [[1], [2], [3]]
    
    def test_invalid_batch_size(self):
        """Non-positive batch size raises ValueError"""
        with pytest.raises(ValueError):
            create_batches([1, 2, 3], batch_size=0)
        
        with pytest.raises(ValueError):
            create_batches([1, 2, 3], batch_size=-1)
    
    def test_total_items_preserved(self):
        """All items appear in exactly one batch"""
        data = list(range(100))
        batches = create_batches(data, batch_size=7)
        flat = [item for batch in batches for item in batch]
        assert flat == data


# ── Fixtures ──────────────────────────────────────────────────────────────────

@pytest.fixture
def sample_dataset():
    """Reusable dataset fixture"""
    return [
        {"text": "Great product!", "label": 1},
        {"text": "Terrible quality", "label": 0},
        {"text": "Average experience", "label": 0},
        {"text": "Absolutely amazing!", "label": 1},
        {"text": "Would not recommend", "label": 0},
    ]


@pytest.fixture
def trained_model(sample_dataset):
    """Fixture that provides a pre-trained model"""
    # In real tests, this would train an actual model
    class MockModel:
        def predict(self, texts):
            return [1 if len(t) > 15 else 0 for t in texts]
    
    return MockModel()


class TestWithFixtures:
    
    def test_dataset_has_required_fields(self, sample_dataset):
        for record in sample_dataset:
            assert "text" in record
            assert "label" in record
    
    def test_labels_are_binary(self, sample_dataset):
        for record in sample_dataset:
            assert record["label"] in (0, 1)
    
    def test_model_produces_valid_labels(self, trained_model, sample_dataset):
        texts = [r["text"] for r in sample_dataset]
        predictions = trained_model.predict(texts)
        
        assert len(predictions) == len(texts)
        assert all(p in (0, 1) for p in predictions)


# ── Parametrized tests ────────────────────────────────────────────────────────

@pytest.mark.parametrize("y_true,y_pred,expected", [
    ([1, 1, 1], [1, 1, 1], 1.0),     # Perfect
    ([1, 1, 1], [0, 0, 0], 0.0),     # All wrong
    ([1, 0], [1, 0], 1.0),           # Binary perfect
    ([1, 0, 1, 0], [1, 0, 0, 1], 0.5),  # Half correct
])
def test_accuracy_parametrized(y_true, y_pred, expected):
    """Test multiple scenarios with parametrize"""
    assert compute_accuracy(y_true, y_pred) == expected


@pytest.mark.parametrize("text,expected", [
    ("  HELLO  ", "hello"),
    ("Python", "python"),
    ("", ""),
    ("already normalized", "already normalized"),
    ("  MIXED Case  ", "mixed case"),
])
def test_normalize_parametrized(text, expected):
    assert normalize_text(text) == expected


# ── Approximate float comparisons ─────────────────────────────────────────────

def compute_f1(precision: float, recall: float) -> float:
    if precision + recall == 0:
        return 0.0
    return 2 * precision * recall / (precision + recall)


def test_f1_score():
    """Float comparisons need pytest.approx"""
    # WRONG: assert compute_f1(0.9, 0.8) == 0.8470...
    
    # CORRECT: use pytest.approx for float comparison
    assert compute_f1(0.9, 0.8) == pytest.approx(0.847, rel=1e-3)
    assert compute_f1(1.0, 1.0) == pytest.approx(1.0)
    assert compute_f1(0.0, 0.5) == pytest.approx(0.0)
```

### pytest Configuration

```py
# conftest.py — shared fixtures and configuration

import pytest
import json
import tempfile
from pathlib import Path


@pytest.fixture(scope="session")
def temp_data_dir():
    """
    Session-scoped fixture — created once for entire test session.
    Creates a temporary directory for test data files.
    """
    with tempfile.TemporaryDirectory() as tmpdir:
        yield Path(tmpdir)


@pytest.fixture(scope="function")
def sample_jsonl_file(temp_data_dir):
    """
    Function-scoped fixture — created fresh for each test.
    """
    filepath = temp_data_dir / "test_data.jsonl"
    
    records = [
        {"text": "Sample text 1", "label": 1},
        {"text": "Sample text 2", "label": 0},
        {"text": "Sample text 3", "label": 1},
    ]
    
    with open(filepath, "w") as f:
        for record in records:
            f.write(json.dumps(record) + "\n")
    
    yield filepath   # Provide the path to the test
    
    # Cleanup after test (tmpdir handles it, but explicit is clearer)
    if filepath.exists():
        filepath.unlink()


# pytest.ini or setup.cfg configuration:
# [pytest]
# testpaths = tests
# python_files = test_*.py
# python_classes = Test*
# python_functions = test_*
# addopts = -v --tb=short
```

### Defensive Programming Patterns

```py
from typing import Union, Optional, List, Any
import functools


def validate_input(func):
    """
    Decorator for automatic input validation using type hints.
    Industry pattern for preventing bugs at system boundaries.
    """
    import inspect
    
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        sig = inspect.signature(func)
        bound = sig.bind(*args, **kwargs)
        bound.apply_defaults()
        
        for param_name, value in bound.arguments.items():
            param = sig.parameters[param_name]
            if param.annotation != inspect.Parameter.empty:
                expected_type = param.annotation
                # Handle Optional[X] = Union[X, None]
                if hasattr(expected_type, '__origin__'):
                    continue   # Skip complex type hints for simplicity
                if not isinstance(value, expected_type):
                    raise TypeError(
                        f"Parameter '{param_name}' expected "
                        f"{expected_type.__name__}, "
                        f"got {type(value).__name__}"
                    )
        
        return func(*args, **kwargs)
    
    return wrapper


class RobustMLPipeline:
    """
    Demonstrates defensive programming throughout.
    Validates at every boundary, fails fast, fails clearly.
    """
    
    VALID_MODES = frozenset({"train", "eval", "inference"})
    
    def __init__(self, model_name: str,
                 mode: str = "inference",
                 max_retries: int = 3):
        
        # Validate at construction time — fail fast
        if not isinstance(model_name, str) or not model_name.strip():
            raise ValueError(
                f"model_name must be a non-empty string, "
                f"got: {repr(model_name)}"
            )
        
        if mode not in self.VALID_MODES:
            raise ValueError(
                f"mode must be one of {self.VALID_MODES}, "
                f"got: '{mode}'"
            )
        
        if not isinstance(max_retries, int) or max_retries < 0:
            raise ValueError(
                f"max_retries must be a non-negative integer, "
                f"got: {repr(max_retries)}"
            )
        
        self.model_name = model_name.strip()
        self.mode = mode
        self.max_retries = max_retries
        self._is_initialized = False
    
    def process(self, inputs: List[str]) -> List[dict]:
        """
        Process inputs with full defensive validation.
        """
        # Precondition checks
        if not self._is_initialized:
            raise RuntimeError(
                f"{type(self).__name__} must be initialized "
                f"before calling process(). Call initialize() first."
            )
        
        if not isinstance(inputs, list):
            raise TypeError(
                f"inputs must be a list, got {type(inputs).__name__}. "
                f"Wrap single strings: process([text])"
            )
        
        if not inputs:
            return []   # Empty input → empty output (not an error)
        
        # Validate each input
        for i, item in enumerate(inputs):
            if not isinstance(item, str):
                raise TypeError(
                    f"All inputs must be strings. "
                    f"Item at index {i} is {type(item).__name__}: {repr(item)}"
                )
            if len(item.strip()) == 0:
                raise ValueError(
                    f"Empty string at index {i}. "
                    f"All inputs must be non-empty."
                )
        
        # Process with retry logic
        results = []
        for i, text in enumerate(inputs):
            for attempt in range(1, self.max_retries + 1):
                try:
                    result = self._process_single(text)
                    results.append(result)
                    break
                except Exception as e:
                    if attempt == self.max_retries:
                        raise RuntimeError(
                            f"Failed to process input {i} after "
                            f"{self.max_retries} attempts: {e}"
                        ) from e
                    logger.warning(
                        f"Attempt {attempt}/{self.max_retries} failed "
                        f"for input {i}: {e}. Retrying..."
                    )
        
        # Postcondition check
        assert len(results) == len(inputs), (
            f"Internal error: output count {len(results)} != "
            f"input count {len(inputs)}"
        )
        
        return results
    
    def _process_single(self, text: str) -> dict:
        """Process a single text"""
        return {"text": text, "length": len(text), "model": self.model_name}
    
    def initialize(self) -> "RobustMLPipeline":
        """Initialize the pipeline"""
        print(f"Initializing pipeline: {self.model_name}")
        self._is_initialized = True
        return self
```

### Common Mistakes

### Catching Too Broadly

```py
# WRONG — catches everything including KeyboardInterrupt
try:
    train_model()
except:   # Bare except — never do this
    pass

# WRONG — too broad, masks real bugs
try:
    result = compute_metric(y_true, y_pred)
except Exception:
    result = 0.0   # Silently returns wrong value!

# CORRECT — catch specific exceptions you can handle
try:
    result = compute_metric(y_true, y_pred)
except ZeroDivisionError:
    result = 0.0   # This specific error is handled
except ValueError as e:
    logger.error(f"Invalid input to compute_metric: {e}")
    raise
```

### Swallowing Exceptions Silently

```py
# WRONG — error disappears, causes mysterious behavior later
def load_config(path):
    try:
        with open(path) as f:
            return json.load(f)
    except Exception:
        return {}   # Silent failure!

# CORRECT — log and re-raise, or return with context
def load_config(path):
    try:
        with open(path) as f:
            return json.load(f)
    except FileNotFoundError:
        logger.warning(f"Config not found at '{path}', using defaults")
        return {}   # Intentional fallback with logged warning
    except json.JSONDecodeError as e:
        logger.error(f"Invalid JSON in config '{path}': {e}")
        raise   # This is a real error — do not silently swallow
```

### Not Using finally for Cleanup

# WRONG — resource leak if exception occurs
def process_with_db(query):
    conn = database.connect()
    result = conn.execute(query)   # Exception here leaks connection!
    conn.close()
    return result

# CORRECT
def process_with_db(query):
    conn = database.connect()
    try:
        result = conn.execute(query)
        return result
    finally:
        conn.close()   # Always runs

# BEST — use context manager
def process_with_db(query):
    with database.connect() as conn:
        return conn.execute(query)

### Interview Questions

### Beginner Level

What is the difference between except Exception and bare except:?

Bare except: catches everything that can be raised in Python, including SystemExit, KeyboardInterrupt, and GeneratorExit — which are subclasses of BaseException but not Exception. Catching these prevents the user from using Ctrl+C and stops sys.exit() from working. except Exception: only catches user-triggered errors. Always use except Exception or more specific exceptions — never use bare except.

What does the finally clause do and when does it run?

The finally clause always runs after the try block, regardless of whether an exception was raised or caught. It runs even if a return statement is hit inside the try block. Use it for cleanup operations that must happen regardless of success or failure — closing files, releasing locks, disconnecting from databases. Context managers (with statements) are the preferred way to implement this pattern.

What is the difference between raise and raise e?

Bare raise re-raises the currently active exception with its original traceback intact. raise e (where e is a caught exception) re-raises but creates a new traceback from the current location, losing the original. Always use bare raise when you want to re-raise after logging — it preserves the full stack trace for debugging.

### Intermediate Level

What is exception chaining with raise ... from ...?

raise NewError("message") from original_error creates an explicit exception chain. The __cause__ attribute of the new exception is set to original_error. Python's traceback display shows both exceptions. This is important for debugging because it preserves the root cause while letting you raise a more meaningful exception for the caller. raise NewError() from None suppresses the chain, showing only the new exception.

When should you use logging vs print statements?

Use print() only for user-facing output in CLI tools. Use logging for everything else. Logging provides: levels (DEBUG, INFO, WARNING, ERROR, CRITICAL) to filter output by severity; automatic timestamps; file output without code changes; per-module loggers for fine-grained control; structured output for log aggregation systems; the ability to disable all logging with one configuration change. In production ML systems, all diagnostic output should go through the logging framework.

How would you design a custom exception hierarchy for a large ML codebase?

Start with a base exception class that inherits from Exception and adds a details dictionary for structured context. Create domain-specific subclasses: DataException, ModelException, PipelineException, APIException. Within each domain, create specific exceptions: DataValidationError, DataShapeError, ModelNotFittedError, etc. This allows callers to catch at different levels of specificity: except MLBaseException catches everything, except DataException catches only data errors, except DataValidationError catches only validation failures. Add context to exceptions: field names, expected vs actual values, counts.

### Advanced Level

How would you implement structured logging for a distributed ML training system?

Use JSON-formatted log records that include: experiment ID, node ID, epoch, step, timestamp, log level, event type, and event-specific fields. Configure a root logger with handlers writing to stdout (for container log collection) and a centralized log aggregator (like Elasticsearch or CloudWatch). Use structured log events (not free-form strings) so logs can be queried: event="epoch_end" AND accuracy>0.90. Implement correlation IDs to trace a single training run across distributed nodes. Use log sampling for high-frequency events (individual batch losses) to avoid log volume explosion. Include p50/p95/p99 latency metrics for inference logging.

### Practical Exercises

Exercise 1: Write a safe_divide(a, b) function that handles ZeroDivisionError, TypeError, and OverflowError with descriptive custom error messages and appropriate logging.

Exercise 2: Create a RetryableAPIClient class that wraps API calls with: configurable retry count, exponential backoff (1s, 2s, 4s, 8s), specific handling for RateLimitError (use the retry_after field), logging of each attempt, and a final APIException if all retries fail.

Exercise 3: Write a DataValidator class with methods for: validate_schema(data, required_fields), validate_types(data, field_types), validate_ranges(data, field_ranges), and validate_all(data, schema). Each method should return a list of DataValidationError objects rather than raising immediately.

Exercise 4: Write pytest tests for a TextPreprocessor class that: strips whitespace, removes HTML tags, normalizes unicode, and splits into tokens. Cover edge cases: empty string, only whitespace, HTML entities, non-ASCII characters, very long text (>10,000 chars).

Exercise 5: Implement a CircuitBreaker class for LLM API calls that: tracks failure rate over a sliding window, opens the circuit (stops trying) when failure rate exceeds a threshold, waits a cooldown period before trying again, and logs all state transitions.

### Mini Project: Production-Grade ML Pipeline with Full Error Handling

```py
# production_pipeline.py
# Complete ML pipeline with professional exception handling,
# structured logging, custom exceptions, and defensive programming

import json
import logging
import time
import sys
from pathlib import Path
from typing import List, Dict, Optional, Any
from dataclasses import dataclass, field
from enum import Enum


# ── Custom Exceptions ─────────────────────────────────────────────────────────

class PipelineError(Exception):
    """Base exception for pipeline errors"""
    def __init__(self, message: str, context: dict = None,
                 recoverable: bool = False):
        super().__init__(message)
        self.context = context or {}
        self.recoverable = recoverable
    
    def __str__(self):
        base = super().__str__()
        if self.context:
            ctx = ", ".join(f"{k}={v}" for k, v in self.context.items())
            return f"{base} [{ctx}]"
        return base


class DataLoadError(PipelineError):
    pass

class PreprocessingError(PipelineError):
    pass

class InferenceError(PipelineError):
    pass

class OutputError(PipelineError):
    pass


# ── Enums ─────────────────────────────────────────────────────────────────────

class PipelineStatus(Enum):
    PENDING = "pending"
    RUNNING = "running"
    SUCCESS = "success"
    FAILED = "failed"
    PARTIAL = "partial"


# ── Data Classes ──────────────────────────────────────────────────────────────

@dataclass
class PipelineRecord:
    """A single record flowing through the pipeline"""
    id: int
    raw_text: str
    processed_text: str = ""
    prediction: Optional[int] = None
    confidence: Optional[float] = None
    error: Optional[str] = None
    processing_time_ms: float = 0.0
    
    @property
    def is_valid(self) -> bool:
        return self.error is None and self.prediction is not None


@dataclass
class PipelineResult:
    """Results from a complete pipeline run"""
    total: int = 0
    successful: int = 0
    failed: int = 0
    skipped: int = 0
    records: List[PipelineRecord] = field(default_factory=list)
    errors: List[Dict] = field(default_factory=list)
    duration_seconds: float = 0.0
    status: PipelineStatus = PipelineStatus.PENDING
    
    @property
    def success_rate(self) -> float:
        if self.total == 0:
            return 0.0
        return self.successful / self.total
    
    def summary(self) -> str:
        return (
            f"Pipeline Result: {self.status.value}\n"
            f"  Total:      {self.total}\n"
            f"  Successful: {self.successful} ({self.success_rate:.1%})\n"
            f"  Failed:     {self.failed}\n"
            f"  Skipped:    {self.skipped}\n"
            f"  Duration:   {self.duration_seconds:.2f}s"
        )


# ── Logger Setup ──────────────────────────────────────────────────────────────

def create_pipeline_logger(name: str = "ml_pipeline",
                           log_dir: str = "logs") -> logging.Logger:
    Path(log_dir).mkdir(parents=True, exist_ok=True)
    
    logger = logging.getLogger(name)
    logger.setLevel(logging.DEBUG)
    logger.handlers.clear()
    
    formatter = logging.Formatter(
        "%(asctime)s | %(levelname)-8s | %(message)s",
        datefmt="%Y-%m-%d %H:%M:%S"
    )
    
    # Console: INFO and above
    console = logging.StreamHandler(sys.stdout)
    console.setLevel(logging.INFO)
    console.setFormatter(formatter)
    
    # File: DEBUG and above
    file_handler = logging.FileHandler(
        f"{log_dir}/pipeline.log", encoding="utf-8"
    )
    file_handler.setLevel(logging.DEBUG)
    file_handler.setFormatter(formatter)
    
    # Errors file: ERROR and above only
    error_handler = logging.FileHandler(
        f"{log_dir}/pipeline_errors.log", encoding="utf-8"
    )
    error_handler.setLevel(logging.ERROR)
    error_handler.setFormatter(formatter)
    
    logger.addHandler(console)
    logger.addHandler(file_handler)
    logger.addHandler(error_handler)
    
    return logger


# ── Pipeline Stages ───────────────────────────────────────────────────────────

class DataLoader:
    """Stage 1: Load raw data from file"""
    
    def __init__(self, logger: logging.Logger):
        self.logger = logger
    
    def load(self, filepath: str,
             max_records: int = None) -> List[Dict]:
        """Load records from JSONL file"""
        
        self.logger.info(f"Loading data from: {filepath}")
        path = Path(filepath)
        
        if not path.exists():
            raise DataLoadError(
                f"Data file not found",
                context={"filepath": filepath},
                recoverable=False
            )
        
        if path.stat().st_size == 0:
            raise DataLoadError(
                f"Data file is empty",
                context={"filepath": filepath},
                recoverable=False
            )
        
        records = []
        parse_errors = 0
        
        try:
            with open(filepath, "r", encoding="utf-8") as f:
                for line_num, line in enumerate(f, start=1):
                    if max_records and len(records) >= max_records:
                        break
                    
                    line = line.strip()
                    if not line:
                        continue
                    
                    try:
                        record = json.loads(line)
                        records.append(record)
                    except json.JSONDecodeError as e:
                        parse_errors += 1
                        self.logger.warning(
                            f"JSON parse error at line {line_num}: {e}"
                        )
                        if parse_errors > 10:
                            raise DataLoadError(
                                f"Too many parse errors (>{parse_errors})",
                                context={"filepath": filepath,
                                        "last_line": line_num},
                                recoverable=False
                            )
        
        except (PermissionError, OSError) as e:
            raise DataLoadError(
                f"Cannot read file: {e}",
                context={"filepath": filepath},
                recoverable=False
            ) from e
        
        self.logger.info(
            f"Loaded {len(records)} records "
            f"({parse_errors} parse errors)"
        )
        
        return records


class TextPreprocessor:
    """Stage 2: Preprocess raw text"""
    
    def __init__(self, logger: logging.Logger,
                 min_length: int = 3,
                 max_length: int = 512):
        self.logger = logger
        self.min_length = min_length
        self.max_length = max_length
    
    def preprocess(self, record: Dict) -> str:
        """Preprocess a single record's text"""
        
        raw_text = record.get("text")
        
        if raw_text is None:
            raise PreprocessingError(
                "Missing 'text' field",
                context={"record_id": record.get("id", "unknown")},
                recoverable=True   # Skip this record, continue
            )
        
        if not isinstance(raw_text, str):
            raise PreprocessingError(
                f"'text' field is not a string: {type(raw_text).__name__}",
                context={"record_id": record.get("id", "unknown"),
                        "type": type(raw_text).__name__},
                recoverable=True
            )
        
        processed = raw_text.strip().lower()
        processed = " ".join(processed.split())  # Normalize whitespace
        
        if len(processed) < self.min_length:
            raise PreprocessingError(
                f"Text too short: {len(processed)} < {self.min_length}",
                context={"record_id": record.get("id"), "length": len(processed)},
                recoverable=True
            )
        
        if len(processed) > self.max_length:
            self.logger.debug(
                f"Truncating text from {len(processed)} to {self.max_length}"
            )
            processed = processed[:self.max_length]
        
        return processed


class MockInferenceEngine:
    """Stage 3: Run model inference (mock for demo)"""
    
    def __init__(self, logger: logging.Logger):
        self.logger = logger
        self._call_count = 0
    
    def predict(self, text: str) -> Dict[str, Any]:
        """Run inference on preprocessed text"""
        import random
        
        self._call_count += 1
        
        # Simulate occasional inference errors
        if self._call_count % 15 == 0:
            raise InferenceError(
                "Simulated inference error",
                context={"call_count": self._call_count},
                recoverable=True
            )
        
        # Simulate inference
        time.sleep(0.001)
        
        positive_words = {"great", "amazing", "excellent", "wonderful",
                         "fantastic", "love", "best", "perfect"}
        words = set(text.lower().split())
        
        has_positive = bool(words & positive_words)
        confidence = random.uniform(0.75, 0.99)
        label = 1 if has_positive else 0
        
        return {"label": label, "confidence": confidence}


# ── Main Pipeline ─────────────────────────────────────────────────────────────

class ProductionMLPipeline:
    """
    Complete production ML pipeline with:
    - Multi-stage processing
    - Per-record error isolation
    - Structured logging
    - Comprehensive result tracking
    - Graceful degradation
    """
    
    def __init__(self, log_dir: str = "logs"):
        self.logger = create_pipeline_logger(log_dir=log_dir)
        self.data_loader = DataLoader(self.logger)
        self.preprocessor = TextPreprocessor(self.logger)
        self.inference_engine = MockInferenceEngine(self.logger)
    
    def run(self, input_file: str,
            output_file: str = None,
            max_records: int = None) -> PipelineResult:
        """
        Run the complete pipeline.
        Isolates per-record errors to allow partial success.
        """
        
        result = PipelineResult()
        start_time = time.perf_counter()
        
        self.logger.info("=" * 50)
        self.logger.info("  PIPELINE STARTED")
        self.logger.info("=" * 50)
        self.logger.info(f"Input:       {input_file}")
        self.logger.info(f"Output:      {output_file or 'stdout'}")
        self.logger.info(f"Max records: {max_records or 'unlimited'}")
        
        try:
            # Stage 1: Load data
            self.logger.info("Stage 1: Loading data...")
            raw_records = self.data_loader.load(input_file, max_records)
            result.total = len(raw_records)
            
            self.logger.info(f"Stage 1 complete: {len(raw_records)} records")
            
        except DataLoadError as e:
            result.status = PipelineStatus.FAILED
            result.duration_seconds = time.perf_counter() - start_time
            self.logger.error(f"FATAL: Data loading failed: {e}")
            self.logger.error("Pipeline cannot continue")
            return result
        
        # Stages 2 & 3: Per-record processing
        self.logger.info("Stage 2+3: Preprocessing and inference...")
        
        for i, raw in enumerate(raw_records):
            record_start = time.perf_counter()
            record = PipelineRecord(
                id=raw.get("id", i),
                raw_text=raw.get("text", "")
            )
            
            try:
                # Stage 2: Preprocess
                record.processed_text = self.preprocessor.preprocess(raw)
                
                # Stage 3: Inference
                prediction = self.inference_engine.predict(
                    record.processed_text
                )
                record.prediction = prediction["label"]
                record.confidence = prediction["confidence"]
                
                result.successful += 1
                
                self.logger.debug(
                    f"Record {record.id}: label={record.prediction}, "
                    f"conf={record.confidence:.3f}"
                )
            
            except (PreprocessingError, InferenceError) as e:
                record.error = str(e)
                
                if e.recoverable:
                    result.skipped += 1
                    self.logger.warning(
                        f"Record {record.id} skipped: {e}"
                    )
                else:
                    result.failed += 1
                    self.logger.error(
                        f"Record {record.id} failed: {e}"
                    )
                
                result.errors.append({
                    "record_id": record.id,
                    "error": str(e),
                    "recoverable": e.recoverable
                })
            
            except Exception as e:
                # Unexpected error — log but continue
                record.error = f"Unexpected: {type(e).__name__}: {e}"
                result.failed += 1
                self.logger.error(
                    f"Record {record.id} unexpected error: {e}",
                    exc_info=True
                )
            
            finally:
                record.processing_time_ms = (
                    (time.perf_counter() - record_start) * 1000
                )
                result.records.append(record)
            
            # Progress logging every 10%
            if (i + 1) % max(1, len(raw_records) // 10) == 0:
                progress = (i + 1) / len(raw_records)
                self.logger.info(
                    f"Progress: {i+1}/{len(raw_records)} ({progress:.0%}) "
                    f"| Success: {result.successful} "
                    f"| Skipped: {result.skipped} "
                    f"| Failed: {result.failed}"
                )
        
        # Determine final status
        result.duration_seconds = time.perf_counter() - start_time
        
        if result.failed == result.total:
            result.status = PipelineStatus.FAILED
        elif result.failed > 0 or result.skipped > 0:
            result.status = PipelineStatus.PARTIAL
        else:
            result.status = PipelineStatus.SUCCESS
        
        # Write output
        if output_file and result.successful > 0:
            try:
                self._write_output(result, output_file)
            except OutputError as e:
                self.logger.error(f"Output write failed: {e}")
                result.status = PipelineStatus.PARTIAL
        
        # Final report
        self.logger.info("\n" + result.summary())
        
        if result.errors:
            self.logger.warning(
                f"Error breakdown: "
                f"{sum(1 for e in result.errors if e['recoverable'])} recoverable, "
                f"{sum(1 for e in result.errors if not e['recoverable'])} non-recoverable"
            )
        
        self.logger.info("=" * 50)
        self.logger.info("  PIPELINE COMPLETE")
        self.logger.info("=" * 50)
        
        return result
    
    def _write_output(self, result: PipelineResult,
                      output_file: str) -> None:
        """Write results to output file"""
        try:
            Path(output_file).parent.mkdir(parents=True, exist_ok=True)
            
            with open(output_file, "w", encoding="utf-8") as f:
                for record in result.records:
                    if record.is_valid:
                        output = {
                            "id": record.id,
                            "text": record.processed_text,
                            "label": record.prediction,
                            "confidence": round(record.confidence, 4),
                            "processing_ms": round(record.processing_time_ms, 2)
                        }
                        f.write(json.dumps(output) + "\n")
            
            self.logger.info(
                f"Output written: {result.successful} records → {output_file}"
            )
        
        except (PermissionError, OSError) as e:
            raise OutputError(
                f"Cannot write output: {e}",
                context={"filepath": output_file},
                recoverable=False
            ) from e


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import random
    
    # Create sample data
    sample_records = []
    texts = [
        "This product is absolutely amazing!",
        "Terrible experience, never again",
        None,                                    # Missing text
        "Great value for money",
        "",                                      # Empty text
        "OK product nothing special",
        "Excellent customer service",
        42,                                      # Wrong type
        "Best purchase I ever made!",
        "Disappointed with the quality",
        "Love this so much!",
        "Would not recommend to anyone",
        "   ",                                   # Whitespace only
        "Fantastic product highly recommend",
        "Poor quality arrived broken",
    ]
    
    for i, text in enumerate(texts):
        record = {"id": i + 1}
        if text is not None:
            record["text"] = text
        sample_records.append(record)
    
    # Write sample data to file
    Path("data").mkdir(exist_ok=True)
    with open("data/sample_input.jsonl", "w") as f:
        for record in sample_records:
            f.write(json.dumps(record) + "\n")
    
    print("Sample data written to data/sample_input.jsonl")
    print("Starting pipeline...\n")
    
    # Run pipeline
    pipeline = ProductionMLPipeline(log_dir="logs")
    
    result = pipeline.run(
        input_file="data/sample_input.jsonl",
        output_file="data/predictions.jsonl",
        max_records=None
    )
    
    # Display final summary
    print("\n" + "="*50)
    print(result.summary())
    
    # Show sample predictions
    print("\nSample predictions:")
    valid_records = [r for r in result.records if r.is_valid][:5]
    for record in valid_records:
        label_str = "positive" if record.prediction == 1 else "negative"
        print(f"  [{record.id}] {label_str} ({record.confidence:.2%}): "
              f"'{record.processed_text[:40]}...'")
    
    if result.errors:
        print(f"\nErrors ({len(result.errors)}):")
        for err in result.errors[:3]:
            print(f"  Record {err['record_id']}: {err['error']}")
```

### Chapter Summary

- Python exceptions are objects in a hierarchy rooted at BaseException — always catch the most specific exception you can handle

- Use try/except/else/finally: else runs only on success, finally always runs

- raise ... from ... chains exceptions to preserve root cause while raising a more meaningful error

- Bare except: catches SystemExit and KeyboardInterrupt — never use it; use except Exception minimum

- Custom exceptions make code self-documenting and allow precise error handling by callers

- Use logging instead of print for all diagnostic output in production code — it provides levels, timestamps, and file output

- The logging module hierarchy (DEBUG < INFO < WARNING < ERROR < CRITICAL) allows filtering output by environment

- pdb.set_trace() / breakpoint() pauses execution for interactive inspection

- pytest: use descriptive test names, test edge cases and error paths, use fixtures for shared setup

- Defensive programming: validate at boundaries, fail fast with clear messages, never silently swallow exceptions

### Cheat Sheet

```py
# Exception handling
try:
    risky()
except SpecificError as e:
    handle(e)
except (TypeError, ValueError) as e:
    handle_multi(e)
except Exception as e:
    log(e); raise
else:
    run_if_no_exception()
finally:
    always_cleanup()

# Custom exceptions
class MyError(Exception):
    def __init__(self, msg, context=None):
        super().__init__(msg)
        self.context = context or {}

# Exception chaining
raise NewError("msg") from original_error

# Logging setup
import logging
logging.basicConfig(level=logging.DEBUG,
    format="%(asctime)s | %(levelname)s | %(message)s")
logger = logging.getLogger(__name__)

logger.debug("detail")
logger.info("progress")
logger.warning("unusual")
logger.error("failed")
logger.critical("fatal")
logger.exception("with traceback")  # In except block

# pdb
import pdb; pdb.set_trace()   # Python 3.6
breakpoint()                   # Python 3.7+

# pytest
def test_name():
    assert result == expected
    assert value == pytest.approx(0.5, rel=1e-3)
    with pytest.raises(ValueError, match="pattern"):
        risky_call()

@pytest.fixture
def resource():
    setup()
    yield resource_object
    teardown()

@pytest.mark.parametrize("input,expected", [(1,2),(3,4)])
def test_p(input, expected):
    assert process(input) == expected
```

### Revision Notes

- BaseException: catches everything including SystemExit; Exception: catches application errors only

- except clauses checked top to bottom — put specific exceptions before general ones

- else = success path; finally = cleanup path (both optional)

- raise preserves traceback; raise e creates new traceback from current location

- raise X from Y sets X.__cause__ = Y; raise X from None suppresses chaining

- logging.getLogger(__name__) creates a module-level logger — standard pattern

- Log levels in order: DEBUG(10) < INFO(20) < WARNING(30) < ERROR(40) < CRITICAL(50)

- exc_info=True in logger call appends full traceback to the log entry

- breakpoint() = modern pdb.set_trace() — drops into interactive debugger

- pytest: test names must start with test_; use pytest.approx for floats; @pytest.fixture for shared setup

### Further Reading

- Python Docs — Exceptions: https://docs.python.org/3/tutorial/errors.html

- Python Docs — Logging HOWTO: https://docs.python.org/3/howto/logging.html

- Python Docs — pdb: https://docs.python.org/3/library/pdb.html

- pytest Documentation: https://docs.pytest.org/

- Real Python — Python Exceptions: https://realpython.com/python-exceptions/

- Real Python — Logging: https://realpython.com/python-logging/

### Assignment

Build a Fault-Tolerant LLM API Client with full error handling:

- Create a custom exception hierarchy: LLMException → RateLimitError, TokenLimitError, AuthenticationError, NetworkError, InvalidResponseError

- Build a LLMClient class with: retry logic with exponential backoff, rate limit handling (read retry_after from error), token counting before sending (estimate with word count × 1.3), request/response logging to a structured JSONL file, circuit breaker (stop after 5 consecutive failures for 60 seconds)

- Build a BatchProcessor that: sends requests in parallel with configurable concurrency, handles per-request errors without killing the batch, writes successful results to JSONL, writes failed requests to a separate error file, produces a summary report

- Write at least 15 pytest tests covering: all custom exception types, retry behavior, circuit breaker state transitions, batch processing with mixed success/failure, token limit estimation

