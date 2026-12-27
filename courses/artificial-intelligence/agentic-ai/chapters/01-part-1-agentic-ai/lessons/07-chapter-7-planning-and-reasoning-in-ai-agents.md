---
lesson_id: AGENTIC-AI-CH01-L07
title: "Chapter 7 — Planning and Reasoning in AI Agents"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 19
order: 7
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-7-planning-and-reasoning-in-ai-agents"
---

**Summary.** Chapter 7 — Planning and Reasoning in AI Agents
**Prerequisites.** None recorded.

---

# Chapter 7 — Planning and Reasoning in AI Agents

Beginner Level

Theory + Practical

Python

Chapter information

- Estimated time: 2–3 hours

- Prerequisites: Chapters 1–6

- Main focus: Understanding how AI agents analyse problems, create plans, and select actions.

- Practical project: Build a goal-oriented planning agent.

## Introduction

Imagine you give an AI agent the following task:

Build a complete website for an online bookstore.

This is a complex task. The agent cannot reasonably complete everything in one step.

It needs to understand the goal and divide it into smaller tasks:

- Understand the website requirements.

- Identify the required pages.

- Design the database.

- Create the backend.

- Develop the frontend.

- Connect the frontend and backend.

- Test the application.

- Fix errors.

- Prepare the application for deployment.

This process involves two important capabilities:

- Reasoning: Understanding a problem and deciding what makes sense.

- Planning: Organising actions into steps to achieve a goal.

These capabilities help an agent handle tasks that require multiple operations.

In this chapter, we will learn how planning and reasoning work, how complex goals can be decomposed, and how to implement a simple planning agent in Python.

## Learning objectives

By the end of this chapter, you should be able to:

- Understand reasoning and planning in AI agents.

- Differentiate between reasoning and planning.

- Understand goal decomposition and task decomposition.

- Explain short-term and long-term planning.

- Understand the ReAct approach.

- Understand Chain-of-Thought at a conceptual level.

- Learn about common planning algorithms.

- Design a multi-step workflow.

- Build a simple Python planning agent.

## What is reasoning in AI?

Reasoning is the process of using available information to reach a conclusion, make a decision, or solve a problem.

Consider this example:

A student asks:

I want to become a machine learning engineer. What should I learn first?

A reasoning system may consider:

- The student's current programming knowledge.

- Mathematical foundations.

- Data structures and algorithms.

- Machine learning concepts.

- Practical projects.

It may conclude that learning Python fundamentals and essential mathematics should come before advanced deep learning.

Reasoning helps the system decide what makes sense based on the available information.

### A simple reasoning example

Suppose an agent receives this information:

- Temperature: 5°C

- Weather: Rain

- User activity: Going outside

It may reason:

- It is cold and raining.

- The user is going outside.

- An umbrella and warm clothing may be useful.

This is a simplified example of decision-making based on observations.

### Types of reasoning

AI systems can use different reasoning approaches.

Deductive reasoning

Moves from general rules to a specific conclusion.

Example:

- Rule: All valid employees must have an employee ID.

- Fact: Ali is a valid employee.

- Conclusion: Ali must have an employee ID.

Inductive reasoning

Uses specific observations to identify a general pattern.

Example:

- Sales increased during three consecutive promotional campaigns.

- The system identifies a possible relationship between promotions and increased sales.

The conclusion is not guaranteed. More evidence may be required.

Abductive reasoning

Attempts to identify the most plausible explanation for an observation.

Example:

- Website traffic suddenly decreases.

- Possible explanations include a server issue, tracking failure, or reduced marketing activity.

- The system investigates which explanation best fits the evidence.

Important: A plausible explanation is not necessarily a proven explanation.

### Comparison

| Reasoning type | Main purpose |
| --- | --- |
| Deductive | Apply rules to reach conclusions |
| Inductive | Identify patterns from observations |
| Abductive | Find plausible explanations |

## What is planning in AI?

Planning is the process of deciding which actions should be performed, and in what order, to achieve a goal.

Let's consider a practical example.

Goal: Build a data analysis project.

The agent creates a plan:

Goal: Complete a data analysis project

- Collect the dataset.

- Inspect the data.

- Clean missing and duplicate values.

- Perform exploratory data analysis.

- Generate visualisations.

- Interpret the results.

- Prepare the final report.

A plan gives the agent an organised path towards the desired outcome.

### Reasoning vs planning

These concepts are related, but they are not identical.

| Reasoning | Planning |
| --- | --- |
| Analyses available information | Organises actions |
| Evaluates possible explanations | Determines action sequence |
| Helps make decisions | Helps execute goals |
| Answers "What makes sense?" | Answers "What should happen next?" |

For example:

- Reasoning: The dataset contains missing values, so analysis may be unreliable.

- Planning: Inspect missing values, decide how to handle them, clean the dataset, and then continue analysis.

A capable agent often combines both.

## Goal decomposition and task decomposition

Complex tasks are easier to manage when divided into smaller tasks.

This process is called task decomposition.

### What is goal decomposition?

Goal decomposition means breaking a large objective into smaller subgoals.

Consider:

Main goal: Develop an AI research assistant.

Build an AI Research Assistant

Research

Search papers and sources

Retrieval

Collect useful information

Analysis

Compare findings

Reporting

Prepare the final report

Each subgoal can be divided into smaller tasks.

For example:

Research

- Identify keywords.

- Search academic sources.

- Collect relevant papers.

- Filter irrelevant results.

Analysis

- Extract research objectives.

- Compare methodologies.

- Identify limitations.

- Summarise findings.

This makes complex applications easier to design and manage.

### Hierarchical task decomposition

A task hierarchy represents the relationship between a large goal and its smaller components.

Example:

```text
Build an AI Data Analyst
│
├── Data Collection
│   ├── Read CSV
│   ├── Connect to database
│   └── Validate inputs
│
├── Data Preparation
│   ├── Handle missing values
│   ├── Remove duplicates
│   └── Transform columns
│
├── Data Analysis
│   ├── Calculate statistics
│   ├── Identify trends
│   └── Compare categories
│
└── Reporting
    ├── Create charts
    ├── Generate insights
    └── Export report
```

This is a useful approach for designing agent workflows.

## Types of planning

Agents may use different planning strategies depending on the task.

### Short-term planning

Short-term planning focuses on immediate actions.

Example:

Calculate the total revenue from a CSV file.

Possible plan:

- Load the file.

- Identify the revenue column.

- Calculate the sum.

- Display the result.

### Long-term planning

Long-term planning focuses on achieving a larger objective through multiple stages.

Example:

Build and deploy an AI-powered data analytics application.

Possible plan:

- Gather requirements.

- Design the system.

- Prepare the dataset.

- Develop the backend.

- Build the frontend.

- Integrate the AI model.

- Test the application.

- Deploy the application.

- Monitor performance.

### Reactive planning

Reactive planning involves changing the plan when new information becomes available.

Example:

An agent plans to download a document from a website.

However, the website is unavailable.

Instead of continuing with an impossible step, the agent may:

- Detect the failure.

- Retry within a defined limit.

- Search an alternative authorised source.

- Report the problem if recovery fails.

### Comparison

| Planning approach | Purpose | Example |
| --- | --- | --- |
| Short-term | Immediate task | Calculate revenue |
| Long-term | Large objective | Develop an application |
| Reactive | Respond to changes | Retry failed API call |

## Understanding ReAct: Reasoning and Acting

ReAct is an approach that combines reasoning with actions.

The name comes from:

Reasoning + Acting.

Instead of producing an answer immediately, an agent alternates between deciding what to do and using tools to gather information or perform operations.

### Basic ReAct cycle

User question

Reason

Decide which information is required.

Act

Call an available tool.

Observe

Receive the tool result.

Reason again

Decide whether another action is needed.

Final answer

### Example: Research assistant

User:

Find the latest research about medical image retrieval and summarise the important developments.

A ReAct-style system might:

| Stage | Description |
| --- | --- |
| Reason | Determine that research sources are needed |
| Act | Search academic databases |
| Observe | Receive search results |
| Reason | Identify missing information |
| Act | Retrieve selected papers |
| Observe | Receive paper contents |
| Reason | Compare methodologies |
| Final answer | Produce a referenced summary |

The important idea is that tool results influence what the agent does next.

### Why is ReAct useful?

- It connects reasoning with external tools.

- It allows agents to gather additional information.

- It supports multi-step tasks.

- It enables decisions to change based on observations.

However, ReAct-style systems can still fail if tools return poor information, the model selects an unsuitable action, or the agent gets stuck repeating steps.

Use execution limits, validation, and safe stopping conditions.

## Understanding Chain-of-Thought (CoT)

Chain-of-Thought refers to a prompting and reasoning research approach in which a model is encouraged to work through intermediate reasoning steps to solve a problem.

For example, instead of immediately answering a mathematical question, a model may consider the relevant operations before producing the answer.

A simplified illustration:

- Question:

- A shop sells 10 notebooks for ₹20 each.

- What is the total revenue?

- Intermediate calculation:

- 10 × 20

- Answer:

- ₹200

The purpose is to support multi-step problem-solving.

### CoT and ReAct are different

| Chain-of-Thought | ReAct |
| --- | --- |
| Focuses on intermediate reasoning | Combines reasoning and actions |
| Can solve problems using provided information | Can use external tools |
| Does not inherently require tools | Commonly uses tools |
| Produces a reasoning-based solution | Uses observations from actions |

Important distinction: A model's generated reasoning is not guaranteed to be correct or a faithful explanation of its internal computation. In production systems, focus on verifiable outputs, tool results, and structured execution traces rather than relying on hidden reasoning text.

## Planning algorithms in AI

Planning is an important research area in classical artificial intelligence.

Let's understand a few algorithms and approaches.

### Breadth-First Search (BFS)

BFS explores possible states level by level.

It is useful when all actions have equal cost and we want to find the shortest path in terms of number of steps.

Example: Finding a route through an unweighted maze.

### Depth-First Search (DFS)

DFS explores one path deeply before backtracking.

It can use less memory than BFS in some search spaces, but it does not generally guarantee the shortest solution.

Example: Exploring possible paths in a maze.

### A* Search

A* is a search algorithm that combines:

- The cost already incurred.

- An estimate of the remaining cost.

Its evaluation function is:

\[ f(n)=g(n)+h(n) \]

Where:

- \(g(n)\): Cost from the starting point to the current node.

- \(h(n)\): Estimated cost from the current node to the goal.

- \(f(n)\): Estimated total path cost.

A* is commonly used in pathfinding and route-planning problems.

### Hierarchical Task Network (HTN) planning

HTN planning breaks complex tasks into smaller subtasks using predefined structures or methods.

For example:

```text
Plan a trip
│
├── Book transport
├── Arrange accommodation
└── Prepare itinerary
```

Each task may have its own subtasks.

This approach is useful when tasks have known structures and dependencies.

### Planning approaches comparison

| Approach | Main use |
| --- | --- |
| BFS | Explore states level by level |
| DFS | Explore paths deeply |
| A* | Find cost-efficient paths |
| HTN | Break complex tasks into subtasks |

These are not interchangeable. Choose the approach based on the problem's structure and requirements.

## Practical implementation: Build a Python planning agent

Now let's build a simple agent that plans and executes tasks.

Project: AI Project Planning Assistant

The user provides a large goal:

Build a machine learning project.

The agent breaks the goal into smaller tasks, executes them in order, and tracks progress.

### Step 1: Define the project plan

Create a file called `planning_agent.py`.

- project_plan = [

- "Select a dataset",

- "Explore the dataset",

- "Clean the data",

- "Perform feature engineering",

- "Train a machine learning model",

- "Evaluate the model",

- "Prepare project documentation"

- ]

### Step 2: Create the planning agent

```python
class PlanningAgent:

    def __init__(self, goal, tasks):

        self.goal = goal
        self.tasks = tasks

        self.completed_tasks = []

    def create_plan(self):

        print("\nGoal:", self.goal)

        print("\nGenerated Plan:")

        for index, task in enumerate(
            self.tasks, start=1
        ):
            print(f"{index}. {task}")

    def select_next_task(self):

        remaining = [
            task for task in self.tasks
            if task not in self.completed_tasks
        ]

        if remaining:
            return remaining[0]

        return None

    def execute_task(self, task):

        print("\nExecuting:", task)

        self.completed_tasks.append(task)

        print("Task completed!")

    def show_progress(self):

        total = len(self.tasks)

        completed = len(self.completed_tasks)

        percentage = (completed / total) * 100

        print(f"\nProgress: {percentage:.1f}%")

    def run(self):

        self.create_plan()

        while True:

            task = self.select_next_task()

            if task is None:
                break

            self.execute_task(task)

            self.show_progress()

        print("\nProject planning completed!")


agent = PlanningAgent(
    goal="Build a Machine Learning Project",
    tasks=project_plan
)

agent.run()

```
### Step 3: Understand the output

Expected output:

- Goal: Build a Machine Learning Project

- Generated Plan:

- 1. Select a dataset

- 2. Explore the dataset

- 3. Clean the data

- 4. Perform feature engineering

- 5. Train a machine learning model

- 6. Evaluate the model

- 7. Prepare project documentation

- Executing: Select a dataset

- Task completed!

- Progress: 14.3%

- Executing: Explore the dataset

- Task completed!

- Progress: 28.6%

- ...

- Project planning completed!

### Step 4: Understand the architecture

| Method | Responsibility |
| --- | --- |
| create_plan() | Displays the plan |
| select_next_task() | Finds the next incomplete task |
| execute_task() | Executes a task |
| show_progress() | Calculates progress |
| run() | Controls the planning loop |

### Step 5: Understand the limitations

This is a predefined planning agent.

It does not actually generate its own plan using an LLM.

It also marks tasks as completed without verifying whether the real work has been performed.

A more advanced agent would:

- Understand natural-language goals.

- Generate a task plan.

- Select tools for individual tasks.

- Execute the operations.

- Validate results.

- Revise the plan when necessary.

We will develop these capabilities in later chapters.

## Improving the planning agent

Let's add one important feature: dependencies.

Suppose the agent must train a model before evaluating it.

The evaluation task cannot happen until training is complete.

We can represent dependencies like this:

```python
tasks = {
    "Select dataset": [],
    "Clean dataset": ["Select dataset"],
    "Train model": ["Clean dataset"],
    "Evaluate model": ["Train model"],
    "Prepare report": ["Evaluate model"]
}
```

A task becomes available only when all its dependencies are completed.

This introduces the idea of task dependency management.

It is especially important in software development, data pipelines, and multi-step AI workflows.

## Planning failures and recovery

An agent's plan may fail during execution.

Consider this scenario:

- Task 1: Download dataset

- Task 2: Clean dataset

- Task 3: Train model

- Task 4: Evaluate model

The dataset download fails.

The agent should not blindly continue with data cleaning.

A safer approach:

- Detect the failed operation.

- Record the error.

- Retry if appropriate.

- Try an authorised alternative if available.

- Stop if recovery is unsuccessful.

- Report the failure.

### Important planning safeguards

| Safeguard | Purpose |
| --- | --- |
| Maximum step limit | Prevent endless execution |
| Retry limit | Prevent repeated failures |
| Task dependencies | Maintain correct order |
| Validation | Check task results |
| Logging | Record what happened |
| Human approval | Control sensitive actions |
| Timeout | Prevent tasks from running indefinitely |

These safeguards are essential when moving from educational prototypes to real-world agents.

## Common mistakes

- Creating vague plans: Every task should have a clear expected result.

- Ignoring dependencies: Some tasks cannot begin until earlier tasks are completed.

- Planning without validation: A completed function call does not guarantee a successful outcome.

- Using unnecessary reasoning: Simple operations do not need complex planning.

- Allowing infinite loops: Always define stopping conditions.

- Ignoring failed actions: Plans should adapt or stop safely.

- Confusing reasoning with factual accuracy: A convincing explanation may still be incorrect.

## Best practices

- Start with a clearly defined goal.

- Break large goals into manageable subtasks.

- Identify task dependencies.

- Assign tools to appropriate tasks.

- Validate outputs after execution.

- Use execution limits and retry policies.

- Revise plans when observations change.

- Keep a record of actions and results.

## Chapter summary

In this chapter, we studied how AI agents plan and reason.

We covered:

- Reasoning and its types.

- Planning and its importance.

- Goal decomposition.

- Hierarchical task decomposition.

- Short-term, long-term, and reactive planning.

- ReAct.

- Chain-of-Thought concepts.

- BFS, DFS, A*, and HTN planning.

- Task dependencies and failure recovery.

- A practical Python planning agent.

The central lesson:

Reasoning helps an agent decide what makes sense. Planning helps it organise the actions needed to achieve a goal.

## Practice questions

Knowledge check

0/7 answered

1. What is reasoning in AI?

Installing Python packages

Using information to reach conclusions or make decisions

Storing files

Executing Git commands

2. What is planning?

Organising actions to achieve a goal

Only generating text

Deleting old information

Installing an operating system

3. What is task decomposition?

Combining all tasks into one operation

Breaking a large task into smaller subtasks

Removing the main goal

Ignoring dependencies

4. What does ReAct combine?

Reasoning and acting

Reading and writing files only

Training and testing datasets

Searching and sorting

5. Which algorithm uses f(n) = g(n) + h(n)?

DFS

BFS

A*

Linear regression

6. What should an agent do if a required task fails?

Continue regardless

Ignore the failure

Detect the failure and recover safely or stop

Delete the entire project

7. Why are task dependencies important?

They determine which tasks must finish before others begin

They automatically generate API keys

They remove the need for testing

They replace all planning

Submit answers

## Coding exercise

Improve the planning agent.

Your requirements:

- Accept a project goal from the user.

- Divide the goal into at least five predefined tasks.

- Track completed and remaining tasks.

- Add task dependencies.

- Prevent a task from executing if its dependencies are incomplete.

- Display progress after each completed task.

- Stop when all tasks are complete.

Advanced challenge: Add a failure simulation. If one task fails, the agent should retry it up to two times before stopping and reporting the failure.

## Mini project: Build an AI study planning assistant

Create a Python application called `study_planning_agent.py`.

The application should:

- Accept a learning goal.

- Create a structured learning plan.

- Divide the goal into topics.

- Define topic dependencies.

- Track progress.

- Allow the user to mark tasks as complete.

- Recommend the next task.

- Display the remaining workload.

Example:

- Goal: Become a Machine Learning Engineer

- Learning Plan:

- 1. Python

- 2. Mathematics

- 3. Statistics

- 4. Data Analysis

- 5. Machine Learning

- 6. Deep Learning

- 7. AI Projects

- Recommended Next Task:

- Python

- Progress:

- 0%

This project will help you understand the planning mechanisms used in more advanced agentic applications.

## Further reading

## Chapter completion checklist

Your progress

0/10

I understand reasoning and planning.

I can differentiate reasoning from planning.

I understand deductive, inductive, and abductive reasoning.

I can break a large goal into smaller tasks.

I understand short-term, long-term, and reactive planning.

I understand the ReAct approach.

I understand Chain-of-Thought conceptually.

I understand BFS, DFS, A*, and HTN.

I ran the Python planning agent.

I understand task dependencies and failure recovery.

## What's next?

Chapter 8

Memory Systems in AI Agents

In the next chapter, we will explore how agents maintain information across multiple steps and interactions.

Topics include:

- What is memory in AI?

- Why do agents need memory?

- Short-term and long-term memory.

- Working memory and episodic memory.

- Semantic memory.

- Conversation history.

- Vector databases and memory retrieval.

- Building a basic Python memory system.

Goal: Learn how to build agents that can remember relevant information instead of treating every interaction as a completely new task.

Type next to begin Chapter 8.

# Part II – Core Concepts of Agentic AI

