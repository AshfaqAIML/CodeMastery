---
lesson_id: AIML-ENGINEER-CH01-L06
title: "Object-Oriented Programming (OOP)"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 38
order: 6
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-6-object-oriented-programming-oop"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Object-Oriented Programming (OOP)

### Learning Objectives

By the end of this chapter you will be able to:

- Design and implement classes and objects with confidence

- Understand instance, class, and static methods and attributes

- Apply the four pillars of OOP: encapsulation, inheritance, polymorphism, abstraction

- Use Python's magic methods to create professional, Pythonic classes

- Implement multiple inheritance and understand the Method Resolution Order

- Apply OOP design patterns commonly used in AI/ML frameworks

- Build reusable, extensible ML components using OOP principles

### Introduction

Every major AI/ML library you will use is built on OOP. A PyTorch nn.Module, a Scikit-learn estimator, a LangChain BaseTool, a FastAPI router — all are classes. When you call model.fit(), model.predict(), or model.forward(), you are calling methods on objects.

Understanding OOP is not just about writing classes. It is about understanding the design decisions behind the libraries you use every day, being able to extend them correctly, and building your own reusable components that other engineers can trust.

This chapter goes deep. By the end you will not just know how to write a class — you will understand why PyTorch models are designed the way they are, how Scikit-learn's fit/predict API works, and how to build your own extensible ML components.

### Classes and Objects

### The Core Concept

A class is a blueprint. An object (instance) is a concrete realization of that blueprint.

# The class is the blueprint
class NeuralLayer:
    pass

# Objects are instances created from the blueprint
layer1 = NeuralLayer()   # First instance
layer2 = NeuralLayer()   # Second instance — independent object

print(type(layer1))              # <class '__main__.NeuralLayer'>
print(isinstance(layer1, NeuralLayer))  # True
print(layer1 is layer2)          # False — different objects

### A Complete Class Example

```py
import math
from typing import List, Optional


class Neuron:
    """
    Represents a single artificial neuron.

    This class demonstrates:
    - Instance attributes (unique per object)
    - Methods (behaviors)
    - Proper docstrings
    - Type hints
    """

    def __init__(self, num_inputs: int, activation: str = "relu"):
        """
        Initialize a neuron with random weights and zero bias.

        Args:
            num_inputs: Number of input connections
            activation: Activation function name
        """
        import random
        # Instance attributes — unique to each neuron object
        self.num_inputs = num_inputs
        self.activation = activation
        self.weights = [random.gauss(0, 1) * (2/num_inputs)**0.5
                        for _ in range(num_inputs)]
        self.bias = 0.0
        self.last_output = None   # Cache for backward pass

    def forward(self, inputs: List[float]) -> float:
        """
        Compute the neuron's output for given inputs.

        Args:
            inputs: List of input values

        Returns:
            Activated output value
        """
        if len(inputs) != self.num_inputs:
            raise ValueError(
                f"Expected {self.num_inputs} inputs, got {len(inputs)}"
            )

        # Weighted sum: z = w·x + b
        weighted_sum = sum(w * x for w, x in zip(self.weights, inputs))
        weighted_sum += self.bias

        # Apply activation
        output = self._apply_activation(weighted_sum)
        self.last_output = output
        return output

    def _apply_activation(self, z: float) -> float:
        """
        Apply the activation function.
        Leading underscore signals this is an internal method.
        """
        if self.activation == "relu":
            return max(0.0, z)
        elif self.activation == "sigmoid":
            return 1.0 / (1.0 + math.exp(-z))
        elif self.activation == "tanh":
            return math.tanh(z)
        elif self.activation == "linear":
            return z
        else:
            raise ValueError(f"Unknown activation: {self.activation}")

    def update_weights(self, gradients: List[float],
                       learning_rate: float = 0.01) -> None:
        """Update weights using gradient descent"""
        if len(gradients) != self.num_inputs:
            raise ValueError("Gradient size must match number of inputs")

        self.weights = [w - learning_rate * g
                        for w, g in zip(self.weights, gradients)]

    def __repr__(self) -> str:
        return (f"Neuron(inputs={self.num_inputs}, "
                f"activation='{self.activation}', "
                f"bias={self.bias:.4f})")

    def __str__(self) -> str:
        return f"Neuron[{self.activation}]({self.num_inputs} inputs)"


# Creating and using neuron objects
neuron = Neuron(num_inputs=4, activation="relu")
print(neuron)                   # Neuron[relu](4 inputs)
print(repr(neuron))             # Full repr

output = neuron.forward([0.5, -0.3, 0.8, 0.2])
print(f"Output: {output:.4f}")

# Each neuron has independent weights
neuron2 = Neuron(num_inputs=4, activation="sigmoid")
print(neuron.weights == neuron2.weights)   # Almost certainly False
```

### Attributes: Instance, Class, and Static

### Instance Attributes

```py
class ModelMetrics:
    """Instance attributes belong to each individual object"""

    def __init__(self, model_name: str):
        # Instance attributes — defined in __init__
        self.model_name = model_name
        self.losses = []
        self.accuracies = []
        self.best_accuracy = 0.0
        self.total_epochs = 0

    def log_epoch(self, loss: float, accuracy: float) -> None:
        self.losses.append(loss)
        self.accuracies.append(accuracy)
        self.total_epochs += 1

        if accuracy > self.best_accuracy:
            self.best_accuracy = accuracy
            print(f"  ★ New best accuracy: {accuracy:.4f}")

    def summary(self) -> dict:
        if not self.losses:
            return {"status": "No epochs logged"}
        return {
            "model": self.model_name,
            "epochs": self.total_epochs,
            "final_loss": self.losses[-1],
            "best_accuracy": self.best_accuracy,
            "avg_loss": sum(self.losses) / len(self.losses)
        }


# Each instance tracks its own metrics independently
bert_metrics = ModelMetrics("BERT-base")
gpt_metrics = ModelMetrics("GPT-2")

bert_metrics.log_epoch(0.8, 0.82)
bert_metrics.log_epoch(0.6, 0.89)
gpt_metrics.log_epoch(0.9, 0.79)

print(bert_metrics.summary())
print(gpt_metrics.summary())
```

### Class Attributes

```py
class MLModel:
    """
    Class attributes are shared across ALL instances.
    Use for data that belongs to the class itself, not individual objects.
    """

    # Class attributes
    model_count = 0                        # Track total models created
    supported_tasks = ["classification",   # Shared constant
                       "regression",
                       "clustering"]
    REGISTRY = {}                          # Shared model registry

    def __init__(self, name: str, task: str):
        if task not in MLModel.supported_tasks:
            raise ValueError(f"Task must be one of {MLModel.supported_tasks}")

        self.name = name
        self.task = task
        self.is_trained = False

        # Modify class attribute through the class name
        MLModel.model_count += 1
        MLModel.REGISTRY[name] = self

    def train(self) -> None:
        self.is_trained = True
        print(f"Model '{self.name}' trained for {self.task}")

    @classmethod
    def get_model_count(cls) -> int:
        """Class method — receives the class as first argument"""
        return cls.model_count

    @classmethod
    def from_config(cls, config: dict) -> "MLModel":
        """
        Alternative constructor — common factory pattern.
        cls allows subclasses to use this method correctly.
        """
        return cls(
            name=config["name"],
            task=config.get("task", "classification")
        )

    @staticmethod
    def validate_accuracy(accuracy: float) -> bool:
        """
        Static method — no access to class or instance.
        Use for utility functions logically related to the class.
        """
        return 0.0 <= accuracy <= 1.0

    def __repr__(self) -> str:
        status = "trained" if self.is_trained else "untrained"
        return f"MLModel(name='{self.name}', task='{self.task}', {status})"


# Usage
model1 = MLModel("random_forest", "classification")
model2 = MLModel("linear_regression", "regression")
model3 = MLModel.from_config({"name": "kmeans", "task": "clustering"})

print(f"Models created: {MLModel.get_model_count()}")   # 3
print(f"Registry: {list(MLModel.REGISTRY.keys())}")

# Class attributes accessible from instances
print(model1.supported_tasks)   # Same as MLModel.supported_tasks

# Static method — called on class or instance
print(MLModel.validate_accuracy(0.95))    # True
print(model1.validate_accuracy(1.5))      # False
```

### Attribute Access Patterns

```py
class Config:
    """Demonstrates attribute access control patterns"""

    DEFAULT_LR = 0.001    # Class-level constant (convention: UPPER_CASE)

    def __init__(self, **kwargs):
        self._config = {}      # Private by convention (single underscore)
        self.__secret = "key"  # Name-mangled (double underscore)
        self.update(**kwargs)

    def update(self, **kwargs):
        valid_keys = {"lr", "epochs", "batch_size", "dropout"}
        for key, value in kwargs.items():
            if key not in valid_keys:
                raise KeyError(f"Unknown config key: {key}")
            self._config[key] = value

    def get(self, key: str, default=None):
        return self._config.get(key, default)

    # __secret is name-mangled to _Config__secret
    def reveal(self):
        return self.__secret


cfg = Config(lr=0.01, epochs=100)
# cfg.__secret         # AttributeError — name-mangled
# cfg._Config__secret  # Works but violates convention
print(cfg.get("lr"))   # 0.01
```

### The Four Pillars of OOP

### Pillar 1: Encapsulation

Encapsulation bundles data and methods together and controls access to internal state.

```py
class EarlyStopper:
    """
    Encapsulation example: internal state is hidden,
    only a clean public interface is exposed.
    """

    def __init__(self, patience: int = 5, min_delta: float = 1e-4):
        self._patience = patience
        self._min_delta = min_delta
        self._counter = 0
        self._best_loss = float('inf')
        self._stopped_epoch = None

    # Public interface
    def step(self, val_loss: float) -> bool:
        """
        Check if training should stop.

        Returns:
            True if training should stop, False otherwise
        """
        if val_loss < self._best_loss - self._min_delta:
            self._best_loss = val_loss
            self._counter = 0
            return False
        else:
            self._counter += 1
            if self._counter >= self._patience:
                return True
            return False

    def reset(self) -> None:
        """Reset the stopper for a new training run"""
        self._counter = 0
        self._best_loss = float('inf')
        self._stopped_epoch = None

    @property
    def best_loss(self) -> float:
        """Read-only property exposing internal state"""
        return self._best_loss

    @property
    def patience_remaining(self) -> int:
        """How many more bad epochs before stopping"""
        return self._patience - self._counter

    def __repr__(self) -> str:
        return (f"EarlyStopper(patience={self._patience}, "
                f"counter={self._counter}/{self._patience}, "
                f"best_loss={self._best_loss:.4f})")


stopper = EarlyStopper(patience=3, min_delta=0.001)
losses = [0.9, 0.8, 0.75, 0.76, 0.77, 0.78]

for epoch, loss in enumerate(losses, 1):
    should_stop = stopper.step(loss)
    print(f"Epoch {epoch}: loss={loss:.2f} | "
          f"patience left={stopper.patience_remaining} | "
          f"{'STOP' if should_stop else 'continue'}")
    if should_stop:
        break
```

### Properties: Pythonic Encapsulation

```py
class LearningRateScheduler:
    """Demonstrates Python properties for controlled attribute access"""

    def __init__(self, initial_lr: float):
        self._lr = initial_lr      # Private backing attribute
        self._history = [initial_lr]

    @property
    def lr(self) -> float:
        """Getter — access with scheduler.lr"""
        return self._lr

    @lr.setter
    def lr(self, value: float) -> None:
        """Setter — validate before setting"""
        if not isinstance(value, (int, float)):
            raise TypeError(f"Learning rate must be numeric, got {type(value)}")
        if value <= 0:
            raise ValueError(f"Learning rate must be positive, got {value}")
        if value > 1.0:
            raise ValueError(f"Learning rate > 1.0 is unusual: {value}")

        print(f"  LR: {self._lr:.6f} → {value:.6f} "
              f"({'↓' if value < self._lr else '↑'} "
              f"{abs(1 - value/self._lr):.1%})")
        self._lr = value
        self._history.append(value)

    @lr.deleter
    def lr(self) -> None:
        """Deleter — called with del scheduler.lr"""
        raise AttributeError("Cannot delete learning rate")

    @property
    def history(self) -> list:
        """Read-only property"""
        return self._history.copy()   # Return copy to prevent mutation

    def step_decay(self, factor: float = 0.1,
                   drop: float = 0.5) -> None:
        """Decay learning rate by drop every factor-fraction of run"""
        self.lr = self._lr * drop


scheduler = LearningRateScheduler(initial_lr=0.001)
print(f"Initial LR: {scheduler.lr}")

scheduler.step_decay()     # Uses setter with validation
scheduler.lr = 0.0001      # Direct setter use
print(f"History: {scheduler.history}")

try:
    scheduler.lr = -0.001  # Raises ValueError
except ValueError as e:
    print(f"Caught: {e}")
```

### Pillar 2: Inheritance

```py
from abc import ABC, abstractmethod
from typing import Any, Dict, Optional
import random


class BaseModel(ABC):
    """
    Abstract base class for all ML models.
    Defines the interface that all models must implement.
    This is how Scikit-learn's estimator API works.
    """

    def __init__(self, random_state: Optional[int] = None):
        self.random_state = random_state
        self.is_fitted = False
        self._params = {}

    @abstractmethod
    def fit(self, X: list, y: list) -> "BaseModel":
        """
        Train the model.
        Abstract: every subclass MUST implement this.
        Returns self to allow method chaining.
        """
        pass

    @abstractmethod
    def predict(self, X: list) -> list:
        """
        Make predictions.
        Abstract: every subclass MUST implement this.
        """
        pass

    def fit_predict(self, X: list, y: list) -> list:
        """
        Concrete method: fit then predict on the same data.
        Subclasses inherit this automatically.
        """
        return self.fit(X, y).predict(X)

    def _check_is_fitted(self) -> None:
        """Raise error if model has not been trained"""
        if not self.is_fitted:
            raise RuntimeError(
                f"{self.__class__.__name__} is not fitted. "
                f"Call fit() before predict()."
            )

    def get_params(self) -> Dict:
        """Return model parameters"""
        return self._params.copy()

    def set_params(self, **params) -> "BaseModel":
        """Set model parameters and return self (for chaining)"""
        self._params.update(params)
        return self

    def __repr__(self) -> str:
        params = ", ".join(f"{k}={v}" for k, v in self._params.items())
        status = "fitted" if self.is_fitted else "not fitted"
        return f"{self.__class__.__name__}({params}) [{status}]"


class KNearestNeighbors(BaseModel):
    """
    K-Nearest Neighbors implementation.
    Inherits from BaseModel and implements the required interface.
    """

    def __init__(self, k: int = 3, distance: str = "euclidean",
                 random_state: Optional[int] = None):
        super().__init__(random_state=random_state)  # Call parent __init__
        self.k = k
        self.distance = distance
        self._params = {"k": k, "distance": distance}
        self._X_train = None
        self._y_train = None

    def fit(self, X: list, y: list) -> "KNearestNeighbors":
        """Store training data (KNN is lazy — no actual training)"""
        if len(X) != len(y):
            raise ValueError("X and y must have the same length")
        if len(X) < self.k:
            raise ValueError(f"Need at least {self.k} samples, got {len(X)}")

        self._X_train = X
        self._y_train = y
        self.is_fitted = True
        print(f"KNN fitted with {len(X)} samples, k={self.k}")
        return self   # Enable method chaining

    def predict(self, X: list) -> list:
        """Predict class for each sample in X"""
        self._check_is_fitted()

        predictions = []
        for x in X:
            distances = [self._compute_distance(x, x_train)
                         for x_train in self._X_train]

            k_nearest_indices = sorted(range(len(distances)),
                                       key=lambda i: distances[i])[:self.k]
            k_nearest_labels = [self._y_train[i] for i in k_nearest_indices]

            # Majority vote
            label_counts = {}
            for label in k_nearest_labels:
                label_counts[label] = label_counts.get(label, 0) + 1
            prediction = max(label_counts, key=label_counts.get)
            predictions.append(prediction)

        return predictions

    def _compute_distance(self, a: list, b: list) -> float:
        """Compute distance between two points"""
        if self.distance == "euclidean":
            return sum((ai - bi)**2 for ai, bi in zip(a, b)) ** 0.5
        elif self.distance == "manhattan":
            return sum(abs(ai - bi) for ai, bi in zip(a, b))
        else:
            raise ValueError(f"Unknown distance: {self.distance}")

    def predict_proba(self, X: list) -> list:
        """Return class probabilities (KNN-specific method)"""
        self._check_is_fitted()
        all_classes = sorted(set(self._y_train))
        probabilities = []

        for x in X:
            distances = [self._compute_distance(x, x_train)
                         for x_train in self._X_train]
            k_nearest_indices = sorted(range(len(distances)),
                                       key=lambda i: distances[i])[:self.k]
            k_nearest_labels = [self._y_train[i] for i in k_nearest_indices]

            label_counts = {c: 0 for c in all_classes}
            for label in k_nearest_labels:
                label_counts[label] += 1

            proba = {c: count/self.k for c, count in label_counts.items()}
            probabilities.append(proba)

        return probabilities


class NaiveBayesClassifier(BaseModel):
    """
    Gaussian Naive Bayes.
    Another subclass of BaseModel.
    """

    def __init__(self, var_smoothing: float = 1e-9,
                 random_state: Optional[int] = None):
        super().__init__(random_state=random_state)
        self.var_smoothing = var_smoothing
        self._params = {"var_smoothing": var_smoothing}
        self._class_priors = {}
        self._means = {}
        self._variances = {}

    def fit(self, X: list, y: list) -> "NaiveBayesClassifier":
        classes = list(set(y))
        n_samples = len(X)

        for cls in classes:
            cls_samples = [X[i] for i in range(n_samples) if y[i] == cls]
            self._class_priors[cls] = len(cls_samples) / n_samples

            n_features = len(X[0])
            self._means[cls] = []
            self._variances[cls] = []

            for feat_idx in range(n_features):
                feat_values = [s[feat_idx] for s in cls_samples]
                mean = sum(feat_values) / len(feat_values)
                var = sum((v - mean)**2 for v in feat_values) / len(feat_values)
                var += self.var_smoothing
                self._means[cls].append(mean)
                self._variances[cls].append(var)

        self.is_fitted = True
        print(f"Naive Bayes fitted: {len(classes)} classes, "
              f"{len(X[0])} features")
        return self

    def predict(self, X: list) -> list:
        self._check_is_fitted()
        return [self._predict_single(x) for x in X]

    def _predict_single(self, x: list) -> Any:
        """Predict class for a single sample"""
        import math
        log_posteriors = {}

        for cls in self._class_priors:
            log_posterior = math.log(self._class_priors[cls])

            for feat_idx, feat_val in enumerate(x):
                mean = self._means[cls][feat_idx]
                var = self._variances[cls][feat_idx]
                log_likelihood = (
                    -0.5 * math.log(2 * math.pi * var)
                    - (feat_val - mean)**2 / (2 * var)
                )
                log_posterior += log_likelihood

            log_posteriors[cls] = log_posterior

        return max(log_posteriors, key=log_posteriors.get)


# Demonstrate polymorphism — same interface, different behavior
X_train = [[1.0, 2.0], [1.5, 1.8], [3.0, 3.5],
           [3.2, 3.1], [2.0, 2.5], [0.5, 0.8]]
y_train = [0, 0, 1, 1, 0, 0]
X_test = [[1.2, 1.9], [3.1, 3.3]]

models = [
    KNearestNeighbors(k=3),
    NaiveBayesClassifier(var_smoothing=1e-9)
]

for model in models:
    # Same fit() and predict() interface for all models
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    print(f"{model.__class__.__name__}: {predictions}")
```

### Pillar 3: Polymorphism

```py
# Polymorphism: the same interface works with different types

class DataLoader:
    """Works with any model that implements BaseModel interface"""

    def __init__(self, model: BaseModel):
        self.model = model

    def run_experiment(self, X_train, y_train, X_test):
        """
        This method does not care which specific model it receives.
        It only cares that the model has fit() and predict() methods.
        This is polymorphism.
        """
        print(f"\nRunning experiment with {self.model.__class__.__name__}")
        self.model.fit(X_train, y_train)
        predictions = self.model.predict(X_test)
        return predictions


# The same DataLoader works with any model
for ModelClass in [KNearestNeighbors, NaiveBayesClassifier]:
    model = ModelClass()
    runner = DataLoader(model)
    results = runner.run_experiment(X_train, y_train, X_test)
    print(f"Predictions: {results}")
```

### Pillar 4: Abstraction

```py
# Abstraction hides complexity behind a simple interface

class TransformerPipeline:
    """
    High-level abstraction over a complex multi-step process.
    Users do not need to know about tokenization, batching,
    padding, attention masks — they just call process().
    """

    def __init__(self, model_name: str, max_length: int = 512):
        self.model_name = model_name
        self.max_length = max_length
        self._vocabulary = {}
        self._is_ready = False
        self._setup()

    def _setup(self) -> None:
        """Internal setup — hidden from users"""
        print(f"Loading tokenizer for {self.model_name}...")
        print(f"Loading model weights...")
        print(f"Moving to device...")
        self._is_ready = True

    def _tokenize(self, text: str) -> list:
        """Internal tokenization — hidden from users"""
        return text.lower().split()[:self.max_length]

    def _create_attention_mask(self, tokens: list) -> list:
        """Internal attention mask creation"""
        return [1] * len(tokens)

    def _batch_encode(self, texts: list) -> dict:
        """Internal batching logic"""
        tokenized = [self._tokenize(t) for t in texts]
        masks = [self._create_attention_mask(t) for t in tokenized]
        return {"input_ids": tokenized, "attention_mask": masks}

    # Public interface — simple and clean
    def process(self, texts: list) -> list:
        """
        Process texts through the pipeline.
        All complexity is hidden inside.
        """
        if not self._is_ready:
            raise RuntimeError("Pipeline not ready")
        encoded = self._batch_encode(texts)
        # Simulate model inference
        results = [{"label": "positive", "score": 0.92}
                   for _ in texts]
        return results


# Simple, clean interface despite complex internals
pipeline = TransformerPipeline("bert-base-uncased")
results = pipeline.process([
    "This product is amazing!",
    "Terrible experience"
])
for text, result in zip(["Amazing!", "Terrible"], results):
    print(f"'{text}' → {result}")
```

### Multiple Inheritance and MRO

```py
class Serializable:
    """Mixin: adds save/load capability to any class"""

    def to_dict(self) -> dict:
        """Convert object to dictionary"""
        return {k: v for k, v in self.__dict__.items()
                if not k.startswith('_')}

    def save(self, filepath: str) -> None:
        import json
        with open(filepath, 'w') as f:
            json.dump(self.to_dict(), f, indent=2)
        print(f"Saved to {filepath}")

    @classmethod
    def load(cls, filepath: str) -> "Serializable":
        import json
        with open(filepath, 'r') as f:
            data = json.load(f)
        obj = cls.__new__(cls)
        obj.__dict__.update(data)
        return obj


class Evaluatable:
    """Mixin: adds evaluation capability"""

    def evaluate(self, X: list, y_true: list) -> dict:
        """Compute evaluation metrics"""
        self._check_is_fitted()
        y_pred = self.predict(X)
        correct = sum(p == t for p, t in zip(y_pred, y_true))
        accuracy = correct / len(y_true)

        return {
            "accuracy": accuracy,
            "correct": correct,
            "total": len(y_true),
            "errors": len(y_true) - correct
        }


class Loggable:
    """Mixin: adds logging capability"""

    def __init__(self, *args, verbose: bool = True, **kwargs):
        super().__init__(*args, **kwargs)
        self.verbose = verbose
        self._logs = []

    def log(self, message: str) -> None:
        import datetime
        entry = f"[{datetime.datetime.now().strftime('%H:%M:%S')}] {message}"
        self._logs.append(entry)
        if self.verbose:
            print(entry)

    def get_logs(self) -> list:
        return self._logs.copy()


class ProductionKNN(Loggable, Evaluatable, Serializable, KNearestNeighbors):
    """
    Production-ready KNN with logging, evaluation, and serialization.
    Multiple inheritance combines capabilities cleanly.
    """

    def __init__(self, k: int = 3, verbose: bool = True):
        super().__init__(k=k, verbose=verbose)

    def fit(self, X: list, y: list) -> "ProductionKNN":
        self.log(f"Starting training with {len(X)} samples, k={self.k}")
        result = super().fit(X, y)
        self.log(f"Training complete. Model fitted.")
        return result

    def predict(self, X: list) -> list:
        self.log(f"Running inference on {len(X)} samples")
        predictions = super().predict(X)
        self.log(f"Inference complete.")
        return predictions


# Python's MRO determines method lookup order
print(ProductionKNN.__mro__)
# (ProductionKNN, Loggable, Evaluatable, Serializable,
#  KNearestNeighbors, NaiveBayesClassifier is NOT here,
#  BaseModel, ABC, object)

prod_model = ProductionKNN(k=3, verbose=True)
prod_model.fit(X_train, y_train)
predictions = prod_model.predict(X_test)
metrics = prod_model.evaluate(X_train, y_train)
print(f"\nMetrics: {metrics}")
print(f"\nLogs: {prod_model.get_logs()}")
```

### Understanding MRO

# Method Resolution Order — C3 linearization algorithm
class A:
    def hello(self): print("A")

class B(A):
    def hello(self): print("B")

class C(A):
    def hello(self): print("C")

class D(B, C):
    pass

d = D()
d.hello()              # B — follows MRO
print(D.__mro__)       # D → B → C → A → object

# super() follows MRO — it calls the NEXT class in MRO, not the parent
class Base:
    def __init__(self):
        print("Base.__init__")

class Left(Base):
    def __init__(self):
        print("Left.__init__")
        super().__init__()

class Right(Base):
    def __init__(self):
        print("Right.__init__")
        super().__init__()

class Child(Left, Right):
    def __init__(self):
        print("Child.__init__")
        super().__init__()

child = Child()
# Output: Child → Left → Right → Base
# super() in Left calls Right, not Base!

### Magic Methods (Dunder Methods)

```py
import math
from typing import Iterator


class Vector:
    """
    A mathematical vector class.
    Demonstrates the most important magic methods.
    These same patterns are used in PyTorch Tensors,
    NumPy arrays, and Pandas DataFrames.
    """

    def __init__(self, *components: float):
        self.components = list(components)
        self.dim = len(components)

    # ── String representation ─────────────────────────────────────
    def __repr__(self) -> str:
        """Unambiguous string — used in debugging, repr()"""
        comp_str = ", ".join(f"{c:.3f}" for c in self.components)
        return f"Vector({comp_str})"

    def __str__(self) -> str:
        """Human-readable — used in print()"""
        return f"({', '.join(str(c) for c in self.components)})"

    # ── Arithmetic operators ──────────────────────────────────────
    def __add__(self, other: "Vector") -> "Vector":
        """self + other"""
        self._check_dims(other)
        return Vector(*(a + b for a, b in
                        zip(self.components, other.components)))

    def __sub__(self, other: "Vector") -> "Vector":
        """self - other"""
        self._check_dims(other)
        return Vector(*(a - b for a, b in
                        zip(self.components, other.components)))

    def __mul__(self, scalar: float) -> "Vector":
        """self * scalar (scalar multiplication)"""
        return Vector(*(c * scalar for c in self.components))

    def __rmul__(self, scalar: float) -> "Vector":
        """scalar * self (right multiplication)"""
        return self.__mul__(scalar)

    def __truediv__(self, scalar: float) -> "Vector":
        """self / scalar"""
        if scalar == 0:
            raise ZeroDivisionError("Cannot divide vector by zero")
        return Vector(*(c / scalar for c in self.components))

    def __matmul__(self, other: "Vector") -> float:
        """self @ other (dot product — @ operator)"""
        self._check_dims(other)
        return sum(a * b for a, b in
                   zip(self.components, other.components))

    def __neg__(self) -> "Vector":
        """-self"""
        return Vector(*(-c for c in self.components))

    def __abs__(self) -> float:
        """abs(self) — Euclidean magnitude"""
        return math.sqrt(sum(c**2 for c in self.components))

    # ── Comparison operators ──────────────────────────────────────
    def __eq__(self, other: object) -> bool:
        """self == other"""
        if not isinstance(other, Vector):
            return NotImplemented
        return self.components == other.components

    def __lt__(self, other: "Vector") -> bool:
        """self < other (by magnitude)"""
        return abs(self) < abs(other)

    def __len__(self) -> int:
        """len(self) — number of dimensions"""
        return self.dim

    # ── Container behavior ────────────────────────────────────────
    def __getitem__(self, index: int) -> float:
        """self[index]"""
        return self.components[index]

    def __setitem__(self, index: int, value: float) -> None:
        """self[index] = value"""
        self.components[index] = value

    def __iter__(self) -> Iterator[float]:
        """for c in self"""
        return iter(self.components)

    def __contains__(self, value: float) -> bool:
        """value in self"""
        return value in self.components

    # ── Boolean evaluation ────────────────────────────────────────
    def __bool__(self) -> bool:
        """bool(self) — False if zero vector"""
        return abs(self) > 0

    # ── Hashing (for use in sets/dicts) ──────────────────────────
    def __hash__(self) -> int:
        """hash(self) — makes Vector hashable"""
        return hash(tuple(self.components))

    # ── Internal helpers ──────────────────────────────────────────
    def _check_dims(self, other: "Vector") -> None:
        if self.dim != other.dim:
            raise ValueError(
                f"Dimension mismatch: {self.dim} vs {other.dim}"
            )

    # ── Vector operations ─────────────────────────────────────────
    def normalize(self) -> "Vector":
        """Return unit vector"""
        magnitude = abs(self)
        if magnitude == 0:
            raise ValueError("Cannot normalize zero vector")
        return self / magnitude

    def dot(self, other: "Vector") -> float:
        """Dot product (same as @ operator)"""
        return self @ other

    def cosine_similarity(self, other: "Vector") -> float:
        """Cosine similarity — fundamental in NLP/embeddings"""
        return self.dot(other) / (abs(self) * abs(other))


# Usage
v1 = Vector(1.0, 2.0, 3.0)
v2 = Vector(4.0, 5.0, 6.0)

print(f"v1 = {v1}")
print(f"v2 = {v2}")
print(f"v1 + v2 = {v1 + v2}")
print(f"v1 - v2 = {v1 - v2}")
print(f"v1 * 2 = {v1 * 2}")
print(f"3 * v1 = {3 * v1}")
print(f"|v1| = {abs(v1):.4f}")
print(f"v1 @ v2 = {v1 @ v2}")   # Dot product
print(f"cosine sim = {v1.cosine_similarity(v2):.4f}")
print(f"v1[0] = {v1[0]}")
print(f"len(v1) = {len(v1)}")
print(f"v1 == v1 = {v1 == v1}")
print(f"bool(v1) = {bool(v1)}")
print(f"bool(Vector(0,0,0)) = {bool(Vector(0,0,0))}")

# Set of vectors (works because we defined __hash__)
vector_set = {v1, v2, Vector(1.0, 2.0, 3.0)}
print(f"Set size: {len(vector_set)}")   # 2 — v1 and Vector(1,2,3) are equal
```

### Context Manager Protocol

```py
class ModelExperiment:
    """
    Context manager for ML experiments.
    Ensures cleanup happens even if an exception occurs.

    Usage:
        with ModelExperiment("bert_v1") as exp:
            exp.log("Starting training")
            model.fit(X, y)
            exp.log_metrics({"accuracy": 0.92})
    """

    def __init__(self, name: str, save_results: bool = True):
        self.name = name
        self.save_results = save_results
        self.metrics = {}
        self.logs = []
        self._start_time = None

    def __enter__(self) -> "ModelExperiment":
        """Called when entering the with block"""
        import time
        self._start_time = time.perf_counter()
        print(f"[Experiment '{self.name}'] Started")
        return self   # The 'as exp' variable receives this

    def __exit__(self, exc_type, exc_val, exc_tb) -> bool:
        """
        Called when exiting the with block.

        Args:
            exc_type: Exception type (None if no exception)
            exc_val: Exception value
            exc_tb: Traceback

        Returns:
            True to suppress the exception, False to propagate it
        """
        import time
        elapsed = time.perf_counter() - self._start_time

        if exc_type is not None:
            print(f"[Experiment '{self.name}'] FAILED after {elapsed:.2f}s")
            print(f"  Error: {exc_type.__name__}: {exc_val}")
        else:
            print(f"[Experiment '{self.name}'] Completed in {elapsed:.2f}s")
            if self.save_results:
                self._save()

        return False   # Do not suppress exceptions

    def log(self, message: str) -> None:
        self.logs.append(message)
        print(f"  → {message}")

    def log_metrics(self, metrics: dict) -> None:
        self.metrics.update(metrics)
        for k, v in metrics.items():
            print(f"  📊 {k}: {v}")

    def _save(self) -> None:
        import json
        result = {
            "name": self.name,
            "metrics": self.metrics,
            "logs": self.logs
        }
        print(f"  ✓ Results saved: {json.dumps(result, indent=2)}")


# Usage
with ModelExperiment("bert_finetune_v3", save_results=True) as exp:
    exp.log("Loading dataset")
    exp.log("Training for 3 epochs")
    exp.log_metrics({"accuracy": 0.921, "f1": 0.918, "loss": 0.234})
    exp.log("Training complete")
```

### OOP Design Patterns for AI/ML

### The Factory Pattern

```py
class ModelFactory:
    """
    Creates model objects based on configuration.
    Decouples model creation from model usage.
    """

    _registry = {}

    @classmethod
    def register(cls, name: str):
        """Decorator to register a model class"""
        def decorator(model_cls):
            cls._registry[name] = model_cls
            return model_cls
        return decorator

    @classmethod
    def create(cls, name: str, **kwargs) -> BaseModel:
        if name not in cls._registry:
            available = list(cls._registry.keys())
            raise ValueError(f"Unknown model: '{name}'. "
                           f"Available: {available}")
        return cls._registry[name](**kwargs)

    @classmethod
    def list_models(cls) -> list:
        return list(cls._registry.keys())


@ModelFactory.register("knn")
class RegisteredKNN(KNearestNeighbors):
    pass

@ModelFactory.register("naive_bayes")
class RegisteredNaiveBayes(NaiveBayesClassifier):
    pass


# Clean model creation from config
config = {"model": "knn", "k": 5}
model = ModelFactory.create(config["model"], k=config.get("k", 3))
print(f"Created: {model}")
print(f"Available models: {ModelFactory.list_models()}")
```

### The Strategy Pattern

```py
class MetricStrategy(ABC):
    """Strategy: different metric implementations"""

    @abstractmethod
    def compute(self, y_true: list, y_pred: list) -> float:
        pass

    @abstractmethod
    def name(self) -> str:
        pass


class AccuracyMetric(MetricStrategy):
    def compute(self, y_true: list, y_pred: list) -> float:
        return sum(t == p for t, p in zip(y_true, y_pred)) / len(y_true)

    def name(self) -> str:
        return "accuracy"


class F1Metric(MetricStrategy):
    def compute(self, y_true: list, y_pred: list) -> float:
        tp = sum(t == 1 and p == 1 for t, p in zip(y_true, y_pred))
        fp = sum(t == 0 and p == 1 for t, p in zip(y_true, y_pred))
        fn = sum(t == 1 and p == 0 for t, p in zip(y_true, y_pred))
        precision = tp / (tp + fp) if (tp + fp) > 0 else 0
        recall = tp / (tp + fn) if (tp + fn) > 0 else 0
        return (2 * precision * recall / (precision + recall)
                if (precision + recall) > 0 else 0)

    def name(self) -> str:
        return "f1_score"


class ModelEvaluator:
    """Uses strategy pattern — metric can be swapped at runtime"""

    def __init__(self, metric: MetricStrategy):
        self._metric = metric

    @property
    def metric(self) -> MetricStrategy:
        return self._metric

    @metric.setter
    def metric(self, metric: MetricStrategy) -> None:
        self._metric = metric

    def evaluate(self, y_true: list, y_pred: list) -> dict:
        score = self._metric.compute(y_true, y_pred)
        return {self._metric.name(): score}


y_true = [1, 0, 1, 1, 0, 1, 0, 0]
y_pred = [1, 0, 1, 0, 0, 1, 1, 0]

evaluator = ModelEvaluator(metric=AccuracyMetric())
print(evaluator.evaluate(y_true, y_pred))

evaluator.metric = F1Metric()   # Swap strategy at runtime
print(evaluator.evaluate(y_true, y_pred))
```

### Common Mistakes

### Forgetting super().init()

```py
class Parent:
    def __init__(self, value):
        self.value = value

class ChildWrong(Parent):
    def __init__(self, value, extra):
        self.extra = extra
        # FORGOT super().__init__(value) — self.value never set!

class ChildCorrect(Parent):
    def __init__(self, value, extra):
        super().__init__(value)   # Always call parent init first
        self.extra = extra
```

### Class Attribute vs Instance Attribute

```py
class Model:
    history = []   # SHARED across all instances!

    def log_loss(self, loss):
        self.history.append(loss)   # Modifies the CLASS attribute

m1 = Model()
m2 = Model()
m1.log_loss(0.5)
print(m2.history)   # [0.5] — m2 is affected!

# Fix: initialize in __init__
class ModelFixed:
    def __init__(self):
        self.history = []   # Instance attribute — independent per object

    def log_loss(self, loss):
        self.history.append(loss)
```

### Using type() Instead of isinstance() for Type Checking

# WRONG — does not work with subclasses
def process(model):
    if type(model) == BaseModel:   # Only exact BaseModel instances
        pass

# CORRECT — works with all subclasses
def process(model):
    if isinstance(model, BaseModel):   # BaseModel or any subclass
        pass

### Interview Questions

### Beginner Level

What is the difference between a class and an object?

A class is a blueprint or template that defines attributes and methods. An object is a specific instance created from that blueprint. A class exists once in memory; you can create many independent objects from it. For example, Dog is a class; my_dog = Dog("Rex") creates an object.

What is self in Python class methods?

self is a reference to the current instance. When you call obj.method(), Python automatically passes the object as the first argument. By convention it is named self. It allows methods to access and modify the instance's own attributes and call other methods on the same instance.

What is the difference between __str__ and __repr__?

__repr__ should return an unambiguous string that ideally could be used to recreate the object — it is used in debugging and the REPL. __str__ returns a human-readable string — used by print() and str(). If only __repr__ is defined, it is used as fallback for __str__. Best practice: always define __repr__; define __str__ when you want a different human-friendly format.

### Intermediate Level

Explain the difference between instance methods, class methods, and static methods.

Instance methods take self as the first argument and can access both instance and class attributes. Class methods take cls as the first argument (decorated with @classmethod) and can only access class-level data — commonly used for alternative constructors. Static methods take no implicit first argument (decorated with @staticmethod) and have no access to the class or instance — they are utility functions logically grouped with the class.

What is the difference between _name, __name, and __name__?

Single underscore _name is a convention signaling "private — do not use outside this class" but Python does not enforce it. Double underscore __name triggers name mangling — Python renames it to _ClassName__name, making it harder to accidentally access from outside or override in subclasses. Double underscore on both sides __name__ are magic/dunder methods that Python calls automatically in specific situations — do not invent your own.

What is the Method Resolution Order (MRO) and how does Python compute it?

MRO is the order in which Python searches for methods in an inheritance hierarchy. Python uses the C3 linearization algorithm: it creates a linear ordering of classes that preserves the order of each class's base classes and ensures a class always appears before its parents. You can inspect it with ClassName.__mro__. super() follows the MRO — it calls the next class in the MRO, not necessarily the direct parent.

### Advanced Level

How does Python's descriptor protocol work, and how do properties use it?

A descriptor is an object that defines __get__, __set__, or __delete__. When you access an attribute on an instance, Python first checks if the attribute's class (or any class in the MRO) has a descriptor for it, and if so, calls the descriptor's __get__. Properties are implemented as descriptors — @property creates an object with __get__ calling the getter function, __set__ calling the setter, and __delete__ calling the deleter. This is how Python achieves controlled attribute access without getters/setters as separate methods.

### Practical Exercises

Exercise 1: Implement a Matrix class with: __init__, __repr__, __str__, __add__, __mul__ (scalar and matrix multiplication), __getitem__, transpose() method. Include dimension validation.

Exercise 2: Build a Pipeline class inspired by Scikit-learn that takes a list of (name, transformer) tuples. It should implement fit(X, y), transform(X), and fit_transform(X, y) where each step's output becomes the next step's input.

Exercise 3: Create a ModelCheckpoint context manager that: saves the model's state before entering, restores it on any exception, and saves the final state if no exception occurred. Implement __enter__ and __exit__.

Exercise 4: Implement a DatasetRegistry using the registry pattern where datasets can be registered with a decorator @DatasetRegistry.register("name") and retrieved with DatasetRegistry.load("name").

Exercise 5: Build a Metric class hierarchy with a base class BaseMetric(ABC) and concrete implementations for Accuracy, Precision, Recall, F1Score, and RMSE. Add a MetricCollection class that computes all given metrics in one call.

### Mini Project: Scikit-learn Style ML Framework

```py
# ml_framework.py
# A mini ML framework following Scikit-learn's design patterns
# Demonstrates: abstract base classes, inheritance, properties,
# magic methods, factory pattern, context managers

from abc import ABC, abstractmethod
from typing import List, Optional, Dict, Any, Tuple
import math
import random
import time


# ── Base Estimator ────────────────────────────────────────────────────────────

class BaseEstimator(ABC):
    """Base class for all estimators in the framework"""

    def __init__(self):
        self.is_fitted_ = False
        self._fit_time = None

    @abstractmethod
    def fit(self, X: List, y: List) -> "BaseEstimator":
        pass

    @abstractmethod
    def predict(self, X: List) -> List:
        pass

    def _validate_input(self, X: List, y: List = None) -> None:
        if not X:
            raise ValueError("X cannot be empty")
        if y is not None and len(X) != len(y):
            raise ValueError(f"X and y length mismatch: {len(X)} vs {len(y)}")

    def _check_fitted(self) -> None:
        if not self.is_fitted_:
            raise RuntimeError(
                f"This {type(self).__name__} instance is not fitted yet. "
                f"Call 'fit' before 'predict'."
            )

    def fit_predict(self, X: List, y: List) -> List:
        return self.fit(X, y).predict(X)

    def score(self, X: List, y: List) -> float:
        predictions = self.predict(X)
        correct = sum(p == t for p, t in zip(predictions, y))
        return correct / len(y)

    def get_params(self) -> Dict:
        import inspect
        sig = inspect.signature(self.__init__)
        params = {}
        for name, param in sig.parameters.items():
            if name != 'self' and hasattr(self, name):
                params[name] = getattr(self, name)
        return params

    def __repr__(self) -> str:
        params = self.get_params()
        param_str = ", ".join(f"{k}={v!r}" for k, v in params.items())
        return f"{type(self).__name__}({param_str})"


# ── Transformers ──────────────────────────────────────────────────────────────

class BaseTransformer(BaseEstimator):
    """Base class for data transformers"""

    @abstractmethod
    def transform(self, X: List) -> List:
        pass

    def fit_transform(self, X: List, y: List = None) -> List:
        return self.fit(X, y if y else []).transform(X)

    def predict(self, X: List) -> List:
        return self.transform(X)


class StandardScaler(BaseTransformer):
    """Standardize features by removing mean and scaling to unit variance"""

    def __init__(self):
        super().__init__()
        self.means_ = []
        self.stds_ = []
        self.n_features_ = 0

    def fit(self, X: List[List[float]],
            y: List = None) -> "StandardScaler":
        self._validate_input(X)
        self.n_features_ = len(X[0])
        n = len(X)

        for feat_idx in range(self.n_features_):
            values = [row[feat_idx] for row in X]
            mean = sum(values) / n
            std = math.sqrt(sum((v - mean)**2 for v in values) / n)
            self.means_.append(mean)
            self.stds_.append(std if std > 0 else 1.0)

        self.is_fitted_ = True
        return self

    def transform(self, X: List[List[float]]) -> List[List[float]]:
        self._check_fitted()
        return [
            [(row[i] - self.means_[i]) / self.stds_[i]
             for i in range(self.n_features_)]
            for row in X
        ]

    def inverse_transform(self, X: List[List[float]]) -> List[List[float]]:
        self._check_fitted()
        return [
            [row[i] * self.stds_[i] + self.means_[i]
             for i in range(self.n_features_)]
            for row in X
        ]


# ── Classifiers ───────────────────────────────────────────────────────────────

class LinearClassifier(BaseEstimator):
    """Simple linear classifier with gradient descent"""

    def __init__(self, learning_rate: float = 0.01,
                 epochs: int = 100, verbose: bool = False):
        super().__init__()
        self.learning_rate = learning_rate
        self.epochs = epochs
        self.verbose = verbose
        self.weights_ = []
        self.bias_ = 0.0
        self.loss_history_ = []

    def _sigmoid(self, z: float) -> float:
        return 1.0 / (1.0 + math.exp(-max(min(z, 500), -500)))

    def _compute_loss(self, y_true: List, y_pred: List) -> float:
        eps = 1e-15
        return -sum(
            t * math.log(max(p, eps)) + (1-t) * math.log(max(1-p, eps))
            for t, p in zip(y_true, y_pred)
        ) / len(y_true)

    def fit(self, X: List[List[float]],
            y: List[int]) -> "LinearClassifier":
        self._validate_input(X, y)
        n_samples = len(X)
        n_features = len(X[0])

        # Initialize weights
        self.weights_ = [0.0] * n_features
        self.bias_ = 0.0
        self.loss_history_ = []

        for epoch in range(1, self.epochs + 1):
            # Forward pass
            y_pred = [self._sigmoid(
                sum(w * x for w, x in zip(self.weights_, xi)) + self.bias_
            ) for xi in X]

            # Compute loss
            loss = self._compute_loss(y, y_pred)
            self.loss_history_.append(loss)

            # Backward pass (gradient descent)
            errors = [p - t for p, t in zip(y_pred, y)]

            for j in range(n_features):
                grad = sum(e * X[i][j] for i, e in enumerate(errors))
                self.weights_[j] -= self.learning_rate * grad / n_samples

            self.bias_ -= (self.learning_rate *
                          sum(errors) / n_samples)

            if self.verbose and epoch % (self.epochs // 5) == 0:
                print(f"  Epoch {epoch:4d}/{self.epochs} | Loss: {loss:.6f}")

        self.is_fitted_ = True
        return self

    def predict_proba(self, X: List[List[float]]) -> List[float]:
        self._check_fitted()
        return [self._sigmoid(
            sum(w * x for w, x in zip(self.weights_, xi)) + self.bias_
        ) for xi in X]

    def predict(self, X: List[List[float]],
                threshold: float = 0.5) -> List[int]:
        return [1 if p >= threshold else 0
                for p in self.predict_proba(X)]


# ── Pipeline ──────────────────────────────────────────────────────────────────

class Pipeline:
    """
    Chains transformers and a final estimator.
    Mirrors Scikit-learn's Pipeline design.
    """

    def __init__(self, steps: List[Tuple[str, Any]]):
        self.steps = steps
        self._validate_steps()

    def _validate_steps(self) -> None:
        names = [name for name, _ in self.steps]
        if len(names) != len(set(names)):
            raise ValueError("All step names must be unique")

        for i, (name, step) in enumerate(self.steps[:-1]):
            if not isinstance(step, BaseTransformer):
                raise TypeError(
                    f"Step '{name}' (index {i}) must be a transformer"
                )

        _, final_estimator = self.steps[-1]
        if not isinstance(final_estimator, BaseEstimator):
            raise TypeError("Final step must be an estimator")

    def _apply_transforms(self, X: List) -> List:
        """Apply all transformers except the last step"""
        result = X
        for name, step in self.steps[:-1]:
            result = step.transform(result)
        return result

    def fit(self, X: List, y: List) -> "Pipeline":
        result = X
        for name, step in self.steps[:-1]:
            result = step.fit_transform(result)

        _, final_estimator = self.steps[-1]
        final_estimator.fit(result, y)
        return self

    def predict(self, X: List) -> List:
        X_transformed = self._apply_transforms(X)
        _, final_estimator = self.steps[-1]
        return final_estimator.predict(X_transformed)

    def score(self, X: List, y: List) -> float:
        predictions = self.predict(X)
        correct = sum(p == t for p, t in zip(predictions, y))
        return correct / len(y)

    def __repr__(self) -> str:
        steps_str = "\n".join(
            f"  ({i}) {name}: {step!r}"
            for i, (name, step) in enumerate(self.steps)
        )
        return f"Pipeline(\n{steps_str}\n)"

    def __getitem__(self, name: str) -> Any:
        for step_name, step in self.steps:
            if step_name == name:
                return step
        raise KeyError(f"Step '{name}' not found in pipeline")


# ── Cross Validator ───────────────────────────────────────────────────────────

class CrossValidator:
    """K-Fold Cross Validation"""

    def __init__(self, k: int = 5, shuffle: bool = True,
                 random_state: Optional[int] = 42):
        self.k = k
        self.shuffle = shuffle
        self.random_state = random_state

    def split(self, X: List) -> List[Tuple[List, List]]:
        """Generate train/val index splits"""
        indices = list(range(len(X)))
        if self.shuffle:
            rng = random.Random(self.random_state)
            rng.shuffle(indices)

        fold_size = len(X) // self.k
        splits = []

        for fold in range(self.k):
            val_start = fold * fold_size
            val_end = val_start + fold_size
            val_indices = indices[val_start:val_end]
            train_indices = indices[:val_start] + indices[val_end:]
            splits.append((train_indices, val_indices))

        return splits

    def cross_val_score(self, estimator: BaseEstimator,
                        X: List, y: List) -> Dict:
        """Compute cross-validated scores"""
        scores = []
        splits = self.split(X)

        for fold, (train_idx, val_idx) in enumerate(splits):
            X_train = [X[i] for i in train_idx]
            y_train = [y[i] for i in train_idx]
            X_val = [X[i] for i in val_idx]
            y_val = [y[i] for i in val_idx]

            import copy
            model_copy = copy.deepcopy(estimator)
            model_copy.fit(X_train, y_train)
            score = model_copy.score(X_val, y_val)
            scores.append(score)
            print(f"  Fold {fold+1}/{self.k}: score = {score:.4f}")

        mean_score = sum(scores) / len(scores)
        std_score = math.sqrt(
            sum((s - mean_score)**2 for s in scores) / len(scores)
        )

        return {
            "scores": scores,
            "mean": mean_score,
            "std": std_score,
            "min": min(scores),
            "max": max(scores)
        }


# ── Main: Demo ────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import random as rnd

    rnd.seed(42)

    # Generate synthetic binary classification dataset
    def make_dataset(n=200, n_features=4):
        X, y = [], []
        for _ in range(n):
            label = rnd.randint(0, 1)
            if label == 1:
                features = [rnd.gauss(2.0, 1.0) for _ in range(n_features)]
            else:
                features = [rnd.gauss(-2.0, 1.0) for _ in range(n_features)]
            X.append(features)
            y.append(label)
        return X, y

    print("=" * 60)
    print("  MINI ML FRAMEWORK DEMO")
    print("=" * 60)

    X, y = make_dataset(n=300, n_features=3)

    # Train/test split
    split = int(0.8 * len(X))
    X_train, X_test = X[:split], X[split:]
    y_train, y_test = y[:split], y[split:]

    # Build pipeline
    pipeline = Pipeline([
        ("scaler", StandardScaler()),
        ("classifier", LinearClassifier(learning_rate=0.1,
                                        epochs=200,
                                        verbose=True))
    ])

    print(f"\nPipeline:\n{pipeline}\n")

    # Train
    start = time.perf_counter()
    pipeline.fit(X_train, y_train)
    elapsed = time.perf_counter() - start

    # Evaluate
    train_score = pipeline.score(X_train, y_train)
    test_score = pipeline.score(X_test, y_test)

    print(f"\nTraining time:   {elapsed:.3f}s")
    print(f"Train accuracy:  {train_score:.4f}")
    print(f"Test accuracy:   {test_score:.4f}")

    # Access individual pipeline steps
    scaler = pipeline["scaler"]
    classifier = pipeline["classifier"]
    print(f"\nScaler means: {[round(m, 3) for m in scaler.means_]}")
    print(f"Final loss: {classifier.loss_history_[-1]:.6f}")

    # Cross validation
    print("\n" + "─" * 60)
    print("  CROSS VALIDATION")
    print("─" * 60)

    cv = CrossValidator(k=5, shuffle=True, random_state=42)
    base_model = LinearClassifier(learning_rate=0.1, epochs=200)

    # Scale the data first
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    cv_results = cv.cross_val_score(base_model, X_scaled, y)
    print(f"\nCV Results:")
    print(f"  Mean:  {cv_results['mean']:.4f}")
    print(f"  Std:   {cv_results['std']:.4f}")
    print(f"  Range: [{cv_results['min']:.4f}, {cv_results['max']:.4f}]")
```

### Chapter Summary

- A class is a blueprint; an object is an instance — Python creates independent objects from the same class

- Instance attributes are unique per object; class attributes are shared across all instances

- Instance methods receive self, class methods receive cls, static methods receive neither

- Encapsulation bundles data and methods and uses _private and @property for controlled access

- Inheritance allows subclasses to extend and override parent behavior — always call super().__init__()

- Polymorphism lets the same interface work with different types — the foundation of ML framework design

- Abstraction hides complexity behind clean interfaces — use ABC and @abstractmethod to enforce contracts

- MRO (C3 linearization) determines method lookup order in multiple inheritance — inspect with .__mro__

- Magic methods make objects work with Python operators and built-in functions — define __repr__ always

- Context managers (__enter__/__exit__) ensure resources are cleaned up even when exceptions occur

- Design patterns like Factory, Strategy, and Registry appear throughout AI/ML frameworks

### Cheat Sheet

# Class template
class MyClass(ParentClass):
    class_attr = "shared"      # Class attribute

    def __init__(self, value):
        super().__init__()     # Always call parent init
        self.value = value     # Instance attribute

    def method(self): ...      # Instance method (self)

    @classmethod
    def class_method(cls): ... # Class method (cls)

    @staticmethod
    def static_method(): ...   # Static method (no self/cls)

    @property
    def value(self): return self._value  # Getter

    @value.setter
    def value(self, v):        # Setter with validation
        self._value = v

    def __repr__(self): ...    # Unambiguous string
    def __str__(self): ...     # Human-readable string
    def __len__(self): ...     # len(obj)
    def __getitem__(self, k):  # obj[k]
    def __add__(self, other):  # obj + other
    def __eq__(self, other):   # obj == other
    def __hash__(self): ...    # hash(obj) — needed for sets/dicts
    def __enter__(self): ...   # with statement entry
    def __exit__(self, *args): # with statement exit

# Abstract base class
from abc import ABC, abstractmethod
class Base(ABC):
    @abstractmethod
    def method(self): pass

# MRO inspection
MyClass.__mro__

### Revision Notes

- self = reference to current instance (passed automatically)

- cls = reference to the class itself (in classmethods)

- super() follows MRO, not just the direct parent

- Single _ = private by convention; double __ = name-mangled

- @property = computed attribute with getter/setter/deleter

- Abstract methods enforce interface — subclasses must implement them

- __repr__ is for developers, __str__ is for users

- Magic methods make objects feel native to Python

- Context managers guarantee cleanup with __enter__/__exit__

- Never use mutable class attributes — initialize in __init__

### Further Reading

- Python Docs — Classes: https://docs.python.org/3/tutorial/classes.html

- Python Docs — ABC: https://docs.python.org/3/library/abc.html

- Real Python — OOP: https://realpython.com/python3-object-oriented-programming/

- Real Python — Magic Methods: https://realpython.com/python-magic-methods/

- Design Patterns in Python: https://refactoring.guru/design-patterns/python

### Assignment

Build a Neural Network from Scratch using OOP:

- Layer base class with forward() and backward() abstract methods

- DenseLayer(Layer) — fully connected layer with weights, bias, forward/backward pass

- ActivationLayer(Layer) — applies ReLU, Sigmoid, or Tanh with correct derivative for backprop

- SequentialNetwork — chains layers, implements forward(), backward(), and train_step()

- MSELoss and CrossEntropyLoss classes with compute() and gradient() methods

- Trainer class that takes a network, loss function, and learning rate, runs training loop

- Train on a simple XOR problem to verify correctness

- Add __repr__ to all classes to display architecture cleanly

