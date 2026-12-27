---
lesson_id: AGENTIC-AI-CH01-L10
title: "Chapter 10 — The Agent Lifecycle – From Task Initiation to Completion"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 18
order: 10
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-10-the-agent-lifecycle-from-task-initiation-to-completion"
---

**Summary.** Chapter 10 — The Agent Lifecycle – From Task Initiation to Completion
**Prerequisites.** None recorded.

---

# Chapter 10 — The Agent Lifecycle – From Task Initiation to Completion

Beginner

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisites: Chapters 1–9

## Introduction

An AI agent does not simply receive a question and generate an answer. A capable agent follows a sequence of steps to understand a task, collect relevant information, create a plan, use tools, evaluate results, and complete the requested work.

This complete process is called the Agent Lifecycle.

Consider a business owner who asks:

Analyse my monthly sales, identify the best-selling product, calculate total revenue, and prepare a short report.

A basic chatbot might explain how to analyse sales. An agentic system can follow a workflow:

- Understand the request.

- Check whether the required sales data is available.

- Plan the analysis.

- Select appropriate tools.

- Execute calculations.

- Check the results.

- Correct errors if necessary.

- Generate the report.

- Save relevant results.

The lifecycle provides structure and control to this process.

## Learning objectives

By the end of this chapter, you should be able to:

- Explain the stages of an AI agent's lifecycle.

- Understand how agents move from user requests to completed tasks.

- Differentiate linear workflows, iterative agent loops, and human-in-the-loop workflows.

- Understand agent state and control flow.

- Implement a complete deterministic agent lifecycle in Python.

- Apply retry mechanisms, validation, logging, and stopping conditions.

## What is the Agent Lifecycle?

The Agent Lifecycle is the sequence of stages an AI agent follows while completing a task.

It describes how an agent receives instructions, makes decisions, interacts with its environment, evaluates outcomes, and determines when to stop.

A typical lifecycle looks like this:

## Agent lifecycle architecture

User Request

Task initiation

Understand and Validate

Interpret the goal and check requirements

Gather Context and Plan

Memory, inputs, task decomposition

Select Tools and Execute

Choose tools and perform actions

Observe and Evaluate

Check whether the result meets the goal

Success?

If not, recover or replan within defined limits

No

Retry / Replan

Yes

Complete task

Final Response and Logging

Report results and record relevant information

The important point is that an agent may repeat certain stages. If execution fails or the result is incomplete, it can revise its plan and try again.

## The 12 stages of an agent lifecycle

### Task initiation

The lifecycle begins when the agent receives a task.

Example:

- Analyse the sales.csv file and generate

- a report showing monthly revenue.

The request can come from:

- A user message.

- An application.

- An API request.

- A scheduled event.

- Another AI agent.

### Goal interpretation and validation

The agent must identify what the user actually wants.

For example:

- User request:

- Analyse monthly sales.

- Interpreted goal:

- 1. Read sales data.

- 2. Calculate monthly revenue.

- 3. Identify the best-performing month.

- 4. Generate a summary.

It should also validate the task.

Questions include:

- Is the request understandable?

- Is the required data available?

- Are the necessary permissions available?

- Is the task within the agent's capabilities?

If essential information is missing, the agent should ask the user rather than invent it.

### Context gathering

The agent collects information needed to complete the task.

Context can come from:

| Source | Example |
| --- | --- |
| Conversation | Previous user instructions |
| Memory | Saved preferences |
| Files | Sales CSV file |
| Database | Customer records |
| Environment | Current application state |
| External tools | Weather or financial APIs |

Context helps the agent make decisions based on available information.

### Planning and task decomposition

A large task should be divided into smaller steps.

For example:

- Main Goal: Generate Sales Report

- Step 1: Load sales data

- Step 2: Validate columns

- Step 3: Calculate total revenue

- Step 4: Group sales by month

- Step 5: Find best-selling product

- Step 6: Generate report

This is called task decomposition.

It makes complex tasks easier to execute, monitor, and debug.

### Tool selection

The agent identifies which tools are required for each step.

| Task | Tool |
| --- | --- |
| Read CSV | Pandas |
| Calculate revenue | Python |
| Query database | SQL |
| Search information | Web search |
| Create chart | Matplotlib |
| Send report | Email API |

A tool should be selected according to the task, not simply because it is available.

### Execution

The agent performs the planned actions.

For example:

```python
import pandas as pd

data = pd.read_csv("sales.csv")

total_revenue = (
    data["quantity"] * data["price"]
).sum()

print(total_revenue)
```

The agent executes tools and collects their outputs.

Some actions may be read-only, while others may change external systems. Sending an email, deleting a file, or updating a database requires stronger permission controls.

### Observation and feedback

After executing an action, the agent observes its result.

For example:

- Action:

- Calculate total revenue.

- Observation:

- Total revenue = ₹85,000.

- Status:

- Calculation completed.

An observation tells the agent what happened. It does not automatically mean the task was successful.

### Evaluation and validation

The agent checks whether the result satisfies the original goal.

For example:

- Was the CSV loaded correctly?

- Are the required columns present?

- Are there missing values?

- Is the calculated revenue valid?

- Was the report generated?

A result should be evaluated against explicit conditions rather than assumed correct because the tool returned something.

### Replanning, retry, and recovery

Sometimes an action fails.

Example:

- Attempt 1:

- Load sales.csv

- Result:

- File not found.

- Recovery:

- Check the configured file location.

- Attempt 2:

- Load the correct file path.

- Result:

- Success.

An agent can recover by:

- Retrying a temporary failure.

- Correcting an invalid parameter.

- Selecting another tool.

- Revising the plan.

- Asking the user for missing information.

Retries should be limited. Repeating the same failed action indefinitely is not intelligent behaviour.

### Human approval

Some tasks require human confirmation before execution.

Examples:

- Sending an email to a customer.

- Making a financial transaction.

- Deleting important files.

- Publishing content.

- Updating sensitive records.

A human-in-the-loop system pauses and requests approval before proceeding.

### Completion and final response

When all required conditions are satisfied, the agent completes the task.

Example:

- Sales analysis completed.

- Total revenue: ₹85,000

- Best-performing month: November

- Best-selling product: Laptop

- Report generated successfully.

The final response should communicate what was completed and mention any limitations or failures.

### Logging and post-task learning

The agent records useful information about its execution.

Logs may include:

- Task ID.

- User request.

- Execution steps.

- Tool calls.

- Errors.

- Retry attempts.

- Completion status.

- Execution duration.

The system may also save appropriate information to memory.

However, logging and memory are different:

- Logging records what happened.

- Memory stores selected information that may help future tasks.

Sensitive information should not be stored unnecessarily.

## Three common lifecycle patterns

Not every agent follows exactly the same execution pattern.

### Linear workflow

A linear workflow follows predefined steps in order.

- Start

- |

- Load Data

- |

- Calculate Revenue

- |

- Generate Report

- |

- Finish

Best for predictable tasks with known steps.

Example: generating a daily sales report.

### Iterative agent loop

An iterative agent can evaluate results and repeat actions.

- Receive Task

- |

- Plan

- |

- Execute

- |

- Evaluate

- |

- Successful?

- /     \

- No       Yes

- |         |

- Replan   Complete

- |

- Execute Again

Best for tasks that require reasoning, feedback, and recovery.

Example: researching a topic and checking whether sufficient evidence has been collected.

### Human-in-the-loop workflow

A human-in-the-loop workflow requires approval at selected stages.

- Receive Request

- |

- Plan

- |

- Prepare Action

- |

- Request Approval

- |

- Approved?

- /      \

- No        Yes

- |          |

- Stop      Execute

- |

- Validate

- |

- Complete

Best for high-impact actions and sensitive operations.

## Understanding agent state management

An agent needs to track its current condition while working.

This information is called agent state.

Consider the following example:

```python
agent_state = {
    "task": "Generate sales report",
    "status": "running",
    "current_step": "Calculate revenue",
    "results": {},
    "errors": [],
    "retry_count": 0,
    "history": []
}
```

Important state variables:

| Variable | Purpose |
| --- | --- |
| task | Original user request |
| status | Current task status |
| current_step | Step being executed |
| results | Collected outputs |
| errors | Recorded failures |
| retry_count | Number of retries |
| history | Previous execution events |

A well-designed state system makes it easier to resume tasks, debug problems, and understand what the agent has done.

## Control flow in AI agents

Control flow determines how an agent moves between actions.

Sequential execution: Tasks execute one after another.

Conditional execution: The next action depends on a condition.

- if revenue > 50000:

- print("Revenue target achieved")

- else:

- print("Revenue target not achieved")

Loops: An action repeats until a condition is met or a limit is reached.

Parallel execution: Independent tasks run simultaneously. For example, an agent may retrieve information from two independent sources at the same time.

Timeouts and iteration limits: Prevent an agent from running indefinitely. A production agent should have maximum retries, execution time limits, and clear stopping conditions.

# Practical implementation: Build a complete lifecycle agent

We will build a simple sales analysis agent using Python.

No API key required

This project simulates the lifecycle of an agent. It uses predefined logic rather than an LLM to make decisions. Later chapters will introduce LLM-enabled agents.

## Project requirements

The agent should:

- Receive a sales analysis task.

- Validate the task.

- Gather sales data.

- Create an execution plan.

- Select appropriate tools.

- Execute calculations.

- Observe the results.

- Evaluate the output.

- Retry a failed operation within a limit.

- Generate a final report.

## Complete Python implementation

```python
import logging
from dataclasses import dataclass, field
from typing import Any

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s: %(message)s"
)


# Agent state
@dataclass
class AgentState:
    task: str
    status: str = "created"
    current_step: str = ""
    results: dict = field(default_factory=dict)
    errors: list = field(default_factory=list)
    history: list = field(default_factory=list)
    retry_count: int = 0


# Agent implementation
class LifecycleAgent:

    def __init__(self, max_retries=2):
        self.max_retries = max_retries
        self.sales_data = [
            {"product": "Laptop", "quantity": 2, "price": 40000},
            {"product": "Mouse", "quantity": 5, "price": 500},
            {"product": "Keyboard", "quantity": 3, "price": 1500},
            {"product": "Laptop", "quantity": 1, "price": 40000},
        ]

    # Stage 1: Validate request
    def validate_task(self, state):
        if not state.task.strip():
            raise ValueError("Task cannot be empty")

        if "sales" not in state.task.lower():
            raise ValueError("Unsupported task")

        state.status = "validated"
        state.history.append("Task validated")

    # Stage 2: Gather context
    def gather_context(self, state):
        state.current_step = "Gather sales data"

        if not self.sales_data:
            raise ValueError("Sales data is unavailable")

        state.results["data"] = self.sales_data
        state.history.append("Sales data gathered")

    # Stage 3: Create plan
    def create_plan(self, state):
        state.status = "planning"

        state.results["plan"] = [
            "Calculate total revenue",
            "Find best-selling product",
            "Validate results",
            "Generate report"
        ]

        state.history.append("Execution plan created")

    # Stage 4: Select tools
    def select_tools(self, state):
        state.results["tools"] = {
            "revenue": "Python calculation",
            "product": "Python aggregation",
            "report": "Report generator"
        }

        state.history.append("Tools selected")

    # Stage 5: Execute actions
    def execute(self, state):
        state.current_step = "Calculate sales"

        data = state.results["data"]

        total_revenue = sum(
            item["quantity"] * item["price"]
            for item in data
        )

        product_totals = {}

        for item in data:
            product = item["product"]

            product_totals[product] = (
                product_totals.get(product, 0)
                + item["quantity"]
            )

        best_product = max(
            product_totals,
            key=product_totals.get
        )

        state.results["revenue"] = total_revenue
        state.results["product_totals"] = product_totals
        state.results["best_product"] = best_product

        state.history.append("Calculations executed")

    # Stage 6: Evaluate results
    def evaluate(self, state):
        revenue = state.results.get("revenue")

        if revenue is None or revenue < 0:
            return False

        if not state.results.get("best_product"):
            return False

        state.history.append("Results validated")
        return True

    # Stage 7: Retry and recovery
    def run_with_recovery(self, state):
        while state.retry_count <= self.max_retries:

            try:
                self.execute(state)

                if self.evaluate(state):
                    return True

                raise ValueError("Validation failed")

            except Exception as error:
                state.errors.append(str(error))
                state.retry_count += 1

                logging.warning(
                    "Attempt failed: %s", error
                )

                if state.retry_count > self.max_retries:
                    return False

                logging.info("Retrying task...")

        return False

    # Stage 8: Generate final report
    def generate_report(self, state):
        return {
            "status": "completed",
            "total_revenue": state.results["revenue"],
            "best_product": state.results["best_product"],
            "product_totals": state.results["product_totals"],
            "retry_count": state.retry_count
        }

    # Complete lifecycle
    def run(self, task):

        state = AgentState(task=task)

        try:
            logging.info("Task initiated")

            self.validate_task(state)
            self.gather_context(state)
            self.create_plan(state)
            self.select_tools(state)

            success = self.run_with_recovery(state)

            if not success:
                state.status = "failed"
                return {
                    "status": "failed",
                    "errors": state.errors
                }

            state.status = "completed"

            report = self.generate_report(state)

            logging.info("Task completed")

            return report

        except Exception as error:
            state.status = "failed"
            state.errors.append(str(error))

            logging.error("Task failed: %s", error)

            return {
                "status": "failed",
                "errors": state.errors
            }


# Run the agent
agent = LifecycleAgent()

result = agent.run(
    "Analyse my sales data and generate a report"
)

print("\nFINAL REPORT")
print(result)

```
## Understanding the implementation

AgentState: Stores the task, status, results, errors, retry count, and execution history.

validate_task(): Checks whether the task is valid and supported.

gather_context(): Collects the sales data needed for analysis.

create_plan(): Defines the steps that the agent should follow.

select_tools(): Associates each task with an appropriate tool.

execute(): Calculates revenue and identifies the best-selling product by quantity.

evaluate(): Checks whether the calculated results are valid.

run_with_recovery(): Retries execution when an error occurs, subject to the retry limit.

generate_report(): Creates the final result.

run(): Coordinates the complete lifecycle.

## Expected output

FINAL REPORT

Completed

Total revenue

# ₹1,30,000

Best-selling product

# Laptop

Product quantities

| Product | Quantity sold |
| --- | --- |
| Laptop | 3 |
| Mouse | 5 |
| Keyboard | 3 |

The revenue calculation multiplies quantity by unit price for every sale.

## Important limitations of this implementation

This project demonstrates lifecycle management, not a fully autonomous LLM agent.

- The task interpretation uses simple keyword validation.

- The plan is predefined.

- Tool selection is predefined.

- The agent does not independently reason using an LLM.

- The retry mechanism handles execution errors but does not create a genuinely new plan.

- Human approval is not implemented because this example performs only local calculations.

These limitations are intentional. The objective is to understand the lifecycle before introducing LLM-based decision-making.

## Reliability and security best practices

When developing real-world agents, consider the following:

| Practice | Why it matters |
| --- | --- |
| Input validation | Prevents invalid requests |
| Permission controls | Limits access to tools and data |
| Retry limits | Prevents endless execution |
| Timeouts | Stops long-running operations |
| Logging | Helps investigate failures |
| Result validation | Prevents unreliable outputs |
| Human approval | Protects sensitive operations |
| Idempotency | Prevents duplicate effects from repeated actions |
| Clear stopping conditions | Ensures the agent knows when to stop |

What is idempotency?

An operation is idempotent when repeating it produces the same intended result as performing it once.

For example, setting a customer's account status to `active` is generally idempotent. Charging a customer's card twice is not.

This distinction becomes important when an agent retries failed operations involving external systems.

## Common mistakes

- Treating every task as a simple linear workflow.

- Allowing unlimited retries.

- Executing tools without checking permissions.

- Assuming a successful tool call means the task succeeded.

- Failing to track the agent's state.

- Forgetting to validate the final output.

- Allowing sensitive actions without human approval.

- Storing unnecessary personal or confidential information in memory.

## Best practices

- Break complex tasks into smaller steps.

- Define clear success criteria before execution.

- Keep track of task state.

- Separate planning, execution, and evaluation.

- Use retries only for recoverable errors.

- Require approval for high-impact actions.

- Maintain execution logs.

- Define maximum iterations and time limits.

- Return a clear final report.

## Chapter summary

In this chapter, you learned that the Agent Lifecycle describes how an AI agent moves from receiving a request to completing a task.

The main stages are:

- Task initiation.

- Goal interpretation and validation.

- Context gathering.

- Planning and decomposition.

- Tool selection.

- Execution.

- Observation.

- Evaluation.

- Recovery and replanning.

- Human approval.

- Completion.

- Logging and memory updates.

You also implemented a Python-based lifecycle agent that performs sales analysis without requiring an API key.

## Practice questions

Chapter 10 knowledge check

0/5 answered

1. What is the main purpose of the agent lifecycle?

To make an agent generate longer answers

To organise and control task execution from start to completion

To replace every external tool

To eliminate the need for validation

2. What happens during context gathering?

The agent collects relevant information

The agent deletes its memory

The agent generates the final response

The agent stops execution

3. Why does an agent evaluate its results?

To increase token usage

To check whether the result meets the task requirements

To avoid using tools

To automatically approve every action

4. What is a human-in-the-loop workflow?

An agent that never stops

A workflow that includes human review or approval

A system that uses only databases

An agent that runs without tools

5. Why should retries be limited?

To prevent endless execution and repeated failures

To prevent all tool calls

To remove task history

To disable validation

Submit answers

## Coding exercise

Modify the Python lifecycle agent to include the following features:

- Add a new tool that calculates average order value.

- Add a condition that rejects sales data containing negative quantities or prices.

- Record the current execution stage in the agent state.

- Add a maximum execution time or another suitable timeout mechanism.

- Include a detailed execution history in the final report.

Expected outcome: Your agent should validate the sales data, calculate revenue and average order value, identify the best-selling product, and return a complete report.

## Part II mini-project: Build a Basic Planning Agent

Part II final project

You have now studied the five fundamental building blocks of an AI agent:

| Chapter | Core concept |
| --- | --- |
| Chapter 6 | Agent architecture |
| Chapter 7 | Planning and reasoning |
| Chapter 8 | Memory systems |
| Chapter 9 | Tool calling |
| Chapter 10 | Agent lifecycle |

Your mini-project is to combine them into one application.

Project: Basic Planning Agent

Scenario: Build a study assistant that receives a learning goal and creates an organised study plan.

Example request:

- I want to learn Python programming

- in 30 days. I can study 2 hours daily.

Your agent should:

- Receive and validate the learning goal.

- Gather available user preferences.

- Decompose the goal into smaller tasks.

- Create a 30-day learning plan.

- Use tools to calculate daily study hours.

- Store the plan in persistent memory.

- Evaluate whether all 30 days are covered.

- Revise the plan if validation fails.

- Generate a final study schedule.

Technical requirements

- Python.

- Classes and functions.

- Dictionary and list-based state management.

- JSON for persistent memory.

- At least two tools.

- Error handling and logging.

- Maximum retry limit.

- Final report.

Deliverables

- Python source code.

- README documentation.

- Example execution output.

- A short explanation of the agent architecture.

This project will help you connect the core concepts instead of learning them as separate topics.

## Further reading

Part II completed

# You have completed Core Concepts of Agentic AI.

You now understand the basic architecture, reasoning, memory, tools, and lifecycle of an AI agent.

Up next: Part III – Prompt Engineering and LLM Fundamentals

Chapter 11: Transformers Explained

Learn how modern language models process text, use attention mechanisms, and generate responses.

Topics: Tokens, embeddings, positional encoding, self-attention, transformer blocks, encoder-decoder architecture, and how transformers power LLMs.

When you're ready, type next to begin Chapter 11.

# Part III – Prompt Engineering and LLM Fundamentals

