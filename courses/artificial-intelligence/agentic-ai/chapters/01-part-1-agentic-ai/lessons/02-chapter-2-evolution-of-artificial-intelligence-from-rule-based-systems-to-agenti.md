---
lesson_id: AGENTIC-AI-CH01-L02
title: "Chapter 2 — Evolution of Artificial Intelligence – From Rule-Based Systems to Agentic AI"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 23
order: 2
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-2-evolution-of-artificial-intelligence-from-rule-based-systems-to-agentic-ai"
---

**Summary.** Chapter 2 — Evolution of Artificial Intelligence – From Rule-Based Systems to Agentic AI
**Prerequisites.** None recorded.

---

# Chapter 2 — Evolution of Artificial Intelligence – From Rule-Based Systems to Agentic AI

Beginner Level

Theory + Practical

Python

Course: Agentic AI Engineering with Python

Estimated Time: 2–3 hours

Prerequisites: Chapter 1 – Introduction to Agentic AI

## 2.1 Introduction

Artificial Intelligence did not develop overnight. It is the result of decades of research in mathematics, computer science, statistics, neuroscience, and engineering.

Initially, computers followed instructions written by programmers. They could perform calculations and execute predefined operations, but they could not independently learn from experience.

Researchers wanted computers to do more than follow instructions. They wanted machines to recognize patterns, learn from examples, understand language, solve problems, and eventually perform complex tasks.

This led to several important developments:

- Rule-Based Systems

- Machine Learning

- Deep Learning

- Natural Language Processing

- Transformer Architecture

- Generative AI

- Large Language Models

- Agentic AI

Understanding this evolution is important because modern Agentic AI is not an isolated technology. It combines ideas and technologies developed over many years.

In this chapter, we will explore these developments chronologically and understand how each stage contributed to modern AI agents.

## 2.2 Learning Objectives

After completing this chapter, you should be able to:

- Understand the historical development of Artificial Intelligence.

- Explain how rule-based systems work.

- Understand the evolution of Machine Learning.

- Differentiate supervised, unsupervised, and reinforcement learning.

- Understand Deep Learning and Artificial Neural Networks.

- Explain the development of NLP.

- Understand the importance of Transformer architecture.

- Explain Generative AI and Large Language Models.

- Understand how Agentic AI evolved from earlier AI technologies.

- Implement simple examples of different AI approaches using Python.

## 2.3 A Brief History of Artificial Intelligence

The history of AI includes several important milestones.

### Important Historical Milestones

| Year | Development | Importance |
| --- | --- | --- |
| 1950 | Alan Turing's influential machine intelligence paper | Proposed the imitation game, later known as the Turing Test |
| 1956 | Dartmouth Conference | Helped establish AI as a research field |
| 1960s–70s | Early symbolic AI and expert systems | Rule-based problem-solving |
| 1980s | Expert systems became commercially important | Knowledge-based applications |
| 1997 | IBM Deep Blue defeated Garry Kasparov | Demonstrated specialized machine intelligence |
| 2012 | AlexNet achieved a major ImageNet breakthrough | Accelerated modern Deep Learning |
| 2014 | Generative Adversarial Networks introduced | Advanced generative modeling |
| 2017 | Transformer architecture introduced | Changed modern NLP and LLM development |
| 2018 | BERT introduced | Advanced language understanding |
| 2020 | GPT-3 released | Demonstrated large-scale language generation |
| 2022 | ChatGPT launched | Brought conversational generative AI to mainstream users |
| 2023 onward | Rapid development of tool-using and autonomous agents | Accelerated Agentic AI applications |

These milestones do not represent every development in AI, but they provide a useful overview.

## 2.4 Stage One: Rule-Based Systems

### What Are Rule-Based Systems?

Rule-based systems are computer programs that make decisions using predefined rules.

A developer specifies conditions and the actions that should occur when those conditions are satisfied.

These systems do not need to learn from data.

They simply follow the instructions written by the programmer.

### Understanding the Concept

Imagine developing a simple program that determines whether a student has passed an examination.

Rules:

- If marks are 40 or above, the student passes.

- If marks are below 40, the student fails.

The program follows these conditions.

### Basic Architecture

- User Input

- |

- v

- Rule Engine

- |

- v

- Check Conditions

- |

- +-----+-----+

- |           |

- Passed       Failed

- |           |

- v           v

- Output      Output

### Python Implementation

- def student_result(marks):

- if marks >= 40:

- return "Congratulations! You passed."

- else:

- return "You failed. Try again."

- print(student_result(75))

- print(student_result(30))

**Output:**

```text
Congratulations! You passed.
You failed. Try again.
```

### Applications of Rule-Based Systems

- Banking eligibility checks

- Medical decision support

- Business rule engines

- Tax calculation

- Basic customer support

- Fraud detection using predefined rules

### Advantages

- Simple to develop.

- Easy to understand.

- Predictable results.

- No training dataset required.

- Suitable for well-defined problems.

### Limitations

- Cannot automatically learn.

- Requires manual rule creation.

- Becomes difficult to maintain when rules increase.

- Cannot easily handle unexpected situations.

- Limited ability to adapt.

### When Are Rule-Based Systems Still Useful?

Rule-based systems are still useful when business decisions must follow clear, fixed conditions.

For example, an online shopping application may use rules to calculate shipping charges.

Not every problem requires an LLM or an autonomous agent.

## 2.5 Stage Two: Machine Learning

### What Is Machine Learning?

Machine Learning is a branch of AI that enables computers to learn patterns from data and use those patterns to make predictions or decisions.

Instead of writing every decision rule manually, developers provide examples from which an algorithm can learn.

### Rule-Based Programming vs Machine Learning

Consider an email spam detection system.

Rule-Based Approach

A programmer creates conditions:

- If the subject contains certain suspicious words, mark it as spam.

- If the sender is blocked, mark it as spam.

Machine Learning Approach

A model is trained using thousands of examples of spam and legitimate emails.

It learns patterns that help classify new emails.

### Machine Learning Workflow

Collect Data

Gather examples

Preprocess Data

Clean and prepare data

Train Model

Learn patterns

Evaluate Model

Measure performance

Make Predictions

Predict on new data

### Types of Machine Learning

There are three major learning approaches.

#### A. Supervised Learning

Supervised learning uses labeled data.

Labeled data means that the correct answer is already available in the training dataset.

Example:

| Email | Label |
| --- | --- |
| Win a free prize | Spam |
| Meeting at 10 AM | Not Spam |
| Claim your reward | Spam |
| Project report attached | Not Spam |

The model learns the relationship between email features and their labels.

Common algorithms:

- Linear Regression

- Logistic Regression

- Decision Trees

- Random Forest

- Support Vector Machines

- K-Nearest Neighbors

Applications:

- House price prediction

- Spam detection

- Customer churn prediction

- Disease classification

#### B. Unsupervised Learning

Unsupervised learning uses data without predefined labels.

The model attempts to identify patterns, similarities, or groups.

Example:

A shopping company wants to group customers based on purchasing behavior.

It does not provide predefined customer categories.

An algorithm such as K-Means can identify customer clusters.

Common algorithms:

- K-Means Clustering

- Hierarchical Clustering

- DBSCAN

- Principal Component Analysis

Applications:

- Customer segmentation

- Anomaly detection

- Pattern discovery

- Data compression

#### C. Reinforcement Learning

Reinforcement Learning involves an agent learning through interaction with an environment.

The agent performs actions and receives rewards or penalties.

Example:

A robot learns to navigate a room.

- Correct movement: Reward

- Collision: Penalty

- Reaching destination: Large reward

Important terminology:

| Term | Meaning |
| --- | --- |
| Agent | The learner or decision-maker |
| Environment | The world in which it operates |
| State | Current situation |
| Action | Decision made by the agent |
| Reward | Feedback received |
| Policy | Strategy for selecting actions |

### Reinforcement Learning Diagram

- +----------------+

- |      Agent     |

- +----------------+

- |

- Action

- |

- v

- +----------------+

- |   Environment  |

- +----------------+

- |

- State + Reward

- |

- v

- +----------------+

- |      Agent     |

- +----------------+

Reinforcement Learning is important in robotics, games, control systems, and some approaches to training or optimizing AI behavior.

## 2.6 Stage Three: Deep Learning

### What Is Deep Learning?

Deep Learning is a specialized branch of Machine Learning that uses artificial neural networks with multiple layers to learn complex patterns.

It is inspired loosely by the way biological neural networks process information, although artificial neural networks are mathematical models and not exact replicas of the human brain.

### Understanding Neural Networks

A neural network generally consists of:

- Input Layer

- Hidden Layers

- Output Layer

Each layer contains computational units called neurons.

### Neural Network Architecture

Input Layer: Receives the input data.

Hidden Layers: Process information and learn representations.

Output Layer: Produces the final prediction.

### Example

Suppose we want to identify whether an image contains a cat or a dog.

The neural network:

- Receives image pixels.

- Detects simple patterns.

- Learns more complex visual features.

- Produces a classification.

### Important Deep Learning Architectures

| Architecture | Common application |
| --- | --- |
| ANN | General pattern learning |
| CNN | Image processing |
| RNN | Sequential data |
| LSTM | Long-term sequence modeling |
| GAN | Generative modeling |
| Transformer | Language and multimodal AI |

### Python Example

Let's use Scikit-learn to build a basic neural network classifier.

- from sklearn.datasets import load_iris

- from sklearn.model_selection import train_test_split

- from sklearn.neural_network import MLPClassifier

- from sklearn.metrics import accuracy_score

- # Load dataset

- data = load_iris()

- X = data.data

- y = data.target

- # Split data

- X_train, X_test, y_train, y_test = train_test_split(

- X, y, test_size=0.2, random_state=42

- )

- # Create neural network

- model = MLPClassifier(

- hidden_layer_sizes=(16, 8),

- max_iter=1000,

- random_state=42

- )

- # Train model

- model.fit(X_train, y_train)

- # Make predictions

- predictions = model.predict(X_test)

- # Evaluate

- accuracy = accuracy_score(y_test, predictions)

- print("Accuracy:", accuracy)

This example demonstrates how a neural network can learn patterns from a dataset and classify new observations.

## 2.7 Stage Four: Natural Language Processing (NLP)

### What Is NLP?

Natural Language Processing is a field of AI that focuses on enabling computers to process, understand, and generate human language.

Human languages are complex.

For example, the same word can have different meanings depending on context.

Consider:

- "I went to the bank to deposit money."

- "We sat beside the river bank."

A computer must understand context to interpret these sentences correctly.

### Common NLP Tasks

| Task | Purpose |
| --- | --- |
| Tokenization | Divide text into smaller units |
| Sentiment Analysis | Identify emotional tone |
| Named Entity Recognition | Identify people, places, organizations |
| Text Classification | Assign categories to text |
| Machine Translation | Translate languages |
| Text Summarization | Create shorter versions |
| Question Answering | Answer questions using text |

### Traditional NLP Techniques

Before modern LLMs, many NLP systems relied on techniques such as:

- Bag of Words

- TF-IDF

- N-grams

- Word2Vec

- GloVe

- Recurrent Neural Networks

- LSTM Networks

These techniques helped computers represent and process language.

### Example: Sentiment Analysis

Suppose a customer writes:

"The product is excellent and delivery was very fast."

A sentiment analysis model may classify it as positive.

Python example:

- from sklearn.feature_extraction.text import CountVectorizer

- from sklearn.naive_bayes import MultinomialNB

- texts = [

- "This product is excellent",

- "I love this service",

- "The experience was terrible",

- "The product is very bad"

- ]

- labels = [

- "positive",

- "positive",

- "negative",

- "negative"

- ]

- vectorizer = CountVectorizer()

- X = vectorizer.fit_transform(texts)

- model = MultinomialNB()

- model.fit(X, labels)

- new_text = ["The service is excellent"]

- new_vector = vectorizer.transform(new_text)

- prediction = model.predict(new_vector)

- print("Sentiment:", prediction[0])

This is a basic text classification system. It does not have the contextual abilities of modern LLMs.

## 2.8 Stage Five: Transformer Architecture

Important for AI Engineers

One of the most important developments in modern AI was the introduction of the Transformer architecture.

In 2017, researchers published a paper titled:

"Attention Is All You Need."

The paper introduced the Transformer architecture, which changed how modern language models are developed.

### Why Were Transformers Needed?

Earlier sequence models, such as RNNs, processed information sequentially.

This could make training difficult to parallelize and make it challenging to retain information over long sequences.

Transformers introduced an attention-based architecture that allows models to relate different tokens within a sequence.

### What Is Attention?

Attention allows a model to assign different importance to different parts of the input when processing information.

Consider:

"The animal did not cross the road because it was tired."

The model needs to understand that "it" refers to the animal.

Attention mechanisms help models capture relationships between words and other tokens.

### Basic Transformer Architecture

Major components include:

- Token Embeddings

- Positional Information

- Self-Attention

- Multi-Head Attention

- Feed-Forward Networks

- Residual Connections

- Layer Normalization

### Important Transformer-Based Models

| Model | Organization | Architecture family |
| --- | --- | --- |
| BERT | Google | Encoder-based |
| GPT | OpenAI | Decoder-based |
| T5 | Google | Encoder-decoder |
| Llama | Meta | Decoder-based |
| Claude models | Anthropic | Transformer-based family |

We will study Transformers and their components in greater detail in Part III.

## 2.9 Stage Six: Generative AI

### What Is Generative AI?

Generative AI refers to AI systems that can generate new content based on patterns learned during training.

Unlike traditional predictive systems that primarily classify or estimate values, generative systems produce new outputs.

Examples:

- Writing an article

- Generating an image

- Producing computer code

- Creating audio

- Generating video

- Summarizing documents

### Major Categories

Image Generation

Generates images from text descriptions.

Examples: diffusion models, image generation systems

Audio Generation

Generates speech, sound, or music.

Video Generation

Creates video sequences from prompts or other inputs.

Code Generation

Generates functions, programs, tests, and documentation.

### Generative AI vs Predictive AI

| Predictive AI | Generative AI |
| --- | --- |
| Predicts outcomes | Generates content |
| Classifies emails | Writes emails |
| Predicts prices | Generates reports |
| Detects objects | Generates images |
| Estimates customer churn | Produces customer communication |

## 2.10 Stage Seven: Large Language Models (LLMs)

### What Is an LLM?

A Large Language Model is a machine learning model trained on large amounts of language data to understand and generate text.

Most modern LLMs use Transformer-based architectures.

LLMs can perform tasks such as:

- Answering questions

- Summarizing documents

- Translating languages

- Writing code

- Explaining technical concepts

- Extracting information

- Following instructions

### How Does an LLM Generate Text?

At a simplified level:

- Receives input text.

- Converts the text into tokens.

- Processes the tokens using neural network layers.

- Predicts a probability distribution over possible next tokens.

- Selects a token according to its generation strategy.

- Repeats until it produces a complete response or reaches a stopping condition.

### Simplified LLM Workflow

- User Prompt

- |

- v

- Tokenization

- |

- v

- Token Embeddings

- |

- v

- Transformer Layers

- |

- v

- Next Token Prediction

- |

- v

- Generated Response

### Examples of LLMs

- GPT

- Claude

- Gemini

- Llama

- Qwen

### Limitations of LLMs

LLMs have important limitations:

- They may produce incorrect information.

- Their knowledge may not be current.

- They may not have access to external systems.

- They can struggle with complex calculations.

- They have limited context windows.

- They do not automatically retain information across separate sessions.

These limitations motivated the development of systems that combine LLMs with external tools, databases, and execution mechanisms.

## 2.11 Stage Eight: Agentic AI

We have now reached the technology that forms the central subject of this course.

### How Did Agentic AI Emerge?

LLMs are powerful at understanding instructions and generating responses, but many real-world tasks require more than text generation.

Consider the request:

"Find the top five products by profit from my sales database and prepare a report."

An LLM without tools can explain the process.

An LLM integrated with tools can:

- Generate a database query.

- Retrieve sales information.

- Use Python for calculations.

- Generate charts.

- Review the results.

- Prepare the report.

If the system can select and coordinate these actions toward the user's goal, it demonstrates agentic behavior.

### Technologies Behind Agentic AI

| Technology | Contribution |
| --- | --- |
| LLMs | Language understanding and decision support |
| Python | Execution and automation |
| APIs | External service integration |
| Databases | Data access and storage |
| Vector databases | Semantic retrieval |
| RAG | Access to external knowledge |
| Memory | Context retention |
| Agent frameworks | Workflow and agent orchestration |

### Agentic AI Architecture

- USER GOAL

- |

- v

- LLM / BRAIN

- |

- v

- TASK PLANNING

- |

- +-------+-------+

- |       |       |

- v       v       v

- Memory  Tools   Context

- |       |

- |       v

- |    Execution

- |       |

- +-------+

- |

- v

- Observation

- |

- v

- Evaluation

- |

- +-------+-------+

- |               |

- Incomplete      Completed

- |               |

- v               v

- Plan Again       Final Result

This architecture is a conceptual representation. Actual implementations may use different components and control flows.

## 2.12 Understanding the Complete Evolution

Let's compare the major stages.

| Stage | Main capability | Example |
| --- | --- | --- |
| Rule-Based AI | Follows predefined rules | Eligibility checker |
| Machine Learning | Learns from data | Spam classifier |
| Deep Learning | Learns complex representations | Image recognition |
| NLP | Processes human language | Sentiment analysis |
| Transformers | Models relationships between tokens | BERT |
| Generative AI | Creates new content | Image generation |
| LLMs | Understands and generates language | GPT |
| Agentic AI | Coordinates actions toward goals | Autonomous data analyst |

### The Most Important Difference

The evolution is not simply about creating models that are increasingly intelligent.

It is also about expanding what AI systems can do.

A traditional classifier predicts.

An LLM generates.

An AI agent can coordinate a sequence of actions to accomplish a task.

These technologies overlap, and modern applications often combine several of them.

# 2.13 Practical Lab: Implement Three Generations of AI

Let's implement three simplified approaches:

- Rule-Based System

- Machine Learning Model

- LLM-style Agent Decision Interface (simulated)

This lab demonstrates the difference between predefined rules, learned predictions, and goal-oriented action selection.

### Lab A: Rule-Based System

- def classify_customer(age):

- if age < 18:

- return "Minor"

- elif age < 60:

- return "Adult"

- else:

- return "Senior Citizen"

- print(classify_customer(25))

- print(classify_customer(65))

This system uses manually written conditions.

### Lab B: Machine Learning Model

- from sklearn.tree import DecisionTreeClassifier

- # Training data

- # Features: [Age, Monthly Spending]

- X = [

- [20, 1000],

- [25, 1500],

- [35, 3000],

- [45, 4000],

- [65, 1000],

- [70, 1200]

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

- # Train the model

- model = DecisionTreeClassifier(random_state=42)

- model.fit(X, y)

- # Predict a new customer

- prediction = model.predict([[40, 3500]])

- print("Predicted category:", prediction[0])

This model learns relationships between customer features and predefined labels.

### Lab C: Simple Goal-Oriented Agent

```python

class DataAnalysisAgent:

    def __init__(self):
        self.goal = None

    def receive_goal(self, goal):
        self.goal = goal

    def create_plan(self):

        return [
            "Load dataset",
            "Inspect columns",
            "Check missing values",
            "Analyze data",
            "Generate report"
        ]

    def execute_plan(self):

        plan = self.create_plan()

        for step in plan:
            print("Executing:", step)

    def run(self, goal):

        self.receive_goal(goal)

        print("Goal:", self.goal)

        self.execute_plan()


agent = DataAnalysisAgent()

agent.run("Analyze monthly sales")
```

This third implementation is a predefined workflow, not yet an autonomous LLM agent. It demonstrates how a system can organize multiple steps around a goal.

In later chapters, we will replace fixed plans with model-driven planning and actual tool execution.

## 2.14 Industry Applications of This Evolution

Understanding the evolution of AI helps us identify where different technologies are useful.

### Healthcare

- Traditional AI: Rule-based clinical alerts.

- Machine Learning: Disease risk prediction.

- Deep Learning: Medical image classification.

- LLMs: Medical document summarization.

- Agentic AI: Coordinating permitted clinical administrative workflows.

### Finance

- Traditional AI: Rule-based transaction checks.

- Machine Learning: Credit risk prediction.

- Deep Learning: Fraud pattern detection.

- LLMs: Financial report summarization.

- Agentic AI: Financial data retrieval and reporting workflows.

### Software Engineering

- Traditional AI: Static code rules.

- Machine Learning: Bug prediction.

- Deep Learning: Code understanding.

- LLMs: Code generation.

- Agentic AI: Multi-step coding, testing, and debugging workflows.

### Data Analytics

- Traditional AI: Fixed report generation.

- Machine Learning: Forecasting.

- Deep Learning: Complex pattern detection.

- LLMs: Natural language querying and explanations.

- Agentic AI: Automated data analysis and report generation.

## 2.15 Common Misconceptions

Misconception 1: Agentic AI is completely separate from AI.

Correction: Agentic AI is an approach to building AI systems using existing technologies and agent-specific control mechanisms.

Misconception 2: Every LLM is an AI agent.

Correction: An LLM can work as a chatbot without being an agent.

Misconception 3: Deep Learning and Machine Learning are unrelated.

Correction: Deep Learning is a subfield of Machine Learning.

Misconception 4: Agentic AI always needs multiple agents.

Correction: A single agent can perform complex tasks.

Misconception 5: More autonomy always means better performance.

Correction: Greater autonomy can increase cost, risk, and unpredictability.

# Assessment

## Knowledge Check

Chapter 2 Quiz

0/6 answered

1. Which technology uses predefined instructions and conditions?

Deep Learning

Rule-Based Systems

LLMs

Agentic AI

2. Which type of Machine Learning uses labeled datasets?

Unsupervised Learning

Reinforcement Learning

Supervised Learning

Generative Learning

3. Deep Learning is a subset of which field?

Machine Learning

Database Systems

Operating Systems

Computer Networks

4. Which paper introduced the Transformer architecture?

ImageNet Classification

Attention Is All You Need

Deep Blue

Word2Vec

5. What is the primary capability of an LLM?

Automatically control every computer

Understand and generate language

Guarantee correct predictions

Replace databases

6. What makes Agentic AI different from a basic LLM chatbot?

It always has more parameters

It can coordinate tools and actions toward a goal

It never makes mistakes

It does not require instructions

Submit quiz

## Practical Assignments

Assignment 1 – Comparison

Explain the difference between:

- Rule-Based Systems

- Machine Learning

- Deep Learning

- LLMs

- Agentic AI

Give one practical example of each.

Assignment 2 – Python

Modify the DataAnalysisAgent developed in Section 2.13.

Add the following capabilities:

- Accept a user-defined goal.

- Create at least five steps.

- Display each execution step.

- Maintain a task status.

- Display a final completion message.

Assignment 3 – Research

Find one real-world application that combines an LLM with external tools. Explain:

- What problem it solves.

- Which model it uses, if publicly documented.

- Which tools it accesses.

- How it performs its task.

- What limitations it has.

## Mini Project: Evolution of an AI Assistant

Build a simple Python application with three selectable modes:

- Rule-Based Mode

- Machine Learning Mode

- Goal-Oriented Agent Mode

The application should demonstrate how the three approaches solve a simple customer classification or sales-analysis problem differently.

Expected outcome: A working Python program demonstrating the evolution from fixed rules to learned predictions and multi-step task execution.

## Further Reading

| Resource | What to study |
| --- | --- |
| IBM – History of AI | Historical overview |
| Scikit-learn | Machine Learning |
| Deep Learning Book | Deep Learning fundamentals |
| Attention Is All You Need | Original Transformer research |
| GPT-3 Research Paper | Large language models |
| OpenAI Agents Guide | Modern Agentic AI |

## Chapter Completion Checklist

Learning progress

# 0%

I understand the history of AI.

I can explain rule-based systems.

I understand supervised, unsupervised and reinforcement learning.

I understand neural networks and Deep Learning.

I understand the role of NLP and Transformers.

I can explain Generative AI and LLMs.

I understand how Agentic AI evolved.

I have executed the practical Python examples.

I have completed the chapter quiz.

I have attempted the mini project.

0 of 10 completed.

Up Next: Chapter 3 – Traditional AI vs LLMs vs AI Agents

We will examine the three approaches in greater technical depth, compare their architectures, understand their strengths and weaknesses, and build practical examples demonstrating when to use each technology.

# Part I – Foundations of Agentic AI

## Key Takeaways (recorded)

- The important developments were:
- Rule-Based Systems introduced predefined decision-making.
- Machine Learning enabled systems to learn from data.
- Deep Learning enabled the learning of complex representations.
- NLP advanced human-language processing.
- Transformers changed modern language modeling.
- Generative AI enabled the creation of new content.
- LLMs introduced powerful language understanding and generation.
- Agentic AI enabled systems to coordinate tools and actions toward goals.
- AI has evolved through multiple generations.

