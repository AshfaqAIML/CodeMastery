---
lesson_id: FROM-NEURONS-TO-GPT-CH03-L05
title: "Teaching Machines to Reason"
chapter_id: FROM-NEURONS-TO-GPT-CH03
course_id: FROM-NEURONS-TO-GPT
status: published
published: true
difficulty: "beginner"
estimated_minutes: 53
order: 5
tags: "from-neurons-to-gpt"
original_slug: "chapter-29-teaching-machines-to-reason"
---

**Summary.** In January 2022, a researcher at Google Brain named Jason Wei made a discovery so simple that it was almost embarrassing.
**Prerequisites.** None recorded.

---

# Teaching Machines to Reason

## SECTION 1: CHAPTER OPENING HOOK

In January 2022, a researcher at Google Brain named Jason Wei made a discovery so simple that it was almost embarrassing.

He was working on a benchmark called GSM8K: a collection of 8,500 grade-school math problems. Problems like: "Natalia sold clips to 48 of her friends in April, and then she sold half as many clips in May. How many clips did Natalia sell altogether in April and May?"

The state-of-the-art language models—GPT-3, PaLM, LaMDA—scored around 18% on GSM8K. They could answer simple arithmetic questions. But multi-step problems defeated them. They would compute 48 / 2 = 24, but then forget to add 48 + 24 = 72. They would get the first step right and the second step wrong. They would hallucinate intermediate results. They would lose track of the problem.

Wei tried something trivial. He added a few examples to the prompt that showed the model how to solve the problem step by step:

"Natalia sold clips to 48 of her friends in April, and then she sold half as many clips in May. How many clips did Natalia sell altogether in April and May?

Natalia sold 48 clips in April. She sold 48/2 = 24 clips in May. So she sold 48 + 24 = 72 clips altogether. The answer is 72."

He included a few such examples, then asked the model to solve a new problem. The model generated a step-by-step solution. It broke the problem into parts. It computed each part. It combined the results. It arrived at the correct answer.

The score jumped from 18% to 57%.

Wei tried an even simpler version. Instead of providing step-by-step examples, he just appended three words to the prompt:

### "Let's think step by step."

The score jumped to 79%.

Three words. No fine-tuning. No new architecture. No additional training. Just three words, appended to the prompt. And the model learned to reason.

This was chain-of-thought prompting. And it was the most important discovery in AI since the Transformer.

The paper was published in January 2022. Within months, the technique was everywhere. Every AI lab adopted it. Every benchmark was re-evaluated with it. Every product integrated it. "Let's think step by step" became the most famous prompt in AI history.

But the discovery raised a deeper question: Why does it work? Why does asking a model to "think step by step" improve its reasoning? Is the model actually reasoning? Or is it just generating text that looks like reasoning? Is there a difference?

And a practical question: Can we do better? Chain-of-thought is a prompting trick. It works, but it's fragile. The model can still make mistakes. It can go down the wrong path. It can hallucinate intermediate steps. Can we train the model to reason more reliably? Can we teach it to explore multiple paths, evaluate them, and select the best one? Can we train it to reason through practice, the way a student learns math through practice problems?

These questions led to Tree of Thoughts, to OpenAI o1, to DeepSeek-R1. They led to the reasoning revolution: the transformation of language models from pattern matchers into thinkers.

This chapter is the story of that revolution. We will explore chain-of-thought prompting, the three-word trick that changed everything. We will explore Tree of Thoughts, the framework that turned reasoning into search. We will explore OpenAI o1, the model that learned to reason through reinforcement learning. And we will explore DeepSeek-R1, the model that discovered reasoning strategies on its own.

Let's teach the machines to think.

## SECTION 2: THE PROBLEM — WHY LANGUAGE MODELS CAN'T REASON

Before we explore the solutions, we need to understand the problem. Why can't language models reason?

A language model is trained to predict the next token. Given a sequence of tokens, it outputs a probability distribution over the vocabulary. The token with the highest probability is selected. The process repeats.

This is powerful. It enables the model to write, translate, summarize, and converse. But it is not reasoning. Reasoning requires something more:

### Decomposition. Reasoning requires breaking a problem into sub-problems. "How many clips did Natalia sell altogether?" requires decomposing into: (a) how many clips in April? (b) how many clips in May? (c) what is the sum? A language model that predicts the next token doesn't naturally decompose. It tries to predict the answer directly, without breaking the problem into parts.

### Intermediate Computation. Reasoning requires computing intermediate results. "48 / 2 = 24" is an intermediate computation. The result (24) is used in a subsequent step (48 + 24 = 72). A language model that predicts the next token doesn't naturally compute intermediate results. It tries to predict the final answer directly, without computing the intermediate steps.

### State Tracking. Reasoning requires tracking the state of the computation. "I've computed the April clips (48). I've computed the May clips (24). Now I need to add them." A language model that predicts the next token doesn't naturally track state. It has no explicit memory of what it has computed so far. It relies on the context window, which is limited and noisy.

### Error Correction. Reasoning requires detecting and correcting errors. "Wait, I made a mistake. 48 / 2 is 24, not 25. Let me redo that." A language model that predicts the next token doesn't naturally correct errors. Once it generates a token, it's committed. It can't go back and revise. It can't say "wait, that was wrong."

These four capabilities—decomposition, intermediate computation, state tracking, and error correction—are the building blocks of reasoning. And they are all absent from the basic next-token prediction framework.

Chain-of-thought prompting addresses the first three. By generating intermediate reasoning steps, the model decomposes the problem, computes intermediate results, and tracks the state of the computation. The reasoning trace serves as an external memory: the model can "look back" at its previous steps to track what it has computed.

But chain-of-thought doesn't address the fourth: error correction. Once the model generates a reasoning step, it's committed. If the step is wrong, the subsequent steps will be wrong too. The model can't go back and revise. It can't explore alternative paths. It can't evaluate its own reasoning.

This is where Tree of Thoughts and reasoning via RL come in. They address the fourth capability: error correction. They enable the model to explore multiple paths, evaluate them, and select the best one. They enable the model to learn from mistakes. They enable the model to reason.

Analogy 1: The Student and the Exam.

- Without chain-of-thought: The student reads the question and immediately writes the answer. They don't show their work. They don't break the problem into steps. They just guess. Sometimes they're right. Often they're wrong.

- With chain-of-thought: The student reads the question and writes out each step of the solution. They break the problem into parts. They compute each part. They combine the results. They show their work. They're more often right.

- With Tree of Thoughts: The student reads the question and considers multiple approaches. They try one approach. They evaluate it. They try another approach. They evaluate it. They select the best approach. They're even more often right.

- With reasoning via RL: The student has practiced thousands of problems. They've learned which approaches work and which don't. They've internalized the reasoning strategies. They don't need to try multiple approaches. They know the right approach from experience. They're almost always right.

Analogy 2: The Chess Player.

- Without chain-of-thought: The chess player looks at the board and immediately makes a move. They don't think ahead. They don't consider alternatives. They just react. They lose to any competent opponent.

- With chain-of-thought: The chess player looks at the board and thinks one move ahead. "If I move here, my opponent will move there, and then I'll move here." They consider the immediate consequences. They play better.

- With Tree of Thoughts: The chess player looks at the board and thinks several moves ahead. They consider multiple lines of play. They evaluate each line. They select the best line. They play much better.

- With reasoning via RL: The chess player has played millions of games. They've internalized the patterns. They don't need to think several moves ahead. They see the right move immediately. They play like a grandmaster.

📝 TL;DR: Language models can't reason because next-token prediction doesn't naturally support decomposition, intermediate computation, state tracking, or error correction. Chain-of-thought prompting addresses the first three by generating intermediate reasoning steps. Tree of Thoughts and reasoning via RL address the fourth by enabling exploration, evaluation, and learning from mistakes.

## SECTION: PAPER 1: CHAIN-OF-THOUGHT PROMPTING — THE THREE-WORD TRICK

### 📄 THE BASICS

Full Title: Chain-of-Thought Prompting Elicits Reasoning in Large Language Models

Authors: Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Brian Ichter, Fei Xia, Ed Chi, Quoc Le, Denny Zhou

### Year: 2022

### Venue: Advances in Neural Information Processing Systems (NeurIPS)

One-Sentence Summary: This paper demonstrated that providing a few examples of step-by-step reasoning (chain-of-thought) in the prompt dramatically improves a language model's performance on arithmetic, commonsense, and symbolic reasoning tasks, and that simply appending "Let's think step by step" to the prompt achieves similar improvements.

### 📖 THE STORY

Jason Wei was a researcher at Google Brain, working with Quoc Le and Denny Zhou. The team was studying a puzzling phenomenon: large language models were good at many tasks, but bad at reasoning. They could write poetry, translate languages, and answer trivia questions. But they couldn't solve multi-step math problems. They couldn't follow logical arguments. They couldn't reason.

The team tried various approaches. They fine-tuned the models on reasoning datasets. They added special tokens. They modified the architecture. Nothing worked well.

Then Wei had an idea. What if the problem wasn't the model's architecture? What if the problem was the prompt? What if the model could reason, but it just needed to be shown how?

He tried adding a few examples of step-by-step reasoning to the prompt. Not fine-tuning. Not modifying the architecture. Just adding examples. The model saw the examples, imitated the reasoning pattern, and solved the problem.

The results were stunning. On GSM8K (grade-school math), the score jumped from 18% to 57%. On SVAMP (arithmetic word problems), from 69% to 79%. On StrategyQA (multi-step logical reasoning), from 63% to 79%. On CommonsenseQA (commonsense reasoning), from 73% to 81%.

But the most surprising result was the simplest. Wei tried appending just three words to the prompt: "Let's think step by step." No examples. No demonstrations. Just three words. The score on GSM8K jumped to 79%. On SVAMP, to 82%. On StrategyQA, to 79%.

Three words. No fine-tuning. No new architecture. No additional training. Just three words.

The paper was published in January 2022. It was an immediate sensation. The technique was so simple, so effective, so universally applicable, that it was adopted by every AI lab within weeks. "Let's think step by step" became the most famous prompt in AI history.

### But the paper also raised a profound question: Why does it work?

### The authors proposed several hypotheses:

- Decomposition: Chain-of-thought allows the model to decompose a complex problem into simpler sub-problems. Each sub-problem is easier to solve than the original problem.

- Intermediate Computation: Chain-of-thought allows the model to compute intermediate results, which are used in subsequent steps. Without chain-of-thought, the model must compute the final answer directly, which is harder.

- External Memory: The reasoning trace serves as an external memory. The model can "look back" at its previous steps to track what it has computed. Without chain-of-thought, the model must hold all intermediate results in its internal state, which is limited.

- Pre-training Alignment: Chain-of-thought aligns the model's output with the reasoning patterns it learned during pre-training. The model has seen millions of step-by-step explanations in its training data (textbooks, tutorials, forum posts). Chain-of-thought activates these patterns.

The fourth hypothesis is the most interesting. It suggests that the model already knows how to reason. It learned reasoning patterns from its training data. But the default prompting format (question → answer) doesn't activate these patterns. Chain-of-thought activates them. The model doesn't learn to reason from the prompt. It remembers how to reason.

Analogy 1: The Student Who Knows the Material but Panics on the Exam.

- Imagine a student who has studied hard. They know the material. They can solve the problems. But on the exam, they panic. They read the question, freeze, and write the first answer that comes to mind. They don't show their work. They don't break the problem into steps. They just guess.

- The teacher says: "Take a deep breath. Think step by step. Write down each step."

- The student takes a deep breath. They write down each step. They break the problem into parts. They compute each part. They combine the results. They get the right answer.

- The student didn't learn anything new. They already knew the material. The teacher's instruction just activated the knowledge they already had.

- Chain-of-thought is the teacher's instruction. The model already knows how to reason. The prompt just activates the knowledge.

Analogy 2: The GPS and the Turn-by-Turn Directions.

- Imagine you're driving to a new city. You know how to drive. You know the rules of the road. You can read a map. But you don't know the specific route.

- Without GPS: You drive around, hoping to find the destination. You take wrong turns. You get lost. You arrive late, if at all.

- With GPS: The GPS gives you turn-by-turn directions. "Turn left on Main Street. Turn right on Oak Avenue. Continue for 2 miles." You follow the directions. You arrive on time.

- The GPS didn't teach you how to drive. You already knew how to drive. The GPS just gave you the specific steps to follow.

- Chain-of-thought is the GPS. The model already knows how to reason. The prompt just gives it the specific steps to follow.

📝 TL;DR: Chain-of-thought prompting provides examples of step-by-step reasoning in the prompt, enabling the model to decompose problems, compute intermediate results, and track state. Simply appending "Let's think step by step" achieves similar improvements. The technique works because the model already knows how to reason (from pre-training); the prompt activates this knowledge. Chain-of-thought improved GSM8K from 18% to 79% with zero fine-tuning.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through chain-of-thought prompting on a specific problem.

### The Setup:

- Problem: "A baker made 125 cakes. She sold 80 of them in the morning and baked 45 more in the afternoon. How many cakes does she have now?"

- Model: GPT-3 (175B parameters).

### Without Chain-of-Thought:

- Prompt: "A baker made 125 cakes. She sold 80 of them in the morning and baked 45 more in the afternoon. How many cakes does she have now? Answer:"

- Model output: "170" (incorrect; the model computed 125 + 45 = 170, forgetting to subtract the 80 sold).

- The model tried to compute the answer directly, without breaking the problem into steps. It missed a step.

### With Chain-of-Thought (few-shot):

- Prompt includes 3 examples of step-by-step solutions, then the problem: "A baker made 125 cakes. She sold 80 of them in the morning and baked 45 more in the afternoon. How many cakes does she have now?"

- Model output: "The baker started with 125 cakes. She sold 80 cakes in the morning, so she has 125 - 80 = 45 cakes left. She baked 45 more cakes in the afternoon, so she has 45 + 45 = 90 cakes. The answer is 90."

- Correct! The model decomposed the problem into three steps, computed each step, and combined the results.

### With Zero-Shot Chain-of-Thought:

- Prompt: "A baker made 125 cakes. She sold 80 of them in the morning and baked 45 more in the afternoon. How many cakes does she have now? Let's think step by step."

- Model output: "First, the baker made 125 cakes. Then, she sold 80 cakes. So she has 125 - 80 = 45 cakes remaining. Then, she baked 45 more cakes. So she has 45 + 45 = 90 cakes. Therefore, the baker has 90 cakes now."

- Correct! The three words "Let's think step by step" activated the model's reasoning capabilities.

### The Comparison:

The Result: Without chain-of-thought, the model computed the answer directly and made an error. With chain-of-thought, the model decomposed the problem, computed each step, and arrived at the correct answer. The three words "Let's think step by step" were sufficient to activate the model's reasoning capabilities.

See? It's just prompting. The math is trivial. The IDEA that the model already knows how to reason, and that the prompt just activates this knowledge, is what's brilliant.

### 📊 KEY RESULTS

### 💡 WHY SHOULD YOU CARE?

Chain-of-thought prompting is the most impactful technique in modern AI. It transformed language models from pattern matchers into reasoners. It improved performance on every reasoning benchmark by 20-60 percentage points. It required zero fine-tuning, zero additional training, zero architectural changes. It was three words. And it changed everything.

Every AI product you use today—ChatGPT, Claude, Gemini, Qwen—uses chain-of-thought reasoning internally. When you ask a complex question, the model generates a reasoning trace before producing the final answer. You don't see the trace (it's hidden). But it's there. The model is thinking step by step. And that's why it can answer your question.

### 🔗 WHAT IT LED TO

Chain-of-Thought (2022) → Transformed reasoning performance → Inspired Tree of Thoughts (2023, reasoning as search) → Inspired Self-Consistency (2022, sampling multiple CoT paths) → Inspired reasoning via RL (OpenAI o1, DeepSeek-R1) → Became the default reasoning technique in all frontier models → Established "prompt engineering" as a field.

### ⚠️ LIMITATIONS AND CRITICISMS

- Fragility: Chain-of-thought is sensitive to the prompt format. Small changes in the examples can lead to large changes in performance. The technique is not robust.

- No Error Correction: Once the model generates a reasoning step, it's committed. If the step is wrong, the subsequent steps will be wrong too. The model can't go back and revise.

- Hallucinated Steps: The model can generate plausible-sounding but incorrect reasoning steps. It can "reason" its way to a wrong answer with perfect confidence.

- Scale-Dependent: Chain-of-thought works best with large models (100B+ parameters). Smaller models don't benefit as much. The reasoning capabilities emerge at scale.

- Not True Reasoning: Some researchers argue that chain-of-thought is not "true reasoning." The model is not logically deriving the answer. It is pattern-matching against reasoning traces it saw during pre-training. The distinction matters for safety: if the model is pattern-matching, it will fail on problems that don't match any pattern it has seen.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you're taking a math test. The teacher writes a problem on the board: "A baker made 125 cakes. She sold 80. She baked 45 more. How many does she have?"

You look at the problem. You panic. You write down "170" because 125 + 45 = 170. You forgot to subtract the 80 she sold. You got it wrong.

Now imagine the teacher says: "Don't just write the answer. Think step by step. Write down each step."

You take a deep breath. You write: "Step 1: She started with 125 cakes. Step 2: She sold 80, so she has 125 - 80 = 45. Step 3: She baked 45 more, so she has 45 + 45 = 90. The answer is 90."

You got it right! You didn't learn anything new. You already knew how to subtract and add. The teacher's instruction just made you slow down and show your work.

That's chain-of-thought. The AI already knows how to reason. It just needs you to say "think step by step." Three words. And it goes from getting the answer wrong to getting it right. Magic? No. Just a good prompt.

## SECTION: PAPER 2: TREE OF THOUGHTS — REASONING AS SEARCH

### 📄 THE BASICS

Full Title: Tree of Thoughts: Deliberate Problem Solving with Large Language Models

Authors: Shunyu Yao, Dian Yu, Jeffrey Zhao, Izhak Shafran, Thomas L. Griffiths, Yuan Cao, Karthik Narasimhan

### Year: 2023

### Venue: Advances in Neural Information Processing Systems (NeurIPS)

One-Sentence Summary: This paper introduced Tree of Thoughts (ToT), a framework that generalizes chain-of-thought prompting from a single reasoning path to a tree of reasoning paths, enabling the model to explore multiple approaches, evaluate them, and select the best one through deliberate search.

### 📖 THE STORY

Shunyu Yao was a PhD student at Princeton, working with Karthik Narasimhan (the ReAct team, from the agents literature). Yao had been thinking about a limitation of chain-of-thought: it's a single path.

Chain-of-thought generates one reasoning trace. One sequence of steps. One path from problem to answer. If the path is correct, the answer is correct. If the path is wrong, the answer is wrong. There is no exploration. There is no evaluation. There is no backtracking.

But human reasoning is not a single path. It's a tree. When you solve a math problem, you consider multiple approaches. You try one. You evaluate it. You try another. You evaluate it. You backtrack. You explore. You select the best path.

Yao's insight was to formalize this as search. The model generates multiple "thoughts" (intermediate reasoning steps). Each thought is a node in a tree. The model evaluates each thought (is this a good step?). The model explores the most promising branches. The model backtracks from dead ends. The model selects the best path.

### The framework has four components:

- Thought Decomposition: The problem is decomposed into "thoughts"—intermediate reasoning steps. Each thought is a partial solution.

- Thought Generation: The model generates multiple candidate thoughts at each step. For example, at step 1, the model might generate three different approaches to the problem.

- State Evaluation: The model evaluates each candidate thought. "Is this a good step? Does it lead toward the solution? Is it a dead end?" The evaluation is done by the model itself (self-evaluation) or by an external evaluator.

- Search Algorithm: A search algorithm (BFS or DFS) explores the tree of thoughts. The algorithm selects the most promising branches, prunes dead ends, and backtracks when necessary.

The result was a framework that outperformed chain-of-thought on tasks that require exploration and backtracking:

- Game of 24: Given four numbers, combine them with +, -, ×, ÷ to make 24. Chain-of-thought: 4% success. Tree of Thoughts: 74% success.

- Creative Writing: Generate a coherent story with specific constraints. ToT produced more coherent, constrained stories than CoT.

- Crosswords: Solve crossword puzzles. ToT outperformed CoT by exploring multiple word possibilities and backtracking from dead ends.

The Game of 24 result was the most dramatic. Chain-of-thought failed on 96% of problems. Tree of Thoughts solved 74%. The difference was exploration: CoT tried one approach and committed. ToT tried multiple approaches, evaluated them, and selected the best.

Analogy 1: The Maze Solver.

- Chain-of-thought is like solving a maze by always turning right. You follow one path. If it leads to the exit, great. If it leads to a dead end, you're stuck. You can't backtrack. You can't explore alternative paths.

- Tree of Thoughts is like solving a maze by exploring all paths. You try one path. You evaluate it. If it's a dead end, you backtrack. You try another path. You evaluate it. You continue until you find the exit. You explore the tree of possibilities.

- The maze is the problem. The paths are the reasoning traces. The exit is the solution. CoT follows one path. ToT explores the tree.

Analogy 2: The Chess Player (Revisited).

- Chain-of-thought is like a chess player who thinks one move ahead. "If I move here, my opponent will move there." They consider one line of play. They commit to it. If the line is bad, they lose.

- Tree of Thoughts is like a chess player who thinks several moves ahead and considers multiple lines. "If I move here, my opponent might move there or there. If they move there, I'll respond with this. If they move there, I'll respond with that." They explore the tree of possibilities. They evaluate each line. They select the best.

- The chess board is the problem. The moves are the thoughts. The evaluation is the state evaluation. The search algorithm is the player's strategy.

📝 TL;DR: Tree of Thoughts generalizes chain-of-thought from a single reasoning path to a tree of reasoning paths. The model generates multiple candidate thoughts, evaluates them, and explores the most promising branches through BFS or DFS. ToT outperforms CoT on tasks that require exploration and backtracking (Game of 24: 4% → 74%). Reasoning is search.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through Tree of Thoughts on the Game of 24.

### The Setup:

- Problem: Use the numbers 4, 9, 10, 13 to make 24.

- Operations: +, -, ×, ÷.

- Method: Tree of Thoughts with BFS, branching factor b = 3.

Step 1: Generate initial thoughts (b = 3). The model generates three possible first steps:

- Thought A: "13 - 9 = 4. Now I have 4, 4, 10."

- Thought B: "10 - 4 = 6. Now I have 6, 9, 13."

- Thought C: "13 - 10 = 3. Now I have 3, 4, 9."

Step 2: Evaluate each thought. The model evaluates each thought: "Does this lead toward 24?"

- Thought A: "I have 4, 4, 10. I can make 24 with 4 × (10 - 4) = 24. Promising!" → Score: 0.9

- Thought B: "I have 6, 9, 13. I can make 24 with... hmm, 13 + 9 + 6 = 28. Not 24. 13 × 9 / 6 = 19.5. Not 24. Uncertain." → Score: 0.4

- Thought C: "I have 3, 4, 9. I can make 24 with... 9 × 3 - 4 = 23. Not 24. 9 × 4 - 3 = 33. Not 24. Unlikely." → Score: 0.2

Step 3: Select the best thought (BFS).

- Thought A has the highest score (0.9). Expand Thought A.

- Thoughts B and C are pruned (scores below threshold).

Step 4: Expand Thought A.

- Current state: 4, 4, 10.

- Generate next thoughts:

- Thought A1: "10 - 4 = 6. Now I have 4, 6."

- Thought A2: "4 + 4 = 8. Now I have 8, 10."

- Thought A3: "4 × 4 = 16. Now I have 16, 10."

Step 5: Evaluate and select.

- Thought A1: "I have 4, 6. 4 × 6 = 24. Yes!" → Score: 1.0

- Thought A2: "I have 8, 10. 8 + 10 = 18. 10 - 8 = 2. Not 24." → Score: 0.1

- Thought A3: "I have 16, 10. 16 + 10 = 26. 16 - 10 = 6. Not 24." → Score: 0.1

Step 6: Solution found.

- Thought A1 leads to the solution: 4 × (10 - 4) = 4 × 6 = 24.

- Full solution: (13 - 9) × (10 - 4) = 4 × 6 = 24. ✓

The Result: Tree of Thoughts explored three initial paths, pruned two, expanded the most promising one, and found the solution in two steps. Chain-of-thought would have tried one path and committed. If that path was Thought B or C, it would have failed. ToT explored, evaluated, and selected. It solved the problem.

See? It's just generation, evaluation, and search. The math is simple. The IDEA of framing reasoning as tree search is what's brilliant.

### 📊 KEY RESULTS

### 💡 WHY SHOULD YOU CARE?

Tree of Thoughts showed that reasoning is search. It showed that exploring multiple paths, evaluating them, and selecting the best one dramatically improves performance on tasks that require exploration and backtracking. It influenced the design of reasoning models (OpenAI o1, DeepSeek-R1) and agent frameworks (ReAct, Reflexion). It demonstrated that the model can be its own evaluator: it can judge the quality of its own reasoning steps.

### 🔗 WHAT IT LED TO

Tree of Thoughts (2023) → Framed reasoning as search → Inspired Graph of Thoughts (2023, combining and refining thoughts) → Inspired reasoning via RL (OpenAI o1, DeepSeek-R1) → Influenced agent frameworks (ReAct, Reflexion) → Demonstrated self-evaluation as a reasoning tool.

### ⚠️ LIMITATIONS AND CRITICISMS

- Compute Cost: ToT generates and evaluates multiple thoughts at each step. The compute cost is b× higher than CoT, where b is the branching factor. For b=3 and 10 steps, ToT generates 3^10 = 59,049 thoughts. This is expensive.

- Self-Evaluation Quality: The model evaluates its own thoughts. But the model's self-evaluation is not always accurate. It may overestimate the quality of a bad thought or underestimate the quality of a good thought.

- Task-Dependent: ToT works best on tasks with a clear search structure (Game of 24, crosswords). It provides less benefit on tasks where the reasoning path is straightforward (GSM8K: only +3%).

- No Learning: ToT is a prompting framework. The model doesn't learn from the search. Each problem is solved from scratch. There is no transfer of reasoning strategies across problems.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you're trying to solve a puzzle. You have four numbers: 4, 9, 10, 13. You need to combine them to make 24.

With chain-of-thought, you try one approach. "Let me subtract 9 from 13. That gives me 4. Now I have 4, 4, 10. Hmm, 4 times 10 minus 4 is 36. That's not 24. I'm stuck." You tried one path. It didn't work. You give up.

With Tree of Thoughts, you try three approaches at once. "Approach 1: 13 minus 9 is 4. Approach 2: 10 minus 4 is 6. Approach 3: 13 minus 10 is 3." You look at each approach. "Approach 1 looks promising. I have 4, 4, 10. I can do 4 times (10 minus 4) = 24!" You found the answer.

The difference is exploration. Chain-of-thought tries one path and commits. Tree of Thoughts tries multiple paths, evaluates them, and picks the best one. It's like exploring a maze. You don't just follow one corridor. You try several. You check which ones lead somewhere. You pick the best one. You find the exit.

That's Tree of Thoughts. Don't just think. Explore. Evaluate. Choose.

## SECTION: PAPER 3: OPENAI o1 — LEARNING TO REASON

### 📄 THE BASICS

### Full Title: Learning to Reason with LLMs

### Authors: OpenAI

### Year: 2024

### Venue: OpenAI Blog / Technical Report

One-Sentence Summary: This paper introduced OpenAI o1, a language model trained with reinforcement learning to reason: the model generates long chains of thought, explores multiple reasoning paths, evaluates its own steps, and corrects its mistakes, achieving human-level performance on olympiad-level math, competitive programming, and PhD-level science.

### 📖 THE STORY

On September 12, 2024, OpenAI released a model called o1 (pronounced "oh-one"). The release was quiet—no press conference, no livestream, no demo. Just a blog post and a technical report.

But the results were not quiet.

On the American Invitational Mathematics Examination (AIME), a competition for the top high school math students in the US, o1 scored 83%. The previous state-of-the-art (GPT-4o with chain-of-thought) scored 13%. Human medalists score around 80-90%. o1 was at the level of a national math olympiad medalist.

On Codeforces, a competitive programming platform, o1 scored in the 89th percentile. It was better than 89% of human competitive programmers.

On GPQA Diamond, a PhD-level science benchmark, o1 scored 78%. GPT-4o scored 53%. Human experts score around 65-80%. o1 was at the level of a domain expert.

The model was not just predicting the next token. It was reasoning. It generated long chains of thought—hundreds or thousands of tokens—before arriving at an answer. It explored multiple approaches. It evaluated its own steps. It corrected its mistakes. It backtracked from dead ends. It thought.

The key innovation was reinforcement learning. o1 was not trained with supervised learning (predict the next token). It was trained with RL: the model generated reasoning traces, received rewards for correct answers, and was updated to maximize the reward. The model learned to reason by practicing reasoning.

### The training process:

- Generate: The model generates a long chain of thought for a given problem.

- Evaluate: The answer is checked against the ground truth. Correct answer → positive reward. Incorrect answer → negative reward.

- Update: The model is updated with a policy gradient algorithm (likely a variant of PPO or GRPO) to increase the probability of reasoning traces that lead to correct answers.

- Repeat: Millions of problems, millions of reasoning traces, millions of updates.

Over time, the model learned reasoning strategies. It learned to decompose problems. It learned to compute intermediate results. It learned to check its work. It learned to backtrack from dead ends. It learned to try alternative approaches. It learned to reason.

The model's reasoning traces were remarkable. On a complex math problem, o1 would generate a trace like:

"Let me try to solve this problem. First, I'll consider the case where x > 0. In this case, the equation becomes... Hmm, that doesn't seem to lead anywhere. Let me try a different approach. What if I substitute y = x²? Then the equation becomes... Yes, this is more promising. Now I can factor... Wait, I made an error in the factoring. Let me redo that step. The correct factorization is... Now I can solve for y... y = 4 or y = -1. Since y = x², we have x² = 4 or x² = -1. The second equation has no real solutions. So x = 2 or x = -2. Let me verify: if x = 2, then... yes, that works. If x = -2, then... yes, that also works. The solutions are x = 2 and x = -2."

The model tried an approach, realized it was a dead end, backtracked, tried another approach, made an error, caught the error, corrected it, and arrived at the solution. This is not pattern matching. This is reasoning.

Analogy 1: The Math Student Who Practices.

- Chain-of-thought is like a student who reads the textbook and imitates the examples. They can solve problems that look like the examples. But they can't solve novel problems. They haven't practiced. They haven't learned from mistakes.

- OpenAI o1 is like a student who practices thousands of problems. They try a problem. They get it wrong. They look at the solution. They try again. They get it right. They try a harder problem. They get it wrong. They try a different approach. They get it right. Over time, they internalize the reasoning strategies. They don't need to imitate examples. They can reason from first principles.

- The practice is the RL training. The problems are the training data. The feedback (right/wrong) is the reward. The internalized strategies are the learned policy.

Analogy 2: The Chess Engine That Plays Itself.

- Chain-of-thought is like a chess player who studies grandmaster games. They memorize openings, middlegame patterns, and endgame techniques. They can play well in familiar positions. But they struggle in novel positions. They haven't played. They haven't learned from experience.

- OpenAI o1 is like a chess engine that plays millions of games against itself. It tries a move. It evaluates the resulting position. It tries another move. It evaluates the resulting position. It learns which moves lead to good positions and which lead to bad positions. Over time, it internalizes the strategies. It doesn't need to memorize grandmaster games. It can reason from first principles.

- The self-play is the RL training. The games are the training data. The evaluation (win/loss) is the reward. The internalized strategies are the learned policy.

📝 TL;DR: OpenAI o1 is a language model trained with reinforcement learning to reason. It generates long chains of thought, explores multiple approaches, evaluates its own steps, and corrects its mistakes. It achieves human-level performance on olympiad-level math (AIME: 83%), competitive programming (Codeforces: 89th percentile), and PhD-level science (GPQA: 78%). The model learned to reason by practicing reasoning, receiving rewards for correct answers.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through the RL training process for o1.

### The Setup:

- Problem: "Solve for x: x² - 5x + 6 = 0"

- Ground truth answer: x = 2 or x = 3.

- Model: o1 (pre-trained LLM + RL fine-tuning).

Step 1: Generate reasoning trace.

- The model generates a chain of thought: "I need to solve x² - 5x + 6 = 0. I can factor this. I need two numbers that multiply to 6 and add to -5. Those numbers are -2 and -3. So the factorization is (x - 2)(x - 3) = 0. Therefore x = 2 or x = 3."

- Generated answer: x = 2 or x = 3.

Step 2: Evaluate.

- Generated answer: x = 2 or x = 3.

- Ground truth: x = 2 or x = 3.

- Match? Yes.

- Reward: +1.

Step 3: Update (policy gradient).

- The model is updated to increase the probability of this reasoning trace.

- ∇_θ J = ∇_θ log P(trace | problem) × reward

- θ ← θ + lr × ∇_θ J

- The model is more likely to generate this type of reasoning trace in the future.

Step 4: Generate another trace (different problem).

- Problem: "Solve for x: x² + 2x - 8 = 0"

- Model generates: "I need to solve x² + 2x - 8 = 0. I can factor this. I need two numbers that multiply to -8 and add to 2. Those numbers are 4 and -2. So the factorization is (x + 4)(x - 2) = 0. Therefore x = -4 or x = 2."

- Generated answer: x = -4 or x = 2.

- Ground truth: x = -4 or x = 2.

- Reward: +1.

Step 5: Generate a trace with an error.

- Problem: "Solve for x: x² - 7x + 12 = 0"

- Model generates: "I need to solve x² - 7x + 12 = 0. I can factor this. I need two numbers that multiply to 12 and add to -7. Those numbers are -3 and -4. So the factorization is (x - 3)(x - 4) = 0. Therefore x = 3 or x = 4."

- Generated answer: x = 3 or x = 4.

- Ground truth: x = 3 or x = 4.

- Reward: +1. (The model got it right this time.)

Step 6: Generate a trace with a mistake and self-correction.

- Problem: "Solve for x: 2x² - 8x + 6 = 0"

- Model generates: "I need to solve 2x² - 8x + 6 = 0. First, I'll divide by 2: x² - 4x + 3 = 0. I can factor this. I need two numbers that multiply to 3 and add to -4. Those numbers are -1 and -3. So the factorization is (x - 1)(x - 3) = 0. Therefore x = 1 or x = 3. Wait, let me verify. If x = 1: 2(1) - 8(1) + 6 = 2 - 8 + 6 = 0. ✓ If x = 3: 2(9) - 8(3) + 6 = 18 - 24 + 6 = 0. ✓ Both solutions check out."

- Generated answer: x = 1 or x = 3.

- Ground truth: x = 1 or x = 3.

- Reward: +1. (The model verified its answer.)

### After millions of iterations:

- The model has learned to decompose problems, compute intermediate results, check its work, and correct its mistakes.

- It has learned reasoning strategies: factoring, substitution, case analysis, verification.

- It has learned when to try alternative approaches and when to backtrack.

- It has learned to reason.

The Result: The model was trained with RL to maximize the reward (correct answers). Over millions of problems, it learned reasoning strategies. It didn't memorize solutions. It learned how to think. And it can apply this thinking to novel problems it has never seen before.

See? It's just generation, evaluation, and gradient updates. The math is simple. The IDEA of training a model to reason through reinforcement learning is what's brilliant.

### 📊 KEY RESULTS

### 💡 WHY SHOULD YOU CARE?

OpenAI o1 demonstrated that language models can learn to reason through reinforcement learning. It achieved human-level performance on tasks that were previously thought to require human intelligence: olympiad-level math, competitive programming, PhD-level science. It showed that reasoning is not a fixed capability that emerges at a certain scale. It is a skill that can be learned, practiced, and improved. And it showed that RL is the key: the model learns to reason by practicing reasoning, receiving feedback, and improving.

### 🔗 WHAT IT LED TO

OpenAI o1 (2024) → Demonstrated reasoning via RL → Inspired o3 (2025, improved reasoning) → Inspired DeepSeek-R1 (2025, open-source reasoning via RL) → Established "reasoning models" as a new category → Influenced the design of all subsequent frontier models → Demonstrated that RL can teach models to think.

### ⚠️ LIMITATIONS AND CRITICISMS

- Compute Cost: o1 generates hundreds or thousands of tokens per problem. The compute cost is 10-100x higher than a standard LLM. The latency is high. The energy consumption is staggering.

- Opacity: The reasoning traces are long and complex. It is difficult to verify that the model's reasoning is correct. The model can arrive at the right answer through incorrect reasoning (or the wrong answer through correct reasoning).

- No Formal Verification: The model's reasoning is not formally verified. It is not a proof. It is a plausible argument. The model can make subtle errors that are hard to detect.

- Task-Specific: o1 excels at tasks with clear right/wrong answers (math, code, science). It is less effective on open-ended tasks (creative writing, ethical reasoning) where there is no single correct answer.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you're learning to solve math problems. Your teacher gives you a problem. You try to solve it. You get it wrong. The teacher says "wrong." You try again. You get it right. The teacher says "right!" You try another problem. You get it wrong. You try a different approach. You get it right. The teacher says "right!"

You do this thousands of times. You try problems. You get feedback. You adjust. You get better. You learn which approaches work and which don't. You learn to check your work. You learn to try alternative approaches. You learn to reason.

That's how o1 was trained. The model tries to solve a problem. It gets feedback (right or wrong). It adjusts. It tries again. It does this millions of times. It learns to reason. Not by memorizing answers. By practicing thinking.

The model is the student. The problems are the homework. The feedback is the teacher. The millions of practice problems are the school year. And at the end of the year, the student can solve problems they've never seen before. Because they learned how to think.

## SECTION: PAPER 4: DEEPSEEK-R1 — THE MODEL THAT TAUGHT ITSELF TO THINK

### 📄 THE BASICS

Full Title: DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning

### Authors: DeepSeek-AI

### Year: 2025

### Venue: arXiv preprint

One-Sentence Summary: This paper introduced DeepSeek-R1, a reasoning model trained with pure reinforcement learning (no supervised reasoning data), where the model discovers reasoning strategies on its own through trial and error, achieving performance comparable to OpenAI o1 on math, code, and science benchmarks.

### 📖 THE STORY

In January 2025, a small Chinese AI lab called DeepSeek published a paper that shocked the world.

The paper was about DeepSeek-R1, a reasoning model. The results were comparable to OpenAI o1: 79.8% on AIME, 96.3% on MATH-500, 89th percentile on Codeforces. The model could reason at the level of a national math olympiad medalist.

But the shocking part was not the results. The shocking part was the training method.

OpenAI o1 was trained with RL, but it used supervised data to bootstrap the reasoning. The model was first fine-tuned on human-written reasoning traces (chain-of-thought examples), then further trained with RL.

DeepSeek-R1 was trained with pure RL. No supervised reasoning data. No human-written chain-of-thought examples. No demonstrations. Just the base model (DeepSeek-V3), a set of problems, and a reward signal (correct answer = +1, incorrect answer = 0).

The model was given a problem. It generated a reasoning trace. The answer was checked. If correct, the model was rewarded. If incorrect, the model was not rewarded. The model was updated. It tried again. And again. And again.

Over millions of iterations, the model discovered reasoning strategies on its own. It learned to decompose problems. It learned to compute intermediate results. It learned to check its work. It learned to backtrack from dead ends. It learned to try alternative approaches. It learned to reason.

Nobody taught it. Nobody showed it examples. Nobody wrote reasoning traces for it to imitate. It figured it out by itself, through trial and error.

### The paper included examples of the model's emergent reasoning behaviors:

- Self-verification: The model would solve a problem, then verify its answer by substituting it back into the original equation. "Let me check: if x = 2, then 2² - 5(2) + 6 = 4 - 10 + 6 = 0. ✓"

- Backtracking: The model would try an approach, realize it was a dead end, and try a different approach. "Hmm, this approach doesn't seem to work. Let me try a different method."

- Case analysis: The model would break a problem into cases and solve each case separately. "Let me consider two cases: x > 0 and x < 0."

- Reflection: The model would reflect on its reasoning and identify errors. "Wait, I think I made a mistake in the previous step. Let me redo it."

These behaviors were not programmed. They were not demonstrated. They emerged from the RL training. The model discovered them because they were useful: they led to correct answers, which led to rewards.

The "DeepSeek moment" was a paradigm shift. It proved that reasoning could be learned through pure RL, without any supervised data. It proved that the US-China AI gap was smaller than many assumed. And it proved that the "more compute = better" paradigm was not the only path forward. A small lab, with a clever training method, could achieve results comparable to the largest labs in the world.

Analogy 1: The Child Who Learns to Walk.

- Supervised learning is like teaching a child to walk by showing them videos of people walking. The child watches the videos, imitates the movements, and learns to walk. The child learns from examples.

- DeepSeek-R1 is like a child who learns to walk by trying to walk. The child stands up. They fall down. They stand up again. They take a step. They fall down. They stand up again. They take two steps. They fall down. Over time, they learn to balance, to coordinate their legs, to walk. Nobody showed them videos. Nobody demonstrated the movements. They figured it out by trying, falling, and trying again.

- The falling is the incorrect answer. The standing up is the next attempt. The walking is the correct answer. The reward is the ability to walk. The child learns by doing.

Analogy 2: The Scientist Who Discovers a Law.

- Supervised learning is like a student who reads a textbook and learns Newton's laws. The student memorizes F = ma. They can apply the formula. But they don't understand why it's true. They learned from an example.

- DeepSeek-R1 is like Newton himself. Newton didn't read a textbook. He observed the world. He conducted experiments. He made hypotheses. He tested them. He made mistakes. He corrected them. He discovered F = ma by himself, through trial and error. Nobody taught him. He figured it out.

- The observations are the problems. The hypotheses are the reasoning traces. The experiments are the answer checks. The corrections are the RL updates. The discovery is the learned reasoning strategy. The scientist learns by discovering.

📝 TL;DR: DeepSeek-R1 is a reasoning model trained with pure reinforcement learning—no supervised reasoning data, no human demonstrations. The model discovers reasoning strategies on its own through trial and error: self-verification, backtracking, case analysis, reflection. It achieves performance comparable to OpenAI o1 (AIME: 79.8%, MATH-500: 96.3%). The "DeepSeek moment" proved that reasoning can be learned through pure RL, and that a small lab can achieve frontier results.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through DeepSeek-R1's pure RL training.

### The Setup:

- Base model: DeepSeek-V3 (671B MoE, 37B active parameters).

- Training data: 10,000 math problems (no reasoning traces, just problems and answers).

- Reward: +1 for correct answer, 0 for incorrect answer.

- Algorithm: GRPO (Group Relative Policy Optimization, a variant of PPO).

Step 1: Generate a group of reasoning traces.

- Problem: "Solve for x: x² - 5x + 6 = 0"

- The model generates G = 8 reasoning traces (a "group"):

- Trace 1: "x² - 5x + 6 = (x-2)(x-3) = 0. x = 2 or x = 3." → Correct. Reward: +1.

- Trace 2: "Using the quadratic formula: x = (5 ± √(25-24))/2 = (5 ± 1)/2. x = 3 or x = 2." → Correct. Reward: +1.

- Trace 3: "x² - 5x + 6 = 0. x = 5 ± √6. x ≈ 7.45 or x ≈ 2.55." → Incorrect. Reward: 0.

- Trace 4: "I need to factor x² - 5x + 6. The factors of 6 are 1×6 and 2×3. I need the pair that adds to -5. That's -2 and -3. So (x-2)(x-3) = 0. x = 2 or x = 3." → Correct. Reward: +1.

- Trace 5: "x² - 5x + 6 = 0. x = 1 or x = 6." → Incorrect. Reward: 0.

- Trace 6: "Let me try x = 2: 4 - 10 + 6 = 0. ✓ Let me try x = 3: 9 - 15 + 6 = 0. ✓ So x = 2 or x = 3." → Correct. Reward: +1.

- Trace 7: "x² - 5x + 6 = 0. Completing the square: (x - 2.5)² = 0.25. x - 2.5 = ±0.5. x = 3 or x = 2." → Correct. Reward: +1.

- Trace 8: "x² - 5x + 6 = 0. x = -2 or x = -3." → Incorrect. Reward: 0.

Step 2: Compute group-relative advantages.

- Group mean reward: (1+1+0+1+0+1+1+0) / 8 = 5/8 = 0.625.

- Advantage for Trace 1: 1 - 0.625 = +0.375 (above average → increase probability).

- Advantage for Trace 3: 0 - 0.625 = -0.625 (below average → decrease probability).

- Advantage for Trace 4: 1 - 0.625 = +0.375 (above average → increase probability).

- Advantage for Trace 5: 0 - 0.625 = -0.625 (below average → decrease probability).

Step 3: Update the model.

- Increase the probability of Traces 1, 2, 4, 6, 7 (correct, above-average reward).

- Decrease the probability of Traces 3, 5, 8 (incorrect, below-average reward).

- The model learns: factoring and the quadratic formula lead to correct answers. Guessing and sign errors lead to incorrect answers.

Step 4: Repeat (millions of iterations).

- Over millions of problems, the model learns reasoning strategies:

- Factoring is reliable for quadratic equations.

- The quadratic formula is a universal fallback.

- Verification (substituting the answer back) catches errors.

- Completing the square is an alternative approach.

- Guessing is unreliable.

The Result: The model discovered reasoning strategies through pure RL. No human showed it how to factor. No human showed it the quadratic formula. No human showed it how to verify. It discovered these strategies because they led to correct answers, which led to rewards. The model taught itself to think.

See? It's just generation, evaluation, and policy gradient updates. The math is simple. The IDEA that a model can discover reasoning strategies through pure trial and error is what's brilliant.

### 📊 KEY RESULTS

### 💡 WHY SHOULD YOU CARE?

DeepSeek-R1 proved that reasoning can be learned through pure RL, without any supervised data. This is a profound result. It means that reasoning is not a capability that must be taught. It is a capability that can be discovered. The model doesn't need to imitate human reasoning. It can find its own reasoning strategies, through trial and error.

DeepSeek-R1 also proved that a small lab can achieve frontier results. The training cost was estimated at $5.6 million, compared to $100M+ for comparable models. The "DeepSeek moment" showed that the AI race is not just about compute. It's about ideas. And ideas are cheap.

### 🔗 WHAT IT LED TO

DeepSeek-R1 (2025) → Proved pure RL reasoning is possible → Open-sourced the model and training method → Inspired a wave of open-source reasoning models → Challenged the "more compute = better" paradigm → Demonstrated that small labs can achieve frontier results → Influenced the design of subsequent reasoning models.

### ⚠️ LIMITATIONS AND CRITICISMS

- Compute Cost: Like o1, R1 generates long reasoning traces. The compute cost per inference is high. The latency is high.

- Language Mixing: R1 sometimes mixes Chinese and English in its reasoning traces, even when the prompt is in English. This is a training artifact.

- Readability: The reasoning traces are long and sometimes difficult to follow. The model's "thinking" is not always transparent.

- No Formal Verification: Like o1, R1's reasoning is not formally verified. The model can arrive at the right answer through incorrect reasoning.

- Generalization: R1 was trained primarily on math and code problems. Its reasoning capabilities on other domains (law, medicine, ethics) are less well-developed.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you're a baby learning to walk. Nobody shows you how to walk. Nobody gives you a manual. Nobody says "first, lift your left foot, then shift your weight, then lift your right foot." You just try. You stand up. You fall. You stand up. You take a step. You fall. You stand up. You take two steps. You fall.

You do this hundreds of times. Thousands of times. You learn from each fall. You adjust. You get better. Eventually, you walk. Nobody taught you. You taught yourself. By trying. By falling. By trying again.

DeepSeek-R1 is the baby. The math problems are the attempts to walk. The wrong answers are the falls. The right answers are the successful steps. The model tries. It falls. It tries again. It gets better. Eventually, it reasons. Nobody taught it. It taught itself. By trying. By failing. By trying again.

That's pure RL. No teacher. No examples. No demonstrations. Just practice. Just feedback. Just learning by doing. And it works. The baby walks. The model reasons. Both figured it out by themselves.

## SECTION: CHAPTER SUMMARY AND CONNECTIONS

In this chapter, we explored the reasoning revolution: how machines learned to think.

We started with chain-of-thought prompting, the three-word trick that changed everything. "Let's think step by step." No fine-tuning. No new architecture. No additional training. Just three words. The model decomposed problems, computed intermediate results, and tracked state. GSM8K jumped from 18% to 79%. The technique was trivial. The impact was transformative.

We explored Tree of Thoughts, the framework that turned reasoning into search. The model generated multiple reasoning paths, evaluated them, and selected the best one. It explored. It backtracked. It pruned dead ends. On the Game of 24, performance jumped from 4% to 74%. Reasoning is search.

We discovered OpenAI o1, the model that learned to reason through reinforcement learning. It generated long chains of thought, explored multiple approaches, evaluated its own steps, and corrected its mistakes. It achieved human-level performance on olympiad-level math, competitive programming, and PhD-level science. The model learned to reason by practicing reasoning.

We encountered DeepSeek-R1, the model that taught itself to think. Trained with pure RL—no supervised data, no human demonstrations—the model discovered reasoning strategies on its own: self-verification, backtracking, case analysis, reflection. It achieved performance comparable to o1. The "DeepSeek moment" proved that reasoning can be discovered, not just taught.

Together, these papers transformed language models from pattern matchers into thinkers. They showed that reasoning is not a fixed capability that emerges at a certain scale. It is a skill that can be prompted, searched, practiced, and discovered. And they showed that the path to reasoning is not just more data or more parameters. It is better training: training that rewards thinking, not just predicting.

But reasoning is expensive. A model that "thinks" generates hundreds or thousands of tokens before answering. The compute cost is enormous. The latency is high. The energy consumption is staggering. How do we make reasoning models smaller, faster, and cheaper?

In the next chapter, Chapter 30: Making AI Efficient, we will explore the efficiency revolution. We will see how knowledge distillation transfers knowledge from large models to small models. We will see how LoRA enables fine-tuning with a fraction of the parameters. We will see how quantization compresses models from 16-bit to 4-bit. And we will see how these techniques make AI accessible to everyone.

The machines can think. Now, let's make them affordable.

