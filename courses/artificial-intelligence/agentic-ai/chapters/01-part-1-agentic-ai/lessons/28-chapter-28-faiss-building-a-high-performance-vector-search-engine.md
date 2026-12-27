---
lesson_id: AGENTIC-AI-CH01-L28
title: "Chapter 28 — FAISS – Building a High-Performance Vector Search Engine"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 23
order: 28
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-28-faiss-building-a-high-performance-vector-search-engine"
---

**Summary.** Chapter 28 — FAISS – Building a High-Performance Vector Search Engine
**Prerequisites.** None recorded.

---

# Chapter 28 — FAISS – Building a High-Performance Vector Search Engine

Chapter 28 of 50

Beginner to Intermediate

Estimated learning time: 2–3 hours · Theory + Python practicals

## Introduction

In Chapter 27, we learned how embeddings convert text into numerical vectors and how cosine similarity helps us find related content.

Our semantic search engine compared a search query against every document vector one by one.

That approach works for a small collection of documents. But imagine a system containing:

- 10,000 programming tutorials.

- 100,000 research papers.

- 500,000 customer support records.

- Millions of text chunks from PDF documents.

Comparing every query against every stored vector can become expensive and slow.

We need a more efficient way to organize and search vectors.

This is where FAISS comes in.

FAISS (Facebook AI Similarity Search) is a library developed by Meta for efficient similarity search and clustering of dense vectors. It provides different indexing strategies to search large collections of vectors.

FAISS is especially useful in:

- Semantic search engines

- RAG applications

- AI document assistants

- Research paper retrieval

- Recommendation systems

- Image similarity search

- Large-scale vector retrieval

By the end of this chapter, you will build a working semantic search system using FAISS and connect it to the RAG architecture from Chapter 26.

## Learning objectives

You will learn to:

- Understand what FAISS is and why it is used.

- Understand vector indexing and similarity search.

- Compare exact and approximate nearest-neighbor search.

- Create a FAISS index using NumPy vectors.

- Search vectors using L2 distance and inner product.

- Save and load FAISS indexes.

- Integrate FAISS with LangChain.

- Build a semantic document search application.

- Understand FAISS limitations and production considerations.

## What is FAISS?

FAISS is a vector search library that helps find vectors similar to a given query vector.

Suppose we have these document embeddings:

```text
Document A → [0.21, 0.84, 0.32, 0.67]
Document B → [0.19, 0.81, 0.35, 0.69]
Document C → [0.92, 0.13, 0.76, 0.24]
Document D → [0.25, 0.80, 0.30, 0.65]
```

A user submits a query:

"Explain machine learning."

The embedding model converts this query into a vector.

FAISS searches the stored vectors and returns the closest matches.

Instead of manually comparing every vector in our Python code, FAISS uses optimized indexing and search algorithms.

How FAISS works

Documents

Text, PDFs, research papers, tutorials

Embedding model

Converts documents into vectors

FAISS index

Organizes and indexes vectors

User query

Converted into a query vector

FAISS similarity search

Top-K similar documents

## Why do we need a vector index?

A vector index is a data structure designed to organize vectors so that similar vectors can be retrieved efficiently.

Consider a collection of one million vectors.

Without an index, a straightforward search might calculate the distance between the query and every stored vector.

This is called a brute-force or exhaustive search.

A suitable index can reduce the amount of work needed, depending on the indexing algorithm and configuration.

### Brute-force search

- Query vector

- |

- +---- Compare with vector 1

- |

- +---- Compare with vector 2

- |

- +---- Compare with vector 3

- |

- +---- Compare with vector 4

- |

- +---- ...

- |

- +---- Compare with vector 1,000,000

- |

- v

- Rank all results

- |

- v

- Return top 5

### Indexed search

- Query vector

- |

- v

- FAISS index

- |

- v

- Search relevant vector regions

- |

- v

- Retrieve candidates

- |

- v

- Return nearest matches

The important distinction is that not every FAISS index uses the same search strategy. Some perform exhaustive search; others use approximate search to improve speed and memory efficiency.

## Important terminology

Before writing code, understand these terms.

| Term | Meaning |
| --- | --- |
| Vector | Numerical representation of information |
| Index | Data structure that organizes vectors for search |
| Dimension | Number of values in a vector |
| Similarity | How closely two vectors are related |
| Distance | Mathematical separation between vectors |
| Nearest neighbor | Vector closest to a query vector |
| Top-K | Number of nearest results to return |
| ANN | Approximate Nearest Neighbor |
| Recall | How many relevant results are successfully retrieved |

## Types of FAISS indexes

FAISS provides multiple index types. Choosing the right one depends on dataset size, memory, speed, and accuracy requirements.

### IndexFlatL2

`IndexFlatL2` performs exact nearest-neighbor search using squared Euclidean distance.

Characteristics:

- Simple to use.

- Exact search.

- Does not require training.

- Stores vectors directly.

- Can require significant computation for large collections.

Example:

```python
import faiss

dimension = 384

index = faiss.IndexFlatL2(dimension)

```
### IndexFlatIP

`IndexFlatIP` performs exact search using inner product.

Inner product can be used for cosine similarity when vectors are normalized to unit length.

Example:

index = faiss.IndexFlatIP(dimension)

### IndexIVFFlat

IVF stands for Inverted File Index.

Instead of searching every vector, IVF partitions vectors into clusters and searches selected clusters.

Characteristics:

- Requires training.

- Can be faster for larger datasets.

- Search quality depends on configuration.

- Uses nprobe to control how many clusters are searched.

### IndexHNSWFlat

HNSW stands for Hierarchical Navigable Small World.

It uses a graph-based structure to support approximate nearest-neighbor search.

Characteristics:

- Fast approximate retrieval.

- Does not require a separate clustering training step.

- Uses additional memory for graph connections.

- Search speed and recall depend on parameters.

### IndexIVFPQ

PQ stands for Product Quantization.

It compresses vectors into compact representations.

Characteristics:

- Reduces memory usage.

- Useful for large vector collections.

- Introduces approximation.

- Requires training and parameter selection.

## Comparing FAISS index types

| Index | Search type | Training required? | Main use |
| --- | --- | --- | --- |
| IndexFlatL2 | Exact | No | Euclidean distance search |
| IndexFlatIP | Exact | No | Inner product search |
| IndexIVFFlat | Approximate | Yes | Larger collections |
| IndexHNSWFlat | Approximate | No separate training | Graph-based retrieval |
| IndexIVFPQ | Approximate | Yes | Compressed vector search |

Beginner recommendation: Start with `IndexFlatL2` and `IndexFlatIP`. Understand exact search before moving to more advanced indexes.

## How does FAISS perform similarity search?

FAISS works with numerical matrices rather than raw text.

Suppose we have 1,000 documents, each represented by a vector with 384 dimensions.

The document matrix has this shape:

(1000, 384)

This means:

- 1,000 rows: one row per document.

- 384 columns: one numerical value per dimension.

A query is also converted into a vector:

(1, 384)

FAISS searches the index and returns two important outputs:

- Distances: How far the query is from each matching vector.

- Indices: The positions of the matching vectors in the index.

The Python API uses `add()` to insert vectors and `search()` to retrieve nearest neighbors. FAISS expects NumPy arrays of `float32` for these operations.

GitHub+1

## Practical 1: Create your first FAISS index

Let's begin with manually created vectors. This will help you understand FAISS without needing an embedding API.

### Install FAISS

pip install -U faiss-cpu numpy

For a beginner, the CPU package is sufficient. You do not need a GPU to complete this chapter.

If installation fails on Windows, try using a compatible Python environment through Conda or Ubuntu/WSL. Package compatibility depends on your Python version and platform.

### Create a simple index

Create a file named `first_index.py`.

```python
import faiss
import numpy as np

# Number of dimensions in each vector
dimension = 4

# Create sample document vectors
documents = np.array([
    [0.1, 0.2, 0.3, 0.4],
    [0.2, 0.3, 0.4, 0.5],
    [0.8, 0.7, 0.6, 0.5],
    [0.9, 0.8, 0.7, 0.6],
    [0.15, 0.25, 0.35, 0.45]
], dtype="float32")

# Create the FAISS index
index = faiss.IndexFlatL2(dimension)

# Add document vectors
index.add(documents)

print("Index created successfully!")
print("Number of vectors:", index.ntotal)
print("Is index trained:", index.is_trained)
```

Run:

python first_index.py

Expected output:

- Index created successfully!

- Number of vectors: 5

- Is index trained: True

### Understand the code

1. Import libraries

```python
import faiss
import numpy as np
```

FAISS performs vector indexing and searching. NumPy stores the vectors as numerical arrays.

2. Define vector dimensions

dimension = 4

Every vector must contain exactly four values in this example.

3. Create vectors

documents = np.array([...], dtype="float32")

FAISS uses single-precision floating-point values for its standard vector input.

4. Create the index

index = faiss.IndexFlatL2(dimension)

This creates an exact L2 search index.

5. Add vectors

index.add(documents)

The five vectors are now stored in the index.

6. Check the index

index.ntotal

This tells us how many vectors are stored.

## Practical 2: Search for the nearest vectors

Now let's search the index.

Add this code to `first_index.py`:

```python
# Create a query vector
query = np.array([
    [0.12, 0.22, 0.32, 0.42]
], dtype="float32")

# Number of results
k = 3

# Search
distances, indices = index.search(query, k)

print("\nSearch results:")

for i in range(k):
    print(
        f"Rank {i + 1}: "
        f"Index={indices[0][i]}, "
        f"Distance={distances[0][i]:.4f}"
    )

```
### Expected result

You should receive three nearest vector indices, ordered from smallest to largest squared L2 distance.

The exact values can be calculated from the sample vectors.

For example, the query is closest to the first vector because their numerical values are very similar.

### Understand the output

distances, indices = index.search(query, k)

FAISS returns two arrays:

Distances

[[distance_1, distance_2, distance_3]]

Indices

[[index_1, index_2, index_3]]

The first index represents the closest matching vector.

FAISS search result structure

Distances

Squared L2 distance

# 0.0004

# 0.0024

# 0.0040

Indices

Positions in index

# 0

# 4

# 1

Illustrative layout only; your actual output is calculated from the vectors.

One important detail: `IndexFlatL2` returns squared Euclidean distances, not the square-rooted Euclidean distance. Smaller values indicate closer vectors.

GitHub+1

## Practical 3: Use FAISS for cosine similarity

In Chapter 27, we learned cosine similarity.

FAISS supports inner-product search through `IndexFlatIP`.

For normalized vectors, inner product produces the same ranking as cosine similarity.

### Example

```python
import faiss
import numpy as np

documents = np.array([
    [1.0, 2.0, 3.0],
    [1.0, 2.0, 2.0],
    [3.0, 1.0, 0.0],
    [1.2, 2.1, 3.1]
], dtype="float32")

# Normalize vectors
faiss.normalize_L2(documents)

# Create inner-product index
index = faiss.IndexFlatIP(3)

# Add vectors
index.add(documents)

# Query vector
query = np.array([
    [1.0, 2.0, 3.0]
], dtype="float32")

# Normalize query
faiss.normalize_L2(query)

# Search
scores, indices = index.search(query, 3)

print("Cosine similarity results:")

for score, idx in zip(scores[0], indices[0]):
    print(
        "Index:", idx,
        "Similarity:", round(float(score), 4)
    )

```
### Why normalize vectors?

Normalization scales a vector to unit length.

After normalization:

\[ \|A\|=1 \]

Therefore:

\[ A\cdot B=\operatorname{cosine}(A,B) \]

This allows us to use the efficient inner-product search index for cosine similarity.

Important: Normalize both the stored vectors and the query vectors. Normalizing only one side will not give the intended cosine-similarity calculation.

GitHub+1

## Practical 4: Store and load a FAISS index

Imagine you have generated embeddings for 10,000 documents.

You should not need to regenerate all those embeddings every time your application starts.

FAISS allows you to save an index and load it later.

### Save an index

```python
import faiss
import numpy as np

dimension = 4

vectors = np.array([
    [0.1, 0.2, 0.3, 0.4],
    [0.2, 0.3, 0.4, 0.5],
    [0.8, 0.7, 0.6, 0.5]
], dtype="float32")

index = faiss.IndexFlatL2(dimension)

index.add(vectors)

# Save index
faiss.write_index(index, "my_faiss.index")

print("Index saved successfully.")

```
### Load an index
import faiss

# Load previously saved index
index = faiss.read_index("my_faiss.index")

print("Index loaded successfully.")
print("Stored vectors:", index.ntotal)

The saved FAISS index contains the indexed vectors and indexing structure. It does not automatically store your original document text, titles, or custom metadata.

You must store and maintain those separately, or use a wrapper such as LangChain's FAISS integration.

Security warning: Only load index files from trusted sources. FAISS index files should not be treated as safe, verified application data simply because they have an `.index` extension.

## Practical 5: FAISS with LangChain

So far, we have used FAISS directly.

However, in real RAG applications, we often work with:

- Document loaders

- Text splitters

- Embedding models

- Vector stores

- Retrievers

- LLMs

LangChain provides a FAISS integration that connects these components.

### Install dependencies

pip install -U faiss-cpu langchain langchain-community langchain-openai python-dotenv

### Understand the integration

LangChain's FAISS integration connects three important components:

- FAISS index: Stores and searches vectors.

- Document store: Stores original document content and metadata.

- ID mapping: Connects FAISS vector positions to document IDs.

This is important because FAISS itself primarily searches numerical vectors. It does not automatically understand your original document titles or content.

Docs by LangChain+1

### Create a LangChain FAISS vector store

Create `langchain_faiss.py`:

```python
from dotenv import load_dotenv

from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_core.documents import Document

load_dotenv()

# 1. Initialize embedding model
embeddings = OpenAIEmbeddings(
    model="text-embedding-3-small"
)

# 2. Create documents
documents = [
    Document(
        page_content="Python is a programming language.",
        metadata={"subject": "Programming"}
    ),
    Document(
        page_content="Machine learning learns patterns from data.",
        metadata={"subject": "AI"}
    ),
    Document(
        page_content="SQL is used to manage relational databases.",
        metadata={"subject": "Database"}
    ),
    Document(
        page_content="Neural networks are used in deep learning.",
        metadata={"subject": "Deep Learning"}
    )
]

# 3. Generate embeddings and build FAISS index
vector_store = FAISS.from_documents(
    documents,
    embeddings
)

print("FAISS vector store created!")

# 4. Search documents
query = "How do computers learn from data?"

results = vector_store.similarity_search(
    query,
    k=3
)

# 5. Display results
for i, doc in enumerate(results, 1):

    print(f"\nResult {i}")
    print("Content:", doc.page_content)
    print("Metadata:", doc.metadata)

```
### What happens internally?

When you execute:

- vector_store = FAISS.from_documents(

- documents,

- embeddings

- )

LangChain:

- Takes the document content.

- Generates embeddings.

- Creates an appropriate FAISS index.

- Adds the vectors.

- Stores the original documents and metadata.

- Maintains the mapping between vector positions and documents.

When you execute:

results = vector_store.similarity_search(query, k=3)

LangChain embeds the query, searches the FAISS index, and returns the three most relevant documents.

## Save and reload a LangChain vector store

You can save the complete LangChain vector-store data locally.

### Save

vector_store.save_local("course_faiss_index")

This creates a directory containing the FAISS index and associated document-store data.

### Reload

- vector_store = FAISS.load_local(

- "course_faiss_index",

- embeddings,

- allow_dangerous_deserialization=True

- )

The `allow_dangerous_deserialization=True` option permits loading the serialized Python document store. Use it only when you trust the files and their source. Never enable it for arbitrary files uploaded by users.

### Search after loading

- results = vector_store.similarity_search(

- "Explain deep learning",

- k=2

- )

- for doc in results:

- print(doc.page_content)

LangChain documents these saving and loading operations in its FAISS integration guide.

Docs by LangChain+1

## Practical 6: Build a PDF search engine using FAISS

Now let's combine the knowledge from Chapters 26, 27, and 28.

Our goal is to create a system that:

- Reads a PDF.

- Splits it into chunks.

- Generates embeddings.

- Stores embeddings in FAISS.

- Searches for relevant chunks.

- Displays the matching content and page information.

### Project structure

```text
faiss_pdf_search/
│
├── documents/
│   └── sample.pdf
│
├── faiss_index/
│
├── .env
├── main.py
└── requirements.txt

```
### Install dependencies

pip install -U faiss-cpu langchain langchain-community langchain-openai langchain-text-splitters pypdf python-dotenv

### Configure your API key

.env

OPENAI_API_KEY=your_api_key_here

### Complete implementation

main.py

```python
from pathlib import Path

from dotenv import load_dotenv

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS

load_dotenv()

PDF_PATH = "documents/sample.pdf"
INDEX_PATH = "faiss_index"


# 1. Load PDF
def load_pdf(path):

    if not Path(path).is_file():
        raise FileNotFoundError(f"PDF not found: {path}")

    loader = PyPDFLoader(path)

    documents = loader.load()

    return documents


# 2. Split documents
def split_documents(documents):

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=150
    )

    chunks = splitter.split_documents(documents)

    return chunks


# 3. Create vector store
def create_vector_store(chunks):

    embeddings = OpenAIEmbeddings(
        model="text-embedding-3-small"
    )

    vector_store = FAISS.from_documents(
        chunks,
        embeddings
    )

    vector_store.save_local(INDEX_PATH)

    return vector_store


# 4. Load existing vector store
def load_vector_store():

    embeddings = OpenAIEmbeddings(
        model="text-embedding-3-small"
    )

    return FAISS.load_local(
        INDEX_PATH,
        embeddings,
        allow_dangerous_deserialization=True
    )


# 5. Search documents
def search_documents(vector_store, query):

    results = vector_store.similarity_search(
        query,
        k=4
    )

    return results


# 6. Main application
def main():

    print("FAISS PDF Search Engine")

    if Path(INDEX_PATH).is_dir():
        vector_store = load_vector_store()
        print("Existing index loaded.")

    else:
        documents = load_pdf(PDF_PATH)

        chunks = split_documents(documents)

        print("Total PDF chunks:", len(chunks))

        vector_store = create_vector_store(chunks)

        print("FAISS index created and saved.")

    while True:

        query = input(
            "\nEnter your question (or type exit): "
        )

        if query.lower().strip() == "exit":
            break

        if not query.strip():
            print("Please enter a search query.")
            continue

        results = search_documents(
            vector_store,
            query
        )

        print("\nRelevant document chunks:\n")

        for i, doc in enumerate(results, 1):

            print(f"Result {i}")
            print("Page:", doc.metadata.get("page", "Unknown"))
            print("Content:", doc.page_content)
            print("-" * 60)


if __name__ == "__main__":
    main()

```
### Important implementation notes

- Put your PDF inside the documents folder.

- The PDF must contain extractable text. Scanned PDFs require OCR before normal text retrieval.

- This application stores its index locally.

- The saved index should be rebuilt if you change the embedding model or its configuration.

- The example assumes the saved index is trusted.

- For a real application, track document changes and provide a way to rebuild or update the index.

### How this differs from a complete RAG system

Our PDF application retrieves relevant text but does not yet ask an LLM to generate an answer.

- PDF

- |

- v

- Text extraction

- |

- v

- Chunking

- |

- v

- Embeddings

- |

- v

- FAISS

- |

- v

- Search query

- |

- v

- Relevant chunks

- |

- v

- Display results

To make this a RAG application, we would add an LLM after retrieval:

- User question

- |

- v

- FAISS retrieval

- |

- v

- Relevant document chunks

- |

- v

- LLM + retrieved context

- |

- v

- Generated answer

We will build a complete PDF question-answering agent in Chapter 30.

## Understanding approximate search: IVF

We have mostly used exact search so far.

Let's understand how approximate search works.

Imagine a collection of 100,000 vectors.

Instead of comparing a query against every vector, an IVF index organizes vectors into clusters.

- 100,000 document vectors

- |

- v

- Clustering process

- |

- +-----+-----+

- |     |     |

- Cluster 1  Cluster 2 ... Cluster N

- |     |                |

- v     v                v

- Vectors Vectors         Vectors

When a query arrives:

- FAISS finds the nearest cluster centroids.

- It searches selected clusters.

- It returns the closest candidate vectors.

This can reduce search work, but it may miss some true nearest neighbors.

### Create an IVF index

```python
import faiss
import numpy as np

dimension = 64
number_of_vectors = 10000

# Generate sample vectors
vectors = np.random.random(
    (number_of_vectors, dimension)
).astype("float32")

# Number of clusters
nlist = 100

# Number of clusters to search
nprobe = 10

# Create quantizer
quantizer = faiss.IndexFlatL2(dimension)

# Create IVF index
index = faiss.IndexIVFFlat(
    quantizer,
    dimension,
    nlist,
    faiss.METRIC_L2
)

# Train the index
index.train(vectors)

# Add vectors
index.add(vectors)

# Configure search
index.nprobe = nprobe

# Search
query = vectors[0:1]

distances, indices = index.search(query, 5)

print("Nearest vector indices:", indices)
print("Distances:", distances)

```
### Understand the important parameters

| Parameter | Meaning |
| --- | --- |
| dimension | Number of values per vector |
| nlist | Number of clusters |
| nprobe | Number of clusters searched |
| train() | Learns the clustering structure |
| add() | Adds vectors to the index |
| search() | Retrieves nearest neighbors |

Important: IVF requires representative training data. The number of clusters and probes should be tuned against your actual dataset and retrieval requirements. A larger `nprobe` generally searches more clusters and can improve recall, but may increase latency.

GitHub+2

## FAISS vs other vector databases

FAISS is not the only technology available for vector search.

FAISS

A high-performance vector search library. Useful for local indexing, research, and custom retrieval systems.

Chroma

A developer-friendly vector database for AI applications and retrieval.

Pinecone

A managed vector database service for applications that need hosted infrastructure.

Qdrant

A vector database with similarity search and metadata filtering capabilities.

PostgreSQL + pgvector

Useful when you want relational data and vector search in the same database.

### Comparison

| Feature | FAISS | Chroma | Pinecone | Qdrant |
| --- | --- | --- | --- | --- |
| Main role | Vector search library | Vector database | Managed vector database | Vector database |
| Local usage | Yes | Yes | Hosted service | Yes |
| Metadata | Through external mapping or wrappers | Supported | Supported | Supported |
| Managed hosting | Not built in | Available through ecosystem | Yes | Yes |
| Best starting point | Vector search fundamentals | Simple RAG applications | Managed production search | Flexible vector retrieval |

Important distinction: FAISS is primarily a vector search library, not a complete database server. It does not automatically provide all the services associated with a database, such as user management, network APIs, distributed replication, or transactional application data management.

## Common mistakes

| Mistake | Why it is a problem | Solution |
| --- | --- | --- |
| Incorrect vector dimensions | Index cannot accept incompatible vectors | Check dimensions |
| Using float64 arrays | Standard FAISS input expects float32 | Use astype("float32") |
| Forgetting IVF training | IVF cannot search an untrained index | Call train() |
| Wrong distance interpretation | L2 returns squared distances | Remember smaller means closer |
| Mixing embedding models | Vector spaces may be incompatible | Use a consistent model |
| Losing document mapping | Search results cannot be connected to source content | Maintain metadata and IDs |
| Blindly loading serialized files | Potential security risk | Only load trusted files |
| Using approximate search without testing | Relevant results may be missed | Evaluate recall and latency |

## Best practices

- Start with IndexFlatL2 or IndexFlatIP.

- Use normalized vectors when applying cosine similarity through inner product.

- Use the same embedding model for indexing and querying.

- Store original documents and metadata separately from the raw FAISS index.

- Save indexes instead of regenerating embeddings unnecessarily.

- Benchmark search latency and retrieval quality.

- Use IVF, HNSW, or compressed indexes only when your workload justifies them.

- Test approximate search against an exact baseline.

- Protect index files and serialized document stores.

- Maintain a reproducible process for rebuilding your index.

## Chapter summary

In this chapter, we learned:

- FAISS is a library for efficient similarity search and clustering.

- A vector index organizes numerical vectors.

- IndexFlatL2 performs exact squared L2 search.

- IndexFlatIP performs inner-product search.

- Normalized vectors allow inner product to represent cosine similarity.

- FAISS uses add() and search() for indexing and retrieval.

- FAISS indexes can be saved and loaded.

- IVF, HNSW, and PQ offer alternative indexing strategies.

- LangChain connects FAISS with documents, embeddings, and metadata.

- FAISS can form the retrieval layer of a RAG application.

## Knowledge check

Chapter 28 quiz

0/5 answered

1. What is the primary purpose of FAISS?

Writing Python code

Efficient vector similarity search

Creating HTML pages

Training every type of neural network

2. Which index performs exact L2 search?

IndexIVFFlat

IndexHNSWFlat

IndexFlatL2

IndexIVFPQ

3. What does index.add() do?

Adds vectors to an index

Deletes vectors

Trains an LLM

Creates a PDF

4. What is the purpose of IVF clustering?

To generate text

To organize vectors into clusters for selective search

To encrypt PDFs

To normalize every document

5. What does FAISS return from search()?

Only document titles

Distances and vector indices

Only embeddings

A generated paragraph

Submit answers

## Practical assignment

Required practice

Build a Course Notes Vector Search Engine.

Requirements:

- Collect at least 50 course notes or text chunks.

- Generate embeddings using Sentence Transformers or OpenAI.

- Create an IndexFlatL2 or normalized IndexFlatIP index.

- Insert all vectors into FAISS.

- Search using natural-language questions.

- Display the top five matching documents.

- Display each document's title and category.

- Save the index locally.

- Load the index again without regenerating all embeddings.

- Compare the results with your Chapter 27 NumPy search engine.

Advanced challenge: Create an IVF index and compare its retrieval quality and search speed with `IndexFlatL2` on a larger dataset.

## Chapter completion checklist

Learning progress

0/8

I understand what FAISS does.

I can create an IndexFlatL2 index.

I can add and search vectors.

I understand IndexFlatIP and vector normalization.

I can save and reload an index.

I can use FAISS through LangChain.

I understand the basics of IVF and approximate search.

I have completed the course notes search assignment.

## Further reading

## What's next?

Chapter 29: LlamaIndex – Connecting LLMs with Your Data

We will learn how LlamaIndex loads, organizes, indexes, retrieves, and connects private data to language models.

Next learning goal: Understand how to build data-centric AI applications using LlamaIndex.

Type next to begin Chapter 29.

# Part VI – RAG & Vector Databases

