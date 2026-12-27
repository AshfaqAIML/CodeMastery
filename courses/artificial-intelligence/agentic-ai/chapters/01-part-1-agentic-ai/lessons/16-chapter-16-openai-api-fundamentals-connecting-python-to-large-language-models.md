---
lesson_id: AGENTIC-AI-CH01-L16
title: "Chapter 16 — OpenAI API Fundamentals – Connecting Python to Large Language Models"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 15
order: 16
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-16-openai-api-fundamentals-connecting-python-to-large-language-models"
---

**Summary.** Chapter 16 — OpenAI API Fundamentals – Connecting Python to Large Language Models
**Prerequisites.** None recorded.

---

# Chapter 16 — OpenAI API Fundamentals – Connecting Python to Large Language Models

Beginner

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisites: Chapters 1–15

## Introduction

Until now, you have learned how language models work, how to design prompts, how function calling connects models to tools, and how to manage context.

But how do you actually connect a Python application to a language model?

For example, suppose you want to build an AI assistant on CodeMastery that can:

- Answer programming questions.

- Explain Python code.

- Generate SQL queries.

- Analyse uploaded information.

- Call external tools.

- Maintain conversation context.

You need a way for your Python application to communicate with an AI model.

One way to do this is through an Application Programming Interface (API).

An API allows two software systems to communicate through a defined interface.

In this chapter, we will learn how to connect Python applications to OpenAI models using the OpenAI API.

## Learning objectives

By the end of this chapter, you should be able to:

- Explain APIs and REST APIs.

- Understand how an LLM API works.

- Understand API keys and authentication.

- Install and configure the OpenAI Python SDK.

- Send requests to an LLM.

- Receive and process model responses.

- Understand basic API parameters.

- Handle common API errors.

- Monitor token usage.

- Build a simple Python AI assistant.

## What is an API?

API stands for Application Programming Interface.

An API defines how one software application can communicate with another.

For example, consider a Python application that wants to use an AI model.

- Python Application

- |

- | Sends request

- v

- API

- |

- | Processes request

- v

- AI Model

- |

- | Generates response

- v

- API

- |

- | Returns response

- v

- Python Application

The Python application does not need to run the entire language model on your computer. It sends a request to a service and receives the result.

### What is a REST API?

REST stands for Representational State Transfer.

A REST API commonly uses HTTP methods to interact with resources.

| HTTP method | Common purpose |
| --- | --- |
| GET | Retrieve information |
| POST | Submit information or request processing |
| PUT | Replace a resource |
| PATCH | Update part of a resource |
| DELETE | Delete a resource |

For example, an application might send a POST request to an API endpoint to generate an AI response.

You do not need to manually construct every HTTP request when using an SDK. The SDK handles much of the communication for you.

## How does an LLM API work?

A typical interaction follows these stages:

- Your Python application receives a user message.

- It prepares instructions and input.

- It authenticates with an API key.

- It sends a request to the API.

- The service processes the request using the selected model.

- The API returns a response.

- Your Python application extracts and displays the result.

### API architecture

User

Asks a question

Python Application

Prepares the request

Authentication + API Request

Uses secure API credentials

OpenAI API

Receives and processes the request

Language Model

Generates the response

API Response

Returns model output and usage information

Python Application

Displays the answer to the user

## Understanding API keys

An API key is a secret credential used to authenticate your application.

Think of it as a password that allows your application to access an API under the permissions and limits associated with that key.

A key is commonly supplied through an HTTP authorization header:

Authorization: Bearer YOUR_API_KEY

Never publish your API key in:

- GitHub repositories.

- Public websites.

- Frontend JavaScript.

- Public notebooks.

- Screenshots.

- Shared source code.

OpenAI recommends keeping API credentials in environment variables or a secure key-management service.

OpenAI API Reference+1

### Where do you get an API key?

OpenAI API Platform

- Visit .

- Sign in.

- Open the API keys section.

- Create a new secret key.

- Copy it securely.

- Store it in your development environment.

Do not share your key with anyone. If it is exposed, revoke it and create a replacement.

Important: ChatGPT subscription versus API billing

A ChatGPT subscription and API usage are separate billing systems. Having a ChatGPT Go, Plus, or Pro subscription does not automatically mean you have paid API usage available. API usage generally requires separate API billing or applicable API credits.

OpenAI Help Center+1

Check the API billing page before running paid requests.

## What is the OpenAI Python SDK?

SDK stands for Software Development Kit.

An SDK provides ready-made functions and classes that make it easier to interact with an API.

Without an SDK, you would need to manage HTTP requests, headers, authentication, JSON serialization, and responses manually.

With the official OpenAI Python SDK, you can write:

- from openai import OpenAI

- client = OpenAI()

- response = client.responses.create(

- model="YOUR_SUPPORTED_MODEL",

- input="Explain artificial intelligence."

- )

- print(response.output_text)

The SDK handles much of the communication.

The current official Python library uses the Responses API as its primary interface for model interactions. Its current documentation specifies Python 3.10 or later.

OpenAI API Reference+1

## Understanding the Responses API

The Responses API is an interface for interacting with OpenAI models.

It supports different types of inputs and capabilities, including:

- Text generation.

- Instructions.

- Tool calling.

- Image inputs.

- Stateful interactions.

- Other supported multimodal capabilities.

A basic request looks like this:

- response = client.responses.create(

- model="YOUR_SUPPORTED_MODEL",

- instructions="You are a helpful Python tutor.",

- input="Explain Python functions."

- )

Let's understand the parameters.

| Parameter | Purpose |
| --- | --- |
| model | Selects the model |
| instructions | Provides high-level instructions |
| input | Supplies the user message or other supported input |
| max_output_tokens | Sets an output token limit where supported |
| tools | Provides available tools |
| previous_response_id | References a previous response for supported conversation continuity |

The API reference documents the full set of supported parameters.

OpenAI API Reference+1

## Understanding the API request and response

Consider this request:

- response = client.responses.create(

- model="YOUR_SUPPORTED_MODEL",

- input="What is machine learning?"

- )

The API returns a response object.

You can extract the generated text using:

print(response.output_text)

You can also inspect other response information:

- print(response.id)

- print(response.status)

- print(response.usage)

The response ID identifies the response. Usage information can contain input and output token counts.

This is useful when developing applications that monitor API usage and costs.

# Practical implementation: Build your first OpenAI-powered Python application

Requires API access

We will create a command-line AI assistant that sends questions to an actual OpenAI model and displays its responses.

Unlike previous exercises, this project makes real API requests and may incur API charges.

## Project setup

### Step 1: Check your Python version

The current official OpenAI Python SDK requires Python 3.10 or later.

Check your version:

python --version

### Step 2: Create a project

- mkdir openai_api_project

- cd openai_api_project

- python -m venv venv

Activate the virtual environment.

Windows:

venv\Scripts\activate

Ubuntu/Linux:

source venv/bin/activate

### Step 3: Install dependencies

pip install openai python-dotenv

### Step 4: Create the project structure

```text
openai_api_project/
│
├── main.py
├── .env
├── .gitignore
└── requirements.txt

```
### Step 5: Configure the API key

Inside `.env`:

- OPENAI_API_KEY=your_actual_api_key

- OPENAI_MODEL=your_supported_model

Replace the values with your actual API key and a model available to your API project.

Do not upload this file to GitHub.

### Step 6: Create .gitignore

- .env

- venv/

- __pycache__/

- *.pyc

This prevents sensitive credentials and unnecessary files from being committed to Git.

### Step 7: Create requirements.txt

- openai

- python-dotenv

You can install the dependencies later using:

pip install -r requirements.txt

## Build the first AI assistant

Create `main.py`.

```python

import os

from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables
load_dotenv()

# Read configuration
api_key = os.getenv("OPENAI_API_KEY")
model = os.getenv("OPENAI_MODEL")

if not api_key:
    raise ValueError("OPENAI_API_KEY is missing")

if not model:
    raise ValueError("OPENAI_MODEL is missing")

# Initialize client
client = OpenAI(
    api_key=api_key,
    timeout=30,
    max_retries=2
)

# Assistant instructions
instructions = """
You are a beginner-friendly AI programming tutor.

Rules:
- Use simple English.
- Explain technical concepts step by step.
- Provide practical examples.
- Use Python when code examples are needed.
- Avoid unnecessary technical jargon.
"""

# Send request
try:

    user_message = input("You: ")

    response = client.responses.create(
        model=model,
        instructions=instructions,
        input=user_message,
        max_output_tokens=500
    )

    print("\nAI Assistant:")
    print(response.output_text)

    # Display usage
    if response.usage:
        print("\nToken Usage:")
        print("Input:", response.usage.input_tokens)
        print("Output:", response.usage.output_tokens)
        print("Total:", response.usage.total_tokens)

except Exception as error:
    print("An error occurred:", error)

```
### Step 8: Run the application

python main.py

Example interaction:

- You: Explain machine learning.

- AI Assistant:

- Machine learning is a branch of artificial

- intelligence that allows computers to learn

- patterns from data.

- For example:

- An email application can learn to identify

- spam messages using previous examples.

- Token Usage:

- Input: ...

- Output: ...

- Total: ...

The actual response and token counts will vary.

## Step-by-step code explanation

Loading environment variables

load_dotenv()

This loads variables from the `.env` file.

Creating the client

- client = OpenAI(

- api_key=api_key

- )

This initialises the OpenAI Python client.

Sending the request

- response = client.responses.create(

- model=model,

- instructions=instructions,

- input=user_message

- )

This sends your instructions and user message to the selected model.

Extracting the response

print(response.output_text)

This displays the generated text.

Reading usage information

print(response.usage.total_tokens)

This displays the combined input and output token count when usage information is available.

## Improving the application: Add conversation continuity

The previous application processes one question at a time.

But a chatbot should ideally support follow-up questions.

For example:

- You: Explain Python functions.

- AI: A function is a reusable block of code...

- You: Give me an example.

- AI: Here is an example of a Python function...

The second request should have access to the previous interaction.

The Responses API supports conversation continuity through `previous_response_id`.

Replace your `main.py` with the following version:

```python

import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
model = os.getenv("OPENAI_MODEL")

if not api_key or not model:
    raise ValueError("Check your API configuration")

client = OpenAI(api_key=api_key)

instructions = """
You are a beginner-friendly Python tutor.

Use simple English.
Explain concepts step by step.
Provide practical examples.
"""

previous_response_id = None

print("AI Tutor Started")
print("Type 'exit' to stop.\n")

while True:

    user_message = input("You: ").strip()

    if user_message.lower() == "exit":
        print("Assistant: Goodbye!")
        break

    if not user_message:
        continue

    try:

        request = {
            "model": model,
            "instructions": instructions,
            "input": user_message,
            "max_output_tokens": 500
        }

        if previous_response_id:
            request["previous_response_id"] = (
                previous_response_id
            )

        response = client.responses.create(**request)

        print("\nAI:", response.output_text)

        previous_response_id = response.id

        if response.usage:
            print(
                "Tokens used:",
                response.usage.total_tokens
            )

        print()

    except Exception as error:
        print("Request failed:", error)

```
### What changed?

We introduced:

previous_response_id = None

This variable stores the ID of the previous response.

After each successful request:

previous_response_id = response.id

The next request can reference that response:

request["previous_response_id"] = previous_response_id

This allows the API to continue from a previous response.

Important: Continue sending your instructions when required, as the `instructions` parameter from a previous response is not automatically carried forward by `previous_response_id`. Also, conversation continuity does not eliminate context-window limits or API usage charges.

## Understanding common API errors

API requests do not always succeed.

Your application must handle failures appropriately.

| Error | Possible cause | Recommended action |
| --- | --- | --- |
| AuthenticationError | Invalid or revoked API key | Check credentials |
| RateLimitError | Request or token rate limit reached | Slow down and retry appropriately |
| APITimeoutError | Request took too long | Retry within limits |
| APIConnectionError | Network connection failure | Check internet and network settings |
| BadRequestError | Invalid request parameters | Check the request |
| PermissionDeniedError | Insufficient permissions | Check project and access settings |
| InternalServerError | Service-side problem | Retry after a suitable delay |

The official error documentation describes these error types and their recommended handling.

OpenAI API

### Better error handling

Instead of catching every exception with one generic message, handle common API errors separately.

- from openai import (

- AuthenticationError,

- RateLimitError,

- APITimeoutError,

- APIConnectionError,

- BadRequestError,

- APIStatusError

- )

- try:

- response = client.responses.create(

- model=model,

- input="Explain Python."

- )

- print(response.output_text)

- except AuthenticationError:

- print("Check your API key.")

- except RateLimitError:

- print("Rate limit reached. Try again later.")

- except APITimeoutError:

- print("The request timed out.")

- except APIConnectionError:

- print("Check your internet connection.")

- except BadRequestError as error:

- print("Invalid request:", error)

- except APIStatusError as error:

- print("API status error:", error.status_code)

For production applications, also log request IDs, use bounded retries with backoff, and avoid repeatedly retrying permanent errors.

## Understanding token usage and API costs

When you send a request to an LLM, the API can return usage information.

For the Responses API, common usage fields include:

- response.usage.input_tokens

- response.usage.output_tokens

- response.usage.total_tokens

These help you understand how many tokens your application is consuming.

OpenAI Help Center

### Why monitor usage?

Suppose your application has 1,000 users.

Each user makes 20 requests daily.

That produces:

\[ 1000 \times 20 = 20,000 \]

requests per day.

Even small amounts of token usage can accumulate at this scale.

Monitor:

- Requests per user.

- Input tokens.

- Output tokens.

- Average response time.

- Failed requests.

- API costs.

You can review usage in the API Platform's Analytics section.

.

For current model prices, check the .

## Common mistakes

- Putting an API key directly into source code.

- Uploading .env to GitHub.

- Using an unavailable model identifier.

- Forgetting to install the SDK.

- Confusing ChatGPT subscriptions with API billing.

- Sending requests without checking inputs.

- Ignoring token usage.

- Failing to handle network errors.

- Exposing API keys in frontend applications.

- Assuming previous response IDs eliminate all context limits.

## Best practices

- Use environment variables for credentials.

- Keep API requests on the backend.

- Use a supported model identifier.

- Set appropriate timeouts.

- Handle errors explicitly.

- Monitor token usage and spending.

- Set appropriate project spending controls.

- Use conversation continuity carefully.

- Keep instructions separate from user input.

- Test your application before deploying it.

## Chapter summary

In this chapter, you learned:

- An API allows software applications to communicate.

- REST APIs commonly use HTTP methods such as GET and POST.

- API keys authenticate requests.

- The OpenAI Python SDK simplifies API communication.

- The Responses API provides an interface for model interactions.

- Python applications can send requests and receive responses.

- response.output_text extracts generated text.

- response.usage provides token usage information.

- previous_response_id supports conversation continuity.

- Error handling and secure credential management are essential.

- API usage and ChatGPT subscription billing are separate.

## Practice questions

Chapter 16 knowledge check

0/7 answered

1. What does API stand for?

Application Programming Interface

Artificial Processing Intelligence

Automated Python Integration

Application Processing Internet

2. Which HTTP method is commonly used to submit a model request?

GET

POST

DELETE

TRACE

3. What is an API key used for?

Training an LLM

Authenticating an application

Creating Python classes

Counting tokens

4. Which Python package provides the official OpenAI SDK?

pandas

openai

numpy

matplotlib

5. Which API is the primary interface for current OpenAI model interactions?

Responses API

Weather API

SQL API

File System API

6. What does previous_response_id help with?

Changing the API key

Continuing from a previous response

Installing the SDK

Calculating API prices

7. Are ChatGPT subscription charges and API charges the same?

Yes

No, they are separate billing systems

Only for Python developers

Only for free users

Submit answers

## Coding exercise

Improve your AI assistant by adding:

- A conversation history display.

- A configurable output token limit.

- A system instruction that can be changed.

- Token usage tracking across requests.

- Separate handling for authentication and rate-limit errors.

- A command to clear the conversation.

- A command to exit the application.

Bonus: Store the conversation and response IDs in a JSON file so the application can resume a conversation later, subject to the API's conversation-continuity requirements.

## Further reading

Next chapter

