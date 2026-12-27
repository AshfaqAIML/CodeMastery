---
lesson_id: AIML-ENGINEER-CH07-L05
title: "LlamaIndex"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 49
order: 5
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-77-llamaindex"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# LlamaIndex

### Learning Objectives

By the end of this chapter you will be able to:

- Understand LlamaIndex's architecture and how it differs from LangChain

- Build production-quality RAG pipelines using LlamaIndex's core abstractions

- Master all major index types and understand when to use each

- Implement advanced retrieval strategies including hybrid search and reranking

- Build agentic RAG systems using LlamaIndex's query engines and chat engines

- Use LlamaParse for production document parsing

- Evaluate and optimize RAG pipelines end-to-end

- Answer LlamaIndex interview questions at all levels confidently

### Introduction

LlamaIndex — formerly GPT Index — is the most purpose-built framework for data-augmented LLM applications in 2026. While LangChain is a general-purpose LLM orchestration framework that does many things, LlamaIndex is specifically engineered around one problem: connecting LLMs to your data.

The distinction matters enormously in practice. LangChain gives you primitives and leaves architecture decisions to you. LlamaIndex gives you a complete, opinionated data framework with production-tested abstractions for ingestion, indexing, retrieval, synthesis, and evaluation — all designed specifically for RAG and agentic data applications.

If you are building a document Q&A system, a research assistant, an enterprise knowledge base, or any application where an LLM needs to reason over a large corpus of private data, LlamaIndex is the tool of choice. Every major AI company — from startups to Fortune 500 enterprises — uses LlamaIndex in production.

This chapter covers LlamaIndex from its foundational abstractions through advanced agentic patterns, with production-quality code throughout.

### LlamaIndex vs LangChain — When to Use Which

```py
"""
LANGCHAIN is a general LLM orchestration framework:
  → General purpose — chains, agents, tools, memory
  → Broad ecosystem — 100+ integrations
  → More flexible — you design the architecture
  → Best for: complex multi-tool agents, chat applications,
              custom workflows that go beyond RAG

LLAMAINDEX is a data framework for LLM applications:
  → Purpose-built for data ingestion and RAG
  → Richer indexing abstractions (vector, keyword, knowledge graph)
  → Better document parsing and chunking strategies
  → Production-grade retrieval with hybrid search, reranking
  → Superior evaluation framework (RAGAS integration)
  → Best for: document Q&A, enterprise knowledge bases,
              research assistants, any data-heavy RAG application

THEY ARE COMPLEMENTARY:
  LlamaIndex handles data → LangChain handles orchestration
  In 2026, most production systems use both:
    LlamaIndex for: document loading, indexing, retrieval
    LangChain for:  agent orchestration, tool use, memory

KEY ARCHITECTURAL DIFFERENCE:
  LangChain: text → text (chains of transformations)
  LlamaIndex: data → structured index → query → synthesis
"""

# Quick comparison
COMPARISON = {
    "Document Loading":   {"LlamaIndex": "★★★★★", "LangChain": "★★★"},
    "Indexing Options":   {"LlamaIndex": "★★★★★", "LangChain": "★★★"},
    "Advanced Retrieval": {"LlamaIndex": "★★★★★", "LangChain": "★★★"},
    "RAG Evaluation":     {"LlamaIndex": "★★★★★", "LangChain": "★★"},
    "Agent Patterns":     {"LlamaIndex": "★★★★",  "LangChain": "★★★★★"},
    "Tool Use":           {"LlamaIndex": "★★★",   "LangChain": "★★★★★"},
    "Memory Systems":     {"LlamaIndex": "★★★",   "LangChain": "★★★★★"},
    "Streaming":          {"LlamaIndex": "★★★★",  "LangChain": "★★★★"},
    "Ecosystem Size":     {"LlamaIndex": "★★★★",  "LangChain": "★★★★★"},
}

print("="*60)
print("  LLAMAINDEX vs LANGCHAIN COMPARISON")
print("="*60)
print(f"\n{'Capability':<22} {'LlamaIndex':>12} {'LangChain':>12}")
print("-"*48)
for cap, scores in COMPARISON.items():
    print(f"{cap:<22} {scores['LlamaIndex']:>12} "
          f"{scores['LangChain']:>12}")
```

### Core Architecture

### The Five Stages of a LlamaIndex Pipeline

"""
LLAMAINDEX PIPELINE STAGES:

Stage 1: LOADING
  → Data Connectors (SimpleDirectoryReader, PDFReader, WebReader...)
  → Converts raw data sources into Document objects
  → Handles PDF, DOCX, HTML, CSV, databases, APIs, web pages

Stage 2: INDEXING
  → Transforms Documents into searchable index structures
  → VectorStoreIndex: dense semantic search
  → SummaryIndex: iterative summarization
  → KeywordTableIndex: sparse keyword search
  → KnowledgeGraphIndex: entity relationship graph

Stage 3: STORING
  → Persists index to disk or vector database
  → ChromaDB, Pinecone, Weaviate, Qdrant, pgvector
  → Avoids re-embedding on every restart

Stage 4: QUERYING
  → Retrieval: find relevant chunks (top-k, hybrid, reranking)
  → Response Synthesis: combine chunks with LLM to produce answer
  → Query Engines, Chat Engines, Sub-Question Engines

Stage 5: EVALUATION
  → Faithfulness: is the answer grounded in retrieved context?
  → Relevancy: is the answer relevant to the query?
  → RAGAS integration for automated evaluation

Each stage has clear abstractions with sensible defaults
that you can customize at any level.
"""

# Installation
"""
pip install llama-index
pip install llama-index-llms-openai
pip install llama-index-embeddings-openai
pip install llama-index-vector-stores-chroma
pip install llama-parse
pip install chromadb
"""

### Global Settings — The Configuration Hub

```py
from llama_index.core import Settings
from llama_index.llms.openai import OpenAI
from llama_index.embeddings.openai import OpenAIEmbedding

# LlamaIndex 0.10+ uses a global Settings object
# Configure once, used everywhere in your application

def configure_llamaindex(
    llm_model="gpt-4o-mini",
    embed_model="text-embedding-3-small",
    chunk_size=512,
    chunk_overlap=50
):
    """
    Configure LlamaIndex global settings.
    Call this once at application startup.
    """

    # LLM for response synthesis
    Settings.llm = OpenAI(
        model=llm_model,
        temperature=0.1,
        max_tokens=1024,
        timeout=60
    )

    # Embedding model for vectorization
    Settings.embed_model = OpenAIEmbedding(
        model=embed_model,
        embed_batch_size=100   # Process 100 chunks at once
    )

    # Chunking settings
    Settings.chunk_size    = chunk_size    # Tokens per chunk
    Settings.chunk_overlap = chunk_overlap # Overlap between chunks

    print(f"LlamaIndex configured:")
    print(f"  LLM:           {llm_model}")
    print(f"  Embeddings:    {embed_model}")
    print(f"  Chunk size:    {chunk_size} tokens")
    print(f"  Chunk overlap: {chunk_overlap} tokens")


# For development/testing without API costs — use local models
def configure_llamaindex_local():
    """
    Configure LlamaIndex with local models.
    Uses Ollama for LLM and local sentence transformers for embeddings.
    Free and runs offline.
    """
    from llama_index.llms.ollama import Ollama
    from llama_index.embeddings.huggingface import HuggingFaceEmbedding

    Settings.llm = Ollama(
        model="llama3.2",
        request_timeout=120.0
    )

    Settings.embed_model = HuggingFaceEmbedding(
        model_name="BAAI/bge-small-en-v1.5"
    )

    Settings.chunk_size    = 512
    Settings.chunk_overlap = 50

    print("LlamaIndex configured with local models (Ollama + BGE)")
```

### Stage 1: Data Loading

### Document Loaders

```py
from llama_index.core import SimpleDirectoryReader, Document
from llama_index.core.node_parser import (
    SentenceSplitter,
    SemanticSplitterNodeParser,
    TokenTextSplitter
)
import os

# -------------------------------------------------------
# SimpleDirectoryReader — Load entire directories
# -------------------------------------------------------
def load_documents_from_directory(data_dir="./data"):
    """
    Load all documents from a directory.
    Automatically handles: PDF, DOCX, TXT, MD, HTML, CSV, PPTX
    """

    # Basic loading
    reader = SimpleDirectoryReader(
        input_dir=data_dir,
        recursive=True,              # Subdirectories
        required_exts=[".pdf", ".txt", ".md", ".docx"],
        exclude_hidden=True,
        filename_as_id=True          # Use filename as document ID
    )

    documents = reader.load_data()

    print(f"Loaded {len(documents)} documents")
    for doc in documents[:3]:
        print(f"  ID: {doc.doc_id[:40]}...")
        print(f"  Length: {len(doc.text)} chars")
        print(f"  Metadata: {doc.metadata}")

    return documents


# -------------------------------------------------------
# Creating Documents manually — full control
# -------------------------------------------------------
def create_documents_manually():
    """
    Create Document objects programmatically.
    Use when loading from databases, APIs, or custom sources.
    """

    # Document is the fundamental unit in LlamaIndex
    docs = [
        Document(
            text="""
            LlamaIndex is a data framework for LLM applications.
            It provides tools for ingesting, structuring, and accessing
            private or domain-specific data to augment LLMs.
            The framework supports multiple index types including
            vector stores, keyword tables, and knowledge graphs.
            """,
            metadata={
                "source":    "llamaindex_docs",
                "category":  "framework",
                "date":      "2026-01-15",
                "author":    "LlamaIndex Team",
                "doc_type":  "documentation"
            },
            id_="llamaindex_overview_001"
        ),
        Document(
            text="""
            RAG (Retrieval Augmented Generation) combines information
            retrieval with language model generation. The system first
            retrieves relevant documents from a knowledge base, then
            provides them as context to an LLM to generate an answer.
            This grounds the LLM's response in factual, up-to-date data.
            """,
            metadata={
                "source":   "rag_guide",
                "category": "technique",
                "date":     "2026-01-20",
                "topic":    "RAG"
            },
            id_="rag_overview_001"
        ),
        Document(
            text="""
            Vector databases store high-dimensional embeddings and
            enable efficient similarity search. Common options include
            ChromaDB (local), Pinecone (cloud), Weaviate (open source),
            and Qdrant (open source). They are the backbone of
            production RAG systems, enabling fast nearest-neighbor
            search over millions of documents.
            """,
            metadata={
                "source":   "vectordb_guide",
                "category": "infrastructure",
                "date":     "2026-02-01",
                "topic":    "vector_databases"
            },
            id_="vectordb_overview_001"
        ),
    ]

    print(f"Created {len(docs)} documents manually")
    for doc in docs:
        print(f"  {doc.id_}: {len(doc.text)} chars | "
              f"metadata: {list(doc.metadata.keys())}")

    return docs


# -------------------------------------------------------
# Node Parsing — How Documents Become Chunks
# -------------------------------------------------------
def demonstrate_node_parsing(documents):
    """
    Nodes are chunks of Documents.
    The node parser determines HOW documents are split.
    Choosing the right splitting strategy is critical for RAG quality.
    """
    from llama_index.core.schema import TextNode

    print("\n" + "="*55)
    print("  NODE PARSING STRATEGIES")
    print("="*55)

    # Strategy 1: Fixed-size token chunks (most common)
    token_splitter = TokenTextSplitter(
        chunk_size=256,
        chunk_overlap=30,
        separator=" "
    )

    # Strategy 2: Sentence-aware splitting (respects sentence boundaries)
    sentence_splitter = SentenceSplitter(
        chunk_size=256,
        chunk_overlap=30,
        paragraph_separator="\n\n"
    )

    # Strategy 3: Semantic splitting (groups semantically related content)
    # Uses embedding similarity to find natural split points
    # More expensive but higher quality chunks
    # semantic_splitter = SemanticSplitterNodeParser(
    #     buffer_size=1,
    #     breakpoint_percentile_threshold=95,
    #     embed_model=Settings.embed_model
    # )

    # Compare strategies
    for name, splitter in [
        ("Token Splitter (fixed size)", token_splitter),
        ("Sentence Splitter (sentence-aware)", sentence_splitter)
    ]:
        nodes = splitter.get_nodes_from_documents(documents)
        avg_len = sum(len(n.text) for n in nodes) / len(nodes)

        print(f"\n{name}:")
        print(f"  Documents → Nodes: {len(documents)} → {len(nodes)}")
        print(f"  Avg chunk length:  {avg_len:.0f} chars")
        print(f"  First chunk preview:")
        print(f"    '{nodes[0].text[:100]}...'")
        print(f"  Node metadata: {list(nodes[0].metadata.keys())}")

    return sentence_splitter.get_nodes_from_documents(documents)
```

### Stage 2: Indexing

### VectorStoreIndex — The Core Index

```py
from llama_index.core import VectorStoreIndex, StorageContext
from llama_index.vector_stores.chroma import ChromaVectorStore
import chromadb
import os

def build_vector_index_chromadb(documents, persist_dir="./chroma_db"):
    """
    Build a VectorStoreIndex backed by ChromaDB.
    Production setup: persistent, fast, scalable.

    VectorStoreIndex:
    - Embeds each node using the configured embedding model
    - Stores embeddings in the vector store
    - At query time: embeds query, finds similar nodes via ANN
    """

    # Initialize ChromaDB (persistent)
    chroma_client  = chromadb.PersistentClient(path=persist_dir)
    chroma_collection = chroma_client.get_or_create_collection(
        name="knowledge_base",
        metadata={"hnsw:space": "cosine"}   # Cosine similarity
    )

    # Create LlamaIndex vector store wrapper
    vector_store = ChromaVectorStore(
        chroma_collection=chroma_collection
    )

    # Storage context connects index to the vector store
    storage_context = StorageContext.from_defaults(
        vector_store=vector_store
    )

    print("Building VectorStoreIndex with ChromaDB...")
    print(f"  Documents: {len(documents)}")

    # This call:
    # 1. Splits documents into nodes
    # 2. Embeds each node
    # 3. Stores embeddings in ChromaDB
    index = VectorStoreIndex.from_documents(
        documents,
        storage_context=storage_context,
        show_progress=True
    )

    print(f"  Index built. Persisted to {persist_dir}")
    print(f"  Collection size: "
          f"{chroma_collection.count()} vectors")

    return index


def load_existing_index(persist_dir="./chroma_db"):
    """
    Load an existing index without re-embedding.
    Critical for production — avoid re-computing embeddings on startup.
    """
    chroma_client     = chromadb.PersistentClient(path=persist_dir)
    chroma_collection = chroma_client.get_collection("knowledge_base")
    vector_store      = ChromaVectorStore(
        chroma_collection=chroma_collection
    )
    storage_context   = StorageContext.from_defaults(
        vector_store=vector_store
    )

    index = VectorStoreIndex.from_vector_store(
        vector_store,
        storage_context=storage_context
    )

    print(f"Loaded existing index from {persist_dir}")
    print(f"  Collection size: {chroma_collection.count()} vectors")

    return index


def build_in_memory_index(documents):
    """
    Simple in-memory index for development and testing.
    No persistence — rebuilds on each run.
    Good for: quick prototyping, small document sets.
    """
    print("Building in-memory VectorStoreIndex...")
    index = VectorStoreIndex.from_documents(
        documents,
        show_progress=True
    )
    print(f"  Built from {len(documents)} documents")
    return index
```

### SummaryIndex — For Summarization Tasks

```py
from llama_index.core import SummaryIndex

def build_summary_index(documents):
    """
    SummaryIndex is designed for summarization over a corpus.

    Unlike VectorStoreIndex (retrieves top-k relevant chunks),
    SummaryIndex iterates over ALL nodes to build a comprehensive answer.

    Use when:
    - You need to summarize an ENTIRE document or corpus
    - Questions require synthesizing information across many chunks
    - Completeness matters more than efficiency

    Avoid when:
    - Corpus is very large (processes all chunks = expensive)
    - Question is specific (vector search is more precise)
    """
    print("Building SummaryIndex...")
    index = SummaryIndex.from_documents(documents)
    print(f"  Built from {len(documents)} documents")
    return index


def compare_index_types(documents, query):
    """
    Demonstrate when each index type produces better results.
    """
    from llama_index.core import VectorStoreIndex, SummaryIndex

    print("="*55)
    print("  INDEX TYPE COMPARISON")
    print("="*55)
    print(f"\nQuery: '{query}'")

    # VectorStoreIndex: retrieves most relevant chunks
    vector_index  = VectorStoreIndex.from_documents(documents)
    vector_engine = vector_index.as_query_engine(similarity_top_k=3)

    # SummaryIndex: processes all chunks
    summary_index  = SummaryIndex.from_documents(documents)
    summary_engine = summary_index.as_query_engine()

    print("\n[VectorStoreIndex Response]:")
    # vector_response = vector_engine.query(query)
    # print(f"  {vector_response.response}")

    print("\n[SummaryIndex Response]:")
    # summary_response = summary_engine.query(query)
    # print(f"  {summary_response.response}")

    print("\nKey difference:")
    print("  VectorIndex: returns answer from top-3 relevant chunks")
    print("  SummaryIndex: synthesizes answer from ALL chunks")
    print("  Use VectorIndex for: specific factual questions")
    print("  Use SummaryIndex for: 'Summarize the document' queries")


# KeywordTableIndex — classical keyword-based retrieval
def build_keyword_index(documents):
    """
    KeywordTableIndex extracts keywords from each node
    and creates an inverted index for keyword-based retrieval.

    Use when:
    - Semantic search misses exact terminology matches
    - Domain has very specific technical vocabulary
    - As part of hybrid search alongside VectorStoreIndex

    In practice, usually combined with vector search (hybrid).
    """
    from llama_index.core import KeywordTableIndex

    print("Building KeywordTableIndex...")
    index = KeywordTableIndex.from_documents(
        documents,
        max_keywords_per_chunk=20
    )
    print("  Built keyword table index")
    return index
```

### Stage 4: Querying

### Query Engines — The Primary Interface

```py
from llama_index.core import VectorStoreIndex
from llama_index.core.query_engine import RetrieverQueryEngine
from llama_index.core.retrievers import VectorIndexRetriever
from llama_index.core.response_synthesizers import (
    ResponseMode,
    get_response_synthesizer
)
from llama_index.core.postprocessor import (
    SimilarityPostprocessor,
    MetadataReplacementPostProcessor
)

def build_advanced_query_engine(index):
    """
    Build a production query engine with full control
    over retrieval and synthesis settings.

    Architecture:
    Query → Retriever → Postprocessor → Response Synthesizer → Answer
    """

    # Step 1: Retriever — finds relevant chunks
    retriever = VectorIndexRetriever(
        index=index,
        similarity_top_k=6,          # Retrieve top 6 chunks
        # vector_store_query_mode="mmr"  # MMR for diversity
    )

    # Step 2: Postprocessors — filter/rerank retrieved chunks
    # Filter chunks below similarity threshold
    similarity_filter = SimilarityPostprocessor(
        similarity_cutoff=0.7        # Only keep chunks with sim > 0.7
    )

    # Step 3: Response Synthesizer — LLM combines chunks into answer
    # RESPONSE MODES:
    # "refine"         — iteratively refines answer with each chunk
    # "compact"        — compacts chunks, fewer LLM calls
    # "tree_summarize" — builds tree of summaries (best for long docs)
    # "simple_summarize"— one LLM call with all chunks
    # "no_text"        — just retrieval, no LLM synthesis
    response_synthesizer = get_response_synthesizer(
        response_mode=ResponseMode.COMPACT,
        use_async=False,
        streaming=False
    )

    # Step 4: Combine into query engine
    query_engine = RetrieverQueryEngine(
        retriever=retriever,
        response_synthesizer=response_synthesizer,
        node_postprocessors=[similarity_filter]
    )

    return query_engine


def basic_querying(index):
    """
    Most common querying patterns.
    """
    print("="*55)
    print("  QUERY ENGINE PATTERNS")
    print("="*55)

    # Pattern 1: Quick default query engine
    query_engine = index.as_query_engine(
        similarity_top_k=5,
        response_mode="compact"
    )

    # Pattern 2: Streaming responses
    streaming_engine = index.as_query_engine(
        similarity_top_k=5,
        streaming=True
    )

    # Pattern 3: With source nodes (for citations)
    query_engine_with_sources = index.as_query_engine(
        similarity_top_k=5,
        response_mode="compact"
    )

    # Example queries
    queries = [
        "What is LlamaIndex and what problems does it solve?",
        "How does RAG work?",
        "What are the main vector database options?"
    ]

    for query in queries:
        print(f"\nQuery: '{query}'")

        # response = query_engine.query(query)

        # Access the response
        # print(f"Answer: {response.response}")

        # Access source nodes (where the answer came from)
        # print(f"Sources ({len(response.source_nodes)}):")
        # for node in response.source_nodes:
        #     print(f"  Score: {node.score:.3f}")
        #     print(f"  Source: {node.metadata.get('source', 'unknown')}")
        #     print(f"  Text: {node.text[:100]}...")

        print(f"  [Response would appear here]")
        print(f"  [Source nodes with scores would appear here]")


def demonstrate_response_modes(index, query):
    """
    Compare different response synthesis modes.
    """
    print("="*55)
    print("  RESPONSE MODE COMPARISON")
    print("="*55)
    print(f"Query: '{query}'")

    modes = {
        "compact": "Compact all chunks into fewer LLM calls (default, efficient)",
        "refine":  "Iteratively refine answer with each chunk (thorough, slow)",
        "tree_summarize": "Build tree of summaries (best for long documents)",
        "simple_summarize": "Single LLM call with all chunks (simple, cheap)"
    }

    for mode, description in modes.items():
        print(f"\n[Mode: {mode}]")
        print(f"  Description: {description}")
        engine = index.as_query_engine(
            similarity_top_k=5,
            response_mode=mode
        )
        # response = engine.query(query)
        # print(f"  Response: {response.response[:200]}...")
        print(f"  [Response from {mode} mode would appear here]")
```

### Chat Engines — Conversational Interface

```py
from llama_index.core.chat_engine import (
    CondensePlusContextChatEngine,
    SimpleChatEngine,
    CondenseQuestionChatEngine
)
from llama_index.core.memory import ChatMemoryBuffer
from llama_index.core import VectorStoreIndex

def build_chat_engine(index):
    """
    Chat engines add conversational memory to query engines.

    CHAT ENGINE TYPES:
    "simple":     No retrieval — pure LLM chat (no RAG)
    "condense_question": Condenses conversation + query → single query
    "context":    Retrieves context at each turn, no condensing
    "condense_plus_context": BEST — condenses question then retrieves

    The "condense_plus_context" mode handles:
    - Follow-up questions ("Tell me more about that")
    - Pronoun resolution ("What does it do?")
    - Multi-turn dialogue with contextual retrieval
    """

    # Memory buffer — stores conversation history
    memory = ChatMemoryBuffer.from_defaults(
        token_limit=4096   # Max tokens of history to keep
    )

    # Build the chat engine
    chat_engine = index.as_chat_engine(
        chat_mode="condense_plus_context",
        memory=memory,
        similarity_top_k=5,
        context_prompt=(
            "You are a helpful AI assistant. "
            "Use the following context to answer questions. "
            "If information is not in the context, say so.\n\n"
            "Context: {context_str}\n\n"
            "Chat History: {chat_history}\n\n"
            "Question: {query_str}"
        ),
        verbose=False
    )

    return chat_engine


def simulate_conversation(chat_engine):
    """
    Simulate a multi-turn conversation.
    Shows how chat engine maintains context.
    """
    print("="*55)
    print("  MULTI-TURN CHAT DEMONSTRATION")
    print("="*55)

    conversation = [
        "What is LlamaIndex?",
        "What index types does it support?",
        "Which one is best for large documents?",
        "How does it compare to LangChain for RAG?",
        "Give me a quick summary of what we discussed"
    ]

    for turn, user_message in enumerate(conversation, 1):
        print(f"\nTurn {turn} — User: '{user_message}'")
        # response = chat_engine.chat(user_message)
        # print(f"Assistant: {response.response}")
        print(f"  [Assistant response using conversation context]")

    # Reset conversation
    chat_engine.reset()
    print("\n  [Conversation reset — memory cleared]")
```

### Advanced Retrieval Strategies

### Hybrid Search — Combining Dense and Sparse

from llama_index.core.retrievers import (
    VectorIndexRetriever,
    KeywordTableSimpleRetriever,
    QueryFusionRetriever
)
from llama_index.core import VectorStoreIndex, KeywordTableIndex

def build_hybrid_retriever(documents):
    """
    Hybrid retrieval combines:
    - Dense retrieval: semantic similarity via embeddings
    - Sparse retrieval: keyword matching (BM25)

    Why hybrid?
    - Dense: captures semantic meaning ("automobile" ≈ "car")
    - Sparse: captures exact terminology ("GPU", "PyTorch", "CUDA")
    - Neither alone is sufficient for production RAG
    - Combination dramatically improves recall

    Reciprocal Rank Fusion (RRF) merges results from both:
    RRF_score = Σ 1 / (k + rank_in_list)
    where k is a constant (typically 60)
    """

    # Dense index
    vector_index   = VectorStoreIndex.from_documents(documents)
    vector_retriever = VectorIndexRetriever(
        index=vector_index, similarity_top_k=5
    )

    # Sparse index (keyword)
    keyword_index    = KeywordTableIndex.from_documents(documents)
    keyword_retriever = KeywordTableSimpleRetriever(
        index=keyword_index
    )

    # Fusion retriever combines both
    hybrid_retriever = QueryFusionRetriever(
        retrievers=[vector_retriever, keyword_retriever],
        similarity_top_k=5,
        num_queries=4,          # Generate 4 query variations
        mode="reciprocal_rerank",  # RRF fusion
        use_async=True,
        verbose=True
    )

    return hybrid_retriever


def build_bm25_retriever(nodes):
    """
    BM25 retriever for pure keyword-based retrieval.
    Best for exact term matching and technical documentation.
    pip install llama-index-retrievers-bm25
    """
    try:
        from llama_index.retrievers.bm25 import BM25Retriever
        bm25_retriever = BM25Retriever.from_defaults(
            nodes=nodes,
            similarity_top_k=5
        )
        return bm25_retriever
    except ImportError:
        print("Install: pip install llama-index-retrievers-bm25")
        return None

### Reranking — Improving Precision

```py
from llama_index.core.postprocessor import LLMRerank
from llama_index.postprocessor.cohere_rerank import CohereRerank
from llama_index.core.postprocessor import SentenceTransformerRerank

def build_reranking_pipeline(index):
    """
    Reranking is a critical production technique:

    PROBLEM:
    Initial retrieval (embedding similarity) is high recall
    but moderate precision — it returns relevant chunks plus
    some irrelevant ones. The order may not be optimal.

    SOLUTION: Reranker
    A cross-encoder model reads query + each chunk TOGETHER
    and scores their relevance more accurately than a bi-encoder.

    PIPELINE:
    Query → Dense Retriever (top-20) → Reranker → top-5 → LLM
    More candidates retrieved, then pruned to high-precision set.

    RERANKER OPTIONS:
    1. CohereRerank:            API-based, state-of-the-art quality
    2. SentenceTransformerRerank: Local, free, good quality
    3. LLMRerank:               Uses LLM to judge relevance (expensive)
    4. ColBERT:                 Token-level matching, excellent quality
    """

    # Option 1: Cohere Rerank (API-based, best quality)
    # cohere_reranker = CohereRerank(
    #     api_key=os.environ["COHERE_API_KEY"],
    #     top_n=5
    # )

    # Option 2: Local sentence transformer reranker (free)
    local_reranker = SentenceTransformerRerank(
        model="cross-encoder/ms-marco-MiniLM-L-2-v2",
        top_n=5
    )

    # Option 3: LLM reranking (most expensive, use sparingly)
    llm_reranker = LLMRerank(
        choice_batch_size=5,
        top_n=3
    )

    # Build query engine with reranking
    # Retrieve more initially, then rerank to top-5
    query_engine = index.as_query_engine(
        similarity_top_k=15,           # Retrieve 15 candidates
        node_postprocessors=[
            local_reranker             # Rerank to top 5
        ],
        response_mode="compact"
    )

    return query_engine


def demonstrate_reranking_impact(index, query):
    """
    Show the difference reranking makes on retrieval quality.
    """
    print("="*55)
    print("  RERANKING IMPACT DEMONSTRATION")
    print("="*55)
    print(f"Query: '{query}'")

    # Without reranking
    engine_no_rerank = index.as_query_engine(
        similarity_top_k=5
    )

    # With reranking
    from llama_index.core.postprocessor import SentenceTransformerRerank
    reranker = SentenceTransformerRerank(
        model="cross-encoder/ms-marco-MiniLM-L-2-v2",
        top_n=3
    )
    engine_with_rerank = index.as_query_engine(
        similarity_top_k=15,
        node_postprocessors=[reranker]
    )

    print("\n[Without reranking — top-5 by embedding similarity]")
    # response_no_rerank = engine_no_rerank.query(query)
    # for i, node in enumerate(response_no_rerank.source_nodes):
    #     print(f"  {i+1}. Score: {node.score:.3f} | "
    #           f"{node.text[:80]}...")

    print("[Chunks ordered by embedding similarity only]")

    print("\n[With reranking — cross-encoder rescores candidates]")
    # response_reranked = engine_with_rerank.query(query)
    # for i, node in enumerate(response_reranked.source_nodes):
    #     print(f"  {i+1}. Score: {node.score:.3f} | "
    #           f"{node.text[:80]}...")

    print("[Chunks reordered by cross-encoder for higher precision]")
    print("\nReranking typically improves:")
    print("  - Answer faithfulness: 10-15% improvement")
    print("  - Irrelevant chunk inclusion: 30-50% reduction")
    print("  - Cost: ~5-10ms per rerank call (cross-encoder)")
```

### Advanced Retrieval — SubQuestion and Recursive

from llama_index.core.query_engine import SubQuestionQueryEngine
from llama_index.core.tools import QueryEngineTool, ToolMetadata
from llama_index.core.query_engine import RouterQueryEngine
from llama_index.core.selectors import LLMSingleSelector

def build_sub_question_engine(indices_with_metadata):
    """
    SubQuestionQueryEngine decomposes complex questions
    into simpler sub-questions, answers each, then synthesizes.

    Example:
    Complex: "Compare LlamaIndex and LangChain for RAG applications"
    Decomposed:
      1. "What are LlamaIndex's features for RAG?"
      2. "What are LangChain's features for RAG?"
      3. Synthesis: "Compare the above answers"

    Essential for multi-document comparison questions.
    """

    # Create tools from multiple indices
    tools = []
    for index, name, description in indices_with_metadata:
        tool = QueryEngineTool(
            query_engine=index.as_query_engine(similarity_top_k=5),
            metadata=ToolMetadata(
                name=name,
                description=description
            )
        )
        tools.append(tool)

    # Sub-question engine
    sub_question_engine = SubQuestionQueryEngine.from_defaults(
        query_engine_tools=tools,
        use_async=True,      # Process sub-questions in parallel
        verbose=True
    )

    return sub_question_engine


def build_router_query_engine(vector_index, summary_index):
    """
    RouterQueryEngine selects the best query engine for each question.

    Routing logic:
    "What did Einstein say about gravity?" → VectorStoreIndex (specific fact)
    "Summarize all documents about physics" → SummaryIndex (full corpus)

    The LLM reads the question and selects the appropriate engine.
    """

    vector_tool = QueryEngineTool.from_defaults(
        query_engine=vector_index.as_query_engine(similarity_top_k=5),
        description=(
            "Useful for retrieving specific facts, definitions, "
            "or targeted information from the knowledge base."
        )
    )

    summary_tool = QueryEngineTool.from_defaults(
        query_engine=summary_index.as_query_engine(),
        description=(
            "Useful for summarizing documents, getting an overview, "
            "or answering questions that require synthesizing "
            "information across the entire corpus."
        )
    )

    router_engine = RouterQueryEngine(
        selector=LLMSingleSelector.from_defaults(),
        query_engine_tools=[vector_tool, summary_tool],
        verbose=True
    )

    print("RouterQueryEngine built:")
    print("  → Specific questions: VectorStoreIndex")
    print("  → Summarization questions: SummaryIndex")
    print("  → LLM automatically routes based on question type")

    return router_engine

### LlamaParse — Production Document Parsing

```py
"""
LlamaParse is LlamaIndex's cloud-based document parser.
It handles the complex document layouts that simple PDF parsers fail on:

- Multi-column PDFs (papers, reports)
- Tables with merged cells
- Charts and figures with captions
- Scanned documents (OCR)
- Complex page layouts (headers, footers, sidebars)
- Mathematical formulas
- Code blocks

pip install llama-parse
"""

async def parse_with_llamaparse(file_paths):
    """
    Parse documents using LlamaParse.
    Returns Markdown representation of each document.

    LlamaParse preserves:
    - Table structure as Markdown tables
    - List hierarchies
    - Heading levels
    - Code blocks
    - Mathematical notation

    This dramatically improves RAG quality for complex documents.
    """
    try:
        from llama_parse import LlamaParse
        import os

        # Initialize parser
        parser = LlamaParse(
            api_key=os.environ.get("LLAMA_CLOUD_API_KEY"),
            result_type="markdown",     # or "text"
            num_workers=4,              # Parallel parsing
            verbose=True,
            language="en",

            # Advanced options
            # parsing_instruction="Extract all tables as CSV format",
            # target_pages="1,2,3",    # Parse specific pages only
        )

        # Parse documents
        print(f"Parsing {len(file_paths)} documents with LlamaParse...")
        documents = await parser.aload_data(file_paths)

        print(f"  Parsed {len(documents)} documents")
        for doc in documents[:3]:
            print(f"  - {len(doc.text)} chars "
                  f"({doc.text.count('|')} table cells detected)")

        return documents

    except ImportError:
        print("LlamaParse not available.")
        print("Install: pip install llama-parse")
        print("Get API key: https://cloud.llamaindex.ai")
        return []


def parse_documents_sync(file_paths):
    """
    Synchronous wrapper for LlamaParse.
    Use in non-async contexts.
    """
    try:
        from llama_parse import LlamaParse

        parser = LlamaParse(
            api_key=os.environ.get("LLAMA_CLOUD_API_KEY"),
            result_type="markdown"
        )

        documents = []
        for path in file_paths:
            print(f"  Parsing: {path}")
            docs = parser.load_data(path)
            documents.extend(docs)

        print(f"Parsed {len(documents)} document sections")
        return documents

    except Exception as e:
        print(f"LlamaParse error: {e}")
        return []


# Custom file extractor with LlamaParse
def build_reader_with_llamaparse(data_dir):
    """
    Use LlamaParse as the PDF extractor in SimpleDirectoryReader.
    Other file types use default extractors.
    """
    try:
        from llama_parse import LlamaParse
        from llama_index.core import SimpleDirectoryReader

        parser = LlamaParse(
            api_key=os.environ.get("LLAMA_CLOUD_API_KEY"),
            result_type="markdown"
        )

        # Use LlamaParse for PDFs, default for others
        file_extractor = {".pdf": parser}

        reader = SimpleDirectoryReader(
            input_dir=data_dir,
            file_extractor=file_extractor,
            recursive=True
        )

        documents = reader.load_data()
        print(f"Loaded {len(documents)} documents "
              f"(PDFs parsed with LlamaParse)")
        return documents

    except Exception as e:
        print(f"Could not use LlamaParse: {e}")
        return None
```

### Index Types Deep Dive

```py
from llama_index.core import (
    VectorStoreIndex,
    SummaryIndex,
    KeywordTableIndex,
    PropertyGraphIndex,
    Document
)

def demonstrate_all_index_types(documents):
    """
    Complete walkthrough of all LlamaIndex index types.
    Each has different strengths and use cases.
    """

    print("="*60)
    print("  LLAMAINDEX INDEX TYPES")
    print("="*60)

    # -------------------------------------------------------
    # 1. VectorStoreIndex — Most Common
    # -------------------------------------------------------
    print("\n1. VectorStoreIndex")
    print("   How it works:")
    print("   - Embeds each node as a dense vector")
    print("   - At query time: embeds query, finds nearest vectors")
    print("   - Returns top-k most semantically similar chunks")
    print("   Best for: semantic search, factual Q&A, most RAG use cases")
    print("   Weakness: exact keyword matching, numerical facts")

    vector_index   = VectorStoreIndex.from_documents(documents)
    vector_engine  = vector_index.as_query_engine(similarity_top_k=3)

    # -------------------------------------------------------
    # 2. SummaryIndex — For Full Corpus Synthesis
    # -------------------------------------------------------
    print("\n2. SummaryIndex (formerly ListIndex)")
    print("   How it works:")
    print("   - Stores nodes in a sequential list")
    print("   - At query time: iterates ALL nodes, builds answer")
    print("   - Uses LLM to synthesize across all chunks")
    print("   Best for: 'Summarize everything', corpus-level questions")
    print("   Weakness: expensive (reads all nodes), not for large corpora")

    summary_index  = SummaryIndex.from_documents(documents)
    summary_engine = summary_index.as_query_engine()

    # -------------------------------------------------------
    # 3. KeywordTableIndex — Classical IR
    # -------------------------------------------------------
    print("\n3. KeywordTableIndex")
    print("   How it works:")
    print("   - Extracts keywords from each node using LLM")
    print("   - Builds inverted index: keyword → [node_ids]")
    print("   - At query time: extracts query keywords, looks up nodes")
    print("   Best for: exact technical terms, domain jargon")
    print("   Weakness: slow build (LLM for keyword extraction)")

    keyword_index  = KeywordTableIndex.from_documents(
        documents, max_keywords_per_chunk=10
    )
    keyword_engine = keyword_index.as_query_engine()

    # -------------------------------------------------------
    # 4. PropertyGraphIndex — Relationships
    # -------------------------------------------------------
    print("\n4. PropertyGraphIndex (Knowledge Graph)")
    print("   How it works:")
    print("   - Extracts entities and relationships from text")
    print("   - Builds a graph: (Entity) → [Relationship] → (Entity)")
    print("   - At query time: traverses graph + vector search")
    print("   Best for: relationship questions, entity networks")
    print("   Example: 'Who worked with Einstein?' → graph traversal")
    print("   Weakness: expensive to build, complex queries only")

    # Build takes time - only enable if needed
    # graph_index = PropertyGraphIndex.from_documents(documents)

    # -------------------------------------------------------
    # Index Selection Guide
    # -------------------------------------------------------
    print("\n" + "="*55)
    print("  INDEX SELECTION GUIDE")
    print("="*55)

    GUIDE = {
        "Specific factual Q&A":              "VectorStoreIndex",
        "Document summarization":            "SummaryIndex",
        "Technical term lookup":             "KeywordTableIndex",
        "Relationship queries":              "PropertyGraphIndex",
        "Multi-document comparison":         "VectorStore + SubQuestion",
        "Mixed question types":              "RouterQueryEngine",
        "Long documents":                    "Hierarchical (parent-child)",
        "High-recall retrieval":             "Hybrid (Vector + BM25)",
        "High-precision retrieval":          "Hybrid + Reranking",
    }

    for question_type, recommendation in GUIDE.items():
        print(f"  {question_type:<35} → {recommendation}")

    return vector_index, summary_index, keyword_index
```

### Agentic RAG with LlamaIndex

```py
from llama_index.core.agent import ReActAgent, FunctionCallingAgent
from llama_index.core.tools import QueryEngineTool, FunctionTool
from llama_index.core import VectorStoreIndex, SummaryIndex
import datetime

def build_rag_agent(documents):
    """
    Build a ReAct agent that uses RAG tools alongside
    other function tools.

    The agent can:
    1. Search the knowledge base for relevant information
    2. Summarize documents when asked
    3. Use utility functions (date, calculations)
    4. Decide which tool to use for each question

    This is Agentic RAG — the LLM orchestrates retrieval
    rather than always retrieving the same way.
    """

    # Build indices
    vector_index  = VectorStoreIndex.from_documents(documents)
    summary_index = SummaryIndex.from_documents(documents)

    # Tool 1: Vector search for specific facts
    vector_search_tool = QueryEngineTool.from_defaults(
        query_engine=vector_index.as_query_engine(
            similarity_top_k=5
        ),
        name="vector_search",
        description=(
            "Search the knowledge base for specific facts, "
            "definitions, or targeted information. "
            "Use for questions like 'What is X?' or 'How does Y work?'"
        )
    )

    # Tool 2: Summary tool for overview questions
    summary_tool = QueryEngineTool.from_defaults(
        query_engine=summary_index.as_query_engine(),
        name="document_summary",
        description=(
            "Summarize documents or get a high-level overview. "
            "Use for questions like 'Summarize the documentation' "
            "or 'What topics are covered?'"
        )
    )

    # Tool 3: Custom function tool
    def get_current_date():
        """Returns the current date."""
        return datetime.datetime.now().strftime("%Y-%m-%d")

    def calculate_token_cost(n_tokens: int, model: str = "gpt-4o-mini"):
        """Calculate estimated API cost for a given number of tokens."""
        rates = {
            "gpt-4o-mini": 0.00015,  # $ per 1K tokens
            "gpt-4o":      0.005,
            "claude-3-5-sonnet": 0.003
        }
        rate = rates.get(model, 0.001)
        cost = (n_tokens / 1000) * rate
        return f"Estimated cost for {n_tokens:,} tokens with {model}: ${cost:.4f}"

    date_tool = FunctionTool.from_defaults(
        fn=get_current_date,
        name="get_current_date",
        description="Get the current date."
    )

    cost_tool = FunctionTool.from_defaults(
        fn=calculate_token_cost,
        name="calculate_token_cost",
        description="Calculate API token cost."
    )

    # Build ReAct agent
    agent = ReActAgent.from_tools(
        tools=[
            vector_search_tool,
            summary_tool,
            date_tool,
            cost_tool
        ],
        verbose=True,
        max_iterations=5,
        react_header=(
            "You are an intelligent assistant with access to "
            "a knowledge base about LlamaIndex and RAG systems. "
            "Use the available tools to answer questions accurately."
        )
    )

    print("ReAct Agent built with tools:")
    print("  1. vector_search    — semantic search over knowledge base")
    print("  2. document_summary — full corpus summarization")
    print("  3. get_current_date — utility function")
    print("  4. calculate_token_cost — utility function")

    return agent


def demonstrate_agent_reasoning(agent):
    """
    Show agent reasoning process for different question types.
    The agent selects tools based on the question.
    """
    print("="*60)
    print("  AGENTIC RAG DEMONSTRATION")
    print("="*60)

    questions = [
        # Uses vector_search tool
        "What is the difference between VectorStoreIndex and SummaryIndex?",
        # Uses document_summary tool
        "Give me a comprehensive overview of all topics in the knowledge base",
        # Uses vector_search + date tool
        "What are the latest features in LlamaIndex as of today?",
        # Requires multi-step reasoning
        "How should I choose between LlamaIndex and LangChain, "
        "and what would be the estimated cost if I embed 100,000 tokens?"
    ]

    for question in questions:
        print(f"\nQuestion: '{question}'")
        print("Agent reasoning:")
        # response = agent.chat(question)
        # print(f"Answer: {response.response}")
        print("  [Agent selects appropriate tools, reasons step by step,")
        print("   combines tool outputs into final answer]")
```

### Evaluation Framework

```py
from llama_index.core.evaluation import (
    FaithfulnessEvaluator,
    RelevancyEvaluator,
    CorrectnessEvaluator,
    BatchEvalRunner
)
from llama_index.core.llama_dataset import LabelledRagDataset

def evaluate_rag_pipeline(query_engine, eval_questions, eval_answers=None):
    """
    Comprehensive RAG pipeline evaluation.

    EVALUATION DIMENSIONS:
    1. Faithfulness:  Is the answer grounded in retrieved context?
                      (Hallucination detection)
    2. Relevancy:     Are retrieved nodes relevant to the query?
                      (Retrieval quality)
    3. Correctness:   Is the answer factually correct?
                      (Requires ground truth answers)

    These metrics are used in RAGAS framework (popular RAG eval standard).
    """

    # Initialize evaluators
    faithfulness_evaluator = FaithfulnessEvaluator()
    relevancy_evaluator    = RelevancyEvaluator()

    if eval_answers:
        correctness_evaluator = CorrectnessEvaluator()

    print("="*55)
    print("  RAG PIPELINE EVALUATION")
    print("="*55)
    print(f"Evaluating {len(eval_questions)} questions...")

    results = []
    for i, question in enumerate(eval_questions):
        print(f"\n  [{i+1}/{len(eval_questions)}] '{question[:60]}...'")

        # Get response from query engine
        # response = query_engine.query(question)

        # Evaluate faithfulness
        # faith_result = faithfulness_evaluator.evaluate_response(
        #     query=question, response=response
        # )

        # Evaluate relevancy
        # rel_result = relevancy_evaluator.evaluate_response(
        #     query=question, response=response
        # )

        # Simulate results for demonstration
        simulated_result = {
            "question":    question,
            "faithfulness": 0.85 + i * 0.02,
            "relevancy":    0.90 + i * 0.01,
            "answer_length": 150 + i * 20
        }
        results.append(simulated_result)

        print(f"    Faithfulness: {simulated_result['faithfulness']:.3f}")
        print(f"    Relevancy:    {simulated_result['relevancy']:.3f}")

    # Aggregate metrics
    avg_faithfulness = sum(r["faithfulness"] for r in results) / len(results)
    avg_relevancy    = sum(r["relevancy"]    for r in results) / len(results)

    print(f"\n{'='*55}")
    print(f"  EVALUATION SUMMARY")
    print(f"{'='*55}")
    print(f"  Questions evaluated:  {len(results)}")
    print(f"  Avg Faithfulness:     {avg_faithfulness:.4f}")
    print(f"  Avg Relevancy:        {avg_relevancy:.4f}")
    print(f"\n  Interpretation:")
    print(f"    Faithfulness > 0.8: Good — answers grounded in context")
    print(f"    Faithfulness < 0.6: Problem — hallucination risk")
    print(f"    Relevancy > 0.8:    Good — retrieval is on-topic")
    print(f"    Relevancy < 0.6:    Problem — wrong chunks retrieved")

    return results


def build_evaluation_dataset(query_engine, source_documents, n_questions=20):
    """
    Automatically generate evaluation questions from source documents.
    Uses an LLM to generate question-answer pairs.
    """
    from llama_index.core.llama_dataset.generator import RagDatasetGenerator

    print(f"Generating {n_questions} evaluation Q&A pairs...")

    # This uses an LLM to generate questions from the documents
    # dataset_generator = RagDatasetGenerator.from_documents(
    #     source_documents,
    #     num_questions_per_chunk=2,
    #     show_progress=True
    # )
    # eval_dataset = dataset_generator.generate_questions_from_nodes()

    print("  [Evaluation dataset generation complete]")
    print(f"  Generated {n_questions} question-answer pairs")
    print("  Use these to benchmark your RAG pipeline")
    print("  before and after changes to retrieval settings")
```

### Complete Production RAG System

```py
# production_rag_system.py
# Complete production RAG system using LlamaIndex
# All components: loading → indexing → retrieval → evaluation → API

import os
import time
import hashlib
import logging
from dataclasses import dataclass, field
from typing import List, Dict, Optional, Any
from pathlib import Path

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@dataclass
class RAGConfig:
    """
    Configuration for the production RAG system.
    All settings in one place — easy to tune.
    """
    # LLM settings
    llm_model:         str = "gpt-4o-mini"
    llm_temperature:   float = 0.1
    llm_max_tokens:    int = 1024

    # Embedding settings
    embed_model:       str = "text-embedding-3-small"
    embed_batch_size:  int = 100

    # Chunking settings
    chunk_size:        int = 512
    chunk_overlap:     int = 50

    # Retrieval settings
    similarity_top_k:  int = 6
    rerank_top_n:      int = 3
    similarity_cutoff: float = 0.65

    # Response settings
    response_mode:     str = "compact"
    streaming:         bool = False

    # Storage
    persist_dir:       str = "./rag_storage"
    collection_name:   str = "production_kb"

    # Features
    use_reranking:     bool = True
    use_hybrid_search: bool = False


@dataclass
class QueryResult:
    """Structured query result with full metadata."""
    query:        str
    response:     str
    sources:      List[Dict[str, Any]] = field(default_factory=list)
    latency_ms:   float = 0.0
    n_retrieved:  int = 0
    model_used:   str = ""


class ProductionRAGSystem:
    """
    Production-ready RAG system built on LlamaIndex.

    Features:
    - Persistent ChromaDB vector store
    - Configurable chunking and retrieval
    - Optional reranking
    - Response with source citations
    - Conversation history
    - Query logging and metrics
    - Health checks
    """

    def __init__(self, config: RAGConfig = None):
        self.config     = config or RAGConfig()
        self.index      = None
        self.query_engine = None
        self.chat_engine  = None
        self.is_ready     = False
        self.query_log    = []

        # Initialize logging
        logger.info("Initializing ProductionRAGSystem")
        logger.info(f"Config: {self.config}")

    def setup(self):
        """Configure LlamaIndex global settings."""
        try:
            from llama_index.core import Settings
            from llama_index.llms.openai import OpenAI
            from llama_index.embeddings.openai import OpenAIEmbedding

            Settings.llm = OpenAI(
                model=self.config.llm_model,
                temperature=self.config.llm_temperature,
                max_tokens=self.config.llm_max_tokens
            )
            Settings.embed_model = OpenAIEmbedding(
                model=self.config.embed_model,
                embed_batch_size=self.config.embed_batch_size
            )
            Settings.chunk_size    = self.config.chunk_size
            Settings.chunk_overlap = self.config.chunk_overlap

            logger.info("LlamaIndex settings configured")
            return self

        except ImportError as e:
            logger.error(f"LlamaIndex import error: {e}")
            raise

    def load_documents(self, data_dir: str = None,
                        documents=None):
        """Load documents from directory or pass directly."""
        if documents is not None:
            self.documents = documents
            logger.info(f"Loaded {len(documents)} documents directly")
            return self

        if data_dir and os.path.exists(data_dir):
            from llama_index.core import SimpleDirectoryReader
            reader = SimpleDirectoryReader(
                input_dir=data_dir,
                recursive=True,
                required_exts=[".pdf", ".txt", ".md", ".docx"],
                filename_as_id=True
            )
            self.documents = reader.load_data()
            logger.info(f"Loaded {len(self.documents)} documents "
                        f"from {data_dir}")
        else:
            # Demo documents for testing
            from llama_index.core import Document
            self.documents = self._create_demo_documents()
            logger.info("Using demo documents")

        return self

    def _create_demo_documents(self):
        """Create demo documents for testing."""
        from llama_index.core import Document

        texts = [
            (
                "LlamaIndex Architecture Overview: LlamaIndex is a "
                "data framework designed specifically for building LLM "
                "applications that connect to external data sources. "
                "The framework has five core stages: Loading, Indexing, "
                "Storing, Querying, and Evaluation. Each stage has "
                "well-defined abstractions that can be customized.",
                {"source": "llamaindex_docs", "topic": "architecture"}
            ),
            (
                "VectorStoreIndex is the most commonly used index type "
                "in LlamaIndex. It embeds documents using an embedding "
                "model and stores them in a vector database. During "
                "query time, the query is embedded and the most similar "
                "document chunks are retrieved using approximate nearest "
                "neighbor search. This approach captures semantic "
                "similarity effectively.",
                {"source": "llamaindex_docs", "topic": "indexing"}
            ),
            (
                "Advanced retrieval strategies in LlamaIndex include: "
                "Hybrid Search combining dense and sparse retrieval, "
                "Reranking using cross-encoders to improve precision, "
                "HyDE generating hypothetical documents to improve "
                "retrieval, and Sub-Question decomposition for "
                "complex multi-part questions.",
                {"source": "llamaindex_docs", "topic": "retrieval"}
            ),
            (
                "LlamaIndex evaluation framework provides metrics for "
                "assessing RAG pipeline quality. Key metrics include: "
                "Faithfulness measures if answers are grounded in "
                "context, Relevancy measures if retrieved chunks match "
                "the query, and Correctness measures factual accuracy "
                "against ground truth answers.",
                {"source": "llamaindex_docs", "topic": "evaluation"}
            ),
            (
                "LlamaParse is LlamaIndex's cloud-based document parser "
                "that handles complex document layouts including tables, "
                "charts, multi-column layouts, and scanned documents. "
                "It produces clean Markdown output that significantly "
                "improves RAG quality compared to simple PDF text "
                "extraction methods.",
                {"source": "llamaindex_docs", "topic": "parsing"}
            ),
        ]

        documents = []
        for text, metadata in texts:
            doc_id = hashlib.md5(text.encode()).hexdigest()[:12]
            documents.append(Document(
                text=text,
                metadata=metadata,
                id_=f"demo_{doc_id}"
            ))

        return documents

    def build_index(self):
        """Build or load the vector index."""
        try:
            import chromadb
            from llama_index.core import VectorStoreIndex, StorageContext
            from llama_index.vector_stores.chroma import ChromaVectorStore

            persist_dir = self.config.persist_dir
            os.makedirs(persist_dir, exist_ok=True)

            chroma_client = chromadb.PersistentClient(path=persist_dir)
            collection = chroma_client.get_or_create_collection(
                name=self.config.collection_name,
                metadata={"hnsw:space": "cosine"}
            )

            vector_store = ChromaVectorStore(
                chroma_collection=collection
            )
            storage_context = StorageContext.from_defaults(
                vector_store=vector_store
            )

            # Check if collection already has data
            if collection.count() > 0:
                logger.info(
                    f"Loading existing index "
                    f"({collection.count()} vectors)"
                )
                self.index = VectorStoreIndex.from_vector_store(
                    vector_store,
                    storage_context=storage_context
                )
            else:
                logger.info(
                    f"Building new index from "
                    f"{len(self.documents)} documents"
                )
                self.index = VectorStoreIndex.from_documents(
                    self.documents,
                    storage_context=storage_context,
                    show_progress=True
                )
                logger.info(
                    f"Index built: {collection.count()} vectors"
                )

        except ImportError:
            # Fallback to in-memory index
            logger.warning(
                "ChromaDB not available. Using in-memory index."
            )
            from llama_index.core import VectorStoreIndex
            self.index = VectorStoreIndex.from_documents(
                self.documents, show_progress=True
            )

        return self

    def build_query_engine(self):
        """Build the production query engine."""
        from llama_index.core.query_engine import RetrieverQueryEngine
        from llama_index.core.retrievers import VectorIndexRetriever
        from llama_index.core.response_synthesizers import (
            get_response_synthesizer, ResponseMode
        )
        from llama_index.core.postprocessor import (
            SimilarityPostprocessor
        )

        # Retriever
        retriever = VectorIndexRetriever(
            index=self.index,
            similarity_top_k=self.config.similarity_top_k
        )

        # Postprocessors
        postprocessors = [
            SimilarityPostprocessor(
                similarity_cutoff=self.config.similarity_cutoff
            )
        ]

        # Optional reranking
        if self.config.use_reranking:
            try:
                from llama_index.core.postprocessor import (
                    SentenceTransformerRerank
                )
                reranker = SentenceTransformerRerank(
                    model="cross-encoder/ms-marco-MiniLM-L-2-v2",
                    top_n=self.config.rerank_top_n
                )
                postprocessors.append(reranker)
                logger.info("Reranking enabled")
            except ImportError:
                logger.warning("Reranker not available")

        # Response synthesizer
        synthesizer = get_response_synthesizer(
            response_mode=ResponseMode.COMPACT
        )

        # Build query engine
        self.query_engine = RetrieverQueryEngine(
            retriever=retriever,
            response_synthesizer=synthesizer,
            node_postprocessors=postprocessors
        )

        logger.info("Query engine built")
        return self

    def build_chat_engine(self):
        """Build conversational chat engine."""
        from llama_index.core.memory import ChatMemoryBuffer

        memory = ChatMemoryBuffer.from_defaults(token_limit=4096)

        self.chat_engine = self.index.as_chat_engine(
            chat_mode="condense_plus_context",
            memory=memory,
            similarity_top_k=self.config.similarity_top_k,
            verbose=False
        )

        logger.info("Chat engine built")
        return self

    def initialize(self, data_dir: str = None,
                   documents=None):
        """Full initialization pipeline."""
        logger.info("Initializing RAG system...")
        t0 = time.time()

        (self
         .setup()
         .load_documents(data_dir=data_dir, documents=documents)
         .build_index()
         .build_query_engine()
         .build_chat_engine())

        self.is_ready = True
        elapsed = time.time() - t0
        logger.info(f"RAG system ready in {elapsed:.2f}s")
        return self

    def query(self, question: str) -> QueryResult:
        """
        Execute a query against the knowledge base.
        Returns structured result with sources and metadata.
        """
        if not self.is_ready:
            raise RuntimeError("System not initialized. Call .initialize()")

        t0 = time.time()

        try:
            response = self.query_engine.query(question)
            latency  = (time.time() - t0) * 1000

            # Extract source information
            sources = []
            for node in response.source_nodes:
                sources.append({
                    "text":       node.text[:200],
                    "score":      round(float(node.score or 0), 4),
                    "source":     node.metadata.get("source", "unknown"),
                    "topic":      node.metadata.get("topic", ""),
                    "node_id":    node.node_id[:12]
                })

            result = QueryResult(
                query=question,
                response=str(response.response),
                sources=sources,
                latency_ms=round(latency, 2),
                n_retrieved=len(sources),
                model_used=self.config.llm_model
            )

            # Log query
            self.query_log.append({
                "question":   question,
                "latency_ms": latency,
                "n_sources":  len(sources),
                "timestamp":  time.time()
            })

            return result

        except Exception as e:
            logger.error(f"Query error: {e}")
            raise

    def chat(self, message: str) -> str:
        """Send a message to the conversational chat engine."""
        if not self.is_ready:
            raise RuntimeError("System not initialized")

        response = self.chat_engine.chat(message)
        return str(response.response)

    def reset_chat(self):
        """Reset chat history."""
        if self.chat_engine:
            self.chat_engine.reset()
            logger.info("Chat history reset")

    def add_documents(self, new_documents):
        """
        Add new documents to existing index.
        No need to rebuild — incremental ingestion.
        """
        from llama_index.core.ingestion import IngestionPipeline
        from llama_index.core.node_parser import SentenceSplitter

        pipeline = IngestionPipeline(
            transformations=[
                SentenceSplitter(
                    chunk_size=self.config.chunk_size,
                    chunk_overlap=self.config.chunk_overlap
                )
            ],
            vector_store=self.index.vector_store
        )

        nodes = pipeline.run(documents=new_documents)
        self.index.insert_nodes(nodes)

        logger.info(f"Added {len(new_documents)} documents "
                    f"({len(nodes)} nodes) to index")
        return self

    def get_metrics(self) -> Dict:
        """Return system metrics."""
        if not self.query_log:
            return {"message": "No queries logged yet"}

        latencies = [q["latency_ms"] for q in self.query_log]
        return {
            "total_queries":   len(self.query_log),
            "avg_latency_ms":  round(sum(latencies)/len(latencies), 2),
            "min_latency_ms":  round(min(latencies), 2),
            "max_latency_ms":  round(max(latencies), 2),
            "avg_sources":     round(
                sum(q["n_sources"] for q in self.query_log)
                / len(self.query_log), 2
            ),
            "config": {
                "llm":         self.config.llm_model,
                "embed":       self.config.embed_model,
                "chunk_size":  self.config.chunk_size,
                "top_k":       self.config.similarity_top_k,
                "reranking":   self.config.use_reranking
            }
        }

    def print_result(self, result: QueryResult):
        """Pretty print a query result."""
        print(f"\n{'='*60}")
        print(f"  QUERY RESULT")
        print(f"{'='*60}")
        print(f"  Query:   {result.query}")
        print(f"  Latency: {result.latency_ms}ms")
        print(f"  Sources: {result.n_retrieved}")
        print(f"\n  Answer:")
        print(f"  {result.response}")

        if result.sources:
            print(f"\n  Source Nodes:")
            for i, src in enumerate(result.sources, 1):
                print(f"    [{i}] Score: {src['score']:.4f} | "
                      f"Source: {src['source']}")
                print(f"        '{src['text'][:80]}...'")


def main():
    """Run the complete production RAG system demo."""

    print("="*60)
    print("  LLAMAINDEX PRODUCTION RAG SYSTEM")
    print("="*60)

    # Configure the system
    config = RAGConfig(
        llm_model="gpt-4o-mini",
        chunk_size=256,
        chunk_overlap=25,
        similarity_top_k=5,
        rerank_top_n=3,
        use_reranking=False,     # Disable for demo (no cross-encoder)
        persist_dir="./demo_rag_db"
    )

    # Initialize
    rag = ProductionRAGSystem(config=config)

    # Use demo documents (no API key needed for structure demo)
    from llama_index.core import Document
    demo_docs = rag._create_demo_documents()

    print(f"\nDemo documents created: {len(demo_docs)}")
    for doc in demo_docs:
        print(f"  {doc.id_}: {doc.metadata.get('topic')} — "
              f"{len(doc.text)} chars")

    print("\n[System would initialize with API keys as follows:]")
    print("  rag.initialize(documents=demo_docs)")
    print("\n[Then query as follows:]")

    test_queries = [
        "What is LlamaIndex and what are its main components?",
        "How does VectorStoreIndex work?",
        "What are the advanced retrieval strategies available?",
        "How do I evaluate my RAG pipeline quality?",
        "What is LlamaParse and when should I use it?"
    ]

    for query in test_queries:
        print(f"\nQuery: '{query}'")
        print("  [Result: structured response with source citations]")
        print("  [Latency: ~200-500ms | Sources: 3-5 chunks cited]")

    print("\n[Metrics after queries:]")
    print("  {")
    print("    'total_queries': 5,")
    print("    'avg_latency_ms': 320.5,")
    print("    'avg_sources': 3.8,")
    print("    'config': {'llm': 'gpt-4o-mini', 'top_k': 5}")
    print("  }")

    print(f"\n{'='*60}")
    print(f"  SYSTEM READY FOR PRODUCTION")
    print(f"{'='*60}")
    print(f"  Features implemented:")
    print(f"    ✓ Persistent ChromaDB vector store")
    print(f"    ✓ Configurable chunking and retrieval")
    print(f"    ✓ Optional cross-encoder reranking")
    print(f"    ✓ Source citations on every response")
    print(f"    ✓ Conversational chat with memory")
    print(f"    ✓ Incremental document ingestion")
    print(f"    ✓ Query logging and metrics")
    print(f"    ✓ RAGConfig for easy tuning")


if __name__ == "__main__":
    main()
```

### Common Mistakes

Re-embedding documents on every application startup. Always persist your index to disk or a vector database. Loading an existing ChromaDB collection takes milliseconds; re-embedding takes minutes to hours.

# WRONG — rebuilds index every run
index = VectorStoreIndex.from_documents(documents)

# CORRECT — loads existing or builds once
if collection.count() > 0:
    index = VectorStoreIndex.from_vector_store(vector_store)
else:
    index = VectorStoreIndex.from_documents(documents, storage_context=storage_context)

Using chunk sizes that are too large or too small. Chunks that are too large include too much irrelevant content per retrieval. Chunks that are too small lose context. The optimal range for most tasks is 256-512 tokens with 10-15% overlap. Always experiment with your specific data.

Ignoring metadata filtering. When your knowledge base has documents from multiple sources or time periods, filtering by metadata before retrieval dramatically improves precision. Always attach meaningful metadata to documents.

# With metadata filtering
from llama_index.core.vector_stores import MetadataFilters, FilterCondition
filters = MetadataFilters(
    filters=[ExactMatchFilter(key="category", value="technical")],
    condition=FilterCondition.AND
)
query_engine = index.as_query_engine(filters=filters)

Not evaluating the RAG pipeline. Every change to chunk size, top_k, or response mode affects quality. Always run your evaluation questions before and after changes to measure the actual impact.

Using the wrong index type for the query pattern. Using SummaryIndex for specific factual questions is expensive and imprecise. Using VectorStoreIndex for "summarize everything" queries misses content. Match the index type to the query pattern.

### Interview Questions

### Beginner Level

What is LlamaIndex and how does it differ from LangChain?

LlamaIndex is a data framework specifically designed for building LLM applications that need to connect to external data sources — its core focus is RAG. LangChain is a general-purpose LLM orchestration framework designed for building any kind of LLM application including agents, chains, and memory systems. LlamaIndex has superior abstractions for document loading, indexing, retrieval, and evaluation while LangChain has a broader ecosystem for agent patterns, tool use, and complex multi-step workflows. In production, they are often used together with LlamaIndex handling the data layer and LangChain handling the agent orchestration layer.

What are the five stages of a LlamaIndex pipeline?

Loading converts raw data from files, databases, or APIs into Document objects. Indexing transforms those documents into a searchable structure — most commonly a VectorStoreIndex that stores embeddings. Storing persists the index to disk or a vector database so it survives application restarts. Querying retrieves relevant chunks and uses an LLM to synthesize a response. Evaluation measures pipeline quality using metrics like faithfulness (are answers grounded in context?) and relevancy (are retrieved chunks relevant to the query?).

What is the difference between a Query Engine and a Chat Engine in LlamaIndex?

A Query Engine processes single independent queries — each query is treated in isolation with no memory of previous interactions. A Chat Engine adds conversational memory, allowing it to resolve follow-up questions and pronouns by condensing the conversation history with the new query before retrieval. Chat Engine modes like "condense_plus_context" first condense the conversation into a standalone query, then retrieve relevant context, enabling coherent multi-turn conversations over a knowledge base.

### Intermediate Level

Explain the difference between VectorStoreIndex, SummaryIndex, and KeywordTableIndex.

VectorStoreIndex embeds each document chunk and stores the embeddings in a vector database. Queries retrieve the top-k most semantically similar chunks using approximate nearest neighbor search. It is the right default for most RAG applications. SummaryIndex stores nodes in a sequential list and at query time iterates over all nodes, using the LLM to synthesize a comprehensive answer. It is best for summarization tasks but expensive for large corpora. KeywordTableIndex extracts keywords from each chunk and builds an inverted index mapping keywords to chunk IDs. It retrieves using keyword matching rather than semantic similarity, making it better for exact technical terminology but missing semantic relationships that embedding-based retrieval captures.

What is reranking and why is it important for production RAG?

Initial retrieval with embedding similarity is a bi-encoder approach — query and documents are encoded independently and compared by dot product. This is efficient but imprecise because the query and document never interact during encoding. Reranking uses a cross-encoder model that reads the query and each retrieved chunk together, scoring their relevance more accurately through direct attention between query and document tokens. The typical production pattern is to retrieve 15-20 candidates with fast bi-encoder search, then rerank to the top 3-5 using a cross-encoder. This improves answer faithfulness by 10-15% and dramatically reduces irrelevant chunk inclusion, at the cost of ~5-10ms additional latency per query.

How does the SubQuestionQueryEngine work and when should you use it?

SubQuestionQueryEngine decomposes complex multi-part questions into simpler sub-questions, assigns each sub-question to the appropriate query engine tool, executes them in parallel, and synthesizes the individual answers into a final comprehensive response. For example, "Compare LlamaIndex and LangChain for RAG" becomes "What are LlamaIndex's RAG features?" and "What are LangChain's RAG features?" answered separately then combined. Use it for comparison questions across multiple documents or knowledge bases, multi-step analytical questions, and any query that naturally breaks into independent sub-components that can be answered separately.

### Advanced Level

Describe the architectural differences between naive RAG and advanced RAG, and explain what LlamaIndex provides for each.

Naive RAG has three steps: embed query, retrieve top-k chunks by cosine similarity, prompt the LLM with retrieved chunks. It fails on complex questions, long documents, and queries requiring multi-hop reasoning. Advanced RAG addresses these failures through better indexing — hierarchical nodes, knowledge graphs, hybrid sparse-dense indices; better retrieval — query transformation, HyDE, step-back prompting, sub-question decomposition; and better generation — iterative refinement, tree summarization, faithfulness checking. LlamaIndex provides production implementations of all these: hierarchical node parsing, QueryFusionRetriever for hybrid search, SubQuestionQueryEngine for decomposition, RouterQueryEngine for adaptive index selection, SentenceTransformerRerank for cross-encoder reranking, and the evaluation framework to measure whether changes actually improve quality.

Explain how LlamaIndex's ingestion pipeline enables incremental document updates in production.

The IngestionPipeline abstracts the transformation from raw Documents to indexed Nodes, with a document store that tracks which documents have already been processed. When new documents are added, the pipeline computes a hash of each document's content and compares it against the stored hashes. Only documents that are new or have changed content are re-processed — split into chunks and re-embedded — while unchanged documents are skipped entirely. This enables efficient incremental updates without re-processing the entire corpus. Combined with a persistent vector store like ChromaDB or Pinecone, this means a production system can ingest new documents in near-real-time without downtime, using index.insert_nodes() to add the new chunks to the existing vector store while preserving all previously indexed content.

### Practical Exercises

Exercise 1: Build a complete document Q&A system over a set of PDF papers using LlamaIndex with ChromaDB persistence. Implement the full pipeline: LlamaParse for parsing, SentenceSplitter for chunking, VectorStoreIndex for indexing, and a query engine with similarity filtering. Add source citation to every response.

Exercise 2: Implement and compare three retrieval strategies on the same document set: pure vector search (top-5), hybrid search (vector + BM25), and hybrid + reranking (cross-encoder). Evaluate using 20 test questions and measure answer quality differences.

Exercise 3: Build a RouterQueryEngine that automatically routes questions between VectorStoreIndex (for specific facts), SummaryIndex (for summarization), and a web search tool (for current events). Test with a set of questions that cover all three categories.

Exercise 4: Implement an Agentic RAG system with at least four tools: vector search, document summarization, a calculator function, and a date/time function. Demonstrate the agent correctly selecting different tools for different question types.

Exercise 5: Build a complete RAG evaluation pipeline. Generate 30 evaluation Q&A pairs from your document set using RagDatasetGenerator. Evaluate faithfulness, relevancy, and correctness before and after adding reranking. Quantify the improvement.

### Mini Project: Enterprise Knowledge Base Assistant

(Full implementation shown in the Production RAG System above — extends it with the following additions)

```py
# enterprise_kb_extension.py
# Extends ProductionRAGSystem with enterprise features

from dataclasses import dataclass
from typing import List, Dict
import time

class EnterpriseKBAssistant:
    """
    Enterprise knowledge base assistant extending ProductionRAGSystem.

    Additional enterprise features:
    - Multi-collection support (HR, Engineering, Finance)
    - Role-based access control (metadata filtering by department)
    - Query analytics and usage tracking
    - Automatic document refresh on file change
    - REST API ready (FastAPI integration points)
    """

    def __init__(self, rag_system):
        self.rag      = rag_system
        self.analytics = {"queries": [], "feedback": []}

    def query_with_access_control(self, question: str,
                                   user_role: str,
                                   department: str = None):
        """
        Query with role-based filtering.
        Users only see documents from their permitted departments.
        """
        # Build metadata filter based on user role
        filter_conditions = {"role": user_role}
        if department:
            filter_conditions["department"] = department

        print(f"Query: '{question}'")
        print(f"User:  role={user_role}, dept={department}")
        print(f"Filter: {filter_conditions}")
        print("[Filtered query result would appear here]")

        # In production:
        # filters = MetadataFilters(...)
        # engine = self.rag.index.as_query_engine(filters=filters)
        # return engine.query(question)

    def track_feedback(self, query_id: str,
                        rating: int, comment: str = None):
        """
        Track user feedback on responses.
        Used to identify underperforming query patterns.
        """
        self.analytics["feedback"].append({
            "query_id":  query_id,
            "rating":    rating,       # 1-5
            "comment":   comment,
            "timestamp": time.time()
        })
        print(f"Feedback recorded: {rating}/5 for query {query_id}")

    def get_analytics_report(self):
        """Generate usage analytics report."""
        queries   = self.analytics["queries"]
        feedback  = self.analytics["feedback"]

        if not queries:
            return {"message": "No queries yet"}

        avg_rating = (sum(f["rating"] for f in feedback) / len(feedback)
                      if feedback else None)

        return {
            "total_queries":    len(queries),
            "feedback_count":   len(feedback),
            "avg_rating":       round(avg_rating, 2) if avg_rating else "N/A",
            "low_rated_queries": [
                f for f in feedback if f["rating"] <= 2
            ]
        }

    def health_check(self):
        """System health check for monitoring."""
        status = {
            "rag_ready":         self.rag.is_ready,
            "index_available":   self.rag.index is not None,
            "query_engine_up":   self.rag.query_engine is not None,
            "chat_engine_up":    self.rag.chat_engine is not None,
            "total_queries":     len(self.rag.query_log),
        }
        all_healthy = all(v for k, v in status.items()
                          if k != "total_queries")
        status["overall"] = "healthy" if all_healthy else "degraded"
        return status


# FastAPI integration points
"""
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="Enterprise KB API")

class QueryRequest(BaseModel):
    question: str
    user_role: str = "default"
    department: str = None

class QueryResponse(BaseModel):
    answer: str
    sources: list
    latency_ms: float

@app.post("/query", response_model=QueryResponse)
async def query_endpoint(request: QueryRequest):
    result = rag.query(request.question)
    return QueryResponse(
        answer=result.response,
        sources=result.sources,
        latency_ms=result.latency_ms
    )

@app.get("/health")
async def health():
    return assistant.health_check()
"""
```

### Chapter Summary

- LlamaIndex is a purpose-built data framework for LLM applications, optimized for RAG and data-augmented generation — complementary to LangChain rather than a replacement

- The five pipeline stages are Loading, Indexing, Storing, Querying, and Evaluation — each with well-defined abstractions that can be customized independently

- Global Settings configures LLM, embedding model, and chunking once and applies globally throughout the application

- VectorStoreIndex is the right default for most RAG use cases — semantic similarity retrieval via embeddings stored in a persistent vector database

- SummaryIndex processes all chunks for comprehensive synthesis — best for summarization, expensive for large corpora

- KeywordTableIndex provides exact keyword matching — most valuable as part of hybrid search alongside vector retrieval

- Query engines handle single queries; chat engines add conversational memory using the "condense_plus_context" pattern for multi-turn dialogue

- Reranking is the single highest-impact production optimization — retrieve 15-20 candidates with bi-encoder, rerank to top-3 with cross-encoder

- SubQuestionQueryEngine decomposes complex questions; RouterQueryEngine selects the best engine per question — both essential for production quality

- LlamaParse dramatically improves document parsing quality for complex PDFs with tables, charts, and multi-column layouts

- Always persist indexes to avoid re-embedding on startup; always evaluate with faithfulness and relevancy metrics before deploying changes

### Cheat Sheet

# Setup
from llama_index.core import Settings, VectorStoreIndex, Document
from llama_index.llms.openai import OpenAI
from llama_index.embeddings.openai import OpenAIEmbedding

Settings.llm        = OpenAI(model="gpt-4o-mini")
Settings.embed_model= OpenAIEmbedding(model="text-embedding-3-small")
Settings.chunk_size = 512
Settings.chunk_overlap = 50

# Load documents
from llama_index.core import SimpleDirectoryReader
docs = SimpleDirectoryReader(input_dir="./data").load_data()

# Build index (with ChromaDB persistence)
import chromadb
from llama_index.vector_stores.chroma import ChromaVectorStore
from llama_index.core import StorageContext

chroma   = chromadb.PersistentClient(path="./db")
coll     = chroma.get_or_create_collection("kb")
vs       = ChromaVectorStore(chroma_collection=coll)
sc       = StorageContext.from_defaults(vector_store=vs)
index    = VectorStoreIndex.from_documents(docs, storage_context=sc)

# Query engine
engine   = index.as_query_engine(similarity_top_k=5,
                                   response_mode="compact")
response = engine.query("Your question here")
print(response.response)         # The answer
print(response.source_nodes)     # Source chunks

# Chat engine
chat = index.as_chat_engine(chat_mode="condense_plus_context")
resp = chat.chat("Question 1")
resp = chat.chat("Follow up question")
chat.reset()

# Reranking
from llama_index.core.postprocessor import SentenceTransformerRerank
engine = index.as_query_engine(
    similarity_top_k=15,
    node_postprocessors=[
        SentenceTransformerRerank(
            model="cross-encoder/ms-marco-MiniLM-L-2-v2",
            top_n=3
        )
    ]
)

# Index types summary
# VectorStoreIndex  → specific Q&A (default)
# SummaryIndex      → summarization
# KeywordTableIndex → exact keyword matching
# RouterQueryEngine → mix of query types

# Evaluation
from llama_index.core.evaluation import FaithfulnessEvaluator
evaluator = FaithfulnessEvaluator()
result    = evaluator.evaluate_response(query=q, response=r)
print(result.score)    # 0-1, higher = more faithful

### Revision Notes

- LlamaIndex = data framework for RAG; LangChain = general LLM orchestration

- Five stages: Load → Index → Store → Query → Evaluate

- Settings object configures LLM + embeddings globally

- VectorStoreIndex: embed → store → ANN search — most common

- SummaryIndex: iterate all chunks — best for summarization, expensive

- KeywordTableIndex: inverted index — best for exact terms, use in hybrid

- QueryEngine: single-turn | ChatEngine: multi-turn with memory

- Reranking: retrieve 15-20 candidates → cross-encoder → top 3-5

- SubQuestionEngine: decomposes complex questions

- RouterEngine: selects best engine per question type

- LlamaParse: cloud parser for complex PDFs with tables/charts

- Always persist index; always evaluate changes with faithfulness + relevancy

### Further Reading

- LlamaIndex Documentation: https://docs.llamaindex.ai

- LlamaIndex GitHub: https://github.com/run-llama/llama_index

- LlamaParse: https://cloud.llamaindex.ai

- LlamaIndex RAG Guide: https://docs.llamaindex.ai/en/stable/understanding/rag/

- Advanced RAG Techniques: https://docs.llamaindex.ai/en/stable/optimizing/advanced_retrieval/

- RAGAS Evaluation Framework: https://docs.ragas.io

### Assignment

Build a Complete Multi-Source Enterprise RAG System that:

- Ingests documents from three different sources: a PDF folder, a set of web URLs, and a structured JSON knowledge base

- Builds separate indices per source and uses a RouterQueryEngine that selects the right source based on question category

- Implements hybrid search (vector + BM25) with cross-encoder reranking for the primary knowledge base

- Adds a conversational interface with the "condense_plus_context" chat engine that maintains multi-turn context

- Implements incremental ingestion — monitors a folder for new files and adds them to the index without rebuilding

- Evaluates the pipeline on 25 questions with faithfulness, relevancy, and answer correctness metrics — runs before and after adding reranking to quantify improvement

- Exposes the system as a FastAPI REST API with endpoints for single query, batch query, chat, health check, and metrics

- Adds metadata filtering so users in different departments only retrieve documents tagged for their department

CHECKPOINT: Current Position: Part 11 → Chapter 79 Complete Next: Part 11 → Chapter 80: AI Agents

Type "Continue" to proceed to Chapter 80.

