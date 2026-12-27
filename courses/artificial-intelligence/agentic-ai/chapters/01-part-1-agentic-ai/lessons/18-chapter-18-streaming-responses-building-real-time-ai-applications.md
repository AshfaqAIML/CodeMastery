---
lesson_id: AGENTIC-AI-CH01-L18
title: "Chapter 18 — Streaming Responses – Building Real-Time AI Applications"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 15
order: 18
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-18-streaming-responses-building-real-time-ai-applications"
---

**Summary.** Chapter 18 — Streaming Responses – Building Real-Time AI Applications
**Prerequisites.** None recorded.

---

# Chapter 18 — Streaming Responses – Building Real-Time AI Applications

Beginner to Intermediate

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisites: Chapters 1–17

## Introduction

In Chapter 16, you learned how to connect Python applications to OpenAI models.

In Chapter 17, you built an AI agent that could call Python functions and use their results.

However, there is one problem with the applications we have built so far.

The user may have to wait until the entire AI response is generated before seeing anything.

Imagine asking an AI assistant:

"Explain how neural networks work."

Without streaming, the application waits for the complete answer and then displays it.

With streaming, the application starts displaying the answer while the model is still generating the remaining text.

For example:

- Without streaming:

- [Waiting........................]

- [Waiting........................]

- [Waiting........................]

- [Complete answer appears]

- With streaming:

- Neural

- Neural networks

- Neural networks are

- Neural networks are computing

- Neural networks are computing systems...

This makes applications feel faster and more responsive.

Streaming is particularly useful for:

- AI chat applications.

- Coding assistants.

- Research assistants.

- Long-form content generation.

- AI-powered educational platforms.

- Real-time customer support.

In this chapter, you will learn how to implement streaming using the OpenAI Responses API and Python.

## Learning objectives

By the end of this chapter, you should be able to:

- Understand streaming responses.

- Differentiate streaming and non-streaming requests.

- Understand Server-Sent Events (SSE).

- Understand streaming events and text deltas.

- Implement streaming using the OpenAI Python SDK.

- Display generated text progressively.

- Handle streaming errors.

- Build a real-time command-line AI assistant.

- Understand how streaming fits into agentic applications.

## What is a streaming response?

Streaming is a technique in which a server sends information to a client progressively instead of waiting until the entire response is ready.

Consider a video streaming service.

You do not need to download the complete video before watching it. The video starts playing while the remaining data continues arriving.

Streaming AI responses work in a similar way.

The model generates an answer, and your application receives parts of that answer as they become available.

### Non-streaming versus streaming

Non-streaming response

Python application

Waits

Request sent...

Model generating...

Model generating...

Complete response received

The answer is displayed after generation finishes.

Streaming response

Python application

Progressive output

Neural

Neural networks

Neural networks are

Neural networks are computing systems...

More content continues arriving...

The answer becomes visible before generation finishes.

| Feature | Non-streaming | Streaming |
| --- | --- | --- |
| Response delivery | All at once | Progressive |
| Initial display | After completion | During generation |
| User experience | Can feel slower | More responsive |
| Implementation | Simpler | Requires event handling |
| Best use | Short responses, background processing | Chat interfaces, long answers |

Important: Streaming does not necessarily make the model generate the answer faster. It allows the user to see the beginning sooner.

## Understanding Server-Sent Events (SSE)

SSE stands for Server-Sent Events.

It is a communication mechanism that allows a server to send a continuous stream of events to a client over an HTTP connection.

In OpenAI's Responses API, streaming uses SSE.

The communication looks like this:

- Python Application

- |

- | Sends request with stream=True

- v

- OpenAI Responses API

- |

- | Opens streaming connection

- v

- Language Model

- |

- | Generates output

- |

- +---- Event 1: response.created

- |

- +---- Event 2: response.output_text.delta

- |

- +---- Event 3: response.output_text.delta

- |

- +---- Event 4: response.output_text.delta

- |

- +---- Event 5: response.completed

- |

- v

- Python Application

- |

- v

- Displays completed answer

The connection remains open while events are being delivered.

Your application reads the events and decides how to process them.

### Important characteristics of SSE

- It works over HTTP.

- The server sends events to the client.

- Events arrive progressively.

- Each event has a type and associated data.

- The connection remains open until the stream finishes or is interrupted.

SSE is commonly used for live notifications, progress updates, and streaming text.

## Understanding OpenAI streaming events

When you use the Responses API with streaming enabled, the API sends different types of events.

You do not need to process every event. You can listen for the events relevant to your application.

Here are some important event types:

| Event | Meaning |
| --- | --- |
| response.created | A response has been created |
| response.in_progress | The response is being generated |
| response.output_text.delta | A new piece of generated text is available |
| response.output_text.done | A text output is complete |
| response.completed | The complete response has finished |
| response.failed | The response failed |
| error | An error event occurred |

The exact events depend on the response content and the operation being performed.

OpenAI API+1

### What is a delta?

A delta is a newly received piece of content.

For example, suppose the model generates:

Artificial intelligence is transforming education.

The application might receive pieces such as:

- Artificial

- intelligence

- is

- transforming

- education.

These are illustrative chunks, not guaranteed word or token boundaries.

A delta may contain part of a word, a complete word, or several words.

The important thing is that your application can process each piece as it arrives.

## Setting up the streaming project

We will create a real-time command-line AI assistant.

### Step 1: Create the project

- mkdir streaming_ai_assistant

- cd streaming_ai_assistant

- python -m venv venv

Activate your environment.

Windows:

venv\Scripts\activate

Ubuntu/Linux:

source venv/bin/activate

### Step 2: Install dependencies

pip install openai python-dotenv

### Step 3: Create the project structure

```text
streaming_ai_assistant/
│
├── main.py
├── .env
├── .gitignore
└── requirements.txt

```
### Step 4: Configure environment variables

Inside `.env`:

- OPENAI_API_KEY=your_actual_api_key

- OPENAI_MODEL=your_supported_model

Use a model currently available to your API project.

Inside `.gitignore`:

- .env

- venv/

- __pycache__/

- *.pyc

Inside `requirements.txt`:

- openai

- python-dotenv

## Building your first streaming application

The current OpenAI Python SDK supports streaming through the Responses API by setting `stream=True`. You can then iterate over the events as they arrive.

OpenAI API Reference+1

### Step 1: Create a basic streaming request

Create `main.py`.

```python

import os

from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables
load_dotenv()

# Create API client
client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

model = os.getenv("OPENAI_MODEL")

if not model:
    raise ValueError("OPENAI_MODEL is missing")


# Send streaming request
stream = client.responses.create(
    model=model,
    input="Explain artificial intelligence in simple English.",
    stream=True
)


# Process incoming events
for event in stream:

    print(event)
```

Run:

python main.py

You will see different event objects arriving as the model generates its response.

However, printing the complete event objects is not ideal for a chatbot interface.

We want to extract only the generated text.

### Step 2: Display only the generated text

Replace the event-processing section with:

- for event in stream:

- if event.type == "response.output_text.delta":

- print(

- event.delta,

- end="",

- flush=True

- )

- print()

Let's understand these three important parameters.

event.type

Identifies the kind of event received.

event.delta

Contains the newly generated text.

flush=True

Requests that Python flush its output buffer immediately, helping each piece appear without unnecessary buffering.

The result is a progressively displayed response.

### Step 3: Create a reusable streaming function

Instead of writing streaming logic repeatedly, create a reusable function.

- def stream_ai_response(user_message):

- stream = client.responses.create(

- model=model,

- instructions=(

- "You are a helpful AI tutor. "

- "Explain concepts using simple English "

- "and practical examples."

- ),

- input=user_message,

- max_output_tokens=800,

- stream=True

- )

- print("\nAI: ", end="", flush=True)

- for event in stream:

- if event.type == "response.output_text.delta":

- print(

- event.delta,

- end="",

- flush=True

- )

- elif event.type == "response.completed":

- print("\n\nResponse completed.")

- print()

Now you can call:

- stream_ai_response(

- "Explain machine learning."

- )

This function can be reused in different applications.

## Build a complete real-time AI assistant

Now we will combine everything into one working application.

The assistant will:

- Accept user questions.

- Stream responses progressively.

- Support multiple questions.

- Allow users to exit.

- Handle common API errors.

```python

import os

from dotenv import load_dotenv

from openai import (
    OpenAI,
    AuthenticationError,
    RateLimitError,
    APITimeoutError,
    APIConnectionError,
    APIStatusError
)


# Load configuration
load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
model = os.getenv("OPENAI_MODEL")

if not api_key or not model:
    raise ValueError("Check your API configuration")


# Initialize client
client = OpenAI(
    api_key=api_key,
    timeout=60,
    max_retries=2
)


# Instructions
instructions = """
You are a beginner-friendly AI programming tutor.

Explain concepts using simple English.
Provide practical Python examples.
Use step-by-step explanations.
Avoid unnecessary technical jargon.
"""


def stream_ai_response(user_message):

    print("\nAI: ", end="", flush=True)

    try:

        stream = client.responses.create(
            model=model,
            instructions=instructions,
            input=user_message,
            max_output_tokens=1000,
            stream=True
        )

        for event in stream:

            if event.type == "response.output_text.delta":

                print(
                    event.delta,
                    end="",
                    flush=True
                )

            elif event.type == "response.completed":

                print("\n\n[Response completed]")

            elif event.type == "error":

                print("\n[Streaming error]")

                return

    except AuthenticationError:
        print("\nInvalid API key.")

    except RateLimitError:
        print("\nAPI rate limit reached.")

    except APITimeoutError:
        print("\nRequest timed out.")

    except APIConnectionError:
        print("\nNetwork connection problem.")

    except APIStatusError as error:
        print(
            "\nAPI error:",
            error.status_code
        )

    except Exception as error:
        print("\nUnexpected error:", error)

    print()


# Main application
def main():

    print("=" * 45)
    print("REAL-TIME AI TUTOR")
    print("=" * 45)

    print("Ask your questions.")
    print("Type 'exit' to stop.\n")

    while True:

        user_message = input("You: ").strip()

        if user_message.lower() == "exit":

            print("Assistant: Goodbye!")
            break

        if not user_message:
            continue

        stream_ai_response(user_message)


if __name__ == "__main__":
    main()

```
### Run the application

python main.py

Example interaction:

- =============================================

- REAL-TIME AI TUTOR

- =============================================

- Ask your questions.

- Type 'exit' to stop.

- You: Explain neural networks.

- AI: Neural networks are computing systems

- inspired by the way biological brains process

- information.

- They consist of interconnected units called

- neurons...

- [Response completed]

- You: exit

- Assistant: Goodbye!

The answer appears progressively instead of arriving all at once.

## Understanding the code architecture

Our application has four main components.

User Interface

Receives questions and displays text.

Streaming Function

Sends the request with streaming enabled.

Event Processor

Processes incoming event types and extracts text deltas.

Progressive Output

Displays each received text piece.

This architecture can be reused in a website, desktop application, or backend service.

## Understanding important streaming parameters

Let's examine the parameters used in our implementation.

| Parameter | Explanation |
| --- | --- |
| stream=True | Enables streaming |
| max_output_tokens | Limits generated output tokens |
| timeout=60 | Sets the request timeout |
| max_retries=2 | Configures automatic retries for eligible failed requests |
| event.type | Identifies the event |
| event.delta | Contains newly generated text |
| flush=True | Flushes Python's output buffer |

### Why use max_output_tokens?

Suppose you are building an educational chatbot.

You may want to limit the length of answers to control response size and API usage.

- response = client.responses.create(

- model=model,

- input="Explain database normalization.",

- max_output_tokens=500,

- stream=True

- )

The model cannot exceed the configured output-token budget, although the actual response may be shorter or may end incomplete if it reaches a limit.

### How do you know when streaming is complete?

You can listen for:

- if event.type == "response.completed":

- print("Generation finished.")

The completed event also carries the final response object, which can include usage information.

For example:

- elif event.type == "response.completed":

- usage = event.response.usage

- if usage:

- print("Input:", usage.input_tokens)

- print("Output:", usage.output_tokens)

- print("Total:", usage.total_tokens)

This is useful for monitoring token usage in real-time applications.

OpenAI API Reference+1

## Synchronous versus asynchronous streaming

Python supports two common approaches to streaming.

### Synchronous streaming

This is what we have used so far.

- stream = client.responses.create(

- model=model,

- input="Explain Python.",

- stream=True

- )

- for event in stream:

- if event.type == "response.output_text.delta":

- print(event.delta, end="", flush=True)

It uses a normal `for` loop.

### Asynchronous streaming

Asynchronous programming is useful when your application needs to handle multiple operations without blocking the main event loop.

For example, a FastAPI application may need to serve multiple users simultaneously.

The OpenAI SDK provides `AsyncOpenAI` for asynchronous operations.

OpenAI API Reference

```python
import asyncio

from openai import AsyncOpenAI

client = AsyncOpenAI()


async def main():

    stream = await client.responses.create(
        model="YOUR_SUPPORTED_MODEL",
        input="Explain artificial intelligence.",
        stream=True
    )

    async for event in stream:

        if event.type == "response.output_text.delta":

            print(
                event.delta,
                end="",
                flush=True
            )

    print()


asyncio.run(main())
```

The important difference:

| Synchronous | Asynchronous |
| --- | --- |
| OpenAI | AsyncOpenAI |
| for | async for |
| Blocking execution | Non-blocking I/O when properly integrated |
| Easier for beginners | Useful for concurrent applications |

Do not assume asynchronous code automatically makes every operation faster. Its main benefit is managing concurrent I/O efficiently.

## Streaming in web applications

So far, we have displayed responses in a terminal.

But imagine adding this functionality to CodeMastery.

A student asks:

"Explain the difference between supervised and unsupervised learning."

The frontend should display the answer progressively.

A typical web architecture looks like this:

- Student

- |

- v

- React Frontend

- |

- v

- FastAPI

- |

- v

- OpenAI Responses API

- |

- v

- Streaming Events

- |

- v

- FastAPI

- |

- v

- React Frontend

- |

- v

- Progressive Display

FastAPI can expose a streaming endpoint, while the React frontend receives the streamed content.

There are several ways to implement this:

- Server-Sent Events.

- Streaming HTTP responses.

- WebSockets.

For one-way server-to-client text streaming, SSE is often a straightforward choice. WebSockets are more appropriate when both sides need continuous, bidirectional communication.

Important security rule: Keep your OpenAI API key on the backend. Never expose it in React frontend code.

## Streaming limitations and best practices

Streaming improves user experience, but it introduces additional considerations.

| Problem | Recommended solution |
| --- | --- |
| Connection interruption | Handle incomplete responses |
| API errors | Catch exceptions |
| Empty output | Handle responses without text |
| Long-running requests | Configure suitable timeouts |
| Sensitive generated content | Consider moderation before displaying it |
| Multiple users | Use appropriate asynchronous architecture |
| Excessive output | Set output limits |
| Unfinished generation | Check completion status |

One important consideration is moderation.

When you display content progressively, users may see parts of an answer before the entire response is available for evaluation. This can complicate moderation in applications that require content screening.

OpenAI API

## Chapter summary

In this chapter, you learned:

- Streaming means receiving generated content progressively.

- Non-streaming requests return the completed response.

- SSE allows servers to send events to clients.

- The Responses API supports streaming through stream=True.

- response.output_text.delta contains newly generated text.

- response.completed indicates successful completion.

- Python's flush=True helps display output immediately.

- AsyncOpenAI supports asynchronous streaming.

- Streaming can be integrated with FastAPI and React.

- Production applications need error handling, moderation, and connection management.

## Practice questions

Chapter 18 knowledge check

0/7 answered

1. What is streaming in AI applications?

Downloading a model

Receiving generated content progressively

Training an LLM

Storing API keys

2. What does SSE stand for?

Server-Sent Events

Software Streaming Engine

Secure System Execution

Server-Side Encryption

3. Which parameter enables streaming in the Responses API?

stream=True

stream=False

enable_streaming=False

live=True

4. Which event contains newly generated text?

response.created

response.completed

response.output_text.delta

response.failed

5. What does flush=True do in Python print()?

Deletes output

Flushes the output buffer

Closes the API connection

Stops generation

6. Which client supports asynchronous API requests?

AsyncOpenAI

Pandas

OpenAIFile

StreamClient

7. Does streaming necessarily make the model generate faster?

Yes, always

No, it mainly allows earlier display of output

Submit answers

## Practical coding assignment

Hands-on exercise

Build a streaming AI programming tutor with the following features:

Required features

- Accept questions from users.

- Stream answers progressively.

- Display a message when generation completes.

- Handle API authentication errors.

- Handle network failures.

- Allow users to stop the application.

- Track token usage when the completed response provides it.

Advanced challenges

- Build a FastAPI backend with a streaming endpoint.

- Connect it to a React frontend.

- Display a typing-style response.

- Add a Stop Generation button.

- Maintain conversation history.

## Further reading

Next chapter

