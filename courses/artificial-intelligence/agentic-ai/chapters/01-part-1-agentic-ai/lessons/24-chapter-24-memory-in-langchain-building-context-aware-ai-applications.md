---
lesson_id: AGENTIC-AI-CH01-L24
title: "Chapter 24 — Memory in LangChain – Building Context-Aware AI Applications"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 27
order: 24
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-24-memory-in-langchain-building-context-aware-ai-applications"
---

**Summary.** Chapter 24 — Memory in LangChain – Building Context-Aware AI Applications
**Prerequisites.** None recorded.

---

# Chapter 24 — Memory in LangChain – Building Context-Aware AI Applications

Part V – LangChain

Beginner to Intermediate

Theory + Practical · Python · Estimated study time: 2–3 hours

## Prerequisites

Chapters 1–23, especially:

- AI agent memory systems.

- Short-term and long-term memory.

- Prompt templates and conversation history.

- LangChain chains and agents.

- Tool calling and create_agent().

## Introduction

Imagine you are using an AI programming tutor.

You start a conversation:

- You: I am learning Python.

- AI: Great! We can start with the basics.

- You: Explain variables.

- AI: Variables are named locations used to store data.

- You: Give me another example.

A good AI tutor should understand that you are asking for another example of Python variables.

But what happens if the application does not retain the previous conversation?

The AI might respond:

Another example of what?

This happens because the application does not have access to the necessary conversation context.

Memory solves this problem.

In AI applications, memory refers to the mechanisms used to retain and retrieve useful information from previous interactions or earlier stages of a workflow.

In LangChain's current architecture, memory is closely connected to LangGraph's state management and persistence capabilities.

You will learn how to build applications that can:

- Remember previous messages.

- Continue conversations.

- Maintain separate conversations for different users.

- Save conversation state between application runs.

- Store useful information across separate conversations.

- Retrieve relevant information when needed.

## Learning objectives

By the end of this chapter, you should be able to:

- Understand memory in LangChain.

- Differentiate short-term and long-term memory.

- Understand conversation state and message history.

- Use LangGraph checkpointers.

- Maintain conversations using thread_id.

- Persist conversation data.

- Understand long-term memory stores.

- Build a conversational AI assistant.

- Apply memory concepts to real-world applications.

## Understanding memory in AI applications

Memory allows an AI application to retain information that may be useful later.

Consider a personal AI tutor.

During conversations, it may need to remember:

- The programming language you are learning.

- The topics you have already completed.

- Your preferred explanation style.

- Your previous questions.

- Your learning progress.

Without memory, the application may need you to repeat this information every time.

### Basic memory architecture

User conversation

Questions and answers

Memory management

Decide what information should be retained.

Short-term memory

Current conversation and task state

Long-term memory

Information retained across conversations

AI application retrieves relevant context

Context-aware response

## Types of memory

For learning purposes, we can divide AI memory into two major categories.

### Short-term memory

Short-term memory stores information needed during the current conversation or task.

For example:

- User: Explain Python functions.

- AI: A function is a reusable block of code.

- User: Give me an example.

- AI: Here is an example using a Python function.

The application needs the earlier messages to understand the second request.

Short-term memory can contain:

- Recent messages.

- Current task information.

- Intermediate results.

- Current agent state.

- Tool execution results.

Example: A customer support chatbot remembers the current customer's issue while resolving it.

### Long-term memory

Long-term memory stores useful information that should remain available across different conversations.

For example:

- Conversation 1:

- User: I am learning Python for data science.

- AI: I can help you with that.

Later:

- Conversation 2:

- User: What should I study next?

- AI: Since you are learning Python for data science,

- you could move on to NumPy and Pandas.

The application can retrieve relevant information from a previous conversation.

Long-term memory may contain:

- User preferences.

- Learning goals.

- Important facts.

- Previous decisions.

- Frequently used information.

- Summaries of earlier interactions.

Important: Do not store every conversation permanently. Store only information that is useful, permitted, and appropriate to retain.

## Short-term vs long-term memory

| Feature | Short-term memory | Long-term memory |
| --- | --- | --- |
| Purpose | Current conversation or task | Future conversations |
| Duration | Usually limited to a thread or task | Persistent |
| Data | Recent messages and state | Useful facts and knowledge |
| Example | Current customer issue | Customer preferences |
| Storage | Checkpointer or session state | Database or persistent store |
| Retrieval | Load current thread | Search by user or context |

A useful way to remember this:

- Short-term memory helps an agent understand what is happening now.

- Long-term memory helps an agent use information from the past.

## Understanding LangGraph state

In modern LangChain applications, an agent maintains state while it runs.

State is a collection of information that the application needs during execution.

For example:

```python
state = {
    "user_name": "Ali",
    "topic": "Python",
    "current_lesson": "Functions",
    "messages": []
}
```

This state helps the application maintain information between workflow steps.

Consider this workflow:

- User asks a question

- |

- v

- Agent receives the request

- |

- v

- State is updated

- |

- v

- Model generates a response

- |

- v

- New message is added to state

- |

- v

- Agent continues

LangGraph manages agent state through a graph execution model.

The important distinction is that state and persistent memory are not exactly the same thing.

- State represents information available during a workflow.

- Persistence saves state so it can be recovered later.

This brings us to checkpointers.

## Understanding checkpointers

A checkpointer saves the state of a LangGraph execution.

Think of it like saving your progress in a computer game.

Imagine playing a game:

- Level 1 completed

- |

- v

- Save game

- |

- v

- Close the game

- |

- v

- Open the game again

- |

- v

- Continue from saved progress

A checkpointer provides a similar mechanism for AI workflows.

It can save:

- Conversation messages.

- Agent state.

- Intermediate workflow information.

- Execution progress.

LangGraph uses a `thread_id` to identify a particular conversation or workflow thread.

### Memory without persistence

Without a persistent checkpointer, a program may lose its conversation state when it restarts.

### Memory with persistence

With a checkpointer, the application can reload saved state when the same thread is continued.

Official documentation describes checkpointers as the foundation of short-term memory for LangChain agents.

Docs by LangChain+1

## Building short-term memory with LangChain

Let's create an AI tutor that remembers previous messages in a conversation.

We will use:

- create_agent() – creates the AI agent.

- ChatOpenAI – connects the language model.

- InMemorySaver – saves conversation state in memory.

- thread_id – identifies the conversation.

### Step 1: Install dependencies

pip install -U langchain langchain-core langchain-openai langgraph python-dotenv

### Step 2: Create the project

```text
ai_memory_tutor/
│
├── main.py
├── config.py
├── .env
└── .gitignore

```
### Step 3: Configure the model

Create `config.py`:

```python
import os
from dotenv import load_dotenv

from langchain_openai import ChatOpenAI

load_dotenv()

model_name = os.getenv("OPENAI_MODEL")

if not os.getenv("OPENAI_API_KEY"):
    raise ValueError("OpenAI API key is missing.")

if not model_name:
    raise ValueError("OPENAI_MODEL is missing.")

model = ChatOpenAI(
    model=model_name,
    use_responses_api=True
)
```

Create `.env`:

- OPENAI_API_KEY=your_api_key_here

- OPENAI_MODEL=your_supported_model_name

### Step 4: Create the memory-enabled agent

Create `main.py`:

```python
from langchain.agents import create_agent
from langgraph.checkpoint.memory import InMemorySaver

from config import model

# Create an in-memory checkpointer
checkpointer = InMemorySaver()

# Create the agent
agent = create_agent(
    model=model,
    tools=[],
    system_prompt="""
    You are a friendly Python programming tutor.

    Remember the context of the current conversation.

    Explain programming concepts using simple English.
    Give practical examples when needed.
    """,
    checkpointer=checkpointer
)


def chat(question, thread_id):
    result = agent.invoke(
        {
            "messages": [
                {"role": "user", "content": question}
            ]
        },
        config={
            "configurable": {
                "thread_id": thread_id
            }
        }
    )

    return result["messages"][-1].content


if __name__ == "__main__":

    thread_id = "student_001"

    print("AI Python Tutor")
    print("Type 'exit' to stop.")

    while True:

        question = input("\nYou: ").strip()

        if question.lower() == "exit":
            break

        if not question:
            continue

        try:
            answer = chat(question, thread_id)
            print("\nAI:", answer)

        except Exception as error:
            print("An error occurred:", error)

```
### Step 5: Test the application

Run:

python main.py

Try this conversation:

- You: My name is Ali.

- AI: Hello Ali! Nice to meet you.

- You: I am learning Python.

- AI: That's great, Ali!

- You: What programming language am I learning?

- AI: You are learning Python.

The agent can answer the last question because the earlier messages are available in the same conversation thread.

### Understanding thread_id

This is one of the most important concepts in LangGraph memory.

```python
config={
    "configurable": {
        "thread_id": "student_001"
    }
}
```

The `thread_id` identifies a conversation.

Suppose your application has three users:

| User | Thread ID |
| --- | --- |
| Student A | student_001 |
| Student B | student_002 |
| Student C | student_003 |

Each thread maintains its own conversation state.

Conversation isolation

Student A

student_001

Python

Student B

student_002

Java

Student C

student_003

SQL

Each student has an independent conversation thread.

Important: In a real application, generate thread IDs on the server and associate them with authenticated users. Do not allow users to choose arbitrary thread IDs and access another person's conversation.

## Understanding InMemorySaver vs persistent storage

The example above uses `InMemorySaver`.

It is convenient for learning and testing, but it has an important limitation.

Development only

Its checkpoint data exists in application memory. Restarting the application loses the saved conversations.

For production applications, use a persistent checkpointer.

### Common persistence options

| Storage | Purpose |
| --- | --- |
| InMemorySaver | Development and testing |
| SQLite checkpointer | Small applications and local development |
| PostgreSQL checkpointer | Persistent production storage |
| MongoDB checkpointer | Persistent storage where MongoDB is suitable |

LangGraph provides integrations for different checkpointer backends.

Docs by LangChain+1

### Example: SQLite persistence

Install the SQLite integration:

pip install -U langgraph-checkpoint-sqlite

Use the SQLite saver:

```python
from langgraph.checkpoint.sqlite import SqliteSaver
from langchain.agents import create_agent

from config import model

with SqliteSaver.from_conn_string(
    "agent_memory.db"
) as checkpointer:

    agent = create_agent(
        model=model,
        tools=[],
        system_prompt="You are a helpful Python tutor.",
        checkpointer=checkpointer
    )

    config = {
        "configurable": {
            "thread_id": "student_001"
        }
    }

    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": "My favourite language is Python."
                }
            ]
        },
        config=config
    )

    print(result["messages"][-1].content)
```

This example uses a SQLite database file to persist checkpoint data.

The same thread can be resumed in a later application run when the database and checkpointer are configured correctly.

Production note: SQLite is useful for local applications and smaller deployments. For a multi-user production service, a properly configured PostgreSQL checkpointer is often a more suitable choice.

## Understanding conversation history

Conversation history is the collection of messages exchanged between the user and the AI.

For example:

```python
history = [
    {
        "role": "user",
        "content": "What is Python?"
    },
    {
        "role": "assistant",
        "content": "Python is a programming language."
    },
    {
        "role": "user",
        "content": "What are its applications?"
    }
]
```

When the model receives these messages, it can understand the conversation's context.

In LangGraph, the agent's state commonly uses a `messages` field with message-management behaviour.

The checkpointer saves that state so the application can retrieve it later.

### A simple conversation flow

- First request

- |

- v

- Messages added to state

- |

- v

- Model generates answer

- |

- v

- Answer added to state

- |

- v

- Checkpoint saved

- |

- v

- Second request with same thread_id

- |

- v

- Previous state restored

- |

- v

- New answer generated using context

You do not need to manually send the complete message history every time when you are using a properly configured agent with a checkpointer and the same thread ID.

## Long-term memory with LangGraph Store

Short-term memory handles the current conversation thread.

But what if the student opens a completely new conversation?

Consider this example:

First conversation:

- User: I am preparing for a data science career.

- AI: I can help you plan your learning.

Second conversation:

- User: What should I learn next?

- AI: You could study Pandas, statistics and data visualisation.

For this to work, the application needs access to information from the earlier conversation.

A checkpointer alone does not automatically share memories across different threads.

This is where long-term memory becomes useful.

LangGraph provides a Store abstraction for saving and retrieving information across conversations.

### How long-term memory works

Thread A

Conversation 1

Thread B

Conversation 2

Long-term memory store

Information saved under a user or application namespace

Retrieve relevant information

Make it available to the current conversation.

### Understanding namespaces and keys

A Store organizes information using namespaces and keys.

For example:

```python
Namespace: ("users", "student_001")

Key: learning_goal

Value:
{
    "goal": "Become a data scientist",
    "current_skill": "Python"
}
```

A namespace helps group related memories, while a key identifies a particular memory.

### Creating an in-memory Store

```python
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()

namespace = ("users", "student_001")

store.put(
    namespace,
    "learning_goal",
    {
        "goal": "Become a data scientist",
        "current_skill": "Python",
        "preferred_language": "Simple English"
    }
)
```

Retrieve the saved memory:

- memory = store.get(

- namespace,

- "learning_goal"

- )

- if memory:

- print(memory.value)

Possible output:

```python
{
    "goal": "Become a data scientist",
    "current_skill": "Python",
    "preferred_language": "Simple English"
}
```

The Store allows information to be retrieved independently of a particular conversation thread.

However, `InMemoryStore` is also temporary. Its data does not survive an application restart.

For production, use a persistent store backend and an appropriate user namespace.

### Searching memories

When you have many memories, retrieving them by exact key may not be enough.

For example, the user might ask:

What career am I preparing for?

The application may need to find a memory containing:

I want to become a data scientist.

Semantic search uses embeddings to retrieve information based on meaning rather than exact word matching.

LangGraph Store supports searching memories, including semantic search when configured with an embedding index.

Docs by LangChain+1

## Short-term memory vs long-term memory in practice

Let's compare the two using an educational application.

| Situation | Memory type | Implementation |
| --- | --- | --- |
| Remember the previous question | Short-term | Checkpointer |
| Continue a conversation after restarting | Short-term persistence | Persistent checkpointer |
| Remember a learning goal in a new conversation | Long-term | Store |
| Retrieve a saved preference | Long-term | Store lookup |
| Find relevant information from many saved facts | Long-term retrieval | Semantic search |

A critical point: saving a memory and using a memory are two separate operations.

Your application needs logic to:

- Decide what information is worth saving.

- Save it using an appropriate storage mechanism.

- Retrieve it when needed.

- Supply the retrieved information to the model.

- Update or correct it when necessary.

The Store does not automatically read every conversation and decide what should be remembered.

### Example: Using long-term memory in an AI tutor

We will retrieve a saved learning preference and pass it to the model as context.

```python
from langgraph.store.memory import InMemoryStore
from langchain_core.messages import SystemMessage, HumanMessage

from config import model

store = InMemoryStore()

# Save a student's information
namespace = ("users", "student_001")

store.put(
    namespace,
    "profile",
    {
        "goal": "Become a data scientist",
        "current_skill": "Python",
        "preferred_style": "Simple English"
    }
)


def ask_tutor(question, user_id):

    namespace = ("users", user_id)

    memory = store.get(namespace, "profile")

    if memory:
        profile = memory.value
    else:
        profile = {}

    system_message = SystemMessage(
        content=f"""
        You are a helpful educational tutor.

        Student information:
        {profile}

        Use this information when relevant.
        Do not assume that missing information is known.
        """
    )

    response = model.invoke([
        system_message,
        HumanMessage(content=question)
    ])

    return response.content


answer = ask_tutor(
    "What should I learn next?",
    "student_001"
)

print(answer)
```

The application retrieves the student's saved profile before sending the question to the model.

This example uses a simple in-memory Store. A persistent Store would be required to retain the profile across application restarts.

## Understanding memory with vector databases

When an application stores hundreds or thousands of memories, searching them one by one becomes inefficient.

For example, a student may have saved:

- Python learning goals.

- Database study notes.

- Previous project decisions.

- Programming preferences.

- Interview preparation topics.

A vector database can help retrieve the most relevant information.

### What are embeddings?

An embedding is a numerical representation of text.

For example:

- "Python programming"

- |

- v

- Embedding model

- |

- v

- [0.21, 0.45, 0.73, 0.18, ...]

Texts with similar meanings can have similar vector representations.

This makes semantic retrieval possible.

### How semantic memory retrieval works

Saved memories

Learning goals, preferences, notes

Embedding model

Converts text into vectors

Vector database

Stores and indexes embeddings

New user question

"What career am I preparing for?"

Semantic similarity search

Finds memories with related meaning

Relevant memory

"I want to become a data scientist."

### Technologies used for semantic memory

| Technology | Purpose |
| --- | --- |
| FAISS | Vector similarity search |
| Chroma | Vector database |
| Pinecone | Managed vector database |
| Qdrant | Vector database |
| PostgreSQL + pgvector | Relational and vector storage |

You will study embeddings and vector databases in detail in Part VI.

Important: Not every memory system needs a vector database. For exact facts such as a user's preferred language or account settings, ordinary database queries are often more reliable and simpler.

## Memory management and context windows

There is another important problem.

Language models have limited context windows.

Even if you save a very long conversation, you cannot necessarily send every message to the model every time.

For example:

- Conversation:

- Message 1

- Message 2

- Message 3

- ...

- Message 500

Sending all 500 messages repeatedly may increase token usage, latency, and cost.

### Common memory management techniques

Recent message selection

Keep only the most recent messages.

Conversation summarisation

Convert older messages into a shorter summary.

Retrieval-based memory

Retrieve only the information relevant to the current question.

Memory filtering

Save important information instead of every message.

### Example: A conversation summary

Original conversation:

- Student is learning Python.

- Student completed variables and data types.

- Student is currently studying functions.

- Student prefers simple English.

- Student wants practical exercises.

Compressed memory:

- Student profile:

- - Learning Python.

- - Completed variables and data types.

- - Currently studying functions.

- - Prefers simple English and practical exercises.

The summary is shorter but preserves useful context.

### Recommended architecture

Incoming conversation

Memory management layer

Recent messages

Current context

Relevant memories

Retrieved facts

Context builder

Combines only useful information

Language model

Response

This approach helps build memory systems that are more efficient and easier to maintain.

## Important: Legacy LangChain memory vs modern memory

If you search older LangChain tutorials, you may find classes such as:

- ConversationBufferMemory

- ConversationBufferWindowMemory

- ConversationSummaryMemory

These belong to older LangChain memory approaches.

Modern LangChain agent development uses LangGraph state, checkpointers, and stores for conversation persistence and long-term memory.

| Older approach | Modern approach |
| --- | --- |
| ConversationBufferMemory | Message state with a checkpointer |
| ConversationBufferWindowMemory | Explicit message trimming or summarisation |
| ConversationSummaryMemory | Application-managed summaries |
| Manual session history | Thread-based persistence |
| Custom long-term memory storage | LangGraph Store |

You may still encounter legacy code in older projects, but learn the modern architecture for new applications.

Docs by LangChain+1

## Practical project: AI Tutor with Short-Term and Long-Term Memory

Hands-on project

Now let's combine what you have learned into one application.

### Project objective

Build an AI tutor that can:

- Remember previous messages in the current conversation.

- Save a student's learning profile.

- Retrieve the profile in a new conversation.

- Maintain separate conversation threads.

- Use the student's learning preferences when answering.

### Project architecture

- Student

- |

- v

- AI Tutor App

- |

- +------+------+

- |             |

- v             v

- Short-term       Long-term

- Memory           Memory

- |             |

- v             v

- Checkpointer    Memory Store

- |             |

- v             v

- Thread history  Student profile

- |             |

- +------+------+

- |

- v

- AI Model

- |

- v

- Response

### Project structure

```text
ai_tutor_memory/
│
├── main.py
├── config.py
├── memory.py
├── .env
├── .gitignore
└── requirements.txt

```
### Step 1: Install dependencies

pip install -U langchain langchain-core langchain-openai langgraph python-dotenv

### Step 2: Configure config.py

```python
import os
from dotenv import load_dotenv

from langchain_openai import ChatOpenAI

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
model_name = os.getenv("OPENAI_MODEL")

if not api_key:
    raise ValueError("OpenAI API key is missing.")

if not model_name:
    raise ValueError("Model name is missing.")

model = ChatOpenAI(
    model=model_name,
    use_responses_api=True
)

```
### Step 3: Create memory.py

This file manages short-term and long-term memory separately.

- from langgraph.checkpoint.memory import InMemorySaver

- from langgraph.store.memory import InMemoryStore

- # Short-term memory

- checkpointer = InMemorySaver()

- # Long-term memory

- store = InMemoryStore()

- def save_student_profile(user_id, profile):

- namespace = ("students", user_id)

- store.put(

- namespace,

- "profile",

- profile

- )

- def get_student_profile(user_id):

- namespace = ("students", user_id)

- memory = store.get(

- namespace,

- "profile"

- )

- if memory:

- return memory.value

- return None

### Step 4: Create main.py

```python
from langchain.agents import create_agent

from config import model

from memory import (
    checkpointer,
    store,
    save_student_profile,
    get_student_profile
)


# Create a memory-enabled agent
agent = create_agent(
    model=model,
    tools=[],
    system_prompt="""
    You are a personal AI programming tutor.

    Explain concepts in simple English.

    Give practical examples.

    Use the student's saved learning profile
    when relevant.

    Do not invent information about the student.
    """,
    checkpointer=checkpointer
)


def chat(user_id, thread_id, question):

    # Retrieve long-term memory
    profile = get_student_profile(user_id)

    # Add retrieved memory to the current request
    context = (
        f"Relevant student profile: {profile}"
        if profile
        else "No saved student profile is available."
    )

    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "system",
                    "content": context
                },
                {
                    "role": "user",
                    "content": question
                }
            ]
        },
        config={
            "configurable": {
                "thread_id": thread_id
            }
        }
    )

    return result["messages"][-1].content


if __name__ == "__main__":

    user_id = "student_001"

    # Save a sample long-term profile
    save_student_profile(
        user_id,
        {
            "learning_goal": "Become a data scientist",
            "current_skill": "Python",
            "preferred_style": "Simple English",
            "interests": ["Machine Learning", "Data Analysis"]
        }
    )

    # Start a conversation thread
    thread_id = "python_learning_001"

    print("AI Personal Tutor")
    print("Type 'exit' to stop.")

    while True:

        question = input("\nYou: ").strip()

        if question.lower() == "exit":
            break

        if not question:
            continue

        try:
            answer = chat(
                user_id,
                thread_id,
                question
            )

            print("\nAI:", answer)

        except Exception as error:
            print("An error occurred:", type(error).__name__)

```
### Step 5: Test the application

Start the application:

python main.py

Try:

- You: What am I learning?

- AI: You are currently learning Python.

- You: What is my career goal?

- AI: Your goal is to become a data scientist.

- You: What should I study after Python?

- AI: You can move towards libraries such as NumPy

- and Pandas, followed by statistics and machine learning.

The application uses two kinds of memory:

- The checkpointer retains conversation history for the current thread.

- The Store retrieves the student's profile independently of that thread.

Note: This project uses in-memory storage for both components, so neither survives a process restart. Also, the profile is inserted into each request by application code; the agent does not automatically discover or save long-term memories.

### Step 6: Experiment with multiple conversations

Change the thread ID:

thread_id = "machine_learning_001"

The new thread starts with a separate short-term conversation history, but the same student profile can still be retrieved using `user_id`.

This is a key architectural pattern for applications that support multiple users and multiple conversations.

### What you have built

| Component | Responsibility |
| --- | --- |
| ChatOpenAI | Generates responses |
| create_agent() | Creates the AI tutor |
| InMemorySaver | Stores thread checkpoints |
| thread_id | Identifies the conversation |
| InMemoryStore | Stores long-term information |
| user_id | Identifies the student's memory namespace |
| get_student_profile() | Retrieves saved information |
| save_student_profile() | Saves student information |

## Production considerations

Before deploying a memory-enabled AI application, consider these requirements:

Privacy and permissions

- Store user memories under authenticated user identifiers.

- Prevent users from accessing other users' memory namespaces.

- Provide a way to review and delete stored information.

- Avoid storing passwords, API keys, and unnecessary sensitive information.

Memory quality

- Do not save every sentence automatically.

- Distinguish verified facts from model-generated assumptions.

- Update outdated information.

- Avoid storing duplicate memories.

- Retrieve only relevant information.

Performance

- Limit the number of messages included in prompts.

- Summarise older conversations when appropriate.

- Use retrieval for large memory collections.

- Monitor storage and token usage.

Reliability

- Handle database connection failures.

- Use persistent storage for production.

- Test whether threads resume correctly.

- Back up important memory data.

## Common mistakes

| Mistake | Solution |
| --- | --- |
| Using a different thread ID for every message | Reuse the correct ID for the same conversation |
| Expecting InMemorySaver to survive restarts | Use a persistent checkpointer |
| Expecting checkpointers to share memories across threads | Use a Store for cross-thread information |
| Saving every message as long-term memory | Save useful, relevant facts |
| Sending the entire conversation every time | Apply summarisation or message trimming |
| Using one memory namespace for everyone | Isolate memories by authenticated user |
| Assuming stored information is always accurate | Validate and update memories |

## Chapter summary

| Concept | What you learned |
| --- | --- |
| Short-term memory | Retains current conversation context |
| Long-term memory | Retains useful information across conversations |
| State | Information used during agent execution |
| Checkpointer | Saves and restores agent state |
| InMemorySaver | Temporary checkpoint storage |
| SQLite checkpointer | Persistent local checkpoint storage |
| thread_id | Identifies a conversation thread |
| Store | Saves information across threads |
| InMemoryStore | Temporary long-term memory implementation |
| Embeddings | Convert text into numerical representations |
| Semantic search | Retrieves information based on meaning |
| Memory management | Controls what is saved and retrieved |

The central lesson is:

An AI agent becomes context-aware when it can maintain the current conversation and retrieve relevant information from previous interactions.

## Knowledge check

Chapter 24 quiz

0/8 answered

1. What is the primary purpose of short-term memory?

Store information forever

Maintain context in the current conversation

Train an AI model

Create embeddings

2. What does a LangGraph checkpointer do?

Generate embeddings

Save and restore agent state

Train a model

Search the internet

3. What is thread_id used for?

Identify a conversation thread

Identify a Python function

Store an API key

Choose an embedding model

4. Which component is useful for long-term memory across threads?

StrOutputParser

PromptTemplate

LangGraph Store

ChatPromptTemplate

5. What is the limitation of InMemorySaver?

It cannot save messages

It loses data when the process ends

It only works with images

It requires a vector database

6. What is an embedding?

A database password

A numerical representation of data such as text

A conversation ID

A prompt template

7. Does a checkpointer automatically share memory between different threads?

Yes, always

No, use a Store for cross-thread memory

Only with SQLite

Only with OpenAI

8. Why should memory retrieval be selective?

To increase prompt size

To avoid giving the model irrelevant information

To disable conversation history

To remove all context

Submit answers

## Practical coding assignment

Your assignment

Build a Personalised AI Learning Assistant.

Your application should:

- Allow students to create individual profiles.

- Save their learning goals and preferences.

- Maintain separate conversation threads.

- Remember previous messages in each thread.

- Retrieve relevant profile information in new conversations.

- Generate personalised learning recommendations.

Additional challenge: Add a memory update feature. If a student says, "I have completed Python basics," update their learning profile instead of saving that information only in the conversation history.

## Completion checklist

My learning progress

## 0%

I understand short-term and long-term memory.

I understand LangGraph state.

I can create an InMemorySaver checkpointer.

I understand thread_id.

I can maintain separate conversations.

I understand persistent checkpoint storage.

I can use InMemoryStore.

I understand long-term memory retrieval.

I understand embeddings and semantic search.

I have built the AI Tutor with Memory.

## Further reading

## Next chapter preview

Chapter 25 · Part V

# LangGraph Introduction – Building Stateful AI Workflows

You will learn how LangGraph provides more control over complex AI workflows than simple chains and agents.

Topics include:

- What is LangGraph?

- LangChain vs LangGraph.

- Graphs, nodes, and edges.

- State management.

- Conditional routing.

- Cycles and loops.

- Checkpointing and workflow persistence.

- Human-in-the-loop workflows.

- Building your first LangGraph application.

Estimated study time: 2–3 hours

Type `next` to begin Chapter 25 – LangGraph Introduction.

