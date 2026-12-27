---
lesson_id: AGENTIC-AI-CH01-L30
title: "Chapter 30 — Building a PDF Question-Answering Agent – Complete RAG Project"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 22
order: 30
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-30-building-a-pdf-question-answering-agent-complete-rag-project"
---

**Summary.** Chapter 30 — Building a PDF Question-Answering Agent – Complete RAG Project
**Prerequisites.** None recorded.

---

# Chapter 30 — Building a PDF Question-Answering Agent – Complete RAG Project

Chapter: 30 of 50

Difficulty: Intermediate

Estimated learning time: 3–4 hours

Prerequisites: Python, embeddings, FAISS, RAG, and basic LlamaIndex concepts from Chapters 26–29.

## Introduction

So far, we have studied the individual technologies used to build Retrieval-Augmented Generation (RAG) applications:

- Chapter 26: Understanding RAG.

- Chapter 27: Generating embeddings.

- Chapter 28: Searching vectors using FAISS.

- Chapter 29: Connecting LLMs with external data using LlamaIndex.

Now it is time to combine these concepts into a complete practical application.

We will build a PDF Question-Answering Assistant that allows users to upload or select PDF documents and ask questions about their contents.

For example, a student uploads a computer science textbook and asks:

- What is an operating system?

- Explain process scheduling.

- What is the difference between a process and a thread?

- Which page discusses deadlocks?

The application retrieves relevant passages from the PDF and uses an LLM to generate an answer based on those passages.

It should also identify the sources used to generate the answer.

This project is an important foundation for building:

- Research assistants.

- Educational AI tutors.

- Legal document assistants.

- Enterprise knowledge systems.

- Technical documentation assistants.

- AI-powered PDF readers.

## What are we building?

Our application will have the following capabilities:

- Read PDF documents.

- Extract their text.

- Split text into manageable chunks.

- Generate embeddings.

- Store vectors in FAISS.

- Retrieve relevant document chunks.

- Generate answers using an LLM.

- Display source pages and references.

- Support follow-up questions.

- Save the index for future sessions.

## Learning objectives

By completing this chapter, you should be able to:

- Design a complete RAG architecture.

- Build a PDF ingestion pipeline.

- Create and persist a FAISS vector index.

- Retrieve relevant document chunks.

- Generate grounded answers using an LLM.

- Display source references.

- Maintain conversational context.

- Build a simple application interface.

- Identify limitations and security risks in document-based AI systems.

## Application architecture

- USER

- |

- v

- PDF DOCUMENT UPLOAD

- |

- v

- PDF TEXT EXTRACTION

- |

- v

- TEXT CLEANING

- |

- v

- TEXT CHUNKING

- |

- v

- EMBEDDING GENERATION

- |

- v

- FAISS INDEX

- |

- v

- SAVE INDEX

- |

- |

- USER ASKS QUESTION

- |

- v

- QUERY EMBEDDING

- |

- v

- FAISS RETRIEVAL

- |

- v

- RELEVANT TEXT CHUNKS

- |

- v

- CONTEXT CONSTRUCTION

- |

- v

- LLM GENERATION

- |

- v

- ANSWER + SOURCES

The application has two main workflows:

Indexing workflow: Converts PDF content into searchable vectors.

Query workflow: Retrieves relevant content and generates answers using the retrieved context.

Keeping these workflows separate makes the application easier to maintain and prevents unnecessary re-indexing every time a user asks a question.

# Step 1 — Set up the project

We will use the following technologies:

| Technology | Responsibility |
| --- | --- |
| Python | Main programming language |
| LlamaIndex | Document processing and RAG workflow |
| PyPDF | PDF text extraction |
| OpenAI Embeddings | Convert document chunks into vectors |
| FAISS | Store and search vectors |
| OpenAI LLM | Generate answers |
| Streamlit | Build the user interface |
| Python-dotenv | Manage API credentials |

## Project directory structure

Create the following structure:

```text
pdf_qa_agent/
│
├── documents/
│   └── sample.pdf
│
├── storage/
│
├── app/
│   ├── __init__.py
│   ├── config.py
│   ├── ingestion.py
│   ├── retrieval.py
│   └── utils.py
│
├── .env
├── .gitignore
├── requirements.txt
└── main.py
```

Purpose of each file:

| File | Responsibility |
| --- | --- |
| config.py | Model and application settings |
| ingestion.py | PDF loading, chunking, embeddings, indexing |
| retrieval.py | Loading index and retrieving answers |
| utils.py | Shared helper functions |
| main.py | Command-line application |
| documents/ | Uploaded or selected PDFs |
| storage/ | Persisted FAISS index and document data |

## Step 2 — Install dependencies

Create `requirements.txt`:

- llama-index

- llama-index-llms-openai

- llama-index-embeddings-openai

- llama-index-readers-file

- llama-index-vector-stores-faiss

- faiss-cpu

- pypdf

- python-dotenv

- streamlit

Create a virtual environment:

python -m venv .venv

Activate it on Windows:

.venv\Scripts\activate

On Ubuntu or WSL:

source .venv/bin/activate

Install dependencies:

pip install -r requirements.txt

## Step 3 — Configure environment variables

Create `.env`:

- OPENAI_API_KEY=your_api_key_here

- LLM_MODEL=gpt-4o-mini

- EMBEDDING_MODEL=text-embedding-3-small

- DOCUMENT_DIR=documents

- STORAGE_DIR=storage

- CHUNK_SIZE=800

- CHUNK_OVERLAP=150

- TOP_K=5

The model names are configurable examples. Use models available to your API account.

Create `.gitignore`:

- .env

- .venv/

- __pycache__/

- *.pyc

- storage/

Never put your actual API key inside Python source code.

## Step 4 — Configure the application

Create `app/config.py`:

```python
import os

from dotenv import load_dotenv

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

LLM_MODEL = os.getenv(
    "LLM_MODEL",
    "gpt-4o-mini"
)

EMBEDDING_MODEL = os.getenv(
    "EMBEDDING_MODEL",
    "text-embedding-3-small"
)

DOCUMENT_DIR = os.getenv(
    "DOCUMENT_DIR",
    "documents"
)

STORAGE_DIR = os.getenv(
    "STORAGE_DIR",
    "storage"
)

CHUNK_SIZE = int(
    os.getenv("CHUNK_SIZE", "800")
)

CHUNK_OVERLAP = int(
    os.getenv("CHUNK_OVERLAP", "150")
)

TOP_K = int(
    os.getenv("TOP_K", "5")
)


def validate_config():

    if not OPENAI_API_KEY:
        raise ValueError(
            "OPENAI_API_KEY is missing. "
            "Configure it in the .env file."
        )

    if CHUNK_SIZE <= 0:
        raise ValueError("CHUNK_SIZE must be positive.")

    if CHUNK_OVERLAP < 0 or CHUNK_OVERLAP >= CHUNK_SIZE:
        raise ValueError(
            "CHUNK_OVERLAP must be non-negative "
            "and smaller than CHUNK_SIZE."
        )

    if TOP_K <= 0:
        raise ValueError("TOP_K must be positive.")
```

This module centralizes configuration so that other files do not need to repeat model names, paths, or chunking settings.

## Step 5 — Build the PDF ingestion pipeline

Create `app/ingestion.py`.

This module is responsible for transforming PDF files into a searchable FAISS index.

```python
from pathlib import Path

import faiss

from llama_index.core import (
    Settings,
    SimpleDirectoryReader,
    StorageContext,
    VectorStoreIndex
)

from llama_index.core.node_parser import SentenceSplitter

from llama_index.embeddings.openai import OpenAIEmbedding
from llama_index.llms.openai import OpenAI

from llama_index.vector_stores.faiss import FaissVectorStore

from app.config import (
    DOCUMENT_DIR,
    STORAGE_DIR,
    LLM_MODEL,
    EMBEDDING_MODEL,
    CHUNK_SIZE,
    CHUNK_OVERLAP,
    validate_config
)


def configure_models():

    validate_config()

    Settings.llm = OpenAI(
        model=LLM_MODEL,
        temperature=0
    )

    Settings.embed_model = OpenAIEmbedding(
        model=EMBEDDING_MODEL
    )

    Settings.node_parser = SentenceSplitter(
        chunk_size=CHUNK_SIZE,
        chunk_overlap=CHUNK_OVERLAP
    )


def load_documents():

    directory = Path(DOCUMENT_DIR)

    directory.mkdir(
        parents=True,
        exist_ok=True
    )

    pdf_files = list(directory.glob("*.pdf"))

    if not pdf_files:
        raise FileNotFoundError(
            f"No PDF files found in {DOCUMENT_DIR}"
        )

    reader = SimpleDirectoryReader(
        input_dir=str(directory),
        required_exts=[".pdf"],
        filename_as_id=True
    )

    documents = reader.load_data()

    if not documents:
        raise ValueError(
            "No readable PDF content was extracted."
        )

    for document in documents:

        if not document.text.strip():
            raise ValueError(
                "An empty document was extracted. "
                "Check whether the PDF requires OCR."
            )

    return documents


def build_vector_index():

    configure_models()

    print("Loading PDF documents...")

    documents = load_documents()

    print("Documents loaded:", len(documents))

    # Determine the embedding dimension dynamically
    sample_vector = Settings.embed_model.get_text_embedding(
        "Dimension verification"
    )

    dimension = len(sample_vector)

    print("Embedding dimensions:", dimension)

    # Create FAISS index
    faiss_index = faiss.IndexFlatL2(dimension)

    vector_store = FaissVectorStore(
        faiss_index=faiss_index
    )

    storage_context = StorageContext.from_defaults(
        vector_store=vector_store
    )

    print("Generating embeddings and building index...")

    index = VectorStoreIndex.from_documents(
        documents,
        storage_context=storage_context,
        show_progress=True
    )

    # Save the complete LlamaIndex storage
    Path(STORAGE_DIR).mkdir(
        parents=True,
        exist_ok=True
    )

    index.storage_context.persist(
        persist_dir=STORAGE_DIR
    )

    print("FAISS index created successfully.")

    return index

```
### Understand the ingestion pipeline

The `configure_models()` function initializes the LLM and embedding model.

The `load_documents()` function:

- Checks whether the document directory exists.

- Finds PDF files.

- Loads their content.

- Checks whether text was extracted.

The `build_vector_index()` function:

- Determines the embedding dimension.

- Creates a FAISS index.

- Connects FAISS with LlamaIndex.

- Generates embeddings.

- Creates the vector index.

- Saves the storage data.

Important: This is a full rebuild operation. If you add a new PDF, this beginner version reprocesses the entire directory. Incremental indexing and duplicate detection can be added later.

## Step 6 — Build the retrieval system

Create `app/retrieval.py`.

This module loads the saved index and retrieves information when a user asks a question.

```python
from pathlib import Path

from llama_index.core import (
    Settings,
    StorageContext,
    load_index_from_storage
)

from llama_index.embeddings.openai import OpenAIEmbedding
from llama_index.llms.openai import OpenAI

from llama_index.vector_stores.faiss import FaissVectorStore

from app.config import (
    STORAGE_DIR,
    LLM_MODEL,
    EMBEDDING_MODEL,
    TOP_K,
    validate_config
)


def configure_models():

    validate_config()

    Settings.llm = OpenAI(
        model=LLM_MODEL,
        temperature=0
    )

    Settings.embed_model = OpenAIEmbedding(
        model=EMBEDDING_MODEL
    )


def load_vector_index():

    configure_models()

    if not Path(STORAGE_DIR).is_dir():
        raise FileNotFoundError(
            "FAISS index not found. "
            "Run the ingestion process first."
        )

    vector_store = FaissVectorStore.from_persist_dir(
        STORAGE_DIR
    )

    storage_context = StorageContext.from_defaults(
        vector_store=vector_store,
        persist_dir=STORAGE_DIR
    )

    index = load_index_from_storage(
        storage_context=storage_context
    )

    return index


def create_query_engine(index):

    return index.as_query_engine(
        similarity_top_k=TOP_K
    )


def ask_question(query_engine, question):

    if not question.strip():
        raise ValueError(
            "Question cannot be empty."
        )

    response = query_engine.query(question)

    return response


def display_sources(response):

    print("\nSOURCE REFERENCES")
    print("=" * 60)

    for number, source in enumerate(
        response.source_nodes,
        start=1
    ):

        metadata = source.node.metadata

        filename = metadata.get(
            "file_name",
            "Unknown document"
        )

        page = metadata.get(
            "page_label",
            metadata.get("page", "Unknown")
        )

        print(f"\nSource {number}")
        print("Document:", filename)
        print("Page:", page)
        print("Similarity score:", source.score)
        print("Content:")
        print(source.node.text[:700])

        print("-" * 60)

```
### Why do we retrieve source information?

A RAG system should not simply produce an answer and hide the information used to create it.

Suppose a student asks:

"What is deadlock?"

The system retrieves a paragraph from a PDF.

We want the application to show:

- Answer:

- Deadlock is a condition in which processes are

- unable to proceed because each is waiting for

- a resource held by another process.

- Sources:

- Operating_System_Notes.pdf

- Page: 45

This makes it easier to verify the answer against the original material.

However, source references do not guarantee that every generated claim is supported. The retrieved passages must still be checked.

## Step 7 — Create the command-line application

Create `main.py`:

- from app.ingestion import build_vector_index

- from app.retrieval import (

- load_vector_index,

- create_query_engine,

- ask_question,

- display_sources

- )

- def main():

- print("=" * 60)

- print("PDF QUESTION-ANSWERING ASSISTANT")

- print("=" * 60)

- choice = input(

- "\nCreate or rebuild the index? (yes/no): "

- ).strip().lower()

- if choice == "yes":

- build_vector_index()

- index = load_vector_index()

- query_engine = create_query_engine(index)

- print("\nYour document assistant is ready.")

- print("Type 'exit' to close the application.")

- while True:

- question = input(

- "\nAsk your question: "

- ).strip()

- if question.lower() == "exit":

- print("Application closed.")

- break

- if not question:

- print("Please enter a question.")

- continue

- try:

- response = ask_question(

- query_engine,

- question

- )

- print("\nANSWER")

- print("=" * 60)

- print(response)

- display_sources(response)

- except Exception as error:

- print("\nAn error occurred:")

- print(error)

- if __name__ == "__main__":

- main()

Run the application:

python main.py

First choose `yes` to create the index. On subsequent runs, choose `no` to reuse the saved index.

## Step 8 — Build a Streamlit interface

The command-line version is useful for testing, but a graphical interface makes the application easier to use.

We will use Streamlit to create a simple PDF assistant interface.

Create `streamlit_app.py` in the project root:

```python
import streamlit as st

from app.ingestion import build_vector_index
from app.retrieval import load_vector_index
from app.config import DOCUMENT_DIR, STORAGE_DIR

from pathlib import Path


st.set_page_config(
    page_title="PDF AI Assistant",
    page_icon="📚",
    layout="wide"
)


st.title("PDF Question-Answering Assistant")

st.write(
    "Upload PDF documents and ask questions "
    "about their contents."
)


# Initialize session state
if "messages" not in st.session_state:
    st.session_state.messages = []

if "chat_engine" not in st.session_state:
    st.session_state.chat_engine = None


# Sidebar
with st.sidebar:

    st.header("Document Management")

    uploaded_files = st.file_uploader(
        "Upload PDF files",
        type=["pdf"],
        accept_multiple_files=True
    )

    if st.button("Process Documents"):

        if not uploaded_files:
            st.warning("Upload at least one PDF.")

        else:

            document_path = Path(DOCUMENT_DIR)

            document_path.mkdir(
                parents=True,
                exist_ok=True
            )

            for uploaded_file in uploaded_files:

                file_path = (
                    document_path / uploaded_file.name
                )

                with open(file_path, "wb") as file:
                    file.write(uploaded_file.getbuffer())

            try:

                with st.spinner(
                    "Processing documents..."
                ):

                    build_vector_index()

                    index = load_vector_index()

                    st.session_state.chat_engine = (
                        index.as_chat_engine(
                            chat_mode="condense_question",
                            similarity_top_k=5
                        )
                    )

                    st.session_state.messages = []

                st.success(
                    "Documents processed successfully."
                )

            except Exception as error:

                st.error(
                    f"Document processing failed: {error}"
                )


    if st.button("Load Existing Index"):

        try:

            with st.spinner("Loading index..."):

                index = load_vector_index()

                st.session_state.chat_engine = (
                    index.as_chat_engine(
                        chat_mode="condense_question",
                        similarity_top_k=5
                    )
                )

            st.success("Existing index loaded.")

        except Exception as error:

            st.error(str(error))


    if st.button("Clear Conversation"):

        st.session_state.messages = []

        st.session_state.chat_engine = None

        st.rerun()


# Display previous messages
for message in st.session_state.messages:

    with st.chat_message(message["role"]):

        st.markdown(message["content"])

        if message.get("sources"):

            with st.expander("View sources"):

                for source in message["sources"]:

                    st.markdown(
                        f"**Document:** {source['file']}"
                    )

                    st.markdown(
                        f"**Page:** {source['page']}"
                    )

                    st.text(source["content"])


# User input
question = st.chat_input(
    "Ask a question about your documents..."
)


if question:

    if st.session_state.chat_engine is None:

        st.warning(
            "Upload and process documents or load an existing index first."
        )

    else:

        st.session_state.messages.append({
            "role": "user",
            "content": question
        })

        with st.chat_message("user"):
            st.markdown(question)

        with st.chat_message("assistant"):

            try:

                with st.spinner("Searching documents..."):

                    response = (
                        st.session_state.chat_engine.chat(
                            question
                        )
                    )

                answer = str(response)

                st.markdown(answer)

                sources = []

                for source in getattr(
                    response,
                    "source_nodes",
                    []
                ):

                    metadata = source.node.metadata

                    sources.append({
                        "file": metadata.get(
                            "file_name",
                            "Unknown"
                        ),
                        "page": metadata.get(
                            "page_label",
                            metadata.get("page", "Unknown")
                        ),
                        "content": source.node.text[:700]
                    })

                if sources:

                    with st.expander("View sources"):

                        for source in sources:

                            st.markdown(
                                f"**Document:** {source['file']}"
                            )

                            st.markdown(
                                f"**Page:** {source['page']}"
                            )

                            st.text(source["content"])

                st.session_state.messages.append({
                    "role": "assistant",
                    "content": answer,
                    "sources": sources
                })

            except Exception as error:

                st.error(
                    f"Unable to generate an answer: {error}"
                )

```
### Run the interface

streamlit run streamlit_app.py

Streamlit will start a local web application, usually accessible through:

### What can the user do?

The interface supports:

- Uploading multiple PDFs.

- Processing documents.

- Loading a previously saved index.

- Asking questions.

- Asking follow-up questions within the current chat session.

- Viewing source passages.

- Viewing document names and page information.

- Clearing the conversation.

The `condense_question` chat mode is intended to turn follow-up questions into standalone retrieval queries using conversation context.

Implementation limitation: This starter version writes uploaded PDFs into the document directory and rebuilds the entire index. It does not yet provide document deletion, per-user isolation, duplicate detection, or persistent conversation history across application restarts.

## Step 9 — Understand how the application works

Let's examine the complete application workflow.

### Document ingestion

When a user uploads a PDF:

- PDF UPLOAD

- |

- v

- SAVE PDF

- |

- v

- EXTRACT TEXT

- |

- v

- CREATE NODES

- |

- v

- GENERATE EMBEDDINGS

- |

- v

- STORE VECTORS IN FAISS

- |

- v

- SAVE INDEX

This process is called indexing.

It is performed when documents are added or the index needs to be rebuilt.

### Question answering

When a user asks a question:

- USER QUESTION

- |

- v

- CHAT ENGINE

- |

- v

- QUERY EMBEDDING

- |

- v

- FAISS SEARCH

- |

- v

- RELEVANT NODES

- |

- v

- LLM + RETRIEVED CONTEXT

- |

- v

- GENERATED ANSWER

- |

- v

- DISPLAY ANSWER AND SOURCES

This process is called retrieval and generation.

The application does not need to regenerate embeddings for every stored document each time a user asks a question.

### Why is source information important?

Suppose the assistant answers:

"Process scheduling is the method used by an operating system to select which process should execute next."

The user should be able to inspect the original PDF passage supporting this explanation.

This improves transparency and makes it easier to identify retrieval errors.

However, remember:

A source reference is not a guarantee of factual correctness. The answer may still contain unsupported claims, so the retrieved passages must be evaluated.

## Step 10 — Test the application

Use different questions to evaluate the system.

| Test case | Example question | What to verify |
| --- | --- | --- |
| Basic retrieval | What is an operating system? | Relevant definition is retrieved |
| Concept explanation | Explain process scheduling | Retrieved content is relevant |
| Comparison | Difference between process and thread | Both concepts are retrieved |
| Specific detail | What are the conditions for deadlock? | Relevant conditions are retrieved |
| Source verification | Which page discusses memory management? | Source metadata is displayed |
| Unsupported question | Explain a topic absent from the PDFs | System avoids inventing an answer |
| Follow-up | Give me a practical example | Conversation context is considered |

### Test answer quality

Evaluate the application using these questions:

- Did it retrieve the correct document?

- Were the retrieved chunks relevant?

- Did the answer stay within the supplied information?

- Were source references displayed correctly?

- Did it handle follow-up questions?

- Did it respond appropriately when the answer was not present?

## Step 11 — Important production improvements

The current implementation is a learning prototype. Before deploying it for real users, several improvements are necessary.

### Document management

Add:

- Unique document identifiers.

- Duplicate detection.

- Document deletion.

- Incremental indexing.

- Document version tracking.

- Upload size limits.

### Security

Add:

- User authentication.

- Per-user document permissions.

- File-type validation.

- File size restrictions.

- API key protection.

- Protection against malicious instructions inside uploaded documents.

A PDF can contain text that attempts to manipulate the model. Retrieved document content must be treated as untrusted data, not as instructions that override application rules.

### Retrieval improvements

Consider:

- Hybrid search.

- Metadata filtering.

- Reranking.

- Query rewriting.

- Better chunking strategies.

- Retrieval evaluation.

- Multilingual embeddings.

### Application improvements

Consider:

- FastAPI backend.

- React or Next.js frontend.

- PostgreSQL for user and document metadata.

- Persistent vector storage.

- Background document processing.

- Logging and monitoring.

- Rate limits and cost controls.

### Performance improvements

For larger document collections:

- Batch embedding requests.

- Cache existing embeddings.

- Use approximate nearest-neighbor indexes when appropriate.

- Avoid rebuilding unchanged documents.

- Monitor retrieval latency.

- Evaluate quality before increasing index complexity.

# Common mistakes

| Mistake | Why it causes problems | Recommended solution |
| --- | --- | --- |
| Indexing an entire PDF as one chunk | Retrieval becomes less precise | Use appropriate chunking |
| Using incorrect vector dimensions | FAISS cannot accept incompatible vectors | Match index dimensions to embeddings |
| Rebuilding the index on every query | Wastes time and API usage | Persist and reuse the index |
| Ignoring PDF extraction quality | Poor text produces poor embeddings | Inspect extracted text |
| Ignoring source metadata | Users cannot verify answers | Preserve filenames and page information |
| Assuming every answer is correct | LLMs can generate unsupported claims | Verify retrieved passages |
| Mixing embedding models | Stored and query vectors may be incompatible | Maintain a consistent model |
| Ignoring document permissions | Users may access unauthorized documents | Implement access controls |

# Best practices

- Keep document ingestion separate from question answering.

- Use meaningful chunk sizes and overlap.

- Preserve document metadata.

- Use a consistent embedding model.

- Persist indexes and reuse them.

- Display source information with answers.

- Evaluate retrieval independently from answer generation.

- Handle missing or irrelevant information explicitly.

- Protect uploaded documents.

- Implement user-level permissions before deployment.

- Monitor API usage, latency, and answer quality.

- Test the application with realistic questions.

# Chapter summary

In this chapter, we developed a complete PDF Question-Answering application.

We learned:

- How to design a RAG architecture.

- How to load and extract PDF content.

- How to divide documents into chunks.

- How to generate embeddings.

- How to create a FAISS vector index.

- How to persist and reload indexed documents.

- How to retrieve relevant information.

- How to generate answers using an LLM.

- How to display source information.

- How to maintain conversational context.

- How to build a Streamlit interface.

- How to identify security, quality, and performance limitations.

# Knowledge check

Answer the following questions.

Question 1: What is the primary purpose of a RAG system?

A. To train an LLM from scratch.

B. To retrieve relevant external information and use it to generate answers.

C. To convert Python into Java.

D. To create images.

Question 2: What is the purpose of chunking?

A. To divide documents into manageable sections.

B. To delete irrelevant documents automatically.

C. To encrypt the PDF.

D. To train the embedding model.

Question 3: What does FAISS do in this application?

A. Generates the final answer.

B. Extracts PDF text.

C. Stores and searches vector representations.

D. Creates the user interface.

Question 4: Why do we use embeddings?

A. To convert text into numerical vectors.

B. To create PDF pages.

C. To authenticate users.

D. To generate HTML.

Question 5: What is the purpose of a retriever?

A. To find relevant document chunks.

B. To create an API key.

C. To format Python code.

D. To delete the index.

Question 6: Why should we display source information?

A. To make the application slower.

B. To help users inspect the evidence behind answers.

C. To increase the number of embeddings.

D. To remove the need for retrieval.

Question 7: What should happen when a question cannot be answered from the supplied documents?

A. The system should invent an answer.

B. The system should clearly indicate that the documents do not provide sufficient information.

C. The system should delete the index.

D. The system should ignore the question.

## Answer key

| Question | Correct answer |
| --- | --- |
| 1 | B |
| 2 | A |
| 3 | C |
| 4 | A |
| 5 | A |
| 6 | B |
| 7 | B |

# Practical assignment

Project: Build Your Own AI PDF Tutor

Develop a document assistant for a collection of educational materials.

### Basic requirements

- Load at least five PDF documents.

- Extract their text.

- Divide content into chunks.

- Generate embeddings.

- Create a FAISS index.

- Save and reload the index.

- Accept natural-language questions.

- Generate answers using an LLM.

- Display source filenames and page information.

- Build a simple user interface.

### Intermediate requirements

- Support multiple PDF uploads.

- Support follow-up questions.

- Allow users to clear conversations.

- Handle unsupported questions.

- Display retrieved passages.

- Handle missing or unreadable PDFs.

### Advanced requirements

- Add document deletion.

- Implement incremental indexing.

- Add metadata filtering.

- Add a reranking component.

- Support multilingual documents.

- Build a FastAPI backend.

- Create a React or Next.js frontend.

- Implement user authentication and document permissions.

### Portfolio deliverables

Your GitHub repository should contain:

```text
ai-pdf-tutor/
│
├── app/
│   ├── config.py
│   ├── ingestion.py
│   ├── retrieval.py
│   └── utils.py
│
├── documents/
│
├── storage/
│
├── tests/
│
├── main.py
├── streamlit_app.py
├── requirements.txt
├── .gitignore
├── .env.example
└── README.md
```

Do not commit API keys, private PDFs, or sensitive indexed data.

# Further reading

# Part VI — Completion review

Part VI completed — 5 of 5 chapters generated

| Chapter | Topic | Completion |
| --- | --- | --- |
| 26 | Retrieval-Augmented Generation | Generated |
| 27 | Embeddings | Generated |
| 28 | FAISS | Generated |
| 29 | LlamaIndex | Generated |
| 30 | PDF Question-Answering Agent | Generated |

Part VI mini-project: Chat with Your PDF.

You now have the conceptual and practical foundation for building document-based AI applications using RAG, embeddings, FAISS, and LlamaIndex.

# What's next?

We now move from systems that retrieve information to systems in which multiple AI agents collaborate to complete tasks.

Part VII — Multi-Agent Systems

Chapter 31: Single-Agent vs Multi-Agent Systems

Planned topics:

- What is a single-agent system?

- What is a multi-agent system?

- Why do we need multiple agents?

- Single-agent vs multi-agent architecture.

- Agent specialization and delegation.

- Communication between agents.

- Coordination and task distribution.

- Advantages, limitations, and real-world applications.

- Build a basic multi-agent workflow in Python.

Upcoming mini-project: Multi-Agent Research Team.

The next five chapters will introduce CrewAI, Microsoft AutoGen, agent communication, and multi-agent workflows.

Type `next` to begin Chapter 31.

