---
lesson_id: AGENTIC-AI-CH01-L19
title: "Chapter 19 — Tool Integration – Connecting AI Agents to External Systems"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 20
order: 19
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-19-tool-integration-connecting-ai-agents-to-external-systems"
---

**Summary.** Chapter 19 — Tool Integration – Connecting AI Agents to External Systems
**Prerequisites.** None recorded.

---

# Chapter 19 — Tool Integration – Connecting AI Agents to External Systems

Intermediate

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisites: Chapters 1–18

## Introduction

In Chapter 17, you built your first AI agent using Python functions.

The agent could analyse sales data, calculate revenue, and identify the best-selling product.

In Chapter 18, you learned how to stream AI responses.

But there is a limitation in our previous agent: it can only use the functions that we have written inside our Python application.

Real-world AI agents need to interact with external systems.

Imagine building an AI business assistant that can:

- Retrieve customer information from a database.

- Search the internet for information.

- Read CSV and Excel files.

- Send emails.

- Check order status through an external API.

- Retrieve documents from cloud storage.

- Generate sales reports.

- Update customer records after approval.

These capabilities require tool integration.

Tool integration means connecting an AI application to external functions, APIs, databases, files, and services so that it can perform useful operations.

## Learning objectives

By the end of this chapter, you should be able to:

- Understand external tool integration.

- Differentiate Python functions, APIs, and integrations.

- Connect Python applications to external APIs.

- Retrieve data from REST APIs.

- Connect Python applications to databases.

- Read and analyse CSV files.

- Design reusable tool interfaces.

- Understand authentication and API permissions.

- Integrate multiple tools into one AI agent.

- Apply security and approval controls.

## What is tool integration?

Tool integration is the process of connecting an AI system to external software or services.

For example, a language model can explain what an email is, but it cannot send an email simply by generating text.

You must provide a tool that connects your application to an email service.

Consider this request:

"Find the latest order placed by customer 1025 and tell me its status."

Your agent might need to:

- Understand the request.

- Identify the customer.

- Query the order database.

- Retrieve the latest order.

- Check its status.

- Present the result.

The model coordinates the task, while your application or connected services perform the operations.

## Types of tools used by AI agents

There are several categories of tools.

| Tool category | Purpose | Examples |
| --- | --- | --- |
| Python functions | Execute application logic | Calculations, validation |
| External APIs | Communicate with other services | Weather, payment, maps |
| Databases | Read or modify stored information | PostgreSQL, MySQL |
| File tools | Read and process documents | CSV, Excel, PDF |
| Search tools | Retrieve information | Web search, document search |
| Communication tools | Send or receive messages | Email, messaging |
| Automation tools | Perform business operations | Order processing, scheduling |

An advanced agent can combine several categories to complete one task.

## Tool integration architecture

User Request

"Find my latest customer order"

AI Agent / LLM

Understands and selects tools

Tool Integration Layer

Validates and routes operations

Database

PostgreSQL

External APIs

REST services

File System

CSV, Excel, PDF

Communication

Email, messaging

Tool Results

Structured information returned to the agent

Final Response

The agent presents the result

## Understanding APIs as external tools

An API allows two applications to communicate.

Suppose you are building a weather assistant.

The user asks:

"What is the weather in Srinagar?"

Your AI application needs a weather service to retrieve actual weather information.

A simplified process:

- User asks about weather

- |

- v

- AI model identifies location

- |

- v

- Python calls weather API

- |

- v

- Weather service returns data

- |

- v

- Python returns data to model

- |

- v

- AI generates an explanation

The model should not invent current weather conditions. It should use the result returned by the external service.

### Common API concepts

| Concept | Meaning |
| --- | --- |
| Endpoint | URL where an API operation is available |
| Request | Information sent to the API |
| Response | Information returned by the API |
| Header | Additional request information |
| Authentication | Verifies identity or permissions |
| JSON | Common format for API data |
| Status code | Indicates the result of an HTTP request |

## Practical implementation: Connect Python to an external API

We will first build a normal Python function that retrieves information from an external service.

For this exercise, we will use the public JSONPlaceholder testing API.

It provides sample data for learning and development. It is not a production customer database.

### Step 1: Install the requests library

pip install requests

### Step 2: Create an API integration

Create `external_api.py`.

```python

import requests


def get_user(user_id):

    url = (
        f"https://jsonplaceholder.typicode.com/users/{user_id}"
    )

    try:

        response = requests.get(
            url,
            timeout=10
        )

        response.raise_for_status()

        return response.json()

    except requests.exceptions.Timeout:
        return {"error": "Request timed out"}

    except requests.exceptions.HTTPError:
        return {"error": "User not found or API error"}

    except requests.exceptions.RequestException:
        return {"error": "Network connection failed"}


if __name__ == "__main__":

    result = get_user(1)

    print(result)

```
### Step 3: Understand the implementation

Import requests

```python
import requests
```

The `requests` library allows Python to send HTTP requests.

Define the endpoint

```python
url = f"https://jsonplaceholder.typicode.com/users/{user_id}"
```

The URL contains the user ID.

Send a GET request

response = requests.get(url, timeout=10)

This requests information from the external service.

Check the response

response.raise_for_status()

This raises an exception for unsuccessful HTTP status codes.

Convert JSON into Python data

return response.json()

The JSON response becomes a Python dictionary or list.

### Example output

```python
{
  "id": 1,
  "name": "Leanne Graham",
  "username": "Bret",
  "email": ""
}
```

The exact returned record is determined by the external service.

## Connecting an external API to an AI agent

Now comes the important part.

We already know how to:

- Connect Python to an AI model.

- Define functions as tools.

- Execute model-requested functions.

- Retrieve information from external APIs.

We can combine these concepts.

Our goal is to build an AI user-information assistant.

A user can ask:

- Find user number 1.

- What is the email address of user 2?

- Retrieve the details of user 5.

The agent will decide when to call the external API.

### Step 1: Create the project structure

```text
external_api_agent/
│
├── main.py
├── tools.py
├── .env
├── .gitignore
└── requirements.txt

```
### Step 2: Create the external API tool

Create `tools.py`.

```python

import requests


def get_user_details(user_id):

    if not isinstance(user_id, int):
        return {"error": "User ID must be an integer"}

    if not 1 <= user_id <= 10:
        return {"error": "User ID must be between 1 and 10"}

    url = (
        f"https://jsonplaceholder.typicode.com/users/{user_id}"
    )

    try:

        response = requests.get(
            url,
            timeout=10
        )

        response.raise_for_status()

        user = response.json()

        return {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "city": user["address"]["city"],
            "company": user["company"]["name"]
        }

    except requests.exceptions.RequestException:
        return {"error": "Unable to retrieve user information"}
```

Notice that we return only the fields required by our application.

This is useful because we do not always need to send an entire API response to the language model.

### Step 3: Define the tool schema

In `main.py`, configure the OpenAI client.

```python

import os
import json

from dotenv import load_dotenv
from openai import OpenAI

from tools import get_user_details

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

model = os.getenv("OPENAI_MODEL")

if not model:
    raise ValueError("OPENAI_MODEL is missing")


tools = [
    {
        "type": "function",
        "name": "get_user_details",
        "description": (
            "Retrieve a user's information using "
            "their numeric user ID."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "user_id": {
                    "type": "integer",
                    "description": "The user's ID"
                }
            },
            "required": ["user_id"],
            "additionalProperties": False
        },
        "strict": True
    }
]
```

The schema tells the model that the function needs a numeric `user_id`.

### Step 4: Create the tool executor

- def execute_tool(name, arguments):

- if name == "get_user_details":

- return get_user_details(

- arguments["user_id"]

- )

- raise ValueError("Unknown tool requested")

This connects the model's requested tool to the actual Python function.

### Step 5: Build the agent loop

```python

def run_agent(user_message):

    response = client.responses.create(
        model=model,
        instructions="""
        You are a user information assistant.

        Use the available tool when the user
        requests information about a user.

        Never invent user information.
        Explain errors clearly.
        """,
        input=user_message,
        tools=tools
    )

    for _ in range(5):

        calls = [
            item
            for item in response.output
            if item.type == "function_call"
        ]

        if not calls:
            return response.output_text

        outputs = []

        for call in calls:

            arguments = json.loads(call.arguments)

            result = execute_tool(
                call.name,
                arguments
            )

            outputs.append({
                "type": "function_call_output",
                "call_id": call.call_id,
                "output": json.dumps(result)
            })

        response = client.responses.create(
            model=model,
            instructions="""
            Explain retrieved user information clearly.
            Do not invent missing information.
            """,
            tools=tools,
            input=[
                *response.output,
                *outputs
            ]
        )

    raise RuntimeError("Maximum tool-call rounds reached")


if __name__ == "__main__":

    print("External API AI Agent")
    print("Type exit to stop.\n")

    while True:

        question = input("You: ").strip()

        if question.lower() == "exit":
            break

        if not question:
            continue

        try:
            answer = run_agent(question)
            print("\nAgent:", answer, "\n")

        except Exception as error:
            print("Error:", error)
```

This example demonstrates how an agent can retrieve external information and explain it to the user.

Important: The JSONPlaceholder service contains fictional sample users. Do not treat its data as real customer information.

## Integrating databases with AI agents

External APIs are not the only source of information.

Many business applications store their information in databases.

For example, an order-management system may contain:

- Customer records.

- Product information.

- Order history.

- Payment records.

- Inventory information.

An AI agent can use database tools to retrieve relevant information.

### Understanding the database integration architecture

- User

- |

- v

- AI Agent

- |

- v

- Database Tool

- |

- v

- Python Database Layer

- |

- v

- SQL Query

- |

- v

- PostgreSQL / MySQL

- |

- v

- Query Results

- |

- v

- AI Agent

- |

- v

- Final Answer

### Practical example using SQLite

SQLite is a lightweight relational database. It is useful for learning database integration without setting up a separate database server.

Install no additional package: Python includes SQLite support through `sqlite3`.

Create `database_tool.py`.

```python

import sqlite3


def get_customer(customer_id):

    connection = sqlite3.connect("business.db")

    # Return rows as dictionary-like objects
    connection.row_factory = sqlite3.Row

    try:

        cursor = connection.cursor()

        cursor.execute(
            """
            SELECT id, name, email
            FROM customers
            WHERE id = ?
            """,
            (customer_id,)
        )

        customer = cursor.fetchone()

        if customer is None:
            return {"error": "Customer not found"}

        return dict(customer)

    finally:
        connection.close()


def setup_database():

    connection = sqlite3.connect("business.db")

    try:

        cursor = connection.cursor()

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS customers (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL
            )
        """)

        cursor.execute("""
            INSERT OR IGNORE INTO customers
            (id, name, email)
            VALUES
            (1, 'Ayesha', ''),
            (2, 'Rahul', '')
        """)

        connection.commit()

    finally:
        connection.close()


if __name__ == "__main__":

    setup_database()

    print(get_customer(1))

```
### Understanding the SQL query

- SELECT id, name, email

- FROM customers

- WHERE id = ?

This query retrieves the customer with the specified ID.

The `?` is a parameter placeholder.

The actual value is passed separately:

- cursor.execute(

- query,

- (customer_id,)

- )

This is called a parameterized query.

It helps protect against SQL injection and is preferable to building SQL statements by directly inserting user-provided values.

Important: Never give an AI agent unrestricted database access. Provide specific, permission-controlled functions for the operations it is allowed to perform.

## Integrating CSV and Excel files

AI agents can also work with files.

Imagine that a business owner uploads a sales CSV file and asks:

"Calculate total revenue and identify the product with the highest sales."

Your agent can use Pandas to process the data.

### Example CSV dataset

Create `sales.csv`.

- product,quantity,price

- Laptop,5,50000

- Mouse,20,500

- Keyboard,10,1200

- Monitor,4,12000

### Create a CSV analysis tool

Install Pandas:

pip install pandas

Create `file_tool.py`.

```python

import pandas as pd


def analyse_sales(file_path):

    try:

        df = pd.read_csv(file_path)

        required_columns = {
            "product",
            "quantity",
            "price"
        }

        if not required_columns.issubset(df.columns):
            return {
                "error": "Required columns are missing"
            }

        df["revenue"] = (
            df["quantity"] * df["price"]
        )

        total_revenue = df["revenue"].sum()

        total_units = df["quantity"].sum()

        product_sales = (
            df.groupby("product")["quantity"]
            .sum()
            .sort_values(ascending=False)
        )

        return {
            "total_revenue": float(total_revenue),
            "total_units": int(total_units),
            "top_product": product_sales.index[0],
            "top_product_units": int(product_sales.iloc[0])
        }

    except FileNotFoundError:
        return {"error": "File not found"}

    except Exception:
        return {"error": "Unable to analyse the file"}


if __name__ == "__main__":

    result = analyse_sales("sales.csv")

    print(result)
```

This tool performs the calculations using Pandas and returns structured results.

An agent can then explain the results in natural language.

### Important file security considerations

Never allow an agent to read arbitrary files from your computer simply because a user mentions a path.

Instead:

- Restrict files to an approved upload directory.

- Validate file types.

- Limit file size.

- Avoid executing uploaded files.

- Check file contents before processing.

- Restrict access to confidential records.

## Building a reusable tool integration layer

So far, we have created separate functions for APIs, databases, and files.

As the application grows, managing these functions individually becomes difficult.

A better approach is to create a reusable tool registry.

For example:

```python
TOOLS = {
    "get_user": get_user_details,
    "get_customer": get_customer,
    "analyse_sales": analyse_sales
}
```

Now your agent can access different services through a common interface.

### Example tool architecture

Tool Registry

Customer tools

get_customer()

get_customer_orders()

API tools

get_user_details()

get_weather()

File tools

read_csv()

analyse_excel()

Communication tools

send_email()

send_notification()

Common Tool Executor

Validates, authorizes and routes requests

AI Agent

Uses approved tools to complete tasks

The registry separates the AI decision-making layer from the actual implementation of each integration.

This makes the application easier to maintain, test, and extend.

## Authentication when integrating external services

Many external APIs require authentication.

Authentication verifies who is making the request.

Common authentication methods include:

| Method | Explanation |
| --- | --- |
| API key | A secret key used to authenticate requests |
| Bearer token | A token sent in an authorization header |
| OAuth 2.0 | A delegated authorization framework |
| Basic authentication | Username and password encoded in an HTTP header |
| Session authentication | Uses a session established with a service |

For example, a service may require:

```python
headers = {
    "Authorization": f"Bearer {access_token}"
}

response = requests.get(
    "",
    headers=headers,
    timeout=10
)
```

This is an illustrative endpoint. Replace it with the real endpoint and authentication requirements of the service you integrate.

### Authentication best practices

- Store credentials in environment variables or a secrets manager.

- Use separate credentials for development and production.

- Give each integration only the permissions it needs.

- Rotate exposed or compromised credentials.

- Use OAuth where appropriate for user-authorized services.

- Never send secret credentials to the LLM as ordinary prompt content.

## Modern integration approach: Model Context Protocol (MCP)

There is another important concept in modern agent development: Model Context Protocol (MCP).

MCP is an open protocol that provides a standard way for AI applications to discover and interact with external tools and resources.

Instead of writing a different integration mechanism for every service, an application can connect to an MCP server that exposes available capabilities.

### How MCP works

- AI Application

- |

- v

- MCP Client

- |

- v

- MCP Server

- |

- +-----+------+

- |            |

- v            v

- Database     External API

- |            |

- +-----+------+

- |

- v

- Tool Results

An MCP server can expose:

- Tools: actions the application can request.

- Resources: information that can be accessed.

- Prompts: reusable prompt templates.

The exact capabilities depend on the server.

### MCP versus traditional function calling

| Function calling | MCP |
| --- | --- |
| You define functions and schemas | An MCP server exposes capabilities |
| Your application usually executes the functions | An MCP client communicates with the server |
| Good for application-specific business logic | Useful for reusable integrations |
| You manage your tool registry | The server can provide tool discovery |

They are complementary approaches, not competing technologies.

OpenAI's Responses API supports remote MCP servers, and its documentation describes tool discovery, tool execution, and approval handling.

OpenAI API+1

### Example: Connecting to a remote MCP server

The following is an illustrative Python example using the public OpenAI documentation MCP server.

```python

import os

from openai import OpenAI

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

response = client.responses.create(
    model=os.getenv("OPENAI_MODEL"),

    tools=[
        {
            "type": "mcp",
            "server_label": "openai_docs",
            "server_description": (
                "Search official OpenAI documentation."
            ),
            "server_url": "",
            "require_approval": "always"
        }
    ],

    input=(
        "Find the official documentation "
        "about streaming responses."
    )
)

print(response.output_text)
```

This example requires a model that supports the MCP tool and a compatible remote MCP server.

The approval setting is deliberately conservative. If the model requests an operation requiring approval, your application must handle that approval request before the operation proceeds.

Security warning: Only connect to MCP servers you trust. A remote server may receive information included in its tool calls. Limit exposed tools, review permissions, and avoid sending confidential information unnecessarily.

OpenAI API+1

## Tool integration security: Read operations versus write operations

One of the most important decisions when designing an AI agent is determining what it is allowed to do.

Consider these operations:

| Operation | Type | Risk |
| --- | --- | --- |
| Retrieve customer information | Read | Moderate |
| Calculate sales | Read/computation | Low |
| Analyse a CSV file | Read/computation | Low to moderate |
| Send an email | Write/action | Higher |
| Delete customer records | Destructive action | High |
| Issue a refund | Financial action | High |

A useful approach is to classify tools into two groups.

Read-only tools

These retrieve information without changing the underlying system.

Write/action tools

These modify information or perform actions.

For sensitive operations, introduce a human approval step.

For example:

- User: Delete customer record 105.

- |

- v

- AI Agent requests deletion

- |

- v

- Permission validation

- |

- v

- Human approval required

- |

- v

- Approved?

- /       \

- Yes        No

- |          |

- v          v

- Delete     Cancel

- record     operation

Never give an agent unrestricted access to important business operations.

## Common mistakes in tool integration

- Calling external APIs without timeouts.

- Ignoring HTTP errors.

- Exposing API credentials.

- Giving the model unrestricted database access.

- Allowing arbitrary SQL execution.

- Sending entire database records when only a few fields are needed.

- Trusting data returned by external services without validation.

- Allowing destructive actions without approval.

- Connecting to untrusted MCP servers.

- Building separate execution logic for every tool instead of using reusable interfaces.

## Best practices

- Use reusable Python functions for integrations.

- Define clear tool descriptions and input schemas.

- Validate every tool argument.

- Use parameterized SQL queries.

- Implement timeouts and error handling.

- Store credentials securely.

- Apply least-privilege permissions.

- Separate read-only and write operations.

- Require approval for sensitive actions.

- Log tool executions and failures.

- Monitor API usage and external service limits.

- Test every integration independently before connecting it to an agent.

## Chapter summary

In this chapter, you learned:

- What tool integration means.

- How agents interact with external services.

- How to retrieve information using REST APIs.

- How to connect Python to SQLite databases.

- How to analyse CSV files using Pandas.

- How to build a reusable tool registry.

- How authentication works.

- How MCP provides a standard integration protocol.

- How to manage tool permissions and approvals.

- Why security is essential in agentic systems.

## Practice questions

Chapter 19 knowledge check

0/8 answered

1. What is tool integration?

Training a language model

Connecting an AI application to external services and tools

Creating a Python variable

Increasing model parameters

2. Which Python library was used to send HTTP requests?

requests

matplotlib

numpy

seaborn

3. What is the purpose of an API endpoint?

Store Python variables

Provide an address for an API operation

Train an AI model

Create a database table

4. Which method helps protect SQL queries from injection?

String concatenation

Parameterized queries

Removing the WHERE clause

Executing arbitrary SQL

5. What is Pandas commonly used for in this chapter?

Sending emails

Analysing CSV and tabular data

Managing API keys

Creating MCP servers

6. What does MCP stand for?

Model Communication Platform

Model Context Protocol

Machine Control Process

Multi-Cloud Programming

7. Why should sensitive operations require approval?

To increase token usage

To prevent unauthorized or unintended actions

To make API requests longer

To train the model

8. Should an AI agent receive unrestricted database access?

Yes

No

Submit answers

## Practical assignment: Build a Multi-Tool Business Assistant

Hands-on project

Build an AI assistant that connects to multiple business systems.

Your application should contain the following tools:

| Tool | Functionality |
| --- | --- |
| Customer lookup | Retrieve customer details |
| Order lookup | Retrieve order information |
| Sales analysis | Calculate revenue |
| CSV analyser | Analyse uploaded sales data |
| Product lookup | Retrieve product information |
| Email tool | Prepare and send emails with approval |

### Project requirements

Basic requirements

- Connect to an OpenAI model.

- Integrate at least three Python tools.

- Integrate one external REST API.

- Connect to an SQLite database.

- Use structured tool outputs.

- Handle API and database errors.

Advanced requirements

- Add PostgreSQL integration.

- Add CSV and Excel analysis.

- Implement authentication.

- Introduce role-based permissions.

- Add approval for write operations.

- Record tool execution logs.

- Build a simple FastAPI backend.

### Suggested architecture

- React Frontend

- |

- v

- FastAPI

- |

- v

- AI Agent

- |

- v

- Tool Registry

- |

- +--------------+--------------+

- |              |              |

- v              v              v

- Database      External API    File Tools

- |              |              |

- +--------------+--------------+

- |

- v

- Tool Results

- |

- v

- AI Response

This project will prepare you for building practical business automation agents.

## Further reading

Next chapter

