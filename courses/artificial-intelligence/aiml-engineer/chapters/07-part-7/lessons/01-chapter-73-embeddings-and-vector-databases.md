---
lesson_id: AIML-ENGINEER-CH07-L01
title: "Embeddings and Vector Databases"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 23
order: 1
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-73-embeddings-and-vector-databases"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Embeddings and Vector Databases

### Learning Objectives

By the end of this chapter you will be able to:

- Explain what embeddings are and why they are the foundation of modern semantic AI systems

- Generate text, image, and multimodal embeddings using production embedding models

- Compute and interpret vector similarity metrics (cosine, dot product, Euclidean)

- Understand vector database architecture and when to use one

- Implement semantic search using FAISS, ChromaDB, Pinecone, Weaviate, Qdrant, and pgvector

- Understand approximate nearest neighbor (ANN) algorithms (HNSW, IVF, PQ) at a conceptual level

- Answer embeddings and vector database interview questions with production-level depth

### Introduction

If LLM APIs are the "brain" of a GenAI system, embeddings and vector databases are its "memory index." Every RAG pipeline, every semantic search feature, every recommendation system built with LLMs relies on converting text (or images, audio, code) into vectors that capture meaning — and then efficiently finding the closest vectors among millions or billions of candidates.

This chapter builds the conceptual and practical foundation for Chapter 76 (RAG), which is one of the most heavily tested skills in 2026 GenAI engineering interviews. Get this chapter right, and RAG will feel like an obvious extension rather than a leap.

### 75.1 What are Embeddings

An embedding is a dense numeric vector representation of a piece of data (text, image, audio) such that semantically similar inputs produce vectors that are close together in vector space.

# Conceptually:
# "The cat sat on the mat"     -> [0.021, -0.114, 0.532, ..., 0.008]  (1536 numbers)
# "A feline rested on the rug" -> [0.019, -0.109, 0.541, ..., 0.011]  (very close to above!)
# "Stock markets crashed today" -> [-0.512, 0.203, -0.078, ..., 0.291] (far away)

Unlike older representations like Bag-of-Words or TF-IDF (Chapter 67), which are sparse and capture only word overlap, modern embeddings are dense (every dimension carries information) and capture semantic meaning — synonyms, paraphrases, and related concepts end up close together even with zero shared words.

### Why Embeddings Matter for AI Engineers

- Semantic search — find documents by meaning, not keyword match

- RAG retrieval — fetch relevant context for LLMs (Chapter 76)

- Recommendation systems — find similar items/users (Chapter 98)

- Clustering and deduplication — group similar content

- Classification — embeddings + a simple classifier often beat training a model from scratch

- Anomaly detection — outliers sit far from cluster centers in embedding space

### 75.2 Text, Image, and Multimodal Embeddings

### Text Embeddings

```py
from openai import OpenAI
client = OpenAI()

response = client.embeddings.create(
    model="text-embedding-3-small",
    input="Retrieval-Augmented Generation combines search with LLM generation."
)
vector = response.data[0].embedding
print(f"Dimensions: {len(vector)}")   # 1536
```

### Image Embeddings (CLIP-style)

# Using HuggingFace CLIP for image embeddings
from transformers import CLIPModel, CLIPProcessor
from PIL import Image
import torch

model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
processor = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")

image = Image.open("product_photo.jpg")
inputs = processor(images=image, return_tensors="pt")

with torch.no_grad():
    image_embedding = model.get_image_features(**inputs)

print(image_embedding.shape)   # torch.Size([1, 512])

### Multimodal Embeddings (Text + Image in Same Space)

# CLIP's superpower: text and images share the same embedding space
text_inputs = processor(text=["a red sports car", "a bowl of fruit"],
                         return_tensors="pt", padding=True)

with torch.no_grad():
    text_embeddings = model.get_text_features(**text_inputs)
    image_embeddings = model.get_image_features(**inputs)

# You can now compute similarity between the image and each text description
# to find which caption best matches the image — this is the basis of
# content-based image retrieval and zero-shot image classification (Chapter 64)

### 75.3 Embedding Models (2026 Landscape)

# Open-source embeddings with sentence-transformers (self-hosted, no API cost)
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("BAAI/bge-base-en-v1.5")
embeddings = model.encode([
    "Machine learning engineers deploy models to production.",
    "Data scientists analyze large datasets."
])
print(embeddings.shape)   # (2, 768)

### Choosing an Embedding Model

# Decision framework
def choose_embedding_model(requirements):
    if requirements["data_privacy"] == "strict":
        return "BGE or E5 (self-hosted)"
    if requirements["multilingual"]:
        return "Cohere Embed v3 or multilingual-E5"
    if requirements["budget"] == "low" and requirements["volume"] == "high":
        return "text-embedding-3-small or self-hosted BGE"
    if requirements["domain"] == "code":
        return "Voyage AI code embeddings or text-embedding-3-large"
    return "text-embedding-3-small (solid default)"

Critical rule: you must use the same embedding model for indexing your documents and for embedding queries at search time. Mixing models produces vectors in incompatible spaces — similarity scores become meaningless.

### 75.4 Vector Similarity Metrics

### Cosine Similarity

Measures the angle between two vectors, ignoring magnitude. Most common metric for text embeddings.

```py
import numpy as np

def cosine_similarity(a, b):
    a, b = np.array(a), np.array(b)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

vec1 = [0.2, 0.5, 0.1]
vec2 = [0.25, 0.48, 0.15]
print(f"Cosine similarity: {cosine_similarity(vec1, vec2):.4f}")
# Range: -1 (opposite) to 1 (identical direction)
```

### Dot Product

```py
def dot_product(a, b):
    return np.dot(np.array(a), np.array(b))

# If embeddings are already normalized to unit length,
# dot product and cosine similarity produce identical rankings
# but dot product is computationally cheaper (no division/norm step)
```

### Euclidean (L2) Distance

```py
def euclidean_distance(a, b):
    return np.linalg.norm(np.array(a) - np.array(b))

# Lower = more similar (this is a distance, not a similarity)
# Sensitive to vector magnitude, unlike cosine similarity
```

### Which Metric to Use

# Most embedding models (OpenAI, BGE) produce vectors where
# cosine similarity and normalized dot product give identical rankings.
# Always check your embedding model's documentation for the recommended metric.

### 75.5 Vector Database Fundamentals

A vector database stores embeddings alongside metadata and provides efficient similarity search over millions to billions of vectors — something a brute-force loop cannot do at scale.

### Why Not Just Use a Python List?

# Brute-force search — works fine for small datasets
def naive_search(query_vector, all_vectors, top_k=5):
    similarities = [cosine_similarity(query_vector, v) for v in all_vectors]
    ranked = sorted(enumerate(similarities), key=lambda x: x[1], reverse=True)
    return ranked[:top_k]

# Problem: O(n) comparison per query. At 10 million vectors,
# this becomes too slow for real-time applications (seconds, not milliseconds)

### What a Vector Database Provides

- Approximate Nearest Neighbor (ANN) indexing — sub-linear search time at scale

- Metadata filtering — combine vector similarity with structured filters (category="electronics" AND price<500)

- CRUD operations — insert, update, delete vectors without rebuilding the whole index

- Persistence and scalability — distributed storage, replication, sharding

- Hybrid search — combining dense vector search with sparse keyword search (BM25)

### Core Architecture Pattern

┌─────────────┐     ┌──────────────┐     ┌────────────────┐
│  Raw Data   │ --> │  Embedding   │ --> │  Vector Store   │
│ (docs/text) │     │    Model     │     │  (index + meta) │
└─────────────┘     └──────────────┘     └────────────────┘
                                                  │
                                          Query embedding
                                                  │
                                                  ▼
                                          ┌────────────────┐
                                          │  ANN Search    │
                                          │  (top-k results)│
                                          └────────────────┘

### 75.6 FAISS (Facebook AI Similarity Search)

FAISS is a library (not a full database) for extremely fast vector search — great for research, prototyping, and read-heavy in-memory workloads.

```py
pip_install = "pip install faiss-cpu"   # or faiss-gpu
 import faiss
import numpy as np

# Simulate 10,000 document embeddings of dimension 768
dimension = 768
num_docs = 10_000
document_embeddings = np.random.random((num_docs, dimension)).astype("float32")

# Build a flat (exact) index using L2 distance
index = faiss.IndexFlatL2(dimension)
index.add(document_embeddings)
print(f"Total vectors indexed: {index.ntotal}")

# Search
query_embedding = np.random.random((1, dimension)).astype("float32")
k = 5
distances, indices = index.search(query_embedding, k)

print(f"Top {k} nearest document indices: {indices[0]}")
print(f"Distances: {distances[0]}")
 # For larger datasets, use an approximate index for speed
nlist = 100   # number of clusters
quantizer = faiss.IndexFlatL2(dimension)
index_ivf = faiss.IndexIVFFlat(quantizer, dimension, nlist)

index_ivf.train(document_embeddings)   # IVF requires a training step
index_ivf.add(document_embeddings)
index_ivf.nprobe = 10   # number of clusters to search — tradeoff: speed vs recall

distances, indices = index_ivf.search(query_embedding, k)
```

FAISS limitation: no built-in persistence, metadata filtering, or multi-tenancy — it's a search algorithm library, not a database. Production systems usually pair FAISS with a metadata store, or use a full vector database instead.

### 75.7 ChromaDB

ChromaDB is a lightweight, developer-friendly open-source vector database — the most common choice for prototyping RAG applications and small-to-medium production use cases.

```py
pip_install = "pip install chromadb"
 import chromadb

client = chromadb.Client()   # in-memory; use PersistentClient for disk storage
collection = client.create_collection(name="ml_documents")

# Add documents — Chroma can auto-embed, or you can pass your own embeddings
collection.add(
    documents=[
        "Random Forest is an ensemble of decision trees using bagging.",
        "Gradient Boosting builds trees sequentially to correct prior errors.",
        "Transformers use self-attention to process sequences in parallel."
    ],
    metadatas=[
        {"topic": "ensemble_learning"},
        {"topic": "ensemble_learning"},
        {"topic": "deep_learning"}
    ],
    ids=["doc1", "doc2", "doc3"]
)

results = collection.query(
    query_texts=["How do decision tree ensembles work?"],
    n_results=2
)
print(results["documents"])
print(results["distances"])
 # Metadata filtering combined with vector search
results = collection.query(
    query_texts=["explain sequence modeling"],
    n_results=2,
    where={"topic": "deep_learning"}   # only search within this topic
)
 # Persistent storage for real applications
persistent_client = chromadb.PersistentClient(path="./chroma_db")
collection = persistent_client.get_or_create_collection(name="ml_documents")
```

### 75.8 Pinecone

Pinecone is a fully managed, cloud-native vector database built for production scale with minimal operational overhead.

```py
pip_install = "pip install pinecone"
 from pinecone import Pinecone, ServerlessSpec

pc = Pinecone(api_key=os.environ["PINECONE_API_KEY"])

pc.create_index(
    name="ml-knowledge-base",
    dimension=1536,
    metric="cosine",
    spec=ServerlessSpec(cloud="aws", region="us-east-1")
)

index = pc.Index("ml-knowledge-base")

index.upsert(vectors=[
    {"id": "doc1", "values": [0.01]*1536, "metadata": {"topic": "ml"}},
    {"id": "doc2", "values": [0.02]*1536, "metadata": {"topic": "dl"}},
])

results = index.query(
    vector=[0.015]*1536,
    top_k=3,
    include_metadata=True,
    filter={"topic": {"$eq": "ml"}}
)
print(results["matches"])
```

Why teams choose Pinecone: zero infrastructure management, automatic scaling to billions of vectors, and strong SLAs — at the cost of vendor lock-in and ongoing subscription cost, versus self-hosted alternatives.

### 75.9 Weaviate

Weaviate is an open-source vector database with strong support for hybrid search and built-in modules for embedding generation.

```py
pip_install = "pip install weaviate-client"
 import weaviate
from weaviate.classes.init import Auth

client = weaviate.connect_to_local()   # or connect_to_weaviate_cloud for hosted

collection = client.collections.create(
    name="MLDocuments",
    vectorizer_config=weaviate.classes.config.Configure.Vectorizer.text2vec_openai()
)

collection.data.insert({
    "content": "Attention mechanisms let models weigh input relevance dynamically.",
    "topic": "deep_learning"
})

results = collection.query.near_text(
    query="how do models focus on relevant input",
    limit=3
)
for obj in results.objects:
    print(obj.properties)

client.close()
```

Weaviate's differentiator: native hybrid search (near_text + bm25 combined) and built-in vectorizer modules that handle embedding generation server-side.

### 75.10 Qdrant

Qdrant is an open-source vector database known for strong filtering performance and a straightforward Rust-based engine (fast and resource-efficient).

```py
pip_install = "pip install qdrant-client"
 from qdrant_client import QdrantClient
from qdrant_client.models import VectorParams, Distance, PointStruct

client = QdrantClient(url="http://localhost:6333")   # or QdrantClient(path="./qdrant_data")

client.create_collection(
    collection_name="ml_docs",
    vectors_config=VectorParams(size=768, distance=Distance.COSINE)
)

client.upsert(
    collection_name="ml_docs",
    points=[
        PointStruct(id=1, vector=[0.1]*768, payload={"topic": "nlp"}),
        PointStruct(id=2, vector=[0.2]*768, payload={"topic": "cv"}),
    ]
)

results = client.search(
    collection_name="ml_docs",
    query_vector=[0.15]*768,
    limit=2,
    query_filter={"must": [{"key": "topic", "match": {"value": "nlp"}}]}
)
print(results)
```

### 75.11 pgvector (PostgreSQL)

pgvector adds vector similarity search directly into PostgreSQL — ideal when your team already runs Postgres and wants to avoid adding a new database system.

```py
-- Enable the extension
CREATE EXTENSION vector;

-- Create a table with a vector column
CREATE TABLE documents (
    id SERIAL PRIMARY KEY,
    content TEXT,
    embedding VECTOR(1536)
);

-- Insert a document with its embedding
INSERT INTO documents (content, embedding)
VALUES ('Transformers revolutionized NLP.', '[0.01, 0.02, ...]');

-- Similarity search using cosine distance operator
SELECT content, 1 - (embedding <=> '[0.015, 0.019, ...]') AS similarity
FROM documents
ORDER BY embedding <=> '[0.015, 0.019, ...]'
LIMIT 5;

-- Create an HNSW index for fast approximate search at scale
CREATE INDEX ON documents USING hnsw (embedding vector_cosine_ops);
 # Using pgvector from Python via psycopg2/SQLAlchemy
import psycopg2

conn = psycopg2.connect("dbname=mlapp user=postgres")
cur = conn.cursor()

query_embedding = [0.015, 0.019] + [0.0] * 1534   # example vector
cur.execute("""
    SELECT content, 1 - (embedding <=> %s::vector) AS similarity
    FROM documents
    ORDER BY embedding <=> %s::vector
    LIMIT 5;
""", (query_embedding, query_embedding))

for row in cur.fetchall():
    print(row)
```

Why teams choose pgvector: no new infrastructure, transactional consistency with your existing relational data, and the ability to JOIN vector search results with regular SQL tables in a single query — something dedicated vector DBs can't do as naturally.

### 75.12 ANN Algorithms (HNSW, IVF, PQ)

Exact nearest-neighbor search is O(n) per query — too slow at scale. Approximate Nearest Neighbor (ANN) algorithms trade a small amount of accuracy for massive speed gains.

### HNSW (Hierarchical Navigable Small World)

Builds a multi-layer graph where each layer is a "highway" for fast
traversal. Search starts at the top sparse layer and descends,
narrowing toward the actual nearest neighbors — similar to how
you'd navigate a country via highways, then local roads, then streets.

- Very high recall (accuracy) and fast query speed

- Higher memory usage since it stores graph connections

- Default choice for most modern vector databases (Qdrant, Weaviate, pgvector)

### IVF (Inverted File Index)

Clusters all vectors into 'nlist' groups (via k-means) at index time.
At query time, only the 'nprobe' closest clusters are searched instead
of the entire dataset — dramatically reducing comparisons.

- Faster to build than HNSW, lower memory overhead

- Recall depends heavily on nprobe — too low misses true neighbors

### PQ (Product Quantization)

Compresses each vector by splitting it into sub-vectors and replacing
each sub-vector with the ID of its nearest centroid from a small codebook.
This shrinks storage from, say, 768 floats (3072 bytes) down to a
handful of bytes per vector.

- Massive memory savings — enables billion-scale indexes on modest hardware

- Some accuracy loss due to compression; often combined with IVF (IVF-PQ)

### Practical Tradeoff Table

```py
# Interview-relevant intuition: 
# more nprobe (IVF) or higher ef_search (HNSW) => higher recall, slower query
# This recall/speed dial is a standard tuning knob you should be able to discuss
```

### Common Mistakes

Mixing embedding models between indexing and querying. If documents were embedded with text-embedding-3-small and the query is embedded with a different model, similarity scores become meaningless — always use the same model for both.

Not normalizing vectors when using dot product, leading to similarity rankings dominated by vector magnitude rather than direction.

Choosing an exact (flat) index for a large-scale production system, causing search latency to grow linearly and eventually violate latency SLAs as data grows.

Ignoring metadata filtering needs when selecting a vector database. A team that later needs WHERE category='electronics' AND price<500 combined with vector search should evaluate this capability upfront, not after migration is painful.

Treating vector similarity as absolute truth. A high cosine similarity score means "related in embedding space," not "factually correct" or "relevant to the user's actual intent" — this becomes critical in RAG evaluation (Chapter 76, 83).

### Interview Questions

### Beginner Level

What is an embedding, and why is it useful for search?

An embedding is a dense numeric vector representation of data (text, image, etc.) where semantic similarity is captured as geometric closeness in vector space. It's useful for search because it allows finding conceptually related content even without exact keyword overlap — for example, a query about "car" can match documents about "automobile" because their embeddings are close, unlike keyword-based search.

What is the difference between cosine similarity and Euclidean distance?

Cosine similarity measures the angle between two vectors, ignoring their magnitude — it answers "do these vectors point in the same direction?" Euclidean distance measures the straight-line distance between two vector endpoints, which is sensitive to magnitude. For most text embedding use cases, cosine similarity is preferred because direction (semantic meaning) matters more than magnitude.

Why can't you just use a Python list and a for loop for vector search in production?

A brute-force loop computes similarity against every vector, which is O(n) per query. At millions or billions of vectors, this becomes far too slow for real-time applications. Vector databases use approximate nearest neighbor algorithms (like HNSW) that achieve sub-linear search time by trading a small amount of accuracy for large speed gains.

### Intermediate Level

Explain how HNSW achieves fast approximate search.

HNSW builds a multi-layered graph structure where higher layers contain fewer nodes with longer-range connections (acting like highways) and lower layers contain more nodes with short-range connections (like local streets). A search starts at the top layer, greedily moves toward the query vector, then descends to progressively denser layers, refining the search each time. This avoids comparing against every vector, achieving logarithmic-like search complexity in practice, at the cost of higher memory usage for storing graph edges.

When would you choose a self-hosted vector database over a managed one like Pinecone?

Self-hosted options (Qdrant, Weaviate, Chroma, pgvector) make sense when data privacy/compliance requires keeping data on-premises, when cost at very high scale favors owning infrastructure over per-query/storage billing, or when the team already operates the required infrastructure (e.g., existing PostgreSQL for pgvector). Managed services like Pinecone make sense when engineering time is scarcer than budget, or when rapid scaling without operational overhead is the priority.

What is the role of metadata filtering in vector search, and why does it matter for RAG systems?

Metadata filtering restricts vector search to a subset of vectors matching structured conditions (e.g., department="finance", date > 2025-01-01) before or during similarity ranking. This matters for RAG because pure semantic similarity alone might retrieve outdated, access-restricted, or irrelevant-category documents that happen to be semantically close — filtering enforces business logic and access control that embeddings alone cannot express.

### Advanced Level

Explain the IVF-PQ combination and why it's used for billion-scale vector search.

IVF (Inverted File Index) first clusters the vector space using k-means into nlist groups, so a query only needs to search the nprobe nearest clusters rather than the whole dataset, reducing the candidate set. PQ (Product Quantization) then compresses each vector by decomposing it into sub-vectors and encoding each with a small codebook index, drastically shrinking memory footprint from full 32-bit floats to a few bytes per vector. Combined, IVF narrows the search space and PQ enables that narrowed space to still fit in memory even at billion-vector scale, at the cost of some recall due to both approximate clustering and lossy compression.

How would you evaluate whether a vector search system's retrieval quality is good enough for a production RAG application?

Build a labeled evaluation set of (query, relevant_document_ids) pairs, then measure retrieval metrics like Recall@k and Mean Reciprocal Rank (MRR) against it. Beyond pure retrieval metrics, evaluate downstream RAG-specific quality using frameworks like RAGAS (Chapter 76, 83) that assess context relevance and faithfulness of the final generated answer, since high vector similarity doesn't guarantee the retrieved chunk is actually useful for answering the specific question. It's also important to A/B test different embedding models, chunk sizes, and ANN recall settings against real user queries rather than relying solely on offline benchmarks.

### Practical Exercises

Exercise 1: Generate embeddings for 10 sentences spanning 3 distinct topics (e.g., cooking, machine learning, sports) using sentence-transformers. Compute a full pairwise cosine similarity matrix and verify that sentences within the same topic score higher than sentences across topics.

Exercise 2: Build a FAISS flat index over 5,000 randomly generated 384-dimension vectors. Compare query latency between IndexFlatL2 (exact) and IndexIVFFlat (approximate) with varying nprobe values, and plot the speed/recall tradeoff.

Exercise 3: Using ChromaDB, index 20 short documents on different ML topics with metadata tags. Write queries that combine semantic search with metadata filtering, and verify the filter correctly restricts results.

Exercise 4: Implement your own simplified IVF search from scratch using scikit-learn's KMeans for clustering and NumPy for the nearest-cluster + within-cluster search steps. Compare its results against a brute-force search on the same dataset.

Exercise 5: Write a function that detects near-duplicate documents in a corpus by embedding all documents and flagging pairs with cosine similarity above 0.95 — a common real-world use case for deduplicating training data.

### Mini Project: Semantic Document Search Engine

```py
# semantic_search_engine.py
# A complete semantic search system with local embeddings and ChromaDB
# No API costs — runs entirely with open-source models

from sentence_transformers import SentenceTransformer
import chromadb
import time

class SemanticSearchEngine:
    """
    A production-style semantic search engine over a document collection.
    Uses local embeddings (no API cost) and ChromaDB for indexing.
    """

    def __init__(self, collection_name="documents"):
        print("Loading embedding model...")
        self.model = SentenceTransformer("BAAI/bge-base-en-v1.5")
        self.client = chromadb.Client()
        self.collection = self.client.create_collection(name=collection_name)
        self.doc_count = 0

    def add_documents(self, documents, metadatas=None):
        """Embed and index a batch of documents"""
        if metadatas is None:
            metadatas = [{} for _ in documents]

        start = time.time()
        embeddings = self.model.encode(documents).tolist()
        elapsed = time.time() - start

        ids = [f"doc_{self.doc_count + i}" for i in range(len(documents))]
        self.collection.add(
            documents=documents,
            embeddings=embeddings,
            metadatas=metadatas,
            ids=ids
        )
        self.doc_count += len(documents)
        print(f"Indexed {len(documents)} documents in {elapsed:.3f}s "
              f"(total: {self.doc_count})")

    def search(self, query, top_k=3, filter_metadata=None):
        """Search the indexed documents semantically"""
        query_embedding = self.model.encode([query]).tolist()

        kwargs = {
            "query_embeddings": query_embedding,
            "n_results": top_k
        }
        if filter_metadata:
            kwargs["where"] = filter_metadata

        results = self.collection.query(**kwargs)
        return self._format_results(results)

    def _format_results(self, results):
        formatted = []
        for doc, distance, metadata in zip(
            results["documents"][0],
            results["distances"][0],
            results["metadatas"][0]
        ):
            # ChromaDB returns L2 distance by default; convert to a similarity-like score
            similarity = 1 / (1 + distance)
            formatted.append({
                "document": doc,
                "similarity": round(similarity, 4),
                "metadata": metadata
            })
        return formatted

    def print_results(self, query, results):
        print(f"\nQuery: '{query}'")
        print("-" * 70)
        for i, r in enumerate(results, 1):
            print(f"{i}. [{r['similarity']:.4f}] {r['document']}")
            if r['metadata']:
                print(f"   Metadata: {r['metadata']}")
        print("-" * 70)


def main():
    engine = SemanticSearchEngine()

    documents = [
        "Random Forest builds multiple decision trees and averages their predictions.",
        "Gradient Boosting sequentially trains weak learners to correct previous errors.",
        "Transformers use self-attention to model relationships across a sequence.",
        "BERT is a bidirectional transformer pretrained with masked language modeling.",
        "K-Means clustering partitions data into k groups by minimizing within-cluster variance.",
        "Convolutional Neural Networks use filters to detect spatial patterns in images.",
        "RAG systems retrieve relevant documents before generating an LLM response.",
        "LoRA fine-tunes large models efficiently by training small low-rank adapter matrices.",
        "Support Vector Machines find the maximum-margin hyperplane separating classes.",
        "Vector databases enable fast approximate nearest neighbor search at scale.",
    ]

    metadatas = [
        {"category": "classical_ml"},
        {"category": "classical_ml"},
        {"category": "deep_learning"},
        {"category": "nlp"},
        {"category": "classical_ml"},
        {"category": "deep_learning"},
        {"category": "genai"},
        {"category": "genai"},
        {"category": "classical_ml"},
        {"category": "genai"},
    ]

    engine.add_documents(documents, metadatas)

    # Query 1: general semantic search
    results = engine.search("How do ensemble tree models work?", top_k=3)
    engine.print_results("How do ensemble tree models work?", results)

    # Query 2: semantic search + metadata filter
    results = engine.search(
        "efficient model adaptation techniques",
        top_k=3,
        filter_metadata={"category": "genai"}
    )
    engine.print_results("efficient model adaptation techniques (genai only)", results)


if __name__ == "__main__":
    main()
```

What this project teaches:

- End-to-end pipeline: embed → index → query → rank

- Local, cost-free embeddings using sentence-transformers

- Combining semantic search with metadata filtering, the core RAG retrieval pattern

- Converting distance to an interpretable similarity score

- A directly reusable foundation for the RAG chatbot project in Chapter 76

### Chapter Summary

- Embeddings are dense vectors that place semantically similar content close together in vector space, unlike sparse keyword-based representations

- The same embedding model must be used for both indexing and querying, or similarity scores become meaningless

- Cosine similarity is the standard metric for text embeddings; dot product and Euclidean distance have specific use cases

- Vector databases add ANN indexing, metadata filtering, persistence, and scalability on top of raw similarity search

- FAISS is a fast search library without database features; ChromaDB, Pinecone, Weaviate, and Qdrant are full vector databases with different tradeoffs; pgvector integrates vector search into existing PostgreSQL infrastructure

- HNSW, IVF, and PQ are the core ANN algorithms — each trades some combination of speed, memory, and recall

- High vector similarity indicates semantic relatedness, not factual correctness — this distinction matters heavily for RAG evaluation

### Cheat Sheet

```py
# Generate embeddings (OpenAI)
client.embeddings.create(model="text-embedding-3-small", input=text)

# Generate embeddings (local, free)
from sentence_transformers import SentenceTransformer
model = SentenceTransformer("BAAI/bge-base-en-v1.5")
embeddings = model.encode(texts)

# Cosine similarity
np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

# FAISS
index = faiss.IndexFlatL2(dim); index.add(vectors)
distances, indices = index.search(query_vector, k)

# ChromaDB
collection.add(documents=[...], metadatas=[...], ids=[...])
collection.query(query_texts=[...], n_results=5, where={...})

# pgvector SQL
SELECT * FROM docs ORDER BY embedding <=> query_vector LIMIT 5;

# ANN tradeoff knobs
IVF: nprobe (more = higher recall, slower)
HNSW: ef_search (more = higher recall, slower)
```

### Revision Notes

- Embeddings = dense vectors capturing semantic meaning; similar meaning → close vectors

- Must use identical embedding model for indexing and querying

- Cosine similarity = angle-based, ignores magnitude; default for text

- FAISS = search library only, no persistence/metadata; Chroma/Pinecone/Weaviate/Qdrant = full vector DBs

- pgvector = vector search inside PostgreSQL, good for teams already on Postgres

- HNSW = graph-based, high recall, high memory; IVF = clustering-based, tunable via nprobe; PQ = compression for scale

- Vector similarity ≠ factual correctness — critical distinction for RAG systems

- Metadata filtering combines structured conditions with semantic search

### Further Reading

- FAISS GitHub: https://github.com/facebookresearch/faiss

- ChromaDB Docs: https://docs.trychroma.com

- Pinecone Docs: https://docs.pinecone.io

- Weaviate Docs: https://weaviate.io/developers/weaviate

- Qdrant Docs: https://qdrant.tech/documentation

- pgvector GitHub: https://github.com/pgvector/pgvector

- Sentence-Transformers: https://www.sbert.net

- MTEB Leaderboard (embedding model benchmarks): https://huggingface.co/spaces/mteb/leaderboard

### Assignment

Extend the Semantic Document Search Engine mini project into a Duplicate Detection and Corpus Cleaning Tool:

- Load a corpus of at least 50 short text snippets (can be synthetically generated variations of the same handful of core ideas)

- Embed all documents using sentence-transformers

- Compute pairwise cosine similarity across the full corpus

- Flag any pair with similarity above a configurable threshold (e.g., 0.92) as a near-duplicate

- Build clusters of near-duplicates (if A~B and B~C, group A, B, C together) using a simple union-find or graph connected-components approach (preview of Chapter 32)

- Output a cleaned corpus keeping only one representative document per duplicate cluster

- Print a report: original count, duplicate clusters found, final cleaned count

This assignment is directly relevant to real GenAI engineering work — training data deduplication and RAG knowledge-base cleaning are common production tasks.

CHECKPOINT: Current Position: Part 11 → Chapter 75 Complete Next: Part 11 → Chapter 76: Retrieval-Augmented Generation (RAG)

Type "Continue" to proceed to Chapter 76.

## ================================================

