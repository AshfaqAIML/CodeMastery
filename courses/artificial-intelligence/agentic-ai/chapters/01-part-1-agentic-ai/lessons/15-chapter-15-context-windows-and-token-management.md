---
lesson_id: AGENTIC-AI-CH01-L15
title: "Chapter 15 — Context Windows and Token Management"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 21
order: 15
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-15-context-windows-and-token-management"
---

**Summary.** Chapter 15 — Context Windows and Token Management
**Prerequisites.** None recorded.

---

# Chapter 15 — Context Windows and Token Management

Beginner to Intermediate

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisites: Chapters 1–14

## Introduction

Have you ever noticed that an AI assistant sometimes forgets something you mentioned earlier in a long conversation?

For example, imagine you are building an AI research assistant.

You provide it with:

- A 100-page research paper.

- Several additional documents.

- Previous conversation messages.

- Instructions about how to prepare the report.

Eventually, the model may not be able to process all this information in a single request.

Why?

Because language models have a limit on how much information they can process in one context.

This limit is related to something called the Context Window.

Understanding context windows and token management is essential when building AI agents, chatbots, RAG systems, research assistants, and long-running applications.

## Learning objectives

By the end of this chapter, you should be able to:

- Explain context windows.

- Understand tokens and tokenisation.

- Differentiate input tokens and output tokens.

- Understand context length limitations.

- Explain context overflow.

- Understand token counting and token budgeting.

- Manage long conversation histories.

- Apply summarisation and context compression.

- Understand context management in AI agents.

- Build a practical Python token-management application.

## What is a context window?

A context window is the amount of information a language model can process as context during a particular interaction or request.

It is generally measured in tokens.

The context can include:

- System instructions.

- Developer instructions.

- User messages.

- Previous conversation messages.

- Tool outputs.

- Retrieved documents.

- Other information supplied to the model.

For example:

- System Instructions

- +

- Developer Instructions

- +

- Conversation History

- +

- User Message

- +

- Retrieved Documents

- +

- Tool Results

- |

- v

- Context Window

- |

- v

- Language Model

- |

- v

- Generated Response

The context window is not the same as the model's long-term memory.

A model may have a large context window but still not retain information across unrelated conversations unless an application provides persistent memory.

### Simple example

Imagine a model has a context limit of 100,000 tokens.

Your application sends:

| Content | Tokens |
| --- | --- |
| System instructions | 2,000 |
| Conversation history | 15,000 |
| User request | 1,000 |
| Retrieved documents | 60,000 |
| Tool results | 10,000 |
| Total input | 88,000 |

The application has used 88,000 tokens before generating its response.

If the request must also leave room for 5,000 output tokens, the total planned usage becomes 93,000 tokens.

Illustrative context-window budget

# 93,000 / 100,000

93% planned usage

7,000 tokens remaining

Illustrative numbers, not the limits of a particular model.

The application must manage its context carefully to avoid exceeding the model's supported limits.

## What are tokens?

A token is a unit of text processed by a language model.

A token may represent:

- A complete word.

- Part of a word.

- A punctuation mark.

- A number.

- A symbol.

- A portion of non-English text.

For example:

Artificial Intelligence is useful.

A possible tokenisation might be:

["Artificial", " Intelligence", " is", " useful", "."]

This is only illustrative. Actual tokenisation depends on the model's tokenizer.

### Words versus tokens

Tokens and words are not the same thing.

For example:

unbelievable

A tokenizer might represent this as one token or multiple tokens, depending on its vocabulary.

Numbers, special characters, code, and languages other than English may also be tokenised differently.

A common rough estimate for English is:

\[ 1 \text{ token} \approx 0.75 \text{ words} \]

But this is only a rough estimate. Never use it as an exact token-counting method.

### Why do LLMs use tokens?

Neural networks operate on numerical representations.

A tokenizer converts text into token IDs.

The model processes those IDs through its neural network and generates token outputs.

Text-to-token pipeline

Input text

I am learning Agentic AI.

Tokenizer

Divides text into tokens

Token IDs

Numerical identifiers

Transformer model

Processes token representations

Generated tokens

Converted back into text

## Input tokens and output tokens

When working with an LLM API, token usage is commonly divided into two categories.

### Input tokens

Input tokens are the tokens supplied to the model.

They may include:

- Instructions.

- User questions.

- Conversation history.

- Tool definitions.

- Retrieved documents.

Example:

- User:

- Explain machine learning in simple English.

The tokens used to represent this message contribute to input usage.

### Output tokens

Output tokens are generated by the model.

Example:

- Machine learning is a branch of AI

- that enables computers to learn patterns

- from data.

These generated tokens contribute to output usage.

| Token category | Meaning |
| --- | --- |
| Input tokens | Information sent to the model |
| Output tokens | Information generated by the model |
| Total tokens | Combined input and output usage, where applicable |

Different models and APIs can have different limits and accounting rules. Always check the relevant model documentation.

## Understanding context length limitations

Every model has supported context limits.

If the application sends more information than the model can process, the request may be rejected or the application may need to reduce the context.

Consider an AI assistant with a long conversation:

- Message 1: User explains a project.

- Message 2: Assistant suggests architecture.

- Message 3: User shares code.

- Message 4: Assistant reviews code.

- Message 5: User shares another file.

- Message 6: Assistant explains errors.

- ...

- Message 100: User asks a new question.

Sending the entire conversation repeatedly can become inefficient.

Problems include:

- Increased token consumption.

- Higher latency.

- Higher API costs where token-based pricing applies.

- Context overflow.

- Irrelevant historical information.

- More opportunities for conflicting instructions.

The solution is not simply to keep increasing the context window. Good context management is an important part of application design.

## What is context overflow?

Context overflow occurs when the information supplied to a model exceeds its supported context capacity or the application's allocated token budget.

Example:

- Maximum context budget: 20,000 tokens

- System instructions:     2,000

- Conversation history:   10,000

- Retrieved documents:     8,000

- User message:             2,000

- Output reservation:       2,000

- -------------------------------

- Planned total:           24,000

The planned total exceeds the 20,000-token budget.

The application must reduce the input, use a smaller output reservation, or select a model with a suitable supported context limit.

### How can context overflow be prevented?

- Limit unnecessary conversation history.

- Remove irrelevant retrieved documents.

- Summarise older messages.

- Retrieve only relevant document sections.

- Reduce repetitive instructions.

- Set token budgets.

- Reserve space for output.

- Monitor actual token usage.

## Token budgeting

Token budgeting means deciding how many tokens different parts of a request are allowed to consume.

Suppose an application has a hypothetical budget of 20,000 tokens.

You might allocate:

| Component | Budget |
| --- | --- |
| System instructions | 1,000 |
| Developer instructions | 1,000 |
| Conversation history | 4,000 |
| Retrieved documents | 9,000 |
| Current user message | 1,000 |
| Output reservation | 3,000 |
| Safety margin | 1,000 |
| Total | 20,000 |

This approach makes context usage more predictable.

A safety margin is useful because actual token counts can differ from estimates, especially when tool definitions, metadata, and structured messages are included.

## Context management techniques

There are several techniques used to manage context efficiently.

### Conversation truncation

Truncation means removing older messages that are no longer required.

Example:

- Before:

- Message 1

- Message 2

- Message 3

- Message 4

- Message 5

- Message 6

- Message 7

- Message 8

- After:

- Message 5

- Message 6

- Message 7

- Message 8

This is simple, but important information from earlier messages may be lost.

### Conversation summarisation

Summarisation converts a long conversation into a shorter representation containing important information.

Example:

Original conversation:

- The user wants to build a Python learning platform.

- The platform should teach beginners.

- The user prefers practical exercises.

- The course should include Python, SQL and statistics.

- The interface should support progress tracking.

- The user wants projects at the end of each section.

Summary:

- Project:

- Beginner programming education platform.

- Requirements:

- - Python, SQL and statistics courses.

- - Practical exercises.

- - Progress tracking.

- - Section-level projects.

The summary is shorter but retains important context.

However, summarisation can lose details, so important decisions and exact requirements should be stored separately when necessary.

### Retrieval-based context management

Instead of sending every document to the model, an application retrieves only relevant information.

This technique is commonly used in Retrieval-Augmented Generation (RAG).

Example:

- User question:

- Explain the project's database architecture.

- Document collection:

- - Project proposal

- - Database design

- - API documentation

- - User guide

- - Deployment notes

- Retrieval:

- Select relevant database sections.

- LLM:

- Answer using retrieved information.

This reduces unnecessary context.

### Context compression

Context compression attempts to represent information more efficiently.

It may involve:

- Removing repeated instructions.

- Replacing long explanations with concise summaries.

- Removing irrelevant examples.

- Extracting important facts.

- Using structured data instead of verbose prose.

Compression should preserve information needed for the task. Removing too much context can reduce answer quality.

### Persistent memory

Persistent memory stores selected information outside the immediate model context.

For example:

```python
{
  "project": "Customer Management System",
  "database": "SQLite",
  "backend": "FastAPI",
  "frontend": "Next.js",
  "status": "In development"
}
```

The application can retrieve this information in future interactions.

Remember: persistent memory and context windows are different concepts.

## Understanding context windows in AI agents

Context management becomes especially important when building agents that perform multiple tasks.

Consider a research assistant:

- Receives a research question.

- Searches multiple websites.

- Reads several documents.

- Extracts important information.

- Compares findings.

- Generates a research report.

Each operation may add more information to the context.

If the agent continuously adds every search result and document, its context can become unnecessarily large.

### A better architecture

## Agent context management architecture

User Request

Context Manager

Controls which information enters the model

Short-term context

Recent conversation and current task

Persistent memory

Selected facts and preferences

Document retrieval

Relevant document sections

Tool results

Relevant execution outputs

Token Budgeting and Context Assembly

LLM / Agent

Processes the selected context

Response or Tool Action

The context manager selects relevant information rather than blindly sending everything to the model.

This is an important architectural component in production AI agents.

## Understanding token counting with Python

There are different ways to estimate token usage.

A simple word count is not an accurate substitute for token counting.

One commonly used Python library for tokenisation with OpenAI models is `tiktoken`.

### Install tiktoken

pip install tiktoken

### Basic token counting

```python
import tiktoken

text = """
Agentic AI combines language models,
tools, memory and planning to complete tasks.
"""

encoding = tiktoken.get_encoding("cl100k_base")

tokens = encoding.encode(text)

print("Token count:", len(tokens))
print("Token IDs:", tokens)
```

The code:

- Imports tiktoken.

- Selects a tokenizer encoding.

- Converts text into token IDs.

- Counts the resulting tokens.

Important: `cl100k_base` is a particular tokenizer encoding. It is not appropriate for every model. Use the tokenizer documented for the model you are working with.

### Count tokens in multiple messages

```python
import tiktoken

encoding = tiktoken.get_encoding("cl100k_base")

messages = [
    "You are a Python tutor.",
    "Explain Python functions.",
    "Include three practical examples."
]

total_tokens = 0

for message in messages:

    token_count = len(
        encoding.encode(message)
    )

    total_tokens += token_count

    print(message)
    print("Tokens:", token_count)
    print()

print("Total tokens:", total_tokens)
```

This counts the text content of each message. Actual API request usage may differ because message formatting, tool definitions, and other metadata can contribute additional tokens.

# Practical project: Build a Context Manager in Python

No API key required

We will build a small application that manages conversation history within a predefined token budget.

The application will:

- Store conversation messages.

- Estimate token counts.

- Maintain recent messages.

- Summarise older messages when necessary.

- Reserve space for an output.

- Assemble context within a defined budget.

For simplicity, we will use `tiktoken` for counting and a rule-based summary function. The summary is a demonstration, not an LLM-generated semantic summary.

## Project structure

```text
context_manager/
│
├── main.py
├── memory.py
└── requirements.txt

```
### Step 1: Install the library

pip install tiktoken

### Step 2: Create the context manager

Create `main.py`.

```python
import tiktoken


class ContextManager:

    def __init__(
        self,
        max_tokens=500,
        output_reserve=100
    ):

        self.encoding = tiktoken.get_encoding(
            "cl100k_base"
        )

        self.max_tokens = max_tokens
        self.output_reserve = output_reserve

        self.history = []

    # Count tokens
    def count_tokens(self, text):

        return len(
            self.encoding.encode(text)
        )

    # Add message
    def add_message(self, role, content):

        self.history.append({
            "role": role,
            "content": content
        })

    # Count conversation tokens
    def get_total_tokens(self):

        total = 0

        for message in self.history:

            total += self.count_tokens(
                message["content"]
            )

        return total

    # Create a simple extractive summary
    def summarize_old_messages(self, messages):

        summary_parts = []

        for message in messages:

            content = message["content"]

            summary_parts.append(
                f"{message['role']}: {content[:80]}"
            )

        return "Previous conversation:\n" + "\n".join(
            summary_parts
        )

    # Build context
    def build_context(self):

        available_tokens = (
            self.max_tokens - self.output_reserve
        )

        selected = []
        used_tokens = 0

        # Preserve recent messages first
        for message in reversed(self.history):

            message_tokens = self.count_tokens(
                message["content"]
            )

            if used_tokens + message_tokens > available_tokens:
                break

            selected.insert(0, message)
            used_tokens += message_tokens

        return selected

    # Display context report
    def report(self):

        print("Total messages:", len(self.history))

        print(
            "Original tokens:",
            self.get_total_tokens()
        )

        context = self.build_context()

        print(
            "Selected messages:",
            len(context)
        )

        print("\nFINAL CONTEXT\n")

        for message in context:

            print(
                message["role"],
                ":",
                message["content"]
            )


# Create manager
manager = ContextManager(
    max_tokens=500,
    output_reserve=100
)

# Add conversation
manager.add_message(
    "user",
    "I want to learn Python programming."
)

manager.add_message(
    "assistant",
    "Start with variables, data types and operators."
)

manager.add_message(
    "user",
    "Now explain Python functions."
)

manager.add_message(
    "assistant",
    "Functions are reusable blocks of code."
)

manager.add_message(
    "user",
    "Give me practical exercises."
)

# Display report
manager.report()

```
### Step-by-step explanation

ContextManager class

The class manages the application's conversation context.

count_tokens()

Uses the tokenizer to calculate the number of tokens in a message.

add_message()

Stores a message with its role and content.

get_total_tokens()

Calculates the combined token count of stored message text.

build_context()

Selects recent messages that fit within the available input budget.

report()

Displays the selected messages and token statistics.

### Important limitation

This simple implementation selects recent messages in reverse order until the budget is reached.

It does not yet perform semantic retrieval or intelligent summarisation. It may also omit older messages that contain important information.

A production context manager should use more advanced selection, summarisation, and retrieval strategies.

## Improving the context manager

Try adding the following features:

| Feature | Purpose |
| --- | --- |
| System prompt reservation | Protect essential instructions |
| Conversation summarisation | Preserve important older information |
| Priority-based retrieval | Keep important facts |
| Maximum message length | Prevent excessively long messages |
| Token budget warnings | Alert when context is nearly full |
| Persistent storage | Save conversation history |
| Model-specific tokenizer | Improve token-count accuracy |

A useful additional condition is to reserve enough space for the expected response.

For example:

- max_context = 10000

- system_tokens = 1000

- history_tokens = 3000

- retrieval_tokens = 4000

- output_tokens = 1500

- safety_margin = 500

- total = (

- system_tokens

- + history_tokens

- + retrieval_tokens

- + output_tokens

- + safety_margin

- )

- print("Total planned usage:", total)

- if total > max_context:

- print("Context budget exceeded")

- else:

- print("Context budget available")

## Token costs and efficiency

Token usage can also affect API costs.

Many LLM APIs use different prices for input and output tokens.

Suppose an imaginary model charges:

- Input: $1 per million tokens.

- Output: $4 per million tokens.

If your application processes:

- 100,000 input tokens.

- 20,000 output tokens.

The estimated cost would be:

\[ \text{Cost} = \frac{100000}{1000000}\times 1 + \frac{20000}{1000000}\times 4 \]

\[ \text{Cost} = \$0.18 \]

Illustrative prices only, not current API pricing.

This is why token management matters when building applications that handle many users or long conversations.

### Ways to reduce token consumption

- Remove unnecessary repeated instructions.

- Avoid sending the entire conversation every time.

- Retrieve relevant document sections instead of full documents.

- Summarise older conversation messages.

- Use concise tool descriptions.

- Set sensible output limits.

- Monitor token usage.

- Use prompt caching where supported and appropriate.

Note: Token reduction should not remove information required for accurate answers. Optimise relevance, not just token count.

## Common mistakes

- Treating words and tokens as identical.

- Assuming every model uses the same tokenizer.

- Sending the entire conversation with every request.

- Confusing context windows with persistent memory.

- Forgetting to reserve space for model output.

- Removing important instructions during truncation.

- Assuming a summary preserves every detail.

- Sending entire documents when only a small section is relevant.

- Ignoring the token usage of tool definitions and retrieved information.

## Best practices

- Use model-appropriate tokenizers.

- Establish input and output budgets.

- Preserve essential instructions.

- Summarise older conversation history carefully.

- Retrieve relevant information rather than sending everything.

- Keep persistent memory separate from temporary context.

- Monitor actual token usage from API responses.

- Use a safety margin when planning context.

- Evaluate whether compression affects response quality.

## Chapter summary

In this chapter, you learned:

- A context window defines how much information a model can process in a request.

- Tokens are the basic units of text processed by language models.

- Input tokens and output tokens represent different parts of model usage.

- Context overflow occurs when a request exceeds available capacity.

- Token budgeting helps manage context.

- Truncation removes older messages.

- Summarisation preserves selected information in a shorter form.

- Retrieval-based context management selects relevant documents.

- Persistent memory and context windows serve different purposes.

- Python libraries such as tiktoken can help count tokens.

## Practice questions

Chapter 15 knowledge check

0/6 answered

1. What is a context window?

The amount of information a model can process as context

The physical size of a computer screen

A database table

A Python function

2. What is a token?

Always one complete word

A unit of text processed by a language model

A database password

A neural network layer

3. What is context overflow?

When a model generates too many images

When supplied information exceeds the available context capacity

When a database becomes empty

When Python runs out of memory

4. Which technique removes older conversation messages?

Truncation

Embedding

Tokenisation

Function calling

5. What is the purpose of token budgeting?

To increase message length indefinitely

To allocate context capacity among different request components

To remove the tokenizer

To train the model

6. What is the difference between context and persistent memory?

They are identical

Context is supplied to the current model request; persistent memory stores selected information for future use

Persistent memory is always a larger context window

Context is only used for images

Submit answers

## Coding exercise

Improve the context manager.

Add these features:

- Define a maximum token budget.

- Reserve tokens for the system prompt.

- Reserve tokens for the model response.

- Store conversation messages in JSON.

- Summarise older messages when the context becomes too large.

- Preserve the latest user request.

- Display token usage as a percentage.

- Warn when context usage reaches 80%.

Bonus: Create a priority-based memory system that keeps important project information even when older conversation messages are removed.

## Part III mini-project: Build an Intelligent Context Manager

Part III final project

You have now completed five important topics:

| Chapter | Core concept |
| --- | --- |
| Chapter 11 | Transformers |
| Chapter 12 | Prompt engineering |
| Chapter 13 | Function calling |
| Chapter 14 | Structured outputs |
| Chapter 15 | Context windows and token management |

Your final Part III project is to combine these concepts.

Project: Intelligent Context Manager for an AI Assistant

### Scenario

Build an AI assistant that supports long-running conversations without unnecessarily sending the entire conversation to the LLM.

### Functional requirements

- Accept user messages.

- Maintain conversation history.

- Count tokens.

- Define a configurable context budget.

- Reserve output tokens.

- Summarise older messages.

- Preserve important project information.

- Retrieve relevant context when needed.

- Prepare structured prompts.

- Support an LLM API integration.

- Record token usage.

### Suggested architecture

- User

- |

- v

- Conversation Manager

- |

- v

- Memory Manager

- |

- +---- Short-term Memory

- |

- +---- Persistent Memory

- |

- +---- Summary Storage

- |

- v

- Context Selector

- |

- v

- Token Budget Manager

- |

- v

- Prompt Builder

- |

- v

- LLM

- |

- v

- Response Processor

- |

- v

- Conversation Storage

### Suggested technology stack

| Component | Technology |
| --- | --- |
| Programming | Python |
| Token counting | tiktoken |
| Validation | Pydantic |
| Storage | SQLite |
| Structured data | JSON |
| LLM integration | OpenAI API |
| Optional interface | FastAPI |

### Deliverables

- Python source code.

- Project README.

- Architecture diagram.

- Example conversation.

- Token usage report.

- Context summarisation demonstration.

- Screenshots or execution output.

## Further reading

Part III completed

# You have completed Prompt Engineering and LLM Fundamentals.

You now understand how language models process information, how to communicate with them, how to connect them to tools, and how to manage their context.

Next: Part IV – OpenAI APIs and Python

Chapter 16: OpenAI API Fundamentals

Learn how to use an actual LLM through Python and the OpenAI API.

Topics: API fundamentals, API keys, authentication, Python SDK, model requests, responses, parameters, errors, usage tracking, and building your first API-powered application.

Type next to begin Chapter 16.

# Part IV – OpenAI APIs and Python

