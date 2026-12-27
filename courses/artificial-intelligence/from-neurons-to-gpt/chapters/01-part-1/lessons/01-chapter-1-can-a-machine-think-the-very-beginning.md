---
lesson_id: FROM-NEURONS-TO-GPT-CH01-L01
title: "Can a Machine Think? — The Very Beginning"
chapter_id: FROM-NEURONS-TO-GPT-CH01
course_id: FROM-NEURONS-TO-GPT
status: published
published: true
difficulty: "beginner"
estimated_minutes: 20
order: 1
tags: "from-neurons-to-gpt"
original_slug: "chapter-1-can-a-machine-think-the-very-beginning"
---

**Summary.** Imagine it is the summer of 1958. The United States is riding a wave of post-war economic boom. The space race is just getting started, and the public is absolutely intoxicated by the promise of tomorrow’s technology. Scientists are the new rock stars.
**Prerequisites.** None recorded.

---

# Can a Machine Think? — The Very Beginning

## SECTION 1: CHAPTER OPENING HOOK

Imagine it is the summer of 1958. The United States is riding a wave of post-war economic boom. The space race is just getting started, and the public is absolutely intoxicated by the promise of tomorrow’s technology. Scientists are the new rock stars.

Into this atmosphere of boundless optimism, the New York Times publishes a headline that reads:

"NAVY REVEALS ELECTRONIC BRAIN EMBRYO: EXPECTS ROBOT TO WALK, TALK, SEE, WRITE, REPRODUCE ITSELF AND BE CONSCIOUS OF ITS EXISTENCE."

The "electronic brain embryo" was a massive, room-sized machine built by a young, charismatic psychologist named Frank Rosenblatt. It had a camera for an eye and a bank of 20x20 photocells. But it wasn’t programmed with a list of rules. Instead, it was designed to learn. If you showed it a picture of a triangle, it would adjust its own internal wiring until it recognized triangles.

The press went wild. The Navy threw money at it. Scientists declared that within a decade, machines would be translating languages, curing diseases, and perhaps even achieving consciousness.

And then... it failed.

The machine couldn't even reliably tell the difference between a left-pointing triangle and a right-pointing triangle. The funding dried up. The journalists went home. The "electronic brain" was eventually relegated to a museum. This failure triggered the first great "AI Winter"—a period where the hype outpaced the reality, and the field of artificial intelligence was plunged into a decades-long ice age.

But the idea didn't die. It just went to sleep.

This chapter is the story of the very first sparks of that idea. We are going to travel back to the 1940s and 1950s to look at the very first mathematical models of a brain cell, and the first physical machine that could actually learn from its mistakes.

## SECTION 2: THE PROBLEM

To understand why the papers in this chapter were so revolutionary, we need to understand what computing looked like before them.

Before the 1940s, computers didn't "think." They calculated. If you wanted a computer to sort a list of names alphabetically, you had to write a precise, step-by-step set of instructions (an algorithm) telling it exactly how to compare the first letter of each name, swap them if they were out of order, and move down the list.

This approach is called Symbolic AI (or sometimes "Good Old-Fashioned AI"). The philosophy was simple: human intelligence is just the manipulation of symbols according to logical rules. Therefore, if we can write enough logical rules, the machine will be intelligent.

Imagine trying to write a traditional computer program to recognize a photograph of a chair using this old method. You would have to write rules like:

- If the object has four legs AND a flat surface AND a backrest, it is a chair.

But what if it's a stool with no backrest? What if it's a beanbag chair with no legs? What if the lighting makes the chair look like a dark blob? The rule-based approach collapses under the messy, noisy reality of the physical world. You simply cannot write a rule for every possible variation of every object in the universe. The number of rules required would be infinite.

The pioneers we are about to meet realized a profound truth: We shouldn't program the machine with the rules. We should program the machine to figure out the rules itself by looking at examples.

Instead of telling the computer what a chair is, we show it a thousand pictures of chairs and a thousand pictures of non-chairs, and we let it adjust its own internal math until it can tell them apart. This shift—from programming logic to learning from data—is the single most important pivot in the history of computer science. And it started right here.

## SECTION: PAPER 1: THE FIRST ARTIFICIAL NEURON

### 📄 THE BASICS

### Full Title: A Logical Calculus of the Ideas Immanent in Nervous Activity

### Authors: Warren S. McCulloch and Walter Pitts

### Year: 1943

### Venue: Bulletin of Mathematical Biophysics

One-Sentence Summary: This paper introduced the first mathematical model of an artificial neuron, proving that networks of simple, binary logic gates could theoretically compute any logical function.

### 📖 THE STORY

The story of this paper is one of the most fascinating in the history of science, because it brings together two incredibly different people.

Warren McCulloch was a neurophysiologist in his 40s. He was a brilliant, eccentric, chain-smoking philosopher-scientist who had failed his medical boards and was fascinated by how the actual physical brain worked.

Walter Pitts was a teenage runaway. He had been abused as a child, homeless, and entirely self-taught. He would sleep in the local library, teaching himself Greek, Latin, and advanced mathematics. When McCulloch met Pitts, he recognized a once-in-a-generation genius. Pitts became McCulloch's live-in protégé.

Their "aha" moment came when they looked at biological neurons. A biological neuron fires an electrical spike (an action potential) only when it receives enough stimulation from other neurons. McCulloch and Pitts realized that this "all-or-nothing" firing was exactly like the binary logic (1s and 0s, True and False) used in computer circuits.

They sat down and proved mathematically that if you connect simple, binary "artificial neurons" together, the network could compute any logical proposition. They essentially proved that a network of artificial brain cells could, in theory, do anything a digital computer could do.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

Imagine this: You are a bouncer at an exclusive nightclub. Your job is to decide whether to let each person in. You don't just make a random guess; you look at a few specific factors.

### Factor 1: Is the person on the guest list?

### Factor 2: Are they dressed nicely?

### Factor 3: Do they look like they've had too much to drink already?

You don't weigh all these factors equally. Being on the guest list is very important. Dressing nicely is somewhat important. Looking drunk is a dealbreaker. In math terms, you assign a weight (importance) to each factor.

### Let's say:

- Guest list weight = 5

- Nice clothes weight = 2

- Drunk weight = -10 (A negative weight means it actively pushes you toward rejecting them)

Now, you look at a specific person. They are on the guest list (1), they are dressed nicely (1), but they look a bit drunk (1).

### You multiply the input (1 or 0) by the weight:

- Guest list: 1 × 5 = 5

- Nice clothes: 1 × 2 = 2

- Drunk: 1 × -10 = -10

You add them all up: 5 + 2 - 10 = -3.

Finally, you have a threshold (a minimum score required to let them in). Let's say your threshold is 4.

### Since -3 is less than 4, you don't let them in. The neuron does not "fire."

This is exactly what a McCulloch-Pitts neuron does. It takes inputs, multiplies them by weights, sums them up, and compares the sum to a threshold. If the sum is higher than the threshold, the output is 1 (fire). If it's lower, the output is 0 (don't fire).

Here is a second analogy to lock this in. Imagine you are a voter deciding on a new law. You listen to three pundits. You trust Pundit A a lot (high weight), you kind of trust Pundit B (medium weight), and you actively distrust Pundit C (negative weight). You add up their arguments. If the total "trust score" crosses your personal threshold of belief, you vote "Yes" (1). Otherwise, you vote "No" (0).

📝 TL;DR: An artificial neuron takes in numbers (inputs), multiplies them by importance scores (weights), adds them up, and outputs a 1 or a 0 depending on whether the total crosses a specific threshold. It is the mathematical equivalent of a bouncer or a voter.

### 🔢 NUMERICAL WALKTHROUGH

Let's build a tiny McCulloch-Pitts neuron to decide: "Should I wear a coat today?"

### We have two inputs:

- Is it cold outside? (Input 1)

- Is it raining? (Input 2)

### Let's assign our weights based on how much we care:

- Weight for Cold (W1) = 3 (It's the main reason we wear a coat)

- Weight for Rain (W2) = 2 (We also wear a coat for rain, but slightly less important)

Our Threshold = 3. (We need a total score of at least 3 to decide to wear the coat).

Scenario A: It is cold (1), but not raining (0).

- Step 1: Multiply inputs by weights.

- Cold: 1 × 3 = 3

- Rain: 0 × 2 = 0

- Step 2: Add them up.

- 3 + 0 = 3

- Step 3: Compare to threshold.

- Is 3 >= 3? Yes.

- Output: 1 (Wear the coat).

Scenario B: It is not cold (0), but it is raining (1).

- Step 1: Multiply inputs by weights.

- Cold: 0 × 3 = 0

- Rain: 1 × 2 = 2

- Step 2: Add them up.

- 0 + 2 = 2

- Step 3: Compare to threshold.

- Is 2 >= 3? No.

- Output: 0 (Don't wear the coat).

See? It's just multiplication and addition. The math is incredibly simple. The IDEA is what's brilliant. They just proved that by wiring thousands of these simple math equations together, you could build a machine that computes logic.

### 📊 KEY RESULTS

This paper didn't build a robot. It didn't write code. It was purely a theoretical math paper. But it provided the absolute foundational blueprint for every neural network that would follow.

### 💡 WHY SHOULD YOU CARE?

Every single AI model in existence today—from the algorithm recommending your TikTok videos to the massive language model you are talking to right now—is made of billions of these exact mathematical units. The McCulloch-Pitts neuron is the atomic particle of artificial intelligence. Without this 1943 paper, there is no modern AI.

### 🔗 WHAT IT LED TO

McCulloch & Pitts (1943) → Inspired Frank Rosenblatt to build a physical version (The Perceptron, 1958) → Which led to Multi-Layer Perceptrons (1980s) → Which led to Deep Neural Networks (2012) → Which led to the Transformer architecture (2017) → Which led to ChatGPT (2022).

### ⚠️ LIMITATIONS AND CRITICISMS

The biggest limitation of the McCulloch-Pitts model is that the weights are hardcoded. The creators had to manually calculate and set the weights to make the network perform a specific logic gate (like an AND gate). The machine didn't learn the weights; the humans did. It was a brain with fixed, unchangeable synapses. Furthermore, it was just a single neuron. It couldn't solve complex problems on its own.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

You know how you and your friends vote on where to go for lunch? You ask everyone their favorite place, and you add up the votes. If the pizza place gets enough votes, you go there. A McCulloch-Pitts neuron is exactly like that, but instead of friends, it uses numbers, and instead of lunch, it decides if a statement is True or False.

## SECTION: PAPER 2: THE PERCEPTRON

### 📄 THE BASICS

Full Title: The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain

### Author: Frank Rosenblatt

### Year: 1958

### Venue: Psychological Review (Later expanded into a book in 1962)

One-Sentence Summary: This paper introduced the Perceptron, the first artificial neural network that could actually learn its own weights from data, rather than having them manually programmed by a human.

### 📖 THE STORY

If McCulloch and Pitts were the theorists, Frank Rosenblatt was the showman. A psychologist at the Cornell Aeronautical Laboratory, Rosenblatt was brilliant, charismatic, and loved the spotlight. He read the McCulloch-Pitts paper and realized what was missing: a learning rule. He wanted to build a machine that didn't just compute logic, but actually learned from experience.

He built the "Mark I Perceptron." It was a massive, beautiful piece of hardware. It used a camera connected to a 20x20 grid of photocells (essentially a 400-pixel black-and-white image). The signals from the camera were fed into a box of physical potentiometers (little motorized dials) that acted as the "weights."

When the machine made a mistake, small motors would physically turn the dials to adjust the weights. You could actually hear the machine "thinking" and "learning" as the dials whirred and clicked.

Rosenblatt was a master of PR. He invited the press. He made bold claims. The New York Times ran the famous headline mentioned at the start of this chapter. The Navy funded him heavily. He was the golden boy of AI.

But his success attracted enemies. The most formidable was Marvin Minsky, a brilliant mathematician at MIT and a founding father of symbolic AI. Minsky believed that true intelligence required logic and reasoning, not just pattern matching. The rivalry between Rosenblatt's "connectionism" (learning from data) and Minsky's "symbolism" (programming logic) would define AI for the next 40 years.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

Rosenblatt took the McCulloch-Pitts neuron and gave it the ability to learn. He called this upgraded version the Perceptron.

Imagine this: You are trying to tune an old-school analog radio to a specific station. The signal is full of static. You turn the dial a little to the right. The static gets louder. You think, "Oops, wrong way." You turn it back to the left. The music gets clearer. You keep turning it left until the song is perfectly clear. You have just "learned" the right setting by minimizing the error (the static).

The Perceptron does exactly this with its weights.

### Here is the step-by-step process of how a Perceptron learns:

- Initialize: Start with random weights. (The radio dial is pointing in a random direction).

- Forward Pass: Feed an input into the neuron, multiply by the weights, sum it up, and get a prediction.

- Calculate Error: Compare the prediction to the actual correct answer.

- If Prediction = Correct Answer, Error = 0. (The music is clear).

- If Prediction is wrong (e.g., predicted 1, but actual is 0), Error = -1.

- If Prediction is wrong (e.g., predicted 0, but actual is 1), Error = +1.

- Update Weights (The Learning Rule): Adjust the weights to reduce the error.

- New Weight = Old Weight + (Error × Input)

Let's break down that update rule. If the neuron guessed 1, but the answer was 0 (Error = -1), and the input was a 1, the weight gets multiplied by -1, making it smaller. Next time, that input will have less influence. If the neuron guessed 0, but the answer was 1 (Error = +1), the weight gets bigger.

It is a beautifully simple feedback loop. Make a mistake, figure out which inputs caused the mistake, and turn their dials down. Get it right, and leave the dials alone.

📝 TL;DR: The Perceptron is a McCulloch-Pitts neuron that learns. It starts with random weights, makes a guess, checks if it's right, and if it's wrong, it tweaks its weights in the direction that would have made it right. It repeats this until it stops making mistakes.

### 🔢 NUMERICAL WALKTHROUGH

Let's train a Perceptron to learn the "Should I wear a coat?" rule from earlier. The rule is: Wear a coat (1) if it is cold (1) OR if it is raining (1).

### Setup:

- Input 1: Cold

- Input 2: Rain

- Target Output: 1 (Wear coat) if either is 1.

- Threshold: Let's set it at 0.5 for this example.

Step 1: Initialize with random weights. Let's say our random starting weights are:

- W1 (Cold) = 0.1

- W2 (Rain) = -0.2

Step 2: Show it the first example. It is Cold (1), Not Raining (0). Target = 1.

- Forward Pass: (1 × 0.1) + (0 × -0.2) = 0.1.

- Since 0.1 is less than our threshold of 0.5, the Perceptron predicts 0 (Don't wear coat).

- Calculate Error: Target (1) - Prediction (0) = +1. (It was wrong, it should have predicted higher).

- Update Weights: New Weight = Old Weight + (Error × Input)

- New W1 = 0.1 + (1 × 1) = 1.1

- New W2 = -0.2 + (1 × 0) = -0.2

Step 3: Show it the second example. Not Cold (0), Raining (1). Target = 1.

- Forward Pass: (0 × 1.1) + (1 × -0.2) = -0.2.

- Since -0.2 < 0.5, it predicts 0.

- Calculate Error: Target (1) - Prediction (0) = +1.

- Update Weights:

- New W1 = 1.1 + (1 × 0) = 1.1

- New W2 = -0.2 + (1 × 1) = 0.8

Step 4: Show it the third example. Not Cold (0), Not Raining (0). Target = 0.

- Forward Pass: (0 × 1.1) + (0 × 0.8) = 0.

- Since 0 < 0.5, it predicts 0.

- Calculate Error: Target (0) - Prediction (0) = 0. (It was right!)

- Update Weights: No change. W1 stays 1.1, W2 stays 0.8.

Look at the final weights: W1 = 1.1, W2 = 0.8. Both are positive and large. The machine has successfully learned that both cold and rain contribute to wearing a coat, entirely from looking at the examples. We didn't program it; it figured it out.

### 📊 KEY RESULTS

This means the model went from having random, useless weights to having perfect, logical weights, entirely through its own experience. In practical terms, this was the first time a computer acted like a student rather than a calculator.

### 💡 WHY SHOULD YOU CARE?

The Perceptron introduced the concept of machine learning. Before this, humans had to write every single rule for a computer. The Perceptron proved that a machine could look at data and write its own rules. Every time your spam filter learns to block a new type of email, or your phone's face unlock recognizes you after you get a haircut, it is using the direct descendant of the Perceptron's learning rule.

### 🔗 WHAT IT LED TO

Rosenblatt's Perceptron (1958) → Inspired researchers to stack multiple perceptrons into layers (Multi-Layer Perceptrons) → Which required a better learning rule, leading to Backpropagation (Chapter 2) → Which eventually led to the deep neural networks we use today.

### ⚠️ LIMITATIONS AND CRITICISMS

The Perceptron had a fatal, hidden flaw. It was only a single layer of neurons. Because of this, it could only solve problems that are "linearly separable."

Imagine trying to draw a single, straight line on a piece of paper to separate all the red dots from all the blue dots. If you can do it, a Perceptron can learn it. But what if the red dots are in the center, and the blue dots form a ring around them? You cannot draw a single straight line to separate them. A single-layer Perceptron completely fails at this.

The most famous example of this failure is the "XOR" logic gate. In 1969, Marvin Minsky and Seymour Papert published a book mathematically proving this limitation. The academic world reacted with horror. Funding vanished. Rosenblatt's reputation was destroyed (he tragically drowned in a sailing accident in 1971, before he could solve the problem). The Perceptron's limitation directly caused the first "AI Winter," freezing neural network research for over a decade.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

You know how you learn to ride a bike? At first, you wobble and fall (that's the random weights). But every time you fall, your brain says, "Oops, lean the other way next time" (that's the learning rule). After a few tries, you stop falling. The Perceptron was the first computer program that could "wobble and fall" and adjust itself until it got the right answer, instead of a human having to tell it exactly how to balance.

## SECTION: CHAPTER SUMMARY AND CONNECTIONS

In this chapter, we traveled back to the very dawn of artificial intelligence. We started with McCulloch and Pitts, who looked at the biological brain and realized they could replicate its basic "all-or-nothing" firing mechanism using simple binary logic. We saw how an artificial neuron is really just a mathematical bouncer, weighing evidence and making a yes-or-no decision.

Then, we met Frank Rosenblatt, who took that theoretical neuron and gave it the ability to learn. The Perceptron was a marvel of its time—a physical machine that could tune its own internal dials based on its mistakes. It proved that machines didn't need to be explicitly programmed with rules; they could learn the rules from data.

But we also saw the dark side of this early era. The Perceptron was just a single layer of neurons. It was fundamentally limited in what it could compute. When the brilliant mathematician Marvin Minsky exposed this limitation, it shattered the hype, killed the funding, and plunged AI into a dark age. The dream of the "electronic brain" seemed dead.

In the next chapter, we will see how a new generation of researchers solved the Perceptron's fatal flaw. They realized that to solve complex problems, you can't just have one layer of neurons; you need to stack them deep. But how do you train a network with multiple layers? How do you figure out which neuron in the deep layers caused the mistake? The answer was an elegant mathematical trick called Backpropagation, and it is the engine that powers almost all of modern AI.

The New York Times was wrong in 1958. The Perceptron was not going to walk, talk, or become conscious. But they were right about one thing: it was an embryo. And in the next chapter, we are going to watch it grow.

