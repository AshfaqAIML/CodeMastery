---
lesson_id: AGENTIC-AI-CH01-L14
title: "Chapter 14 — Structured Outputs – Making LLM Responses Predictable"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 14
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-14-structured-outputs-making-llm-responses-predictable"
---

**Summary.** Chapter 14 — Structured Outputs – Making LLM Responses Predictable
**Prerequisites.** None recorded.

---

# Chapter 14 — Structured Outputs – Making LLM Responses Predictable

Beginner to Intermediate

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisites: Chapters 1–13

## Introduction

Imagine you are building an AI-powered customer management application.

A customer asks:

How much do I owe the shopkeeper?

The LLM generates this response:

- The customer has an outstanding balance

- of ₹2,500.

This response is understandable to a human. But your application might need to extract the balance, customer name, and payment status automatically.

Now imagine the model returns:

```python
{
  "customer_name": "Ahmad",
  "outstanding_balance": 2500,
  "currency": "INR",
  "payment_status": "pending"
}
```

This is much easier for a program to process.

This is the purpose of Structured Outputs.

Structured outputs allow an application to request responses that follow a predefined data structure, such as JSON or a schema defined using JSON Schema.

They are particularly useful when building AI agents, APIs, automation systems, data analysis applications, and customer management platforms.

## Learning objectives

By the end of this chapter, you should be able to:

- Explain structured outputs.

- Understand structured text versus structured data.

- Understand JSON and JSON Schema.

- Differentiate JSON mode from schema-constrained outputs.

- Use Python to parse and validate JSON.

- Understand Pydantic models.

- Generate structured responses using an LLM API.

- Apply structured outputs in AI agent architectures.

## What are structured outputs?

Structured outputs are model responses that follow a predefined format or schema.

Instead of generating unrestricted text, the model is instructed to return data in a particular structure.

For example, a customer analysis application might require:

```python
{
  "customer_id": 101,
  "customer_name": "Ahmad",
  "total_debit": 5000,
  "total_credit": 2500,
  "outstanding_balance": 2500
}
```

The application knows which fields to expect and can process them programmatically.

### Unstructured versus structured responses

Unstructured response

- Ahmad has purchased products worth

- 5000 rupees and has paid 2500 rupees.

- He still owes 2500 rupees.

Structured response

```python
{
  "name": "Ahmad",
  "debit": 5000,
  "credit": 2500,
  "balance": 2500
}

| Feature | Unstructured output | Structured output |
| --- | --- | --- |
| Format | Free-form text | Defined data structure |
| Human readability | Usually good | Good |
| Programmatic processing | Requires extraction | Easier |
| Field consistency | Less predictable | More predictable |
| Validation | More difficult | Schema-based |
```

Structured output is particularly important when the response becomes an input to another program or tool.

## Understanding JSON

JSON stands for JavaScript Object Notation.

It is a lightweight data-interchange format used to exchange information between applications.

Although its name contains JavaScript, JSON is language-independent and widely supported by Python, Java, JavaScript, and other programming languages.

### Basic JSON structure

```python
{
  "name": "Ahmad",
  "age": 25,
  "is_active": true,
  "skills": [
    "Python",
    "SQL",
    "Machine Learning"
  ]
}
```

JSON supports the following data types:

| Data type | Example |
| --- | --- |
| String | "Ahmad" |
| Number | 25 |
| Boolean | true |
| Null | null |
| Array | [10, 20, 30] |
| Object | {"name": "Ahmad"} |

### JSON versus Python dictionaries

Python dictionary:

```python
customer = {
    "name": "Ahmad",
    "age": 25,
    "active": True
}
```

JSON representation:

```python
{
  "name": "Ahmad",
  "age": 25,
  "active": true
}
```

Notice:

- Python uses True; JSON uses true.

- Python uses None; JSON uses null.

- Both can represent key-value structures.

## Understanding JSON Schema

A JSON object tells us what data is present.

A JSON Schema describes what data is expected.

For example, suppose an application requires customer information with three fields:

- Customer name.

- Age.

- Email address.

A schema might look like this:

```python
{
  "type": "object",
  "properties": {
    "name": {
      "type": "string"
    },
    "age": {
      "type": "integer"
    },
    "email": {
      "type": "string"
    }
  },
  "required": [
    "name",
    "age",
    "email"
  ],
  "additionalProperties": false
}

```
### Understanding schema components

| Component | Meaning |
| --- | --- |
| type | Defines the expected data type |
| properties | Defines available fields |
| required | Defines mandatory fields |
| additionalProperties | Controls extra fields |
| enum | Restricts values to a predefined set |
| minimum | Defines a minimum numerical value |
| maximum | Defines a maximum numerical value |

### Example: Restricting values

Suppose a customer payment status can only be:

- Paid.

- Pending.

- Overdue.

You can define:

```python
{
  "type": "object",
  "properties": {
    "payment_status": {
      "type": "string",
      "enum": [
        "paid",
        "pending",
        "overdue"
      ]
    }
  },
  "required": ["payment_status"],
  "additionalProperties": false
}
```

This establishes the allowed values for that field.

## JSON mode versus schema-constrained outputs

These terms are related, but they are not identical.

### JSON mode

JSON mode asks a model to return valid JSON.

For example:

```python
{
  "name": "Ahmad",
  "balance": 2500
}
```

It helps ensure that the response is valid JSON, but does not necessarily guarantee that the response contains exactly the fields or values required by your application.

### Schema-constrained structured outputs

Schema-constrained outputs use a defined schema to restrict the response structure.

For example, your application may require:

```python
{
  "name": "string",
  "balance": "number",
  "status": "paid | pending | overdue"
}
```

The model is guided to return data matching that schema.

Key difference

JSON mode

Produces valid JSON, but does not necessarily enforce your complete data schema.

Schema-constrained output

Enforces a specified response structure when supported by the model and API.

Even schema-constrained output does not guarantee factual correctness. You must still validate business rules and verify information against trusted data sources.

## Understanding Pydantic

Pydantic is a Python library used to define, validate, and manage structured data.

It is widely used in Python applications, including FastAPI applications.

Instead of manually checking every field, you can define a model.

### Install Pydantic

pip install pydantic

### Create a Pydantic model

- from pydantic import BaseModel

- class Customer(BaseModel):

- name: str

- age: int

- email: str

- customer = Customer(

- name="Ahmad",

- age=25,

- "

- )

- print(customer)

Pydantic validates the supplied data against the model.

### Add field constraints

- from pydantic import BaseModel, Field

- class Product(BaseModel):

- name: str

- price: float = Field(

- gt=0,

- description="Product price must be positive"

- )

- quantity: int = Field(

- ge=0

- )

Here:

- gt=0 means greater than zero.

- ge=0 means greater than or equal to zero.

Now consider:

- product = Product(

- name="Laptop",

- price=45000,

- quantity=3

- )

- print(product.model_dump())

**Output:**

```python
{
    "name": "Laptop",
    "price": 45000.0,
    "quantity": 3
}
```

Pydantic helps ensure that the data follows the application's defined model.

## Why structured outputs matter in Agentic AI

Imagine an AI agent managing customer purchases.

The user asks:

Add an order for Ahmad containing two keyboards at ₹1,500 each.

The model needs to identify:

- Customer name.

- Product.

- Quantity.

- Unit price.

- Total amount.

Instead of returning an ordinary paragraph, it can return structured data:

```python
{
  "customer": "Ahmad",
  "product": "Keyboard",
  "quantity": 2,
  "unit_price": 1500,
  "total": 3000
}
```

Your application can then validate this information and prepare an order.

### Structured outputs in an agent workflow

User Request

Add two keyboards to Ahmad's account

LLM

Extracts customer and order details

Structured JSON

Customer, product, quantity, price

Validation

Pydantic + business rules

Approved Tool Execution

Create order in the database

Final Response

Order successfully recorded

Structured outputs make it easier to connect language models with databases, APIs, and other application components.

# Practical project: Build a Structured Customer Order Extractor

No API key required

We will create a Python application that converts a customer order into structured data.

### Project requirements

The application should:

- Receive a customer order.

- Extract customer and product information.

- Represent the result as JSON.

- Validate the data using Pydantic.

- Calculate the total amount.

- Return a structured response.

For this exercise, we will use manually supplied data to demonstrate the structure and validation process. We will connect an actual LLM in the next implementation stage.

## Project structure

```text
structured_output_project/
│
├── main.py
├── models.py
└── requirements.txt

```
### Step 1: Install dependencies

pip install pydantic

### Step 2: Create data models

Create `models.py`.

- from pydantic import BaseModel, Field

- class OrderItem(BaseModel):

- product_name: str

- quantity: int = Field(

- gt=0

- )

- unit_price: float = Field(

- gt=0

- )

- class CustomerOrder(BaseModel):

- customer_name: str

- items: list[OrderItem]

- payment_status: str = Field(

- pattern="^(paid|pending|overdue)$"

- )

This defines the expected structure of an order.

### Step 3: Create the main application

Create `main.py`.

```python
import json

from models import CustomerOrder


# Simulated extracted information
order_data = {
    "customer_name": "Ahmad",

    "items": [
        {
            "product_name": "Keyboard",
            "quantity": 2,
            "unit_price": 1500
        },
        {
            "product_name": "Mouse",
            "quantity": 1,
            "unit_price": 500
        }
    ],

    "payment_status": "pending"
}


# Validate structured data
order = CustomerOrder(**order_data)


# Calculate total
total = sum(
    item.quantity * item.unit_price
    for item in order.items
)


# Generate final output
result = {
    "customer_name": order.customer_name,
    "items": [
        item.model_dump()
        for item in order.items
    ],
    "total_amount": total,
    "payment_status": order.payment_status
}


print(json.dumps(result, indent=4))

```
### Expected output
{
    "customer_name": "Ahmad",
    "items": [
        {
            "product_name": "Keyboard",
            "quantity": 2,
            "unit_price": 1500.0
        },
        {
            "product_name": "Mouse",
            "quantity": 1,
            "unit_price": 500.0
        }
    ],
    "total_amount": 3500.0,
    "payment_status": "pending"
}

### Step 4: Test invalid data

Try changing the quantity:

"quantity": -2

Pydantic will reject the invalid quantity because the model requires a positive integer.

Try changing the payment status:

"payment_status": "unknown"

Pydantic will reject this value because it is not one of the allowed statuses.

### Step 5: Handle validation errors

Wrap the validation process in an exception handler:

- from pydantic import ValidationError

- try:

- order = CustomerOrder(**order_data)

- print("Order validated successfully")

- except ValidationError as error:

- print("Invalid order data")

- print(error)

This allows your application to handle invalid model outputs more safely.

## Connecting structured outputs to an actual LLM

Now let's see how an LLM can generate structured responses directly.

The OpenAI Python SDK supports structured output using JSON Schema and Pydantic models through supported API features.

### Install dependencies

pip install openai pydantic

Set your API key as an environment variable.

### Define the output model

- from pydantic import BaseModel

- class OrderExtraction(BaseModel):

- customer_name: str

- product_name: str

- quantity: int

- unit_price: float

### Request a structured response

```python
from openai import OpenAI

client = OpenAI()

response = client.responses.parse(
    model="gpt-5.6",
    input=[
        {
            "role": "system",
            "content": (
                "Extract customer order information. "
                "Do not invent missing values."
            )
        },
        {
            "role": "user",
            "content": (
                "Ahmad ordered 2 keyboards. "
                "Each keyboard costs 1500 rupees."
            )
        }
    ],
    text_format=OrderExtraction
)

order = response.output_parsed

print(order)
```

The parsed result can be accessed as a Pydantic object.

For example:

- print(order.customer_name)

- print(order.product_name)

- print(order.quantity)

- print(order.unit_price)

This example illustrates the OpenAI Responses API parsing pattern. The model name is an example; use a currently supported model with structured-output support. Handle refusals and incomplete responses in production.

### Why is this useful?

The application does not need to extract fields manually from a paragraph.

Instead, it can work with validated fields:

- total = order.quantity * order.unit_price

- print("Total:", total)

This makes integration with databases and business applications easier.

## Structured outputs versus function calling

These concepts are often confused.

| Structured outputs | Function calling |
| --- | --- |
| Produces data in a defined format | Requests execution of an available tool |
| Focuses on response structure | Focuses on external operations |
| Often uses JSON Schema | Uses function/tool definitions |
| Useful for extraction and classification | Useful for APIs and actions |

They can also work together.

For example:

- The model extracts an order using structured output.

- The application validates the order.

- The model requests a database tool.

- The application creates the order.

- The model provides a final response.

## Common mistakes

- Assuming valid JSON means valid business data.

- Confusing JSON mode with schema-constrained output.

- Forgetting to validate numerical values.

- Allowing unexpected fields without considering the consequences.

- Assuming structured output guarantees factual accuracy.

- Failing to handle missing fields or model refusals.

- Directly inserting model-generated data into a database without validation.

- Using overly complicated schemas for simple tasks.

## Best practices

- Define schemas before building the application.

- Use clear field names and descriptions.

- Define mandatory and optional fields.

- Validate values using Pydantic or JSON Schema.

- Validate business rules separately.

- Handle missing data explicitly.

- Keep schemas simple and reusable.

- Use structured output when the application needs predictable data.

- Never treat schema validation as a replacement for security or authorisation checks.

## Chapter summary

In this chapter, you learned:

- Structured outputs provide predictable response formats.

- JSON represents structured data.

- JSON Schema defines expected data structures.

- JSON mode does not necessarily enforce a complete schema.

- Schema-constrained outputs can enforce predefined structures.

- Pydantic validates data in Python applications.

- Structured outputs are useful for extracting information and integrating LLMs with databases and APIs.

- Structured outputs and function calling solve different but complementary problems.

## Practice questions

Chapter 14 knowledge check

0/6 answered

1. What are structured outputs?

Responses following a predefined data structure

Unrestricted text responses

A neural network training method

A database backup technique

2. What does JSON stand for?

Java Standard Object Notation

JavaScript Object Notation

Joint System Output Network

Java Structured Object Network

3. What is the purpose of JSON Schema?

To train an LLM

To describe and validate expected JSON structures

To store images

To execute Python functions

4. Which Python library is commonly used for data validation?

Matplotlib

Pandas only

Pydantic

Seaborn

5. Does valid JSON guarantee factual correctness?

Yes

No

Only for numbers

Only for strings

6. What is the main difference between structured outputs and function calling?

They are exactly the same

Structured outputs format data; function calling requests tool execution

Function calling only generates text

Structured outputs always access databases

Submit answers

## Coding exercise

Extend the customer order extraction application.

Add these features:

- Customer ID.

- Customer phone number.

- Multiple products.

- Product categories.

- Discount percentage.

- Final payable amount.

- Payment status.

- Order date.

Requirements:

- Define Pydantic models.

- Validate required fields.

- Reject negative prices and quantities.

- Restrict payment status to predefined values.

- Calculate the final amount.

- Generate JSON output.

- Handle validation errors.

Bonus: Add a function that converts the validated order into an SQLite database record.

## Practical mini-project: AI-Powered Customer Order Extractor

Build a small application that accepts natural-language orders and converts them into structured customer records.

Example:

- Ahmad purchased 2 keyboards at ₹1,500 each

- and 1 mouse at ₹500. He has not paid yet.

Expected structured information:

```python
{
  "customer_name": "Ahmad",
  "items": [
    {
      "product": "Keyboard",
      "quantity": 2,
      "unit_price": 1500
    },
    {
      "product": "Mouse",
      "quantity": 1,
      "unit_price": 500
    }
  ],
  "total_amount": 3500,
  "payment_status": "pending"
}
```

Technical requirements:

- Python.

- OpenAI API (optional for the first version).

- Pydantic.

- JSON.

- SQLite.

- Error handling.

- Data validation.

Deliverables:

- Source code.

- Pydantic schemas.

- Sample JSON outputs.

- README.

- Example database records.

## Further reading

Next chapter

