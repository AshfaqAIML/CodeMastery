---
lesson_id: AI-FROM-SCRATCH-VOL5-AGENTS-CH10-L05
title: "Why Multi-Agent?"
chapter_id: AI-FROM-SCRATCH-VOL5-AGENTS-CH10
course_id: AI-FROM-SCRATCH-VOL5-AGENTS
status: completed
published: false
difficulty: "advanced"
estimated_minutes: 13
order: 5
tags: "ai-from-scratch-volume-5-agents"
original_slug: "chapter-113-why-multi-agent"
---

**Summary.** One agent hits a wall. The smart move is not a bigger agent - it is more agents.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Identify the single-agent ceiling (context overflow, mixed expertise, sequential bottle-
- Compare orchestration patterns (pipeline, parallel fan-out, supervisor, hierarchical) and
- Design a multi-agent system with clear role boundaries, shared state, and a communica-
- Analyze the tradeoffs of multi-agent complexity (latency, cost, debugging difficulty) ver-

---

# Why Multi-Agent?

One agent hits a wall. The smart move is not a bigger agent - it is more agents.

Type: Learn Languages: TypeScript Prerequisites: Phase 14 (Agent Engineering) Time:

~60 minutes

## Learning Objectives

neck) and explain when splitting into multiple agents is the right move

select the right one for a given task structure

tion contract

sus single-agent simplicity

## The Problem

You built a single agent in Phase 14. It works. It can read files, run commands, call APIs, and
reason about results. Then you point it at a real codebase: 200 files, three languages, tests
that depend on infrastructure, and a requirement to research external APIs before writing
code.
The agent chokes. Not because the LLM is dumb, but because the task exceeds what one
agent loop can handle. The context window fills up with file contents. The agent forgets what
it read 40 tool calls ago. It tries to be a researcher, a coder, and a reviewer all at once, and
does all three poorly.
This is the single-agent ceiling. You hit it every time a task requires:

- More context than fits in one window - reading 50 files blows past 200k tokens
Different expertise at different stages - research requires different prompting than

code generation

- Work that can happen in parallel - why read three files sequentially when you can

read them simultaneously?

## The Concept

### The Single-Agent Ceiling

A single agent is one loop, one context window, one system prompt. Picture it:
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé
SINGLE AGENT
Γöé
Γöé
Γöé

Γöé
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé
Γöé
Γöé
Context Window
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
research notes
Γöé
Γöé
Γöé
Γöé
+ code files
Γöé
Γöé
Γöé
Γöé
+ test output
Γöé
Γöé
Γöé
Γöé
+ review feedback
Γöé
Γöé
Γöé
Γöé
+ API docs
Γöé
Γöé
Γöé
Γöé
+ ...
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
ΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêΓûêFULL ΓûêΓûêΓûê
Γöé
Γöé
Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
Γöé
Γöé
Γöé
Γöé
One system prompt tries to cover
Γöé
Γöé
research + coding + review + testing
Γöé
Γöé
Γöé
Γöé
Result: mediocre at everything
Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
Three things break:
1. Context saturation - tool results pile up. By turn 30, the agent has consumed 150k
tokens of file contents, command outputs, and prior reasoning.
Critical details from
turn 5 get lost.
2. Role confusion - a system prompt that says "you are a researcher, coder, reviewer, and
tester" produces an agent that half-researches, half-codes, and never finishes reviewing.
3. Sequential bottleneck - the agent reads file A, then file B, then file C. Three serial LLM
calls. Three serial tool executions. No parallelism.

### The Multi-Agent Solution

Split the work. Give each agent one job, one context window, and one system prompt tuned
for that job:
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé
ORCHESTRATOR
Γöé
Γöé
Γöé
Γöé
"Build a REST API for user management"
Γöé
Γöé
Γöé
Γöé
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
Γû╝
Γû╝
Γû╝
Γû╝
Γöé
Γöé
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé
Γöé
ΓöéRESEARCHERΓöéΓöé
CODER
ΓöéΓöéREVIEWER ΓöéΓöé
TESTER
Γöé
Γöé
Γöé
Γöé
ΓöéΓöé
ΓöéΓöé
ΓöéΓöé
Γöé
Γöé
Γöé
ΓöéReads
ΓöéΓöéWrites
ΓöéΓöéChecks
ΓöéΓöéRuns
Γöé
Γöé
Γöé
Γöédocs,
ΓöéΓöécode
ΓöéΓöécode
ΓöéΓöétests,
Γöé
Γöé
Γöé
Γöéfinds
ΓöéΓöébased on ΓöéΓöéquality, ΓöéΓöéreports
Γöé
Γöé
Γöé
Γöépatterns ΓöéΓöéresearch ΓöéΓöéfinds
ΓöéΓöéresults
Γöé
Γöé
Γöé
Γöé
ΓöéΓöé+ spec
ΓöéΓöébugs
ΓöéΓöé
Γöé
Γöé
Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÇΓöÿΓööΓöÇΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿΓööΓöÇΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿΓööΓöÇΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö┤ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö┤ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
Γöé
Γöé
Γöé
Γöé

Γöé
Merge results
Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
Each agent has: - A focused system prompt ("You are a code reviewer. Your only job is finding
bugs.") - Its own context window (not polluted by other agents' work) - A clear input/output
contract (receives research notes, outputs code)

### Real Systems That Do This

Claude Code subagents - when Claude Code spawns a subagent with Task, it creates a child
agent with a scoped task. The parent keeps its context clean. The child does focused work
and returns a summary.
Devin - runs a planner agent, a coder agent, and a browser agent. The planner breaks work
into steps. The coder writes code. The browser researches documentation. Each has separate
context.
Multi-agent coding teams (SWE-bench) - top-performing systems on SWE-bench use a re-
searcher that reads the codebase, a planner that designs the fix, and a coder that implements
it. Single-agent systems score lower.
ChatGPT Deep Research - spawns multiple search agents in parallel, each exploring a dif-
ferent angle, then synthesizes results.

### The Spectrum

Multi-agent is not binary. It is a spectrum:
SIMPLE ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇCOMPLEX
Single
Sub-
Pipeline
Team
Swarm
Agent
agents
ΓöîΓöÇΓöÇΓöÇΓöÉ
ΓöîΓöÇΓöÇΓöÇΓöÉ
ΓöîΓöÇΓöÇΓöÇΓöÉΓöÇΓöÇΓöÇΓöÉ
ΓöîΓöÇΓöÇΓöÇΓöÉΓöÇΓöÇΓöÇΓöÉ
ΓöîΓöÇΓöÉΓöîΓöÇΓöÉΓöîΓöÇΓöÉ
ΓöéA Γöé
ΓöéA Γöé
ΓöéA ΓöéB Γöé
ΓöéA ΓöéB Γöé
ΓöéΓöéΓöéΓöéΓöéΓöé
ΓööΓöÇΓöÇΓöÇΓöÿ
ΓööΓöÇΓö¼ΓöÇΓöÿ
ΓööΓöÇΓöÇΓöÇΓöÿΓöÇΓö¼ΓöÇΓöÿ
ΓööΓöÇΓö¼ΓöÇΓöÿΓöÇΓö¼ΓöÇΓöÿ
ΓööΓö¼ΓöÿΓööΓö¼ΓöÿΓööΓö¼Γöÿ
Γöé
Γöé
Γöé
Γöé
ΓöîΓö┤ΓöÇΓöÇΓö┤ΓöÇΓöÇΓö┤ΓöÉ
ΓöîΓöÇΓö┤ΓöÇΓöÉ
ΓöîΓöÇΓöÇΓöÇΓöÿΓöÇΓöÇΓöÇΓöÉ
Γöé
Γöé
Γöéshared Γöé
Γöéa Γöé
ΓöéC ΓöéD Γöé
ΓöîΓöÇΓö┤ΓöÇΓöÇΓöÇΓö┤ΓöÇΓöÉ
Γöéstate Γöé
ΓööΓöÇΓöÇΓöÇΓöÿ
ΓööΓöÇΓöÇΓöÇΓöÿΓöÇΓöÇΓöÇΓöÿ
Γöé
msg
Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
Γöé
bus
Γöé
1 loop
Parent +
Stage by
Γöé
Γöé
N peers,
1 context
child tasks
stage
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
emergent
Explicit
behavior
roles
Single agent - one loop, one prompt. Good for simple tasks.
Subagents - a parent spawns children for focused subtasks. The parent maintains the plan.
Children report back. This is what Claude Code does.
Pipeline - agents run in sequence.
Agent A's output becomes Agent B's input.
Good for
staged workflows: research -> code -> review -> test.
Team - agents run in parallel with a shared message bus. Each has a role. An orchestrator
coordinates. Good when different skills are needed simultaneously.
Swarm - many identical or near-identical agents with shared state. No fixed orchestrator.
Agents pick up work from a queue. Good for high-throughput parallel tasks.

### The Four Multi-Agent Patterns

Pattern 1: Pipeline
Input ΓöÇΓöÇΓû╢Agent A ΓöÇΓöÇΓû╢Agent B ΓöÇΓöÇΓû╢Agent C ΓöÇΓöÇΓû╢Output

(research)
(code)
(review)

Each agent transforms the data and passes it forward. Simple to reason about. Failure in one
stage blocks the rest.
Pattern 2: Fan-out / Fan-in
ΓöîΓöÇΓöÇΓû╢Agent A ΓöÇΓöÇΓöÉ
Γöé
Γöé
Input ΓöÇΓöÇΓû╢Split Γö£ΓöÇΓöÇΓû╢Agent B ΓöÇΓöÇΓö£ΓöÇΓöÇΓû╢Merge ΓöÇΓöÇΓû╢Output
Γöé
Γöé
ΓööΓöÇΓöÇΓû╢Agent C ΓöÇΓöÇΓöÿ
Split work across parallel agents, then merge results. Good for tasks that decompose into
independent subtasks.
Pattern 3: Orchestrator-Worker
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé
Orch.
Γöé
ΓööΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÿ
task Γöé
Γöétask
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γû╝
Γû╝
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
ΓöéWorker A Γöé
ΓöéWorker B Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
A smart orchestrator decides what to do, delegates to workers, and synthesizes results. The
orchestrator is itself an agent with tools for spawning workers.
Pattern 4: Peer Swarm
ΓöîΓöÇΓöÇΓöÇΓöÉΓùäΓöÇΓöÇΓöÇΓöÇmsg ΓöÇΓöÇΓöÇΓöÇΓû╢ΓöîΓöÇΓöÇΓöÇΓöÉ
ΓöéA Γöé
ΓöéB Γöé
ΓööΓöÇΓö¼ΓöÇΓöÿ
ΓööΓöÇΓö¼ΓöÇΓöÿ
Γöé
Γöé
msg
Γöé
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöémsg
ΓööΓöÇΓöÇΓöÇΓû╢Γöé
Shared
ΓöéΓùäΓöÇΓöÇΓöÇΓöÇΓöÿ
Γöé
State
Γöé
ΓöîΓöÇΓöÇΓöÇΓû╢Γöé
/ Queue
ΓöéΓùäΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ
Γöé
msg
Γöé
Γöémsg
ΓöîΓöÇΓö┤ΓöÇΓöÉ
ΓöîΓöÇΓö┤ΓöÇΓöÉ
ΓöéC ΓöéΓùäΓöÇΓöÇΓöÇΓöÇmsg ΓöÇΓöÇΓöÇΓöÇΓû╢ΓöéD Γöé
ΓööΓöÇΓöÇΓöÇΓöÿ
ΓööΓöÇΓöÇΓöÇΓöÿ
No central orchestrator. Agents communicate peer-to-peer. Decisions emerge from interac-
tion. Harder to debug, but scales to many agents.

### When NOT to Use Multi-Agent

```py
Multi-agent adds complexity. Every message between agents is a potential failure point. De-
bugging goes from "read one conversation" to "trace messages across five agents."
Stay single-agent when: - The task fits in one context window (under ~100k tokens of
working data) - You do not need different system prompts for different stages - Sequential
execution is fast enough - The task is simple enough that splitting it adds more overhead than
value
The complexity cost: - Every agent boundary is a lossy compression step: agent A's full
context gets summarized into a message for agent B - Coordination logic (who does what,
when, in what order) is its own source of bugs - Latency increases: N agents means N serial
LLM calls minimum, more if they need to talk back and forth - Cost multiplies: each agent
burns tokens independently
Rule of thumb: if a task takes fewer than 20 tool calls and fits in 100k tokens, keep it single-
agent.
Interactive figure: swarm-messages. This one moves. Watch it animate and drag its controls
in the web edition: https://aiengineeringfromscratch.com/lesson.html?path=phases/16-
multi-agent-and-swarms/01-why-multi-agent
```

## Build It

### Step 1: The Overloaded Single Agent

Here is a single agent trying to do everything. It has one massive system prompt and one
context window holding research, code, and reviews:

type AgentResult = {

```py
content: string;
tokensUsed: number;
toolCalls: number;
};
```

```py
async function singleAgentApproach(task: string): Promise<AgentResult> {
const systemPrompt = `You are a full-stack developer. You must:
```

```py
1. Research the requirements
2. Write the code
3. Review the code for bugs
4. Write tests
Do ALL of these in a single conversation.`;
```

```js
const contextWindow: string[] = [];
let totalTokens = 0;
let totalToolCalls = 0;
const research = await fakeLLMCall(systemPrompt, `Research: ${task}`);
contextWindow.push(research.output);
totalTokens += research.tokens;
totalToolCalls += research.calls;
const code = await fakeLLMCall(
```

systemPrompt,

```py
`Given this research:\n${contextWindow.join("\n")}\n\nNow write code for: ${task}`
```

```py
);
```

contextWindow.push(code.output);
totalTokens += code.tokens;
totalToolCalls += code.calls;
const review = await fakeLLMCall(

systemPrompt,

```py
`Given all previous context:\n${contextWindow.join("\n")}\n\nReview the code.`
```

```py
);
```

contextWindow.push(review.output);
totalTokens += review.tokens;
totalToolCalls += review.calls;
return {
content: contextWindow.join("\n---\n"),

tokensUsed: totalTokens,
toolCalls: totalToolCalls,
};
}
Problems with this approach: - The context window grows with every stage. By the review
step, it contains research notes AND code AND prior reasoning.
- The system prompt is
generic. It cannot be tuned for each stage. - Nothing runs in parallel.

### Step 2: Specialist Agents

Now split it. Each agent gets one job:

type SpecialistAgent = {

```py
name: string;
systemPrompt: string;
```

```css
run: (input: string) => Promise<AgentResult>;
```

```py
};
```

```js
function createSpecialist(name: string, systemPrompt: string): SpecialistAgent {
return {
```

name,
systemPrompt,

```py
run: async (input: string) => {
const result = await fakeLLMCall(systemPrompt, input);
return {
```

content: result.output,
tokensUsed: result.tokens,
toolCalls: result.calls,
};
},
};
}

```js
const researcher = createSpecialist(
```

```py
"researcher",
"You are a technical researcher. Read documentation, find patterns, and summarize findings. O
);
```

```js
const coder = createSpecialist(
```

```py
"coder",
"You are a senior TypeScript developer. Given requirements and research notes, write clean, t
);
```

```js
const reviewer = createSpecialist(
```

"reviewer",
"You are a code reviewer. Find bugs, security issues, and logic errors. Be specific. Cite lin
);
Each specialist has a focused prompt. Each gets a clean context window with only the input
it needs.

### Step 3: Coordinate Through Messages

Wire the specialists together with explicit message passing:

type AgentMessage = {

```py
from: string;
to: string;
content: string;
timestamp: number;
};
```

```py
async function multiAgentApproach(task: string): Promise<AgentResult> {
const messages: AgentMessage[] = [];
let totalTokens = 0;
let totalToolCalls = 0;
const researchResult = await researcher.run(task);
```

messages.push({
from: "researcher",
to: "coder",
content: researchResult.content,

timestamp: Date.now(),

```py
});
```

```py
totalTokens += researchResult.tokensUsed;
totalToolCalls += researchResult.toolCalls;
const coderInput = messages
.filter((m) => m.to === "coder")
.map((m) => `[From ${m.from}]: ${m.content}`)
.join("\n");
const codeResult = await coder.run(coderInput);
```

messages.push({
from: "coder",
to: "reviewer",
content: codeResult.content,

timestamp: Date.now(),

```py
});
```

```py
totalTokens += codeResult.tokensUsed;
totalToolCalls += codeResult.toolCalls;
const reviewerInput = messages
.filter((m) => m.to === "reviewer")
```

```py
.map((m) => `[From ${m.from}]: ${m.content}`)
.join("\n");
const reviewResult = await reviewer.run(reviewerInput);
```

messages.push({
from: "reviewer",
to: "orchestrator",
content: reviewResult.content,

timestamp: Date.now(),

```py
});
```

```py
totalTokens += reviewResult.tokensUsed;
totalToolCalls += reviewResult.toolCalls;
return {
content: messages.map((m) => `[${m.from} -> ${m.to}]: ${m.content}`).join("\n\n"),
```

tokensUsed: totalTokens,
toolCalls: totalToolCalls,
};
}
Each agent receives only the messages addressed to it. No context pollution. The researcher's
50k tokens of documentation reading never enter the reviewer's context.

### Step 4: Compare

```js
async function compare() {
const task = "Build a rate limiter middleware for an Express.js API";
console.log("=== Single Agent ===");
const single = await singleAgentApproach(task);
console.log(`Tokens: ${single.tokensUsed}`);
console.log(`Tool calls: ${single.toolCalls}`);
console.log("\n=== Multi-Agent ===");
const multi = await multiAgentApproach(task);
console.log(`Tokens: ${multi.tokensUsed}`);
console.log(`Tool calls: ${multi.toolCalls}`);
```

}
The multi-agent version uses more total tokens (three agents, three separate LLM calls) but
each agent's context stays clean. The quality of each stage improves because the system
prompt is specialized.

## Use It

This lesson produces a reusable prompt for deciding when to go multi-agent.
See
outputs/prompt-multi-agent-decision.md.

## Exercises

```py
Starter code and the lesson's working implementation: https://github.com/rohitg00/ai-engine
ering-from-scratch/tree/main/phases/16-multi-agent-and-swarms/01-why-multi-agent/code
```

1. Add a fourth specialist: a "tester" agent that receives code from the coder and review
feedback from the reviewer, then writes tests
2. Modify the pipeline so the reviewer can send feedback back to the coder for a revision
loop (max 2 rounds)
3. Convert the sequential pipeline into a fan-out: run the researcher and a "requirements
analyzer" agent in parallel, then merge their outputs before passing to the coder

## Key Terms

Term
What people say
What it actually means
Swarm
"A hive mind of AI agents"
A set of peer agents with shared state and
no fixed leader. Behavior emerges from
local interactions.
Orchestrator "The boss agent"
An agent whose tools include spawning and
managing other agents. It plans and
delegates but may not do the actual work.
Coordinator
"The traffic cop"
A non-agent component (often just code,
not an LLM) that routes messages between
agents based on rules.
Consensus
"The agents agree"
A protocol where multiple agents must
reach agreement before proceeding. Used
when conflicting outputs need resolution.
Emergent
behavior
"The agents figured it out
themselves"
System-level patterns that arise from agent
interactions but were not explicitly
programmed. Can be useful or harmful.
Fan-out /
fan-in
"Map-reduce for agents"
Splitting a task across parallel agents
(fan-out), then combining their results
(fan-in).
Message
passing
"Agents talk to each other"
The communication mechanism between
agents: structured data sent from one
agent to another, replacing shared context
windows.

## Further Reading

- The Landscape of Emerging AI Agent Architectures - survey of multi-agent patterns
AutoGen: Enabling Next-Gen LLM Applications - Microsoft's multi-agent conversation

framework

- Claude Code subagents documentation - how Claude Code delegates with Task
CrewAI documentation - role-based multi-agent framework

Continue online. The living edition of this chapter has more than the page can hold:

- Animated, interactive figures and the web text: https://aiengineeringfromscratch.com/l

esson.html?path=phases/16-multi-agent-and-swarms/01-why-multi-agent

- Runnable code for every step: https://github.com/rohitg00/ai-engineering-from-scratc

h/tree/main/phases/16-multi-agent-and-swarms/01-why-multi-agent/code

- The chapter quiz, graded in the browser: https://aiengineeringfromscratch.com/lesson.

html?path=phases/16-multi-agent-and-swarms/01-why-multi-agent
The repository moves faster than any printing. When the book and the repo disagree, trust
the repo.

