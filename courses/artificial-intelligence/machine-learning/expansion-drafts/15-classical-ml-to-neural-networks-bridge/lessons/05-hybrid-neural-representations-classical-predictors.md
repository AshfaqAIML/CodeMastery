---
lesson_id: MACHINE-LEARNING-EXP15-L05
title: "Hybrid Systems: Neural Representations with Classical Predictors"
chapter_id: MACHINE-LEARNING-EXP15
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 5
tags: "hybrid-models,embeddings,transfer-learning,frozen-encoder,classical-predictor"
---

# Hybrid Systems: Neural Representations with Classical Predictors

## Why this matters

It is tempting to imagine that a complete machine-learning system must use only one kind of model. In practice, a useful system can combine a neural feature extractor with a classical predictor, or combine a classical preprocessing stage with a neural model.

A neural encoder may convert an image, sentence or audio clip into a compact vector. A smaller model can then use that vector to predict a category, rank candidates or estimate a value. The encoder and predictor can be trained separately.

This design is useful when a pretrained model already represents the raw input well, while the task-specific dataset is too small to train a large network from scratch.

## Learning objectives

- Explain the role of a feature extractor and a downstream predictor.
- Describe frozen representations and embeddings.
- Identify when a classical model can be a useful downstream component.
- Explain the benefits and risks of separating representation learning from prediction.
- Use a fixed feature map followed by a classical classifier.

## Prerequisites

Complete Lesson 2 on feature representations. You should understand logistic regression, feature scaling and train/test separation.

## A two-part system

The first component converts raw data into a representation. The second component predicts from that representation.

For example:
- A pretrained image encoder converts each product photograph into a vector.
- A logistic regression or tree model uses the vector to classify the product type.
- A reviewer examines errors and adds examples for categories that are not well represented.

The embedding is not the final answer. It is a useful numerical description of the input for another task.

![A hybrid pipeline uses an encoder for representations and a separate predictor for the final task.](./05-hybrid-system-pipeline.svg)

## Frozen and trainable encoders

A **frozen encoder** is a feature extractor whose parameters do not change during the downstream task. It can be used to generate embeddings once and store them.

A trainable or fine-tuned encoder changes its parameters using the new task data. Fine-tuning can improve domain-specific performance, but it requires a more careful experiment and more compute.

A frozen representation offers practical advantages:
- Embeddings can be reused across several small downstream tasks.
- The final model may be cheap to train.
- The feature extractor can be versioned separately from the predictor.
- A simple predictor can be easier to inspect and deploy.

But a frozen encoder can be a poor match for a specialised domain. An embedding trained on ordinary photographs may not preserve subtle medical-image differences or industrial defects.

![One frozen embedding can be reused by several downstream predictors, provided the encoder version is recorded.](./05-frozen-representation-reuse.svg)

## A fixed feature map as a teaching example

The code below uses random Fourier features to approximate a nonlinear radial-basis feature map. This is not a neural encoder and it is not pretrained. It is a small demonstration of the two-stage design: transform inputs, then train a classical predictor on the transformed vectors.

A real system could replace the feature map with an image, text or audio encoder.

```bash
python -m pip install numpy scipy scikit-learn
```

```python
from sklearn.datasets import make_moons
from sklearn.kernel_approximation import RBFSampler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import balanced_accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_moons(
    n_samples=1600,
    noise=0.22,
    random_state=23,
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    stratify=y,
    random_state=42,
)

raw_linear = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=2000),
)

mapped_linear = make_pipeline(
    StandardScaler(),
    RBFSampler(
        gamma=1.5,
        n_components=150,
        random_state=42,
    ),
    LogisticRegression(max_iter=2000),
)

for name, model in [
    ("raw linear predictor", raw_linear),
    ("fixed map plus linear head", mapped_linear),
]:
    model.fit(X_train, y_train)
    score = balanced_accuracy_score(
        y_test,
        model.predict(X_test),
    )
    print(f"{name:28s} balanced accuracy: {score:.3f}")
```

With scikit-learn 1.8.0 and the fixed seed, the raw linear pipeline scores about 0.870 and the fixed map plus linear predictor about 0.950. The random map changes the input representation; it is not evidence that a neural encoder would achieve the same score.

## When a hybrid system makes sense

Consider a hybrid design when:
- A good pretrained encoder exists for the input type.
- The task-specific labelled dataset is limited.
- Embeddings can be computed once and reused.
- A small classical model meets latency and maintenance requirements.
- Several task-specific classifiers need to share the same representation.

Consider fine-tuning or training an encoder when:
- The pretrained representation misses important domain details.
- Enough labelled or self-supervised data is available.
- The project can support the additional compute and evaluation.
- A controlled experiment shows that changing the encoder adds value.

## Versioning and leakage

Treat the encoder as part of the model. Record its version, preprocessing rules, output dimensionality, normalisation and licence. If the encoder is fine-tuned, fit it using training data only. Do not generate an embedding using a model that was trained on evaluation labels or that incorporates future information unavailable at prediction time.

## Common mistakes

- **Treating an embedding as a prediction.** It is a representation that still needs interpretation or a downstream task.
- **Assuming frozen means universally suitable.** A fixed encoder may not capture the target domain.
- **Ignoring encoder versioning.** A new embedding model can change all downstream predictions.
- **Training the downstream model on leaked embeddings.** The feature extractor must respect the data split.
- **Assuming more components always help.** High-dimensional embeddings can add noise and cost.

## Practical exercise

A small company has 800 labelled product images but access to a large pretrained image encoder.

1. Draw a two-stage pipeline.
2. Explain why frozen embeddings may be a useful baseline.
3. Choose two downstream classical models.
4. State what would justify fine-tuning the encoder.
5. List the encoder and embedding details that must be versioned.

### Answer guidance

A frozen image encoder can create one vector per image; logistic regression and a tree-based model can act as downstream predictors. Fine-tuning is justified only if it improves a controlled validation result and the project can afford the added data, compute and maintenance requirements. Record encoder version, image preprocessing, vector dimensions and normalisation.

## Summary

A hybrid system separates representation learning from task prediction. A neural encoder can create embeddings that a classical model uses for classification or regression. Frozen representations reduce downstream training cost and can be reused, but their domain fit must be tested and the encoder must be versioned as part of the system.

## Key terminology

| Term | Meaning |
|---|---|
| Encoder | A model that transforms an input into an intermediate representation. |
| Embedding | A numerical vector representing an input. |
| Frozen encoder | An encoder whose parameters are not updated for the downstream task. |
| Fine-tuning | Updating pretrained model parameters using task-specific data. |
| Downstream predictor | The model that uses an embedding to produce a task output. |
| Hybrid system | A pipeline combining components from different model families. |

## Knowledge check

1. What does an encoder output?
2. What does frozen mean?
3. Why might a classical predictor be useful after a neural encoder?
4. What could make a pretrained embedding unsuitable?
5. Why should the encoder version be recorded?

### Answers

1. A transformed representation, often a vector.
2. Its parameters are not updated during the downstream task.
3. It may be cheaper, easier to train and sufficient for the available labelled data.
4. It may not preserve the details needed in the target domain.
5. Changing the encoder can change the feature values and therefore predictions.

## Further reading

- [PyTorch: Transfer learning tutorial](https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html)
- [Scikit-learn: Feature extraction](https://scikit-learn.org/stable/modules/feature_extraction.html)
- [Hugging Face: Feature extraction pipelines](https://huggingface.co/docs/transformers/main_classes/pipelines#transformers.FeatureExtractionPipeline)
