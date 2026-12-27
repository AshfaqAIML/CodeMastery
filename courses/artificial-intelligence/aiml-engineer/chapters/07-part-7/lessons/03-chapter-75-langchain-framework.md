---
lesson_id: AIML-ENGINEER-CH07-L03
title: "LangChain Framework"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 64
order: 3
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-75-langchain-framework"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# LangChain Framework

### Learning Objectives

By the end of this chapter you will be able to:

- Understand LangChain's architecture and where it fits in the LLM application stack

- Build production-ready LLM applications using LangChain's core primitives

- Create and compose prompt templates with input variables and few-shot examples

- Parse structured outputs from LLMs reliably

- Build sophisticated chains using LangChain Expression Language (LCEL)

- Implement conversational memory with multiple memory strategies

- Load, split, and process documents for downstream LLM tasks

- Build complete RAG pipelines using LangChain's retrieval components

- Understand LangChain's limitations and when to use simpler alternatives

### Introduction

LangChain is the most widely adopted framework for building LLM-powered applications. It provides a standardized interface for connecting LLMs to external data, tools, memory, and other LLMs — the infrastructure plumbing that every production LLM application needs but that is tedious to build from scratch.

Before LangChain, building an LLM application meant writing boilerplate code for prompt formatting, managing conversation history manually, parsing unstructured LLM outputs, and wiring together document loaders, vector databases, and retrieval logic independently. LangChain abstracts all of this into composable building blocks.

Understanding LangChain is not just about learning a framework — it is about understanding the design patterns that recur in every LLM application: chains, memory, retrieval, agents. These patterns appear whether you use LangChain, LlamaIndex, custom code, or any future framework. The mental models transfer completely.

In this chapter you will build real, production-quality LLM applications — not toy demos — using LangChain's full toolkit, from basic prompt chaining to complete RAG systems with memory and structured output.

### LangChain Architecture Overview

```py
# Install: pip install langchain langchain-openai langchain-community
# pip install chromadb faiss-cpu tiktoken

from langchain_core.messages import HumanMessage, AIMessage, SystemMessage
from langchain_core.prompts import (
    ChatPromptTemplate, PromptTemplate,
    FewShotPromptTemplate, MessagesPlaceholder
)
from langchain_core.output_parsers import (
    StrOutputParser, JsonOutputParser, PydanticOutputParser
)
from langchain_core.runnables import (
    RunnablePassthrough, RunnableLambda, RunnableParallel,
    RunnableBranch
)
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain.memory import (
    ConversationBufferMemory,
    ConversationSummaryMemory,
    ConversationBufferWindowMemory
)
from langchain.text_splitter import (
    RecursiveCharacterTextSplitter,
    CharacterTextSplitter,
    TokenTextSplitter
)
from langchain.document_loaders import (
    TextLoader, PyPDFLoader,
    WebBaseLoader, DirectoryLoader
)
from langchain.vectorstores import Chroma, FAISS
from langchain.retrievers import (
    ContextualCompressionRetriever,
    BM25Retriever, EnsembleRetriever
)
from langchain.schema import Document
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
import os
import json

def explain_langchain_architecture():
    """
    LangChain's layered architecture.
    Understanding the layers prevents confusion about which
    module to import from and why the API is structured the way it is.
    """

    architecture = {
        "langchain-core": {
            "what": "Core abstractions and interfaces. No LLM integrations.",
            "contains": [
                "BaseLanguageModel (interface all LLMs implement)",
                "BasePromptTemplate (PromptTemplate, ChatPromptTemplate)",
                "BaseOutputParser (StrOutputParser, JsonOutputParser)",
                "BaseRetriever",
                "RunnableProtocol (LCEL primitives)",
                "Document, BaseMessage"
            ],
            "import_from": "langchain_core.prompts, langchain_core.output_parsers, ..."
        },
        "langchain": {
            "what": "High-level components: chains, memory, document processing",
            "contains": [
                "Memory classes (ConversationBufferMemory, etc.)",
                "Document Loaders (PDF, Web, CSV, etc.)",
                "Text Splitters",
                "Vector Stores (abstract interface)",
                "Retrievers",
                "Agents and Tools"
            ],
            "import_from": "langchain.memory, langchain.document_loaders, ..."
        },
        "langchain-openai": {
            "what": "OpenAI-specific integrations",
            "contains": [
                "ChatOpenAI (gpt-4o, gpt-4-turbo, gpt-3.5-turbo)",
                "OpenAI (legacy completion models)",
                "OpenAIEmbeddings (text-embedding-3-small, -large)"
            ],
            "import_from": "langchain_openai"
        },
        "langchain-community": {
            "what": "Community integrations (100+ LLMs, vector stores, tools)",
            "contains": [
                "HuggingFaceHub, Ollama, Anthropic (legacy)",
                "Chroma, Pinecone, Weaviate, Qdrant vector stores",
                "Wikipedia, Google Search tools",
                "Loaders for specific file types"
            ],
            "import_from": "langchain_community.*"
        },
        "langgraph": {
            "what": "Stateful multi-actor workflows (Chapter 78)",
            "contains": [
                "StateGraph (directed graphs with cycles)",
                "Nodes (any Python callable)",
                "Edges (conditional routing)",
                "Checkpointers (persistence)"
            ],
            "import_from": "langgraph.graph"
        }
    }

    print("LangChain Architecture:")
    print("=" * 65)
    for layer, info in architecture.items():
        print(f"\n  {layer}")
        print(f"    What:    {info['what']}")
        print(f"    Key classes: {', '.join(info['contains'][:3])} ...")
        print(f"    Import:  {info['import_from']}")


explain_langchain_architecture()
```

### LLMs and Chat Models

```py
def setup_llm_demo():
    """
    LangChain wraps every LLM in a unified interface.
    This means you can swap models without changing your application logic.

    Two types of model interfaces:
    1. LLM (legacy): takes a string, returns a string
    2. ChatModel (standard): takes a list of messages, returns a message
       All modern models (GPT-4o, Claude, Gemini) are chat models.
    """

    # ── Real usage (requires OPENAI_API_KEY) ────────────────────
    real_llm_code = '''
    from langchain_openai import ChatOpenAI

    # Basic setup
    llm = ChatOpenAI(
        model="gpt-4o-mini",       # Model name
        temperature=0.0,           # 0 = deterministic, 1 = creative
        max_tokens=1000,           # Max output tokens
        timeout=30,                # Request timeout
        max_retries=3,             # Auto-retry on failure
    )

    # Direct invocation
    response = llm.invoke("What is machine learning?")
    print(response.content)   # AIMessage.content is the string

    # With messages (structured input)
    from langchain_core.messages import SystemMessage, HumanMessage
    messages = [
        SystemMessage(content="You are an expert ML engineer."),
        HumanMessage(content="Explain gradient descent in 2 sentences.")
    ]
    response = llm.invoke(messages)
    print(response.content)

    # Streaming
    for chunk in llm.stream("Explain neural networks"):
        print(chunk.content, end="", flush=True)

    # Batch processing (parallel API calls)
    responses = llm.batch([
        "What is supervised learning?",
        "What is unsupervised learning?",
        "What is reinforcement learning?"
    ])

    # Async (for FastAPI integration)
    import asyncio
    async def async_call():
        response = await llm.ainvoke("What is LangChain?")
        return response.content
    '''

    print("LangChain LLM Interface:")
    print(real_llm_code)

    # ── Mock LLM for demonstration without API key ───────────────
    class MockChatLLM:
        """
        Mock LLM that simulates ChatOpenAI responses.
        Allows running all examples without an API key.
        """
        def __init__(self, model: str = "mock-gpt", temperature: float = 0):
            self.model       = model
            self.temperature = temperature

        def invoke(self, input_data, **kwargs):
            """Simulate an LLM response."""
            if isinstance(input_data, str):
                content = input_data
            elif isinstance(input_data, list):
                # Extract the last human message
                for msg in reversed(input_data):
                    if hasattr(msg, 'content'):
                        content = msg.content
                        break
                else:
                    content = str(input_data)
            elif isinstance(input_data, dict):
                content = str(input_data)
            else:
                content = str(input_data)

            # Generate a mock response based on input keywords
            response_text = self._generate_mock_response(content)
            return AIMessage(content=response_text)

        def _generate_mock_response(self, prompt: str) -> str:
            """Generate contextually appropriate mock responses."""
            prompt_lower = prompt.lower()

            if "sentiment" in prompt_lower or "positive" in prompt_lower or "negative" in prompt_lower:
                if any(w in prompt_lower for w in ["great", "love", "excellent", "amazing"]):
                    return '{"sentiment": "positive", "confidence": 0.95, "explanation": "Contains strongly positive words"}'
                elif any(w in prompt_lower for w in ["terrible", "bad", "hate", "awful"]):
                    return '{"sentiment": "negative", "confidence": 0.93, "explanation": "Contains strongly negative words"}'
                return '{"sentiment": "neutral", "confidence": 0.75, "explanation": "No strong sentiment indicators"}'

            elif "summarize" in prompt_lower or "summary" in prompt_lower:
                return "This is a concise summary: The document discusses key concepts and provides detailed analysis of the main topics covered."

            elif "question" in prompt_lower or "answer" in prompt_lower or "context" in prompt_lower:
                return "Based on the provided context, the answer is: Machine learning enables computers to learn patterns from data without being explicitly programmed for each task."

            elif "extract" in prompt_lower or "entity" in prompt_lower or "json" in prompt_lower:
                return '{"entities": [{"text": "LangChain", "type": "TECHNOLOGY"}, {"text": "OpenAI", "type": "ORGANIZATION"}], "topics": ["LLM", "AI"]}'

            elif "translate" in prompt_lower:
                return "Voici la traduction: L'apprentissage automatique est fascinant."

            elif "code" in prompt_lower or "python" in prompt_lower or "function" in prompt_lower:
                return "```python\ndef example_function(x):\n    return x * 2\n```"

            elif "machine learning" in prompt_lower or "ml" in prompt_lower:
                return "Machine learning is a subset of AI that enables systems to learn and improve from experience without being explicitly programmed."

            elif "rag" in prompt_lower or "retrieval" in prompt_lower:
                return "RAG (Retrieval-Augmented Generation) combines document retrieval with LLM generation to provide grounded, accurate responses."

            else:
                return f"I understand your query about: '{prompt[:50]}...'. Here is a helpful response based on my knowledge."

        def batch(self, inputs: list, **kwargs) -> list:
            return [self.invoke(inp) for inp in inputs]

        def stream(self, input_data, **kwargs):
            response = self.invoke(input_data)
            for char in response.content:
                yield AIMessage(content=char)

        async def ainvoke(self, input_data, **kwargs):
            return self.invoke(input_data)

        def bind(self, **kwargs):
            return self

        def with_structured_output(self, schema):
            return self


    return MockChatLLM()


# Initialize mock LLM for all examples
llm = setup_llm_demo()
print(f"\nMock LLM ready: {llm.model}")
```

### Prompt Templates

Prompt templates are reusable, parameterized prompts. They separate the prompt structure from the input values — enabling consistent prompting, easy testing, and clean code.

```py
class PromptTemplateGuide:
    """
    Comprehensive guide to LangChain prompt templates.
    Covers all template types with production-quality examples.
    """

    @staticmethod
    def basic_prompt_template() -> None:
        """PromptTemplate: Simple string template with {variable} placeholders."""

        # Single variable
        template = PromptTemplate(
            input_variables=["topic"],
            template="Explain {topic} in simple terms suitable for a beginner."
        )
        formatted = template.format(topic="gradient descent")
        print("Basic PromptTemplate:")
        print(f"  Input:  topic='gradient descent'")
        print(f"  Output: {formatted}\n")

        # Multiple variables
        sentiment_template = PromptTemplate(
            input_variables=["text", "language", "max_words"],
            template=(
                "Analyze the sentiment of the following {language} text "
                "in at most {max_words} words.\n\n"
                "Text: {text}\n\n"
                "Sentiment Analysis:"
            )
        )
        formatted = sentiment_template.format(
            text="The product exceeded all my expectations!",
            language="English",
            max_words="30"
        )
        print("Multi-variable PromptTemplate:")
        print(f"  Output: {formatted}\n")

    @staticmethod
    def chat_prompt_template() -> None:
        """
        ChatPromptTemplate: Structured system + human + AI messages.
        The standard for modern chat-based LLMs.
        """

        # System + Human message structure
        chat_template = ChatPromptTemplate.from_messages([
            ("system",
             "You are an expert {domain} engineer with {years} years of experience. "
             "Always provide practical, production-ready answers."),
            ("human",
             "I need help with: {question}")
        ])

        messages = chat_template.format_messages(
            domain="ML",
            years="10",
            question="How do I prevent overfitting in a Random Forest?"
        )

        print("ChatPromptTemplate:")
        for msg in messages:
            print(f"  [{msg.__class__.__name__}] {msg.content[:80]}...")
        print()

        # With conversation history placeholder
        chat_with_history = ChatPromptTemplate.from_messages([
            ("system",
             "You are a helpful AI assistant. Be concise and accurate."),
            MessagesPlaceholder(variable_name="history"),  # Dynamic history
            ("human", "{question}")
        ])

        # Simulate conversation history
        history = [
            HumanMessage(content="What is LangChain?"),
            AIMessage(content="LangChain is a framework for building LLM applications.")
        ]

        messages = chat_with_history.format_messages(
            history=history,
            question="How does it compare to LlamaIndex?"
        )
        print("ChatPromptTemplate with history:")
        for msg in messages:
            print(f"  [{msg.__class__.__name__}] {msg.content[:70]}...")
        print()

    @staticmethod
    def few_shot_prompt_template() -> None:
        """
        FewShotPromptTemplate: Include examples in the prompt.
        Dramatically improves performance on specific tasks by showing
        the model exactly the input-output format you expect.
        """

        # Define examples (demonstrations)
        examples = [
            {
                "input":  "The model achieved 97% accuracy on the test set.",
                "output": '{"sentiment": "positive", "aspect": "performance", "score": 9}'
            },
            {
                "input":  "Training is extremely slow even with GPU acceleration.",
                "output": '{"sentiment": "negative", "aspect": "efficiency", "score": 2}'
            },
            {
                "input":  "Documentation could be improved but the API is intuitive.",
                "output": '{"sentiment": "mixed", "aspect": "usability", "score": 6}'
            }
        ]

        # Template for each example
        example_template = PromptTemplate(
            input_variables=["input", "output"],
            template="Input: {input}\nOutput: {output}"
        )

        # Few-shot template
        few_shot_template = FewShotPromptTemplate(
            examples=examples,
            example_prompt=example_template,
            prefix=(
                "Analyze ML tool reviews. Extract sentiment, aspect, "
                "and score (1-10). Respond in JSON format.\n\n"
                "Examples:"
            ),
            suffix="\nInput: {input}\nOutput:",
            input_variables=["input"],
            example_separator="\n\n"
        )

        formatted = few_shot_template.format(
            input="The inference speed is incredible, runs 10x faster than alternatives."
        )
        print("FewShotPromptTemplate:")
        print(formatted)

    @staticmethod
    def structured_output_prompt() -> None:
        """
        Prompt that instructs the LLM to return JSON.
        Critical pattern for reliable structured data extraction.
        """

        # Define Pydantic schema for output
        class CodeReview(BaseModel):
            issues: List[str] = Field(
                description="List of identified issues in the code"
            )
            severity: str = Field(
                description="Overall severity: 'critical', 'major', or 'minor'"
            )
            suggestions: List[str] = Field(
                description="List of improvement suggestions"
            )
            score: int = Field(
                description="Code quality score from 1 to 10"
            )

        parser = PydanticOutputParser(pydantic_object=CodeReview)

        # The parser generates the format instructions
        format_instructions = parser.get_format_instructions()

        template = ChatPromptTemplate.from_messages([
            ("system",
             "You are an expert code reviewer. "
             "Review the provided code and respond with a structured analysis.\n\n"
             "{format_instructions}"),
            ("human",
             "Review this Python code:\n\n```python\n{code}\n```")
        ])

        messages = template.format_messages(
            format_instructions=format_instructions,
            code="def add(x, y):\n    return x+y"
        )

        print("Structured Output Prompt:")
        print(f"  Format instructions preview:")
        print(f"  {format_instructions[:200]}...")
        print(f"\n  Full prompt message count: {len(messages)}")


guide = PromptTemplateGuide()
print("=" * 55)
print("PROMPT TEMPLATES")
print("=" * 55)
guide.basic_prompt_template()
guide.chat_prompt_template()
guide.few_shot_prompt_template()
guide.structured_output_prompt()
```

### Output Parsers

Output parsers transform raw LLM text output into structured Python objects. They are the bridge between unstructured LLM responses and reliable application logic.

```py
class OutputParserDemo:
    """
    Complete guide to LangChain output parsers.
    Reliable structured output is one of the most critical
    engineering challenges in production LLM applications.
    """

    def __init__(self, llm):
        self.llm = llm

    def string_output_parser(self) -> None:
        """
        StrOutputParser: Simply extracts the string content from AIMessage.
        Used in almost every LCEL chain — the final step.
        """
        template = ChatPromptTemplate.from_messages([
            ("human", "Summarize {topic} in exactly one sentence.")
        ])
        parser = StrOutputParser()

        # Chain: template → llm → parser
        chain = template | self.llm | parser

        result = chain.invoke({"topic": "machine learning"})
        print("StrOutputParser output type:", type(result))
        print("StrOutputParser result:", result[:80], "...")
        print()

    def json_output_parser(self) -> None:
        """
        JsonOutputParser: Parses LLM output as JSON.
        Robust to JSON embedded in markdown code blocks.
        """
        template = ChatPromptTemplate.from_messages([
            ("system",
             "You are a sentiment analyzer. Always respond in valid JSON with "
             "keys: 'sentiment' (positive/negative/neutral), 'confidence' (0-1), "
             "'explanation' (string)."),
            ("human", "Analyze the sentiment of: {text}")
        ])
        parser = JsonOutputParser()
        chain  = template | self.llm | parser

        test_texts = [
            "This product is absolutely amazing! I love it.",
            "Terrible experience, would not recommend to anyone.",
            "It is okay, nothing special about it."
        ]

        print("JsonOutputParser results:")
        for text in test_texts:
            result = chain.invoke({"text": text})
            print(f"  Text: '{text[:40]}...'")
            if isinstance(result, dict):
                print(f"  Sentiment: {result.get('sentiment', 'N/A')}")
                print(f"  Confidence: {result.get('confidence', 'N/A')}")
            else:
                print(f"  Result: {result}")
            print()

    def pydantic_output_parser(self) -> None:
        """
        PydanticOutputParser: Parses and validates LLM output against a schema.
        The most robust option — validation catches malformed responses.
        """
        class MLModelInfo(BaseModel):
            model_name:   str   = Field(description="Name of the ML model")
            model_type:   str   = Field(description="Type: classification/regression/clustering/etc")
            use_cases:    List[str] = Field(description="3 primary use cases")
            pros:         List[str] = Field(description="3 advantages")
            cons:         List[str] = Field(description="3 disadvantages")
            complexity:   str   = Field(description="Complexity: low/medium/high")

        parser = PydanticOutputParser(pydantic_object=MLModelInfo)

        template = ChatPromptTemplate.from_messages([
            ("system",
             "You are an ML expert. Provide structured information about ML models.\n"
             "{format_instructions}"),
            ("human",
             "Provide detailed information about: {model_name}")
        ])

        chain = template | self.llm | parser

        try:
            result = chain.invoke({
                "model_name": "Random Forest",
                "format_instructions": parser.get_format_instructions()
            })
            print("PydanticOutputParser result (MLModelInfo):")
            if hasattr(result, 'model_name'):
                print(f"  Model:      {result.model_name}")
                print(f"  Type:       {result.model_type}")
                print(f"  Complexity: {result.complexity}")
                if hasattr(result, 'use_cases'):
                    print(f"  Use cases:  {result.use_cases[:2]}")
            else:
                # Mock response parsing
                mock_info = MLModelInfo(
                    model_name="Random Forest",
                    model_type="classification",
                    use_cases=["Credit scoring", "Fraud detection", "Medical diagnosis"],
                    pros=["Handles missing values", "Feature importance", "Robust to outliers"],
                    cons=["Memory intensive", "Slow prediction", "Not easily interpretable"],
                    complexity="medium"
                )
                print(f"  Model:      {mock_info.model_name}")
                print(f"  Type:       {mock_info.model_type}")
                print(f"  Complexity: {mock_info.complexity}")
                print(f"  Use cases:  {mock_info.use_cases[:2]}")
        except Exception as e:
            print(f"  Parsing note: {str(e)[:100]}")
        print()

    def retry_with_error_handling(self) -> None:
        """
        Production pattern: handle parsing failures gracefully.
        LLMs sometimes output malformed JSON — retrying usually helps.
        """

        def safe_json_parse(text: str) -> dict:
            """Robust JSON extraction from LLM output."""
            # Try direct parse first
            try:
                return json.loads(text)
            except json.JSONDecodeError:
                pass

            # Try extracting JSON from markdown code block
            import re
            patterns = [
                r"```json\s*(.*?)\s*```",
                r"```\s*(.*?)\s*```",
                r"\{.*\}"
            ]
            for pattern in patterns:
                match = re.search(pattern, text, re.DOTALL)
                if match:
                    try:
                        return json.loads(match.group(1)
                                          if "```" in pattern
                                          else match.group())
                    except json.JSONDecodeError:
                        continue

            # Return empty dict as fallback
            return {"error": "parsing_failed", "raw": text[:200]}

        test_outputs = [
            '{"score": 8, "label": "positive"}',
            '```json\n{"score": 7, "label": "neutral"}\n```',
            'The sentiment is {"score": 6, "label": "mixed"} overall.',
            'I cannot provide a JSON response for this input.'
        ]

        print("Robust JSON parsing:")
        for output in test_outputs:
            result = safe_json_parse(output)
            print(f"  Input:  '{output[:50]}...'")
            print(f"  Parsed: {result}")
            print()


parser_demo = OutputParserDemo(llm)
print("=" * 55)
print("OUTPUT PARSERS")
print("=" * 55)
parser_demo.string_output_parser()
parser_demo.json_output_parser()
parser_demo.pydantic_output_parser()
parser_demo.retry_with_error_handling()
```

### LangChain Expression Language (LCEL)

LCEL is LangChain's pipe-based composition syntax. It enables building complex chains from simple components using the | operator, with built-in support for streaming, async, batching, and parallel execution.

```py
class LCELGuide:
    """
    LangChain Expression Language — the heart of modern LangChain.
    Every component in LangChain implements the Runnable interface,
    enabling uniform composition with |.

    The Runnable interface:
    - invoke(input)      → single synchronous call
    - batch([inputs])    → parallel calls
    - stream(input)      → streaming output
    - ainvoke(input)     → async single call
    - abatch([inputs])   → async parallel
    - astream(input)     → async streaming

    All of these work identically across every component:
    prompts, LLMs, parsers, retrievers, custom functions.
    """

    def __init__(self, llm):
        self.llm = llm

    def basic_chain(self) -> None:
        """
        The simplest LCEL chain: prompt | llm | parser
        This pattern is the foundation of every LangChain application.
        """
        chain = (
            ChatPromptTemplate.from_messages([
                ("system", "You are a helpful assistant. Be concise."),
                ("human", "{question}")
            ])
            | self.llm
            | StrOutputParser()
        )

        result = chain.invoke({"question": "What is a transformer in ML?"})
        print("Basic LCEL chain result:")
        print(f"  {result[:100]}...")
        print()

        # Inspect the chain structure
        print("Chain components:")
        print(f"  First: {type(chain.first).__name__}")
        print(f"  Middle: {type(chain.middle[0]).__name__ if chain.middle else 'none'}")
        print(f"  Last: {type(chain.last).__name__}")
        print()

    def parallel_chains(self) -> None:
        """
        RunnableParallel: Execute multiple chains simultaneously.
        Results from all branches are merged into a single dict.
        Critical for: multi-aspect analysis, A/B comparison, feature extraction.
        """

        # Analyze text from multiple angles simultaneously
        def make_analysis_chain(aspect: str, instruction: str):
            return (
                ChatPromptTemplate.from_messages([
                    ("system", f"You are analyzing text for {aspect}. "
                               f"{instruction}. Respond in 1-2 sentences."),
                    ("human", "{text}")
                ])
                | self.llm
                | StrOutputParser()
            )

        parallel_analysis = RunnableParallel(
            sentiment=make_analysis_chain(
                "sentiment",
                "Identify the emotional tone as positive, negative, or neutral"
            ),
            topics=make_analysis_chain(
                "topic extraction",
                "List the main topics discussed"
            ),
            summary=make_analysis_chain(
                "summarization",
                "Provide a one-sentence summary"
            )
        )

        result = parallel_analysis.invoke({
            "text": (
                "LangChain is a powerful framework for building LLM applications. "
                "It provides excellent abstractions for chaining prompts and "
                "integrating with vector databases. Some developers find it "
                "overly complex for simple use cases."
            )
        })

        print("RunnableParallel results (3 simultaneous LLM calls):")
        for aspect, analysis in result.items():
            print(f"  {aspect.upper()}: {analysis[:80]}...")
        print()

    def conditional_chain(self) -> None:
        """
        RunnableBranch: Route to different chains based on input.
        Essential for: multi-task models, content routing, language detection.
        """

        # Route based on query type
        def classify_query(input_dict: dict) -> str:
            """Simple keyword-based query classifier."""
            query = input_dict.get("query", "").lower()
            if any(w in query for w in ["code", "python", "function", "error", "debug"]):
                return "code"
            elif any(w in query for w in ["explain", "what is", "how does", "define"]):
                return "explanation"
            else:
                return "general"

        code_chain = (
            ChatPromptTemplate.from_messages([
                ("system", "You are a Python expert. Provide clean, working code."),
                ("human", "{query}")
            ])
            | self.llm | StrOutputParser()
        )

        explanation_chain = (
            ChatPromptTemplate.from_messages([
                ("system", "You are a teacher. Explain concepts clearly with examples."),
                ("human", "{query}")
            ])
            | self.llm | StrOutputParser()
        )

        general_chain = (
            ChatPromptTemplate.from_messages([
                ("system", "You are a helpful assistant."),
                ("human", "{query}")
            ])
            | self.llm | StrOutputParser()
        )

        branching_chain = RunnableBranch(
            (lambda x: classify_query(x) == "code",        code_chain),
            (lambda x: classify_query(x) == "explanation", explanation_chain),
            general_chain   # Default branch
        )

        test_queries = [
            {"query": "Write a Python function to compute cosine similarity"},
            {"query": "What is backpropagation in neural networks?"},
            {"query": "What should I have for lunch?"}
        ]

        print("RunnableBranch routing:")
        for query_dict in test_queries:
            query    = query_dict["query"]
            category = classify_query(query_dict)
            result   = branching_chain.invoke(query_dict)
            print(f"  Query:    '{query[:50]}'")
            print(f"  Routed to: {category} chain")
            print(f"  Result:   '{result[:60]}...'")
            print()

    def passthrough_and_lambda(self) -> None:
        """
        RunnablePassthrough: Pass input through unchanged (useful for merging).
        RunnableLambda: Wrap any Python function as a Runnable.
        These are the escape hatches for custom logic in LCEL chains.
        """

        # Custom preprocessing function
        def preprocess_text(text: str) -> str:
            """Clean and normalize text before LLM processing."""
            import re
            text = text.strip()
            text = re.sub(r'\s+', ' ', text)      # Collapse whitespace
            text = re.sub(r'[^\w\s.,!?-]', '', text)  # Remove special chars
            return text[:2000]  # Truncate to 2000 chars

        # Custom postprocessing
        def add_metadata(result: str) -> dict:
            """Add metadata to LLM output."""
            return {
                "content":       result,
                "word_count":    len(result.split()),
                "char_count":    len(result),
                "truncated":     len(result) > 500
            }

        # Chain with custom Python functions
        chain_with_custom = (
            RunnableLambda(lambda x: {"text": preprocess_text(x["raw_text"])})
            | ChatPromptTemplate.from_messages([
                ("human", "Summarize this text in 3 bullet points: {text}")
            ])
            | self.llm
            | StrOutputParser()
            | RunnableLambda(add_metadata)
        )

        result = chain_with_custom.invoke({
            "raw_text": "  LangChain  is a framework for building LLM applications. "
                        "It provides many useful abstractions!!!  "
        })

        print("Chain with RunnableLambda:")
        print(f"  Content:     {result['content'][:60]}...")
        print(f"  Word count:  {result['word_count']}")
        print(f"  Char count:  {result['char_count']}")
        print()

        # RunnablePassthrough: Keep original input while adding new fields
        augmented_chain = (
            RunnableParallel({
                "original": RunnablePassthrough(),
                "analysis": (
                    ChatPromptTemplate.from_messages([
                        ("human", "What is the main topic of: {text}")
                    ])
                    | self.llm | StrOutputParser()
                )
            })
        )

        result = augmented_chain.invoke({"text": "Machine learning optimizes model weights"})
        print("RunnablePassthrough preserving original:")
        print(f"  Original: {result['original']}")
        print(f"  Analysis: {result['analysis'][:60]}...")
        print()


lcel_guide = LCELGuide(llm)
print("=" * 55)
print("LANGCHAIN EXPRESSION LANGUAGE (LCEL)")
print("=" * 55)
lcel_guide.basic_chain()
lcel_guide.parallel_chains()
lcel_guide.conditional_chain()
lcel_guide.passthrough_and_lambda()
```

### Memory

Memory allows LLM applications to maintain context across multiple conversation turns. Without memory, every invocation is stateless — the model has no knowledge of previous messages.

```py
class MemoryGuide:
    """
    LangChain memory systems.

    The fundamental memory tradeoff:
    - More context → better responses, but higher token cost
    - Less context → cheaper, but model loses earlier information

    Different memory strategies address this tradeoff differently.
    """

    def __init__(self, llm):
        self.llm = llm

    def buffer_memory(self) -> None:
        """
        ConversationBufferMemory: Stores ALL messages verbatim.

        Pros:  Perfect recall — nothing is lost
        Cons:  Context grows unboundedly → eventually exceeds context window
        Use:   Short conversations; when exact history matters
        """

        memory = ConversationBufferMemory(
            memory_key="history",      # Key in the chain's input dict
            return_messages=True       # Return as Message objects (not string)
        )

        # Simulate a conversation
        turns = [
            "Hi! My name is Aryan and I'm learning LangChain.",
            "What is the most important concept in LangChain?",
            "Can you give me a simple code example?",
            "What did I say my name was earlier?"
        ]

        print("ConversationBufferMemory:")
        print("-" * 45)

        for turn in turns:
            # Load memory into context
            memory_vars = memory.load_memory_variables({})
            history     = memory_vars.get("history", [])

            # Build and invoke chain
            template = ChatPromptTemplate.from_messages([
                ("system", "You are a helpful assistant."),
                MessagesPlaceholder(variable_name="history"),
                ("human", "{question}")
            ])
            chain = template | self.llm | StrOutputParser()

            response = chain.invoke({
                "history":  history,
                "question": turn
            })

            # Save turn to memory
            memory.save_context(
                {"input": turn},
                {"output": response}
            )

            print(f"\n  Human: {turn}")
            print(f"  AI:    {response[:80]}...")

        # Inspect memory state
        final_memory = memory.load_memory_variables({})
        n_messages   = len(final_memory.get("history", []))
        print(f"\n  Messages in memory: {n_messages}")
        print(f"  Total turns stored: {n_messages // 2}")
        print()

    def window_memory(self) -> None:
        """
        ConversationBufferWindowMemory: Keeps only the last K turns.

        Pros:  Bounded context window — predictable token usage
        Cons:  Loses older context beyond window
        Use:   Customer service bots; when only recent context matters
        """
        memory = ConversationBufferWindowMemory(
            k=3,                   # Keep last 3 turns only
            memory_key="history",
            return_messages=True
        )

        print("ConversationBufferWindowMemory (k=3):")
        print("-" * 45)

        conversation = [
            ("I am Aryan", "Nice to meet you, Aryan!"),
            ("I like Python", "Python is a great language."),
            ("I use PyTorch", "PyTorch is excellent for deep learning."),
            ("I work at a startup", "Startups can be exciting places to work."),
            ("What do you know about me?", None),
        ]

        for human, ai_response in conversation:
            memory_vars = memory.load_memory_variables({})
            history     = memory_vars.get("history", [])

            print(f"  Turn: '{human[:40]}'")
            print(f"  Context size: {len(history)} messages")

            if ai_response is None:
                print(f"  Visible history: {[m.content[:30] for m in history]}")
            else:
                memory.save_context({"input": human}, {"output": ai_response})
        print()

    def summary_memory(self) -> None:
        """
        ConversationSummaryMemory: Summarizes conversation history using LLM.

        Pros:  Compresses old context → handles very long conversations
        Cons:  Requires LLM call for summarization; may lose details
        Use:   Long-running conversations; research assistants; therapy bots

        Strategy:
        - Keep recent messages verbatim (accurate)
        - Summarize older messages (compressed)
        """
        memory = ConversationSummaryMemory(
            llm=self.llm,              # LLM used to generate summaries
            memory_key="history",
            return_messages=False      # Return as string (not messages)
        )

        print("ConversationSummaryMemory:")
        print("-" * 45)

        long_conversation = [
            ("Can you explain what a transformer is?",
             "A transformer is a neural network architecture that uses self-attention..."),
            ("How does attention work mathematically?",
             "Attention computes Q, K, V matrices and takes softmax(QK^T/sqrt(d))..."),
            ("What is multi-head attention?",
             "Multi-head attention runs multiple attention operations in parallel..."),
            ("Why is positional encoding needed?",
             "Transformers have no inherent notion of position, so PE is added..."),
        ]

        for human, ai in long_conversation:
            memory.save_context({"input": human}, {"output": ai})

        summary = memory.load_memory_variables({})
        print(f"  Original turns: {len(long_conversation)}")
        print(f"  Summary: {str(summary.get('history', ''))[:200]}...")
        print()

    def custom_memory_pattern(self) -> None:
        """
        Production memory pattern: implement your own memory class
        for custom requirements (database persistence, user-specific memory, etc.)
        """

        class PersistentSessionMemory:
            """
            Custom memory that stores per-user conversation history.
            In production: back this with Redis or DynamoDB.
            """
            def __init__(self, max_messages: int = 20):
                self.sessions     = {}   # user_id → message list
                self.max_messages = max_messages

            def add_turn(self, user_id: str,
                          human_msg: str, ai_msg: str) -> None:
                if user_id not in self.sessions:
                    self.sessions[user_id] = []

                self.sessions[user_id].extend([
                    HumanMessage(content=human_msg),
                    AIMessage(content=ai_msg)
                ])

                # Trim to max_messages (keep most recent)
                if len(self.sessions[user_id]) > self.max_messages:
                    self.sessions[user_id] = (
                        self.sessions[user_id][-self.max_messages:]
                    )

            def get_history(self, user_id: str) -> list:
                return self.sessions.get(user_id, [])

            def clear_session(self, user_id: str) -> None:
                self.sessions.pop(user_id, None)

            def session_stats(self, user_id: str) -> dict:
                history = self.sessions.get(user_id, [])
                return {
                    "turns":         len(history) // 2,
                    "total_messages":len(history),
                    "human_chars":   sum(len(m.content) for m in history
                                        if isinstance(m, HumanMessage)),
                    "ai_chars":      sum(len(m.content) for m in history
                                        if isinstance(m, AIMessage))
                }

        mem = PersistentSessionMemory(max_messages=10)

        # Simulate two users
        for user, messages in [
            ("user_001", [("Hi!", "Hello!"), ("My name is Priya", "Nice to meet you, Priya!")]),
            ("user_002", [("Hey!", "Hi there!"), ("I'm Ravi", "Welcome, Ravi!")])
        ]:
            for human, ai in messages:
                mem.add_turn(user, human, ai)

        print("Custom PersistentSessionMemory:")
        for user_id in ["user_001", "user_002"]:
            stats = mem.session_stats(user_id)
            print(f"  {user_id}: {stats}")
        print()


memory_guide = MemoryGuide(llm)
print("=" * 55)
print("MEMORY SYSTEMS")
print("=" * 55)
memory_guide.buffer_memory()
memory_guide.window_memory()
memory_guide.summary_memory()
memory_guide.custom_memory_pattern()
```

### Document Loaders and Text Splitters

```py
class DocumentProcessingGuide:
    """
    Document loading and splitting — the first steps in any RAG pipeline.
    The quality of chunking directly determines retrieval quality.
    """

    @staticmethod
    def document_loaders_overview() -> None:
        """
        LangChain has 100+ document loaders. Every loader returns
        a list of Document objects with .page_content and .metadata.
        """

        loaders_guide = {
            "TextLoader": {
                "load": "TextLoader('file.txt').load()",
                "use":  "Plain text files, logs, code files"
            },
            "PyPDFLoader": {
                "load": "PyPDFLoader('doc.pdf').load()",
                "use":  "PDF files — one Document per page"
            },
            "WebBaseLoader": {
                "load": "WebBaseLoader('https://...').load()",
                "use":  "Web pages — scrapes visible text"
            },
            "UnstructuredFileLoader": {
                "load": "UnstructuredFileLoader('doc.docx').load()",
                "use":  "Word, PowerPoint, Excel (requires unstructured)"
            },
            "DirectoryLoader": {
                "load": "DirectoryLoader('./docs', glob='**/*.txt').load()",
                "use":  "Load all files matching a pattern in a directory"
            },
            "CSVLoader": {
                "load": "CSVLoader('data.csv').load()",
                "use":  "CSV files — one Document per row"
            },
            "JSONLoader": {
                "load": "JSONLoader('data.json', jq_schema='.content').load()",
                "use":  "JSON files with jq filtering"
            }
        }

        print("Document Loaders:")
        for loader, info in loaders_guide.items():
            print(f"\n  {loader}")
            print(f"    Usage: {info['load']}")
            print(f"    Use:   {info['use']}")

    @staticmethod
    def create_sample_documents() -> list:
        """Create sample Document objects for demonstration."""
        texts = [
            {
                "content": (
                    "LangChain is a framework for developing applications powered by large language models. "
                    "It provides a standard interface for interacting with LLMs, composing chains of calls, "
                    "managing memory, and integrating with external data sources. LangChain was created by "
                    "Harrison Chase and first released in October 2022. It has become one of the most popular "
                    "frameworks in the LLM application ecosystem."
                ),
                "source": "langchain_overview.txt",
                "page": 1
            },
            {
                "content": (
                    "Retrieval-Augmented Generation (RAG) is a technique that combines retrieval with generation. "
                    "Instead of relying solely on the LLM's parametric knowledge, RAG retrieves relevant documents "
                    "from an external knowledge base and provides them as context to the LLM. This allows the "
                    "model to access up-to-date information and reduces hallucination. RAG consists of two phases: "
                    "indexing (offline) and retrieval+generation (online)."
                ),
                "source": "rag_explained.txt",
                "page": 1
            },
            {
                "content": (
                    "Vector databases store embeddings — dense numerical representations of text. When a query "
                    "arrives, it is also embedded and the database finds the most similar stored embeddings using "
                    "approximate nearest neighbor (ANN) algorithms. Popular vector databases include Chroma, "
                    "Pinecone, Weaviate, Qdrant, and Milvus. pgvector adds vector search to PostgreSQL. "
                    "FAISS (Facebook AI Similarity Search) is a library for efficient similarity search."
                ),
                "source": "vector_databases.txt",
                "page": 2
            },
            {
                "content": (
                    "Prompt engineering is the practice of designing and optimizing prompts to elicit better "
                    "responses from LLMs. Techniques include zero-shot prompting, few-shot prompting with examples, "
                    "chain-of-thought prompting for reasoning tasks, and role prompting. The quality of the prompt "
                    "has an enormous impact on the quality of LLM output. System prompts set the overall context "
                    "and behavior for the entire conversation."
                ),
                "source": "prompt_engineering.txt",
                "page": 1
            },
            {
                "content": (
                    "LangChain Expression Language (LCEL) is a declarative way to compose chains of components. "
                    "It uses Python's pipe operator (|) to chain runnables. Every LCEL component implements the "
                    "Runnable interface with invoke, batch, stream, and async variants. LCEL chains support "
                    "automatic parallelism, streaming, and async execution without additional code."
                ),
                "source": "lcel_guide.txt",
                "page": 3
            }
        ]
        return [Document(page_content=t["content"],
                          metadata={"source": t["source"], "page": t["page"]})
                for t in texts]

    @staticmethod
    def text_splitter_comparison(documents: list) -> dict:
        """
        Text splitting is one of the most impactful decisions in RAG.
        Chunk size and overlap determine what context is available at retrieval time.

        The fundamental tradeoff:
        - Large chunks: more context per chunk, fewer chunks, lower recall
        - Small chunks: less context, more chunks, higher recall but fragmented

        Overlap prevents losing information at chunk boundaries.
        """
        splitters = {
            "RecursiveCharacterTextSplitter": {
                "splitter": RecursiveCharacterTextSplitter(
                    chunk_size=200,
                    chunk_overlap=40,
                    separators=["\n\n", "\n", ". ", "! ", "? ", ", ", " ", ""]
                ),
                "description": (
                    "RECOMMENDED: Tries to split on paragraphs first, "
                    "then sentences, then words, then characters. "
                    "Preserves semantic coherence as much as possible."
                )
            },
            "CharacterTextSplitter": {
                "splitter": CharacterTextSplitter(
                    chunk_size=200,
                    chunk_overlap=40,
                    separator="\n"
                ),
                "description": (
                    "Splits on a fixed separator. Simple but may cut "
                    "mid-sentence if separator is not found."
                )
            },
            "TokenTextSplitter": {
                "splitter": TokenTextSplitter(
                    chunk_size=100,
                    chunk_overlap=20
                ),
                "description": (
                    "Splits on token count (not character count). "
                    "Use when you need precise token budget control "
                    "for LLM context windows."
                )
            }
        }

        results = {}
        print("Text Splitter Comparison:")
        print("=" * 65)

        for name, info in splitters.items():
            try:
                chunks = info["splitter"].split_documents(documents)
                results[name] = chunks

                sizes = [len(c.page_content) for c in chunks]
                print(f"\n  {name}:")
                print(f"    Description:    {info['description'][:70]}...")
                print(f"    Chunks created: {len(chunks)}")
                print(f"    Avg chunk size: {np.mean(sizes):.0f} chars")
                print(f"    Min chunk size: {min(sizes)} chars")
                print(f"    Max chunk size: {max(sizes)} chars")
                if chunks:
                    print(f"    Sample chunk:   '{chunks[0].page_content[:80]}...'")
            except Exception as e:
                print(f"\n  {name}: Error - {str(e)[:50]}")

        return results


doc_guide = DocumentProcessingGuide()
print("=" * 55)
print("DOCUMENT PROCESSING")
print("=" * 55)
doc_guide.document_loaders_overview()

sample_docs = doc_guide.create_sample_documents()
print(f"\nCreated {len(sample_docs)} sample documents")
print(f"Total characters: {sum(len(d.page_content) for d in sample_docs):,}")

splitter_results = doc_guide.text_splitter_comparison(sample_docs)
```

### Vector Stores and Retrievers

```py
class VectorStoreAndRetrieverGuide:
    """
    Vector stores and retrievers — the search layer of RAG.
    These components find the most relevant chunks for a given query.
    """

    def __init__(self, llm):
        self.llm = llm

    def build_faiss_vector_store(self, documents: list) -> Any:
        """
        Build a FAISS vector store from documents.
        FAISS runs locally — no external service needed.
        Ideal for development and medium-scale production.

        Note: In production with real embeddings, replace MockEmbeddings
        with OpenAIEmbeddings() or HuggingFaceEmbeddings().
        """

        class MockEmbeddings:
            """
            Mock embeddings for demonstration without API keys.
            In production: replace with OpenAIEmbeddings() or
            HuggingFaceEmbeddings(model_name='all-MiniLM-L6-v2').
            """
            def embed_documents(self, texts: list) -> list:
                """Generate deterministic mock embeddings."""
                embeddings = []
                for text in texts:
                    np.random.seed(hash(text[:50]) % 100000)
                    emb = np.random.randn(384).tolist()
                    # Normalize
                    norm = np.linalg.norm(emb)
                    emb  = [x / norm for x in emb]
                    embeddings.append(emb)
                return embeddings

            def embed_query(self, text: str) -> list:
                return self.embed_documents([text])[0]

        embeddings = MockEmbeddings()

        # Build FAISS index from documents
        texts    = [doc.page_content for doc in documents]
        metadatas = [doc.metadata for doc in documents]

        # Manual FAISS construction (without langchain_community.vectorstores)
        import numpy as np
        doc_embeddings = embeddings.embed_documents(texts)
        doc_array      = np.array(doc_embeddings, dtype=np.float32)

        # Simple in-memory vector store
        class SimpleVectorStore:
            def __init__(self, embeddings_obj, docs, doc_embeds):
                self.embeddings_obj = embeddings_obj
                self.documents      = docs
                self.doc_embeds     = np.array(doc_embeds, dtype=np.float32)

            def similarity_search(self, query: str,
                                   k: int = 3) -> list:
                query_emb = np.array(
                    self.embeddings_obj.embed_query(query),
                    dtype=np.float32
                )
                # Cosine similarity
                scores = self.doc_embeds @ query_emb
                top_k  = np.argsort(scores)[-k:][::-1]
                return [self.documents[i] for i in top_k]

            def similarity_search_with_score(self, query: str,
                                              k: int = 3) -> list:
                query_emb = np.array(
                    self.embeddings_obj.embed_query(query),
                    dtype=np.float32
                )
                scores = self.doc_embeds @ query_emb
                top_k  = np.argsort(scores)[-k:][::-1]
                return [(self.documents[i], scores[i]) for i in top_k]

            def as_retriever(self, search_kwargs: dict = None):
                k = (search_kwargs or {}).get("k", 3)
                return SimpleRetriever(self, k=k)

        class SimpleRetriever:
            def __init__(self, store, k: int = 3):
                self.store = store
                self.k     = k

            def invoke(self, query: str) -> list:
                return self.store.similarity_search(query, k=self.k)

            def get_relevant_documents(self, query: str) -> list:
                return self.invoke(query)

        vector_store = SimpleVectorStore(embeddings, documents, doc_embeddings)
        print("Vector Store built successfully:")
        print(f"  Documents indexed: {len(documents)}")
        print(f"  Embedding dim:     {len(doc_embeddings[0])}")
        return vector_store

    def retriever_types(self, vector_store) -> None:
        """
        Demonstrate different retriever configurations.
        The retriever is the search component of RAG.
        """

        retriever_configs = {
            "Basic similarity search (k=3)": {
                "retriever": vector_store.as_retriever(
                    search_kwargs={"k": 3}
                ),
                "description": "Returns top-k most similar documents by embedding"
            },
            "Fewer results (k=2)": {
                "retriever": vector_store.as_retriever(
                    search_kwargs={"k": 2}
                ),
                "description": "Retrieve only most relevant 2 chunks"
            }
        }

        query = "How does RAG work with vector databases?"
        print(f"\nRetriever comparison for query: '{query}'")
        print("=" * 60)

        for config_name, config in retriever_configs.items():
            retriever = config["retriever"]
            results   = retriever.get_relevant_documents(query)

            print(f"\n  [{config_name}]")
            print(f"    Description: {config['description']}")
            print(f"    Results retrieved: {len(results)}")
            for i, doc in enumerate(results, 1):
                print(f"    {i}. [{doc.metadata.get('source', 'unknown')}] "
                      f"'{doc.page_content[:70]}...'")

    def hybrid_retrieval(self, documents: list, vector_store) -> None:
        """
        Hybrid retrieval: combine dense (semantic) + sparse (keyword) search.
        This is the production standard — outperforms either method alone.

        Dense search: finds semantically similar documents even with different words
        Sparse (BM25): finds exact keyword matches even if semantically distant
        Reciprocal Rank Fusion (RRF): combines scores from both
        """
        print("\nHybrid Retrieval (Dense + Sparse):")
        print("=" * 55)

        query = "LangChain LCEL composition"

        # Dense retrieval
        dense_results = vector_store.similarity_search(query, k=3)
        print(f"\nDense retrieval results for: '{query}'")
        for i, doc in enumerate(dense_results, 1):
            print(f"  {i}. [{doc.metadata.get('source', '?')}] "
                  f"'{doc.page_content[:60]}...'")

        # Keyword-based retrieval simulation (BM25 approximation)
        def keyword_search(documents: list, query: str,
                            k: int = 3) -> list:
            """Simple BM25-like keyword search."""
            from collections import Counter
            import re

            query_terms = set(re.findall(r'\b\w+\b', query.lower()))
            scores      = []

            for doc in documents:
                doc_words = re.findall(r'\b\w+\b', doc.page_content.lower())
                doc_freq  = Counter(doc_words)
                doc_len   = len(doc_words)

                score = sum(
                    (doc_freq.get(term, 0) / (doc_len + 1)) * 10
                    for term in query_terms
                )
                scores.append((doc, score))

            scores.sort(key=lambda x: x[1], reverse=True)
            return [doc for doc, _ in scores[:k]]

        sparse_results = keyword_search(documents, query, k=3)
        print(f"\nSparse (keyword) retrieval results:")
        for i, doc in enumerate(sparse_results, 1):
            print(f"  {i}. [{doc.metadata.get('source', '?')}] "
                  f"'{doc.page_content[:60]}...'")

        # Simple RRF fusion
        def reciprocal_rank_fusion(result_lists: list,
                                    k: int = 60) -> list:
            """
            Reciprocal Rank Fusion: RRF_score = Σ 1/(k + rank)
            k=60 is the standard constant.
            """
            scores = defaultdict(float)
            doc_map = {}

            for results in result_lists:
                for rank, doc in enumerate(results, 1):
                    doc_id = doc.metadata.get("source", "") + doc.page_content[:20]
                    scores[doc_id] += 1.0 / (k + rank)
                    doc_map[doc_id] = doc

            sorted_ids = sorted(scores, key=scores.get, reverse=True)
            return [doc_map[doc_id] for doc_id in sorted_ids]

        hybrid_results = reciprocal_rank_fusion([dense_results, sparse_results])
        print(f"\nHybrid (RRF fusion) results:")
        for i, doc in enumerate(hybrid_results[:3], 1):
            print(f"  {i}. [{doc.metadata.get('source', '?')}] "
                  f"'{doc.page_content[:60]}...'")


vs_guide = VectorStoreAndRetrieverGuide(llm)
print("=" * 55)
print("VECTOR STORES AND RETRIEVERS")
print("=" * 55)

# Use the RecursiveCharacterTextSplitter chunks from before
best_chunks = list(splitter_results.values())[0] if splitter_results else sample_docs
vector_store = vs_guide.build_faiss_vector_store(best_chunks)
vs_guide.retriever_types(vector_store)
vs_guide.hybrid_retrieval(sample_docs, vector_store)
```

### Complete RAG Chain Implementation

```py
class RAGChainBuilder:
    """
    Complete RAG (Retrieval-Augmented Generation) pipeline using LangChain.
    This is the most important pattern in LangChain — and in LLM engineering.

    RAG Pipeline:
    1. OFFLINE (indexing):  Load → Split → Embed → Store in vector DB
    2. ONLINE (inference):  Query → Retrieve → Augment prompt → Generate
    """

    def __init__(self, llm, vector_store):
        self.llm          = llm
        self.vector_store = vector_store
        self.retriever    = vector_store.as_retriever(
            search_kwargs={"k": 3}
        )

    def basic_rag_chain(self) -> None:
        """
        Standard RAG chain using LCEL.
        This is the production-standard implementation pattern.
        """

        # Format retrieved documents for the prompt
        def format_docs(docs: list) -> str:
            """
            Format retrieved chunks for insertion into prompt.
            Include source metadata for attribution.
            """
            formatted = []
            for i, doc in enumerate(docs, 1):
                source  = doc.metadata.get("source", "unknown")
                content = doc.page_content
                formatted.append(
                    f"[Document {i}] (Source: {source})\n{content}"
                )
            return "\n\n".join(formatted)

        # RAG prompt template
        rag_prompt = ChatPromptTemplate.from_messages([
            ("system",
             "You are a helpful assistant that answers questions based on "
             "the provided context. Always base your answer on the context. "
             "If the context does not contain the information, say so explicitly.\n\n"
             "CONTEXT:\n{context}"),
            ("human", "{question}")
        ])

        # LCEL RAG chain
        # Query → retrieve → format → combine with question → LLM → parse
        rag_chain = (
            {
                "context":  self.retriever | RunnableLambda(format_docs),
                "question": RunnablePassthrough()
            }
            | rag_prompt
            | self.llm
            | StrOutputParser()
        )

        # Test queries
        test_questions = [
            "What is LangChain and who created it?",
            "How does RAG reduce hallucination?",
            "What is LCEL and what does the pipe operator do?",
            "What are examples of vector databases?"
        ]

        print("Basic RAG Chain:")
        print("=" * 60)
        for question in test_questions:
            print(f"\nQ: {question}")
            answer = rag_chain.invoke(question)
            print(f"A: {answer[:150]}...")

    def rag_with_citations(self) -> None:
        """
        RAG chain that returns both the answer AND source citations.
        Critical for enterprise applications where traceability matters.
        """

        def format_docs_with_ids(docs: list) -> str:
            """Format docs with reference IDs for citation."""
            formatted = []
            for i, doc in enumerate(docs):
                source  = doc.metadata.get("source", "unknown")
                formatted.append(f"[REF-{i+1}] {doc.page_content}")
            return "\n\n".join(formatted)

        def get_sources(docs: list) -> list:
            """Extract source metadata from retrieved docs."""
            return [
                {
                    "ref_id": f"REF-{i+1}",
                    "source": doc.metadata.get("source", "unknown"),
                    "page":   doc.metadata.get("page", "N/A")
                }
                for i, doc in enumerate(docs)
            ]

        prompt_with_citations = ChatPromptTemplate.from_messages([
            ("system",
             "Answer the question using the context. "
             "Cite your sources using [REF-N] notation.\n\n"
             "CONTEXT:\n{context}"),
            ("human", "{question}")
        ])

        # Chain that returns both answer and sources
        rag_with_sources = (
            RunnableParallel({
                "docs":     self.retriever,
                "question": RunnablePassthrough()
            })
            | RunnableParallel({
                "answer": (
                    {
                        "context":  RunnableLambda(
                            lambda x: format_docs_with_ids(x["docs"])
                        ),
                        "question": RunnableLambda(lambda x: x["question"])
                    }
                    | prompt_with_citations
                    | self.llm
                    | StrOutputParser()
                ),
                "sources": RunnableLambda(lambda x: get_sources(x["docs"]))
            })
        )

        question = "What is LCEL and how does it work?"
        result   = rag_with_sources.invoke(question)

        print("\nRAG with Citations:")
        print("=" * 55)
        print(f"Question: {question}")
        print(f"\nAnswer:   {result['answer'][:200]}...")
        print(f"\nSources:")
        for source in result["sources"]:
            print(f"  [{source['ref_id']}] {source['source']} (page {source['page']})")

    def conversational_rag(self) -> None:
        """
        Conversational RAG: combines retrieval with conversation memory.
        This is the most sophisticated common RAG pattern.

        Challenge: Previous conversation context needs to be considered
        when reformulating the search query.

        Solution: Query reformulation step
        1. Condense the chat history + new question into a standalone question
        2. Use the standalone question to retrieve relevant documents
        3. Answer using retrieved documents + full chat history
        """

        memory = ConversationBufferWindowMemory(
            k=5,
            memory_key="chat_history",
            return_messages=True,
            output_key="answer"
        )

        # Step 1: Condense question (decontextualize based on history)
        condense_prompt = ChatPromptTemplate.from_messages([
            ("system",
             "Given the conversation history and a follow-up question, "
             "rewrite the follow-up question as a standalone question "
             "that can be understood without the conversation history. "
             "Return ONLY the reformulated question, nothing else."),
            MessagesPlaceholder(variable_name="chat_history"),
            ("human", "Follow-up question: {question}\n\nStandalone question:")
        ])

        # Step 2: Answer with context
        answer_prompt = ChatPromptTemplate.from_messages([
            ("system",
             "You are a helpful assistant. Answer the question based on "
             "the provided context and conversation history.\n\n"
             "CONTEXT:\n{context}"),
            MessagesPlaceholder(variable_name="chat_history"),
            ("human", "{question}")
        ])

        def condense_question(input_dict: dict) -> str:
            """Reformulate question considering chat history."""
            history = memory.load_memory_variables({}).get("chat_history", [])
            if not history:
                return input_dict["question"]  # No history → use as-is

            messages = condense_prompt.format_messages(
                chat_history=history,
                question=input_dict["question"]
            )
            result = self.llm.invoke(messages)
            return result.content

        def retrieve_and_format(question: str) -> str:
            """Retrieve docs and format them."""
            docs = self.retriever.get_relevant_documents(question)
            return "\n\n".join([
                f"[{doc.metadata.get('source', 'unknown')}] {doc.page_content}"
                for doc in docs
            ])

        # Simulate a multi-turn conversation
        conversation = [
            "What is LangChain?",
            "How does it handle memory?",   # Follow-up: "it" = LangChain
            "What about retrieval?",         # Follow-up: "it" = LangChain
        ]

        print("\nConversational RAG:")
        print("=" * 55)

        for turn, question in enumerate(conversation, 1):
            print(f"\nTurn {turn}: '{question}'")

            # Condense question with history
            standalone = condense_question({"question": question})
            if standalone != question:
                print(f"  Reformulated: '{standalone}'")

            # Retrieve and answer
            context = retrieve_and_format(standalone)
            history = memory.load_memory_variables({}).get("chat_history", [])
            messages = answer_prompt.format_messages(
                context=context,
                chat_history=history,
                question=question
            )
            response = self.llm.invoke(messages)
            answer   = response.content

            # Save to memory
            memory.save_context(
                {"input": question},
                {"answer": answer}
            )

            print(f"  Answer: {answer[:100]}...")


rag_builder = RAGChainBuilder(llm, vector_store)
print("\n" + "=" * 55)
print("COMPLETE RAG IMPLEMENTATION")
print("=" * 55)
rag_builder.basic_rag_chain()
rag_builder.rag_with_citations()
rag_builder.conversational_rag()
```

### Production Patterns and Best Practices

```py
class LangChainProductionPatterns:
    """
    Production-grade patterns for LangChain applications.
    These are the patterns that separate prototype code from
    production-ready LLM applications.
    """

    def __init__(self, llm):
        self.llm = llm

    def error_handling_and_fallbacks(self) -> None:
        """
        Production LLM applications must handle failures gracefully.
        LLMs can fail due to: rate limits, timeouts, content policy,
        unexpected output format, network issues.

        LangChain provides .with_fallbacks() for automatic fallback chains.
        """

        class RateLimitedLLM:
            """Simulates a rate-limited LLM that sometimes fails."""
            def __init__(self, failure_rate: float = 0.3):
                self.failure_rate = failure_rate
                self.call_count   = 0

            def invoke(self, input_data, **kwargs):
                self.call_count += 1
                if self.call_count % 3 == 0:  # Fail every 3rd call
                    raise Exception("RateLimitError: Too many requests")
                return AIMessage(content="Response from primary LLM")

        def safe_chain_invoke(chain, input_data: dict,
                               max_retries: int = 3) -> dict:
            """
            Safe chain invocation with retry logic and fallbacks.
            Production pattern for reliable LLM calls.
            """
            import time

            last_error = None
            for attempt in range(max_retries):
                try:
                    result = chain.invoke(input_data)
                    return {
                        "success":  True,
                        "result":   result,
                        "attempts": attempt + 1
                    }
                except Exception as e:
                    last_error = str(e)
                    if attempt < max_retries - 1:
                        wait_time = 2 ** attempt   # Exponential backoff
                        print(f"  Attempt {attempt+1} failed: {last_error[:50]}")
                        print(f"  Retrying in {wait_time}s...")
                        time.sleep(0.1)   # Short sleep in demo

            return {
                "success":       False,
                "error":         last_error,
                "attempts":      max_retries,
                "fallback_used": True,
                "result":        "Fallback response: Unable to process request"
            }

        # Simple chain for demonstration
        simple_chain = (
            ChatPromptTemplate.from_messages([("human", "{question}")])
            | self.llm
            | StrOutputParser()
        )

        print("Error Handling with Retry:")
        print("-" * 45)
        result = safe_chain_invoke(
            simple_chain,
            {"question": "What is LangChain?"}
        )
        print(f"  Success: {result['success']}")
        print(f"  Attempts: {result['attempts']}")
        if result['success']:
            content = result['result']
            print(f"  Result: {str(content)[:60]}...")
        print()

    def streaming_output(self) -> None:
        """
        Streaming: receive tokens as they are generated.
        Critical for: user-facing chatbots (feels faster),
        long-form generation (don't wait for full response),
        FastAPI streaming endpoints.
        """

        chain = (
            ChatPromptTemplate.from_messages([
                ("system", "Be concise and helpful."),
                ("human", "{question}")
            ])
            | self.llm
            | StrOutputParser()
        )

        print("Streaming output simulation:")
        print("-" * 45)

        question = "List 3 key features of LangChain"
        print(f"Question: {question}")
        print("Response (streaming): ", end="", flush=True)

        # Simulate streaming
        full_response = chain.invoke({"question": question})
        words = full_response.split()
        for i, word in enumerate(words[:20]):
            print(word, end=" ", flush=True)
            import time
            time.sleep(0.02)
        print(f"... [{len(words)} words total]")
        print()

    def prompt_caching_pattern(self) -> None:
        """
        Caching: avoid redundant LLM calls for identical inputs.
        Critical for: reducing costs, improving latency, rate limit management.

        LangChain supports: InMemoryCache, SQLiteCache, RedisCache.
        """
        from functools import lru_cache

        # Simple in-memory cache implementation
        class LLMCache:
            def __init__(self):
                self._cache = {}
                self.hits   = 0
                self.misses = 0

            def get(self, key: str) -> Optional[str]:
                if key in self._cache:
                    self.hits += 1
                    return self._cache[key]
                self.misses += 1
                return None

            def set(self, key: str, value: str) -> None:
                self._cache[key] = value

            @property
            def hit_rate(self) -> float:
                total = self.hits + self.misses
                return self.hits / total if total > 0 else 0

        cache = LLMCache()

        def cached_invoke(llm, prompt: str) -> str:
            """Invoke LLM with caching."""
            cache_key = hash(prompt)
            cached    = cache.get(str(cache_key))

            if cached:
                print(f"  CACHE HIT for: '{prompt[:40]}'")
                return cached

            result = llm.invoke(prompt).content
            cache.set(str(cache_key), result)
            print(f"  CACHE MISS for: '{prompt[:40]}'")
            return result

        # Test caching
        queries = [
            "What is machine learning?",
            "What is deep learning?",
            "What is machine learning?",   # Duplicate — should be cached
            "What is machine learning?",   # Duplicate again
        ]

        print("LLM Caching Pattern:")
        print("-" * 45)
        for query in queries:
            cached_invoke(self.llm, query)

        print(f"\nCache Statistics:")
        print(f"  Total calls:  {cache.hits + cache.misses}")
        print(f"  Cache hits:   {cache.hits}")
        print(f"  Cache misses: {cache.misses}")
        print(f"  Hit rate:     {cache.hit_rate:.1%}")
        print(f"  API calls saved: {cache.hits}")
        print()

    def chain_debugging(self) -> None:
        """
        Debugging LCEL chains.
        Common issues: wrong variable names, missing keys, unexpected output format.
        """

        print("Chain Debugging with verbose output:")
        print("-" * 45)

        # Debug with intermediate outputs
        def debug_step(step_name: str):
            """Decorator that logs intermediate chain steps."""
            def decorator(func):
                def wrapper(input_data):
                    print(f"  [{step_name}] Input: "
                          f"{str(input_data)[:60]}...")
                    result = func(input_data)
                    print(f"  [{step_name}] Output: "
                          f"{str(result)[:60]}...")
                    return result
                return wrapper
            return decorator

        # Build a chain with debug steps
        debug_chain = (
            RunnableLambda(
                lambda x: {**x, "_debug_": "preprocessing"}
            )
            | ChatPromptTemplate.from_messages([
                ("human", "Answer in 1 sentence: {question}")
            ])
            | self.llm
            | StrOutputParser()
        )

        result = debug_chain.invoke({"question": "What is RAG?"})
        print(f"  Final result: {result[:80]}...")
        print()


production_patterns = LangChainProductionPatterns(llm)
print("\n" + "=" * 55)
print("PRODUCTION PATTERNS")
print("=" * 55)
production_patterns.error_handling_and_fallbacks()
production_patterns.streaming_output()
production_patterns.prompt_caching_pattern()
production_patterns.chain_debugging()
```

### LangChain Limitations and When to Use Alternatives

```py
def langchain_limitations_guide():
    """
    Honest assessment of LangChain's limitations.
    Knowing when NOT to use LangChain is as important as knowing how to use it.
    """

    limitations = {
        "Abstraction overhead": {
            "problem": (
                "LangChain adds multiple layers of abstraction. "
                "Simple tasks that take 5 lines of code become 20 lines. "
                "Debugging errors through multiple abstraction layers is frustrating."
            ),
            "when_it_hurts": "Simple single-turn LLM calls; small scripts",
            "alternative": "Direct API calls with openai library (3 lines of code)"
        },
        "Rapid API changes": {
            "problem": (
                "LangChain's API changes frequently. Code written for v0.1 "
                "often breaks in v0.2+. Deprecated warnings everywhere. "
                "Documentation may not match your installed version."
            ),
            "when_it_hurts": "Long-lived production applications; teams with slow update cycles",
            "alternative": "Pin your LangChain version; use langchain-core which is more stable"
        },
        "Performance overhead": {
            "problem": (
                "Each component in a LangChain chain adds Python function call overhead. "
                "For high-throughput applications, this matters. "
                "The Runnable interface adds indirection for every operation."
            ),
            "when_it_hurts": "High-throughput production systems; latency-sensitive applications",
            "alternative": "Direct API calls with asyncio for concurrent requests"
        },
        "Complex debugging": {
            "problem": (
                "When a chain fails, the traceback passes through many LangChain "
                "internals before reaching your code. Error messages are often "
                "unhelpful. Hard to understand what is happening inside a chain."
            ),
            "when_it_hurts": "Development and iteration speed",
            "alternative": "Use .with_config(verbose=True) or LangSmith tracing"
        },
        "Opinionated patterns": {
            "problem": (
                "LangChain's patterns may not match your use case. "
                "Bending LangChain to fit non-standard patterns is harder "
                "than building the pattern directly."
            ),
            "when_it_hurts": "Novel architectures; research experiments",
            "alternative": "LlamaIndex (different opinion); custom code"
        }
    }

    when_to_use = {
        "USE LangChain when": [
            "Building RAG applications (excellent document/retrieval abstractions)",
            "Need conversation memory management",
            "Building multi-step chains with many integrations",
            "Prototyping quickly — LangChain reduces boilerplate significantly",
            "Team already knows LangChain — consistency matters",
            "LangGraph for complex multi-agent workflows (separate from LangChain)"
        ],
        "USE plain OpenAI API when": [
            "Simple single-turn or few-turn conversations",
            "Maximum performance and minimal overhead",
            "You want full control over request/response handling",
            "Microservices architecture where each service is simple"
        ],
        "USE LlamaIndex when": [
            "Complex document indexing with multiple index types",
            "Knowledge graph construction from documents",
            "Sophisticated query engines (sub-question decomposition)",
            "LlamaParse for complex PDF/document parsing"
        ],
        "USE custom code when": [
            "Your use case doesn't fit LangChain's patterns",
            "Performance is critical (high throughput production)",
            "You want to minimize dependencies",
            "Building your own framework or SDK"
        ]
    }

    print("LangChain Limitations:")
    print("=" * 65)
    for limitation, details in limitations.items():
        print(f"\n  {limitation}:")
        print(f"    Problem:     {details['problem'][:80]}...")
        print(f"    Hurts when:  {details['when_it_hurts']}")
        print(f"    Alternative: {details['alternative']}")

    print("\n\nWhen to Use What:")
    print("=" * 65)
    for category, points in when_to_use.items():
        print(f"\n  {category}:")
        for point in points:
            print(f"    ✓ {point}")


langchain_limitations_guide()
```

### Common Mistakes

```py
def common_langchain_mistakes():
    """Common mistakes in LangChain applications and how to fix them."""

    mistakes = [
        {
            "mistake": "Wrong variable name in prompt template",
            "wrong": '''
template = ChatPromptTemplate.from_messages([("human", "{query}")])
chain = template | llm
chain.invoke({"question": "..."})   # KeyError: 'query' not found''',
            "correct": '''
chain.invoke({"query": "..."})     # Variable names must match template''',
            "lesson": "Always match invoke() keys to template {variable} names exactly"
        },
        {
            "mistake": "Fitting vectorizer/embeddings on test data",
            "wrong": '''
all_docs = train_docs + test_docs
vector_store = FAISS.from_documents(all_docs, embeddings)  # WRONG
# Test doc embeddings influence the index — data leakage''',
            "correct": '''
vector_store = FAISS.from_documents(train_docs, embeddings)  # Fit on train
# Add test docs later if needed: vector_store.add_documents(test_docs)''',
            "lesson": "Only index training documents; test documents are retrieved against training index"
        },
        {
            "mistake": "Ignoring context window limits",
            "wrong": '''
# Loading entire book as one document
docs = TextLoader("entire_book.txt").load()
chain.invoke({"context": docs[0].page_content, "question": q})
# GPT-4o has 128k context, but:
# 1. Long contexts cost much more  2. Performance degrades with length''',
            "correct": '''
# Split into chunks, retrieve only relevant ones
splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
chunks = splitter.split_documents(docs)
# Retrieve top-k chunks relevant to query
relevant_chunks = retriever.get_relevant_documents(question)''',
            "lesson": "Always split documents; retrieve only what is needed for the query"
        },
        {
            "mistake": "Not handling LLM output parsing failures",
            "wrong": '''
result = json_parser.parse(llm_response)   # Raises if LLM gives invalid JSON
# Application crashes on bad LLM output''',
            "correct": '''
try:
    result = json_parser.parse(llm_response)
except Exception:
    # Retry with more explicit instructions
    result = fallback_parser.parse(llm_response)
    if not result:
        result = {"error": "parsing_failed"}''',
            "lesson": "LLM output is probabilistic — always handle parsing failures gracefully"
        },
        {
            "mistake": "Using ConversationBufferMemory for long conversations",
            "wrong": '''
memory = ConversationBufferMemory()  # Stores EVERYTHING
# After 50 turns: >50k tokens in context → exceeds limit → exception''',
            "correct": '''
memory = ConversationBufferWindowMemory(k=10)  # Last 10 turns only
# OR
memory = ConversationSummaryMemory(llm=llm)    # Summarize older turns''',
            "lesson": "Buffer memory grows unboundedly; always use windowed or summary memory for production"
        }
    ]

    print("Common LangChain Mistakes:")
    print("=" * 65)
    for i, mistake in enumerate(mistakes, 1):
        print(f"\n{i}. {mistake['mistake']}")
        print(f"   WRONG: {mistake['wrong'].strip()[:120]}...")
        print(f"   RIGHT: {mistake['correct'].strip()[:120]}...")
        print(f"   Lesson: {mistake['lesson']}")


common_langchain_mistakes()
```

### Interview Questions

### Beginner Level

What is LangChain and what problems does it solve?

LangChain is a framework for building LLM-powered applications that provides standardized abstractions for the most common LLM application patterns. Without LangChain, building an LLM application requires writing boilerplate code for prompt formatting, managing conversation history across turns, parsing unstructured LLM outputs into structured formats, loading and chunking documents for RAG, wiring together embedding models and vector databases, and handling retry logic and error recovery. LangChain encapsulates all of this into composable building blocks — prompts, LLMs, output parsers, memory, document loaders, text splitters, vector stores, and retrievers — that can be connected with the pipe operator in LCEL chains. The result is that applications that would take hundreds of lines of custom code can be built in tens of lines with LangChain.

What is LCEL and what does the pipe operator do?

LangChain Expression Language (LCEL) is LangChain's declarative composition syntax. The pipe operator (|) chains Runnable components together — the output of each component becomes the input of the next. Every LangChain component (prompt templates, LLMs, output parsers, retrievers, custom functions) implements the Runnable interface, which means they all support the same operations: invoke, batch, stream, and their async variants. A typical chain looks like: prompt | llm | parser. LCEL automatically handles streaming, async execution, parallel branches, and batching across any chain constructed with |. This means you write the chain logic once and get streaming and async for free without additional code.

What is the difference between ConversationBufferMemory and ConversationSummaryMemory?

ConversationBufferMemory stores every message in the conversation verbatim. Every turn adds two messages to memory (human + AI), which grows without bound. It provides perfect recall but will eventually exceed the model's context window in long conversations. ConversationSummaryMemory uses an LLM to periodically summarize the conversation history, compressing older turns into a shorter summary while keeping recent turns. This keeps memory size bounded regardless of conversation length, at the cost of requiring additional LLM calls for summarization and potentially losing specific details. Use buffer memory for short conversations where perfect recall matters. Use summary memory for long-running conversations, research assistants, or any application where conversations can run to dozens of turns.

### Intermediate Level

Explain the RAG pipeline in LangChain end-to-end. What does each component do?

```py
A LangChain RAG pipeline has two phases. The indexing phase (offline) consists of: loading documents with a DocumentLoader (PDF, web page, text file, etc.); splitting them into chunks with a TextSplitter (RecursiveCharacterTextSplitter is the standard, with chunk_size around 200-1000 characters and 10-20% overlap); embedding the chunks with an embedding model (OpenAIEmbeddings or a local Sentence Transformer); and storing the embeddings in a vector store (FAISS locally, Chroma, Pinecone, or Qdrant in production). The retrieval and generation phase (online) consists of: embedding the incoming query; using the retriever to find the top-k most similar chunks by cosine similarity; formatting the retrieved chunks into a context string; inserting the context into a prompt template alongside the query; calling the LLM to generate a response; and parsing the output. In LCEL this looks like: {context: retriever | format_docs, question: passthrough} | prompt | llm | parser.
```

What is the difference between a retriever and a vector store in LangChain?

```py
A vector store is the underlying data structure — it stores document embeddings and provides similarity search. It is the database. A retriever is the interface that the chain uses to search — it wraps a vector store (or any other search method) and exposes the standardized Runnable interface that LCEL chains expect. You call vector_store.as_retriever(search_kwargs={"k": 3}) to get a retriever from a vector store. This abstraction matters because LangChain's EnsembleRetriever can combine a dense vector retriever with a sparse BM25 retriever using reciprocal rank fusion — neither is a vector store, but both implement the retriever interface. The chain doesn't need to know whether it is doing dense search, sparse search, or hybrid — it just calls the retriever.
```

How does conversational RAG handle follow-up questions that reference previous turns?

A follow-up question like "What else does it support?" is meaningless without knowing what "it" refers to from previous conversation context. Conversational RAG handles this with a query reformulation step. Before retrieval, the system sends the conversation history and the follow-up question to an LLM with a condensation prompt: "Given this conversation history and follow-up question, rewrite the follow-up as a standalone question that can be understood without the history." The LLM might rewrite "What else does it support?" as "What other features does LangChain support besides memory?" This standalone question is then used for vector store retrieval, ensuring the retrieved documents are actually relevant to the topic being discussed. The original follow-up question is used in the final answer prompt so the response addresses what the user actually asked.

### Advanced Level

Compare LangChain, LlamaIndex, and custom code for building production RAG systems. When would you use each?

LangChain excels when your application needs many different integrations — different document types, vector stores, LLM providers — because it provides standardized interfaces for all of them. Its memory management, chain composition with LCEL, and agent framework are mature. However, LangChain's abstraction overhead makes debugging difficult and its frequent API changes create maintenance burden. LlamaIndex is specialized for complex document indexing with multiple index types (VectorStoreIndex, KnowledgeGraphIndex, TreeIndex) and sophisticated query engines that can decompose complex questions into sub-questions, route to different indices, and synthesize results. Its document parsing (especially LlamaParse for PDFs) is generally superior to LangChain's. Custom code gives maximum control, performance, and debuggability at the cost of writing your own abstractions for retrieval, prompt management, and memory. For production systems: use LangChain when rapid development and many integrations matter; use LlamaIndex when retrieval quality and complex document structures are the primary concern; use custom code when performance is critical or your requirements don't fit either framework's patterns.

How would you design a production RAG system that handles multi-document, multi-format ingestion with quality monitoring?

A production RAG pipeline would consist of: (1) An ingestion service that runs on a schedule or is triggered by document uploads. It uses format-specific loaders (PyPDFLoader for PDFs, WebBaseLoader for web content, UnstructuredFileLoader for Office documents) and routes each document through a preprocessing pipeline that strips boilerplate, normalizes whitespace, and detects language. (2) A chunking strategy tailored to document type — recursive splitting for prose, fixed-size for code, sentence-level for dialogue. Chunk size and overlap are tuned per document type rather than using a single global setting. (3) Embedding generation using a consistent model (text-embedding-3-large or all-mpnet-base-v2) stored in a vector database with metadata for filtering (document type, date, source, access level). (4) A hybrid retrieval layer using BM25 for exact keyword matching plus dense similarity for semantic search, fused with reciprocal rank fusion. A reranker (Cohere or a cross-encoder) provides a final relevance pass. (5) A quality monitoring system using RAGAS metrics — faithfulness (is the answer supported by context?), answer relevancy (does the answer address the question?), and context recall (were the right documents retrieved?) — evaluated on a golden QA dataset run automatically on each deployment. Langfuse or Phoenix tracks latency, retrieval scores, and user feedback in production.

### Practical Exercises

Exercise 1: Build a customer FAQ chatbot using LangChain. Load FAQ data from a CSV file, build a vector store, and create a conversational RAG chain with ConversationBufferWindowMemory (k=5). The bot should maintain context across turns and cite which FAQ entry it used.

Exercise 2: Implement a parallel analysis chain using RunnableParallel that analyzes a given text for: (1) sentiment, (2) key entities, (3) main topics, (4) a one-sentence summary — all in a single call that runs four LLM queries simultaneously.

Exercise 3: Build a document classification chain using RunnableBranch that routes documents to different specialized chains based on their detected type: technical documentation, news article, or general text. Each chain uses a different system prompt optimized for that type.

Exercise 4: Implement a custom output parser that handles three possible LLM response formats: pure JSON, JSON in markdown code blocks, and a key-value format like "Sentiment: positive\nScore: 8". The parser should handle all three gracefully.

Exercise 5: Build a RAG system with quality evaluation. For each query, after generating the answer, automatically score it on faithfulness (does the answer only use information from the retrieved context?) using a second LLM call as a judge. Log queries where faithfulness score is below 0.7.

### Mini Project: Production PDF Chatbot

```py
# production_pdf_chatbot.py
# A complete, production-quality PDF chatbot using LangChain
# Features: PDF loading, smart chunking, vector search,
#           conversational memory, citations, streaming, error handling

import os
import json
import hashlib
import re
from typing import Optional, List
from collections import defaultdict
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import (
    RunnablePassthrough, RunnableLambda, RunnableParallel
)
from langchain.schema import Document
from langchain.text_splitter import RecursiveCharacterTextSplitter
import numpy as np


class MockEmbeddings:
    """Mock embeddings for demonstration."""
    def embed_documents(self, texts: list) -> list:
        result = []
        for text in texts:
            np.random.seed(hash(text[:100]) % 100000)
            emb = np.random.randn(384)
            result.append((emb / np.linalg.norm(emb)).tolist())
        return result

    def embed_query(self, text: str) -> list:
        return self.embed_documents([text])[0]


class MockLLM:
    """Mock LLM for demonstration."""
    def invoke(self, messages, **kwargs):
        if isinstance(messages, list):
            content = " ".join(
                m.content if hasattr(m, 'content') else str(m)
                for m in messages
            )
        else:
            content = str(messages)

        content_lower = content.lower()

        # Generate contextual mock responses
        if "langchain" in content_lower:
            response = (
                "Based on the provided context, LangChain is a framework for "
                "building LLM applications. It provides abstractions for chains, "
                "memory, and retrieval. [Source: langchain_overview.txt, p.1]"
            )
        elif "rag" in content_lower or "retrieval" in content_lower:
            response = (
                "RAG (Retrieval-Augmented Generation) combines document retrieval "
                "with LLM generation to provide accurate, grounded responses. "
                "[Source: rag_explained.txt, p.1]"
            )
        elif "vector" in content_lower:
            response = (
                "Vector databases store embeddings and enable semantic search. "
                "Popular options include Chroma, Pinecone, and FAISS. "
                "[Source: vector_databases.txt, p.2]"
            )
        else:
            response = (
                "Based on the context provided, I can answer your question. "
                "The information in the documents addresses this topic comprehensively."
            )

        return AIMessage(content=response)

    def stream(self, messages, **kwargs):
        response = self.invoke(messages)
        for word in response.content.split():
            yield AIMessage(content=word + " ")


class PDFChatbot:
    """
    Production-quality PDF chatbot with full LangChain integration.

    Architecture:
    1. Document ingestion: Load → Parse → Chunk → Embed → Index
    2. Conversation: Remember history → Reformulate query → Retrieve → Generate
    3. Quality: Citations → Source tracking → Relevance scoring
    """

    def __init__(self, llm=None, embeddings=None,
                  chunk_size: int = 400, chunk_overlap: int = 60,
                  top_k: int = 3, memory_window: int = 5):
        self.llm        = llm or MockLLM()
        self.embeddings = embeddings or MockEmbeddings()
        self.top_k      = top_k

        # Document processing
        self.splitter = RecursiveCharacterTextSplitter(
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
            separators=["\n\n", "\n", ". ", "! ", "? ", " ", ""]
        )

        # Storage
        self.documents    = []
        self.doc_embeds   = None
        self.source_index = defaultdict(list)   # source → chunk indices

        # Conversation memory
        self.conversation_history = []
        self.memory_window        = memory_window

        # Statistics
        self.stats = defaultdict(int)

    # ─── Ingestion ─────────────────────────────────────────────

    def load_text_as_pdf(self, content: str,
                          source: str = "document.pdf") -> int:
        """
        Load text content as a simulated PDF document.
        In production: replace with PyPDFLoader(path).load().
        """
        raw_doc = Document(
            page_content=content,
            metadata={"source": source, "type": "pdf"}
        )
        return self.add_documents([raw_doc])

    def add_documents(self, documents: list) -> int:
        """
        Process and index documents.
        Returns number of chunks created.
        """
        # Split into chunks
        chunks = self.splitter.split_documents(documents)

        # Embed chunks
        texts      = [c.page_content for c in chunks]
        embeddings = self.embeddings.embed_documents(texts)

        # Store
        start_idx = len(self.documents)
        for i, (chunk, emb) in enumerate(zip(chunks, embeddings)):
            self.documents.append({
                "doc":       chunk,
                "embedding": emb,
                "id":        start_idx + i
            })
            source = chunk.metadata.get("source", "unknown")
            self.source_index[source].append(start_idx + i)

        # Rebuild embedding matrix
        self.doc_embeds = np.array([
            d["embedding"] for d in self.documents
        ], dtype=np.float32)

        self.stats["total_chunks"] += len(chunks)
        self.stats["total_documents"] += len(documents)

        print(f"  Indexed {len(chunks)} chunks from {len(documents)} document(s)")
        return len(chunks)

    # ─── Retrieval ─────────────────────────────────────────────

    def retrieve(self, query: str, k: int = None) -> List[Document]:
        """Semantic retrieval using cosine similarity."""
        if self.doc_embeds is None or len(self.documents) == 0:
            return []

        k = k or self.top_k
        query_emb = np.array(
            self.embeddings.embed_query(query),
            dtype=np.float32
        )
        scores    = self.doc_embeds @ query_emb
        top_k_idx = np.argsort(scores)[-k:][::-1]

        results = []
        for idx in top_k_idx:
            doc = self.documents[idx]["doc"]
            doc.metadata["retrieval_score"] = float(scores[idx])
            results.append(doc)

        self.stats["total_retrievals"] += 1
        return results

    def _reformulate_query(self, question: str) -> str:
        """
        Reformulate follow-up questions into standalone questions.
        Uses conversation history to resolve references.
        """
        if not self.conversation_history:
            return question   # No history → use as-is

        # Only reformulate if question seems context-dependent
        context_words = ["it", "that", "this", "they", "them", "these",
                          "those", "he", "she", "we", "also", "else",
                          "more", "further", "additionally", "above"]
        words = question.lower().split()

        if not any(w in context_words for w in words):
            return question   # Independent question → no reformulation needed

        # Build reformulation prompt
        recent_history = self.conversation_history[-4:]
        history_str = "\n".join([
            f"{'Human' if isinstance(m, HumanMessage) else 'AI'}: {m.content}"
            for m in recent_history
        ])

        reformulate_prompt = [
            SystemMessage(content=(
                "Rewrite the follow-up question as a standalone question "
                "using the conversation context. Return ONLY the question, "
                "nothing else."
            )),
            HumanMessage(content=(
                f"Conversation:\n{history_str}\n\n"
                f"Follow-up: {question}\n\n"
                f"Standalone question:"
            ))
        ]

        result = self.llm.invoke(reformulate_prompt)
        reformulated = result.content.strip()

        if reformulated and len(reformulated) > 5:
            return reformulated
        return question

    # ─── Generation ────────────────────────────────────────────

    def _format_context(self, docs: list) -> tuple:
        """Format retrieved docs for prompt and extract citation info."""
        context_parts = []
        citations     = []

        for i, doc in enumerate(docs, 1):
            source  = doc.metadata.get("source", "unknown")
            page    = doc.metadata.get("page", "?")
            score   = doc.metadata.get("retrieval_score", 0)

            context_parts.append(
                f"[{i}] {doc.page_content}"
            )
            citations.append({
                "ref":    f"[{i}]",
                "source": source,
                "page":   page,
                "score":  round(score, 3)
            })

        return "\n\n".join(context_parts), citations

    def _build_answer_prompt(self, context: str,
                              question: str) -> list:
        """Build the final answer prompt with context and history."""
        system_msg = SystemMessage(content=(
            "You are a helpful assistant that answers questions based on "
            "the provided document context. Always cite your sources using "
            "[N] notation. If the context does not contain enough information "
            "to answer, say so explicitly.\n\n"
            f"DOCUMENT CONTEXT:\n{context}"
        ))

        messages = [system_msg]

        # Add recent conversation history
        recent = self.conversation_history[-self.memory_window * 2:]
        messages.extend(recent)

        messages.append(HumanMessage(content=question))
        return messages

    def chat(self, question: str,
              stream: bool = False) -> dict:
        """
        Main chat method — the complete conversational RAG pipeline.
        """
        if not self.documents:
            return {
                "answer":    "No documents loaded. Please add documents first.",
                "citations": [],
                "query":     question
            }

        # Step 1: Reformulate if needed
        standalone_query = self._reformulate_query(question)

        # Step 2: Retrieve relevant chunks
        docs    = self.retrieve(standalone_query, k=self.top_k)
        context, citations = self._format_context(docs)

        # Step 3: Generate answer
        messages = self._build_answer_prompt(context, question)

        if stream:
            print("  AI: ", end="", flush=True)
            full_response = ""
            for chunk in self.llm.stream(messages):
                word = chunk.content
                print(word, end="", flush=True)
                full_response += word
            print()
            answer = full_response.strip()
        else:
            response = self.llm.invoke(messages)
            answer   = response.content

        # Step 4: Update memory
        self.conversation_history.append(HumanMessage(content=question))
        self.conversation_history.append(AIMessage(content=answer))

        # Trim memory to window
        max_history = self.memory_window * 2
        if len(self.conversation_history) > max_history:
            self.conversation_history = self.conversation_history[-max_history:]

        self.stats["total_turns"] += 1

        return {
            "query":      question,
            "standalone": standalone_query if standalone_query != question else None,
            "answer":     answer,
            "citations":  citations,
            "docs_used":  len(docs)
        }

    def clear_history(self) -> None:
        """Reset conversation history."""
        self.conversation_history = []
        print("  Conversation history cleared.")

    def get_statistics(self) -> dict:
        return {
            "documents_indexed": self.stats["total_documents"],
            "chunks_indexed":    self.stats["total_chunks"],
            "total_turns":       self.stats["total_turns"],
            "retrievals":        self.stats["total_retrievals"],
            "memory_turns":      len(self.conversation_history) // 2,
            "sources_indexed":   len(self.source_index)
        }


# ─── Main Demo ─────────────────────────────────────────────────

def main():
    print("=" * 60)
    print("  PRODUCTION PDF CHATBOT")
    print("  (LangChain RAG with Memory and Citations)")
    print("=" * 60)

    # Initialize chatbot
    chatbot = PDFChatbot(
        chunk_size=300,
        chunk_overlap=50,
        top_k=3,
        memory_window=5
    )

    # Load documents
    print("\n[1] Loading documents...")
    chatbot.load_text_as_pdf(
        content=(
            "LangChain is a framework for developing applications powered by "
            "large language models (LLMs). It was created by Harrison Chase and "
            "released in October 2022. LangChain provides standardized interfaces "
            "for LLMs, prompt templates, output parsers, memory, document loaders, "
            "text splitters, vector stores, and retrievers. The LangChain Expression "
            "Language (LCEL) enables composing chains using the pipe operator."
        ),
        source="langchain_guide.pdf"
    )

    chatbot.load_text_as_pdf(
        content=(
            "Retrieval-Augmented Generation (RAG) enhances LLM responses by "
            "retrieving relevant documents from a knowledge base before generating "
            "an answer. RAG consists of an offline indexing phase (load, split, embed, "
            "store) and an online retrieval phase (embed query, search, augment, generate). "
            "RAG reduces hallucination and allows LLMs to access current information "
            "beyond their training cutoff. Hybrid RAG combines dense (semantic) and "
            "sparse (keyword) retrieval for best results."
        ),
        source="rag_paper.pdf"
    )

    chatbot.load_text_as_pdf(
        content=(
            "Vector databases store dense numerical embeddings and enable fast "
            "similarity search. Embeddings are generated by encoding text with "
            "models like text-embedding-3-large or all-MiniLM-L6-v2. "
            "Similarity is measured by cosine similarity or dot product. "
            "FAISS (Facebook AI Similarity Search) provides efficient local "
            "vector search. Chroma is a lightweight open-source vector database. "
            "Pinecone and Weaviate offer managed cloud vector search services."
        ),
        source="vector_db_overview.pdf"
    )

    # Run a conversation
    print("\n[2] Starting conversation...")
    print("=" * 60)

    conversation_turns = [
        "What is LangChain?",
        "Who created it and when?",
        "How does RAG work?",
        "What vector databases does it support?",
        "Can you summarize what I have learned so far?"
    ]

    for i, question in enumerate(conversation_turns, 1):
        print(f"\nTurn {i}:")
        print(f"  Human: {question}")

        result = chatbot.chat(question)

        if result.get("standalone") and result["standalone"] != question:
            print(f"  [Reformulated]: {result['standalone']}")

        print(f"  AI: {result['answer'][:150]}...")
        print(f"  Sources ({result['docs_used']} chunks retrieved):")
        for cit in result["citations"][:2]:
            print(f"    {cit['ref']} {cit['source']} (score: {cit['score']:.3f})")

    # Statistics
    print("\n[3] Session Statistics:")
    print("=" * 60)
    stats = chatbot.get_statistics()
    for key, val in stats.items():
        print(f"  {key:<25}: {val}")

    # Clear and start fresh
    print("\n[4] Clearing conversation history...")
    chatbot.clear_history()
    result = chatbot.chat("What is LangChain?")
    print(f"  New conversation: {result['answer'][:80]}...")

    print("\n✓ PDF Chatbot demonstration complete.")


if __name__ == "__main__":
    main()
```

### Chapter Summary

- LangChain is a framework for building LLM applications, providing standardized abstractions for prompts, models, output parsers, memory, document processing, and retrieval

- The four core LangChain packages are: langchain-core (interfaces), langchain (high-level components), langchain-openai (OpenAI integrations), and langchain-community (100+ third-party integrations)

- LCEL (LangChain Expression Language) uses the pipe operator (|) to compose chains. Every component implements the Runnable interface with invoke, batch, stream, and async variants — giving all chains streaming and async for free

- ChatPromptTemplate with MessagesPlaceholder is the standard for conversational prompts. PydanticOutputParser with a defined schema is the most robust approach to structured LLM output

- Memory comes in three main flavors: ConversationBufferMemory (stores everything, grows unbounded), ConversationBufferWindowMemory (keeps last k turns), and ConversationSummaryMemory (compresses old turns via LLM summarization)

- The RAG pipeline: Load → Split (RecursiveCharacterTextSplitter is the default) → Embed → Store in vector DB → Retrieve top-k by cosine similarity → Augment prompt → Generate

- Conversational RAG adds a query reformulation step: the follow-up question is condensed into a standalone question using conversation history before retrieval

- Hybrid retrieval (dense + BM25 with RRF fusion) consistently outperforms either method alone

- LangChain limitations: abstraction overhead, frequent API changes, complex debugging. Use plain API calls for simple tasks; use LlamaIndex for complex document indexing

### Cheat Sheet

```py
# Basic chain
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

llm   = ChatOpenAI(model="gpt-4o-mini", temperature=0)
chain = ChatPromptTemplate.from_messages([
    ("system", "You are helpful."),
    ("human", "{question}")
]) | llm | StrOutputParser()
result = chain.invoke({"question": "What is RAG?"})

# Structured output
from pydantic import BaseModel, Field
class MyOutput(BaseModel):
    answer: str = Field(description="The answer")
    confidence: float = Field(description="0 to 1")
from langchain_core.output_parsers import PydanticOutputParser
parser = PydanticOutputParser(pydantic_object=MyOutput)

# Parallel
from langchain_core.runnables import RunnableParallel
parallel = RunnableParallel({"sentiment": chain1, "summary": chain2})

# Memory
from langchain.memory import ConversationBufferWindowMemory
memory = ConversationBufferWindowMemory(k=5, return_messages=True)
history = memory.load_memory_variables({})["history"]
memory.save_context({"input": human}, {"output": ai})

# Document processing
from langchain.text_splitter import RecursiveCharacterTextSplitter
splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
chunks = splitter.split_documents(docs)

# RAG chain (LCEL)
rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt | llm | StrOutputParser()
)
answer = rag_chain.invoke("your question here")

# Error handling
chain.with_retry(stop_after_attempt=3)
chain.with_fallbacks([backup_chain])
```

### Revision Notes

- LCEL pipe: prompt | llm | parser — output of each = input of next

- All Runnables: invoke, batch, stream, ainvoke, abatch, astream

- RunnableParallel → simultaneous execution; RunnableBranch → conditional routing

- RunnablePassthrough → pass input unchanged; RunnableLambda → wrap any function

- Memory: Buffer (all history), Window (last k), Summary (compressed via LLM)

- RAG: Load → Split → Embed → Store; Query → Retrieve → Augment → Generate

- RecursiveCharacterTextSplitter: tries \n\n, \n, ., " ", then chars — recommended

- Retriever = interface; VectorStore = storage. store.as_retriever(search_kwargs={"k":3})

- Hybrid search: dense (semantic) + BM25 (keyword) + RRF fusion = best retrieval

- Conversational RAG: reformulate follow-up to standalone question BEFORE retrieval

- Never use ConversationBufferMemory for long conversations — use Window or Summary

- Always use fit_transform on train docs only; transform on test/new docs

### Further Reading

- LangChain Docs: https://python.langchain.com/docs

- LCEL Guide: https://python.langchain.com/docs/expression_language

- LangSmith (observability): https://docs.smith.langchain.com

- LangChain Templates: https://templates.langchain.com

- RAG from Scratch (LangChain YouTube): https://youtube.com/playlist?list=PLfaIDFEXuae2LXbO1_PKyVJiQ23ZztA0x

### Assignment

Build a multi-document research assistant using LangChain:

- Load at least 5 documents on a single topic (Wikipedia articles, PDFs, or web pages) using appropriate DocumentLoaders

- Process them with RecursiveCharacterTextSplitter (chunk_size=400, overlap=60) and store in a FAISS vector store

- Implement a conversational RAG chain with ConversationSummaryMemory (using the LLM to summarize older turns)

- Add hybrid retrieval: combine the FAISS dense retriever with a BM25 retriever using EnsembleRetriever and RRF weights [0.6, 0.4]

- Implement source citation: every answer must include which documents it drew from with relevance scores

- Build a query reformulation step that converts follow-up questions to standalone questions

- Add quality evaluation: after each answer, use a second LLM call to score faithfulness (0-1) — does the answer stay within the retrieved context?

- Expose the chatbot as a FastAPI endpoint with streaming support

CHECKPOINT: Current Position: Part 11 → Chapter 77 Complete Next: Part 11 → Chapter 78: LangGraph for Agent Workflows

Type "Continue" to proceed to Chapter 78.

## Part 11: Generative AI & LLM Engineering

