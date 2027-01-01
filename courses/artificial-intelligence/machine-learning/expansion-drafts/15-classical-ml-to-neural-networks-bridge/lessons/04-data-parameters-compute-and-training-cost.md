---
lesson_id: MACHINE-LEARNING-EXP15-L04
title: "Data, Parameters, Compute and Training Cost"
chapter_id: MACHINE-LEARNING-EXP15
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 4
tags: "parameters,compute,memory,batch-size,training-cost"
---

# Data, Parameters, Compute and Training Cost

## Why this matters

A neural network can have hundreds of thousands or millions of trainable parameters. Those parameters must be stored, updated and used to process data. Training also involves repeated passes through the dataset. Understanding these costs helps you decide whether a model is practical before committing to a large experiment.

Parameter count is useful, but it is not a complete measure of performance or cost. Two models with the same number of parameters can use different operations, memory access patterns and hardware resources.

## Learning objectives

- Calculate the parameter count of a simple dense network.
- Estimate the storage required for model weights.
- Explain how dataset size, batch size and epochs affect training steps.
- Distinguish parameter storage from total training memory.
- Recognise why training time cannot be inferred from parameter count alone.

## Prerequisites

You should understand vectors, matrices, layers and the basic idea that neural models learn numerical parameters. The detailed forward and backward calculations are covered in the Deep Learning course.

## Counting parameters

A dense layer with (n_{in}) inputs and (n_{out}) outputs has:

- (n_{in}	imes n_{out}) weights.
- (n_{out}) bias values.

So its parameter count is:

parameters = (number of inputs × number of outputs) + number of outputs

For a network with several dense layers, calculate each layer separately and add the results.

![A dense network stores a weight for each input-output connection and a bias for each output unit.](./04-parameter-counting.svg)

## Calculate one network

Consider a dense network with layer widths 784, 256, 128 and 10. The first layer maps 784 input values to 256 outputs. The next maps 256 to 128. The final layer maps 128 to 10 outputs.

```python
layer_sizes = [784, 256, 128, 10]

total_parameters = 0
for inputs, outputs in zip(layer_sizes[:-1], layer_sizes[1:]):
    layer_parameters = inputs * outputs + outputs
    print(f"{inputs} -> {outputs}: {layer_parameters:,}")
    total_parameters += layer_parameters

print("Total parameters:", f"{total_parameters:,}")

# Four bytes per parameter for 32-bit floating-point weights.
weight_storage_bytes = total_parameters * 4
print("Weight storage (MiB):", round(
    weight_storage_bytes / (1024 ** 2), 2
))
```

Expected output:

```text
784 -> 256: 200,960
256 -> 128: 32,896
128 -> 10: 1,290
Total parameters: 235,146
Weight storage (MiB): 0.90
```

The 0.90 MiB value describes only the 32-bit weights and biases. Training memory is larger.

## Why training memory is larger

During training, a framework may need to store or recreate:
- Model parameters.
- Gradients used to update parameters.
- Optimiser state, such as running estimates used by adaptive optimisers.
- Intermediate activations needed for gradient calculations.
- Input batches and temporary workspaces.

As a result, the memory needed for training can be several times larger than the raw weight storage. The exact multiplier depends on the architecture, precision, optimiser, batch size, framework and hardware.

![Training resources include weights, gradients, optimiser state, activations and the data batch.](./04-training-resource-budget.svg)

## Dataset size and training steps

If a dataset contains N examples and the batch size is B, one epoch takes approximately:

steps per epoch = ceiling(N / B)

If training runs for E epochs:

total update steps = E × steps per epoch

For 50,000 examples, batch size 128 and 100 epochs, that is 391 batches per epoch and 39,100 update steps.

This calculation does not estimate the time of each update. A larger image model can perform far more operations per batch than a small dense network.

```python
import math

examples = 50_000
batch_size = 128
epochs = 100

steps_per_epoch = math.ceil(examples / batch_size)
total_steps = steps_per_epoch * epochs

print("Steps per epoch:", steps_per_epoch)
print("Total update steps:", total_steps)
```

Expected output:

```text
Steps per epoch: 391
Total update steps: 39100
```

## What determines actual cost?

Training time is affected by:
- Number of examples and epochs.
- Number of parameters and operations per example.
- Input size, such as a 32-by-32 image versus a high-resolution image.
- Batch size and hardware utilisation.
- Data loading, preprocessing and augmentation.
- Precision and memory layout.
- Hardware, driver and framework implementation.

A GPU can accelerate many parallel numerical operations, but a small tabular model may train quickly on a CPU. Moving a workload to a GPU can add setup and data-transfer overhead without producing a useful speed-up.

## Plan a sensible first experiment

Start with a small experiment that answers one question. Use a subset of data, a modest architecture and a short training run to check whether the model learns at all. Record the hardware, package versions, batch size, epochs, parameter count, peak memory if available, fit time and validation result.

Do not increase model size simply because the first score is disappointing. First inspect the target, data quality, label signal, feature representation and baseline.

## Common mistakes

- **Treating parameter storage as total training memory.** Gradients, activations and optimiser states also require memory.
- **Assuming more parameters improve accuracy.** Capacity can increase overfitting.
- **Estimating wall-clock time from parameter count alone.** Input shape and hardware matter.
- **Choosing a batch size without checking memory.** Large batches may exceed available memory.
- **Ignoring data-loading cost.** The accelerator can remain idle while data is prepared.

## Practical exercise

A dense network has widths 1,000, 512, 128 and 5.

1. Calculate the parameter count of each layer.
2. Calculate total parameter storage at four bytes per parameter.
3. Estimate update steps for 80,000 examples, batch size 256 and 30 epochs.
4. List at least four other memory or compute costs.
5. Explain why the estimate does not predict exact training time.

### Answer guidance

Calculate each weight matrix plus its output bias vector, add the layers, and multiply by four bytes for the raw weight storage. The steps per epoch are ceiling(80,000/256), then multiply by 30. Training also stores gradients, activations and optimiser state; actual timing depends on the hardware and the operations performed.

## Summary

Parameter counts and step counts are useful planning tools. A dense layer has one weight per input-output connection plus one bias per output. Raw weight storage is only part of training memory, and update count is only part of training cost. Estimate resources before training, then measure the actual experiment.

## Key terminology

| Term | Meaning |
|---|---|
| Parameter | A learned numerical value such as a weight or bias. |
| Parameter count | Total number of trainable values in a model. |
| Batch | A subset of training examples processed together. |
| Epoch | One pass through the training dataset. |
| Optimiser state | Extra values maintained by an optimisation algorithm. |
| Activation memory | Memory used to store intermediate layer outputs during training. |
| Throughput | Amount of work processed in a unit of time. |

## Knowledge check

1. How many parameters does a dense layer contain?
2. Why is model-weight storage lower than total training memory?
3. How do batch size and epoch count affect the number of update steps?
4. Why can two models with similar parameter counts have different training times?
5. What should a first training experiment record?

### Answers

1. Input count multiplied by output count, plus one bias per output.
2. Training also needs gradients, activations, optimiser states and temporary buffers.
3. Steps per epoch are approximately the ceiling of dataset size divided by batch size; multiply by epochs.
4. They may have different operations, input shapes and hardware utilisation.
5. Data split, architecture, parameters, batch size, epochs, versions, hardware, fit time and validation result.

## Further reading

- [PyTorch: Performance tuning guide](https://pytorch.org/tutorials/recipes/recipes/tuning_guide.html)
- [PyTorch: CUDA semantics and memory](https://pytorch.org/docs/stable/notes/cuda.html)
- [Scikit-learn: Neural network models](https://scikit-learn.org/stable/modules/neural_networks_supervised.html)
