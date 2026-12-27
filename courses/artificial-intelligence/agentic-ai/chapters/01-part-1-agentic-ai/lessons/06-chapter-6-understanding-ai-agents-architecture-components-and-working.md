---
lesson_id: AGENTIC-AI-CH01-L06
title: "Chapter 6 — Understanding AI Agents – Architecture, Components and Working"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 18
order: 6
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-6-understanding-ai-agents-architecture-components-and-working"
---

**Summary.** Chapter 6 — Understanding AI Agents – Architecture, Components and Working
**Prerequisites.** None recorded.

---

# Chapter 6 — Understanding AI Agents – Architecture, Components and Working

Beginner Level

Theory + Practical

Python

Chapter information

- Estimated time: 2–3 hours

- Prerequisites: Chapters 1–5

- Main focus: Understanding the internal architecture and working principles of AI agents.

- Practical project: Build a goal-oriented Python agent.

## Introduction

In Part I, we learned what Agentic AI is, where it is used, and how to prepare our development environment.

Now we are entering the technical foundation of Agentic AI.

Before building advanced systems using LangChain, LangGraph, or multiple AI agents, we need to understand one fundamental concept:

What exactly is an AI agent, and how does it work internally?

Consider a simple example.

Imagine you have a personal assistant whose task is:

Find the weather forecast for tomorrow and suggest what I should wear.

To complete this task, the assistant needs to:

- Understand your goal.

- Identify what information is required.

- Access a weather service.

- Retrieve the forecast.

- Interpret the weather conditions.

- Generate a suitable recommendation.

- Present the result.

This is an example of an agentic workflow.

An AI agent is not simply a program that receives input and returns output. It is a system that observes its environment, processes information, selects actions, and works towards achieving a goal.

Let's understand its architecture step by step.

## Learning objectives

By the end of this chapter, you should be able to:

- Define an AI agent.

- Understand the basic architecture of an agent.

- Identify the main components of an agent.

- Understand agents, environments, observations, and actions.

- Explain sensors and actuators.

- Understand the agent execution cycle.

- Identify different types of agents.

- Build a goal-oriented agent using Python.

- Understand the limitations of simple agent architectures.

## What is an AI agent?

An AI agent is a software system that receives information from its environment, processes that information, and performs actions to achieve a defined objective.

Let's break this definition into smaller parts.

Agent: The system that performs tasks.

Environment: The world or system in which the agent operates.

Observation: Information collected from the environment.

Action: Something the agent does to influence the environment.

Goal: The result the agent is trying to achieve.

### Real-world example: A self-driving vehicle

A self-driving vehicle is a useful example of an intelligent agent.

| Component | Example |
| --- | --- |
| Agent | Autonomous driving system |
| Environment | Roads, vehicles, pedestrians |
| Observation | Camera and sensor information |
| Decision | Stop, accelerate, or turn |
| Action | Control steering, brakes, and acceleration |
| Goal | Reach the destination safely |

The vehicle continuously receives information and makes decisions based on its environment.

This is the basic idea behind an agent.

## Basic architecture of an AI agent

Most agent architectures can be understood through a simple structure:

Environment

External world or application

Observation

Collect information

Agent

Interpret information and select an action

Action

Execute a selected operation

Environment changes

New information becomes available

The cycle repeats until the goal is achieved or the agent stops.

The agent is not necessarily a single Python function. It can contain several components working together.

## Main components of an AI agent

Let's understand the important components.

### Agent

The agent is the main system responsible for making decisions and performing tasks.

For example, in a customer support application, the agent receives a customer's question and determines how to respond.

### Environment

The environment is everything with which the agent interacts.

Examples:

- A web browser.

- A computer operating system.

- A database.

- A physical road.

- A business application.

- A collection of documents.

An environment can be physical or digital.

### Sensors

Sensors allow an agent to collect information from its environment.

In physical systems, sensors may include cameras, microphones, and temperature sensors.

In software agents, sensors can be:

- User messages.

- API responses.

- Database records.

- Website content.

- Uploaded documents.

- System events.

Example: A research agent uses a search API to retrieve information about a topic.

The search API provides observations to the agent.

### Actuators

Actuators allow an agent to perform actions.

In physical systems, actuators can control motors, brakes, and steering mechanisms.

In software systems, actuators may include:

- Sending an email.

- Creating a calendar event.

- Updating a database.

- Running Python code.

- Searching a website.

- Creating a report.

Example: A customer support agent uses an authorised API to update an order status.

### Goals

A goal defines what the agent is trying to accomplish.

Examples:

- Find relevant research papers.

- Analyse sales data.

- Resolve a customer query.

- Generate a report.

- Schedule a meeting.

Without a clear goal, an agent may perform unnecessary actions.

### Internal state

An internal state represents information the agent currently maintains about the task and environment.

For example, a travel-planning agent may remember:

- Destination.

- Travel dates.

- Budget.

- Preferred transport.

- Previously searched options.

Internal state helps an agent continue a task across multiple steps.

It is related to memory, which we will study in Chapter 8.

### Decision-making mechanism

This component determines what the agent should do next.

A simple agent may use predefined rules.

An advanced agent may use an LLM to interpret information, choose tools, and decide its next action.

### Tools

Tools allow software agents to interact with external systems.

Examples include:

- Calculator functions.

- Search APIs.

- Database queries.

- Python execution.

- File readers.

- Email services.

We will study tool calling in Chapter 9.

## Understanding agents and environments

In AI, the environment is often described using five important properties.

### Fully observable vs partially observable

Fully observable environment: The agent can access all the relevant information needed to make a decision.

Example: A simple board game where all pieces are visible.

Partially observable environment: The agent cannot access every relevant detail.

Example: A self-driving vehicle cannot directly know every other driver's intention.

Most real-world environments are partially observable.

### Deterministic vs stochastic

Deterministic environment: The same action in the same state produces a predictable result.

Example: Adding two fixed numbers using Python.

Stochastic environment: Outcomes involve uncertainty or randomness.

Example: Traffic conditions or financial market movements.

### Episodic vs sequential

Episodic environment: Each task can be treated independently.

Example: Classifying separate images.

Sequential environment: Current decisions affect future decisions.

Example: A robot navigating a building.

### Static vs dynamic

Static environment: It does not change while the agent is making a decision.

Example: Analysing a fixed CSV file.

Dynamic environment: It may change while the agent is working.

Example: A live delivery tracking system.

### Discrete vs continuous

Discrete environment: States or actions are represented using distinct values.

Example: A chess game.

Continuous environment: States or actions may take values across a continuous range.

Example: Vehicle speed and steering angle.

### Quick comparison

| Environment property | Example |
| --- | --- |
| Fully observable | Chess board |
| Partially observable | Real-world driving |
| Deterministic | Basic calculator |
| Stochastic | Traffic |
| Episodic | Independent image classification |
| Sequential | Robot navigation |
| Static | Fixed document |
| Dynamic | Live stock inventory |
| Discrete | Board game |
| Continuous | Robot movement |

These classifications help AI engineers understand the difficulty of the environment in which an agent operates.

## How does an AI agent work?

An agent generally follows an execution cycle.

## Agent execution cycle

- Observe

Collect information from the environment.

- Understand

Interpret the available information.

- Plan

Decide what needs to happen.

- Act

Execute the selected action.

- Evaluate

Check whether the action produced the expected result.

- Repeat or stop

Continue if the goal is incomplete, or stop when the task is finished.

This is a conceptual model. Not every agent uses a separate module for every stage, and some agents use simpler execution loops.

### Example: AI research assistant

Suppose a user asks:

Find five useful papers about medical image retrieval.

The agent might follow this process:

| Stage | Operation |
| --- | --- |
| Observe | Receive the user's request |
| Understand | Identify topic and number of papers |
| Plan | Decide to search academic sources |
| Act | Call a search tool |
| Evaluate | Check the returned results |
| Repeat | Search again if results are insufficient |
| Stop | Present relevant papers |

The agent uses its tools and observations to move towards the goal.

## Different types of AI agents

In classical AI, agents are commonly classified according to how they make decisions.

### Simple reflex agents

A simple reflex agent selects actions based on the current observation and predefined rules.

It does not require a detailed history of previous observations.

Example: An automatic light controller.

- def light_agent(motion_detected):

- if motion_detected:

- return "Turn ON light"

- return "Turn OFF light"

- print(light_agent(True))

**Output:**

```text
Turn ON light
```

This agent follows a simple condition.

### Model-based reflex agents

A model-based agent maintains an internal representation of the environment.

It can use previous observations to make decisions.

Example: A robot vacuum that tracks which rooms it has already cleaned.

```python
class VacuumAgent:

    def __init__(self):
        self.cleaned_rooms = set()

    def clean(self, room):

        if room not in self.cleaned_rooms:
            self.cleaned_rooms.add(room)
            return f"Cleaning {room}"

        return f"{room} is already clean"


agent = VacuumAgent()

print(agent.clean("Bedroom"))
print(agent.clean("Kitchen"))
print(agent.clean("Bedroom"))
```

The agent maintains a record of previously cleaned rooms.

### Goal-based agents

A goal-based agent chooses actions according to a desired outcome.

Example: A navigation system trying to reach a destination.

```python
class NavigationAgent:

    def __init__(self, destination):
        self.destination = destination

    def decide(self, current_location):

        if current_location == self.destination:
            return "Destination reached"

        return "Continue navigation"


agent = NavigationAgent("Srinagar")

print(agent.decide("Jammu"))
print(agent.decide("Srinagar"))
```

The agent's decisions depend on whether its goal has been achieved.

### Utility-based agents

A utility-based agent evaluates possible outcomes using a measure of preference or usefulness.

For example, a route-planning agent may compare:

- Travel time.

- Distance.

- Toll cost.

- Traffic.

- Safety preferences.

It selects an option with the highest utility according to its objective.

A simplified example:

```python
routes = {
    "Route A": {
        "time": 30,
        "cost": 100
    },
    "Route B": {
        "time": 40,
        "cost": 50
    },
    "Route C": {
        "time": 25,
        "cost": 150
    }
}


def calculate_utility(route):

    time = route["time"]
    cost = route["cost"]

    return -(time + 0.05 * cost)


best_route = max(
    routes,
    key=lambda name: calculate_utility(routes[name])
)

print("Best route:", best_route)
```

The utility function gives more importance to travel time while also considering cost.

Changing the weights changes the preferred route. Real systems need more careful modelling of user preferences and constraints.

### Learning agents

A learning agent improves its behaviour using experience or feedback.

For example, a recommendation system may learn from user interactions to improve future suggestions.

A classical learning-agent architecture often includes:

- Learning element: Improves the agent.

- Performance element: Selects actions.

- Critic: Evaluates performance.

- Problem generator: Suggests exploratory actions.

Not every modern LLM agent learns by changing its model parameters. Many improve their task performance through external memory, feedback, and updated instructions instead.

### Comparison of agent types

| Agent type | Main mechanism | Example |
| --- | --- | --- |
| Simple reflex | Current observation and rules | Automatic light |
| Model-based | Internal state | Robot vacuum |
| Goal-based | Goal achievement | Navigation system |
| Utility-based | Outcome evaluation | Route optimisation |
| Learning agent | Experience and feedback | Adaptive recommender |

These categories come from classical AI and provide a useful foundation for understanding more advanced agent architectures.

## Practical implementation: Build a goal-oriented Python agent

Now let's build a more structured agent.

Our project:

Personal Study Assistant Agent

The agent will receive a study goal, maintain an internal state, select actions, and evaluate progress.

### Step 1: Define the agent's objective

Our agent has one goal:

Complete three study topics.

It will:

- Observe the current progress.

- Identify an incomplete topic.

- Select it for study.

- Mark the topic as completed.

- Repeat until all topics are completed.

### Step 2: Implement the agent

Create a file named `study_agent.py`.

```python
class StudyAgent:

    def __init__(self, topics):

        self.topics = topics

        self.completed = []

        self.goal = "Complete all study topics"

    def observe(self):

        remaining = [
            topic for topic in self.topics
            if topic not in self.completed
        ]

        return remaining

    def decide(self, observation):

        if not observation:
            return "STOP"

        return observation[0]

    def act(self, action):

        if action == "STOP":
            return "Study goal completed!"

        self.completed.append(action)

        return f"Completed: {action}"

    def evaluate(self):

        return len(self.completed) == len(self.topics)

    def run(self):

        print("Agent Goal:", self.goal)

        while True:

            observation = self.observe()

            action = self.decide(observation)

            result = self.act(action)

            print(result)

            if self.evaluate():
                print("All topics completed.")
                break


topics = [
    "Python Basics",
    "Machine Learning",
    "Agentic AI"
]

agent = StudyAgent(topics)

agent.run()

```
### Step 3: Understand the output

Expected output:

- Agent Goal: Complete all study topics

- Completed: Python Basics

- Completed: Machine Learning

- Completed: Agentic AI

- All topics completed.

### Step 4: Understand the implementation

| Method | Responsibility |
| --- | --- |
| __init__() | Initialises the agent |
| observe() | Checks remaining topics |
| decide() | Selects the next topic |
| act() | Marks a topic completed |
| evaluate() | Checks goal completion |
| run() | Controls the execution cycle |

Notice that the agent has an internal state: the `completed` list.

It uses that state to decide what to do next.

### Step 5: Understand its limitations

This is still a simple rule-based agent.

It cannot:

- Understand natural-language study requests.

- Search for learning resources.

- Generate explanations.

- Adapt its strategy intelligently.

- Verify whether you actually learned a topic.

We will gradually add these capabilities throughout the course.

## Agent vs ordinary Python program

An important question is:

Is every Python program an AI agent?

No.

Consider the following examples.

| Program | Agent? | Reason |
| --- | --- | --- |
| Adds two numbers | No | Performs a fixed calculation |
| Sorts a list | No | Performs a predefined operation |
| Displays a static report | Usually no | Does not independently pursue a goal |
| Robot vacuum | Yes | Observes and acts in its environment |
| Goal-based study assistant | Simple agent prototype | Selects actions towards a goal |
| LLM research assistant with tools | Agentic application | Plans and performs connected tasks |

A program can contain agent-like logic without using machine learning or an LLM. The important distinction is its ability to operate towards goals using observations and actions.

## Common mistakes

- Confusing agents with chatbots: A chatbot does not automatically qualify as an agent.

- Ignoring the environment: An agent must receive information from something it interacts with.

- Defining unclear goals: Vague goals make agent behaviour difficult to evaluate.

- Ignoring internal state: Multi-step tasks often require the agent to track progress.

- Assuming all agents use LLMs: Classical agents can be entirely rule-based.

- Ignoring evaluation: An agent should check whether its actions achieved the intended result.

- Creating endless loops: Every agent needs stopping conditions and execution limits.

## Best practices

- Define a clear goal before developing an agent.

- Identify the environment and available observations.

- Give the agent only the tools it needs.

- Maintain relevant internal state.

- Evaluate actions before continuing.

- Define stopping conditions.

- Log important decisions and tool calls.

- Require approval for sensitive operations.

## Chapter summary

In this chapter, we studied the internal structure of AI agents.

We covered:

- Definition of an AI agent.

- Agent and environment.

- Sensors and actuators.

- Goals and internal state.

- Observations and actions.

- Agent execution cycle.

- Fully observable and partially observable environments.

- Deterministic and stochastic environments.

- Simple reflex, model-based, goal-based, utility-based, and learning agents.

- A practical Python implementation.

The most important concept is that an agent continuously uses information from its environment to select actions towards a goal.

## Practice questions

Knowledge check

0/6 answered

1. What is an AI agent?

A system that only stores information

A system that observes its environment and acts towards a goal

A programming language

A database

2. What is an environment?

Only the Python interpreter

The world or system with which an agent interacts

The agent's source code

An API key

3. What is the role of sensors?

To collect information from the environment

To delete internal state

To generate API keys

To commit code

4. Which agent maintains an internal model of its environment?

Simple reflex agent

Model-based reflex agent

Calculator

Static program

5. Which agent chooses actions according to a goal?

Goal-based agent

Simple file reader

Static dashboard

Text editor

6. What does the evaluation stage check?

Whether the action achieved the expected result

Whether Python is installed

Whether GitHub is available

Whether the user has a laptop

Submit answers

## Coding exercise

Modify the `StudyAgent` program.

Your requirements:

- Add five study topics instead of three.

- Add a method named show_progress().

- Display completed topics.

- Display remaining topics.

- Display completion percentage.

- Stop the agent when all topics are completed.

Expected output example:

- Study Progress: 40%

- Completed:

- - Python Basics

- - SQL

- Remaining:

- - Machine Learning

- - Deep Learning

- - Agentic AI

Hint: Use `len()`, list comprehensions, and basic arithmetic.

## Mini project: Build a goal-based task management agent

Create a Python application called `task_agent.py`.

The agent should:

- Accept a list of tasks.

- Maintain a list of completed tasks.

- Select the next incomplete task.

- Execute a simulated action.

- Update its internal state.

- Display progress.

- Stop when all tasks are completed.

Example tasks:

- tasks = [

- "Learn Python",

- "Practise SQL",

- "Study Machine Learning",

- "Build an AI project"

- ]

Advanced challenge:

Allow the user to add a new task while the agent is running, and make sure the agent can process the newly added task before stopping.

## Further reading

## Chapter completion checklist

Your progress

0/9

I understand what an AI agent is.

I can explain the agent and its environment.

I understand sensors and actuators.

I understand observations, actions, and goals.

I can explain different environment properties.

I understand the five classical agent types.

I understand the agent execution cycle.

I ran the Python StudyAgent program.

I completed or attempted the coding exercise.

## What's next?

Chapter 7

Planning and Reasoning in AI Agents

In the next chapter, we will explore how an agent decides what to do.

Topics include:

- What is reasoning in AI?

- What is planning?

- Goal decomposition.

- Task decomposition.

- Short-term and long-term planning.

- ReAct: Reasoning and Acting.

- Chain-of-Thought concepts and limitations.

- Planning algorithms.

- Building a Python planning agent.

Goal: Learn how to design agents that can break complex tasks into smaller steps and decide how to complete them.

Type next to begin Chapter 7.

# Part II – Core Concepts of Agentic AI

