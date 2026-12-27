---
lesson_id: FROM-NEURONS-TO-GPT-CH02-L10
title: "AlphaGo, AlphaZero, and the Mastery of Games"
chapter_id: FROM-NEURONS-TO-GPT-CH02
course_id: FROM-NEURONS-TO-GPT
status: published
published: true
difficulty: "beginner"
estimated_minutes: 32
order: 10
tags: "from-neurons-to-gpt"
original_slug: "chapter-22-alphago-alphazero-and-the-mastery-of-games"
---

**Summary.** On March 9, 2016, in a hotel ballroom in Seoul, South Korea, 200 million people watched a board game.
**Prerequisites.** None recorded.

---

# AlphaGo, AlphaZero, and the Mastery of Games

## SECTION 1: CHAPTER OPENING HOOK

On March 9, 2016, in a hotel ballroom in Seoul, South Korea, 200 million people watched a board game.

The game was Go. The players were Lee Sedol, the world's second-ranked human player, and AlphaGo, a computer program built by DeepMind. The match was broadcast live on television, streamed on YouTube, and covered by every major news outlet in the world. It was the most-watched board game match in human history.

Go is not like chess. Chess has 10^47 possible board positions. Go has 10^170. That's not a typo. That's a 1 followed by 170 zeros. More than the number of atoms in the observable universe. No computer can brute-force its way through the game tree. No algorithm can enumerate all possibilities. For decades, experts believed that Go was the one game that computers would never master. The game required intuition, creativity, and aesthetic judgment—qualities that machines supposedly didn't have.

In 1997, IBM's Deep Blue defeated Garry Kasparov at chess. The AI community celebrated, but the Go community shrugged. "Chess is a solved problem," they said. "Go is different. Go is art."

For 19 years, that was true. Computer Go programs were mediocre. They could beat amateurs, but they were no match for professionals. The gap seemed unbridgeable.

Then, on that March evening in Seoul, AlphaGo played Move 37.

It was the second game of the five-game match. AlphaGo had already won the first game, but the experts expected Lee Sedol to adapt and fight back. In the second game, on move 37, AlphaGo played a stone on the fifth line of the board—a move that no human professional would ever consider. The commentators gasped. The experts shook their heads. "That's a mistake," they said. "No human would play there."

But it wasn't a mistake. It was brilliant. Move 37 was a subtle, creative, deeply strategic move that set up a complex sequence of plays 20 moves later. It was the kind of move that a human genius might discover after years of study. AlphaGo discovered it in seconds.

Lee Sedol stared at the board. He left the room. He came back. He stared some more. He played on. He lost.

AlphaGo won the match 4-1. The world was stunned. A machine had defeated the best human at the world's most complex board game. Not by brute force. Not by enumeration. By intuition, creativity, and strategic depth.

The AI community had its "Sputnik moment." The world realized that AI was not just a research curiosity. It was a transformative technology. And reinforcement learning was at the heart of it.

This chapter is the story of that victory. We will explore AlphaGo, the system that combined neural networks with tree search to defeat Lee Sedol. We will explore AlphaGo Zero, the system that taught itself Go from scratch, with no human data, and became even stronger. And we will explore AlphaZero, the system that generalized to chess and shogi, mastering all three games with a single algorithm.

Let's play a game.

## SECTION 2: THE PROBLEM

Go is the oldest board game still played today. It was invented in China over 2,500 years ago. The rules are simple: two players take turns placing black and white stones on a 19×19 grid. You capture your opponent's stones by surrounding them. You win by controlling more territory.

The rules are simple. The strategy is not.

The fundamental challenge of Go is the branching factor. At each turn, a player can place a stone on any of the 361 intersections (minus occupied ones). The average branching factor is about 250. Compare this to chess, where the average branching factor is about 35.

This means that looking just 5 moves ahead in Go requires considering 250^5 ≈ 10^12 possible sequences. Looking 10 moves ahead requires 250^10 ≈ 10^24. Looking 20 moves ahead requires 250^20 ≈ 10^48. No computer can search that far.

Classical game-playing AI (like Deep Blue for chess) uses minimax search with alpha-beta pruning. You build a game tree, evaluate the leaf nodes, and propagate the values back up. Alpha-beta pruning eliminates branches that can't affect the final decision. This works for chess, where the branching factor is small enough. For Go, the tree is too vast. Even with aggressive pruning, you can't search deep enough.

The field needed a different approach. Instead of searching the entire tree, you needed to focus the search on the most promising branches. Instead of evaluating positions with hand-crafted features, you needed a neural network that could evaluate positions and predict moves.

This is what AlphaGo did. It combined two neural networks with Monte Carlo Tree Search:

- Policy Network: Predicts the probability of each move. "What would a professional play here?" This focuses the search on the most promising moves.

- Value Network: Predicts the winner from a given position. "Who is winning?" This evaluates positions without searching to the end of the game.

- Monte Carlo Tree Search (MCTS): Simulates many possible futures, guided by the policy and value networks. Balances exploration (trying new moves) and exploitation (repeating good moves).

The combination was devastating. The policy network narrowed the search from 250 moves to ~20 promising moves. The value network evaluated positions without searching to the end. MCTS explored the most promising lines deeply. The result: superhuman Go.

## SECTION: PAPER 1: ALPHAGO — THE VICTORY

### 📄 THE BASICS

### Full Title: Mastering the Game of Go with Deep Neural Networks and Tree Search

Authors: David Silver, Aja Huang, Chris J. Maddison, Arthur Guez, Laurent Sifre, George van den Driessche, Julian Schrittwieser, Ioannis Antonoglou, Veda Panneershelvam, Marc Lanctot, Sander Dieleman, Dominik Grewe, John Nham, Nal Kalchbrenner, Ilya Sutskever, Timothy Lillicrap, Madeleine Leach, Koray Kavukcuoglu, Thore Graepel, Demis Hassabis

### Year: 2016

### Venue: Nature

One-Sentence Summary: This paper introduced AlphaGo, a system that combines deep neural networks (policy and value networks) with Monte Carlo Tree Search to achieve superhuman performance at Go, defeating the European champion 5-0 and the world's second-ranked player Lee Sedol 4-1.

### 📖 THE STORY

David Silver was a researcher at DeepMind who had been working on reinforcement learning for over a decade. He was the lead on the AlphaGo project, a team of over 20 researchers and engineers. The project took three years, from 2013 to 2016.

The team faced a fundamental question: How do you train a neural network to play Go?

### The answer was a three-stage pipeline:

Stage 1: Supervised Learning (SL) Policy Network. Train a deep CNN on 30 million positions from expert human games (from the KGS Go server). The network learns to predict the expert's next move. Input: the board position. Output: the probability distribution over all 361 possible moves. The SL policy network achieved 57% accuracy (matching the expert's move), compared to 44% for the previous state-of-the-art.

Stage 2: Reinforcement Learning (RL) Policy Network. Take the SL policy network and improve it through self-play. The network plays millions of games against itself. After each game, the policy is updated using policy gradients: increase the probability of moves that led to wins, decrease the probability of moves that led to losses. The RL policy network improved from 57% to 64% accuracy.

Stage 3: Value Network. Train a separate deep CNN to predict the winner of a game from a given position. Input: the board position. Output: the probability of winning (+1 for win, -1 for loss). The value network is trained on 30 million positions from self-play games, with the game outcome as the label.

### Monte Carlo Tree Search (MCTS): At each turn, AlphaGo runs MCTS:

- Selection: Starting from the root, traverse the tree by selecting the child with the highest Upper Confidence Bound (UCB) score.

- Expansion: When a leaf node is reached, use the SL policy network to evaluate the position and add child nodes.

- Evaluation: Use the value network to evaluate the leaf position. Also run a fast "rollout" policy to simulate the game to the end.

- Backpropagation: Propagate the evaluation results back up the tree, updating the visit counts and win rates.

After 1,600 simulations (about 5 seconds of thinking), AlphaGo selects the move with the highest visit count.

Analogy 1: The Chess Grandmaster's Brain.

- The SL policy network is like the grandmaster's pattern recognition. They've seen thousands of games. They recognize familiar patterns and know the "standard" moves. "In this position, the standard move is here."

- The RL policy network is like the grandmaster's intuition, refined through years of practice. They've played thousands of games against themselves. They've discovered moves that go beyond the standard. "In this position, the best move is actually here, not the standard move."

- The value network is like the grandmaster's positional judgment. They look at the board and instantly know who's winning. "White is ahead by 2 points." They don't need to calculate to the end of the game.

- MCTS is like the grandmaster's calculation. They explore the most promising lines, evaluate the resulting positions, and choose the move that leads to the best outcome.

Analogy 2: The Military Strategist.

- The policy network is the strategist's "doctrine": the standard playbook of moves and formations. "In this situation, the standard response is to flank left."

- The value network is the strategist's "assessment": the overall evaluation of the battlefield. "We are winning on the eastern front but losing on the western front."

- MCTS is the strategist's "war game": simulating many possible futures, exploring different strategies, and choosing the one that leads to the best outcome. "If we attack here, the enemy will respond there, and we'll end up in this position. If we defend here, the enemy will attack there, and we'll end up in that position. The first option is better."

📝 TL;DR: AlphaGo combines three components: (1) a supervised learning policy network trained on 30M expert positions, (2) a reinforcement learning policy network improved through self-play, and (3) a value network that predicts the winner from any position. These are combined with Monte Carlo Tree Search, which simulates 1,600 possible futures per move. AlphaGo defeated the European champion 5-0 and Lee Sedol 4-1.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through a simplified MCTS step.

### The Setup:

- Current board position: s (simplified).

- Possible moves: A, B, C (3 moves, instead of 361).

- Policy network output: π(A|s) = 0.5, π(B|s) = 0.3, π(C|s) = 0.2.

- Value network output: V(s) = +0.6 (60% chance of winning).

- UCB exploration constant: c = 1.5.

Step 1: Initialize the tree.

- Root node: s. Visit count N(s) = 0.

- Children: A, B, C. Visit counts N(A) = N(B) = N(C) = 0.

Step 2: Selection (UCB).

- UCB(A) = Q(A) + c × √(ln(N(s)) / N(A))

- Since N(A) = 0, UCB(A) = ∞ (unvisited nodes are always selected first).

- Select move A.

Step 3: Expansion and Evaluation.

- Simulate the game after move A.

- Value network: V(s_A) = +0.7 (70% chance of winning after move A).

- Rollout: simulate to the end. Result: win (+1).

- Average evaluation: (0.7 + 1.0) / 2 = 0.85.

Step 4: Backpropagation.

- Update N(A) = 1, Q(A) = 0.85.

- Update N(s) = 1.

Step 5: Repeat (Simulation 2).

- UCB(B) = ∞ (unvisited). Select move B.

- V(s_B) = +0.4. Rollout: loss (-1). Average: (0.4 + (-1)) / 2 = -0.30.

- Update N(B) = 1, Q(B) = -0.30.

Step 6: Repeat (Simulation 3).

- UCB(C) = ∞ (unvisited). Select move C.

- V(s_C) = +0.5. Rollout: win (+1). Average: (0.5 + 1.0) / 2 = 0.75.

- Update N(C) = 1, Q(C) = 0.75.

Step 7: Repeat (Simulation 4).

- Now all nodes are visited. Compute UCB:

- UCB(A) = 0.85 + 1.5 × √(ln(3)/1) = 0.85 + 1.5 × 1.048 = 2.42

- UCB(B) = -0.30 + 1.5 × 1.048 = 1.27

- UCB(C) = 0.75 + 1.5 × 1.048 = 2.32

- Select move A (highest UCB).

Step 8: After 1,600 simulations.

- N(A) = 900, Q(A) = 0.82

- N(B) = 200, Q(B) = -0.15

- N(C) = 500, Q(C) = 0.71

- Selected move: A (highest visit count).

The Result: MCTS explored move A 900 times, move B 200 times, and move C 500 times. Move A had the highest average evaluation (0.82) and the highest visit count (900). AlphaGo plays move A.

See? It's just UCB, averaging, and counting. The math is simple. The IDEA of combining neural network guidance with tree search is what's brilliant.

### 📊 KEY RESULTS

### 💡 WHY SHOULD YOU CARE?

AlphaGo was the "Sputnik moment" of AI. It demonstrated that AI could master tasks previously thought to require human intuition and creativity. It inspired a wave of investment in AI research. It showed that the combination of neural networks and tree search was more powerful than either alone. And it proved that reinforcement learning could achieve superhuman performance in complex domains.

### 🔗 WHAT IT LED TO

AlphaGo (2016) → Defeated Lee Sedol → Inspired AlphaGo Zero (2017, no human data) → Inspired AlphaZero (2017, chess and shogi) → Inspired MuZero (2019, planning without rules) → Demonstrated the power of RL + tree search → Influenced AI investment and public perception.

### ⚠️ LIMITATIONS AND CRITICISMS

- Human Data Dependency: AlphaGo's SL policy network was trained on 30 million human expert positions. It required human knowledge to bootstrap.

- Game-Specific: AlphaGo was designed specifically for Go. It couldn't play chess or shogi without significant modifications.

- Computational Cost: AlphaGo required 1,920 CPUs and 280 GPUs. It was not accessible to typical researchers.

- No General Intelligence: AlphaGo was a specialist. It could play Go at superhuman level, but it couldn't hold a conversation, write an essay, or recognize a cat.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you're playing a board game against a really smart friend. Your friend has read every book about the game (policy network). Your friend has played millions of practice games (RL policy network). Your friend can look at the board and instantly know who's winning (value network). And your friend can imagine 1,600 different futures, exploring what happens if they make each possible move (MCTS).

Your friend combines all of this. They look at the board. Their instinct says "these 20 moves look promising." Their judgment says "this position favors me." Their imagination explores the 20 promising moves, simulating 1,600 futures. They pick the move that leads to the best outcome.

That's AlphaGo. It reads, it practices, it judges, and it imagines. And it beats the best human in the world.

## SECTION: PAPER 2: ALPHAGO ZERO — TEACHING YOURSELF

### 📄 THE BASICS

### Full Title: Mastering the Game of Go Without Human Knowledge

Authors: David Silver, Julian Schrittwieser, Karen Simonyan, Ioannis Antonoglou, Aja Huang, Arthur Guez, Thomas Hubert, Lucas Baker, Matthew Lai, Adrian Bolton, Yutian Chen, Timothy Lillicrap, Fan Hui, Laurent Sifre, George van den Driessche, Thore Graepel, Demis Hassabis

### Year: 2017

### Venue: Nature

One-Sentence Summary: This paper introduced AlphaGo Zero, a system that learns to play Go entirely from self-play, with no human data, no human features, and no human knowledge, surpassing all previous versions of AlphaGo within 40 days of training.

### 📖 THE STORY

AlphaGo had defeated Lee Sedol. But it had a philosophical limitation: it was trained on human data. The SL policy network learned from 30 million positions played by human experts. The system's knowledge was bounded by human knowledge. It could play like a human, but it couldn't surpass the limits of human understanding.

David Silver and his team asked a profound question: What if we remove all human knowledge? What if the system learns entirely from scratch, playing only against itself?

This was a radical idea. No human games. No human features. No human intuition. Just the rules of Go and a neural network. The system would start knowing nothing—literally nothing, just the rules—and teach itself to play through millions of games of self-play.

The result was AlphaGo Zero. And it was stunning.

AlphaGo Zero used a single neural network (instead of two separate networks). The network took the board position as input and output two things:

- Policy: The probability distribution over moves.

- Value: The probability of winning from this position.

### The network was trained entirely through self-play:

- Play a game against itself, using MCTS guided by the current network.

- At the end of the game, the winner is known (+1 or -1).

- Update the network: the policy should match the MCTS search probabilities, and the value should match the game outcome.

- Repeat.

No human data. No human features. No human knowledge. Just self-play and gradient descent.

### The results were extraordinary:

- After 3 days of training (4.9 million self-play games), AlphaGo Zero defeated AlphaGo Lee (the version that beat Lee Sedol) 100-0.

- After 40 days of training (29 million self-play games), AlphaGo Zero defeated AlphaGo Master (the strongest previous version) 100-0.

- AlphaGo Zero discovered new strategies that human players had never considered in 2,500 years of Go.

The system had surpassed human knowledge. It had not just matched human intuition; it had transcended it. It had discovered moves and strategies that no human had ever played, because no human had ever thought of them.

### 🔍 THE METHOD — EXPLATED IN DETAIL

### AlphaGo Zero has three key innovations:

### Single Neural Network: Instead of separate policy and value networks, AlphaGo Zero uses a single network with two output heads:

- Policy head: Outputs the probability distribution over moves (361 outputs + 1 for "pass").

- Value head: Outputs the probability of winning (scalar, -1 to +1).

The network is a deep residual network (ResNet, from Chapter 6) with 19 or 39 residual blocks.

### Self-Play Training: The network plays games against itself. At each move:

- Run MCTS, guided by the current network's policy and value outputs.

- MCTS produces a search probability distribution π (the visit counts normalized).

- Play the move sampled from π.

- At the end of the game, the winner z is known (+1 or -1).

- Loss: L = (z - v)² - π^T log(p) + c||θ||²

- (z - v)²: value loss (predicted winner vs. actual winner).

- -π^T log(p): policy loss (MCTS probabilities vs. network probabilities).

- c||θ||²: L2 regularization.

### No Human Features: AlphaGo used hand-crafted features (liberties, captures, ladders, etc.) in addition to the raw board. AlphaGo Zero uses only the raw board (17 planes: 8 for black stones, 8 for white stones, 1 for whose turn it is). No hand-crafted features. No human knowledge.

Analogy 1: The Prodigy Who Never Had a Teacher.

- AlphaGo is like a chess student who studied with a grandmaster for 10 years. They learned the grandmaster's strategies, openings, and endgames. They play like the grandmaster, but better.

- AlphaGo Zero is like a prodigy who was locked in a room with a chessboard and never had a teacher. They played against themselves, millions of times. They discovered strategies that no grandmaster ever taught them. They play unlike any human, because they learned from no human.

Analogy 2: The Evolution of Life.

- AlphaGo is like a species that evolved with guidance. A gardener pruned the branches, selected the best traits, and shaped the growth.

- AlphaGo Zero is like evolution without a gardener. No pruning. No selection. Just mutation (random exploration) and natural selection (win or lose). Over millions of generations, the species evolves to a form that no gardener would have designed. It's stranger, more creative, and more powerful than anything the gardener could have produced.

📝 TL;DR: AlphaGo Zero learns Go entirely from self-play, with no human data, no human features, and no human knowledge. A single neural network outputs both policy and value. The network plays millions of games against itself, guided by MCTS. After 40 days, it surpasses all previous versions of AlphaGo. It discovers strategies that humans never considered in 2,500 years.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through one self-play training step.

### The Setup:

- Board position: s (simplified).

- Network output: p = [0.4, 0.3, 0.2, 0.1] (policy for 4 moves), v = +0.6 (value).

- MCTS runs 1,600 simulations.

- MCTS visit counts: A=800, B=400, C=300, D=100.

- MCTS search probabilities: π = [0.50, 0.25, 0.19, 0.06].

- Game outcome: z = +1 (win).

Step 1: Compute policy loss.

- L_policy = -π^T log(p) = -(0.50×log(0.4) + 0.25×log(0.3) + 0.19×log(0.2) + 0.06×log(0.1))

- = -(0.50×(-0.916) + 0.25×(-1.204) + 0.19×(-1.609) + 0.06×(-2.303))

- = -(−0.458 − 0.301 − 0.306 − 0.138)

- = -(-1.203) = 1.203

Step 2: Compute value loss.

- L_value = (z - v)² = (1 - 0.6)² = (0.4)² = 0.16

Step 3: Total loss.

- L = L_value + L_policy + c||θ||²

- L = 0.16 + 1.203 + regularization ≈ 1.363

Step 4: Update the network.

- θ ← θ - lr × ∇_θ L

- The policy head adjusts to match the MCTS probabilities (increase p(A), decrease p(D)).

- The value head adjusts to predict the game outcome (increase v toward +1).

Step 5: Repeat.

- Play another game. Update again. After 29 million games, the network is superhuman.

The Result: The network's policy (p) is trained to match the MCTS search probabilities (π). The network's value (v) is trained to match the game outcome (z). Over millions of self-play games, the network learns to play Go at superhuman level, without ever seeing a human game.

See? It's just cross-entropy, squared error, and gradient descent. The math is simple. The IDEA of learning entirely from self-play is what's brilliant.

### 📊 KEY RESULTS

### 💡 WHY SHOULD YOU CARE?

AlphaGo Zero demonstrated that AI can surpass human knowledge. It didn't just match human intuition; it transcended it. It discovered strategies that humans had never considered in 2,500 years. This was a profound result: AI is not limited by human knowledge. It can discover new knowledge, new strategies, new understanding.

AlphaGo Zero also demonstrated the power of self-play. The system improved by playing against itself, getting better with every game. This is the same principle behind modern LLM training: the model generates outputs, evaluates them, and improves. Self-play is the engine of self-improvement.

### 🔗 WHAT IT LED TO

AlphaGo Zero (2017) → Demonstrated pure self-play → Inspired AlphaZero (2017, generalized to chess and shogi) → Inspired MuZero (2019, planning without knowing the rules) → Demonstrated the power of self-play → Influenced self-play training in LLMs (DeepSeek-R1, OpenAI o1).

### ⚠️ LIMITATIONS AND CRITICISMS

- Perfect Information Games Only: AlphaGo Zero works for games with perfect information (both players see the entire board). It doesn't work for games with hidden information (poker, StarCraft).

- Computational Cost: 40 days of training on 4 TPUs. Not accessible to typical researchers.

- Game-Specific: AlphaGo Zero was designed for Go. Generalizing to other domains requires significant modifications.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you're locked in a room with a Go board. You've never seen anyone play Go. You don't know any strategies. You only know the rules: put stones on the board, surround your opponent's stones, control more territory.

So you play against yourself. You play both sides. You try random moves. You lose. You try different moves. You win. You remember what worked. You play again. And again. And again.

After a million games, you're pretty good. After 10 million games, you're really good. After 29 million games, you're better than any human who has ever lived. And you discovered strategies that no human ever thought of, because you never learned from a human. You taught yourself.

That's AlphaGo Zero. No teacher. No textbooks. No human knowledge. Just a board, the rules, and 29 million games against itself.

## SECTION: PAPER 3: ALPHAZERO — ONE ALGORITHM, THREE GAMES

### 📄 THE BASICS

Full Title: Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm

Authors: David Silver, Thomas Hubert, Julian Schrittwieser, Ioannis Antonoglou, Matthew Lai, Arthur Guez, Marc Lanctot, Laurent Sifre, Dharshan Kumaran, Thore Graepel, Timothy Lillicrap, Karen Simonyan, Demis Hassabis

### Year: 2017

### Venue: Science

One-Sentence Summary: This paper introduced AlphaZero, a single reinforcement learning algorithm that mastered chess, shogi, and Go at superhuman level through self-play alone, defeating the world's strongest programs (Stockfish, Elmo, AlphaGo Zero) in each game.

### 📖 THE STORY

AlphaGo Zero had conquered Go. But it was still a specialist. It was designed for Go, with Go-specific features (the 19×19 board, the stone placement rules, the territory scoring).

David Silver and his team asked the ultimate question: Can a single algorithm master multiple games, without any game-specific knowledge?

The answer was AlphaZero. The system was almost identical to AlphaGo Zero, with two key changes:

- No game-specific features. The input is just the board state, encoded as a set of planes. No hand-crafted features for any game.

- No game-specific knowledge. The only input is the rules of the game: legal moves, win/loss conditions. No opening books. No endgame tables. No human strategies.

### AlphaZero was trained on three games:

- Chess: 8×8 board, 6 piece types, ~35 average branching factor.

- Shogi: 9×9 board, 8 piece types, ~80 average branching factor (captured pieces can be re-dropped).

- Go: 19×19 board, 1 piece type, ~250 average branching factor.

For each game, AlphaZero started from random play and trained through self-play. No human games. No human features. No human knowledge. Just the rules and self-play.

### The results were stunning:

- Chess: AlphaZero defeated Stockfish (the world's strongest chess engine, rated 3400+ Elo) in a 100-game match: 28 wins, 72 draws, 0 losses. Stockfish had been the dominant chess engine for a decade. AlphaZero defeated it without ever seeing a human chess game.

- Shogi: AlphaZero defeated Elmo (the world's strongest shogi engine) in a 100-game match: 90 wins, 8 losses, 2 draws.

- Go: AlphaZero defeated AlphaGo Zero (the version that beat Lee Sedol) in a 100-game match: 60 wins, 40 losses.

One algorithm. Three games. Superhuman performance in all three. No game-specific knowledge. No human data. Just self-play and gradient descent.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

### AlphaZero is essentially AlphaGo Zero generalized:

### Single Neural Network:

- Input: Board state encoded as a set of planes (e.g., for chess: 6 planes for white pieces, 6 for black pieces, 1 for whose turn, plus historical positions).

- Output: Policy (probability distribution over legal moves) + Value (probability of winning).

- Architecture: Deep ResNet (similar to AlphaGo Zero).

### Self-Play Training:

- Same as AlphaGo Zero: play games against itself, use MCTS to generate search probabilities, train the network to match the search probabilities and game outcomes.

### MCTS:

- Same as AlphaGo Zero: selection (UCB), expansion (policy network), evaluation (value network), backpropagation.

- 800 simulations per move (chess), 1600 (Go).

### Key Differences from AlphaGo:

- No SL policy network (no human data).

- No RL policy network (no separate RL stage).

- No hand-crafted features (no liberties, captures, ladders).

- No rollout policy (no fast simulation to the end of the game).

- Just one network, MCTS, and self-play.

Analogy 1: The Universal Student.

- AlphaGo is like a student who studied Go with a human teacher for 10 years. They know Go deeply, but they only know Go.

- AlphaZero is like a universal student who has never been taught any game. You give them the rules of chess. They play against themselves for 4 hours. They master chess. You give them the rules of Go. They play against themselves for 8 hours. They master Go. You give them the rules of shogi. They play against themselves for 12 hours. They master shogi.

- The student doesn't know any game-specific strategies. They just know how to learn. They apply the same learning algorithm to every game. And they master them all.

Analogy 2: The Evolution of Intelligence.

- AlphaGo is like a species that evolved in one specific environment (the Go board). It's perfectly adapted to that environment, but it can't survive anywhere else.

- AlphaZero is like a general intelligence that evolved to learn any environment. You put it in a chess environment, and it adapts. You put it in a Go environment, and it adapts. You put it in a shogi environment, and it adapts. It's not specialized. It's general.

📝 TL;DR: AlphaZero is a single RL algorithm that mastered chess, shogi, and Go through self-play alone. No human data. No game-specific features. No game-specific knowledge. Just the rules, a neural network, MCTS, and self-play. It defeated the world's strongest programs in all three games. One algorithm, three games, superhuman performance.

### 🔢 NUMERICAL WALKTHROUGH

Let's compare the training timelines of AlphaZero across three games.

### The Setup:

- Hardware: 4 TPUs (single machine).

- Training: Self-play + MCTS + gradient descent.

### Chess:

- Training time: 4 hours.

- Self-play games: ~44 million.

- MCTS simulations per move: 800.

- After 4 hours: Elo rating ~3400 (Stockfish level).

- After 9 hours: Elo rating ~3600 (superhuman).

### Shogi:

- Training time: 12 hours.

- Self-play games: ~24 million.

- MCTS simulations per move: 800.

- After 12 hours: surpasses Elmo (world's strongest shogi engine).

### Go:

- Training time: 8 hours.

- Self-play games: ~21 million.

- MCTS simulations per move: 1600.

- After 8 hours: surpasses AlphaGo Zero (3-day version).

### Comparison:

The Result: One algorithm, trained from scratch on three different games, achieved superhuman performance in all three. Chess took 4 hours. Shogi took 12 hours. Go took 8 hours. The differences reflect the complexity of each game (Go has the largest board, shogi has the most complex rules).

See? It's the same algorithm, the same training procedure, the same network architecture. The only difference is the rules of the game. The IDEA that a single algorithm can master any game is what's brilliant.

### 📊 KEY RESULTS

### 💡 WHY SHOULD YOU CARE?

AlphaZero demonstrated that a single, general algorithm can master multiple complex domains through self-play. This was a step toward general intelligence: an AI that can learn any task, not just one specific task. AlphaZero's approach—neural network + tree search + self-play—has influenced modern AI research, from MuZero (planning without knowing the rules) to DeepSeek-R1 (reasoning through self-play RL).

### 🔗 WHAT IT LED TO

AlphaZero (2017) → Demonstrated general game-playing → Inspired MuZero (2019, planning without rules) → Inspired self-play RL for LLMs (DeepSeek-R1, OpenAI o1) → Demonstrated the power of self-play + tree search → Influenced the design of modern reasoning models.

### ⚠️ LIMITATIONS AND CRITICISMS

- Perfect Information Only: AlphaZero works for games with perfect information. It doesn't work for poker, StarCraft, or real-world problems with hidden information.

- Discrete Actions Only: AlphaZero works for games with discrete actions. It doesn't handle continuous control (robotics, autonomous driving).

- Computational Cost: 4-12 hours on 4 TPUs per game. Not accessible to typical researchers.

- No Transfer Between Games: AlphaZero trains a separate network for each game. It doesn't transfer knowledge from chess to Go.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you have a really smart robot. You give it the rules of chess. It plays against itself for 4 hours. Now it's the best chess player in the world. You give it the rules of Go. It plays against itself for 8 hours. Now it's the best Go player in the world. You give it the rules of shogi. It plays against itself for 12 hours. Now it's the best shogi player in the world.

The robot never had a teacher. It never read a book. It never watched a human play. It just played against itself, millions of times, and got better with every game. And it used the exact same learning method for all three games.

That's AlphaZero. One robot. Three games. No teacher. Just practice. And it beats everyone.

## SECTION: CHAPTER SUMMARY AND CONNECTIONS

In this chapter, we explored the mastery of games: how reinforcement learning achieved superhuman performance in the world's most complex board games.

We started with AlphaGo, the system that combined neural networks with Monte Carlo Tree Search to defeat Lee Sedol at Go. The SL policy network learned from human expert games. The RL policy network improved through self-play. The value network evaluated positions. MCTS explored the most promising lines. The combination was devastating. Move 37 was a moment of machine creativity that stunned the world.

We explored AlphaGo Zero, the system that taught itself Go from scratch, with no human data, no human features, and no human knowledge. A single neural network, trained entirely through self-play, surpassed all previous versions of AlphaGo within 40 days. It discovered strategies that humans had never considered in 2,500 years. The machine had transcended human knowledge.

We discovered AlphaZero, the system that generalized to chess, shogi, and Go with a single algorithm. No game-specific features. No game-specific knowledge. Just the rules, a neural network, MCTS, and self-play. It defeated the world's strongest programs in all three games. One algorithm, three games, superhuman performance.

Together, these papers demonstrated the power of reinforcement learning combined with neural networks and tree search. They showed that AI could master tasks previously thought to require human intuition and creativity. They showed that self-play could produce knowledge that surpasses human understanding. And they showed that a single, general algorithm could master multiple complex domains.

But the most impactful application of RL was not games. It was alignment. The same principles that taught AlphaGo to play Go—trial and error, reward and punishment, policy optimization—were used to teach ChatGPT to be helpful, harmless, and honest.

In the next chapter, Chapter 23: RLHF — Aligning AI with Human Values, we will explore how reinforcement learning was used to align language models. We will understand the three-step process (SFT, reward model, PPO) that created ChatGPT. We will explore Constitutional AI, Anthropic's alternative to human feedback. And we will understand DPO, the technique that simplified the entire pipeline.

The machine beat the champion. Now, let's teach it to be good.

