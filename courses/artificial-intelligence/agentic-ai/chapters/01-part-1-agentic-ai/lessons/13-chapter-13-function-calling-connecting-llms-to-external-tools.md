---
lesson_id: AGENTIC-AI-CH01-L13
title: "Chapter 13 — Function Calling – Connecting LLMs to External Tools"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 17
order: 13
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-13-function-calling-connecting-llms-to-external-tools"
---

**Summary.** Chapter 13 — Function Calling – Connecting LLMs to External Tools
**Prerequisites.** None recorded.

---

# Chapter 13 — Function Calling – Connecting LLMs to External Tools

Beginner to Intermediate

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisites: Chapters 1–12

## Introduction

Imagine asking an AI assistant:

What is the total cost of 5 laptops if each laptop costs ₹45,000?

A language model can explain how to calculate the answer. But what if you want it to use an actual calculator function?

Or consider asking:

Find the weather in Srinagar.

The model needs access to a weather service to retrieve current conditions. Its training data alone cannot provide reliable live weather information.

This is where Function Calling becomes important.

Function calling allows a language model to request that an application execute a particular function using specified arguments.

The model does not necessarily execute the function itself. Instead, it identifies the function it wants to use and supplies arguments. The surrounding application validates the request, executes the function, and returns the result to the model.

This capability is fundamental to tool-enabled AI agents.

## Learning objectives

By the end of this chapter, you should be able to:

- Explain function calling.

- Understand how LLMs request external functions.

- Differentiate function calling from ordinary text generation.

- Understand function schemas and parameters.

- Work with JSON function arguments.

- Build a Python function-calling simulation.

- Understand the OpenAI function-calling workflow.

- Apply validation and security controls to tool execution.

## What is function calling?

Function calling is a capability that allows an LLM to request the execution of a predefined function.

For example, suppose you have written a Python function:

- def calculate_total(price, quantity):

- return price * quantity

A user asks:

- Calculate the total price of 5 laptops

- costing ₹45,000 each.

The LLM can identify that the calculation function is appropriate and request:

```python
{
  "name": "calculate_total",
  "arguments": {
    "price": 45000,
    "quantity": 5
  }
}
```

The application executes the function:

calculate_total(45000, 5)

**Result:**

```text
225000
```

The application can then send the result back to the model, which produces a user-friendly response.

Important: Function calling is not the same as allowing a language model to execute arbitrary Python code. The application controls which functions are available and how they are executed.

## Why is function calling necessary?

An ordinary LLM primarily generates responses from the information and capabilities available to it.

However, many real-world tasks require external operations.

| User request | Required function or tool |
| --- | --- |
| Calculate a bill | Calculator |
| Check current weather | Weather API |
| Find a customer record | Database query |
| Read a PDF | PDF processing function |
| Search the internet | Search API |
| Generate a graph | Visualization function |
| Send an email | Email API |

Function calling connects language models to these capabilities.

### Without function calling

- User

- |

- v

- LLM

- |

- v

- Text Response

### With function calling

## Function-calling architecture

User Request

"Calculate my shopping bill"

Language Model

Understands the request and selects a function

Function Request

Function name + arguments

Application Executes Function

Validates arguments and runs Python code

Function Result

Returns calculated amount

Final LLM Response

Presents the result to the user

## Function calling versus ordinary text generation

These two processes are different.

Ordinary text generation

The model generates a textual answer.

- User: What is 10 × 20?

- LLM: 10 × 20 = 200.

Function calling

The model requests an external function.

- User: Calculate 10 × 20.

- LLM requests:

- multiply_numbers(10, 20)

- Application executes function.

- Result: 200

- LLM: The answer is 200.

| Feature | Text generation | Function calling |
| --- | --- | --- |
| Main purpose | Generate text | Request external operations |
| External execution | Not required | Application executes requested function |
| Structured arguments | Not necessarily | Usually provided |
| Live data access | Requires additional integration | Can use connected tools |
| Common use | Explanations and summaries | Calculations, APIs, databases |

## Understanding function schemas

A language model needs information about the functions it is allowed to request.

This information is commonly described using a function schema.

A function schema defines:

- Function name.

- Function description.

- Parameters.

- Parameter types.

- Required arguments.

- Optional arguments.

For example, consider a calculator function.

```python
{
  "name": "calculate_total",
  "description": "Calculate the total cost of products",
  "parameters": {
    "type": "object",
    "properties": {
      "price": {
        "type": "number",
        "description": "Price of one product"
      },
      "quantity": {
        "type": "integer",
        "description": "Number of products"
      }
    },
    "required": ["price", "quantity"],
    "additionalProperties": false
  }
}
```

Let's understand its components.

| Component | Purpose |
| --- | --- |
| name | Identifies the function |
| description | Explains what the function does |
| parameters | Defines accepted arguments |
| type | Defines the data type |
| properties | Lists available parameters |
| required | Lists mandatory parameters |
| additionalProperties | Controls unexpected fields |

A well-designed schema helps the model construct appropriate function requests.

Note: A schema describes the expected structure. Your application must still validate arguments before execution.

## Understanding JSON arguments

Function arguments are frequently represented using JSON.

JSON stands for JavaScript Object Notation.

Example:

```python
{
  "customer_name": "Ahmad",
  "quantity": 3,
  "price": 1500,
  "discount": 10
}
```

Python can convert JSON strings into dictionaries.

```python
import json

data = """
{
    "customer_name": "Ahmad",
    "quantity": 3,
    "price": 1500
}
"""

arguments = json.loads(data)

print(arguments["customer_name"])
print(arguments["quantity"])
```

**Output:**

```text
Ahmad
3
```

This is useful because function-calling systems often return structured arguments that your application must parse.

## The function-calling workflow

A typical function-calling process contains the following stages.

### Step 1: Define available functions

The developer writes functions that the application is allowed to execute.

- def calculate_total(price, quantity):

- return price * quantity

### Step 2: Describe the functions to the model

The application provides function definitions or schemas.

- Function: calculate_total

- Parameters:

- - price: number

- - quantity: integer

### Step 3: Send the user request

- Calculate the cost of 5 products

- priced at ₹200 each.

### Step 4: Model requests a function

```python
{
  "name": "calculate_total",
  "arguments": {
    "price": 200,
    "quantity": 5
  }
}

```
### Step 5: Application executes the function

result = calculate_total(200, 5)

### Step 6: Return the result

1000

### Step 7: Model generates a final response

The total cost is ₹1,000.

The key distinction is that the model requests an action, while the application performs it.

## Function calling versus tool calling

These terms are closely related.

- Function calling commonly refers to a model requesting execution of a particular function.

- Tool calling is a broader concept that includes functions, APIs, database access, search tools, and other external capabilities.

For example:

| Tool | Possible implementation |
| --- | --- |
| Calculator | Python function |
| Weather | External API |
| Database | SQL query function |
| Web search | Search service |
| Email | Email integration |
| File reader | Python file-processing function |

Function calling is one of the main ways to connect an LLM to tools.

# Practical implementation: Build a function-calling assistant in Python

No API key required

Before connecting an actual LLM, let's understand how function calling works through a simple simulation.

We will create an assistant that supports:

- Addition.

- Multiplication.

- Shopping bill calculation.

- Product quantity calculations.

The application will receive a structured function request, validate its arguments, and execute the appropriate Python function.

## Project structure

```text
function_calling_project/
│
├── main.py
├── tools.py
└── requirements.txt
```

For this example, we will use only Python's standard library.

### Step 1: Create the tools

Create a file named `tools.py`.

- def add_numbers(a, b):

- return a + b

- def multiply_numbers(a, b):

- return a * b

- def calculate_total(price, quantity):

- if price < 0:

- raise ValueError("Price cannot be negative")

- if quantity < 0:

- raise ValueError("Quantity cannot be negative")

- return price * quantity

These are the functions our application makes available.

### Step 2: Create the function registry

Create `main.py`.

```python
import json

from tools import (
    add_numbers,
    multiply_numbers,
    calculate_total
)

# Available functions
tool_registry = {
    "add_numbers": add_numbers,
    "multiply_numbers": multiply_numbers,
    "calculate_total": calculate_total
}
```

The registry maps function names to actual Python functions.

For example:

tool_registry["add_numbers"](10, 20)

**Output:**

```text
30
```

### Step 3: Build the function executor

Add this code to `main.py`.

- def execute_function(function_name, arguments):

- if function_name not in tool_registry:

- raise ValueError("Unknown function")

- if not isinstance(arguments, dict):

- raise ValueError("Arguments must be a dictionary")

- function = tool_registry[function_name]

- return function(**arguments)

Let's understand:

- function_name identifies the requested function.

- arguments contains the function parameters.

- The registry checks whether the function exists.

- **arguments passes dictionary values as named arguments.

For example:

```python
arguments = {
    "price": 200,
    "quantity": 5
}
```

The executor effectively calls:

calculate_total(price=200, quantity=5)

### Step 4: Simulate an LLM function request

Add the following code:

```python
function_request = {
    "name": "calculate_total",
    "arguments": {
        "price": 200,
        "quantity": 5
    }
}

result = execute_function(
    function_request["name"],
    function_request["arguments"]
)

print("Function Result:", result)
```

**Output:**

```text
Function Result: 1000
```

### Step 5: Add JSON parsing

A real application may receive function arguments as a JSON string.

```python
request_json = """
{
    "name": "calculate_total",
    "arguments": {
        "price": 500,
        "quantity": 4
    }
}
"""

request = json.loads(request_json)

result = execute_function(
    request["name"],
    request["arguments"]
)

print("Result:", result)
```

**Output:**

```text
Result: 2000
```

### Step 6: Add error handling

A reliable function executor should handle invalid requests.

- try:

- result = execute_function(

- request["name"],

- request["arguments"]

- )

- print("Success:", result)

- except (ValueError, TypeError, KeyError) as error:

- print("Execution error:", error)

This prevents ordinary validation errors from crashing the application unexpectedly.

## Complete Python implementation

Here is the complete single-file version for easier practice.

```python
import json


# Tool functions
def add_numbers(a, b):
    return a + b


def multiply_numbers(a, b):
    return a * b


def calculate_total(price, quantity):

    if price < 0 or quantity < 0:
        raise ValueError("Values cannot be negative")

    return price * quantity


# Function registry
tool_registry = {
    "add_numbers": add_numbers,
    "multiply_numbers": multiply_numbers,
    "calculate_total": calculate_total
}


# Function executor
def execute_function(name, arguments):

    if name not in tool_registry:
        raise ValueError("Unknown function")

    if not isinstance(arguments, dict):
        raise ValueError("Arguments must be a dictionary")

    function = tool_registry[name]

    return function(**arguments)


# Simulated model request
request_json = """
{
    "name": "calculate_total",
    "arguments": {
        "price": 45000,
        "quantity": 5
    }
}
"""


# Parse request
request = json.loads(request_json)


# Execute requested function
try:

    result = execute_function(
        request["name"],
        request["arguments"]
    )

    print("Function executed successfully")
    print("Total:", result)

except (ValueError, TypeError, KeyError) as error:

    print("Error:", error)
```

Expected output:

- Function executed successfully

- Total: 225000

## Important limitation

This implementation simulates the function-calling process.

The function request is manually defined in JSON. No language model decides which function to call.

In the next practical stage, we will connect actual model-generated function requests to Python functions.

## Connecting function calling to an actual LLM

Now let's understand the real workflow using the OpenAI Python SDK.

The following is an illustrative Responses API example. It uses the `openai` Python package and an API key.

### Install the SDK

pip install openai

Set your API key using an environment variable rather than writing it directly into your source code.

pip install python-dotenv

### Define a Python function

- def calculate_total(price, quantity):

- return price * quantity

### Define the tool schema

```python
tools = [
    {
        "type": "function",
        "name": "calculate_total",
        "description": "Calculate the total product cost",
        "parameters": {
            "type": "object",
            "properties": {
                "price": {
                    "type": "number"
                },
                "quantity": {
                    "type": "integer"
                }
            },
            "required": ["price", "quantity"],
            "additionalProperties": False
        },
        "strict": True
    }
]

```
### Send the request to the model
import json
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="gpt-5.6",
    input="Calculate the cost of 5 laptops at 45000 each.",
    tools=tools
)

print(response.output)

The model may return a function call containing a function name and JSON arguments.

### Execute the requested function

- for item in response.output:

- if item.type == "function_call":

- if item.name == "calculate_total":

- arguments = json.loads(item.arguments)

- result = calculate_total(

- arguments["price"],

- arguments["quantity"]

- )

- print("Calculated result:", result)

This demonstrates the key stages, but it is not yet a complete conversation round trip. The application must also send the function result back to the model.

### Return the result to the model

```python
function_outputs = []

for item in response.output:

    if item.type == "function_call":

        arguments = json.loads(item.arguments)

        result = calculate_total(
            arguments["price"],
            arguments["quantity"]
        )

        function_outputs.append({
            "type": "function_call_output",
            "call_id": item.call_id,
            "output": json.dumps({
                "total": result
            })
        })


if function_outputs:

    final_response = client.responses.create(
        model="gpt-5.6",
        previous_response_id=response.id,
        input=function_outputs,
        tools=tools
    )

    print(final_response.output_text)
```

The model name shown is an example; use a model currently available to your API account. This example assumes the model returns the expected function call and should be extended with validation, error handling, and handling for multiple function calls before production use.

### Understanding the round trip

Actual LLM function-calling workflow

- User sends request

Calculate the cost of five laptops.

- LLM receives available tool definitions

It identifies `calculate_total` as appropriate.

- LLM returns a function call

Supplies the function name and arguments.

- Application executes the function

Python calculates the total.

- Application sends function output to the LLM

The result is linked to the original function call ID.

- LLM produces the final response

"The total cost is ₹2,25,000."

The application controls execution throughout this process.

## Function calling in real-world AI agents

Let's connect this concept to practical applications.

### Customer management agent

A customer management agent might have these functions:

- search_customer()

- get_customer_orders()

- calculate_customer_balance()

- generate_customer_statement()

When a shopkeeper asks:

Show me Ahmad's outstanding balance.

The model can request the relevant customer lookup and balance calculation functions.

### Data analysis agent

A data analysis agent might have:

- read_csv()

- inspect_dataset()

- calculate_revenue()

- find_top_products()

- create_chart()

The model can choose the appropriate functions based on the user's request.

### Research assistant

A research assistant might use:

- search_web()

- open_webpage()

- extract_text()

- summarise_document()

This enables it to retrieve information before preparing a summary.

## Security and reliability

Function calling introduces new security responsibilities because the application may perform real actions.

Important safeguards include:

| Risk | Recommended protection |
| --- | --- |
| Invalid arguments | Validate types and values |
| Unknown function | Use an allowlisted registry |
| Unauthorised action | Enforce application permissions |
| Sensitive operation | Require human approval |
| Duplicate execution | Use idempotency controls |
| API failure | Handle errors and timeouts |
| Malicious input | Treat user and retrieved content as untrusted |
| Excessive tool calls | Set execution limits |

Never allow the model to execute arbitrary functions simply because it requested them.

A function registry should expose only approved functions, and each function should enforce its own permissions and validation.

## Common mistakes

- Assuming the LLM executes Python functions directly.

- Forgetting to return tool results to the model.

- Providing unclear function descriptions.

- Defining incorrect parameter types.

- Not validating JSON arguments.

- Exposing dangerous functions without permission checks.

- Allowing unlimited function calls.

- Assuming a function call automatically means successful execution.

- Confusing a function schema with the actual implementation.

## Best practices

- Use descriptive function names.

- Write clear function descriptions.

- Keep function parameters specific.

- Validate every argument.

- Use an allowlisted tool registry.

- Handle exceptions and timeouts.

- Return structured tool results.

- Require human approval for sensitive actions.

- Log function calls and results.

- Test tools independently before integrating them with an LLM.

## Chapter summary

In this chapter, you learned:

- Function calling connects LLMs to external functions and tools.

- The model requests function execution; the application performs it.

- Function schemas describe available functions and their parameters.

- JSON is commonly used to represent function arguments.

- A function registry maps function names to approved Python functions.

- The application executes functions and returns their results to the model.

- Function calling is an important capability in AI agents.

- Validation, permissions, and error handling are essential for safe execution.

## Practice questions

Chapter 13 knowledge check

0/6 answered

1. What is function calling?

Training an LLM from scratch

Allowing an LLM to request execution of predefined functions

Converting Python into Java

Creating database tables

2. Who actually executes the requested Python function?

The LLM automatically

The tokenizer

The surrounding application

The JSON parser

3. What is the purpose of a function schema?

To describe a function and its parameters

To store model weights

To train a neural network

To generate images

4. What does a function registry do?

Stores conversation history

Maps approved function names to implementations

Trains the LLM

Converts text into embeddings

5. Why should function arguments be validated?

To make prompts longer

To prevent invalid or unsafe operations

To eliminate all API calls

To increase token usage

6. What should an application do after executing a requested function?

Ignore the result

Delete the function

Return the function result to the model when another response is needed

Restart the computer

Submit answers

## Coding exercise

Extend the Python function-calling assistant.

Add the following functions:

Customer tools

- search_customer(customer_id)

- calculate_customer_balance(total_debit, total_credit)

Product tools

- calculate_discount(price, discount_percentage)

- calculate_cart_total(products)

Your application should:

- Register all functions in a tool registry.

- Accept function requests in JSON format.

- Validate the requested function name.

- Validate the arguments.

- Execute the appropriate function.

- Return a structured result.

- Handle invalid requests without crashing.

Bonus: Implement a simple approval mechanism before executing a function that changes customer records.

## Practical mini-project: Build a Shopkeeper Function-Calling System

This project connects function calling to a real business use case.

Scenario: A shopkeeper wants to manage customer purchases and outstanding balances.

The system should support:

| Function | Purpose |
| --- | --- |
| add_customer() | Register a customer |
| search_customer() | Find a customer |
| add_product() | Register a product |
| create_order() | Create a purchase order |
| calculate_total() | Calculate order amount |
| calculate_balance() | Calculate outstanding balance |
| generate_statement() | Generate customer statement |

Technical requirements:

- Python.

- Functions and classes.

- JSON.

- Function registry.

- Input validation.

- Error handling.

- SQLite database (optional extension).

- Execution logging.

Final deliverables:

- Source code.

- README.

- Example function requests.

- Example execution output.

- Architecture diagram.

Start with manually supplied function requests. Later, connect the application to an actual LLM.

## Further reading

Next chapter

