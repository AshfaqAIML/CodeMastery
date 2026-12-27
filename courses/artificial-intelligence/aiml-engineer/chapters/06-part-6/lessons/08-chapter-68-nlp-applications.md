---
lesson_id: AIML-ENGINEER-CH06-L08
title: "NLP Applications"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 24
order: 8
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-68-nlp-applications"
---

**Summary.** ================================================
**Prerequisites.** None recorded.

---

# NLP Applications

================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Build production-ready text classification systems

- Implement sentiment analysis with both classical and transformer approaches

- Build a Named Entity Recognition pipeline for real-world documents

- Understand extractive and abstractive question answering

- Implement extractive and abstractive text summarization

- Understand the machine translation pipeline and evaluation

- Apply information extraction techniques to unstructured text

- Choose the right approach (classical, fine-tuned, or LLM-based) for each application

### Introduction

The previous chapters built the theoretical and architectural foundation of NLP — tokenization, embeddings, and transformers. This chapter is where that foundation becomes products. Every application in this chapter appears constantly in real AI/ML engineering roles: a fintech company needs sentiment analysis on customer reviews, a legal tech startup needs NER to extract entities from contracts, a healthcare company needs summarization of clinical notes, and a global e-commerce platform needs machine translation.

A recurring theme in this chapter is choice: for every task, you now have three tiers of solution available — a classical statistical approach, a fine-tuned transformer, and a prompted LLM (covered in depth in Part 11). Knowing when each tier is the right engineering decision is what separates a senior engineer from someone who only knows how to call an API.

### Text Classification

Text classification assigns predefined categories to text — the most common and most economically valuable NLP task in industry.

### The Three-Tier Decision Framework

### Tier 1: Classical Baseline

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

texts = [
    "This product exceeded my expectations, highly recommend!",
    "Terrible quality, broke after one day of use.",
    "Average product, does what it says, nothing special.",
    "Absolutely love it, best purchase this year!",
    "Waste of money, would not buy again.",
]
labels = ["positive", "negative", "neutral", "positive", "negative"]

X_train, X_test, y_train, y_test = train_test_split(
    texts, labels, test_size=0.2, random_state=42
)

pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2), max_features=5000)),
    ("classifier", LogisticRegression(max_iter=1000))
])

pipeline.fit(X_train, y_train)
predictions = pipeline.predict(X_test)
print(classification_report(y_test, predictions, zero_division=0))

Why this still matters: a logistic regression baseline trains in seconds, runs inference in microseconds, and is fully interpretable (you can inspect exactly which words drive each prediction). Always build this baseline first — it tells you whether the problem needs a transformer at all, and gives you a number to beat.

### Tier 2: Fine-tuned Transformer (Recap Reference)

The complete fine-tuning workflow for text classification was covered in Chapter 69. The same Trainer-based pipeline applies directly to any classification application in this chapter — sentiment, topic categorization, intent classification, and more.

### Tier 3: LLM Zero-Shot Classification

```py
from openai import OpenAI

client = OpenAI()

def classify_with_llm(text, categories):
    prompt = f"""Classify the following text into exactly one of these categories: {', '.join(categories)}.
Respond with only the category name, nothing else.

Text: "{text}"
Category:"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        temperature=0
    )
    return response.choices[0].message.content.strip()

categories = ["billing", "technical", "account", "feature_request"]
result = classify_with_llm("My card was charged twice for the same order", categories)
print(result)
```

### Sentiment Analysis

Sentiment analysis is a specialization of text classification, but deserves its own treatment because of nuances that trip up production systems.

### Beyond Positive/Negative

Real production sentiment systems typically need more granularity than a binary label:

```py
from transformers import pipeline

# Fine-grained sentiment (1-5 stars) rather than binary positive/negative
sentiment_analyzer = pipeline(
    "sentiment-analysis",
    model="nlptown/bert-base-multilingual-uncased-sentiment"
)

reviews = [
    "It's okay, does the job but nothing impressive.",
    "Absolutely phenomenal, changed how I work every day.",
    "Broke within a week, very disappointed.",
]

for review in reviews:
    result = sentiment_analyzer(review)[0]
    print(f"{review}\n  → {result['label']} (confidence: {result['score']:.3f})\n")
```

### Handling Negation and Sarcasm

Two well-known failure modes in sentiment analysis:

# Negation flips sentiment but shares almost all the same words
examples = [
    "This is a great product",              # positive
    "This is not a great product",           # negative — negation flips it
    "I wouldn't say this is a bad product",  # positive — double negation
]

# Sarcasm often uses positive words to express negative sentiment
sarcastic_examples = [
    "Oh great, my flight got cancelled again. Just wonderful.",   # negative, despite "great"/"wonderful"
]

# Classical bag-of-words models struggle badly with both patterns.
# Transformer models handle negation reasonably well (due to attention over full context)
# but sarcasm remains a genuinely hard, mostly unsolved problem requiring
# world knowledge and tone understanding — even large LLMs are not perfectly reliable here.

### Aspect-Based Sentiment Analysis (ABSA)

Real reviews often express different sentiment toward different aspects of a product in the same sentence: "The camera is amazing but the battery life is terrible." Standard sentiment analysis would average these into a confusing neutral score. ABSA extracts sentiment per aspect.

```py
def simple_aspect_sentiment(text, aspects, sentiment_pipeline):
    """
    A lightweight ABSA approach: for each aspect, extract the sentence
    fragment mentioning it and classify that fragment independently.
    """
    import re
    results = {}
    sentences = re.split(r'(?<=[.!?])\s+', text)

    for aspect in aspects:
        relevant = [s for s in sentences if aspect.lower() in s.lower()]
        if relevant:
            combined = " ".join(relevant)
            sentiment = sentiment_pipeline(combined)[0]
            results[aspect] = sentiment
        else:
            results[aspect] = None

    return results

sentiment_analyzer = pipeline("sentiment-analysis")
text = "The camera is absolutely amazing and takes stunning photos. However, the battery life is terrible and dies within a few hours."
aspects = ["camera", "battery"]

results = simple_aspect_sentiment(text, aspects, sentiment_analyzer)
for aspect, sentiment in results.items():
    print(f"{aspect}: {sentiment}")
```

Production ABSA systems typically use models fine-tuned specifically for joint aspect-extraction-and-sentiment (a sequence labeling task), rather than this simplified sentence-splitting heuristic — but the heuristic is a reasonable and fast starting point.

### Named Entity Recognition

NER identifies and classifies named entities in text — people, organizations, locations, dates, monetary values — and is foundational for information extraction, search, and knowledge graph construction.

### Using a Pre-trained NER Pipeline

```py
from transformers import pipeline

ner = pipeline("ner", grouped_entities=True)

text = """Tim Cook, CEO of Apple, announced during a press conference in Cupertino 
that the company would invest $10 billion in AI infrastructure by 2027, 
partnering with Microsoft and OpenAI on the initiative."""

entities = ner(text)

for entity in entities:
    print(f"{entity['word']:20s} → {entity['entity_group']:6s} (confidence: {entity['score']:.3f})")
```

Typical output categories:

### Custom NER for Domain-Specific Entities

Generic NER models recognize generic categories. Real applications often need domain-specific entities — a legal document processor needs to extract "CONTRACT_PARTY" and "EFFECTIVE_DATE"; a medical system needs "DRUG_NAME" and "DOSAGE". This requires fine-tuning a token classification model on labeled domain data.

```py
from transformers import AutoTokenizer, AutoModelForTokenClassification
import torch

# Conceptual structure of a fine-tuned domain NER model
# (fine-tuning process follows the same Trainer pattern as Chapter 69,
#  but with per-token labels instead of per-sequence labels)

model_name = "path/to/fine-tuned-legal-ner-model"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForTokenClassification.from_pretrained(model_name)

text = "This Agreement is effective as of January 1, 2026, between Acme Corp and Beta Industries."

tokens = tokenizer(text, return_tensors="pt")
with torch.no_grad():
    outputs = model(**tokens)

predictions = torch.argmax(outputs.logits, dim=-1)
predicted_labels = [model.config.id2label[p.item()] for p in predictions[0]]

word_tokens = tokenizer.convert_ids_to_tokens(tokens["input_ids"][0])
for token, label in zip(word_tokens, predicted_labels):
    if label != "O":   # "O" means "Outside" any entity
        print(f"{token}: {label}")
```

BIO Tagging Scheme: Token classification models use the BIO scheme to mark entity boundaries: B-eginning of an entity, I-nside an entity (continuation), O-utside any entity. For example, "New York City" would be tagged B-LOC I-LOC I-LOC, allowing the model to distinguish adjacent entities of the same type.

### Question Answering

### Extractive Question Answering

Extractive QA finds the answer as a literal span of text within a given context passage — the model does not generate new words, it points to where the answer already exists.

```py
from transformers import pipeline

qa_pipeline = pipeline("question-answering", model="deepset/roberta-base-squad2")

context = """
The Transformer architecture was introduced in the paper "Attention Is All You Need" 
in 2017 by researchers at Google. It relies entirely on attention mechanisms, 
eliminating the need for recurrence and convolutions. This architecture became 
the foundation for models like BERT, GPT, and T5.
"""

questions = [
    "When was the Transformer architecture introduced?",
    "What mechanism does the Transformer rely on?",
    "Who introduced the Transformer architecture?"
]

for question in questions:
    result = qa_pipeline(question=question, context=context)
    print(f"Q: {question}")
    print(f"A: {result['answer']} (confidence: {result['score']:.3f})\n")
```

Extractive QA models (typically fine-tuned BERT/RoBERTa variants on datasets like SQuAD) output a start position and end position within the context, and the answer is simply the substring between them. This means extractive QA can never produce an answer that isn't literally present in the source text — a useful safety property for grounding, but a limitation when the answer requires synthesis across multiple parts of the context.

### Abstractive Question Answering

Abstractive QA generates a natural language answer, potentially synthesizing information rather than only extracting a span. This is what modern LLM-based question answering (and RAG systems in Part 11) typically do.

```py
from openai import OpenAI

client = OpenAI()

def abstractive_qa(question, context):
    prompt = f"""Answer the question based only on the context provided. 
If the answer is not in the context, say "I cannot find this information in the provided context."

Context: {context}

Question: {question}
Answer:"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        temperature=0
    )
    return response.choices[0].message.content

context = "The Transformer architecture, introduced in 2017, eliminated recurrence entirely in favor of attention mechanisms, enabling far greater parallelization during training compared to RNNs and LSTMs."

answer = abstractive_qa("Why was the Transformer faster to train than RNNs?", context)
print(answer)
```

Extractive vs Abstractive comparison:

### Text Summarization

### Extractive Summarization

Extractive summarization selects and stitches together the most important existing sentences from the source text, rather than generating new ones.

```py
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re

def extractive_summarize(text, num_sentences=3):
    """
    Simple extractive summarization using TF-IDF sentence scoring.
    Ranks sentences by their similarity to the overall document.
    """
    sentences = re.split(r'(?<=[.!?])\s+', text.strip())

    if len(sentences) <= num_sentences:
        return text

    vectorizer = TfidfVectorizer(stop_words="english")
    sentence_vectors = vectorizer.fit_transform(sentences)

    # Score each sentence by average similarity to all other sentences
    similarity_matrix = cosine_similarity(sentence_vectors)
    scores = similarity_matrix.sum(axis=1)

    ranked_indices = np.argsort(scores)[::-1][:num_sentences]
    ranked_indices = sorted(ranked_indices)   # preserve original order

    summary = " ".join([sentences[i] for i in ranked_indices])
    return summary

document = """
Artificial intelligence has transformed numerous industries in recent years. 
Healthcare providers now use AI for diagnostic imaging and drug discovery. 
Financial institutions leverage machine learning for fraud detection and algorithmic trading. 
The retail sector uses recommendation systems to personalize shopping experiences. 
However, these advances also raise concerns about job displacement and algorithmic bias. 
Researchers continue to work on making AI systems more transparent and fair. 
Governments worldwide are developing regulatory frameworks to govern AI deployment. 
The pace of AI innovation shows no signs of slowing down.
"""

summary = extractive_summarize(document, num_sentences=3)
print(summary)
```

### Abstractive Summarization

Abstractive summarization generates new sentences that capture the meaning of the source, often more concise and readable than extractive summaries, at the cost of higher hallucination risk.

```py
from transformers import pipeline

summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

document = """
Artificial intelligence has transformed numerous industries in recent years. 
Healthcare providers now use AI for diagnostic imaging and drug discovery. 
Financial institutions leverage machine learning for fraud detection and algorithmic trading. 
The retail sector uses recommendation systems to personalize shopping experiences. 
However, these advances also raise concerns about job displacement and algorithmic bias.
"""

summary = summarizer(document, max_length=60, min_length=20, do_sample=False)
print(summary[0]["summary_text"])
```

### Summarization Evaluation: ROUGE

```py
from rouge_score import rouge_scorer

reference_summary = "AI has transformed healthcare, finance, and retail, though it raises concerns about jobs and bias."
generated_summary = "AI has changed many industries including healthcare and finance, but raises job and fairness concerns."

scorer = rouge_scorer.RougeScorer(["rouge1", "rouge2", "rougeL"], use_stemmer=True)
scores = scorer.score(reference_summary, generated_summary)

for metric, score in scores.items():
    print(f"{metric}: Precision={score.precision:.3f}, Recall={score.recall:.3f}, F1={score.fmeasure:.3f}")
```

ROUGE-1 measures unigram (single word) overlap, ROUGE-2 measures bigram overlap, and ROUGE-L measures the longest common subsequence — capturing sentence-level structure similarity. Higher scores indicate closer overlap with a human-written reference summary, though ROUGE has well-known limitations: it rewards word overlap even when a paraphrased summary captures the meaning perfectly with completely different words.

### Machine Translation

```py
from transformers import pipeline

translator = pipeline("translation_en_to_de", model="Helsinki-NLP/opus-mt-en-de")

text = "The quarterly earnings report exceeded analyst expectations."
result = translator(text)
print(result[0]["translation_text"])

# Multilingual translation using NLLB (No Language Left Behind)
multilingual_translator = pipeline(
    "translation",
    model="facebook/nllb-200-distilled-600M",
    src_lang="eng_Latn",
    tgt_lang="hin_Deva"
)
result = multilingual_translator("Machine learning is transforming global industries.")
print(result[0]["translation_text"])
```

### Translation Evaluation: BLEU

```py
from sacrebleu import corpus_bleu

references = [["The cat sits on the mat."]]
hypotheses = ["The cat is sitting on the mat."]

bleu = corpus_bleu(hypotheses, references)
print(f"BLEU score: {bleu.score:.2f}")
```

BLEU measures n-gram precision between machine translation output and one or more human reference translations. Like ROUGE, it penalizes valid paraphrases that use different but equally correct wording, which is why human evaluation remains important for production translation quality assessment.

### Information Extraction

Information extraction pulls structured data (relationships, facts, key-value pairs) out of unstructured text — the technique behind resume parsers, invoice processors, and contract analyzers.

```py
import re
from transformers import pipeline

def extract_invoice_fields(text):
    """
    Combines regex (for highly structured patterns) with NER
    (for named entities) — a common real-world information extraction pattern.
    """
    patterns = {
        "invoice_number": r"Invoice\s*#?:?\s*(\w+-?\d+)",
        "amount": r"\$\s?([\d,]+\.\d{2})",
        "date": r"(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})",
        "email": r"[\w.+-]+@[\w-]+\.[\w.-]+"
    }

    extracted = {}
    for field, pattern in patterns.items():
        match = re.search(pattern, text)
        extracted[field] = match.group(1) if match else None

    ner = pipeline("ner", grouped_entities=True)
    entities = ner(text)
    extracted["organizations"] = [e["word"] for e in entities if e["entity_group"] == "ORG"]

    return extracted

invoice_text = """
Invoice #: INV-20264521
Date: 03/15/2026
Bill To: Acme Corporation
Amount Due: $4,250.00
Contact: billing@acmecorp.com
"""

result = extract_invoice_fields(invoice_text)
for field, value in result.items():
    print(f"{field}: {value}")
```

The professional pattern: regex handles highly structured, predictable formats (invoice numbers, dates, emails, currency amounts) reliably and with zero training cost. NER handles free-text entity extraction where format is not fixed. Modern systems increasingly use LLMs with structured output (function calling, covered in Part 11) for the hardest extraction cases where regex and NER both fall short — for example, extracting nested contractual obligations from legal prose.

### Common Mistakes

Applying binary sentiment analysis where aspect-based analysis is needed. Averaging conflicting sentiments in one sentence produces a misleadingly neutral score that hides genuinely useful signal.

Using extractive summarization when synthesis is required, or abstractive summarization when hallucination is unacceptable. Choosing the wrong summarization tier for the risk profile of the application (e.g., using abstractive summarization for legal or medical documents) can introduce fabricated information into critical output.

Evaluating translation or summarization quality using only automated metrics. BLEU and ROUGE correlate imperfectly with human judgment, especially for creative paraphrasing; production systems should include periodic human evaluation, not rely on automated scores alone.

Ignoring domain shift in NER. A generic NER model trained on news text will perform poorly on legal, medical, or technical domain text where entity types and writing style differ substantially — domain-specific fine-tuning is often necessary.

Not handling the "no answer" case in extractive QA. Real-world questions are frequently not answerable from the given context; production systems must handle low-confidence scores explicitly rather than always returning the highest-scoring (but potentially wrong) span.

### Interview Questions

### Beginner Level

What is the difference between extractive and abstractive summarization?

Extractive summarization selects and combines existing sentences directly from the source text without altering their wording. Abstractive summarization generates new sentences that capture the meaning of the source, potentially using entirely different words and synthesizing information across sentences, at higher risk of introducing inaccuracies.

What does the BIO tagging scheme represent in Named Entity Recognition?

BIO stands for Beginning, Inside, and Outside. Each token in a sequence is labeled B- at the start of an entity, I- for tokens continuing that same entity, and O for tokens outside any entity. This scheme allows models to correctly distinguish adjacent, separate entities of the same type.

Why is BLEU score not a perfect measure of translation quality?

BLEU measures n-gram overlap between a machine translation and reference translations. A translation can be entirely correct and fluent while using different word choices or sentence structure than the reference, resulting in a low BLEU score despite being a high-quality translation. This is why BLEU should be supplemented with human evaluation.

### Intermediate Level

Explain the tradeoffs between the three-tier approach (classical, fine-tuned transformer, LLM prompting) for text classification.

Classical approaches (TF-IDF + logistic regression) train and run near-instantly, are fully interpretable, and need minimal labeled data, but their accuracy ceiling is lower and they struggle with nuanced language. Fine-tuned transformers achieve higher accuracy and handle context and nuance well but require hundreds to thousands of labeled examples and a training/deployment pipeline. LLM prompting requires no training data at all and adapts instantly to new categories, but has higher per-request latency and cost, and can be less consistent without careful prompt engineering. The right choice depends on data availability, latency/cost constraints, and how often categories change.

Why is extractive question answering generally preferred over abstractive question answering in compliance-sensitive applications?

Extractive QA outputs a literal span of text copied directly from the provided context, meaning the answer is guaranteed to exist verbatim in the source document — there is no mechanism by which the model can fabricate information. Abstractive QA generates new text and can synthesize or subtly alter facts, introducing hallucination risk. In domains like legal, medical, or financial compliance, where an incorrect fabricated answer carries real consequences, the traceability and grounding of extractive QA is often required even at the cost of reduced flexibility.

How would you build an aspect-based sentiment analysis system for a product with multiple distinct features being discussed in reviews?

A lightweight approach splits reviews into sentences or clauses, identifies which sentences mention which product aspects (using keyword matching or a fine-tuned aspect-extraction model), and runs sentiment classification independently on each aspect-relevant fragment. A more robust production approach fine-tunes a joint sequence-labeling model that simultaneously identifies aspect terms and their associated sentiment polarity in a single pass, trained on aspect-annotated review data (such as the SemEval ABSA datasets).

### Advanced Level

Discuss the failure modes of ROUGE and BLEU as automated evaluation metrics, and describe an alternative evaluation approach that addresses these limitations.

ROUGE and BLEU are both based on surface-level n-gram overlap between generated text and reference text, meaning they penalize valid paraphrases and synonyms even when meaning is preserved, and can reward outputs that share words with the reference while missing its actual meaning. They also do not directly measure factual correctness, fluency, or hallucination. Alternative approaches include embedding-based metrics like BERTScore, which compares semantic similarity of contextual embeddings rather than exact word overlap; LLM-as-judge evaluation, where a strong model is prompted to score outputs against criteria like faithfulness and relevance (covered in depth in Part 11's Chapter 83); and human evaluation panels, which remain the gold standard despite being slower and more expensive to run at scale.

### Practical Exercises

Exercise 1: Build a three-tier sentiment classifier (TF-IDF+LogisticRegression, fine-tuned DistilBERT, and LLM zero-shot) on the same small dataset and compare accuracy, latency, and interpretability.

Exercise 2: Extend the aspect-based sentiment function to handle a real product review dataset with at least 4 distinct aspects, and visualize the aspect-sentiment breakdown.

Exercise 3: Build a resume parser using the information extraction pattern (regex + NER) that extracts name, email, phone number, and listed skills from 5 sample resumes.

Exercise 4: Compare extractive and abstractive summarization outputs on the same 3 news articles, and score both using ROUGE against a human-written reference summary.

Exercise 5: Build an extractive QA system over a small custom knowledge base (5-10 paragraphs) and test it with 10 questions, including at least 2 questions that are not answerable from the context — verify the model's confidence score correctly drops for unanswerable questions.

### Mini Project: Customer Feedback Analysis Pipeline

```py
# feedback_analysis_pipeline.py
# End-to-end NLP application combining sentiment analysis, NER, 
# and information extraction on customer feedback data

from transformers import pipeline
import re
from collections import Counter

class FeedbackAnalyzer:
    def __init__(self):
        print("Loading models...")
        self.sentiment_pipeline = pipeline(
            "sentiment-analysis",
            model="nlptown/bert-base-multilingual-uncased-sentiment"
        )
        self.ner_pipeline = pipeline("ner", grouped_entities=True)
        print("Models loaded.\n")

    def analyze_sentiment(self, text):
        result = self.sentiment_pipeline(text[:512])[0]   # truncate to model limit
        star_rating = int(result["label"][0])
        return {
            "star_rating": star_rating,
            "sentiment": "positive" if star_rating >= 4 else "negative" if star_rating <= 2 else "neutral",
            "confidence": result["score"]
        }

    def extract_entities(self, text):
        entities = self.ner_pipeline(text)
        return {
            "organizations": [e["word"] for e in entities if e["entity_group"] == "ORG"],
            "people": [e["word"] for e in entities if e["entity_group"] == "PER"],
            "locations": [e["word"] for e in entities if e["entity_group"] == "LOC"]
        }

    def extract_mentioned_issues(self, text, issue_keywords):
        """Simple keyword-based issue detection — a lightweight information extraction step"""
        text_lower = text.lower()
        return [issue for issue in issue_keywords if issue in text_lower]

    def analyze_feedback_batch(self, feedback_list, issue_keywords):
        results = []
        for feedback in feedback_list:
            sentiment = self.analyze_sentiment(feedback)
            entities = self.extract_entities(feedback)
            issues = self.extract_mentioned_issues(feedback, issue_keywords)

            results.append({
                "text": feedback,
                "sentiment": sentiment,
                "entities": entities,
                "issues": issues
            })
        return results

    def generate_report(self, results):
        print("=" * 70)
        print("  CUSTOMER FEEDBACK ANALYSIS REPORT")
        print("=" * 70)

        total = len(results)
        sentiment_counts = Counter(r["sentiment"]["sentiment"] for r in results)
        all_issues = [issue for r in results for issue in r["issues"]]
        issue_counts = Counter(all_issues)

        print(f"\nTotal feedback analyzed: {total}")
        print(f"\nSentiment Breakdown:")
        for sentiment, count in sentiment_counts.items():
            pct = (count / total) * 100
            print(f"  {sentiment:10s}: {count:3d} ({pct:.1f}%)")

        if issue_counts:
            print(f"\nTop Reported Issues:")
            for issue, count in issue_counts.most_common(5):
                print(f"  {issue:20s}: {count} mentions")

        negative_feedback = [r for r in results if r["sentiment"]["sentiment"] == "negative"]
        if negative_feedback:
            print(f"\nSample Negative Feedback Requiring Attention:")
            for r in negative_feedback[:3]:
                print(f"  - \"{r['text'][:80]}...\"")


if __name__ == "__main__":
    analyzer = FeedbackAnalyzer()

    feedback_samples = [
        "The delivery from FastShip was late and the packaging from Acme Corp was damaged.",
        "Absolutely love this product, works perfectly every time!",
        "Customer service was unhelpful and the app keeps crashing on my phone.",
        "Decent product but the price is a bit high compared to competitors.",
        "The battery life is terrible and it stopped charging after two weeks.",
        "Fast shipping and great quality, will buy again from this store.",
    ]

    issue_keywords = ["delivery", "packaging", "battery", "crashing", "price", "customer service"]

    results = analyzer.analyze_feedback_batch(feedback_samples, issue_keywords)
    analyzer.generate_report(results)
```

What this project teaches:

- Combining multiple NLP applications (sentiment + NER + keyword extraction) into a single production pipeline

- Structuring a reusable class-based analyzer rather than standalone scripts

- Generating an aggregate business report from individual text-level predictions — the actual deliverable stakeholders care about

### Chapter Summary

- Text classification should follow a three-tier decision framework: classical baseline, fine-tuned transformer, or LLM prompting, chosen based on data availability, latency, and cost constraints

- Sentiment analysis in production must account for negation, sarcasm, and mixed sentiment via aspect-based analysis rather than a single overall score

- NER uses the BIO tagging scheme and often requires domain-specific fine-tuning beyond generic pre-trained models

- Extractive QA guarantees grounded, traceable answers; abstractive QA offers flexibility and synthesis at the cost of hallucination risk

- Extractive summarization selects existing sentences; abstractive summarization generates new text; evaluation via ROUGE has known limitations around paraphrase sensitivity

- Machine translation quality is evaluated with BLEU, which shares the same paraphrase-sensitivity limitations as ROUGE

- Information extraction combines regex (structured patterns), NER (free-text entities), and increasingly LLMs (complex, nested extraction) in a layered approach

- Every application in this chapter has a natural extension into LLM-based approaches, covered in full depth starting in Part 11

### Cheat Sheet

# Text Classification (three tiers)
# Tier 1: TfidfVectorizer + LogisticRegression
# Tier 2: AutoModelForSequenceClassification (fine-tuned)
# Tier 3: LLM prompting with candidate categories

# Sentiment Analysis
from transformers import pipeline
sentiment = pipeline("sentiment-analysis", model="nlptown/bert-base-multilingual-uncased-sentiment")

# NER
ner = pipeline("ner", grouped_entities=True)
# BIO tags: B-<TYPE>, I-<TYPE>, O

# Extractive QA
qa = pipeline("question-answering", model="deepset/roberta-base-squad2")
qa(question=q, context=c)

# Summarization
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

# Translation
translator = pipeline("translation_en_to_de", model="Helsinki-NLP/opus-mt-en-de")

# Evaluation metrics
from rouge_score import rouge_scorer          # summarization
from sacrebleu import corpus_bleu             # translation

### Revision Notes

- Three-tier framework for classification: classical → fine-tuned transformer → LLM prompting

- Aspect-based sentiment analysis solves the "mixed sentiment in one sentence" problem

- BIO tagging: B-eginning, I-nside, O-utside — the standard scheme for entity boundary marking

- Extractive QA = span from context, low hallucination risk; Abstractive QA = generated, higher risk, more flexible

- Extractive summarization = select sentences; Abstractive summarization = generate new text

- ROUGE (summarization) and BLEU (translation) both measure n-gram overlap and penalize valid paraphrases

- Information extraction layers: regex (structured) → NER (entities) → LLM (complex/nested)

### Further Reading

- HuggingFace Task Guides: https://huggingface.co/docs/transformers/tasks/sequence_classification

- SQuAD Dataset and Leaderboard: https://rajpurkar.github.io/SQuAD-explorer/

- ROUGE: A Package for Automatic Evaluation of Summaries (Lin, 2004)

- BLEU: a Method for Automatic Evaluation of Machine Translation (Papineni et al., 2002)

- BERTScore: Evaluating Text Generation with BERT (Zhang et al., 2020)

### Assignment

Build a Multi-Application NLP Dashboard that processes a batch of raw customer emails and, for each email:

- Classifies the email into a department category (billing, technical, sales, general)

- Runs sentiment analysis and flags any email with negative sentiment and high urgency language

- Extracts named entities (people, organizations, dates) mentioned in the email

- Extracts any structured fields present (order numbers, amounts, dates) using regex

- Generates a one-sentence extractive summary of each email

- Produces a final aggregate report showing department distribution, sentiment breakdown, and the top 3 most urgent emails requiring immediate response

This project should combine techniques from Chapters 66 through 70 into a single working pipeline, previewing the kind of full-pipeline thinking required for the GenAI and MLOps parts ahead.

CHECKPOINT: Current Position: Part 10 → Chapter 70 Complete Next: Part 10 → Chapter 71: NLP Projects

Type "Continue" to proceed to Chapter 71.

================================================

