---
lesson_id: AIML-ENGINEER-CH06-L09
title: "NLP Projects"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 17
order: 9
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-69-nlp-projects"
---

**Summary.** ================================================
**Prerequisites.** None recorded.

---

# NLP Projects

================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Build five complete, portfolio-ready NLP applications from data to deployment-ready code

- Structure NLP projects using professional folder conventions

- Choose appropriate architectures and tech stacks for different NLP problem types

- Write compelling resume descriptions that translate technical work into business impact

- Combine techniques from Chapters 66-70 into cohesive, end-to-end systems

### Introduction

Theory and isolated code snippets build understanding, but portfolios get interviews. This chapter delivers five complete NLP projects, each demonstrating a distinct category of real-world application that recruiters and hiring managers actively look for: sentiment analysis, named entity recognition, summarization, resume parsing, and conversational AI.

Each project includes the same information a hiring manager or a GitHub visitor would want to see: what problem it solves, how it's architected, what technologies power it, and how to talk about it in an interview or on a resume. Build at least two of these yourself, modify them meaningfully, and push them to GitHub — a customized version of these projects is worth far more than a perfect copy.

### Project 1: Sentiment Analysis Dashboard

### Problem Statement

Businesses need to monitor customer sentiment across reviews, social media, and support tickets at scale, with a visual interface non-technical stakeholders can use directly.

### Architecture

Raw Text Input (CSV upload / API)
        │
        ▼
Preprocessing (cleaning, language detection)
        │
        ▼
Fine-tuned DistilBERT Sentiment Model
        │
        ▼
Aggregation Layer (per-category, per-time-period stats)
        │
        ▼
Streamlit Dashboard (charts, filters, drill-down)

### Tech Stack

### Dataset

Amazon Product Reviews, IMDB Reviews, or a custom-scraped dataset of company reviews (Google Reviews, Trustpilot exports).

### Core Implementation

```py
# app.py — Streamlit Sentiment Dashboard
import streamlit as st
import pandas as pd
import plotly.express as px
from transformers import pipeline

st.set_page_config(page_title="Sentiment Dashboard", layout="wide")

@st.cache_resource
def load_model():
    return pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")

sentiment_model = load_model()

st.title("Customer Sentiment Dashboard")

uploaded_file = st.file_uploader("Upload customer feedback CSV (must contain a 'text' column)", type="csv")

if uploaded_file:
    df = pd.read_csv(uploaded_file)

    with st.spinner("Analyzing sentiment..."):
        results = sentiment_model(df["text"].tolist(), truncation=True, batch_size=16)
        df["sentiment"] = [r["label"] for r in results]
        df["confidence"] = [r["score"] for r in results]

    col1, col2, col3 = st.columns(3)
    col1.metric("Total Reviews", len(df))
    col2.metric("Positive %", f"{(df['sentiment'] == 'POSITIVE').mean():.1%}")
    col3.metric("Negative %", f"{(df['sentiment'] == 'NEGATIVE').mean():.1%}")

    fig = px.pie(df, names="sentiment", title="Sentiment Distribution")
    st.plotly_chart(fig, use_container_width=True)

    st.subheader("Low-Confidence / Ambiguous Reviews")
    st.dataframe(df[df["confidence"] < 0.7][["text", "sentiment", "confidence"]])

    st.subheader("All Results")
    st.dataframe(df)
```

### Folder Structure

sentiment-dashboard/
├── app.py
├── src/
│   ├── preprocessing.py
│   └── model_utils.py
├── data/
│   └── sample_reviews.csv
├── requirements.txt
├── README.md
└── .gitignore

### Resume Description

"Built and deployed an interactive sentiment analysis dashboard using a fine-tuned DistilBERT model and Streamlit, enabling non-technical stakeholders to analyze customer feedback trends across 10,000+ reviews with automated confidence-based flagging of ambiguous cases."

### Project 2: Named Entity Recognition System

### Problem Statement

Legal, financial, and news organizations need to automatically extract structured entities (people, organizations, locations, monetary values, dates) from large volumes of unstructured documents.

### Architecture

Document Upload (PDF/TXT)
        │
        ▼
Text Extraction (PyPDF2 / pdfplumber for PDFs)
        │
        ▼
Sentence Segmentation
        │
        ▼
NER Pipeline (spaCy or fine-tuned transformer)
        │
        ▼
Entity Aggregation + Deduplication
        │
        ▼
FastAPI Endpoint returning structured JSON

### Tech Stack

### Core Implementation

```py
# ner_service.py — FastAPI NER extraction service
from fastapi import FastAPI, UploadFile
import spacy
import pdfplumber
from collections import defaultdict

app = FastAPI(title="Document Entity Extraction API")
nlp = spacy.load("en_core_web_trf")

def extract_text_from_pdf(file) -> str:
    text = ""
    with pdfplumber.open(file) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    return text

def extract_entities(text: str) -> dict:
    doc = nlp(text)
    entities = defaultdict(set)

    for ent in doc.ents:
        entities[ent.label_].add(ent.text.strip())

    return {label: sorted(list(values)) for label, values in entities.items()}

@app.post("/extract-entities")
async def extract_entities_endpoint(file: UploadFile):
    if file.filename.endswith(".pdf"):
        text = extract_text_from_pdf(file.file)
    else:
        text = (await file.read()).decode("utf-8")

    entities = extract_entities(text)

    return {
        "filename": file.filename,
        "entity_count": sum(len(v) for v in entities.values()),
        "entities": entities
    }
```

### Folder Structure

ner-extraction-system/
├── ner_service.py
├── src/
│   ├── pdf_parser.py
│   └── entity_utils.py
├── tests/
│   └── test_extraction.py
├── requirements.txt
└── README.md

### Resume Description

"Developed a FastAPI-based document entity extraction service using spaCy transformer-based NER, automatically parsing PDF and text documents to extract people, organizations, dates, and monetary values, reducing manual document review time significantly."

### Project 3: Text Summarization API

### Problem Statement

Content teams, researchers, and legal reviewers need concise summaries of long documents without reading every page — a common request from any team drowning in reports, articles, or transcripts.

### Architecture

Long Document Input
        │
        ▼
Chunking (split into model-context-sized segments)
        │
        ▼
Per-Chunk Abstractive Summarization (BART/T5)
        │
        ▼
Summary-of-Summaries (recursive summarization for very long docs)
        │
        ▼
FastAPI Endpoint + Optional ROUGE self-evaluation

### Tech Stack

### Core Implementation

```py
# summarization_api.py
from fastapi import FastAPI
from pydantic import BaseModel
from transformers import pipeline
import re

app = FastAPI(title="Document Summarization API")
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

class SummarizeRequest(BaseModel):
    text: str
    max_length: int = 130
    min_length: int = 30

def chunk_text(text: str, max_words: int = 800) -> list[str]:
    """Splits long text into chunks at sentence boundaries, respecting model context limits"""
    sentences = re.split(r'(?<=[.!?])\s+', text)
    chunks, current_chunk, word_count = [], [], 0

    for sentence in sentences:
        words_in_sentence = len(sentence.split())
        if word_count + words_in_sentence > max_words and current_chunk:
            chunks.append(" ".join(current_chunk))
            current_chunk, word_count = [], 0
        current_chunk.append(sentence)
        word_count += words_in_sentence

    if current_chunk:
        chunks.append(" ".join(current_chunk))

    return chunks

@app.post("/summarize")
async def summarize_document(request: SummarizeRequest):
    chunks = chunk_text(request.text)

    chunk_summaries = []
    for chunk in chunks:
        result = summarizer(chunk, max_length=request.max_length,
                            min_length=request.min_length, do_sample=False)
        chunk_summaries.append(result[0]["summary_text"])

    combined_summary = " ".join(chunk_summaries)

    # If multiple chunks were summarized, run a second pass to condense further
    if len(chunk_summaries) > 1:
        final_result = summarizer(combined_summary, max_length=request.max_length,
                                  min_length=request.min_length, do_sample=False)
        final_summary = final_result[0]["summary_text"]
    else:
        final_summary = combined_summary

    return {
        "original_word_count": len(request.text.split()),
        "summary_word_count": len(final_summary.split()),
        "compression_ratio": round(len(final_summary.split()) / len(request.text.split()), 3),
        "summary": final_summary
    }
```

### Folder Structure

summarization-api/
├── summarization_api.py
├── src/
│   └── chunking.py
├── tests/
│   └── test_summarization.py
├── requirements.txt
└── README.md

### Resume Description

"Built a production summarization API using BART with a custom recursive chunking strategy to handle documents exceeding model context limits, achieving a 75%+ average compression ratio while preserving key information across multi-page reports."

### Project 4: Resume Parser

### Problem Statement

Recruiters and ATS (Applicant Tracking Systems) need to automatically extract structured candidate information — name, contact info, skills, experience, education — from resumes in inconsistent formats (PDF, DOCX).

### Architecture

Resume Upload (PDF/DOCX)
        │
        ▼
Text Extraction (pdfplumber / python-docx)
        │
        ▼
Section Segmentation (regex-based headers: Experience, Education, Skills)
        │
        ▼
Field Extraction:
  - Contact Info (regex)
  - Named Entities (NER: name, organizations, dates)
  - Skills (keyword matching against skills taxonomy)
        │
        ▼
Structured JSON Output

### Tech Stack

### Core Implementation

```py
# resume_parser.py
import re
import spacy
from rapidfuzz import fuzz

nlp = spacy.load("en_core_web_sm")

SKILLS_TAXONOMY = [
    "Python", "Java", "JavaScript", "SQL", "React", "PyTorch", "TensorFlow",
    "Machine Learning", "Deep Learning", "AWS", "Docker", "Kubernetes",
    "Git", "FastAPI", "Django", "NLP", "Computer Vision", "LangChain"
]

def extract_contact_info(text: str) -> dict:
    email_match = re.search(r"[\w.+-]+@[\w-]+\.[\w.-]+", text)
    phone_match = re.search(r"(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}", text)
    linkedin_match = re.search(r"linkedin\.com/in/[\w-]+", text)

    return {
        "email": email_match.group(0) if email_match else None,
        "phone": phone_match.group(0) if phone_match else None,
        "linkedin": linkedin_match.group(0) if linkedin_match else None
    }

def extract_name(text: str) -> str:
    """Assumes the candidate's name appears in the first few lines as a PERSON entity"""
    first_section = "\n".join(text.strip().split("\n")[:5])
    doc = nlp(first_section)
    for ent in doc.ents:
        if ent.label_ == "PERSON":
            return ent.text
    return None

def extract_skills(text: str, threshold: int = 85) -> list[str]:
    """Fuzzy matches resume text against a known skills taxonomy"""
    text_lower = text.lower()
    found_skills = []

    for skill in SKILLS_TAXONOMY:
        if skill.lower() in text_lower:
            found_skills.append(skill)
        else:
            # Fuzzy match catches variations like "Pytorch" vs "PyTorch"
            words = text.split()
            for word in words:
                if fuzz.ratio(word.lower(), skill.lower()) > threshold:
                    found_skills.append(skill)
                    break

    return sorted(set(found_skills))

def extract_experience_years(text: str) -> int:
    """Extracts stated years of experience if explicitly mentioned"""
    match = re.search(r"(\d+)\+?\s*years?\s*(of)?\s*experience", text, re.IGNORECASE)
    return int(match.group(1)) if match else None

def parse_resume(text: str) -> dict:
    return {
        "name": extract_name(text),
        "contact": extract_contact_info(text),
        "skills": extract_skills(text),
        "years_experience": extract_experience_years(text)
    }


if __name__ == "__main__":
    sample_resume = """
    Priya Sharma
    priya.sharma@email.com | +1-555-234-5678 | linkedin.com/in/priyasharma

    SUMMARY
    Machine Learning Engineer with 4 years of experience building production ML systems.

    SKILLS
    Python, PyTorch, Machine Learning, Deep Learning, AWS, Docker, FastAPI, SQL

    EXPERIENCE
    ML Engineer, TechCorp (2022-Present)
    """

    result = parse_resume(sample_resume)
    print(result)
```

### Folder Structure

resume-parser/
├── resume_parser.py
├── src/
│   ├── document_extraction.py
│   └── skills_taxonomy.py
├── data/
│   └── sample_resumes/
├── requirements.txt
└── README.md

### Resume Description

"Built an automated resume parsing system combining spaCy NER and fuzzy-matched skills taxonomy extraction to convert unstructured PDF/DOCX resumes into structured candidate profiles, processing 500+ resumes with 90%+ field extraction accuracy."

### Project 5: FAQ Chatbot with NLP

### Problem Statement

Customer support teams field the same repetitive questions constantly. A chatbot that automatically matches user queries to the most relevant FAQ answer reduces support load and gives instant responses.

### Architecture

FAQ Knowledge Base (question-answer pairs)
        │
        ▼
Sentence-BERT Embedding (pre-computed, cached)
        │
        ▼
User Query ──► Sentence-BERT Embedding ──► Cosine Similarity Search
        │
        ▼
Top Match Above Threshold? 
   ├── Yes → Return matched FAQ answer
   └── No  → Return "escalate to human agent" fallback

This project is a deliberate preview of the retrieval mechanism that underlies full RAG systems in Part 11 — it is retrieval without generation, the simplest possible retrieval-augmented system.

### Tech Stack

### Core Implementation

```py
# faq_chatbot.py
import streamlit as st
from sentence_transformers import SentenceTransformer, util
import json

FAQ_DATA = [
    {"question": "How do I reset my password?",
     "answer": "Go to Settings > Account > Reset Password, and follow the emailed link."},
    {"question": "What is your refund policy?",
     "answer": "We offer full refunds within 30 days of purchase, no questions asked."},
    {"question": "How do I contact customer support?",
     "answer": "You can reach us via the in-app chat, or email support@company.com."},
    {"question": "Can I change my subscription plan?",
     "answer": "Yes, go to Billing > Manage Subscription to upgrade or downgrade anytime."},
    {"question": "Do you offer a free trial?",
     "answer": "Yes, we offer a 14-day free trial with full access to all features."},
]

SIMILARITY_THRESHOLD = 0.55

@st.cache_resource
def load_model():
    return SentenceTransformer("all-MiniLM-L6-v2")

@st.cache_resource
def build_faq_index(_model):
    questions = [item["question"] for item in FAQ_DATA]
    embeddings = _model.encode(questions, convert_to_tensor=True)
    return embeddings

model = load_model()
faq_embeddings = build_faq_index(model)

def get_best_answer(user_query: str) -> dict:
    query_embedding = model.encode(user_query, convert_to_tensor=True)
    similarities = util.cos_sim(query_embedding, faq_embeddings)[0]

    best_idx = int(similarities.argmax())
    best_score = float(similarities[best_idx])

    if best_score >= SIMILARITY_THRESHOLD:
        return {
            "answer": FAQ_DATA[best_idx]["answer"],
            "matched_question": FAQ_DATA[best_idx]["question"],
            "confidence": best_score,
            "escalate": False
        }
    else:
        return {
            "answer": "I'm not confident I can answer that correctly. Let me connect you with a human agent.",
            "matched_question": None,
            "confidence": best_score,
            "escalate": True
        }

# --- Streamlit Chat Interface ---
st.title("FAQ Support Assistant")

if "history" not in st.session_state:
    st.session_state.history = []

user_input = st.chat_input("Ask a question...")

if user_input:
    result = get_best_answer(user_input)
    st.session_state.history.append(("user", user_input))
    st.session_state.history.append(("bot", result["answer"], result["confidence"], result["escalate"]))

for entry in st.session_state.history:
    if entry[0] == "user":
        st.chat_message("user").write(entry[1])
    else:
        with st.chat_message("assistant"):
            st.write(entry[1])
            if entry[3]:
                st.caption(f"⚠️ Low confidence ({entry[2]:.2f}) — escalation recommended")
            else:
                st.caption(f"Confidence: {entry[2]:.2f}")
```

### Folder Structure

faq-chatbot/
├── faq_chatbot.py
├── data/
│   └── faq_knowledge_base.json
├── src/
│   └── retrieval.py
├── requirements.txt
└── README.md

### Resume Description

"Developed a semantic FAQ chatbot using Sentence-BERT embeddings and cosine similarity retrieval, achieving instant, accurate responses to customer queries with automatic escalation to human agents for low-confidence matches, serving as a foundational retrieval architecture later extended into a full RAG system."

### Common Mistakes Across NLP Projects

Skipping input validation on uploaded documents. Production NLP services must gracefully handle empty files, corrupted PDFs, non-English text, or malformed input rather than crashing.

Loading models on every request instead of caching them. Model loading is expensive; always cache loaded models (@st.cache_resource in Streamlit, module-level globals in FastAPI, or a proper model server) so they load once per process, not once per request.

Hardcoding similarity thresholds without validation. The FAQ chatbot's SIMILARITY_THRESHOLD should be tuned against real user queries and a labeled "should escalate" dataset, not chosen arbitrarily.

Ignoring multi-page or multi-column PDF extraction issues. Real-world resumes and reports often have complex layouts that naive PDF text extraction garbles — always spot-check extracted text against the source document.

Building projects with no README or setup instructions. A project a recruiter cannot run in under 5 minutes effectively does not exist as a portfolio piece — always include clear installation and usage instructions.

### Interview Questions

### Beginner Level

Why is caching model loading important in a production NLP API?

Loading a transformer model involves reading potentially hundreds of megabytes to gigabytes of weights from disk and initializing them into memory, which can take several seconds. If this happens on every incoming request, latency becomes unacceptable and server resources are wasted. Caching ensures the model loads once when the service starts and is reused across all subsequent requests.

In the FAQ chatbot project, why use Sentence-BERT embeddings instead of simple keyword matching?

Keyword matching fails when users phrase questions differently than the FAQ text (for example, "I forgot my password" vs. "How do I reset my password?") despite having the same intent. Sentence-BERT embeddings capture semantic meaning, so questions with similar meaning but different wording still produce similar embeddings and match correctly via cosine similarity.

### Intermediate Level

How would you handle a resume parser encountering resumes in languages other than English?

The parser would need language detection (using a library like langdetect or fasttext) as a first step, then route non-English resumes to language-appropriate NER models (spaCy provides multilingual models) or a multilingual transformer, since an English-only NER model will perform poorly or fail to recognize entities in other languages. Skills matching would also need a multilingual or translated taxonomy.

In the summarization API, why is recursive summarization (summary-of-summaries) necessary, and what are its risks?

Transformer models have a maximum context window, so very long documents must be split into chunks that fit within this limit, each chunk summarized independently, and then those chunk summaries combined and summarized again to produce a single coherent final summary. The risk is information loss and compounding inaccuracy: each summarization pass can drop details or subtly distort meaning, and running this recursively across multiple passes can accumulate these errors, potentially losing important information that appeared in only one chunk.

### Advanced Level

How would you scale the FAQ chatbot's retrieval system from 5 FAQs to 50,000 FAQs, and what would change architecturally?

At small scale, computing cosine similarity against all FAQ embeddings in memory (as done in this project) is fast enough. At 50,000+ FAQs, this brute-force approach becomes a bottleneck, so the architecture would shift to an approximate nearest neighbor index (FAISS, or a managed vector database like Pinecone or Qdrant, covered in Part 11 Chapter 75) using algorithms like HNSW to achieve sub-linear search time. Additionally, at this scale you would likely introduce a reranking stage, where the top-k candidates from fast vector search are re-scored with a more expensive but more accurate cross-encoder model before returning the final answer, and periodically re-embed the FAQ base if the underlying embedding model is updated.

### Practical Exercises

Exercise 1: Extend the Sentiment Analysis Dashboard to support time-series analysis, showing sentiment trends over time if the uploaded CSV includes a date column.

Exercise 2: Add a confidence threshold slider to the NER Extraction System that filters out low-confidence entity predictions, and test its effect on precision.

Exercise 3: Modify the Summarization API to accept a summary_style parameter ("bullet_points" or "paragraph") and adjust the prompt/post-processing accordingly.

Exercise 4: Extend the Resume Parser to extract education history (degree, institution, graduation year) using a combination of regex and NER.

Exercise 5: Add conversation memory to the FAQ Chatbot so it can handle simple follow-up questions like "What about for annual plans?" that depend on the previous question's context.

### Chapter Summary

- Five complete, deployable NLP projects were built: Sentiment Dashboard, NER Extraction System, Summarization API, Resume Parser, and FAQ Chatbot

- Each project maps to a distinct real-world business need and demonstrates a different NLP application category from Chapters 66-70

- Professional project structure (clear folders, README, requirements.txt, tests) is as important to a portfolio as the model logic itself

- The FAQ Chatbot's retrieval architecture is a direct, simplified preview of the RAG systems built in depth in Part 11

- Resume descriptions should always translate technical implementation into measurable business impact, not just list technologies used

### Cheat Sheet

# Sentiment Dashboard: pipeline + Streamlit caching
@st.cache_resource
def load_model(): return pipeline("sentiment-analysis", model="...")

# NER Extraction: spaCy for production-grade entity extraction
import spacy
nlp = spacy.load("en_core_web_trf")
doc = nlp(text)
[(ent.text, ent.label_) for ent in doc.ents]

# Summarization: chunk long docs, summarize recursively
chunks = chunk_text(long_document, max_words=800)
summaries = [summarizer(c)[0]["summary_text"] for c in chunks]

# Resume Parser: regex for structured fields + NER for names
re.search(r"[\w.+-]+@[\w-]+\.[\w.-]+", text)   # email
re.search(r"(\d+)\+?\s*years?\s*experience", text)  # experience

# FAQ Chatbot: Sentence-BERT retrieval
from sentence_transformers import SentenceTransformer, util
embeddings = model.encode(questions, convert_to_tensor=True)
util.cos_sim(query_embedding, embeddings)

### Revision Notes

- Cache model loading in every production NLP service — never reload per-request

- spaCy is production-preferred for NER pipelines; HuggingFace pipeline("ner") is a fast prototyping alternative

- Recursive/hierarchical summarization is the standard pattern for documents exceeding context limits

- Regex + NER + fuzzy matching is the standard layered approach for structured information extraction from resumes and forms

- Sentence-BERT + cosine similarity retrieval is the simplest form of RAG — no generation, just accurate retrieval

- Every portfolio project needs: clear folder structure, README, requirements.txt, and a resume-ready impact statement

### Further Reading

- spaCy Official Documentation: https://spacy.io/usage

- Sentence-Transformers Documentation: https://www.sbert.net

- Streamlit Documentation: https://docs.streamlit.io

- FastAPI Official Tutorial: https://fastapi.tiangolo.com/tutorial/

- Awesome NLP Projects (GitHub curated list): community-maintained project inspiration repository

### Assignment

Choose two of the five projects in this chapter and:

- Extend each with at least one meaningful new feature beyond what is shown here (see Practical Exercises for ideas)

- Deploy both to a publicly accessible URL (Streamlit Community Cloud, HuggingFace Spaces, or Render for FastAPI apps)

- Write a complete README for each including setup instructions, architecture diagram, and example usage

- Push both to GitHub with clean commit history

- Write a 3-sentence resume bullet point for each, following the pattern shown in this chapter (technology + technique + measurable/business impact)

CHECKPOINT: Current Position: Part 10 → Chapter 71 Complete — PART 10: NATURAL LANGUAGE PROCESSING COMPLETE Next: Part 11 → Chapter 72: LLM Fundamentals

Type "Continue" to proceed to Chapter 72, the beginning of Part 11: Generative AI & LLM Engineering.

================================================

