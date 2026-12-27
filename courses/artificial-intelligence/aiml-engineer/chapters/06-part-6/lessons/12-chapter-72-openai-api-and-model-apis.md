---
lesson_id: AIML-ENGINEER-CH06-L12
title: "OpenAI API and Model APIs"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 24
order: 12
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-72-openai-api-and-model-apis"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# OpenAI API and Model APIs

### Learning Objectives

By the end of this chapter you will be able to:

- Authenticate and make calls to the OpenAI API confidently and securely

- Use the Chat Completions API for real-world tasks, including streaming and structured outputs

- Implement function calling / tool use to connect LLMs to external systems

- Work with the Vision API, Embeddings API, and Batch API

- Compare and use Anthropic Claude, Google Gemini, and open-source model APIs (Ollama, Together AI, Groq)

- Apply cost optimization strategies used by production AI engineering teams

- Answer model-API interview questions with the depth expected of a GenAI/LLM engineer role

### Introduction

Every GenAI application you will ever build — chatbots, RAG pipelines, agents, copilots — ultimately comes down to one repeated action: sending a request to a language model API and doing something useful with the response. Mastering this layer is non-negotiable for a 2026 AI/ML or GenAI engineering role.

This chapter treats the OpenAI API as the reference implementation (it is still the most widely used and most copied API design in the industry), then shows how the same mental model transfers to Anthropic, Google, and open-source serving stacks. The goal is not memorizing endpoint names — it's understanding the request/response contract well enough that you could implement a client for any new model provider that launches next month.

### 74.1 OpenAI API Setup and Authentication

### Getting API Access

# Install the official SDK
pip install openai --upgrade

Every request to the OpenAI API must be authenticated with an API key, obtained from the OpenAI developer dashboard. Treat this key like a password — it is billed directly to your account.

### Setting Up Credentials Securely

# NEVER hardcode API keys in source code
# WRONG — this will end up in Git history and cost you money
client = OpenAI(api_key="sk-proj-abc123...")  # DO NOT DO THIS

# CORRECT — use environment variables
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))
 # .env file (add this to .gitignore immediately)
OPENAI_API_KEY=sk-proj-your-real-key-here
 # Loading from .env with python-dotenv
from dotenv import load_dotenv
import os

load_dotenv()  # reads .env file into environment variables
from openai import OpenAI
client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])

### Verifying the Connection

```py
try:
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": "Say 'connection successful' and nothing else."}]
    )
    print(response.choices[0].message.content)
except Exception as e:
    print(f"Connection failed: {e}")
```

Professional habit: always wrap API calls in error handling from day one — network issues, rate limits, and invalid keys are routine in production, not edge cases.

### 74.2 Chat Completions API

The Chat Completions API is the core interface for conversational and instruction-based interactions.

### Anatomy of a Request

```py
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a senior Python code reviewer."},
        {"role": "user", "content": "Review this function: def add(a,b): return a+b"}
    ],
    temperature=0.3,
    max_tokens=500,
    top_p=1.0,
)

print(response.choices[0].message.content)
```

### The Message Roles

### Multi-Turn Conversations

```py
conversation = [
    {"role": "system", "content": "You are a helpful ML tutor."},
]

def chat(user_input, history):
    history.append({"role": "user", "content": user_input})
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=history
    )
    reply = response.choices[0].message.content
    history.append({"role": "assistant", "content": reply})
    return reply, history

reply, conversation = chat("What is overfitting?", conversation)
print(reply)

reply, conversation = chat("Give me one way to prevent it.", conversation)
print(reply)
# The model remembers context because we resend the full history each time —
# LLM APIs are stateless; YOU maintain the conversation state
```

### Key Parameters

```py
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Write a tagline for an AI startup."}],
    temperature=0.9,      # 0 = deterministic, 2 = highly random
    top_p=0.9,            # nucleus sampling — alternative to temperature
    max_tokens=50,        # hard cap on output length
    frequency_penalty=0.5,# discourages repeating the same tokens
    presence_penalty=0.3, # discourages repeating the same topics
    n=3,                  # generate 3 completions at once
    stop=["\n\n"]         # stop generating at this sequence
)

for choice in response.choices:
    print(choice.message.content)
```

Important: stateless APIs mean cost and latency scale with conversation length, since the entire history is resent every turn. This is why context management (Chapter 76) matters in production.

### 74.3 Structured Outputs

Getting reliable JSON from LLMs used to require prompt engineering hacks. OpenAI's Structured Outputs feature guarantees schema-conformant JSON.

```py
from pydantic import BaseModel

class ResumeInfo(BaseModel):
    name: str
    years_experience: int
    skills: list[str]
    is_fresher: bool

response = client.beta.chat.completions.parse(
    model="gpt-4o-2024-08-06",
    messages=[
        {"role": "system", "content": "Extract structured resume data."},
        {"role": "user", "content": "John Doe, 0 years experience, skills: Python, SQL, PyTorch."}
    ],
    response_format=ResumeInfo,
)

parsed = response.choices[0].message.parsed
print(parsed.name, parsed.years_experience, parsed.skills, parsed.is_fresher)
```

Why this matters for AI engineering: structured outputs eliminate an entire class of production bugs — malformed JSON, missing fields, hallucinated schema — that plagued early LLM applications.

### Legacy JSON Mode (still widely used)

```py
response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "Respond only with valid JSON."},
        {"role": "user", "content": "Extract: name=Alice, role=Data Scientist"}
    ],
    response_format={"type": "json_object"}
)
import json
data = json.loads(response.choices[0].message.content)
print(data)
```

### 74.4 Function Calling / Tool Use

Function calling lets the model decide when to call a tool and with what arguments, without you hardcoding logic to detect intent.

### Defining Tools

```py
tools = [
    {
        "type": "function",
        "function": {
            "name": "get_stock_price",
            "description": "Get the current stock price for a given ticker symbol.",
            "parameters": {
                "type": "object",
                "properties": {
                    "ticker": {"type": "string", "description": "Stock ticker, e.g. AAPL"}
                },
                "required": ["ticker"]
            }
        }
    }
]

def get_stock_price(ticker):
    # In reality this would call a financial data API
    fake_prices = {"AAPL": 227.15, "GOOGL": 178.32, "MSFT": 415.60}
    return fake_prices.get(ticker.upper(), "Unknown ticker")
```

### The Full Function-Calling Loop

```py
import json

messages = [{"role": "user", "content": "What's the price of AAPL stock right now?"}]

response = client.chat.completions.create(
    model="gpt-4o",
    messages=messages,
    tools=tools,
    tool_choice="auto"   # let the model decide if a tool is needed
)

message = response.choices[0].message

if message.tool_calls:
    messages.append(message)  # add the assistant's tool-call request to history

    for tool_call in message.tool_calls:
        args = json.loads(tool_call.function.arguments)
        
        if tool_call.function.name == "get_stock_price":
            result = get_stock_price(**args)
        
        # Feed the tool result back to the model
        messages.append({
            "role": "tool",
            "tool_call_id": tool_call.id,
            "content": str(result)
        })

    # Second call — model uses the tool result to form a natural language answer
    final_response = client.chat.completions.create(
        model="gpt-4o",
        messages=messages
    )
    print(final_response.choices[0].message.content)
else:
    print(message.content)
```

This pattern — call, check for tool_calls, execute, feed back, call again — is the foundation of every agent framework (LangChain, LangGraph, CrewAI) you'll learn later in this Part. Understanding it manually here means you'll never treat those frameworks as magic.

### Parallel Tool Calls

```py
# Modern models can request multiple tool calls in a single turn
tools_config = {"tools": tools, "tool_choice": "auto", "parallel_tool_calls": True}
# The model might request get_stock_price("AAPL") AND get_stock_price("MSFT")
# in the same response — loop over message.tool_calls to handle each
```

### 74.5 Streaming Responses

Streaming sends tokens as they're generated rather than waiting for the full response — essential for responsive chat UIs.

```py
stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Explain gradient descent in 3 sentences."}],
    stream=True
)

full_response = ""
for chunk in stream:
    delta = chunk.choices[0].delta.content
    if delta:
        print(delta, end="", flush=True)
        full_response += delta

print(f"\n\n[Total length: {len(full_response)} characters]")
```

### Streaming with Function Calls

# Streaming complicates function calling because tool_call arguments
# arrive as fragments that must be reassembled
stream = client.chat.completions.create(
    model="gpt-4o",
    messages=messages,
    tools=tools,
    stream=True
)

collected_args = ""
for chunk in stream:
    delta = chunk.choices[0].delta
    if delta.tool_calls:
        collected_args += delta.tool_calls[0].function.arguments or ""

print(json.loads(collected_args))

### 74.6 Vision API (GPT-4V / Multimodal Models)

```py
import base64

def encode_image(path):
    with open(path, "rb") as f:
        return base64.b64encode(f.read()).decode("utf-8")

image_b64 = encode_image("product_photo.jpg")

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "What defects, if any, do you see in this product?"},
                {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{image_b64}"}}
            ]
        }
    ]
)
print(response.choices[0].message.content)
 # Images can also be passed directly via URL, no encoding needed
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": [
            {"type": "text", "text": "Describe this chart."},
            {"type": "image_url", "image_url": {"url": "https://example.com/chart.png"}}
        ]}
    ]
)
```

Real-world use case: document understanding pipelines (invoices, ID verification, defect detection) now route heavily through vision-capable chat models rather than specialized CV pipelines, when volume is low and flexibility matters more than latency/cost.

### 74.7 Embeddings API

Embeddings convert text into dense numeric vectors capturing semantic meaning — the backbone of RAG and semantic search (covered in depth in Chapter 75).

```py
response = client.embeddings.create(
    model="text-embedding-3-small",
    input="Machine learning engineers build and deploy predictive models."
)

embedding_vector = response.data[0].embedding
print(len(embedding_vector))   # 1536 dimensions for this model
print(embedding_vector[:5])    # first 5 values
 # Batch embedding multiple texts in one call — far more efficient than looping
texts = [
    "Python is great for AI development.",
    "The stock market fell sharply today.",
    "Deep learning models require GPUs for training."
]

response = client.embeddings.create(
    model="text-embedding-3-small",
    input=texts
)

embeddings = [item.embedding for item in response.data]
print(f"Generated {len(embeddings)} embeddings")
 # Measuring semantic similarity between embeddings
import numpy as np

def cosine_similarity(a, b):
    a, b = np.array(a), np.array(b)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

sim = cosine_similarity(embeddings[0], embeddings[2])
print(f"Similarity (AI-related pair): {sim:.4f}")

sim2 = cosine_similarity(embeddings[0], embeddings[1])
print(f"Similarity (unrelated pair): {sim2:.4f}")
# The AI-related pair should score noticeably higher
```

### 74.8 Batch API

For non-time-sensitive, high-volume workloads (e.g., processing 100,000 support tickets overnight), the Batch API offers up to 50% cost savings with a 24-hour turnaround.

```py
# Step 1: Create a .jsonl file with all requests
import json

requests = [
    {"custom_id": f"req-{i}", "method": "POST", "url": "/v1/chat/completions",
     "body": {"model": "gpt-4o-mini",
              "messages": [{"role": "user", "content": f"Summarize ticket {i}"}]}}
    for i in range(1, 4)
]

with open("batch_input.jsonl", "w") as f:
    for req in requests:
        f.write(json.dumps(req) + "\n")

# Step 2: Upload and create the batch job
batch_file = client.files.create(file=open("batch_input.jsonl", "rb"), purpose="batch")

batch_job = client.batches.create(
    input_file_id=batch_file.id,
    endpoint="/v1/chat/completions",
    completion_window="24h"
)

print(f"Batch job status: {batch_job.status}")

# Step 3: Poll for completion, then retrieve results
# status = client.batches.retrieve(batch_job.id)
# once status.status == "completed":
# result_file = client.files.content(status.output_file_id)
```

Use case fit: Batch API is ideal for dataset labeling, offline evaluation runs, and bulk content generation — never for user-facing chat.

### 74.9 Anthropic Claude API

The Claude API uses a very similar contract with some naming differences.

```py
pip_install = "pip install anthropic"
 from anthropic import Anthropic

client = Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

response = client.messages.create(
    model="claude-sonnet-4-6",
    max_tokens=1000,
    system="You are a senior data scientist.",   # system is a top-level param, not a message role
    messages=[
        {"role": "user", "content": "Explain the bias-variance tradeoff simply."}
    ]
)

print(response.content[0].text)
```

### Key Differences from OpenAI

```py
# Claude tool use example
tools = [{
    "name": "get_weather",
    "description": "Get current weather for a city",
    "input_schema": {
        "type": "object",
        "properties": {"city": {"type": "string"}},
        "required": ["city"]
    }
}]

response = client.messages.create(
    model="claude-sonnet-4-6",
    max_tokens=500,
    tools=tools,
    messages=[{"role": "user", "content": "What's the weather in Tokyo?"}]
)

for block in response.content:
    if block.type == "tool_use":
        print(f"Tool: {block.name}, Input: {block.input}")
```

### 74.10 Google Gemini API

```py
pip_install = "pip install google-genai"
 from google import genai

client = genai.Client(api_key=os.environ["GOOGLE_API_KEY"])

response = client.models.generate_content(
    model="gemini-2.0-flash",
    contents="Explain transformers architecture in 2 sentences."
)

print(response.text)
 # Gemini function calling follows a schema-declaration approach
from google.genai import types

weather_function = {
    "name": "get_weather",
    "description": "Get weather for a location",
    "parameters": {
        "type": "object",
        "properties": {"location": {"type": "string"}},
        "required": ["location"]
    }
}

response = client.models.generate_content(
    model="gemini-2.0-flash",
    contents="What's the weather in Delhi?",
    config=types.GenerateContentConfig(tools=[{"function_declarations": [weather_function]}])
)
```

Gemini's key differentiators: very large context windows (1M+ tokens on some tiers) and native multimodal input (video, audio, PDFs) processed directly, which matters for document-heavy or video-analysis GenAI products.

### 74.11 Open Source APIs (Ollama, Together AI, Groq)

### Ollama — Local Model Serving

```py
# Install Ollama, then pull a model
ollama pull llama3.1
ollama serve
 # Ollama exposes an OpenAI-compatible endpoint — reuse the same SDK
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

response = client.chat.completions.create(
    model="llama3.1",
    messages=[{"role": "user", "content": "What is RAG in one sentence?"}]
)
print(response.choices[0].message.content)
```

Why this matters: running locally means zero API cost and full data privacy — critical for prototyping and for enterprises with strict data residency requirements.

### Together AI and Groq — Fast, Cheap Hosted Open-Source Models

```py
# Together AI — hosts Llama, Mixtral, Qwen, etc. at low cost
client = OpenAI(base_url="https://api.together.xyz/v1",
                 api_key=os.environ["TOGETHER_API_KEY"])

response = client.chat.completions.create(
    model="meta-llama/Llama-3.3-70B-Instruct-Turbo",
    messages=[{"role": "user", "content": "List 3 uses of embeddings."}]
)
 # Groq — specialized LPU hardware for extremely fast inference (100+ tokens/sec)
client = OpenAI(base_url="https://api.groq.com/openai/v1",
                 api_key=os.environ["GROQ_API_KEY"])

response = client.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[{"role": "user", "content": "Summarize this in one line: ..."}]
)
```

Key insight for interviews: almost every provider now converges on the OpenAI request/response shape. Knowing the OpenAI SDK deeply means you can swap providers by changing base_url and model in most cases — a huge practical advantage.

### 74.12 Cost Optimization Strategies

LLM API costs can spiral quickly in production. Professional engineers apply these strategies systematically:

### 1. Model Tiering

```py
def route_by_complexity(query, complexity_score):
    """Route simple queries to cheap models, complex ones to premium models"""
    if complexity_score < 0.3:
        return "gpt-4o-mini"      # cheap, fast, good enough for simple tasks
    elif complexity_score < 0.7:
        return "gpt-4o"
    else:
        return "o1"                # reserve expensive reasoning models for hard cases
```

### 2. Prompt Caching

```py
# Many providers cache repeated prefixes (system prompts, long context)
# at a fraction of the cost — structure prompts so static content comes first
messages = [
    {"role": "system", "content": LONG_STATIC_INSTRUCTIONS},  # cached across calls
    {"role": "user", "content": dynamic_user_query}            # varies each time
]
```

### 3. Token Budgeting

```py
import tiktoken

def count_tokens(text, model="gpt-4o"):
    encoding = tiktoken.encoding_for_model(model)
    return len(encoding.encode(text))

prompt = "Explain the transformer architecture in detail."
print(f"Estimated cost tokens: {count_tokens(prompt)}")

# Always set max_tokens explicitly to prevent runaway generation costs
```

### 4. Caching Identical Requests

```py
import hashlib, json

cache = {}

def cached_completion(messages, model="gpt-4o-mini"):
    key = hashlib.sha256(json.dumps(messages).encode()).hexdigest()
    if key in cache:
        return cache[key]
    response = client.chat.completions.create(model=model, messages=messages)
    cache[key] = response.choices[0].message.content
    return cache[key]
```

### 5. Monitoring Usage

```py
response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "Hello"}]
)
print(f"Prompt tokens: {response.usage.prompt_tokens}")
print(f"Completion tokens: {response.usage.completion_tokens}")
print(f"Total tokens: {response.usage.total_tokens}")
# Log this to a monitoring system (Chapter 95 — LLMOps) for cost dashboards
```

### Cost Comparison Table (Illustrative — Verify Current Pricing)

### Common Mistakes

Resending unnecessary conversation history, inflating token costs on every turn instead of summarizing or truncating older messages.

Not setting max_tokens, which can lead to unexpectedly long (and expensive) completions.

Hardcoding API keys into notebooks or scripts that get pushed to GitHub — this is one of the most common real-world security incidents.

Ignoring rate limit errors instead of implementing exponential backoff retries.

```py
# WRONG — no retry logic, will crash under rate limits
response = client.chat.completions.create(...)

# CORRECT — retry with exponential backoff
import time
from openai import RateLimitError

def call_with_retry(max_retries=5, **kwargs):
    for attempt in range(max_retries):
        try:
            return client.chat.completions.create(**kwargs)
        except RateLimitError:
            wait = 2 ** attempt
            print(f"Rate limited. Retrying in {wait}s...")
            time.sleep(wait)
    raise Exception("Max retries exceeded")
```

Using the most expensive model for everything instead of tiering by task complexity — this is one of the top cost mistakes junior engineers make.

### Interview Questions

### Beginner Level

What is the difference between the Completions API and the Chat Completions API?

The legacy Completions API took a single raw text prompt and returned a continuation. The Chat Completions API structures input as a list of role-tagged messages (system, user, assistant), which better matches how modern instruction-tuned and RLHF-trained models are trained to behave. Nearly all current production applications use Chat Completions or its equivalent across providers.

Why are LLM APIs considered stateless, and what does that mean practically?

The API does not remember previous requests. Each call is independent. To maintain a conversation, the client must resend the entire relevant message history with every request. This has direct cost and latency implications — longer conversations cost more per turn.

What does the temperature parameter control?

Temperature controls the randomness of token selection during generation. Low values (near 0) make output deterministic and focused, favoring the most probable tokens. High values (above 1) increase diversity and creativity but raise the risk of incoherent or hallucinated output. For factual tasks (extraction, classification) use low temperature; for creative tasks (brainstorming, marketing copy) use higher temperature.

### Intermediate Level

Walk through the full function-calling flow, step by step.

First, the client sends a message along with a list of available tool schemas. The model, if it determines a tool is needed, returns a response containing tool_calls instead of plain text, specifying the function name and arguments as a JSON string. The client's code parses those arguments, executes the actual function locally, and appends the result back into the message history with role "tool". The client then calls the API again with this updated history, and the model uses the tool's output to generate a final natural-language response. The model never executes code itself — it only decides intent and arguments.

How would you reduce the cost of a high-volume LLM application?

Route requests to different model tiers based on task complexity, use prompt caching for repeated static content like system prompts, minimize resent conversation history through summarization, set explicit max_tokens limits, use the Batch API for non-real-time workloads, and cache identical/near-identical requests. Monitoring usage fields per request is essential to identify cost hotspots before they become large bills.

What are the tradeoffs between using a hosted API (OpenAI) versus self-hosting an open-source model (Ollama, vLLM)?

Hosted APIs offer state-of-the-art quality, zero infrastructure management, and instant scalability, but at higher per-token cost and with data leaving your infrastructure (a concern for regulated industries). Self-hosted open-source models offer full data control, no per-token cost after infrastructure setup, and no rate limits, but require GPU infrastructure, ongoing maintenance, and typically lag behind the top closed models in raw capability, especially for complex reasoning.

### Advanced Level

How does prompt caching reduce cost, and how should prompts be structured to take advantage of it?

Prompt caching works by having the provider cache the computed key-value attention states for a repeated prefix of a prompt (such as a long system prompt or document context), so subsequent requests reusing that identical prefix skip recomputation for that portion. To benefit, static, unchanging content (instructions, few-shot examples, retrieved documents) should be placed at the beginning of the prompt, with dynamic, per-request content (the user's specific question) placed at the end, since caching only benefits identical prefixes.

Why might streaming break naively-implemented function calling, and how do you handle it correctly?

In streaming mode, tool-call arguments arrive incrementally as partial JSON fragments across multiple chunks rather than as one complete payload. Attempting to parse each chunk as standalone JSON will fail. The correct approach is to accumulate the arguments string fragments across all chunks for a given tool_call.index, and only attempt to parse the JSON once the stream signals completion for that tool call.

### Practical Exercises

Exercise 1: Write a function safe_chat(prompt, model="gpt-4o-mini") that calls the Chat Completions API, handles RateLimitError with exponential backoff (max 3 retries), and returns None with a printed error message on failure after retries are exhausted.

Exercise 2: Implement a tool-calling system with two tools: get_current_time() and calculate(expression: str). Test it with the prompt: "What time is it, and what is 45 * 12?" — the model should call both tools.

Exercise 3: Build a token cost estimator function estimate_cost(messages, model, price_per_1k_input, price_per_1k_output, expected_output_tokens) using tiktoken to count input tokens and compute the estimated dollar cost before making the actual API call.

Exercise 4: Compare the outputs of the same prompt sent to gpt-4o-mini, gpt-4o, and (if you have access) an Ollama local model. Log the response, latency, and (where available) token usage for each in a comparison table.

Exercise 5: Implement a simple in-memory prompt cache using a dictionary keyed on a hash of the messages list, and demonstrate that a repeated identical query returns instantly without a new API call.

### Mini Project: Multi-Provider LLM Router

```py
# llm_router.py
# A unified client that routes requests across OpenAI, Ollama, and Groq
# based on task type and budget constraints — a realistic production pattern

import os
import time
import hashlib
import json
from openai import OpenAI, RateLimitError

class LLMRouter:
    """
    Routes LLM requests to the most appropriate provider/model
    based on task complexity and cost constraints.
    """

    def __init__(self):
        self.providers = {
            "openai": OpenAI(api_key=os.environ.get("OPENAI_API_KEY", "dummy")),
            "groq": OpenAI(
                base_url="https://api.groq.com/openai/v1",
                api_key=os.environ.get("GROQ_API_KEY", "dummy")
            ),
        }
        self.cache = {}
        self.usage_log = []

    def _cache_key(self, messages, model):
        payload = json.dumps({"messages": messages, "model": model}, sort_keys=True)
        return hashlib.sha256(payload.encode()).hexdigest()

    def _select_route(self, task_type, budget_mode):
        """
        Simple routing policy:
        - simple + low_cost -> Groq (fast, cheap open-source)
        - complex or default -> OpenAI gpt-4o
        - anything explicitly 'cheap' -> gpt-4o-mini
        """
        if budget_mode == "low_cost":
            return "groq", "llama-3.3-70b-versatile"
        if task_type == "simple":
            return "openai", "gpt-4o-mini"
        return "openai", "gpt-4o"

    def call(self, messages, task_type="general", budget_mode="standard", max_retries=3):
        provider_name, model = self._select_route(task_type, budget_mode)
        client = self.providers[provider_name]

        cache_key = self._cache_key(messages, model)
        if cache_key in self.cache:
            print(f"[CACHE HIT] provider={provider_name} model={model}")
            return self.cache[cache_key]

        for attempt in range(max_retries):
            try:
                start = time.time()
                response = client.chat.completions.create(
                    model=model,
                    messages=messages,
                    max_tokens=500
                )
                latency = time.time() - start

                result = response.choices[0].message.content
                usage = getattr(response, "usage", None)

                self.usage_log.append({
                    "provider": provider_name,
                    "model": model,
                    "latency_sec": round(latency, 3),
                    "prompt_tokens": usage.prompt_tokens if usage else None,
                    "completion_tokens": usage.completion_tokens if usage else None,
                })

                self.cache[cache_key] = result
                return result

            except RateLimitError:
                wait = 2 ** attempt
                print(f"Rate limited on {provider_name}. Retrying in {wait}s...")
                time.sleep(wait)
            except Exception as e:
                print(f"Error calling {provider_name}: {e}")
                break

        return f"[FAILED] Could not get response from {provider_name} after {max_retries} attempts"

    def print_usage_report(self):
        print("\n" + "=" * 60)
        print("  USAGE REPORT")
        print("=" * 60)
        for i, entry in enumerate(self.usage_log, 1):
            print(f"{i}. {entry['provider']:<8} {entry['model']:<28} "
                  f"latency={entry['latency_sec']}s "
                  f"tokens_in={entry['prompt_tokens']} tokens_out={entry['completion_tokens']}")


def main():
    router = LLMRouter()

    # Simple factual query -> routed to cheap model
    reply1 = router.call(
        messages=[{"role": "user", "content": "What is the capital of Japan?"}],
        task_type="simple"
    )
    print(f"\nSimple query reply: {reply1}")

    # Complex reasoning query -> routed to stronger model
    reply2 = router.call(
        messages=[{"role": "user", "content": "Explain the tradeoffs of LoRA vs full fine-tuning."}],
        task_type="complex"
    )
    print(f"\nComplex query reply: {reply2}")

    # Repeat the simple query -> should hit cache
    reply3 = router.call(
        messages=[{"role": "user", "content": "What is the capital of Japan?"}],
        task_type="simple"
    )
    print(f"\nRepeated query reply (cached): {reply3}")

    router.print_usage_report()


if __name__ == "__main__":
    main()
```

What this project teaches:

- Provider abstraction using the shared OpenAI SDK interface

- Cost-aware routing logic based on task complexity

- Retry/backoff handling for production robustness

- Request caching to avoid redundant spend

- Usage logging — the foundation of LLMOps cost dashboards (Chapter 95)

### Chapter Summary

- The Chat Completions API structures conversations as role-tagged messages (system, user, assistant, tool) and is stateless — the client manages history

- Structured Outputs and JSON mode eliminate brittle prompt-engineering hacks for reliable data extraction

- Function calling follows a strict loop: model requests a tool call → client executes it → result is fed back → model produces the final answer

- Streaming improves perceived latency for chat UIs but complicates function-call argument parsing

- Vision, Embeddings, and Batch APIs extend the same core request pattern to multimodal input, semantic search, and high-volume offline processing

- Anthropic and Google APIs follow similar contracts with provider-specific differences (system prompt placement, required fields, tool-use format)

- Open-source serving via Ollama, Together AI, and Groq largely mimics the OpenAI SDK shape, enabling easy provider swaps

- Cost optimization is a first-class engineering concern: model tiering, prompt caching, token budgeting, request caching, and usage monitoring are all standard production practices

### Cheat Sheet

```py
# Basic chat completion
client.chat.completions.create(model="gpt-4o", messages=[...])

# Streaming
stream = client.chat.completions.create(..., stream=True)
for chunk in stream: chunk.choices[0].delta.content

# Structured output (Pydantic)
client.beta.chat.completions.parse(model=..., messages=[...], response_format=MyModel)

# Function calling
client.chat.completions.create(..., tools=tools, tool_choice="auto")
# check response.choices[0].message.tool_calls

# Vision
{"type": "image_url", "image_url": {"url": "data:image/jpeg;base64,..."}}

# Embeddings
client.embeddings.create(model="text-embedding-3-small", input=text)

# Batch API
client.batches.create(input_file_id=..., endpoint="/v1/chat/completions", completion_window="24h")

# Provider swap pattern (OpenAI-compatible)
OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")   # Ollama
OpenAI(base_url="https://api.groq.com/openai/v1", api_key=...)   # Groq
```

### Revision Notes

- Chat Completions = list of role-tagged messages; APIs are stateless — you resend history

- temperature controls randomness; max_tokens caps output length and cost

- Function calling: model never executes code — it only picks tool + arguments; you run the function

- Structured Outputs (Pydantic response_format) > manual JSON parsing for reliability

- Streaming = better UX, but tool-call arguments arrive fragmented — must reassemble

- Batch API = up to 50% cheaper, 24h turnaround, best for offline/bulk jobs

- Anthropic: system is a top-level param, max_tokens required

- Most providers now mimic the OpenAI request shape — base_url swap is often all that's needed

- Cost levers: model tiering, prompt caching, token budgeting, response caching, usage monitoring

### Further Reading

- OpenAI API Reference: https://platform.openai.com/docs

- Anthropic API Reference: https://docs.claude.com

- Google Gemini API Docs: https://ai.google.dev/gemini-api/docs

- Ollama: https://ollama.com

- Groq: https://groq.com

- Together AI: https://www.together.ai

- tiktoken (token counting): https://github.com/openai/tiktoken

### Assignment

Build a Cost-Aware Customer Support Triage System:

- Accept a batch of 10 simulated customer support messages (a Python list of strings)

- For each message, first make a cheap classification call (gpt-4o-mini) to determine urgency: "low", "medium", "high"

- Route "high" urgency messages to a stronger model (gpt-4o) to draft a detailed response

- Route "low"/"medium" messages to the cheap model for a short auto-reply draft

- Track and print total token usage and estimated cost per tier at the end

- Implement retry-with-backoff for rate limit errors

- Cache identical incoming messages so duplicates don't trigger new API calls

This assignment combines routing, function-call-free classification, cost tracking, and caching — all core skills for production LLM applications you'll extend further in Chapter 76 (RAG) and Chapter 95 (LLMOps).

CHECKPOINT: Current Position: Part 11 → Chapter 74 Complete Next: Part 11 → Chapter 75: Embeddings and Vector Databases

Type "Continue" to proceed to Chapter 75.

## Part 11: Generative AI & LLM Engineering

