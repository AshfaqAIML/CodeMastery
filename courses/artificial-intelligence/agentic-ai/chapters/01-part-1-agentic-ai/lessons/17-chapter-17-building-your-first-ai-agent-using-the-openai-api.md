---
lesson_id: AGENTIC-AI-CH01-L17
title: "Chapter 17 — Building Your First AI Agent Using the OpenAI API"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 17
order: 17
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-17-building-your-first-ai-agent-using-the-openai-api"
---

**Summary.** Chapter 17 — Building Your First AI Agent Using the OpenAI API
**Prerequisites.** None recorded.

---

# Chapter 17 — Building Your First AI Agent Using the OpenAI API

Beginner to Intermediate

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisite: Chapters 1–16

## Introduction

In Chapter 16, you learned how to connect a Python application to an OpenAI model using the API.

You created an assistant that could receive a question and generate an answer.

But there is an important difference between an ordinary AI assistant and an AI agent.

Consider these two examples.

Example 1: Ordinary AI assistant

You ask:

"Calculate the total sales for this month."

The model explains how to calculate total sales. It does not actually access your sales database.

Example 2: AI agent

You ask:

"Calculate the total sales for this month and identify the best-selling product."

The agent can:

- Understand your objective.

- Decide which information it needs.

- Call a sales database tool.

- Retrieve the sales records.

- Calculate total sales.

- Identify the best-selling product.

- Present the results.

The second application does more than generate text. It uses tools to accomplish a task.

This is the foundation of agentic AI.

In this chapter, we will build our first practical AI agent using Python and the OpenAI Responses API.

## Learning objectives

By the end of this chapter, you should be able to:

- Understand the difference between an AI assistant and an AI agent.

- Design a basic agent architecture.

- Connect an LLM to Python functions.

- Define tools that an agent can use.

- Understand model-generated function calls.

- Execute tool calls safely.

- Return tool results to the model.

- Build an agent execution loop.

- Create a practical sales analysis agent.

## Understanding an AI agent

An AI agent is a system that uses an AI model to interpret a task, make decisions, interact with available tools, and work toward an objective.

An agent generally has these components:

| Component | Responsibility |
| --- | --- |
| LLM | Understands requests and decides what to do |
| Instructions | Define the agent's role and boundaries |
| Tools | Perform external operations |
| Memory/state | Maintains relevant information |
| Execution loop | Coordinates model and tool interactions |
| Evaluation | Checks whether the task is complete |

### Basic agent architecture

User Request

"Analyse this month's sales"

LLM – Decision Maker

Understands and plans the task

Tool Selection

Selects an appropriate function

Python Tool Execution

Retrieves and calculates sales data

LLM – Result Interpretation

Interprets the returned information

Final Answer

Presents the completed analysis

Notice that the LLM does not necessarily perform every operation itself.

It can request that your Python application execute a function and then use the result.

## Assistant vs AI agent

| Feature | Ordinary AI assistant | AI agent |
| --- | --- | --- |
| Answers questions | Yes | Yes |
| Uses external tools | Not necessarily | Can |
| Performs calculations | Can explain or calculate | Can delegate to tools |
| Retrieves external data | Not necessarily | Can |
| Multi-step tasks | Limited or manually guided | Can coordinate multiple steps |
| Evaluates task completion | Not necessarily | Can be designed to do so |

An important distinction: an application does not become a reliable agent simply because it calls an LLM. It needs a controlled mechanism for selecting tools, executing actions, observing results, and deciding when to stop.

## How an AI agent works

A basic agent follows this cycle:

- Receive: Accept a user task.

- Understand: Interpret the user's objective.

- Decide: Determine whether a tool is needed.

- Request: Ask the model to call an available tool.

- Execute: Run the selected Python function.

- Observe: Receive the tool result.

- Continue: Send the result back to the model.

- Respond: Return the final answer.

This cycle can repeat when the task requires multiple tools.

The OpenAI Responses API supports this pattern through function calling. Your application is responsible for executing the functions and returning their results.

OpenAI API+1

## Function calling: The foundation of tool-using agents

Before building our agent, we need to understand function calling.

Function calling allows a model to request that your application execute a particular function.

For example, imagine that you provide the model with this function:

- def calculate_total(a, b):

- return a + b

You also tell the model that a tool called `calculate_total` is available.

When the user asks:

"Calculate 250 + 450."

The model may request:

```python
{
  "name": "calculate_total",
  "arguments": {
    "a": 250,
    "b": 450
  }
}
```

Your Python application receives this request and executes the function.

The function returns:

700

Your application sends that result back to the model, which can then formulate the final response.

### Important: The model does not execute your Python function

This is one of the most important concepts in agent development.

The process is:

- The model decides which function to request.

- Your application receives the function name and arguments.

- Your application validates and executes the function.

- Your application returns the result to the model.

The model requests the action; your application controls its execution.

Function-calling workflow

- Send the request

Your application sends the user message and available tool definitions.

- Receive a function call

The model returns a function name and arguments.

- Execute the function

Python runs the corresponding function.

- Return the result

Your application sends the function output using its matching call ID.

- Generate the final answer

The model interprets the result and responds to the user.

This is the standard tool-calling pattern documented in the current OpenAI API guide.

OpenAI API+1

## Designing our first agent

We will create a Sales Analysis Agent.

Imagine a small shop that stores product sales information.

The shopkeeper wants to ask questions such as:

- What are my total sales?

- Which product sold the most?

- How many units were sold?

- Give me a sales summary.

Instead of manually calculating everything, our agent will use Python functions to retrieve and analyse the information.

### Project architecture

```text
sales_agent/
│
├── main.py
├── tools.py
├── data.py
├── .env
├── .gitignore
└── requirements.txt
```

We will initially use sample data. Later, you can replace it with a database, CSV file, or business management system.

## Step-by-step implementation

### Step 1: Create the project

- mkdir sales_agent

- cd sales_agent

- python -m venv venv

- venv\Scripts\activate

- pip install openai python-dotenv

Create the files shown in the project structure.

### Step 2: Prepare the sales data

Create `data.py`.

```python

sales_data = [
    {
        "product": "Laptop",
        "quantity": 5,
        "price": 50000
    },
    {
        "product": "Mouse",
        "quantity": 20,
        "price": 500
    },
    {
        "product": "Keyboard",
        "quantity": 10,
        "price": 1200
    },
    {
        "product": "Monitor",
        "quantity": 4,
        "price": 12000
    },
    {
        "product": "Laptop",
        "quantity": 3,
        "price": 50000
    }
]
```

This dataset contains five sales records.

Each record contains:

- Product name.

- Quantity sold.

- Price per unit.

For example, five laptops were sold at ₹50,000 each.

### Step 3: Create the agent's tools

Create `tools.py`.

```python

from data import sales_data


def get_total_sales():
    """Calculate total revenue from all sales."""

    total = sum(
        item["quantity"] * item["price"]
        for item in sales_data
    )

    return {
        "total_sales": total
    }


def get_top_product():
    """Find the product with the highest units sold."""

    product_quantities = {}

    for item in sales_data:

        product = item["product"]

        product_quantities[product] = (
            product_quantities.get(product, 0)
            + item["quantity"]
        )

    top_product = max(
        product_quantities,
        key=product_quantities.get
    )

    return {
        "product": top_product,
        "units_sold": product_quantities[top_product]
    }


def get_sales_summary():
    """Generate a summary of sales."""

    total_revenue = sum(
        item["quantity"] * item["price"]
        for item in sales_data
    )

    total_units = sum(
        item["quantity"]
        for item in sales_data
    )

    return {
        "total_revenue": total_revenue,
        "total_units": total_units,
        "number_of_records": len(sales_data)
    }
```

We have created three tools.

| Tool | Purpose |
| --- | --- |
| get_total_sales | Calculates total revenue |
| get_top_product | Finds the product with the highest quantity sold |
| get_sales_summary | Provides an overall sales summary |

These functions perform actual calculations using Python.

### Step 4: Define tools for the AI model

The model needs to know which functions are available and what they do.

We provide their definitions using JSON Schema.

Create `main.py` and begin with:

```python

import os
import json

from dotenv import load_dotenv
from openai import OpenAI

from tools import (
    get_total_sales,
    get_top_product,
    get_sales_summary
)

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

model = os.getenv("OPENAI_MODEL")

if not model:
    raise ValueError("OPENAI_MODEL is missing")


# Available tools
tools = [
    {
        "type": "function",
        "name": "get_total_sales",
        "description": "Calculate the total revenue from all sales.",
        "parameters": {
            "type": "object",
            "properties": {},
            "required": [],
            "additionalProperties": False
        },
        "strict": True
    },
    {
        "type": "function",
        "name": "get_top_product",
        "description": "Find the product with the highest quantity sold.",
        "parameters": {
            "type": "object",
            "properties": {},
            "required": [],
            "additionalProperties": False
        },
        "strict": True
    },
    {
        "type": "function",
        "name": "get_sales_summary",
        "description": "Calculate total revenue, total units and record count.",
        "parameters": {
            "type": "object",
            "properties": {},
            "required": [],
            "additionalProperties": False
        },
        "strict": True
    }
]
```

Notice that we have not supplied the actual Python function code to the model.

We have supplied descriptions and schemas that tell the model what the functions can do.

Your Python application already knows how to execute them.

### Step 5: Create a tool execution system

Now we need a mechanism that connects the model's requested function to the correct Python function.

Add the following code to `main.py`:

```python

# Function registry
available_functions = {
    "get_total_sales": get_total_sales,
    "get_top_product": get_top_product,
    "get_sales_summary": get_sales_summary
}


def execute_tool(function_name, arguments):

    function = available_functions.get(function_name)

    if function is None:
        raise ValueError("Unknown tool requested")

    # These tools currently accept no arguments.
    if arguments != {}:
        raise ValueError("Unexpected tool arguments")

    result = function()

    return result
```

The function registry maps the names supplied to the model to actual Python functions.

For example:

```python
available_functions = {
    "get_total_sales": get_total_sales
}
```

When the model requests `get_total_sales`, the application finds and executes the corresponding function.

This approach is useful because you can add more tools without writing a separate execution mechanism for every function.

### Step 6: Build the agent execution loop

This is the most important part of the chapter.

Add the following code to `main.py`:

```python

def run_agent(user_message):

    # First model request
    response = client.responses.create(
        model=model,
        instructions="""
        You are a sales analysis assistant.

        Use the available tools to answer questions
        about sales data.

        Never invent sales figures.
        If a calculation is needed, use the tools.
        Explain results in simple English.
        """,
        input=user_message,
        tools=tools
    )

    # Limit the number of tool-execution rounds.
    for _ in range(5):

        # Find function calls in model output.
        function_calls = [
            item
            for item in response.output
            if item.type == "function_call"
        ]

        # No more function calls: return final answer.
        if not function_calls:
            return response.output_text

        tool_outputs = []

        for call in function_calls:

            arguments = json.loads(call.arguments)

            result = execute_tool(
                call.name,
                arguments
            )

            tool_outputs.append({
                "type": "function_call_output",
                "call_id": call.call_id,
                "output": json.dumps(result)
            })

        # Send tool results back to the model.
        response = client.responses.create(
            model=model,
            instructions="""
            You are a sales analysis assistant.
            Explain the tool results clearly.
            Never invent sales figures.
            """,
            tools=tools,
            input=[
                *response.output,
                *tool_outputs
            ]
        )

    raise RuntimeError("Agent reached its tool-call limit")


# Run the application
if __name__ == "__main__":

    print("Sales Analysis Agent")
    print("Type 'exit' to stop.\n")

    while True:

        user_message = input("You: ").strip()

        if user_message.lower() == "exit":
            print("Agent: Goodbye!")
            break

        if not user_message:
            continue

        try:
            answer = run_agent(user_message)
            print("\nAgent:", answer, "\n")

        except Exception as error:
            print("Error:", error)
```

This example uses the Responses API's function-call output items and their matching `call_id` values. It also preserves the model's returned output items when continuing the request.

OpenAI API+1

Note: This is a small educational agent. Production applications should also validate arguments against an explicit allowlist, handle tool errors, log executions, apply timeouts, and enforce authorization before running sensitive operations.

## Understanding the execution loop

Let's understand what happens when you run the agent.

Suppose the user enters:

You: What are my total sales?

The process is:

First: Python sends the request and tool definitions to the model.

Second: The model decides that it needs `get_total_sales`.

Third: The model returns a function call containing its name and arguments.

Fourth: Python executes:

get_total_sales()

Fifth: The function returns:

```python
{
  "total_sales": 470000
}
```

Sixth: Python sends this result back to the model.

Finally: The model generates a natural-language answer.

Example:

Agent: Your total sales revenue is ₹470,000.

The important point is that Python performed the calculation. The model interpreted the result and communicated it.

## Test your AI agent

Run:

python main.py

Try these questions:

Test questions

What are my total sales?

Copy

Which product sold the most units?

Copy

Give me a complete sales summary.

Copy

How many total units were sold?

Copy

### Expected results

Based on our sample dataset:

Total revenue

# ₹4,70,000

Total units sold

# 42

Top product by quantity

# Mouse

20 units

Sales records

# 5

These are the expected results. The wording of the model's answer may differ.

## Important concepts to understand

### Tool registry

A tool registry connects function names to executable functions.

It makes an agent easier to extend because new tools can be registered without redesigning the entire execution system.

### Agent execution loop

The execution loop allows the agent to continue working when the model requests tools.

It is not necessarily limited to one tool call. The model might request several tools, receive their results, and request additional tools.

### Tool output

Tool output is the information returned by your Python function.

It should be clear, accurate, and structured whenever possible.

### Stop condition

An agent must know when to stop.

In our example, we stop when the model returns no more function calls or when the maximum number of tool-execution rounds is reached.

Without a stop condition, an agent could continue making unnecessary requests and consuming API resources.

## Improving the agent: Production considerations

Our example is intentionally simple. A real business agent needs additional safeguards.

| Area | What to implement |
| --- | --- |
| Validation | Check tool arguments before execution |
| Permissions | Restrict which users can access each tool |
| Error handling | Handle failed tool execution |
| Logging | Record tool requests and results |
| Timeouts | Prevent operations from running indefinitely |
| Cost control | Monitor token usage and tool calls |
| Human approval | Require confirmation for sensitive actions |
| Data security | Protect customer and business information |

For example, a sales analysis agent can safely calculate revenue from read-only data.

However, an agent that can issue refunds, delete customer records, or send messages should have additional authorization and approval controls.

Never assume that a model-generated tool call is automatically safe.

## Agent versus workflow versus framework

There are three concepts you should distinguish.

| Concept | Meaning |
| --- | --- |
| Workflow | A predefined sequence of operations |
| Agent | Uses a model to decide which available action to take |
| Agent framework | Provides reusable components for building and managing agents |

For example:

- A workflow always retrieves sales data and then calculates revenue.

- An agent decides whether it needs total sales, top-product information, or both.

- A framework can help manage tools, state, execution, and coordination.

You can build agents directly with the Responses API, as we did here, or use higher-level frameworks such as LangGraph and the OpenAI Agents SDK.

GitHub+1

## Common mistakes

- Thinking that the model executes Python functions itself.

- Forgetting to send tool results back to the model.

- Returning the wrong call_id.

- Not handling multiple function calls.

- Allowing unrestricted function execution.

- Forgetting to set a maximum number of execution rounds.

- Trusting tool arguments without validation.

- Giving an agent access to sensitive operations without approval.

- Assuming the model's answer is correct without checking the underlying data.

## Chapter summary

You have learned:

- How an AI agent differs from a basic assistant.

- The components of a simple agent architecture.

- How function calling connects an LLM to Python functions.

- How to define tools using JSON Schema.

- How to build a function registry.

- How to execute model-requested functions.

- How to return tool outputs to the model.

- How to implement an agent execution loop.

- How to control tool execution and stop conditions.

- How to build a practical Sales Analysis Agent.

## Practice questions

Knowledge check

0/7 answered

1. What is the primary purpose of an AI agent?

Only generate text

Work toward objectives using decisions and available actions

Store Python files

Replace all databases

2. Who executes a Python function requested through function calling?

The LLM directly

The Python application

The API key

The JSON Schema

3. What does a tool schema describe?

The entire Python application

The function's name, purpose and expected arguments

The user's password

The database backup

4. What is a function registry?

A list connecting tool names to executable functions

A token counter

A model training dataset

An API billing account

5. Why return tool output to the model?

To change the API key

So the model can interpret the result and produce an answer

To install Python packages

To delete conversation history

6. Why should an agent have a maximum execution limit?

To prevent endless or excessive tool execution

To increase the context window

To remove authentication

To train the model

7. Should every model-generated tool call be executed without validation?

Yes

No

Submit answers

## Coding assignment

Practical exercise

Extend the Sales Analysis Agent.

Required tasks:

- Add a get_product_quantity(product_name) tool.

- Add a get_product_revenue(product_name) tool.

- Add a tool that lists all available products.

- Allow the agent to answer questions involving multiple tools.

- Add error handling for invalid product names.

- Display how many tool calls were executed.

Bonus challenge: Connect the agent to a CSV sales dataset using Pandas instead of the hardcoded Python list.

This will give you experience with both AI agents and data analysis.

## Further reading

Next chapter

