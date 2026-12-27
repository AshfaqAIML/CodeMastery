---
lesson_id: AGENTIC-AI-CH01-L23
title: "Chapter 23 — Tools and Agents – Building Tool-Using Agents with LangChain"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 23
order: 23
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-23-tools-and-agents-building-tool-using-agents-with-langchain"
---

**Summary.** Chapter 23 — Tools and Agents – Building Tool-Using Agents with LangChain
**Prerequisites.** None recorded.

---

# Chapter 23 — Tools and Agents – Building Tool-Using Agents with LangChain

Part V – LangChain

Beginner to Intermediate

Theory + Practical · Python · Estimated study time: 2–3 hours

## Prerequisites

Chapters 1–22, especially:

- Understanding AI agents and tool calling.

- OpenAI API function calling.

- LangChain fundamentals.

- Prompt templates and chains.

- LCEL and runnable composition.

## Introduction

In the previous chapter, you learned how to connect prompts, language models, and output parsers to create reusable workflows.

However, a language model has an important limitation: it cannot directly interact with your computer, database, APIs, or external applications unless your application gives it access to those capabilities.

For example, imagine you ask an AI assistant:

Analyse my sales data, calculate total revenue, and tell me which product performed best.

A normal language model can explain how to perform this analysis, but it cannot access your actual sales database by itself.

You need to provide tools.

A tool is a function or capability that an AI application makes available to a model or agent.

Examples include:

- Calculator – perform mathematical calculations.

- Database query – retrieve customer or sales records.

- Web search – find information online.

- Python execution – perform data analysis.

- Email tool – send an email with permission.

- File reader – access document contents.

When an AI agent can select and use these tools to complete a task, it becomes much more useful.

## Learning objectives

By the end of this chapter, you should be able to:

- Understand tools and agents in LangChain.

- Create custom Python tools.

- Define tool names, descriptions, and input schemas.

- Use the @tool decorator.

- Understand how an LLM selects tools.

- Bind tools to a chat model.

- Execute tool calls and return results.

- Build an agent using LangChain's current agent interface.

- Handle tool errors and protect sensitive operations.

- Build a practical multi-tool business assistant.

## Understanding tools in LangChain

A tool is a function that an AI system can use to perform a particular task.

Consider this Python function:

- def calculate_total(price, quantity):

- return price * quantity

- print(calculate_total(500, 3))

**Output:**

```text
1500
```

This function calculates the total price of an order.

However, a language model cannot automatically call every Python function in your application.

You must expose the function as a tool with an appropriate name, description, and input schema.

### How a tool works

User request

Calculate the total price of 3 products costing ₹500 each.

AI model

Understands the request and selects the calculator tool.

Tool execution

calculate_total(500, 3)

Tool result

1500

AI response

The total price is ₹1,500.

The model chooses the tool, but your application executes the Python function. This separation is important for security and control.

## Creating your first LangChain tool

LangChain provides the `@tool` decorator to convert a normal Python function into a tool.

You can import it from:

from langchain_core.tools import tool

### Example: Calculator tool

- from langchain_core.tools import tool

- @tool

- def multiply_numbers(a: int, b: int) -> int:

- """Multiply two numbers and return the result."""

- return a * b

You have now created a LangChain tool.

Let's examine it:

- @tool converts the function into a LangChain tool.

- multiply_numbers is the tool's name.

- The docstring describes what the tool does.

- a and b are input parameters.

- The return value is the calculation result.

You can inspect its information:

- print(multiply_numbers.name)

- print(multiply_numbers.description)

- print(multiply_numbers.args)

You can also execute the tool directly:

```python
result = multiply_numbers.invoke({
    "a": 10,
    "b": 5
})

print(result)
```

**Output:**

```text
50
```

LangChain uses Python type hints to infer the input schema. Clear descriptions help the model understand when and how to use the tool.

LangChain Reference+1

### Creating a tool with multiple inputs

Let's create a tool for calculating the total price of an order.

- from langchain_core.tools import tool

- @tool

- def calculate_order_total(

- price: float,

- quantity: int,

- discount: float = 0

- ) -> float:

- """

- Calculate the total price of an order.

- Args:

- price: Price of one product.

- quantity: Number of products.

- discount: Discount percentage between 0 and 100.

- """

- if price < 0 or quantity < 0:

- raise ValueError("Price and quantity cannot be negative.")

- if not 0 <= discount <= 100:

- raise ValueError("Discount must be between 0 and 100.")

- total = price * quantity

- total -= total * discount / 100

- return round(total, 2)

Execute it:

```python
result = calculate_order_total.invoke({
    "price": 500,
    "quantity": 3,
    "discount": 10
})

print(result)
```

**Output:**

```text
1350.0
```

The calculation is:

- Product price = ₹500

- Quantity = 3

- Subtotal = ₹1,500

- Discount = 10%

- Final total = ₹1,350

This example shows why tools are useful: they let the application perform exact calculations instead of relying on the model to calculate everything itself.

## Understanding tool descriptions and schemas

A tool has three important characteristics.

| Component | Meaning |
| --- | --- |
| Name | Identifies the tool |
| Description | Explains what the tool does and when to use it |
| Input schema | Defines the arguments the tool accepts |

For example:

```python
@tool
def search_customer(customer_id: int) -> str:
    """Find a customer record using their unique customer ID."""
    return f"Customer record for ID {customer_id}"
```

The model can understand that:

- The tool is called search_customer.

- It searches for a customer.

- It requires a customer ID.

- The customer ID must be an integer.

A weak tool description can cause poor tool selection.

Compare:

"""Search customer."""

With:

- """Find a customer record using the customer's unique ID.

- Use this tool when the user asks for customer information."""

The second description is more useful because it explains both the purpose and the intended use.

## Creating tools with Pydantic schemas

For more complex applications, you may want to define your input schema explicitly.

Pydantic allows you to specify field descriptions, constraints, and validation.

- from pydantic import BaseModel, Field

- from langchain_core.tools import StructuredTool

- class OrderInput(BaseModel):

- price: float = Field(

- gt=0,

- description="Price of one product"

- )

- quantity: int = Field(

- gt=0,

- description="Number of products ordered"

- )

- discount: float = Field(

- ge=0,

- le=100,

- description="Discount percentage"

- )

- def calculate_total(

- price: float,

- quantity: int,

- discount: float

- ) -> float:

- subtotal = price * quantity

- return round(subtotal * (1 - discount / 100), 2)

- order_tool = StructuredTool.from_function(

- func=calculate_total,

- name="calculate_order_total",

- description="Calculate the final order amount after discount.",

- args_schema=OrderInput

- )

Execute it:

```python
result = order_tool.invoke({
    "price": 1000,
    "quantity": 2,
    "discount": 15
})

print(result)
```

**Output:**

```text
1700.0
```

Here, Pydantic validates the inputs before the function executes.

Use `@tool` for simple tools and explicit Pydantic schemas when you need more control over validation.

LangChain Reference+1

## Giving tools to a language model

Creating a tool is only the first step.

The next step is making the language model aware of the tools it can request.

LangChain supports this through `bind_tools()`.

```python
from langchain_openai import ChatOpenAI
from langchain_core.tools import tool
import os

model = ChatOpenAI(
    model=os.environ["OPENAI_MODEL"],
    use_responses_api=True
)

@tool
def get_product_price(product: str) -> str:
    """Find the price of a product in the sample product catalogue."""
    catalogue = {
        "laptop": 55000,
        "keyboard": 1500,
        "mouse": 700
    }

    price = catalogue.get(product.lower())

    if price is None:
        return "Product not found."

    return f"{product}: ₹{price}"


model_with_tools = model.bind_tools([
    get_product_price
])

response = model_with_tools.invoke(
    "What is the price of a laptop?"
)

print(response.tool_calls)
```

The model receives the tool's description and schema. It may respond with a tool call rather than a normal answer.

A representative tool-call structure looks like:

```python
[
    {
        "name": "get_product_price",
        "args": {
            "product": "laptop"
        },
        "id": "call_example",
        "type": "tool_call"
    }
]
```

The exact call ID and representation are generated at runtime.

Important distinction: `bind_tools()` is not the complete agent loop.

It makes tools available to the model and allows the model to request them. Your application still needs to execute the requested functions and return their results, unless you use an agent implementation that manages this loop for you.

## Building an agent with create_agent

Now we reach the central topic of this chapter.

In earlier examples, you connected tools to a model using `bind_tools()`. You still had to manage the execution loop yourself.

LangChain provides a higher-level function called `create_agent()`.

It creates an agent that can:

- Receive a user request.

- Send the request and available tools to the model.

- Receive a tool call from the model.

- Execute the selected tool.

- Return the tool result to the model.

- Continue until the task is complete.

The current LangChain documentation uses `create_agent` as its standard interface for building agents.

Docs by LangChain+1

### Agent architecture

User request

Agent

Model + instructions + available tools

Model decides whether a tool is needed

Tool call

Execute a Python function or API

Direct response

Answer without a tool

Tool result returned to model

The agent can decide whether another tool is needed.

Final answer to the user

### Basic agent implementation

```python
import os
from dotenv import load_dotenv

from langchain.agents import create_agent
from langchain_openai import ChatOpenAI
from langchain_core.tools import tool

load_dotenv()

model = ChatOpenAI(
    model=os.environ["OPENAI_MODEL"],
    use_responses_api=True
)

@tool
def get_weather(city: str) -> str:
    """Get sample weather information for a city."""
    weather_data = {
        "srinagar": "18°C, cloudy",
        "delhi": "30°C, sunny",
        "mumbai": "29°C, humid"
    }

    return weather_data.get(
        city.lower(),
        "Weather information is unavailable."
    )

agent = create_agent(
    model=model,
    tools=[get_weather],
    system_prompt=(
        "You are a helpful assistant. "
        "Use the weather tool when the user asks "
        "for weather information."
    )
)

result = agent.invoke({
    "messages": [
        {
            "role": "user",
            "content": "What is the weather in Srinagar?"
        }
    ]
})

print(result["messages"][-1].content)
```

The weather values here are sample data, not live weather information.

### Understanding the code

Model

- model = ChatOpenAI(

- model=os.environ["OPENAI_MODEL"],

- use_responses_api=True

- )

Connects your application to the selected OpenAI model.

Tool

- @tool

- def get_weather(city: str) -> str:

Creates a tool that accepts a city name.

Agent

- agent = create_agent(

- model=model,

- tools=[get_weather],

- system_prompt="You are a helpful assistant."

- )

Creates the agent and makes the tool available to it.

Invocation

```python
result = agent.invoke({
    "messages": [
        {"role": "user", "content": "What is the weather in Srinagar?"}
    ]
})
```

Starts the agent workflow.

Final answer

print(result["messages"][-1].content)

Displays the latest message in the returned conversation state.

The agent manages the tool execution cycle for you. You do not have to write the entire tool-calling loop manually.

## Creating multiple tools for one agent

Real-world applications usually need more than one tool.

Imagine building an assistant for a small shopkeeper. The shopkeeper wants to:

- Check product prices.

- Calculate order totals.

- Check product availability.

- Calculate discounts.

We can create four tools and give them to one agent.

### Create the tools

```python
from langchain_core.tools import tool

products = {
    "laptop": {
        "price": 55000,
        "stock": 5
    },
    "keyboard": {
        "price": 1500,
        "stock": 20
    },
    "mouse": {
        "price": 700,
        "stock": 35
    }
}


@tool
def get_product_price(product: str) -> str:
    """Find the unit price of a product."""
    item = products.get(product.lower())

    if item is None:
        return "Product not found."

    return f"{product}: ₹{item['price']}"


@tool
def check_stock(product: str) -> str:
    """Check the available stock quantity of a product."""
    item = products.get(product.lower())

    if item is None:
        return "Product not found."

    return f"Available stock: {item['stock']}"


@tool
def calculate_total(price: float, quantity: int) -> float:
    """Calculate total price using unit price and quantity."""
    if price < 0 or quantity < 0:
        raise ValueError("Invalid price or quantity.")

    return round(price * quantity, 2)


@tool
def calculate_discount(
    amount: float,
    discount_percentage: float
) -> float:
    """Calculate the final amount after a percentage discount."""
    if amount < 0:
        raise ValueError("Amount cannot be negative.")

    if not 0 <= discount_percentage <= 100:
        raise ValueError("Discount must be between 0 and 100.")

    return round(
        amount * (1 - discount_percentage / 100),
        2
    )

```
### Connect all tools to one agent
from langchain.agents import create_agent
from langchain_openai import ChatOpenAI
import os

model = ChatOpenAI(
    model=os.environ["OPENAI_MODEL"],
    use_responses_api=True
)

tools = [
    get_product_price,
    check_stock,
    calculate_total,
    calculate_discount
]

shop_agent = create_agent(
    model=model,
    tools=tools,
    system_prompt="""
    You are a shop management assistant.

    You can:
    - Check product prices.
    - Check product stock.
    - Calculate order totals.
    - Calculate discounts.

    Use the appropriate tools when necessary.
    Do not invent product prices or stock quantities.
    Explain the results clearly.
    """
)

result = shop_agent.invoke({
    "messages": [
        {
            "role": "user",
            "content": (
                "Find the price of a keyboard, "
                "check its stock, and calculate the cost "
                "of 3 keyboards with a 10% discount."
            )
        }
    ]
})

print(result["messages"][-1].content)

The agent can select the relevant tools and combine their results.

A possible workflow is:

- User request

- |

- v

- Shop Agent

- |

- +----> get_product_price()

- |

- +----> check_stock()

- |

- +----> calculate_total()

- |

- +----> calculate_discount()

- |

- v

- Final response

The exact tool sequence depends on the model's decisions. The model might call independent tools in parallel, or use one result before requesting another.

Important: The agent is not guaranteed to choose the correct tools every time. Test it with different questions and validate the results.

## Understanding the difference between chains and agents

You have now learned about two important LangChain concepts.

They may look similar, but they solve different problems.

| Feature | Chain | Agent |
| --- | --- | --- |
| Workflow | Usually predefined | Can make runtime decisions |
| Execution | Follows programmed composition | Can select tools |
| Tool selection | Usually explicitly configured | Model can choose |
| Flexibility | Depends on the workflow | More adaptable |
| Complexity | Usually simpler | Requires more safeguards |
| Best use | Predictable workflows | Tasks requiring decisions and actions |

### Example: Chain

- Input

- |

- v

- Generate outline

- |

- v

- Write lesson

- |

- v

- Generate quiz

- |

- v

- Output

The sequence is already defined by the developer.

### Example: Agent

- User request

- |

- v

- Agent decides what is required

- |

- +----> Calculator

- |

- +----> Database

- |

- +----> Product search

- |

- v

- Final answer

The agent selects tools according to the task.

A useful rule: Prefer a chain when the workflow is predictable. Use an agent when the application needs to choose among tools or actions dynamically.

## Handling tool errors

Tools can fail for several reasons:

- Invalid input.

- Database connection failure.

- API timeout.

- Missing records.

- Network problems.

- Permission errors.

Your agent should handle these situations without crashing unnecessarily.

For example:

- @tool

- def divide_numbers(a: float, b: float) -> str:

- """Divide the first number by the second number."""

- if b == 0:

- return "Error: Division by zero is not allowed."

- return str(a / b)

Here, the tool returns a controlled error message instead of allowing a division-by-zero exception to crash the workflow.

For more advanced applications, LangChain tools also support `ToolException` and configurable error handling.

LangChain Reference+1

### Best practices for tool error handling

- Validate inputs before performing operations.

- Return understandable error messages.

- Log technical errors securely.

- Use retries for temporary failures.

- Do not expose database credentials or internal stack traces.

- Set sensible execution limits.

- Make important operations safe to retry.

## Security when building tool-using agents

Giving an AI agent tools also gives it the ability to affect external systems.

This creates additional security risks.

Consider an agent with these tools:

- read_customer()

- update_customer()

- delete_customer()

- send_email()

- transfer_payment()

A mistake in tool selection could cause serious problems.

### Read-only vs write tools

| Tool type | Example | Risk |
| --- | --- | --- |
| Read-only | Check product price | Generally lower |
| Read-only | View customer order | Privacy concerns |
| Write | Update customer details | Data modification |
| Destructive | Delete customer record | High |
| Financial | Process payment | High |

### Human approval

For sensitive operations, require a person to approve the action.

Example:

- User requests a payment

- |

- v

- AI agent prepares payment details

- |

- v

- Validation

- |

- v

- Human approval required

- |

- +---- Rejected

- |        |

- |        v

- |   Cancel action

- |

- +---- Approved

- |

- v

- Payment execution

The model should not be the only authority deciding whether a sensitive operation is permitted.

### Security rules

- Give tools only the permissions they require.

- Use application-level authorization.

- Never allow the model to bypass user permissions.

- Validate all tool arguments.

- Require confirmation for destructive or financial actions.

- Protect API keys and database credentials.

- Keep audit logs of important operations.

- Treat information retrieved from external sources as untrusted input.

Remember: An AI agent should not automatically receive administrator access just because it needs to perform a task.

## Practical project: Multi-Tool Shop Management Assistant

Chapter project

Now combine the concepts into a small application.

### Project objective

Create an AI shop assistant that can:

- Check product prices.

- Check inventory.

- Calculate order totals.

- Calculate discounts.

- Answer general shop-related questions.

### Project structure

```text
shop_management_agent/
│
├── main.py
├── tools.py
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
    raise ValueError("Missing OpenAI API key.")

if not model_name:
    raise ValueError("Missing OPENAI_MODEL.")

model = ChatOpenAI(
    model=model_name,
    use_responses_api=True
)

### tools.py
from langchain_core.tools import tool

inventory = {
    "laptop": {"price": 55000, "stock": 5},
    "keyboard": {"price": 1500, "stock": 20},
    "mouse": {"price": 700, "stock": 35},
    "monitor": {"price": 12000, "stock": 8}
}


@tool
def search_product(product: str) -> str:
    """Find a product's price and availability."""

    item = inventory.get(product.lower())

    if not item:
        return "Product not found."

    return (
        f"Product: {product}\n"
        f"Price: ₹{item['price']}\n"
        f"Stock: {item['stock']}"
    )


@tool
def calculate_order(
    price: float,
    quantity: int
) -> str:
    """Calculate the total order amount."""

    if price < 0 or quantity <= 0:
        return "Invalid price or quantity."

    total = price * quantity

    return f"Total order amount: ₹{total}"


@tool
def apply_discount(
    amount: float,
    percentage: float
) -> str:
    """Calculate an order amount after a percentage discount."""

    if amount < 0 or not 0 <= percentage <= 100:
        return "Invalid amount or discount."

    discount = amount * percentage / 100
    final_amount = amount - discount

    return (
        f"Discount: ₹{discount:.2f}\n"
        f"Final amount: ₹{final_amount:.2f}"
    )

### main.py
from langchain.agents import create_agent

from config import model
from tools import (
    search_product,
    calculate_order,
    apply_discount
)

tools = [
    search_product,
    calculate_order,
    apply_discount
]

agent = create_agent(
    model=model,
    tools=tools,
    system_prompt="""
    You are a shop management assistant.

    Your responsibilities:
    1. Find product prices.
    2. Check stock availability.
    3. Calculate order totals.
    4. Calculate discounts.

    Rules:
    - Use tools for product information.
    - Never invent prices or inventory.
    - Explain calculations clearly.
    - Do not claim that an order was placed.
    - You cannot perform actual payments.
    """
)


def run_agent():
    print("Shop Management AI Assistant")
    print("Type 'exit' to stop.")

    while True:
        question = input("\nYou: ").strip()

        if question.lower() == "exit":
            print("Assistant: Goodbye!")
            break

        if not question:
            continue

        try:
            result = agent.invoke({
                "messages": [
                    {"role": "user", "content": question}
                ]
            })

            print("\nAssistant:")
            print(result["messages"][-1].content)

        except Exception as error:
            print("Something went wrong.")
            # Log technical details securely in a real application.
            print(f"Error type: {type(error).__name__}")


if __name__ == "__main__":
    run_agent()

### Run the project

Install the packages:

pip install -U langchain langchain-core langchain-openai python-dotenv

Save the dependencies:

pip freeze > requirements.txt

Run:

python main.py

Try these questions:

- What is the price of a laptop?

- How many keyboards are available?

- Calculate the price of 3 keyboards.

- Calculate the cost of 2 monitors with a 10% discount.

- What products are available in the shop?

The agent can select the appropriate tools based on each question.

### Project limitations

This is a learning prototype, not a production shop management system.

- Inventory is stored in Python memory.

- Data is not persistent.

- There is no customer authentication.

- There is no actual order placement.

- There is no payment integration.

- There is no human approval interface.

A production version would need a database, authentication, authorization, audit logs, and controlled write operations.

## Common mistakes

| Mistake | Better approach |
| --- | --- |
| Writing unclear tool descriptions | Explain exactly when to use each tool |
| Giving the agent too many tools | Start with a small, focused toolset |
| Trusting model-generated calculations | Use Python tools for exact calculations |
| Allowing unrestricted database access | Use permission-limited queries |
| Using tools without validation | Validate all inputs |
| Assuming every request needs a tool | Allow direct responses when appropriate |
| Allowing destructive actions automatically | Require human approval |
| Ignoring tool failures | Add error handling and logging |

## Chapter summary

You have learned how to connect external capabilities to AI applications using LangChain.

| Concept | Purpose |
| --- | --- |
| Tool | Gives an AI application an external capability |
| @tool | Converts a Python function into a tool |
| Tool description | Explains when and how to use a tool |
| Input schema | Defines accepted arguments |
| Pydantic | Validates structured tool inputs |
| bind_tools() | Makes tools available to a model |
| create_agent() | Creates an agent that manages the tool-calling loop |
| Tool execution | Runs the selected function |
| Human approval | Adds control over sensitive operations |

The most important difference to remember:

A chain follows a workflow you define. An agent can decide which available tools to use while completing a task.

## Knowledge check

Chapter 23 quiz

0/8 answered

1. What is a LangChain tool?

A database table

A capability an AI application can execute

A language model

A prompt template

2. What does the @tool decorator do?

Trains a model

Creates a database

Converts a Python function into a LangChain tool

Deploys an agent

3. Why are tool descriptions important?

They increase model size

They help the model understand when to use a tool

They store API keys

They replace validation

4. What does bind_tools() do?

Automatically executes every function

Makes tools available to the model

Creates a database

Stores conversation history

5. Which function creates a LangChain agent?

create_agent()

create_prompt()

make_chain()

build_database()

6. What is the main difference between a chain and an agent?

Chains use Python, agents do not

Agents can make runtime tool-selection decisions

Chains cannot use models

Agents never need prompts

7. What should happen before a sensitive payment action?

The model should execute immediately

The tool should ignore user permissions

Validation and appropriate human approval

Nothing

8. Does create_agent() manage the tool-calling loop?

No

Yes, for its configured tools

Only for calculators

Only when there is one tool

Submit answers

## Practical coding assignment

Your assignment

Build a Multi-Tool AI Data Assistant.

Your assistant should have these tools:

- read_csv_file() – read a CSV file.

- calculate_average() – calculate the average of a numeric column.

- find_max_value() – find the maximum value.

- count_records() – count the number of records.

Use `create_agent()` to connect all four tools.

Test it with a sales dataset and ask:

- How many records are available?

- What is the average sales amount?

- Which record has the highest sales?

- Summarise the sales performance.

Additional challenge: Add a tool that saves a report to a file, but require explicit user approval before writing.

## Completion checklist

My learning progress

## 0%

I understand what LangChain tools are.

I can create tools using @tool.

I can define tool schemas using Pydantic.

I understand bind_tools().

I can create an agent using create_agent().

I can connect multiple tools to one agent.

I understand chains versus agents.

I can handle tool errors.

I understand tool security and human approval.

I have built the Multi-Tool Shop Assistant.

## Further reading

## Next chapter preview

Chapter 24 · Part V

# Memory in LangChain – Building Context-Aware AI Applications

You will learn how to make AI applications remember previous interactions and maintain useful context.

Topics include:

- Why AI applications need memory.

- Conversation history and message storage.

- Short-term and long-term memory.

- LangGraph checkpointing.

- Persistent memory with databases.

- Managing conversation threads.

- Building a conversational AI assistant.

Estimated study time: 2–3 hours

Type `next` to begin Chapter 24.

