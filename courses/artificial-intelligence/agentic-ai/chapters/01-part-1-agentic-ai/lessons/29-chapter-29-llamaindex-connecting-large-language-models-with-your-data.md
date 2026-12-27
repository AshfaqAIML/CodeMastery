---
lesson_id: AGENTIC-AI-CH01-L29
title: "Chapter 29 — LlamaIndex – Connecting Large Language Models with Your Data"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 29
order: 29
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-29-llamaindex-connecting-large-language-models-with-your-data"
---

**Summary.** Chapter 29 — LlamaIndex – Connecting Large Language Models with Your Data
**Prerequisites.** None recorded.

---

# Chapter 29 — LlamaIndex – Connecting Large Language Models with Your Data

Chapter 29 of 50

Beginner to Intermediate

Estimated learning time: 2–3 hours

Prerequisites: Chapters 1–28, Python fundamentals, embeddings, RAG, and basic vector search.

## Introduction

Imagine you have a collection of 500 PDF documents containing programming tutorials, research papers, technical manuals, and course notes.

You want to build an AI assistant that can:

- Read these documents.

- Understand their content.

- Search for relevant information.

- Answer questions using the documents.

- Display the sources used to generate answers.

A normal LLM cannot automatically access all your private documents. You need a system that connects the documents to the model.

In Chapter 26, we learned about Retrieval-Augmented Generation (RAG). In Chapter 27, we studied embeddings, and in Chapter 28, we learned how FAISS searches vector collections.

Now we will study LlamaIndex, a framework designed to connect LLMs with external data.

LlamaIndex helps developers build applications that can ingest, organize, index, retrieve, and query private or external information using language models.

It is useful for:

- Document question-answering systems.

- Research assistants.

- Enterprise knowledge assistants.

- PDF chat applications.

- Database question-answering systems.

- Retrieval-augmented generation pipelines.

- Agentic applications that use external knowledge.

## Learning objectives

By the end of this chapter, you will be able to:

- Explain what LlamaIndex is.

- Understand its architecture and major components.

- Understand documents, nodes, indexes, and retrievers.

- Load data from different sources.

- Create document chunks and embeddings.

- Build a vector index.

- Query an index using an LLM.

- Integrate FAISS with LlamaIndex.

- Build a practical document question-answering application.

- Understand how LlamaIndex supports agentic AI systems.

## What is LlamaIndex?

LlamaIndex is an open-source framework for building applications powered by LLMs using external data.

It provides tools for connecting language models with information stored in:

- PDF files.

- Word documents.

- Text files.

- Websites.

- Databases.

- APIs.

- Cloud storage.

- Other structured and unstructured sources.

Consider this example.

You have a PDF containing 300 pages of Python programming lessons.

You ask:

"What is the difference between a Python list and a tuple?"

LlamaIndex can help your application:

- Load the PDF.

- Extract its text.

- Divide the text into smaller pieces.

- Generate embeddings.

- Store the indexed information.

- Retrieve relevant sections when you ask a question.

- Send those sections to an LLM.

- Generate an answer based on the retrieved information.

This is a practical implementation of RAG.

## Why do we need LlamaIndex?

An LLM is trained on a particular collection of information. It does not automatically know the contents of every private file, database, or document you own.

For example:

- Your private documents

- |

- v

- PDF files

- Word files

- Text files

- Databases

- |

- v

- LlamaIndex

- |

- v

- Data indexing

- |

- v

- Information retrieval

- |

- v

- LLM

- |

- v

- Context-based answer

Without a retrieval system, you would need to manually provide relevant information to the model.

LlamaIndex helps automate much of this process.

## LlamaIndex vs LangChain

You have already studied LangChain and LangGraph in Part V. Both LangChain and LlamaIndex can be used to develop LLM applications, but they emphasize different aspects.

| Feature | LangChain | LlamaIndex |
| --- | --- | --- |
| Main focus | Building LLM applications and workflows | Connecting LLMs with external data |
| Data ingestion | Supported | Major area of focus |
| Document indexing | Supported | Major area of focus |
| Retrieval | Supported | Supported |
| Agents | Supported | Supported |
| Workflow orchestration | LangGraph | Workflows and related tools |
| RAG applications | Supported | Major area of focus |

Important: These frameworks overlap. LlamaIndex is not a replacement for LangChain, and LangChain is not limited to agent development.

You can choose either framework or combine them when a project benefits from both.

## Core architecture of LlamaIndex

Before writing code, understand its major components.

### Documents

A document represents a source of information.

Examples:

- A PDF file.

- A text file.

- A webpage.

- A database record.

A document typically contains text and metadata.

### Nodes

A node is a smaller unit of information derived from a document.

For example, a 100-page PDF might be divided into 200 smaller text chunks.

Each chunk can become a node.

### Data connectors

Data connectors load information from different sources.

For example:

- PDF files.

- Word documents.

- Websites.

- Databases.

### Transformations

Transformations process data before indexing.

Examples:

- Text splitting.

- Metadata extraction.

- Text normalization.

- Embedding generation.

### Indexes

An index organizes data so that it can be retrieved efficiently.

LlamaIndex provides different index structures, including:

- VectorStoreIndex.

- SummaryIndex.

- TreeIndex.

- KeywordTableIndex.

### Retrievers

A retriever finds relevant nodes based on a query.

For example, a student asks:

"Explain supervised learning."

The retriever searches the indexed content and returns relevant chunks.

### Query engines

A query engine combines retrieval and response generation to answer a question using indexed data.

### Response synthesizers

A response synthesizer combines retrieved information into a final answer. Its behavior depends on the selected response mode.

## LlamaIndex architecture diagram

- DATA SOURCES

- |

- +-----------+-----------+

- |           |           |

- PDF        Website    Database

- |           |           |

- +-----------+-----------+

- |

- v

- DATA LOADERS

- |

- v

- DOCUMENTS

- |

- v

- TRANSFORMATIONS

- |

- v

- NODES

- |

- v

- EMBEDDING MODEL

- |

- v

- VECTOR INDEX

- |

- v

- RETRIEVER

- |

- USER QUESTION

- |

- v

- QUERY ENGINE

- |

- v

- LLM RESPONSE

- |

- v

- FINAL ANSWER

This is a simplified architecture. Actual implementations may use different storage systems, retrievers, query engines, and response synthesizers.

## Installing LlamaIndex

LlamaIndex uses a modular package structure. You install the integrations required by your application.

For our examples, we will use:

- LlamaIndex core framework.

- OpenAI integration for language models.

- OpenAI integration for embeddings.

- File readers for loading documents.

- PDF support.

### Install dependencies

Open your terminal:

pip install -U llama-index llama-index-llms-openai llama-index-embeddings-openai llama-index-readers-file python-dotenv

For FAISS integration, install:

pip install -U faiss-cpu llama-index-vector-stores-faiss

### Project structure

```text
llamaindex_project/
│
├── documents/
│   └── sample.pdf
│
├── storage/
│
├── .env
├── main.py
└── requirements.txt

```
### Configure your API key

Create `.env`:

OPENAI_API_KEY=your_api_key_here

Add `.env` to `.gitignore`:

- .env

- .venv/

- __pycache__/

- storage/

Do not upload API keys to GitHub.

## Understanding the main LlamaIndex components

Before building applications, let's understand the important Python classes.

| Component | Python class or method | Purpose |
| --- | --- | --- |
| Document loader | SimpleDirectoryReader | Loads local files |
| Document | Document | Represents source content |
| Node parser | SentenceSplitter | Divides documents into chunks |
| Embedding model | OpenAIEmbedding | Converts text into vectors |
| Index | VectorStoreIndex | Organizes data for retrieval |
| Retriever | as_retriever() | Retrieves relevant nodes |
| Query engine | as_query_engine() | Retrieves information and generates responses |
| Storage | StorageContext | Configures storage components |
| Persistence | persist() | Saves index data |

These are the core building blocks we will use in the practical exercises.

## Practical 1: Load documents using LlamaIndex

Let's begin by loading documents from a directory.

LlamaIndex provides `SimpleDirectoryReader`, which can load supported local file formats such as PDF, DOCX, Markdown, text, and CSV.

### Create the documents folder

```text
llamaindex_project/
└── documents/
    ├── python.pdf
    ├── machine_learning.pdf
    └── database.pdf

```
### Write the Python program

Create `load_documents.py`:

```python
from llama_index.core import SimpleDirectoryReader

# Load all supported files from the directory
reader = SimpleDirectoryReader(
    input_dir="documents"
)

# Extract document content
documents = reader.load_data()

print("Total documents loaded:", len(documents))

# Display document information
for index, document in enumerate(documents, 1):

    print(f"\nDocument {index}")

    print("Content:")
    print(document.text[:500])

    print("Metadata:")
    print(document.metadata)

    print("-" * 50)
```

Run:

python load_documents.py

### Understand the code

Step 1: Import the reader

from llama_index.core import SimpleDirectoryReader

This imports the component responsible for loading files.

Step 2: Select the directory

- reader = SimpleDirectoryReader(

- input_dir="documents"

- )

This tells LlamaIndex where to find the files.

Step 3: Load the data

documents = reader.load_data()

The reader extracts the available content and returns document objects.

Step 4: Inspect the documents

- document.text

- document.metadata

The text contains extracted content, while metadata can contain information such as filename and file location.

Important: A scanned PDF may contain images rather than extractable text. Such documents require OCR before normal text-based indexing. Also, inspect extracted content to catch extraction errors.

The supported formats and directory-loading options are documented in the official reader guide.

Developer Documentation

## Practical 2: Understand Documents and Nodes

A document and a node are not the same thing.

A document generally represents the original source, while nodes are smaller units created from that source for processing and retrieval.

Consider a document:

- Title: Introduction to Python

- Python is a programming language.

- It supports object-oriented programming.

- Python is commonly used in data science.

After splitting, it might produce three nodes:

- Document

- |

- +---- Node 1: Python is a programming language.

- |

- +---- Node 2: It supports object-oriented programming.

- |

- +---- Node 3: Python is commonly used in data science.

Each node can have metadata and relationships to its source document.

### Create nodes manually

Create `create_nodes.py`:

```python
from llama_index.core import Document
from llama_index.core.node_parser import SentenceSplitter

document = Document(
    text=(
        "Python is a programming language. "
        "It supports object-oriented programming. "
        "Python is commonly used in data science. "
        "It also supports web development."
    ),
    metadata={
        "title": "Introduction to Python",
        "category": "Programming"
    }
)

splitter = SentenceSplitter(
    chunk_size=15,
    chunk_overlap=3
)

nodes = splitter.get_nodes_from_documents(
    [document]
)

print("Total nodes:", len(nodes))

for index, node in enumerate(nodes, 1):

    print(f"\nNode {index}")
    print("Text:", node.text)
    print("Metadata:", node.metadata)

```
### Important parameters

| Parameter | Meaning |
| --- | --- |
| chunk_size | Target maximum chunk size in tokens |
| chunk_overlap | Amount of overlap between neighboring chunks |
| get_nodes_from_documents() | Converts documents into nodes |

The `SentenceSplitter` tries to preserve sentence boundaries while creating chunks. Actual chunk sizes can vary according to sentence boundaries and tokenizer behavior.

### Why is overlap useful?

Suppose a document contains:

- Chunk 1:

- Machine learning is a branch of AI.

- Chunk 2:

- It enables computers to learn from data.

Without overlap, important context can be separated.

With overlap:

- Chunk 1:

- Machine learning is a branch of AI.

- Chunk 2:

- Machine learning is a branch of AI.

- It enables computers to learn from data.

Overlap helps preserve context between neighboring chunks. Too much overlap, however, creates duplicate content and increases storage and embedding costs.

## Practical 3: Create your first VectorStoreIndex

Now we will build an index from documents.

LlamaIndex's `VectorStoreIndex` is one of its most important components.

It converts document content into nodes, generates embeddings, and organizes the resulting vectors for retrieval.

### Create a basic index

Create `create_index.py`:

- from llama_index.core import (

- SimpleDirectoryReader,

- VectorStoreIndex,

- Settings

- )

- from llama_index.llms.openai import OpenAI

- from llama_index.embeddings.openai import OpenAIEmbedding

- # Configure the language model

- Settings.llm = OpenAI(

- model="gpt-4o-mini",

- temperature=0

- )

- # Configure the embedding model

- Settings.embed_model = OpenAIEmbedding(

- model="text-embedding-3-small"

- )

- # Load documents

- documents = SimpleDirectoryReader(

- input_dir="documents"

- ).load_data()

- # Create vector index

- index = VectorStoreIndex.from_documents(

- documents,

- show_progress=True

- )

- print("Vector index created successfully!")

The model names are examples; check current model availability and account access before running.

### What happens internally?

When you execute:

- index = VectorStoreIndex.from_documents(

- documents,

- show_progress=True

- )

LlamaIndex performs several operations:

- Receives the documents.

- Processes them into nodes.

- Generates embeddings for the nodes.

- Creates a vector index.

- Stores the indexed information using its configured storage components.

The default vector store is an in-memory store, which is useful for learning but should not be mistaken for permanent storage.

The official `VectorStoreIndex` guide explains this indexing process.

Developer Documentation+1

## Practical 4: Query your documents

Creating an index is only part of the process. We also need to retrieve information and generate answers.

LlamaIndex provides a query engine for this purpose.

Add the following to `create_index.py`:

- # Create a query engine

- query_engine = index.as_query_engine(

- similarity_top_k=3

- )

- # Ask a question

- response = query_engine.query(

- "What is Python used for?"

- )

- print("\nAnswer:")

- print(response)

### Understand the code

`as_query_engine()` creates an interface that combines retrieval and response generation.

`similarity_top_k=3` requests up to three relevant nodes for the query.

The query engine then uses the configured LLM to generate a response using retrieved information.

### Display source information

We should also inspect the retrieved sources.

- response = query_engine.query(

- "What is Python used for?"

- )

- print("Answer:")

- print(response)

- print("\nSources:")

- for source in response.source_nodes:

- print("\nSource content:")

- print(source.node.text)

- print("Metadata:")

- print(source.node.metadata)

- print("Similarity score:")

- print(source.score)

This helps us understand which document chunks contributed to the answer.

Important: A similarity score is a retrieval signal, not proof that the generated answer is correct. Always inspect the retrieved text when building systems that need reliable answers.

## Practical 5: Save and reload the index

Our current index exists in memory.

If we close the application, we do not automatically retain the in-memory index.

LlamaIndex supports persistence, allowing us to save the storage context and reload it later.

### Save the index

- index.storage_context.persist(

- persist_dir="storage"

- )

- print("Index saved successfully.")

### Reload the index

Create `load_index.py`:

- from llama_index.core import (

- StorageContext,

- load_index_from_storage

- )

- # Load existing storage

- storage_context = StorageContext.from_defaults(

- persist_dir="storage"

- )

- # Reconstruct index

- index = load_index_from_storage(

- storage_context

- )

- print("Index loaded successfully.")

- # Create query engine

- query_engine = index.as_query_engine()

- response = query_engine.query(

- "Explain the main topics in these documents."

- )

- print(response)

The embedding model configuration must remain compatible with the vectors already stored.

Important: LlamaIndex's default local storage is useful for development. It is not a replacement for a managed, durable, or distributed database when an application requires those capabilities.

Developer Documentation+1

## Practical 6: Integrate FAISS with LlamaIndex

In Chapter 28, we used FAISS directly. Now we will connect it to LlamaIndex.

This combination is useful when you want:

- LlamaIndex for document loading and retrieval workflows.

- FAISS for vector indexing and similarity search.

- An embedding model for converting documents into vectors.

- An LLM for generating answers.

### Architecture

- PDF DOCUMENTS

- |

- v

- LLAMAINDEX

- |

- v

- DOCUMENT NODES

- |

- v

- OPENAI EMBEDDINGS

- |

- v

- FAISS INDEX

- |

- v

- VECTOR RETRIEVAL

- |

- v

- QUERY ENGINE

- |

- v

- OPENAI

- |

- v

- FINAL ANSWER

### Step 1: Install dependencies

pip install -U faiss-cpu llama-index llama-index-vector-stores-faiss llama-index-llms-openai llama-index-embeddings-openai llama-index-readers-file python-dotenv

### Step 2: Create the project

```text
llamaindex_faiss/
│
├── documents/
│   └── sample.pdf
│
├── storage/
│
├── .env
└── main.py

```
### Step 3: Configure the API key

.env

OPENAI_API_KEY=your_api_key_here

### Step 4: Create the FAISS vector store

Create `main.py`:

```python
import faiss

from dotenv import load_dotenv

from llama_index.core import (
    Settings,
    SimpleDirectoryReader,
    StorageContext,
    VectorStoreIndex
)

from llama_index.embeddings.openai import OpenAIEmbedding
from llama_index.llms.openai import OpenAI
from llama_index.vector_stores.faiss import FaissVectorStore

load_dotenv()

# 1. Configure embedding model
Settings.embed_model = OpenAIEmbedding(
    model="text-embedding-3-small"
)

# 2. Configure language model
Settings.llm = OpenAI(
    model="gpt-4o-mini",
    temperature=0
)

# 3. Create FAISS index
dimension = 1536

faiss_index = faiss.IndexFlatL2(dimension)

# 4. Connect FAISS to LlamaIndex
vector_store = FaissVectorStore(
    faiss_index=faiss_index
)

storage_context = StorageContext.from_defaults(
    vector_store=vector_store
)

# 5. Load documents
documents = SimpleDirectoryReader(
    input_dir="documents"
).load_data()

# 6. Create vector index
index = VectorStoreIndex.from_documents(
    documents,
    storage_context=storage_context,
    show_progress=True
)

# 7. Save the index
index.storage_context.persist(
    persist_dir="storage"
)

print("FAISS and LlamaIndex integration completed!")

# 8. Create query engine
query_engine = index.as_query_engine(
    similarity_top_k=3
)

# 9. Ask a question
question = input("\nAsk a question: ")

response = query_engine.query(question)

print("\nAnswer:")
print(response)

print("\nSources:")

for source in response.source_nodes:
    print(source.node.text[:500])
    print(source.node.metadata)
    print("-" * 40)

```
### Step 5: Run the application

python main.py

### Important technical detail

The example uses 1,536 dimensions because the default output dimension of `text-embedding-3-small` is 1,536.

If you change the embedding model or configure a different output dimension, you must update the FAISS index dimension to match.

FAISS stores the vectors, while LlamaIndex maintains the document and index information needed to connect retrieved vectors back to their source content.

### Step 6: Load the saved FAISS index

After the index has been created, you can load it in another program without embedding all the documents again.

Create `load_faiss.py`:

```python
import faiss

from dotenv import load_dotenv

from llama_index.core import (
    Settings,
    StorageContext,
    load_index_from_storage
)

from llama_index.embeddings.openai import OpenAIEmbedding
from llama_index.llms.openai import OpenAI
from llama_index.vector_stores.faiss import FaissVectorStore

load_dotenv()

# Configure the same embedding model
Settings.embed_model = OpenAIEmbedding(
    model="text-embedding-3-small"
)

Settings.llm = OpenAI(
    model="gpt-4o-mini",
    temperature=0
)

# Load FAISS index
vector_store = FaissVectorStore.from_persist_dir(
    "./storage"
)

# Reconstruct storage context
storage_context = StorageContext.from_defaults(
    vector_store=vector_store,
    persist_dir="./storage"
)

# Load existing index
index = load_index_from_storage(
    storage_context=storage_context
)

# Query the index
query_engine = index.as_query_engine()

response = query_engine.query(
    "Summarize the documents."
)

print(response)
```

This follows the documented FAISS persistence and loading pattern.

LlamaIndex+1

Security note: Only load persisted index and document-store files that you trust. Validate file sources and access permissions before using persisted data in a shared application.

## Practical 7: Build a complete document question-answering application

Now we will combine everything we have learned into one project.

Chapter project

Project: LlamaIndex Document Assistant

The application will:

- Read PDF documents.

- Extract text.

- Split documents into nodes.

- Generate embeddings.

- Store vectors using FAISS.

- Retrieve relevant information.

- Generate answers using an LLM.

- Display the source documents.

### Project architecture

- USER

- |

- | Ask a question

- v

- DOCUMENT ASSISTANT

- |

- v

- QUERY EMBEDDING

- |

- v

- FAISS VECTOR SEARCH

- |

- v

- RELEVANT DOCUMENT NODES

- |

- v

- CONTEXT CONSTRUCTION

- |

- v

- LLM RESPONSE GENERATION

- |

- v

- ANSWER + SOURCE INFORMATION

### Recommended project structure

```text
document_assistant/
│
├── documents/
│   ├── python.pdf
│   ├── ai.pdf
│   └── database.pdf
│
├── storage/
│
├── config.py
├── ingest.py
├── query.py
├── main.py
├── .env
├── .gitignore
└── requirements.txt

```
### requirements.txt

- llama-index

- llama-index-llms-openai

- llama-index-embeddings-openai

- llama-index-readers-file

- llama-index-vector-stores-faiss

- faiss-cpu

- python-dotenv

### config.py

- from dotenv import load_dotenv

- from llama_index.core import Settings

- from llama_index.llms.openai import OpenAI

- from llama_index.embeddings.openai import OpenAIEmbedding

- load_dotenv()

- # Configure the embedding model

- Settings.embed_model = OpenAIEmbedding(

- model="text-embedding-3-small"

- )

- # Configure the LLM

- Settings.llm = OpenAI(

- model="gpt-4o-mini",

- temperature=0

- )

- DOCUMENT_DIR = "documents"

- STORAGE_DIR = "storage"

- TOP_K = 4

### ingest.py

This module loads documents and creates the vector index.

```python
import faiss

from llama_index.core import (
    SimpleDirectoryReader,
    StorageContext,
    VectorStoreIndex
)

from llama_index.vector_stores.faiss import FaissVectorStore

from config import (
    Settings,
    DOCUMENT_DIR,
    STORAGE_DIR
)


def ingest_documents():

    # Load documents
    reader = SimpleDirectoryReader(
        input_dir=DOCUMENT_DIR
    )

    documents = reader.load_data()

    if not documents:
        raise ValueError("No documents found.")

    print("Documents loaded:", len(documents))

    # Read embedding dimension from configured model
    sample_embedding = Settings.embed_model.get_text_embedding(
        "Embedding dimension test"
    )

    dimension = len(sample_embedding)

    # Create FAISS index
    faiss_index = faiss.IndexFlatL2(dimension)

    vector_store = FaissVectorStore(
        faiss_index=faiss_index
    )

    storage_context = StorageContext.from_defaults(
        vector_store=vector_store
    )

    # Build vector index
    index = VectorStoreIndex.from_documents(
        documents,
        storage_context=storage_context,
        show_progress=True
    )

    # Persist index
    index.storage_context.persist(
        persist_dir=STORAGE_DIR
    )

    print("Document indexing completed.")

    return index


if __name__ == "__main__":
    ingest_documents()

```
### query.py

This module loads the saved index and retrieves answers.

- from pathlib import Path

- from llama_index.core import (

- StorageContext,

- load_index_from_storage

- )

- from llama_index.vector_stores.faiss import FaissVectorStore

- from config import STORAGE_DIR, TOP_K

- def load_index():

- if not Path(STORAGE_DIR).is_dir():

- raise FileNotFoundError(

- "Index not found. Run ingest.py first."

- )

- vector_store = FaissVectorStore.from_persist_dir(

- STORAGE_DIR

- )

- storage_context = StorageContext.from_defaults(

- vector_store=vector_store,

- persist_dir=STORAGE_DIR

- )

- index = load_index_from_storage(

- storage_context=storage_context

- )

- return index

- def ask_question(index, question):

- query_engine = index.as_query_engine(

- similarity_top_k=TOP_K

- )

- response = query_engine.query(question)

- print("\nANSWER")

- print(response)

- print("\nSOURCES")

- for source in response.source_nodes:

- print("\nSource content:")

- print(source.node.text[:500])

- print("Metadata:")

- print(source.node.metadata)

- print("Score:")

- print(source.score)

- return response

### main.py

- from ingest import ingest_documents

- from query import load_index, ask_question

- def main():

- print("LLAMAINDEX DOCUMENT ASSISTANT")

- print("-----------------------------")

- choice = input(

- "Create a new index? (yes/no): "

- ).strip().lower()

- if choice == "yes":

- ingest_documents()

- index = load_index()

- print("\nDocument assistant is ready.")

- while True:

- question = input(

- "\nAsk a question (or type exit): "

- ).strip()

- if question.lower() == "exit":

- print("Goodbye!")

- break

- if not question:

- print("Please enter a question.")

- continue

- try:

- ask_question(index, question)

- except Exception as error:

- print("An error occurred:", error)

- if __name__ == "__main__":

- main()

### .gitignore

- .env

- .venv/

- __pycache__/

- storage/

### How to run the project

First, install the packages:

pip install -r requirements.txt

Place your PDFs in the `documents` directory.

Create the index:

python ingest.py

Start the application:

python main.py

Example interaction:

- LLAMAINDEX DOCUMENT ASSISTANT

- -----------------------------

- Create a new index? (yes/no): no

- Document assistant is ready.

- Ask a question:

- What is supervised learning?

- ANSWER:

- Supervised learning is a machine learning approach

- that trains models using labeled examples...

- SOURCES:

- Source content:

- ...

- Metadata:

- ...

- Score:

- ...

The answer shown above is illustrative. Actual output depends on your PDF contents, retrieval results, and model.

### Project limitations

This is a learning application, not a production-ready enterprise system.

Before deploying it, consider:

- Document updates and deletion.

- Duplicate document detection.

- Access permissions.

- User authentication.

- API cost controls.

- Retrieval evaluation.

- Error handling and logging.

- Handling large PDFs and OCR.

- Index versioning.

- Protection against malicious instructions embedded in documents.

## Understanding retrievers and query engines

Two important concepts in LlamaIndex are retrievers and query engines.

They are related, but they perform different jobs.

### Retriever

A retriever searches an index and returns relevant nodes.

Example:

- retriever = index.as_retriever(

- similarity_top_k=3

- )

- nodes = retriever.retrieve(

- "Explain neural networks."

- )

- for node in nodes:

- print(node.text)

- print(node.score)

The retriever focuses on finding relevant information. It does not independently generate a complete natural-language answer.

### Query engine

A query engine combines retrieval with response generation.

- query_engine = index.as_query_engine(

- similarity_top_k=3

- )

- response = query_engine.query(

- "Explain neural networks."

- )

- print(response)

The query engine retrieves relevant information and uses the configured LLM to synthesize an answer.

### Comparison

| Feature | Retriever | Query engine |
| --- | --- | --- |
| Main purpose | Find relevant information | Answer questions |
| Returns | Nodes | Response |
| Uses retrieval | Yes | Yes |
| Uses LLM generation | Not necessarily | Usually |
| Useful for | Search systems | RAG applications |

## Query engine vs chat engine

LlamaIndex also provides chat engines.

A query engine generally handles an individual question against indexed data.

A chat engine is designed for conversational interactions and can maintain conversation context depending on its configuration.

Example:

- chat_engine = index.as_chat_engine()

- response = chat_engine.chat(

- "What is machine learning?"

- )

- print(response)

You can continue:

- response = chat_engine.chat(

- "Give me a simple example."

- )

- print(response)

The chat engine can use previous conversational context, but you should understand how its selected memory and retrieval configuration work.

| Query engine | Chat engine |
| --- | --- |
| Question-answering interface | Conversational interface |
| Usually focused on individual queries | Designed for follow-up interactions |
| Retrieves and synthesizes answers | Maintains conversational context |
| Useful for document Q&A | Useful for document chat assistants |

## How LlamaIndex supports Agentic AI

Until now, we have mainly used LlamaIndex to retrieve information from documents.

But LlamaIndex can also be used to build AI agents.

An AI agent can use different tools to complete tasks.

For example, imagine a research assistant with these capabilities:

- Search research papers.

- Retrieve information from PDFs.

- Calculate numerical values.

- Summarize research findings.

- Generate a report.

The agent can decide which available tool to use based on the task.

### Example architecture

- USER

- |

- v

- AI RESEARCH AGENT

- |

- TASK EVALUATION

- |

- +---------+---------+

- |         |         |

- v         v         v

- PDF SEARCH  CALCULATOR  WEB SEARCH

- |         |         |

- +---------+---------+

- |

- v

- COLLECT RESULTS

- |

- v

- SYNTHESIZE ANSWER

- |

- v

- FINAL RESPONSE

LlamaIndex provides agent and tool-building capabilities, including agent workflows and integrations with external tools.

A key distinction:

- A query engine answers questions over an index.

- An agent can select and use tools to perform a broader task.

- An agent may use a query engine as one of its tools.

This connects the concepts from Parts II and V with the RAG techniques in Part VI.

For a more advanced implementation, see the official .

Developer Documentation

## Common mistakes

| Mistake | Why it is a problem | Recommended solution |
| --- | --- | --- |
| Treating documents and nodes as identical | They represent different levels of information | Understand the document-to-node process |
| Using huge chunks | Retrieval may become less precise | Experiment with chunk size |
| Ignoring metadata | Source tracking becomes difficult | Preserve document metadata |
| Using only in-memory storage | Data disappears when the application stops | Persist the index or use a persistent backend |
| Changing embedding models without rebuilding vectors | Existing vectors may be incompatible | Rebuild the index |
| Assuming retrieval guarantees correct answers | Retrieved text can be incomplete or irrelevant | Evaluate sources and generated answers |
| Ignoring OCR | Scanned PDFs may produce no usable text | Apply OCR before indexing |
| Exposing private documents | Unauthorized users may access sensitive information | Implement authentication and access control |

## Best practices

- Start with a small collection of documents.

- Understand documents, nodes, and indexes before building complex RAG systems.

- Use meaningful chunk sizes and overlap.

- Preserve source metadata.

- Choose embedding models according to your language and retrieval requirements.

- Use persistent storage when data must survive application restarts.

- Inspect retrieved nodes when debugging poor answers.

- Evaluate retrieval separately from answer generation.

- Keep API credentials outside your source code.

- Add access controls when working with private documents.

- Monitor token usage, latency, and retrieval quality.

## Chapter summary

In this chapter, we learned:

- LlamaIndex connects LLMs with external data.

- Documents represent source information.

- Nodes are smaller units derived from documents.

- Data connectors load information from different sources.

- Transformations prepare documents for indexing.

- VectorStoreIndex organizes information for retrieval.

- Retrievers find relevant nodes.

- Query engines combine retrieval and answer generation.

- Chat engines support conversational interactions.

- LlamaIndex can integrate with FAISS.

- LlamaIndex supports persistent storage.

- LlamaIndex can also support agentic applications.

## Knowledge check

Answer these questions to test your understanding.

Question 1: What is the primary purpose of LlamaIndex?

A. Building operating systems.

B. Connecting LLMs with external data.

C. Designing websites.

D. Compiling Python programs.

Question 2: What is a node?

A. A complete operating system.

B. A smaller unit of information derived from a document.

C. A programming language.

D. An API key.

Question 3: Which component organizes document information for retrieval?

A. VectorStoreIndex.

B. Python interpreter.

C. HTML parser.

D. CSS framework.

Question 4: What does a retriever do?

A. Generates images.

B. Searches an index for relevant information.

C. Compiles code.

D. Creates database tables.

Question 5: What is the purpose of `StorageContext`?

A. Configuring storage components.

B. Generating Python syntax.

C. Training a neural network.

D. Designing a frontend.

Question 6: Why do we persist an index?

A. To delete all vectors.

B. To retain indexed data for later use.

C. To increase the number of tokens.

D. To change the embedding model automatically.

Question 7: Can LlamaIndex use FAISS as a vector store?

A. Yes.

B. No.

C. Only for images.

D. Only with SQL databases.

### Answer key

| Question | Correct answer |
| --- | --- |
| 1 | B |
| 2 | B |
| 3 | A |
| 4 | B |
| 5 | A |
| 6 | B |
| 7 | A |

## Practical assignment

Required practical project

Build a Personal Knowledge Base Assistant using LlamaIndex.

### Requirements

- Create a collection of at least 10 PDF or text documents.

- Load documents using SimpleDirectoryReader.

- Generate nodes using SentenceSplitter.

- Generate embeddings.

- Create a VectorStoreIndex.

- Build a query engine.

- Answer natural-language questions.

- Display retrieved source information.

- Persist the index.

- Reload the index without processing all documents again.

### Advanced challenges

- Replace the default vector store with FAISS.

- Add a chat engine for follow-up questions.

- Add a metadata filter for document categories.

- Evaluate retrieval quality using at least 10 test queries.

- Create a simple FastAPI endpoint for document queries.

## Chapter completion checklist

Mark each item after completing it.

- I understand the purpose of LlamaIndex.

- I understand documents and nodes.

- I can load PDF files using SimpleDirectoryReader.

- I can split documents into nodes.

- I can create a VectorStoreIndex.

- I can retrieve information using a retriever.

- I can generate answers using a query engine.

- I can persist and reload an index.

- I can connect FAISS with LlamaIndex.

- I have completed the Personal Knowledge Base Assistant.

## Further reading

## Part VI – Progress review

4 of 5 chapters completed

You have covered:

| Chapter | Topic | Status |
| --- | --- | --- |
| 26 | Retrieval-Augmented Generation | Covered |
| 27 | Embeddings | Covered |
| 28 | FAISS | Covered |
| 29 | LlamaIndex | Covered |
| 30 | Building a PDF Question-Answering Agent | Next |

## What's next?

Chapter 30: Building a PDF Question-Answering Agent – Complete RAG Project

We will combine the technologies from this part into one complete application:

- PDF DOCUMENTS

- |

- v

- DOCUMENT EXTRACTION

- |

- v

- TEXT CHUNKING

- |

- v

- EMBEDDINGS

- |

- v

- FAISS VECTOR DATABASE

- |

- v

- RETRIEVAL

- |

- v

- LLM RESPONSE GENERATION

- |

- v

- PDF QUESTION-ANSWERING ASSISTANT

The project will include document ingestion, indexing, retrieval, source citations, answer generation, and a practical application interface.

Type `next` to begin Chapter 30.

# Part VI – RAG & Vector Databases

