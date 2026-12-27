---
lesson_id: MACHINE-LEARNING-FOUNDATIONS-CH01-L03
title: "Training Machine Learning Models"
chapter_id: MACHINE-LEARNING-FOUNDATIONS-CH01
course_id: MACHINE-LEARNING-FOUNDATIONS
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 12
order: 3
tags: "machine-learning-foundations"
original_slug: "chapter-3-training-machine-learning-models"
---

**Summary.** In the previous chapter, you learned about datasets—the raw material that powers every Machine Learning system. Now imagine that you have collected a high-quality dataset containing thousands of examples. The next question is: How does a computer actually…
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you will be able to:
- Understand what training means in Machine Learning.
- Learn how a machine learns patterns from data.
- Understand the concepts of model, algorithm, and parameters.
- Differentiate between parameters and hyperparameters.
- Explain epochs, batches, and iterations.
- Understand what a loss function is and why it matters.
- Learn how optimization improves a model.
- Understand why more data often leads to better models.
- Differentiate between underfitting and overfitting.
- Learn industry best practices for model training.

---

# Training Machine Learning Models

## Learning Objectives

## Introduction

In the previous chapter, you learned about datasets—the raw material that powers every Machine Learning system.

Now imagine that you have collected a high-quality dataset containing thousands of examples.

The next question is:

How does a computer actually learn from this data?

This learning process is called training.

Training is the heart of Machine Learning. It is the stage where the model studies the data, discovers patterns, and adjusts itself so it can make accurate predictions on new, unseen examples.

In this chapter, you will learn how training works, what happens behind the scenes, and why concepts like epochs, batches, and loss are essential to building reliable Machine Learning models.

## What is Training?

Training is the process of teaching a Machine Learning model using a dataset.

During training, the model analyzes the examples in the dataset and gradually learns the relationships between the input features and the correct outputs.

### A simple definition is:

Training is the process in which a Machine Learning algorithm learns patterns from data by adjusting its internal parameters to reduce errors.

The goal of training is not to memorize the data, but to learn patterns that can be applied to new data.

## Real-World Analogy: Learning to Ride a Bicycle

Imagine a child learning to ride a bicycle.

On the first attempt, the child falls.

They adjust their balance and try again.

After many attempts, they gradually improve until they can ride confidently.

The child learns through practice and correction.

### A Machine Learning model learns in a similar way:

- It makes a prediction.

- It compares the prediction with the correct answer.

- It measures the error.

- It adjusts itself.

- It repeats the process many times.

## How Machines Learn

Let's consider a simple example.

### Suppose we have the following dataset:

### The model studies these examples and notices a pattern:

- Students who study more hours generally score higher marks.

It does not memorize each row individually.

Instead, it learns the relationship between study time and marks.

## Visual Diagram: The Learning Process

Training Dataset │ ▼Machine Learning Algorithm │ ▼Finds Patterns │ ▼Learns Relationships │ ▼Creates Trained Model

## What is a Machine Learning Model?

A Machine Learning model is the result of the training process.

Before training, the model knows nothing.

After training, it has learned patterns from the data and can make predictions.

Think of the algorithm as the teacher and the model as the student.

The teacher provides a way to learn, while the student stores what has been learned.

## Algorithm vs Model

Many beginners confuse these two terms.

## Pattern Learning

The goal of training is to discover useful patterns.

### For example:

The model learns that higher temperatures are often associated with higher ice cream sales.

This relationship is a pattern.

The better the pattern, the better the predictions.

## Model Parameters

A parameter is an internal value that the model learns during training.

These values determine how the model makes predictions.

You do not set parameters manually.

The algorithm automatically adjusts them while training.

Imagine adjusting the volume on a speaker until the sound is just right.

Similarly, the algorithm keeps adjusting its parameters until the predictions become more accurate.

## Hyperparameters

Hyperparameters are different.

These are settings that you choose before training begins.

### Examples include:

- Learning rate

- Number of epochs

- Batch size

- Number of decision trees (for some algorithms)

Unlike parameters, hyperparameters are not learned from the data.

## Parameters vs Hyperparameters

## Epoch

An epoch means one complete pass through the entire training dataset.

Suppose your dataset contains 1,000 examples.

If the model processes all 1,000 examples once, it has completed one epoch.

If it processes the entire dataset again, it has completed two epochs.

## Visual Diagram

DatasetExample 1Example 2Example 3...Example 1000↓One Complete Pass↓Epoch 1↓Repeat Again↓Epoch 2

## Why Multiple Epochs?

The first pass usually isn't enough.

Each new epoch allows the model to refine its understanding and improve its predictions.

However, too many epochs can lead to overfitting, which we will discuss shortly.

## Batch

Large datasets may contain millions of examples.

Processing them all at once can require too much memory.

Instead, the dataset is divided into batches.

### For example:

### Dataset Size = 10,000 samples

### Batch Size = 1,000

### The model processes:

### Batch 1

### ↓

### Batch 2

### ↓

### Batch 3

### ↓

...

### ↓

### Batch 10

This approach is faster and more memory-efficient.

## Iteration

An iteration is one update of the model's parameters.

One iteration usually occurs after processing one batch.

### For example:

### Dataset = 10,000 samples

### Batch Size = 1,000

### Number of Batches = 10

### Therefore:

- One epoch = 10 iterations

### If you train for 5 epochs:

- Total iterations = 50

## Relationship Between Epochs, Batches, and Iterations

Dataset↓Split into Batches↓Process One Batch↓One Iteration↓Process All Batches↓One Epoch

## Loss Function

The model makes predictions.

Some predictions are correct.

Some are wrong.

We need a way to measure how wrong the model is.

This measurement is called the loss.

A loss function calculates the difference between the predicted value and the actual value.

A smaller loss means better predictions.

## Real-World Analogy

Imagine throwing darts at a dartboard.

If your dart lands far from the center, your error is large.

If it lands close to the center, your error is small.

The goal is to reduce the distance from the center with each throw.

Training works the same way—the model tries to reduce its error after every prediction.

## Visual Diagram

Prediction↓Compare with Actual Value↓Calculate Error (Loss)↓Adjust Parameters↓Better Prediction↓Repeat

## Optimization

Optimization is the process of improving the model by reducing the loss.

Think of optimization as the model learning from its mistakes.

### After every prediction:

- Calculate the loss.

- Adjust the parameters.

- Make a new prediction.

- Repeat.

This process continues until the model performs well.

## Learning Rate

The learning rate determines how large each adjustment should be during optimization.

Imagine climbing down a hill while blindfolded.

If you take very large steps, you might overshoot the bottom.

If you take extremely small steps, it will take a long time to reach the bottom.

### Similarly:

- A very high learning rate may cause unstable learning.

- A very low learning rate may make training very slow.

Finding a suitable learning rate is an important part of model development.

## Why More Data Usually Helps

Suppose you want to learn English.

### Which would help more?

- Reading one page.

- Reading fifty books.

Most people would improve by reading more books because they are exposed to more vocabulary and examples.

Machine Learning models also benefit from seeing more diverse, high-quality examples.

However, more poor-quality data does not necessarily improve performance.

## Underfitting

Underfitting occurs when the model has not learned enough from the training data.

It performs poorly on both training data and new data.

### Example:

Trying to predict house prices using only one feature when many important factors exist.

## Signs of Underfitting

- Low training accuracy

- Low testing accuracy

- Model is too simple

- High error

## Overfitting

Overfitting occurs when the model memorizes the training data instead of learning general patterns.

It performs very well on training data but poorly on new data.

## Real-World Analogy

Imagine a student who memorizes the answers to last year's exam instead of understanding the concepts.

If the final exam contains different questions, the student struggles.

The student has memorized, not learned.

An overfitted model behaves the same way.

## Visual Comparison

UnderfittingTraining Accuracy LowTesting Accuracy Low↓Model Too Simple----------------------------Good FitTraining Accuracy HighTesting Accuracy High↓Learns Patterns----------------------------OverfittingTraining Accuracy Very HighTesting Accuracy Low↓Memorizes Data

## Comparison Table

## Complete Training Workflow

Collect Dataset │ ▼Initialize Model │ ▼Make Predictions │ ▼Calculate Loss │ ▼Update Parameters │ ▼Repeat for Many Epochs │ ▼Trained Model

## Python Example: Training Your First Machine Learning Model

```py
import pandas as pdfrom sklearn.linear_model import LinearRegression# Create a simple datasetdata = { "Hours": [2, 4, 6, 8], "Marks": [45, 60, 78, 92]}df = pd.DataFrame(data)# Features (input)X = df[["Hours"]]# Label (output)y = df["Marks"]# Create the modelmodel = LinearRegression()# Train the modelmodel.fit(X, y)print("Training Complete!")
```

## Line-by-Line Explanation

```py
import pandas as pd
```

Imports the Pandas library for working with tabular data.

### from sklearn.linear_model import LinearRegression

Imports the Linear Regression algorithm from Scikit-learn.

```py
data = {...}
```

Creates a small dataset containing study hours and marks.

### df = pd.DataFrame(data)

Converts the dictionary into a Pandas DataFrame.

### X = df[["Hours"]]

Selects the input feature (Hours).

### y = df["Marks"]

Selects the target variable (Marks).

### model = LinearRegression()

Creates an empty Linear Regression model. At this stage, the model has not learned anything.

### model.fit(X, y)

This is the training step. The fit() method teaches the model by finding the relationship between the number of hours studied and the marks obtained.

```py
print("Training Complete!")
```

Displays a message indicating that the model has finished learning from the data.

## Mini Exercises

- Explain the difference between an algorithm and a model.

- Describe what happens during training in your own words.

- If a dataset has 5,000 samples and the batch size is 500, how many iterations are in one epoch?

- Explain why a model with very low loss is generally better than one with high loss.

- Draw the complete training workflow from memory.

## Common Beginner Mistakes

- Believing that training means memorizing the dataset.

- Confusing parameters with hyperparameters.

- Thinking that more epochs always improve performance.

- Ignoring the loss value during training.

- Assuming more data always leads to better models, regardless of quality.

- Evaluating the model before training is complete.

## Best Practices

- Use clean and representative training data.

- Monitor the loss during training to ensure the model is learning.

- Start with simple models before trying complex ones.

- Choose a suitable number of epochs to avoid underfitting or overfitting.

- Experiment with hyperparameters to improve model performance.

- Validate your model using unseen data before deployment.

## Interview Questions

- What is model training in Machine Learning?

- What is the difference between an algorithm and a trained model?

- What are model parameters?

- What are hyperparameters? Give three examples.

- Define an epoch.

- What is a batch?

- What is an iteration?

- What is a loss function, and why is it important?

- Explain the concept of optimization in Machine Learning.

- What is the difference between underfitting and overfitting?

## Quick Quiz

### What is the primary goal of training a Machine Learning model?

### A. To install Python

### B. To learn patterns from data

### C. To clean the dataset

### D. To create a CSV file

### Answer: B

### Which term refers to one complete pass through the training dataset?

### A. Batch

### B. Epoch

### C. Feature

### D. Label

### Answer: B

### A batch is:

### A. The entire dataset

### B. A small subset of the dataset processed at one time

### C. A type of algorithm

### D. A prediction result

### Answer: B

### Which statement best describes overfitting?

A. The model is too simple to learn patterns.

B. The model memorizes the training data and performs poorly on unseen data.

C. The model has not been trained.

D. The model uses too little memory.

### Answer: B

### What does a loss function measure?

### A. The size of the dataset

### B. The amount of memory used

### C. The difference between predicted and actual values

### D. The number of features

### Answer: C

## Chapter Summary

In this chapter, you learned how Machine Learning models are trained using data. You explored the relationship between algorithms and models, understood how models learn patterns by adjusting their parameters, and examined key concepts such as epochs, batches, iterations, loss functions, optimization, and learning rates. You also learned why high-quality data is essential for successful training and how too little learning leads to underfitting, while excessive learning can cause overfitting.

With this knowledge, you now understand the core process that transforms raw data into a trained Machine Learning model capable of making predictions.

You will learn about model evaluation, generalization, confusion matrices, classification metrics, regression metrics, and how to measure the performance of Machine Learning models before using them in real-world applications.

## Key Takeaways (recorded)

- In the next chapter, we will answer another important question:
- How do we know whether a trained model is actually good?

