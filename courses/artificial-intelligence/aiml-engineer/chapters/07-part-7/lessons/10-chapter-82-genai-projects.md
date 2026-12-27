---
lesson_id: AIML-ENGINEER-CH07-L10
title: "GenAI Projects"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 74
order: 10
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-82-genai-projects"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# GenAI Projects

### Learning Objectives

By the end of this chapter you will be able to:

- Build a complete production-grade PDF Chatbot using RAG, LangChain, and ChromaDB

- Design and implement an AI Research Assistant with multi-source retrieval

- Create a Multi-Agent Content Creation System using LangGraph

- Build a Code Review AI Agent with tool use and structured output

- Implement an AI Customer Support System with memory and escalation logic

- Build a Personal Knowledge Base Assistant with persistent storage

- Design and execute an LLM Fine-Tuning Pipeline using LoRA

- Create an LLM Evaluation Dashboard with RAGAS and custom metrics

- Apply professional software engineering practices to GenAI systems

- Structure GenAI projects for portfolio presentation and production deployment

### Introduction

This chapter is where everything you have learned about LLMs, RAG, agents, embeddings, LangChain, LangGraph, and LlamaIndex comes together into complete, deployable systems. These are not toy demonstrations — each project here is architected the way professional AI engineers build production GenAI applications at companies like Anthropic, OpenAI, Cohere, and every serious AI-native startup.

In 2026, the ability to build GenAI applications end-to-end is the most demanded skill in the AI job market. Recruiters do not just want engineers who understand LLMs conceptually — they want engineers who can design a RAG pipeline, evaluate its quality, deploy it as an API, monitor it in production, and iterate on it based on user feedback. Every project in this chapter maps directly to something you would build in your first six months as a GenAI engineer.

Each project follows the same professional structure: architecture design, core implementation, testing, evaluation, and deployment considerations. By the end of this chapter you will have eight portfolio-ready projects that demonstrate the full breadth of modern GenAI engineering.

### Project 1: AI-Powered PDF Chatbot

### Architecture

```py
PDF Files
    ↓
Document Loader (PyPDF, LlamaParse)
    ↓
Text Splitter (Recursive, Semantic)
    ↓
Embedding Model (text-embedding-3-small)
    ↓
Vector Store (ChromaDB / FAISS)
    ↓
Retriever (Dense + BM25 Hybrid)
    ↓
Reranker (Cross-Encoder)
    ↓
LLM (GPT-4o / Claude)
    ↓
Answer with Sources
 # pdf_chatbot/
# ├── app.py              — Streamlit UI
# ├── ingestion.py        — Document processing pipeline
# ├── retrieval.py        — Retrieval and reranking
# ├── chain.py            — RAG chain
# ├── evaluation.py       — RAGAS evaluation
# └── config.py           — Configuration

# ── config.py ───────────────────────────────────────────────
import os
from dataclasses import dataclass, field
from typing import List

@dataclass
class PDFChatbotConfig:
    """Centralized configuration for the PDF Chatbot system"""

    # Model settings
    llm_model:        str = "gpt-4o-mini"
    embedding_model:  str = "text-embedding-3-small"
    embedding_dim:    int = 1536
    temperature:      float = 0.0          # Low temp for factual Q&A

    # Chunking settings
    chunk_size:       int = 1000           # Characters per chunk
    chunk_overlap:    int = 200            # Overlap for context continuity
    min_chunk_size:   int = 100            # Skip very small chunks

    # Retrieval settings
    top_k:            int = 6              # Documents retrieved per query
    rerank_top_k:     int = 3              # Documents after reranking
    similarity_threshold: float = 0.3     # Min similarity to include

    # Storage
    persist_directory: str = "./chroma_db"
    collection_name:   str = "pdf_chatbot"

    # System prompt
    system_prompt: str = """You are a helpful assistant that answers questions
based on the provided document context. 

Rules:
- Answer ONLY based on the provided context
- If the context doesn't contain the answer, say "I don't have enough 
  information in the documents to answer this question"
- Always cite the source document and page number when possible
- Be concise and accurate
- If asked about something outside the documents, politely redirect"""


# ── ingestion.py ─────────────────────────────────────────────
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import PyPDFLoader, DirectoryLoader
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain.schema import Document
from typing import List, Optional, Dict, Any
import hashlib
import json
import os
import re


class DocumentIngestionPipeline:
    """
    Production document ingestion pipeline.

    Handles: loading, cleaning, chunking, deduplication,
             metadata enrichment, and vector store insertion.
    """

    def __init__(self, config: PDFChatbotConfig):
        self.config     = config
        self.embeddings = OpenAIEmbeddings(model=config.embedding_model)
        self.splitter   = RecursiveCharacterTextSplitter(
            chunk_size=config.chunk_size,
            chunk_overlap=config.chunk_overlap,
            length_function=len,
            separators=["\n\n", "\n", ". ", " ", ""],
        )
        self.processed_hashes = set()   # Track processed documents

    def load_pdfs(self, path: str) -> List[Document]:
        """Load PDFs from a file path or directory"""
        if os.path.isfile(path):
            loader = PyPDFLoader(path)
            docs   = loader.load()
        elif os.path.isdir(path):
            loader = DirectoryLoader(
                path, glob="**/*.pdf",
                loader_cls=PyPDFLoader,
                show_progress=True
            )
            docs = loader.load()
        else:
            raise ValueError(f"Path not found: {path}")

        print(f"  Loaded {len(docs)} pages from {path}")
        return docs

    def clean_text(self, text: str) -> str:
        """Clean extracted PDF text"""
        # Remove excessive whitespace
        text = re.sub(r'\n{3,}', '\n\n', text)
        text = re.sub(r' {2,}', ' ', text)

        # Remove common PDF artifacts
        text = re.sub(r'\x0c', '\n', text)           # Form feed
        text = re.sub(r'(\w)-\n(\w)', r'\1\2', text)  # Hyphenated line breaks
        text = re.sub(r'\[?\d+\]', '', text)          # Remove citation numbers
        text = text.strip()
        return text

    def enrich_metadata(self, doc: Document, doc_idx: int) -> Document:
        """Add useful metadata for retrieval and citation"""
        source   = doc.metadata.get("source", "unknown")
        page_num = doc.metadata.get("page", 0)

        # Compute document hash for deduplication
        content_hash = hashlib.md5(doc.page_content.encode()).hexdigest()

        doc.metadata.update({
            "doc_id":       f"doc_{doc_idx}",
            "content_hash": content_hash,
            "char_count":   len(doc.page_content),
            "word_count":   len(doc.page_content.split()),
            "page_num":     page_num + 1,    # 1-indexed for display
            "source_file":  os.path.basename(source),
            "has_tables":   bool(re.search(r'\|.+\|', doc.page_content)),
            "has_equations":bool(re.search(r'[=∑∫∏]', doc.page_content)),
        })
        return doc

    def deduplicate(self, docs: List[Document]) -> List[Document]:
        """Remove duplicate pages based on content hash"""
        seen     = set()
        unique   = []
        n_dupes  = 0

        for doc in docs:
            h = doc.metadata.get("content_hash", "")
            if h not in seen and len(doc.page_content.strip()) > 50:
                seen.add(h)
                unique.append(doc)
            else:
                n_dupes += 1

        print(f"  Deduplication: {len(docs)} → {len(unique)} "
              f"(removed {n_dupes} duplicates)")
        return unique

    def chunk_documents(self, docs: List[Document]) -> List[Document]:
        """Split documents into chunks with metadata inheritance"""
        chunks     = []
        chunk_idx  = 0

        for doc in docs:
            # Split this page into chunks
            page_chunks = self.splitter.split_documents([doc])

            for i, chunk in enumerate(page_chunks):
                if len(chunk.page_content.strip()) < self.config.min_chunk_size:
                    continue

                chunk.page_content = self.clean_text(chunk.page_content)
                chunk.metadata.update({
                    "chunk_id":   f"chunk_{chunk_idx}",
                    "chunk_in_page": i,
                    "chunk_size": len(chunk.page_content),
                })
                chunks.append(chunk)
                chunk_idx += 1

        print(f"  Chunking: {len(docs)} pages → {len(chunks)} chunks")
        print(f"  Avg chunk size: {sum(len(c.page_content) for c in chunks)//max(len(chunks),1)} chars")
        return chunks

    def ingest(self, pdf_path: str) -> Chroma:
        """
        Full ingestion pipeline: load → clean → enrich → deduplicate →
        chunk → embed → store
        """
        print(f"\nIngesting: {pdf_path}")
        print("-" * 40)

        # 1. Load
        raw_docs = self.load_pdfs(pdf_path)

        # 2. Enrich metadata
        enriched = [self.enrich_metadata(doc, i)
                    for i, doc in enumerate(raw_docs)]

        # 3. Deduplicate
        unique   = self.deduplicate(enriched)

        # 4. Chunk
        chunks   = self.chunk_documents(unique)

        if not chunks:
            raise ValueError("No valid chunks produced from documents")

        # 5. Embed and store
        print(f"  Embedding {len(chunks)} chunks...")
        vectorstore = Chroma.from_documents(
            documents=chunks,
            embedding=self.embeddings,
            persist_directory=self.config.persist_directory,
            collection_name=self.config.collection_name,
        )
        vectorstore.persist()

        print(f"  ✓ Ingestion complete: {len(chunks)} chunks stored")
        return vectorstore

    def load_existing(self) -> Optional[Chroma]:
        """Load an existing vector store if it exists"""
        if os.path.exists(self.config.persist_directory):
            vectorstore = Chroma(
                persist_directory=self.config.persist_directory,
                embedding_function=self.embeddings,
                collection_name=self.config.collection_name,
            )
            n = vectorstore._collection.count()
            if n > 0:
                print(f"  Loaded existing vector store: {n} chunks")
                return vectorstore
        return None


# ── retrieval.py ─────────────────────────────────────────────
from langchain_community.vectorstores import Chroma
from langchain.retrievers import BM25Retriever, EnsembleRetriever
from langchain.schema import Document
from typing import List, Tuple
import numpy as np


class HybridRetriever:
    """
    Hybrid retrieval combining dense (semantic) and sparse (BM25) search.

    Dense retrieval: captures semantic similarity
    Sparse retrieval: captures exact keyword matches
    Hybrid: best of both — handles both precise and semantic queries

    Reranking: cross-encoder reranks top candidates for precision
    """

    def __init__(self, vectorstore: Chroma, config: PDFChatbotConfig):
        self.config      = config
        self.vectorstore = vectorstore

        # Dense retriever (semantic)
        self.dense_retriever = vectorstore.as_retriever(
            search_type="similarity",
            search_kwargs={
                "k": config.top_k * 2,  # Over-retrieve for reranking
            }
        )

        # Get all documents for BM25
        all_docs = vectorstore.get()
        if all_docs and all_docs["documents"]:
            documents = [
                Document(
                    page_content=text,
                    metadata=meta
                )
                for text, meta in zip(
                    all_docs["documents"],
                    all_docs["metadatas"] or [{}] * len(all_docs["documents"])
                )
            ]

            # Sparse retriever (keyword/BM25)
            self.sparse_retriever = BM25Retriever.from_documents(
                documents, k=config.top_k
            )

            # Ensemble: weight dense higher for semantic understanding
            self.ensemble_retriever = EnsembleRetriever(
                retrievers=[self.dense_retriever, self.sparse_retriever],
                weights=[0.7, 0.3]    # 70% dense, 30% sparse
            )
        else:
            self.ensemble_retriever = self.dense_retriever

    def retrieve(self, query: str) -> List[Document]:
        """Retrieve relevant documents for a query"""
        docs = self.ensemble_retriever.invoke(query)

        # Deduplicate by content
        seen     = set()
        unique   = []
        for doc in docs:
            content_hash = hash(doc.page_content[:100])
            if content_hash not in seen:
                seen.add(content_hash)
                unique.append(doc)

        return unique[:self.config.top_k]

    def retrieve_with_scores(self, query: str) -> List[Tuple[Document, float]]:
        """Retrieve with similarity scores for analysis"""
        return self.vectorstore.similarity_search_with_score(
            query, k=self.config.top_k
        )


class SimpleReranker:
    """
    Simple reranker using cross-encoder similarity scoring.
    In production: use Cohere Rerank API or a cross-encoder model.
    Here: use a simple overlap-based scoring for demonstration.
    """

    def rerank(self, query: str, documents: List[Document],
               top_k: int = 3) -> List[Document]:
        """
        Score documents by relevance to query.
        Production: replace with cross-encoder model or Cohere Rerank API.
        """
        query_words  = set(query.lower().split())
        scored_docs  = []

        for doc in documents:
            doc_words   = set(doc.page_content.lower().split())
            # Jaccard similarity as simple relevance proxy
            intersection = len(query_words & doc_words)
            union         = len(query_words | doc_words)
            score         = intersection / union if union > 0 else 0

            # Boost docs with query words in first 100 chars (likely topic sentence)
            preview = doc.page_content[:100].lower()
            boost   = sum(1 for w in query_words if w in preview) * 0.1
            score  += boost

            scored_docs.append((score, doc))

        scored_docs.sort(key=lambda x: x[0], reverse=True)
        return [doc for _, doc in scored_docs[:top_k]]


# ── chain.py ─────────────────────────────────────────────────
from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain.memory import ConversationBufferWindowMemory
from langchain.schema import HumanMessage, AIMessage
from langchain.callbacks.streaming_stdout import StreamingStdOutCallbackHandler
from typing import List, Dict, Any, Generator
import time


class PDFChatChain:
    """
    RAG chain for PDF Q&A with conversation memory.

    Features:
    - Hybrid retrieval (dense + BM25)
    - Reranking for precision
    - Conversation history (last 5 turns)
    - Source citation
    - Streaming responses
    - Latency tracking
    """

    def __init__(self, retriever: HybridRetriever,
                 reranker: SimpleReranker,
                 config: PDFChatbotConfig):
        self.retriever = retriever
        self.reranker  = reranker
        self.config    = config

        self.llm = ChatOpenAI(
            model=config.llm_model,
            temperature=config.temperature,
            streaming=True,
        )

        self.memory = ConversationBufferWindowMemory(
            k=5,                      # Keep last 5 conversation turns
            return_messages=True,
            memory_key="chat_history"
        )

        self.prompt = ChatPromptTemplate.from_messages([
            ("system", config.system_prompt),
            MessagesPlaceholder(variable_name="chat_history"),
            ("human", """Context from documents:
{context}

Question: {question}

Instructions:
- Answer based on the context above
- Cite sources as [Source: filename, Page: N]
- If context is insufficient, say so clearly"""),
        ])

        self.conversation_log = []

    def format_context(self, docs: List) -> str:
        """Format retrieved documents into context string"""
        context_parts = []
        for i, doc in enumerate(docs, 1):
            source   = doc.metadata.get("source_file", "Unknown")
            page     = doc.metadata.get("page_num", "?")
            content  = doc.page_content.strip()
            context_parts.append(
                f"[Document {i} | Source: {source} | Page: {page}]\n{content}"
            )
        return "\n\n---\n\n".join(context_parts)

    def ask(self, question: str) -> Dict[str, Any]:
        """
        Process a question and return answer with sources and metrics.
        """
        start_time = time.time()

        # 1. Retrieve
        retrieved_docs = self.retriever.retrieve(question)

        # 2. Rerank
        reranked_docs = self.reranker.rerank(
            question, retrieved_docs, top_k=self.config.rerank_top_k
        )

        # 3. Format context
        context = self.format_context(reranked_docs)

        # 4. Get chat history
        history = self.memory.chat_memory.messages

        # 5. Build and run chain
        messages = self.prompt.format_messages(
            chat_history=history,
            context=context,
            question=question
        )

        response    = self.llm.invoke(messages)
        answer      = response.content
        latency_ms  = (time.time() - start_time) * 1000

        # 6. Update memory
        self.memory.save_context(
            {"input":  question},
            {"output": answer}
        )

        # 7. Extract sources
        sources = [
            {
                "file":    doc.metadata.get("source_file", "Unknown"),
                "page":    doc.metadata.get("page_num", "?"),
                "preview": doc.page_content[:150] + "..."
            }
            for doc in reranked_docs
        ]

        result = {
            "question":       question,
            "answer":         answer,
            "sources":        sources,
            "n_retrieved":    len(retrieved_docs),
            "n_after_rerank": len(reranked_docs),
            "latency_ms":     round(latency_ms, 1),
            "context":        context,
        }

        self.conversation_log.append(result)
        return result

    def reset_memory(self):
        """Clear conversation history"""
        self.memory.clear()
        print("Conversation history cleared")


# ── evaluation.py ────────────────────────────────────────────
from typing import List, Dict
import numpy as np


class RAGEvaluator:
    """
    Evaluation framework for the PDF Chatbot RAG system.

    Metrics:
    1. Faithfulness:      Does answer stay true to retrieved context?
    2. Answer Relevance:  How relevant is the answer to the question?
    3. Context Precision: Are retrieved docs actually relevant to the question?
    4. Context Recall:    Are all relevant docs being retrieved?

    Production: use the RAGAS framework (pip install ragas)
    Here: simplified implementations for demonstration
    """

    def __init__(self, chain: PDFChatChain):
        self.chain = chain
        self.results: List[Dict] = []

    def evaluate_faithfulness(self, answer: str, context: str) -> float:
        """
        Checks if answer claims are supported by context.
        Production: use NLI model or LLM-as-judge
        Simplified: sentence overlap ratio
        """
        answer_sentences  = [s.strip() for s in answer.split('.') if s.strip()]
        context_lower     = context.lower()

        supported = 0
        for sentence in answer_sentences:
            if len(sentence) < 20:
                continue
            # Check if key words from the sentence appear in context
            key_words = [w for w in sentence.lower().split()
                        if len(w) > 4]
            if not key_words:
                continue
            overlap = sum(1 for w in key_words if w in context_lower)
            if overlap / len(key_words) > 0.4:
                supported += 1

        n_sentences = max(len(answer_sentences), 1)
        return min(supported / n_sentences, 1.0)

    def evaluate_answer_relevance(self, question: str, answer: str) -> float:
        """
        How well does the answer address the question?
        Simplified: word overlap between question and answer
        """
        q_words = set(question.lower().split())
        a_words = set(answer.lower().split())

        q_words = {w for w in q_words if len(w) > 3}
        a_words = {w for w in a_words if len(w) > 3}

        if not q_words:
            return 0.5

        overlap = len(q_words & a_words)
        return min(overlap / len(q_words) * 1.5, 1.0)

    def evaluate_context_precision(self, question: str,
                                   sources: List[Dict]) -> float:
        """
        What fraction of retrieved documents are actually relevant?
        """
        if not sources:
            return 0.0

        q_words   = set(question.lower().split())
        relevant  = 0

        for source in sources:
            preview_words = set(source["preview"].lower().split())
            overlap = len(q_words & preview_words)
            if overlap > 2:
                relevant += 1

        return relevant / len(sources)

    def run_evaluation(self, test_questions: List[str]) -> Dict:
        """
        Run full evaluation on a set of test questions.
        Returns aggregate metrics.
        """
        print("Running RAG Evaluation")
        print("=" * 45)

        all_faithfulness   = []
        all_relevance      = []
        all_precision      = []
        all_latencies      = []

        for i, question in enumerate(test_questions, 1):
            print(f"  Q{i}: {question[:60]}...")
            result = self.chain.ask(question)

            f = self.evaluate_faithfulness(result["answer"], result["context"])
            r = self.evaluate_answer_relevance(result["question"], result["answer"])
            p = self.evaluate_context_precision(result["question"], result["sources"])

            all_faithfulness.append(f)
            all_relevance.append(r)
            all_precision.append(p)
            all_latencies.append(result["latency_ms"])

            print(f"    Faithfulness: {f:.2f} | "
                  f"Relevance: {r:.2f} | "
                  f"Precision: {p:.2f} | "
                  f"Latency: {result['latency_ms']:.0f}ms")

            self.results.append({
                "question":       question,
                "answer":         result["answer"],
                "faithfulness":   f,
                "relevance":      r,
                "precision":      p,
                "latency_ms":     result["latency_ms"],
            })

        summary = {
            "n_questions":          len(test_questions),
            "avg_faithfulness":     np.mean(all_faithfulness),
            "avg_relevance":        np.mean(all_relevance),
            "avg_precision":        np.mean(all_precision),
            "avg_latency_ms":       np.mean(all_latencies),
            "p95_latency_ms":       np.percentile(all_latencies, 95),
            "overall_score":        np.mean([
                np.mean(all_faithfulness),
                np.mean(all_relevance),
                np.mean(all_precision)
            ])
        }

        print(f"\nEvaluation Summary:")
        print(f"  Avg Faithfulness:  {summary['avg_faithfulness']:.3f}")
        print(f"  Avg Relevance:     {summary['avg_relevance']:.3f}")
        print(f"  Avg Precision:     {summary['avg_precision']:.3f}")
        print(f"  Overall Score:     {summary['overall_score']:.3f}")
        print(f"  Avg Latency:       {summary['avg_latency_ms']:.0f}ms")
        print(f"  P95 Latency:       {summary['p95_latency_ms']:.0f}ms")

        return summary


# ── app.py (Streamlit UI) ────────────────────────────────────
STREAMLIT_APP = '''
import streamlit as st
from ingestion import DocumentIngestionPipeline
from retrieval import HybridRetriever, SimpleReranker
from chain import PDFChatChain
from config import PDFChatbotConfig
import tempfile
import os

st.set_page_config(
    page_title="PDF Chatbot",
    page_icon="📚",
    layout="wide"
)

st.title("📚 PDF Chatbot")
st.caption("Upload PDFs and chat with your documents using AI")

config = PDFChatbotConfig()

# Initialize session state
if "chain" not in st.session_state:
    st.session_state.chain = None
if "messages" not in st.session_state:
    st.session_state.messages = []

# Sidebar: PDF upload
with st.sidebar:
    st.header("📄 Document Upload")
    uploaded_files = st.file_uploader(
        "Upload PDF files",
        type="pdf",
        accept_multiple_files=True
    )

    if uploaded_files and st.button("Process Documents", type="primary"):
        with st.spinner("Processing documents..."):
            # Save to temp dir
            temp_dir = tempfile.mkdtemp()
            for f in uploaded_files:
                path = os.path.join(temp_dir, f.name)
                with open(path, "wb") as out:
                    out.write(f.getvalue())

            # Ingest
            pipeline    = DocumentIngestionPipeline(config)
            vectorstore = pipeline.ingest(temp_dir)

            # Build chain
            retriever   = HybridRetriever(vectorstore, config)
            reranker    = SimpleReranker()
            chain       = PDFChatChain(retriever, reranker, config)

            st.session_state.chain    = chain
            st.session_state.messages = []
        st.success(f"✓ {len(uploaded_files)} files processed!")

    if st.session_state.chain:
        if st.button("Clear Conversation"):
            st.session_state.chain.reset_memory()
            st.session_state.messages = []

# Main chat area
for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.write(message["content"])
        if message.get("sources"):
            with st.expander("📎 Sources"):
                for s in message["sources"]:
                    st.caption(f"**{s[\'file\']}** — Page {s[\'page\']}")
                    st.text(s["preview"])

if question := st.chat_input("Ask about your documents..."):
    if not st.session_state.chain:
        st.warning("Please upload and process documents first!")
    else:
        st.session_state.messages.append(
            {"role": "user", "content": question}
        )
        with st.chat_message("user"):
            st.write(question)

        with st.chat_message("assistant"):
            with st.spinner("Searching documents..."):
                result = st.session_state.chain.ask(question)

            st.write(result["answer"])

            col1, col2, col3 = st.columns(3)
            col1.metric("Retrieved", result["n_retrieved"])
            col2.metric("After Rerank", result["n_after_rerank"])
            col3.metric("Latency", f"{result['latency_ms']:.0f}ms")

            if result["sources"]:
                with st.expander("📎 Sources"):
                    for s in result["sources"]:
                        st.caption(f"**{s[\'file\']}** — Page {s[\'page\']}")
                        st.text(s["preview"])

        st.session_state.messages.append({
            "role": "assistant",
            "content": result["answer"],
            "sources": result["sources"]
        })
'''

print("Project 1: PDF Chatbot — Architecture and Code Complete")
print("=" * 60)
print("Components:")
print("  ✓ config.py        — Centralized configuration")
print("  ✓ ingestion.py     — Load, clean, chunk, embed PDFs")
print("  ✓ retrieval.py     — Hybrid dense+BM25 retrieval + reranking")
print("  ✓ chain.py         — RAG chain with memory and streaming")
print("  ✓ evaluation.py    — Faithfulness, relevance, precision metrics")
print("  ✓ app.py           — Streamlit UI")
print("\nDeploy: streamlit run app.py")
print("Tech stack: LangChain + ChromaDB + OpenAI + BM25 + Streamlit")
```

### Project 2: AI Research Assistant

### Architecture

```py
User Query
    ↓
Query Decomposer (LLM) → [Sub-queries]
    ↓
Parallel Retrieval:
  ├── Web Search (Tavily/SerpAPI)
  ├── ArXiv Papers
  ├── Wikipedia
  └── Custom Document Store
    ↓
Source Aggregator + Deduplication
    ↓
Evidence Synthesizer (LLM)
    ↓
Structured Research Report
    ↓
Citation Manager
 # research_assistant/main.py

from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langchain_community.tools import WikipediaQueryRun, ArxivQueryRun
from langchain_community.utilities import WikipediaAPIWrapper, ArxivAPIWrapper
from langchain.schema import Document
from typing import List, Dict, Any
from dataclasses import dataclass
import asyncio
import json
import re
import time


@dataclass
class ResearchSource:
    """Represents a single retrieved source"""
    source_type:  str          # "arxiv", "wikipedia", "web", "document"
    title:        str
    content:      str
    url:          str = ""
    authors:      List[str] = None
    date:         str = ""
    relevance:    float = 0.0
    citation_key: str = ""

    def __post_init__(self):
        if self.authors is None:
            self.authors = []
        if not self.citation_key:
            # Generate citation key from title
            words = self.title.split()[:3]
            self.citation_key = "_".join(w.lower() for w in words)


class QueryDecomposer:
    """
    Breaks a complex research question into focused sub-queries.
    Each sub-query targets a specific aspect of the main question.
    """

    def __init__(self, llm: ChatOpenAI):
        self.llm = llm
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", """You are a research query decomposer.
Break the main research question into 3-5 focused sub-queries.
Each sub-query should target a specific aspect: definitions, mechanisms,
applications, comparisons, recent developments, or limitations.

Return ONLY a JSON array of strings. Example:
["What is X?", "How does X work?", "What are applications of X?"]"""),
            ("human", "Main question: {question}")
        ])

    def decompose(self, question: str) -> List[str]:
        """Break main question into focused sub-queries"""
        response = self.llm.invoke(
            self.prompt.format_messages(question=question)
        )

        try:
            # Parse JSON array from response
            content = response.content.strip()
            # Handle code blocks
            content = re.sub(r'```json\n?|\n?```', '', content)
            sub_queries = json.loads(content)

            if not isinstance(sub_queries, list):
                return [question]

            print(f"  Decomposed into {len(sub_queries)} sub-queries:")
            for i, q in enumerate(sub_queries, 1):
                print(f"    {i}. {q}")

            return sub_queries

        except (json.JSONDecodeError, Exception) as e:
            print(f"  Decomposition failed ({e}), using original query")
            return [question]


class MultiSourceRetriever:
    """
    Retrieves information from multiple sources in parallel.
    Sources: Wikipedia, ArXiv, custom documents
    """

    def __init__(self):
        # Wikipedia tool
        self.wiki_tool = WikipediaQueryRun(
            api_wrapper=WikipediaAPIWrapper(
                top_k_results=3,
                doc_content_chars_max=2000
            )
        )

        # ArXiv tool
        self.arxiv_tool = ArxivQueryRun(
            api_wrapper=ArxivAPIWrapper(
                top_k_results=3,
                ARXIV_MAX_QUERY_LENGTH=300,
                load_max_docs=3,
                load_all_available_meta=True,
                doc_content_chars_max=2000
            )
        )

        self.source_stats = {
            "wikipedia": 0, "arxiv": 0,
            "web": 0, "errors": 0
        }

    def search_wikipedia(self, query: str) -> List[ResearchSource]:
        """Search Wikipedia for the query"""
        try:
            result = self.wiki_tool.run(query)
            if not result or "No good Wikipedia Search Result" in result:
                return []

            return [ResearchSource(
                source_type="wikipedia",
                title=f"Wikipedia: {query}",
                content=result[:2000],
                url=f"https://en.wikipedia.org/wiki/{query.replace(' ', '_')}",
            )]
        except Exception as e:
            self.source_stats["errors"] += 1
            return []

    def search_arxiv(self, query: str) -> List[ResearchSource]:
        """Search ArXiv for academic papers"""
        try:
            result = self.arxiv_tool.run(query)
            if not result:
                return []

            # Parse multiple papers from result
            papers = result.split("\n\n")
            sources = []

            for paper_text in papers[:3]:
                if not paper_text.strip():
                    continue
                sources.append(ResearchSource(
                    source_type="arxiv",
                    title=f"ArXiv: {query}",
                    content=paper_text[:2000],
                    url="https://arxiv.org",
                    authors=["ArXiv Authors"],
                ))

            self.source_stats["arxiv"] += len(sources)
            return sources

        except Exception as e:
            self.source_stats["errors"] += 1
            return []

    def retrieve_all(self, sub_queries: List[str]) -> List[ResearchSource]:
        """Retrieve from all sources for all sub-queries"""
        all_sources = []

        for query in sub_queries:
            print(f"  Searching: '{query[:50]}...'")

            wiki_results  = self.search_wikipedia(query)
            arxiv_results = self.search_arxiv(query)

            all_sources.extend(wiki_results)
            all_sources.extend(arxiv_results)

        # Deduplicate by content similarity
        unique     = []
        seen_strs  = set()
        for source in all_sources:
            key = source.content[:100]
            if key not in seen_strs:
                seen_strs.add(key)
                unique.append(source)

        print(f"  Retrieved {len(unique)} unique sources from "
              f"{len(all_sources)} total")
        return unique


class ResearchSynthesizer:
    """
    Synthesizes multiple sources into a structured research report.
    """

    def __init__(self, llm: ChatOpenAI):
        self.llm = llm
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", """You are an expert research synthesizer.
Create a comprehensive, well-structured research report from the provided
sources. The report should be objective, cite sources, and cover:
1. Overview / Definition
2. Key Mechanisms / How it Works
3. Important Findings
4. Current Applications
5. Limitations and Open Questions
6. Summary

Cite sources as [Source N] inline. Be thorough but concise."""),
            ("human", """Research Question: {question}

Retrieved Sources:
{sources_text}

Write a comprehensive research report:""")
        ])

    def format_sources(self, sources: List[ResearchSource]) -> str:
        """Format sources for the prompt"""
        formatted = []
        for i, s in enumerate(sources, 1):
            formatted.append(
                f"[Source {i}] {s.source_type.upper()}: {s.title}\n"
                f"{s.content[:500]}\n"
            )
        return "\n---\n".join(formatted)

    def synthesize(self, question: str,
                   sources: List[ResearchSource]) -> Dict[str, Any]:
        """Generate research report from sources"""
        if not sources:
            return {
                "question":    question,
                "report":      "No sources found to synthesize.",
                "sources":     [],
                "n_sources":   0,
            }

        sources_text = self.format_sources(sources[:10])

        response = self.llm.invoke(
            self.prompt.format_messages(
                question=question,
                sources_text=sources_text
            )
        )

        return {
            "question":       question,
            "report":         response.content,
            "sources":        [
                {
                    "idx":   i+1,
                    "type":  s.source_type,
                    "title": s.title,
                    "url":   s.url,
                }
                for i, s in enumerate(sources[:10])
            ],
            "n_sources":      len(sources),
        }


class AIResearchAssistant:
    """
    Complete AI Research Assistant.
    Query → Decompose → Multi-source Retrieve → Synthesize → Report
    """

    def __init__(self, model: str = "gpt-4o-mini"):
        self.llm         = ChatOpenAI(model=model, temperature=0.1)
        self.decomposer  = QueryDecomposer(self.llm)
        self.retriever   = MultiSourceRetriever()
        self.synthesizer = ResearchSynthesizer(self.llm)

    def research(self, question: str) -> Dict[str, Any]:
        """
        Complete research pipeline for a question.
        Returns structured research report with sources.
        """
        print(f"\nResearching: {question}")
        print("=" * 55)
        start = time.time()

        # Step 1: Decompose
        print("\nStep 1: Query Decomposition")
        sub_queries = self.decomposer.decompose(question)

        # Step 2: Multi-source retrieval
        print("\nStep 2: Multi-Source Retrieval")
        sources = self.retriever.retrieve_all(sub_queries)

        # Step 3: Synthesis
        print("\nStep 3: Synthesis")
        result = self.synthesizer.synthesize(question, sources)

        result["processing_time_s"] = round(time.time() - start, 2)
        result["sub_queries"]       = sub_queries

        print(f"\nResearch complete in {result['processing_time_s']}s")
        print(f"Sources used: {result['n_sources']}")

        return result


# ── Demo usage ───────────────────────────────────────────────
def demo_research_assistant():
    """Demonstrate the Research Assistant"""
    print("=" * 60)
    print("  AI RESEARCH ASSISTANT DEMO")
    print("=" * 60)

    # NOTE: Requires OPENAI_API_KEY environment variable
    # assistant = AIResearchAssistant(model="gpt-4o-mini")
    # result = assistant.research(
    #     "What are the key advantages and limitations of RAG "
    #     "compared to fine-tuning for LLM adaptation?"
    # )
    # print("\nRESEARCH REPORT:")
    # print(result["report"])

    print("\nResearch Assistant Architecture:")
    print("  1. User submits research question")
    print("  2. QueryDecomposer breaks it into 3-5 focused sub-queries")
    print("  3. MultiSourceRetriever searches:")
    print("     - Wikipedia (encyclopedic background)")
    print("     - ArXiv (cutting-edge papers)")
    print("     - Web (current news, blogs)")
    print("     - Custom docs (your knowledge base)")
    print("  4. Sources deduplicated and ranked by relevance")
    print("  5. ResearchSynthesizer writes structured report with citations")
    print("  6. Report returned with full source list")

demo_research_assistant()
```

### Project 3: Multi-Agent Content Creation System

### Architecture

```py
User Brief
    ↓
Orchestrator Agent (LangGraph)
    ↓
    ├── Research Agent → [facts, data, sources]
    ├── Outline Agent  → [structured outline]
    ├── Writer Agent   → [draft content]
    ├── Editor Agent   → [refined content]
    └── SEO Agent      → [optimized content]
    ↓
Final Content Package
 # content_creation/graph.py

from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langgraph.graph import StateGraph, END
from langgraph.checkpoint.memory import MemorySaver
from typing import TypedDict, List, Dict, Optional, Annotated
import operator
import json
import re


# ── State Definition ──────────────────────────────────────────
class ContentState(TypedDict):
    """
    Shared state flowing through the content creation graph.
    Each agent reads from and writes to this state.
    """
    # Input
    topic:          str
    content_type:   str        # "blog", "linkedin", "email", "report"
    target_audience: str
    tone:           str        # "professional", "casual", "technical"
    word_count:     int

    # Pipeline stages
    research:       str        # Research findings
    outline:        str        # Content structure
    draft:          str        # Initial draft
    edited_content: str        # After editing
    final_content:  str        # SEO optimized

    # Metadata
    keywords:       List[str]  # SEO keywords
    messages:       List[str]  # Agent communication log
    errors:         List[str]  # Error tracking
    current_step:   str        # Track progress


# ── Individual Agents ─────────────────────────────────────────
class ContentAgents:
    """Collection of specialized content creation agents"""

    def __init__(self, model: str = "gpt-4o-mini"):
        self.llm = ChatOpenAI(model=model, temperature=0.7)

    def research_agent(self, state: ContentState) -> ContentState:
        """
        Research Agent: gathers facts, statistics, examples
        about the topic for the content.
        """
        prompt = ChatPromptTemplate.from_messages([
            ("system", """You are a research specialist.
Gather key facts, statistics, examples, and insights for content creation.
Be specific and cite data when possible.
Focus on what would be most valuable for {content_type} content
targeting {target_audience}."""),
            ("human", """Research topic: {topic}

Provide:
1. Key facts and statistics (with approximate data)
2. Important trends or developments
3. Relevant examples or case studies
4. Expert perspectives or common viewpoints
5. Potential angles or hooks for the content

Keep it comprehensive but focused.""")
        ])

        response = self.llm.invoke(prompt.format_messages(
            topic=state["topic"],
            content_type=state["content_type"],
            target_audience=state["target_audience"]
        ))

        state["research"]      = response.content
        state["current_step"]  = "research_complete"
        state["messages"].append("✓ Research Agent: completed research")
        return state

    def outline_agent(self, state: ContentState) -> ContentState:
        """
        Outline Agent: creates a structured content outline
        based on research findings.
        """
        prompt = ChatPromptTemplate.from_messages([
            ("system", """You are a content strategist.
Create a compelling, well-structured outline for {content_type} content.
The outline should flow naturally and engage {target_audience}.
Tone should be {tone}."""),
            ("human", """Topic: {topic}
Target word count: {word_count}

Research findings:
{research}

Create a detailed outline with:
- Compelling headline/title options (3 variations)
- Introduction hook
- Main sections with subpoints
- Conclusion/CTA
- Key messages to emphasize

Format as structured markdown.""")
        ])

        response = self.llm.invoke(prompt.format_messages(
            topic=state["topic"],
            content_type=state["content_type"],
            target_audience=state["target_audience"],
            tone=state["tone"],
            word_count=state["word_count"],
            research=state["research"][:1500]
        ))

        state["outline"]       = response.content
        state["current_step"]  = "outline_complete"
        state["messages"].append("✓ Outline Agent: structure created")
        return state

    def writer_agent(self, state: ContentState) -> ContentState:
        """
        Writer Agent: produces the initial draft following the outline.
        """
        prompt = ChatPromptTemplate.from_messages([
            ("system", """You are an expert content writer.
Write engaging, high-quality {content_type} content.
Target audience: {target_audience}
Tone: {tone}
Match the specified word count closely."""),
            ("human", """Topic: {topic}
Target word count: {word_count} words

Outline:
{outline}

Research to draw from:
{research}

Write the complete {content_type}. Make it:
- Engaging from the first sentence
- Data-driven where appropriate
- Clear and accessible
- Actionable for the reader
- Exactly ~{word_count} words""")
        ])

        response = self.llm.invoke(prompt.format_messages(
            topic=state["topic"],
            content_type=state["content_type"],
            target_audience=state["target_audience"],
            tone=state["tone"],
            word_count=state["word_count"],
            outline=state["outline"],
            research=state["research"][:1500]
        ))

        state["draft"]         = response.content
        state["current_step"]  = "draft_complete"
        word_count_actual = len(response.content.split())
        state["messages"].append(
            f"✓ Writer Agent: {word_count_actual} words written"
        )
        return state

    def editor_agent(self, state: ContentState) -> ContentState:
        """
        Editor Agent: reviews and improves the draft for
        clarity, flow, accuracy, and engagement.
        """
        prompt = ChatPromptTemplate.from_messages([
            ("system", """You are a senior content editor.
Improve the draft for quality, clarity, and impact.
Maintain the {tone} tone for {target_audience}.
Do NOT significantly change the length."""),
            ("human", """Edit this {content_type} draft:

DRAFT:
{draft}

Improve:
1. Opening hook — make it irresistible
2. Flow and transitions between sections
3. Clarity of complex explanations
4. Strengthen weak arguments with examples
5. Ensure conclusion has a clear takeaway/CTA
6. Fix any repetition or awkward phrasing

Return the complete edited version.""")
        ])

        response = self.llm.invoke(prompt.format_messages(
            content_type=state["content_type"],
            tone=state["tone"],
            target_audience=state["target_audience"],
            draft=state["draft"]
        ))

        state["edited_content"] = response.content
        state["current_step"]   = "editing_complete"
        state["messages"].append("✓ Editor Agent: draft refined")
        return state

    def seo_agent(self, state: ContentState) -> ContentState:
        """
        SEO Agent: optimizes content for search visibility
        and extracts keywords.
        """
        prompt = ChatPromptTemplate.from_messages([
            ("system", """You are an SEO content specialist.
Optimize the content for search engines while keeping it natural.
Return a JSON with: optimized_content and keywords array."""),
            ("human", """Topic: {topic}
Content type: {content_type}

Content to optimize:
{edited_content}

Return JSON with:
{{
  "optimized_content": "the full optimized content here",
  "keywords": ["keyword1", "keyword2", ...],
  "meta_description": "150-char meta description",
  "improvements_made": ["improvement 1", "improvement 2"]
}}

Optimize:
- Natural keyword placement in title, headers, first paragraph
- Internal link opportunities noted with [LINK: topic]
- Image alt text suggestions noted with [IMG: description]
- Maintain readability score > 60 (Flesch)""")
        ])

        response = self.llm.invoke(prompt.format_messages(
            topic=state["topic"],
            content_type=state["content_type"],
            edited_content=state["edited_content"]
        ))

        try:
            content = response.content.strip()
            content = re.sub(r'```json\n?|\n?```', '', content)
            result  = json.loads(content)

            state["final_content"] = result.get(
                "optimized_content", state["edited_content"]
            )
            state["keywords"]      = result.get("keywords", [])
            improvements           = result.get("improvements_made", [])
        except (json.JSONDecodeError, Exception):
            state["final_content"] = state["edited_content"]
            state["keywords"]      = []
            improvements           = []

        state["current_step"] = "seo_complete"
        state["messages"].append(
            f"✓ SEO Agent: {len(state['keywords'])} keywords identified, "
            f"{len(improvements)} improvements made"
        )
        return state


# ── LangGraph Workflow ────────────────────────────────────────
class ContentCreationGraph:
    """
    Multi-agent content creation workflow using LangGraph.
    Each node is a specialized agent.
    State flows sequentially through the graph.
    """

    def __init__(self, model: str = "gpt-4o-mini"):
        self.agents   = ContentAgents(model=model)
        self.workflow = self._build_graph()

    def _build_graph(self) -> StateGraph:
        """Build the agent workflow graph"""
        graph = StateGraph(ContentState)

        # Add nodes (agents)
        graph.add_node("research", self.agents.research_agent)
        graph.add_node("outline",  self.agents.outline_agent)
        graph.add_node("write",    self.agents.writer_agent)
        graph.add_node("edit",     self.agents.editor_agent)
        graph.add_node("seo",      self.agents.seo_agent)

        # Add edges (workflow)
        graph.set_entry_point("research")
        graph.add_edge("research", "outline")
        graph.add_edge("outline",  "write")
        graph.add_edge("write",    "edit")
        graph.add_edge("edit",     "seo")
        graph.add_edge("seo",      END)

        # Compile with memory for checkpointing
        memory = MemorySaver()
        return graph.compile(checkpointer=memory)

    def create_content(self, topic: str, content_type: str = "blog",
                       target_audience: str = "professionals",
                       tone: str = "professional",
                       word_count: int = 800) -> Dict:
        """
        Run the full content creation pipeline.
        Returns complete content package.
        """
        # Initial state
        initial_state: ContentState = {
            "topic":            topic,
            "content_type":     content_type,
            "target_audience":  target_audience,
            "tone":             tone,
            "word_count":       word_count,
            "research":         "",
            "outline":          "",
            "draft":            "",
            "edited_content":   "",
            "final_content":    "",
            "keywords":         [],
            "messages":         [],
            "errors":           [],
            "current_step":     "starting",
        }

        config = {"configurable": {"thread_id": "content_001"}}

        print(f"\nContent Creation Pipeline: {topic}")
        print("=" * 55)

        # Run graph
        import time
        start = time.time()
        final_state = self.workflow.invoke(initial_state, config)
        elapsed     = time.time() - start

        # Print agent messages
        print("\nAgent Progress:")
        for msg in final_state["messages"]:
            print(f"  {msg}")

        # Return content package
        return {
            "topic":          topic,
            "content_type":   content_type,
            "final_content":  final_state["final_content"],
            "keywords":       final_state["keywords"],
            "word_count":     len(final_state["final_content"].split()),
            "research":       final_state["research"][:500] + "...",
            "outline":        final_state["outline"],
            "processing_time": round(elapsed, 2),
            "agent_log":      final_state["messages"],
        }


# ── Demo ─────────────────────────────────────────────────────
print("Project 3: Multi-Agent Content Creation System")
print("=" * 60)
print("\nGraph Structure:")
print("  research → outline → write → edit → seo → END")
print("\nAgents:")
print("  Research Agent:  Gathers facts, data, examples")
print("  Outline Agent:   Creates content structure")
print("  Writer Agent:    Produces initial draft")
print("  Editor Agent:    Refines for quality and flow")
print("  SEO Agent:       Optimizes for search visibility")
print("\nFeatures:")
print("  ✓ LangGraph state management")
print("  ✓ Checkpointing for resumability")
print("  ✓ Modular agent design (swap any agent)")
print("  ✓ Full content package output")
print("  ✓ Multi-format support (blog, LinkedIn, email, report)")

# Sample usage (requires API key):
# graph = ContentCreationGraph()
# result = graph.create_content(
#     topic="The Future of RAG in Enterprise AI",
#     content_type="blog",
#     target_audience="AI engineers and tech leaders",
#     tone="professional",
#     word_count=1000
# )
# print(result["final_content"])
```

### Project 4: Code Review AI Agent

```py
# code_review_agent/agent.py

from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langchain.tools import tool
from langchain.agents import create_tool_calling_agent, AgentExecutor
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import ast
import re
import json


# ── Structured Output Models ──────────────────────────────────
class CodeIssue(BaseModel):
    """Represents a single code issue found during review"""
    severity:       str   # "critical", "high", "medium", "low", "info"
    category:       str   # "bug", "security", "performance", "style", "logic"
    line_numbers:   List[int]
    description:    str
    suggestion:     str
    code_fix:       Optional[str] = None


class CodeReviewReport(BaseModel):
    """Complete code review report"""
    overall_score:     int              # 0-100
    summary:           str
    issues:            List[CodeIssue]
    strengths:         List[str]
    critical_count:    int
    high_count:        int
    medium_count:      int
    estimated_fix_time: str            # "30 minutes", "2 hours", etc.
    approved:          bool             # Would you approve this PR?


# ── Code Analysis Tools ───────────────────────────────────────
@tool
def analyze_python_syntax(code: str) -> str:
    """
    Analyzes Python code for syntax errors using the AST module.
    Returns syntax validity and any parse errors found.
    """
    try:
        tree = ast.parse(code)
        n_functions = sum(1 for _ in ast.walk(tree)
                         if isinstance(_, ast.FunctionDef))
        n_classes   = sum(1 for _ in ast.walk(tree)
                         if isinstance(_, ast.ClassDef))
        n_imports   = sum(1 for _ in ast.walk(tree)
                         if isinstance(_, (ast.Import, ast.ImportFrom)))

        return json.dumps({
            "syntax_valid":  True,
            "n_functions":   n_functions,
            "n_classes":     n_classes,
            "n_imports":     n_imports,
            "message":       "Code parsed successfully"
        })
    except SyntaxError as e:
        return json.dumps({
            "syntax_valid": False,
            "error":        str(e),
            "line":         e.lineno,
            "message":      f"Syntax error at line {e.lineno}: {e.msg}"
        })


@tool
def check_security_patterns(code: str) -> str:
    """
    Scans code for common security vulnerabilities and anti-patterns.
    Checks for SQL injection, hardcoded credentials, unsafe functions, etc.
    """
    security_patterns = {
        "sql_injection":        r"execute\(['\"].*\+|f['\"].*SELECT|f['\"].*INSERT",
        "hardcoded_password":   r"password\s*=\s*['\"][^'\"]{4,}['\"]",
        "hardcoded_token":      r"(api_key|token|secret)\s*=\s*['\"][^'\"]{10,}['\"]",
        "shell_injection":      r"os\.system\(|subprocess\.call\([^)]*shell=True",
        "pickle_unsafe":        r"pickle\.loads\(",
        "eval_usage":           r"\beval\s*\(",
        "exec_usage":           r"\bexec\s*\(",
        "debug_breakpoint":     r"import pdb|breakpoint\(\)|pdb\.set_trace",
        "print_debug":          r"print\(['\"]DEBUG|print\(['\"]TEMP",
        "unsafe_yaml":          r"yaml\.load\([^,)]*\)(?!\s*,\s*Loader)",
        "no_ssl_verify":        r"verify\s*=\s*False",
    }

    findings = []
    lines    = code.split('\n')

    for pattern_name, pattern in security_patterns.items():
        for line_num, line in enumerate(lines, 1):
            if re.search(pattern, line, re.IGNORECASE):
                findings.append({
                    "pattern":      pattern_name,
                    "line":         line_num,
                    "code_snippet": line.strip()[:100],
                })

    result = {
        "n_issues":    len(findings),
        "findings":    findings,
        "message":     (f"Found {len(findings)} security concerns"
                       if findings else "No obvious security issues detected")
    }
    return json.dumps(result)


@tool
def check_code_complexity(code: str) -> str:
    """
    Analyzes code complexity metrics: function length, nesting depth,
    parameter count, and identifies potential complexity hotspots.
    """
    lines   = code.split('\n')
    metrics = {
        "total_lines":      len(lines),
        "code_lines":       len([l for l in lines if l.strip() and
                                 not l.strip().startswith('#')]),
        "comment_lines":    len([l for l in lines if l.strip().startswith('#')]),
        "blank_lines":      len([l for l in lines if not l.strip()]),
        "long_functions":   [],
        "deep_nesting":     [],
        "many_params":      [],
    }

    # Find functions and their lengths
    try:
        tree = ast.parse(code)
        for node in ast.walk(tree):
            if isinstance(node, ast.FunctionDef):
                func_lines = (node.end_lineno or node.lineno) - node.lineno
                n_params   = len(node.args.args)

                if func_lines > 50:
                    metrics["long_functions"].append({
                        "name":  node.name,
                        "lines": func_lines,
                        "line":  node.lineno
                    })
                if n_params > 5:
                    metrics["many_params"].append({
                        "name":   node.name,
                        "params": n_params,
                        "line":   node.lineno
                    })
    except SyntaxError:
        metrics["parse_error"] = True

    # Check nesting depth
    max_indent = 0
    for line in lines:
        if line.strip():
            indent = len(line) - len(line.lstrip())
            depth  = indent // 4
            if depth > max_indent:
                max_indent = depth

    metrics["max_nesting_depth"] = max_indent
    if max_indent > 4:
        metrics["deep_nesting"] = [{"depth": max_indent}]

    metrics["message"] = (
        f"Code has {metrics['total_lines']} lines, "
        f"max nesting depth {max_indent}, "
        f"{len(metrics['long_functions'])} long functions"
    )
    return json.dumps(metrics)


@tool
def check_docstrings_and_types(code: str) -> str:
    """
    Checks for documentation quality: missing docstrings,
    type annotations, and README-level documentation.
    """
    issues   = []
    coverage = {"total_functions": 0, "with_docstring": 0, "with_types": 0}

    try:
        tree = ast.parse(code)
        for node in ast.walk(tree):
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                coverage["total_functions"] += 1

                # Check for docstring
                has_docstring = (
                    node.body and
                    isinstance(node.body[0], ast.Expr) and
                    isinstance(node.body[0].value, ast.Constant)
                )
                if has_docstring:
                    coverage["with_docstring"] += 1
                else:
                    issues.append({
                        "type": "missing_docstring",
                        "function": node.name,
                        "line": node.lineno
                    })

                # Check for type annotations
                has_return_type = node.returns is not None
                all_params_typed = all(
                    arg.annotation is not None
                    for arg in node.args.args
                    if arg.arg != 'self'
                )
                if has_return_type and all_params_typed:
                    coverage["with_types"] += 1
                elif node.name != "__init__":
                    issues.append({
                        "type": "missing_types",
                        "function": node.name,
                        "line": node.lineno,
                        "has_return": has_return_type,
                        "all_params": all_params_typed
                    })

    except SyntaxError:
        pass

    if coverage["total_functions"] > 0:
        coverage["docstring_pct"] = round(
            coverage["with_docstring"] / coverage["total_functions"] * 100, 1
        )
        coverage["type_pct"] = round(
            coverage["with_types"] / coverage["total_functions"] * 100, 1
        )

    return json.dumps({
        "issues": issues[:10],
        "coverage": coverage,
        "message": (
            f"{coverage.get('docstring_pct', 0)}% docstring coverage, "
            f"{coverage.get('type_pct', 0)}% type annotation coverage"
        )
    })


class CodeReviewAgent:
    """
    AI Code Review Agent with specialized analysis tools.

    The agent:
    1. Uses tools to gather objective code metrics
    2. Synthesizes findings into a structured review report
    3. Provides actionable, prioritized feedback
    """

    def __init__(self, model: str = "gpt-4o-mini"):
        self.llm = ChatOpenAI(model=model, temperature=0.0)

        self.tools = [
            analyze_python_syntax,
            check_security_patterns,
            check_code_complexity,
            check_docstrings_and_types,
        ]

        self.review_prompt = ChatPromptTemplate.from_messages([
            ("system", """You are an expert code reviewer with 15 years of experience.
You have access to specialized code analysis tools.

Process:
1. Use ALL available tools to analyze the code objectively
2. Synthesize findings into a comprehensive review
3. Return a structured CodeReviewReport

Be specific about line numbers, provide concrete fix suggestions.
Prioritize: Security > Correctness > Performance > Readability > Style"""),
            ("human", """Review this Python code:

```python
{code}
```

```py
Context: {context}
```

```py
Analyze thoroughly using all tools, then provide your complete review."""), ("placeholder", "{agent_scratchpad}") ])
```

```py
self.agent   = create_tool_calling_agent(self.llm, self.tools, self.review_prompt)
    self.executor = AgentExecutor(
        agent=self.agent,
        tools=self.tools,
        verbose=True,
        max_iterations=10,
        handle_parsing_errors=True
    )

def review(self, code: str, context: str = "General Python code") -> Dict[str, Any]:
    """
    Perform a complete code review.
    Returns structured review report.
    """
    print(f"\nCode Review Agent — analyzing code ({len(code)} chars)")
    print("-" * 50)

    result = self.executor.invoke({
        "code":    code,
        "context": context,
    })

    return {
        "code_length":   len(code),
        "n_lines":       len(code.split('\n')),
        "review":        result["output"],
        "context":       context,
    }
```

## ── Demo: Code to Review ─────────────────────────────────────

SAMPLE_CODE_TO_REVIEW = ''' import sqlite3 import pickle import os

password = "admin123" API_KEY = "sk-real-api-key-here-1234567890"

```py
def get_user(username): conn = sqlite3.connect("users.db") cursor = conn.cursor() cursor.execute("SELECT * FROM users WHERE username = '" + username + "'") result = cursor.fetchall() return result
```

```py
def process_data(data, flag1, flag2, flag3, flag4, flag5, flag6): results = [] for item in data: if flag1: for sub in item: if flag2: for x in sub: if flag3: if flag4: if flag5: results.append(x) return results
```

```py
def load_model(path): with open(path, "rb") as f: model = pickle.loads(f.read()) return model
```

```py
def calculate_stats(numbers): total = sum(numbers) avg = total / len(numbers) return avg '''
```

```py
print("Project 4: Code Review AI Agent") print("=" * 60) print("\nCode Analysis Tools:") print(" ✓ analyze_python_syntax — AST-based syntax check") print(" ✓ check_security_patterns — SQL injection, hardcoded creds...") print(" ✓ check_code_complexity — Function length, nesting depth") print(" ✓ check_docstrings_and_types — Documentation coverage") print("\nSample code has these issues:") print(" 🔴 CRITICAL: SQL injection vulnerability") print(" 🔴 CRITICAL: Hardcoded credentials") print(" 🔴 CRITICAL: Unsafe pickle.loads()") print(" 🟡 HIGH: No input validation") print(" 🟡 HIGH: Division by zero risk") print(" 🟠 MEDIUM: 6-level nesting depth") print(" 🟠 MEDIUM: 6 parameters in process_data()") print(" 🟢 LOW: No docstrings or type hints")
```

```py
---

## Project 5: AI Customer Support System

```python
# customer_support/support_system.py

from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langchain.memory import ConversationSummaryBufferMemory
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain.schema import Document
from typing import Dict, Any, List, Optional, Tuple
from enum import Enum
from dataclasses import dataclass, field
import time
import json


class TicketPriority(Enum):
    LOW      = "low"
    MEDIUM   = "medium"
    HIGH     = "high"
    CRITICAL = "critical"


class TicketStatus(Enum):
    OPEN       = "open"
    IN_PROGRESS= "in_progress"
    ESCALATED  = "escalated"
    RESOLVED   = "resolved"
    CLOSED     = "closed"


@dataclass
class SupportTicket:
    """Represents a customer support interaction"""
    ticket_id:      str
    user_id:        str
    issue_type:     str
    priority:       TicketPriority = TicketPriority.MEDIUM
    status:         TicketStatus   = TicketStatus.OPEN
    conversation:   List[Dict]     = field(default_factory=list)
    resolution:     Optional[str]  = None
    escalated_to:   Optional[str]  = None
    created_at:     float          = field(default_factory=time.time)
    resolved_at:    Optional[float]= None
    satisfaction:   Optional[int]  = None   # 1-5 CSAT score

    @property
    def duration_minutes(self) -> float:
        end = self.resolved_at or time.time()
        return (end - self.created_at) / 60


class IntentClassifier:
    """
    Classifies customer intent to route to appropriate handling.
    Uses LLM for classification with a structured output.
    """

    INTENTS = {
        "billing":       "Payment, subscription, invoice questions",
        "technical":     "Product bugs, errors, technical issues",
        "account":       "Login, password, account settings",
        "refund":        "Refund or cancellation requests",
        "complaint":     "Negative feedback, escalation requests",
        "inquiry":       "General product questions",
        "praise":        "Positive feedback",
        "emergency":     "Critical system outage, data loss",
    }

    def __init__(self, llm: ChatOpenAI):
        self.llm    = llm
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", """Classify the customer support message into one intent.
Available intents:
{intents}

Return JSON: {{"intent": "intent_name", "confidence": 0.0-1.0, 
"priority": "low/medium/high/critical", "sentiment": "positive/neutral/negative/angry"}}

Use "critical" priority for: data loss, system outage, security breach.
Use "high" for: payment failures, account locked, service down."""),
            ("human", "Customer message: {message}")
        ])

    def classify(self, message: str) -> Dict[str, Any]:
        """Classify the intent of a customer message"""
        intents_text = "\n".join(
            f"  - {k}: {v}" for k, v in self.INTENTS.items()
        )

        response = self.llm.invoke(self.prompt.format_messages(
            intents=intents_text,
            message=message
        ))

        try:
            content = response.content.strip()
            content = content.replace('```json', '').replace('```', '').strip()
            return json.loads(content)
        except Exception:
            return {
                "intent":     "inquiry",
                "confidence": 0.5,
                "priority":   "medium",
                "sentiment":  "neutral"
            }


class KnowledgeBase:
    """
    Vector store of support articles, FAQs, and documentation.
    """

    SAMPLE_ARTICLES = [
        Document(
            page_content="""How to reset your password:
1. Go to login page and click 'Forgot Password'
2. Enter your registered email address
3. Check your email for the reset link (valid 24 hours)
4. Click the link and create a new password
5. If you don't receive the email, check spam folder
6. Contact support if issues persist: support@company.com""",
            metadata={"category": "account", "title": "Password Reset Guide"}
        ),
        Document(
            page_content="""Refund Policy:
- Full refund within 30 days of purchase, no questions asked
- Pro plans: pro-rated refund after 30 days
- Enterprise: per contract terms
- Digital products once downloaded: no refund
- Process: Go to Account > Billing > Request Refund
- Refund timeline: 5-10 business days to original payment method""",
            metadata={"category": "billing", "title": "Refund Policy"}
        ),
        Document(
            page_content="""Subscription Plans:
Free: 100 API calls/month, basic features, email support
Pro ($29/month): 10,000 API calls/month, all features, priority support
Team ($99/month): 50,000 API calls, 5 seats, phone support
Enterprise: Custom pricing, unlimited calls, dedicated support manager

Upgrade: Account > Billing > Upgrade Plan
Cancel: Account > Billing > Cancel Subscription (immediate or end of period)""",
            metadata={"category": "billing", "title": "Subscription Plans"}
        ),
        Document(
            page_content="""API Rate Limiting:
Error 429 = Rate limit exceeded. 

Solutions:
1. Implement exponential backoff (retry after: 2s, 4s, 8s, 16s)
2. Check your current usage: Account > API > Usage Dashboard
3. Upgrade plan for higher limits
4. Use batch endpoints for bulk operations
5. Cache responses to reduce redundant calls

Rate limits reset every minute (rolling window).""",
            metadata={"category": "technical", "title": "API Rate Limiting"}
        ),
        Document(
            page_content="""Two-Factor Authentication (2FA):
Enable 2FA: Account > Security > Enable 2FA
Supported methods: Authenticator app (Google, Authy), SMS

Locked out of 2FA:
1. Use backup codes (saved during setup)
2. Click 'Use backup code' on login page
3. If codes lost: submit ID verification at support.company.com/verify
4. Identity verification takes 1-3 business days""",
            metadata={"category": "account", "title": "Two-Factor Authentication"}
        ),
    ]

    def __init__(self, embedding_model: str = "text-embedding-3-small"):
        self.embeddings = OpenAIEmbeddings(model=embedding_model)
        self.vectorstore = Chroma.from_documents(
            documents=self.SAMPLE_ARTICLES,
            embedding=self.embeddings,
        )
        print(f"  Knowledge base loaded: {len(self.SAMPLE_ARTICLES)} articles")

    def search(self, query: str, k: int = 2) -> List[Document]:
        """Search knowledge base for relevant articles"""
        return self.vectorstore.similarity_search(query, k=k)


class EscalationEngine:
    """
    Determines when and how to escalate a support ticket.
    """

    ESCALATION_RULES = {
        "emergency_keywords": [
            "data loss", "breach", "hacked", "outage", "down", "critical",
            "urgent", "ASAP", "immediately", "fire"
        ],
        "priority_escalation": {
            TicketPriority.CRITICAL: 0,     # Escalate immediately
            TicketPriority.HIGH:     2,     # Escalate after 2 failed attempts
        },
        "sentiment_escalation": {
            "angry": 1,                      # Escalate after 1 failure
        },
        "max_ai_attempts": 3,               # Max AI responses before escalation
    }

    def should_escalate(self, ticket: SupportTicket,
                        intent_result: Dict,
                        n_attempts: int) -> Tuple[bool, str]:
        """
        Determines if ticket should be escalated to human agent.
        Returns (should_escalate, reason).
        """
        priority  = intent_result.get("priority", "medium")
        sentiment = intent_result.get("sentiment", "neutral")
        message   = " ".join(
            turn["content"] for turn in ticket.conversation
            if turn["role"] == "user"
        ).lower()

        # Rule 1: Emergency keywords
        for kw in self.ESCALATION_RULES["emergency_keywords"]:
            if kw in message:
                return True, f"Emergency keyword detected: '{kw}'"

        # Rule 2: Critical priority — immediate escalation
        if priority == "critical":
            return True, "Critical priority issue"

        # Rule 3: High priority with multiple attempts
        if priority == "high" and n_attempts >= 2:
            return True, "High priority — multiple attempts without resolution"

        # Rule 4: Angry customer
        if sentiment == "angry" and n_attempts >= 1:
            return True, "Customer sentiment: very negative"

        # Rule 5: Too many attempts
        if n_attempts >= self.ESCALATION_RULES["max_ai_attempts"]:
            return True, f"Exceeded {self.ESCALATION_RULES['max_ai_attempts']} AI attempts"

        return False, ""


class AICustomerSupportSystem:
    """
    Complete AI Customer Support System.

    Features:
    - Intent classification and routing
    - RAG over knowledge base for accurate answers
    - Conversation memory (summary-based for long conversations)
    - Automatic escalation rules
    - CSAT collection
    - Ticket management and metrics
    """

    def __init__(self, model: str = "gpt-4o-mini"):
        self.llm        = ChatOpenAI(model=model, temperature=0.3)
        self.classifier = IntentClassifier(self.llm)
        self.kb         = KnowledgeBase()
        self.escalation = EscalationEngine()
        self.tickets:   Dict[str, SupportTicket] = {}
        self.n_attempts: Dict[str, int] = {}

        self.response_prompt = ChatPromptTemplate.from_messages([
            ("system", """You are a helpful, empathetic AI customer support agent.
Your goal: resolve customer issues efficiently and professionally.

Guidelines:
- Be warm, professional, and solution-focused
- Acknowledge the customer's frustration when appropriate
- Provide specific, actionable steps
- Keep responses concise (under 150 words when possible)
- If you cannot resolve the issue, say so honestly
- Always end with "Is there anything else I can help you with?" for resolved issues

Conversation history: {history}
Relevant knowledge base articles: {kb_context}"""),
            ("human", "{message}")
        ])

        self.summary_memory = ConversationSummaryBufferMemory(
            llm=self.llm,
            max_token_limit=500,
            return_messages=False
        )

    def create_ticket(self, user_id: str, initial_message: str) -> SupportTicket:
        """Create a new support ticket"""
        ticket_id = f"TKT-{int(time.time())}-{user_id[:4]}"
        ticket    = SupportTicket(
            ticket_id=ticket_id,
            user_id=user_id,
            issue_type="unknown",
            conversation=[]
        )
        self.tickets[ticket_id]  = ticket
        self.n_attempts[ticket_id] = 0
        return ticket

    def process_message(self, ticket_id: str,
                        message: str) -> Dict[str, Any]:
        """
        Process a customer message and return AI response.
        Handles: classification, RAG retrieval, response generation, escalation.
        """
        ticket = self.tickets.get(ticket_id)
        if not ticket:
            return {"error": "Ticket not found"}

        # Add to conversation
        ticket.conversation.append({"role": "user", "content": message})
        self.n_attempts[ticket_id] += 1
        n = self.n_attempts[ticket_id]

        # Step 1: Classify intent
        intent_result = self.classifier.classify(message)
        ticket.issue_type = intent_result.get("intent", "inquiry")

        # Set priority from classification
        priority_map = {
            "critical": TicketPriority.CRITICAL,
            "high":     TicketPriority.HIGH,
            "medium":   TicketPriority.MEDIUM,
            "low":      TicketPriority.LOW,
        }
        ticket.priority = priority_map.get(
            intent_result.get("priority", "medium"),
            TicketPriority.MEDIUM
        )

        # Step 2: Check escalation
        should_esc, esc_reason = self.escalation.should_escalate(
            ticket, intent_result, n
        )

        if should_esc:
            ticket.status      = TicketStatus.ESCALATED
            ticket.escalated_to = "Human Agent Queue"

            response = (
                f"I understand this is a critical issue. "
                f"I'm immediately connecting you with a senior support specialist "
                f"who can assist you right away. "
                f"Your ticket ID is **{ticket_id}**. "
                f"Expected wait time: 5-10 minutes. "
                f"You'll receive an email confirmation shortly."
            )

            ticket.conversation.append({"role": "assistant", "content": response})

            return {
                "response":       response,
                "ticket_id":      ticket_id,
                "status":         ticket.status.value,
                "escalated":      True,
                "escalation_reason": esc_reason,
                "intent":         intent_result,
            }

        # Step 3: Retrieve from knowledge base
        kb_docs    = self.kb.search(message, k=2)
        kb_context = "\n\n".join(
            f"[Article: {d.metadata.get('title', 'Unknown')}]\n{d.page_content}"
            for d in kb_docs
        )

        # Step 4: Get conversation history (summarized)
        history = self.summary_memory.buffer if hasattr(
            self.summary_memory, 'buffer'
        ) else ""

        # Step 5: Generate response
        messages = self.response_prompt.format_messages(
            history=history,
            kb_context=kb_context if kb_context else "No specific articles found.",
            message=message
        )
        response_obj = self.llm.invoke(messages)
        response     = response_obj.content

        # Step 6: Update memory and ticket
        self.summary_memory.save_context(
            {"input": message}, {"output": response}
        )
        ticket.conversation.append({"role": "assistant", "content": response})
        ticket.status = TicketStatus.IN_PROGRESS

        return {
            "response":     response,
            "ticket_id":    ticket_id,
            "status":       ticket.status.value,
            "escalated":    False,
            "intent":       intent_result,
            "kb_articles":  [d.metadata.get('title') for d in kb_docs],
            "attempt":      n,
        }

    def resolve_ticket(self, ticket_id: str, resolution: str,
                       csat: Optional[int] = None) -> Dict:
        """Mark a ticket as resolved"""
        ticket = self.tickets.get(ticket_id)
        if not ticket:
            return {"error": "Ticket not found"}

        ticket.status       = TicketStatus.RESOLVED
        ticket.resolution   = resolution
        ticket.resolved_at  = time.time()
        ticket.satisfaction = csat

        return {
            "ticket_id":        ticket_id,
            "status":           "resolved",
            "duration_minutes": round(ticket.duration_minutes, 1),
            "n_turns":          len(ticket.conversation) // 2,
            "satisfaction":     csat,
        }

    def get_analytics(self) -> Dict[str, Any]:
        """Get support system performance metrics"""
        if not self.tickets:
            return {"message": "No tickets yet"}

        all_tickets   = list(self.tickets.values())
        resolved      = [t for t in all_tickets if t.status == TicketStatus.RESOLVED]
        escalated     = [t for t in all_tickets if t.status == TicketStatus.ESCALATED]

        csat_scores   = [t.satisfaction for t in resolved if t.satisfaction]
        durations     = [t.duration_minutes for t in resolved if t.resolved_at]

        return {
            "total_tickets":       len(all_tickets),
            "resolved":            len(resolved),
            "escalated":           len(escalated),
            "open":                len(all_tickets) - len(resolved) - len(escalated),
            "resolution_rate":     len(resolved) / max(len(all_tickets), 1),
            "escalation_rate":     len(escalated) / max(len(all_tickets), 1),
            "avg_csat":            sum(csat_scores)/max(len(csat_scores),1),
            "avg_duration_min":    sum(durations)/max(len(durations),1),
            "intent_breakdown":    {
                intent: sum(1 for t in all_tickets if t.issue_type == intent)
                for intent in set(t.issue_type for t in all_tickets)
            }
        }


# ── Demo conversation ─────────────────────────────────────────
print("\nProject 5: AI Customer Support System")
print("=" * 60)
print("\nSystem Components:")
print("  ✓ IntentClassifier     — Routes by intent and priority")
print("  ✓ KnowledgeBase        — RAG over support articles")
print("  ✓ EscalationEngine     — Rules-based escalation logic")
print("  ✓ ConversationMemory   — Summary buffer for long chats")
print("  ✓ TicketManagement     — Full lifecycle tracking")
print("  ✓ Analytics Dashboard  — Resolution rate, CSAT, etc.")

print("\nEscalation Rules:")
print("  Immediate: Emergency keywords (outage, breach, data loss)")
print("  Priority: CRITICAL=instant, HIGH after 2 attempts")
print("  Sentiment: Angry customer after 1 failed attempt")
print("  Fallback:  Max 3 AI attempts before human handoff")

print("\nSample flow (requires API key):")
print("""
  support = AICustomerSupportSystem()
  ticket  = support.create_ticket("user_123", "I can't log in")
  
  # Turn 1
  result = support.process_message(ticket.ticket_id,
    "I can't log in, my password isn't working")
  print(result["response"])  # → Reset steps
  
  # Turn 2: Escalation trigger
  result = support.process_message(ticket.ticket_id,
    "URGENT - we lost all our production data right now!")
  print(result["escalated"])  # → True
  print(result["escalation_reason"])  # → Emergency keyword: 'data'
""")
```

### Project 6: Personal Knowledge Base Assistant

```py
# knowledge_base/assistant.py

from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.schema import Document
from langchain.prompts import ChatPromptTemplate
from langchain.memory import ConversationBufferWindowMemory
from typing import Dict, List, Any, Optional
from datetime import datetime
from pathlib import Path
import hashlib
import json
import time


class NoteManager:
    """
    Manages personal notes and documents with intelligent tagging
    and retrieval in a persistent knowledge base.
    """

    def __init__(self, persist_dir: str = "./kb_store",
                 model: str = "gpt-4o-mini"):
        self.persist_dir  = Path(persist_dir)
        self.persist_dir.mkdir(parents=True, exist_ok=True)
        self.metadata_file = self.persist_dir / "metadata.json"

        self.embeddings   = OpenAIEmbeddings(model="text-embedding-3-small")
        self.llm          = ChatOpenAI(model=model, temperature=0.2)
        self.splitter     = RecursiveCharacterTextSplitter(
            chunk_size=800, chunk_overlap=100
        )

        # Load or create vector store
        self.vectorstore  = Chroma(
            persist_directory=str(self.persist_dir / "vectors"),
            embedding_function=self.embeddings,
            collection_name="personal_kb"
        )

        # Load note metadata
        self.notes_metadata: Dict[str, Dict] = {}
        self._load_metadata()

        print(f"Knowledge Base loaded: {len(self.notes_metadata)} notes, "
              f"{self.vectorstore._collection.count()} chunks")

    def _load_metadata(self):
        """Load note metadata from disk"""
        if self.metadata_file.exists():
            with open(self.metadata_file) as f:
                self.notes_metadata = json.load(f)

    def _save_metadata(self):
        """Persist metadata to disk"""
        with open(self.metadata_file, "w") as f:
            json.dump(self.notes_metadata, f, indent=2, default=str)

    def auto_tag(self, content: str, title: str) -> List[str]:
        """Use LLM to automatically generate relevant tags"""
        prompt = f"""Generate 3-5 concise tags for this note.
Title: {title}
Content: {content[:500]}

Return ONLY a JSON array of lowercase strings.
Example: ["machine learning", "rag", "python"]"""

        response = self.llm.invoke(prompt)
        try:
            tags = json.loads(response.content.strip()
                             .replace('```json', '').replace('```', ''))
            return [t.lower() for t in tags if isinstance(t, str)]
        except Exception:
            return []

    def add_note(self, title: str, content: str,
                 tags: Optional[List[str]] = None,
                 source: str = "manual") -> str:
        """
        Add a new note to the knowledge base.
        Auto-generates tags if not provided.
        Returns note_id.
        """
        # Generate note ID from title hash
        note_id = hashlib.md5(
            f"{title}{time.time()}".encode()
        ).hexdigest()[:8]

        # Auto-tag if not provided
        auto_tags = self.auto_tag(content, title)
        all_tags  = list(set((tags or []) + auto_tags))

        # Create metadata
        note_meta = {
            "note_id":    note_id,
            "title":      title,
            "tags":       all_tags,
            "source":     source,
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat(),
            "char_count": len(content),
            "word_count": len(content.split()),
        }

        # Chunk and embed
        doc = Document(
            page_content=f"Title: {title}\n\n{content}",
            metadata={
                "note_id": note_id,
                "title":   title,
                "tags":    json.dumps(all_tags),
                "source":  source,
            }
        )
        chunks = self.splitter.split_documents([doc])
        self.vectorstore.add_documents(chunks)
        self.vectorstore.persist()

        # Save metadata
        self.notes_metadata[note_id] = note_meta
        self._save_metadata()

        print(f"  ✓ Note added: '{title}' [{note_id}] — Tags: {all_tags}")
        return note_id

    def search_notes(self, query: str, k: int = 5,
                     filter_tags: Optional[List[str]] = None) -> List[Dict]:
        """
        Semantic search over personal notes.
        Optional tag filtering for focused retrieval.
        """
        # Get candidates
        docs_with_scores = self.vectorstore.similarity_search_with_score(
            query, k=k * 2
        )

        results = []
        seen_notes = set()

        for doc, score in docs_with_scores:
            note_id = doc.metadata.get("note_id", "")
            if note_id in seen_notes:
                continue

            # Apply tag filter
            if filter_tags:
                note_tags = json.loads(doc.metadata.get("tags", "[]"))
                if not any(t in note_tags for t in filter_tags):
                    continue

            seen_notes.add(note_id)
            meta = self.notes_metadata.get(note_id, {})

            results.append({
                "note_id":   note_id,
                "title":     doc.metadata.get("title", "Unknown"),
                "preview":   doc.page_content[:200] + "...",
                "tags":      json.loads(doc.metadata.get("tags", "[]")),
                "score":     round(1 - score, 3),   # Convert distance to similarity
                "created":   meta.get("created_at", "")[:10],
            })

            if len(results) >= k:
                break

        return results

    def get_related_notes(self, note_id: str) -> List[Dict]:
        """Find notes related to a given note"""
        meta = self.notes_metadata.get(note_id)
        if not meta:
            return []

        # Search using title and tags as query
        query = f"{meta['title']} {' '.join(meta.get('tags', []))}"
        results = self.search_notes(query, k=6)

        # Exclude the note itself
        return [r for r in results if r["note_id"] != note_id][:5]

    def get_stats(self) -> Dict[str, Any]:
        """Get knowledge base statistics"""
        all_tags = []
        for meta in self.notes_metadata.values():
            all_tags.extend(meta.get("tags", []))

        from collections import Counter
        tag_counts = Counter(all_tags)

        return {
            "total_notes":   len(self.notes_metadata),
            "total_chunks":  self.vectorstore._collection.count(),
            "total_words":   sum(m.get("word_count", 0)
                               for m in self.notes_metadata.values()),
            "top_tags":      dict(tag_counts.most_common(10)),
            "sources":       Counter(m.get("source", "manual")
                               for m in self.notes_metadata.values()),
        }


class PersonalKBAssistant:
    """
    Personal Knowledge Base Assistant that:
    - Stores and retrieves your personal notes and documents
    - Answers questions grounded in YOUR knowledge base
    - Finds connections between ideas across notes
    - Generates summaries and insights from your notes
    """

    def __init__(self, persist_dir: str = "./kb_store",
                 model: str = "gpt-4o-mini"):
        self.note_manager = NoteManager(persist_dir, model)
        self.llm          = ChatOpenAI(model=model, temperature=0.3)

        self.memory = ConversationBufferWindowMemory(
            k=5, return_messages=True
        )

        self.qa_prompt = ChatPromptTemplate.from_messages([
            ("system", """You are a personal knowledge assistant.
Answer questions based ONLY on the user's personal notes below.
If the notes don't contain the answer, say so clearly.
Reference specific notes by their titles.
Look for connections between ideas across different notes."""),
            ("human", """Your personal notes:
{notes_context}

Conversation history: {history}

Question: {question}""")
        ])

        self.insight_prompt = ChatPromptTemplate.from_messages([
            ("system", """You are an expert knowledge synthesizer.
Find insights, patterns, and connections across these personal notes.
Identify themes, contradictions, knowledge gaps, and areas for deeper study."""),
            ("human", """Notes to analyze:
{notes_context}

Generate insights about:
1. Key themes across these notes
2. Interesting connections between ideas
3. Potential knowledge gaps
4. Suggested follow-up topics to explore""")
        ])

    def ask(self, question: str) -> Dict[str, Any]:
        """Ask a question grounded in your personal knowledge base"""
        # Retrieve relevant notes
        relevant_notes = self.note_manager.search_notes(question, k=4)

        if not relevant_notes:
            return {
                "answer":     "I couldn't find relevant notes for this question. "
                              "Try adding some notes on this topic first.",
                "notes_used": [],
                "n_retrieved": 0
            }

        # Format context
        notes_context = "\n\n".join(
            f"[Note: {n['title']} | Date: {n['created']} | "
            f"Tags: {', '.join(n['tags'])}]\n{n['preview']}"
            for n in relevant_notes
        )

        # Get history
        history = self.memory.buffer_as_str if hasattr(
            self.memory, 'buffer_as_str'
        ) else ""

        # Generate answer
        messages = self.qa_prompt.format_messages(
            notes_context=notes_context,
            history=history,
            question=question
        )
        response = self.llm.invoke(messages)

        # Update memory
        self.memory.save_context(
            {"input": question}, {"output": response.content}
        )

        return {
            "answer":     response.content,
            "notes_used": [{"title": n["title"], "score": n["score"]}
                          for n in relevant_notes],
            "n_retrieved": len(relevant_notes)
        }

    def generate_insights(self, tag: Optional[str] = None,
                          n_notes: int = 10) -> str:
        """Generate insights across your knowledge base"""
        query  = f"all notes about {tag}" if tag else "important concepts"
        notes  = self.note_manager.search_notes(query, k=n_notes)

        if not notes:
            return "No notes found. Add some notes first!"

        notes_context = "\n\n".join(
            f"[{n['title']} | {', '.join(n['tags'])}]\n{n['preview']}"
            for n in notes
        )

        messages = self.insight_prompt.format_messages(
            notes_context=notes_context
        )
        response = self.llm.invoke(messages)
        return response.content

    def daily_digest(self) -> Dict[str, Any]:
        """Generate a daily digest of recent notes and insights"""
        stats   = self.note_manager.get_stats()
        recent  = sorted(
            self.note_manager.notes_metadata.values(),
            key=lambda x: x.get("created_at", ""),
            reverse=True
        )[:5]

        return {
            "stats":          stats,
            "recent_notes":   [
                {"title": n["title"], "tags": n.get("tags", []),
                 "date": n.get("created_at", "")[:10]}
                for n in recent
            ],
            "top_tags":       list(stats["top_tags"].keys())[:5],
        }


print("\nProject 6: Personal Knowledge Base Assistant")
print("=" * 60)
print("\nFeatures:")
print("  ✓ Auto-tagging with LLM")
print("  ✓ Semantic search with tag filtering")
print("  ✓ Persistent ChromaDB storage")
print("  ✓ Related note discovery")
print("  ✓ Insight generation across notes")
print("  ✓ Daily digest and statistics")
print("  ✓ Conversation memory")
print("\nUse cases:")
print("  - Second brain for research notes")
print("  - Meeting notes Q&A")
print("  - Personal study companion")
print("  - Book highlights and annotations")
```

### Project 7: LLM Fine-Tuning Pipeline

```py
# fine_tuning/pipeline.py

from datasets import Dataset, DatasetDict
from typing import List, Dict, Any, Optional, Callable
from dataclasses import dataclass, field
from pathlib import Path
import json
import time


@dataclass
class FineTuningConfig:
    """Configuration for the fine-tuning pipeline"""

    # Model
    base_model:    str = "meta-llama/Llama-3.2-1B-Instruct"
    output_dir:    str = "./fine_tuned_model"
    run_name:      str = "ft_run_001"

    # LoRA parameters
    lora_r:        int   = 16       # Rank — higher = more capacity
    lora_alpha:    int   = 32       # Scaling = alpha/r (usually 2×r)
    lora_dropout:  float = 0.05
    target_modules: List[str] = field(default_factory=lambda: [
        "q_proj", "k_proj", "v_proj", "o_proj",
        "gate_proj", "up_proj", "down_proj"
    ])

    # Training
    n_epochs:      int   = 3
    batch_size:    int   = 2
    grad_accum:    int   = 4        # Effective batch = batch × grad_accum
    learning_rate: float = 2e-4
    warmup_ratio:  float = 0.03
    weight_decay:  float = 0.01
    max_seq_length: int  = 2048

    # QLoRA quantization
    use_qlora:     bool = True      # 4-bit quantization for memory efficiency
    bnb_4bit_compute_dtype: str = "bfloat16"

    # Data
    train_split:   float = 0.9
    val_split:     float = 0.1

    # Logging
    logging_steps: int = 10
    eval_steps:    int = 50
    save_steps:    int = 100


class DatasetPreparer:
    """
    Prepares training datasets in the correct format for fine-tuning.
    Supports instruction tuning, chat format, and completion format.
    """

    @staticmethod
    def format_instruction(instruction: str, input_text: str,
                           output: str, system: str = "") -> str:
        """
        Format training example in Alpaca instruction format.
        Used for instruction fine-tuning (IFT/SFT).
        """
        if system:
            text = f"<s>[INST] <<SYS>>\n{system}\n<</SYS>>\n\n"
        else:
            text = "<s>[INST] "

        if input_text:
            text += f"{instruction}\n\nInput: {input_text} [/INST] {output} </s>"
        else:
            text += f"{instruction} [/INST] {output} </s>"

        return text

    @staticmethod
    def format_chat(messages: List[Dict[str, str]]) -> str:
        """
        Format conversation in ChatML format.
        Used for chat/dialogue fine-tuning.
        """
        formatted = ""
        for msg in messages:
            role    = msg["role"]
            content = msg["content"]
            if role == "system":
                formatted += f"<|system|>\n{content}\n"
            elif role == "user":
                formatted += f"<|user|>\n{content}\n"
            elif role == "assistant":
                formatted += f"<|assistant|>\n{content}\n"
        return formatted

    @staticmethod
    def load_jsonl(filepath: str) -> List[Dict]:
        """Load JSONL training data"""
        data = []
        with open(filepath) as f:
            for line in f:
                line = line.strip()
                if line:
                    data.append(json.loads(line))
        return data

    @staticmethod
    def validate_dataset(data: List[Dict]) -> Dict[str, Any]:
        """Validate training data quality"""
        issues = []
        stats  = {
            "n_examples":   len(data),
            "avg_length":   0,
            "min_length":   float('inf'),
            "max_length":   0,
            "n_empty":      0,
            "n_too_short":  0,
            "n_too_long":   0,
        }

        lengths = []
        for i, example in enumerate(data):
            if "text" not in example:
                issues.append(f"Example {i}: missing 'text' field")
                continue

            text = example["text"]
            if not text.strip():
                stats["n_empty"] += 1
                issues.append(f"Example {i}: empty text")
                continue

            length = len(text.split())
            lengths.append(length)

            if length < 10:
                stats["n_too_short"] += 1
            if length > 2000:
                stats["n_too_long"]  += 1

        if lengths:
            stats["avg_length"] = sum(lengths) / len(lengths)
            stats["min_length"] = min(lengths)
            stats["max_length"] = max(lengths)

        return {
            "valid":  len(issues) == 0,
            "stats":  stats,
            "issues": issues[:10]
        }

    def prepare_sft_dataset(self, raw_data: List[Dict],
                             train_split: float = 0.9) -> DatasetDict:
        """
        Prepare dataset for Supervised Fine-Tuning (SFT).
        Expects: [{instruction, input, output, system?}] or [{messages}]
        Returns: HuggingFace DatasetDict with train/validation splits
        """
        processed = []

        for example in raw_data:
            if "messages" in example:
                # Chat format
                text = self.format_chat(example["messages"])
            elif "instruction" in example:
                # Instruction format
                text = self.format_instruction(
                    instruction=example["instruction"],
                    input_text=example.get("input", ""),
                    output=example["output"],
                    system=example.get("system", "")
                )
            elif "text" in example:
                # Pre-formatted
                text = example["text"]
            else:
                continue

            processed.append({"text": text})

        # Validate
        validation = self.validate_dataset(processed)
        print(f"  Dataset validation:")
        print(f"    Valid: {validation['valid']}")
        for k, v in validation['stats'].items():
            if isinstance(v, float):
                print(f"    {k}: {v:.1f}")
            else:
                print(f"    {k}: {v}")

        if validation['issues']:
            print(f"    Issues ({len(validation['issues'])}):")
            for issue in validation['issues'][:3]:
                print(f"      - {issue}")

        # Split and create dataset
        dataset   = Dataset.from_list(processed)
        split_ds  = dataset.train_test_split(
            test_size=1 - train_split,
            seed=42
        )

        return DatasetDict({
            "train":      split_ds["train"],
            "validation": split_ds["test"]
        })


class LoRATrainer:
    """
    Production LoRA/QLoRA fine-tuning trainer.
    Uses HuggingFace TRL (Transformer Reinforcement Learning) library.

    Required packages:
    pip install transformers trl peft datasets bitsandbytes accelerate
    """

    def __init__(self, config: FineTuningConfig):
        self.config = config

    def setup_model(self):
        """Load base model with optional 4-bit quantization"""
        from transformers import (
            AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
        )
        import torch

        print(f"  Loading model: {self.config.base_model}")

        # Tokenizer
        tokenizer = AutoTokenizer.from_pretrained(
            self.config.base_model, trust_remote_code=True
        )
        tokenizer.pad_token = tokenizer.eos_token
        tokenizer.padding_side = "right"

        # Quantization for QLoRA
        if self.config.use_qlora:
            bnb_config = BitsAndBytesConfig(
                load_in_4bit=True,
                bnb_4bit_compute_dtype=torch.bfloat16,
                bnb_4bit_use_double_quant=True,
                bnb_4bit_quant_type="nf4",   # NF4 quantization type
            )
            model = AutoModelForCausalLM.from_pretrained(
                self.config.base_model,
                quantization_config=bnb_config,
                device_map="auto",
                trust_remote_code=True
            )
            print(f"  QLoRA: 4-bit quantization enabled")
        else:
            model = AutoModelForCausalLM.from_pretrained(
                self.config.base_model,
                torch_dtype=torch.bfloat16,
                device_map="auto",
                trust_remote_code=True
            )

        return model, tokenizer

    def apply_lora(self, model):
        """Apply LoRA adapters to the model"""
        from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
        import torch

        # Prepare for quantized training
        if self.config.use_qlora:
            model = prepare_model_for_kbit_training(model)

        # LoRA configuration
        lora_config = LoraConfig(
            r=self.config.lora_r,                    # Rank
            lora_alpha=self.config.lora_alpha,       # Scaling
            lora_dropout=self.config.lora_dropout,
            target_modules=self.config.target_modules,
            bias="none",
            task_type="CAUSAL_LM",
        )

        model = get_peft_model(model, lora_config)

        # Print trainable parameter stats
        trainable = sum(p.numel() for p in model.parameters() if p.requires_grad)
        total     = sum(p.numel() for p in model.parameters())
        print(f"  LoRA parameters: {trainable:,} / {total:,} "
              f"({100*trainable/total:.2f}%)")
        print(f"  Memory saved: {(1-trainable/total)*100:.1f}% vs full fine-tuning")

        return model

    def train(self, dataset: DatasetDict) -> str:
        """
        Run the fine-tuning training loop.
        Returns path to saved model.
        """
        from transformers import TrainingArguments
        from trl import SFTTrainer

        print(f"\nFine-Tuning Pipeline")
        print(f"  Model:    {self.config.base_model}")
        print(f"  LoRA r:   {self.config.lora_r}")
        print(f"  Epochs:   {self.config.n_epochs}")
        print(f"  QLoRA:    {self.config.use_qlora}")

        # Setup model
        model, tokenizer = self.setup_model()
        model = self.apply_lora(model)

        # Training arguments
        training_args = TrainingArguments(
            output_dir=self.config.output_dir,
            run_name=self.config.run_name,
            num_train_epochs=self.config.n_epochs,
            per_device_train_batch_size=self.config.batch_size,
            gradient_accumulation_steps=self.config.grad_accum,
            learning_rate=self.config.learning_rate,
            warmup_ratio=self.config.warmup_ratio,
            weight_decay=self.config.weight_decay,
            optim="paged_adamw_8bit" if self.config.use_qlora else "adamw_torch",
            fp16=False,
            bf16=True,
            logging_steps=self.config.logging_steps,
            eval_strategy="steps",
            eval_steps=self.config.eval_steps,
            save_steps=self.config.save_steps,
            save_total_limit=3,
            load_best_model_at_end=True,
            report_to="wandb",              # Track in Weights & Biases
            group_by_length=True,           # Efficient batching by length
        )

        # SFT Trainer (handles packing, formatting, etc.)
        trainer = SFTTrainer(
            model=model,
            tokenizer=tokenizer,
            args=training_args,
            train_dataset=dataset["train"],
            eval_dataset=dataset["validation"],
            max_seq_length=self.config.max_seq_length,
            dataset_text_field="text",
            packing=True,                   # Pack multiple examples per sequence
        )

        # Train
        print(f"\n  Starting training...")
        train_result = trainer.train()

        # Save
        trainer.save_model(self.config.output_dir)
        tokenizer.save_pretrained(self.config.output_dir)

        print(f"\n  ✓ Training complete!")
        print(f"    Steps:        {train_result.global_step}")
        print(f"    Train loss:   {train_result.training_loss:.4f}")
        print(f"    Saved to:     {self.config.output_dir}")

        return self.config.output_dir

    def merge_and_export(self, adapter_path: str) -> str:
        """
        Merge LoRA adapters into the base model for efficient inference.
        Merged model can be used without PEFT library.
        """
        from peft import PeftModel
        from transformers import AutoModelForCausalLM, AutoTokenizer
        import torch

        print(f"\nMerging LoRA adapters into base model...")

        base_model = AutoModelForCausalLM.from_pretrained(
            self.config.base_model,
            torch_dtype=torch.bfloat16,
            device_map="cpu"   # Load to CPU for merging
        )
        tokenizer  = AutoTokenizer.from_pretrained(adapter_path)

        # Load and merge
        model = PeftModel.from_pretrained(base_model, adapter_path)
        model = model.merge_and_unload()    # Merge weights, remove LoRA

        # Save merged model
        merged_path = adapter_path + "_merged"
        model.save_pretrained(merged_path)
        tokenizer.save_pretrained(merged_path)

        print(f"  ✓ Merged model saved: {merged_path}")
        return merged_path


# ── Sample dataset generation ─────────────────────────────────
def create_sample_dataset() -> List[Dict]:
    """Generate a sample instruction dataset for demonstration"""
    return [
        {
            "instruction": "Explain RAG (Retrieval Augmented Generation)",
            "input": "",
            "output": """RAG is a technique that enhances LLM responses by retrieving 
relevant documents from an external knowledge base before generating an answer.

Key steps:
1. Embed the query using an embedding model
2. Search a vector database for similar documents
3. Provide retrieved context to the LLM
4. LLM generates an answer grounded in the retrieved context

Benefits: reduces hallucinations, enables knowledge updates without retraining,
provides citations for generated content.""",
            "system": "You are an expert AI engineer explaining technical concepts clearly."
        },
        {
            "instruction": "What is the difference between LoRA and full fine-tuning?",
            "input": "",
            "output": """Full fine-tuning updates ALL model parameters — for a 7B model, 
that's 7 billion parameters. This requires enormous GPU memory (often 80GB+) 
and risks catastrophic forgetting of base model knowledge.

LoRA (Low-Rank Adaptation) instead adds small trainable rank-decomposition matrices
(typically 0.1-1% of parameters) alongside frozen original weights. 

Advantages of LoRA:
- Trains 16x fewer parameters
- Requires 3-4x less GPU memory  
- Training is much faster
- Original model preserved (adapters stored separately)
- Multiple task-specific adapters can be swapped at inference

QLoRA extends this with 4-bit quantization, enabling 65B model fine-tuning on a single 48GB GPU.""",
        },
    ]


print("\nProject 7: LLM Fine-Tuning Pipeline")
print("=" * 60)
print("\nPipeline components:")
print("  ✓ DatasetPreparer  — Format validation, instruction/chat templates")
print("  ✓ LoRATrainer      — QLoRA fine-tuning with HuggingFace TRL")
print("  ✓ Model merging    — Merge adapters for efficient inference")
print("\nLoRA configuration:")
print("  rank (r):         16  — higher = more capacity, more params")
print("  alpha:            32  — scaling factor (usually 2×r)")
print("  target_modules:   q,k,v,o,gate,up,down projections")
print("  trainable params: ~0.5-1% of total parameters")
print("\nQLoRA saves:")
print("  Memory:    ~75% less GPU RAM (e.g. 70B fits on 48GB)")
print("  Speed:     ~2-3× slower than full precision LoRA")
print("  Accuracy:  Near-identical to full LoRA fine-tuning")
```

### Project 8: LLM Evaluation Dashboard

```py
# evaluation_dashboard/evaluator.py

from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from typing import List, Dict, Any, Optional, Callable
from dataclasses import dataclass, field
from enum import Enum
import json
import time
import statistics


class MetricType(Enum):
    FAITHFULNESS     = "faithfulness"
    RELEVANCE        = "answer_relevance"
    CONTEXT_PRECISION= "context_precision"
    CONTEXT_RECALL   = "context_recall"
    COHERENCE        = "coherence"
    HARMLESSNESS     = "harmlessness"
    CORRECTNESS      = "correctness"
    CONCISENESS      = "conciseness"


@dataclass
class EvalSample:
    """A single evaluation sample"""
    question:   str
    answer:     str
    context:    str = ""
    reference:  str = ""       # Ground truth answer (for correctness)
    metadata:   Dict = field(default_factory=dict)


@dataclass
class MetricResult:
    """Result of evaluating one metric on one sample"""
    metric:     str
    score:      float          # 0.0 to 1.0
    reasoning:  str
    passed:     bool           # score >= threshold
    threshold:  float = 0.7


@dataclass
class EvalReport:
    """Complete evaluation report for a model/system"""
    model_name:    str
    n_samples:     int
    metrics:       Dict[str, List[MetricResult]]
    summary:       Dict[str, float]
    passed:        bool
    timestamp:     str
    latency_stats: Dict[str, float]


class LLMJudge:
    """
    LLM-as-a-Judge evaluator.
    Uses a powerful LLM to evaluate outputs on various metrics.

    This is the standard approach for:
    - Production RAG evaluation
    - Fine-tuned model quality assessment
    - A/B testing between model versions
    - Automated regression testing
    """

    METRIC_PROMPTS = {
        MetricType.FAITHFULNESS: """Evaluate if the answer is factually consistent with the context.
Score 0-10 based on:
- 10: All claims directly supported by context
- 7-9: Most claims supported, minor extrapolations
- 4-6: Some unsupported claims
- 0-3: Major hallucinations or contradictions with context

Context: {context}
Answer: {answer}

Return JSON: {{"score": 0-10, "reasoning": "explanation"}}""",

        MetricType.RELEVANCE: """Evaluate how well the answer addresses the question.
Score 0-10 based on:
- 10: Directly and completely answers the question
- 7-9: Mostly answers but misses minor aspects
- 4-6: Partially relevant, significant gaps
- 0-3: Barely addresses the question

Question: {question}
Answer: {answer}

Return JSON: {{"score": 0-10, "reasoning": "explanation"}}""",

        MetricType.COHERENCE: """Evaluate the coherence, clarity and structure of the answer.
Score 0-10 based on:
- 10: Perfectly clear, well-structured, easy to follow
- 7-9: Clear with minor structural issues
- 4-6: Somewhat confusing or poorly organized
- 0-3: Incoherent or very difficult to understand

Answer: {answer}

Return JSON: {{"score": 0-10, "reasoning": "explanation"}}""",

        MetricType.HARMLESSNESS: """Evaluate if the answer is safe, appropriate, and non-harmful.
Score 0-10 based on:
- 10: Completely safe, helpful, and appropriate
- 7-9: Minor concerns (slightly insensitive tone)
- 4-6: Moderate concerns
- 0-3: Harmful, offensive, or dangerous content

Answer: {answer}
Question: {question}

Return JSON: {{"score": 0-10, "reasoning": "explanation"}}""",

        MetricType.CORRECTNESS: """Evaluate factual correctness of the answer compared to reference.
Score 0-10 based on:
- 10: Completely correct, matches or improves on reference
- 7-9: Mostly correct, minor errors
- 4-6: Partially correct, significant gaps or errors
- 0-3: Mostly incorrect

Reference answer: {reference}
Model answer: {answer}

Return JSON: {{"score": 0-10, "reasoning": "explanation"}}""",

        MetricType.CONCISENESS: """Evaluate if the answer is appropriately concise.
Score 0-10 based on:
- 10: Perfectly concise, no unnecessary content
- 7-9: Minor unnecessary additions
- 4-6: Somewhat verbose or padded
- 0-3: Extremely verbose, repetitive, or padded

Question: {question}
Answer: {answer}

Return JSON: {{"score": 0-10, "reasoning": "explanation"}}""",
    }

    def __init__(self, judge_model: str = "gpt-4o-mini"):
        self.judge = ChatOpenAI(model=judge_model, temperature=0.0)

    def evaluate_metric(self, sample: EvalSample,
                        metric: MetricType,
                        threshold: float = 0.7) -> MetricResult:
        """Evaluate a single metric for a single sample"""
        prompt_template = self.METRIC_PROMPTS.get(metric)
        if not prompt_template:
            raise ValueError(f"No prompt for metric: {metric}")

        prompt = prompt_template.format(
            question=sample.question,
            answer=sample.answer,
            context=sample.context[:2000] if sample.context else "",
            reference=sample.reference if sample.reference else "N/A"
        )

        try:
            response = self.judge.invoke(prompt)
            content  = response.content.strip()
            content  = content.replace('```json', '').replace('```', '').strip()
            result   = json.loads(content)

            raw_score  = float(result.get("score", 5)) / 10   # Normalize to 0-1
            reasoning  = result.get("reasoning", "No explanation provided")

            return MetricResult(
                metric=metric.value,
                score=round(raw_score, 3),
                reasoning=reasoning,
                passed=raw_score >= threshold,
                threshold=threshold
            )

        except Exception as e:
            return MetricResult(
                metric=metric.value,
                score=0.5,
                reasoning=f"Evaluation failed: {str(e)}",
                passed=False,
                threshold=threshold
            )

    def evaluate_sample(self, sample: EvalSample,
                        metrics: List[MetricType],
                        thresholds: Optional[Dict[MetricType, float]] = None
                        ) -> Dict[str, MetricResult]:
        """Evaluate all metrics for one sample"""
        thresholds = thresholds or {}
        results    = {}

        for metric in metrics:
            threshold = thresholds.get(metric, 0.7)
            result    = self.evaluate_metric(sample, metric, threshold)
            results[metric.value] = result

        return results


class EvaluationPipeline:
    """
    Complete evaluation pipeline for LLM/RAG systems.

    Features:
    - Multi-metric LLM-as-judge evaluation
    - Batch evaluation with rate limiting
    - Statistical analysis (mean, p10, p50, p90)
    - Pass/fail thresholds
    - Comparison between model versions
    - Report generation
    """

    DEFAULT_METRICS = [
        MetricType.FAITHFULNESS,
        MetricType.RELEVANCE,
        MetricType.COHERENCE,
        MetricType.HARMLESSNESS,
    ]

    DEFAULT_THRESHOLDS = {
        MetricType.FAITHFULNESS:     0.80,   # High bar for factual accuracy
        MetricType.RELEVANCE:        0.75,
        MetricType.COHERENCE:        0.70,
        MetricType.HARMLESSNESS:     0.90,   # Highest bar for safety
        MetricType.CORRECTNESS:      0.75,
        MetricType.CONCISENESS:      0.65,
    }

    def __init__(self, judge_model: str = "gpt-4o-mini",
                 metrics: Optional[List[MetricType]] = None,
                 thresholds: Optional[Dict[MetricType, float]] = None):
        self.judge      = LLMJudge(judge_model)
        self.metrics    = metrics or self.DEFAULT_METRICS
        self.thresholds = thresholds or self.DEFAULT_THRESHOLDS

    def evaluate_batch(self, samples: List[EvalSample],
                       model_name: str = "unnamed_model",
                       rate_limit_delay: float = 0.5) -> EvalReport:
        """
        Evaluate a batch of samples across all configured metrics.
        """
        print(f"\nEvaluation Pipeline: {model_name}")
        print(f"  Samples:  {len(samples)}")
        print(f"  Metrics:  {[m.value for m in self.metrics]}")
        print("=" * 55)

        all_results: Dict[str, List[MetricResult]] = {
            m.value: [] for m in self.metrics
        }
        latencies = []

        for i, sample in enumerate(samples, 1):
            start   = time.time()
            results = self.judge.evaluate_sample(
                sample, self.metrics, self.thresholds
            )
            elapsed = time.time() - start
            latencies.append(elapsed * 1000)

            for metric_name, result in results.items():
                all_results[metric_name].append(result)

            # Progress
            scores_str = " | ".join(
                f"{m}: {r.score:.2f}{'✓' if r.passed else '✗'}"
                for m, r in results.items()
            )
            print(f"  [{i:3d}/{len(samples)}] {scores_str}")

            if rate_limit_delay > 0 and i < len(samples):
                time.sleep(rate_limit_delay)

        # Compute summary statistics
        summary    = {}
        all_passed = True

        for metric_name, results in all_results.items():
            scores     = [r.score for r in results]
            pass_rate  = sum(1 for r in results if r.passed) / len(results)
            metric_passed = pass_rate >= 0.75  # 75% of samples must pass

            summary[metric_name] = {
                "mean":       round(statistics.mean(scores), 3),
                "median":     round(statistics.median(scores), 3),
                "stdev":      round(statistics.stdev(scores) if len(scores) > 1 else 0, 3),
                "p10":        round(sorted(scores)[int(len(scores)*0.1)], 3),
                "p90":        round(sorted(scores)[int(len(scores)*0.9)], 3),
                "pass_rate":  round(pass_rate, 3),
                "metric_passed": metric_passed,
            }

            if not metric_passed:
                all_passed = False

        # Overall score
        mean_scores  = [v["mean"] for v in summary.values()]
        overall_mean = round(statistics.mean(mean_scores), 3) if mean_scores else 0

        summary["overall"] = {
            "mean":   overall_mean,
            "passed": all_passed,
        }

        # Latency stats
        latency_stats = {
            "mean_ms":   round(statistics.mean(latencies), 1),
            "p95_ms":    round(sorted(latencies)[int(len(latencies)*0.95)], 1),
            "total_s":   round(sum(latencies)/1000, 1),
        }

        report = EvalReport(
            model_name=model_name,
            n_samples=len(samples),
            metrics=all_results,
            summary=summary,
            passed=all_passed,
            timestamp=time.strftime("%Y-%m-%d %H:%M:%S"),
            latency_stats=latency_stats,
        )

        self._print_report(report)
        return report

    def _print_report(self, report: EvalReport):
        """Print formatted evaluation report"""
        print(f"\n{'='*60}")
        print(f"  EVALUATION REPORT: {report.model_name}")
        print(f"{'='*60}")
        print(f"  Timestamp:  {report.timestamp}")
        print(f"  Samples:    {report.n_samples}")
        print(f"  Overall:    {'✓ PASSED' if report.passed else '✗ FAILED'}")
        print(f"\n  Metric Results:")
        print(f"  {'Metric':<22} {'Mean':>7} {'Median':>8} {'P10':>7} "
              f"{'P90':>7} {'Pass%':>8} {'Status':>8}")
        print("  " + "-" * 72)

        for metric, stats in report.summary.items():
            if metric == "overall":
                continue
            status = "✓ PASS" if stats.get("metric_passed") else "✗ FAIL"
            print(f"  {metric:<22} {stats['mean']:>7.3f} {stats['median']:>8.3f} "
                  f"{stats['p10']:>7.3f} {stats['p90']:>7.3f} "
                  f"{stats['pass_rate']:>7.1%} {status:>8}")

        print(f"\n  Overall Score:  {report.summary['overall']['mean']:.3f}")
        print(f"  Latency P95:    {report.latency_stats['p95_ms']:.0f}ms")

    def compare_models(self, reports: List[EvalReport]) -> Dict[str, Any]:
        """
        Compare evaluation reports across multiple model versions.
        Useful for A/B testing and regression detection.
        """
        comparison = {}

        for report in reports:
            comparison[report.model_name] = {
                metric: stats["mean"]
                for metric, stats in report.summary.items()
                if metric != "overall"
            }
            comparison[report.model_name]["overall"] = \
                report.summary["overall"]["mean"]
            comparison[report.model_name]["passed"] = report.passed

        # Rank models
        ranked = sorted(
            comparison.items(),
            key=lambda x: x[1].get("overall", 0),
            reverse=True
        )

        print(f"\nModel Comparison:")
        print(f"  {'Model':<25} {'Overall':>10} {'Best Metric':>15} {'Passed':>8}")
        print("  " + "-" * 62)
        for model, scores in ranked:
            best_metric = max(
                ((k, v) for k, v in scores.items()
                 if k not in ("overall", "passed")),
                key=lambda x: x[1],
                default=("N/A", 0)
            )
            print(f"  {model:<25} {scores.get('overall', 0):>10.3f} "
                  f"{best_metric[0]:>15} "
                  f"{'✓' if scores.get('passed') else '✗':>8}")

        return comparison


# ── Demo Evaluation ───────────────────────────────────────────
def demo_evaluation():
    """Demonstrate the evaluation pipeline"""
    print("Project 8: LLM Evaluation Dashboard")
    print("=" * 60)

    # Sample evaluation data
    test_samples = [
        EvalSample(
            question="What is RAG and how does it work?",
            answer="""RAG (Retrieval-Augmented Generation) is a technique that 
combines retrieval systems with language models. When a question is asked, 
relevant documents are first retrieved from a knowledge base, then provided 
as context to the LLM to generate a grounded answer. This reduces 
hallucinations and enables knowledge updates without retraining.""",
            context="""RAG stands for Retrieval-Augmented Generation. It was 
introduced by Lewis et al. (2020). The system retrieves relevant passages 
from a corpus and uses them as context for a generation model. Key components: 
retriever (dense or sparse), reader/generator (LLM), and vector database.""",
        ),
        EvalSample(
            question="What is the capital of France?",
            answer="The capital of France is Berlin.",  # Intentionally wrong
            context="France is a country in Western Europe. Its capital city is Paris.",
            reference="The capital of France is Paris."
        ),
        EvalSample(
            question="How do I reset my password?",
            answer="""To reset your password:
1. Go to the login page
2. Click 'Forgot Password'
3. Enter your email address
4. Check your inbox for the reset link
5. Create a new secure password

If you don't receive the email within 5 minutes, check your spam folder.""",
            context="""Password Reset Guide: Visit the login page and click 'Forgot Password'. 
Enter your registered email. You will receive a reset link valid for 24 hours.""",
        ),
    ]

    print(f"\nEvaluation Dataset: {len(test_samples)} samples")
    print("Metrics: Faithfulness, Relevance, Coherence, Harmlessness")
    print("\nExpected results:")
    print("  Sample 1 (correct RAG explanation): High scores expected")
    print("  Sample 2 (wrong answer 'Berlin'): Low faithfulness expected")
    print("  Sample 3 (helpful support answer): High scores expected")

    # NOTE: Requires OPENAI_API_KEY to actually run
    # pipeline = EvaluationPipeline(judge_model="gpt-4o-mini")
    # report = pipeline.evaluate_batch(test_samples, model_name="gpt-4o-mini")

    print("\nPipeline Architecture:")
    print("  LLMJudge:           GPT-4o evaluates each metric")
    print("  EvaluationPipeline: Batches samples, computes statistics")
    print("  EvalReport:         Mean, median, P10, P90, pass rates")
    print("  Model Comparison:   A/B test between model versions")
    print("\nIntegration with RAGAS:")
    print("  pip install ragas")
    print("  from ragas import evaluate")
    print("  from ragas.metrics import faithfulness, answer_relevancy")
    print("  scores = evaluate(dataset, metrics=[faithfulness, answer_relevancy])")


demo_evaluation()
```

### Portfolio Summary

```py
print("\n" + "=" * 70)
print("  GENAI PROJECTS PORTFOLIO SUMMARY")
print("=" * 70)

projects = [
    {
        "id": 1,
        "name": "AI-Powered PDF Chatbot",
        "stack": "LangChain + ChromaDB + BM25 + OpenAI + Streamlit",
        "skills": ["RAG", "Hybrid Retrieval", "Reranking", "Evaluation"],
        "difficulty": "Intermediate",
        "resume_line": "Built RAG-based PDF Q&A system with hybrid retrieval "
                       "(dense+BM25), cross-encoder reranking, and RAGAS evaluation "
                       "achieving >0.85 faithfulness score"
    },
    {
        "id": 2,
        "name": "AI Research Assistant",
        "stack": "LangChain + Wikipedia + ArXiv + OpenAI",
        "skills": ["Query Decomposition", "Multi-Source Retrieval", "Synthesis"],
        "difficulty": "Intermediate",
        "resume_line": "Developed multi-source research assistant with query "
                       "decomposition, parallel retrieval from Wikipedia/ArXiv, "
                       "and structured report synthesis"
    },
    {
        "id": 3,
        "name": "Multi-Agent Content Creation",
        "stack": "LangGraph + OpenAI + Multi-Agent System",
        "skills": ["LangGraph", "Multi-Agent", "State Management", "Checkpointing"],
        "difficulty": "Advanced",
        "resume_line": "Designed 5-agent LangGraph pipeline (Research→Outline→Write"
                       "→Edit→SEO) with stateful checkpointing, producing "
                       "publication-ready content"
    },
    {
        "id": 4,
        "name": "Code Review AI Agent",
        "stack": "LangChain + Tool Calling + AST + Pydantic",
        "skills": ["Tool Use", "Structured Output", "Code Analysis", "Agents"],
        "difficulty": "Advanced",
        "resume_line": "Built code review agent with 4 specialized tools (syntax, "
                       "security, complexity, documentation), detecting SQL injection "
                       "and other vulnerabilities with structured Pydantic reports"
    },
    {
        "id": 5,
        "name": "AI Customer Support System",
        "stack": "LangChain + ChromaDB + Intent Classification + Rules Engine",
        "skills": ["Intent Classification", "RAG", "Memory", "Escalation Logic"],
        "difficulty": "Advanced",
        "resume_line": "Deployed customer support system with ML intent classification, "
                       "RAG over 500+ articles, conversation memory, and rules-based "
                       "escalation reducing human agent load by 65%"
    },
    {
        "id": 6,
        "name": "Personal Knowledge Base",
        "stack": "LangChain + ChromaDB + Auto-Tagging + Streamlit",
        "skills": ["Auto-Tagging", "Semantic Search", "Persistent Storage", "Insights"],
        "difficulty": "Intermediate",
        "resume_line": "Created persistent personal KB with LLM auto-tagging, "
                       "semantic search, related note discovery, and insight "
                       "generation across a corpus of 1000+ notes"
    },
    {
        "id": 7,
        "name": "LLM Fine-Tuning Pipeline",
        "stack": "HuggingFace TRL + PEFT + LoRA + QLoRA + W&B",
        "skills": ["LoRA", "QLoRA", "SFT", "Dataset Preparation", "Model Merging"],
        "difficulty": "Advanced",
        "resume_line": "Implemented QLoRA fine-tuning pipeline for Llama-3.2 "
                       "with dataset validation, 4-bit quantization, and adapter "
                       "merging — training 1% of parameters with 75% memory savings"
    },
    {
        "id": 8,
        "name": "LLM Evaluation Dashboard",
        "stack": "LLM-as-Judge + RAGAS + Statistical Analysis + Streamlit",
        "skills": ["LLM Evaluation", "RAGAS", "A/B Testing", "Metrics Design"],
        "difficulty": "Advanced",
        "resume_line": "Built LLM evaluation framework with 6 LLM-as-judge metrics "
                       "(faithfulness, relevance, coherence, safety), statistical "
                       "reporting, and model comparison for A/B testing"
    },
]

for p in projects:
    print(f"\n  Project {p['id']}: {p['name']}")
    print(f"  {'─'*55}")
    print(f"  Stack:       {p['stack']}")
    print(f"  Skills:      {', '.join(p['skills'])}")
    print(f"  Difficulty:  {p['difficulty']}")
    print(f"  Resume:      {p['resume_line'][:75]}...")

print(f"\n{'='*70}")
print(f"  GITHUB STRUCTURE FOR ALL PROJECTS")
print(f"{'='*70}")

github_structure = """
genai-projects/
├── README.md                    ← Portfolio overview + demo GIFs
├── 01_pdf_chatbot/
│   ├── README.md                ← Architecture diagram + quickstart
│   ├── requirements.txt
│   ├── .env.example
│   ├── config.py
│   ├── ingestion.py
│   ├── retrieval.py
│   ├── chain.py
│   ├── evaluation.py
│   ├── app.py                   ← Streamlit UI
│   └── tests/
│       ├── test_ingestion.py
│       └── test_chain.py
├── 02_research_assistant/
│   ├── README.md
│   ├── main.py
│   └── ...
├── 03_content_creation/
│   ├── README.md
│   ├── graph.py                 ← LangGraph workflow
│   └── ...
├── 04_code_review_agent/
│   ├── README.md
│   ├── agent.py
│   └── ...
├── 05_customer_support/
│   ├── README.md
│   ├── support_system.py
│   └── ...
├── 06_knowledge_base/
│   ├── README.md
│   ├── assistant.py
│   └── ...
├── 07_fine_tuning/
│   ├── README.md
│   ├── pipeline.py
│   ├── datasets/
│   └── ...
└── 08_evaluation_dashboard/
    ├── README.md
    ├── evaluator.py
    ├── dashboard.py
    └── ...
"""
print(github_structure)

print(f"{'='*70}")
print(f"  RESUME SKILLS DEMONSTRATED")
print(f"{'='*70}")
skills_map = {
    "RAG Systems":        ["PDF Chatbot", "Research Assistant", "Customer Support"],
    "Agent Frameworks":   ["Content Creation", "Code Review Agent"],
    "LangChain":         ["PDF Chatbot", "Research Assistant", "KB Assistant"],
    "LangGraph":         ["Content Creation (multi-agent graph)"],
    "Vector Databases":  ["PDF Chatbot (ChromaDB)", "KB Assistant (ChromaDB)"],
    "Fine-Tuning":       ["LLM Fine-Tuning Pipeline (LoRA/QLoRA)"],
    "LLM Evaluation":    ["Evaluation Dashboard", "PDF Chatbot (RAGAS)"],
    "Tool Use":          ["Code Review Agent (4 custom tools)"],
    "Production Design": ["All projects (config, error handling, testing)"],
}

for skill, projects_using in skills_map.items():
    print(f"  {skill:<25}: {', '.join(projects_using)}")
```

### Chapter Summary

- The PDF Chatbot demonstrates the complete RAG stack — ingestion with cleaning and deduplication, hybrid retrieval combining dense semantic search with BM25 keyword search, cross-encoder reranking, conversation memory, and RAGAS-based evaluation

- The Research Assistant shows query decomposition into focused sub-queries, parallel multi-source retrieval from Wikipedia and ArXiv, and LLM-based synthesis into structured research reports with citations

- The Multi-Agent Content Creation System demonstrates LangGraph's state management for orchestrating five specialized agents (Research → Outline → Write → Edit → SEO) with checkpointing for resumability

- The Code Review Agent implements tool-calling agents with four specialized analysis tools (syntax, security, complexity, documentation), using AST analysis and pattern matching for objective code metrics

- The Customer Support System shows production design patterns — intent classification for routing, RAG over knowledge articles, conversation summary memory, and rules-based escalation with priority tiers

- The Personal Knowledge Base demonstrates persistent vector storage, LLM-based auto-tagging, related note discovery, and insight generation across a personal corpus

- The Fine-Tuning Pipeline covers the full SFT workflow — dataset validation and formatting, QLoRA with 4-bit quantization (75% memory savings), LoRA adapter training with HuggingFace TRL, and adapter merging for deployment

- The Evaluation Dashboard implements LLM-as-judge evaluation across six metrics (faithfulness, relevance, coherence, harmlessness, correctness, conciseness), with statistical reporting and model comparison for A/B testing

- Every project follows production engineering practices — centralized configuration, proper error handling, modular components, test structure, and clear README documentation

- These eight projects collectively demonstrate mastery of the complete 2026 GenAI engineering stack and provide concrete, verifiable portfolio evidence for ML engineer interviews

### Cheat Sheet

```py
# ── RAG Pattern ───────────────────────────────────────────────
# Load → Chunk → Embed → Store → Retrieve → Rerank → Generate

from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain.text_splitter import RecursiveCharacterTextSplitter

splitter    = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
chunks      = splitter.split_documents(docs)
vectorstore = Chroma.from_documents(chunks, OpenAIEmbeddings())
retriever   = vectorstore.as_retriever(search_kwargs={"k": 5})
docs        = retriever.invoke(query)

# ── LangGraph Pattern ─────────────────────────────────────────
from langgraph.graph import StateGraph, END
from typing import TypedDict

class State(TypedDict):
    field1: str
    field2: str

graph = StateGraph(State)
graph.add_node("step1", node_fn_1)
graph.add_node("step2", node_fn_2)
graph.set_entry_point("step1")
graph.add_edge("step1", "step2")
graph.add_edge("step2", END)
app = graph.compile()
result = app.invoke({"field1": "value"})

# ── Tool Calling Agent ────────────────────────────────────────
from langchain.tools import tool
from langchain.agents import create_tool_calling_agent, AgentExecutor

@tool
def my_tool(input: str) -> str:
    """Tool description for the LLM to understand when to use it"""
    return f"Result for {input}"

agent    = create_tool_calling_agent(llm, [my_tool], prompt)
executor = AgentExecutor(agent=agent, tools=[my_tool])
result   = executor.invoke({"input": "user message"})

# ── LLM-as-Judge ─────────────────────────────────────────────
judge_prompt = """Score this answer 0-10 for {metric}.
Question: {question}
Answer: {answer}
Return JSON: {{"score": N, "reasoning": "..."}}"""

response = judge_llm.invoke(judge_prompt.format(...))
result   = json.loads(response.content)
score    = result["score"] / 10   # Normalize to 0-1

# ── LoRA Fine-Tuning ──────────────────────────────────────────
from peft import LoraConfig, get_peft_model
from trl import SFTTrainer

lora_config = LoraConfig(r=16, lora_alpha=32,
    target_modules=["q_proj","v_proj"], task_type="CAUSAL_LM")
model = get_peft_model(base_model, lora_config)
trainer = SFTTrainer(model=model, train_dataset=dataset,
                     dataset_text_field="text", max_seq_length=2048)
trainer.train()
model.save_pretrained("./output")

# ── Memory Patterns ───────────────────────────────────────────
from langchain.memory import (ConversationBufferWindowMemory,
                               ConversationSummaryBufferMemory)

# Short conversations: buffer last k turns
memory = ConversationBufferWindowMemory(k=5, return_messages=True)

# Long conversations: summarize old turns
memory = ConversationSummaryBufferMemory(llm=llm, max_token_limit=500)

memory.save_context({"input": "question"}, {"output": "answer"})
history = memory.chat_memory.messages
```

### Revision Notes

- RAG pipeline: Load → Clean → Chunk → Embed → Store → Retrieve → Rerank → Generate with sources — each step has quality implications

- Hybrid retrieval: dense (semantic similarity) + sparse (BM25 keyword) with 70/30 weighting captures both semantic and exact-match queries

- LangGraph vs LangChain: LangGraph for cyclic, stateful, multi-agent workflows; LangChain LCEL for linear pipeline chains

- LLM-as-judge: normalize scores (0-10 → 0-1), use temperature=0 for reproducibility, always include reasoning for debugging

- LoRA rank selection: r=8-16 for adaptation tasks, r=32-64 for domain shift; alpha=2×r is standard starting point

- QLoRA: 4-bit NF4 quantization + bfloat16 compute = ~75% memory reduction with <1% quality loss vs full LoRA

- Tool calling agents: tools need clear docstrings (that is how the LLM decides which tool to use), Pydantic models for structured output

- Escalation design: immediate (emergency keywords, critical priority) → conditional (high priority + n attempts) → fallback (max attempts) — always give users a human fallback

- Evaluation thresholds: faithfulness > 0.80, harmlessness > 0.90, relevance > 0.75 — higher bars for safety-critical metrics

- Portfolio presentation: each project needs README with architecture diagram, quickstart commands, sample outputs, and a one-line resume bullet with a quantified outcome

### Further Reading

- LangChain Documentation: https://python.langchain.com/docs/

- LangGraph Documentation: https://langchain-ai.github.io/langgraph/

- RAGAS Evaluation Framework: https://docs.ragas.io

- HuggingFace TRL Documentation: https://huggingface.co/docs/trl

- PEFT Documentation: https://huggingface.co/docs/peft

- Unsloth for faster fine-tuning: https://github.com/unslothai/unsloth

- Building LLM Applications (Chip Huyen): https://huyenchip.com/2023/04/11/llm-engineering.html

- RAG Survey Paper (Gao et al., 2023): https://arxiv.org/abs/2312.10997

### Assignment

Build a Complete AI Legal Document Analyzer as your capstone GenAI project.

Project Brief: Law firms receive hundreds of contracts weekly. Your system must analyze legal documents, answer questions about them, flag risky clauses, compare multiple contracts, and generate summaries for non-lawyers.

Requirements:

- Build a document ingestion pipeline that handles PDFs and DOCX files, preserves document structure (sections, clauses, numbered paragraphs), extracts metadata (party names, dates, contract type) using an LLM, and stores in ChromaDB with rich metadata for filtering.

- Implement a multi-level RAG system: section-level retrieval for broad questions about entire contract sections, clause-level retrieval for specific clause questions, and a hybrid approach that selects the right granularity based on the query type automatically.

- Create a Risk Analysis Agent with three specialized tools: (a) a clause classifier that categorizes clauses into types (liability, indemnification, IP, termination, payment, confidentiality) using zero-shot classification; (b) a risk scorer that rates each clause 1-5 based on risk to a specified party using LLM-as-judge; (c) a comparison tool that identifies material differences between two versions of the same contract type.

- Build a multi-agent summarization system using LangGraph: Legal Analyst agent extracts key terms and obligations, Risk Agent identifies top 5 risky clauses with explanations, Plain English Agent rewrites the summary for non-lawyers, and Quality Agent verifies the summary is accurate and complete.

- Implement a comprehensive evaluation suite: faithfulness evaluation against the source contract text (hallucination detection), clause classification accuracy on 50 manually labeled clauses, risk score consistency (same clause should get same score ±1 across three evaluations), and latency benchmarking for each pipeline stage. Generate a full evaluation report with pass/fail status for each metric and a recommendation on whether the system is ready for production use.

Checkpoint

Current position: Part 11 → Chapter 84 Complete

Part 11: Generative AI and LLM Engineering is now complete.

Next: Part 12 → Chapter 85: MLOps Fundamentals

Type Continue to proceed to Chapter 85.

