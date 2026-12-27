---
lesson_id: AIML-ENGINEER-CH07-L04
title: "LangGraph for Agent Workflows"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 59
order: 4
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-76-langgraph-for-agent-workflows"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# LangGraph for Agent Workflows

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why LangGraph exists and what limitations of LangChain it solves

- Build stateful agent workflows using graphs, nodes, and edges

- Implement conditional routing based on agent decisions

- Add cycles and loops to create iterative agent behaviors

- Persist state across conversations using checkpointing

- Build human-in-the-loop workflows that pause for approval

- Design and implement multi-agent systems with LangGraph

- Use LangGraph Studio for visual debugging

- Deploy production-grade agentic applications

### Introduction

In 2023, LangChain gave developers the ability to chain LLM calls together. It was a breakthrough — suddenly you could build applications that used multiple model calls, retrieved documents, and produced structured output. But as engineers tried to build increasingly sophisticated agents, they hit a fundamental wall: LangChain's linear chains cannot express cycles.

Real-world agents do not work linearly. A research agent looks up a topic, reads the result, decides it needs more information, searches again, reads again, synthesizes, notices a gap, searches one more time, and finally produces an answer. A code debugging agent writes code, runs it, sees an error, fixes the error, runs again, sees another error, asks the user a clarifying question, gets an answer, and tries again. These workflows have loops, branches, and human intervention points. They are graphs, not chains.

LangGraph, released by the LangChain team in early 2024, models agent workflows as graphs — nodes are processing steps, edges are transitions, and the state is a typed dictionary that flows through the graph and gets updated at each node. This simple abstraction unlocks the full power of stateful, cyclical, multi-agent workflows.

By the end of this chapter you will be able to build the kind of agent architectures that power production AI systems at companies like LinkedIn, Uber, and Replit.

### 78.1 Why LangGraph? LangChain Limitations

### What LangChain Does Well

```py
"""
LangChain's core abstractions work well for:

LINEAR PIPELINES:
  Input → Retriever → Prompt → LLM → Output Parser → Response

These cover a large percentage of RAG applications:
  - Simple Q&A over documents
  - Single-turn summarization
  - Structured data extraction
  - One-shot code generation

LangChain Expression Language (LCEL) makes linear chains elegant:
"""

from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_openai import ChatOpenAI

# This works great — linear and clean
simple_chain = (
    ChatPromptTemplate.from_template("Answer: {question}")
    | ChatOpenAI(model="gpt-4o-mini", temperature=0)
    | StrOutputParser()
)

# result = simple_chain.invoke({"question": "What is RAG?"})
```

### Where LangChain Breaks Down

"""
LangChain FAILS for these patterns:

1. CYCLES — agent loops until task is complete
   
   Agent decides → takes action → observes result → decides again
   ↑_______________________________________________|
   
   Cannot express "keep trying until X is achieved"

2. CONDITIONAL BRANCHING based on intermediate results
   
   After calling a tool, route to:
   - Success handler (if tool succeeded)
   - Retry handler (if tool failed)
   - Error handler (if too many retries)
   
   LangChain chains are static — cannot branch based on runtime state

3. HUMAN-IN-THE-LOOP interruptions
   
   Agent runs → reaches decision point → PAUSES → waits for human
   approval → resumes
   
   LangChain has no native pause/resume mechanism

4. MULTI-AGENT coordination
   
   Orchestrator agent spawns specialized sub-agents,
   collects their outputs, synthesizes results.
   
   LangChain chains cannot coordinate multiple agents
   with shared state.

5. PERSISTENT MEMORY across sessions
   
   Agent remembers conversation history, previous decisions,
   and intermediate results across multiple API calls.
   
   LangChain memory is in-process only — lost when the process ends.

LangGraph solves ALL of these with one abstraction: the stateful graph.
"""

### The LangGraph Mental Model

"""
LangGraph models workflows as directed graphs:

NODES:  Python functions or LangChain runnables that:
        - Receive the current State
        - Perform computation (call LLM, execute tool, etc.)
        - Return updates to the State

EDGES:  Transitions between nodes:
        - Normal edges: always go from A to B
        - Conditional edges: routing function decides which node to go to

STATE:  A typed dictionary (TypedDict) that:
        - Is initialized at the start of the graph
        - Flows through every node
        - Each node receives and returns partial updates
        - Updates are merged using a reducer (default: overwrite)

SPECIAL NODES:
        - START: entry point (from langgraph.graph import START)
        - END:   exit point  (from langgraph.graph import END)

The graph runs by:
1. Starting at START
2. Passing State to the current node
3. Node returns updated State
4. Following the edge (or conditional edge) to the next node
5. Repeating until END is reached

The cycle capability comes from edges that point BACK to
earlier nodes — something chains cannot express.
"""

### 78.2 Graphs, Nodes, and Edges

### Installation and Setup

# pip install langgraph langchain-openai langchain-community
# pip install langgraph-checkpoint-sqlite   # for persistence

import os
# os.environ["OPENAI_API_KEY"] = "your-key"

### Your First LangGraph

```py
from typing import TypedDict, Annotated, Sequence
from langgraph.graph import StateGraph, START, END
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
import operator

# ── Step 1: Define State ─────────────────────────────────────────
# State is a TypedDict — every field must be typed.
# The reducer annotation controls how updates are merged.
# operator.add for lists = APPEND to existing list (not replace)

class BasicState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], operator.add]
    # ^ Each node can add messages — they accumulate in a list
    # Without the annotation, each update would REPLACE the list

class SimpleAgentState(TypedDict):
    messages:      Annotated[Sequence[BaseMessage], operator.add]
    current_step:  str
    iteration:     int
    final_answer:  str


# ── Step 2: Define Nodes ─────────────────────────────────────────
# Each node is a Python function:
#   - Takes current State as input
#   - Returns a dict of State updates
#   - Only returned fields are updated (others unchanged)

def preprocess_node(state: SimpleAgentState) -> dict:
    """
    First node: preprocess the input.
    Returns only the fields that change.
    """
    print(f"[preprocess] Received {len(state['messages'])} messages")

    return {
        "current_step": "preprocessing",
        "iteration":    0
    }


def llm_node(state: SimpleAgentState) -> dict:
    """
    LLM node: call the language model.
    """
    from langchain_openai import ChatOpenAI

    print(f"[llm] Calling LLM (iteration {state['iteration']})")

    # In real code: uncomment and use actual LLM
    # llm      = ChatOpenAI(model="gpt-4o-mini")
    # response = llm.invoke(state["messages"])
    # Simulated response for demonstration:
    response = AIMessage(content="This is a simulated LLM response.")

    return {
        "messages":     [response],      # Appended to existing messages
        "current_step": "llm_complete",
        "iteration":    state["iteration"] + 1
    }


def postprocess_node(state: SimpleAgentState) -> dict:
    """
    Final node: extract and format the answer.
    """
    last_message = state["messages"][-1]
    print(f"[postprocess] Finalizing answer")

    return {
        "final_answer": last_message.content,
        "current_step": "complete"
    }


# ── Step 3: Build the Graph ──────────────────────────────────────
def build_simple_graph():
    # Create the graph, specifying the State type
    graph = StateGraph(SimpleAgentState)

    # Add nodes: (name, function)
    graph.add_node("preprocess",   preprocess_node)
    graph.add_node("llm",          llm_node)
    graph.add_node("postprocess",  postprocess_node)

    # Add edges: defines the flow
    graph.add_edge(START,          "preprocess")   # Entry point
    graph.add_edge("preprocess",   "llm")
    graph.add_edge("llm",          "postprocess")
    graph.add_edge("postprocess",  END)            # Exit point

    # Compile the graph (validates structure and prepares for execution)
    compiled = graph.compile()
    return compiled


# ── Step 4: Run the Graph ────────────────────────────────────────
app = build_simple_graph()

# Initial state — must provide all required fields
initial_state = {
    "messages":     [HumanMessage(content="What is LangGraph?")],
    "current_step": "start",
    "iteration":    0,
    "final_answer": ""
}

# Invoke: runs the graph to completion
result = app.invoke(initial_state)

print(f"\nFinal State:")
print(f"  current_step: {result['current_step']}")
print(f"  iteration:    {result['iteration']}")
print(f"  final_answer: {result['final_answer']}")
print(f"  messages:     {len(result['messages'])} total")


# ── Visualize the graph structure ────────────────────────────────
# Requires: pip install pygraphviz or pip install mermaid-py

try:
    png_data = app.get_graph().draw_mermaid_png()
    with open("simple_graph.png", "wb") as f:
        f.write(png_data)
    print("\nGraph visualization saved to simple_graph.png")
except Exception:
    # Print mermaid diagram text instead
    print("\nGraph structure (Mermaid):")
    print(app.get_graph().draw_mermaid())
```

### State Reducers — Controlling How Updates Merge

```py
from typing import TypedDict, Annotated, List, Optional
import operator

# ── Reducer patterns ─────────────────────────────────────────────

def keep_last(existing, new):
    """Custom reducer: always keep only the last value"""
    return new


def append_unique(existing: list, new: list) -> list:
    """Custom reducer: append only values not already in list"""
    result = list(existing)
    for item in new:
        if item not in result:
            result.append(item)
    return result


def merge_dicts(existing: dict, new: dict) -> dict:
    """Custom reducer: deep merge two dicts"""
    result = dict(existing)
    result.update(new)
    return result


class RichState(TypedDict):
    # List fields with operator.add as reducer → APPEND new items
    messages:       Annotated[List[BaseMessage], operator.add]
    tool_calls:     Annotated[List[str], operator.add]
    errors:         Annotated[List[str], operator.add]

    # Scalar fields (no reducer) → REPLACE with new value
    current_node:   str
    iteration_count: int
    is_complete:    bool

    # Custom reducer: append only unique items
    visited_urls:   Annotated[List[str], append_unique]

    # Custom reducer: merge tool results dict
    tool_results:   Annotated[dict, merge_dicts]


def demonstrate_reducers():
    """Show how reducers control state updates"""

    # Simulate two nodes updating the same state
    state = {
        "messages":      [HumanMessage(content="Hello")],
        "tool_calls":    [],
        "errors":        [],
        "current_node":  "start",
        "iteration_count": 0,
        "is_complete":   False,
        "visited_urls":  [],
        "tool_results":  {}
    }

    # Node 1 update:
    update_1 = {
        "messages":      [AIMessage(content="Response 1")],
        "tool_calls":    ["search('python')"],
        "current_node":  "search_node",
        "visited_urls":  ["https://python.org"],
        "tool_results":  {"search_1": "Python is great"}
    }

    # Node 2 update:
    update_2 = {
        "messages":      [AIMessage(content="Response 2")],
        "tool_calls":    ["search('langraph')"],
        "current_node":  "analysis_node",
        "visited_urls":  ["https://python.org",    # duplicate
                          "https://langchain.com"],  # new
        "tool_results":  {"search_2": "LangGraph enables agents"}
    }

    # With operator.add reducer for lists: values APPEND
    # With no reducer for scalars: values REPLACE
    # With append_unique: duplicates removed
    # With merge_dicts: dicts merged

    print("Reducer behavior:")
    print("messages:      APPEND (keeps all messages in order)")
    print("tool_calls:    APPEND (log of all calls made)")
    print("current_node:  REPLACE (only latest node name)")
    print("visited_urls:  APPEND_UNIQUE (no duplicate URLs)")
    print("tool_results:  MERGE_DICTS (all results preserved)")

demonstrate_reducers()
```

### 78.3 State Management

### Designing State for Production Agents

```py
from typing import TypedDict, Annotated, List, Dict, Optional, Any
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
from langchain_core.messages import ToolMessage, SystemMessage
import operator
from datetime import datetime
from enum import Enum

class AgentStatus(str, Enum):
    IDLE        = "idle"
    THINKING    = "thinking"
    TOOL_CALL   = "tool_call"
    WAITING     = "waiting_for_human"
    COMPLETE    = "complete"
    ERROR       = "error"


class ProductionAgentState(TypedDict):
    """
    Production-grade agent state.
    
    Design principles:
    1. All conversation history in messages (with operator.add)
    2. Scalar fields for current status (replaced each update)
    3. List fields for accumulated results (appended)
    4. Optional fields for conditional data
    5. Metadata for observability and debugging
    """

    # ── Conversation history ─────────────────────────────────────
    # All messages (human, AI, tool results) in chronological order
    messages: Annotated[List[BaseMessage], operator.add]

    # ── Agent control ────────────────────────────────────────────
    status:           AgentStatus
    current_node:     str
    iteration:        int
    max_iterations:   int
    error_count:      int
    max_errors:       int

    # ── Task tracking ────────────────────────────────────────────
    original_query:   str
    task_complete:    bool
    final_answer:     Optional[str]

    # ── Tool use ─────────────────────────────────────────────────
    # Accumulated list of tool calls made
    tool_calls_made:  Annotated[List[Dict], operator.add]
    # Current tool results (replaced each time)
    last_tool_result: Optional[str]
    # All tool results accumulated
    all_tool_results: Annotated[List[Dict], operator.add]

    # ── Planning and reasoning ───────────────────────────────────
    plan:             Optional[List[str]]    # Steps the agent plans to take
    completed_steps:  Annotated[List[str], operator.add]
    reasoning:        Optional[str]          # Agent's reasoning trace

    # ── Observability ────────────────────────────────────────────
    start_time:       str
    node_visit_log:   Annotated[List[Dict], operator.add]


def create_initial_state(query: str,
                           max_iterations: int = 10,
                           max_errors: int = 3) -> ProductionAgentState:
    """Factory function for consistent state initialization"""
    return {
        "messages":         [HumanMessage(content=query)],
        "status":           AgentStatus.IDLE,
        "current_node":     "start",
        "iteration":        0,
        "max_iterations":   max_iterations,
        "error_count":      0,
        "max_errors":       max_errors,
        "original_query":   query,
        "task_complete":    False,
        "final_answer":     None,
        "tool_calls_made":  [],
        "last_tool_result": None,
        "all_tool_results": [],
        "plan":             None,
        "completed_steps":  [],
        "reasoning":        None,
        "start_time":       datetime.now().isoformat(),
        "node_visit_log":   []
    }


# ── Node decorator for automatic logging ─────────────────────────
from functools import wraps

def tracked_node(node_name: str):
    """
    Decorator that automatically logs node visits to state.
    Wraps any node function to add observability without
    cluttering the node's business logic.
    """
    def decorator(func):
        @wraps(func)
        def wrapper(state: dict) -> dict:
            start     = datetime.now()
            result    = func(state)
            elapsed   = (datetime.now() - start).total_seconds()

            # Add log entry to state
            log_entry = {
                "node":      node_name,
                "timestamp": start.isoformat(),
                "elapsed_s": elapsed,
                "iteration": state.get("iteration", 0)
            }

            # Merge log into result
            if "node_visit_log" not in result:
                result["node_visit_log"] = []
            result["node_visit_log"] = [log_entry]
            result["current_node"]   = node_name

            return result
        return wrapper
    return decorator


# Example tracked node
@tracked_node("planning")
def planning_node(state: ProductionAgentState) -> dict:
    """Plan the steps needed to answer the query"""
    query = state["original_query"]
    print(f"[planning] Creating plan for: '{query[:50]}...'")

    # In production: LLM generates the plan
    plan = [
        f"Step 1: Search for information about '{query[:30]}'",
        "Step 2: Analyze search results",
        "Step 3: Synthesize findings into answer"
    ]

    return {
        "plan":   plan,
        "status": AgentStatus.THINKING,
        "messages": [AIMessage(
            content=f"I'll help with that. My plan:\n" +
                    "\n".join(f"  {i+1}. {s}"
                              for i, s in enumerate(plan))
        )]
    }
```

### 78.4 Conditional Edges and Routing

Conditional edges are what make LangGraph powerful. They evaluate the current state and decide which node to visit next at runtime.

```py
from langgraph.graph import StateGraph, START, END
from typing import TypedDict, Annotated, List, Literal
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
from langchain_openai import ChatOpenAI
from langchain_core.tools import tool
from langchain_core.messages import ToolMessage
import operator
import json
import re

# ── Define tools ─────────────────────────────────────────────────
@tool
def search_web(query: str) -> str:
    """Search the web for information about a query."""
    # In production: call actual search API
    return f"Search results for '{query}': Found relevant information about {query}."

@tool
def calculate(expression: str) -> str:
    """Evaluate a mathematical expression safely."""
    try:
        # Simple safe eval for demo
        allowed = set('0123456789+-*/()., ')
        if all(c in allowed for c in expression):
            result = eval(expression)
            return f"Result: {result}"
        return "Error: Invalid expression"
    except Exception as e:
        return f"Error: {str(e)}"

@tool
def get_current_date() -> str:
    """Get the current date and time."""
    from datetime import datetime
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")

TOOLS = [search_web, calculate, get_current_date]
TOOL_MAP = {t.name: t for t in TOOLS}


# ── Agent state ───────────────────────────────────────────────────
class ReActState(TypedDict):
    """
    State for a ReAct (Reasoning + Acting) agent.
    ReAct alternates between reasoning (LLM calls) and
    acting (tool calls) until the task is complete.
    """
    messages:     Annotated[List[BaseMessage], operator.add]
    iteration:    int
    max_iter:     int
    tool_results: Annotated[List[str], operator.add]


# ── Agent nodes ───────────────────────────────────────────────────
def agent_node(state: ReActState) -> dict:
    """
    The LLM decides what to do next.
    Returns either a tool call or a final answer.
    """
    from langchain_openai import ChatOpenAI

    print(f"\n[agent] Thinking... (iteration {state['iteration']+1})")

    # Bind tools to the LLM — it can choose to call any tool
    # or respond directly with a final answer
    # llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
    # llm_with_tools = llm.bind_tools(TOOLS)
    # response = llm_with_tools.invoke(state["messages"])

    # ── Simulated response for demonstration ──────────────────
    # Simulate: first iteration = tool call, second = final answer
    if state["iteration"] == 0:
        # Simulate tool call response
        response = AIMessage(
            content="",
            additional_kwargs={
                "tool_calls": [{
                    "id":       "call_123",
                    "type":     "function",
                    "function": {
                        "name":      "search_web",
                        "arguments": json.dumps({
                            "query": state["messages"][0].content
                        })
                    }
                }]
            }
        )
    else:
        # Simulate final answer
        response = AIMessage(
            content=f"Based on my research: {state['tool_results'][-1]}"
                    f"\n\nThis is my final answer."
        )

    return {
        "messages":  [response],
        "iteration": state["iteration"] + 1
    }


def tool_executor_node(state: ReActState) -> dict:
    """
    Execute the tool call requested by the agent.
    Handles errors gracefully and returns results to state.
    """
    last_message = state["messages"][-1]
    tool_calls   = getattr(last_message, 'additional_kwargs', {}) \
                   .get('tool_calls', [])

    if not tool_calls:
        return {"tool_results": ["No tool call found"]}

    tool_messages = []
    results       = []

    for tool_call in tool_calls:
        tool_name = tool_call["function"]["name"]
        tool_args = json.loads(tool_call["function"]["arguments"])
        tool_id   = tool_call["id"]

        print(f"[tool_executor] Calling {tool_name}({tool_args})")

        try:
            if tool_name in TOOL_MAP:
                result = TOOL_MAP[tool_name].invoke(tool_args)
            else:
                result = f"Error: Unknown tool '{tool_name}'"
        except Exception as e:
            result = f"Error executing {tool_name}: {str(e)}"

        print(f"[tool_executor] Result: {result[:100]}...")
        results.append(result)

        # ToolMessage links result back to the tool call ID
        tool_messages.append(
            ToolMessage(content=result, tool_call_id=tool_id)
        )

    return {
        "messages":     tool_messages,
        "tool_results": results
    }


# ── Conditional routing functions ─────────────────────────────────
def should_continue(state: ReActState) -> Literal["tool_executor",
                                                    "end",
                                                    "max_iter_end"]:
    """
    The routing function — decides which node to visit next.
    This is the heart of the agent's control flow.
    
    Returns a string that LangGraph uses to look up
    the edge mapping defined in add_conditional_edges().
    
    Three possible routes:
    1. "tool_executor" — agent called a tool, execute it
    2. "end"           — agent produced a final answer
    3. "max_iter_end"  — too many iterations, force stop
    """
    # Check iteration limit
    if state["iteration"] >= state["max_iter"]:
        print(f"[router] Max iterations reached ({state['max_iter']})")
        return "max_iter_end"

    # Check if agent made a tool call
    last_message = state["messages"][-1]
    tool_calls   = getattr(last_message, 'additional_kwargs', {}) \
                   .get('tool_calls', [])

    if tool_calls:
        print(f"[router] Agent called tool → route to tool_executor")
        return "tool_executor"

    # Agent produced a final answer
    print(f"[router] Agent produced final answer → route to end")
    return "end"


# ── Build the ReAct graph ─────────────────────────────────────────
def build_react_graph() -> StateGraph:
    """
    Build a ReAct agent graph.
    
    Structure:
    START → agent → [conditional] → tool_executor → agent → ...
                                 ↘ end
                                 ↘ max_iter_end
    
    The cycle: agent → tool_executor → agent creates the
    iterative reasoning-acting loop that characterizes ReAct.
    """
    graph = StateGraph(ReActState)

    # Add nodes
    graph.add_node("agent",         agent_node)
    graph.add_node("tool_executor", tool_executor_node)

    # Fixed edges
    graph.add_edge(START, "agent")
    # After tool execution, ALWAYS go back to agent
    graph.add_edge("tool_executor", "agent")

    # Conditional edge from agent:
    # The routing function decides which branch to take
    graph.add_conditional_edges(
        "agent",               # Source node
        should_continue,       # Routing function (reads state → str)
        {                      # Mapping: routing return value → node
            "tool_executor": "tool_executor",
            "end":           END,
            "max_iter_end":  END
        }
    )

    return graph.compile()


# ── Run the ReAct agent ───────────────────────────────────────────
react_agent = build_react_graph()

print("ReAct Agent Graph:")
print(react_agent.get_graph().draw_mermaid())

# Run with a query
result = react_agent.invoke({
    "messages":     [HumanMessage(
        content="What is the capital of France and what is 15 * 23?"
    )],
    "iteration":    0,
    "max_iter":     5,
    "tool_results": []
})

print(f"\nFinal answer:")
print(result["messages"][-1].content)
print(f"Iterations used: {result['iteration']}")
print(f"Tool results: {result['tool_results']}")
```

### Complex Multi-Path Routing

```py
from typing import Literal

class RouterState(TypedDict):
    messages:     Annotated[List[BaseMessage], operator.add]
    query_type:   str
    confidence:   float
    route_taken:  Annotated[List[str], operator.add]
    final_answer: str


def classifier_node(state: RouterState) -> dict:
    """Classify the incoming query to determine routing"""
    query = state["messages"][0].content.lower()
    print(f"[classifier] Classifying: '{query[:50]}'")

    # Simple rule-based classification for demonstration
    # In production: LLM-based classifier or embedding similarity
    if any(w in query for w in ["calculate", "math", "compute",
                                  "how much", "what is", "+", "-",
                                  "*", "/"]):
        query_type = "mathematical"
        confidence = 0.95
    elif any(w in query for w in ["search", "find", "look up",
                                   "what happened", "news", "latest"]):
        query_type = "research"
        confidence = 0.88
    elif any(w in query for w in ["write", "generate", "create",
                                   "draft", "compose"]):
        query_type = "creative"
        confidence = 0.82
    elif any(w in query for w in ["code", "program", "function",
                                   "debug", "python", "implement"]):
        query_type = "coding"
        confidence = 0.91
    else:
        query_type = "general"
        confidence = 0.70

    print(f"[classifier] Type: {query_type} "
          f"(confidence: {confidence:.0%})")

    return {
        "query_type": query_type,
        "confidence": confidence,
        "route_taken": [f"classified_as_{query_type}"]
    }


def route_by_query_type(
    state: RouterState
) -> Literal["math_handler", "research_handler",
              "creative_handler", "coding_handler",
              "general_handler", "low_confidence_handler"]:
    """Route to specialized handler based on classification"""

    # If confidence too low, send to clarification
    if state["confidence"] < 0.75:
        return "low_confidence_handler"

    routes = {
        "mathematical": "math_handler",
        "research":     "research_handler",
        "creative":     "creative_handler",
        "coding":       "coding_handler",
        "general":      "general_handler"
    }

    return routes.get(state["query_type"], "general_handler")


def math_handler(state: RouterState) -> dict:
    print("[math_handler] Processing mathematical query")
    return {
        "final_answer": f"Mathematical answer to: "
                        f"{state['messages'][0].content}",
        "route_taken":  ["math_handler"],
        "messages":     [AIMessage(content="Computing the answer...")]
    }


def research_handler(state: RouterState) -> dict:
    print("[research_handler] Processing research query")
    return {
        "final_answer": f"Research findings for: "
                        f"{state['messages'][0].content}",
        "route_taken":  ["research_handler"],
        "messages":     [AIMessage(content="Searching for information...")]
    }


def creative_handler(state: RouterState) -> dict:
    print("[creative_handler] Processing creative query")
    return {
        "final_answer": f"Creative output for: "
                        f"{state['messages'][0].content}",
        "route_taken":  ["creative_handler"],
        "messages":     [AIMessage(content="Creating content...")]
    }


def coding_handler(state: RouterState) -> dict:
    print("[coding_handler] Processing coding query")
    return {
        "final_answer": f"Code solution for: "
                        f"{state['messages'][0].content}",
        "route_taken":  ["coding_handler"],
        "messages":     [AIMessage(content="Writing code...")]
    }


def general_handler(state: RouterState) -> dict:
    print("[general_handler] Processing general query")
    return {
        "final_answer": f"General answer to: "
                        f"{state['messages'][0].content}",
        "route_taken":  ["general_handler"],
        "messages":     [AIMessage(content="Answering...")]
    }


def low_confidence_handler(state: RouterState) -> dict:
    print("[low_confidence_handler] Requesting clarification")
    return {
        "final_answer": "I need clarification. Could you rephrase?",
        "route_taken":  ["low_confidence_handler"],
        "messages":     [AIMessage(
            content="I'm not sure what type of question this is. "
                    "Could you provide more context?"
        )]
    }


def build_routing_graph():
    """Build a query routing graph with 5 specialized handlers"""
    graph = StateGraph(RouterState)

    # Add all nodes
    for name, func in [
        ("classifier",           classifier_node),
        ("math_handler",         math_handler),
        ("research_handler",     research_handler),
        ("creative_handler",     creative_handler),
        ("coding_handler",       coding_handler),
        ("general_handler",      general_handler),
        ("low_confidence_handler", low_confidence_handler),
    ]:
        graph.add_node(name, func)

    # Entry point
    graph.add_edge(START, "classifier")

    # Conditional routing based on classification
    graph.add_conditional_edges(
        "classifier",
        route_by_query_type,
        {
            "math_handler":            "math_handler",
            "research_handler":        "research_handler",
            "creative_handler":        "creative_handler",
            "coding_handler":          "coding_handler",
            "general_handler":         "general_handler",
            "low_confidence_handler":  "low_confidence_handler"
        }
    )

    # All handlers lead to END
    for handler in ["math_handler", "research_handler",
                    "creative_handler", "coding_handler",
                    "general_handler", "low_confidence_handler"]:
        graph.add_edge(handler, END)

    return graph.compile()


# Test the routing graph
routing_graph = build_routing_graph()

test_queries = [
    "Calculate the area of a circle with radius 5",
    "Search for the latest news about AI",
    "Write a poem about autumn leaves",
    "Implement a binary search in Python",
    "Tell me something interesting",
]

print("\n" + "="*60)
print("QUERY ROUTING DEMO")
print("="*60)

for query in test_queries:
    print(f"\nQuery: '{query}'")
    result = routing_graph.invoke({
        "messages":     [HumanMessage(content=query)],
        "query_type":   "",
        "confidence":   0.0,
        "route_taken":  [],
        "final_answer": ""
    })
    print(f"Route: {' → '.join(result['route_taken'])}")
    print(f"Answer: {result['final_answer'][:60]}...")
```

### 78.5 Cycles and Loops

Cycles are what fundamentally distinguish LangGraph from linear chains. They enable iterative refinement, retry logic, and convergence-based termination.

```py
from typing import TypedDict, Annotated, List, Optional, Literal
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
import operator
import random

# ── Iterative Refinement Agent ────────────────────────────────────
class RefinementState(TypedDict):
    """
    State for an iterative refinement agent.
    The agent generates a draft, evaluates it, and refines
    until quality meets the threshold or max iterations reached.
    """
    messages:        Annotated[List[BaseMessage], operator.add]
    original_task:   str
    current_draft:   str
    quality_score:   float
    quality_history: Annotated[List[float], operator.add]
    feedback:        str
    iteration:       int
    max_iterations:  int
    quality_threshold: float
    is_done:         bool


def draft_generator(state: RefinementState) -> dict:
    """Generate or improve a draft based on feedback"""
    task     = state["original_task"]
    feedback = state["feedback"]
    draft    = state["current_draft"]
    iter_n   = state["iteration"]

    print(f"\n[draft_generator] Iteration {iter_n + 1}")

    if iter_n == 0:
        # First draft
        new_draft = f"Initial draft for: {task}\n" \
                    f"This is a basic response that covers the key points."
        print(f"  Creating initial draft...")
    else:
        # Improve based on feedback
        new_draft = f"Improved draft (v{iter_n + 1}) for: {task}\n" \
                    f"Addressing feedback: {feedback}\n" \
                    f"Enhanced with more detail and clarity."
        print(f"  Refining based on feedback: '{feedback[:50]}'")

    response = AIMessage(content=new_draft)

    return {
        "messages":      [response],
        "current_draft": new_draft,
        "iteration":     iter_n + 1
    }


def quality_evaluator(state: RefinementState) -> dict:
    """Evaluate the quality of the current draft"""
    draft  = state["current_draft"]
    iter_n = state["iteration"]

    # Simulate quality improvement over iterations
    # In production: LLM evaluates against rubric
    base_score    = 0.40
    iter_bonus    = iter_n * 0.15
    random_noise  = random.uniform(-0.05, 0.10)
    quality_score = min(1.0, base_score + iter_bonus + random_noise)

    # Generate feedback
    if quality_score < 0.60:
        feedback = "Too brief. Add more specific examples and details."
    elif quality_score < 0.75:
        feedback = "Good start but needs stronger conclusion and transitions."
    elif quality_score < 0.90:
        feedback = "Almost there. Polish the introduction and add citations."
    else:
        feedback = "Excellent quality. Ready for submission."

    print(f"[evaluator] Quality score: {quality_score:.3f}")
    print(f"[evaluator] Feedback: {feedback[:60]}")

    is_done = (quality_score >= state["quality_threshold"]
               or iter_n >= state["max_iterations"])

    return {
        "quality_score":   quality_score,
        "quality_history": [quality_score],
        "feedback":        feedback,
        "is_done":         is_done,
        "messages": [AIMessage(
            content=f"Quality evaluation: {quality_score:.1%}\n{feedback}"
        )]
    }


def should_refine_or_finish(
    state: RefinementState
) -> Literal["draft_generator", "finalize"]:
    """Route: continue refining or declare done?"""
    if state["is_done"]:
        if state["quality_score"] >= state["quality_threshold"]:
            print(f"[router] Quality threshold met "
                  f"({state['quality_score']:.1%}). Finalizing.")
        else:
            print(f"[router] Max iterations reached. Finalizing.")
        return "finalize"
    else:
        print(f"[router] Below threshold "
              f"({state['quality_score']:.1%} < "
              f"{state['quality_threshold']:.1%}). Refining.")
        return "draft_generator"


def finalize_node(state: RefinementState) -> dict:
    """Package the final result"""
    print(f"\n[finalize] Done after {state['iteration']} iterations")
    print(f"[finalize] Quality history: "
          f"{[f'{s:.2f}' for s in state['quality_history']]}")

    summary = AIMessage(
        content=f"FINAL ANSWER (quality: {state['quality_score']:.1%}):\n\n"
                + state["current_draft"]
    )
    return {"messages": [summary]}


def build_refinement_graph():
    """
    Build an iterative refinement graph.
    
    The key cycle: draft_generator → evaluator → [conditional]
                   ↑___________________________|
    
    This loop continues until quality threshold or max iterations.
    """
    graph = StateGraph(RefinementState)

    graph.add_node("draft_generator", draft_generator)
    graph.add_node("evaluator",       quality_evaluator)
    graph.add_node("finalize",        finalize_node)

    # Linear edges
    graph.add_edge(START,            "draft_generator")
    graph.add_edge("draft_generator", "evaluator")

    # THE CYCLE: evaluator conditionally routes back to draft_generator
    graph.add_conditional_edges(
        "evaluator",
        should_refine_or_finish,
        {
            "draft_generator": "draft_generator",  # ← CYCLE
            "finalize":        "finalize"
        }
    )

    graph.add_edge("finalize", END)

    return graph.compile()


# Run the refinement loop
refinement_graph = build_refinement_graph()

print("="*60)
print("ITERATIVE REFINEMENT AGENT")
print("="*60)

result = refinement_graph.invoke({
    "messages":          [HumanMessage(
        content="Write a summary of how LangGraph enables agent workflows"
    )],
    "original_task":     "Write a summary of LangGraph agent workflows",
    "current_draft":     "",
    "quality_score":     0.0,
    "quality_history":   [],
    "feedback":          "",
    "iteration":         0,
    "max_iterations":    5,
    "quality_threshold": 0.85,
    "is_done":           False
})

print(f"\n{'='*60}")
print(f"Final quality:    {result['quality_score']:.1%}")
print(f"Iterations used:  {result['iteration']}")
print(f"Quality history:  {[f'{s:.2f}' for s in result['quality_history']]}")
print(f"\nFinal draft preview:")
print(result["current_draft"][:200] + "...")
```

### 78.6 Persistence and Checkpointing

Persistence is what transforms a stateless API call into a stateful conversational agent. LangGraph's checkpointing system saves the complete graph state after every node execution.

```py
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver
from typing import TypedDict, Annotated, List
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
import operator

# ── In-memory checkpointer (dev/testing) ─────────────────────────
# For production use SQLite or PostgreSQL checkpointers:
# from langgraph.checkpoint.sqlite import SqliteSaver
# from langgraph.checkpoint.postgres import PostgresSaver

class ConversationState(TypedDict):
    messages:        Annotated[List[BaseMessage], operator.add]
    turn_count:      int
    user_name:       str
    topics_covered:  Annotated[List[str], operator.add]
    total_tokens:    int


def chat_node(state: ConversationState) -> dict:
    """Process one turn of conversation"""
    last_message   = state["messages"][-1]
    user_content   = last_message.content
    turn           = state["turn_count"]
    user_name      = state["user_name"] or "User"

    print(f"[chat] Turn {turn + 1} — "
          f"{user_name}: '{user_content[:40]}'")

    # Extract topic from message (simplified)
    topics = []
    for keyword in ["python", "langgraph", "agents",
                    "ml", "ai", "rag"]:
        if keyword in user_content.lower():
            topics.append(keyword)

    # Generate response
    response_text = (
        f"Turn {turn + 1}: You asked about '{user_content[:30]}...'. "
        f"This is a contextual response that remembers we've had "
        f"{turn} previous turns together."
    )
    response = AIMessage(content=response_text)

    # Simulate token count
    tokens = len(user_content.split()) + len(response_text.split())

    return {
        "messages":       [response],
        "turn_count":     turn + 1,
        "topics_covered": topics,
        "total_tokens":   state["total_tokens"] + tokens
    }


def build_persistent_graph():
    """
    Build a graph with checkpointing enabled.
    
    The checkpointer saves state after EVERY node execution.
    This enables:
    1. Multi-turn conversations (resume from last state)
    2. Fault tolerance (restart from last checkpoint on failure)
    3. State inspection and debugging
    4. Time travel (replay from any checkpoint)
    """
    graph    = StateGraph(ConversationState)
    graph.add_node("chat", chat_node)
    graph.add_edge(START, "chat")
    graph.add_edge("chat", END)

    # Attach checkpointer to the compiled graph
    checkpointer = MemorySaver()
    compiled     = graph.compile(checkpointer=checkpointer)

    return compiled, checkpointer


# ── Multi-turn conversation with persistence ──────────────────────
persistent_graph, memory = build_persistent_graph()

# Every conversation needs a unique thread_id
# Same thread_id = same conversation history
config_alice = {"configurable": {"thread_id": "alice_session_001"}}
config_bob   = {"configurable": {"thread_id": "bob_session_001"}}

print("="*60)
print("PERSISTENT MULTI-TURN CONVERSATION")
print("="*60)

# Alice's conversation — Turn 1
print("\n--- Alice, Turn 1 ---")
result = persistent_graph.invoke(
    {
        "messages":       [HumanMessage(content="Hello! What is LangGraph?")],
        "turn_count":     0,
        "user_name":      "Alice",
        "topics_covered": [],
        "total_tokens":   0
    },
    config=config_alice
)
print(f"Response: {result['messages'][-1].content[:80]}...")
print(f"Turn count: {result['turn_count']}")

# Bob's conversation — Turn 1 (separate thread, separate state)
print("\n--- Bob, Turn 1 ---")
result_bob = persistent_graph.invoke(
    {
        "messages":       [HumanMessage(content="Hi, tell me about agents")],
        "turn_count":     0,
        "user_name":      "Bob",
        "topics_covered": [],
        "total_tokens":   0
    },
    config=config_bob
)
print(f"Response: {result_bob['messages'][-1].content[:80]}...")

# Alice's Turn 2 — graph AUTOMATICALLY loads her previous state
print("\n--- Alice, Turn 2 (auto-loads previous context) ---")
result = persistent_graph.invoke(
    # Only provide the NEW message — previous state is restored
    {"messages": [HumanMessage(content="Can you tell me more about cycles?")]},
    config=config_alice
)
print(f"Response: {result['messages'][-1].content[:80]}...")
print(f"Turn count: {result['turn_count']}")  # Should be 2
print(f"Total turns so far: {result['turn_count']}")
print(f"Topics covered: {result['topics_covered']}")
print(f"Total tokens: {result['total_tokens']}")

# Alice's Turn 3
print("\n--- Alice, Turn 3 ---")
result = persistent_graph.invoke(
    {"messages": [HumanMessage(content="How does checkpointing work?")]},
    config=config_alice
)
print(f"Response: {result['messages'][-1].content[:80]}...")
print(f"Turn count: {result['turn_count']}")  # Should be 3

# ── Inspect checkpoints ───────────────────────────────────────────
print("\n--- Checkpoint History (Alice) ---")
for checkpoint in persistent_graph.get_state_history(config_alice):
    metadata  = checkpoint.metadata
    state_val = checkpoint.values
    print(f"  checkpoint_id: {checkpoint.config['configurable'].get('checkpoint_id', 'N/A')[:20]}...")
    print(f"  turn_count: {state_val.get('turn_count', 'N/A')}")
    print(f"  messages: {len(state_val.get('messages', []))}")
    print()

# ── Get current state without running ────────────────────────────
current_state = persistent_graph.get_state(config_alice)
print("Current state (Alice):")
print(f"  turn_count:      {current_state.values['turn_count']}")
print(f"  topics_covered:  {current_state.values['topics_covered']}")
print(f"  total_tokens:    {current_state.values['total_tokens']}")
print(f"  message_count:   {len(current_state.values['messages'])}")


# ── SQLite persistence for production ─────────────────────────────
"""
For production deployments, use SQLite or PostgreSQL:

from langgraph.checkpoint.sqlite import SqliteSaver
import sqlite3

conn         = sqlite3.connect("agent_state.db", check_same_thread=False)
checkpointer = SqliteSaver(conn)
app          = graph.compile(checkpointer=checkpointer)

# State survives process restarts!
# All conversations and history persisted to disk.

For PostgreSQL (multi-instance deployments):
from langgraph.checkpoint.postgres import PostgresSaver

with PostgresSaver.from_conn_string(
    "postgresql://user:pass@host/db"
) as checkpointer:
    app = graph.compile(checkpointer=checkpointer)
"""
```

### 78.7 Human-in-the-Loop Patterns

Human-in-the-loop (HITL) workflows pause agent execution at critical points to request human approval, provide clarification, or correct the agent's course.

```py
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver
from typing import TypedDict, Annotated, List, Optional, Literal
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
import operator

class ApprovalState(TypedDict):
    """State for a human-approval workflow"""
    messages:         Annotated[List[BaseMessage], operator.add]
    proposed_action:  str
    action_rationale: str
    human_approved:   Optional[bool]
    human_feedback:   Optional[str]
    action_taken:     bool
    final_result:     str
    risk_level:       str     # "low", "medium", "high"


def analyze_task_node(state: ApprovalState) -> dict:
    """Analyze the task and propose an action"""
    task = state["messages"][0].content
    print(f"[analyzer] Analyzing task: '{task[:50]}'")

    # Determine risk level and propose action
    # In production: LLM analyzes and classifies
    if any(w in task.lower() for w in ["delete", "remove", "drop"]):
        risk_level        = "high"
        proposed_action   = f"DELETE operation: {task}"
        action_rationale  = "This action will permanently remove data."
    elif any(w in task.lower() for w in ["update", "modify", "change"]):
        risk_level        = "medium"
        proposed_action   = f"UPDATE operation: {task}"
        action_rationale  = "This will modify existing records."
    else:
        risk_level        = "low"
        proposed_action   = f"READ operation: {task}"
        action_rationale  = "This is a read-only operation, no risk."

    print(f"[analyzer] Risk level: {risk_level}")
    print(f"[analyzer] Proposed: {proposed_action[:60]}")

    return {
        "proposed_action":  proposed_action,
        "action_rationale": action_rationale,
        "risk_level":       risk_level,
        "messages": [AIMessage(
            content=f"I propose to: {proposed_action}\n"
                    f"Rationale: {action_rationale}\n"
                    f"Risk level: {risk_level.upper()}"
        )]
    }


def request_approval_node(state: ApprovalState) -> dict:
    """
    This node runs BEFORE the interrupt point.
    It prepares the approval request.
    After this node, graph execution PAUSES at the interrupt.
    """
    print(f"\n[approval_request] Preparing for human review...")
    print(f"  Action:    {state['proposed_action'][:60]}")
    print(f"  Rationale: {state['action_rationale'][:60]}")
    print(f"  Risk:      {state['risk_level'].upper()}")
    print(f"\n⏸  GRAPH PAUSED — awaiting human input")

    return {
        "messages": [AIMessage(
            content=f"🔔 APPROVAL REQUIRED\n"
                    f"Proposed action: {state['proposed_action']}\n"
                    f"Risk level: {state['risk_level'].upper()}\n"
                    f"Please approve (True) or reject (False)."
        )]
    }


def execute_action_node(state: ApprovalState) -> dict:
    """Execute the approved action"""
    print(f"\n[executor] Human approved. Executing action...")
    print(f"[executor] Action: {state['proposed_action'][:60]}")

    result = f"Successfully executed: {state['proposed_action']}"
    print(f"[executor] Result: {result[:60]}")

    return {
        "action_taken": True,
        "final_result": result,
        "messages":     [AIMessage(content=f"✓ Action completed: {result}")]
    }


def handle_rejection_node(state: ApprovalState) -> dict:
    """Handle rejected action"""
    feedback = state.get("human_feedback", "No feedback provided")
    print(f"\n[rejection_handler] Action rejected.")
    print(f"[rejection_handler] Feedback: {feedback}")

    return {
        "action_taken": False,
        "final_result": f"Action cancelled. Human feedback: {feedback}",
        "messages":     [AIMessage(
            content=f"✗ Action cancelled per human decision.\n"
                    f"Feedback: {feedback}"
        )]
    }


def route_after_approval(
    state: ApprovalState
) -> Literal["execute_action", "handle_rejection"]:
    """Route based on human's approval decision"""
    if state.get("human_approved") is True:
        print("[router] Approved → executing")
        return "execute_action"
    else:
        print("[router] Rejected → handling rejection")
        return "handle_rejection"


def build_hitl_graph():
    """
    Build a Human-in-the-Loop graph.
    
    The interrupt_before parameter tells LangGraph to
    PAUSE execution before entering the specified node.
    The graph state is saved via the checkpointer.
    Human provides input. Graph resumes from the checkpoint.
    
    Flow:
    START → analyze → request_approval → [PAUSE] → route → execute/reject → END
    """
    graph = StateGraph(ApprovalState)

    graph.add_node("analyze",          analyze_task_node)
    graph.add_node("request_approval", request_approval_node)
    graph.add_node("execute_action",   execute_action_node)
    graph.add_node("handle_rejection", handle_rejection_node)

    graph.add_edge(START,              "analyze")
    graph.add_edge("analyze",          "request_approval")

    # After request_approval, route based on human decision
    graph.add_conditional_edges(
        "request_approval",
        route_after_approval,
        {
            "execute_action":   "execute_action",
            "handle_rejection": "handle_rejection"
        }
    )
    graph.add_edge("execute_action",   END)
    graph.add_edge("handle_rejection", END)

    checkpointer = MemorySaver()

    # interrupt_before: graph pauses BEFORE entering these nodes
    # The agent stops, state is saved, human provides input,
    # then the graph resumes
    compiled = graph.compile(
        checkpointer=checkpointer,
        interrupt_before=["request_approval"]
        # Alternative: interrupt_after=["analyze"]
        # to pause AFTER analyze completes
    )

    return compiled, checkpointer


# ── Demonstrate HITL workflow ─────────────────────────────────────
hitl_graph, memory = build_hitl_graph()
thread_config      = {"configurable": {"thread_id": "hitl_demo_001"}}

print("="*60)
print("HUMAN-IN-THE-LOOP WORKFLOW DEMO")
print("="*60)

# ── Phase 1: Run until interrupt ──────────────────────────────────
print("\n--- Phase 1: Agent analyzes and proposes action ---")
result = hitl_graph.invoke(
    {
        "messages":         [HumanMessage(
            content="Delete all records older than 30 days"
        )],
        "proposed_action":  "",
        "action_rationale": "",
        "human_approved":   None,
        "human_feedback":   None,
        "action_taken":     False,
        "final_result":     "",
        "risk_level":       ""
    },
    config=thread_config
)

# result is None when graph is interrupted
# Check current state to see where we stopped
current_state = hitl_graph.get_state(thread_config)
print(f"\nGraph paused. Current node: {current_state.next}")
print(f"Proposed action: {current_state.values['proposed_action']}")
print(f"Risk level:      {current_state.values['risk_level']}")

# ── Phase 2: Human provides input ────────────────────────────────
print("\n--- Phase 2: Human reviews and provides decision ---")
print("Human decision: REJECT (too risky)")

# Update the state with human's decision
hitl_graph.update_state(
    thread_config,
    {
        "human_approved": False,
        "human_feedback": "Too risky. Narrow the criteria first."
    }
)

# ── Phase 3: Resume from checkpoint ──────────────────────────────
print("\n--- Phase 3: Graph resumes with human decision ---")
final_result = hitl_graph.invoke(
    None,              # None = resume from checkpoint
    config=thread_config
)

print(f"\nFinal result: {final_result['final_result']}")
print(f"Action taken: {final_result['action_taken']}")

# ── Demo with approval ────────────────────────────────────────────
print("\n" + "="*60)
print("DEMO WITH APPROVAL")
print("="*60)

approved_config = {"configurable": {"thread_id": "hitl_demo_002"}}

# Run until interrupt
hitl_graph.invoke(
    {
        "messages":         [HumanMessage(
            content="Get a list of active users from database"
        )],
        "proposed_action":  "",
        "action_rationale": "",
        "human_approved":   None,
        "human_feedback":   None,
        "action_taken":     False,
        "final_result":     "",
        "risk_level":       ""
    },
    config=approved_config
)

# Human approves
hitl_graph.update_state(
    approved_config,
    {"human_approved": True, "human_feedback": "Looks safe, proceed."}
)

# Resume
final = hitl_graph.invoke(None, config=approved_config)
print(f"\nFinal result: {final['final_result']}")
print(f"Action taken: {final['action_taken']}")
```

### 78.8 Building Multi-Agent Workflows

Multi-agent systems divide complex tasks among specialized agents. LangGraph's supervisor pattern is the most widely used architecture.

```py
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver
from typing import TypedDict, Annotated, List, Dict, Literal, Optional
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
import operator
import json

# ── Multi-agent state ─────────────────────────────────────────────
class MultiAgentState(TypedDict):
    """
    Shared state across all agents in the system.
    The supervisor orchestrates which agent to activate.
    Each agent reads the full state and adds to it.
    """
    messages:          Annotated[List[BaseMessage], operator.add]
    original_task:     str
    current_agent:     str
    next_agent:        str
    agent_outputs:     Annotated[List[Dict], operator.add]
    completed_agents:  Annotated[List[str], operator.add]
    supervisor_notes:  Annotated[List[str], operator.add]
    final_report:      str
    iteration:         int
    is_complete:       bool


# ── Specialized agents ────────────────────────────────────────────
def research_agent(state: MultiAgentState) -> dict:
    """
    Research agent: gathers information on the topic.
    Specializes in web search, document retrieval, fact-finding.
    """
    task = state["original_task"]
    print(f"\n[research_agent] Researching: '{task[:50]}'")

    # In production: use search tools, document retrieval
    research_output = {
        "agent":    "research",
        "findings": [
            f"Finding 1: Key information about {task[:30]}",
            f"Finding 2: Statistics and data related to {task[:30]}",
            f"Finding 3: Expert opinions on {task[:30]}"
        ],
        "sources": [
            "https://example.com/source1",
            "https://example.com/source2"
        ]
    }

    print(f"[research_agent] Found {len(research_output['findings'])} findings")

    return {
        "messages":         [AIMessage(
            content=f"Research complete. Found {len(research_output['findings'])} "
                    f"key findings about {task[:30]}."
        )],
        "agent_outputs":    [research_output],
        "completed_agents": ["research"],
        "current_agent":    "research"
    }


def analyst_agent(state: MultiAgentState) -> dict:
    """
    Analyst agent: analyzes and synthesizes research findings.
    Specializes in pattern recognition, trend analysis, synthesis.
    """
    print(f"\n[analyst_agent] Analyzing research findings...")

    # Get research output from previous agent
    research_outputs = [o for o in state["agent_outputs"]
                        if o.get("agent") == "research"]

    if research_outputs:
        findings = research_outputs[-1].get("findings", [])
        print(f"[analyst_agent] Processing {len(findings)} findings")
    else:
        findings = ["No research available"]

    analysis_output = {
        "agent":    "analyst",
        "analysis": {
            "key_themes":    ["Theme 1: Technology trends",
                              "Theme 2: Market dynamics"],
            "insights":      [f"Insight based on: {f[:40]}"
                               for f in findings[:2]],
            "confidence":    0.87,
            "gaps_identified": ["Gap 1: Need more recent data",
                                 "Gap 2: Regional variations unclear"]
        }
    }

    print(f"[analyst_agent] Analysis complete. "
          f"Confidence: {analysis_output['analysis']['confidence']:.0%}")

    return {
        "messages":         [AIMessage(
            content=f"Analysis complete. Identified {len(analysis_output['analysis']['key_themes'])} "
                    f"key themes with {analysis_output['analysis']['confidence']:.0%} confidence."
        )],
        "agent_outputs":    [analysis_output],
        "completed_agents": ["analyst"]
    }


def writer_agent(state: MultiAgentState) -> dict:
    """
    Writer agent: creates the final report from all outputs.
    Specializes in clear communication, structure, formatting.
    """
    print(f"\n[writer_agent] Composing final report...")

    # Gather all agent outputs
    research = next((o for o in state["agent_outputs"]
                     if o.get("agent") == "research"), {})
    analysis = next((o for o in state["agent_outputs"]
                     if o.get("agent") == "analyst"), {})

    task = state["original_task"]

    # Compose report sections
    findings    = research.get("findings", ["No findings"])
    insights    = analysis.get("analysis", {}).get("insights", ["No insights"])
    confidence  = analysis.get("analysis", {}).get("confidence", 0.0)

    report = f"""# Research Report: {task}

## Executive Summary
This report presents findings and analysis on: {task}

## Key Findings
{chr(10).join(f'- {f}' for f in findings)}

## Analysis and Insights
{chr(10).join(f'- {i}' for i in insights)}
Confidence level: {confidence:.0%}

## Conclusion
Based on comprehensive research and analysis, the key takeaway
for "{task}" is a synthesis of the above findings.

*Report generated by Multi-Agent Research System*
"""

    print(f"[writer_agent] Report composed ({len(report)} chars)")

    return {
        "messages":         [AIMessage(content="Final report ready.")],
        "agent_outputs":    [{"agent": "writer", "report": report}],
        "completed_agents": ["writer"],
        "final_report":     report
    }


def quality_checker_agent(state: MultiAgentState) -> dict:
    """
    Quality control agent: reviews the report for completeness.
    """
    report = state.get("final_report", "")
    print(f"\n[qa_agent] Reviewing report ({len(report)} chars)...")

    issues = []
    if len(report) < 200:
        issues.append("Report is too brief")
    if "## Key Findings" not in report:
        issues.append("Missing Key Findings section")
    if "## Conclusion" not in report:
        issues.append("Missing Conclusion section")

    passed = len(issues) == 0
    print(f"[qa_agent] QA {'PASSED' if passed else 'FAILED'}: "
          f"{len(issues)} issues")

    return {
        "messages":         [AIMessage(
            content=f"QA {'passed' if passed else 'failed'}. "
                    f"Issues: {issues if issues else 'None'}"
        )],
        "agent_outputs":    [{"agent": "qa", "passed": passed,
                               "issues": issues}],
        "completed_agents": ["qa"],
        "is_complete":      passed
    }


# ── Supervisor ────────────────────────────────────────────────────
AGENT_TEAM = ["research", "analyst", "writer", "qa"]

def supervisor_node(state: MultiAgentState) -> dict:
    """
    Supervisor orchestrates the agent team.
    Decides which agent to run next based on completed work.
    
    This is the Supervisor multi-agent pattern:
    - Supervisor has full visibility of all agent outputs
    - Supervisor decides task assignment
    - Agents are specialized and independent
    - Supervisor synthesizes for final output
    """
    completed  = set(state["completed_agents"])
    iteration  = state["iteration"]

    print(f"\n[supervisor] Iteration {iteration + 1}")
    print(f"[supervisor] Completed: {completed}")

    # Determine next agent
    if "research" not in completed:
        next_agent = "research"
        note       = "Starting with research phase"
    elif "analyst" not in completed:
        next_agent = "analyst"
        note       = "Research done, moving to analysis"
    elif "writer" not in completed:
        next_agent = "writer"
        note       = "Analysis done, writing report"
    elif "qa" not in completed:
        next_agent = "qa"
        note       = "Report written, running quality check"
    else:
        # Check if QA passed
        qa_outputs = [o for o in state["agent_outputs"]
                      if o.get("agent") == "qa"]
        if qa_outputs and qa_outputs[-1].get("passed"):
            next_agent = "FINISH"
            note       = "All steps complete, finalizing"
        else:
            next_agent = "FINISH"
            note       = "QA issues found but proceeding (demo)"

    print(f"[supervisor] Next: {next_agent} — {note}")

    return {
        "next_agent":       next_agent,
        "current_agent":    "supervisor",
        "iteration":        iteration + 1,
        "supervisor_notes": [note]
    }


def route_supervisor(
    state: MultiAgentState
) -> Literal["research_agent", "analyst_agent",
              "writer_agent", "qa_agent", "__end__"]:
    """Route to the next agent based on supervisor's decision"""
    next_agent = state["next_agent"]

    routes = {
        "research":  "research_agent",
        "analyst":   "analyst_agent",
        "writer":    "writer_agent",
        "qa":        "qa_agent",
        "FINISH":    "__end__"
    }

    destination = routes.get(next_agent, "__end__")
    print(f"[router] Supervisor → {destination}")
    return destination


def build_multi_agent_graph():
    """
    Build a Supervisor multi-agent graph.
    
    Architecture:
    START → supervisor → [route] → research_agent → supervisor
                                 → analyst_agent  → supervisor
                                 → writer_agent   → supervisor
                                 → qa_agent       → supervisor
                                                  → END
    
    All agents feed back to the supervisor, creating a hub-and-spoke
    pattern. The supervisor maintains orchestration control.
    """
    graph = StateGraph(MultiAgentState)

    # Add all nodes
    graph.add_node("supervisor",     supervisor_node)
    graph.add_node("research_agent", research_agent)
    graph.add_node("analyst_agent",  analyst_agent)
    graph.add_node("writer_agent",   writer_agent)
    graph.add_node("qa_agent",       quality_checker_agent)

    # Entry point
    graph.add_edge(START, "supervisor")

    # Supervisor routes to agents
    graph.add_conditional_edges(
        "supervisor",
        route_supervisor,
        {
            "research_agent": "research_agent",
            "analyst_agent":  "analyst_agent",
            "writer_agent":   "writer_agent",
            "qa_agent":       "qa_agent",
            "__end__":        END
        }
    )

    # All agents return to supervisor
    for agent in ["research_agent", "analyst_agent",
                  "writer_agent", "qa_agent"]:
        graph.add_edge(agent, "supervisor")

    return graph.compile()


# ── Run multi-agent system ────────────────────────────────────────
multi_agent_system = build_multi_agent_graph()

print("="*60)
print("MULTI-AGENT RESEARCH SYSTEM")
print("="*60)

task   = "Impact of large language models on software development"
result = multi_agent_system.invoke({
    "messages":          [HumanMessage(content=task)],
    "original_task":     task,
    "current_agent":     "",
    "next_agent":        "",
    "agent_outputs":     [],
    "completed_agents":  [],
    "supervisor_notes":  [],
    "final_report":      "",
    "iteration":         0,
    "is_complete":       False
})

print(f"\n{'='*60}")
print("FINAL REPORT:")
print("="*60)
print(result["final_report"][:500] + "...")
print(f"\nCompleted agents: {result['completed_agents']}")
print(f"Total iterations: {result['iteration']}")
print(f"Agent outputs:    {len(result['agent_outputs'])}")
```

### 78.9 LangGraph Studio

```py
"""
LangGraph Studio is a visual debugging and development environment
for LangGraph applications.

INSTALLATION:
  pip install langgraph-studio
  # or download the desktop app from: https://studio.langchain.com

WHAT IT PROVIDES:
1. Visual graph editor — see your graph as a diagram
2. Live state inspector — view state at every node
3. Step-through execution — run node by node
4. Thread management — manage multiple conversations
5. Checkpoint browser — time-travel through state history
6. Human-in-the-loop UI — provide input at interrupt points
7. Performance profiling — see which nodes take longest

SETTING UP FOR STUDIO:
"""

# langgraph.json — configuration file for LangGraph Studio
langgraph_config = {
    "dependencies":  ["langchain-openai", "langchain-community"],
    "graphs": {
        "react_agent":       "./agents/react.py:react_agent",
        "multi_agent":       "./agents/multi.py:multi_agent_system",
        "research_assistant": "./agents/research.py:research_app"
    },
    "env": ".env"
}

# To launch Studio from your project:
# langgraph dev
# Opens browser at http://localhost:8123

# ── Adding Studio compatibility to any graph ──────────────────────
def add_studio_metadata(graph: StateGraph,
                          name: str,
                          description: str) -> StateGraph:
    """
    Add metadata to make graphs discoverable in Studio.
    Studio uses this to display helpful information.
    """
    graph.name        = name
    graph.description = description
    return graph


# ── Streaming graph execution ─────────────────────────────────────
# Studio uses streaming to show real-time node execution
# You can also use streaming in your own applications:

def stream_graph_execution(app, initial_state: dict,
                             config: dict) -> None:
    """
    Stream graph execution events in real-time.
    Used by LangGraph Studio and production monitoring.
    
    Event types:
    - on_chain_start/end: full graph start/end
    - on_chain_stream:    intermediate outputs
    - updates:            state updates from each node
    - values:             complete state after each node
    - debug:              detailed execution trace
    """
    print("Streaming execution:")

    # Stream mode "updates": get state updates from each node
    for event in app.stream(
        initial_state,
        config=config,
        stream_mode="updates"    # or "values" for full state
    ):
        for node_name, node_output in event.items():
            print(f"\n[{node_name}] Update:")
            for key, value in node_output.items():
                if isinstance(value, list) and value:
                    print(f"  {key}: [{len(value)} items]")
                elif isinstance(value, str) and len(value) > 80:
                    print(f"  {key}: '{value[:80]}...'")
                else:
                    print(f"  {key}: {value}")


# Demonstrate streaming with the react agent
print("\nStreaming demo:")
stream_graph_execution(
    react_agent,
    {
        "messages":     [HumanMessage(content="What is 25 * 37?")],
        "iteration":    0,
        "max_iter":     3,
        "tool_results": []
    },
    config={"configurable": {"thread_id": "stream_demo"}}
)
```

### 78.10 Interview Questions

### Beginner Level

What problem does LangGraph solve that LangChain cannot?

LangChain is built around linear chains — data flows from one step to the next in a fixed sequence. This works well for simple RAG pipelines and single-pass generation tasks. But real agents need to loop: they call a tool, observe the result, decide whether to call another tool or respond, and repeat until the task is done. LangChain has no way to express this cycle. LangGraph models workflows as graphs where edges can point backward to earlier nodes, enabling loops, conditional branching, and stateful multi-turn interactions. It also adds persistent state management, checkpointing, and human-in-the-loop interrupts — none of which LangChain's chain abstraction can express natively.

What are the three core components of a LangGraph workflow?

The three core components are State, Nodes, and Edges. State is a TypedDict that carries all information through the graph — it is initialized at the start and updated by each node. Nodes are Python functions that receive the current State and return a dictionary of updates to apply to it — they can call LLMs, execute tools, or perform any computation. Edges define the flow between nodes — normal edges always go from A to B, while conditional edges call a routing function that reads the current State and returns a string indicating which node to visit next. The combination of these three, especially conditional edges that can point backward, is what gives LangGraph its power.

What is the difference between operator.add and the default reducer in LangGraph state?

Without an annotation, updating a state field replaces the existing value — the new value completely overwrites the old one. This is correct for scalar fields like current_node or iteration_count where you only care about the latest value. With Annotated[List[X], operator.add], updates are appended to the existing list rather than replacing it. This is essential for the messages field — each node adds new messages, and you want the complete conversation history, not just the most recent message. Choosing the wrong reducer is a common bug: using the default for messages means each node wipes out all previous messages.

### Intermediate Level

Explain how LangGraph handles the ReAct agent pattern. What creates the loop?

ReAct (Reasoning + Acting) alternates between LLM calls that reason about what to do and tool executions that act on the world. In LangGraph, this is implemented with two nodes — an agent node that calls the LLM and an execute_tools node that runs whatever tool the LLM requested. The loop is created by the conditional edge from agent: a routing function checks whether the LLM's response contains a tool call. If yes, it routes to execute_tools, which runs the tool and routes back to agent with the result added to state. If no (the LLM gave a final answer), it routes to END. This agent → tools → agent cycle can run as many times as needed. A maximum iteration guard prevents infinite loops.

How does LangGraph's checkpointing system enable multi-turn conversations?

When a checkpointer is attached to a compiled graph, LangGraph saves the complete graph state to persistent storage after every node execution. Each conversation is identified by a thread_id in the config. On the first invocation, you provide the full initial state. On subsequent invocations with the same thread_id, you only provide the new input (like a new user message) — LangGraph loads the previous state from the checkpointer and merges the new input with it. The operator.add reducer on the messages field means the new message is appended to the existing conversation history. This gives the agent complete memory of all previous turns without the application having to manage state externally.

What is the difference between interrupt_before and interrupt_after in human-in-the-loop workflows?

Both pause graph execution and save state via the checkpointer, but they differ in timing. interrupt_before=["node_name"] pauses execution before the specified node runs — the state contains everything computed up to that point, and the node has not yet executed. This is useful when you want the human to review a proposed action before it happens. interrupt_after=["node_name"] pauses after the node has already executed — the state contains the node's output. This is useful when an agent has drafted a response or plan that needs human review before the next step. In either case, human input is provided via graph.update_state() and execution resumes by calling graph.invoke(None, config=thread_config).

### Advanced Level

Design a production multi-agent system for automated code review. What agents would you use, how would you structure the LangGraph state, and what failure modes need handling?

A production code review system would have four specialized agents: a static analysis agent that runs linters and AST analysis, a security scanner agent that checks for vulnerabilities using pattern matching and LLM review, a test coverage agent that identifies untested paths, and a synthesis agent that combines findings into actionable feedback. The State would include the code diff, per-agent findings lists with operator.add reducers, overall severity scores, a list of blocking issues that must be addressed before merge, and agent completion tracking. The supervisor routes based on which analyses are complete and whether any blocking issues were found. Failure modes to handle: agent timeout (max_iterations per agent), tool execution errors (caught with try/except in tool nodes, written to state as error entries), conflicting findings between agents (synthesis agent resolves), and hallucinated issues (each finding requires a line number reference from the actual code, validated by a fact-checking step). The system should also implement a confidence threshold — if the synthesis agent's confidence is below 0.7, trigger a human review interrupt before posting the review.

### Practical Exercises

Exercise 1: Build a DocumentQAAgent using LangGraph that: (a) classifies the question as factual, analytical, or comparative, (b) routes to a retriever agent that fetches relevant chunks from a vector store, (c) routes to a synthesis agent that generates the answer with citations, (d) runs a faithfulness check that verifies the answer is grounded in the retrieved documents, and (e) loops back to retrieval if the faithfulness score is below 0.8.

Exercise 2: Implement a DebugLoopAgent for Python code that: (a) receives code and an error message, (b) analyzes the error with an LLM, (c) proposes a fix, (d) executes the fixed code in a sandbox, (e) if still failing, loops back with the new error, and (f) after 3 failed attempts, requests human assistance via a HITL interrupt.

Exercise 3: Build a ParallelResearchAgent using LangGraph's Send API to spawn multiple research sub-agents simultaneously (one per sub-topic), collect all their outputs into a shared state list, then synthesize the parallel results into a unified report.

Exercise 4: Create a ConversationalFormAgent that conducts a structured interview to collect information (name, email, requirements, budget) one field at a time, validates each response, asks follow-up questions when responses are ambiguous, and produces a structured JSON summary at the end.

Exercise 5: Implement GraphStateTimeTravel — using LangGraph's checkpoint history API, build a function that: lists all checkpoints for a given thread, allows rewinding to any checkpoint, replays execution from that point with modified state, and compares the outcomes of the original and replayed runs.

### Mini Project: Autonomous Research Assistant

```py
# autonomous_research_assistant.py
# A complete multi-agent research system using LangGraph
# Demonstrates: state design, routing, cycles, persistence, HITL

from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver
from typing import TypedDict, Annotated, List, Dict, Optional, Literal
from langchain_core.messages import (BaseMessage, HumanMessage,
                                      AIMessage, SystemMessage)
import operator
import json
import re
import time
from datetime import datetime
from collections import defaultdict


# ── State ─────────────────────────────────────────────────────────
class ResearchState(TypedDict):
    """Complete state for the research assistant"""
    # Conversation
    messages:           Annotated[List[BaseMessage], operator.add]
    session_id:         str

    # Task
    research_question:  str
    research_scope:     str          # "narrow", "broad", "deep"
    deadline:           Optional[str]

    # Research progress
    search_queries:     Annotated[List[str], operator.add]
    search_results:     Annotated[List[Dict], operator.add]
    key_findings:       Annotated[List[str], operator.add]
    knowledge_gaps:     Annotated[List[str], operator.add]
    sources_used:       Annotated[List[str], operator.add]

    # Agent control
    current_agent:      str
    agent_plan:         List[str]
    completed_steps:    Annotated[List[str], operator.add]
    iteration:          int
    max_iterations:     int

    # Quality control
    draft_report:       str
    report_sections:    Dict[str, str]
    quality_score:      float
    review_feedback:    Annotated[List[str], operator.add]
    revision_count:     int
    max_revisions:      int

    # Human interaction
    needs_clarification: bool
    clarification_question: Optional[str]
    human_response:     Optional[str]

    # Output
    final_report:       str
    citations:          Annotated[List[str], operator.add]
    is_complete:        bool


def init_research_state(question: str,
                          session_id: str,
                          scope: str = "broad") -> ResearchState:
    return {
        "messages":             [HumanMessage(content=question)],
        "session_id":           session_id,
        "research_question":    question,
        "research_scope":       scope,
        "deadline":             None,
        "search_queries":       [],
        "search_results":       [],
        "key_findings":         [],
        "knowledge_gaps":       [],
        "sources_used":         [],
        "current_agent":        "",
        "agent_plan":           [],
        "completed_steps":      [],
        "iteration":            0,
        "max_iterations":       10,
        "draft_report":         "",
        "report_sections":      {},
        "quality_score":        0.0,
        "review_feedback":      [],
        "revision_count":       0,
        "max_revisions":        3,
        "needs_clarification":  False,
        "clarification_question": None,
        "human_response":       None,
        "final_report":         "",
        "citations":            [],
        "is_complete":          False
    }


# ── Research Planner ──────────────────────────────────────────────
def research_planner(state: ResearchState) -> dict:
    """Creates a research plan and generates initial search queries"""
    question = state["research_question"]
    scope    = state["research_scope"]
    print(f"\n[planner] Planning research for: '{question[:60]}'")

    # Check if question needs clarification
    is_ambiguous = len(question.split()) < 4 or "?" not in question

    if is_ambiguous and state["human_response"] is None:
        print(f"[planner] Question may need clarification")
        clarification = (f"Your question '{question}' could be interpreted "
                         f"in multiple ways. Could you specify: "
                         f"(1) the time period of interest, "
                         f"(2) the geographic scope, and "
                         f"(3) the depth of analysis needed?")

        return {
            "needs_clarification":    True,
            "clarification_question": clarification,
            "current_agent":          "planner",
            "messages": [AIMessage(content=clarification)]
        }

    # Create research plan
    plan = [
        f"Step 1: Search for overview of '{question[:30]}'",
        "Step 2: Find recent developments and data",
        "Step 3: Identify key stakeholders and perspectives",
        "Step 4: Analyze implications and trends",
        "Step 5: Synthesize findings into report"
    ]

    # Generate search queries
    queries = [
        question,
        f"{question} recent developments 2024 2025",
        f"{question} analysis expert opinions",
        f"{question} statistics data evidence",
        f"{question} future implications trends"
    ]

    if scope == "narrow":
        queries = queries[:2]
    elif scope == "deep":
        queries.extend([
            f"{question} historical context",
            f"{question} case studies examples"
        ])

    print(f"[planner] Plan created: {len(plan)} steps")
    print(f"[planner] Generated {len(queries)} search queries")

    return {
        "agent_plan":           plan,
        "search_queries":       queries[:3],  # Start with first 3
        "needs_clarification":  False,
        "current_agent":        "planner",
        "completed_steps":      ["planning"],
        "messages": [AIMessage(
            content=f"Research plan created. I'll conduct {len(queries)} "
                    f"searches across {len(plan)} steps."
        )]
    }


# ── Search Agent ──────────────────────────────────────────────────
def search_agent(state: ResearchState) -> dict:
    """Executes search queries and collects results"""
    queries   = state["search_queries"]
    completed = set(state["completed_steps"])
    iteration = state["iteration"]

    # Find next unsearched query
    searched_queries = [r["query"] for r in state["search_results"]]
    pending_queries  = [q for q in queries if q not in searched_queries]

    if not pending_queries:
        print(f"[search] All queries searched")
        return {
            "completed_steps": ["all_searches_done"],
            "current_agent":   "search"
        }

    query = pending_queries[0]
    print(f"\n[search] Searching: '{query[:60]}'")

    # Simulate search results (in production: call actual search API)
    time.sleep(0.1)  # Simulate API latency
    results = {
        "query":   query,
        "results": [
            {
                "title":   f"Result 1: {query[:30]} Overview",
                "snippet": f"Key information about {query[:30]}. "
                           f"Studies show significant impact...",
                "url":     f"https://source1.com/{hash(query) % 9999}"
            },
            {
                "title":   f"Result 2: Recent Developments in {query[:20]}",
                "snippet": f"Latest research indicates that {query[:20]} "
                           f"has evolved significantly...",
                "url":     f"https://source2.com/{hash(query) % 8888}"
            },
            {
                "title":   f"Result 3: Expert Analysis of {query[:20]}",
                "snippet": f"Leading experts conclude that {query[:20]} "
                           f"presents important challenges...",
                "url":     f"https://source3.com/{hash(query) % 7777}"
            }
        ],
        "timestamp": datetime.now().isoformat()
    }

    print(f"[search] Found {len(results['results'])} results")

    sources = [r["url"] for r in results["results"]]

    return {
        "search_results":  [results],
        "sources_used":    sources,
        "current_agent":   "search",
        "iteration":       iteration + 1,
        "completed_steps": [f"searched:{query[:30]}"],
        "messages": [AIMessage(
            content=f"Searched: '{query[:40]}'. "
                    f"Found {len(results['results'])} results."
        )]
    }


# ── Analysis Agent ────────────────────────────────────────────────
def analysis_agent(state: ResearchState) -> dict:
    """Extracts key findings from search results"""
    search_results = state["search_results"]
    print(f"\n[analysis] Analyzing {len(search_results)} search results")

    if not search_results:
        return {
            "knowledge_gaps":  ["No search results to analyze"],
            "current_agent":   "analysis",
            "completed_steps": ["analysis_skipped"]
        }

    # Extract findings from results
    findings = []
    gaps     = []

    for result in search_results:
        for item in result.get("results", []):
            snippet = item.get("snippet", "")
            finding = f"From '{item['title'][:40]}': {snippet[:100]}"
            findings.append(finding)

    # Identify knowledge gaps
    question = state["research_question"]
    if len(findings) < 3:
        gaps.append("Insufficient data found — need broader search")
    if not any("2024" in f or "2025" in f for f in findings):
        gaps.append("Missing recent data from 2024-2025")
    if not any("expert" in f.lower() for f in findings):
        gaps.append("Need expert analysis and perspectives")

    print(f"[analysis] Extracted {len(findings)} findings")
    print(f"[analysis] Identified {len(gaps)} knowledge gaps")

    return {
        "key_findings":    findings[:6],  # Top 6 findings
        "knowledge_gaps":  gaps,
        "current_agent":   "analysis",
        "completed_steps": ["analysis"],
        "messages": [AIMessage(
            content=f"Analysis complete. Found {len(findings)} key points. "
                    f"Identified {len(gaps)} gaps in coverage."
        )]
    }


# ── Report Writer ─────────────────────────────────────────────────
def report_writer(state: ResearchState) -> dict:
    """Drafts the research report"""
    question   = state["research_question"]
    findings   = state["key_findings"]
    gaps       = state["knowledge_gaps"]
    sources    = state["sources_used"]
    revision   = state["revision_count"]
    feedback   = state["review_feedback"]

    print(f"\n[writer] Writing report (revision {revision + 1})")

    if revision > 0 and feedback:
        print(f"[writer] Addressing {len(feedback)} feedback items")

    # Build report sections
    sections = {
        "introduction": (
            f"# Research Report: {question}\n\n"
            f"## Introduction\n"
            f"This report presents findings on: {question}. "
            f"Research was conducted across {len(sources)} sources "
            f"using systematic search and analysis methodology."
        ),
        "key_findings": (
            f"## Key Findings\n"
            + "\n".join(f"- {f}" for f in findings[:5])
            + (f"\n\n*Note: {len(findings) - 5} additional findings available*"
               if len(findings) > 5 else "")
        ),
        "analysis": (
            f"## Analysis\n"
            f"The research reveals important patterns:\n\n"
            f"1. Primary trend: Based on {len(findings)} data points, "
            f"significant patterns emerge regarding {question[:30]}.\n\n"
            f"2. Key implications: The findings suggest measurable "
            f"impact on relevant stakeholders.\n\n"
            f"3. Expert consensus: Multiple sources corroborate "
            f"the main conclusions."
        ),
        "gaps": (
            f"## Research Limitations\n"
            + ("\n".join(f"- {g}" for g in gaps)
               if gaps else "- No significant gaps identified")
        ),
        "conclusion": (
            f"## Conclusion\n"
            f"Based on systematic research and analysis, this report "
            f"provides insights into {question}. "
            f"The evidence supports the following conclusions: "
            f"{'[Conclusion based on findings]'}."
        ),
        "references": (
            f"## References\n"
            + "\n".join(f"- {s}" for s in sources[:5])
        )
    }

    # Assemble full report
    report = "\n\n".join([
        sections["introduction"],
        sections["key_findings"],
        sections["analysis"],
        sections["gaps"],
        sections["conclusion"],
        sections["references"]
    ])

    print(f"[writer] Report: {len(report)} chars, "
          f"{len(report.split())} words")

    citations = [f"[{i+1}] {s}" for i, s in enumerate(sources[:5])]

    return {
        "draft_report":    report,
        "report_sections": sections,
        "revision_count":  revision + 1,
        "current_agent":   "writer",
        "completed_steps": [f"draft_v{revision+1}"],
        "citations":       citations,
        "messages": [AIMessage(
            content=f"Draft {revision + 1} complete. "
                    f"{len(report.split())} words across "
                    f"{len(sections)} sections."
        )]
    }


# ── Quality Reviewer ──────────────────────────────────────────────
def quality_reviewer(state: ResearchState) -> dict:
    """Reviews report quality and provides feedback"""
    report     = state["draft_report"]
    question   = state["research_question"]
    findings   = state["key_findings"]
    revision   = state["revision_count"]

    print(f"\n[reviewer] Reviewing draft {revision}...")

    # Quality metrics
    score       = 0.0
    feedback    = []
    max_score   = 100

    # Completeness (30 points)
    required_sections = ["Introduction", "Key Findings",
                          "Analysis", "Conclusion", "References"]
    found_sections    = sum(1 for s in required_sections
                             if s in report)
    score            += (found_sections / len(required_sections)) * 30
    if found_sections < len(required_sections):
        missing = [s for s in required_sections if s not in report]
        feedback.append(f"Missing sections: {missing}")

    # Evidence quality (25 points)
    if len(findings) >= 5:
        score += 25
    elif len(findings) >= 3:
        score += 15
        feedback.append("Could include more supporting findings")
    else:
        score += 5
        feedback.append("Insufficient evidence — need more findings")

    # Length and depth (25 points)
    word_count = len(report.split())
    if word_count >= 400:
        score += 25
    elif word_count >= 200:
        score += 15
        feedback.append(f"Report too brief ({word_count} words), aim for 400+")
    else:
        score += 5
        feedback.append(f"Very short ({word_count} words), expand significantly")

    # Citations (20 points)
    citations = state.get("citations", [])
    if len(citations) >= 3:
        score += 20
    elif len(citations) >= 1:
        score += 10
        feedback.append("Add more citations for credibility")
    else:
        feedback.append("No citations found — add references")

    # Normalize
    quality_score = score / max_score
    passes        = quality_score >= 0.75

    print(f"[reviewer] Quality: {quality_score:.1%} "
          f"({'PASS' if passes else 'FAIL'})")
    if feedback:
        print(f"[reviewer] Feedback: {feedback}")

    return {
        "quality_score":   quality_score,
        "review_feedback": feedback,
        "current_agent":   "reviewer",
        "completed_steps": [f"review_v{revision}"],
        "messages": [AIMessage(
            content=f"Quality review: {quality_score:.1%} "
                    f"({'PASS ✓' if passes else 'FAIL — revisions needed'}). "
                    f"{len(feedback)} issues found."
        )]
    }


# ── Supervisor and Routing ────────────────────────────────────────
def supervisor(state: ResearchState) -> dict:
    """Orchestrates the research workflow"""
    completed  = set(state["completed_steps"])
    iteration  = state["iteration"]
    revision   = state["revision_count"]

    print(f"\n[supervisor] Iter {iteration}, Rev {revision}")
    print(f"[supervisor] Completed: {list(completed)[:5]}")

    # Determine next step
    if state["needs_clarification"] and not state["human_response"]:
        next_agent = "await_human"
    elif "planning" not in completed:
        next_agent = "planner"
    elif not state["search_results"] or (
        len(state["search_queries"]) > len(state["search_results"])
        and iteration < 4
    ):
        next_agent = "searcher"
    elif "analysis" not in completed:
        next_agent = "analyzer"
    elif not state["draft_report"]:
        next_agent = "writer"
    elif f"review_v{revision}" not in completed:
        next_agent = "reviewer"
    elif (state["quality_score"] < 0.75
          and revision < state["max_revisions"]):
        next_agent = "writer"   # Revise
    else:
        next_agent = "finalize"

    print(f"[supervisor] Next: {next_agent}")
    return {
        "current_agent": "supervisor",
        "iteration":     iteration + 1
    }, {"__next__": next_agent}


def route_from_supervisor(state: ResearchState) -> str:
    """Routing function for supervisor's conditional edges"""
    completed  = set(state["completed_steps"])
    iteration  = state["iteration"]
    revision   = state["revision_count"]

    if state["needs_clarification"] and not state["human_response"]:
        return "await_human"
    elif "planning" not in completed:
        return "planner"
    elif (len(state["search_queries"]) > len(state["search_results"])
          and iteration < 6):
        return "searcher"
    elif "analysis" not in completed and state["search_results"]:
        return "analyzer"
    elif not state["draft_report"] and state["key_findings"]:
        return "writer"
    elif (state["draft_report"]
          and f"review_v{state['revision_count']}" not in completed):
        return "reviewer"
    elif (state["quality_score"] < 0.75
          and revision < state["max_revisions"]):
        return "writer"
    else:
        return "finalize"


def await_human_clarification(state: ResearchState) -> dict:
    """Pause point for human clarification"""
    print(f"\n[human_gate] Awaiting human clarification...")
    print(f"  Question: {state['clarification_question']}")
    return {"current_agent": "human_gate"}


def finalize_report(state: ResearchState) -> dict:
    """Finalize and package the report"""
    print(f"\n[finalize] Finalizing research report")

    report     = state["draft_report"]
    quality    = state["quality_score"]
    sources    = len(state["sources_used"])
    findings   = len(state["key_findings"])
    queries    = len(state["search_queries"])

    summary = (
        f"\n{'='*60}\n"
        f"RESEARCH COMPLETE\n"
        f"{'='*60}\n"
        f"Quality Score:   {quality:.1%}\n"
        f"Sources Used:    {sources}\n"
        f"Key Findings:    {findings}\n"
        f"Searches Run:    {queries}\n"
        f"Revisions:       {state['revision_count']}\n"
        f"{'='*60}\n"
    )

    print(summary)

    return {
        "final_report": report,
        "is_complete":  True,
        "messages": [AIMessage(
            content=f"Research complete! Quality: {quality:.1%}. "
                    f"Report ready ({len(report.split())} words)."
        )]
    }


# ── Build the full research graph ──────────────────────────────────
def build_research_graph():
    graph = StateGraph(ResearchState)

    # Add all nodes
    graph.add_node("supervisor", lambda s: ({}))  # Routing only
    graph.add_node("planner",    research_planner)
    graph.add_node("searcher",   search_agent)
    graph.add_node("analyzer",   analysis_agent)
    graph.add_node("writer",     report_writer)
    graph.add_node("reviewer",   quality_reviewer)
    graph.add_node("human_gate", await_human_clarification)
    graph.add_node("finalize",   finalize_report)

    # Entry point
    graph.add_edge(START, "supervisor")

    # Supervisor conditionally routes
    graph.add_conditional_edges(
        "supervisor",
        route_from_supervisor,
        {
            "planner":    "planner",
            "searcher":   "searcher",
            "analyzer":   "analyzer",
            "writer":     "writer",
            "reviewer":   "reviewer",
            "await_human": "human_gate",
            "finalize":   "finalize"
        }
    )

    # All agents return to supervisor
    for node in ["planner", "searcher", "analyzer",
                  "writer", "reviewer"]:
        graph.add_edge(node, "supervisor")

    # Finalize goes to END
    graph.add_edge("finalize", END)

    # Human gate: HITL interrupt, then back to supervisor
    graph.add_edge("human_gate", "supervisor")

    checkpointer = MemorySaver()
    compiled     = graph.compile(
        checkpointer=checkpointer,
        interrupt_before=["human_gate"]
    )

    return compiled, checkpointer


# ── Run the research assistant ────────────────────────────────────
if __name__ == "__main__":
    research_app, memory = build_research_graph()

    session_id = "research_001"
    config     = {"configurable": {"thread_id": session_id}}

    question   = ("What are the key trends in large language model "
                  "deployment for enterprise applications in 2025?")

    print("="*60)
    print("AUTONOMOUS RESEARCH ASSISTANT")
    print("="*60)
    print(f"Question: {question}")
    print("="*60)

    # Run research
    result = research_app.invoke(
        init_research_state(question, session_id, scope="broad"),
        config=config
    )

    if result:
        print("\n" + "="*60)
        print("FINAL REPORT PREVIEW:")
        print("="*60)
        report = result.get("final_report", "")
        print(report[:600] + ("..." if len(report) > 600 else ""))
        print(f"\n\nTotal searches:  {len(result['search_results'])}")
        print(f"Key findings:    {len(result['key_findings'])}")
        print(f"Quality score:   {result['quality_score']:.1%}")
        print(f"Revisions made:  {result['revision_count']}")
        print(f"Is complete:     {result['is_complete']}")
    else:
        print("\nGraph paused for human input (HITL mode)")
        current = research_app.get_state(config)
        print(f"Waiting for: {current.values.get('clarification_question')}")
```

### Chapter Summary

- LangGraph solves LangChain's fundamental limitation — it expresses cycles, conditional branching, and stateful multi-turn workflows using a graph abstraction that chains cannot

- The three core primitives are State (typed dictionary of all workflow data), Nodes (Python functions that read state and return updates), and Edges (normal or conditional transitions between nodes)

- State reducers control how updates merge — operator.add on list fields appends new values rather than replacing them, which is essential for message history and accumulated results

- Conditional edges use routing functions that read the current state and return a string key that maps to the next node — this is how loops, branching, and convergence are implemented

- Cycles are created by edges that point backward — the ReAct agent → tools → agent loop is the canonical example of an agent that iterates until a task is complete

- Checkpointing with MemorySaver, SqliteSaver, or PostgresSaver persists the complete graph state after every node, enabling multi-turn conversations, fault tolerance, and time-travel debugging

- Human-in-the-loop workflows pause execution at interrupt_before or interrupt_after points, save state, collect human input via update_state(), and resume with invoke(None, config=thread)

- The Supervisor multi-agent pattern uses one orchestrator node that routes to specialized agents based on what work remains — all agents return to the supervisor after completing their step

- LangGraph Studio provides visual debugging, live state inspection, step-through execution, and HITL UI for development

- Production considerations: always set max_iterations, use typed state with proper reducers, implement error handlers for tool failures, add observability via node visit logs, and use PostgreSQL checkpointing for multi-instance deployments

### Cheat Sheet

```py
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver
from typing import TypedDict, Annotated, List, Literal
from langchain_core.messages import BaseMessage
import operator

# ── State ─────────────────────────────────────────────────────────
class State(TypedDict):
    messages: Annotated[List[BaseMessage], operator.add]  # append
    counter:  int                                          # replace

# ── Build graph ───────────────────────────────────────────────────
graph = StateGraph(State)
graph.add_node("node_a", func_a)
graph.add_node("node_b", func_b)
graph.add_edge(START, "node_a")
graph.add_edge("node_a", "node_b")     # Fixed edge
graph.add_edge("node_b", END)

# ── Conditional edge ──────────────────────────────────────────────
def router(state: State) -> Literal["node_b", "node_c"]:
    return "node_b" if state["counter"] < 5 else "node_c"

graph.add_conditional_edges("node_a", router,
    {"node_b": "node_b", "node_c": "node_c"})

# ── Cycle (loop back) ─────────────────────────────────────────────
graph.add_edge("node_b", "node_a")     # Creates cycle
# Stop condition: router returns "end" → graph.add_edge("end", END)

# ── Compile ───────────────────────────────────────────────────────
app = graph.compile()                         # No persistence
app = graph.compile(checkpointer=MemorySaver())  # With persistence
app = graph.compile(                          # With HITL
    checkpointer=MemorySaver(),
    interrupt_before=["node_b"]
)

# ── Run ───────────────────────────────────────────────────────────
result = app.invoke(initial_state)                    # Blocking
result = app.invoke(initial_state, config={"configurable": {"thread_id": "t1"}})
result = app.invoke(None, config=thread_config)       # Resume

# ── Streaming ────────────────────────────────────────────────────
for event in app.stream(state, config, stream_mode="updates"):
    for node_name, update in event.items():
        print(f"{node_name}: {update}")

# ── State management ──────────────────────────────────────────────
current = app.get_state(config)           # Get current state
history = app.get_state_history(config)  # Get all checkpoints
app.update_state(config, {"key": "val"}) # Inject human input

# ── Node template ────────────────────────────────────────────────
def my_node(state: State) -> dict:
    # Read state
    messages = state["messages"]
    # Compute
    result = do_something(messages)
    # Return ONLY the fields that changed
    return {"messages": [AIMessage(content=result)],
            "counter":  state["counter"] + 1}
```

### Revision Notes

- LangGraph = stateful graph execution engine. Solves: cycles, branching, persistence, HITL, multi-agent

- State: TypedDict with reducers. operator.add = append. No reducer = replace. Custom reducers for complex merging

- Nodes: Python functions. Input = full State. Output = dict of only the fields that changed

- Fixed edges: graph.add_edge(A, B) — always go from A to B

- Conditional edges: graph.add_conditional_edges(A, router_fn, {str: node}) — router reads state, returns key

- Cycles: any edge pointing backward. Add max_iterations guard to prevent infinite loops

- Checkpointer: attached at compile time. Saves state after every node. thread_id identifies conversations

- HITL: interrupt_before=["node"] pauses before node. update_state() injects human input. invoke(None) resumes

- Multi-agent Supervisor: hub node that routes to specialist agents. All agents return to supervisor

- Streaming: app.stream(state, mode="updates") yields {node_name: update_dict} per node

- START and END are special constants — always import from langgraph.graph

- Compile with checkpointer for persistence. Without it, state is lost after invoke() returns

### Further Reading

- LangGraph Documentation: https://langchain-ai.github.io/langgraph/

- LangGraph Tutorials: https://langchain-ai.github.io/langgraph/tutorials/

- LangGraph How-To Guides: https://langchain-ai.github.io/langgraph/how-tos/

- LangGraph Multi-Agent Paper: "LangGraph: Building Stateful Agents" — LangChain Blog

- ReAct Paper: Yao et al. 2022 — "ReAct: Synergizing Reasoning and Acting in Language Models"

- Reflexion Paper: Shinn et al. 2023 — "Reflexion: Language Agents with Verbal Reinforcement Learning"

- LangGraph Studio: https://studio.langchain.com

### Assignment

Build a Code Review Multi-Agent System using LangGraph:

- Design a CodeReviewState with fields for: the PR diff, per-reviewer findings (with operator.add), severity scores, blocking issues list, approval status, and revision history

- Implement four specialized reviewer agents: (a) StyleReviewer — checks PEP8, naming conventions, docstrings using AST analysis, (b) SecurityReviewer — identifies SQL injection, hardcoded secrets, unsafe eval(), (c) LogicReviewer — detects off-by-one errors, missing edge cases, incorrect conditions, (d) PerformanceReviewer — finds O(n²) loops, missing indexes, redundant operations

- Build a SupervisorAgent that routes to reviewers based on which have completed, then routes to a SynthesisAgent that combines all findings

- Add a SeverityClassifier that labels each finding as INFO, WARNING, or BLOCKING

- Implement HITL: if any BLOCKING issues are found, interrupt before posting the review and display findings to the human for confirmation

- Add checkpointing so review sessions survive process restarts

- Implement a retry loop: if the author pushes a fix, the supervisor re-routes only to reviewers whose previous findings were addressed

- Test on three Python files: one with style issues only, one with a security vulnerability, one with a performance problem

CHECKPOINT: Current Position: Part 11 → Chapter 78 Complete Next: Part 11 → Chapter 79: LlamaIndex

Type "Continue" to proceed to Chapter 79.

