---
lesson_id: AGENTIC-AI-CH01-L22
title: "Chapter 22 — Prompts and Chains – Designing Reusable AI Workflows"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 26
order: 22
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-22-prompts-and-chains-designing-reusable-ai-workflows"
---

**Summary.** Chapter 22 — Prompts and Chains – Designing Reusable AI Workflows
**Prerequisites.** None recorded.

---

# Chapter 22 — Prompts and Chains – Designing Reusable AI Workflows

Part V – LangChain

Beginner to Intermediate

Theory + Practical · Python · Estimated study time: 2–3 hours

## Prerequisites

Chapters 1–21, especially prompt engineering, structured outputs, OpenAI API fundamentals, and LangChain basics.

## Introduction

In Chapter 21, you learned how LangChain connects prompts, language models, and output parsers using the LCEL pipe operator (`|`).

Now we will go one step further.

Imagine you are building an AI tutor for an educational website. A student enters a topic such as "Neural Networks". Your application should:

- Generate a lesson outline.

- Write a lesson using that outline.

- Create a short summary.

- Generate quiz questions.

You could write separate code for every step. But that would make your application difficult to maintain.

LangChain solves this problem through prompt templates and chains.

- A prompt template is a reusable instruction with placeholders.

- A chain connects multiple components into a workflow.

- LCEL is LangChain's expression language for combining those components.

By the end of this chapter, you will build a multi-step educational content generator.

## Learning objectives

After completing this chapter, you should be able to:

- Create reusable prompt templates.

- Understand PromptTemplate and ChatPromptTemplate.

- Work with variables and conversation history.

- Build zero-shot and few-shot prompts.

- Parse model responses into text, JSON, and structured objects.

- Connect multiple steps using LCEL.

- Run parallel and conditional workflows.

- Use invoke(), batch(), stream(), and ainvoke().

- Build a complete multi-step AI workflow.

## Understanding prompts in LangChain

A prompt is an instruction given to a language model.

For example:

- Explain neural networks in simple English.

- Use a real-world example.

- Keep the explanation under 200 words.

This prompt works, but suppose you want to use the same instruction for 100 different topics.

You would need to change the topic manually every time.

A prompt template makes this reusable.

### From a normal prompt to a template

Normal prompt:

Explain neural networks in simple English.

Reusable template:

```python
Explain {topic} in simple English.
```

Here, `{topic}` is a variable.

You can provide a different value whenever you use the template.

```python
from langchain_core.prompts import PromptTemplate

prompt = PromptTemplate.from_template(
    "Explain {topic} in simple English."
)

result = prompt.invoke({
    "topic": "Neural Networks"
})

print(result)
```

The template receives the value and creates the final prompt.

### How it works

Prompt template

```python
Explain {topic} in simple English.
```

Input variable

topic = "Neural Networks"

Formatted prompt

Explain Neural Networks in simple English.

Language model response

### Why use prompt templates?

- Reuse the same instructions for different inputs.

- Keep prompts organised in separate files.

- Reduce repeated code.

- Make prompts easier to test and improve.

- Build workflows that can be maintained as your application grows.

## PromptTemplate vs ChatPromptTemplate

LangChain provides two commonly used prompt templates.

### PromptTemplate

Use `PromptTemplate` when you want to create a simple text prompt.

```python
from langchain_core.prompts import PromptTemplate

prompt = PromptTemplate(
    input_variables=["topic", "level"],
    template="""
    Explain {topic} for a {level} student.

    Use simple English and provide one practical example.
    """
)

formatted_prompt = prompt.invoke({
    "topic": "Machine Learning",
    "level": "beginner"
})

print(formatted_prompt)
```

This produces a formatted text prompt.

### ChatPromptTemplate

Modern language models commonly work with conversations containing different message roles.

`ChatPromptTemplate` allows you to define those messages.

```python
from langchain_core.prompts import ChatPromptTemplate

chat_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are an experienced computer science teacher."),
    ("human", "Explain {topic} in simple English.")
])

messages = chat_prompt.invoke({
    "topic": "Operating Systems"
})

print(messages)
```

The two messages have different purposes:

| Message role | Purpose |
| --- | --- |
| system | Defines the assistant's behaviour and instructions |
| human | Contains the user's request |
| ai | Represents an assistant message |
| tool | Represents the output returned by a tool |

Example: A system message can tell the model to behave like a patient teacher, while a human message supplies the topic to explain.

### When should you use each?

| PromptTemplate | ChatPromptTemplate |
| --- | --- |
| Simple text generation | Conversational applications |
| Text-based prompts | Multiple message roles |
| Short reusable instructions | System and human instructions |
| Simple formatting | Conversation history and examples |

For most modern chat-based AI applications, `ChatPromptTemplate` is a useful default.

## Understanding prompt variables

Variables allow you to customise a prompt without rewriting it.

Consider this template:

```python
template = """
You are a {role}.

Explain {topic} to a {audience}.
Use {language}.
"""
```

It contains four variables:

- role

- topic

- audience

- language

You can provide different values:

```python
from langchain_core.prompts import PromptTemplate

prompt = PromptTemplate.from_template("""
You are a {role}.

Explain {topic} to a {audience}.
Use {language}.
""")

result = prompt.invoke({
    "role": "computer science teacher",
    "topic": "Database Management Systems",
    "audience": "beginner",
    "language": "simple English"
})

print(result)
```

The same template can now serve many students and subjects.

### Partial variables

Sometimes you want to set certain values once and reuse them.

For example, your application always uses the same teacher role and language.

```python
from langchain_core.prompts import PromptTemplate

prompt = PromptTemplate(
    template="""
    You are a {role}.

    Explain {topic} in {language}.
    """,
    input_variables=["topic"],
    partial_variables={
        "role": "professional computer science teacher",
        "language": "simple English"
    }
)

result = prompt.invoke({
    "topic": "Computer Networks"
})

print(result)
```

You only provide `topic` because the other values are already filled in.

Why is this useful?

- Set fixed instructions once.

- Avoid repeating the same values.

- Keep application behaviour consistent.

- Make templates easier to reuse.

### Input validation

A prompt template needs the correct input variables.

For example:

```python
prompt = PromptTemplate.from_template(
    "Explain {topic} for {level} students."
)
```

This prompt requires both `topic` and `level`.

If you forget one, LangChain will normally raise an error when formatting the prompt.

You can inspect the required variables:

print(prompt.input_variables)

Expected output:

['level', 'topic']

For production applications, validate user input before sending it to the model. A correctly formatted prompt does not guarantee that the user's input is meaningful or safe.

## Conversation history with MessagesPlaceholder

A normal prompt usually contains the current instruction. But conversational applications also need previous messages.

Consider this conversation:

- Student: What is machine learning?

- AI: Machine learning allows computers to learn patterns from data.

- Student: Give me an example.

- AI: Email spam detection is one example.

If the student now asks, "What are its types?", the model needs the previous conversation to understand what "its" refers to.

LangChain provides `MessagesPlaceholder` for this purpose.

```python
from langchain_core.prompts import (
    ChatPromptTemplate,
    MessagesPlaceholder
)

chat_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful AI programming tutor."),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{question}")
])

messages = chat_prompt.invoke({
    "history": [
        ("human", "What is machine learning?"),
        ("ai", "Machine learning allows computers to learn from data.")
    ],
    "question": "Give me three real-world examples."
})

print(messages)

```
### How MessagesPlaceholder works

System instruction

You are a helpful AI programming tutor.

MessagesPlaceholder

Previous conversation messages are inserted here.

Current human message

Give me three real-world examples.

Final conversation prompt

You can also make the history optional:

- MessagesPlaceholder(

- variable_name="history",

- optional=True

- )

This means the application can use the prompt even when no previous messages are available.

Important: `MessagesPlaceholder` inserts messages into a prompt. It does not automatically save conversations between application sessions. You need a separate memory or storage mechanism for persistence.

## Zero-shot and few-shot prompting

These are two important prompt engineering techniques that you can use with LangChain.

### Zero-shot prompting

Zero-shot prompting means giving the model an instruction without providing examples.

```python
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful programming tutor."),
    ("human", "Explain {topic} in simple English.")
])

result = prompt.invoke({
    "topic": "Python functions"
})
```

You provide the instruction, and the model generates an answer using its learned knowledge.

When to use it: General explanations, summaries, brainstorming, and straightforward tasks.

### Few-shot prompting

Few-shot prompting means providing examples so the model can follow a particular pattern.

Suppose you want your educational platform to explain programming concepts in a consistent format.

You can provide examples of the expected question and answer style.

```python
from langchain_core.prompts import (
    ChatPromptTemplate,
    FewShotChatMessagePromptTemplate
)

examples = [
    {
        "question": "What is a variable?",
        "answer": "A variable is a named place used to store data."
    },
    {
        "question": "What is a function?",
        "answer": "A function is a reusable block of code that performs a task."
    }
]

example_prompt = ChatPromptTemplate.from_messages([
    ("human", "{question}"),
    ("ai", "{answer}")
])

few_shot_prompt = FewShotChatMessagePromptTemplate(
    example_prompt=example_prompt,
    examples=examples
)

final_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a beginner-friendly Python tutor."),
    few_shot_prompt,
    ("human", "{question}")
])

result = final_prompt.invoke({
    "question": "What is a loop?"
})

print(result)
```

The model receives examples before the new question.

### Zero-shot vs few-shot

| Feature | Zero-shot | Few-shot |
| --- | --- | --- |
| Examples | None | One or more |
| Prompt length | Usually shorter | Usually longer |
| Setup | Simple | Requires examples |
| Best for | General tasks | Specific output patterns |
| Token usage | Usually lower | Usually higher |

Practical advice: Use zero-shot first. If the model repeatedly fails to follow your desired format, test few-shot examples.

## Output parsers in LangChain

A language model normally returns a response as a message.

For example:

- Artificial Intelligence is a field of computer science

- that focuses on building systems capable of performing

- tasks that normally require human intelligence.

But applications often need a specific output format.

For example:

- A paragraph for a lesson.

- A list of quiz questions.

- JSON data for an API.

- A validated Python object for a database.

An output parser converts a model response into a more useful format.

### StrOutputParser

This parser extracts the text content from the model's response.

- from langchain_core.output_parsers import StrOutputParser

- parser = StrOutputParser()

It is useful when you want a simple string rather than a complete AI message object.

### JsonOutputParser

Suppose you are building a course generator and want the model to return a title, description, and difficulty.

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from langchain_openai import ChatOpenAI

model = ChatOpenAI(
    model=os.environ["OPENAI_MODEL"],
    use_responses_api=True
)

prompt = ChatPromptTemplate.from_template("""
Return information about {topic} as JSON.

Include these fields:
- title
- description
- difficulty

Return only valid JSON.
""")

parser = JsonOutputParser()

chain = prompt | model | parser

result = chain.invoke({
    "topic": "Deep Learning"
})

print(result)
print(type(result))
```

The result is expected to be a Python dictionary, provided the model returns valid JSON.

Possible output:

```python
{
    "title": "Introduction to Deep Learning",
    "description": "An introduction to neural networks.",
    "difficulty": "Beginner"
}

```
### PydanticOutputParser

JSON gives you a structure, but you may also want to validate the data types and required fields.

Pydantic helps with that.

- from pydantic import BaseModel, Field

- from langchain_core.output_parsers import PydanticOutputParser

- class Course(BaseModel):

- title: str = Field(description="Course title")

- description: str = Field(description="Course description")

- difficulty: str = Field(description="Course difficulty")

- parser = PydanticOutputParser(

- pydantic_object=Course

- )

- print(parser.get_format_instructions())

You can include those format instructions in your prompt:

```python
prompt = ChatPromptTemplate.from_template("""
Create a course about {topic}.

Follow these output instructions:
{format_instructions}
""")

chain = prompt | model | parser

result = chain.invoke({
    "topic": "Artificial Intelligence",
    "format_instructions": parser.get_format_instructions()
})

print(result)
print(type(result))
```

The parsed result is a Pydantic `Course` object.

Important distinction

An output parser helps format and validate a response, but it does not guarantee that the information is factually correct.

For applications that support native structured output, prefer the model's schema-constrained structured-output feature when appropriate. Parsers remain useful for models without that capability or for additional processing and validation.

LangChain Reference+1

### Which parser should you use?

| Parser | Output |
| --- | --- |
| StrOutputParser | Plain text |
| JsonOutputParser | Python dictionary / JSON structure |
| PydanticOutputParser | Validated Pydantic object |

## LCEL: Building chains using the pipe operator

You learned the pipe operator in Chapter 21. Now let's understand how it helps create complete workflows.

Consider this chain:

chain = prompt | model | StrOutputParser()

It contains three components:

- prompt prepares the instruction.

- model generates a response.

- StrOutputParser() extracts the text.

The output of one component becomes the input of the next component.

### Architecture

User input

Topic: Python Functions

Prompt template

Creates the instruction

Language model

Generates the response

Output parser

Extracts plain text

Final result

### Complete example

```python
import os
from dotenv import load_dotenv

from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()

model = ChatOpenAI(
    model=os.environ["OPENAI_MODEL"],
    use_responses_api=True
)

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are an expert Python teacher."),
    ("human", "Explain {topic} for a beginner.")
])

parser = StrOutputParser()

chain = prompt | model | parser

result = chain.invoke({
    "topic": "Python dictionaries"
})

print(result)
```

This is a basic LangChain chain.

## Sequential chains: Connecting multiple steps

A sequential workflow performs tasks in a particular order.

For example, an educational content generator might follow this sequence:

- Generate an outline.

- Write a lesson using the outline.

- Create a summary and quiz using the lesson.

The output of one step becomes the input of the next.

### Sequential workflow diagram

Input topic

Neural Networks

Step 1: Outline generator

Creates lesson headings

Step 2: Lesson generator

Uses the outline to write the lesson

Step 3: Summary and quiz

Produces revision material

Final educational content

### Building the sequential chain

First, create the outline prompt.

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

outline_prompt = ChatPromptTemplate.from_template("""
Create a clear lesson outline about {topic}
for {level} students.

Include 5 to 7 headings.
""")

outline_chain = outline_prompt | model | StrOutputParser()
```

Next, create the lesson prompt.

```python
lesson_prompt = ChatPromptTemplate.from_template("""
Write a lesson about {topic} for {level} students.

Use this outline:

{outline}

Explain every heading using simple English
and practical examples.
""")

lesson_chain = lesson_prompt | model | StrOutputParser()
```

Now create the final revision prompt.

```python
revision_prompt = ChatPromptTemplate.from_template("""
Based on this lesson:

{lesson}

Create:
1. A short summary.
2. Five multiple-choice questions.
3. The correct answers.
""")

revision_chain = revision_prompt | model | StrOutputParser()
```

Finally, connect all three stages:

```python
from langchain_core.runnables import RunnableParallel, RunnableLambda

outline_stage = RunnableParallel({
    "topic": RunnableLambda(lambda x: x["topic"]),
    "level": RunnableLambda(lambda x: x["level"]),
    "outline": outline_chain
})

lesson_stage = RunnableParallel({
    "topic": RunnableLambda(lambda x: x["topic"]),
    "level": RunnableLambda(lambda x: x["level"]),
    "outline": RunnableLambda(lambda x: x["outline"]),
    "lesson": lesson_chain
})

revision_stage = RunnableParallel({
    "topic": RunnableLambda(lambda x: x["topic"]),
    "outline": RunnableLambda(lambda x: x["outline"]),
    "lesson": RunnableLambda(lambda x: x["lesson"]),
    "revision_material": revision_chain
})

content_generator = (
    outline_stage
    | lesson_stage
    | revision_stage
)

result = content_generator.invoke({
    "topic": "Neural Networks",
    "level": "beginner"
})

print("OUTLINE:")
print(result["outline"])

print("\nLESSON:")
print(result["lesson"])

print("\nSUMMARY AND QUIZ:")
print(result["revision_material"])
```

What is happening here?

- outline_stage generates an outline while preserving the original topic and level.

- lesson_stage receives the outline and generates the lesson.

- revision_stage receives the lesson and generates revision material.

- The final result contains all the intermediate and final outputs.

The dictionary passed to `RunnableParallel` runs its component branches with the same input. In this example, the outline is generated first, then the lesson, then the revision material.

LangChain Reference+1

## Parallel chains with RunnableParallel

Not every task needs to run sequentially.

Suppose you have generated a lesson. You now want to generate:

- A short summary.

- Five quiz questions.

- A list of important keywords.

These tasks can be performed independently using the same lesson.

This is called parallel execution.

### Architecture

Generated lesson

RunnableParallel

Summary

Branch 1

Quiz

Branch 2

Keywords

Branch 3

Combined result

### Python implementation

```python
from langchain_core.runnables import RunnableParallel

summary_prompt = ChatPromptTemplate.from_template("""
Summarise this lesson in 100 words:

{lesson}
""")

quiz_prompt = ChatPromptTemplate.from_template("""
Create five multiple-choice questions
based on this lesson:

{lesson}
""")

keyword_prompt = ChatPromptTemplate.from_template("""
Extract ten important technical keywords
from this lesson:

{lesson}
""")

summary_chain = summary_prompt | model | StrOutputParser()
quiz_chain = quiz_prompt | model | StrOutputParser()
keyword_chain = keyword_prompt | model | StrOutputParser()

parallel_chain = RunnableParallel({
    "summary": summary_chain,
    "quiz": quiz_chain,
    "keywords": keyword_chain
})

result = parallel_chain.invoke({
    "lesson": "Your generated lesson content goes here."
})

print(result["summary"])
print(result["quiz"])
print(result["keywords"])
```

All three branches receive the same lesson.

Why is this useful?

Imagine generating 20 lessons for an educational website. Parallel execution can reduce waiting time when independent tasks are run concurrently.

Actual speed depends on API limits, model response times, and available resources.

## Conditional chains with RunnableBranch

Sometimes your application should choose a different workflow depending on the input.

For example:

- Beginner topic → simple explanation.

- Advanced topic → technical explanation.

This is called conditional routing.

LangChain provides `RunnableBranch` for this type of workflow.

```python
from langchain_core.runnables import RunnableBranch

beginner_prompt = ChatPromptTemplate.from_template("""
Explain {topic} using very simple English.
Include basic examples.
""")

advanced_prompt = ChatPromptTemplate.from_template("""
Explain {topic} in technical detail.
Include architecture and practical applications.
""")

beginner_chain = beginner_prompt | model | StrOutputParser()
advanced_chain = advanced_prompt | model | StrOutputParser()

router = RunnableBranch(
    (
        lambda x: x["level"].lower() == "beginner",
        beginner_chain
    ),
    advanced_chain
)

result = router.invoke({
    "topic": "Neural Networks",
    "level": "beginner"
})

print(result)
```

The first condition checks whether the level is beginner.

If it is, the beginner chain runs. Otherwise, the advanced chain is used.

Important: A conditional chain is not automatically an autonomous AI agent. It follows the conditions you have programmed. In Chapter 23, you will learn how agents can select and use tools.

## Important chain execution methods

LangChain runnables provide several execution methods.

| Method | Purpose |
| --- | --- |
| invoke() | Execute one input |
| batch() | Execute multiple inputs |
| stream() | Receive output progressively |
| ainvoke() | Execute asynchronously |

These methods are useful in different application scenarios.

### invoke()

Use `invoke()` when you have one request.

```python
result = chain.invoke({
    "topic": "Python",
    "level": "beginner"
})

print(result)

```
### batch()

Use `batch()` when you have multiple independent inputs.

```python
topics = [
    {"topic": "Python", "level": "beginner"},
    {"topic": "Java", "level": "beginner"},
    {"topic": "C++", "level": "intermediate"}
]

results = chain.batch(topics)

for result in results:
    print(result)

```
### stream()

Use `stream()` when you want to display generated output progressively.

```python
for chunk in chain.stream({
    "topic": "Machine Learning",
    "level": "beginner"
}):
    print(chunk, end="", flush=True)
```

This is useful when building an interactive chatbot or lesson generator because the user does not need to wait for the entire response before seeing anything.

### ainvoke()

Use `ainvoke()` when building asynchronous applications.

```python
import asyncio

async def main():
    result = await chain.ainvoke({
        "topic": "Deep Learning",
        "level": "beginner"
    })

    print(result)

asyncio.run(main())
```

Asynchronous execution is especially useful in web applications that handle multiple requests.

Remember: A chain must be compatible with the operation you use. Some custom components may not support native asynchronous execution or meaningful streaming.

LangChain Reference+1

## Practical project: AI Educational Content Generator

Now let's bring these concepts together into a small project.

Hands-on project

### Project objective

Build an AI system that accepts a topic and generates:

- A structured lesson outline.

- A detailed educational lesson.

- A short summary.

- Five multiple-choice questions.

### Project structure

```text
educational_content_generator/
│
├── main.py
├── prompts.py
├── config.py
├── .env
├── .gitignore
└── requirements.txt

```
### Step 1: Install dependencies

Activate your virtual environment and install:

pip install -U langchain langchain-core langchain-openai python-dotenv pydantic

For reproducible projects, save the exact installed package versions after testing them:

pip freeze > requirements.txt

### Step 2: Configure environment variables

Create `.env`:

- OPENAI_API_KEY=your_api_key_here

- OPENAI_MODEL=your_supported_model_name

Replace the model placeholder with a model currently available to your API account.

Add `.env` to `.gitignore`:

- .env

- .venv/

- __pycache__/

Never upload your API key to GitHub.

### Step 3: Create config.py

```python
import os
from dotenv import load_dotenv

from langchain_openai import ChatOpenAI

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
model_name = os.getenv("OPENAI_MODEL")

if not api_key:
    raise ValueError("OPENAI_API_KEY is missing.")

if not model_name:
    raise ValueError("OPENAI_MODEL is missing.")

model = ChatOpenAI(
    model=model_name,
    use_responses_api=True,
    temperature=0.3
)
```

If your selected model does not support a particular parameter, adjust the model configuration according to its documentation.

### Step 4: Create prompts.py

```python
from langchain_core.prompts import ChatPromptTemplate

# Outline prompt
outline_prompt = ChatPromptTemplate.from_template("""
You are an experienced computer science teacher.

Create a structured lesson outline about {topic}.

Student level: {level}

Include:
1. Introduction
2. Main concepts
3. Practical examples
4. Applications
5. Conclusion
""")

# Lesson prompt
lesson_prompt = ChatPromptTemplate.from_template("""
You are an expert educational content writer.

Write a complete lesson about {topic}.

Student level: {level}

Follow this outline:

{outline}

Requirements:
- Use simple English.
- Explain technical terms.
- Include real-world examples.
- Include Python code where relevant.
- Organise the lesson with headings.
""")

# Revision prompt
revision_prompt = ChatPromptTemplate.from_template("""
Based on this lesson:

{lesson}

Generate:

1. A summary in 100 words.
2. Five multiple-choice questions.
3. Four options for each question.
4. The correct answer for each question.
5. A short explanation of each correct answer.

Use clear and simple English.
""")

```
### Step 5: Create main.py
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnableParallel, RunnableLambda

from config import model
from prompts import (
    outline_prompt,
    lesson_prompt,
    revision_prompt
)

parser = StrOutputParser()

# Individual chains
outline_chain = outline_prompt | model | parser
lesson_chain = lesson_prompt | model | parser
revision_chain = revision_prompt | model | parser

# Stage 1: Generate outline
outline_stage = RunnableParallel({
    "topic": RunnableLambda(lambda x: x["topic"]),
    "level": RunnableLambda(lambda x: x["level"]),
    "outline": outline_chain
})

# Stage 2: Generate lesson
lesson_stage = RunnableParallel({
    "topic": RunnableLambda(lambda x: x["topic"]),
    "level": RunnableLambda(lambda x: x["level"]),
    "outline": RunnableLambda(lambda x: x["outline"]),
    "lesson": lesson_chain
})

# Stage 3: Generate revision material
revision_stage = RunnableParallel({
    "topic": RunnableLambda(lambda x: x["topic"]),
    "outline": RunnableLambda(lambda x: x["outline"]),
    "lesson": RunnableLambda(lambda x: x["lesson"]),
    "revision": revision_chain
})

# Complete workflow
content_generator = (
    outline_stage
    | lesson_stage
    | revision_stage
)


def generate_content(topic, level):
    result = content_generator.invoke({
        "topic": topic,
        "level": level
    })

    print("\n========== LESSON OUTLINE ==========")
    print(result["outline"])

    print("\n========== COMPLETE LESSON ==========")
    print(result["lesson"])

    print("\n========== SUMMARY AND QUIZ ==========")
    print(result["revision"])


if __name__ == "__main__":
    topic = input("Enter a topic: ")
    level = input("Enter student level: ")

    generate_content(topic, level)

### Step 6: Run the project

python main.py

Example input:

- Enter a topic: Database Management Systems

- Enter student level: Beginner

The application will generate the outline, lesson, summary, and quiz.

### What did you build?

You have created a multi-step AI workflow.

| Component | Responsibility |
| --- | --- |
| ChatPromptTemplate | Creates reusable instructions |
| ChatOpenAI | Generates content |
| StrOutputParser | Extracts text |
| RunnableLambda | Extracts individual values |
| RunnableParallel | Combines outputs from branches |
| LCEL \\| | Connects workflow stages |

This is a useful foundation for building educational applications, document generators, research tools, and AI-powered content systems.

## Common mistakes when building LangChain chains

| Mistake | Why it causes problems | Solution |
| --- | --- | --- |
| Missing template variables | Prompt formatting fails | Check input_variables |
| Incorrect variable names | Data does not reach the correct prompt | Use consistent names |
| Too many examples | Increases token consumption | Use relevant examples |
| Wrong output format | JSON parsing can fail | Validate and retry when appropriate |
| Very long chains | Debugging becomes difficult | Separate stages into smaller components |
| Repeating API calls unnecessarily | Increases cost and latency | Reuse intermediate results |
| Assuming parallel means sequential | Independent branches may finish in any order | Design branches without ordering dependencies |
| Ignoring errors | One failed step can break the workflow | Add exception handling and logging |

## Best practices

- Keep prompts separate from Python business logic.

- Give variables meaningful names.

- Use system messages to establish consistent behaviour.

- Prefer structured outputs for applications that need predictable data.

- Validate generated information before saving it to a database.

- Use parallel execution only when tasks are independent.

- Keep each chain focused on one responsibility.

- Monitor API usage, latency, and errors.

- Test prompts with different inputs, including unexpected inputs.

- Keep secrets in environment variables.

Version management: LangChain APIs and imports evolve. Use a virtual environment, test your dependencies together, and pin working versions for production rather than automatically upgrading packages. Consult the current  and .

LangChain Reference+2

## Chapter summary

In this chapter, you learned how to design reusable AI workflows using LangChain.

| Concept | What you learned |
| --- | --- |
| PromptTemplate | Reusable text prompts |
| ChatPromptTemplate | Prompts with conversation roles |
| Prompt variables | Dynamic prompt inputs |
| Partial variables | Reusable predefined values |
| MessagesPlaceholder | Insert conversation history |
| Zero-shot prompting | Instructions without examples |
| Few-shot prompting | Instructions with examples |
| Output parsers | Convert model responses into useful formats |
| LCEL | Connect components using \\| |
| Sequential chains | Execute dependent tasks in order |
| RunnableParallel | Execute independent tasks concurrently |
| RunnableBranch | Route inputs conditionally |
| Runnable methods | Invoke, batch, stream, and execute asynchronously |

The main idea is that you do not need to build every AI application as one large prompt. You can divide it into small, reusable components and connect them into workflows.

## Knowledge check

Chapter 22 quiz

0/8 answered

1. What is the main purpose of PromptTemplate?

To store database records

To create reusable prompts with variables

To train an LLM

To deploy an API

2. Which class is designed for chat messages with different roles?

PromptTemplate

StrOutputParser

ChatPromptTemplate

RunnableLambda

3. What does MessagesPlaceholder do?

Automatically saves all conversations

Inserts a list of messages into a prompt

Creates a database

Generates embeddings

4. What is few-shot prompting?

Using no examples

Using examples to guide the model

Running multiple models

Reducing model parameters

5. Which parser extracts plain text from model responses?

JsonOutputParser

PydanticOutputParser

StrOutputParser

MessagesPlaceholder

6. What does RunnableParallel do?

Runs independent branches with the same input

Always runs tasks one after another

Trains multiple models

Stores conversation history

7. Which method is used to execute multiple inputs?

invoke()

batch()

format()

parse()

8. Does an output parser guarantee factual correctness?

Yes, always

Only for JSON

No, it formats or validates structure, not truth

Only with Pydantic

Submit answers

## Practical coding assignment

Your task

Build a reusable AI Study Assistant.

Your application should:

- Accept a subject and topic from the user.

- Use ChatPromptTemplate to create a reusable prompt.

- Generate an explanation for the selected topic.

- Use RunnableParallel to generate a summary and five quiz questions.

- Use StrOutputParser to extract text.

- Display the results separately.

Additional challenge: Add a difficulty option with beginner, intermediate, and advanced levels. Use `RunnableBranch` to select an appropriate prompt.

### Completion checklist

My learning progress

## 0%

I can create a reusable PromptTemplate.

I understand ChatPromptTemplate and message roles.

I can use MessagesPlaceholder.

I understand zero-shot and few-shot prompting.

I can use output parsers.

I can connect chains using LCEL.

I can create sequential and parallel workflows.

I can use RunnableBranch.

I can build the AI Study Assistant.

## Further reading

## Next chapter preview

Chapter 23 · Part V

# Tools and Agents – Building Tool-Using Agents with LangChain

You will learn how to give an AI agent access to external tools and let it decide when to use them.

Topics include:

- What are LangChain tools?

- Creating custom Python tools.

- Tool descriptions and schemas.

- Connecting tools to language models.

- Building agents with LangChain.

- Tool execution and error handling.

- Building a practical AI assistant with multiple tools.

Estimated study time: 2–3 hours

Type `next` to begin Chapter 23.

