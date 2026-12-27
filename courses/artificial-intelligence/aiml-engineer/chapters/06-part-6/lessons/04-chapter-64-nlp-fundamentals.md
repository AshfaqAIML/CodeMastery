---
lesson_id: AIML-ENGINEER-CH06-L04
title: "NLP Fundamentals"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 21
order: 4
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-64-nlp-fundamentals"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# NLP Fundamentals

### Learning Objectives

By the end of this chapter you will be able to:

- Understand the complete text preprocessing pipeline used in real NLP systems

- Apply tokenization at the word, sentence, and subword level

- Distinguish stemming from lemmatization and know when to use each

- Handle stop words and punctuation appropriately for different tasks

- Use regular expressions effectively for text cleaning and pattern extraction

- Recognize how preprocessing choices affect downstream model performance

- Answer foundational NLP interview questions with practical depth

### Introduction

Natural Language Processing begins with a hard truth: computers don't understand text. They understand numbers. Every technique in this Part — from a simple Naive Bayes classifier to a full LLM — depends on first converting raw, messy human language into a structured, numerical form a model can process.

This chapter covers that first, essential layer: text preprocessing. It's tempting to think of preprocessing as "boring plumbing" before the "real" modeling work — but poor preprocessing decisions silently degrade every downstream model, from classical bag-of-words methods to modern Transformers. Even LLM tokenization (Chapter 72) is a direct descendant of the fundamentals in this chapter.

### Text Preprocessing Pipeline

### The Standard Pipeline

Raw Text
    │
Lowercasing (optional, task-dependent)
    │
Tokenization (split into words/sentences/subwords)
    │
Removing punctuation / special characters (optional, task-dependent)
    │
Stop word removal (optional, task-dependent)
    │
Stemming or Lemmatization (optional, task-dependent)
    │
Clean, structured tokens → ready for vectorization (Chapter 67)

The word "optional" appears repeatedly here for a reason: unlike a fixed formula, preprocessing is a series of task-dependent decisions. A sentiment analysis pipeline might lowercase everything; a Named Entity Recognition pipeline must preserve capitalization, since "Apple" (company) vs "apple" (fruit) is exactly the kind of distinction capitalization helps resolve.

### A Full Pipeline Example

```py
import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from nltk.tokenize import word_tokenize

# One-time downloads (run once in your environment)
# nltk.download('punkt')
# nltk.download('stopwords')
# nltk.download('wordnet')

def preprocess_text(text, lowercase=True, remove_punct=True,
                     remove_stopwords=True, lemmatize=True):
    """
    A configurable text preprocessing pipeline.
    Each step is toggleable because the 'right' preprocessing depends on the task.
    """
    if lowercase:
        text = text.lower()

    if remove_punct:
        text = re.sub(r'[^\w\s]', '', text)

    tokens = word_tokenize(text)

    if remove_stopwords:
        stop_words = set(stopwords.words('english'))
        tokens = [t for t in tokens if t not in stop_words]

    if lemmatize:
        lemmatizer = WordNetLemmatizer()
        tokens = [lemmatizer.lemmatize(t) for t in tokens]

    return tokens


sample_text = "The quick brown foxes were jumping over the lazy dogs!"
processed = preprocess_text(sample_text)
print(processed)
# ['quick', 'brown', 'fox', 'jumping', 'lazy', 'dog']
```

### Tokenization (Word, Sentence, Subword)

### Why Tokenization Comes First

Tokenization splits raw text into discrete units — tokens — that become the basic building blocks for everything downstream. Every other preprocessing step, and every vectorization technique in Chapter 67, operates on tokens, not raw character strings.

### Word Tokenization

from nltk.tokenize import word_tokenize

text = "Don't stop believin' — it's only $9.99!"
tokens = word_tokenize(text)
print(tokens)
# ['Do', "n't", 'stop', 'believin', "'", '—', 'it', "'s", 'only', '$', '9.99', '!']

Notice how word_tokenize handles contractions ("Don't" → "Do" + "n't") and separates punctuation and currency symbols as their own tokens — naive text.split() would not handle any of this correctly.

# Naive splitting — fails on punctuation, contractions, and edge cases
naive_tokens = text.split()
print(naive_tokens)
# ["Don't", 'stop', "believin'", '—', "it's", 'only', '$9.99!']
# Notice: punctuation stuck to words, contractions not split

### Sentence Tokenization

from nltk.tokenize import sent_tokenize

paragraph = "Dr. Smith works at A.I. Corp. He arrived at 9 a.m. Everyone was excited."
sentences = sent_tokenize(paragraph)
print(sentences)
# ['Dr. Smith works at A.I. Corp.', 'He arrived at 9 a.m.', 'Everyone was excited.']

Sentence tokenization is genuinely difficult because periods serve multiple purposes — ending a sentence, marking an abbreviation ("Dr."), or being part of an acronym ("A.I."). Robust sentence tokenizers use statistical models trained to distinguish these cases, not simple regex splitting on periods.

### Subword Tokenization

Modern LLMs and Transformers (Chapter 72) don't use word-level tokenization at all — they use subword tokenization, which splits rare or unknown words into smaller, meaningful pieces. This solves the out-of-vocabulary (OOV) problem: a word-level vocabulary can never cover every possible word (especially rare words, typos, or new terms), but a subword vocabulary can represent virtually any word by combining smaller known pieces.

# Byte-Pair Encoding (BPE) concept — the algorithm behind GPT's tokenizer
# (Full implementation and detail covered in Chapter 72)

# Word-level tokenization struggles with unseen/rare words:
word_level = ["unbelievably"]   # Either in vocabulary or not — no middle ground

# Subword tokenization breaks it into known, reusable pieces:
subword_level = ["un", "believ", "ably"]   # Each piece likely appears in many other words

# This is conceptually how a Hugging Face tokenizer works in practice:
from transformers import AutoTokenizer

tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")
tokens = tokenizer.tokenize("unbelievably")
print(tokens)
# ['unbelievable', '##ly']  — BERT's WordPiece splits into a known root + suffix

### Normalization (Lowercasing, Stemming, Lemmatization)

### Lowercasing

text = "The Transformer Architecture Changed NLP Forever"
print(text.lower())
# "the transformer architecture changed nlp forever"

Lowercasing reduces vocabulary size by treating "The" and "the" as the same token, which helps classical models generalize with less data. However, it destroys information: "US" (the country) and "us" (the pronoun) become indistinguishable. Modern subword tokenizers and case-sensitive models (like cased BERT variants) often skip this step deliberately, particularly for tasks like Named Entity Recognition where case carries meaning.

### Stemming

Stemming crudely chops word endings using rule-based heuristics, without necessarily producing a real word.

```py
from nltk.stem import PorterStemmer

stemmer = PorterStemmer()
words = ["running", "runs", "ran", "easily", "fairly", "studies", "studying"]

for word in words:
    print(f"{word} -> {stemmer.stem(word)}")

# running -> run
# runs -> run
# ran -> ran        <- Stemming CANNOT handle irregular forms
# easily -> easili  <- Not even a real word!
# fairly -> fairli  <- Not even a real word!
# studies -> studi
# studying -> studi
```

Stemming is fast (simple rule-based suffix stripping) but crude — it can produce non-words ("easili") and fails on irregular forms ("ran" is not reduced to "run").

### Lemmatization

Lemmatization uses actual vocabulary and morphological analysis (often via part-of-speech context) to reduce a word to its true dictionary root form (the lemma).

```py
from nltk.stem import WordNetLemmatizer

lemmatizer = WordNetLemmatizer()
words = ["running", "runs", "ran", "studies", "studying", "better"]

for word in words:
    print(f"{word} -> {lemmatizer.lemmatize(word, pos='v')}")   # pos='v' = treat as verb

# running -> run
# runs -> run
# ran -> run          <- Correctly handles irregular forms!
# studies -> study
# studying -> study
# better -> better    <- Needs pos='a' (adjective) to correctly map to 'good'
print(lemmatizer.lemmatize("better", pos="a"))
# better -> good
```

### Stemming vs Lemmatization — When to Use Each

### Stop Words and Punctuation

### What Are Stop Words?

Stop words are extremely common words ("the," "is," "at," "which," "on") that typically carry little distinguishing meaning for many NLP tasks, since they appear in nearly every document regardless of topic.

from nltk.corpus import stopwords

stop_words = set(stopwords.words('english'))
print(len(stop_words))    # 179 (NLTK's default English stop word list)
print(list(stop_words)[:10])

text = "the movie was not very good and I would not recommend it"
tokens = text.split()
filtered = [t for t in tokens if t not in stop_words]
print(filtered)
# ['movie', 'good', 'recommend']

### The Critical Danger: Stop Word Removal Can Destroy Meaning

Notice in the example above: "not" was removed as a stop word, completely flipping the sentence's sentiment from negative to what now reads as a positive fragment ("movie good recommend"). For sentiment analysis, negation words are often among the most important tokens in the entire sentence — removing them as generic stop words is a classic, damaging mistake.

```py
# A safer approach for sentiment-sensitive tasks: exclude negations from the stop word list
negation_words = {"not", "no", "never", "n't", "cannot", "none"}
safe_stop_words = stop_words - negation_words

filtered_safe = [t for t in tokens if t not in safe_stop_words]
print(filtered_safe)
# ['not', 'movie', 'good', 'not', 'recommend']  — negation preserved
```

### Punctuation Handling

Whether to remove punctuation is also task-dependent:

```py
import string

text = "Wow!!! This is amazing... right?"

# Aggressive punctuation removal — loses emotional/emphasis signal
no_punct = text.translate(str.maketrans('', '', string.punctuation))
print(no_punct)
# "Wow This is amazing right"

# For sentiment/emotion tasks, punctuation patterns like "!!!" or "..."
# can carry real signal (excitement, sarcasm, hesitation) — consider preserving
# or explicitly featurizing punctuation counts rather than discarding blindly
```

### Regular Expressions for NLP

### Why Regex Matters in NLP

Regular expressions are the primary tool for pattern-based text cleaning and extraction — removing noise (URLs, HTML tags, extra whitespace), extracting structured entities (emails, phone numbers, hashtags), and building rule-based features before or alongside statistical/learned models.

### Common NLP Regex Patterns

```py
import re

text = """
Check out https://example.com/page or email me at john.doe@company.com!
Follow @nlp_engineer and use #DeepLearning #NLP2026.
Call us at (555) 123-4567. <b>Important</b> notice below.
"""

# Remove URLs
text_no_urls = re.sub(r'https?://\S+|www\.\S+', '', text)

# Remove HTML tags
text_no_html = re.sub(r'<.*?>', '', text_no_urls)

# Extract emails
emails = re.findall(r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}', text)
print(f"Emails found: {emails}")
# ['john.doe@company.com']

# Extract hashtags
hashtags = re.findall(r'#\w+', text)
print(f"Hashtags found: {hashtags}")
# ['#DeepLearning', '#NLP2026']

# Extract mentions
mentions = re.findall(r'@\w+', text)
print(f"Mentions found: {mentions}")
# ['@nlp_engineer']

# Extract phone numbers (simple US format)
phones = re.findall(r'\(\d{3}\)\s?\d{3}-\d{4}', text)
print(f"Phones found: {phones}")
# ['(555) 123-4567']

# Remove extra whitespace (common after other cleaning steps)
text_clean = re.sub(r'\s+', ' ', text_no_html).strip()
print(text_clean)
```

### A Complete Social Media Cleaning Function

```py
def clean_social_media_text(text):
    """
    Common preprocessing for tweets/social posts — a frequent real-world task.
    """
    text = re.sub(r'https?://\S+|www\.\S+', '', text)     # Remove URLs
    text = re.sub(r'<.*?>', '', text)                      # Remove HTML tags
    text = re.sub(r'@\w+', '', text)                        # Remove mentions
    text = re.sub(r'#(\w+)', r'\1', text)                    # Keep hashtag TEXT, drop the '#'
    text = re.sub(r'[^\w\s]', '', text)                      # Remove remaining punctuation
    text = re.sub(r'\s+', ' ', text).strip()                 # Collapse whitespace
    return text

sample = "OMG this is amazing!! 🎉 Check https://example.com @friend #Excited #NLP"
print(clean_social_media_text(sample))
# "OMG this is amazing Check Excited NLP"
```

### Real-World Applications in AI/ML

### Preprocessing Decisions by Task

A critical, often-overlooked point: modern Transformer-based pipelines (Chapter 69 onward) typically skip most of this classical preprocessing entirely. Subword tokenizers are trained to handle raw text directly, including case and punctuation, as part of their learned vocabulary. This chapter's techniques remain essential for classical NLP methods (Chapter 68), search/indexing systems, and as a foundational understanding — but production LLM pipelines mostly let the tokenizer handle it.

### Common Mistakes

Removing negation words as generic stop words. As shown above, this can invert sentiment and is one of the most common, damaging preprocessing bugs in sentiment analysis pipelines.

Applying the same preprocessing pipeline regardless of task. Preprocessing that helps a topic classifier (aggressive lowercasing, stop word removal) can actively hurt a Named Entity Recognition model that depends on capitalization and exact word forms.

Using stemming when semantic accuracy matters. Stemming's non-word outputs ("easili," "fairli") can be perfectly fine for search indexing but confusing or harmful in tasks that need real word forms, like generating human-readable output.

Forgetting that Transformer tokenizers need mostly raw text. Applying heavy classical preprocessing (aggressive stop word removal, stemming) before feeding text into a BERT or GPT-style tokenizer typically hurts performance, since these models were pretrained on natural, unprocessed text and expect similar input at inference time.

Not handling encoding issues or invisible characters. Real-world text scraped from the web often contains inconsistent encodings, zero-width characters, or malformed Unicode — skipping a normalization step (e.g., unicodedata.normalize) can cause silent, hard-to-debug downstream failures.

### Interview Questions

### Beginner Level

What is tokenization and why is it the first step in NLP?

Tokenization splits raw text into discrete units (tokens) — words, subwords, or sentences — that serve as the basic building blocks for every subsequent NLP step, including vectorization and model input. Without tokenization, there is no consistent unit for a model to process; nearly everything downstream operates on tokens rather than raw character strings.

What is the difference between stemming and lemmatization?

Stemming uses simple, rule-based suffix stripping to reduce words to a root form, which may not be a real word (e.g., "easily" → "easili") and cannot handle irregular forms (e.g., "ran" stays "ran"). Lemmatization uses dictionary and morphological knowledge (often with part-of-speech context) to reduce words to their true root form, always producing a real word and correctly handling irregular forms (e.g., "ran" → "run").

What are stop words and why might removing them be risky for sentiment analysis?

Stop words are very common words ("the," "is," "and") often removed because they carry little topic-distinguishing meaning. For sentiment analysis specifically, this is risky because common negation words ("not," "never," "no") are frequently included in default stop word lists — removing them can completely flip the apparent meaning of a sentence from negative to positive.

### Intermediate Level

Why do modern LLMs use subword tokenization instead of word-level tokenization?

Word-level tokenization requires a fixed, finite vocabulary — any word not in that vocabulary becomes an out-of-vocabulary (OOV) token, losing information. Subword tokenization (like BPE or WordPiece) can represent virtually any word, including rare words, typos, or new terms, by combining smaller, frequently-occurring subword pieces, avoiding the OOV problem while keeping the vocabulary size manageable.

Why might you skip most classical text preprocessing entirely when using a pretrained Transformer model like BERT?

Transformer models are pretrained on large amounts of natural, largely unprocessed text, and their subword tokenizers are specifically designed to handle raw text directly — including punctuation, casing, and rare words. Applying heavy classical preprocessing (stop word removal, stemming, aggressive lowercasing) before tokenization can create a mismatch between the input distribution the model expects and what it actually receives, typically hurting rather than helping performance.

Give an example of a task where lowercasing text would hurt model performance, and explain why.

Named Entity Recognition is a strong example: capitalization is often a key signal for identifying proper nouns — for instance, distinguishing "Apple" (a company) from "apple" (a fruit), or recognizing "Turkey" (a country) versus "turkey" (a bird). Lowercasing destroys this signal, making entity boundaries and types harder for the model to infer correctly.

### Advanced Level

Why is sentence tokenization considered a genuinely difficult problem rather than simple regex splitting on periods?

Periods serve multiple distinct linguistic roles: ending a sentence, marking an abbreviation ("Dr."), appearing within an acronym ("A.I."), or being part of a decimal number. A naive regex splitting purely on periods would incorrectly break sentences at every abbreviation. Robust sentence tokenizers use statistical or rule-based models trained to recognize these contextual distinctions, rather than relying on a single character as an unambiguous sentence boundary marker.

How would you design a preprocessing pipeline differently for a search/indexing system versus a modern LLM-based chatbot, and why?

A search/indexing system typically benefits from aggressive normalization — lowercasing, stop word removal, and stemming — because the goal is maximizing recall and minimizing index size by treating morphological variants ("run," "running," "runs") as equivalent for matching purposes; exact surface form matters less than topical/keyword overlap. An LLM-based chatbot instead needs the model to see natural, largely unmodified text, since its pretrained subword tokenizer and language understanding were built on that distribution — heavy classical preprocessing here would strip away exactly the surface-level cues (punctuation, casing, word form) the model relies on for fluent understanding and generation.

### Practical Exercises

Exercise 1: Take a paragraph of your own writing and run it through the full preprocess_text pipeline from this chapter with four different configurations (all steps on, all steps off, stop words removed only, lemmatization only). Compare the outputs and note which configuration best preserves meaning.

Exercise 2: Write a function that identifies which stop words in NLTK's default English list are negation-related, and produces a "sentiment-safe" stop word list that excludes them (similar to this chapter's example, but generalized to check for common negation patterns, not just a manually listed set).

Exercise 3: Using regular expressions, write a function that extracts all monetary amounts (e.g., "$9.99", "$1,200", "€50") from a block of text, handling both dollar and euro symbols and comma-separated thousands.

Exercise 4: Compare stemming and lemmatization output on a list of 15 words of your choosing that include at least 3 irregular verb forms (like "went," "ran," "was") and 3 words that produce non-word stems. Summarize your findings in a short table.

Exercise 5: Using the HuggingFace AutoTokenizer (as shown in this chapter), tokenize 5 rare, invented, or foreign-origin words (e.g., "supercalifragilisticexpialidocious", a made-up brand name) and observe how the subword tokenizer splits each one — discuss what this reveals about the tokenizer's training vocabulary.

### Mini Project: Configurable Text Preprocessing Toolkit

```py
# text_preprocessing_toolkit.py
# A reusable, configurable preprocessing toolkit for different NLP task types

import re
import string
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from nltk.tokenize import word_tokenize, sent_tokenize

# nltk.download('punkt')
# nltk.download('stopwords')
# nltk.download('wordnet')

NEGATION_WORDS = {"not", "no", "never", "n't", "cannot", "none", "neither", "nor"}

class TextPreprocessor:
    """
    A configurable preprocessing pipeline with task-aware presets.
    Demonstrates that preprocessing is a set of deliberate choices, not a fixed recipe.
    """

    PRESETS = {
        "sentiment_analysis": {
            "lowercase": True,
            "remove_urls": True,
            "remove_html": True,
            "remove_punct": False,       # Keep punctuation — emphasis signal (!!!)
            "remove_stopwords": True,
            "preserve_negations": True,  # Critical for sentiment accuracy
            "normalize_method": "lemmatize",
        },
        "topic_classification": {
            "lowercase": True,
            "remove_urls": True,
            "remove_html": True,
            "remove_punct": True,
            "remove_stopwords": True,
            "preserve_negations": False,
            "normalize_method": "stem",   # Speed matters more than nuance here
        },
        "named_entity_recognition": {
            "lowercase": False,          # Case is a critical NER signal
            "remove_urls": False,
            "remove_html": True,
            "remove_punct": False,
            "remove_stopwords": False,   # Stop words provide grammatical context
            "preserve_negations": True,
            "normalize_method": "none",
        },
        "search_indexing": {
            "lowercase": True,
            "remove_urls": True,
            "remove_html": True,
            "remove_punct": True,
            "remove_stopwords": True,
            "preserve_negations": False,
            "normalize_method": "stem",
        },
    }

    def __init__(self, preset="topic_classification", custom_config=None):
        self.config = custom_config or self.PRESETS.get(preset, self.PRESETS["topic_classification"])
        self.stop_words = set(stopwords.words("english"))
        self.stemmer = PorterStemmer()
        self.lemmatizer = WordNetLemmatizer()

    def _clean_structural_noise(self, text):
        if self.config.get("remove_urls"):
            text = re.sub(r'https?://\S+|www\.\S+', '', text)
        if self.config.get("remove_html"):
            text = re.sub(r'<.*?>', '', text)
        text = re.sub(r'\s+', ' ', text).strip()
        return text

    def process(self, text):
        text = self._clean_structural_noise(text)

        if self.config.get("lowercase"):
            text = text.lower()

        if self.config.get("remove_punct"):
            text = text.translate(str.maketrans('', '', string.punctuation))

        tokens = word_tokenize(text)

        if self.config.get("remove_stopwords"):
            stop_set = self.stop_words
            if self.config.get("preserve_negations"):
                stop_set = stop_set - NEGATION_WORDS
            tokens = [t for t in tokens if t.lower() not in stop_set]

        method = self.config.get("normalize_method", "none")
        if method == "stem":
            tokens = [self.stemmer.stem(t) for t in tokens]
        elif method == "lemmatize":
            tokens = [self.lemmatizer.lemmatize(t) for t in tokens]

        return tokens

    def process_batch(self, texts):
        return [self.process(text) for text in texts]


def main():
    sample_texts = [
        "I would NOT recommend this product, it's absolutely terrible!!!",
        "Dr. Sarah Johnson works at Apple Inc. in Cupertino, California.",
        "Check out https://shop.example.com for amazing deals! #SALE #discount50",
    ]

    print("=" * 70)
    print("COMPARING PRESETS ON THE SAME TEXT")
    print("=" * 70)

    text = sample_texts[0]
    print(f"\nOriginal: {text}\n")

    for preset_name in ["sentiment_analysis", "topic_classification", "named_entity_recognition"]:
        processor = TextPreprocessor(preset=preset_name)
        result = processor.process(text)
        print(f"[{preset_name}]")
        print(f"  {result}\n")

    print("=" * 70)
    print("BATCH PROCESSING WITH SEARCH INDEXING PRESET")
    print("=" * 70)
    processor = TextPreprocessor(preset="search_indexing")
    results = processor.process_batch(sample_texts)
    for original, processed in zip(sample_texts, results):
        print(f"\nOriginal:  {original}")
        print(f"Processed: {processed}")


if __name__ == "__main__":
    main()
```

What this project teaches:

- Preprocessing as a set of explicit, named, task-aware configuration choices rather than a single fixed function

- Directly demonstrating why the same raw text should be processed differently for sentiment analysis versus NER versus search indexing

- A reusable, extensible pattern (preset dictionaries) that mirrors how production NLP preprocessing configs are often structured

### Chapter Summary

- Text preprocessing converts messy raw language into structured tokens, and every downstream NLP technique depends on these choices

- Tokenization (word, sentence, subword) is the foundational first step; subword tokenization solves the out-of-vocabulary problem that plagues word-level approaches

- Lowercasing, stemming, and lemmatization all trade off speed, semantic accuracy, and information preservation differently — the "right" choice depends entirely on the task

- Stemming is fast but crude and can produce non-words; lemmatization is slower but always produces valid dictionary forms and handles irregular words correctly

- Stop word removal can be actively harmful for sentiment analysis if negation words are removed along with genuinely uninformative words

- Regular expressions are the standard tool for structural cleaning (URLs, HTML) and structured extraction (emails, hashtags, phone numbers)

- Modern Transformer-based pipelines mostly bypass classical preprocessing, since their subword tokenizers are trained to handle raw, natural text directly

### Cheat Sheet

```py
# Tokenization
from nltk.tokenize import word_tokenize, sent_tokenize
word_tokenize(text)      # word-level tokens
sent_tokenize(text)      # sentence-level tokens

# Stemming vs Lemmatization
PorterStemmer().stem(word)                    # fast, crude, may not be a real word
WordNetLemmatizer().lemmatize(word, pos='v')  # slower, always a real word, handles irregulars

# Stop words (with negation safety)
from nltk.corpus import stopwords
stop_words = set(stopwords.words('english'))
negation_safe = stop_words - {"not", "no", "never", "n't", "cannot"}

# Regex cleaning patterns
re.sub(r'https?://\S+|www\.\S+', '', text)   # remove URLs
re.sub(r'<.*?>', '', text)                    # remove HTML tags
re.sub(r'[^\w\s]', '', text)                  # remove punctuation
re.sub(r'\s+', ' ', text).strip()             # collapse whitespace
re.findall(r'[\w.+-]+@[\w-]+\.[\w.]+', text)  # extract emails
re.findall(r'#\w+', text)                     # extract hashtags

# Task-based preprocessing guide
Sentiment Analysis  -> keep negations, consider keeping punctuation
NER                  -> preserve case, keep stop words, no stemming/lemmatization
Search/Indexing      -> lowercase, remove stop words, stem for speed
Modern LLM input     -> minimal preprocessing, let the subword tokenizer handle it
```

### Revision Notes

- Tokenization is always the first step — everything downstream operates on tokens

- Word-level vocab has an OOV problem; subword tokenization (BPE/WordPiece) solves it

- Stemming = fast, rule-based, may produce non-words, fails on irregular forms

- Lemmatization = slower, dictionary-based, always valid words, handles irregulars (often needs POS)

- Removing "not"/"never" as stop words is a classic sentiment-analysis bug

- Regex is the standard tool for URLs, HTML, emails, hashtags, and whitespace cleanup

- Preprocessing must match the task — there is no universal "correct" pipeline

- Transformer tokenizers expect mostly raw text — avoid over-preprocessing before feeding them input

### Recommended Free Resources

- NLTK Official Documentation: https://www.nltk.org

- spaCy 101 (production-grade NLP preprocessing): https://spacy.io/usage/spacy-101

- HuggingFace — Tokenizers Documentation: https://huggingface.co/docs/tokenizers

- Regex101 (interactive regex testing tool): https://regex101.com

- Sebastian Ruder — "A Review of the Neural History of NLP": https://ruder.io/a-review-of-the-recent-history-of-nlp/

### Assignment

Build a Preprocessing Impact Analyzer:

- Take a small labeled sentiment dataset (e.g., 50-100 movie reviews with positive/negative labels — can be a subset of a public dataset like IMDB)

- Using the TextPreprocessor class from this chapter, process the dataset three different ways: (a) stop words removed including negations, (b) stop words removed excluding negations, (c) no stop word removal at all

- Train a simple classifier (Naive Bayes or Logistic Regression, previewed in Chapter 68) on each of the three preprocessed versions

- Compare validation accuracy across the three preprocessing strategies

- Write a short report explaining which strategy performed best and why, connecting your explanation directly to the negation-removal risk discussed in this chapter

CHECKPOINT: Current Position: Part 10 → Chapter 66 Complete Next: Part 10 → Chapter 67: Text Representation

Type "Continue" to proceed to Chapter 67.

## Part 10: Natural Language Processing

