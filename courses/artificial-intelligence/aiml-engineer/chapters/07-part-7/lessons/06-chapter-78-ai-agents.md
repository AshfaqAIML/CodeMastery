---
lesson_id: AIML-ENGINEER-CH07-L06
title: "AI Agents"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 40
order: 6
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-78-ai-agents"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# AI Agents

### Learning Objectives

By the end of this chapter you will be able to:

- Define what an AI agent is and how it differs from a simple LLM call

- Implement the ReAct agent pattern from scratch

- Understand and implement tool use / function calling for agents

- Explain planning agents and how they differ from reactive agents

- Design memory systems for agents (short-term, long-term, episodic)

- Build custom tools an agent can call

- Build web search, code execution, and file system agents

- Understand how agents are evaluated

- Answer AI agent interview questions with concrete architectural reasoning

### Introduction

An LLM that simply answers a question from a single prompt is powerful, but it is fundamentally limited: it can't look anything up, can't verify its own answer, can't take multi-step actions in the world, and can't recover from a wrong turn. AI agents turn an LLM from a static text generator into a system that can decide what to do next, take an action, observe the result, and iterate — closing the loop between reasoning and the real world.

2026's AI job market treats "agent engineering" as a core, expected skill for AI/GenAI engineers, not a specialization. Every RAG chatbot that needs to decide whether to search again, every coding assistant that runs tests and fixes its own bugs, and every customer support bot that looks up an order and issues a refund is, architecturally, an agent. This chapter builds the mental model and the code for agents from the ground up — the ReAct pattern you saw conceptually in Chapter 73 becomes a working system here, extended with tool use, planning, and memory. Chapter 81 then extends this into multi-agent systems.

### What are AI Agents

### Definition

An AI agent is a system where an LLM is placed in a loop: it observes the current state (the user's request, prior actions, and their results), decides on the next action (which may be calling a tool, asking a clarifying question, or producing a final answer), executes that action, and repeats until the task is complete.

Simple LLM call:         User Question → LLM → Answer  (single pass, no tools, no iteration)

Agent:                    ┌─────────────────────────────┐
                           │                              │
User Question → LLM → Decide Action → Execute → Observe →─┘
                           │
                           └──→ Final Answer (when LLM decides task is done)

### The Three Defining Properties of an Agent

Autonomy in decision-making — the agent (not hardcoded application logic) decides which tool to call, in what order, and when to stop, based on the LLM's reasoning about the current state.

Tool use / grounding — the agent can take actions beyond generating text: searching the web, querying a database, executing code, calling an API — and incorporate the real results of those actions into further reasoning.

Iterative loop with memory of the episode — the agent doesn't just produce one output; it maintains state across multiple reasoning/action steps within a single task, using earlier observations to inform later decisions.

### Agent vs Simple LLM Call vs RAG Pipeline

```py
# Conceptual distinction in code

def simple_llm_call(question, llm):
    """No agency — one prompt, one response"""
    return llm.generate(question)

def naive_rag(question, retriever, llm):
    """Fixed pipeline — always retrieves, regardless of whether it's needed"""
    context = retriever.search(question)
    return llm.generate(f"Context: {context}\nQuestion: {question}")

def simple_agent(question, tools, llm, max_steps=5):
    """Agentic — LLM decides whether/which tool to use, and when to stop"""
    history = [f"Question: {question}"]
    
    for step in range(max_steps):
        decision = llm.generate(
            f"{chr(10).join(history)}\n\nDecide: use a tool or give final answer."
        )
        if decision.startswith("FINAL_ANSWER:"):
            return decision.replace("FINAL_ANSWER:", "").strip()
        
        tool_name, tool_input = parse_tool_call(decision)
        result = tools[tool_name](tool_input)
        history.append(f"Action: {tool_name}({tool_input})\nObservation: {result}")
    
    return "Max steps reached without a final answer."

def parse_tool_call(decision_text):
    # Simplified parser — production systems use structured function calling
    import re
    match = re.match(r"ACTION:\s*(\w+)\((.*)\)", decision_text.strip())
    return (match.group(1), match.group(2)) if match else (None, None)
```

### ReAct Agent Pattern

You met ReAct conceptually in Chapter 73. Here we implement it as a working agent loop, since it remains the foundational pattern behind most production agent frameworks (including LangGraph agents you'll build in Chapter 78).

### Implementing a ReAct Loop

```py
import re
import json

class ReActAgent:
    """
    A from-scratch ReAct agent implementation.
    Demonstrates the mechanics that frameworks like LangChain abstract away.
    """
    
    def __init__(self, llm_call, tools: dict, max_iterations=6):
        self.llm_call = llm_call         # function: (prompt) -> string
        self.tools = tools                # dict: {tool_name: callable}
        self.max_iterations = max_iterations
    
    def build_system_prompt(self):
        tool_descriptions = "\n".join(
            f"- {name}: {func.__doc__.strip() if func.__doc__ else 'No description'}"
            for name, func in self.tools.items()
        )
        return f"""You are an AI agent that solves tasks step by step using tools.

Available tools:
{tool_descriptions}

Use EXACTLY this format for every step:
Thought: <your reasoning about what to do next>
Action: <tool_name>
Action Input: <input to the tool>

After you receive an Observation, continue with more Thought/Action/Action Input
steps as needed. When you have enough information, respond with:
Thought: <final reasoning>
Final Answer: <your complete answer to the user>

Never skip the Thought step. Never call a tool that is not in the list above."""
    
    def parse_response(self, text):
        """Extract the action and input, or detect a final answer"""
        if "Final Answer:" in text:
            answer = text.split("Final Answer:")[-1].strip()
            return {"type": "final_answer", "content": answer}
        
        action_match = re.search(r"Action:\s*(\w+)", text)
        input_match = re.search(r"Action Input:\s*(.+?)(?:\n|$)", text)
        
        if action_match and input_match:
            return {
                "type": "action",
                "tool": action_match.group(1).strip(),
                "input": input_match.group(1).strip()
            }
        return {"type": "unknown", "content": text}
    
    def run(self, question, verbose=True):
        system_prompt = self.build_system_prompt()
        transcript = [f"Question: {question}"]
        
        for step in range(self.max_iterations):
            full_prompt = f"{system_prompt}\n\n{chr(10).join(transcript)}\nThought:"
            response = self.llm_call(full_prompt)
            
            if verbose:
                print(f"\n--- Step {step + 1} ---")
                print(response)
            
            parsed = self.parse_response(response)
            
            if parsed["type"] == "final_answer":
                return parsed["content"]
            
            if parsed["type"] == "action":
                tool_name = parsed["tool"]
                tool_input = parsed["input"]
                
                if tool_name not in self.tools:
                    observation = f"Error: tool '{tool_name}' does not exist."
                else:
                    try:
                        observation = self.tools[tool_name](tool_input)
                    except Exception as e:
                        observation = f"Error executing tool: {e}"
                
                transcript.append(f"Thought:{response.split('Thought:')[-1].split('Action:')[0]}")
                transcript.append(f"Action: {tool_name}")
                transcript.append(f"Action Input: {tool_input}")
                transcript.append(f"Observation: {observation}")
            else:
                transcript.append(response)  # unparseable — feed back for self-correction
        
        return "Agent reached maximum iterations without producing a final answer."
 # Defining simple tools for the agent

def calculator_tool(expression: str) -> str:
    """Evaluates a mathematical expression and returns the result."""
    try:
        # In production, use a safe math parser (e.g., asteval), never raw eval()
        result = eval(expression, {"__builtins__": {}}, {})
        return str(result)
    except Exception as e:
        return f"Calculation error: {e}"

def mock_search_tool(query: str) -> str:
    """Searches the web and returns a brief summary of relevant results."""
    fake_knowledge_base = {
        "population of tokyo": "Tokyo's population is approximately 14 million (city proper).",
        "capital of australia": "The capital of Australia is Canberra, not Sydney.",
    }
    query_lower = query.lower().strip()
    for key, value in fake_knowledge_base.items():
        if key in query_lower:
            return value
    return "No relevant results found."

tools = {
    "calculator": calculator_tool,
    "search": mock_search_tool,
}

# agent = ReActAgent(llm_call=my_llm_function, tools=tools)
# answer = agent.run("What is the population of Tokyo divided by 1000?")
```

### Why the Thought Step Cannot Be Skipped

The explicit Thought: step before every action is not decorative — it forces the model to articulate its reasoning about why an action is appropriate given the current state, before committing to it. Removing this step (jumping straight to Action:) measurably increases incorrect tool selection and premature/hallucinated final answers, because the model has less "working space" to reason before acting.

### Tool Use and Function Calling

### From Text Parsing to Structured Function Calling

The ReAct implementation above parses tool calls out of free text — this works but is fragile (regex failures, malformed input). Modern LLM APIs support native function calling, where the model outputs a structured, schema-validated tool call directly, dramatically improving reliability. This was introduced conceptually in Chapter 74; here we use it to power an agent.

```py
import anthropic
import json

client = anthropic.Anthropic()

# Define tools using a structured schema (JSON Schema format)
tool_definitions = [
    {
        "name": "get_stock_price",
        "description": "Get the current stock price for a given ticker symbol",
        "input_schema": {
            "type": "object",
            "properties": {
                "ticker": {"type": "string", "description": "Stock ticker symbol, e.g. AAPL"}
            },
            "required": ["ticker"]
        }
    },
    {
        "name": "calculate_percentage_change",
        "description": "Calculate percentage change between two numeric values",
        "input_schema": {
            "type": "object",
            "properties": {
                "old_value": {"type": "number"},
                "new_value": {"type": "number"}
            },
            "required": ["old_value", "new_value"]
        }
    }
]

def get_stock_price(ticker: str) -> dict:
    """Mock implementation — replace with a real market data API in production"""
    mock_prices = {"AAPL": 195.34, "GOOGL": 172.11, "MSFT": 418.22}
    return {"ticker": ticker, "price": mock_prices.get(ticker.upper(), None)}

def calculate_percentage_change(old_value: float, new_value: float) -> dict:
    change = ((new_value - old_value) / old_value) * 100
    return {"percentage_change": round(change, 2)}

TOOL_REGISTRY = {
    "get_stock_price": get_stock_price,
    "calculate_percentage_change": calculate_percentage_change,
}

def run_agent_with_native_tools(user_question, max_turns=5):
    messages = [{"role": "user", "content": user_question}]
    
    for turn in range(max_turns):
        response = client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=1024,
            tools=tool_definitions,
            messages=messages
        )
        
        # Check if the model wants to use a tool
        tool_use_blocks = [block for block in response.content if block.type == "tool_use"]
        
        if not tool_use_blocks:
            # Model produced a final text answer — no more tools needed
            text_blocks = [block.text for block in response.content if block.type == "text"]
            return "\n".join(text_blocks)
        
        # Append the assistant's tool-use request to the conversation
        messages.append({"role": "assistant", "content": response.content})
        
        # Execute each requested tool call and collect results
        tool_results = []
        for tool_use in tool_use_blocks:
            tool_name = tool_use.name
            tool_input = tool_use.input
            
            if tool_name in TOOL_REGISTRY:
                result = TOOL_REGISTRY[tool_name](**tool_input)
            else:
                result = {"error": f"Unknown tool: {tool_name}"}
            
            tool_results.append({
                "type": "tool_result",
                "tool_use_id": tool_use.id,
                "content": json.dumps(result)
            })
        
        messages.append({"role": "user", "content": tool_results})
    
    return "Reached max turns without a final answer."

# answer = run_agent_with_native_tools(
#     "What's Apple's current stock price, and what would the percentage "
#     "change be if it dropped to $180?"
# )
```

### Why Native Function Calling Beats Text Parsing

Native function calling constrains the model's generation to valid, schema-conformant tool calls at the API level (similar to the structured output discussion in Chapter 73), eliminating the class of failures where the model produces a plausible-looking but unparseable action string. It also cleanly separates "the model wants to call a tool" from "the model is producing a final answer," removing the ambiguity a text-parsing approach has to handle manually.

### Planning Agents

### Reactive vs Planning Agents

The ReAct pattern is fundamentally reactive: at each step, the agent decides only the single next action based on the current state, without an explicit upfront plan. This works well for many tasks but can struggle with complex, multi-part goals where an early wrong turn compounds.

Planning agents instead generate an explicit multi-step plan upfront (or periodically re-plan), then execute that plan — closer to how a human might outline an approach before diving in.

REACTIVE (ReAct): decide one step at a time
  Thought → Action → Observation → Thought → Action → Observation → ... → Answer

PLANNING: decide the full approach first, then execute
  Plan: [Step 1: search for X, Step 2: calculate Y, Step 3: compare Z]
     ↓
  Execute Step 1 → Execute Step 2 → Execute Step 3 → Answer
     ↑___________________________________________|
              (re-plan if a step fails or reveals new information)

### Implementing a Plan-and-Execute Agent

```py
def generate_plan(question, llm_call):
    """Ask the LLM to produce an explicit, ordered plan before execution"""
    planning_prompt = f"""
Break down the following task into a numbered list of concrete, sequential
sub-steps needed to answer it. Each step should be a single, clear action.
Do not answer the question yet — only produce the plan.

Task: {question}

Plan:
1.
"""
    plan_text = llm_call(planning_prompt)
    steps = [line.strip() for line in plan_text.strip().split("\n") if line.strip()]
    return steps

def execute_plan(question, plan_steps, tools, llm_call):
    """Execute each planned step, using a ReAct-style loop per step,
    and allow re-planning if a step reveals the plan needs to change."""
    completed_steps = []
    
    for i, step in enumerate(plan_steps):
        step_prompt = f"""
Original task: {question}
Plan: {plan_steps}
Completed so far: {completed_steps}

Current step to execute: {step}

Execute this step. If you need a tool, respond with:
Action: <tool_name>
Action Input: <input>

Otherwise, respond with:
Result: <the outcome of this step>
"""
        response = llm_call(step_prompt)
        
        if "Action:" in response:
            tool_name = re.search(r"Action:\s*(\w+)", response).group(1)
            tool_input = re.search(r"Action Input:\s*(.+)", response).group(1)
            result = tools.get(tool_name, lambda x: "Tool not found")(tool_input)
        else:
            result = response.split("Result:")[-1].strip()
        
        completed_steps.append({"step": step, "result": result})
    
    # Final synthesis step — combine all step results into the final answer
    synthesis_prompt = f"""
Original task: {question}
Completed steps and their results: {completed_steps}

Provide the final answer to the original task based on these results.
"""
    return llm_call(synthesis_prompt)
```

### When Planning Beats Pure Reactivity

Planning agents tend to outperform pure ReAct on tasks with many interdependent sub-goals (e.g., "research three competitors, compare their pricing, and draft a summary memo") because they reduce the risk of the agent getting stuck iterating on one sub-problem while losing sight of the overall goal. Pure ReAct tends to be more efficient (fewer tokens, faster) for simpler tasks with 1-3 steps, since the overhead of explicit planning isn't justified. Many production systems use a hybrid: plan at a coarse level, then use ReAct-style reactive execution within each planned step (exactly the pattern shown above).

### Memory Systems for Agents (Short-term, Long-term, Episodic)

### Why Agents Need Memory Beyond the Context Window

An agent's context window holds the current conversation/task trace, but this is insufficient for many real applications: a customer support agent should remember a user's past tickets across sessions; a coding agent should remember project conventions established earlier; a research agent working on a long task shouldn't need to re-discover the same fact repeatedly.

### Short-Term (Working) Memory

Short-term memory is simply the current episode's context — the running transcript of Thought/Action/Observation steps within a single task execution. This is what's directly in the prompt.

```py
class ShortTermMemory:
    """Simple in-context memory for the current task episode"""
    
    def __init__(self, max_tokens_estimate=4000):
        self.transcript = []
        self.max_tokens_estimate = max_tokens_estimate
    
    def add(self, entry: str):
        self.transcript.append(entry)
        self._trim_if_needed()
    
    def _trim_if_needed(self):
        # Simplified token estimate: ~4 chars per token
        total_chars = sum(len(e) for e in self.transcript)
        while total_chars / 4 > self.max_tokens_estimate and len(self.transcript) > 1:
            # Drop oldest entries first, but consider summarizing instead of dropping
            removed = self.transcript.pop(0)
            total_chars -= len(removed)
    
    def get_context(self):
        return "\n".join(self.transcript)
```

### Long-Term Memory

Long-term memory persists across sessions/episodes, typically implemented using a vector database (Chapter 75) so relevant memories can be retrieved by semantic similarity to the current task, rather than replaying an entire history.

```py
class LongTermMemory:
    """
    Persistent memory using vector similarity search.
    In production, backed by a real vector DB (Chroma, Pinecone, Qdrant, etc.)
    """
    
    def __init__(self, embedding_model, vector_store):
        self.embedding_model = embedding_model
        self.vector_store = vector_store   # any store with add() and search()
    
    def store_memory(self, text: str, metadata: dict = None):
        embedding = self.embedding_model.encode(text)
        self.vector_store.add(
            embedding=embedding,
            text=text,
            metadata=metadata or {}
        )
    
    def retrieve_relevant(self, query: str, k=5):
        query_embedding = self.embedding_model.encode(query)
        return self.vector_store.search(query_embedding, top_k=k)


# Example usage in an agent's decision loop
def agent_step_with_memory(question, long_term_memory, llm_call):
    relevant_memories = long_term_memory.retrieve_relevant(question, k=3)
    memory_context = "\n".join(m["text"] for m in relevant_memories)
    
    prompt = f"""
Relevant information from past interactions:
{memory_context}

Current task: {question}

Using the above context if relevant, proceed with the task.
"""
    return llm_call(prompt)
```

### Episodic Memory

Episodic memory specifically stores discrete past events/episodes — "what happened" rather than general facts — often with temporal/task metadata, enabling an agent to reflect on past task attempts, including failures, to improve future behavior.

```py
class EpisodicMemory:
    """
    Stores structured records of complete past task episodes,
    including outcome, for reflection and few-shot-style reuse.
    """
    
    def __init__(self):
        self.episodes = []
    
    def record_episode(self, task, actions_taken, outcome, success: bool):
        self.episodes.append({
            "task": task,
            "actions_taken": actions_taken,
            "outcome": outcome,
            "success": success,
            "timestamp": __import__("datetime").datetime.now().isoformat()
        })
    
    def get_similar_past_episodes(self, current_task, embedding_model, k=2):
        """Retrieve similar past episodes to inform the current attempt —
        especially useful for surfacing past FAILURES to avoid repeating them"""
        if not self.episodes:
            return []
        
        current_embedding = embedding_model.encode(current_task)
        scored = []
        for episode in self.episodes:
            episode_embedding = embedding_model.encode(episode["task"])
            similarity = cosine_similarity(current_embedding, episode_embedding)
            scored.append((similarity, episode))
        
        scored.sort(key=lambda x: x[0], reverse=True)
        return [ep for _, ep in scored[:k]]

def cosine_similarity(a, b):
    import numpy as np
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))
```

### Memory Architecture Summary

### Building Custom Tools

### Anatomy of a Well-Designed Tool

A good agent tool has a clear, narrow purpose, a well-documented interface (the docstring/description IS part of the prompt the LLM sees), robust input validation, and predictable, parseable output — since the agent's downstream reasoning depends entirely on correctly interpreting what the tool returns.

```py
from typing import Optional
import re

def send_email_tool(to: str, subject: str, body: str) -> dict:
    """
    Sends an email to the specified recipient.
    
    Args:
        to: recipient email address (must be a valid email format)
        subject: email subject line
        body: email body text
    
    Returns:
        dict with 'success' (bool) and 'message' (str)
    """
    # Input validation — critical since the LLM-generated input can be malformed
    email_pattern = r"^[\w\.-]+@[\w\.-]+\.\w+$"
    if not re.match(email_pattern, to):
        return {"success": False, "message": f"Invalid email address: {to}"}
    
    if not subject or not body:
        return {"success": False, "message": "Subject and body cannot be empty"}
    
    # In production: actually call an email API (SendGrid, SES, etc.)
    # For now, simulate success
    return {"success": True, "message": f"Email sent to {to} with subject '{subject}'"}


def query_database_tool(sql_query: str, allowed_tables: list) -> dict:
    """
    Executes a read-only SQL query against the application database.
    
    Args:
        sql_query: a SELECT SQL query (writes are blocked for safety)
        allowed_tables: whitelist of tables this tool may query
    
    Returns:
        dict with 'success', 'rows', or 'error'
    """
    # Defense-in-depth: block anything that isn't a pure read
    forbidden_keywords = ["insert", "update", "delete", "drop", "alter", "truncate"]
    query_lower = sql_query.lower()
    
    if not query_lower.strip().startswith("select"):
        return {"success": False, "error": "Only SELECT queries are permitted"}
    
    if any(keyword in query_lower for keyword in forbidden_keywords):
        return {"success": False, "error": "Query contains forbidden operation"}
    
    # Table whitelist check — prevent querying tables outside this tool's scope
    referenced_tables = re.findall(r"from\s+(\w+)", query_lower)
    for table in referenced_tables:
        if table not in [t.lower() for t in allowed_tables]:
            return {"success": False, "error": f"Access to table '{table}' is not allowed"}
    
    # In production: execute against a real read-replica connection
    return {"success": True, "rows": []}   # placeholder result
```

### Tool Design Principles

Single responsibility. A tool that does "search OR calculate OR send email" depending on some internal flag is much harder for the LLM to use correctly than three separate, clearly-named tools.

```py
Fail loudly and informatively, not silently. Returning {"error": "Invalid ticker symbol: XYZ123"} lets the agent reason about the failure and potentially retry differently; returning None or an empty string leaves the agent (and the model) guessing.
```

Validate and sanitize all inputs. Tool inputs originate from LLM generation, which — despite structured function calling — can still occasionally be malformed, out of range, or (in adversarial contexts) attempt something unsafe. Never trust tool inputs blindly, especially for anything touching a database, filesystem, or external API with side effects.

Least privilege. As discussed in Chapter 73's prompt injection section, a tool should only be able to do the narrow thing it's meant for — a "read customer record" tool should not also have the ability to modify records, even if that would be more "convenient" to implement as one function.

### Web Search Agents

```py
def build_web_search_agent(search_api_call, llm_call):
    """
    A minimal web-search-augmented agent: decides whether to search,
    performs the search, and synthesizes an answer with citations.
    """
    
    def search_tool(query: str) -> str:
        """Searches the web and returns top results with source URLs"""
        results = search_api_call(query)  # e.g., wraps a real search API
        formatted = "\n".join(
            f"[{i+1}] {r['title']} — {r['snippet']} (Source: {r['url']})"
            for i, r in enumerate(results[:5])
        )
        return formatted
    
    def run(question):
        decision_prompt = f"""
Question: {question}

Does answering this question require current/factual information you should
search for, or can you answer confidently from general knowledge?
Respond with either:
NEED_SEARCH: <search query to use>
or
NO_SEARCH_NEEDED
"""
        decision = llm_call(decision_prompt)
        
        if decision.strip().startswith("NEED_SEARCH"):
            query = decision.split("NEED_SEARCH:")[-1].strip()
            search_results = search_tool(query)
            
            answer_prompt = f"""
Question: {question}

Search results:
{search_results}

Answer the question using these search results. Cite sources using [1], [2], etc.
If the search results don't fully answer the question, say what's uncertain.
"""
            return llm_call(answer_prompt)
        else:
            return llm_call(question)
    
    return run
```

### Code Execution Agents

```py
import subprocess
import tempfile
import os

def code_execution_tool(code: str, timeout_seconds=10) -> dict:
    """
    Executes Python code in an isolated subprocess and returns the output.
    
    SECURITY CRITICAL: this must run in a properly sandboxed environment
    in production (Docker container with no network access, resource limits,
    read-only filesystem except a scratch directory) — never execute
    LLM-generated code directly on a production host.
    """
    with tempfile.NamedTemporaryFile(mode="w", suffix=".py", delete=False) as f:
        f.write(code)
        temp_path = f.name
    
    try:
        result = subprocess.run(
            ["python3", temp_path],
            capture_output=True,
            text=True,
            timeout=timeout_seconds,
            # In production: run inside a locked-down container, e.g.
            # docker run --rm --network=none --memory=256m --cpus=0.5 ...
        )
        return {
            "success": result.returncode == 0,
            "stdout": result.stdout,
            "stderr": result.stderr
        }
    except subprocess.TimeoutExpired:
        return {"success": False, "stdout": "", "stderr": "Execution timed out"}
    finally:
        os.unlink(temp_path)


def code_agent_step(question, llm_call, execute_fn=code_execution_tool, max_attempts=3):
    """
    A minimal 'write code, run it, fix errors' agent loop — the core
    pattern behind AI coding assistants and data analysis agents.
    """
    prompt = f"""
Task: {question}

Write Python code to solve this. Respond with ONLY the code, no explanation,
no markdown fences.
"""
    for attempt in range(max_attempts):
        code = llm_call(prompt)
        result = execute_fn(code)
        
        if result["success"]:
            return {"code": code, "output": result["stdout"], "attempts": attempt + 1}
        
        # Feed the error back for self-correction — a very effective pattern
        prompt = f"""
Task: {question}

Previous code:
{code}

This code produced an error:
{result['stderr']}

Fix the code. Respond with ONLY the corrected code.
"""
    
    return {"code": code, "output": None, "attempts": max_attempts, "error": "Failed after max attempts"}
```

Security note: code execution tools are the highest-risk category of agent tool. Production systems must run generated code inside a hardened sandbox (containerization with no network access, strict resource/time limits, read-only filesystem except a designated scratch area) — never on the host system that serves the application.

### File System Agents

```py
import os
from pathlib import Path

class SandboxedFileSystemTool:
    """
    A file system tool restricted to a single sandboxed root directory,
    preventing path traversal outside the intended workspace.
    """
    
    def __init__(self, sandbox_root: str):
        self.sandbox_root = Path(sandbox_root).resolve()
        self.sandbox_root.mkdir(parents=True, exist_ok=True)
    
    def _resolve_safe_path(self, relative_path: str) -> Path:
        """Resolves a path and ensures it stays within the sandbox root"""
        target = (self.sandbox_root / relative_path).resolve()
        if not str(target).startswith(str(self.sandbox_root)):
            raise ValueError(f"Path traversal attempt blocked: {relative_path}")
        return target
    
    def read_file(self, relative_path: str) -> dict:
        """Reads the contents of a file within the sandbox"""
        try:
            path = self._resolve_safe_path(relative_path)
            if not path.exists():
                return {"success": False, "error": "File not found"}
            return {"success": True, "content": path.read_text()}
        except ValueError as e:
            return {"success": False, "error": str(e)}
    
    def write_file(self, relative_path: str, content: str) -> dict:
        """Writes content to a file within the sandbox"""
        try:
            path = self._resolve_safe_path(relative_path)
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(content)
            return {"success": True, "message": f"Wrote {len(content)} chars to {relative_path}"}
        except ValueError as e:
            return {"success": False, "error": str(e)}
    
    def list_files(self, relative_path: str = ".") -> dict:
        """Lists files in a directory within the sandbox"""
        try:
            path = self._resolve_safe_path(relative_path)
            if not path.is_dir():
                return {"success": False, "error": "Not a directory"}
            entries = [str(p.relative_to(self.sandbox_root)) for p in path.iterdir()]
            return {"success": True, "entries": entries}
        except ValueError as e:
            return {"success": False, "error": str(e)}


# Usage
fs_tool = SandboxedFileSystemTool(sandbox_root="./agent_workspace")
fs_tool.write_file("notes/summary.md", "# Project Summary\n...")
print(fs_tool.list_files("notes"))

# This blocks path traversal attempts like:
# fs_tool.read_file("../../../etc/passwd")  # raises ValueError, blocked
```

### Agent Evaluation

### Why Agent Evaluation Is Harder Than LLM Evaluation

A single LLM call can be evaluated by comparing output to an expected answer. An agent's entire trajectory matters: did it choose reasonable actions, did it recover from errors, did it use tools efficiently (not excessively), and did it eventually reach a correct outcome? This is covered in depth in Chapter 83, but the core agent-specific metrics are introduced here.

```py
def evaluate_agent_trajectory(trajectory: list, expected_answer: str, expected_tools_used: set):
    """
    Basic agent trajectory evaluation — checks outcome AND process quality,
    not just the final answer.
    """
    final_answer = trajectory[-1].get("content", "")
    
    tools_actually_used = {
        step["tool"] for step in trajectory if step.get("type") == "action"
    }
    
    metrics = {
        "task_success": expected_answer.lower() in final_answer.lower(),
        "num_steps": len([s for s in trajectory if s.get("type") == "action"]),
        "correct_tools_used": expected_tools_used.issubset(tools_actually_used),
        "unnecessary_tools_used": tools_actually_used - expected_tools_used,
        "efficiency_score": len(expected_tools_used) / max(len(tools_actually_used), 1)
    }
    
    return metrics
```

### Key Agent Evaluation Dimensions

Task success rate — did the agent ultimately accomplish the goal, regardless of path taken.

Step efficiency — how many tool calls/reasoning steps were needed relative to the minimum necessary — excessive steps indicate poor planning or getting "stuck."

Tool selection accuracy — did the agent choose appropriate tools for each sub-task, avoiding both wrong tool choices and unnecessary tool calls.

Error recovery — when a tool call fails or returns an unexpected result, does the agent adapt its approach, or does it repeat the same failing action or give up.

Groundedness — does the final answer accurately reflect what the tools actually returned, rather than the model hallucinating details not present in any observation.

### Real-World Applications in AI/ML

Customer support automation — agents that look up order status, check refund policy, and issue refunds autonomously (with appropriate guardrails/human-in-the-loop for high-value transactions) are among the most common production agent deployments in 2026.

Coding assistants — agents that write code, execute tests, read error output, and iteratively fix bugs (the "code agent" pattern shown in this chapter) power tools across the industry, from IDE-integrated assistants to autonomous PR-generating bots.

Research and analysis assistants — agents that decompose a research question, search multiple sources, synthesize findings, and produce a structured report — an extension of the planning agent pattern combined with web search tools.

Data analysis agents — agents connected to a company's data warehouse that translate natural language questions into SQL queries, execute them (via a carefully sandboxed, read-only tool as shown above), and summarize results in plain language.

DevOps and infrastructure agents — agents that monitor system alerts, query logs/metrics tools, diagnose likely causes, and either auto-remediate known issues or escalate to a human with a structured summary.

### Common Mistakes

Giving an agent tools with excessive privilege. A "database tool" that can run arbitrary SQL (including writes) instead of a narrowly-scoped read-only query tool turns any prompt injection or model error into a potential data-loss incident.

Skipping the explicit reasoning step to save tokens. Removing the Thought: step to reduce cost measurably increases wrong tool selection and premature answers — this is a real trade-off, not a free optimization.

Executing LLM-generated code without sandboxing. Running generated code directly on a production host (rather than an isolated, network-disabled, resource-limited container) is a critical security vulnerability.

No maximum iteration limit. Without a hard cap on reasoning/action steps, a confused agent can loop indefinitely, burning cost and never returning a response to the user.

Treating tool descriptions as an afterthought. The tool's docstring/description is effectively part of the prompt — a vague or ambiguous description ("queries data") leads to poor tool selection just as much as a vague system prompt does.

Conflating short-term and long-term memory. Stuffing an ever-growing conversation history directly into every prompt (instead of using retrieval-based long-term memory) eventually exceeds context limits and increases cost/latency without improving relevance.

### Interview Questions

### Beginner Level

What is the difference between a simple LLM call and an AI agent?

A simple LLM call takes one prompt and produces one response with no ability to take further action or verify its own output. An AI agent places the LLM in an iterative loop where it can decide to call tools (search, calculate, query a database, execute code), observe the real results of those actions, and use those observations to inform further reasoning or a final answer — giving it autonomy, grounding in real actions, and multi-step iteration that a single LLM call lacks.

What is the ReAct pattern and what are its three components?

ReAct (Reason + Act) is an agent pattern that interleaves three components in a repeating cycle: Thought (explicit reasoning about what to do next), Action (a tool call the agent decides to make), and Observation (the actual result returned by that tool). This cycle repeats until the agent has gathered enough information to produce a final answer, and the explicit reasoning step before each action reduces wasted or incorrect tool calls compared to acting without articulated reasoning.

Why is sandboxing important for a code execution tool used by an agent?

Because the code being executed is generated by an LLM (which can make mistakes or, in adversarial scenarios, be manipulated via prompt injection), running it directly on a production host risks resource exhaustion, data exfiltration, or system damage. Sandboxing — running the code in an isolated container with no network access, strict CPU/memory/time limits, and a restricted, disposable filesystem — contains any unintended or malicious behavior to a throwaway environment.

### Intermediate Level

Explain the difference between a reactive (ReAct-style) agent and a planning agent, and when you'd choose one over the other.

A reactive agent decides only the single next action at each step based on the current state, without committing to an upfront multi-step plan — this is efficient and works well for simple tasks (1-3 steps) but can struggle with complex, multi-part goals where it might get stuck iterating locally while losing sight of the overall objective. A planning agent generates an explicit ordered plan before execution (and can re-plan if a step reveals new information), which tends to perform better on tasks with many interdependent sub-goals since it maintains a coherent overall structure, at the cost of additional latency and complexity. Many production systems use a hybrid: coarse-grained planning combined with reactive (ReAct-style) execution within each planned step.

Describe the three types of agent memory and give a concrete example of when each is needed.

Short-term (working) memory is the current task episode's running transcript, held directly in the context window — needed for any multi-step task to track what's already been tried within that single execution. Long-term memory persists across sessions, typically in a vector database retrieved by semantic similarity — needed for an agent to remember, e.g., a user's stated preferences from a previous conversation without replaying the entire history. Episodic memory stores structured records of complete past task attempts, including outcomes and whether they succeeded or failed — needed for an agent to reflect on and avoid repeating past mistakes on similar tasks, functioning like a dynamically-updated set of few-shot examples drawn from the agent's own history.

Why does native function calling generally outperform text-based tool-call parsing (like raw ReAct prompting)?

Text-based parsing relies on the model producing a specific free-text pattern (e.g., Action: tool_name\nAction Input: ...) that is then extracted with regex — this is fragile because nothing architecturally guarantees the model will follow the format exactly, leading to occasional parsing failures on otherwise-correct model outputs. Native function calling constrains the model's generation at the API level to schema-valid structured tool calls, eliminating this entire class of parsing failure, and cleanly distinguishes "the model wants to call a tool" from "the model is producing a final text answer" without ambiguity.

### Advanced Level

How would you evaluate an agent beyond simply checking if its final answer is correct?

Final-answer correctness alone misses important quality signals about the agent's process. A fuller evaluation examines the entire trajectory: step efficiency (how many actions were needed relative to the minimum necessary — excessive steps suggest poor planning or the agent getting stuck), tool selection accuracy (did it choose appropriate tools for each sub-task, without unnecessary or wrong calls), error recovery (when a tool call failed or returned something unexpected, did the agent adapt rather than repeat the same failing action or give up), and groundedness (does the final answer accurately reflect what the tools actually returned, rather than the model hallucinating details not present in any observation). An agent that reaches the correct answer via an inefficient, ungrounded, or lucky path is a worse production system than the metrics of final-answer accuracy alone would suggest, especially since that fragility often surfaces on inputs slightly different from the ones tested.

Design a memory system for a customer support agent that needs to handle both within-conversation context and cross-session customer history, and explain the trade-offs of your design.

Within a single conversation, use short-term memory: the full running transcript held directly in context, since the conversation is typically short enough to fit comfortably and needs no retrieval — every message is relevant. Across sessions, use long-term memory backed by a vector database: after each conversation ends, extract and embed key facts (stated preferences, unresolved issues, sentiment) and store them with the customer ID as metadata; at the start of a new session, retrieve the top-k most relevant memories for the current query rather than replaying the entire history, keeping the prompt compact and relevant rather than growing unboundedly. Additionally, maintain episodic memory of past support tickets with outcomes (resolved/escalated/refunded) so the agent can recognize patterns like repeated complaints about the same issue and adjust its handling accordingly (e.g., escalating faster). The key trade-off is between completeness and cost/latency: pulling in more historical context improves personalization and continuity but increases token cost, latency, and the risk of retrieving irrelevant or stale information that distracts the model from the current request — this is why retrieval-based (similarity-ranked) long-term memory, rather than naively including all history, is the standard production approach.

Why can giving an agent too much tool privilege be dangerous even if the agent's reasoning is generally reliable, and how does the principle of least privilege address this?

Even a highly reliable agent will occasionally make a wrong tool-selection decision, misinterpret an ambiguous instruction, or be influenced by a prompt injection embedded in retrieved/tool content (as discussed in Chapter 73) — reliability is never 100%, and production systems must be designed assuming some non-zero error rate. If a tool has broad privilege (e.g., a single "database tool" that can run arbitrary SQL including writes and deletes), any one of these failure modes can cause serious, potentially irreversible damage. The principle of least privilege addresses this by scoping each tool to the narrowest capability actually required for its purpose — a "look up customer order" tool that can only run a single parameterized, whitelisted SELECT query cannot cause data loss even if invoked incorrectly, because the tool itself is architecturally incapable of performing a destructive action, regardless of what reasoning error or injected instruction led to it being called. This shifts the safety property from "the agent's reasoning must never be wrong" (essentially unachievable) to "even a wrong action cannot cause serious harm" (achievable through tool design).

### Practical Exercises

Exercise 1: Implement the ReActAgent class from this chapter with two tools of your choice (e.g., a calculator and a mock weather lookup). Trace through and print each Thought/Action/Observation step for a multi-part question requiring both tools.

Exercise 2: Convert the text-parsing ReAct agent into one using native function calling (using the Anthropic or OpenAI API). Compare reliability across 20 test questions — count how often each approach fails to produce a parseable/valid tool call.

Exercise 3: Implement a simple long-term memory system using an in-memory list of (text, embedding) pairs and cosine similarity (no real vector DB needed). Simulate two separate "sessions" where the agent recalls a fact stated in session 1 during session 2.

Exercise 4: Build a code execution agent (as shown in this chapter) that solves 5 different small programming tasks, using the "write code, run it, fix errors on failure" loop. Report how many attempts each task needed.

Exercise 5: Design (in writing, not code) a least-privilege tool set for an agent that helps users book restaurant reservations. List each tool, its exact scope, what it explicitly cannot do, and why each restriction matters.

### Mini Project: Research Assistant Agent

```py
# research_assistant_agent.py
# A planning + ReAct hybrid agent that decomposes a research question,
# searches for information on each sub-topic, and synthesizes a report

import re
import json
from dataclasses import dataclass, field

@dataclass
class ResearchStep:
    sub_question: str
    findings: str = ""
    sources: list = field(default_factory=list)
    completed: bool = False


class ResearchAssistantAgent:
    """
    Combines planning (decompose into sub-questions) with reactive
    execution (search + synthesize per sub-question) — the hybrid
    pattern recommended for multi-part research tasks.
    """
    
    def __init__(self, llm_call, search_tool, max_sub_questions=5):
        self.llm_call = llm_call
        self.search_tool = search_tool
        self.max_sub_questions = max_sub_questions
    
    def decompose_question(self, main_question: str) -> list:
        """Planning phase: break the research question into sub-questions"""
        prompt = f"""
Break down this research question into {self.max_sub_questions} or fewer
specific, searchable sub-questions that together would let someone fully
answer the main question.

Main question: {main_question}

Respond as a JSON list of strings, e.g. ["sub-question 1", "sub-question 2"]
"""
        response = self.llm_call(prompt)
        try:
            cleaned = response.strip().strip("```json").strip("```").strip()
            sub_questions = json.loads(cleaned)
        except json.JSONDecodeError:
            # Fallback: naive line-based parsing if JSON parsing fails
            sub_questions = [
                line.strip("- ").strip()
                for line in response.split("\n") if line.strip()
            ][:self.max_sub_questions]
        
        return [ResearchStep(sub_question=q) for q in sub_questions]
    
    def research_step(self, step: ResearchStep):
        """Reactive phase: search and extract findings for one sub-question"""
        search_results = self.search_tool(step.sub_question)
        
        synthesis_prompt = f"""
Sub-question: {step.sub_question}

Search results:
{search_results}

Summarize the key findings relevant to this sub-question in 2-3 sentences.
If the search results don't answer it, say so explicitly.
"""
        step.findings = self.llm_call(synthesis_prompt)
        step.completed = True
        return step
    
    def synthesize_report(self, main_question: str, steps: list) -> str:
        """Final synthesis: combine all sub-question findings into a coherent report"""
        findings_summary = "\n\n".join(
            f"Sub-question: {s.sub_question}\nFindings: {s.findings}"
            for s in steps
        )
        
        report_prompt = f"""
Main research question: {main_question}

Findings from sub-questions:
{findings_summary}

Write a coherent, well-organized research summary (3-5 paragraphs) that
answers the main question, synthesizing across all sub-question findings.
Note any gaps or uncertainties in the available information.
"""
        return self.llm_call(report_prompt)
    
    def run(self, main_question: str, verbose=True) -> dict:
        if verbose:
            print(f"Researching: {main_question}\n")
            print("Step 1: Decomposing into sub-questions...")
        
        steps = self.decompose_question(main_question)
        
        if verbose:
            for i, step in enumerate(steps, 1):
                print(f"  {i}. {step.sub_question}")
        
        if verbose:
            print("\nStep 2: Researching each sub-question...")
        
        for i, step in enumerate(steps, 1):
            if verbose:
                print(f"  Researching sub-question {i}/{len(steps)}...")
            self.research_step(step)
        
        if verbose:
            print("\nStep 3: Synthesizing final report...")
        
        report = self.synthesize_report(main_question, steps)
        
        return {
            "main_question": main_question,
            "sub_questions": [s.sub_question for s in steps],
            "findings": [{"question": s.sub_question, "findings": s.findings} for s in steps],
            "report": report
        }


# --- Mock implementations for demonstration ---

def mock_llm_call(prompt):
    """Placeholder — replace with a real LLM API call in production"""
    if "Break down" in prompt:
        return '["What are the main approaches?", "What are the trade-offs?", "What do recent benchmarks show?"]'
    if "Summarize the key findings" in prompt:
        return "Mock finding based on search results for this sub-question."
    return "Mock synthesized research report combining all findings."

def mock_search_tool(query):
    return f"[Mock search result 1 for '{query}'] [Mock search result 2 for '{query}']"


if __name__ == "__main__":
    agent = ResearchAssistantAgent(
        llm_call=mock_llm_call,
        search_tool=mock_search_tool,
        max_sub_questions=3
    )
    
    result = agent.run("What are the current best practices for fine-tuning LLMs on domain-specific data?")
    
    print("\n" + "=" * 60)
    print("FINAL REPORT")
    print("=" * 60)
    print(result["report"])
```

What this project teaches:

- The hybrid planning + reactive execution pattern for complex, multi-part tasks

- Structured decomposition of an open-ended research question into searchable sub-questions

- Chaining search, synthesis, and final report generation into one coherent agent

- A realistic architecture for the "AI Research Assistant" project referenced in Chapter 84

### Chapter Summary

- An AI agent places an LLM in a loop where it decides actions, executes them via tools, observes results, and iterates — unlike a single static LLM call

- ReAct (Thought → Action → Observation) is the foundational agent pattern; the explicit reasoning step measurably reduces wrong tool selection

- Native function calling is more reliable than text-based tool-call parsing because it constrains generation to schema-valid calls at the API level

- Planning agents generate an explicit multi-step plan upfront, outperforming pure reactive agents on complex, multi-part tasks; many production systems use a plan + react hybrid

- Agents need three types of memory: short-term (current episode, in-context), long-term (cross-session, vector-retrieved), and episodic (structured past task outcomes for reflection)

- Well-designed tools have single responsibility, fail informatively, validate inputs, and follow least privilege

- Code execution and file system tools carry serious security risk and require sandboxing (isolated containers, path restriction, resource limits)

- Agent evaluation must go beyond final-answer correctness to include step efficiency, tool selection accuracy, error recovery, and groundedness

### Cheat Sheet

# ReAct loop structure
"""
Thought: <reasoning>
Action: <tool_name>
Action Input: <input>
Observation: <result>
... repeat ...
Thought: <final reasoning>
Final Answer: <answer>
"""

# Native function calling pattern (Anthropic-style)
response = client.messages.create(
    model="claude-sonnet-4-6",
    tools=tool_definitions,
    messages=messages
)
tool_use_blocks = [b for b in response.content if b.type == "tool_use"]

# Memory types
# Short-term  -> in-context transcript of current episode
# Long-term   -> vector DB, retrieved by similarity across sessions
# Episodic    -> structured past task records (task, actions, outcome, success)

# Tool design checklist
# - Single responsibility
# - Clear docstring (it's part of the prompt!)
# - Validate all inputs
# - Fail informatively (structured error, not silent None)
# - Least privilege (narrowest capability needed)

# Sandboxing for code execution
# - No network access
# - CPU/memory/time limits
# - Disposable, isolated filesystem

### Revision Notes

- Agent = LLM + decision loop + tools + iteration; simple LLM call has none of these

- ReAct: Thought/Action/Observation cycle; the Thought step is not optional

- Native function calling > text parsing for reliability (schema-constrained generation)

- Planning agents: better for complex multi-part goals; reactive: better for simple 1-3 step tasks

- Memory: short-term (in-context) / long-term (vector-retrieved) / episodic (past outcomes)

- Tool design: single responsibility, input validation, informative failure, least privilege

- Code execution tools MUST be sandboxed — never run LLM-generated code on the host directly

- Agent evaluation ≠ just final answer correctness — also efficiency, tool accuracy, recovery, groundedness

### Further Reading

- ReAct Paper (Yao et al., 2022): https://arxiv.org/abs/2210.03629

- Anthropic — Building Effective Agents: https://www.anthropic.com/research/building-effective-agents

- Anthropic Tool Use Documentation: https://docs.claude.com/en/docs/build-with-claude/tool-use

- ReAct-style Reflexion Paper (Shinn et al., 2023): https://arxiv.org/abs/2303.11366 (agent self-reflection on failures)

- OpenAI Function Calling Guide: https://platform.openai.com/docs/guides/function-calling

### Assignment

Build a Data Analysis Agent:

- Create a sandboxed code execution tool (as shown in this chapter) restricted to running pandas/matplotlib code only, with no file system or network access beyond a designated read-only data directory

- Implement a ReAct-style agent that accepts natural language questions about a CSV dataset of your choice (e.g., "What's the average value by category, and which category has the highest variance?")

- The agent should: write pandas code to answer the question, execute it via your sandboxed tool, observe the result, and self-correct if the code errors — following the "write, run, fix" loop from this chapter

- Add a hard limit of 4 attempts per question, with a clear failure message if exceeded

- Add short-term memory so that within one session, the agent can answer follow-up questions referencing earlier findings (e.g., "Now break that down by month") without re-explaining the full dataset schema each time

- Test it against at least 5 questions of increasing complexity and document the trajectory (steps taken) for each

CHECKPOINT: Current Position: Part 11 → Chapter 80 Complete Next: Part 11 → Chapter 81: Multi-Agent Systems

Type "Continue" to proceed to Chapter 81.

