---
lesson_id: AIML-ENGINEER-CH09-L01
title: "RAG System Design"
chapter_id: AIML-ENGINEER-CH09
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 70
order: 1
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-97-rag-system-design"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# RAG System Design

### Learning Objectives

By the end of this chapter you will be able to:

- Design production-grade RAG architectures from scratch for real enterprise requirements

- Understand every component of the RAG pipeline and the design decisions at each stage

- Implement advanced RAG patterns — Hybrid Search, HyDE, Self-RAG, CRAG, and Agentic RAG

- Design scalable vector database architectures that handle millions of documents

- Build robust evaluation frameworks that measure RAG quality systematically

- Identify and fix the most common RAG failure modes in production

- Answer RAG system design interview questions at senior engineer level

### Introduction

RAG System Design is the highest-signal question category for AI Engineer interviews in 2026. When a company asks you to "design a document Q&A system for our 10 million page knowledge base," they are testing not just whether you know what RAG stands for — they are testing whether you can make informed architectural decisions under real constraints.

The difference between a junior and senior AI engineer in this domain is the ability to reason about trade-offs. Should you use dense retrieval or hybrid search? What chunk size maximizes recall without destroying precision? When does naive RAG fail and what do you replace it with? How do you evaluate a system where ground truth is expensive to obtain? How do you scale from 10,000 documents to 100 million?

This chapter answers all of those questions with production-quality architecture patterns, complete code implementations, and the systematic design framework you need to impress in any interview.

### The RAG Design Framework

### Systematic Approach to RAG System Design

```py
"""
RAG SYSTEM DESIGN FRAMEWORK — 7 Steps

When asked to design a RAG system in an interview or on the job,
walk through these seven steps in order. Each step has clear
questions to answer and trade-offs to articulate.

STEP 1: REQUIREMENTS
  Functional:
    → What types of documents? (PDF, HTML, code, structured data)
    → What question types? (factual, analytical, summarization, comparison)
    → What languages? (multilingual or English-only)
    → What response format? (paragraph, JSON, citations, streaming)

  Non-functional:
    → Latency: p95 < 2s? p99 < 5s?
    → Throughput: 10 QPS? 1000 QPS?
    → Document volume: 10K docs? 10M docs?
    → Update frequency: real-time? daily batch?
    → Accuracy target: 90% faithfulness? 95%?

STEP 2: DATA INGESTION PIPELINE
  → Document loading and parsing strategy
  → Chunking strategy and parameters
  → Metadata extraction and enrichment
  → Embedding model selection
  → Batch vs streaming ingestion

STEP 3: INDEX ARCHITECTURE
  → Vector database selection
  → Index type (HNSW, IVF, PQ)
  → Hybrid index (dense + sparse)
  → Metadata filtering design
  → Sharding and replication strategy

STEP 4: RETRIEVAL STRATEGY
  → Query processing (expansion, rewriting, HyDE)
  → Retrieval type (dense, sparse, hybrid)
  → Reranking decision
  → Multi-stage retrieval
  → Contextual compression

STEP 5: GENERATION
  → LLM selection (cost, latency, quality)
  → Prompt engineering
  → Response mode (streaming vs batch)
  → Citation generation
  → Hallucination mitigation

STEP 6: EVALUATION
  → Faithfulness, relevancy, correctness metrics
  → Evaluation dataset construction
  → A/B testing framework
  → Online metrics (user feedback, click-through)

STEP 7: PRODUCTION ARCHITECTURE
  → Caching (semantic, exact-match)
  → Monitoring and observability
  → Cost optimization
  → Fallback strategies
  → Scaling plan
"""

class RAGDesignFramework:
    """
    Structured RAG system design template.
    Use this as a checklist when designing or reviewing RAG systems.
    """

    def __init__(self, system_name):
        self.system_name  = system_name
        self.requirements = {}
        self.decisions    = {}
        self.trade_offs   = {}

    def define_requirements(self, **kwargs):
        """Define functional and non-functional requirements."""
        self.requirements = {
            # Functional
            "document_types":     kwargs.get("doc_types", ["PDF", "HTML"]),
            "question_types":     kwargs.get("q_types",   ["factual"]),
            "languages":          kwargs.get("languages",  ["en"]),
            "response_format":    kwargs.get("format",     "paragraph"),

            # Non-functional
            "latency_p95_ms":     kwargs.get("latency_p95",  2000),
            "throughput_qps":     kwargs.get("throughput",   100),
            "document_count":     kwargs.get("doc_count",    100_000),
            "update_frequency":   kwargs.get("update_freq",  "daily"),
            "faithfulness_target":kwargs.get("faithfulness", 0.90),

            # Constraints
            "budget_monthly_usd": kwargs.get("budget",       5000),
            "compliance":         kwargs.get("compliance",   []),
            "data_residency":     kwargs.get("data_residency","us-east-1")
        }
        return self

    def print_design_summary(self):
        """Print the complete design summary."""
        print(f"\n{'='*60}")
        print(f"  RAG SYSTEM DESIGN: {self.system_name}")
        print(f"{'='*60}")

        print(f"\nREQUIREMENTS:")
        for k, v in self.requirements.items():
            print(f"  {k:<25}: {v}")

        print(f"\nDESIGN DECISIONS:")
        for k, v in self.decisions.items():
            print(f"  {k:<25}: {v}")

        print(f"\nKEY TRADE-OFFS:")
        for k, v in self.trade_offs.items():
            print(f"  {k:<25}: {v}")
```

### Component 1 — Data Ingestion Pipeline

### Production Document Ingestion

```py
import os
import hashlib
import time
import json
from pathlib import Path
from dataclasses import dataclass, field
from typing import List, Dict, Optional, Iterator, Tuple
from abc import ABC, abstractmethod
import numpy as np

@dataclass
class Document:
    """
    Fundamental document unit in a RAG system.
    Rich metadata enables filtering and attribution.
    """
    content:    str
    doc_id:     str
    source:     str
    metadata:   Dict = field(default_factory=dict)
    created_at: float = field(default_factory=time.time)

    def __post_init__(self):
        # Auto-generate doc_id from content if not provided
        if not self.doc_id:
            self.doc_id = hashlib.sha256(
                self.content.encode()
            ).hexdigest()[:16]

@dataclass
class Chunk:
    """
    A chunk is a sub-section of a Document.
    The fundamental unit stored in the vector database.
    """
    text:        str
    chunk_id:    str
    doc_id:      str
    chunk_index: int
    metadata:    Dict = field(default_factory=dict)
    embedding:   Optional[np.ndarray] = None
    token_count: int = 0

    def __post_init__(self):
        if not self.chunk_id:
            self.chunk_id = f"{self.doc_id}_{self.chunk_index}"


# -------------------------------------------------------
# Document Parsers
# -------------------------------------------------------
class DocumentParser(ABC):
    """Abstract base for document parsers."""

    @abstractmethod
    def can_parse(self, file_path: str) -> bool:
        pass

    @abstractmethod
    def parse(self, file_path: str) -> List[Document]:
        pass


class PDFParser(DocumentParser):
    """
    Production PDF parser.
    Handles text extraction with layout preservation.

    In production use: LlamaParse, Adobe PDF Services,
    or pdfminer.six for complex layouts.
    """

    def can_parse(self, file_path: str) -> bool:
        return file_path.lower().endswith(".pdf")

    def parse(self, file_path: str) -> List[Document]:
        """Parse PDF preserving page structure."""
        documents = []

        try:
            import pdfminer.high_level as pdf_high
            import pdfminer.layout as pdf_layout
            from io import StringIO

            text = pdf_high.extract_text(file_path)
            file_name = Path(file_path).name

            doc = Document(
                content=text,
                doc_id=hashlib.md5(file_path.encode()).hexdigest()[:12],
                source=file_path,
                metadata={
                    "file_name":  file_name,
                    "file_type":  "pdf",
                    "file_size":  os.path.getsize(file_path),
                    "parsed_at":  time.time()
                }
            )
            documents.append(doc)

        except ImportError:
            # Fallback: simulate parsing
            print(f"  [Simulating PDF parse: {file_path}]")
            doc = Document(
                content=f"[Simulated content from {file_path}]",
                doc_id=hashlib.md5(file_path.encode()).hexdigest()[:12],
                source=file_path,
                metadata={"file_type": "pdf", "simulated": True}
            )
            documents.append(doc)

        return documents


class MarkdownParser(DocumentParser):
    """Parse Markdown files with header extraction."""

    def can_parse(self, file_path: str) -> bool:
        return file_path.lower().endswith((".md", ".markdown"))

    def parse(self, file_path: str) -> List[Document]:
        """Parse Markdown, extracting headers as metadata."""
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()

        # Extract headers for metadata
        import re
        headers = re.findall(r'^#+\s+(.+)$', content, re.MULTILINE)

        return [Document(
            content=content,
            doc_id=hashlib.md5(file_path.encode()).hexdigest()[:12],
            source=file_path,
            metadata={
                "file_type": "markdown",
                "headers":   headers[:5],   # Top 5 headers
                "word_count": len(content.split()),
                "file_name": Path(file_path).name
            }
        )]


class HTMLParser(DocumentParser):
    """Parse HTML with tag stripping."""

    def can_parse(self, file_path: str) -> bool:
        return file_path.lower().endswith((".html", ".htm"))

    def parse(self, file_path: str) -> List[Document]:
        try:
            from bs4 import BeautifulSoup

            with open(file_path, "r", encoding="utf-8") as f:
                html = f.read()

            soup = BeautifulSoup(html, "html.parser")

            # Remove script and style elements
            for tag in soup(["script", "style", "nav", "footer"]):
                tag.decompose()

            text  = soup.get_text(separator="\n", strip=True)
            title = soup.title.string if soup.title else ""

        except ImportError:
            text  = f"[HTML content from {file_path}]"
            title = ""

        return [Document(
            content=text,
            doc_id=hashlib.md5(file_path.encode()).hexdigest()[:12],
            source=file_path,
            metadata={
                "file_type": "html",
                "title":     title,
                "file_name": Path(file_path).name
            }
        )]


# -------------------------------------------------------
# Chunking Strategies
# -------------------------------------------------------
class ChunkingStrategy(ABC):
    """Abstract base for chunking strategies."""

    @abstractmethod
    def chunk(self, document: Document) -> List[Chunk]:
        pass


class FixedSizeChunker(ChunkingStrategy):
    """
    Split text into fixed-size chunks with overlap.

    The most common approach — simple and effective.
    Overlap ensures context is not lost at boundaries.

    PARAMETERS:
    chunk_size:    Target number of tokens per chunk
                   Small (128-256): high precision, less context
                   Large (512-1024): more context, lower precision
    chunk_overlap: Tokens shared between consecutive chunks
                   Typical: 10-15% of chunk_size
    """

    def __init__(self, chunk_size: int = 512,
                 chunk_overlap: int = 50):
        self.chunk_size    = chunk_size
        self.chunk_overlap = chunk_overlap

    def _estimate_tokens(self, text: str) -> int:
        """Approximate token count: ~4 chars per token."""
        return len(text) // 4

    def chunk(self, document: Document) -> List[Chunk]:
        text   = document.content
        chunks = []
        # Convert to approximate character counts
        char_size    = self.chunk_size * 4
        char_overlap = self.chunk_overlap * 4

        start = 0
        chunk_idx = 0

        while start < len(text):
            end  = min(start + char_size, len(text))

            # Try to end at sentence boundary
            if end < len(text):
                last_period = text.rfind(".", start, end)
                last_newline= text.rfind("\n", start, end)
                boundary    = max(last_period, last_newline)
                if boundary > start + char_size * 0.5:
                    end = boundary + 1

            chunk_text = text[start:end].strip()
            if chunk_text:
                chunks.append(Chunk(
                    text=chunk_text,
                    chunk_id=f"{document.doc_id}_{chunk_idx}",
                    doc_id=document.doc_id,
                    chunk_index=chunk_idx,
                    token_count=self._estimate_tokens(chunk_text),
                    metadata={
                        **document.metadata,
                        "chunk_index":  chunk_idx,
                        "char_start":   start,
                        "char_end":     end,
                        "source":       document.source
                    }
                ))
                chunk_idx += 1

            start = end - char_overlap
            if start >= len(text):
                break

        return chunks


class SemanticChunker(ChunkingStrategy):
    """
    Split text at semantic boundaries using embedding similarity.

    More expensive than fixed-size but produces higher-quality chunks
    that preserve semantic coherence.

    ALGORITHM:
    1. Split text into sentences
    2. Embed each sentence
    3. Find points where consecutive sentence similarity drops
    4. Split at these semantic boundaries

    USE WHEN:
    - Documents have clear topic shifts (research papers, reports)
    - Semantic coherence within chunks is critical
    - Compute budget allows the extra embedding step
    """

    def __init__(self, threshold: float = 0.5,
                 max_chunk_size: int = 512):
        self.threshold      = threshold
        self.max_chunk_size = max_chunk_size

    def _split_sentences(self, text: str) -> List[str]:
        """Simple sentence splitter."""
        import re
        sentences = re.split(r'(?<=[.!?])\s+', text)
        return [s.strip() for s in sentences if s.strip()]

    def chunk(self, document: Document) -> List[Chunk]:
        """
        Semantic chunking using sentence embeddings.
        Falls back to fixed-size if embedding unavailable.
        """
        sentences = self._split_sentences(document.content)

        if len(sentences) < 3:
            # Too few sentences for semantic chunking
            return FixedSizeChunker().chunk(document)

        # In production: embed sentences, find low-similarity boundaries
        # Here we simulate with a fixed-size fallback
        print(f"  [Semantic chunking: {len(sentences)} sentences]")

        # Group sentences into chunks of ~5 sentences
        chunks = []
        group_size = 5
        chunk_idx  = 0

        for i in range(0, len(sentences), group_size):
            group = sentences[i:i + group_size]
            chunk_text = " ".join(group)

            if chunk_text.strip():
                chunks.append(Chunk(
                    text=chunk_text,
                    chunk_id=f"{document.doc_id}_{chunk_idx}",
                    doc_id=document.doc_id,
                    chunk_index=chunk_idx,
                    metadata={
                        **document.metadata,
                        "chunk_type":  "semantic",
                        "sentence_start": i,
                        "sentence_end":   i + len(group),
                        "source": document.source
                    }
                ))
                chunk_idx += 1

        return chunks


class HierarchicalChunker(ChunkingStrategy):
    """
    Creates parent-child chunk hierarchy.

    STRUCTURE:
    Parent chunk (large, 1024 tokens): for context
    Child chunks (small, 128 tokens):  for precise retrieval

    HOW IT WORKS:
    1. Retrieve small child chunks (high precision)
    2. Return the parent chunk as context (more information)
    3. LLM gets precise retrieval + surrounding context

    THIS IS THE BEST CHUNKING STRATEGY FOR MOST PRODUCTION SYSTEMS.
    It solves the precision-context trade-off by using different
    granularities for retrieval vs synthesis.
    """

    def __init__(self,
                 parent_chunk_size: int = 1024,
                 child_chunk_size:  int = 128,
                 overlap:           int = 20):
        self.parent_chunker = FixedSizeChunker(
            parent_chunk_size, overlap
        )
        self.child_chunker  = FixedSizeChunker(
            child_chunk_size, overlap // 4
        )

    def chunk(self, document: Document) -> Tuple[List[Chunk], List[Chunk]]:
        """
        Returns (parent_chunks, child_chunks).
        Child chunks reference their parent by parent_id.
        """
        parent_chunks = self.parent_chunker.chunk(document)
        child_chunks  = []

        for parent in parent_chunks:
            # Create a temporary Document from parent chunk
            parent_doc = Document(
                content=parent.text,
                doc_id=f"{parent.chunk_id}_parent",
                source=parent.metadata.get("source", ""),
                metadata=parent.metadata
            )

            children = self.child_chunker.chunk(parent_doc)
            for child in children:
                child.metadata["parent_chunk_id"] = parent.chunk_id
                child.metadata["parent_text"]     = parent.text
                child_chunks.append(child)

        return parent_chunks, child_chunks


# -------------------------------------------------------
# Complete Ingestion Pipeline
# -------------------------------------------------------
class IngestionPipeline:
    """
    Production document ingestion pipeline.

    Handles: loading → parsing → chunking → embedding → storing.
    Supports incremental updates via content hashing.
    """

    def __init__(self,
                 chunking_strategy: ChunkingStrategy = None,
                 embed_batch_size:  int = 100):
        self.parsers = [
            PDFParser(),
            MarkdownParser(),
            HTMLParser()
        ]
        self.chunker         = chunking_strategy or FixedSizeChunker(512, 50)
        self.embed_batch_size= embed_batch_size
        self.processed_hashes= set()   # Track processed documents
        self.stats = {
            "documents_processed": 0,
            "chunks_created":      0,
            "chunks_embedded":     0,
            "documents_skipped":   0,   # Already processed
            "errors":              0
        }

    def _get_parser(self, file_path: str) -> Optional[DocumentParser]:
        """Select appropriate parser for file type."""
        for parser in self.parsers:
            if parser.can_parse(file_path):
                return parser
        return None

    def _content_hash(self, content: str) -> str:
        """Generate hash for deduplication."""
        return hashlib.md5(content.encode()).hexdigest()

    def _embed_batch(self, chunks: List[Chunk]) -> List[Chunk]:
        """
        Embed a batch of chunks.
        In production: use OpenAI, Cohere, or local sentence transformers.
        """
        # Simulated embeddings for demonstration
        for chunk in chunks:
            chunk.embedding = np.random.rand(1536).astype(np.float32)
            chunk.embedding /= np.linalg.norm(chunk.embedding)
        return chunks

    def process_file(self, file_path: str) -> List[Chunk]:
        """Process a single file through the full pipeline."""
        parser = self._get_parser(file_path)
        if not parser:
            print(f"  No parser for: {file_path}")
            return []

        try:
            # Parse
            documents = parser.parse(file_path)

            all_chunks = []
            for doc in documents:
                # Deduplication check
                content_hash = self._content_hash(doc.content)
                if content_hash in self.processed_hashes:
                    self.stats["documents_skipped"] += 1
                    print(f"  Skipping duplicate: {file_path}")
                    continue

                self.processed_hashes.add(content_hash)

                # Chunk
                chunks = self.chunker.chunk(doc)
                all_chunks.extend(chunks)
                self.stats["documents_processed"] += 1
                self.stats["chunks_created"] += len(chunks)

            # Embed in batches
            for i in range(0, len(all_chunks), self.embed_batch_size):
                batch = all_chunks[i:i + self.embed_batch_size]
                self._embed_batch(batch)
                self.stats["chunks_embedded"] += len(batch)

            return all_chunks

        except Exception as e:
            print(f"  ERROR processing {file_path}: {e}")
            self.stats["errors"] += 1
            return []

    def process_directory(
        self,
        directory: str,
        extensions: List[str] = None
    ) -> List[Chunk]:
        """Process all files in a directory."""
        extensions = extensions or [".pdf", ".md", ".html", ".txt"]
        all_chunks = []

        path = Path(directory)
        files = []
        for ext in extensions:
            files.extend(path.rglob(f"*{ext}"))

        print(f"Found {len(files)} files to process")

        for file_path in files:
            print(f"  Processing: {file_path.name}")
            chunks = self.process_file(str(file_path))
            all_chunks.extend(chunks)

        self.print_stats()
        return all_chunks

    def print_stats(self):
        """Print ingestion statistics."""
        print(f"\nIngestion Statistics:")
        for k, v in self.stats.items():
            print(f"  {k:<28}: {v:>8,}")

        if self.stats["chunks_created"] > 0:
            avg_token = (
                self.stats["chunks_embedded"] /
                self.stats["documents_processed"]
                if self.stats["documents_processed"] > 0 else 0
            )
            print(f"  {'avg_chunks_per_doc':<28}: "
                  f"{avg_token:>8.1f}")


# Demo
print("="*60)
print("  INGESTION PIPELINE DEMONSTRATION")
print("="*60)

pipeline = IngestionPipeline(
    chunking_strategy=FixedSizeChunker(
        chunk_size=512, chunk_overlap=50
    ),
    embed_batch_size=100
)

# Simulate processing documents
sample_docs = [
    Document(
        content="""
        LlamaIndex is a data framework for LLM applications.
        It provides abstractions for loading, indexing, and querying
        data. The five core stages are: Loading, Indexing, Storing,
        Querying, and Evaluation. Each stage can be customized
        with different implementations. The framework integrates
        with OpenAI, Anthropic, Cohere, and many other providers.
        VectorStoreIndex is the most commonly used index type.
        It embeds documents using dense vector representations
        and retrieves them using approximate nearest neighbor search.
        Advanced retrieval patterns include hybrid search, reranking,
        and multi-stage retrieval for improved precision and recall.
        """,
        doc_id="doc_001",
        source="llamaindex_guide.pdf",
        metadata={
            "category": "documentation",
            "version":  "2026",
            "author":   "LlamaIndex Team"
        }
    ),
    Document(
        content="""
        RAG (Retrieval Augmented Generation) is a technique that
        combines information retrieval with language model generation.
        The system retrieves relevant documents from a knowledge base
        and provides them as context to an LLM to generate answers.
        This approach grounds the LLM's response in factual information,
        reducing hallucination and improving accuracy. The retrieval
        component uses embedding similarity to find relevant content.
        Common improvements include hybrid search combining dense and
        sparse retrieval, reranking with cross-encoders, and query
        expansion techniques like HyDE and step-back prompting.
        """,
        doc_id="doc_002",
        source="rag_fundamentals.md",
        metadata={
            "category": "technique",
            "topic":    "RAG",
            "difficulty": "intermediate"
        }
    )
]

all_chunks = []
for doc in sample_docs:
    chunks = pipeline.chunker.chunk(doc)
    chunks = pipeline._embed_batch(chunks)
    all_chunks.extend(chunks)
    pipeline.stats["documents_processed"] += 1
    pipeline.stats["chunks_created"] += len(chunks)
    pipeline.stats["chunks_embedded"] += len(chunks)

pipeline.print_stats()
print(f"\nSample chunk:")
print(f"  ID:     {all_chunks[0].chunk_id}")
print(f"  Tokens: {all_chunks[0].token_count}")
print(f"  Source: {all_chunks[0].metadata.get('source')}")
print(f"  Text:   {all_chunks[0].text[:100]}...")
```

### Component 2 — Vector Database Architecture

### Vector Index Design

```py
import numpy as np
from dataclasses import dataclass
from typing import List, Tuple, Dict, Optional
import time

@dataclass
class SearchResult:
    """Single search result with full metadata."""
    chunk_id:    str
    text:        str
    score:       float
    metadata:    Dict
    rank:        int = 0


class VectorIndex:
    """
    In-memory vector index for development and testing.
    In production: replace with Pinecone, Weaviate, Qdrant, ChromaDB.

    PRODUCTION INDEX SELECTION GUIDE:
    ┌─────────────────────────────────────────────────────┐
    │ Scale          │ Latency    │ Recommendation        │
    ├─────────────────────────────────────────────────────┤
    │ < 100K docs    │ Any        │ ChromaDB (local)      │
    │ 100K - 10M     │ < 100ms    │ Qdrant or Weaviate    │
    │ > 10M docs     │ < 50ms     │ Pinecone or Weaviate  │
    │ Any            │ Need hybrid│ Weaviate (best hybrid)│
    │ Postgres users │ < 100ms    │ pgvector              │
    └─────────────────────────────────────────────────────┘

    ANN ALGORITHM SELECTION:
    HNSW (Hierarchical Navigable Small World):
      → Best recall-latency trade-off
      → High memory usage (vectors + graph)
      → Best for: < 50M vectors, recall > 95% needed

    IVF (Inverted File Index):
      → Lower memory than HNSW
      → Slightly lower recall
      → Best for: 10M-500M vectors

    PQ (Product Quantization):
      → Dramatically reduces memory (8-32× compression)
      → Lower recall than full precision
      → Best for: > 100M vectors, memory-constrained
    """

    def __init__(self, embedding_dim: int = 1536):
        self.embedding_dim = embedding_dim
        self.embeddings    = []   # List of np arrays
        self.chunks        = []   # List of Chunk objects
        self.id_to_index   = {}   # chunk_id → array index

    def add_chunks(self, chunks: List[Chunk]) -> int:
        """Add chunks with their embeddings to the index."""
        added = 0
        for chunk in chunks:
            if chunk.embedding is None:
                print(f"  Warning: chunk {chunk.chunk_id} has no embedding")
                continue
            if chunk.chunk_id in self.id_to_index:
                continue  # Skip duplicates

            idx = len(self.embeddings)
            self.embeddings.append(chunk.embedding)
            self.chunks.append(chunk)
            self.id_to_index[chunk.chunk_id] = idx
            added += 1

        return added

    def search(
        self,
        query_embedding: np.ndarray,
        top_k:           int = 10,
        filters:         Dict = None
    ) -> List[SearchResult]:
        """
        Cosine similarity search with optional metadata filtering.

        PRODUCTION NOTE:
        This brute-force O(n) search is only for development.
        Production systems use ANN algorithms (HNSW, IVF) for O(log n).

        For 1M vectors:
          Brute-force: ~1000ms (CPU)
          HNSW:        ~5ms (CPU)
          HNSW GPU:    ~1ms
        """
        if not self.embeddings:
            return []

        # Stack all embeddings into a matrix
        embed_matrix = np.stack(self.embeddings)   # (N, D)

        # Cosine similarity: dot product of unit vectors
        query_norm = query_embedding / (
            np.linalg.norm(query_embedding) + 1e-10
        )
        embed_norm = embed_matrix / (
            np.linalg.norm(embed_matrix, axis=1, keepdims=True) + 1e-10
        )
        similarities = embed_norm @ query_norm   # (N,)

        # Apply metadata filters
        valid_mask = np.ones(len(similarities), dtype=bool)
        if filters:
            for key, value in filters.items():
                for i, chunk in enumerate(self.chunks):
                    if chunk.metadata.get(key) != value:
                        valid_mask[i] = False

        # Mask invalid entries
        similarities[~valid_mask] = -1.0

        # Get top-k
        top_indices = np.argsort(similarities)[::-1][:top_k]

        results = []
        for rank, idx in enumerate(top_indices):
            if similarities[idx] < 0:
                continue
            chunk = self.chunks[idx]
            results.append(SearchResult(
                chunk_id=chunk.chunk_id,
                text=chunk.text,
                score=float(similarities[idx]),
                metadata=chunk.metadata,
                rank=rank + 1
            ))

        return results

    def delete_chunk(self, chunk_id: str) -> bool:
        """Remove a chunk from the index."""
        if chunk_id not in self.id_to_index:
            return False

        idx = self.id_to_index[chunk_id]
        # Mark as deleted (lazy deletion)
        self.embeddings[idx] = np.zeros(self.embedding_dim)
        del self.id_to_index[chunk_id]
        return True

    @property
    def size(self) -> int:
        return len(self.id_to_index)

    def stats(self) -> Dict:
        """Return index statistics."""
        if not self.chunks:
            return {"size": 0}

        token_counts = [c.token_count for c in self.chunks if c.token_count]
        return {
            "total_chunks":    self.size,
            "embedding_dim":   self.embedding_dim,
            "memory_mb":       (self.size * self.embedding_dim * 4) / 1e6,
            "avg_tokens":      np.mean(token_counts) if token_counts else 0,
            "unique_sources":  len(set(
                c.metadata.get("source", "") for c in self.chunks
            ))
        }


# -------------------------------------------------------
# BM25 Sparse Index — For Hybrid Search
# -------------------------------------------------------
class BM25Index:
    """
    BM25 (Best Match 25) sparse keyword index.
    Classical information retrieval — complements dense search.

    BM25 SCORE:
    score(q, d) = Σᵢ IDF(qᵢ) × (tf(qᵢ,d) × (k1+1)) / (tf(qᵢ,d) + k1 × (1-b+b×|d|/avgdl))

    Where:
      tf(q,d) = term frequency of q in document d
      IDF(q)  = log((N - df(q) + 0.5) / (df(q) + 0.5) + 1)
      N       = total documents
      df(q)   = documents containing term q
      |d|     = document length
      avgdl   = average document length
      k1, b   = tuning parameters (k1=1.5, b=0.75 standard)
    """

    def __init__(self, k1: float = 1.5, b: float = 0.75):
        self.k1       = k1
        self.b        = b
        self.vocab    = {}         # term → term_id
        self.idf      = {}         # term_id → idf score
        self.tf_matrix= []         # List of {term_id: tf} per doc
        self.chunks   = []
        self.avg_dl   = 0.0

    def _tokenize(self, text: str) -> List[str]:
        """Simple whitespace tokenizer with lowercasing."""
        import re
        tokens = re.findall(r'\b[a-z0-9]+\b', text.lower())
        return tokens

    def _compute_tf(self, tokens: List[str]) -> Dict[int, float]:
        """Compute raw term frequency."""
        tf = {}
        for token in tokens:
            if token in self.vocab:
                tid = self.vocab[token]
                tf[tid] = tf.get(tid, 0) + 1
        return tf

    def fit(self, chunks: List[Chunk]):
        """Build BM25 index from chunks."""
        self.chunks = chunks
        N = len(chunks)

        # Tokenize all documents
        tokenized = [self._tokenize(c.text) for c in chunks]

        # Build vocabulary
        all_terms = set(t for tokens in tokenized for t in tokens)
        self.vocab = {term: i for i, term in enumerate(all_terms)}

        # Compute document frequencies
        df = {}
        for tokens in tokenized:
            for term in set(tokens):
                if term in self.vocab:
                    tid = self.vocab[term]
                    df[tid] = df.get(tid, 0) + 1

        # Compute IDF
        for tid, doc_freq in df.items():
            self.idf[tid] = np.log(
                (N - doc_freq + 0.5) / (doc_freq + 0.5) + 1
            )

        # Compute TF for each document
        self.tf_matrix = []
        total_length   = 0
        for tokens in tokenized:
            tf = {}
            for token in tokens:
                if token in self.vocab:
                    tid = self.vocab[token]
                    tf[tid] = tf.get(tid, 0) + 1
            self.tf_matrix.append((tf, len(tokens)))
            total_length += len(tokens)

        self.avg_dl = total_length / N if N > 0 else 1.0
        return self

    def search(
        self,
        query: str,
        top_k: int = 10
    ) -> List[SearchResult]:
        """BM25 search over indexed documents."""
        query_tokens = self._tokenize(query)
        scores       = np.zeros(len(self.chunks))

        for token in query_tokens:
            if token not in self.vocab:
                continue
            tid = self.vocab[token]
            idf = self.idf.get(tid, 0.0)

            for doc_idx, (tf, dl) in enumerate(self.tf_matrix):
                if tid not in tf:
                    continue
                tf_val = tf[tid]
                # BM25 score
                score = idf * (
                    tf_val * (self.k1 + 1)
                    / (tf_val + self.k1 * (
                        1 - self.b + self.b * dl / self.avg_dl
                    ))
                )
                scores[doc_idx] += score

        top_indices = np.argsort(scores)[::-1][:top_k]

        results = []
        for rank, idx in enumerate(top_indices):
            if scores[idx] <= 0:
                break
            chunk = self.chunks[idx]
            results.append(SearchResult(
                chunk_id=chunk.chunk_id,
                text=chunk.text,
                score=float(scores[idx]),
                metadata=chunk.metadata,
                rank=rank + 1
            ))

        return results


# Demo
print("\n" + "="*60)
print("  VECTOR INDEX DEMONSTRATION")
print("="*60)

vector_index = VectorIndex(embedding_dim=1536)
bm25_index   = BM25Index()

# Add chunks to indices
added = vector_index.add_chunks(all_chunks)
bm25_index.fit(all_chunks)

print(f"\nVector Index:")
stats = vector_index.stats()
for k, v in stats.items():
    print(f"  {k:<20}: {v}")

print(f"\nBM25 Index:")
print(f"  Documents indexed: {len(all_chunks)}")
print(f"  Vocabulary size:   {len(bm25_index.vocab):,}")
```

### Component 3 — Retrieval Strategies

### From Naive to Advanced Retrieval

```py
import numpy as np
from typing import List, Dict, Tuple, Optional
import re

class QueryProcessor:
    """
    Pre-processes queries before retrieval.
    Query quality directly impacts retrieval quality.
    """

    def clean_query(self, query: str) -> str:
        """Basic query cleaning."""
        # Remove excessive whitespace
        query = re.sub(r'\s+', ' ', query).strip()
        # Remove special characters that break tokenizers
        query = re.sub(r'[^\w\s\-\?\.]', '', query)
        return query

    def extract_keywords(self, query: str) -> List[str]:
        """Extract key terms for keyword search component."""
        # In production: use spaCy NER + POS tagging
        stop_words = {
            "what", "how", "when", "where", "who", "why",
            "is", "are", "was", "were", "the", "a", "an",
            "in", "on", "at", "to", "for", "of", "and",
            "or", "but", "do", "does", "can", "could"
        }
        tokens = query.lower().split()
        keywords = [t for t in tokens
                    if t not in stop_words and len(t) > 2]
        return keywords

    def detect_query_type(self, query: str) -> str:
        """
        Classify query type to select optimal retrieval strategy.

        QUERY TYPES:
        factual:       "What is X?" — vector search sufficient
        analytical:    "Compare X and Y" — need multiple retrievals
        summarization: "Summarize all docs about X" — summary index
        procedural:    "How do I do X?" — step-by-step retrieval
        """
        query_lower = query.lower()

        if any(q in query_lower for q in [
            "compare", "difference", "versus", "vs", "better"
        ]):
            return "analytical"
        elif any(q in query_lower for q in [
            "summarize", "overview", "summary", "all about"
        ]):
            return "summarization"
        elif any(q in query_lower for q in [
            "how to", "step", "procedure", "process", "guide"
        ]):
            return "procedural"
        else:
            return "factual"


class HyDERetriever:
    """
    HyDE: Hypothetical Document Embeddings.

    PROBLEM: Query "What is RAG?" and a relevant document
    "RAG combines retrieval with generation..." have different
    embedding distributions — questions ≠ answers in embedding space.

    SOLUTION:
    1. Use LLM to generate a HYPOTHETICAL answer to the question
    2. Embed the hypothetical answer (not the question)
    3. Use that embedding to retrieve real documents

    The hypothetical answer is in the same distribution as
    real answer documents, dramatically improving retrieval.

    IMPROVEMENT: Typically +5-15% recall over direct query embedding.
    COST: One extra LLM call per query (use small/fast model).
    """

    def __init__(self, llm_client, vector_index: VectorIndex,
                 top_k: int = 5):
        self.llm          = llm_client
        self.vector_index = vector_index
        self.top_k        = top_k

    def _generate_hypothetical_document(self, query: str) -> str:
        """Use LLM to generate a hypothetical answer."""
        prompt = (
            f"Generate a short, factual paragraph that would "
            f"answer the following question. Write it as if it "
            f"were an excerpt from a technical document:\n\n"
            f"Question: {query}\n\n"
            f"Hypothetical Document Excerpt:"
        )

        # In production: call OpenAI/Anthropic API
        # response = self.llm.complete(prompt)
        # return response.text

        # Simulated for demonstration
        simulated_answers = {
            "What is RAG?": (
                "RAG (Retrieval Augmented Generation) is a technique "
                "that enhances LLM responses by retrieving relevant "
                "documents from a knowledge base and including them "
                "as context in the prompt."
            ),
            "default": (
                f"This document discusses {query.lower()} in detail. "
                f"The key concepts include the fundamental principles "
                f"and practical applications of this topic."
            )
        }

        return simulated_answers.get(query, simulated_answers["default"])

    def _embed_text(self, text: str) -> np.ndarray:
        """Embed text using embedding model."""
        # In production: call OpenAI embeddings API
        embedding = np.random.rand(1536).astype(np.float32)
        embedding /= np.linalg.norm(embedding)
        return embedding

    def retrieve(self, query: str) -> List[SearchResult]:
        """HyDE retrieval."""
        # Generate hypothetical answer
        hypothetical = self._generate_hypothetical_document(query)
        print(f"  [HyDE] Hypothetical: '{hypothetical[:80]}...'")

        # Embed hypothetical answer (not the query)
        hyp_embedding = self._embed_text(hypothetical)

        # Search using hypothetical embedding
        results = self.vector_index.search(hyp_embedding, self.top_k)
        return results


class HybridRetriever:
    """
    Hybrid retrieval combining dense (vector) and sparse (BM25).

    RECIPROCAL RANK FUSION (RRF):
    Combines rankings from multiple retrievers without requiring
    calibrated scores from each system.

    RRF_score(d) = Σ 1 / (k + rank(d, retriever_i))

    Where k is a constant (default 60) and rank is the document's
    position in each retriever's result list.

    WHY RRF?
    - No need to calibrate scores across systems
    - Robust to outliers (rank-based not score-based)
    - Works well empirically across many tasks
    - Simple to implement and tune

    WHEN TO USE HYBRID:
    → Always for production RAG (best recall)
    → Dense alone: semantic questions ("what does X mean?")
    → Sparse alone: exact keyword queries ("error code 404")
    → Hybrid: both types of queries in same system
    """

    def __init__(self,
                 vector_index: VectorIndex,
                 bm25_index:   BM25Index,
                 rrf_k:        int = 60,
                 top_k:        int = 10,
                 dense_weight: float = 0.7,
                 sparse_weight: float = 0.3):
        self.vector_index  = vector_index
        self.bm25_index    = bm25_index
        self.rrf_k         = rrf_k
        self.top_k         = top_k
        self.dense_weight  = dense_weight
        self.sparse_weight = sparse_weight

    def _embed_query(self, query: str) -> np.ndarray:
        """Embed query for dense retrieval."""
        embedding = np.random.rand(1536).astype(np.float32)
        embedding /= np.linalg.norm(embedding)
        return embedding

    def _reciprocal_rank_fusion(
        self,
        dense_results:  List[SearchResult],
        sparse_results: List[SearchResult]
    ) -> List[SearchResult]:
        """
        Combine dense and sparse results using RRF.
        """
        scores = {}
        chunk_map = {}

        # RRF from dense results
        for result in dense_results:
            cid = result.chunk_id
            chunk_map[cid] = result
            scores[cid] = scores.get(cid, 0.0)
            scores[cid] += self.dense_weight * (
                1.0 / (self.rrf_k + result.rank)
            )

        # RRF from sparse results
        for result in sparse_results:
            cid = result.chunk_id
            if cid not in chunk_map:
                chunk_map[cid] = result
            scores[cid] = scores.get(cid, 0.0)
            scores[cid] += self.sparse_weight * (
                1.0 / (self.rrf_k + result.rank)
            )

        # Sort by fused score
        sorted_chunks = sorted(
            scores.items(), key=lambda x: x[1], reverse=True
        )

        results = []
        for rank, (chunk_id, fused_score) in enumerate(
            sorted_chunks[:self.top_k], 1
        ):
            chunk_result         = chunk_map[chunk_id]
            chunk_result.score   = fused_score
            chunk_result.rank    = rank
            results.append(chunk_result)

        return results

    def retrieve(
        self,
        query: str,
        filters: Dict = None
    ) -> List[SearchResult]:
        """
        Hybrid retrieval with RRF fusion.
        """
        # Dense retrieval
        query_embedding = self._embed_query(query)
        dense_results   = self.vector_index.search(
            query_embedding,
            top_k=self.top_k * 2,   # Retrieve more for fusion
            filters=filters
        )

        # Sparse retrieval
        sparse_results = self.bm25_index.search(
            query,
            top_k=self.top_k * 2
        )

        # Fuse results
        fused_results = self._reciprocal_rank_fusion(
            dense_results, sparse_results
        )

        return fused_results


class CrossEncoderReranker:
    """
    Cross-encoder reranker for improved precision.

    BI-ENCODER (retrieval stage):
    - Query and document encoded INDEPENDENTLY
    - Fast: O(1) per query at inference (vectors pre-computed)
    - Lower precision: no direct query-document interaction

    CROSS-ENCODER (reranking stage):
    - Query and document concatenated as single input
    - Slow: O(k) per query (k = candidates to rerank)
    - Higher precision: full attention between query and document

    PRODUCTION PATTERN:
    Retrieve 20-50 candidates with bi-encoder (fast, high recall)
    Rerank to top 3-5 with cross-encoder (slow, high precision)

    LATENCY BUDGET:
    Bi-encoder retrieval:      ~5ms
    Cross-encoder (10 docs):  ~50ms
    Cross-encoder (50 docs):  ~250ms
    Total with reranking:     ~255ms (still under 500ms budget)
    """

    def __init__(self, model_name: str =
                 "cross-encoder/ms-marco-MiniLM-L-6-v2",
                 top_n: int = 5):
        self.model_name = model_name
        self.top_n      = top_n
        self.model      = None

    def _load_model(self):
        """Lazy load cross-encoder model."""
        if self.model is not None:
            return
        try:
            from sentence_transformers import CrossEncoder
            self.model = CrossEncoder(self.model_name)
            print(f"  Loaded cross-encoder: {self.model_name}")
        except ImportError:
            print("  sentence-transformers not installed — simulating reranking")

    def rerank(
        self,
        query:   str,
        results: List[SearchResult]
    ) -> List[SearchResult]:
        """Rerank results using cross-encoder."""
        if not results:
            return results

        self._load_model()

        if self.model is not None:
            # Real cross-encoder scoring
            pairs  = [(query, r.text) for r in results]
            scores = self.model.predict(pairs)
        else:
            # Simulate reranking with random perturbation
            scores = np.array([r.score for r in results])
            scores += np.random.normal(0, 0.05, len(scores))

        # Sort by new scores
        reranked = sorted(
            zip(results, scores),
            key=lambda x: x[1],
            reverse=True
        )

        final = []
        for rank, (result, score) in enumerate(
            reranked[:self.top_n], 1
        ):
            result.score = float(score)
            result.rank  = rank
            final.append(result)

        return final


# -------------------------------------------------------
# Complete Retrieval Pipeline
# -------------------------------------------------------
class RetrievalPipeline:
    """
    Production retrieval pipeline combining all strategies.
    Configurable at each stage.
    """

    def __init__(self,
                 vector_index:  VectorIndex,
                 bm25_index:    BM25Index,
                 use_hybrid:    bool = True,
                 use_reranking: bool = True,
                 use_hyde:      bool = False,
                 top_k_retrieve:int  = 20,
                 top_k_rerank:  int  = 5):

        self.query_processor = QueryProcessor()
        self.hybrid_retriever = HybridRetriever(
            vector_index, bm25_index, top_k=top_k_retrieve
        )
        self.reranker = CrossEncoderReranker(top_n=top_k_rerank)
        self.use_hybrid    = use_hybrid
        self.use_reranking = use_reranking
        self.use_hyde      = use_hyde
        self.stats = {"queries": 0, "avg_latency_ms": 0}

    def retrieve(
        self,
        query:   str,
        filters: Dict = None
    ) -> Tuple[List[SearchResult], Dict]:
        """
        Full retrieval pipeline with latency tracking.

        Returns: (results, metadata)
        """
        t0          = time.time()
        query_type  = self.query_processor.detect_query_type(query)
        clean_query = self.query_processor.clean_query(query)

        print(f"\n[Retrieval] Query: '{clean_query[:60]}...'")
        print(f"  Query type: {query_type}")

        # Retrieval stage
        if self.use_hybrid:
            results = self.hybrid_retriever.retrieve(
                clean_query, filters=filters
            )
            print(f"  Hybrid retrieval: {len(results)} candidates")
        else:
            # Dense only
            query_emb = np.random.rand(1536).astype(np.float32)
            results   = self.hybrid_retriever.vector_index.search(
                query_emb, top_k=20, filters=filters
            )
            print(f"  Dense retrieval: {len(results)} candidates")

        # Reranking stage
        if self.use_reranking and len(results) > 0:
            results = self.reranker.rerank(clean_query, results)
            print(f"  After reranking: {len(results)} results")

        elapsed_ms = (time.time() - t0) * 1000
        self.stats["queries"] += 1

        metadata = {
            "query_type":   query_type,
            "n_retrieved":  len(results),
            "latency_ms":   round(elapsed_ms, 2),
            "used_hybrid":  self.use_hybrid,
            "used_reranking": self.use_reranking
        }

        print(f"  Latency: {elapsed_ms:.1f}ms")

        return results, metadata


# Demo
print("\n" + "="*60)
print("  RETRIEVAL PIPELINE DEMONSTRATION")
print("="*60)

retrieval_pipeline = RetrievalPipeline(
    vector_index=vector_index,
    bm25_index=bm25_index,
    use_hybrid=True,
    use_reranking=False,    # Disabled (no model installed)
    top_k_retrieve=10,
    top_k_rerank=5
)

test_queries = [
    "What is LlamaIndex?",
    "How does RAG reduce hallucinations?",
    "What are the best vector databases for production?"
]

for query in test_queries:
    results, meta = retrieval_pipeline.retrieve(query)
    print(f"  Results: {meta['n_retrieved']} | "
          f"Latency: {meta['latency_ms']}ms")
    for r in results[:2]:
        print(f"    [{r.rank}] Score={r.score:.4f} "
              f"| {r.text[:60]}...")
```

### Component 4 — Advanced RAG Patterns

### Self-RAG and Corrective RAG

```py
from enum import Enum
from dataclasses import dataclass
from typing import List, Optional, Dict

class RetrievalDecision(Enum):
    RETRIEVE      = "retrieve"
    SKIP_RETRIEVE = "skip_retrieve"
    RETRIEVE_MORE = "retrieve_more"

class GradeDecision(Enum):
    RELEVANT     = "relevant"
    NOT_RELEVANT = "not_relevant"
    AMBIGUOUS    = "ambiguous"

class SupportDecision(Enum):
    FULLY_SUPPORTED   = "fully_supported"
    PARTIALLY_SUPPORTED = "partially_supported"
    NOT_SUPPORTED     = "not_supported"


class SelfRAG:
    """
    Self-RAG: Retrieval-Augmented Generation with Self-Reflection.
    (Asai et al., 2023)

    KEY INNOVATION:
    Standard RAG always retrieves — even when retrieval is
    unnecessary (e.g., "What is 2+2?") or harmful (noisy results
    pollute the context for simple questions).

    Self-RAG trains the LLM to:
    1. DECIDE whether retrieval is needed
    2. RETRIEVE if needed
    3. GRADE each retrieved chunk for relevance
    4. GENERATE an answer
    5. CRITIQUE its own answer for faithfulness and utility

    SPECIAL TOKENS:
    [Retrieve]:    Should I retrieve? (Yes/No/Continue)
    [IsRel]:       Is this chunk relevant? (Relevant/Irrelevant)
    [IsSup]:       Is answer supported by context? (Fully/Partially/No)
    [IsUse]:       Is the response useful? (1-5 scale)

    WHEN TO USE:
    - Questions vary widely in complexity (some need retrieval, some don't)
    - Retrieval quality is variable (some queries produce noisy results)
    - You have the infrastructure to serve a Self-RAG fine-tuned model
    """

    def __init__(self, llm, retrieval_pipeline):
        self.llm               = llm
        self.retrieval_pipeline= retrieval_pipeline

    def _should_retrieve(self, query: str) -> RetrievalDecision:
        """
        Decide whether retrieval is needed for this query.
        In full Self-RAG: trained model makes this decision.
        Here: rule-based simulation.
        """
        # Simple heuristic: skip retrieval for math/logic
        trivial_patterns = [
            r'^\d+\s*[\+\-\×\÷\*\/]\s*\d+',   # Math expressions
            r'^what is \d+',                      # Simple number questions
            r'^hello|hi|how are you',             # Greetings
        ]
        import re
        for pattern in trivial_patterns:
            if re.search(pattern, query.lower()):
                return RetrievalDecision.SKIP_RETRIEVE

        return RetrievalDecision.RETRIEVE

    def _grade_relevance(
        self, query: str, chunk: SearchResult
    ) -> GradeDecision:
        """
        Grade whether a retrieved chunk is relevant to the query.
        In Self-RAG: trained model makes this decision.
        """
        # Simplified: grade based on score threshold
        if chunk.score > 0.7:
            return GradeDecision.RELEVANT
        elif chunk.score > 0.4:
            return GradeDecision.AMBIGUOUS
        else:
            return GradeDecision.NOT_RELEVANT

    def _check_faithfulness(
        self, answer: str, context: str
    ) -> SupportDecision:
        """
        Check if generated answer is supported by retrieved context.
        In Self-RAG: trained model critiques its own output.
        In RAGAS: automated evaluation.
        """
        # Simplified: check for keyword overlap
        answer_words  = set(answer.lower().split())
        context_words = set(context.lower().split())
        overlap_ratio = len(answer_words & context_words) / \
                        len(answer_words) if answer_words else 0

        if overlap_ratio > 0.4:
            return SupportDecision.FULLY_SUPPORTED
        elif overlap_ratio > 0.2:
            return SupportDecision.PARTIALLY_SUPPORTED
        else:
            return SupportDecision.NOT_SUPPORTED

    def answer(self, query: str) -> Dict:
        """
        Self-RAG answer generation with reflection.
        """
        print(f"\n[Self-RAG] Query: '{query}'")

        # Step 1: Should we retrieve?
        retrieval_decision = self._should_retrieve(query)
        print(f"  Retrieval decision: {retrieval_decision.value}")

        if retrieval_decision == RetrievalDecision.SKIP_RETRIEVE:
            # Answer directly without retrieval
            return {
                "answer":      f"[Direct answer to: {query}]",
                "retrieved":   False,
                "chunks_used": [],
                "faithfulness": "N/A (no retrieval)"
            }

        # Step 2: Retrieve
        results, _ = self.retrieval_pipeline.retrieve(query)

        # Step 3: Grade relevance of each chunk
        relevant_chunks = []
        for chunk in results:
            grade = self._grade_relevance(query, chunk)
            print(f"  Chunk {chunk.rank}: {grade.value} "
                  f"(score={chunk.score:.3f})")
            if grade == GradeDecision.RELEVANT:
                relevant_chunks.append(chunk)

        print(f"  Relevant chunks: {len(relevant_chunks)}/{len(results)}")

        # Step 4: Generate answer from relevant chunks
        context = "\n\n".join([
            f"[Source {i+1}]: {c.text}"
            for i, c in enumerate(relevant_chunks)
        ])

        # Simulated answer generation
        answer = (f"Based on the retrieved context about '{query}': "
                  f"[Generated answer using {len(relevant_chunks)} relevant chunks]")

        # Step 5: Self-critique
        faithfulness = self._check_faithfulness(answer, context)
        print(f"  Faithfulness: {faithfulness.value}")

        if faithfulness == SupportDecision.NOT_SUPPORTED:
            print("  Warning: Answer may not be grounded in context")

        return {
            "answer":      answer,
            "retrieved":   True,
            "chunks_used": [c.chunk_id for c in relevant_chunks],
            "faithfulness":faithfulness.value,
            "n_relevant":  len(relevant_chunks),
            "n_total":     len(results)
        }


class CorrectiveRAG:
    """
    CRAG: Corrective Retrieval Augmented Generation.
    (Yan et al., 2024)

    KEY INNOVATION:
    When retrieval quality is poor, CRAG takes corrective action
    rather than generating a potentially hallucinated answer.

    THREE SCENARIOS:
    1. CORRECT (high confidence): Use retrieved docs directly
    2. INCORRECT (low confidence): Discard retrieval, search web
    3. AMBIGUOUS (medium confidence): Use both local + web

    QUALITY EVALUATION:
    A lightweight evaluator model grades retrieval quality.
    If grade is low → trigger corrective retrieval (web search).

    WHEN TO USE:
    - Knowledge base may have gaps or outdated information
    - Questions often span multiple knowledge domains
    - Hallucination is particularly costly (medical, legal, finance)
    """

    def __init__(self,
                 retrieval_pipeline,
                 web_search_fn=None,
                 confidence_threshold: float = 0.7,
                 ambiguity_threshold:  float = 0.4):
        self.retrieval      = retrieval_pipeline
        self.web_search     = web_search_fn
        self.conf_threshold = confidence_threshold
        self.amb_threshold  = ambiguity_threshold

    def _evaluate_retrieval_quality(
        self, query: str, results: List[SearchResult]
    ) -> float:
        """
        Evaluate whether retrieval results are good enough.
        Returns confidence score in [0, 1].
        In production: use a trained relevance classifier.
        """
        if not results:
            return 0.0

        # Use average top-3 scores as quality proxy
        top_scores = [r.score for r in results[:3]]
        return sum(top_scores) / len(top_scores)

    def _web_search(self, query: str) -> List[SearchResult]:
        """Fallback web search when local knowledge is insufficient."""
        if self.web_search:
            return self.web_search(query)

        # Simulate web search result
        return [SearchResult(
            chunk_id="web_001",
            text=f"[Web search result for: {query}]",
            score=0.75,
            metadata={"source": "web", "url": "https://example.com"},
            rank=1
        )]

    def _decompose_query(self, query: str) -> List[str]:
        """
        Decompose complex query into simpler sub-queries.
        Used when retrieval quality is low.
        """
        # In production: use LLM to decompose
        # Simple heuristic: split on "and" or "also"
        import re
        sub_queries = re.split(r'\band\b|\balso\b', query, flags=re.IGNORECASE)
        return [q.strip() for q in sub_queries if q.strip()]

    def answer(self, query: str) -> Dict:
        """
        CRAG answer generation with quality-based correction.
        """
        print(f"\n[CRAG] Query: '{query}'")

        # Step 1: Initial retrieval
        results, _ = self.retrieval.retrieve(query)

        # Step 2: Evaluate retrieval quality
        confidence = self._evaluate_retrieval_quality(query, results)
        print(f"  Retrieval confidence: {confidence:.3f}")

        # Step 3: Corrective action based on confidence
        if confidence >= self.conf_threshold:
            # CORRECT: Use retrieved results directly
            print(f"  Action: CORRECT — using local knowledge "
                  f"(conf={confidence:.3f} >= {self.conf_threshold})")
            final_chunks = results
            sources_used = "local"

        elif confidence <= self.amb_threshold:
            # INCORRECT: Discard local, use web search
            print(f"  Action: INCORRECT — falling back to web search "
                  f"(conf={confidence:.3f} <= {self.amb_threshold})")
            # Decompose query for better web search
            sub_queries = self._decompose_query(query)
            final_chunks = []
            for sub_q in sub_queries:
                web_results = self._web_search(sub_q)
                final_chunks.extend(web_results)
            sources_used = "web"

        else:
            # AMBIGUOUS: Combine local and web
            print(f"  Action: AMBIGUOUS — combining local + web "
                  f"({self.amb_threshold} < conf={confidence:.3f} "
                  f"< {self.conf_threshold})")
            web_results  = self._web_search(query)
            final_chunks = results + web_results

            # Re-rank combined results
            final_chunks.sort(key=lambda x: x.score, reverse=True)
            final_chunks = final_chunks[:5]
            sources_used = "local+web"

        # Step 4: Generate answer from final chunks
        context = "\n\n".join([
            f"[Source {i+1} ({c.metadata.get('source', 'unknown')})]: "
            f"{c.text}"
            for i, c in enumerate(final_chunks[:5])
        ])

        answer = (
            f"[CRAG Answer using {sources_used} sources for: {query}]"
        )

        return {
            "answer":       answer,
            "confidence":   confidence,
            "action":       sources_used,
            "n_chunks":     len(final_chunks),
            "sources_used": sources_used,
            "chunks": [c.chunk_id for c in final_chunks]
        }
```

### Component 5 — Response Synthesis

```py
from dataclasses import dataclass
from typing import List, Dict, Optional
import time

@dataclass
class RAGResponse:
    """Structured RAG system response with full attribution."""
    query:         str
    answer:        str
    citations:     List[Dict]
    confidence:    float
    latency_ms:    float
    model_used:    str
    metadata:      Dict


class ResponseSynthesizer:
    """
    Synthesizes a final answer from retrieved chunks.

    SYNTHESIS STRATEGIES:
    1. stuff:            Stuff all chunks into prompt (simple, fast)
    2. map_reduce:       Summarize each chunk, then combine (scalable)
    3. refine:           Start with first chunk, refine with each next
    4. map_rerank:       Score each chunk's contribution, take best
    5. tree_summarize:   Build tree of summaries (long documents)
    """

    SYSTEM_PROMPT = """You are a helpful, accurate assistant.
Answer questions based ONLY on the provided context.
If the answer is not in the context, say "I don't have information about that."
Always cite your sources using [Source N] notation.
Be concise but complete."""

    def __init__(self, llm_model: str = "gpt-4o-mini",
                 max_context_tokens: int = 3000):
        self.llm_model          = llm_model
        self.max_context_tokens = max_context_tokens

    def _build_context(
        self, results: List[SearchResult]
    ) -> Tuple[str, List[Dict]]:
        """
        Build formatted context string from search results.
        Returns (context_string, citations_list).
        """
        context_parts = []
        citations     = []
        token_budget  = self.max_context_tokens

        for i, result in enumerate(results, 1):
            # Rough token estimate
            chunk_tokens = len(result.text.split()) * 1.3

            if chunk_tokens > token_budget:
                # Truncate this chunk
                words = result.text.split()
                max_words = int(token_budget / 1.3)
                result.text = " ".join(words[:max_words]) + "..."
                chunk_tokens = token_budget

            if token_budget <= 0:
                break

            # Format chunk with source attribution
            source  = result.metadata.get("source", "unknown")
            page    = result.metadata.get("page", "")
            section = result.metadata.get("section", "")

            source_label = f"Source {i}"
            if section:
                source_label += f" ({section})"

            context_parts.append(
                f"[{source_label}]\n{result.text}"
            )
            citations.append({
                "citation_id": i,
                "source":      source,
                "page":        page,
                "section":     section,
                "chunk_id":    result.chunk_id,
                "relevance":   round(result.score, 4),
                "text_preview": result.text[:150] + "..."
            })

            token_budget -= chunk_tokens

        return "\n\n---\n\n".join(context_parts), citations

    def _build_prompt(self, query: str, context: str) -> str:
        """Build the RAG prompt."""
        return f"""{self.SYSTEM_PROMPT}

RETRIEVED CONTEXT:
{context}

QUESTION: {query}

ANSWER (cite sources using [Source N]):"""

    def synthesize(
        self,
        query:   str,
        results: List[SearchResult]
    ) -> RAGResponse:
        """
        Generate final answer from query and retrieved results.
        """
        t0 = time.time()

        if not results:
            return RAGResponse(
                query=query,
                answer=(
                    "I could not find relevant information to answer "
                    "your question. Please try rephrasing or ask about "
                    "a different topic."
                ),
                citations=[],
                confidence=0.0,
                latency_ms=0.0,
                model_used=self.llm_model,
                metadata={"n_chunks": 0, "reason": "no_results"}
            )

        # Build context
        context, citations = self._build_context(results)

        # Build prompt
        prompt = self._build_prompt(query, context)

        # In production: call LLM API
        # response = openai_client.chat.completions.create(
        #     model=self.llm_model,
        #     messages=[{"role": "user", "content": prompt}],
        #     temperature=0.1,
        #     max_tokens=1024
        # )
        # answer = response.choices[0].message.content

        # Simulated answer for demonstration
        citation_refs = " ".join([f"[Source {c['citation_id']}]"
                                   for c in citations[:3]])
        answer = (
            f"Based on the retrieved documents {citation_refs}, "
            f"here is the answer to your question about '{query}': "
            f"[Generated answer synthesized from {len(results)} "
            f"retrieved chunks using {self.llm_model}]"
        )

        latency = (time.time() - t0) * 1000

        # Estimate confidence from average chunk score
        avg_score = sum(r.score for r in results) / len(results)

        return RAGResponse(
            query=query,
            answer=answer,
            citations=citations,
            confidence=round(avg_score, 4),
            latency_ms=round(latency, 2),
            model_used=self.llm_model,
            metadata={
                "n_chunks":      len(results),
                "context_tokens": len(context.split()) * 1.3,
                "prompt_tokens":  len(prompt.split()) * 1.3
            }
        )

    def print_response(self, response: RAGResponse):
        """Pretty print a RAG response."""
        print(f"\n{'='*60}")
        print(f"  RAG RESPONSE")
        print(f"{'='*60}")
        print(f"\nQuery:      {response.query}")
        print(f"Confidence: {response.confidence:.4f}")
        print(f"Latency:    {response.latency_ms:.1f}ms")
        print(f"Model:      {response.model_used}")
        print(f"\nAnswer:\n  {response.answer}")

        if response.citations:
            print(f"\nCitations ({len(response.citations)}):")
            for cite in response.citations[:3]:
                print(f"  [Source {cite['citation_id']}] "
                      f"{cite['source']}"
                      f"{' p.' + str(cite['page']) if cite['page'] else ''}")
                print(f"    Relevance: {cite['relevance']:.4f}")
                print(f"    Preview:   {cite['text_preview'][:80]}...")
```

### Component 6 — Evaluation Framework

```py
import numpy as np
from dataclasses import dataclass
from typing import List, Dict, Optional, Tuple
import re

@dataclass
class EvaluationResult:
    """Complete evaluation result for one Q&A pair."""
    query:          str
    answer:         str
    contexts:       List[str]
    faithfulness:   float     # Is answer grounded in contexts?
    relevancy:      float     # Are contexts relevant to query?
    correctness:    float     # Is answer factually correct? (needs ground truth)
    context_recall: float     # Does context cover the answer?
    overall:        float     # Weighted average


class RAGEvaluator:
    """
    Automated RAG evaluation framework.

    METRICS:
    1. FAITHFULNESS (Hallucination Detection)
       Question: Does the answer only use information from the context?
       Method:   For each statement in answer, check if supported by context
       Formula:  n_supported_statements / n_total_statements
       Range:    0 (fully hallucinated) to 1 (fully grounded)

    2. ANSWER RELEVANCY
       Question: Is the answer relevant to the question?
       Method:   Generate questions from the answer, measure similarity to original
       Range:    0 (irrelevant) to 1 (perfectly relevant)

    3. CONTEXT RECALL
       Question: Does the retrieved context contain the information needed?
       Method:   For each sentence in ground truth, check if in context
       Range:    0 (missing information) to 1 (complete information)

    4. CONTEXT PRECISION
       Question: Is each retrieved chunk actually relevant?
       Method:   Fraction of retrieved chunks that are useful
       Range:    0 (all irrelevant) to 1 (all relevant)

    These are the RAGAS metrics — the standard for RAG evaluation.
    """

    def __init__(self, llm=None):
        self.llm = llm

    def evaluate_faithfulness(
        self,
        answer:   str,
        contexts: List[str]
    ) -> float:
        """
        Check if each claim in the answer is supported by context.

        ALGORITHM:
        1. Extract atomic statements from the answer
        2. For each statement, check if any context supports it
        3. Score = supported_statements / total_statements

        FULL IMPLEMENTATION uses LLM to extract statements.
        This simplified version uses keyword overlap.
        """
        if not answer or not contexts:
            return 0.0

        # Extract sentences from answer as atomic claims
        sentences = [s.strip() for s in re.split(r'[.!?]', answer)
                     if len(s.strip()) > 20]

        if not sentences:
            return 0.5  # Can't evaluate very short answers

        # Check each sentence against combined context
        combined_context = " ".join(contexts).lower()
        supported = 0

        for sentence in sentences:
            sentence_words = set(sentence.lower().split())
            # Remove stop words
            stop_words = {"the", "a", "an", "is", "are", "was",
                          "it", "in", "on", "at", "to", "for",
                          "of", "and", "or", "this", "that"}
            content_words = sentence_words - stop_words

            if not content_words:
                supported += 1
                continue

            # Check overlap with context
            context_words = set(combined_context.split())
            overlap = len(content_words & context_words)
            overlap_ratio = overlap / len(content_words)

            if overlap_ratio >= 0.5:
                supported += 1

        return supported / len(sentences)

    def evaluate_answer_relevancy(
        self,
        query:  str,
        answer: str
    ) -> float:
        """
        Measure how well the answer addresses the question.

        ALGORITHM:
        1. Generate N questions from the answer using LLM
        2. Embed generated questions and original question
        3. Compute average cosine similarity

        Intuition: A good answer should be a good answer to the question.
        If we generate questions from the answer, they should be similar
        to the original question.

        Simplified: use keyword overlap between query and answer.
        """
        if not query or not answer:
            return 0.0

        query_words  = set(query.lower().split())
        answer_words = set(answer.lower().split())

        stop_words = {"what", "how", "when", "where", "who", "why",
                      "is", "are", "was", "the", "a", "an",
                      "in", "on", "at", "to", "for", "of"}

        query_content  = query_words  - stop_words
        answer_content = answer_words - stop_words

        if not query_content:
            return 0.5

        # How much of the query topic appears in the answer
        overlap = len(query_content & answer_content)
        relevancy = min(overlap / len(query_content), 1.0)

        # Penalize very long answers (may be off-topic)
        length_ratio = len(answer.split()) / max(len(query.split()) * 5, 1)
        if length_ratio > 10:
            relevancy *= 0.8

        return relevancy

    def evaluate_context_recall(
        self,
        ground_truth: str,
        contexts:     List[str]
    ) -> float:
        """
        Check if retrieved contexts contain information from ground truth.

        ALGORITHM:
        1. Extract sentences from ground truth
        2. For each sentence, check if any context contains it
        3. Score = found_sentences / total_sentences

        Requires ground truth answers — build evaluation set first.
        """
        if not ground_truth or not contexts:
            return 0.0

        gt_sentences    = [s.strip() for s in
                           re.split(r'[.!?]', ground_truth)
                           if len(s.strip()) > 15]

        if not gt_sentences:
            return 0.5

        combined_context = " ".join(contexts).lower()
        found = 0

        for sentence in gt_sentences:
            sentence_words  = set(sentence.lower().split())
            context_words   = set(combined_context.split())
            content_words   = {w for w in sentence_words if len(w) > 3}

            if not content_words:
                found += 1
                continue

            overlap = len(content_words & context_words)
            if overlap / len(content_words) >= 0.6:
                found += 1

        return found / len(gt_sentences)

    def evaluate_context_precision(
        self,
        query:    str,
        contexts: List[str]
    ) -> float:
        """
        Measure fraction of retrieved contexts that are relevant.
        """
        if not contexts:
            return 0.0

        query_words   = set(query.lower().split())
        relevant_count = 0

        for context in contexts:
            context_words = set(context.lower().split())
            overlap = len(query_words & context_words)
            if overlap / max(len(query_words), 1) >= 0.3:
                relevant_count += 1

        return relevant_count / len(contexts)

    def evaluate_single(
        self,
        query:        str,
        answer:       str,
        contexts:     List[str],
        ground_truth: str = None,
        weights:      Dict = None
    ) -> EvaluationResult:
        """Evaluate a single Q&A pair on all metrics."""

        weights = weights or {
            "faithfulness":   0.35,
            "relevancy":      0.30,
            "context_recall": 0.20,
            "correctness":    0.15
        }

        faithfulness   = self.evaluate_faithfulness(answer, contexts)
        relevancy      = self.evaluate_answer_relevancy(query, answer)
        context_recall = (self.evaluate_context_recall(ground_truth, contexts)
                          if ground_truth else 0.5)
        correctness    = 0.5   # Requires ground truth + more complex eval

        overall = (
            weights["faithfulness"]   * faithfulness
            + weights["relevancy"]    * relevancy
            + weights["context_recall"]* context_recall
            + weights["correctness"]  * correctness
        )

        return EvaluationResult(
            query=query,
            answer=answer,
            contexts=contexts,
            faithfulness=faithfulness,
            relevancy=relevancy,
            correctness=correctness,
            context_recall=context_recall,
            overall=overall
        )

    def evaluate_dataset(
        self,
        qa_pairs:  List[Dict],
        rag_system
    ) -> Dict:
        """
        Evaluate a RAG system on a dataset of Q&A pairs.

        qa_pairs format:
        [{"query": "...", "ground_truth": "..."}]
        """
        results         = []
        faithfulness    = []
        relevancy_scores= []
        context_recalls = []

        print(f"\nEvaluating {len(qa_pairs)} Q&A pairs...")
        print(f"{'':=<60}")

        for i, pair in enumerate(qa_pairs, 1):
            query        = pair["query"]
            ground_truth = pair.get("ground_truth", None)

            print(f"\n[{i}/{len(qa_pairs)}] {query[:50]}...")

            # Get RAG response
            retrieved, _ = rag_system.retrieve(query)
            contexts     = [r.text for r in retrieved[:5]]
            answer       = f"[Simulated answer for: {query}]"

            # Evaluate
            result = self.evaluate_single(
                query=query,
                answer=answer,
                contexts=contexts,
                ground_truth=ground_truth
            )

            results.append(result)
            faithfulness.append(result.faithfulness)
            relevancy_scores.append(result.relevancy)
            context_recalls.append(result.context_recall)

            print(f"  Faithfulness:    {result.faithfulness:.4f}")
            print(f"  Relevancy:       {result.relevancy:.4f}")
            print(f"  Context Recall:  {result.context_recall:.4f}")
            print(f"  Overall:         {result.overall:.4f}")

        # Aggregate metrics
        summary = {
            "n_evaluated":      len(results),
            "faithfulness":     {
                "mean":   np.mean(faithfulness),
                "std":    np.std(faithfulness),
                "min":    np.min(faithfulness),
                "max":    np.max(faithfulness)
            },
            "answer_relevancy": {
                "mean":   np.mean(relevancy_scores),
                "std":    np.std(relevancy_scores)
            },
            "context_recall":   {
                "mean":   np.mean(context_recalls),
                "std":    np.std(context_recalls)
            },
            "overall": {
                "mean":   np.mean([r.overall for r in results])
            }
        }

        self.print_evaluation_summary(summary)
        return summary

    def print_evaluation_summary(self, summary: Dict):
        """Print formatted evaluation summary."""
        print(f"\n{'='*60}")
        print(f"  RAG EVALUATION SUMMARY")
        print(f"{'='*60}")
        print(f"\n  Questions evaluated: {summary['n_evaluated']}")
        print(f"\n  {'Metric':<25} {'Mean':>8} {'Std':>8}")
        print(f"  {'-'*45}")

        for metric in ["faithfulness", "answer_relevancy", "context_recall"]:
            if metric in summary:
                m = summary[metric]
                threshold = 0.80
                status = "✓" if m["mean"] >= threshold else "⚠"
                print(f"  {status} {metric:<23} {m['mean']:>8.4f} "
                      f"{m.get('std', 0):>8.4f}")

        print(f"\n  {'Overall score':<25} "
              f"{summary['overall']['mean']:>8.4f}")
        print(f"\n  Thresholds:")
        print(f"    Faithfulness > 0.80: "
              f"{'PASS' if summary['faithfulness']['mean'] > 0.80 else 'FAIL'}")
        print(f"    Relevancy > 0.80:    "
              f"{'PASS' if summary['answer_relevancy']['mean'] > 0.80 else 'FAIL'}")


# Demo evaluation
print("\n" + "="*60)
print("  EVALUATION FRAMEWORK DEMONSTRATION")
print("="*60)

evaluator = RAGEvaluator()

# Sample evaluation
test_cases = [
    {
        "query": "What is LlamaIndex?",
        "ground_truth": "LlamaIndex is a data framework for LLM applications that provides tools for ingesting, indexing, and querying private data."
    },
    {
        "query": "How does RAG reduce hallucinations?",
        "ground_truth": "RAG reduces hallucinations by grounding LLM responses in factual retrieved documents rather than relying solely on parametric knowledge."
    }
]

eval_summary = evaluator.evaluate_dataset(test_cases, retrieval_pipeline)
```

### Complete Production RAG System

```py
# production_rag_complete.py
# Ties together all components into a production RAG system

import time
import json
import logging
from dataclasses import dataclass, field, asdict
from typing import List, Dict, Optional, Any
from pathlib import Path

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@dataclass
class RAGSystemConfig:
    """Complete RAG system configuration."""
    # Ingestion
    chunk_size:           int   = 512
    chunk_overlap:        int   = 50
    chunking_strategy:    str   = "fixed"   # "fixed", "semantic", "hierarchical"
    embedding_model:      str   = "text-embedding-3-small"
    embed_batch_size:     int   = 100

    # Retrieval
    retrieval_top_k:      int   = 20
    use_hybrid:           bool  = True
    use_reranking:        bool  = True
    rerank_top_n:         int   = 5
    similarity_threshold: float = 0.60

    # Generation
    llm_model:            str   = "gpt-4o-mini"
    llm_temperature:      float = 0.1
    max_context_tokens:   int   = 3000
    response_mode:        str   = "stuff"

    # Caching
    enable_cache:         bool  = True
    cache_ttl_seconds:    int   = 3600

    # Evaluation
    faithfulness_threshold: float = 0.80
    relevancy_threshold:    float = 0.80


class SemanticCache:
    """
    Semantic cache for RAG responses.
    Returns cached answer if query is semantically similar to a cached query.
    Saves LLM call cost for repeated/similar questions.
    """

    def __init__(self, similarity_threshold: float = 0.92,
                 ttl_seconds: int = 3600):
        self.threshold  = similarity_threshold
        self.ttl        = ttl_seconds
        self.cache      = []   # List of (embedding, query, response, timestamp)

    def _embed(self, text: str) -> np.ndarray:
        """Embed query for similarity comparison."""
        emb = np.random.rand(1536).astype(np.float32)
        return emb / np.linalg.norm(emb)

    def get(self, query: str) -> Optional[RAGResponse]:
        """Check cache for similar query."""
        if not self.cache:
            return None

        query_emb = self._embed(query)
        now       = time.time()

        for entry in self.cache:
            emb, cached_query, response, timestamp = entry

            # Check TTL
            if now - timestamp > self.ttl:
                continue

            # Check similarity
            similarity = float(np.dot(query_emb, emb))

            if similarity >= self.threshold:
                logger.info(f"Cache hit! sim={similarity:.3f}")
                return response

        return None

    def set(self, query: str, response: RAGResponse):
        """Cache a response."""
        emb = self._embed(query)
        self.cache.append((emb, query, response, time.time()))

        # Evict expired entries
        now = time.time()
        self.cache = [
            e for e in self.cache
            if now - e[3] <= self.ttl
        ]

    @property
    def size(self) -> int:
        return len(self.cache)


class ProductionRAGSystem:
    """
    Complete production RAG system.
    Integrates all pipeline components with production features:
    - Semantic caching
    - Request logging
    - Performance metrics
    - Graceful error handling
    - Health monitoring
    """

    def __init__(self, config: RAGSystemConfig = None):
        self.config  = config or RAGSystemConfig()
        self.cache   = SemanticCache(
            ttl_seconds=self.config.cache_ttl_seconds
        ) if self.config.enable_cache else None

        # Core components
        self.ingestion   = IngestionPipeline(
            chunking_strategy=FixedSizeChunker(
                self.config.chunk_size,
                self.config.chunk_overlap
            )
        )
        self.vector_idx  = VectorIndex(embedding_dim=1536)
        self.bm25_idx    = BM25Index()
        self.retriever   = RetrievalPipeline(
            vector_index=self.vector_idx,
            bm25_index=self.bm25_idx,
            use_hybrid=self.config.use_hybrid,
            use_reranking=self.config.use_reranking,
            top_k_retrieve=self.config.retrieval_top_k,
            top_k_rerank=self.config.rerank_top_n
        )
        self.synthesizer = ResponseSynthesizer(
            llm_model=self.config.llm_model,
            max_context_tokens=self.config.max_context_tokens
        )
        self.evaluator   = RAGEvaluator()

        # Metrics
        self.metrics = {
            "total_queries":   0,
            "cache_hits":      0,
            "cache_misses":    0,
            "avg_latency_ms":  0,
            "errors":          0,
            "avg_confidence":  0,
            "latency_history": []
        }

        self._ready = False
        logger.info("ProductionRAGSystem initialized")

    def ingest(self, documents: List[Document]) -> int:
        """Ingest documents into all indices."""
        logger.info(f"Ingesting {len(documents)} documents...")

        all_chunks = []
        for doc in documents:
            chunks = self.ingestion.chunker.chunk(doc)
            chunks = self.ingestion._embed_batch(chunks)
            all_chunks.extend(chunks)

        # Add to vector index
        added = self.vector_idx.add_chunks(all_chunks)

        # Build BM25 index
        self.bm25_idx.fit(all_chunks)

        self._ready = True
        logger.info(
            f"Ingested {added} chunks into indices. "
            f"System ready."
        )
        return added

    def query(
        self,
        user_query:   str,
        filters:      Dict = None,
        use_cache:    bool = True,
        stream:       bool = False
    ) -> RAGResponse:
        """
        Process a user query through the full RAG pipeline.
        """
        if not self._ready:
            raise RuntimeError(
                "System not ready — call ingest() first"
            )

        t0 = time.time()
        self.metrics["total_queries"] += 1

        # 1. Cache lookup
        if use_cache and self.cache:
            cached = self.cache.get(user_query)
            if cached:
                self.metrics["cache_hits"] += 1
                logger.info(f"Cache hit for: {user_query[:50]}")
                return cached

        self.metrics["cache_misses"] += 1

        try:
            # 2. Retrieve
            results, retrieval_meta = self.retriever.retrieve(
                user_query, filters=filters
            )

            # 3. Synthesize
            response = self.synthesizer.synthesize(user_query, results)

            # 4. Cache response
            if use_cache and self.cache:
                self.cache.set(user_query, response)

            # 5. Update metrics
            latency = (time.time() - t0) * 1000
            self.metrics["latency_history"].append(latency)
            n = len(self.metrics["latency_history"])
            self.metrics["avg_latency_ms"] = (
                (self.metrics["avg_latency_ms"] * (n-1) + latency) / n
            )
            self.metrics["avg_confidence"] = (
                (self.metrics["avg_confidence"] *
                 (self.metrics["total_queries"] - 1)
                 + response.confidence)
                / self.metrics["total_queries"]
            )

            logger.info(
                f"Query processed: {latency:.1f}ms | "
                f"conf={response.confidence:.3f} | "
                f"chunks={retrieval_meta['n_retrieved']}"
            )

            return response

        except Exception as e:
            self.metrics["errors"] += 1
            logger.error(f"Query error: {e}", exc_info=True)
            raise

    def evaluate(
        self,
        test_cases: List[Dict],
        verbose:    bool = True
    ) -> Dict:
        """Run evaluation on test cases."""
        return self.evaluator.evaluate_dataset(
            test_cases, self.retriever
        )

    def health_check(self) -> Dict:
        """System health status."""
        cache_hit_rate = (
            self.metrics["cache_hits"] /
            max(self.metrics["total_queries"], 1)
        )

        return {
            "status":         "ready" if self._ready else "not_ready",
            "index_size":     self.vector_idx.size,
            "cache_size":     self.cache.size if self.cache else 0,
            "total_queries":  self.metrics["total_queries"],
            "cache_hit_rate": round(cache_hit_rate, 3),
            "avg_latency_ms": round(self.metrics["avg_latency_ms"], 2),
            "avg_confidence": round(self.metrics["avg_confidence"], 4),
            "error_rate":     round(
                self.metrics["errors"] /
                max(self.metrics["total_queries"], 1), 4
            ),
            "config": {
                "llm":        self.config.llm_model,
                "chunk_size": self.config.chunk_size,
                "hybrid":     self.config.use_hybrid,
                "reranking":  self.config.use_reranking
            }
        }

    def print_metrics(self):
        """Print system metrics summary."""
        health = self.health_check()
        print(f"\n{'='*55}")
        print(f"  SYSTEM METRICS")
        print(f"{'='*55}")
        for k, v in health.items():
            if k != "config":
                print(f"  {k:<25}: {v}")
        print(f"\n  Config:")
        for k, v in health["config"].items():
            print(f"    {k:<23}: {v}")


# -------------------------------------------------------
# Main Demo
# -------------------------------------------------------
def main():
    print("="*60)
    print("  PRODUCTION RAG SYSTEM — COMPLETE DEMO")
    print("="*60)

    # Configure
    config = RAGSystemConfig(
        chunk_size=256,
        chunk_overlap=25,
        use_hybrid=True,
        use_reranking=False,  # Disabled (no model)
        enable_cache=True
    )

    # Initialize
    rag = ProductionRAGSystem(config=config)

    # Ingest documents
    documents = [
        Document(
            content="""
            LlamaIndex is a comprehensive data framework designed for
            building LLM-powered applications. Its five-stage pipeline
            includes Loading, Indexing, Storing, Querying, and Evaluation.
            The framework supports multiple vector databases including
            ChromaDB, Pinecone, Weaviate, and Qdrant. VectorStoreIndex
            is the most commonly used index type, storing dense vector
            embeddings for semantic similarity search. Advanced retrieval
            patterns include hybrid search combining dense and sparse
            retrieval, cross-encoder reranking for improved precision,
            and HyDE (Hypothetical Document Embeddings) for better recall.
            """,
            doc_id="doc_001",
            source="llamaindex_overview.pdf",
            metadata={"category": "framework", "product": "llamaindex"}
        ),
        Document(
            content="""
            RAG (Retrieval Augmented Generation) addresses the key
            limitation of LLMs: they cannot access real-time or
            private information. RAG systems retrieve relevant documents
            from a knowledge base and include them as context in the
            LLM prompt. This grounds the model's response in factual
            information, dramatically reducing hallucination.
            Key evaluation metrics include faithfulness (is the answer
            supported by retrieved context?), answer relevancy (does
            the answer address the question?), and context recall
            (does retrieved context contain the needed information?).
            RAGAS is the standard framework for automated RAG evaluation.
            """,
            doc_id="doc_002",
            source="rag_guide.md",
            metadata={"category": "technique", "topic": "RAG"}
        ),
        Document(
            content="""
            Vector databases are specialized databases optimized for
            storing and searching high-dimensional vector embeddings.
            They use Approximate Nearest Neighbor (ANN) algorithms
            such as HNSW (Hierarchical Navigable Small World),
            IVF (Inverted File Index), and PQ (Product Quantization)
            to enable fast similarity search at scale.
            Popular options include Pinecone (cloud, fully managed),
            Weaviate (open source, hybrid search), Qdrant (open source,
            high performance), ChromaDB (local development), and
            pgvector (PostgreSQL extension). For production RAG systems
            handling millions of documents, HNSW provides the best
            recall-latency trade-off with sub-millisecond query times.
            """,
            doc_id="doc_003",
            source="vector_databases.md",
            metadata={"category": "infrastructure", "topic": "vector_dbs"}
        )
    ]

    n_chunks = rag.ingest(documents)
    print(f"\nIngested {n_chunks} chunks")

    # Run queries
    test_queries = [
        "What is LlamaIndex and what are its main components?",
        "How does RAG reduce hallucinations in LLMs?",
        "What vector database should I use for production?",
        "What is LlamaIndex and what are its main components?",  # Duplicate → cache hit
    ]

    print(f"\n{'='*60}")
    print(f"  RUNNING TEST QUERIES")
    print(f"{'='*60}")

    for i, query in enumerate(test_queries, 1):
        print(f"\n[{i}/{len(test_queries)}]")
        response = rag.query(query)
        rag.synthesizer.print_response(response)

    # Evaluation
    print(f"\n{'='*60}")
    print(f"  RUNNING EVALUATION")
    print(f"{'='*60}")

    eval_cases = [
        {
            "query": "What is LlamaIndex?",
            "ground_truth": (
                "LlamaIndex is a data framework for LLM applications "
                "with five pipeline stages: Loading, Indexing, Storing, "
                "Querying, and Evaluation."
            )
        },
        {
            "query": "How does RAG work?",
            "ground_truth": (
                "RAG retrieves relevant documents from a knowledge base "
                "and includes them as context in the LLM prompt to "
                "ground the response in factual information."
            )
        }
    ]

    rag.evaluate(eval_cases)

    # Print metrics
    rag.print_metrics()

    # Health check
    print(f"\n{'='*60}")
    print(f"  SYSTEM HEALTH CHECK")
    print(f"{'='*60}")
    health = rag.health_check()
    for k, v in health.items():
        if isinstance(v, dict):
            continue
        print(f"  {k:<25}: {v}")

    # Advanced patterns demo
    print(f"\n{'='*60}")
    print(f"  ADVANCED PATTERN: Self-RAG")
    print(f"{'='*60}")

    self_rag = SelfRAG(llm=None, retrieval_pipeline=retrieval_pipeline)

    advanced_queries = [
        "What is 2 + 2?",                           # Should skip retrieval
        "How does HNSW enable fast vector search?",  # Should retrieve
    ]

    for query in advanced_queries:
        result = self_rag.answer(query)
        print(f"\nQuery: '{query}'")
        print(f"Retrieved: {result['retrieved']}")
        if result["retrieved"]:
            print(f"Chunks used: {result['n_relevant']}/{result['n_total']}")
        print(f"Faithfulness: {result.get('faithfulness', 'N/A')}")

    print(f"\n{'='*60}")
    print(f"  ADVANCED PATTERN: Corrective RAG")
    print(f"{'='*60}")

    crag = CorrectiveRAG(
        retrieval_pipeline=retrieval_pipeline,
        confidence_threshold=0.8,
        ambiguity_threshold=0.5
    )

    crag_queries = [
        "What is the latest version of Python released today?",  # Low confidence → web
        "What are the five stages of LlamaIndex pipeline?",      # High confidence → local
    ]

    for query in crag_queries:
        result = crag.answer(query)
        print(f"\nQuery: '{query}'")
        print(f"Action: {result['action']}")
        print(f"Confidence: {result['confidence']:.3f}")
        print(f"Chunks used: {result['n_chunks']}")


if __name__ == "__main__":
    main()
```

### RAG Failure Modes and Fixes

```py
"""
THE 7 MOST COMMON RAG FAILURE MODES IN PRODUCTION

Understanding failure modes is as important as understanding
the happy path. Senior engineers are evaluated on their ability
to diagnose and fix production issues.
"""

RAG_FAILURE_MODES = {

    "1. Retrieval Miss": {
        "symptom": "System says 'I don't have information' but the answer IS in the docs",
        "causes": [
            "Chunk size too large (dilutes relevance signal)",
            "Query and document in different vocabulary (embedding gap)",
            "Top-k too low (answer in position k+1)",
            "Only using dense retrieval (exact term in sparse index but not dense)"
        ],
        "fixes": [
            "Reduce chunk size (try 256 from 512)",
            "Add HyDE query expansion",
            "Increase top-k retrieval (20 → 50)",
            "Add BM25 sparse retrieval (hybrid search)",
            "Add query expansion with synonyms"
        ],
        "detection": "Measure context recall: is ground truth in retrieved chunks?"
    },

    "2. Wrong Chunk Retrieved": {
        "symptom": "Retrieval works (right docs) but returns wrong sections",
        "causes": [
            "Poor chunk boundaries (mid-sentence splits)",
            "No semantic chunking for topic-heavy documents",
            "Chunk overlap too small (context lost at boundaries)"
        ],
        "fixes": [
            "Use sentence-aware splitter",
            "Use semantic chunking for structured documents",
            "Increase overlap (50 → 100 tokens)",
            "Use hierarchical chunking (child retrieval, parent synthesis)"
        ],
        "detection": "Manual inspection of retrieved chunks for correct queries"
    },

    "3. Answer Hallucination": {
        "symptom": "Answer contains information NOT in retrieved context",
        "causes": [
            "LLM temperature too high",
            "Not enough context retrieved (gaps filled with parametric knowledge)",
            "Prompt doesn't enforce grounding",
            "LLM confuses parametric knowledge with retrieved context"
        ],
        "fixes": [
            "Lower temperature (0.7 → 0.1)",
            "Add explicit grounding instruction: 'ONLY use the provided context'",
            "Add faithfulness self-check step",
            "Retrieve more context (top-k 5 → 10)",
            "Use Self-RAG or CRAG for automatic hallucination detection"
        ],
        "detection": "Faithfulness metric: <0.80 signals hallucination risk"
    },

    "4. Answer Too Vague": {
        "symptom": "Answer is technically correct but doesn't address the specific question",
        "causes": [
            "Response mode set to summarize vs answer",
            "Retrieved chunks lack specificity",
            "Query is ambiguous — LLM hedges"
        ],
        "fixes": [
            "Add 'Be specific and direct' to system prompt",
            "Use SubQuestion engine for complex questions",
            "Improve query clarity (add query rewriting step)"
        ],
        "detection": "Answer relevancy metric: <0.75 signals vague answers"
    },

    "5. High Latency": {
        "symptom": "p95 latency > 3 seconds — users experiencing slow responses",
        "causes": [
            "Reranker processing too many candidates (50+)",
            "LLM model too large (GPT-4 vs GPT-4o-mini)",
            "Vector search not using ANN (brute-force O(n))",
            "No semantic caching for repeated queries",
            "Sequential embedding batches (not parallel)"
        ],
        "fixes": [
            "Reduce reranker candidates (50 → 15)",
            "Switch to faster model for simple queries",
            "Ensure HNSW or IVF index (not brute-force)",
            "Add semantic cache (90%+ hit rate for FAQs)",
            "Use async/parallel embedding batches"
        ],
        "detection": "Monitor p50, p95, p99 latency per endpoint"
    },

    "6. Inconsistent Answers": {
        "symptom": "Same question gets different answers on different runs",
        "causes": [
            "LLM temperature > 0 produces non-deterministic outputs",
            "Random sampling in retrieval (MMR diversity sampling)",
            "Chunk boundaries differ between runs (no deterministic chunking)"
        ],
        "fixes": [
            "Set temperature=0 for factual Q&A",
            "Use deterministic retrieval (no random sampling)",
            "Set random seeds in chunking and embedding"
        ],
        "detection": "Run same query 5 times, measure answer similarity"
    },

    "7. Context Window Overflow": {
        "symptom": "LLM truncates context, misses important information",
        "causes": [
            "Too many chunks retrieved × too large chunk size",
            "Long context models still have limits",
            "Metadata and prompt overhead not accounted for"
        ],
        "fixes": [
            "Reduce chunk size OR reduce top-k",
            "Add contextual compression (compress each chunk before stuffing)",
            "Use map-reduce response mode for many chunks",
            "Account for prompt overhead in token budget"
        ],
        "detection": "Monitor total_context_tokens per request"
    }
}

print("="*60)
print("  RAG FAILURE MODES REFERENCE")
print("="*60)
for mode, details in RAG_FAILURE_MODES.items():
    print(f"\n{mode}")
    print(f"  Symptom: {details['symptom']}")
    print(f"  Top fix: {details['fixes'][0]}")
    print(f"  Detect:  {details['detection']}")
```

### Interview Design Walkthrough

"""
COMPLETE INTERVIEW ANSWER: Design a RAG system for
"10 million pages of enterprise documentation"

INTERVIEWER PROMPT:
"We have 10 million pages of internal enterprise documentation
across PDFs, Confluence pages, Jira tickets, and Slack messages.
Design a RAG system that employees can query in natural language.
Requirements: < 3 second response time, 95% faithfulness, 100 QPS."

STEP-BY-STEP ANSWER:

STEP 1: CLARIFYING QUESTIONS (always ask these first)
  → What document types? (PDF, HTML, markdown, structured data?)
  → What query types? (factual, analytical, procedural?)
  → Languages? (English only or multilingual?)
  → Real-time updates or batch? (Confluence pages update hourly)
  → Compliance requirements? (PII in documents? GDPR?)
  → Budget? ($5K/month or $50K/month?)

STEP 2: BACK-OF-ENVELOPE ESTIMATION
  10M pages × ~2000 words/page = 20B words
  20B words × 0.75 tokens/word = 15B tokens total
  Average chunk size: 512 tokens
  Number of chunks: 15B / 512 ≈ 30M chunks
  Embedding dimension: 1536 (text-embedding-3-small)
  Storage: 30M × 1536 × 4 bytes = 184 GB raw embeddings
  With HNSW overhead: ~400 GB total vector storage

  QPS requirements:
  100 QPS × (5ms retrieval + 200ms LLM + 50ms overhead) = feasible
  Need: ~5 inference servers × 20 QPS each

STEP 3: DATA INGESTION ARCHITECTURE
  → LlamaParse for PDFs (handles complex layouts)
  → Confluence API connector (incremental sync every hour)
  → Jira API connector (real-time via webhooks)
  → Slack Enterprise API (daily batch, respect channel permissions)
  → Chunking: Hierarchical (256 child, 1024 parent)
  → Metadata: doc_type, department, author, created_at, permissions
  → Deduplication: SHA256 hash before embedding

STEP 4: VECTOR DATABASE SELECTION
  At 30M chunks with 100 QPS requirement:
  → Weaviate: Best choice (hybrid search native, 10M+ vectors, 
               open source, self-hosted for data residency)
  → Alternative: Pinecone (managed, less ops overhead)
  → Index: HNSW (ef_construction=128, m=16)
  → Namespaces: Separate by department for access control

STEP 5: RETRIEVAL DESIGN
  → Query processing: detect type (factual/analytical/procedural)
  → Hybrid search: dense (70%) + BM25 sparse (30%)
  → Initial retrieval: top-20 candidates
  → Metadata filtering: respect document permissions per user
  → Reranking: cross-encoder (ms-marco-MiniLM) top-20 → top-5
  → Special handling: analytical queries → SubQuestion engine

STEP 6: GENERATION
  → Model: GPT-4o-mini for simple queries, GPT-4o for complex
  → Routing: classify query complexity, route to appropriate model
  → Context: up to 3000 tokens from top-5 reranked chunks
  → Response mode: compact (single LLM call, most efficient)
  → Citations: always include source, page, section

STEP 7: PRODUCTION FEATURES
  → Semantic cache: Redis-based, 92% similarity threshold
     Expected hit rate: 30-40% (FAQ-heavy enterprise)
  → Rate limiting: 10 QPS per user, burst to 30
  → Monitoring: faithfulness alerts if < 0.80
  → A/B testing: 10% traffic to new models/parameters
  → Fallback: if retrieval confidence < 0.4, route to human

STEP 8: LATENCY BUDGET
  Query preprocessing:    5ms
  Hybrid retrieval:       15ms  (HNSW + BM25 parallel)
  Reranking (top-20):     50ms  (cross-encoder)
  LLM generation:         500ms (GPT-4o-mini streaming)
  Response formatting:    10ms
  Total (no cache):       ~580ms ✓ (well under 3s target)
  Total (cache hit):      ~20ms  ✓

STEP 9: COST ESTIMATION (100 QPS × 86400 sec/day)
  Embeddings (ingestion, once): 15B tokens × $0.02/1M = $300 one-time
  LLM inference (daily):
    8.64M queries/day × 3000 tokens context × $0.15/1M = $3,888/day
  Optimization: cache (40% hit rate) → $2,333/day
  Vector DB (Weaviate managed): ~$2,000/month
  Total: ~$70K/month → within typical enterprise AI budget

TRADE-OFFS TO EXPLICITLY DISCUSS:
  Faithfulness vs Speed: Adding reranking improves faithfulness
    (+10%) but adds 50ms latency. Worth it for 95% target.
  Cost vs Quality: GPT-4o-mini at 20% of GPT-4o cost, 90% quality.
    Route to GPT-4o only for complex analytical queries.
  Fresh vs Stale: Real-time sync for Jira/Slack but batch for PDFs.
    Mark stale documents with timestamp in metadata.
  Local vs Cloud DB: Weaviate self-hosted for data residency
    (no PII to external services) vs Pinecone (less ops overhead).
"""

print("="*60)
print("  RAG SYSTEM DESIGN: ENTERPRISE KNOWLEDGE BASE")
print("="*60)
print("\nBack-of-envelope estimates:")
print("  Pages:        10,000,000")
print("  Total tokens: 15,000,000,000")
print("  Chunks (512): 29,296,875 (~30M)")
print("  Vector storage: ~400 GB")
print("  QPS target:   100")
print("\nComponent selections:")
print("  Parser:       LlamaParse (complex PDF layouts)")
print("  Chunking:     Hierarchical (256 child, 1024 parent)")
print("  Embeddings:   text-embedding-3-small (1536d)")
print("  Vector DB:    Weaviate (hybrid search, 30M+ scale)")
print("  Index:        HNSW (ef=128, m=16)")
print("  Retrieval:    Hybrid (dense 70% + BM25 30%)")
print("  Reranking:    cross-encoder/ms-marco-MiniLM")
print("  LLM:          GPT-4o-mini (routed to GPT-4o for complex)")
print("  Cache:        Redis semantic cache (similarity=0.92)")
print("\nLatency budget:")
print("  Retrieval:    15ms | Reranking: 50ms | LLM: 500ms")
print("  Total:        ~580ms (target: < 3000ms) ✓")

### Common Mistakes

Using chunk size that is too large. Chunks of 1024+ tokens dilute the embedding signal with too much irrelevant content. The embedding represents an average of all content, so one relevant sentence in a large chunk is almost invisible. Start with 256-512 tokens and measure recall.

Not using metadata filtering. Retrieving across all documents when the user's question is clearly about a specific product, department, or time period wastes retrieval budget and introduces irrelevant noise. Always attach rich metadata during ingestion and filter at query time.

Evaluating only on training questions. If you tune your system on the same questions you evaluate on, you are measuring memorization. Build a separate held-out evaluation set with questions your system has never seen.

Ignoring the chunking boundary problem. Fixed-size chunking often splits sentences and paragraphs at arbitrary points, losing context. Always use sentence-aware splitting and ensure meaningful overlap between consecutive chunks.

Using only dense retrieval. Dense retrieval misses exact keyword matches. A user searching for "error code NX-404" will not find it through semantic search if the embedding space does not know this code. BM25 hybrid search catches these exact matches and consistently improves recall by 10-20%.

Not implementing semantic caching. For enterprise Q&A systems, 30-50% of queries are semantically similar to previous queries. Semantic caching dramatically reduces both latency and LLM API costs with no quality trade-off.

### Interview Questions

### Beginner Level

What is RAG and what problem does it solve?

RAG (Retrieval Augmented Generation) solves the fundamental limitation that LLMs have fixed knowledge cutoffs and cannot access private or real-time information. The system retrieves relevant documents from a knowledge base based on the user's query, then provides those documents as context to the LLM when generating a response. This grounds the LLM's answer in factual, current, or private information that was not in its training data, dramatically reducing hallucination and enabling the LLM to answer questions about proprietary enterprise knowledge.

What is the difference between dense retrieval and sparse retrieval?

Dense retrieval embeds the query and all documents into continuous vector spaces and finds the nearest neighbors using cosine similarity. It captures semantic meaning — "automobile" and "car" will be close in embedding space. Sparse retrieval like BM25 uses exact term matching with frequency weighting — it only retrieves documents that contain the exact query terms. Dense retrieval handles paraphrasing and semantic variation; sparse handles exact terminology, technical codes, and product names. Production systems almost always use hybrid retrieval combining both, using Reciprocal Rank Fusion to merge the two result lists.

What are faithfulness and relevancy in RAG evaluation?

Faithfulness measures whether the generated answer is supported by the retrieved context — a faithfulness score of 1.0 means every claim in the answer is verifiable from the retrieved chunks, while a low score indicates the LLM hallucinated information not present in the context. Relevancy measures whether the answer actually addresses the question — a high relevancy score means the answer is on-topic and responsive to what was asked. Both metrics together characterize a good RAG response: faithful (grounded) and relevant (responsive).

### Intermediate Level

Explain HyDE and when you would use it.

HyDE (Hypothetical Document Embeddings) addresses the vocabulary mismatch between questions and answers in embedding space — "What is RAG?" and "RAG combines retrieval with generation..." have different embedding distributions because questions and declarative statements occupy different regions of embedding space. HyDE generates a hypothetical answer to the question using an LLM, then embeds the hypothetical answer instead of the question for retrieval. Since the hypothetical answer is in the same distribution as real answer documents, retrieval recall improves by 5-15%. Use HyDE when direct query embedding gives poor retrieval results on specific question types, particularly abstract or conceptual questions, at the cost of one additional fast LLM call per query.

What is the parent-child chunking pattern and why is it the best chunking strategy for most production systems?

Parent-child chunking creates two levels of granularity. Child chunks are small (128-256 tokens) and are used for retrieval — their compact size makes them highly specific and their embeddings are strongly focused on a narrow topic, maximizing retrieval precision. Parent chunks are large (512-1024 tokens) and contain the child plus surrounding context. When a child chunk is retrieved, the system returns the parent chunk as context to the LLM. This solves the fundamental precision-context trade-off: precise retrieval with small chunks, comprehensive context with large chunks. Naive fixed-size chunking forces you to choose one — small chunks have good precision but miss context, large chunks have good context but poor precision.

How would you design the evaluation dataset for a RAG system where you have no labeled ground truth?

Without labeled data, you can generate synthetic evaluation sets using an LLM. First, select a diverse sample of documents from your knowledge base spanning different topics, complexity levels, and document types. For each document, prompt an LLM to generate 3-5 questions whose answers are explicitly contained in that document, along with the ground truth answer extracted from the document. This gives you question-answer-context triples. Then evaluate faithfulness (is the RAG system's answer grounded in context?) and context recall (does the retrieved context contain the ground truth answer?) on this synthetic set. The evaluation set quality improves when you additionally include adversarial questions the system should answer "I don't know" to, testing that it does not hallucinate.

### Advanced Level

How would you architect a RAG system that handles 10 million documents with sub-100ms retrieval latency and 99.9% uptime?

At 10 million documents with 512-token chunks, you have approximately 30 million vector embeddings. For sub-100ms retrieval at 99.9% uptime: use a distributed vector database cluster (Weaviate or Qdrant) with HNSW indices sharded across multiple nodes — each shard handles a subset of vectors, and queries are dispatched in parallel and merged. HNSW with ef_search=64 achieves 5-10ms retrieval on 10M vectors per shard. For 99.9% uptime, run at least 2 replicas per shard with a load balancer — each replica serves reads, enabling zero-downtime deployments. Use read replicas for query traffic and a dedicated write path for index updates. Add a CDN-edge semantic cache that intercepts repeated queries before they reach the vector DB. The full latency budget becomes: cache check 2ms, vector retrieval 15ms (parallel across shards), BM25 10ms, RRF fusion 2ms, reranking 50ms, total 79ms — under the 100ms target. For the LLM generation stage, use streaming to begin returning tokens before the full response is complete, reducing perceived latency from 500ms to under 100ms for the first token.

Explain the trade-offs between Self-RAG, CRAG, and standard RAG for a medical information system.

Standard RAG always retrieves and always generates from the retrieved context — simple and fast but blind to retrieval quality. If retrieval fails (low confidence, outdated information), it still generates an answer that may be wrong or hallucinated, which in a medical system could harm patients. Self-RAG trains the model to judge whether retrieval is needed, grade each retrieved chunk for relevance, and critique its own answer for faithfulness — reducing hallucination significantly but requiring a specialized fine-tuned model and adding inference overhead per generation step. CRAG explicitly checks retrieval confidence and takes corrective action — using web search as a fallback when local knowledge is insufficient — making it more robust to knowledge gaps without requiring a specially fine-tuned model, but requiring web search infrastructure and handling the latency of a second retrieval pass. For a medical system where hallucination is life-critical, I would deploy CRAG with a high confidence threshold (0.9 rather than 0.7) so the system frequently falls back to authoritative web sources, combined with a mandatory faithfulness check before returning any answer, and human-in-the-loop escalation for any query where confidence falls below 0.6.

### Practical Exercises

Exercise 1: Build a complete RAG pipeline from scratch (no LangChain or LlamaIndex) for a set of 50 Wikipedia articles. Implement fixed-size chunking, cosine similarity retrieval, and basic response synthesis. Measure faithfulness on 20 manually written test questions.

Exercise 2: Implement and compare three chunking strategies on the same document set: fixed-size (512 tokens), sentence-aware, and hierarchical (128/512). For each, retrieve top-5 for 10 test queries and measure context recall against ground truth answers.

Exercise 3: Implement Reciprocal Rank Fusion from scratch. Create a dense retriever (random embeddings for simulation) and a BM25 sparse retriever. Show that hybrid RRF retrieval improves recall@5 compared to either method alone on a test set.

Exercise 4: Build the faithfulness evaluator from this chapter and run it on 20 Q&A pairs. Generate intentionally hallucinated answers (add false facts) and verify the evaluator correctly scores them below 0.5. Tune the scoring threshold.

Exercise 5: Implement the semantic cache from this chapter. Populate it with 50 Q&A pairs. Run 100 queries where 40% are semantically similar to cached queries. Measure hit rate, average response time with cache vs without cache, and verify cached answers are semantically equivalent to the original.

### Chapter Summary

- RAG system design requires systematic thinking across seven stages: requirements, ingestion, indexing, retrieval, generation, evaluation, and production architecture

- Document ingestion quality determines a ceiling for the entire system — poor parsing and chunking cannot be fixed downstream

- Hierarchical chunking (small child for retrieval, large parent for synthesis) resolves the fundamental precision-context trade-off and is the best strategy for most production systems

- Hybrid retrieval combining dense vectors (semantic) with BM25 sparse (keyword) using Reciprocal Rank Fusion consistently outperforms either method alone — use it in every production system

- Cross-encoder reranking dramatically improves precision by scoring query-document pairs jointly — retrieve 20 candidates, rerank to top 5

- HyDE improves recall by embedding a hypothetical answer rather than the question, bridging the vocabulary gap between questions and answer documents

- Self-RAG and CRAG handle variable retrieval quality — Self-RAG trains the model to critique its own retrieval and generation, CRAG triggers web search when local knowledge confidence is low

- RAGAS metrics — faithfulness, answer relevancy, context recall, context precision — provide the evaluation framework for systematic RAG quality measurement

- Semantic caching delivers 30-50% latency reduction and significant cost savings for FAQ-heavy enterprise deployments

- The most common failure modes are retrieval miss, wrong chunk retrieved, hallucination, vague answers, high latency, inconsistent answers, and context overflow — each has specific detection and fix strategies

### Cheat Sheet

# CHUNKING
FixedSizeChunker(chunk_size=512, chunk_overlap=50)     # Default
SemanticChunker(threshold=0.5)                          # Better quality
HierarchicalChunker(parent=1024, child=256)             # BEST for production

# RETRIEVAL
HybridRetriever(dense_weight=0.7, sparse_weight=0.3)   # Always use hybrid
QueryFusionRetriever(mode="reciprocal_rerank")          # LlamaIndex
CrossEncoderReranker(top_n=5)                           # After retrieval

# ADVANCED PATTERNS
HyDERetriever()        # Embed hypothetical answer, not query
SelfRAG()              # LLM decides retrieval + grades chunks
CorrectiveRAG()        # Web fallback when confidence < threshold

# EVALUATION (RAGAS)
faithfulness    = supported_statements / total_statements
answer_relevancy= cosine_sim(gen_questions_from_answer, original_query)
context_recall  = gt_sentences_in_context / total_gt_sentences
context_precision = relevant_chunks / total_chunks_retrieved

# CACHING
SemanticCache(similarity_threshold=0.92, ttl_seconds=3600)

# FAILURE MODES → FIXES
retrieval_miss    → hybrid search + HyDE + increase top_k
hallucination     → lower temperature + grounding prompt + faithfulness check
high_latency      → semantic cache + reduce rerank candidates + faster model
wrong_chunk       → hierarchical chunking + sentence-aware splitting
context_overflow  → reduce top_k OR chunk_size + use map-reduce mode

### Revision Notes

- RAG = retrieval + generation; solves LLM knowledge gaps and hallucination

- Hierarchical chunking = best for production; child retrieval, parent synthesis

- Hybrid retrieval (dense + BM25 + RRF) = always better than either alone

- HyDE = embed hypothetical answer instead of query; +5-15% recall

- Self-RAG = model grades retrieval and critiques own answer

- CRAG = web search fallback when retrieval confidence is low

- RAGAS metrics: faithfulness (hallucination), relevancy (on-topic), context recall (complete)

- Semantic cache = 30-50% queries can be served from cache

- Top failure modes: retrieval miss → hybrid; hallucination → grounding; latency → cache

- Interview framework: requirements → estimation → ingestion → index → retrieval → generation → production

### Further Reading

- Self-RAG Paper: https://arxiv.org/abs/2310.11511

- CRAG Paper: https://arxiv.org/abs/2401.15884

- HyDE Paper: https://arxiv.org/abs/2212.10496

- RAGAS Framework: https://docs.ragas.io

- Weaviate RAG Guide: https://weaviate.io/blog/rag-evaluation

- LlamaIndex Advanced RAG: https://docs.llamaindex.ai/en/stable/optimizing/advanced_retrieval/

- Pinecone RAG Guide: https://www.pinecone.io/learn/retrieval-augmented-generation/

### Assignment

Design and implement a Complete Production RAG System for a technical documentation use case:

- Ingest at least 20 technical documents (use Python documentation, ArXiv papers, or any technical PDFs)

- Implement three chunking strategies and benchmark which gives the best context recall on 15 test questions

- Build hybrid retrieval (dense + BM25 + RRF) and show it improves over dense-only retrieval

- Implement HyDE and measure the recall improvement on ambiguous or conceptual questions

- Add semantic caching and demonstrate the latency improvement on repeated queries

- Build the complete RAGAS evaluation suite — faithfulness, relevancy, context recall — and evaluate your system on 25 test Q&A pairs

- Identify the weakest metric and implement one targeted fix — then re-evaluate and quantify the improvement

- Write a production runbook documenting: system architecture diagram, component decisions with trade-off justification, deployment steps, monitoring alerts, and known limitations

CHECKPOINT: Current Position: Part 13 → Chapter 100 Complete Next: Part 13 → Chapter 101: Other ML System Design Cases

Type "Continue" to proceed to Chapter 101.

