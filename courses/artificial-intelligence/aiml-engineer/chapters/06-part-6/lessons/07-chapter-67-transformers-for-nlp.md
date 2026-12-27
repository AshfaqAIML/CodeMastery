---
lesson_id: AIML-ENGINEER-CH06-L07
title: "Transformers for NLP"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 26
order: 7
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-67-transformers-for-nlp"
---

**Summary.** ================================================
**Prerequisites.** None recorded.

---

# Transformers for NLP

================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Explain the BERT architecture and how masked language modeling works

- Distinguish pre-training from fine-tuning and understand why this paradigm changed NLP

- Understand Sentence-BERT and how it produces meaningful sentence embeddings

- Compare RoBERTa, DistilBERT, and ALBERT and know when to choose each

- Explain the GPT architecture and how it differs fundamentally from BERT

- Understand T5 and how it reframes every NLP task as text-to-text

- Use the HuggingFace Transformers library confidently for real tasks

- Fine-tune BERT for a text classification task end to end

### Introduction

Every chapter before this one built toward a single destination: the Transformer. You have already seen the self-attention mechanism and the encoder-decoder architecture in Part 8. This chapter takes that architecture and shows how it was specialized into two major families that reshaped NLP — and eventually all of AI.

BERT proved that a transformer encoder, pre-trained on massive unlabeled text, could be fine-tuned for almost any language understanding task with only a small labeled dataset. GPT proved that a transformer decoder, trained simply to predict the next word, could generate coherent text and eventually reason, converse, and follow instructions.

Understanding both families deeply is non-negotiable for any AI/ML engineer in 2026. RAG systems, chatbots, search engines, content moderation, and every LLM API you will ever call trace their architecture directly back to the ideas in this chapter.

### BERT Architecture Deep Dive

BERT stands for Bidirectional Encoder Representations from Transformers, introduced by Google in 2018. Its core insight was that most NLP tasks benefit from understanding a word using context from both directions — the words before it and the words after it — rather than only reading left to right.

### Why Bidirectionality Matters

Consider the sentence: "The bank raised interest rates after the river bank flooded."

To understand the first "bank," a purely left-to-right model only has "The" as context. A bidirectional model sees the entire sentence, including "interest rates" appearing after it and "river... flooded" appearing later, allowing it to correctly disambiguate the two different meanings of "bank."

### Architecture Overview

BERT uses only the encoder half of the original Transformer architecture (from Part 8, Chapter 58). It stacks multiple encoder layers, each containing multi-head self-attention followed by a feedforward network, with residual connections and layer normalization throughout.

Input: [CLS] The bank raised rates [SEP]
         │
         ▼
   Token Embeddings + Segment Embeddings + Position Embeddings
         │
         ▼
   Transformer Encoder Layer 1  (Self-Attention + FFN)
         │
   Transformer Encoder Layer 2
         │
        ...
         │
   Transformer Encoder Layer 12  (BERT-base)
         │
         ▼
   Contextual Embeddings for every token

BERT-base: 12 encoder layers, 12 attention heads, 768 hidden dimensions, ~110 million parameters. BERT-large: 24 encoder layers, 16 attention heads, 1024 hidden dimensions, ~340 million parameters.

### Input Representation

BERT combines three embeddings for every input token:

- Token embeddings — the meaning of the subword token itself (using WordPiece tokenization)

- Segment embeddings — which sentence the token belongs to (Sentence A or Sentence B), used for tasks involving sentence pairs

- Position embeddings — where the token sits in the sequence, since self-attention has no inherent sense of order

from transformers import BertTokenizer

tokenizer = BertTokenizer.from_pretrained("bert-base-uncased")

text = "The bank raised interest rates."
encoded = tokenizer(text, return_tensors="pt")

print(encoded["input_ids"])
print(tokenizer.convert_ids_to_tokens(encoded["input_ids"][0]))
# ['[CLS]', 'the', 'bank', 'raised', 'interest', 'rates', '.', '[SEP]']

The special tokens matter:

- [CLS] — placed at the start of every input; its final hidden state is used as an aggregate sequence representation for classification tasks

- [SEP] — separates sentences (used in sentence-pair tasks like question answering) and marks the end of input

### Pre-training and Fine-tuning

This two-stage paradigm is the single most important idea in modern NLP, and it is worth understanding deeply because it applies equally to LLMs in Part 11.

### Pre-training

BERT is pre-trained on massive unlabeled text corpora (English Wikipedia + BooksCorpus, roughly 3.3 billion words) using two self-supervised objectives:

Masked Language Modeling (MLM). Randomly mask 15% of input tokens and train the model to predict the original token using bidirectional context.

Input:  The [MASK] raised interest rates after the meeting.
Target: The bank raised interest rates after the meeting.

Of the masked 15%: 80% are replaced with [MASK], 10% are replaced with a random token, and 10% are left unchanged. This mixture prevents the model from simply learning to recognize the [MASK] token and ignoring everything else, and forces it to build a genuine contextual representation of every token.

Next Sentence Prediction (NSP). Given two sentences A and B, predict whether B actually follows A in the original text, or is a random sentence. This was intended to help the model understand relationships between sentences (useful for tasks like question answering), though later research (RoBERTa) showed this objective contributes less than originally believed.

### Fine-tuning

After pre-training, BERT already "understands" language broadly. Fine-tuning adapts this general understanding to a specific downstream task using a much smaller labeled dataset — often just thousands of examples instead of billions of words.

Pre-trained BERT (general language understanding)
         │
         ▼
  Add a small task-specific head (1-2 layers)
         │
         ▼
  Fine-tune ALL parameters on labeled task data
         │
         ▼
  Task-specific BERT (e.g., sentiment classifier)

This is dramatically more efficient than training a model from scratch for every task — the expensive part (learning language itself) happens once, and adapting it to a new task takes hours instead of weeks.

### Why This Paradigm Changed NLP

Before BERT, most NLP systems required task-specific architectures and large labeled datasets built from scratch. BERT showed that a single pre-trained model could achieve state-of-the-art results across eleven different NLP benchmarks with only minor architectural changes and modest fine-tuning data. This established "pre-train then fine-tune" as the default strategy — the same strategy that underlies GPT, T5, and every modern LLM.

### Sentence-BERT

Raw BERT is poor at producing sentence-level embeddings for similarity comparison. Averaging BERT's token embeddings, or using the [CLS] token directly, produces embeddings that perform worse than simple word-embedding-based approaches (like averaging GloVe vectors) on semantic similarity tasks.

### The Problem Sentence-BERT Solves

To find the most similar pair among 10,000 sentences using raw BERT, you would need to feed every possible pair through the full BERT model — roughly 50 million inference passes, taking hours or days. This is impractical for real-world search, clustering, or RAG retrieval systems.

### The Sentence-BERT Solution

Sentence-BERT (SBERT) fine-tunes BERT using a siamese network structure: two identical BERT encoders (sharing weights) process two sentences independently, producing two fixed-size embeddings. A pooling layer (typically mean pooling over token embeddings) converts BERT's variable-length output into a single fixed-size vector.

Sentence A ──► BERT ──► Mean Pooling ──► Embedding A ──┐
                                                          ├──► Cosine Similarity
Sentence B ──► BERT ──► Mean Pooling ──► Embedding B ──┘

Once trained, computing sentence embeddings requires only one forward pass per sentence. Comparing 10,000 sentences drops from ~50 million BERT inference passes to just 10,000, with similarity computed via simple cosine similarity between pre-computed vectors.

```py
from sentence_transformers import SentenceTransformer
from sentence_transformers.util import cos_sim

model = SentenceTransformer("all-MiniLM-L6-v2")

sentences = [
    "The stock market rallied after the earnings report.",
    "Shares surged following strong quarterly results.",
    "The chef prepared a delicious pasta dish."
]

embeddings = model.encode(sentences)

similarity_01 = cos_sim(embeddings[0], embeddings[1])
similarity_02 = cos_sim(embeddings[0], embeddings[2])

print(f"Similarity (finance vs finance): {similarity_01.item():.4f}")
print(f"Similarity (finance vs cooking): {similarity_02.item():.4f}")
```

This is the exact mechanism behind embedding models used in every RAG pipeline you will build in Part 11 — Sentence-BERT and its successors (BGE, E5, text-embedding-3) all use this siamese fine-tuning approach.

### RoBERTa, DistilBERT, and ALBERT

BERT sparked a wave of follow-up models, each addressing a different limitation.

### RoBERTa (Robustly Optimized BERT Pretraining Approach)

Facebook AI showed that BERT was significantly undertrained. RoBERTa uses the identical architecture but changes the training recipe:

- Removes the Next Sentence Prediction objective entirely (found to add little value)

- Trains on 10x more data (160GB vs 16GB) for far longer

- Uses dynamic masking (different tokens masked each epoch, rather than fixed masks applied once during preprocessing)

- Uses much larger batch sizes

Result: RoBERTa consistently outperforms BERT on downstream benchmarks with the same architecture, purely from better training.

### DistilBERT (Distilled BERT)

DistilBERT uses knowledge distillation to compress BERT into a smaller, faster model. A smaller "student" model is trained to mimic the output probability distributions of the full "teacher" BERT model, not just the hard labels.

- 40% fewer parameters than BERT-base (66M vs 110M)

- 60% faster inference

- Retains ~97% of BERT's language understanding performance on benchmark tasks

This is the model of choice when latency or deployment cost matters more than squeezing out the last percentage point of accuracy — a common tradeoff in production systems.

### ALBERT (A Lite BERT)

ALBERT reduces BERT's parameter count through two architectural changes rather than distillation:

- Factorized embedding parameterization — decouples the size of the vocabulary embedding from the size of the hidden layers, using a smaller embedding dimension projected up to the hidden dimension

- Cross-layer parameter sharing — all encoder layers share the same weights, dramatically reducing total parameters

ALBERT achieves comparable or better accuracy than BERT with far fewer parameters, though inference speed is not necessarily faster (the same computation still happens per layer, just with shared weights).

### Comparison Table

### GPT Architecture Deep Dive

While BERT uses the transformer encoder, GPT (Generative Pre-trained Transformer) uses the transformer decoder — and this single architectural choice leads to fundamentally different capabilities.

### Decoder-Only Architecture

Input:  "The bank raised"
          │
          ▼
   Token + Position Embeddings
          │
          ▼
   Masked Self-Attention Layer 1   (can only see PAST tokens)
          │
   Masked Self-Attention Layer 2
          │
         ...
          │
   Masked Self-Attention Layer N
          │
          ▼
   Predict next token: "interest"

### Causal (Masked) Self-Attention

GPT uses causal masking in its self-attention: each token can only attend to itself and tokens before it, never tokens after it. This is enforced by masking out (setting to negative infinity before softmax) all attention scores pointing to future positions.

```py
import torch

def causal_mask(seq_len):
    """
    Creates a mask that prevents a position from attending to future positions.
    Upper triangular positions are masked with -inf before softmax.
    """
    mask = torch.triu(torch.ones(seq_len, seq_len), diagonal=1)
    mask = mask.masked_fill(mask == 1, float('-inf'))
    return mask

seq_len = 5
mask = causal_mask(seq_len)
print(mask)
# Row i can only attend to columns 0...i (no future positions)
```

This causal structure is exactly why GPT is naturally suited to generation: at inference time, the model predicts one token at a time, appends it to the sequence, and repeats — each new prediction only ever depends on what has already been generated, never on future tokens it hasn't produced yet.

### BERT vs GPT: The Fundamental Difference

### Why GPT Scaled So Well

GPT's training objective — simply predict the next token — requires no labeled data of any kind. Any text on the internet becomes training data automatically. This made it trivial to scale training data far beyond what BERT-style objectives typically used, and this scalability, combined with the decoder architecture's natural fit for generation, is what led directly to GPT-2, GPT-3, GPT-4, and the modern LLM landscape covered in Part 11.

### T5 and Seq2Seq Models

T5 (Text-to-Text Transfer Transformer) takes a different unifying approach: instead of choosing encoder-only or decoder-only, it uses the full encoder-decoder architecture from the original Transformer paper, and reframes every NLP task as converting input text to output text.

### The Text-to-Text Framework

Translation:      Input: "translate English to German: The house is big"
                  Output: "Das Haus ist groß"

Classification:   Input: "sentiment: This movie was fantastic!"
                  Output: "positive"

Summarization:    Input: "summarize: <long article text>"
                  Output: "<short summary>"

Question Answer:  Input: "question: What is the capital of France? context: ..."
                  Output: "Paris"

Every task — classification, translation, summarization, question answering — is expressed as plain text in, plain text out. This unification means a single model architecture, a single training procedure, and a single loss function (cross-entropy over generated tokens) can be applied to virtually any NLP task, simply by changing the text prefix and target format.

### Architecture

T5 uses a standard encoder-decoder transformer: the encoder processes the input text bidirectionally (like BERT), and the decoder generates the output text autoregressively (like GPT), with cross-attention connecting the two.

from transformers import T5Tokenizer, T5ForConditionalGeneration

tokenizer = T5Tokenizer.from_pretrained("t5-small")
model = T5ForConditionalGeneration.from_pretrained("t5-small")

input_text = "summarize: The quarterly earnings report showed a 15% increase in revenue, driven primarily by strong performance in the cloud computing division, while the hardware segment saw a modest decline due to supply chain constraints."

input_ids = tokenizer(input_text, return_tensors="pt").input_ids
output_ids = model.generate(input_ids, max_length=30)

summary = tokenizer.decode(output_ids[0], skip_special_tokens=True)
print(summary)

### When to Choose Each Architecture Family

### HuggingFace Transformers Library

HuggingFace's transformers library is the industry-standard interface for working with every model family in this chapter. It provides a consistent API across thousands of pre-trained models.

### The Pipeline API (Fastest Path to Results)

```py
from transformers import pipeline

# Sentiment analysis — model, tokenizer, and pre/post-processing all handled automatically
classifier = pipeline("sentiment-analysis")
result = classifier("The new product launch exceeded all our expectations!")
print(result)
# [{'label': 'POSITIVE', 'score': 0.9998}]

# Named Entity Recognition
ner = pipeline("ner", grouped_entities=True)
entities = ner("Sundar Pichai is the CEO of Google, based in Mountain View.")
for entity in entities:
    print(f"{entity['word']}: {entity['entity_group']} ({entity['score']:.2f})")

# Text generation
generator = pipeline("text-generation", model="gpt2")
output = generator("The future of artificial intelligence is", max_length=30, num_return_sequences=1)
print(output[0]["generated_text"])

# Zero-shot classification — classify into arbitrary labels without fine-tuning
zero_shot = pipeline("zero-shot-classification")
result = zero_shot(
    "This new smartphone has an incredible camera and battery life.",
    candidate_labels=["technology", "sports", "politics", "cooking"]
)
print(result["labels"][0], result["scores"][0])
```

### Working with Models and Tokenizers Directly

The pipeline API is convenient but hides details. Production code typically works with the underlying model and tokenizer directly for full control.

```py
from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch

model_name = "distilbert-base-uncased-finetuned-sst-2-english"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(model_name)

text = "I was disappointed with the customer service experience."

inputs = tokenizer(text, return_tensors="pt", truncation=True, padding=True)

with torch.no_grad():
    outputs = model(**inputs)

probabilities = torch.softmax(outputs.logits, dim=-1)
predicted_class = torch.argmax(probabilities, dim=-1).item()

labels = model.config.id2label
print(f"Prediction: {labels[predicted_class]}")
print(f"Confidence: {probabilities[0][predicted_class]:.4f}")
```

The Auto* classes (AutoTokenizer, AutoModel, AutoModelForSequenceClassification, etc.) automatically detect the correct architecture from the model name or checkpoint, making code portable across different model families without changing a line beyond the model name string.

### Fine-tuning BERT for Classification

This is the canonical fine-tuning workflow every AI/ML engineer should be able to write from memory.

```py
from transformers import (
    AutoTokenizer, AutoModelForSequenceClassification,
    TrainingArguments, Trainer
)
from datasets import load_dataset
import numpy as np
import evaluate

# --- Load Data ---
dataset = load_dataset("imdb")   # Binary sentiment classification dataset

# --- Load Tokenizer and Model ---
model_name = "bert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=2)

# --- Tokenize the Dataset ---
def tokenize_function(examples):
    return tokenizer(examples["text"], truncation=True, padding="max_length", max_length=256)

tokenized_datasets = dataset.map(tokenize_function, batched=True)

train_dataset = tokenized_datasets["train"].shuffle(seed=42).select(range(2000))
eval_dataset = tokenized_datasets["test"].shuffle(seed=42).select(range(500))

# --- Define Evaluation Metric ---
accuracy_metric = evaluate.load("accuracy")

def compute_metrics(eval_pred):
    logits, labels = eval_pred
    predictions = np.argmax(logits, axis=-1)
    return accuracy_metric.compute(predictions=predictions, references=labels)

# --- Training Configuration ---
training_args = TrainingArguments(
    output_dir="./bert-sentiment-results",
    eval_strategy="epoch",
    save_strategy="epoch",
    learning_rate=2e-5,
    per_device_train_batch_size=16,
    per_device_eval_batch_size=16,
    num_train_epochs=3,
    weight_decay=0.01,
    load_best_model_at_end=True,
    metric_for_best_model="accuracy",
    logging_steps=50,
)

# --- Train ---
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    eval_dataset=eval_dataset,
    compute_metrics=compute_metrics,
)

trainer.train()

# --- Evaluate ---
results = trainer.evaluate()
print(f"Final accuracy: {results['eval_accuracy']:.4f}")

# --- Save the fine-tuned model ---
trainer.save_model("./bert-sentiment-finetuned")
tokenizer.save_pretrained("./bert-sentiment-finetuned")

# --- Inference with the fine-tuned model ---
from transformers import pipeline
classifier = pipeline("sentiment-analysis", model="./bert-sentiment-finetuned")
print(classifier("This movie completely blew me away, incredible acting."))
```

### Key Fine-tuning Hyperparameters to Understand

### Common Mistakes

Using a learning rate meant for training from scratch. Fine-tuning pre-trained transformers requires learning rates 10-100x smaller (2e-5 vs 2e-3) than training from random initialization. Using a large learning rate destroys the pre-trained representations within the first few steps ("catastrophic forgetting").

Forgetting to freeze or handle the classification head correctly. When loading a pre-trained model for a new number of classes, the final classification layer is randomly initialized and must be trained; this is handled automatically by AutoModelForSequenceClassification, but engineers sometimes mistakenly load architectures that do not match their task.

Averaging BERT's raw token embeddings for sentence similarity. This produces poor results (sometimes worse than simple word averaging) because BERT was never trained with a sentence-level similarity objective. Always use Sentence-BERT or another embedding model explicitly trained for this purpose.

Ignoring the causal masking difference when adapting techniques between BERT and GPT. Padding strategies, attention masks, and generation logic differ meaningfully between encoder-only and decoder-only models; code copied from a BERT tutorial often needs real adaptation for GPT-style models.

Truncating inputs without considering task-appropriate strategy. For long documents, always truncating from the end can remove the most important content (e.g., a conclusion). Consider sliding-window approaches or extractive pre-filtering when documents exceed the model's max sequence length.

### Interview Questions

### Beginner Level

What is the key architectural difference between BERT and GPT?

BERT uses only the transformer encoder and processes text bidirectionally, seeing the entire input at once — this makes it well suited to understanding tasks like classification and question answering. GPT uses only the transformer decoder with causal (masked) self-attention, so each token can only attend to previous tokens — this makes it naturally suited to text generation, since it predicts one token at a time based only on what came before.

What is masked language modeling and why is it used to pre-train BERT?

Masked language modeling randomly hides 15% of input tokens and trains the model to predict the original token using the surrounding bidirectional context. It is used because it forces the model to build a genuine contextual understanding of language from unlabeled text at massive scale, without requiring any human-labeled data, producing general-purpose representations that transfer well to downstream tasks.

What does the [CLS] token represent in BERT?

[CLS] is a special token prepended to every input sequence. After passing through all encoder layers, its final hidden state is used as an aggregate representation of the entire sequence, commonly fed into a classification head for tasks like sentiment analysis or natural language inference.

### Intermediate Level

Why does RoBERTa outperform BERT despite using the identical architecture?

RoBERTa demonstrated that BERT was significantly undertrained. By removing the Next Sentence Prediction objective, training on ten times more data, using dynamic masking instead of static masking applied once during preprocessing, and training with much larger batch sizes for longer, RoBERTa extracts substantially more performance from the same architecture purely through a better training recipe.

Why can't you directly average BERT's token embeddings to get a good sentence embedding, and how does Sentence-BERT solve this?

BERT was pre-trained with masked language modeling and next sentence prediction, neither of which directly optimizes for producing sentence embeddings where semantic similarity corresponds to embedding distance. Sentence-BERT fine-tunes BERT using a siamese network structure on sentence-pair similarity data (such as natural language inference datasets), explicitly training the pooled output so that cosine similarity between embeddings reflects semantic similarity, and making large-scale similarity search computationally feasible.

Explain how T5 unifies different NLP tasks into a single framework.

T5 converts every NLP task into a text-to-text format by prepending a task-specific prefix to the input (e.g., "translate English to German:", "summarize:", "sentiment:") and training the encoder-decoder model to generate the appropriate text output. This means a single model architecture, training procedure, and loss function can handle classification, translation, summarization, and question answering simultaneously, simplifying both training infrastructure and multi-task learning.

### Advanced Level

Why is causal masking implemented as additive negative infinity before the softmax, rather than simply zeroing out attention weights after softmax?

If invalid positions were zeroed out after the softmax, the remaining valid attention weights would not sum to 1, breaking the probabilistic interpretation of attention as a weighted average. By adding negative infinity to the raw attention scores before the softmax, those positions become exactly zero after the softmax is applied (since e^-∞ = 0), while the remaining valid positions are automatically renormalized to sum to 1, preserving a mathematically correct probability distribution over only the permitted (past) positions.

Compare the parameter efficiency strategies of DistilBERT and ALBERT, and explain why they lead to different inference speed characteristics despite both reducing parameter count.

DistilBERT reduces parameters by removing layers entirely (6 layers instead of 12) via knowledge distillation, so at inference time there is genuinely less computation to perform — this directly reduces both parameter count and latency. ALBERT reduces parameters through cross-layer weight sharing and factorized embeddings, but the same number of layers of computation still occur at inference time — the model is smaller to store and can be more efficient to train, but does not proportionally speed up inference the way removing layers does, since inference speed depends on computation performed, not parameters stored.

### Practical Exercises

Exercise 1: Use the HuggingFace pipeline API to run zero-shot classification on 10 customer support tickets, classifying each into "billing", "technical issue", "account access", or "general inquiry".

Exercise 2: Load bert-base-uncased and distilbert-base-uncased and compare their inference latency on 100 sample sentences, along with their parameter counts.

Exercise 3: Use Sentence-BERT to build a simple semantic search function: given a list of 20 FAQ questions and a user query, return the top 3 most semantically similar FAQ entries using cosine similarity.

Exercise 4: Fine-tune distilbert-base-uncased on a small subset of a text classification dataset of your choice (news categorization, spam detection, etc.) and report accuracy before and after fine-tuning.

Exercise 5: Write out, in your own words, the difference between how you would choose an architecture (encoder-only, decoder-only, encoder-decoder) for: a resume parser, a customer support chatbot, and a document translation tool.

### Mini Project: Multi-Label Support Ticket Classifier

```py
# support_ticket_classifier.py
# Fine-tunes DistilBERT for multi-label classification of customer support tickets
# Demonstrates a realistic production fine-tuning scenario

from transformers import (
    AutoTokenizer, AutoModelForSequenceClassification,
    TrainingArguments, Trainer
)
import torch
import numpy as np
from sklearn.metrics import f1_score, accuracy_score

LABELS = ["billing", "technical", "account", "feature_request", "urgent"]

# Simulated labeled dataset — in production this would be loaded from a database
raw_data = [
    {"text": "I was charged twice for my subscription this month", "labels": [1, 0, 0, 0, 1]},
    {"text": "The app crashes every time I try to upload a file", "labels": [0, 1, 0, 0, 1]},
    {"text": "I can't log into my account after resetting my password", "labels": [0, 0, 1, 0, 1]},
    {"text": "It would be great if you added dark mode to the app", "labels": [0, 0, 0, 1, 0]},
    {"text": "My invoice shows an incorrect amount, please review", "labels": [1, 0, 0, 0, 0]},
    {"text": "Can you add support for exporting data to CSV?", "labels": [0, 0, 0, 1, 0]},
]

model_name = "distilbert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(
    model_name,
    num_labels=len(LABELS),
    problem_type="multi_label_classification"
)

class TicketDataset(torch.utils.data.Dataset):
    def __init__(self, data, tokenizer, max_length=128):
        self.data = data
        self.tokenizer = tokenizer
        self.max_length = max_length

    def __len__(self):
        return len(self.data)

    def __getitem__(self, idx):
        item = self.data[idx]
        encoding = self.tokenizer(
            item["text"], truncation=True, padding="max_length",
            max_length=self.max_length, return_tensors="pt"
        )
        return {
            "input_ids": encoding["input_ids"].squeeze(),
            "attention_mask": encoding["attention_mask"].squeeze(),
            "labels": torch.tensor(item["labels"], dtype=torch.float)
        }

dataset = TicketDataset(raw_data, tokenizer)

def compute_metrics(eval_pred):
    logits, labels = eval_pred
    predictions = (torch.sigmoid(torch.tensor(logits)) > 0.5).int().numpy()
    return {
        "f1_micro": f1_score(labels, predictions, average="micro", zero_division=0),
        "exact_match": accuracy_score(labels, predictions)
    }

training_args = TrainingArguments(
    output_dir="./ticket-classifier",
    num_train_epochs=5,
    per_device_train_batch_size=2,
    learning_rate=3e-5,
    logging_steps=1,
    eval_strategy="no",
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=dataset,
)

trainer.train()

def classify_ticket(text, threshold=0.5):
    """Classify a new support ticket into one or more categories"""
    inputs = tokenizer(text, return_tensors="pt", truncation=True, padding=True)
    with torch.no_grad():
        outputs = model(**inputs)

    probabilities = torch.sigmoid(outputs.logits)[0]
    predicted_labels = [
        LABELS[i] for i, prob in enumerate(probabilities) if prob > threshold
    ]

    print(f"\nTicket: {text}")
    print(f"Predicted categories: {predicted_labels}")
    for label, prob in zip(LABELS, probabilities):
        print(f"  {label}: {prob:.3f}")

    return predicted_labels

# Test on new tickets
classify_ticket("The website keeps timing out and I need this fixed urgently")
classify_ticket("I'd love to see a mobile app version of this product")
```

What this project teaches:

- Multi-label classification (a ticket can belong to multiple categories simultaneously) using problem_type="multi_label_classification", which applies a sigmoid instead of softmax over the output logits

- Building a custom PyTorch Dataset class for HuggingFace's Trainer

- Realistic production use case: automatic routing and prioritization of support tickets

### Chapter Summary

- BERT uses a bidirectional transformer encoder, pre-trained with Masked Language Modeling and Next Sentence Prediction, making it ideal for language understanding tasks

- The pre-train then fine-tune paradigm allows a single model to be adapted to many downstream tasks with small labeled datasets, and underlies all modern NLP and LLM development

- Sentence-BERT uses a siamese network structure to produce sentence embeddings where cosine similarity reflects semantic similarity, making large-scale semantic search computationally feasible

- RoBERTa improves BERT through better training alone; DistilBERT compresses BERT through knowledge distillation for speed; ALBERT reduces parameters through weight sharing and factorized embeddings

- GPT uses a decoder-only architecture with causal self-attention, naturally suited to autoregressive text generation

- T5 unifies all NLP tasks into a text-to-text framework using a full encoder-decoder architecture

- HuggingFace Transformers provides a consistent, production-ready API (pipeline, AutoTokenizer, AutoModel*) across all these architectures

- Fine-tuning requires small learning rates (2e-5 to 5e-5), few epochs, and careful handling of the randomly-initialized task-specific head

### Cheat Sheet

# Pipeline API — fastest path to results
from transformers import pipeline
classifier = pipeline("sentiment-analysis")
ner = pipeline("ner", grouped_entities=True)
generator = pipeline("text-generation", model="gpt2")
zero_shot = pipeline("zero-shot-classification")

# Auto classes — direct model/tokenizer control
from transformers import AutoTokenizer, AutoModelForSequenceClassification
tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")
model = AutoModelForSequenceClassification.from_pretrained("bert-base-uncased", num_labels=2)

# Sentence embeddings
from sentence_transformers import SentenceTransformer
model = SentenceTransformer("all-MiniLM-L6-v2")
embeddings = model.encode(sentences)

# Fine-tuning with Trainer
from transformers import TrainingArguments, Trainer
training_args = TrainingArguments(
    output_dir="./results", learning_rate=2e-5,
    per_device_train_batch_size=16, num_train_epochs=3
)
trainer = Trainer(model=model, args=training_args, train_dataset=train_ds)
trainer.train()

# Architecture family cheat sheet
# Encoder-only  (BERT, RoBERTa)  → classification, NER, embeddings
# Decoder-only  (GPT, Llama)     → generation, chat, reasoning
# Encoder-decoder (T5, BART)     → translation, summarization

### Revision Notes

- BERT = bidirectional encoder, MLM + NSP pre-training, [CLS] token for classification

- Fine-tuning learning rates must be small (2e-5 to 5e-5) — large LR causes catastrophic forgetting

- Sentence-BERT = siamese BERT fine-tuned for embedding similarity; never average raw BERT token embeddings for similarity tasks

- RoBERTa = BERT + better training recipe (more data, no NSP, dynamic masking)

- DistilBERT = knowledge distillation, fewer layers, genuinely faster inference

- ALBERT = parameter sharing + factorized embeddings, smaller storage but not necessarily faster inference

- GPT = decoder-only, causal masking, next-token prediction, naturally suited to generation

- T5 = encoder-decoder, every task reframed as text-to-text with task prefixes

- HuggingFace pipeline() for quick results; AutoTokenizer/AutoModel* for production control

### Further Reading

- BERT: Pre-training of Deep Bidirectional Transformers (Devlin et al., 2018): the original BERT paper

- RoBERTa: A Robustly Optimized BERT Pretraining Approach (Liu et al., 2019): the original RoBERTa paper

- Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks (Reimers & Gurevych, 2019)

- Exploring the Limits of Transfer Learning with T5 (Raffel et al., 2020): the original T5 paper

- HuggingFace Course (Free): https://huggingface.co/course

### Assignment

Build an End-to-End Document Classification Service:

- Choose a labeled text classification dataset (news categories, product reviews, or support tickets)

- Fine-tune distilbert-base-uncased on the dataset using the HuggingFace Trainer API

- Track training and validation accuracy across epochs and identify the point of overfitting

- Save the fine-tuned model and tokenizer to disk

- Write a small FastAPI endpoint (preview of Part 12) that loads the saved model and returns a predicted category with confidence score for a POST request containing raw text

- Compare your fine-tuned DistilBERT's accuracy and inference latency against the zero-shot classification pipeline on the same test set, and write a short paragraph on which you would deploy in production and why

CHECKPOINT: Current Position: Part 10 → Chapter 69 Complete Next: Part 10 → Chapter 70: NLP Applications

Type "Continue" to proceed to Chapter 70.

================================================

