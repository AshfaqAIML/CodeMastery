---
lesson_id: AIML-ENGINEER-CH07-L07
title: "Multi-Agent Systems"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 33
order: 7
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-79-multi-agent-systems"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Multi-Agent Systems

### Learning Objectives

By the end of this chapter you will be able to:

- Explain why multi-agent systems exist and when they outperform a single agent

- Understand the major multi-agent architectures: orchestrator, supervisor, and peer-to-peer

- Design communication protocols between agents

- Build multi-agent systems using CrewAI

- Build multi-agent systems using AutoGen

- Implement multi-agent patterns in LangGraph

- Apply agent specialization principles effectively

- Answer multi-agent system interview questions with concrete architectural reasoning

### Introduction

A single agent, no matter how well-designed, eventually hits a ceiling: its context window fills with irrelevant detail from unrelated sub-tasks, its system prompt becomes an unwieldy list of conflicting responsibilities ("be a researcher AND a coder AND a critic AND a writer"), and its reasoning quality degrades as the task grows in scope. Multi-agent systems address this by decomposing a complex task across multiple specialized agents, each with a focused role, a scoped set of tools, and a clean context — coordinated by some overall architecture.

This mirrors how human organizations work: you don't ask one person to be the researcher, the writer, the editor, and the fact-checker for a major report — you assemble a team, each with clear responsibilities, and you coordinate their work. This chapter covers the major architectural patterns for multi-agent coordination, the two dominant frameworks (CrewAI and AutoGen), how LangGraph (introduced in Chapter 78) implements multi-agent patterns natively, and the principles of good agent specialization.

### Why Multi-Agent Systems

### The Limits of a Single Agent

Context pollution. As a single agent handles more sub-tasks within one conversation, its context fills with details from earlier, unrelated steps — a research step's raw search results start crowding out the writing step's relevant style guidance, degrading output quality on later steps.

Role conflict in the system prompt. A system prompt trying to encode "be a rigorous, skeptical researcher" AND "be a warm, engaging writer" AND "be a meticulous, nitpicky code reviewer" simultaneously produces a diluted, less effective persona for any single one of these than a dedicated prompt for each would.

Tool overload. An agent with access to 30 tools spanning research, coding, file management, and communication has a much harder tool-selection problem at every step than an agent with 3-5 tools scoped to one responsibility — more options generally increases the rate of wrong tool selection.

Difficulty parallelizing. A single agent executes one action at a time. Many real workflows (e.g., "research three competitors") have natural parallelism that a single sequential agent cannot exploit.

### What Multi-Agent Systems Add

SINGLE AGENT (does everything, one context, one persona):

  User Task → [ Agent: research + write + review + fix ] → Output


MULTI-AGENT (specialized roles, coordinated):

  User Task → [ Orchestrator ]
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
  [Researcher]  [Writer]   [Reviewer]
   (own tools,  (own tools, (own tools,
    own prompt)  own prompt) own prompt)
        │           │           │
        └───────────┴───────────┘
                    ▼
              [Orchestrator] → Final Output

Each specialized agent gets a focused system prompt, a scoped tool set, and a clean context containing only what's relevant to its role — trading increased architectural complexity and coordination overhead for higher quality and more parallelism on complex tasks.

### Multi-Agent Architectures (Orchestrator, Supervisor, Peer-to-Peer)

### Orchestrator (Sequential Pipeline) Pattern

A central orchestrator calls each specialized agent in a fixed or dynamically-determined sequence, passing the output of one as input to the next.

```py
class OrchestratorPipeline:
    """
    Sequential orchestrator pattern: a fixed pipeline of specialized
    agents, each consuming the previous agent's output.
    """
    
    def __init__(self, researcher_agent, writer_agent, reviewer_agent):
        self.researcher = researcher_agent
        self.writer = writer_agent
        self.reviewer = reviewer_agent
    
    def run(self, topic: str) -> dict:
        research_findings = self.researcher.run(f"Research key facts about: {topic}")
        
        draft = self.writer.run(
            f"Write a short article about '{topic}' using these findings:\n{research_findings}"
        )
        
        review_feedback = self.reviewer.run(
            f"Review this draft for accuracy and clarity:\n{draft}"
        )
        
        # Orchestrator decides whether to loop back for revision or finish
        if "needs revision" in review_feedback.lower():
            final_draft = self.writer.run(
                f"Revise this draft based on feedback:\nDraft: {draft}\nFeedback: {review_feedback}"
            )
        else:
            final_draft = draft
        
        return {
            "topic": topic,
            "research": research_findings,
            "draft": draft,
            "review": review_feedback,
            "final": final_draft
        }
```

When to use: tasks with a natural, mostly-linear workflow (research → write → review), where each stage clearly depends on the previous stage's output.

### Supervisor Pattern

A supervisor agent doesn't just run a fixed sequence — it actively decides which worker agent to invoke next, based on the evolving state of the task, similar to how a manager delegates dynamically rather than following a rigid checklist.

```py
class SupervisorAgent:
    """
    Supervisor pattern: an LLM-driven controller that dynamically
    decides which specialized worker agent to call next, and when
    the overall task is complete.
    """
    
    def __init__(self, llm_call, workers: dict, max_turns=8):
        self.llm_call = llm_call
        self.workers = workers   # {"researcher": agent, "coder": agent, "critic": agent}
        self.max_turns = max_turns
    
    def decide_next_worker(self, task, history):
        worker_list = ", ".join(self.workers.keys())
        prompt = f"""
You are a supervisor coordinating a team of specialized agents: {worker_list}.

Task: {task}
Progress so far:
{history}

Decide which worker should act next, or if the task is complete.
Respond with exactly one of:
CALL: <worker_name>: <specific instruction for that worker>
DONE: <final synthesized answer>
"""
        return self.llm_call(prompt)
    
    def run(self, task):
        history = []
        
        for turn in range(self.max_turns):
            decision = self.decide_next_worker(task, "\n".join(history))
            
            if decision.strip().startswith("DONE:"):
                return decision.split("DONE:")[-1].strip()
            
            if decision.strip().startswith("CALL:"):
                _, rest = decision.split("CALL:", 1)
                worker_name, instruction = rest.split(":", 1)
                worker_name = worker_name.strip()
                instruction = instruction.strip()
                
                if worker_name not in self.workers:
                    history.append(f"Error: unknown worker '{worker_name}'")
                    continue
                
                result = self.workers[worker_name].run(instruction)
                history.append(f"[{worker_name}] Instruction: {instruction}\nResult: {result}")
        
        return "Supervisor reached max turns without completing the task."
```

When to use: tasks whose required sequence of specialists isn't known in advance and depends on intermediate results — e.g., a coding task where whether a "debugger" agent is needed depends on whether the "coder" agent's tests pass.

### Peer-to-Peer (Conversational) Pattern

Agents communicate directly with each other in a shared conversation, without a strict central controller — closer to a group discussion where any participant can respond to any other, often used for debate, critique, or collaborative refinement.

```py
class PeerToPeerDebate:
    """
    Peer-to-peer pattern: two or more agents converse directly,
    refining an answer through back-and-forth exchange (e.g., a
    proposer and a critic iterating until convergence).
    """
    
    def __init__(self, proposer_agent, critic_agent, max_rounds=4):
        self.proposer = proposer_agent
        self.critic = critic_agent
        self.max_rounds = max_rounds
    
    def run(self, task):
        proposal = self.proposer.run(f"Propose a solution to: {task}")
        conversation = [f"Proposer: {proposal}"]
        
        for round_num in range(self.max_rounds):
            critique = self.critic.run(
                f"Task: {task}\n\nCurrent proposal:\n{proposal}\n\n"
                f"Critique this proposal. If it's satisfactory, respond with "
                f"'APPROVED' followed by why. Otherwise, explain what's wrong."
            )
            conversation.append(f"Critic: {critique}")
            
            if critique.strip().upper().startswith("APPROVED"):
                return {"final_solution": proposal, "conversation": conversation, "rounds": round_num + 1}
            
            proposal = self.proposer.run(
                f"Task: {task}\n\nYour previous proposal:\n{proposal}\n\n"
                f"Critic's feedback:\n{critique}\n\nRevise your proposal."
            )
            conversation.append(f"Proposer: {proposal}")
        
        return {"final_solution": proposal, "conversation": conversation, "rounds": self.max_rounds}
```

When to use: tasks that benefit from adversarial or collaborative refinement — code review debates, argument stress-testing, creative brainstorming — where no single agent should have unilateral authority over the "right" answer.

### Architecture Comparison

### Agent Communication

### The Message-Passing Problem

Agents need a shared format for exchanging information — what one agent produces must be interpretable by the next. Poorly structured communication (e.g., one agent dumping raw, unstructured text) forces the receiving agent to "guess" at structure, increasing errors.

```py
from dataclasses import dataclass, field
from typing import Any, Optional
from enum import Enum

class MessageType(Enum):
    TASK_ASSIGNMENT = "task_assignment"
    RESULT = "result"
    ERROR = "error"
    CLARIFICATION_REQUEST = "clarification_request"

@dataclass
class AgentMessage:
    """
    A structured message format for inter-agent communication —
    far more reliable than passing raw strings between agents.
    """
    sender: str
    receiver: str
    message_type: MessageType
    content: Any
    metadata: dict = field(default_factory=dict)

class MessageBus:
    """
    A simple shared message bus that agents publish to and read from —
    a common pattern for decoupling agents from directly calling each other.
    """
    
    def __init__(self):
        self.messages: list[AgentMessage] = []
    
    def publish(self, message: AgentMessage):
        self.messages.append(message)
    
    def get_messages_for(self, agent_name: str) -> list[AgentMessage]:
        return [m for m in self.messages if m.receiver == agent_name]
    
    def get_conversation_history(self) -> str:
        return "\n".join(
            f"[{m.sender} -> {m.receiver}] ({m.message_type.value}): {m.content}"
            for m in self.messages
        )
```

### Shared State vs Direct Messaging

Two dominant communication models exist in practice:

Shared state (blackboard pattern) — agents read from and write to a common state object; no agent needs to know which other agent will consume its output. This is the model LangGraph uses (state is passed through the graph).

Direct messaging — agents explicitly address messages to specific other agents (as in the AgentMessage example above). This is closer to how AutoGen structures conversations.

```py
# Shared state example — the LangGraph-style approach (detailed in Ch. 78)
class SharedResearchState:
    """A shared state object multiple agents read from and write to"""
    
    def __init__(self, task: str):
        self.task = task
        self.research_findings: str = ""
        self.draft: str = ""
        self.review_notes: str = ""
        self.iteration_count: int = 0

def researcher_node(state: SharedResearchState) -> SharedResearchState:
    state.research_findings = f"[Research findings for: {state.task}]"
    return state

def writer_node(state: SharedResearchState) -> SharedResearchState:
    state.draft = f"[Draft based on: {state.research_findings}]"
    return state

def reviewer_node(state: SharedResearchState) -> SharedResearchState:
    state.review_notes = f"[Review of: {state.draft}]"
    state.iteration_count += 1
    return state

# Each node reads only what it needs from shared state and writes its
# contribution — no node needs to know which node produced what it reads
```

### CrewAI Framework

CrewAI is a framework purpose-built around the role-based team metaphor: you define agents with roles, goals, and backstories, assemble them into a "crew," and assign tasks — closely modeling how a human team would be briefed.

```py
from crewai import Agent, Task, Crew, Process

# Define specialized agents with clear roles
researcher = Agent(
    role="Senior Research Analyst",
    goal="Uncover accurate, well-sourced facts about {topic}",
    backstory="""You are a meticulous research analyst known for never
    making unsupported claims and always citing sources.""",
    verbose=True,
    allow_delegation=False
)

writer = Agent(
    role="Technical Content Writer",
    goal="Write clear, engaging content based on research findings",
    backstory="""You are an experienced technical writer who turns
    dense research into accessible, well-structured articles.""",
    verbose=True,
    allow_delegation=False
)

editor = Agent(
    role="Senior Editor",
    goal="Ensure factual accuracy and polish in the final article",
    backstory="""You are a detail-oriented editor with zero tolerance
    for unsupported claims or unclear writing.""",
    verbose=True,
    allow_delegation=True   # Editor can delegate back to writer if needed
)

# Define tasks — each tied to a specific agent
research_task = Task(
    description="Research the latest developments in {topic}. "
                "Identify 5 key facts with sources.",
    expected_output="A list of 5 factual findings with sources",
    agent=researcher
)

writing_task = Task(
    description="Write a 500-word article about {topic} using the "
                "research findings provided.",
    expected_output="A polished 500-word article",
    agent=writer,
    context=[research_task]   # explicitly depends on research_task's output
)

editing_task = Task(
    description="Review the article for factual accuracy against the "
                "original research and improve clarity.",
    expected_output="A final, edited version of the article",
    agent=editor,
    context=[research_task, writing_task]
)

# Assemble the crew — sequential process mirrors the orchestrator pattern
crew = Crew(
    agents=[researcher, writer, editor],
    tasks=[research_task, writing_task, editing_task],
    process=Process.sequential,   # or Process.hierarchical for supervisor-style
    verbose=True
)

# result = crew.kickoff(inputs={"topic": "quantum computing advances in 2026"})
```

### CrewAI's Hierarchical Process (Supervisor-style)

# CrewAI also supports a hierarchical process, where a manager agent
# (either defined explicitly or auto-generated) dynamically delegates
# tasks to workers — this mirrors the supervisor pattern

crew_hierarchical = Crew(
    agents=[researcher, writer, editor],
    tasks=[research_task, writing_task, editing_task],
    process=Process.hierarchical,
    manager_llm="gpt-4",   # the manager agent's underlying model
    verbose=True
)

Why CrewAI's abstraction is useful: the role/goal/backstory structure forces you to think explicitly about each agent's specialization (mirroring the design principles from Chapter 80's tool design section, applied at the agent level), and the Task object's context parameter makes inter-agent data dependencies explicit and declarative rather than manually wired.

### AutoGen Framework

AutoGen (from Microsoft Research) is built around the conversational agent metaphor — agents are conversational participants that exchange messages, closely modeling the peer-to-peer pattern, though it also supports supervisor-style "group chat manager" coordination.

```py
from autogen import AssistantAgent, UserProxyAgent, GroupChat, GroupChatManager

# Configuration for the underlying LLM
llm_config = {
    "config_list": [{"model": "gpt-4", "api_key": "your-api-key"}],
    "temperature": 0.2
}

# An assistant agent — generates responses, no code execution
coder = AssistantAgent(
    name="Coder",
    system_message="You are an expert Python developer. Write clean, "
                    "well-documented code. Do not execute code yourself.",
    llm_config=llm_config
)

# Another assistant agent, specialized differently
reviewer = AssistantAgent(
    name="CodeReviewer",
    system_message="You are a senior code reviewer. Review code for bugs, "
                    "style issues, and missing edge cases. Be specific and concise.",
    llm_config=llm_config
)

# A user proxy agent — can execute code and represents the human/environment
# in the conversation loop; can be configured for full autonomy or human input
user_proxy = UserProxyAgent(
    name="Executor",
    human_input_mode="NEVER",     # fully autonomous; use "ALWAYS" for human-in-the-loop
    code_execution_config={"work_dir": "coding_sandbox", "use_docker": True},
    max_consecutive_auto_reply=5
)

# Two-agent conversation: user_proxy initiates, coder responds, executor runs code
# user_proxy.initiate_chat(
#     coder,
#     message="Write a Python function that checks if a number is prime, "
#             "and demonstrate it on the numbers 17 and 18."
# )
```

### Multi-Agent Group Chat in AutoGen

# GroupChat coordinates multiple agents in a shared conversation,
# with a manager agent deciding speaking order — a peer-to-peer +
# supervisor hybrid

groupchat = GroupChat(
    agents=[user_proxy, coder, reviewer],
    messages=[],
    max_round=10,
    speaker_selection_method="auto"   # the manager LLM decides who speaks next
)

manager = GroupChatManager(groupchat=groupchat, llm_config=llm_config)

# user_proxy.initiate_chat(
#     manager,
#     message="Build a function to validate email addresses, get it reviewed, "
#             "and fix any issues the reviewer raises."
# )

Why AutoGen's abstraction is useful: the conversational metaphor is a natural fit for tasks involving iterative critique/refinement (code review, debate, collaborative editing), and human_input_mode provides a clean, built-in mechanism for human-in-the-loop checkpoints without custom-building that logic.

### CrewAI vs AutoGen: When to Choose Which

### LangGraph Multi-Agent Patterns

Chapter 78 introduced LangGraph's graph-based state machine model. Multi-agent systems in LangGraph are simply graphs where nodes are agents (rather than plain functions), and edges (including conditional edges) determine handoffs between them.

```py
from langgraph.graph import StateGraph, END
from typing import TypedDict, Literal

class MultiAgentState(TypedDict):
    task: str
    research_findings: str
    draft: str
    review_notes: str
    next_agent: str

def researcher_agent(state: MultiAgentState) -> MultiAgentState:
    # In practice, this node would call an LLM with a researcher-specific prompt
    state["research_findings"] = f"Research findings for: {state['task']}"
    state["next_agent"] = "writer"
    return state

def writer_agent(state: MultiAgentState) -> MultiAgentState:
    state["draft"] = f"Draft using: {state['research_findings']}"
    state["next_agent"] = "reviewer"
    return state

def reviewer_agent(state: MultiAgentState) -> MultiAgentState:
    state["review_notes"] = f"Review of: {state['draft']}"
    # Reviewer decides: approve (end) or send back to writer (loop)
    needs_revision = "unclear" in state["draft"].lower()  # simplified check
    state["next_agent"] = "writer" if needs_revision else "end"
    return state

def route_from_reviewer(state: MultiAgentState) -> Literal["writer", "end"]:
    return state["next_agent"]

# Build the graph
graph = StateGraph(MultiAgentState)
graph.add_node("researcher", researcher_agent)
graph.add_node("writer", writer_agent)
graph.add_node("reviewer", reviewer_agent)

graph.set_entry_point("researcher")
graph.add_edge("researcher", "writer")
graph.add_edge("writer", "reviewer")
graph.add_conditional_edges(
    "reviewer",
    route_from_reviewer,
    {"writer": "writer", "end": END}
)

compiled_graph = graph.compile()

# result = compiled_graph.invoke({"task": "Explain quantum entanglement", ...})
```

### Why LangGraph Is Well-Suited to Multi-Agent Systems

The explicit state schema (MultiAgentState) makes exactly what each agent reads and writes visible and type-checked, rather than implicit in free-text messages. Conditional edges natively express both supervisor-style dynamic routing (as shown with route_from_reviewer) and orchestrator-style fixed pipelines, and cycles (writer → reviewer → writer) are handled natively without custom loop-management code — directly reusing the persistence/checkpointing features from Chapter 78 for resuming a multi-agent workflow after a failure.

### Agent Specialization

### Principles of Good Specialization

Narrow, well-defined role. Each agent should have a role a human could describe in one sentence: "researches facts and cites sources," not "helps with the project."

Scoped tool access. A researcher agent gets search tools; a coder agent gets code execution tools; neither needs the other's tools — this reduces tool-selection errors and limits the blast radius of any single agent's mistakes (same least-privilege principle from Chapter 80, applied at the agent level).

Independent, focused system prompt/persona. Each agent's prompt should be optimized for its one job, without competing instructions for unrelated responsibilities.

Clear input/output contract. What does this agent expect to receive, and what does it produce? Making this explicit (as CrewAI's Task.context or LangGraph's typed state does) prevents ambiguity at agent handoffs.

# Example: comparing an under-specialized vs well-specialized agent design

# UNDER-SPECIALIZED — one agent, conflicting responsibilities
bad_system_prompt = """
You are an assistant that researches topics, writes articles, reviews
code, fixes bugs, and manages file uploads. Do whatever the task requires.
"""

# WELL-SPECIALIZED — one agent per responsibility, each focused
research_agent_prompt = """
You are a Research Analyst. Your ONLY job is to find and summarize factual,
well-sourced information on a given topic. You do not write final content,
you do not review code. Always cite where each fact came from.
"""

writer_agent_prompt = """
You are a Content Writer. Your ONLY job is to turn research findings
(provided to you) into clear, engaging written content. You do not
conduct your own research or fact-check — you trust the findings you're given.
"""

reviewer_agent_prompt = """
You are a Quality Reviewer. Your ONLY job is to check content against
the original research findings for factual accuracy and flag anything
unclear. You do not rewrite content yourself — you provide specific,
actionable feedback for the writer to act on.
"""

### The Cost of Over-Specialization

Splitting a task into too many overly narrow agents introduces its own problems: excessive coordination overhead (more inter-agent messages, more latency, more places for information to get lost in handoffs), higher total token cost (each agent needs its own context re-established), and increased system complexity to debug and maintain. The right granularity is task-dependent — a good heuristic is to split along genuinely distinct skills or knowledge domains (research vs writing vs code review), not along every minor sub-step of a single skill.

### Real-World Multi-Agent Applications

Automated software development pipelines — a "planner" agent breaks a feature request into tasks, a "coder" agent implements them, a "tester" agent writes/runs tests, and a "reviewer" agent checks the diff — mirroring a real engineering team's workflow, increasingly used in production coding assistants.

Content production pipelines — research, writing, editing, and SEO-optimization agents working in an orchestrated pipeline to produce publish-ready articles at scale, used by content marketing teams.

Financial analysis systems — a "data gathering" agent pulls filings/market data, an "analyst" agent computes ratios and trends, and a "report writer" agent produces a formatted investment memo — each stage requiring different tools and domain framing.

Customer service escalation systems — a "triage" agent classifies and routes tickets, a "specialist" agent (billing, technical, account) handles the specific domain, and an "escalation" agent decides when human intervention is needed — modeling a real support team's tiered structure.

Debate/red-teaming systems for AI safety and evaluation — a "proposer" agent generates an answer or plan, and a "critic" or "adversarial" agent probes it for flaws, weaknesses, or safety issues before it's finalized — directly using the peer-to-peer pattern from this chapter.

### Common Mistakes

Using multi-agent architecture for tasks a single well-designed agent could handle. The coordination overhead (latency, cost, complexity, more failure points) is only worth paying when task complexity genuinely benefits from role separation — not every task needs a "crew."

No termination condition in peer-to-peer patterns. Debate/critique loops between agents can continue indefinitely if neither agent is designed to converge or if the approval condition is too strict — always enforce a hard maximum round count.

Ambiguous handoff contracts. If the researcher agent's output format doesn't match what the writer agent expects (e.g., unstructured prose vs. an expected bullet list of facts with sources), quality degrades at every handoff — explicit schemas (as in LangGraph's typed state) prevent this.

Letting the supervisor/orchestrator become an unmanaged bottleneck. In the supervisor pattern, if the supervisor's own prompt grows overloaded with the details of every possible worker's capabilities, it suffers the same "role conflict" problem multi-agent systems were meant to solve — keep the supervisor's job narrowly about routing/coordination, not about understanding every domain deeply itself.

Not logging/tracing inter-agent communication. When a multi-agent system produces a wrong final answer, debugging requires seeing the full trace of which agent said what and when — skipping this instrumentation makes multi-agent systems significantly harder to debug than single-agent systems.

### Interview Questions

### Beginner Level

Why would you use a multi-agent system instead of a single, more capable agent?

A single agent handling many unrelated sub-tasks accumulates context pollution (irrelevant details from earlier steps crowding out what's relevant now), suffers role conflict in its system prompt (competing personas/instructions), and faces a harder tool-selection problem as its tool count grows. Multi-agent systems address this by giving each specialized agent a focused role, a scoped tool set, and a clean context — trading increased coordination complexity for higher quality and more parallelism on complex tasks, similar to how a human team divides labor rather than having one person do everything.

What is the difference between the orchestrator and supervisor multi-agent patterns?

An orchestrator pattern runs specialized agents in a fixed or largely predetermined sequence, passing each agent's output to the next — well-suited to linear, predictable workflows. A supervisor pattern uses an LLM-driven controller that dynamically decides which worker agent to invoke next based on the evolving state of the task, better suited to workflows where the required sequence of specialists isn't known upfront and depends on intermediate results.

What is the peer-to-peer multi-agent pattern, and when is it useful?

In the peer-to-peer pattern, agents communicate directly with each other in a shared conversation without a strict central controller — similar to a group discussion where participants respond to each other. It's useful for tasks that benefit from adversarial or collaborative refinement, such as a proposer-critic loop for code review or argument stress-testing, where no single agent should have unilateral authority over correctness.

### Intermediate Level

Explain the trade-off between shared state and direct messaging as communication models in multi-agent systems.

Shared state (the blackboard pattern, used by LangGraph) has agents read from and write to a common state object, so no agent needs to know which specific other agent will consume its output — this decouples agents from each other and works cleanly with typed schemas. Direct messaging has agents explicitly address messages to specific other agents (as in AutoGen-style conversations), which maps naturally to conversational, turn-taking interactions like debate or review but creates tighter coupling between agents that need to know who to address. Shared state tends to scale better for pipeline-style workflows with many agents; direct messaging tends to fit conversational, iterative-refinement workflows more naturally.

How does CrewAI's role/goal/backstory abstraction differ philosophically from AutoGen's conversational agent abstraction, and what does each imply about the tasks they're best suited for?

CrewAI models agents as members of a team with declared roles, goals, and explicit task dependencies (via context), which forces upfront, declarative specification of the workflow — well-suited to structured pipelines with clear deliverables at each stage (research → write → edit). AutoGen models agents as conversational participants exchanging messages, which is a more flexible, less upfront-structured metaphor well-suited to iterative, back-and-forth workflows like code review or debate where the exact number of exchanges isn't known in advance. Choosing between them is really choosing between "define the workflow structure explicitly" (CrewAI) versus "let the agents converse until done" (AutoGen).

What specific problems can arise from over-specializing a multi-agent system into too many narrow agents?

Excessive specialization increases coordination overhead: more inter-agent handoffs mean more opportunities for information to be lost or misinterpreted at each boundary, more total latency (each agent call is sequential or requires synchronization), and higher token cost (each agent needs its own context/system prompt re-established for every call). It also increases system complexity for debugging, since a wrong final answer could stem from any of many handoffs. The right granularity splits along genuinely distinct skills or knowledge domains, not along every minor sub-step of a single skill.

### Advanced Level

Design a multi-agent architecture for an automated code review and merge system, and justify your choice of architecture (orchestrator, supervisor, or peer-to-peer) for each stage.

A reasonable design: (1) an orchestrator stage runs a fixed pipeline for the deterministic parts — a "linter" agent, a "test runner" agent, and a "static analysis" agent all run in sequence (or in parallel, since they're independent) because their order and necessity are known upfront and don't depend on intermediate LLM judgment; (2) a peer-to-peer stage handles the substantive code review — a "reviewer" agent and the original "coder" agent debate specific concerns (e.g., "this function doesn't handle the null case") until the reviewer approves or a round limit is hit, since this benefits from adversarial back-and-forth rather than one-directional judgment; (3) a supervisor stage makes the final merge decision — an LLM-driven controller reviews the outputs of the linter, tests, static analysis, and the reviewer/coder debate, and dynamically decides whether to approve the merge, request human review, or reject and loop back to the coder, since this decision genuinely depends on the combination of all upstream results in a way that isn't fixed in advance. This hybrid reflects that different stages of the same overall system can benefit from different coordination architectures — the choice should follow the actual dependency and decision structure of each stage, not a single architecture applied uniformly.

Why might a well-designed multi-agent system with clear specialization still underperform a well-designed single agent on some tasks, and how would you decide between the two approaches for a new project?

Multi-agent systems introduce compounding failure surfaces: even if each individual agent is highly reliable, a task requiring N sequential handoffs has its overall reliability determined by the product of each stage's reliability (and each handoff is an opportunity for information loss or misinterpretation of an ambiguous contract), so a task that a single agent could handle in one well-reasoned pass may see net quality degrade rather than improve when artificially split across agents with imperfect communication. Additionally, multi-agent systems have meaningfully higher latency (multiple sequential/coordinated LLM calls) and cost (redundant context re-established per agent) than a single call. The decision should hinge on whether the task genuinely requires distinct skills/knowledge domains that benefit from separate context and tooling (favoring multi-agent) versus whether it's fundamentally one coherent reasoning task that's merely long or detailed (favoring a single, well-prompted agent, possibly with a larger context window or more careful prompting) — a useful diagnostic is asking whether a single skilled human could do the whole task well without needing to consult different specialists, versus a task that would genuinely require assembling a team even for a human.

How would you debug a multi-agent system that produces an incorrect final output, given that any of several agents and handoffs could be the source of the error?

Effective debugging requires full observability into the inter-agent trace: logging every message/state transition between agents (as the MessageBus or LangGraph's state history provides), not just the final output. The systematic approach is to work backward from the final output through the trace: check whether the last agent's output correctly reflects what it received as input (if not, the bug is in that agent's reasoning/prompt); if it does correctly reflect its input, check whether that input (the previous agent's output) was itself correct, and continue backward until finding the stage where the state first became wrong. This is analogous to bisecting a pipeline failure in traditional software debugging, and it's precisely why the "no logging/tracing inter-agent communication" mistake listed in this chapter is so costly — without a full trace, this backward-tracing process is impossible and debugging degrades to guesswork or re-running the whole system with different prompts hoping the error doesn't recur.

### Practical Exercises

Exercise 1: Implement the OrchestratorPipeline class from this chapter with three mock agents (research, write, review). Add a revision loop that can trigger up to 2 times if the reviewer isn't satisfied, then trace and print the full execution.

Exercise 2: Implement the SupervisorAgent class with three workers of your choice. Test it on a task where the correct sequence of workers isn't obvious upfront, and observe whether the supervisor makes a sensible dynamic choice.

Exercise 3: Build a peer-to-peer proposer/critic system (using PeerToPeerDebate) for evaluating a piece of persuasive writing. Run it and count how many rounds it takes to reach approval; then artificially make the critic stricter and observe whether the loop terminates within your round limit.

Exercise 4: Using CrewAI (or pseudocode if the library isn't installed), define a 3-agent crew for a task of your choosing, with explicit context dependencies between tasks. Diagram the data flow between agents.

Exercise 5: Convert the LangGraph multi-agent example in this chapter into a 4-agent graph (add a "fact-checker" node between writer and reviewer) with at least one conditional edge that can route back to an earlier node. Draw the graph structure before implementing it.

### Mini Project: Multi-Agent Content Creation System

```py
# multi_agent_content_system.py
# A hybrid orchestrator + peer-to-peer multi-agent system:
# fixed pipeline for research/writing, with a debate loop for review

from dataclasses import dataclass, field
from typing import Callable

@dataclass
class AgentSpec:
    name: str
    system_prompt: str
    llm_call: Callable   # (system_prompt, user_message) -> response


class SpecializedAgent:
    def __init__(self, spec: AgentSpec):
        self.spec = spec
    
    def run(self, message: str) -> str:
        return self.spec.llm_call(self.spec.system_prompt, message)


class ContentCreationSystem:
    """
    Orchestrates: Researcher -> Writer -> [Reviewer <-> Writer debate loop] -> Final Output
    Demonstrates combining the orchestrator pattern (fixed early stages)
    with the peer-to-peer pattern (review/revision loop).
    """
    
    def __init__(self, researcher: SpecializedAgent, writer: SpecializedAgent,
                 reviewer: SpecializedAgent, max_review_rounds=3):
        self.researcher = researcher
        self.writer = writer
        self.reviewer = reviewer
        self.max_review_rounds = max_review_rounds
    
    def run(self, topic: str, verbose=True) -> dict:
        trace = []
        
        # --- Orchestrator stage: fixed sequence ---
        if verbose:
            print(f"[Researcher] Researching: {topic}")
        findings = self.researcher.run(f"Research key, verifiable facts about: {topic}")
        trace.append({"stage": "research", "output": findings})
        
        if verbose:
            print("[Writer] Drafting initial article...")
        draft = self.writer.run(
            f"Write a 300-word article about '{topic}' using these findings:\n{findings}"
        )
        trace.append({"stage": "initial_draft", "output": draft})
        
        # --- Peer-to-peer stage: review/revision debate loop ---
        for round_num in range(1, self.max_review_rounds + 1):
            if verbose:
                print(f"[Reviewer] Review round {round_num}...")
            
            review = self.reviewer.run(
                f"Original research: {findings}\n\nDraft article:\n{draft}\n\n"
                f"Check the draft against the research for factual accuracy and clarity. "
                f"If it's good, respond starting with 'APPROVED'. Otherwise, list specific issues."
            )
            trace.append({"stage": f"review_round_{round_num}", "output": review})
            
            if review.strip().upper().startswith("APPROVED"):
                if verbose:
                    print(f"[Reviewer] Approved after {round_num} round(s).")
                break
            
            if verbose:
                print(f"[Writer] Revising based on feedback...")
            draft = self.writer.run(
                f"Original draft:\n{draft}\n\nReviewer feedback:\n{review}\n\n"
                f"Revise the article to address this feedback."
            )
            trace.append({"stage": f"revision_round_{round_num}", "output": draft})
        else:
            if verbose:
                print(f"[System] Max review rounds ({self.max_review_rounds}) reached without approval.")
        
        return {
            "topic": topic,
            "research_findings": findings,
            "final_article": draft,
            "review_rounds_used": round_num,
            "full_trace": trace
        }


# --- Mock LLM call for demonstration (replace with real API calls in production) ---

def mock_llm_call(system_prompt: str, user_message: str) -> str:
    if "Research" in system_prompt:
        return "Fact 1: [mock fact]. Fact 2: [mock fact]. Source: [mock source]."
    if "Write" in system_prompt and "APPROVED" not in user_message:
        if "Revise" in user_message:
            return "[Revised article incorporating reviewer feedback]"
        return "[Initial 300-word draft article]"
    if "Review" in system_prompt:
        # Simulate approval on the second round for demonstration
        if "revision_round" in user_message or "Revised" in user_message:
            return "APPROVED: factual accuracy and clarity look good."
        return "Issue: paragraph 2 makes a claim not supported by the research findings."
    return "[mock response]"


if __name__ == "__main__":
    researcher = SpecializedAgent(AgentSpec(
        name="Researcher",
        system_prompt="You are a Research Analyst. Research and summarize verifiable facts only.",
        llm_call=mock_llm_call
    ))
    
    writer = SpecializedAgent(AgentSpec(
        name="Writer",
        system_prompt="You are a Content Writer. Write clear articles from research findings.",
        llm_call=mock_llm_call
    ))
    
    reviewer = SpecializedAgent(AgentSpec(
        name="Reviewer",
        system_prompt="You are a Quality Reviewer. Check factual accuracy against research.",
        llm_call=mock_llm_call
    ))
    
    system = ContentCreationSystem(researcher, writer, reviewer, max_review_rounds=3)
    result = system.run("the impact of RAG systems on enterprise search")
    
    print("\n" + "=" * 60)
    print("FINAL ARTICLE")
    print("=" * 60)
    print(result["final_article"])
    print(f"\nReview rounds used: {result['review_rounds_used']}")
```

What this project teaches:

- Combining orchestrator (fixed pipeline) and peer-to-peer (debate loop) patterns within one system, matching architecture to each stage's actual needs

- Explicit trace logging for debuggability, directly addressing the "no logging" common mistake

- A hard round limit preventing infinite review loops

- A realistic architecture for the "Multi-Agent Content Creation System" project referenced in Chapter 84

### Chapter Summary

- Multi-agent systems decompose complex tasks across specialized agents to avoid context pollution, role conflict, and tool overload that a single overloaded agent suffers

- Orchestrator pattern: fixed/predetermined sequence of agents — best for linear, predictable workflows

- Supervisor pattern: dynamic, LLM-driven delegation — best when the needed sequence of specialists depends on intermediate results

- Peer-to-peer pattern: direct agent-to-agent conversation without central control — best for debate, critique, and collaborative refinement

- Communication models: shared state (blackboard, used by LangGraph) decouples agents; direct messaging (used by AutoGen) fits conversational, turn-taking workflows

- CrewAI uses a role/goal/backstory team metaphor with declarative task dependencies — best for structured pipelines with clear deliverables

- AutoGen uses a conversational agent metaphor with native code execution and human-in-the-loop support — best for iterative, conversational refinement

- LangGraph implements multi-agent systems as graphs with typed shared state and conditional edges, natively supporting cycles and persistence

- Good agent specialization means a narrow, one-sentence-describable role, scoped tools, a focused prompt, and a clear input/output contract — over-specialization adds coordination overhead without proportional benefit

### Cheat Sheet

```py
# Architecture selection guide
# Orchestrator  -> fixed, predictable sequence (research -> write -> review)
# Supervisor    -> dynamic delegation, sequence depends on intermediate results
# Peer-to-peer  -> debate/critique loops, no single authority on "correct"

# CrewAI pattern
Agent(role=..., goal=..., backstory=...)
Task(description=..., agent=..., context=[other_task])
Crew(agents=[...], tasks=[...], process=Process.sequential | Process.hierarchical)

# AutoGen pattern
AssistantAgent(name=..., system_message=..., llm_config=...)
UserProxyAgent(name=..., code_execution_config=..., human_input_mode=...)
GroupChat(agents=[...], max_round=N)
GroupChatManager(groupchat=..., llm_config=...)

# LangGraph multi-agent pattern
graph.add_node("agent_name", agent_function)
graph.add_conditional_edges("node", routing_function, {"path_a": "node_a", "path_b": "node_b"})

# Specialization checklist
# - One-sentence describable role
# - Scoped tools only (least privilege at agent level)
# - Focused system prompt, no competing responsibilities
# - Explicit input/output contract with other agents
```

### Revision Notes

- Multi-agent > single agent when task needs distinct skills/domains, not just more length/detail

- Orchestrator = fixed sequence; Supervisor = dynamic LLM-driven delegation; Peer-to-peer = direct debate/conversation

- Shared state (blackboard) decouples agents; direct messaging fits conversational patterns

- CrewAI = role/goal/backstory + declarative task dependencies; best for structured pipelines

- AutoGen = conversational agents + native code execution + human-in-the-loop; best for iterative refinement

- LangGraph = typed state + conditional edges; handles cycles and persistence natively

- Always cap peer-to-peer/debate loops with a hard max round count

- Log full inter-agent trace — essential for debugging, since errors can originate at any handoff

- Over-specialization adds coordination overhead (latency, cost, lost information) without proportional benefit

### Further Reading

- CrewAI Documentation: https://docs.crewai.com

- AutoGen Documentation: https://microsoft.github.io/autogen/

- LangGraph Multi-Agent Guide: https://langchain-ai.github.io/langgraph/

- Anthropic — Building Effective Agents (multi-agent section): https://www.anthropic.com/research/building-effective-agents

- AutoGen Paper (Wu et al., 2023): https://arxiv.org/abs/2308.08155

### Assignment

Build a Multi-Agent Code Review System:

- Design (and implement, using mock or real LLM calls) a system with at least 4 specialized agents: a Coder, a Test Writer, a Security Reviewer, and a Style Reviewer

- Use an orchestrator pattern for the fixed early stages (Coder produces code → Test Writer writes tests) and a supervisor pattern for the final decision (the supervisor reviews Security Reviewer's and Style Reviewer's findings and decides: approve, request changes from Coder, or escalate to a human)

- Implement a hard round limit (max 3 change requests back to the Coder) to prevent infinite loops

- Log a full structured trace of every inter-agent message, and write a function that, given a trace, identifies which stage introduced a given error (simulate an error in one stage and verify your tracing function correctly identifies it)

- Write a short comparison: which parts of this system benefited most from being split across agents versus what could have been handled by a single well-prompted agent, and why

CHECKPOINT: Current Position: Part 11 → Chapter 81 Complete Next: Part 11 → Chapter 82: Fine-Tuning LLMs

Type "Continue" to proceed to Chapter 82.

