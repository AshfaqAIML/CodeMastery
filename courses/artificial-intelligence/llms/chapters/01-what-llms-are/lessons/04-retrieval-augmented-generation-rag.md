---
lesson_id: LLMS-CH01-L04
title: "Retrieval-Augmented Generation (RAG)"
chapter_id: LLMS-CH01
course_id: LLMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 22
order: 4
tags: "rag,retrieval,vector-db,embeddings"
original_slug: "rag"
---

**Summary.** Grounding LLMs in your own data.
**Prerequisites.** None recorded.

---

# Retrieval-Augmented Generation (RAG)

RAG combines an LLM with a retrieval system so the model can answer questions **grounded in your documents**, reducing hallucination.

## The Pipeline

```
User question
    │
    ▼
Embed question → search vector DB → top-k chunks
    │
    ▼
Prompt: "Use these chunks to answer: ..." → LLM → answer
```

## Steps

1. **Ingest** — split documents into chunks (e.g., 500 tokens with overlap).
2. **Embed** — convert each chunk to a vector using an embedding model.
3. **Store** — insert vectors + metadata into a vector database.
4. **Retrieve** — embed the user's query, find top-k similar chunks.
5. **Generate** — feed the chunks + question to the LLM.

## Vector Databases

| DB          | Notes |
|-------------|-------|
| pgvector    | PostgreSQL extension; great if you already use Postgres |
| Pinecone    | Managed, easy to start |
| Weaviate    | Open-source, hybrid search |
| Qdrant      | Open-source, Rust-based, fast |
| Chroma      | Lightweight, good for prototyping |
| Milvus      | Distributed, scale-out |

## Chunking Strategies

- **Fixed size** — simple, e.g., 500 tokens with 50 overlap.
- **Sentence-aware** — split at sentence boundaries.
- **Document-aware** — split by headings, sections.
- **Semantic** — use a model to detect topical boundaries.

Smaller chunks = more precise retrieval but less context per chunk.

## Improving RAG

- **Hybrid search** — combine dense vectors with BM25 keyword search.
- **Re-ranking** — retrieve many, then re-rank with a cross-encoder.
- **Query expansion** — rewrite the query before retrieval.
- **Citations** — ask the LLM to cite chunk IDs in the answer.

## Key Takeaways

- RAG grounds LLMs in your data, reducing hallucinations.
- The pipeline is: chunk → embed → store → retrieve → generate.
- Chunking and retrieval quality dominate the end result.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
