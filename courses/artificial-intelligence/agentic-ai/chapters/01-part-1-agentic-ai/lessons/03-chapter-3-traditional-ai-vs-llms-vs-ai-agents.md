---
lesson_id: AGENTIC-AI-CH01-L03
title: "Chapter 3 — Traditional AI vs LLMs vs AI Agents"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 17
order: 3
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-3-traditional-ai-vs-llms-vs-ai-agents"
---

**Summary.** Chapter 3 — Traditional AI vs LLMs vs AI Agents
**Prerequisites.** None recorded.

---

# Chapter 3 — Traditional AI vs LLMs vs AI Agents

Beginner Level

Theory + Practical

Python

Course: Agentic AI Engineering with Python

Estimated Time: 2–3 hours

Prerequisites: Chapters 1 and 2

## 3.1 Introduction

Artificial Intelligence has developed into several different approaches, each designed to solve particular types of problems.

Today, three important categories are frequently discussed:

- Traditional AI

- Large Language Models (LLMs)

- Agentic AI

Although these technologies are related, they are not interchangeable.

Consider the following situation.

You work for an online shopping company. Your manager wants an intelligent system that can analyze customer behavior, answer questions, and automatically prepare business reports.

There are several ways to build this system.

Approach 1 – Traditional AI

Build a Machine Learning model that predicts which customers are likely to stop purchasing.

Approach 2 – LLM

Build a chatbot that answers questions about customer behavior and explains business concepts.

Approach 3 – Agentic AI

Build an AI agent that accesses customer data, executes SQL queries, performs analysis using Python, generates visualizations, and prepares reports.

All three approaches use AI, but their capabilities and architectures are different.

This chapter explores these differences from both theoretical and engineering perspectives.

## 3.2 Learning Objectives

After completing this chapter, you should be able to:

- Understand traditional AI systems.

- Explain how LLMs work at a high level.

- Understand the architecture of Agentic AI.

- Compare traditional AI, LLMs, and AI agents.

- Understand the relationship between LLMs and AI agents.

- Identify appropriate technologies for different problems.

- Understand the advantages and limitations of each approach.

- Implement simple examples using Python.

- Design a system that combines all three approaches.

## 3.3 What Is Traditional AI?

Traditional AI refers broadly to earlier and established AI approaches, including rule-based systems, classical Machine Learning, and specialized Deep Learning models.

In this chapter, we use the term mainly for conventional task-specific AI systems.

These systems are generally designed to solve a particular problem.

### Example: Email Spam Detection

Suppose you want to build an email spam detector.

You train a Machine Learning model using thousands of emails.

The model learns patterns associated with spam and legitimate messages.

When a new email arrives, the model predicts its category.

- Email Input

- |

- v

- AI Model

- |

- v

- Prediction

- |

- +----+----+

- |         |

- v         v

- Spam     Not Spam

The model does not need to plan multiple tasks or communicate with other systems.

Its primary responsibility is classification.

### Characteristics of Traditional AI

- Usually designed for specific tasks.

- Can learn from structured or unstructured data.

- Often produces predictions or classifications.

- May use predefined rules.

- Can be efficient for repetitive tasks.

- Usually requires a separate application layer for complex workflows.

### Common Applications

| Application | AI technique |
| --- | --- |
| Spam detection | Classification |
| House price prediction | Regression |
| Customer segmentation | Clustering |
| Fraud detection | Classification/anomaly detection |
| Face recognition | Deep Learning |
| Product recommendation | Recommendation algorithms |

### Python Example: Traditional Machine Learning

Let's build a simple classification model.

- from sklearn.tree import DecisionTreeClassifier

- # Customer data

- # Features: [Age, Monthly Spending]

- X = [

- [20, 1000],

- [25, 1500],

- [35, 4000],

- [45, 5000],

- [60, 1200],

- [70, 1000]

- ]

- # Labels

- y = [

- "Low Value",

- "Low Value",

- "High Value",

- "High Value",

- "Low Value",

- "Low Value"

- ]

- # Create model

- model = DecisionTreeClassifier(random_state=42)

- # Train model

- model.fit(X, y)

- # Predict new customer

- prediction = model.predict([[40, 4500]])

- print("Customer Category:", prediction[0])

What happens here?

- We provide customer information.

- We provide the correct customer categories.

- The model learns patterns.

- We provide a new customer.

- The model predicts the category.

The model performs a specific task rather than managing an entire business workflow.

## 3.4 What Are Large Language Models (LLMs)?

A Large Language Model is an AI model trained on large amounts of language data to understand and generate text.

Modern LLMs are commonly based on Transformer architectures.

Unlike traditional classification models, LLMs can handle many different language-related tasks using natural language instructions.

### Examples

- GPT

- Claude

- Gemini

- Llama

- Qwen

### What Can LLMs Do?

LLMs can:

- Answer questions.

- Generate text.

- Summarize documents.

- Translate languages.

- Generate Python code.

- Explain technical concepts.

- Extract information.

- Analyze text.

### Example

User:

"Explain customer churn in simple English."

An LLM can generate an explanation without requiring you to create a separate model for that specific question.

### Basic LLM Architecture

User Prompt

Natural language input

Tokenizer

Converts text into tokens

Transformer Model

Processes token relationships

Token Generation

Predicts the next token

Generated Response

### Limitations of LLMs

LLMs are powerful, but they have limitations.

Hallucinations: They may generate information that sounds correct but is false.

Knowledge limitations: Their training knowledge may not include recent events or private company information.

No automatic tool access: An LLM needs integrations to access databases, APIs, or files.

Context limitations: Models have finite context windows.

Execution limitations: Generating code does not mean that the code has actually been executed.

Memory limitations: Persistent memory requires additional application infrastructure or supported memory mechanisms.

## 3.5 What Is Agentic AI?

Agentic AI is an approach to building AI systems that can work toward goals by selecting and executing actions.

An agent may use an LLM as its reasoning component, but an LLM alone does not automatically make an application an agent.

An agent system can include:

- LLM

- Planning mechanism

- Tools

- Memory

- Environment

- Execution engine

- Feedback mechanism

### Example: Customer Data Analysis

User:

"Find the top five customers based on total purchases."

A basic LLM might explain how to calculate total purchases.

An AI agent can perform the task.

Possible workflow:

- Understand the request.

- Identify the required customer data.

- Connect to a database.

- Execute an SQL query.

- Retrieve the results.

- Validate the output.

- Generate a ranked report.

### Agent Architecture

- User Goal

- |

- v

- AI Agent

- |

- +-----+-----+

- |           |

- v           v

- Planning     Memory

- |

- v

- Tool Selection

- |

- +-----+-------+

- |     |       |

- v     v       v

- SQL  Python   API

- |     |       |

- +-----+-------+

- |

- v

- Observation

- |

- v

- Evaluation

- |

- v

- Final Result

The agent can repeat actions when necessary, subject to its execution limits and permissions.

## 3.6 Detailed Comparison

Let's compare all three approaches.

| Feature | Traditional AI | LLM | Agentic AI |
| --- | --- | --- | --- |
| Primary purpose | Specific AI task | Language processing | Goal-oriented execution |
| Input | Often structured or task-specific | Natural language and other supported inputs | Goals and contextual inputs |
| Output | Prediction or classification | Generated content | Completed actions and results |
| Planning | Usually limited | Can generate plans | Can execute plans |
| Tool integration | Application-dependent | Possible | Central design capability |
| Memory | Application-dependent | Context window | Can use short- and long-term memory |
| Autonomy | Usually limited | Usually prompt-driven | Can be configured for multi-step autonomy |
| Adaptability | Depends on model | Flexible language capabilities | Flexible task execution |
| Complexity | Low to high | Low to high | Often high |
| Example | Spam detector | ChatGPT chatbot | Autonomous research agent |

Important: This comparison is a simplified conceptual model. Modern traditional AI systems can be highly complex, LLMs can call tools, and AI agents can use traditional ML models.

## 3.7 Architecture Comparison

Understanding the architecture is more important than memorizing definitions.

Let's examine how each approach is designed.

### Architecture A: Traditional AI System

- Input Data

- |

- v

- Preprocessing

- |

- v

- Trained ML Model

- |

- v

- Prediction

- |

- v

- Application Output

The model performs a predefined prediction task.

### Architecture B: LLM Application

- User Prompt

- |

- v

- Application

- |

- v

- LLM API

- |

- v

- Generated Response

- |

- v

- User

The application sends a prompt to an LLM and displays its response.

### Architecture C: Agentic AI System

- User Goal

- |

- v

- Agent Controller

- |

- v

- LLM Reasoning

- |

- v

- Select Action

- |

- v

- Execute Tool

- |

- v

- Observe Result

- |

- v

- Evaluate Progress

- |

- +-------> Continue if needed

- |

- v

- Final Output

An agent controller manages the execution process. It may be implemented using a framework or custom Python code.

## 3.8 Can an LLM Become an AI Agent?

Yes, an LLM can be used as the reasoning engine of an AI agent.

However, simply connecting an LLM to an API does not automatically produce a reliable agent.

You need additional components.

### Example

Consider a Python application that sends a question to an LLM.

- response = llm.invoke(

- "Explain the difference between SQL and NoSQL."

- )

- print(response)

This is an LLM-powered application.

Now consider an application that allows the LLM to choose between tools.

- User Request

- |

- v

- LLM

- |

- v

- Choose Tool

- |

- +------+

- |      |

- v      v

- Python  SQL

- |      |

- +------+

- |

- v

- Tool Results

- |

- v

- LLM Response

This is a step toward building an AI agent.

The key difference is the addition of controlled action selection and execution.

## 3.9 Hybrid AI Systems

In real-world engineering, you do not always choose one technology.

Often, the best solution combines Traditional AI, LLMs, and Agentic AI.

### Example: Intelligent Customer Analytics Platform

Imagine an e-commerce company wants to understand customer behavior.

It builds a system containing three components.

Component 1 – Machine Learning

Predicts which customers are likely to stop purchasing.

Component 2 – LLM

Explains the predictions in simple language.

Component 3 – AI Agent

Retrieves customer data, calls the prediction model, generates visualizations, and prepares a report.

### Hybrid Architecture

Customer Analytics Agent

Coordinates the workflow

ML Model

Churn prediction

LLM

Explanation and reporting

Business Report

Predictions, insights and recommendations

This hybrid architecture is common in practical AI engineering.

## 3.10 When Should You Use Each Technology?

Choosing the right technology is an important engineering skill.

| Problem | Recommended approach |
| --- | --- |
| Predict house prices | Traditional ML |
| Classify customer emails | ML or NLP |
| Explain a technical concept | LLM |
| Summarize a document | LLM |
| Answer questions using company documents | LLM + RAG |
| Automatically analyze sales data | Agentic AI |
| Coordinate multiple business applications | Agentic AI |
| Predict customer churn and explain it | ML + LLM |
| Generate and validate a complex report | Agentic AI + ML + LLM |

### Engineering Decision Rule

Use the simplest architecture that reliably solves the problem.

For a simple classification task, a small ML model may be better than an expensive LLM-based agent.

For a complex task requiring multiple tools and decisions, an agent may be more appropriate.

# 3.11 Practical Lab: Build Three Different AI Applications

We will now implement three small systems that solve related problems using different approaches.

## Lab A: Traditional AI – Customer Classification

- from sklearn.tree import DecisionTreeClassifier

- # Customer features

- X = [

- [20, 1000],

- [25, 1500],

- [35, 4000],

- [45, 5000],

- [60, 1200],

- [70, 1000]

- ]

- # Customer categories

- y = [

- "Low",

- "Low",

- "High",

- "High",

- "Low",

- "Low"

- ]

- model = DecisionTreeClassifier(random_state=42)

- model.fit(X, y)

- customer = [[40, 4500]]

- result = model.predict(customer)

- print("Prediction:", result[0])

This application learns patterns and predicts a customer category.

## Lab B: LLM Application – Simulated Response

For now, we will simulate the response of an LLM without making an API call.

- def simple_llm_response(prompt):

- prompt = prompt.lower()

- if "customer churn" in prompt:

- return """

- Customer churn occurs when customers

- stop purchasing from a business.

- Companies use customer data to identify

- customers who may leave.

- """

- elif "sales" in prompt:

- return """

- Sales analysis involves examining

- revenue, products, customers and trends.

- """

- return "I can help explain this topic."

- question = "Explain customer churn"

- print(simple_llm_response(question))

This is only a rule-based simulation of a conversational interface. It is not a real LLM.

A real implementation will be introduced in Part IV using the OpenAI API.

## Lab C: Agentic AI – Task Execution

Now let's create an agent that coordinates multiple steps.

```python

class SalesAnalysisAgent:

    def __init__(self):
        self.goal = None
        self.status = "Not Started"

    def plan(self):

        return [
            "Load sales data",
            "Check missing values",
            "Calculate total revenue",
            "Find top-selling products",
            "Prepare final report"
        ]

    def execute(self):

        self.status = "Running"

        for step in self.plan():
            print("Executing:", step)

        self.status = "Completed"

    def run(self, goal):

        self.goal = goal

        print("Goal:", self.goal)

        self.execute()

        print("Status:", self.status)


agent = SalesAnalysisAgent()

agent.run("Analyze monthly sales")
```

This is a deterministic workflow demonstration. It does not yet use an LLM to choose actions or actually analyze a dataset.

### Lab Comparison

| Implementation | What it demonstrates |
| --- | --- |
| Lab A | Learning patterns from data |
| Lab B | Natural language response simulation |
| Lab C | Multi-step task coordination |

## 3.12 Security and Reliability Considerations

Each architecture has different engineering risks.

### Traditional AI

- Training data quality.

- Model bias.

- Prediction accuracy.

- Data leakage.

- Model drift.

### LLM Applications

- Hallucinations.

- Prompt injection.

- Sensitive data exposure.

- Incorrect responses.

- Context management.

### Agentic AI

All the above risks may apply, along with:

- Unauthorized tool execution.

- Unsafe actions.

- Infinite execution loops.

- Incorrect database modifications.

- Cascading failures.

- Excessive API usage.

A production agent should have permission boundaries, input validation, execution limits, monitoring, and human approval for high-impact actions.

## 3.13 Common Beginner Mistakes

- Assuming LLMs and AI agents are the same.

- Believing every AI application requires an LLM.

- Assuming an agent always needs multiple agents.

- Confusing an LLM-generated plan with actual execution.

- Using complex agent frameworks for simple problems.

- Ignoring traditional ML when it is more suitable.

- Assuming tool calling guarantees successful execution.

- Ignoring system security and cost.

# Assessment

## Knowledge Check

Chapter 3 Quiz

0/6 answered

1. Which system is most suitable for predicting house prices from historical data?

Traditional ML

Basic chatbot

Email agent

Browser agent

2. What is the primary purpose of an LLM?

Store databases

Process and generate language

Control robots automatically

Replace every ML algorithm

3. What makes an agentic system different from a basic chatbot?

It always uses more data

It can coordinate tools and actions toward goals

It only produces longer answers

It never requires human input

4. Which approach is appropriate for predicting customer churn?

Only an email generator

Traditional ML

Only a browser

A text editor

5. Can an AI application combine ML, LLMs and Agentic AI?

No

Only in research

Yes

Only with robotics

6. Does connecting an LLM to an API automatically make it a reliable agent?

Yes, always

No

Only if it uses Python

Only if it has a database

Submit answers

## Practical Assignments

Assignment 1 – Architecture Comparison

Draw three diagrams:

- Traditional ML application.

- LLM chatbot.

- Agentic AI system.

Explain how information flows through each architecture.

Assignment 2 – Technology Selection

Choose the most appropriate approach for each problem:

- Predict customer churn.

- Generate a business email.

- Analyze an Excel file and prepare a report.

- Classify spam emails.

- Answer questions from a collection of PDF documents.

Explain your decisions.

Assignment 3 – Hybrid System Design

Design a customer analytics application combining:

- A Machine Learning model.

- An LLM.

- An AI agent.

- A SQL database.

- Python data analysis tools.

Describe the responsibility of each component.

## Mini Project: Intelligent Customer Analytics System

Build a prototype with three separate components:

Component 1 – Prediction Engine

Uses a Machine Learning model to classify customers.

Component 2 – Explanation Engine

Produces understandable explanations of the predictions. Initially, use predefined text or a simulated LLM.

Component 3 – Workflow Coordinator

Coordinates data loading, prediction, explanation, and report preparation.

Expected result: A simple hybrid AI application demonstrating how different AI technologies can work together.

## Further Reading

| Resource | Topic |
| --- | --- |
| Scikit-learn | Traditional Machine Learning |
| OpenAI Documentation | LLM applications and APIs |
| Transformer Research Paper | Transformer architecture |
| Anthropic – Effective Agents | Agent architecture |
| IBM – AI Agents | AI agent concepts |

## Chapter Completion Checklist

Learning progress

# 0%

I understand traditional AI.

I understand the capabilities of LLMs.

I can explain Agentic AI.

I can compare all three approaches.

I understand their architectural differences.

I can identify suitable technologies for different problems.

I have completed all three practical labs.

I have completed the knowledge check.

I have attempted the mini project.

0 of 9 completed.

Next: Chapter 4 – Real-World Applications of Agentic AI

We will explore practical agent applications in healthcare, education, finance, software engineering, research, business automation, and data analytics. We will also examine how to identify problems that are genuinely suitable for Agentic AI.

# Part I – Foundations of Agentic AI

## Key Takeaways (recorded)

- Traditional AI is commonly used for specific tasks such as prediction, classification, and pattern recognition.
- LLMs are designed to understand and generate language and can support many different tasks.
- Agentic AI uses models, tools, and execution mechanisms to pursue goals through multiple actions.
- We also learned that these technologies are not competitors in every situation. They can work together in hybrid systems.
- Traditional AI is useful for specialized tasks.
- LLMs provide flexible language capabilities.
- Agentic AI coordinates actions toward objectives.
- LLMs can serve as the reasoning engine of agents.
- Agents need controlled tool execution.
- Hybrid systems combine the strengths of different AI technologies.

