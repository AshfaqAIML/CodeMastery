---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH06-L02
title: "Tokenization"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH06
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 2
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-62-tokenization"
---

**Summary.** Tokenization is one of the most fundamental concepts in NLP.
**Prerequisites.** None recorded.

---

# Tokenization

Tokenization is one of the most fundamental concepts in NLP.

Almost every NLP pipeline starts with tokenization.

### Interviewers frequently ask:

- What is Tokenization?

- Why is Tokenization needed?

- What are tokens?

- Types of Tokenization?

- Difference between Word Tokenization and Subword Tokenization?

- Why do LLMs use Subword Tokenization?

## What is Tokenization?

## Definition

Tokenization is the process of breaking text into smaller units called tokens.

## Why It Is Used

Computers cannot directly understand sentences.

They first split text into smaller pieces.

## Easy Example

### Sentence:

### I love Machine Learning

### After Tokenization:

### ["I", "love", "Machine", "Learning"]

Each word becomes a token.

## How It Works

### Text

### ↓

### Split Into Tokens

### ↓

### Model Processing

### ↓

### Prediction

## Important Interview Questions

- What is Tokenization?

- Why is Tokenization important?

- What are tokens?

## Short Interview Answer

Tokenization is the process of converting text into smaller units called tokens so NLP models can process language.

## Important Notes

- First step in most NLP pipelines.

- Converts text into manageable pieces.

- Required before feature extraction.

## Common Mistakes

- Thinking tokens are always words.

- Forgetting characters and subwords can also be tokens.

## Quick Revision Sheet

### Tokenization↓Text → Tokens

## What is a Token?

## Definition

A token is the smallest unit produced after tokenization.

## Why It Is Used

NLP models process tokens instead of raw sentences.

## Easy Example

### Sentence:

### AI is amazing

### Tokens:

### ["AI", "is", "amazing"]

## Important Interview Questions

- What is a token?

## Short Interview Answer

A token is a unit of text such as a word, character, or subword used by NLP models.

## Quick Revision Sheet

### Token↓Unit Of Text

## Why is Tokenization Needed?

## Definition

Machine Learning models work with structured inputs.

## Why It Is Used

### Raw text:

### I love AI

must be converted into pieces before processing.

## Easy Example

### Without tokenization:

### "I love AI"

One large string.

### With tokenization:

### ["I", "love", "AI"]

Much easier to process.

## Important Interview Questions

- Why is Tokenization required?

## Short Interview Answer

Tokenization converts text into smaller units that NLP models can understand and process.

## Quick Revision Sheet

### Raw Text↓Tokens↓Model

## Word Tokenization

## Definition

Word Tokenization splits text into words.

## Why It Is Used

Simple and easy to implement.

## Easy Example

### Sentence:

### Machine Learning is fun

### Output:

### ["Machine", "Learning", "is", "fun"]

## Important Interview Questions

- What is Word Tokenization?

## Short Interview Answer

Word Tokenization splits sentences into individual words.

## Important Notes

- Most basic tokenization method.

- Easy to understand.

## Common Mistakes

- Assuming all NLP systems use only word tokens.

## Quick Revision Sheet

### Sentence↓Words

## Sentence Tokenization

## Definition

Sentence Tokenization splits text into sentences.

## Why It Is Used

Many NLP tasks process one sentence at a time.

## Easy Example

### Text:

I love AI. NLP is interesting.

### Output:

### ["I love AI.","NLP is interesting."]

## Important Interview Questions

- What is Sentence Tokenization?

## Short Interview Answer

Sentence Tokenization divides a paragraph into individual sentences.

## Quick Revision Sheet

### Paragraph↓Sentences

## Character Tokenization

## Definition

Character Tokenization splits text into characters.

## Why It Is Used

Useful when handling unknown words.

## Easy Example

### Word:

### AI

### Output:

### ["A", "I"]

## Important Interview Questions

- What is Character Tokenization?

## Short Interview Answer

Character Tokenization breaks text into individual characters.

## Important Notes

- Handles unseen words.

- Produces longer sequences.

## Common Mistakes

- Assuming it is always better than word tokenization.

## Quick Revision Sheet

### Word↓Characters

## What is Subword Tokenization?

## Definition

Subword Tokenization splits words into smaller meaningful pieces.

## Why It Is Used

Many words are rare or unseen.

Subword tokenization solves this problem.

## Easy Example

### Word:

### unhappiness

### Output:

### ["un", "happi", "ness"]

## Important Interview Questions

- What is Subword Tokenization?

- Why do modern LLMs use it?

## Short Interview Answer

Subword Tokenization breaks words into smaller units, helping models handle rare and unseen words.

## Important Notes

- Used in BERT.

- Used in GPT.

- Very important for LLMs.

## Common Mistakes

- Thinking subwords must be complete words.

## Quick Revision Sheet

### Word↓Subwords

## Why Do Modern LLMs Use Subword Tokenization?

## Definition

Large Language Models need efficient vocabulary handling.

## Why It Is Used

### Without subwords:

### Millions Of Words

would need to be stored.

### With subwords:

### Smaller Vocabulary

and better generalization.

## Easy Example

### Unknown Word:

### cybersecurityengineer

### Can be split into:

### ["cyber", "security", "engineer"]

## Important Interview Questions

- Why does GPT use subword tokenization?

- Why is subword tokenization better?

## Short Interview Answer

Subword tokenization reduces vocabulary size and helps models understand unseen words.

## Quick Revision Sheet

### Subwords↓Smaller Vocabulary↓Better Generalization

## Common Tokenization Algorithms

## Byte Pair Encoding (BPE)

Used by many GPT models.

### Idea

Frequently occurring subwords are merged together.

### Example

### learnlearninglearner

Common parts are reused.

## WordPiece

Commonly used in BERT.

### Idea

Creates subwords based on probability.

## SentencePiece

Used in many modern transformer models.

### Advantage

Works directly on raw text.

## Important Interview Questions

- What is BPE?

- What tokenization does GPT use?

- What tokenization does BERT use?

## Short Interview Answer

GPT commonly uses BPE-based tokenization, while BERT uses WordPiece tokenization.

## Quick Revision Sheet

### GPT↓BPEBERT↓WordPiece

## Word Tokenization vs Subword Tokenization

## Important Interview Questions

- Difference between Word and Subword Tokenization?

## Short Interview Answer

Word tokenization splits text into words, while subword tokenization splits words into smaller meaningful units.

## Quick Revision Sheet

### Word↓WordsSubword↓Word Pieces

## Real-World Example (ChatGPT)

### Input:

I am learning Artificial Intelligence.

### Tokenization:

### ["I","am","learning","Artificial","Intelligence"]

### or sometimes:

### ["learn","ing"]

depending on tokenizer.

The model processes tokens, not the original sentence.

## Important Interview Questions

- Does GPT process words directly?

## Short Interview Answer

No. GPT processes tokens generated by a tokenizer.

## Quick Revision Sheet

### Text↓Tokenizer↓Tokens↓LLM

## Frequently Asked Interview Questions

## Q1. What is Tokenization?

### Answer

Tokenization is the process of splitting text into smaller units called tokens.

## Q2. Why is Tokenization important?

### Answer

It converts raw text into a format that NLP models can process.

## Q3. What is a token?

### Answer

A token is a unit of text such as a word, character, or subword.

## Q4. What is Word Tokenization?

### Answer

Splitting text into individual words.

## Q5. What is Sentence Tokenization?

### Answer

Splitting text into sentences.

## Q6. What is Character Tokenization?

### Answer

Splitting text into characters.

## Q7. What is Subword Tokenization?

### Answer

Splitting words into smaller meaningful pieces.

## Q8. Why do LLMs use Subword Tokenization?

### Answer

It reduces vocabulary size and handles unseen words effectively.

## Q9. What is BPE?

### Answer

Byte Pair Encoding is a popular subword tokenization algorithm used by GPT-style models.

## Q10. Difference between Word and Subword Tokenization?

### Answer

Word tokenization creates word tokens, while subword tokenization creates smaller word pieces.

## Chapter 8.2 Quick Revision Sheet

Tokenization↓Split Text Into TokensTypes:1. Word Tokenization2. Sentence Tokenization3. Character Tokenization4. Subword TokenizationToken↓Unit Of TextLLM Workflow:Text↓Tokenizer↓Tokens↓ModelPopular Algorithms:GPT → BPEBERT → WordPieceMost Important Interview Concept:Subword Tokenization↓Handles Unknown Words

## Ultimate Interview Cheat Sheet

TokenizationDefinition:Convert Text Into TokensToken:Small Unit Of TextTypes:WordSentenceCharacterSubwordWord Tokenization:Split Into WordsSentence Tokenization:Split Into SentencesCharacter Tokenization:Split Into CharactersSubword Tokenization:Split Into Word PiecesWhy Important?✓ First NLP Step✓ Required For Models✓ Reduces ComplexityPopular Tokenizers:GPT → BPEBERT → WordPieceSentencePiece → Modern TransformersInterview Tip:Modern LLMs↓Subword Tokenization

## Top Interview Questions from Chapter 8.2

- What is Tokenization?

- What is a token?

- Why is Tokenization needed?

- What is Word Tokenization?

- What is Sentence Tokenization?

- What is Character Tokenization?

- What is Subword Tokenization?

- Why do LLMs use Subword Tokenization?

- What is BPE?

- Difference between Word and Subword Tokenization?

### Model Answer

### Why do GPT and BERT use Subword Tokenization?

GPT and BERT use subword tokenization because it reduces vocabulary size, handles unknown words effectively, and improves generalization. Instead of storing every possible word, the model learns reusable word pieces.

### Progress Check

### ✓ Chapter 8.1 Introduction to NLP✓ Chapter 8.2 Tokenization

