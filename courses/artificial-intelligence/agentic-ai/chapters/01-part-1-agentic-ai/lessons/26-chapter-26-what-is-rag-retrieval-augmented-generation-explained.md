---
lesson_id: AGENTIC-AI-CH01-L26
title: "Chapter 26 — What is RAG? – Retrieval-Augmented Generation Explained"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 27
order: 26
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-26-what-is-rag-retrieval-augmented-generation-explained"
---

**Summary.** Chapter 26 — What is RAG? – Retrieval-Augmented Generation Explained
**Prerequisites.** None recorded.

---

# Chapter 26 — What is RAG? – Retrieval-Augmented Generation Explained

Part VI – RAG & Vector Databases

Beginner to Intermediate

Theory + Practical · Python · Estimated study time: 2–3 hours

## Prerequisites

Chapters 1–25, especially:

- Large Language Models (LLMs).

- Prompt engineering.

- Embeddings (basic understanding).

- LangChain and LangGraph.

- Python and API integration.

- AI agent architecture.

## Introduction

Imagine you build an AI assistant for your educational website, CodeMastery.

Your website contains hundreds of lessons about:

- Python programming.

- Data Structures and Algorithms.

- Database Management Systems.

- Operating Systems.

- Computer Networks.

- Machine Learning.

- Deep Learning.

A student asks:

According to my Operating Systems study material, what is the difference between a process and a thread?

You want the AI assistant to answer using the actual lessons available on your website.

There is a problem.

A normal Large Language Model (LLM) does not automatically know the contents of your private website, uploaded PDFs, database, or internal documents.

You could copy the entire material into every prompt, but this creates problems:

- Large token consumption.

- Higher API costs.

- Context window limitations.

- Difficult document management.

- Irrelevant information being included.

Retrieval-Augmented Generation (RAG) solves this problem.

RAG allows an AI application to retrieve relevant information from an external knowledge source and provide that information to an LLM before generating an answer.

In simple words:

RAG = Retrieve relevant information + Give it to an LLM + Generate an answer.

## Learning objectives

By the end of this chapter, you should be able to:

- Understand Retrieval-Augmented Generation.

- Explain why LLMs need external knowledge.

- Understand hallucinations and knowledge limitations.

- Differentiate normal LLM applications from RAG applications.

- Understand the RAG architecture.

- Learn document loading and text chunking.

- Understand embeddings and vector databases.

- Understand retrieval and generation.

- Build a basic document-based RAG application.

- Identify practical applications and limitations of RAG.

## What is Retrieval-Augmented Generation?

RAG stands for:

- Retrieval: Finding relevant information from an external knowledge source.

- Augmented: Adding the retrieved information to the model's context.

- Generation: Using the language model to generate an answer.

Let's understand each stage.

### Retrieval

The application searches an external knowledge source for information relevant to the user's question.

For example:

- Question:

- What is a process in an operating system?

- Search knowledge base:

- Document 1: Introduction to Operating Systems

- Document 2: Process Management

- Document 3: Thread Management

The retrieval system identifies the most relevant passages.

### Augmentation

The retrieved information is added to the prompt.

For example:

- System:

- Answer the question using the supplied context.

- Context:

- A process is a program in execution.

- It has its own address space and resources.

- Question:

- What is a process in an operating system?

### Generation

The LLM uses the supplied context to produce a natural-language answer.

- A process is a program that is currently executing

- in an operating system.

- It has its own memory address space and resources.

This answer is grounded in the retrieved material.

## How RAG works

## RAG architecture

Knowledge sources

PDFs · DOCX · Websites · Databases · Text files

Document processing

Loading and cleaning documents

Text chunking

Splitting documents into smaller sections

Embedding model

Converting text into numerical vectors

Vector database

Stores and indexes document vectors

User question

Question embedding and retrieval

Find the most relevant document chunks

Context + Question

Construct the augmented prompt

LLM generates the answer

Notice that RAG has two major stages:

Stage A – Indexing: Prepare documents and store them so they can be searched.

Stage B – Retrieval and generation: Retrieve relevant information for a question and use it to generate an answer.

This distinction is important because documents are generally processed before the user asks a question.

## Document loading – Bringing external knowledge into your application

Before building a RAG system, you need documents that the application can search.

These documents may come from:

- PDF files.

- Word documents.

- Text files.

- Markdown files.

- Websites.

- Databases.

- Cloud storage.

- Internal company knowledge bases.

LangChain provides document loaders to read different data sources.

A LangChain document generally contains two important fields:

```python
Document(
    page_content="A process is a program in execution.",
    metadata={
        "source": "operating_systems.pdf",
        "page": 10
    }
)

| Field | Purpose |
| --- | --- |
| page_content | Actual text extracted from the document |
| metadata | Additional information about the source |
```

Metadata is useful when you want to identify where a retrieved answer came from.

### Example: Loading a PDF

Install the required packages:

pip install -U langchain-community pypdf

Load a PDF:

- from langchain_community.document_loaders import PyPDFLoader

- loader = PyPDFLoader("operating_systems.pdf")

- documents = loader.load()

- print("Total pages:", len(documents))

- print(documents[0].page_content)

- print(documents[0].metadata)

The loader extracts the PDF content and creates LangChain document objects.

A PDF loader may produce one document per page, depending on the loader and file format.

Important: Scanned PDFs may contain images instead of selectable text. A standard PDF text loader cannot reliably extract text from image-only pages. Such documents require OCR before they can be used effectively in a text-based RAG system.

### Other document loaders

| Loader | Purpose |
| --- | --- |
| PyPDFLoader | Read PDF documents |
| TextLoader | Read text files |
| Docx2txtLoader | Read Word documents |
| WebBaseLoader | Load website content |
| CSVLoader | Read CSV files |
| UnstructuredFileLoader | Process different document formats |

The required integration packages may differ by loader.

## Text chunking – Breaking documents into smaller pieces

Imagine you upload a 500-page textbook into your RAG application.

Should the application search the entire textbook as one giant piece of text?

Usually, no.

A better approach is to divide the document into smaller sections called chunks.

Text chunking is the process of splitting large documents into smaller, manageable pieces.

### Why is chunking necessary?

Consider this document:

- Operating Systems

- Chapter 1: Introduction

- An operating system is system software...

- Chapter 2: Process Management

- A process is a program in execution...

- Chapter 3: Memory Management

- Memory management is responsible for...

If you store the entire textbook as one chunk, a question about process management may retrieve a large amount of unrelated information.

Instead, divide it into smaller chunks:

- Chunk 1:

- Operating Systems Introduction...

- Chunk 2:

- Process Management...

- Chunk 3:

- Memory Management...

Now the retrieval system can find more relevant information.

### Chunking architecture

Large document

100 pages of content

Text splitter

Chunk 1

Introduction

Chunk 2

Process management

Chunk 3

Memory management

Chunk 4

File management

### Understanding chunk size

Chunk size determines approximately how much text each chunk contains.

For example:

- 200 characters – small chunks.

- 500 characters – medium-sized chunks.

- 1,000 characters – larger chunks.

These are illustrative sizes, not universal recommendations.

The ideal chunk size depends on:

- Document structure.

- Content type.

- Retrieval model.

- Embedding model.

- Question complexity.

- Context window.

- Evaluation results.

### Understanding chunk overlap

Sometimes splitting a document can separate two related sentences.

For example:

- Chunk 1:

- A process is a program in execution.

- It contains its own memory space and resources.

- Chunk 2:

- The operating system manages processes using

- scheduling algorithms...

Some context may be lost between chunks.

Chunk overlap solves part of this problem by repeating a small portion of text between adjacent chunks.

Example of chunk overlap

Chunk 1

A process is a program in execution. It has its own memory space.

Chunk 2

It has its own memory space. The operating system manages processes.

The repeated sentence preserves context between the chunks.

### Creating chunks with RecursiveCharacterTextSplitter

Install:

pip install -U langchain-text-splitters

Example:

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

text = """
An operating system is system software.

A process is a program in execution.

A thread is the smallest unit of CPU execution
within a process.

Memory management controls how memory
is allocated and released.
"""

splitter = RecursiveCharacterTextSplitter(
    chunk_size=200,
    chunk_overlap=40
)

chunks = splitter.split_text(text)

for index, chunk in enumerate(chunks):
    print(f"\nChunk {index + 1}")
    print(chunk)
```

The splitter attempts to divide text along natural boundaries such as paragraphs and sentences before splitting smaller sections.

For document objects, use:

chunks = splitter.split_documents(documents)

This also preserves document metadata.

Best practice: Start with a reasonable chunk size and overlap, then evaluate retrieval quality using real questions. Do not assume that larger chunks or more overlap always improve results.

## Understanding embeddings

Now we reach one of the most important concepts in RAG.

Computers can search for exact words, but users often express the same meaning using different words.

Consider:

- Question A:

- What is a process in an operating system?

- Question B:

- Explain a running program in OS.

The wording is different, but the meaning is related.

Traditional keyword matching may struggle to connect these questions.

Embeddings help solve this problem.

### What is an embedding?

An embedding is a numerical representation of text.

An embedding model converts text into a vector of numbers that captures aspects of its semantic meaning.

For example:

- Text:

- "Machine learning"

- |

- v

- Embedding model

- |

- v

- Vector:

- [0.21, 0.45, 0.73, 0.18, ...]

The numbers represent a position in a high-dimensional mathematical space.

Similar meanings can have similar vector representations.

### How embeddings work

Text input

"Machine learning is a branch of AI."

Embedding model

Numerical vector

[0.21, 0.45, 0.73, ...]

Vector database

Stores the vector with its document text and metadata.

### Document embeddings vs query embeddings

A RAG application generally uses two embedding operations.

Document embedding:

Converts each document chunk into a vector.

- document_vectors = embeddings.embed_documents([

- "Python is a programming language.",

- "Machine learning is a branch of AI."

- ])

Query embedding:

Converts the user's question into a vector.

- query_vector = embeddings.embed_query(

- "What is Python?"

- )

The retrieval system compares the query vector with stored document vectors.

LangChain provides a common embedding interface with `embed_documents()` and `embed_query()`, allowing different embedding providers to be used through a consistent API.

Docs by LangChain+1

### Similarity search

Suppose your knowledge base contains:

| Document | Meaning |
| --- | --- |
| A | Python is a programming language |
| B | Machine learning uses data to learn patterns |
| C | An operating system manages computer resources |

User question:

Which software manages computer hardware and resources?

The embedding model converts the question into a vector.

The retrieval system compares it with the stored vectors and may identify Document C as the most relevant.

### Common similarity measures

- Cosine similarity – measures the angle between vectors.

- Euclidean distance – measures straight-line distance.

- Dot product – measures the product of vector components.

Do not assume that every vector database uses the same metric or that the highest numerical score always means the most relevant result. Score interpretation depends on the metric and implementation.

## Understanding vector databases

After converting documents into embeddings, you need somewhere to store and search those vectors.

This is the role of a vector database or vector store.

A vector database stores numerical vectors and supports similarity-based retrieval.

It may also store:

- Original text.

- Document IDs.

- Metadata.

- Source information.

- Other filtering attributes.

### Example

Imagine your knowledge base contains these chunks:

- ID: 001

- Text: Python is a high-level programming language.

- ID: 002

- Text: A process is a program in execution.

- ID: 003

- Text: SQL is used to manage relational databases.

Each chunk receives an embedding.

The vector store contains:

```text
Vector 001 → Python document
Vector 002 → Process document
Vector 003 → SQL document
```

When the user asks a question, the system searches for vectors that are similar to the question embedding.

### Popular vector databases

FAISS

A library for efficient similarity search and clustering of dense vectors. Useful for local experimentation and vector search applications.

Commonly used for local vector indexing.

Chroma

A vector database designed for storing embeddings and performing similarity search.

Pinecone

A managed vector database service for applications that need scalable vector search.

Qdrant

A vector search engine that supports similarity search and metadata filtering.

PostgreSQL with pgvector

Allows you to store embeddings alongside relational data in PostgreSQL.

### Vector database vs traditional database

| Traditional database | Vector database |
| --- | --- |
| Stores structured records | Stores and indexes vector representations |
| Often uses exact filters and SQL queries | Supports similarity-based retrieval |
| Searches exact values efficiently | Searches semantically related content |
| Example: PostgreSQL | Example: FAISS, Qdrant |

A vector database does not automatically replace a traditional database. Many real applications use both.

For example, a customer support system might use PostgreSQL for customer records and a vector store for searching support documents.

## Retrieval – Finding relevant document chunks

Now that you understand documents, chunking, embeddings, and vector databases, let's connect them.

Retrieval is the process of finding the most relevant information from your knowledge base.

Suppose your database contains 1,000 document chunks.

A student asks:

Explain the difference between a process and a thread.

The retrieval system searches the vector database and returns the most relevant chunks.

For example:

- Retrieved Chunk 1:

- A process is a program in execution.

- Retrieved Chunk 2:

- A thread is the smallest unit of execution

- within a process.

- Retrieved Chunk 3:

- A process can contain multiple threads.

The application can now provide these chunks to the LLM.

### Understanding top-k retrieval

The parameter `k` determines how many results the retriever should return.

For example:

```python
retriever = vector_store.as_retriever(
    search_kwargs={"k": 3}
)
```

This asks the retriever to return three relevant documents for each query.

| Top-k value | Behaviour |
| --- | --- |
| k=1 | Retrieves one result |
| k=3 | Retrieves three results |
| k=5 | Retrieves five results |
| k=10 | Retrieves ten results |

A larger value does not always improve the answer. Too many irrelevant chunks can introduce noise and consume more tokens.

### Similarity retrieval example

- query = "What is a process in an operating system?"

- documents = retriever.invoke(query)

- for document in documents:

- print(document.page_content)

- print(document.metadata)

The retriever returns document objects containing the matching text and metadata.

## Generation – Producing an answer using retrieved context

The final stage is generation.

You now have:

- A user question.

- Retrieved document chunks.

- An LLM.

You combine these into a prompt.

### Example prompt

- You are an educational AI assistant.

- Use the supplied context to answer the question.

- Context:

- A process is a program in execution.

- A thread is the smallest unit of execution within a process.

- Question:

- What is a process?

- Answer:

The model uses the retrieved information to generate its response.

### Why is this important?

Without retrieved context, the model answers using its existing learned knowledge.

With retrieved context, the application provides additional information that may be specific to your documents.

However, RAG does not guarantee factual accuracy. Retrieval can return irrelevant information, and the model can still misunderstand or misrepresent it.

A reliable RAG system should also:

- Check whether retrieved information is relevant.

- Preserve source metadata.

- Tell the model what to do when evidence is insufficient.

- Evaluate answers against trusted reference questions.

## Practical project: Build your first PDF-based RAG application

Hands-on project

Now let's combine all the concepts into a working RAG application.

### Project objective

Build an AI assistant that can answer questions using information from your own PDF documents.

For example, upload an Operating Systems textbook and ask:

- What is process management?

- Explain CPU scheduling.

- What is the difference between a process and a thread?

- What are the functions of an operating system?

The assistant will search the document and generate answers using the retrieved content.

### Project architecture

Indexing stage

PDF document

PyPDFLoader

Extracts document text

Text splitter

Creates chunks

OpenAI Embeddings

Converts chunks into vectors

InMemoryVectorStore

Question-answering stage

User question

Retriever

Finds relevant chunks

Prompt + retrieved context

LLM generates an answer

### Step 1: Create the project structure

```text
pdf_rag_assistant/
│
├── documents/
│   └── operating_systems.pdf
│
├── main.py
├── .env
├── .gitignore
└── requirements.txt
```

Place your PDF file inside the `documents` folder.

### Step 2: Install dependencies

pip install -U langchain langchain-core langchain-community langchain-openai langchain-text-splitters pypdf python-dotenv

These packages provide:

| Package | Purpose |
| --- | --- |
| langchain | Main LangChain framework |
| langchain-core | Core interfaces |
| langchain-community | Community document loaders |
| langchain-openai | OpenAI model and embedding integration |
| langchain-text-splitters | Text chunking |
| pypdf | PDF text extraction |
| python-dotenv | Environment configuration |

### Step 3: Configure the API key

Create `.env`:

- OPENAI_API_KEY=your_api_key_here

- OPENAI_MODEL=your_supported_model_name

The embedding model will be configured separately in the Python code.

For this example, we will use `text-embedding-3-small`.

### Step 4: Load the PDF

Create `main.py`:

```python
import os

from dotenv import load_dotenv

from langchain_community.document_loaders import PyPDFLoader

load_dotenv()

PDF_PATH = "documents/operating_systems.pdf"

if not os.path.exists(PDF_PATH):
    raise FileNotFoundError(
        f"PDF file not found: {PDF_PATH}"
    )

loader = PyPDFLoader(PDF_PATH)

documents = loader.load()

print("Total pages loaded:", len(documents))
```

The loader extracts text and metadata from the PDF.

### Step 5: Split the document into chunks

Add:

- from langchain_text_splitters import RecursiveCharacterTextSplitter

- splitter = RecursiveCharacterTextSplitter(

- chunk_size=1000,

- chunk_overlap=150

- )

- chunks = splitter.split_documents(documents)

- print("Total chunks:", len(chunks))

Here:

- chunk_size=1000 sets the approximate maximum chunk size in characters.

- chunk_overlap=150 preserves some repeated context between adjacent chunks.

These are starting values for experimentation, not fixed rules.

### Step 6: Generate embeddings

Add:

- from langchain_openai import OpenAIEmbeddings

- embeddings = OpenAIEmbeddings(

- model="text-embedding-3-small"

- )

The embedding model converts each chunk into a vector.

### Step 7: Create the vector store

For this beginner project, we will use an in-memory vector store.

- from langchain_core.vectorstores import InMemoryVectorStore

- vector_store = InMemoryVectorStore(

- embedding=embeddings

- )

- vector_store.add_documents(chunks)

- print("Documents indexed successfully.")

The vector store now contains the document chunks and their embeddings.

Important: InMemoryVectorStore is suitable for learning and small experiments. Its data is not retained after the program ends. Later, in Chapter 28, you will learn how to use FAISS for vector indexing.

### Step 8: Create a retriever

```python
retriever = vector_store.as_retriever(
    search_kwargs={
        "k": 4
    }
)
```

This retriever returns up to four relevant document chunks for a question.

Test it:

```python
question = "What is process management?"

results = retriever.invoke(question)

for index, document in enumerate(results):

    print(f"\nResult {index + 1}")

    print(document.page_content)

    print("Source:", document.metadata)

```
### Step 9: Connect the language model

- from langchain_openai import ChatOpenAI

- model_name = os.getenv("OPENAI_MODEL")

- if not model_name:

- raise ValueError("OPENAI_MODEL is missing.")

- model = ChatOpenAI(

- model=model_name,

- use_responses_api=True

- )

### Step 10: Create the RAG prompt
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """
        You are an educational AI assistant.

        Answer the user's question using only
        the supplied document context.

        Rules:
        - Use simple English.
        - Explain technical terms.
        - Do not invent information.
        - If the context does not contain
          the answer, clearly say so.
        """
    ),
    (
        "human",
        """
        Context:

        {context}

        Question:

        {question}
        """
    )
])

### Step 11: Build the complete RAG function
from langchain_core.output_parsers import StrOutputParser

rag_chain = prompt | model | StrOutputParser()


def ask_question(question):

    retrieved_docs = retriever.invoke(question)

    if not retrieved_docs:
        return {
            "answer": "No relevant documents were found.",
            "sources": []
        }

    context = "\n\n".join(
        document.page_content
        for document in retrieved_docs
    )

    answer = rag_chain.invoke({
        "context": context,
        "question": question
    })

    sources = [
        {
            "source": document.metadata.get("source"),
            "page": document.metadata.get("page")
        }
        for document in retrieved_docs
    ]

    return {
        "answer": answer,
        "sources": sources
    }

### Step 12: Create the user interface in the terminal

Add:

```python
if __name__ == "__main__":

    print("PDF RAG Assistant")
    print("Ask questions about your PDF.")
    print("Type 'exit' to stop.")

    while True:

        question = input("\nYou: ").strip()

        if question.lower() == "exit":
            break

        if not question:
            continue

        try:
            result = ask_question(question)

            print("\nAI:", result["answer"])

            print("\nSources:")

            for source in result["sources"]:
                print(
                    f"File: {source['source']} "
                    f"| Page: {source['page']}"
                )

        except Exception as error:
            print("An error occurred:", type(error).__name__)

```
### Step 13: Run the application

python main.py

Example:

- You: What is process management?

- AI: Process management is an operating system

- function responsible for managing processes.

- It includes process creation, scheduling,

- execution and termination.

- Sources:

- File: documents/operating_systems.pdf | Page: 25

- File: documents/operating_systems.pdf | Page: 26

The actual answer and page numbers depend on your PDF content.

### What did you build?

You created a basic RAG application using:

| Component | Responsibility |
| --- | --- |
| PyPDFLoader | Loads PDF documents |
| RecursiveCharacterTextSplitter | Splits documents |
| OpenAIEmbeddings | Creates vector embeddings |
| InMemoryVectorStore | Stores and searches vectors |
| retriever | Retrieves relevant chunks |
| ChatPromptTemplate | Creates the augmented prompt |
| ChatOpenAI | Generates the answer |
| StrOutputParser | Extracts the answer as text |

This is a basic retrieval-then-generation RAG pipeline, not yet a production-grade knowledge retrieval system.

## RAG vs normal LLM vs fine-tuning

These three approaches are related but solve different problems.

| Feature | Normal LLM | RAG | Fine-tuning |
| --- | --- | --- | --- |
| Uses existing model knowledge | Yes | Yes | Yes |
| Retrieves external documents | No, not by default | Yes | Not by default |
| Uses private knowledge | Only if supplied | Yes, through retrieval | Can learn patterns from training data |
| Updates knowledge | Requires model/context changes | Update the knowledge base | Usually requires additional training |
| Main purpose | General-purpose generation | Knowledge-grounded answers | Adapting model behaviour |
| Example | General AI chatbot | Chat with your PDF | Specialised response style |

### When should you use RAG?

Use RAG when:

- Your application needs answers from private documents.

- Your knowledge base changes frequently.

- You want to provide source references.

- You need to search thousands of documents.

- You want to avoid retraining a model whenever documents change.

### When should you use fine-tuning?

Fine-tuning may be useful when you need to:

- Adapt a model to a specific task.

- Improve consistency in a specialised output format.

- Teach a model a particular response style.

- Adapt behaviour using carefully prepared training examples.

Fine-tuning is not a replacement for retrieving frequently changing factual information.

## Limitations of RAG

RAG is powerful, but it is not a perfect solution.

| Problem | Explanation | Possible solution |
| --- | --- | --- |
| Poor document extraction | PDF text may be incomplete | Improve extraction or use OCR |
| Incorrect chunking | Important context gets separated | Experiment with chunk sizes |
| Poor retrieval | Relevant information is not found | Improve embeddings and retrieval |
| Irrelevant context | Unrelated chunks are retrieved | Add filtering and reranking |
| Hallucination | Model generates unsupported information | Ground answers and evaluate outputs |
| Large documents | More processing and storage | Optimise indexing |
| Duplicate content | Similar chunks appear repeatedly | Deduplicate documents |
| Outdated information | Old documents remain indexed | Maintain document versions |

### Important: RAG does not eliminate hallucinations

Suppose the retriever finds three irrelevant passages.

The model might still produce a confident but incorrect answer.

A better RAG application should:

- Retrieve relevant information.

- Measure whether the results are sufficiently relevant.

- Avoid answering when evidence is insufficient.

- Preserve document references.

- Evaluate generated answers against trusted examples.

## Common mistakes when building RAG applications

| Mistake | Better approach |
| --- | --- |
| Uploading complete books as single chunks | Split documents into meaningful sections |
| Choosing arbitrary chunk sizes | Test retrieval using real questions |
| Ignoring document metadata | Preserve source, page, and document IDs |
| Using keyword search only | Consider semantic and hybrid retrieval |
| Retrieving too many chunks | Tune top-k based on evaluation |
| Assuming embeddings understand everything | Test different embedding models |
| Re-embedding unchanged documents | Maintain an indexing and update strategy |
| Ignoring OCR quality | Check extracted text before indexing |
| Providing no source information | Include citations or source metadata |
| Treating RAG as automatically accurate | Evaluate retrieval and generation separately |

## Best practices

- Start with a small, clean knowledge base.

- Preserve document structure and metadata.

- Use chunk overlap carefully.

- Choose embedding models appropriate for your language and domain.

- Keep document and query embedding models compatible.

- Use metadata filtering when appropriate.

- Evaluate retrieval quality independently from answer quality.

- Provide source references whenever possible.

- Re-index documents when their contents change.

- Monitor latency, token usage, and API costs.

- Protect private documents using access controls.

## Chapter summary

You have learned the fundamentals of Retrieval-Augmented Generation.

| Concept | What you learned |
| --- | --- |
| RAG | Retrieval + Augmentation + Generation |
| Document loaders | Read external knowledge sources |
| Document | Text with metadata |
| Chunking | Split large documents |
| Chunk overlap | Preserve context between chunks |
| Embeddings | Convert text into numerical vectors |
| Vector database | Store and search vectors |
| Similarity search | Find semantically related information |
| Retriever | Retrieve relevant document chunks |
| Context augmentation | Add retrieved information to prompts |
| Generation | Produce an answer using the supplied context |
| RAG pipeline | Connect all the components |

The central idea is:

An LLM generates answers. A RAG system gives the LLM access to relevant external knowledge before generating those answers.

## Knowledge check

Chapter 26 quiz

0/8 answered

1. What does RAG stand for?

Random AI Generation

Retrieval-Augmented Generation

Recursive Agent Graph

Retrieved Answer Generator

2. What is the main purpose of retrieval?

Train the model

Find relevant information from an external knowledge source

Create a new database

Generate images

3. Why do we split documents into chunks?

To increase file size

To make relevant sections easier to retrieve

To delete metadata

To train embeddings

4. What is chunk overlap?

Repeating some text between adjacent chunks

Deleting repeated documents

Increasing model temperature

Combining databases

5. What does an embedding model produce?

A PDF

A Python function

A numerical vector representing text

A SQL table

6. What is the purpose of a vector database?

Store passwords

Store and search vector representations

Create prompts

Train language models

7. What does top-k retrieval control?

Number of model parameters

Number of retrieved results

Number of PDF pages

Embedding dimensions

8. Does RAG completely eliminate hallucinations?

Yes

No

Only with PDFs

Only with FAISS

Submit answers

## Practical coding assignment

Your assignment

Build a Personal PDF Knowledge Assistant.

Your application should:

- Accept multiple PDF documents.

- Extract their text.

- Split the documents into chunks.

- Generate embeddings.

- Store the embeddings in a vector database.

- Retrieve relevant information for a question.

- Generate answers using the retrieved context.

- Display the source document and page number.

Additional challenges:

- Add a Streamlit or Gradio interface.

- Allow users to upload their own PDFs.

- Support multiple documents in one knowledge base.

- Add a message when the answer cannot be found in the supplied documents.

- Experiment with different chunk sizes and top-k values.

## Completion checklist

My learning progress

## 0%

I understand what RAG is.

I understand the indexing and retrieval stages.

I can load PDF documents.

I can split documents into chunks.

I understand chunk overlap.

I understand embeddings.

I understand vector databases.

I can perform similarity retrieval.

I can connect retrieval with an LLM.

I have built the PDF RAG Assistant.

I can display source references.

## Further reading

Docs by LangChain

Docs by LangChain

## Next chapter preview

Chapter 27 · Part VI

# Embeddings – Converting Text into Meaningful Vectors

You will study the mathematics and practical implementation behind embeddings, one of the most important technologies powering modern RAG systems.

Topics include:

- What are embeddings?

- How text becomes numerical vectors.

- Tokenisation and embedding generation.

- High-dimensional vector spaces.

- Semantic similarity.

- Cosine similarity and dot product.

- OpenAI and Hugging Face embedding models.

- Generating embeddings using Python.

- Comparing semantically similar sentences.

- Building a simple semantic search engine.

Estimated study time: 2–3 hours

Type `next` to begin Chapter 27 – Embeddings.

# Part VI – RAG & Vector Databases

