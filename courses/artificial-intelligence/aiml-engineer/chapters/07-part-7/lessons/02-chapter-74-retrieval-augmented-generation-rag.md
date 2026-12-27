---
lesson_id: AIML-ENGINEER-CH07-L02
title: "Retrieval-Augmented Generation (RAG)"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 33
order: 2
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-74-retrieval-augmented-generation-rag"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Retrieval-Augmented Generation (RAG)

## ================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Explain why RAG exists and what fundamental LLM limitations it solves

- Build a naive RAG pipeline from document to answer

- Choose appropriate document loading and chunking strategies

- Understand embedding and vector indexing at a practical level

- Compare dense, sparse, and hybrid retrieval strategies

- Implement BM25 keyword search alongside semantic search

- Apply reranking to improve retrieval precision

- Design advanced RAG architectures (Self-RAG, CRAG, Modular RAG)

- Evaluate RAG systems using the RAGAS framework

- Answer RAG-related interview questions at all levels

### Introduction

Large Language Models are extraordinary at reasoning, writing, and pattern completion — but they have three hard limitations: they only know what was in their training data, they cannot access anything private or recent, and they will confidently hallucinate facts they don't actually know. Retrieval-Augmented Generation (RAG) is the architecture the entire industry converged on to solve this.

RAG is arguably the single most in-demand GenAI engineering skill in the 2026 hiring market. Nearly every "AI Engineer" or "GenAI Engineer" job description mentions it directly or indirectly — vector databases, embeddings, LangChain, retrieval pipelines. This chapter builds your understanding from first principles to production-grade architecture.

### 76.1 Why RAG Exists (LLM Limitations)

### The Three Core Problems RAG Solves

Problem 1: Knowledge Cutoff

An LLM's knowledge is frozen at its training cutoff date. It cannot know about events, documents, or data created after that point.

User: What were our company's Q2 2026 earnings?
LLM (no RAG): I don't have access to your company's financial data...
LLM (with RAG): [retrieves Q2 2026 earnings report] Based on the report, 
                 revenue was $4.2M, up 18% QoQ...

Problem 2: No Access to Private/Proprietary Data

LLMs are trained on public internet data. They have never seen your company's internal wiki, your codebase, your customer support tickets, or your legal contracts.

Problem 3: Hallucination

When an LLM doesn't know something, it does not say "I don't know" by default — it generates the statistically plausible next tokens, which can sound confident and be completely wrong.

### The Core Insight Behind RAG

Instead of trying to cram all knowledge into model weights (expensive, static, unverifiable), give the model access to an external knowledge source at inference time, and let it read from that source before answering — the same way a human researcher looks things up before writing a report.

┌─────────────────────────────────────────────────────┐
│                  WITHOUT RAG                         │
│                                                       │
│   User Question ──────────► LLM ──────► Answer       │
│                    (relies only on                   │
│                     frozen training                  │
│                     data / parameters)                │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                   WITH RAG                           │
│                                                       │
│   User Question ──┬──► Retriever ──► Relevant Docs   │
│                    │         │             │         │
│                    │         ▼             ▼         │
│                    └──────► LLM  ◄─────────┘         │
│                              │                        │
│                              ▼                        │
│                          Grounded Answer              │
│                        (with citations)               │
└─────────────────────────────────────────────────────┘

### RAG vs Fine-Tuning vs Prompt Engineering

Rule of thumb used in industry: Start with prompt engineering. If you need external/private/current knowledge, add RAG. If you need the model to behave in a fundamentally different way (a new "skill" rather than new "knowledge"), consider fine-tuning — often RAG and fine-tuning are combined.

### 76.2 Naive RAG Architecture

The simplest, foundational RAG pipeline has two distinct phases: Indexing (done once, offline) and Retrieval + Generation (done per query, online).

┌─────────────── INDEXING PHASE (offline, one-time) ───────────────┐
│                                                                    │
│  Raw Documents ──► Load ──► Split into Chunks ──► Embed ──► Store │
│  (PDF, DOCX,                (chunking)          (vectors)  in     │
│   web, DB)                                                Vector DB│
└────────────────────────────────────────────────────────────────────┘

┌────────────── RETRIEVAL + GENERATION (online, per query) ─────────┐
│                                                                     │
│  User Query ──► Embed Query ──► Similarity Search ──► Top-K Chunks │
│                                  (Vector DB)                       │
│                                        │                           │
│                                        ▼                           │
│                          Construct Prompt (query + chunks)         │
│                                        │                           │
│                                        ▼                           │
│                              LLM Generates Answer                  │
└─────────────────────────────────────────────────────────────────────┘

### Minimal Working Example

```py
# naive_rag.py
# A minimal end-to-end RAG pipeline using OpenAI embeddings and a
# simple in-memory vector store (no external DB — for learning purposes)

import numpy as np
from openai import OpenAI

client = OpenAI()  # assumes OPENAI_API_KEY is set in environment

# --- Step 1: Our "knowledge base" ---
documents = [
    "Retrieval-Augmented Generation (RAG) combines a retriever with a generator LLM.",
    "Vector databases store embeddings and enable fast similarity search.",
    "Chunking splits large documents into smaller pieces before embedding.",
    "Cosine similarity measures the angle between two vectors, ranging from -1 to 1.",
    "BM25 is a sparse, keyword-based ranking algorithm used in search engines.",
]

# --- Step 2: Embed all documents (indexing phase) ---
def get_embedding(text: str) -> list[float]:
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input=text
    )
    return response.data[0].embedding

doc_embeddings = [get_embedding(doc) for doc in documents]

# --- Step 3: Cosine similarity function ---
def cosine_similarity(a: list[float], b: list[float]) -> float:
    a, b = np.array(a), np.array(b)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

# --- Step 4: Retrieval function ---
def retrieve(query: str, top_k: int = 2) -> list[str]:
    query_embedding = get_embedding(query)
    scores = [cosine_similarity(query_embedding, doc_emb) for doc_emb in doc_embeddings]
    ranked_indices = np.argsort(scores)[::-1][:top_k]
    return [documents[i] for i in ranked_indices]

# --- Step 5: Generation with retrieved context ---
def generate_answer(query: str) -> str:
    retrieved_chunks = retrieve(query, top_k=2)
    context = "\n".join(f"- {chunk}" for chunk in retrieved_chunks)

    prompt = f"""Answer the question using ONLY the context below.
If the answer is not in the context, say "I don't have enough information."

Context:
{context}

Question: {query}

Answer:"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        temperature=0
    )
    return response.choices[0].message.content

# --- Usage ---
if __name__ == "__main__":
    question = "What is chunking used for in RAG?"
    answer = generate_answer(question)
    print(f"Q: {question}")
    print(f"A: {answer}")
```

This minimal example contains every conceptual piece of a production RAG system — it just lacks scale, persistence, and robustness, which the rest of this chapter addresses.

### 76.3 Document Loading and Parsing

Real-world knowledge lives in messy, heterogeneous formats. The loading stage converts raw sources into clean text.

### Common Document Sources and Their Challenges

### Loading with LangChain Document Loaders

```py
from langchain_community.document_loaders import (
    PyPDFLoader,
    Docx2txtLoader,
    WebBaseLoader,
    CSVLoader,
    DirectoryLoader
)

# PDF loading
pdf_loader = PyPDFLoader("company_handbook.pdf")
pdf_docs = pdf_loader.load()   # Returns list of Document objects, one per page

# DOCX loading
docx_loader = Docx2txtLoader("policy.docx")
docx_docs = docx_loader.load()

# Web page loading
web_loader = WebBaseLoader("https://example.com/docs/api-reference")
web_docs = web_loader.load()

# Loading an entire directory of mixed files
directory_loader = DirectoryLoader(
    "./knowledge_base/",
    glob="**/*.pdf",
    loader_cls=PyPDFLoader,
    show_progress=True
)
all_docs = directory_loader.load()

print(f"Loaded {len(all_docs)} document chunks")
print(all_docs[0].page_content[:200])   # Preview first 200 chars
print(all_docs[0].metadata)              # {'source': '...', 'page': 0}
```

### Handling Scanned PDFs with OCR

```py
# For scanned/image-based PDFs, standard text extraction returns nothing.
# Use OCR (Optical Character Recognition) instead.

import pytesseract
from pdf2image import convert_from_path

def ocr_pdf(pdf_path: str) -> str:
    """Extract text from a scanned PDF using OCR"""
    pages = convert_from_path(pdf_path, dpi=300)
    full_text = ""
    for i, page_image in enumerate(pages):
        text = pytesseract.image_to_string(page_image)
        full_text += f"\n--- Page {i+1} ---\n{text}"
    return full_text
```

### Table Extraction

Tables are notoriously difficult for RAG — naive text extraction destroys row/column structure.

```py
import pdfplumber

def extract_tables_from_pdf(pdf_path: str) -> list[list[list[str]]]:
    """Extract structured tables, preserving row/column relationships"""
    all_tables = []
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            tables = page.extract_tables()
            all_tables.extend(tables)
    return all_tables

# Convert a table to markdown for better LLM comprehension
def table_to_markdown(table: list[list[str]]) -> str:
    if not table:
        return ""
    header = table[0]
    rows = table[1:]
    md = "| " + " | ".join(str(h) for h in header) + " |\n"
    md += "|" + "---|" * len(header) + "\n"
    for row in rows:
        md += "| " + " | ".join(str(cell) for cell in row) + " |\n"
    return md
```

Industry insight: Tables should almost always be converted to Markdown format before embedding — LLMs parse and reason over Markdown tables far more reliably than raw extracted text with lost whitespace alignment.

### 76.4 Text Splitting Strategies

Documents must be split into chunks small enough to embed meaningfully and fit within context windows, but large enough to preserve semantic coherence.

### Why Chunking Matters

If chunks are too large: embeddings become diluted (averaging many topics into one vector), retrieval precision drops, and you waste context window space with irrelevant text.

If chunks are too small: you lose surrounding context needed to understand the chunk, and you fragment coherent ideas across multiple chunks.

### Strategy 1: Fixed-Size Chunking

```py
from langchain.text_splitter import CharacterTextSplitter

splitter = CharacterTextSplitter(
    chunk_size=500,      # characters per chunk
    chunk_overlap=50,    # overlap preserves context across chunk boundaries
    separator="\n"
)

chunks = splitter.split_text(long_document_text)
print(f"Created {len(chunks)} chunks")
```

Simple but naive — it can split mid-sentence or mid-idea.

### Strategy 2: Recursive Character Splitting (Most Common Default)

from langchain.text_splitter import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200,
    separators=["\n\n", "\n", ". ", " ", ""]  # tries these in order
)

chunks = splitter.split_documents(loaded_documents)

This splitter tries to split on paragraph breaks first, then sentences, then words — falling back progressively to keep chunks semantically coherent. This is the default choice for most production RAG systems.

### Strategy 3: Semantic Chunking

Instead of splitting by character count, split where the meaning shifts — using embeddings to detect topic boundaries.

from langchain_experimental.text_splitter import SemanticChunker
from langchain_openai import OpenAIEmbeddings

semantic_splitter = SemanticChunker(
    OpenAIEmbeddings(),
    breakpoint_threshold_type="percentile"
)

chunks = semantic_splitter.create_documents([long_document_text])

Semantic chunking produces higher-quality retrieval but is more expensive (requires embedding calls during chunking itself) and slower — a tradeoff worth making for high-value knowledge bases.

### Strategy 4: Document-Structure-Aware Chunking

```py
from langchain.text_splitter import MarkdownHeaderTextSplitter

headers_to_split_on = [
    ("#", "Header 1"),
    ("##", "Header 2"),
    ("###", "Header 3"),
]

markdown_splitter = MarkdownHeaderTextSplitter(headers_to_split_on)
chunks = markdown_splitter.split_text(markdown_document)

# Each chunk retains its header hierarchy as metadata
for chunk in chunks[:2]:
    print(chunk.metadata)   # {'Header 1': 'Chapter 76', 'Header 2': '76.4 Text Splitting'}
    print(chunk.page_content[:100])
```

### Strategy 5: Code-Aware Chunking

from langchain.text_splitter import RecursiveCharacterTextSplitter, Language

python_splitter = RecursiveCharacterTextSplitter.from_language(
    language=Language.PYTHON,
    chunk_size=500,
    chunk_overlap=50
)
# Respects function/class boundaries instead of splitting mid-function
code_chunks = python_splitter.split_text(source_code)

### Chunking Strategy Comparison

### Choosing Chunk Size in Practice

```py
# Common production chunk sizes by use case
CHUNK_SIZE_GUIDE = {
    "short_qa_facts":        {"chunk_size": 256,  "overlap": 20},
    "general_knowledge_base":{"chunk_size": 1000, "overlap": 200},
    "long_form_summarization":{"chunk_size": 2000, "overlap": 300},
    "code_documentation":    {"chunk_size": 500,  "overlap": 50},
}
```

### 76.5 Embedding and Indexing Pipeline

### What Embeddings Actually Represent

An embedding model converts text into a fixed-length numerical vector such that semantically similar texts produce vectors that are close together in vector space (measured by cosine similarity or dot product).

# Conceptual illustration
"The cat sat on the mat"     → [0.021, -0.153, 0.847, ..., 0.032]  (1536 dims)
"A feline rested on the rug" → [0.019, -0.148, 0.851, ..., 0.029]  (very close!)
"Stock prices rose today"    → [0.812, 0.234, -0.041, ..., 0.771]  (far away)

### Popular Embedding Models (2026)

### Full Indexing Pipeline

```py
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_community.document_loaders import DirectoryLoader, PyPDFLoader

def build_index(source_dir: str, persist_dir: str = "./chroma_db"):
    """Complete indexing pipeline: load → split → embed → store"""

    # 1. Load documents
    loader = DirectoryLoader(source_dir, glob="**/*.pdf", loader_cls=PyPDFLoader)
    documents = loader.load()
    print(f"Loaded {len(documents)} raw document pages")

    # 2. Split into chunks
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200
    )
    chunks = splitter.split_documents(documents)
    print(f"Created {len(chunks)} chunks")

    # 3. Embed and store in vector database
    embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

    vectorstore = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory=persist_dir
    )
    print(f"Indexed {len(chunks)} chunks into vector store at {persist_dir}")

    return vectorstore

# Build once
vectorstore = build_index("./knowledge_base/")
```

### Vector Database Comparison

### How Vector Search Works Internally (ANN Indexing)

Exact nearest-neighbor search over millions of vectors is too slow (O(n) per query). Production vector databases use Approximate Nearest Neighbor (ANN) algorithms:

HNSW (Hierarchical Navigable Small World) — most common
  - Builds a multi-layer graph of vectors
  - Search starts at sparse top layer, narrows down through layers
  - O(log n) search time instead of O(n)
  - Trade-off: approximate results, but 95-99% recall in practice

IVF (Inverted File Index)
  - Clusters vectors into buckets (via k-means)
  - Search only within nearest clusters
  - Faster but slightly less accurate than HNSW

Product Quantization (PQ)
  - Compresses vectors to reduce memory footprint
  - Often combined with IVF (IVF-PQ) for billion-scale search

### 76.6 Retrieval Strategies (Dense, Sparse, Hybrid)

### Dense Retrieval (Semantic Search)

Uses embeddings to find conceptually similar text, even without shared keywords.

results = vectorstore.similarity_search(
    query="How do I reset my account password?",
    k=5
)
# Can match: "Steps to recover login credentials" — no shared keywords!

Strength: Captures meaning and paraphrasing. Weakness: Can miss exact matches for specific terms — product codes, names, acronyms, IDs.

### Sparse Retrieval (Keyword Search / BM25)

Uses term-frequency statistics — matches exact words and their variants.

from rank_bm25 import BM25Okapi

corpus = [doc.page_content.split() for doc in chunks]
bm25 = BM25Okapi(corpus)

query = "reset password".split()
scores = bm25.get_scores(query)
top_indices = scores.argsort()[::-1][:5]
top_chunks = [chunks[i] for i in top_indices]

Strength: Excellent for exact terms — SKU numbers, error codes, proper nouns, acronyms like "RAG" or "API_KEY_2026". Weakness: Misses semantic similarity (won't match "reset password" to "recover login credentials").

### Hybrid Search: The Production Standard

Combining both catches what each misses individually.

```py
def hybrid_search(query: str, vectorstore, bm25, chunks, alpha=0.5, k=5):
    """
    Combines dense (semantic) and sparse (BM25) scores.
    alpha=1.0 → pure semantic, alpha=0.0 → pure keyword
    """
    # Dense scores
    dense_results = vectorstore.similarity_search_with_score(query, k=len(chunks))
    dense_scores = {doc.page_content: 1 - score for doc, score in dense_results}

    # Sparse scores
    bm25_scores_raw = bm25.get_scores(query.split())
    max_bm25 = max(bm25_scores_raw) if max(bm25_scores_raw) > 0 else 1
    sparse_scores = {
        chunks[i].page_content: bm25_scores_raw[i] / max_bm25
        for i in range(len(chunks))
    }

    # Combine with weighted sum
    combined_scores = {}
    for text in dense_scores:
        d_score = dense_scores.get(text, 0)
        s_score = sparse_scores.get(text, 0)
        combined_scores[text] = alpha * d_score + (1 - alpha) * s_score

    ranked = sorted(combined_scores.items(), key=lambda x: x[1], reverse=True)
    return ranked[:k]
```

Most production systems use Reciprocal Rank Fusion (RRF) rather than raw score averaging, since dense and sparse scores are on different scales:

```py
def reciprocal_rank_fusion(dense_ranked_ids, sparse_ranked_ids, k=60):
    """
    RRF: score = sum(1 / (k + rank)) across all ranking lists.
    Avoids needing to normalize incompatible score scales.
    """
    scores = {}
    for rank, doc_id in enumerate(dense_ranked_ids):
        scores[doc_id] = scores.get(doc_id, 0) + 1 / (k + rank + 1)
    for rank, doc_id in enumerate(sparse_ranked_ids):
        scores[doc_id] = scores.get(doc_id, 0) + 1 / (k + rank + 1)

    return sorted(scores.items(), key=lambda x: x[1], reverse=True)
```

### 76.7 BM25 and Keyword Search

### The BM25 Formula (Intuition)

BM25 (Best Matching 25) scores documents based on term frequency, adjusted for document length and how rare/common the term is across the whole corpus.

score(D, Q) = Σ IDF(qi) · [f(qi, D) · (k1 + 1)] / [f(qi, D) + k1 · (1 - b + b · |D|/avgdl)]

Where:
  f(qi, D)  = frequency of query term qi in document D
  |D|       = length of document D
  avgdl     = average document length across corpus
  k1        = term frequency saturation parameter (typically 1.2–2.0)
  b         = length normalization parameter (typically 0.75)
  IDF(qi)   = inverse document frequency — rare terms score higher

Intuition without the math: A term that appears often in a short document is a stronger signal than the same frequency in a long document. And a rare term across the whole corpus (like "quantization") is more informative than a common word (like "the").

```py
from rank_bm25 import BM25Okapi

documents = [
    "RAG combines retrieval with generation for grounded answers",
    "Vector databases store embeddings for similarity search",
    "BM25 is a classic keyword-based ranking function",
    "Fine-tuning adjusts model weights on custom data",
]

tokenized_corpus = [doc.lower().split() for doc in documents]
bm25 = BM25Okapi(tokenized_corpus)

query = "keyword ranking".lower().split()
scores = bm25.get_scores(query)

for doc, score in sorted(zip(documents, scores), key=lambda x: -x[1]):
    print(f"{score:.3f} | {doc}")
```

### When BM25 Beats Semantic Search

- Searching for exact product codes: "SKU-4471-X"

- Legal/medical documents with precise terminology that must match exactly

- Acronyms and proper nouns: "GDPR", "LangGraph"

- Numbers and dates: "Q3 2026"

This is precisely why hybrid search dominates in production — pure dense retrieval alone underperforms on these cases.

### 76.8 Reranking (Cross-Encoder, Cohere Reranker)

### Why Reranking Exists

Initial retrieval (dense/sparse/hybrid) is optimized for speed across millions of documents — it uses fast approximate methods (bi-encoders: embed query and document separately, then compare vectors). This is fast but less precise.

Reranking adds a second, more expensive but more accurate pass over only the top candidates (e.g., top 50) using a cross-encoder that looks at the query and document together.

┌─────────────────────────────────────────────────────────┐
│  Stage 1: RETRIEVAL (fast, approximate, high recall)     │
│  Millions of docs → Top 50 candidates                    │
│  (Bi-encoder: embed(query) compared to embed(doc))       │
├─────────────────────────────────────────────────────────┤
│  Stage 2: RERANKING (slow, precise, high precision)      │
│  Top 50 candidates → Top 5 final results                │
│  (Cross-encoder: model(query + doc) together)            │
└─────────────────────────────────────────────────────────┘

### Bi-Encoder vs Cross-Encoder

### Implementation with Cohere Rerank

```py
import cohere

co = cohere.Client("YOUR_API_KEY")

def rerank_results(query: str, candidates: list[str], top_n: int = 5):
    response = co.rerank(
        model="rerank-english-v3.0",
        query=query,
        documents=candidates,
        top_n=top_n
    )
    return [(candidates[r.index], r.relevance_score) for r in response.results]

# Usage in pipeline
initial_candidates = retrieve(query, top_k=50)   # broad, fast retrieval
final_results = rerank_results(query, initial_candidates, top_n=5)  # precise
```

### Implementation with Open-Source Cross-Encoder

from sentence_transformers import CrossEncoder

reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")

def rerank_local(query: str, candidates: list[str], top_n: int = 5):
    pairs = [[query, doc] for doc in candidates]
    scores = reranker.predict(pairs)
    ranked = sorted(zip(candidates, scores), key=lambda x: x[1], reverse=True)
    return ranked[:top_n]

Industry insight: Retrieve broad (top 50-100) → Rerank narrow (top 3-5) → Generate. This two-stage funnel is now the de facto standard in production RAG systems because it balances recall (retrieval) with precision (reranking) without the cost of running a cross-encoder over the entire corpus.

### 76.9 Generation and Answer Synthesis

### Prompt Construction for Grounded Generation

```py
def build_rag_prompt(query: str, retrieved_chunks: list[dict]) -> str:
    """
    Constructs a prompt that instructs the LLM to answer strictly
    from provided context, with source attribution.
    """
    context_blocks = []
    for i, chunk in enumerate(retrieved_chunks, 1):
        source = chunk.get("metadata", {}).get("source", "unknown")
        context_blocks.append(f"[Source {i}: {source}]\n{chunk['text']}")

    context = "\n\n".join(context_blocks)

    prompt = f"""You are a helpful assistant that answers questions based ONLY on the provided context.

Rules:
- Only use information from the context below
- If the answer is not in the context, respond: "I don't have enough information to answer that."
- Cite sources using [Source N] notation
- Do not make up information not present in the context

Context:
{context}

Question: {query}

Answer (with citations):"""

    return prompt
```

### Handling Insufficient Context

```py
def generate_with_fallback(query: str, retrieved_chunks: list, min_relevance_score=0.5):
    """Detect when retrieval didn't find relevant enough context"""
    
    relevant_chunks = [c for c in retrieved_chunks if c["score"] >= min_relevance_score]
    
    if not relevant_chunks:
        return {
            "answer": "I don't have enough information in my knowledge base to answer this question accurately.",
            "sources": [],
            "confidence": "low"
        }
    
    prompt = build_rag_prompt(query, relevant_chunks)
    # ... call LLM ...
    return {"answer": "...", "sources": relevant_chunks, "confidence": "high"}
```

### Streaming Responses (Production UX Pattern)

```py
from openai import OpenAI

client = OpenAI()

def stream_rag_answer(prompt: str):
    """Stream tokens as they're generated for better perceived latency"""
    stream = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        stream=True
    )
    for chunk in stream:
        if chunk.choices[0].delta.content:
            yield chunk.choices[0].delta.content

# Usage: for token in stream_rag_answer(prompt): print(token, end="", flush=True)
```

### 76.10 Advanced RAG Techniques

### Query Transformation

Raw user queries are often poorly formed for retrieval. Transforming them first improves results significantly.

Query Rewriting:

```py
def rewrite_query(original_query: str, llm_client) -> str:
    """Rewrite conversational/ambiguous queries into standalone search queries"""
    prompt = f"""Rewrite this question into a clear, standalone search query.
Remove pronouns and conversational fillers.

Original: {original_query}
Rewritten:"""
    response = llm_client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        temperature=0
    )
    return response.choices[0].message.content.strip()

# Example: "What about its pricing?" → "What is the pricing for [Product X]?"
```

Multi-Query Retrieval (Query Expansion):

```py
def generate_multi_queries(original_query: str, llm_client, n=3) -> list[str]:
    """Generate multiple reformulations to retrieve from different angles"""
    prompt = f"""Generate {n} different versions of this question to improve
document retrieval. Provide different phrasings and perspectives.

Question: {original_query}

Return only the {n} questions, one per line."""
    response = llm_client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content.strip().split("\n")

# Retrieve using ALL query variants, then deduplicate and merge results
```

HyDE (Hypothetical Document Embeddings):

```py
def hyde_retrieval(query: str, llm_client, vectorstore):
    """
    Instead of embedding the query directly, generate a hypothetical
    answer first, then embed THAT for retrieval — hypothetical answers
    are often closer in vector space to real answer documents than
    the question itself.
    """
    hypothetical_prompt = f"Write a short passage that would answer: {query}"
    hypothetical_doc = llm_client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": hypothetical_prompt}]
    ).choices[0].message.content

    # Embed and search using the hypothetical document, not the raw query
    return vectorstore.similarity_search(hypothetical_doc, k=5)
```

### Parent Document Retrieval

Retrieve small precise chunks, but return their larger parent context to the LLM for better coherence.

from langchain.retrievers import ParentDocumentRetriever
from langchain.storage import InMemoryStore

child_splitter = RecursiveCharacterTextSplitter(chunk_size=400)
parent_splitter = RecursiveCharacterTextSplitter(chunk_size=2000)

store = InMemoryStore()
retriever = ParentDocumentRetriever(
    vectorstore=vectorstore,
    docstore=store,
    child_splitter=child_splitter,
    parent_splitter=parent_splitter
)
# Searches using small chunks (precision) but returns larger context (coherence)

### 76.11 Self-RAG, Corrective RAG (CRAG), Modular RAG

### Self-RAG

Self-RAG trains/prompts the model to critique its own retrieval and generation at each step using special reflection tokens.

┌──────────────────────────────────────────────────────┐
│  Query → Should I retrieve? (Yes/No)                  │
│              │                                         │
│         Yes  ▼                                         │
│         Retrieve documents                              │
│              │                                         │
│              ▼                                         │
│  Is each document RELEVANT? (Relevant/Irrelevant)      │
│              │                                         │
│              ▼                                         │
│  Generate answer using relevant docs                   │
│              │                                         │
│              ▼                                         │
│  Is the generation SUPPORTED by evidence?              │
│  (Fully supported / Partially / No support)            │
│              │                                         │
│              ▼                                         │
│  Is the generation USEFUL for the query?               │
│  (rate 1-5) → return best generation                   │
└──────────────────────────────────────────────────────┘

Self-RAG allows the system to skip retrieval entirely for queries that don't need it (e.g., "Write a poem about the ocean"), and to reject its own generation if it's not grounded in the retrieved evidence.

### Corrective RAG (CRAG)

CRAG adds an explicit evaluator that grades retrieved documents and takes corrective action if retrieval quality is poor.

```py
def corrective_rag(query: str, vectorstore, web_search_tool, llm_client):
    """
    CRAG pattern: evaluate retrieval quality, correct if poor.
    """
    retrieved_docs = vectorstore.similarity_search(query, k=5)

    # Step 1: Grade each document's relevance
    grades = []
    for doc in retrieved_docs:
        grade_prompt = f"""Is this document relevant to the question? Answer only 'yes' or 'no'.
Question: {query}
Document: {doc.page_content}"""
        grade = llm_client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": grade_prompt}]
        ).choices[0].message.content.strip().lower()
        grades.append(grade == "yes")

    relevant_docs = [doc for doc, is_relevant in zip(retrieved_docs, grades) if is_relevant]
    relevance_ratio = len(relevant_docs) / len(retrieved_docs)

    # Step 2: Corrective action based on retrieval quality
    if relevance_ratio < 0.3:
        # Poor retrieval — fall back to web search
        print("Low relevance detected — falling back to web search")
        web_results = web_search_tool(query)
        final_context = web_results
    elif relevance_ratio < 0.7:
        # Mixed quality — combine vector store results with web search
        web_results = web_search_tool(query)
        final_context = relevant_docs + web_results
    else:
        # Good retrieval — proceed normally
        final_context = relevant_docs

    return final_context
```

### Modular RAG

Modular RAG treats each stage (routing, retrieval, reranking, generation) as a swappable, composable module — allowing dynamic pipelines rather than a fixed linear flow.

┌────────────────────────────────────────────────────────────┐
│                     MODULAR RAG ROUTER                      │
│                                                               │
│   Query ──► Query Classifier                                 │
│                  │                                            │
│      ┌───────────┼────────────┬─────────────┐               │
│      ▼           ▼            ▼             ▼               │
│  Simple Q&A   Complex Q&A  Summarization  Comparison         │
│  (single      (multi-hop   (map-reduce   (retrieve for      │
│   retrieval)   retrieval)   over docs)    each entity,       │
│                                            then compare)      │
└────────────────────────────────────────────────────────────┘

This pattern is what powers most production-grade "AI assistant" products — different question types get routed to different retrieval/generation strategies rather than forcing everything through one pipeline.

### 76.12 RAG Evaluation (RAGAS Framework)

RAG systems fail in ways traditional NLP metrics (BLEU, ROUGE) don't capture. RAGAS provides RAG-specific metrics.

### Core RAGAS Metrics

```py
from ragas import evaluate
from ragas.metrics import faithfulness, answer_relevancy, context_precision, context_recall
from datasets import Dataset

# Prepare evaluation dataset
eval_data = {
    "question": ["What is RAG?"],
    "answer": ["RAG combines retrieval with generation to produce grounded answers."],
    "contexts": [["RAG stands for Retrieval-Augmented Generation, a technique that retrieves relevant documents before generating an answer."]],
    "ground_truth": ["RAG is a technique combining information retrieval with text generation."]
}

dataset = Dataset.from_dict(eval_data)

results = evaluate(
    dataset,
    metrics=[faithfulness, answer_relevancy, context_precision, context_recall]
)

print(results)
# {'faithfulness': 0.95, 'answer_relevancy': 0.92, 'context_precision': 0.88, 'context_recall': 0.90}
```

### Building a Continuous RAG Evaluation Pipeline

```py
def evaluate_rag_pipeline(test_questions: list[dict], rag_system) -> dict:
    """
    test_questions: list of {"question": ..., "ground_truth": ...}
    Runs the full RAG pipeline and computes RAGAS metrics.
    """
    results = {"question": [], "answer": [], "contexts": [], "ground_truth": []}

    for item in test_questions:
        answer, retrieved_contexts = rag_system.query(item["question"])
        results["question"].append(item["question"])
        results["answer"].append(answer)
        results["contexts"].append(retrieved_contexts)
        results["ground_truth"].append(item["ground_truth"])

    dataset = Dataset.from_dict(results)
    scores = evaluate(dataset, metrics=[faithfulness, answer_relevancy, context_precision, context_recall])
    return scores

# Run this in CI/CD before deploying any RAG pipeline changes
```

Industry practice: Maintain a "golden test set" of 50-200 representative question/answer pairs and run RAGAS evaluation on every change to chunking, embedding model, or prompt — treating it like a regression test suite for retrieval quality.

### 76.13 Interview Questions

### Beginner Level

What is RAG and why is it used?

RAG (Retrieval-Augmented Generation) is an architecture that retrieves relevant external documents and provides them as context to an LLM before it generates an answer. It is used to give LLMs access to knowledge beyond their training cutoff, ground answers in verifiable sources, and reduce hallucination — without the cost of retraining or fine-tuning the model.

What are the two main phases of a RAG pipeline?

The indexing phase (offline, one-time): load documents, split into chunks, generate embeddings, and store in a vector database. The retrieval + generation phase (online, per query): embed the user's query, retrieve the most similar chunks from the vector database, construct a prompt with that context, and have the LLM generate a grounded answer.

What is chunking and why is it necessary?

Chunking splits large documents into smaller segments before embedding. It's necessary because embedding an entire long document into a single vector dilutes its semantic meaning (averaging many topics), and because LLMs have limited context windows — you can only feed a limited amount of retrieved text per query.

### Intermediate Level

What is the difference between dense and sparse retrieval, and why combine them?

Dense retrieval uses embeddings to find semantically similar content — it captures meaning and paraphrasing but can miss exact keyword matches (product codes, acronyms, names). Sparse retrieval (like BM25) uses term-frequency statistics to find exact keyword matches but misses semantic similarity. Hybrid search combines both — typically via Reciprocal Rank Fusion — to get the strengths of each approach, which is standard in production systems.

Explain the role of a reranker in a RAG pipeline.

A reranker is a second-stage retrieval component that re-scores a small set of candidate documents (e.g., top 50 from initial retrieval) using a cross-encoder that processes the query and document jointly, rather than the bi-encoder approach used in initial retrieval where query and document are embedded separately. This two-stage funnel — fast broad retrieval, then slow precise reranking — improves final precision without the cost of running an expensive model over the entire corpus.

What is HyDE and why does it improve retrieval?

HyDE (Hypothetical Document Embeddings) generates a hypothetical answer to the query using an LLM, then embeds that hypothetical answer instead of the raw query for retrieval. This works because a hypothetical answer is often closer in vector space to the real answer documents than the question itself is — questions and answers can be phrased very differently even when topically related.

### Advanced Level

How does Corrective RAG (CRAG) differ from naive RAG?

CRAG adds an explicit relevance-grading step after retrieval: an evaluator model scores whether each retrieved document is actually relevant to the query. Based on the overall relevance ratio, CRAG takes corrective action — falling back to web search if retrieval quality is poor, combining sources if quality is mixed, or proceeding normally if retrieval was strong. This makes the pipeline resilient to cases where the vector database doesn't contain good matches for the query.

What are the four core RAGAS metrics and what does each measure?

Faithfulness measures whether the generated answer is actually grounded in the retrieved context (detects hallucination). Answer relevancy measures whether the answer actually addresses the question asked. Context precision measures whether the retrieved chunks were relevant (detects noisy retrieval). Context recall measures whether retrieval found all the information needed to fully answer the question (detects missed information). Together they diagnose whether failures come from retrieval or generation.

Why might you choose Parent Document Retrieval over standard chunking?

Standard chunking forces a tradeoff: small chunks give precise retrieval matches but lose surrounding context; large chunks preserve context but dilute embedding precision. Parent Document Retrieval resolves this by embedding and searching over small child chunks (for retrieval precision) but returning the larger parent chunk they came from to the LLM (for generation coherence) — getting both benefits simultaneously.

### Common Mistakes

Using a single fixed chunk size for all document types. Legal contracts, code, and chat logs have different optimal chunking strategies — one size does not fit all.

Ignoring metadata. Failing to store source, page number, and timestamp metadata alongside chunks makes citation and debugging nearly impossible.

Retrieving too few or too many chunks. Too few (k=1-2) misses relevant information; too many (k=20+) floods the context window with noise and increases cost/latency without improving accuracy.

No fallback for empty/poor retrieval. Naive RAG systems will still generate a confident-sounding answer even when nothing relevant was retrieved, unless explicitly instructed and validated otherwise.

Never evaluating retrieval quality separately from generation quality. When a RAG system gives a wrong answer, without RAGAS-style metrics you cannot tell if retrieval failed (wrong context) or generation failed (right context, model still got it wrong).

### Practical Exercises

Exercise 1: Implement the naive RAG pipeline from section 76.2 using a local embedding model (e.g., sentence-transformers) instead of OpenAI, so it runs without API costs.

Exercise 2: Take a 20-page PDF and chunk it three different ways (fixed-size, recursive character, markdown-header-aware). Compare the resulting number and average length of chunks.

Exercise 3: Implement Reciprocal Rank Fusion combining BM25 and dense retrieval rankings for a small (10-document) corpus, and show how the fused ranking differs from either method alone.

Exercise 4: Build a simple relevance grader (an LLM prompt that returns yes/no) and use it to filter retrieved chunks before generation — this is the first building block of CRAG.

Exercise 5: Using the RAGAS framework, evaluate a RAG pipeline on 10 question/answer pairs and identify which questions have low context_recall (retrieval missed information) vs low faithfulness (generation hallucinated).

### Mini Project: Production-Style PDF Q&A System

```py
# pdf_qa_system.py
# A more complete RAG system: load PDF, hybrid search, rerank, generate with citations

import os
from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from rank_bm25 import BM25Okapi
from sentence_transformers import CrossEncoder

class PDFQASystem:
    def __init__(self, pdf_path: str, persist_dir: str = "./chroma_pdf_qa"):
        self.pdf_path = pdf_path
        self.persist_dir = persist_dir
        self.embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
        self.llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
        self.reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")
        self.chunks = []
        self.bm25 = None
        self.vectorstore = None

    def index(self):
        """Load, chunk, and index the PDF"""
        loader = PyPDFLoader(self.pdf_path)
        documents = loader.load()

        splitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=150)
        self.chunks = splitter.split_documents(documents)

        # Dense index
        self.vectorstore = Chroma.from_documents(
            self.chunks, self.embeddings, persist_directory=self.persist_dir
        )

        # Sparse index
        tokenized = [c.page_content.lower().split() for c in self.chunks]
        self.bm25 = BM25Okapi(tokenized)

        print(f"Indexed {len(self.chunks)} chunks from {self.pdf_path}")

    def _hybrid_retrieve(self, query: str, k: int = 20) -> list:
        """Retrieve broad candidates using both dense and sparse methods"""
        dense_results = self.vectorstore.similarity_search(query, k=k)

        bm25_scores = self.bm25.get_scores(query.lower().split())
        top_bm25_idx = bm25_scores.argsort()[::-1][:k]
        sparse_results = [self.chunks[i] for i in top_bm25_idx]

        # Merge and deduplicate by content
        seen = set()
        merged = []
        for doc in dense_results + sparse_results:
            if doc.page_content not in seen:
                seen.add(doc.page_content)
                merged.append(doc)
        return merged

    def _rerank(self, query: str, candidates: list, top_n: int = 5) -> list:
        """Rerank candidates using cross-encoder for precision"""
        pairs = [[query, doc.page_content] for doc in candidates]
        scores = self.reranker.predict(pairs)
        ranked = sorted(zip(candidates, scores), key=lambda x: x[1], reverse=True)
        return ranked[:top_n]

    def query(self, question: str) -> dict:
        """Full pipeline: hybrid retrieve → rerank → generate with citations"""
        candidates = self._hybrid_retrieve(question, k=20)
        top_chunks = self._rerank(question, candidates, top_n=5)

        context_blocks = []
        for i, (doc, score) in enumerate(top_chunks, 1):
            page = doc.metadata.get("page", "?")
            context_blocks.append(f"[Source {i}, Page {page}]\n{doc.page_content}")

        context = "\n\n".join(context_blocks)

        prompt = f"""Answer the question using ONLY the context below. Cite sources as [Source N].
If the answer is not in the context, say so clearly.

Context:
{context}

Question: {question}

Answer:"""

        response = self.llm.invoke(prompt)

        return {
            "question": question,
            "answer": response.content,
            "sources": [
                {"page": doc.metadata.get("page", "?"), "score": float(score), "text": doc.page_content[:150]}
                for doc, score in top_chunks
            ]
        }


if __name__ == "__main__":
    qa_system = PDFQASystem("company_handbook.pdf")
    qa_system.index()

    result = qa_system.query("What is the company's remote work policy?")
    print(f"Q: {result['question']}\n")
    print(f"A: {result['answer']}\n")
    print("Sources used:")
    for src in result["sources"]:
        print(f"  Page {src['page']} (score: {src['score']:.3f}): {src['text']}...")
```

What this project teaches:

- Full hybrid retrieval (dense + sparse) with deduplication

- Two-stage retrieval funnel (broad candidates → reranked top-N)

- Source citation with page-level traceability

- Production-oriented class structure (index once, query many times)

### Chapter Summary

- RAG solves three core LLM limitations: knowledge cutoff, lack of private data access, and hallucination — by retrieving relevant external documents before generation

- The pipeline has two phases: offline indexing (load → chunk → embed → store) and online retrieval+generation (embed query → search → construct prompt → generate)

- Chunking strategy significantly affects retrieval quality — recursive character splitting is the general-purpose default; semantic and structure-aware chunking improve quality further

- Hybrid retrieval (dense + sparse/BM25) outperforms either method alone, especially for exact-term queries like codes, names, and acronyms

- Reranking with cross-encoders is a critical second stage that trades a small amount of latency for significant precision gains

- Advanced architectures — Self-RAG, CRAG, Modular RAG — add self-critique, corrective fallback, and dynamic routing respectively

- RAGAS provides RAG-specific evaluation metrics (faithfulness, answer relevancy, context precision, context recall) that diagnose whether failures stem from retrieval or generation

### Cheat Sheet

# Indexing pipeline
loader → splitter → embeddings → vectorstore

# Chunking defaults
RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)

# Retrieval
vectorstore.similarity_search(query, k=5)          # dense
BM25Okapi(corpus).get_scores(query.split())         # sparse

# Reranking
CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")
reranker.predict([[query, doc] for doc in candidates])

# RAGAS metrics
faithfulness        # is answer grounded in context?
answer_relevancy    # does answer address the question?
context_precision   # is retrieved content relevant?
context_recall      # did retrieval find everything needed?

# Production funnel
Broad retrieval (k=20-50) → Rerank (top 5) → Generate with citations

### Revision Notes

- RAG = Retrieval + Generation, solves knowledge cutoff / private data / hallucination

- Indexing = offline (once); Retrieval+Generation = online (per query)

- Recursive character splitting = safe general-purpose default chunker

- Dense retrieval = semantic/meaning; Sparse (BM25) = exact keyword match

- Hybrid search (dense + sparse via RRF) = production standard

- Bi-encoder (fast, separate embeddings) vs Cross-encoder (slow, joint, precise) = retrieval vs reranking

- HyDE = embed a hypothetical answer instead of the raw query

- CRAG = grade retrieval relevance, fall back to web search if poor

- RAGAS 4 metrics: faithfulness, answer relevancy, context precision, context recall

### Further Reading

- RAGAS Documentation: https://docs.ragas.io

- LangChain RAG Tutorial: https://python.langchain.com/docs/tutorials/rag/

- "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" (original RAG paper, Lewis et al.): https://arxiv.org/abs/2005.11401

- Self-RAG Paper: https://arxiv.org/abs/2310.11511

- Corrective RAG Paper: https://arxiv.org/abs/2401.15884

- BGE Embedding Models: https://huggingface.co/BAAI

### Assignment

Build a Hybrid RAG Evaluation Harness:

- Take any 15-20 page PDF document as your knowledge base

- Implement three retrieval variants: pure dense, pure BM25, and hybrid (RRF-fused)

- Create a test set of 15 questions with known ground-truth answers, including at least 3 questions containing exact terms/codes that only BM25 would catch well

- Run all three retrieval variants through the same generation step

- Evaluate all three using RAGAS (faithfulness, answer_relevancy, context_precision, context_recall)

- Produce a comparison table showing which retrieval strategy performed best on which metric, and write a short conclusion on which approach you would deploy to production and why

CHECKPOINT: Current Position: Part 11 → Chapter 76 Complete Next: Part 11 → Chapter 77: LangChain Framework

Type "Continue" to proceed to Chapter 77.

