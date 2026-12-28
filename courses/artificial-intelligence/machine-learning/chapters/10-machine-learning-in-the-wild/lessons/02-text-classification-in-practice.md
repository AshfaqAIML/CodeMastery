---
lesson_id: MACHINE-LEARNING-CH10-L02
title: "Text Classification in Practice"
chapter_id: MACHINE-LEARNING-CH10
course_id: MACHINE-LEARNING
status: completed
order: 2
---

# Text Classification in Practice

## Lesson Overview

An email service must decide whether a message belongs in the spam folder or the normal inbox. A support team may need to route incoming messages to billing, technical support or delivery. These are examples of **text classification**: using the words in a piece of text to predict a category.

In Chapter 4, you learned the basic idea of classification. Here you will apply it to real text. The important change is that a model cannot directly understand a paragraph as a human does. We first convert the text into numerical features, then train a classifier.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain how a text classifier turns words into numerical features.
- Describe tokens, bag-of-words and TF-IDF in simple language.
- Build a complete spam-versus-ham classifier using a text pipeline.
- Evaluate the classifier with a held-out test set and class-aware measures.
- Inspect false positives and false negatives.
- Explain limitations such as changing language, new spam patterns and misleading shortcuts.

## What Is Text Classification?

Text classification assigns a category to a text document. A document might be one SMS message, email, product review, support ticket or news article.

Examples include:

- Spam or ham (a legitimate message).
- Positive or negative product review.
- Billing, delivery or technical-support ticket.
- Topic categories such as sports, science or finance.

Think of a mailroom worker sorting letters into labelled trays. A text classifier performs a similar sorting task, but it learns patterns from examples that already have labels.

## Convert Words into Numbers

Most traditional machine-learning classifiers expect a numerical table. Text is not a fixed-width numerical table, so it must be transformed.

### Tokens

A **token** is a piece of text treated as one unit, often a word or part of a word. For example, the sentence “Your parcel has arrived” may be split into the tokens “your”, “parcel”, “has” and “arrived”.

Punctuation, capital letters, URLs, numbers, emojis and spelling variations can carry useful information. Text cleaning should be based on the task, not on the assumption that every unusual symbol is noise.

### Bag of Words

A **bag-of-words** representation counts the words that occur in each document. It ignores much of the original word order, so “dog bites person” and “person bites dog” may look similar to a simple word-count model.

The method is often a useful baseline for short messages because it is simple and easy to inspect. It cannot fully capture meaning, sarcasm or context.

### TF-IDF

**Term Frequency–Inverse Document Frequency**, usually shortened to TF-IDF, gives a higher weight to terms that are important in one document but not common throughout the whole collection.

A word that appears in nearly every message may provide little help in separating spam from normal messages. A word or phrase that appears more often in one class may help the classifier.

Scikit-learn's TfidfVectorizer learns the vocabulary and document-frequency weights from the training text. These learned values must not be calculated using the final test messages.

![Text classification converts messages to TF-IDF features before a classifier makes a prediction](./02-text-classification-pipeline.svg)

## Complete Example: SMS Spam Classification

We will use the UCI SMS Spam Collection. It contains 5,574 English SMS messages labelled as ham or spam. The original collection is a research dataset, not a representative sample of every modern messaging app or language.

Install the required packages:

~~~bash
python -m pip install ucimlrepo pandas scikit-learn
~~~

Run the following example while connected to the internet for the initial dataset retrieval:

~~~python
import pandas as pd

from ucimlrepo import fetch_ucirepo
from sklearn.dummy import DummyClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics import (
    accuracy_score,
    average_precision_score,
    classification_report,
    confusion_matrix
)
from sklearn.model_selection import (
    StratifiedKFold,
    cross_val_score,
    train_test_split
)
from sklearn.pipeline import Pipeline
from sklearn.svm import LinearSVC

# Download the UCI SMS Spam Collection.
dataset = fetch_ucirepo(id=228)

# The dataset contains one text feature and one target label.
messages = dataset.data.features.iloc[:, 0].astype(str)
labels = dataset.data.targets.iloc[:, 0].astype(str).str.lower()

print("Number of messages:", len(messages))
print("Label counts:")
print(labels.value_counts())

# Split before learning the vocabulary or IDF values.
X_train, X_test, y_train, y_test = train_test_split(
    messages,
    labels,
    test_size=0.20,
    stratify=labels,
    random_state=42
)

# A simple reference: predict the most common training label.
baseline = DummyClassifier(strategy="most_frequent")

# Text vectorisation and classification are fitted together.
text_model = Pipeline(
    steps=[
        (
            "tfidf",
            TfidfVectorizer(
                lowercase=True,
                ngram_range=(1, 2),
                min_df=2,
                max_df=0.98,
                sublinear_tf=True
            )
        ),
        (
            "classifier",
            LinearSVC(class_weight="balanced")
        )
    ]
)

# Use the same development folds for a fair cross-validation estimate.
cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)

baseline_scores = cross_val_score(
    baseline,
    X_train,
    y_train,
    cv=cv,
    scoring="f1_macro"
)

model_scores = cross_val_score(
    text_model,
    X_train,
    y_train,
    cv=cv,
    scoring="f1_macro"
)

print("Baseline mean CV macro F1:", round(baseline_scores.mean(), 3))
print("Text model mean CV macro F1:", round(model_scores.mean(), 3))

# Fit on all development messages and evaluate on the held-out test set.
text_model.fit(X_train, y_train)
predictions = text_model.predict(X_test)

print("\nTest accuracy:", round(accuracy_score(y_test, predictions), 3))
print("\nConfusion matrix (labels: ham, spam):")
print(confusion_matrix(y_test, predictions, labels=["ham", "spam"]))

print("\nClass-level report:")
print(
    classification_report(
        y_test,
        predictions,
        labels=["ham", "spam"],
        zero_division=0
    )
)

# Inspect a few mistakes without changing the test-based result.
errors = pd.DataFrame({
    "message": X_test.reset_index(drop=True),
    "actual": y_test.reset_index(drop=True),
    "predicted": pd.Series(predictions)
})

errors = errors[errors["actual"] != errors["predicted"]]
print("\nNumber of misclassified test messages:", len(errors))
print(errors[["actual", "predicted"]].head(5).to_string(index=False))
~~~

The cross-validation and test scores depend on the library versions and exact dataset release. Do not copy a score from another run as a guaranteed result. Keep the class-level report and inspect the mistakes, especially messages incorrectly sent to spam.

### What the Pipeline Protects

The pipeline fits TF-IDF and the classifier together. During cross-validation, each fold learns its vocabulary and word weights using only the training part of that fold. The validation messages are transformed using those already learned values.

If you created a vocabulary using all messages before splitting, test information would influence development. The test result would no longer be a clean final evaluation.

## Interpret the Errors

For a spam filter, the two main mistakes have different consequences:

- **False positive:** A legitimate message is labelled spam and may be hidden from the user.
- **False negative:** A spam message is labelled ham and reaches the inbox.

A high overall accuracy does not reveal whether the filter is making too many false positives. Inspect precision and recall for the spam class, along with the confusion matrix. The acceptable balance depends on the user and the product.

A support-ticket classifier has a different cost structure. Misrouting a billing question might delay a refund, while misrouting a technical question might delay a repair. The organisation should define the important error before selecting a threshold or metric.

## Inspect Mistakes Instead of Guessing

Look at examples the model got wrong. Ask:

- Was the label itself correct?
- Does the message contain a word or phrase that appears in both classes?
- Is the message too short to provide enough context?
- Does it use a new spelling, abbreviation, language or emoji?
- Is a legitimate message quoting a spam message?
- Does the model rely on a shortcut such as a phone number or a particular sender format?

Error review can reveal data-quality problems and missing examples. Do not add test messages to training simply because the model made a mistake on them. Use a separate development process and keep the final test set untouched.

## Why a Simple Text Model Has Limits

TF-IDF and a linear classifier are useful starting points, but they have limitations:

- Word counts do not reliably understand sarcasm or long-range meaning.
- A phrase may have different meanings in different contexts.
- New spam campaigns change wording and links.
- A model trained on English messages may perform poorly on Urdu, Kashmiri or other languages.
- The same word can mean something different across communities or products.
- A message can be harmful even if it is not classified as spam.

A text classifier should be monitored after deployment. Review language coverage, class-level errors, false positives, false negatives, and changes in the kinds of messages users send.

## Common Mistakes

- **Vectorising before splitting:** The vocabulary and IDF weights can learn from test data.
- **Reporting accuracy only:** Class imbalance may hide the errors users care about.
- **Assuming every token is meaningful:** Some features may be accidental shortcuts.
- **Removing all punctuation and numbers automatically:** These can be useful signals in certain message types.
- **Ignoring language differences:** A classifier trained on English cannot be assumed to work for another language.
- **Treating the UCI result as a modern universal spam filter:** The dataset represents a specific collection and period.
- **Ignoring false positives:** A legitimate message sent to spam can be more harmful than a harmless spam message reaching the inbox in some contexts.

## Practical Exercise

Build a text classifier for customer-support tickets.

1. Collect a permitted dataset with at least three labels, such as billing, delivery and technical support.
2. Record the source and the meaning of each label.
3. Split the examples before fitting the text vectoriser.
4. Build a Pipeline with TF-IDF and a classifier.
5. Compare with a majority-class baseline.
6. Report a confusion matrix and class-level precision and recall.
7. Inspect at least ten wrong predictions.
8. Describe how you would monitor the classifier when new ticket types appear.

### Answer Guidance

Use the same split and metric for the baseline and candidate. Keep text vectorisation inside the pipeline. The confusion matrix can show whether billing tickets are repeatedly sent to delivery support. If an important category has poor recall, collect representative labelled examples and investigate the wording. Keep a final test set separate from model changes.

## Knowledge Check

1. What is a token?
2. What information does a bag-of-words representation keep and lose?
3. What does TF-IDF do?
4. Why must TfidfVectorizer be fitted only on training data?
5. Why is the vectoriser placed inside a Pipeline?
6. What is a false positive in a spam filter?
7. Why should you inspect misclassified messages?
8. Why can an English spam classifier fail on another language?

## Summary

Text classification converts documents into numerical features before training a classifier. TF-IDF is a useful way to represent words and phrases, while a pipeline keeps the learned vocabulary and weights inside the training process. Evaluate a text classifier with a baseline, class-level metrics and careful error review. Language, context and changing vocabulary all create limitations that must be monitored.

## Key Terminology

- **Text classification:** Predicting a category from text.
- **Document:** One text example, such as a message or support ticket.
- **Token:** A word or other unit extracted from text.
- **Bag of words:** A representation that records which words or counts occur in a document, without preserving full word order.
- **TF-IDF:** A weighting method that reduces the influence of terms that occur in many documents.
- **Vocabulary:** The set of tokens learned by a text vectoriser.
- **TfidfVectorizer:** A scikit-learn transformer that converts documents into TF-IDF features.
- **Pipeline:** A sequence that fits text preparation and classification as one model.
- **Ham:** A legitimate, non-spam message.
- **False positive:** A legitimate message incorrectly labelled as spam.
- **False negative:** A spam message incorrectly labelled as legitimate.
- **Data drift:** A change in the input data patterns over time.

## Further Reading

- [UCI Machine Learning Repository: SMS Spam Collection](https://archive.ics.uci.edu/dataset/228/sms+spam+collection).
- [Scikit-learn: Text feature extraction](https://scikit-learn.org/stable/modules/feature_extraction.html).
- [Scikit-learn: TfidfVectorizer API](https://scikit-learn.org/stable/modules/generated/sklearn.feature_extraction.text.TfidfVectorizer.html).
- [Scikit-learn: Text classification pipeline example](https://scikit-learn.org/stable/auto_examples/model_selection/plot_grid_search_text_feature_extraction.html).
