---
lesson_id: AIML-ENGINEER-CH05-L03
title: "TensorFlow and Keras"
chapter_id: AIML-ENGINEER-CH05
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 26
order: 3
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-51-tensorflow-and-keras"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# TensorFlow and Keras

### Learning Objectives

By the end of this chapter you will be able to:

- Understand TensorFlow 2.x's architecture and how it differs from TensorFlow 1.x

- Work confidently with tensors and core TensorFlow operations

- Build models using the Keras Sequential API, Functional API, and Model Subclassing

- Write custom layers and custom loss functions

- Implement both high-level (.fit()) and manual training loops

- Use callbacks for checkpointing, early stopping, and monitoring

- Save and load trained models correctly for production use

- Answer TensorFlow/Keras interview questions with practical depth

### Introduction

TensorFlow, developed by Google, is one of the two dominant deep learning frameworks used in industry (alongside PyTorch, covered in Chapter 53). Keras — now fully integrated into TensorFlow as tf.keras — provides a high-level, user-friendly API for building neural networks, while TensorFlow itself provides the underlying tensor operations, automatic differentiation, and hardware acceleration (GPU/TPU).

TensorFlow 2.x represented a major shift from TensorFlow 1.x: eager execution became the default (operations execute immediately, like normal Python, rather than requiring a separately-compiled static computation graph), making the framework dramatically easier to write, debug, and reason about.

This chapter takes you from tensors and basic operations through all three major ways of building models in Keras, to production-relevant skills like custom training loops, callbacks, and model persistence.

### TensorFlow 2.x Architecture

### Eager Execution vs Graph Execution

TensorFlow 1.x required building a static computational graph first, then running it inside a Session. Debugging required special tools since operations didn't execute until the session ran.

TensorFlow 2.x defaults to eager execution — operations execute immediately and return concrete values, just like standard NumPy/Python code. This makes development and debugging vastly more intuitive.

```py
import tensorflow as tf

# Eager execution — this runs immediately and prints an actual value
a = tf.constant([1.0, 2.0, 3.0])
b = tf.constant([4.0, 5.0, 6.0])
c = a + b

print(c)          # tf.Tensor([5. 7. 9.], shape=(3,), dtype=float32)
print(c.numpy())  # [5. 7. 9.] — convert to a NumPy array directly
```

### The @tf.function Decorator

For production performance, TensorFlow still compiles code into an optimized static graph behind the scenes — but this is now opt-in and largely automatic, via the @tf.function decorator, rather than mandatory.

@tf.function
def compute(x, y):
    """
    This function is traced once into an optimized graph
    the first time it's called with a given input signature,
    then reused for subsequent calls — significantly faster
    than pure eager execution for repeated calls (e.g. training loops).
    """
    return tf.matmul(x, y) + tf.reduce_sum(x)

x = tf.random.normal((100, 50))
y = tf.random.normal((50, 100))

result = compute(x, y)
print(result.shape)

When to use @tf.function: Wrap performance-critical, repeatedly-called functions (like a custom training step) with @tf.function in production code. During development and debugging, keep it off (or use tf.config.run_functions_eagerly(True)) since graph-mode errors are harder to trace than eager-mode errors.

### Tensors and Operations

### Creating Tensors

```py
import tensorflow as tf
import numpy as np

# From Python lists
t1 = tf.constant([1, 2, 3])
t2 = tf.constant([[1, 2], [3, 4]], dtype=tf.float32)

# From NumPy arrays
np_array = np.array([1.0, 2.0, 3.0])
t3 = tf.constant(np_array)

# Special initializers
zeros = tf.zeros((3, 4))
ones = tf.ones((2, 2))
random_normal = tf.random.normal((3, 3), mean=0.0, stddev=1.0)
random_uniform = tf.random.uniform((3, 3), minval=0, maxval=10)

# Variables — mutable tensors, used for trainable weights
weight = tf.Variable(tf.random.normal((3, 3)), name="weight_matrix")
print(weight)
```

### Tensor Properties

```py
t = tf.constant([[1, 2, 3], [4, 5, 6]], dtype=tf.float32)

print(f"Shape:  {t.shape}")     # (2, 3)
print(f"Rank:   {tf.rank(t)}")  # 2 (number of dimensions)
print(f"Dtype:  {t.dtype}")     # float32
print(f"Size:   {tf.size(t)}")  # 6 (total number of elements)
```

### Core Operations

a = tf.constant([[1.0, 2.0], [3.0, 4.0]])
b = tf.constant([[5.0, 6.0], [7.0, 8.0]])

# Element-wise operations
print(a + b)              # addition
print(a * b)               # element-wise multiplication (NOT matrix multiply)
print(a / b)

# Matrix multiplication
print(tf.matmul(a, b))    # proper matrix multiplication
print(a @ b)               # equivalent, using the @ operator

# Reduction operations
print(tf.reduce_sum(a))            # sum of all elements
print(tf.reduce_mean(a))           # mean of all elements
print(tf.reduce_max(a, axis=0))    # max along axis 0 (columns)
print(tf.reduce_min(a, axis=1))    # min along axis 1 (rows)

# Reshaping
c = tf.constant(range(12))
reshaped = tf.reshape(c, (3, 4))
print(reshaped)

# Broadcasting works like NumPy
d = tf.constant([1.0, 2.0, 3.0])
matrix = tf.ones((3, 3))
print(matrix + d)   # d is broadcast across each row

### Automatic Differentiation with GradientTape

tf.GradientTape is TensorFlow's mechanism for automatic differentiation — it records operations performed on tensors so gradients can be computed automatically, which is the foundation of all training in TensorFlow.

```py
import tensorflow as tf

x = tf.Variable(3.0)

with tf.GradientTape() as tape:
    y = x ** 2 + 2 * x + 1   # y = x² + 2x + 1

# dy/dx = 2x + 2, evaluated at x=3 → 8
gradient = tape.gradient(y, x)
print(f"dy/dx at x=3: {gradient.numpy()}")   # 8.0

# Multiple variables
w = tf.Variable(2.0)
b = tf.Variable(1.0)

with tf.GradientTape() as tape:
    x_input = tf.constant(5.0)
    y_pred = w * x_input + b
    loss = (y_pred - 10.0) ** 2   # squared error against a target of 10

gradients = tape.gradient(loss, [w, b])
print(f"dLoss/dw: {gradients[0].numpy()}")
print(f"dLoss/db: {gradients[1].numpy()}")
```

Important: By default, GradientTape only tracks tf.Variable objects automatically. To track a tf.constant, you must explicitly call tape.watch(tensor).

### Building Models with Keras Sequential API

The Sequential API is the simplest way to build a model — a linear stack of layers, appropriate when your architecture has exactly one input and one output flowing straight through each layer in order.

```py
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

# Building a simple classifier for tabular data
model = keras.Sequential([
    layers.Input(shape=(20,)),                      # 20 input features
    layers.Dense(64, activation="relu"),
    layers.Dropout(0.3),
    layers.Dense(32, activation="relu"),
    layers.Dropout(0.3),
    layers.Dense(1, activation="sigmoid")             # binary classification output
])

model.summary()
```

Output:

Model: "sequential"
_________________________________________________________________
 Layer (type)                Output Shape              Param #
=================================================================
 dense (Dense)               (None, 64)                1344
 dropout (Dropout)           (None, 64)                0
 dense_1 (Dense)             (None, 32)                2080
 dropout_1 (Dropout)         (None, 32)                0
 dense_2 (Dense)             (None, 1)                 33
=================================================================
Total params: 3457
Trainable params: 3457
Non-trainable params: 0
_________________________________________________________________

### Compiling and Training

```py
model.compile(
    optimizer="adam",
    loss="binary_crossentropy",
    metrics=["accuracy"]
)

# Simulated data
import numpy as np
np.random.seed(42)
X_train = np.random.randn(1000, 20)
y_train = (X_train[:, 0] + X_train[:, 1] > 0).astype(int)

X_val = np.random.randn(200, 20)
y_val = (X_val[:, 0] + X_val[:, 1] > 0).astype(int)

history = model.fit(
    X_train, y_train,
    validation_data=(X_val, y_val),
    epochs=20,
    batch_size=32,
    verbose=1
)

# history.history contains loss/accuracy per epoch — used for plotting curves
print(f"Final training accuracy: {history.history['accuracy'][-1]:.4f}")
print(f"Final validation accuracy: {history.history['val_accuracy'][-1]:.4f}")
```

Limitation of Sequential: Cannot handle multiple inputs, multiple outputs, shared layers, or non-linear topologies (like skip connections/residual connections). For those, use the Functional API.

### Functional API

The Functional API treats layers as callable functions on tensors, letting you build arbitrary directed acyclic graphs of layers — multiple inputs, multiple outputs, branching, and merging paths.

from tensorflow.keras import Model, Input, layers

# Example: a model with two input branches (e.g., tabular features + text embedding)
# that merge into a shared set of layers

tabular_input = Input(shape=(10,), name="tabular_features")
text_embedding_input = Input(shape=(50,), name="text_embedding")

# Tabular branch
tabular_branch = layers.Dense(32, activation="relu")(tabular_input)
tabular_branch = layers.Dense(16, activation="relu")(tabular_branch)

# Text branch
text_branch = layers.Dense(32, activation="relu")(text_embedding_input)
text_branch = layers.Dense(16, activation="relu")(text_branch)

# Merge branches
merged = layers.Concatenate()([tabular_branch, text_branch])
merged = layers.Dense(32, activation="relu")(merged)
output = layers.Dense(1, activation="sigmoid")(merged)

model = Model(inputs=[tabular_input, text_embedding_input], outputs=output)
model.summary()

model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])

# Training requires passing a list/dict matching the multiple inputs
X_tabular = np.random.randn(500, 10)
X_text = np.random.randn(500, 50)
y = np.random.randint(0, 2, 500)

model.fit([X_tabular, X_text], y, epochs=5, batch_size=32, verbose=1)

### Skip Connections (Residual-Style)

# A residual-style block, illustrating why the Functional API is
# necessary once your architecture isn't a simple linear stack

inputs = Input(shape=(64,))
x = layers.Dense(64, activation="relu")(inputs)
residual = x   # save this for the skip connection
x = layers.Dense(64, activation="relu")(x)
x = layers.Dense(64, activation="relu")(x)
x = layers.Add()([x, residual])   # skip connection — impossible in Sequential
outputs = layers.Dense(10, activation="softmax")(x)

residual_model = Model(inputs=inputs, outputs=outputs)
residual_model.summary()

### Multiple Outputs

```py
# A model that predicts both a class label AND a continuous value
# from shared feature extraction layers — common in multi-task learning

shared_input = Input(shape=(20,))
shared = layers.Dense(64, activation="relu")(shared_input)
shared = layers.Dense(32, activation="relu")(shared)

classification_output = layers.Dense(3, activation="softmax", name="class_output")(shared)
regression_output = layers.Dense(1, activation="linear", name="value_output")(shared)

multi_task_model = Model(
    inputs=shared_input,
    outputs=[classification_output, regression_output]
)

multi_task_model.compile(
    optimizer="adam",
    loss={
        "class_output": "categorical_crossentropy",
        "value_output": "mse"
    },
    loss_weights={"class_output": 1.0, "value_output": 0.5},
    metrics={"class_output": "accuracy", "value_output": "mae"}
)
```

### Model Subclassing

Model subclassing gives full imperative control over the forward pass — useful for architectures with dynamic behavior (conditional branching, custom loops within the forward pass) that neither Sequential nor Functional can express cleanly.

from tensorflow.keras import Model, layers

class CustomClassifier(Model):
    """
    A model defined via subclassing — the forward pass is
    written explicitly in Python, giving maximum flexibility.
    """

    def __init__(self, num_classes):
        super().__init__()
        self.dense1 = layers.Dense(64, activation="relu")
        self.dropout1 = layers.Dropout(0.3)
        self.dense2 = layers.Dense(32, activation="relu")
        self.dropout2 = layers.Dropout(0.3)
        self.output_layer = layers.Dense(num_classes, activation="softmax")

    def call(self, inputs, training=False):
        """
        This is where the forward pass logic lives — can include
        arbitrary Python control flow, unlike Sequential/Functional.
        """
        x = self.dense1(inputs)
        x = self.dropout1(x, training=training)   # dropout behaves differently at train/inference
        x = self.dense2(x)
        x = self.dropout2(x, training=training)
        return self.output_layer(x)

model = CustomClassifier(num_classes=5)

# Must build the model by calling it once (or specifying input_shape)
# before summary() works
dummy_input = tf.random.normal((1, 20))
_ = model(dummy_input)
model.summary()

model.compile(optimizer="adam", loss="sparse_categorical_crossentropy",
              metrics=["accuracy"])

When to use each API:

### Custom Layers and Loss Functions

### Custom Layer

```py
from tensorflow.keras import layers
import tensorflow as tf

class CustomDenseLayer(layers.Layer):
    """
    A custom dense layer implemented from scratch,
    demonstrating the standard Keras custom-layer pattern.
    """

    def __init__(self, units, activation=None, **kwargs):
        super().__init__(**kwargs)
        self.units = units
        self.activation = tf.keras.activations.get(activation)

    def build(self, input_shape):
        """
        Called once, the first time the layer sees input,
        when the input shape is known. This is where trainable
        weights are created.
        """
        self.w = self.add_weight(
            shape=(input_shape[-1], self.units),
            initializer="glorot_uniform",
            trainable=True,
            name="kernel"
        )
        self.b = self.add_weight(
            shape=(self.units,),
            initializer="zeros",
            trainable=True,
            name="bias"
        )

    def call(self, inputs):
        z = tf.matmul(inputs, self.w) + self.b
        if self.activation is not None:
            return self.activation(z)
        return z

# Usage — behaves exactly like a built-in layer
custom_layer = CustomDenseLayer(units=32, activation="relu")
test_input = tf.random.normal((4, 10))
output = custom_layer(test_input)
print(f"Output shape: {output.shape}")
```

### Custom Loss Function

```py
import tensorflow as tf

def focal_loss(gamma=2.0, alpha=0.25):
    """
    Focal Loss — down-weights easy examples and focuses training
    on hard, misclassified examples. Commonly used for
    imbalanced classification (e.g., object detection, fraud detection).
    """
    def loss_fn(y_true, y_pred):
        epsilon = 1e-7
        y_pred = tf.clip_by_value(y_pred, epsilon, 1 - epsilon)

        cross_entropy = -y_true * tf.math.log(y_pred)
        weight = alpha * tf.pow(1 - y_pred, gamma)

        return tf.reduce_mean(weight * cross_entropy)

    return loss_fn

model.compile(
    optimizer="adam",
    loss=focal_loss(gamma=2.0, alpha=0.25),
    metrics=["accuracy"]
)
```

### Custom Loss via Subclassing

from tensorflow.keras.losses import Loss

class WeightedMSE(Loss):
    """
    A custom loss class — useful when the loss needs configuration
    parameters saved as part of the model (for serialization).
    """
    def __init__(self, high_value_weight=2.0, name="weighted_mse"):
        super().__init__(name=name)
        self.high_value_weight = high_value_weight

    def call(self, y_true, y_pred):
        squared_error = tf.square(y_true - y_pred)
        # Weight errors more heavily for high true values
        weights = tf.where(y_true > tf.reduce_mean(y_true),
                           self.high_value_weight, 1.0)
        return tf.reduce_mean(weights * squared_error)

### Training Loop

### High-Level: .fit()

For most use cases, the built-in .fit() method (shown above) is sufficient and handles batching, shuffling, validation, and metric tracking automatically.

### Manual Training Loop with GradientTape

For research or custom training logic (custom loss weighting, gradient manipulation, multiple optimizers, adversarial training), you write the training loop explicitly.

```py
import tensorflow as tf
from tensorflow.keras import layers, Model
import numpy as np

# Rebuild a simple model for this example
model = tf.keras.Sequential([
    layers.Input(shape=(20,)),
    layers.Dense(64, activation="relu"),
    layers.Dense(1, activation="sigmoid")
])

optimizer = tf.keras.optimizers.Adam(learning_rate=0.001)
loss_fn = tf.keras.losses.BinaryCrossentropy()
train_acc_metric = tf.keras.metrics.BinaryAccuracy()

@tf.function
def train_step(x_batch, y_batch):
    """
    A single training step: forward pass, loss computation,
    gradient computation, and weight update — all explicit.
    """
    with tf.GradientTape() as tape:
        predictions = model(x_batch, training=True)
        loss = loss_fn(y_batch, predictions)

    gradients = tape.gradient(loss, model.trainable_variables)
    optimizer.apply_gradients(zip(gradients, model.trainable_variables))

    train_acc_metric.update_state(y_batch, predictions)
    return loss

# Prepare data as a tf.data.Dataset for efficient batching
X_train = np.random.randn(1000, 20).astype(np.float32)
y_train = (X_train[:, 0] + X_train[:, 1] > 0).astype(np.float32).reshape(-1, 1)

train_dataset = tf.data.Dataset.from_tensor_slices((X_train, y_train))
train_dataset = train_dataset.shuffle(buffer_size=1000).batch(32)

epochs = 10
for epoch in range(epochs):
    epoch_loss = 0.0
    n_batches = 0

    for x_batch, y_batch in train_dataset:
        loss = train_step(x_batch, y_batch)
        epoch_loss += loss
        n_batches += 1

    avg_loss = epoch_loss / n_batches
    train_acc = train_acc_metric.result()

    print(f"Epoch {epoch+1:2d}/{epochs} | Loss: {avg_loss:.4f} | "
          f"Accuracy: {train_acc:.4f}")

    train_acc_metric.reset_state()   # reset for next epoch
```

Why manual training loops matter: They give full control needed for advanced training patterns — GAN training (alternating generator/discriminator updates), custom gradient clipping strategies, multi-optimizer setups, or research experiments that .fit() cannot express.

### Callbacks

Callbacks are functions that hook into the training loop at specific points (start/end of epoch, start/end of batch) — used for checkpointing, early stopping, learning rate scheduling, and logging.

### ModelCheckpoint

from tensorflow.keras.callbacks import ModelCheckpoint

checkpoint_callback = ModelCheckpoint(
    filepath="best_model.keras",
    monitor="val_loss",
    save_best_only=True,       # only save when val_loss improves
    save_weights_only=False,   # save the full model, not just weights
    verbose=1
)

### EarlyStopping

from tensorflow.keras.callbacks import EarlyStopping

early_stopping_callback = EarlyStopping(
    monitor="val_loss",
    patience=5,                  # stop after 5 epochs with no improvement
    restore_best_weights=True,   # revert to the best epoch's weights
    verbose=1
)

### TensorBoard

from tensorflow.keras.callbacks import TensorBoard
import datetime

log_dir = "logs/fit/" + datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
tensorboard_callback = TensorBoard(log_dir=log_dir, histogram_freq=1)

# Launch with: tensorboard --logdir logs/fit

### Learning Rate Scheduling

from tensorflow.keras.callbacks import ReduceLROnPlateau

lr_scheduler = ReduceLROnPlateau(
    monitor="val_loss",
    factor=0.5,        # halve the learning rate
    patience=3,         # after 3 epochs with no improvement
    min_lr=1e-6,
    verbose=1
)

### Combining Callbacks

model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])

history = model.fit(
    X_train, y_train,
    validation_data=(X_val, y_val),
    epochs=100,
    batch_size=32,
    callbacks=[checkpoint_callback, early_stopping_callback, lr_scheduler],
    verbose=1
)

### Custom Callback

```py
from tensorflow.keras.callbacks import Callback

class TrainingProgressLogger(Callback):
    """A custom callback logging a formatted summary each epoch"""

    def on_epoch_end(self, epoch, logs=None):
        logs = logs or {}
        print(f"[Epoch {epoch+1}] "
              f"loss={logs.get('loss', 0):.4f} | "
              f"val_loss={logs.get('val_loss', 0):.4f} | "
              f"accuracy={logs.get('accuracy', 0):.2%}")

    def on_train_end(self, logs=None):
        print("\nTraining complete!")
```

### Saving and Loading Models

### Full Model Save (Recommended for Deployment)

```py
# Save architecture + weights + optimizer state — the full model
model.save("my_model.keras")

# Load it back — ready to use immediately
loaded_model = tf.keras.models.load_model("my_model.keras")

# If the model uses custom layers/losses, they must be provided:
loaded_model = tf.keras.models.load_model(
    "my_model.keras",
    custom_objects={"CustomDenseLayer": CustomDenseLayer, "loss_fn": focal_loss()}
)
```

### Weights-Only Save (Smaller, Requires Architecture Definition)

# Save only the learned weights
model.save_weights("model_weights.weights.h5")

# To load: must first rebuild the exact same architecture
new_model = tf.keras.Sequential([
    layers.Input(shape=(20,)),
    layers.Dense(64, activation="relu"),
    layers.Dense(1, activation="sigmoid")
])
new_model.load_weights("model_weights.weights.h5")

### SavedModel Format (Production Serving)

# TensorFlow's native serving format — used with TensorFlow Serving,
# TensorFlow Lite conversion, and TensorFlow.js conversion
model.export("saved_model_directory")

# Loading for inference-only use
loaded = tf.saved_model.load("saved_model_directory")

### Common Mistakes

Forgetting training=False/True in custom call() methods. Layers like Dropout and BatchNormalization behave differently during training vs inference. Subclassed models must explicitly pass the training flag through to these layers.

Not using tf.data.Dataset for large datasets. Loading an entire large dataset into a NumPy array in memory doesn't scale. tf.data.Dataset with .batch(), .shuffle(), .prefetch() enables efficient, pipelined data loading.

Mismatched loss function and output activation. Using softmax output with binary_crossentropy, or forgetting from_logits=True when the output layer has no activation (raw logits) rather than softmax/sigmoid.

# If your model outputs raw logits (no final activation):
loss_fn = tf.keras.losses.BinaryCrossentropy(from_logits=True)
# NOT
loss_fn = tf.keras.losses.BinaryCrossentropy(from_logits=False)  # wrong if no sigmoid applied

Not resetting metric state between epochs in a manual training loop. Metrics like tf.keras.metrics.BinaryAccuracy() accumulate state — forgetting .reset_state() at the end of each epoch causes metrics to reflect all epochs combined rather than just the current one.

Saving only weights without keeping the exact architecture code. If you lose the model-building code, weights-only saves become useless — always prefer full model saves (.keras format) for anything beyond active local development.

Building a model with the Sequential API when the architecture actually needs skip connections or multiple inputs. This produces a ValueError or forces awkward workarounds — recognize early when the Functional API is required.

### Interview Questions

### Beginner Level

What is the difference between TensorFlow 1.x and TensorFlow 2.x?

TensorFlow 1.x required building a static computational graph and running it inside a Session, making code harder to write and debug. TensorFlow 2.x defaults to eager execution, where operations run immediately and return concrete values just like normal Python code, dramatically improving developer experience. TF2 also deeply integrated Keras as the primary high-level API (tf.keras), while @tf.function provides an opt-in way to compile performance-critical code into a graph when needed.

What is the difference between the Sequential API and the Functional API?

The Sequential API builds models as a simple linear stack of layers — one input, one output, straight through. The Functional API treats layers as callable functions on tensors, allowing arbitrary graph topologies: multiple inputs, multiple outputs, shared layers, and skip/residual connections that Sequential cannot express.

What does model.compile() do?

compile() configures the model for training by specifying the optimizer (e.g., Adam, SGD), the loss function to minimize, and the metrics to track during training and evaluation. It must be called before model.fit().

### Intermediate Level

What is tf.GradientTape and how does it enable training?

GradientTape is TensorFlow's automatic differentiation mechanism. It records operations performed on tf.Variable objects (and any tensor explicitly watched) within its context, building a computational trace. Calling tape.gradient(loss, variables) uses this recorded trace to compute the gradient of the loss with respect to each variable via the chain rule, without the developer needing to manually derive or implement backpropagation. This is the foundation both .fit() and manual training loops rely on internally.

When would you use Model Subclassing instead of the Functional API?

Model Subclassing is used when the forward pass requires dynamic, imperative logic that can't be expressed as a static graph — for example, conditional branching based on input values, loops with a variable number of iterations, or architectures where the exact computation depends on runtime data. The Functional API is preferred whenever the architecture, despite being complex (multiple inputs/outputs, skip connections), is still a fixed, static graph — it's generally easier to inspect, visualize, and serialize than a subclassed model.

Why must you call tape.watch() explicitly for a tf.constant but not for a tf.Variable inside a GradientTape context?

tf.Variable objects are automatically tracked by GradientTape because they represent trainable parameters by design — this is their entire purpose. tf.constant tensors are not automatically tracked because they are, by definition, not meant to be trainable parameters in typical use; tracking every constant tensor by default would add unnecessary memory overhead for tensors that almost never need gradients. tape.watch() provides an explicit opt-in for the rarer cases where you do need a gradient with respect to a non-Variable tensor (e.g., input-space gradients for interpretability techniques like Grad-CAM, covered in Chapter 61).

### Advanced Level

Explain what happens internally when you decorate a function with @tf.function, and why it can produce different behavior than eager execution.

When a @tf.function-decorated function is called, TensorFlow traces the Python code once for each unique combination of input shapes/dtypes (a "concrete function"), converting the operations into a static computational graph via AutoGraph, which also converts native Python control flow (if, for, while) into equivalent TensorFlow graph operations where possible. Subsequent calls with matching input signatures reuse this compiled graph rather than re-tracing, which is significantly faster for repeated calls like training steps. This can produce different behavior than eager execution in subtle ways: Python-level side effects (like print() statements or Python list appends) only execute during the tracing phase, not on every subsequent graph execution; and dynamic behavior dependent on Python values (rather than tensor values) may not update correctly across calls unless input signatures change, since the graph is effectively "frozen" after tracing for a given signature.

In a custom training loop, why is it important to compute gradients only with respect to model.trainable_variables, and what could go wrong otherwise?

model.trainable_variables includes exactly the parameters intended to be updated by the optimizer (weights and biases of trainable layers), explicitly excluding non-trainable elements like frozen pretrained layers (common in transfer learning, Chapter 55) or non-trainable state such as BatchNormalization's running mean/variance, which are updated through a separate mechanism, not gradient descent. If gradients were computed and applied with respect to all variables indiscriminately, frozen layers intended to stay fixed during fine-tuning would inadvertently be updated, and internal bookkeeping tensors could be incorrectly treated as learnable parameters, corrupting both the intended transfer-learning behavior and the model's internal statistics tracking.

What are the trade-offs between saving a full model (.keras format) versus saving only weights, particularly in a production MLOps context?

Saving the full model bundles the architecture definition, learned weights, and optimizer state together, making it self-contained and immediately loadable without needing access to the original model-building code — this is strongly preferred for production deployment, model registries (Chapter 86, MLflow), and reproducibility, since the model can be loaded and served correctly even if the training codebase evolves or is unavailable. Weights-only saving produces smaller files and can be useful for scenarios like resuming interrupted training in an environment where the architecture code is guaranteed to be version-controlled and available, or for loading pretrained weights into a slightly modified architecture (partial transfer learning). In an MLOps context with model versioning and registries, full-model saves are the safer default since they eliminate an entire class of "architecture code drifted from saved weights" bugs that can silently corrupt a production serving pipeline.

### Practical Exercises

Exercise 1: Build a Sequential model for a 5-class classification problem with 15 input features, using two hidden layers with ReLU activation and dropout. Compile it with an appropriate loss function and train it on synthetic data.

Exercise 2: Using the Functional API, build a model with two separate input branches that merge with a Concatenate layer, then add a skip connection somewhere in the merged portion.

Exercise 3: Implement a custom Keras layer that applies a learnable per-feature scaling factor (i.e., output = input * scale, where scale is a trainable weight vector), then use it inside a Sequential model.

Exercise 4: Write a manual training loop using tf.GradientTape for a regression model, tracking both training loss and a custom metric (e.g., MAE) computed manually each epoch without using tf.keras.metrics.

Exercise 5: Configure a .fit() call with ModelCheckpoint, EarlyStopping, and ReduceLROnPlateau callbacks together, and explain (as a comment) what would happen if restore_best_weights=True were omitted from EarlyStopping.

### Mini Project: Configurable Training Pipeline with Full Callback Suite

```py
# tf_training_pipeline.py
# A reusable, configurable TensorFlow/Keras training pipeline
# demonstrating Functional API, custom callbacks, and production-style
# model saving — a realistic template for real projects.

import tensorflow as tf
from tensorflow.keras import layers, Model, Input
from tensorflow.keras.callbacks import (
    ModelCheckpoint, EarlyStopping, ReduceLROnPlateau, Callback
)
import numpy as np
import os


class EpochSummaryCallback(Callback):
    """Custom callback producing a clean, human-readable epoch summary"""

    def __init__(self):
        super().__init__()
        self.best_val_loss = float("inf")

    def on_epoch_end(self, epoch, logs=None):
        logs = logs or {}
        val_loss = logs.get("val_loss", float("inf"))

        improved = "✓ NEW BEST" if val_loss < self.best_val_loss else ""
        if val_loss < self.best_val_loss:
            self.best_val_loss = val_loss

        print(f"Epoch {epoch+1:3d} | "
              f"loss: {logs.get('loss', 0):.4f} | "
              f"val_loss: {val_loss:.4f} | "
              f"acc: {logs.get('accuracy', 0):.2%} | "
              f"val_acc: {logs.get('val_accuracy', 0):.2%} {improved}")


def build_model(input_dim, num_classes, architecture="medium"):
    """
    Builds a configurable classifier using the Functional API,
    with a skip connection to demonstrate non-Sequential design.
    """
    configs = {
        "small": [32],
        "medium": [64, 32],
        "large": [128, 64, 32]
    }
    hidden_units = configs[architecture]

    inputs = Input(shape=(input_dim,), name="features")
    x = layers.Dense(hidden_units[0], activation="relu")(inputs)
    x = layers.BatchNormalization()(x)
    x = layers.Dropout(0.3)(x)

    skip = x   # save for residual connection

    for units in hidden_units[1:]:
        x = layers.Dense(units, activation="relu")(x)
        x = layers.Dropout(0.3)(x)

    # Project skip connection to match dimensions if needed, then add
    if skip.shape[-1] != x.shape[-1]:
        skip = layers.Dense(x.shape[-1], activation=None)(skip)
    x = layers.Add()([x, skip])

    outputs = layers.Dense(num_classes, activation="softmax", name="predictions")(x)

    model = Model(inputs=inputs, outputs=outputs, name=f"classifier_{architecture}")
    return model


def get_callbacks(checkpoint_dir="checkpoints"):
    os.makedirs(checkpoint_dir, exist_ok=True)

    return [
        ModelCheckpoint(
            filepath=os.path.join(checkpoint_dir, "best_model.keras"),
            monitor="val_loss",
            save_best_only=True,
            verbose=0
        ),
        EarlyStopping(
            monitor="val_loss",
            patience=8,
            restore_best_weights=True,
            verbose=1
        ),
        ReduceLROnPlateau(
            monitor="val_loss",
            factor=0.5,
            patience=4,
            min_lr=1e-6,
            verbose=1
        ),
        EpochSummaryCallback()
    ]


def generate_synthetic_classification_data(n_samples=2000, n_features=20,
                                             n_classes=4, seed=42):
    rng = np.random.default_rng(seed)
    X = rng.normal(size=(n_samples, n_features))

    # Create separable-ish classes using a random linear projection + noise
    weights = rng.normal(size=(n_features, n_classes))
    logits = X @ weights + rng.normal(scale=0.5, size=(n_samples, n_classes))
    y = np.argmax(logits, axis=1)

    return X.astype(np.float32), y.astype(np.int32)


def run_pipeline():
    n_features = 20
    n_classes = 4

    X, y = generate_synthetic_classification_data(
        n_samples=3000, n_features=n_features, n_classes=n_classes
    )

    split = int(len(X) * 0.8)
    X_train, X_val = X[:split], X[split:]
    y_train, y_val = y[:split], y[split:]

    print("=" * 60)
    print("  TRAINING PIPELINE")
    print("=" * 60)
    print(f"Train samples: {len(X_train)} | Val samples: {len(X_val)}\n")

    model = build_model(input_dim=n_features, num_classes=n_classes, architecture="medium")
    model.summary()

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"]
    )

    history = model.fit(
        X_train, y_train,
        validation_data=(X_val, y_val),
        epochs=50,
        batch_size=32,
        callbacks=get_callbacks(),
        verbose=0    # EpochSummaryCallback handles our own logging
    )

    # Final evaluation
    val_loss, val_acc = model.evaluate(X_val, y_val, verbose=0)
    print(f"\nFinal validation accuracy: {val_acc:.2%}")

    # Save the final full model for deployment
    model.save("final_classifier.keras")
    print("Model saved to final_classifier.keras")

    return model, history


if __name__ == "__main__":
    model, history = run_pipeline()
```

What this project teaches:

- A realistic combination of Functional API design (including a skip connection) with a full production-style callback suite

- Custom callback implementation for readable training logs

- Proper synthetic multi-class data generation and sparse_categorical_crossentropy usage (integer labels, not one-hot)

- End-to-end training → evaluation → model saving workflow matching real deployment practices

### Chapter Summary

- TensorFlow 2.x defaults to eager execution, making development far more intuitive than TF1's static-graph-only approach; @tf.function provides opt-in graph compilation for performance

- Tensors and operations closely mirror NumPy syntax; tf.Variable represents trainable parameters, tf.GradientTape provides automatic differentiation

- The Sequential API handles simple linear-stack architectures; the Functional API handles multi-input/output and non-linear topologies (skip connections, shared layers); Model Subclassing handles fully dynamic, imperative forward passes

- Custom layers are built by subclassing layers.Layer and implementing build() (weight creation) and call() (forward logic); custom losses can be simple functions or Loss subclasses

- .fit() handles standard training automatically; manual training loops with GradientTape are needed for custom logic like GANs or advanced gradient manipulation

- Callbacks (ModelCheckpoint, EarlyStopping, ReduceLROnPlateau, custom callbacks) hook into training at key points for checkpointing, stopping, and learning rate scheduling

- Full model saves (.keras format) are preferred for deployment; weights-only saves require the exact architecture to be rebuilt in code before loading

### Cheat Sheet

```py
import tensorflow as tf
from tensorflow.keras import layers, Model, Input

# Tensors
t = tf.constant([1,2,3])
v = tf.Variable([1.0, 2.0])

# GradientTape
with tf.GradientTape() as tape:
    loss = compute_loss(...)
grads = tape.gradient(loss, trainable_vars)

# Sequential API
model = tf.keras.Sequential([
    layers.Input(shape=(n,)),
    layers.Dense(64, activation="relu"),
    layers.Dense(1, activation="sigmoid")
])

# Functional API
inputs = Input(shape=(n,))
x = layers.Dense(64, activation="relu")(inputs)
outputs = layers.Dense(1, activation="sigmoid")(x)
model = Model(inputs, outputs)

# Compile & Train
model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
history = model.fit(X_train, y_train, validation_data=(X_val, y_val),
                     epochs=20, batch_size=32,
                     callbacks=[...])

# Callbacks
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping, ReduceLROnPlateau
ModelCheckpoint(filepath="model.keras", monitor="val_loss", save_best_only=True)
EarlyStopping(monitor="val_loss", patience=5, restore_best_weights=True)
ReduceLROnPlateau(monitor="val_loss", factor=0.5, patience=3)

# Save / Load
model.save("model.keras")
loaded = tf.keras.models.load_model("model.keras")
```

### Revision Notes

- TF2 = eager execution by default; @tf.function = opt-in graph compilation for speed

- tf.Variable = trainable, auto-tracked by GradientTape; tf.constant needs explicit tape.watch()

- Sequential = linear stack only; Functional = multi-input/output, skip connections; Subclassing = dynamic forward pass

- Custom layers: build() creates weights, call() defines forward logic

- .fit() = high-level automatic training; manual loop with GradientTape = full control (GANs, custom logic)

- Always pass training=True/False through custom call() for Dropout/BatchNorm correctness

- Callbacks hook into training: checkpointing, early stopping, LR scheduling, custom logging

- Full .keras model save = architecture + weights + optimizer state, preferred for deployment

- from_logits=True needed in loss functions when the model outputs raw logits (no final activation)

### Further Reading

- TensorFlow Official Guide: https://www.tensorflow.org/guide

- Keras Documentation: https://keras.io

- TensorFlow GradientTape Guide: https://www.tensorflow.org/guide/autodiff

- Effective TensorFlow 2 Guide: https://www.tensorflow.org/guide/effective_tf2

### Assignment

Build a Multi-Task Learning Pipeline using the Functional API that:

- Accepts a single shared input of tabular features

- Branches into two output heads: a classification head (predicting a category) and a regression head (predicting a continuous value), sharing early layers between both tasks

- Compiles the model with appropriately weighted losses for each head (loss_weights)

- Implements a custom callback that logs both task-specific losses separately each epoch

- Saves the final model and demonstrates loading it back and running inference on both output heads for a new sample

- Includes a brief written explanation (as a comment block) of when multi-task learning like this is beneficial in real AI/ML systems, versus training two completely separate models

CHECKPOINT: Current Position: Part 8 → Chapter 52 Complete Next: Part 8 → Chapter 53: PyTorch Fundamentals

Type "Continue" to proceed to Chapter 53.

## Part 8: Deep Learning

