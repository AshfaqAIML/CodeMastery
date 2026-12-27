---
lesson_id: AGENTIC-AI-CH01-L25
title: "Chapter 25 — LangGraph Introduction – Building Stateful AI Workflows"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 27
order: 25
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-25-langgraph-introduction-building-stateful-ai-workflows"
---

**Summary.** Chapter 25 — LangGraph Introduction – Building Stateful AI Workflows
**Prerequisites.** None recorded.

---

# Chapter 25 — LangGraph Introduction – Building Stateful AI Workflows

Part V – LangChain

Beginner to Intermediate

Theory + Practical · Python · Estimated study time: 2–3 hours

## Prerequisites

Chapters 1–24, especially:

- AI agent architecture and lifecycle.

- Planning and reasoning.

- Tool calling and LangChain agents.

- Prompt templates and chains.

- Short-term and long-term memory.

- LangGraph checkpointers and conversation threads.

## Introduction

So far, you have learned how to build AI applications using prompts, chains, tools, agents, and memory.

But imagine building a more advanced AI assistant that performs the following tasks:

- Receives a user's request.

- Checks whether the request is valid.

- Creates a plan.

- Searches for information.

- Analyses the information.

- Checks whether the analysis is complete.

- Repeats the process if necessary.

- Requests human approval before taking an important action.

- Produces the final response.

A simple chain can connect predefined steps, but complex applications often need branching, loops, shared state, and checkpoints.

This is where LangGraph becomes useful.

LangGraph is a framework for building stateful, controllable workflows and agents. It represents an application as a graph containing nodes and connections between them.

You can use it to build workflows that:

- Execute tasks in a defined order.

- Choose different paths depending on conditions.

- Repeat tasks until a condition is satisfied.

- Maintain information throughout execution.

- Pause and wait for human approval.

- Save progress and resume later.

## Learning objectives

By the end of this chapter, you should be able to:

- Understand LangGraph and why it is useful.

- Differentiate LangChain and LangGraph.

- Understand graphs, nodes, edges, and state.

- Create a graph using StateGraph.

- Use START and END.

- Connect nodes using normal and conditional edges.

- Build workflows with loops.

- Compile and execute a graph.

- Integrate a language model into a graph.

- Understand checkpointing and human-in-the-loop workflows.

## What is LangGraph?

LangGraph is a framework for building stateful, multi-step AI applications.

It allows developers to define an application as a graph.

A graph consists of:

- Nodes: Individual tasks or operations.

- Edges: Connections that determine where execution goes next.

- State: Shared information that moves through the workflow.

- Conditional edges: Connections that select the next step based on a condition.

- Checkpoints: Saved execution state that can be restored later.

### Real-world example

Imagine an AI customer support system.

A customer reports:

I received a damaged laptop. I want a replacement.

The application needs to:

- Understand the complaint.

- Check the order.

- Verify the product's return eligibility.

- Decide whether to approve or reject the request.

- Ask a human to review exceptional cases.

- Generate a response.

The workflow can be represented as a graph.

Customer request

Validate request

Check order details

Determine eligibility

Eligible

Prepare replacement

Needs review

Human approval

Generate customer response

Unlike a simple linear workflow, this application can choose different paths depending on the order details.

## LangChain vs LangGraph

These two technologies are related, but they have different responsibilities.

LangChain provides components for building AI applications, including:

- Language model integrations.

- Prompt templates.

- Output parsers.

- Tools.

- Retrieval components.

- Agent interfaces.

LangGraph provides a way to organise complex workflows using state, nodes, edges, and execution control.

| Feature | LangChain | LangGraph |
| --- | --- | --- |
| Main purpose | Build AI application components | Orchestrate stateful workflows |
| Prompts | Yes | Can use LangChain prompts |
| Models | Yes | Can use LangChain models |
| Tools | Yes | Can execute tools in graph nodes |
| Workflow | Chains and agents | Graph-based workflows |
| Branching | Available through runnables | Conditional edges |
| Loops | Possible through agent execution | Explicit graph cycles |
| State persistence | Integrations available | Checkpointing |
| Human approval | Can be implemented | Supports interruption and resumption |

### When should you use each?

Use LangChain when:

- You need a simple prompt-and-model workflow.

- You want to connect a model to tools.

- You need reusable prompt templates.

- You want to build a straightforward AI application.

Use LangGraph when:

- Your application needs multiple workflow stages.

- You need conditional decisions.

- Your application needs loops.

- You want to pause and resume execution.

- You need explicit state management.

- You need human approval during execution.

Important: LangGraph does not replace LangChain. They can work together in the same application.

## Understanding the main components of LangGraph

Before writing code, understand its five fundamental components.

### Graph

A graph represents the complete workflow.

Example:

- START

- |

- v

- Validate Input

- |

- v

- Generate Plan

- |

- v

- Review Plan

- |

- v

- END

### Nodes

A node performs an individual task.

For example:

```python
def validate_input(state):
    return {"status": "valid"}
```

This function represents one node.

Other examples include:

- Searching a database.

- Calling a language model.

- Calculating a result.

- Checking permissions.

- Generating a report.

### Edges

An edge connects one node to another.

For example:

builder.add_edge("validate", "generate")

This tells LangGraph to execute `generate` after `validate`.

### State

State contains information shared between nodes.

For example:

```python
state = {
    "topic": "Machine Learning",
    "level": "beginner",
    "plan": "",
    "status": ""
}
```

A node reads the state and returns updates.

### Conditional edges

A conditional edge decides which node should execute next.

For example:

- def choose_next(state):

- if state["status"] == "approved":

- return "finish"

- return "revise"

The graph can now follow different paths depending on the state.

## Understanding StateGraph

`StateGraph` is the main graph-building interface used in this chapter.

Import it:

from langgraph.graph import StateGraph, START, END

Its basic structure is:

- builder = StateGraph(State)

- builder.add_node("node_one", function_one)

- builder.add_node("node_two", function_two)

- builder.add_edge(START, "node_one")

- builder.add_edge("node_one", "node_two")

- builder.add_edge("node_two", END)

- graph = builder.compile()

Let's understand each part.

| Component | Meaning |
| --- | --- |
| StateGraph(State) | Creates a graph builder using a state schema |
| add_node() | Adds a task to the graph |
| add_edge() | Connects nodes |
| START | Special entry point |
| END | Special finish point |
| compile() | Validates and prepares the graph for execution |
| invoke() | Executes the compiled graph |

A `StateGraph` is a builder, not the executable workflow. You must compile it before calling `invoke()` or other execution methods.

LangChain Reference+2

## Your first LangGraph application

Let's build a simple workflow that performs three tasks:

- Receives a student's name.

- Generates a greeting.

- Produces a final message.

### Step 1: Install LangGraph

pip install -U langgraph

### Step 2: Define the state

- from typing_extensions import TypedDict

- class StudentState(TypedDict):

- name: str

- greeting: str

- final_message: str

`TypedDict` defines the structure of the state.

Our state contains three fields:

- name

- greeting

- final_message

### Step 3: Create nodes

```python
def create_greeting(state: StudentState):
    greeting = f"Hello, {state['name']}!"

    return {
        "greeting": greeting
    }


def create_final_message(state: StudentState):
    message = (
        f"{state['greeting']} "
        "Welcome to your AI learning journey."
    )

    return {
        "final_message": message
    }
```

Each node receives the current state and returns a dictionary containing the updates.

Notice that the first node does not need to return every state field. It only returns the field it changes.

### Step 4: Build the graph

- from langgraph.graph import StateGraph, START, END

- builder = StateGraph(StudentState)

- builder.add_node("greeting", create_greeting)

- builder.add_node("final_message", create_final_message)

- builder.add_edge(START, "greeting")

- builder.add_edge("greeting", "final_message")

- builder.add_edge("final_message", END)

- graph = builder.compile()

### Step 5: Execute the graph

```python
result = graph.invoke({
    "name": "Ali",
    "greeting": "",
    "final_message": ""
})

print(result)
```

Expected result:

```python
{
    "name": "Ali",
    "greeting": "Hello, Ali!",
    "final_message": (
        "Hello, Ali! Welcome to your AI learning journey."
    )
}
```

Your first graph

START

greeting node

Creates the greeting.

final_message node

Creates the final message.

END

You have now created and executed your first LangGraph workflow.

## Understanding how state moves through nodes

State is one of the most important concepts in LangGraph.

Consider this example:

```python
state = {
    "name": "Ali",
    "greeting": "",
    "final_message": ""
}
```

When the first node executes:

```python
def create_greeting(state):
    return {
        "greeting": f"Hello, {state['name']}!"
    }
```

It returns:

```python
{
    "greeting": "Hello, Ali!"
}
```

LangGraph applies this update to the existing state.

The state now contains:

```python
{
    "name": "Ali",
    "greeting": "Hello, Ali!",
    "final_message": ""
}
```

The next node receives the updated state.

### State update process

Initial state

```python
{
    "name": "Ali",
    "greeting": "",
    "final_message": ""
}
```

After greeting node

```python
{
    "name": "Ali",
    "greeting": "Hello, Ali!",
    "final_message": ""
}
```

After final message node

```python
{
    "name": "Ali",
    "greeting": "Hello, Ali!",
    "final_message": "Hello, Ali! Welcome..."
}

```
### Why do nodes return partial state?

Imagine your application has 20 state fields.

A node that calculates a total price might only need to update one field:

```python
def calculate_total(state):
    total = state["price"] * state["quantity"]

    return {
        "total": total
    }
```

It does not need to return all 20 fields.

This makes each node focused on its own responsibility.

## Conditional edges – Making decisions in a graph

So far, our graph follows a fixed sequence.

But real applications need decisions.

Consider a student learning platform.

The application receives a quiz score:

- Score of 80 or higher: move to the next lesson.

- Score below 80: recommend revision.

This requires conditional routing.

### Step 1: Define the state

- from typing_extensions import TypedDict

- class QuizState(TypedDict):

- student: str

- score: int

- result: str

### Step 2: Create nodes

```python
def evaluate_quiz(state: QuizState):

    score = state["score"]

    if score >= 80:
        return {"result": "passed"}

    return {"result": "failed"}


def next_lesson(state: QuizState):
    return {
        "result": "Congratulations! Move to the next lesson."
    }


def revision_lesson(state: QuizState):
    return {
        "result": "Please revise the previous lesson."
    }

```
### Step 3: Create a routing function

- def route_result(state: QuizState):

- if state["result"] == "passed":

- return "next_lesson"

- return "revision_lesson"

This function determines which node should run next.

### Step 4: Build the graph

```python
from langgraph.graph import StateGraph, START, END

builder = StateGraph(QuizState)

builder.add_node("evaluate", evaluate_quiz)
builder.add_node("next_lesson", next_lesson)
builder.add_node("revision_lesson", revision_lesson)

builder.add_edge(START, "evaluate")

builder.add_conditional_edges(
    "evaluate",
    route_result,
    {
        "next_lesson": "next_lesson",
        "revision_lesson": "revision_lesson"
    }
)

builder.add_edge("next_lesson", END)
builder.add_edge("revision_lesson", END)

graph = builder.compile()

```
### Step 5: Test both paths

First student:

```python
result = graph.invoke({
    "student": "Ali",
    "score": 90,
    "result": ""
})

print(result["result"])
```

**Output:**

```text
Congratulations! Move to the next lesson.
```

Second student:

```python
result = graph.invoke({
    "student": "Ahmed",
    "score": 55,
    "result": ""
})

print(result["result"])
```

**Output:**

```text
Please revise the previous lesson.
```

### Architecture

START

Evaluate quiz

Conditional routing

Passed

Next lesson

END

Failed

Revision lesson

END

The important method is:

builder.add_conditional_edges()

It allows a graph to select its next node based on a routing function.

LangChain Reference+1

## Loops and cycles in LangGraph

A normal chain usually follows a predefined sequence.

But sometimes an AI application needs to repeat a task.

For example, imagine an AI lesson generator:

- Generate a lesson.

- Review the lesson.

- If the lesson is incomplete, revise it.

- Review it again.

- Stop when it meets the required standard or reaches a retry limit.

This is a loop.

### Workflow diagram

START

Generate lesson

Review lesson

Is it acceptable?

Yes

Finish

END

No

Revise lesson

Return to review

### Python implementation

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END


class LessonState(TypedDict):
    topic: str
    lesson: str
    attempts: int
    quality: int
    status: str


def generate_lesson(state: LessonState):

    lesson = (
        f"Introduction to {state['topic']}. "
        "This lesson explains the important concepts "
        "with practical examples."
    )

    return {
        "lesson": lesson,
        "attempts": state["attempts"] + 1
    }


def review_lesson(state: LessonState):

    # Demonstration score, not a real content evaluation.
    quality = min(60 + state["attempts"] * 20, 100)

    return {
        "quality": quality
    }


def route_lesson(state: LessonState):

    if state["quality"] >= 80:
        return "finish"

    if state["attempts"] >= 3:
        return "finish"

    return "revise"


def revise_lesson(state: LessonState):

    improved = (
        state["lesson"]
        + " Additional explanations and examples."
    )

    return {
        "lesson": improved
    }


builder = StateGraph(LessonState)

builder.add_node("generate", generate_lesson)
builder.add_node("review", review_lesson)
builder.add_node("revise", revise_lesson)

builder.add_edge(START, "generate")
builder.add_edge("generate", "review")

builder.add_conditional_edges(
    "review",
    route_lesson,
    {
        "revise": "revise",
        "finish": END
    }
)

builder.add_edge("revise", "review")

graph = builder.compile()

result = graph.invoke({
    "topic": "Neural Networks",
    "lesson": "",
    "attempts": 0,
    "quality": 0,
    "status": "in_progress"
})

print(result)

```
### What happened?

- The graph generated a lesson.

- The review node calculated a demonstration quality score.

- The routing function checked the score.

- If the score was below 80, the lesson was revised.

- The review was repeated.

- The workflow stopped when the score reached 80 or the retry limit was reached.

The score in this example is deliberately simulated. In a real application, the review node could use a rubric, deterministic validation rules, or a separate model to assess the lesson.

Important: Always design a stopping condition for loops. An unlimited loop can waste time, consume API credits, and prevent the workflow from finishing.

## Reducers – Managing multiple state updates

Now let's learn a slightly more advanced concept.

Suppose two nodes generate separate pieces of information:

```text
Node A → ["Python", "Java"]

Node B → ["C++", "SQL"]
```

You want to combine both results into one list:

["Python", "Java", "C++", "SQL"]

A reducer controls how multiple updates to the same state field are combined.

### Example using operator.add

```python
import operator

from typing import Annotated
from typing_extensions import TypedDict

class ResearchState(TypedDict):
    topics: Annotated[list[str], operator.add]
```

Here, `operator.add` acts as a reducer for the `topics` field.

It combines list updates instead of replacing the previous list.

For example:

- old_value = ["Python", "Java"]

- new_value = ["C++", "SQL"]

- combined = operator.add(old_value, new_value)

- print(combined)

**Output:**

```text
["Python", "Java", "C++", "SQL"]
```

### Why are reducers useful?

Reducers are particularly important when:

- Multiple nodes contribute to the same field.

- Parallel tasks produce separate results.

- An agent accumulates messages.

- A research workflow gathers information from multiple sources.

Without an appropriate reducer, concurrent updates to the same state key may conflict.

LangGraph also provides `add_messages` for managing conversation messages.

- from typing import Annotated

- from typing_extensions import TypedDict

- from langchain_core.messages import AnyMessage

- from langgraph.graph import add_messages

- class ChatState(TypedDict):

- messages: Annotated[list[AnyMessage], add_messages]

This is useful for building conversational workflows.

Reducers are defined as part of the state schema.

LangChain Reference+2

## Integrating an LLM into a LangGraph workflow

So far, we have used Python functions to demonstrate graph execution.

Now let's connect a real language model.

We will build a simple AI lesson generator.

The workflow will:

- Receive a topic.

- Generate a lesson outline.

- Write a lesson based on the outline.

- Return the final result.

### Step 1: Install dependencies

pip install -U langgraph langchain-core langchain-openai python-dotenv

### Step 2: Configure the model

Create `.env`:

- OPENAI_API_KEY=your_api_key_here

- OPENAI_MODEL=your_supported_model_name

Create `config.py`:

```python
import os
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()

model = ChatOpenAI(
    model=os.environ["OPENAI_MODEL"],
    use_responses_api=True
)

```
### Step 3: Define the graph state

- from typing_extensions import TypedDict

- class LessonState(TypedDict):

- topic: str

- level: str

- outline: str

- lesson: str

### Step 4: Create the nodes
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from config import model

parser = StrOutputParser()

outline_prompt = ChatPromptTemplate.from_template("""
Create a structured outline for a lesson about {topic}.

Student level: {level}

Include 5 main headings.
""")

lesson_prompt = ChatPromptTemplate.from_template("""
Write an educational lesson about {topic}.

Student level: {level}

Use this outline:

{outline}

Explain each heading with simple language
and practical examples.
""")

outline_chain = outline_prompt | model | parser
lesson_chain = lesson_prompt | model | parser


def generate_outline(state: LessonState):

    outline = outline_chain.invoke({
        "topic": state["topic"],
        "level": state["level"]
    })

    return {
        "outline": outline
    }


def generate_lesson(state: LessonState):

    lesson = lesson_chain.invoke({
        "topic": state["topic"],
        "level": state["level"],
        "outline": state["outline"]
    })

    return {
        "lesson": lesson
    }

### Step 5: Build the graph

- from langgraph.graph import StateGraph, START, END

- builder = StateGraph(LessonState)

- builder.add_node("outline", generate_outline)

- builder.add_node("lesson", generate_lesson)

- builder.add_edge(START, "outline")

- builder.add_edge("outline", "lesson")

- builder.add_edge("lesson", END)

- graph = builder.compile()

### Step 6: Execute the workflow
result = graph.invoke({
    "topic": "Machine Learning",
    "level": "beginner",
    "outline": "",
    "lesson": ""
})

print("LESSON OUTLINE")
print(result["outline"])

print("\nCOMPLETE LESSON")
print(result["lesson"])

### What did you build?

You have connected a language model to a graph workflow.

User input

Machine Learning

Outline node

ChatPromptTemplate + LLM

Lesson node

ChatPromptTemplate + LLM

Generated educational lesson

The important point is that LangGraph controls the workflow, while LangChain components perform the individual AI tasks.

## Streaming and asynchronous execution

Compiled LangGraph workflows support execution methods similar to the runnable methods you learned in Chapter 22.

| Method | Purpose |
| --- | --- |
| invoke() | Execute one workflow |
| ainvoke() | Execute asynchronously |
| stream() | Receive workflow updates progressively |
| astream() | Receive updates asynchronously |
| batch() | Process multiple inputs |

### Using stream()

```python
for update in graph.stream(
    {
        "topic": "Deep Learning",
        "level": "beginner",
        "outline": "",
        "lesson": ""
    },
    stream_mode="updates"
):
    print(update)
```

With `stream_mode="updates"`, you can observe updates from individual nodes as the graph executes.

For example:

```python
{'outline': {'outline': '...'}}
{'lesson': {'lesson': '...'}}
```

This is useful for monitoring long-running workflows.

### Using ainvoke()

```python
import asyncio

async def main():

    result = await graph.ainvoke({
        "topic": "Artificial Intelligence",
        "level": "beginner",
        "outline": "",
        "lesson": ""
    })

    print(result["lesson"])


asyncio.run(main())
```

This is useful when integrating LangGraph into asynchronous web applications.

## Checkpointing in LangGraph

You studied memory and checkpointers in Chapter 24.

Now let's understand how checkpointing works with a graph.

A checkpointer saves the graph's state at execution checkpoints.

This allows applications to:

- Resume a conversation.

- Recover saved state.

- Continue an interrupted workflow.

- Inspect previous execution states.

- Support human approval processes.

### Example using InMemorySaver

- from langgraph.checkpoint.memory import InMemorySaver

- checkpointer = InMemorySaver()

- graph = builder.compile(

- checkpointer=checkpointer

- )

Now invoke the graph with a thread ID:

```python
config = {
    "configurable": {
        "thread_id": "lesson_001"
    }
}

result = graph.invoke(
    {
        "topic": "Neural Networks",
        "level": "beginner",
        "outline": "",
        "lesson": ""
    },
    config=config
)
```

The checkpointer associates saved state with `lesson_001`.

If you invoke the same graph again using the same thread ID, the workflow can access its saved checkpoint state.

Important: Reusing a thread ID does not mean every new invocation automatically repeats the previous workflow. The new input and graph design determine what executes. A new thread ID is appropriate for an independent execution.

For persistent production storage, configure a suitable database-backed checkpointer instead of `InMemorySaver`.

LangChain Reference+1

## Human-in-the-loop workflows

One of the most useful LangGraph features is the ability to pause a workflow and wait for human input.

Imagine an AI assistant preparing a customer refund.

The agent should not automatically process every refund.

Instead:

- The agent receives a refund request.

- It checks the order.

- It prepares a refund recommendation.

- The workflow pauses.

- A human approves or rejects the recommendation.

- The workflow continues based on the decision.

### Human approval architecture

Refund request

Validate order

Prepare refund recommendation

Pause for human approval

Approved

Continue

Rejected

Cancel

### Implementing an approval interruption

LangGraph provides `interrupt()` and `Command` for pausing and resuming workflows.

```python
from typing_extensions import TypedDict

from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import interrupt, Command


class ApprovalState(TypedDict):
    refund_amount: float
    approved: bool


def prepare_request(state: ApprovalState):
    print(
        f"Refund request prepared: ₹{state['refund_amount']}"
    )

    return {}


def approval_node(state: ApprovalState):

    decision = interrupt({
        "message": "Approve this refund?",
        "refund_amount": state["refund_amount"]
    })

    return {
        "approved": bool(decision)
    }


def process_refund(state: ApprovalState):

    if state["approved"]:
        return {"approved": True}

    return {"approved": False}


builder = StateGraph(ApprovalState)

builder.add_node("prepare", prepare_request)
builder.add_node("approval", approval_node)
builder.add_node("process", process_refund)

builder.add_edge(START, "prepare")
builder.add_edge("prepare", "approval")
builder.add_edge("approval", "process")
builder.add_edge("process", END)

graph = builder.compile(
    checkpointer=InMemorySaver()
)
```

Start the workflow:

```python
config = {
    "configurable": {
        "thread_id": "refund_001"
    }
}

result = graph.invoke(
    {
        "refund_amount": 2500,
        "approved": False
    },
    config=config
)

print(result)
```

The workflow pauses at the approval node and exposes the interruption information.

Resume it after a human decision:

- result = graph.invoke(

- Command(resume=True),

- config=config

- )

- print(result)

To reject instead:

- result = graph.invoke(

- Command(resume=False),

- config=config

- )

In a real application, the approval value would come from a secure user interface, after authenticating and authorising the reviewer.

Important: `interrupt()` requires a checkpointer and a stable thread ID. When resuming, LangGraph restarts the interrupted node from its beginning, so avoid performing irreversible actions before the interruption. The approval example only records a decision; it does not execute an actual payment or refund.

LangChain Reference+1

## Practical project: AI Data Analysis Workflow using LangGraph

Chapter project

Let's build a small data analysis workflow that demonstrates how LangGraph can organise a real-world task.

### Project objective

Create an AI-powered sales analysis workflow that:

- Receives sales data.

- Validates the data.

- Calculates important statistics.

- Generates a business report.

- Returns the final result.

### Project architecture

- Sales Data

- |

- v

- Validate Data

- |

- v

- Analyse Sales

- |

- v

- Generate Report

- |

- v

- Final Output

### Project structure

```text
langgraph_sales_analysis/
│
├── main.py
├── requirements.txt
└── sales.csv

```
### Step 1: Install dependencies

pip install -U langgraph pandas

For this first version, we will use deterministic Python operations. You can add an LLM after understanding the workflow.

### Step 2: Create sales.csv

- product,quantity,price

- Laptop,5,55000

- Keyboard,20,1500

- Mouse,35,700

- Monitor,8,12000

### Step 3: Create main.py

```python
import pandas as pd

from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END


# Define workflow state
class SalesState(TypedDict):
    file_path: str
    data: pd.DataFrame
    total_revenue: float
    best_product: str
    report: str
    status: str


# Node 1: Validate data
def validate_data(state: SalesState):

    data = pd.read_csv(state["file_path"])

    required_columns = [
        "product",
        "quantity",
        "price"
    ]

    for column in required_columns:
        if column not in data.columns:
            raise ValueError(
                f"Missing required column: {column}"
            )

    if data.empty:
        raise ValueError("Sales file is empty.")

    if data[["quantity", "price"]].isna().any().any():
        raise ValueError("Missing numerical values.")

    if (data["quantity"] < 0).any():
        raise ValueError("Invalid quantity.")

    if (data["price"] < 0).any():
        raise ValueError("Invalid price.")

    return {
        "data": data,
        "status": "validated"
    }


# Node 2: Analyse sales
def analyse_sales(state: SalesState):

    data = state["data"].copy()

    data["revenue"] = (
        data["quantity"] * data["price"]
    )

    total_revenue = data["revenue"].sum()

    best_product = (
        data.groupby("product")["revenue"]
        .sum()
        .idxmax()
    )

    return {
        "total_revenue": float(total_revenue),
        "best_product": best_product,
        "data": data,
        "status": "analysed"
    }


# Node 3: Generate report
def generate_report(state: SalesState):

    report = f"""
    SALES ANALYSIS REPORT

    Total Revenue:
    ₹{state['total_revenue']:,.2f}

    Best Performing Product:
    {state['best_product']}

    Analysis Status:
    {state['status']}
    """

    return {
        "report": report,
        "status": "completed"
    }


# Build graph
builder = StateGraph(SalesState)

builder.add_node("validate", validate_data)
builder.add_node("analyse", analyse_sales)
builder.add_node("report", generate_report)

builder.add_edge(START, "validate")
builder.add_edge("validate", "analyse")
builder.add_edge("analyse", "report")
builder.add_edge("report", END)

graph = builder.compile()


# Execute
result = graph.invoke({
    "file_path": "sales.csv",
    "data": pd.DataFrame(),
    "total_revenue": 0.0,
    "best_product": "",
    "report": "",
    "status": "started"
})

print(result["report"])

```
### Step 4: Run the project

python main.py

Expected output:

- SALES ANALYSIS REPORT

- Total Revenue:

- ₹427,000.00

- Best Performing Product:

- Laptop

- Analysis Status:

- analysed

### Step 5: Understand what you built

| Node | Responsibility |
| --- | --- |
| validate_data | Checks the sales dataset |
| analyse_sales | Calculates revenue and identifies the best product |
| generate_report | Creates the final report |
| StateGraph | Defines the workflow |
| compile() | Prepares the executable graph |
| invoke() | Executes the workflow |

This is a deterministic graph-based data analysis workflow, not yet an autonomous AI agent. You can later add an LLM node to explain the findings, and tool nodes to query databases or generate visualisations.

## Common mistakes when using LangGraph

| Mistake | Why it is a problem | Solution |
| --- | --- | --- |
| Forgetting to compile | Builder cannot be invoked directly | Call compile() |
| Incorrect state keys | Nodes may fail when accessing missing fields | Define a clear state schema |
| Incorrect edges | Workflow may follow the wrong path | Check node connections |
| Returning invalid updates | Graph cannot apply them correctly | Return a dictionary of state updates |
| Missing conditional routes | Graph may not know where to go | Define valid route mappings |
| Creating unlimited loops | Workflow may never finish | Add stopping conditions |
| Incorrect reducers | State updates may overwrite each other | Select appropriate reducers |
| Using temporary storage in production | State is lost on restart | Use persistent checkpointers |
| Performing sensitive actions before approval | Interruptions may cause repeated side effects | Separate preparation and execution |

## Best practices

- Keep each node responsible for one task.

- Use meaningful node names.

- Define your state schema before building the graph.

- Use conditional edges for decisions.

- Use loops only when they provide real value.

- Always define a stopping condition.

- Use reducers when multiple updates must be combined.

- Use persistent checkpointers for production.

- Add logging and error handling.

- Validate model-generated results.

- Require human approval for sensitive operations.

- Test individual nodes before testing the entire graph.

## Chapter summary

You have now learned the fundamentals of LangGraph.

| Concept | Meaning |
| --- | --- |
| LangGraph | Framework for stateful AI workflows |
| Graph | Complete workflow structure |
| Node | Individual task |
| Edge | Connection between nodes |
| State | Shared workflow information |
| StateGraph | Graph builder |
| START | Entry point |
| END | Finish point |
| add_node() | Adds a node |
| add_edge() | Connects nodes |
| add_conditional_edges() | Enables decision-based routing |
| Reducer | Controls how state updates are combined |
| compile() | Creates an executable graph |
| invoke() | Executes a graph |
| Checkpointer | Saves execution state |
| interrupt() | Pauses a workflow |
| Command | Controls workflow resumption |

### The most important difference

A simple chain generally follows a predefined sequence.

A LangGraph workflow can contain:

- Multiple paths.

- Conditional decisions.

- Repeated execution.

- Shared state.

- Checkpointing.

- Human approval.

This makes LangGraph particularly useful for complex AI applications.

## Knowledge check

Chapter 25 quiz

0/8 answered

1. What is LangGraph primarily used for?

Creating static websites

Building stateful AI workflows

Training neural networks

Managing CSS

2. What is a node?

A database password

An individual task in a graph

An API key

A vector embedding

3. What does StateGraph define?

The structure of a graph workflow

A Python database

A language model

A frontend component

4. What is the purpose of conditional edges?

Store messages

Select the next node based on a condition

Train a model

Create a database

5. What does compile() do?

Deletes the graph

Creates an executable graph

Generates a prompt

Installs dependencies

6. What is a reducer?

A function that controls how state updates are combined

A database backup

A prompt template

An API authentication method

7. Why are loops useful in LangGraph?

To repeat tasks when necessary

To remove all nodes

To disable state

To replace Python

8. Which feature pauses a graph for human input?

StrOutputParser

RunnableParallel

interrupt()

PromptTemplate

Submit answers

## Practical coding assignment

Your assignment

Build a LangGraph AI Research Assistant.

Your application should:

- Accept a research topic.

- Validate the topic.

- Generate a research plan.

- Gather information using one or more tools.

- Analyse the collected information.

- Check whether enough information is available.

- Repeat research if necessary, with a maximum retry limit.

- Generate a final report.

- Save the workflow state using a checkpointer.

Additional challenge: Add a human approval step before publishing or exporting the final report.

## Completion checklist

My learning progress

## 0%

I understand LangGraph and its purpose.

I understand LangChain vs LangGraph.

I can define a graph using StateGraph.

I understand nodes, edges and state.

I can use START and END.

I can implement conditional routing.

I can build loops with stopping conditions.

I understand reducers.

I can integrate an LLM into a graph.

I understand checkpointing and human approval.

I have built the Sales Analysis Workflow.

## Further reading

## Part V completed

Milestone completed

You have completed all five chapters of Part V – LangChain.

## Part V – LangChain

- Chapter 21: LangChain Basics

Completed

- Chapter 22: Prompts and Chains

Completed

- Chapter 23: Tools and Agents

Completed

- Chapter 24: Memory in LangChain

Completed

- Chapter 25: LangGraph Introduction

Completed

You should now understand:

- How to build reusable AI chains.

- How to connect tools to AI agents.

- How to maintain conversation memory.

- How to design graph-based workflows.

- How to implement conditional decisions and loops.

- How to pause workflows for human approval.

## Next chapter preview

Chapter 26 · Part VI

# What is RAG? – Retrieval-Augmented Generation Explained

You will begin learning how to build AI systems that answer questions using external documents and private knowledge bases.

Topics include:

- What is Retrieval-Augmented Generation?

- Why do LLMs need external knowledge?

- LLM knowledge limitations and hallucinations.

- RAG architecture.

- Document loading.

- Text splitting and chunking.

- Embeddings and vector databases.

- Retrieval and generation.

- Building your first basic RAG application.

Estimated study time: 2–3 hours

Type `next` to begin Chapter 26 – What is RAG?

