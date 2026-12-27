---
lesson_id: AGENTIC-AI-CH01-L21
title: "Chapter 21 — LangChain Basics – Understanding the Framework for Building AI Applications"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 21
order: 21
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-21-langchain-basics-understanding-the-framework-for-building-ai-applications"
---

**Summary.** Chapter 21 — LangChain Basics – Understanding the Framework for Building AI Applications
**Prerequisites.** None recorded.

---

# Chapter 21 — LangChain Basics – Understanding the Framework for Building AI Applications

Beginner

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisites: Chapters 1–20

## Introduction

In the previous part, you learned how to build AI applications directly using the OpenAI API and Python.

You created applications that could:

- Generate AI responses.

- Maintain conversation continuity.

- Stream responses.

- Execute Python functions.

- Connect to external APIs.

- Retrieve information from databases.

- Handle errors and monitor API usage.

However, as your applications become more complex, managing everything manually can become difficult.

Imagine building an AI research assistant that needs to:

- Accept a research question.

- Search multiple documents.

- Retrieve relevant information.

- Send that information to an LLM.

- Generate a structured answer.

- Remember conversation context.

- Use external tools when necessary.

You could implement every component yourself using Python and APIs.

But this would require considerable integration and maintenance work.

This is where LangChain becomes useful.

LangChain is a framework for developing applications powered by language models. It provides reusable components for working with models, prompts, structured outputs, tools, retrieval, and agent workflows.

It does not replace Python or the underlying LLM API. Instead, it provides abstractions that help developers organise complex AI applications.

## Learning objectives

By the end of this chapter, you should be able to:

- Explain what LangChain is.

- Understand why developers use AI frameworks.

- Understand the main components of LangChain.

- Differentiate LangChain from the OpenAI API.

- Install LangChain and its integrations.

- Work with chat models.

- Create reusable prompt templates.

- Understand messages and output parsers.

- Build your first LangChain application.

- Decide when to use LangChain and when direct API integration is better.

## What is LangChain?

LangChain is an open-source framework that helps developers build applications using large language models.

It provides reusable building blocks for connecting different parts of an AI application.

For example, a LangChain application can combine:

- A language model.

- A prompt template.

- A document retriever.

- An external API.

- A Python function.

- An output parser.

Instead of manually connecting every component, you can use LangChain's standard interfaces.

### A simple example

Without LangChain, you might write:

- Python Application

- |

- v

- OpenAI API Request

- |

- v

- Receive Response

- |

- v

- Process Response

- |

- v

- Display Answer

With LangChain, you can organise the application as reusable components:

- Prompt Template

- |

- v

- Language Model

- |

- v

- Output Parser

- |

- v

- Final Result

You can also add tools, retrieval systems, and memory-related components as the application grows.

## Why do developers use LangChain?

Imagine building a document question-answering application.

You need to:

- Read PDF documents.

- Extract text.

- Divide the text into smaller chunks.

- Generate embeddings.

- Store embeddings in a vector database.

- Retrieve relevant chunks.

- Construct a prompt.

- Send the prompt to an LLM.

- Process the answer.

You can implement all these operations manually.

However, LangChain provides integrations and reusable components for many of these tasks.

| Without a framework | With LangChain |
| --- | --- |
| Manually connect components | Use reusable interfaces |
| Write repeated integration code | Reuse integrations |
| Manage prompt construction manually | Use prompt templates |
| Build model interfaces separately | Use standard model interfaces |
| Connect output processing manually | Use output parsers |
| Write custom chains | Compose reusable components |

Important: LangChain does not automatically make an application more accurate, secure, or intelligent. You still need to design, test, and validate the system.

## Understanding the LangChain ecosystem

LangChain is part of a broader ecosystem.

LangChain

Build LLM-powered applications and agents

LangChain Core

Messages, prompts, models and runnables

Integrations

OpenAI, databases and other providers

LangGraph

Stateful, controlled agent workflows

LangSmith

Tracing, evaluation and observability

Let's understand these components.

### LangChain

The main framework for building applications using language models.

It provides abstractions for prompts, models, tools, retrieval, and agents.

### LangChain Core

Contains foundational interfaces and components such as:

- Messages.

- Prompt templates.

- Output parsers.

- Runnable interfaces.

- Model abstractions.

### LangChain integrations

Integrations connect LangChain to external providers and services.

Examples include:

- OpenAI.

- Anthropic.

- Google.

- Hugging Face.

- Vector databases.

- SQL databases.

For OpenAI, we use the separate `langchain-openai` integration package.

### LangGraph

LangGraph is designed for building stateful and controllable agent workflows.

It is especially useful when an agent needs:

- Multiple execution steps.

- Persistent state.

- Conditional branching.

- Human approval.

- Retry and recovery logic.

- Multiple cooperating agents.

We will study it in Chapter 25.

### LangSmith

LangSmith provides tools for tracing, evaluating, debugging, and monitoring LLM applications.

It helps developers understand what happened during an application run.

These products serve different purposes; you do not need all of them to create your first LangChain application.

## LangChain versus the OpenAI API

You have already worked with the OpenAI Python SDK.

So why learn another library?

The key difference is abstraction.

| Feature | OpenAI Python SDK | LangChain |
| --- | --- | --- |
| Direct OpenAI integration | Yes | Through integration package |
| Prompt templates | You implement or manage them | Built-in components |
| Multiple model providers | No, OpenAI API | Yes, through integrations |
| Output parsers | Can use Pydantic and other tools | Built-in parser abstractions |
| Chains | Custom implementation | Runnable composition |
| Retrieval components | Custom implementation | Integrations and abstractions |
| Agent workflows | Function calling and tools | Agent and workflow components |
| Flexibility | Direct API control | Higher-level composition |

### When should you use each?

Use the direct OpenAI SDK when:

- You only need OpenAI models.

- Your application has a small number of API operations.

- You want direct control over API requests.

- You want to minimise dependencies.

Use LangChain when:

- Your application combines several components.

- You need reusable prompt and model interfaces.

- You want to integrate multiple providers.

- You need retrieval and tool integrations.

- You want to compose more complex workflows.

Neither is universally better.

A good developer should understand the underlying API first and then use frameworks where they provide real value.

# Understanding the main LangChain components

Before writing code, we need to understand five important components.

## Models

A model is the language model that processes input and generates output.

For example:

- Python Application

- |

- v

- LangChain Model Interface

- |

- v

- OpenAI / Anthropic / Google

- |

- v

- Generated Response

LangChain provides a common interface for interacting with different model providers.

This makes it easier to change providers without rewriting the entire application.

## Prompts

A prompt is the instruction or input provided to a model.

For example:

- You are a Python tutor.

- Explain the following topic:

- Python Functions.

In a real application, prompts often contain dynamic variables.

For example:

```python
Explain {topic} using {language}.
```

You can insert different values without rewriting the prompt every time.

This is called prompt templating.

## Messages

Chat models work with messages rather than only plain text.

Common message types include:

| Message | Role |
| --- | --- |
| System message | Provides application-level instructions |
| Human message | Contains the user's input |
| AI message | Contains the model's response |
| Tool message | Contains the result of a tool execution |

For example:

- System: You are a Python tutor.

- Human: Explain lists.

- AI: A Python list is a collection of items...

LangChain provides message classes and chat-prompt templates for organising these conversations.

## Output parsers

A model might return a response as plain text.

But sometimes your application needs structured information.

For example:

```python
{
    "topic": "Python",
    "difficulty": "Beginner",
    "duration": 30
}
```

An output parser helps convert model responses into a useful format.

We will study output parsers in more detail in Chapter 22.

## Chains and runnables

A chain connects multiple components into one sequence.

For example:

- Prompt

- |

- v

- Language Model

- |

- v

- Output Parser

- |

- v

- Final Answer

LangChain's Runnable interface provides common operations such as:

- invoke() – run one input.

- batch() – process multiple inputs.

- stream() – receive output progressively.

- ainvoke() – execute asynchronously.

These operations help you build reusable application pipelines.

# Practical implementation: Your first LangChain application

Now let's move from theory to coding.

We will create a simple AI programming tutor using LangChain and an OpenAI model.

## Step 1: Create the project

Open VS Code or your terminal.

- mkdir langchain_basics

- cd langchain_basics

- python -m venv venv

Activate the environment.

Windows:

venv\Scripts\activate

Ubuntu/Linux:

source venv/bin/activate

## Step 2: Install LangChain

The current LangChain ecosystem separates its core framework from provider-specific integrations.

Install the required packages:

pip install -U langchain langchain-openai python-dotenv

The packages have different responsibilities:

| Package | Purpose |
| --- | --- |
| langchain | Main LangChain framework |
| langchain-openai | OpenAI model integration |
| python-dotenv | Loads environment variables |

The official integration documentation recommends installing `langchain-openai` separately for OpenAI chat models.

LangChain Reference+1

## Step 3: Create the project structure

```text
langchain_basics/
│
├── main.py
├── .env
├── .gitignore
└── requirements.txt
```

Inside `.env`:

- OPENAI_API_KEY=your_actual_api_key

- OPENAI_MODEL=your_supported_model

Use a model identifier available to your API project.

Inside `.gitignore`:

- .env

- venv/

- __pycache__/

- *.pyc

Inside `requirements.txt`:

- langchain

- langchain-openai

- python-dotenv

## Step 4: Connect LangChain to OpenAI

Create `main.py`.

```python

import os

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

# Load environment variables
load_dotenv()

# Read model configuration
model_name = os.getenv("OPENAI_MODEL")

if not os.getenv("OPENAI_API_KEY"):
    raise ValueError("OPENAI_API_KEY is missing")

if not model_name:
    raise ValueError("OPENAI_MODEL is missing")

# Initialize LangChain chat model
llm = ChatOpenAI(
    model=model_name,
    use_responses_api=True,
    timeout=30,
    max_retries=2
)

# Send a question
response = llm.invoke(
    "Explain artificial intelligence in simple English."
)

# Display the response
print(response.text)

```
### Understanding the code

Import ChatOpenAI

from langchain_openai import ChatOpenAI

This imports the OpenAI chat model integration.

Initialize the model

- llm = ChatOpenAI(

- model=model_name,

- use_responses_api=True

- )

This creates a LangChain model interface connected to OpenAI.

We explicitly enable the Responses API rather than relying on automatic API selection. The current integration documentation supports this configuration.

LangChain Reference+1

Invoke the model

- response = llm.invoke(

- "Explain artificial intelligence."

- )

The `invoke()` method sends an input to the model and returns a message object.

Extract the answer

print(response.text)

This displays the generated text.

## Step 5: Understand the response object

Unlike a simple Python string, the result of a chat model invocation is generally an AI message object.

For example:

- response = llm.invoke("Explain Python.")

- print(response)

- print(response.content)

- print(response.text)

- print(response.usage_metadata)

The message may contain:

| Attribute | Purpose |
| --- | --- |
| content | Generated message content |
| text | Text representation of the response |
| usage_metadata | Token usage information when available |
| response_metadata | Provider-specific response information |

This distinction is important because later you will work with structured outputs and tool calls, which may contain more than plain text.

# Understanding Prompt Templates

One of the most useful features of LangChain is prompt templating.

Imagine building an educational website that teaches programming.

You want the AI tutor to explain different topics:

- Python functions.

- SQL joins.

- Machine learning.

- Data structures.

- Neural networks.

Writing a separate prompt for every topic would be repetitive.

Instead, create one reusable template.

## Step 1: Create a basic prompt template

```python
from langchain_core.prompts import PromptTemplate

prompt = PromptTemplate.from_template(
    """
    You are an expert programming tutor.

    Explain the following topic:
    {topic}

    Difficulty level:
    {level}

    Use simple English and practical examples.
    """
)

formatted_prompt = prompt.format(
    topic="Python Functions",
    level="Beginner"
)

print(formatted_prompt)

```
### Output

- You are an expert programming tutor.

- Explain the following topic:

- Python Functions

- Difficulty level:

- Beginner

- Use simple English and practical examples.

The values inside curly braces are variables.

You can reuse the same template for different subjects.

## Step 2: Use the template with an LLM

Now connect the prompt to your model.

- formatted_prompt = prompt.format(

- topic="SQL Joins",

- level="Intermediate"

- )

- response = llm.invoke(formatted_prompt)

- print(response.text)

The workflow is:

- Prompt Template

- |

- v

- Insert Variables

- |

- v

- Formatted Prompt

- |

- v

- LangChain Model

- |

- v

- Generated Answer

This approach makes your prompts reusable and easier to maintain.

## Step 3: Create a reusable function

- def explain_topic(topic, level):

- formatted_prompt = prompt.format(

- topic=topic,

- level=level

- )

- response = llm.invoke(formatted_prompt)

- return response.text

- answer = explain_topic(

- "Machine Learning",

- "Beginner"

- )

- print(answer)

Now you can use one function to explain almost any programming or AI/ML topic.

# Understanding ChatPromptTemplate

`PromptTemplate` is useful for constructing text prompts.

But conversational AI applications often need multiple message roles.

For that, LangChain provides `ChatPromptTemplate`.

It lets you define a sequence of messages.

### Example

```python
from langchain_core.prompts import ChatPromptTemplate

chat_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "You are a helpful AI programming tutor."
    ),
    (
        "human",
        "Explain {topic} using simple English."
    )
])

messages = chat_prompt.invoke({
    "topic": "Python Classes"
})

print(messages)
```

The template contains:

- A system message defining the assistant's role.

- A human message containing the user's question.

LangChain converts these into the appropriate message objects for the chat model.

This is particularly useful when building assistants that need different instructions and conversation roles.

GitHub+1

## Understanding different message types

Let's examine the four common message types.

SystemMessage

Application instructions

You are an expert AI/ML tutor. Explain concepts clearly.

HumanMessage

User input

Explain neural networks.

AIMessage

Model response

Neural networks are computing systems inspired by biological neural structures.

ToolMessage

Tool result

Calculation result: 2500

These message types help applications distinguish instructions, user inputs, generated answers, and tool results.

# Understanding Output Parsers

Sometimes you need more than a text response.

For example, suppose you are developing a course generator.

You ask the model:

"Create a beginner Python lesson."

You want the result to contain:

- Title.

- Difficulty.

- Summary.

An output parser can help convert the model's message into a specific output type.

## Example: StrOutputParser

Install nothing extra; it is included in the LangChain Core package.

- from langchain_core.output_parsers import StrOutputParser

- parser = StrOutputParser()

- response = llm.invoke(

- "Explain data science."

- )

- text_output = parser.invoke(response)

- print(text_output)

The parser extracts the text from the AI message.

This becomes particularly useful when building chains.

## Creating your first LangChain chain

Now we will combine three components:

- Prompt template.

- Language model.

- Output parser.

LangChain uses the pipe operator `|` to connect compatible components.

This is called LangChain Expression Language (LCEL).

### Architecture

- Prompt Template

- |

- v

- Chat Model

- |

- v

- Output Parser

- |

- v

- Plain Text Answer

### Implementation

```python

from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_openai import ChatOpenAI

# Create model
model = ChatOpenAI(
    model=model_name,
    use_responses_api=True
)

# Create prompt
prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "You are an expert AI/ML tutor."
    ),
    (
        "human",
        "Explain {topic} for a {level} student."
    )
])

# Create output parser
parser = StrOutputParser()

# Build chain
chain = prompt | model | parser

# Execute chain
result = chain.invoke({
    "topic": "Deep Learning",
    "level": "beginner"
})

print(result)

```
### Understanding the chain

chain = prompt | model | parser

This single line connects the three components.

When you call:

```python
chain.invoke({
    "topic": "Deep Learning",
    "level": "beginner"
})
```

The following happens:

- The prompt receives the variables.

- The prompt creates the messages.

- The model receives those messages.

- The model generates a response.

- The parser extracts the text.

- The final result is returned.

This is the foundation of LangChain application composition.

## Understanding batch and streaming operations

We have already used `invoke()`.

LangChain supports other execution methods too.

### Invoke

Processes one input.

```python
result = chain.invoke({
    "topic": "Python",
    "level": "beginner"
})

print(result)

```
### Batch

Processes multiple inputs.

```python
topics = [
    {"topic": "Python", "level": "beginner"},
    {"topic": "SQL", "level": "beginner"},
    {"topic": "Machine Learning", "level": "intermediate"}
]

results = chain.batch(topics)

for result in results:
    print(result)
```

Batch processing is useful when generating multiple lessons or analysing several independent inputs.

### Stream

Returns output progressively.

```python
for chunk in chain.stream({
    "topic": "Artificial Intelligence",
    "level": "beginner"
}):

    print(chunk, end="", flush=True)
```

This is useful when building real-time chat interfaces.

### Asynchronous invocation

```python
import asyncio

async def main():

    result = await chain.ainvoke({
        "topic": "Neural Networks",
        "level": "beginner"
    })

    print(result)


asyncio.run(main())
```

The Runnable interface provides these common execution patterns across compatible LangChain components.

GitHub+1

## Complete practical project: AI Programming Tutor

Let's combine the concepts into one small application.

### Project structure

```text
langchain_tutor/
│
├── main.py
├── prompts.py
├── config.py
├── .env
├── .gitignore
└── requirements.txt

```
### config.py
import os

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()

model_name = os.getenv("OPENAI_MODEL")

if not os.getenv("OPENAI_API_KEY"):
    raise ValueError("Missing OpenAI API key")

if not model_name:
    raise ValueError("Missing model name")


def get_model():

    return ChatOpenAI(
        model=model_name,
        use_responses_api=True,
        timeout=30,
        max_retries=2
    )

### prompts.py
from langchain_core.prompts import ChatPromptTemplate

tutor_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """
        You are a professional programming tutor.

        Explain concepts using simple English.

        Follow this structure:
        1. Definition
        2. Explanation
        3. Practical example
        4. Common mistakes
        5. Short summary
        """
    ),
    (
        "human",
        """
        Topic: {topic}

        Difficulty: {level}

        Explain this topic.
        """
    )
])

### main.py

from config import get_model
from prompts import tutor_prompt

from langchain_core.output_parsers import StrOutputParser


# Initialize model
model = get_model()

# Initialize parser
parser = StrOutputParser()

# Create chain
tutor_chain = tutor_prompt | model | parser


def teach_topic(topic, level):

    try:

        response = tutor_chain.invoke({
            "topic": topic,
            "level": level
        })

        return response

    except Exception as error:

        return f"An error occurred: {error}"


def main():

    print("=" * 45)
    print("LANGCHAIN AI PROGRAMMING TUTOR")
    print("=" * 45)

    while True:

        topic = input(
            "\nEnter a programming topic: "
        ).strip()

        if topic.lower() == "exit":
            print("Goodbye!")
            break

        if not topic:
            print("Please enter a topic.")
            continue

        level = input(
            "Enter difficulty (beginner/intermediate/advanced): "
        ).strip()

        if level.lower() not in {
            "beginner",
            "intermediate",
            "advanced"
        }:
            print("Invalid difficulty level.")
            continue

        answer = teach_topic(topic, level)

        print("\n" + "=" * 45)
        print("AI TUTOR RESPONSE")
        print("=" * 45)

        print(answer)


if __name__ == "__main__":
    main()

### Run the application

python main.py

Example:

- =============================================

- LANGCHAIN AI PROGRAMMING TUTOR

- =============================================

- Enter a programming topic: Python Functions

- Enter difficulty (beginner/intermediate/advanced):

- beginner

- =============================================

- AI TUTOR RESPONSE

- =============================================

- Definition:

- A Python function is a reusable block of code.

- Explanation:

- Functions help organise programs...

- Practical example:

- ...

The generated answer will vary depending on the selected model.

## Important distinction: LangChain is not the LLM

This is a common beginner misunderstanding.

Consider the following architecture:

- Your Python Application

- |

- v

- LangChain

- |

- v

- Model Integration

- |

- v

- OpenAI API / Other Provider

- |

- v

- Language Model

LangChain does not itself provide the intelligence of the underlying language model.

It helps organise the application and connect its components.

You still need access to a model provider or a supported local model.

## Common mistakes

- Thinking LangChain is a language model.

- Installing only langchain and forgetting the provider integration.

- Using outdated imports from older tutorials.

- Confusing a prompt template with a model.

- Forgetting to provide required template variables.

- Assuming every model supports the same parameters.

- Sending large prompts without considering token limits.

- Using LangChain for very simple operations where the direct SDK is sufficient.

- Exposing API credentials.

- Ignoring exceptions during model invocation.

## Best practices

- Learn the underlying API before relying on abstractions.

- Keep provider integrations separate from application logic.

- Use reusable prompt templates.

- Separate prompts, model configuration, and business logic.

- Validate model output.

- Use invoke() for simple operations.

- Use batch() for independent multiple inputs.

- Use stream() for progressive output.

- Use asynchronous operations when concurrency is needed.

- Pin tested dependency versions in production projects.

- Keep API credentials in environment variables.

- Use LangChain only when its abstractions simplify your application.

## Chapter summary

In this chapter, you learned:

- LangChain is a framework for building LLM-powered applications.

- LangChain provides reusable components and integrations.

- LangChain Core provides foundational interfaces.

- ChatOpenAI connects LangChain to OpenAI models.

- Prompt templates allow reusable instructions.

- Chat messages represent different conversation roles.

- Output parsers process model responses.

- Chains connect components using the | operator.

- invoke() processes one input.

- batch() processes multiple inputs.

- stream() delivers output progressively.

- ainvoke() supports asynchronous execution.

- LangChain and the direct OpenAI SDK serve different purposes.

## Practice questions

Chapter 21 knowledge check

0/8 answered

1. What is LangChain?

A programming language

A framework for building LLM-powered applications

A vector database

A language model

2. Which package provides the OpenAI integration?

langchain-openai

langchain-sql

openai-core

langchain-files

3. What is the purpose of a prompt template?

Store API keys

Create reusable prompts with variables

Train language models

Create database tables

4. Which component extracts text from an AI message?

ChatOpenAI

PromptTemplate

StrOutputParser

MessagesPlaceholder

5. What does the pipe operator do in LCEL?

Connects compatible components

Deletes prompts

Installs packages

Encrypts API keys

6. Which method processes one input?

batch()

invoke()

stream()

ainvoke_all()

7. Which method supports progressive output?

invoke()

batch()

stream()

format()

8. Is LangChain itself a language model?

Yes

No

Submit answers

## Practical assignment

Hands-on exercise

Extend the AI Programming Tutor.

Required tasks:

- Add a subject selector for Python, SQL, C++, and Machine Learning.

- Add a difficulty selector.

- Create separate prompt templates for theory and coding questions.

- Add a StrOutputParser.

- Support multiple questions using batch().

- Add streaming using stream().

- Handle API errors.

- Store generated lessons in text files.

Advanced challenge: Create a LangChain-powered lesson generator that generates complete lessons for your CodeMastery educational platform.

## Further reading

Next chapter

