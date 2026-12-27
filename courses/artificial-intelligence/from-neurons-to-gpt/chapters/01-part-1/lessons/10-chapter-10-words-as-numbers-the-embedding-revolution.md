---
lesson_id: FROM-NEURONS-TO-GPT-CH01-L10
title: "Words as Numbers — The Embedding Revolution"
chapter_id: FROM-NEURONS-TO-GPT-CH01
course_id: FROM-NEURONS-TO-GPT
status: published
published: true
difficulty: "beginner"
estimated_minutes: 37
order: 10
tags: "from-neurons-to-gpt"
original_slug: "chapter-10-words-as-numbers-the-embedding-revolution"
---

**Summary.** In 2013, a young researcher at Google named Tomas Mikolov published a paper that contained a single, magical equation:
**Prerequisites.** None recorded.

---

# Words as Numbers — The Embedding Revolution

## SECTION 1: CHAPTER OPENING HOOK

In 2013, a young researcher at Google named Tomas Mikolov published a paper that contained a single, magical equation:

### King − Man + Woman = Queen

It looked like a joke. It looked like something you'd scribble on a napkin at a bar. But it wasn't a joke. It was a mathematical proof that a machine had learned the meaning of words.

Here's what was happening. Mikolov had trained a neural network to predict words from their context. As a side effect, the network assigned each word in the English language a list of 300 numbers (a "vector"). These numbers weren't random. They encoded meaning. The vector for "King" was close to the vector for "Queen." The vector for "Paris" was close to the vector for "France." And if you took the vector for "King," subtracted the vector for "Man," and added the vector for "Woman," the result was closer to "Queen" than to any other word in the vocabulary.

The machine had never been told what a king was. It had never been told what a man or a woman was. It had simply read billions of sentences and noticed patterns. And from those patterns, it had learned that the relationship between "King" and "Man" is similar to the relationship between "Queen" and "Woman."

This was the birth of word embeddings. And it changed natural language processing forever.

Before embeddings, computers treated words as arbitrary symbols. The word "cat" was just a label, no different from "dog" or "democracy." There was no notion of similarity. No notion of meaning. After embeddings, words became points in a vast, multi-dimensional space, where distance encoded meaning and direction encoded relationships.

This chapter is the story of that revolution. We will explore Word2Vec, GloVe, FastText, and ELMo. We will see how machines learned to represent words as numbers, how they learned that "apple" and "orange" are similar but "apple" and "democracy" are not, and how they learned that the word "bank" means something different in "river bank" than in "bank account."

Let's turn words into geometry.

## SECTION 2: THE PROBLEM

To understand why word embeddings were so revolutionary, we need to understand how computers processed language before them.

The standard approach was the one-hot vector. Imagine you have a vocabulary of 50,000 words. Each word is represented as a vector of 50,000 zeros, with a single 1 in the position corresponding to that word.

- "Cat" = [0, 0, 1, 0, 0, ..., 0]

- "Dog" = [0, 0, 0, 1, 0, ..., 0]

- "Democracy" = [0, 0, 0, 0, 0, ..., 1]

This approach has a fatal flaw: every word is equally far from every other word. The distance between "cat" and "dog" is the same as the distance between "cat" and "democracy." The machine has no notion of similarity. It doesn't know that "cat" and "dog" are both animals, or that "Paris" and "London" are both cities.

This is called the curse of dimensionality. With 50,000 dimensions, the space is so vast and sparse that every word is essentially alone. There is no structure. No geometry. No meaning.

Furthermore, one-hot vectors are incredibly inefficient. To process a sentence of 20 words, you need a matrix of 20 × 50,000 = 1,000,000 numbers, 99.998% of which are zeros. It's like trying to describe a person's location on Earth by listing the distance to every single atom in the universe, instead of just giving their latitude and longitude.

The field needed a better representation. It needed a way to compress the meaning of a word into a small, dense vector of numbers, where similar words are close together and relationships are encoded as directions.

The first attempts at this came from neural language models. In 2003, Yoshua Bengio published a paper showing that a neural network could learn a distributed representation of words while predicting the next word in a sentence. But it was slow, complex, and difficult to scale.

Then, in 2013, Tomas Mikolov simplified everything. He showed that you didn't need a deep neural network. You didn't need backpropagation through time. You just needed a shallow network with a single hidden layer, trained on a massive corpus of text. The result was Word2Vec, and it was fast, simple, and devastatingly effective.

The embedding revolution had begun.

## SECTION: PAPER 1: WORD2VEC

### 📄 THE BASICS

### Full Title: Efficient Estimation of Word Representations in Vector Space

### Authors: Tomas Mikolov, Kai Chen, Greg Corrado, Jeffrey Dean

### Year: 2013

### Venue: International Conference on Learning Representations (ICLR) Workshop

One-Sentence Summary: This paper introduced Word2Vec, a shallow neural network that learns dense, low-dimensional word embeddings by predicting words from their context (Skip-gram) or predicting context from words (CBOW), enabling the famous "King − Man + Woman = Queen" analogy.

### 📖 THE STORY

Tomas Mikolov was a young Czech researcher with a talent for simplification. In 2010, he had published a landmark paper on using RNNs for language modeling. But RNNs were slow. They processed text one word at a time, making them difficult to train on massive datasets.

When Mikolov joined Google in 2012, he asked a radical question: Do we really need a deep, recurrent network to learn word meanings? What if we use the simplest possible network?

His answer was Word2Vec. Instead of a deep RNN, Word2Vec used a shallow network with just one hidden layer. Instead of processing entire sentences, it focused on a simple task: given a word, predict its neighbors (Skip-gram), or given the neighbors, predict the word (CBOW).

The key insight was that meaning is context. Words that appear in similar contexts have similar meanings. "Cat" and "dog" appear in similar sentences ("The ___ sat on the mat," "I petted the ___"). Therefore, their vectors should be similar. "Democracy" appears in very different sentences, so its vector should be far away.

When Mikolov published the paper in 2013, it was a sensation. Not because of the architecture (which was almost embarrassingly simple), but because of the results. The embeddings captured semantic relationships with stunning accuracy. "King − Man + Woman = Queen" became the most famous equation in NLP.

But the story has a bittersweet coda. Mikolov left Google for Facebook AI Research, where he continued to push the boundaries of NLP. In 2020, he was involved in a controversial incident that led to his departure from Facebook. His story is a reminder that genius and controversy often walk hand in hand. But his creation, Word2Vec, lives on in every modern language model.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

Word2Vec has two architectures: Skip-gram and CBOW (Continuous Bag of Words).

Skip-gram: Given a target word, predict the surrounding context words.

- Input: "apple"

- Output: "I," "ate," "an" (the words around "apple" in the sentence "I ate an apple")

CBOW: Given the surrounding context words, predict the target word.

- Input: "I," "ate," "an"

- Output: "apple"

### Both architectures use the same shallow network:

- Input layer: A one-hot vector representing the input word (or the average of the context words for CBOW).

- Hidden layer: A linear projection (matrix multiplication) that maps the one-hot vector to a dense embedding vector. This is the "embedding matrix."

- Output layer: A softmax classifier that predicts the probability of each word in the vocabulary.

The network is trained on billions of words. After training, the hidden layer weights (the embedding matrix) are extracted. Each row of this matrix is the embedding for a word.

The Softmax Bottleneck: Computing the softmax over a vocabulary of 50,000+ words is expensive. Word2Vec uses two tricks to speed it up:

- Hierarchical Softmax: Organizes the vocabulary into a binary tree, reducing the computation from O(V) to O(log V).

- Negative Sampling: Instead of updating all 50,000 output weights, only update a small sample of "negative" words (words that are NOT in the context). This reduces the computation dramatically.

Analogy 1: The Teacher and the Blank.

- CBOW is like a teacher who gives you a sentence with a blank: "I ate an ___." You have to guess the missing word ("apple"). You learn that "apple" is a word that fits in this context.

- Skip-gram is like a teacher who gives you a word ("apple") and asks you to guess the sentence it came from. You learn that "apple" is often surrounded by words like "ate," "fruit," and "pie."

Analogy 2: The Neighborhood Survey. Imagine you want to understand the character of different neighborhoods in a city. You don't study the houses directly. Instead, you survey the people who live there. If two neighborhoods have similar residents (similar context), they are similar neighborhoods. Word2Vec does the same thing with words. It doesn't study the words directly; it studies the words that surround them. Words with similar "neighbors" get similar embeddings.

📝 TL;DR: Word2Vec learns word embeddings by training a shallow neural network to predict words from their context (Skip-gram) or context from words (CBOW). The hidden layer weights become the word embeddings. Similar words (those that appear in similar contexts) end up with similar vectors. The result is a geometric representation of meaning where "King − Man + Woman = Queen."

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through a tiny Word2Vec example with actual numbers.

### The Setup:

- Vocabulary: ["cat", "dog", "apple", "democracy", "king"] (5 words).

- Embedding dimension: 3 (instead of 300, to keep it simple).

- Embedding matrix (W): 5 × 3 matrix. Each row is a word's embedding.

### Let's say the embedding matrix (after training) looks like this:

Step 1: Look up the embedding for "cat". The one-hot vector for "cat" is [1, 0, 0, 0, 0]. Multiplying this by the embedding matrix gives us the first row:

- Embedding("cat") = [0.8, 0.5, 0.1]

Step 2: Calculate cosine similarity between "cat" and "dog". Cosine similarity = (A · B) / (|A| × |B|)

- Dot product (A · B) = (0.8 × 0.7) + (0.5 × 0.6) + (0.1 × 0.2) = 0.56 + 0.30 + 0.02 = 0.88

- |A| = √(0.8² + 0.5² + 0.1²) = √(0.64 + 0.25 + 0.01) = √0.90 ≈ 0.949

- |B| = √(0.7² + 0.6² + 0.2²) = √(0.49 + 0.36 + 0.04) = √0.89 ≈ 0.943

- Cosine similarity = 0.88 / (0.949 × 0.943) ≈ 0.88 / 0.895 ≈ 0.983

Step 3: Calculate cosine similarity between "cat" and "democracy".

- Dot product = (0.8 × 0.3) + (0.5 × 0.8) + (0.1 × 0.4) = 0.24 + 0.40 + 0.04 = 0.68

- |democracy| = √(0.3² + 0.8² + 0.4²) = √(0.09 + 0.64 + 0.16) = √0.89 ≈ 0.943

- Cosine similarity = 0.68 / (0.949 × 0.943) ≈ 0.68 / 0.895 ≈ 0.760

The Result: "Cat" and "dog" have a cosine similarity of 0.983 (very similar). "Cat" and "democracy" have a cosine similarity of 0.760 (less similar). The geometry of the embedding space encodes meaning.

See? It's just multiplication, addition, and a square root. The math is simple. The IDEA that meaning is geometry is what's brilliant.

### 📊 KEY RESULTS

This means the model went from treating words as meaningless symbols to understanding that "Paris" is to "France" as "Tokyo" is to "Japan." In practical terms, it enabled a wave of NLP applications: sentiment analysis, document classification, recommendation systems, and more.

### 💡 WHY SHOULD YOU CARE?

Word2Vec is the foundation of modern NLP. Every language model that exists today—from BERT to GPT to ChatGPT—builds on the idea that words can be represented as dense vectors. If you have ever used a search engine that understands synonyms, a recommendation system that suggests similar products, or a chatbot that understands context, you have benefited from word embeddings.

### 🔗 WHAT IT LED TO

Word2Vec (2013) → Inspired GloVe (2014, global statistics) → Inspired FastText (2016, subwords) → Inspired ELMo (2018, contextual embeddings) → Inspired the embedding layers of BERT and GPT → Became the standard input representation for all modern NLP.

### ⚠️ LIMITATIONS AND CRITICISMS

- Static Embeddings: Each word has exactly one embedding, regardless of context. The word "bank" has the same vector in "river bank" and "bank account." This is a fundamental limitation.

- No Subword Information: Word2Vec treats words as atomic units. "Apple" and "apples" are completely different vectors. Rare words and misspellings are impossible to handle.

- Local Context Only: Skip-gram and CBOW only use a small window of context (e.g., 5 words). They miss global statistical patterns.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you have a giant map of a city, and every word in the English language gets a house on that map. Words that are similar (like "cat" and "dog") live next door to each other. Words that are different (like "cat" and "democracy") live in different neighborhoods. Word2Vec is the surveyor that figures out where each house goes, just by reading billions of sentences and noticing which words show up together.

## SECTION: PAPER 2: GLOVE — GLOBAL VECTORS

### 📄 THE BASICS

### Full Title: GloVe: Global Vectors for Word Representation

### Authors: Jeffrey Pennington, Richard Socher, Christopher D. Manning

### Year: 2014

### Venue: Conference on Empirical Methods in Natural Language Processing (EMNLP)

One-Sentence Summary: This paper introduced GloVe, a word embedding method that combines the local context window approach of Word2Vec with global co-occurrence statistics, training embeddings by factoring a word-word co-occurrence matrix.

### 📖 THE STORY

When Word2Vec was published, the Stanford NLP group—led by Christopher Manning, one of the most respected figures in the field—was impressed but skeptical.

Jeffrey Pennington, a PhD student in Manning's lab, noticed a fundamental limitation. Word2Vec learns from local context: it looks at a small window of words around each target word. It never sees the global statistics of the entire corpus. It doesn't know, for example, that the word "the" appears with almost every word, while "quantum" appears only with a specific set of words.

Pennington asked: What if we combine the best of both worlds? What if we use the global co-occurrence statistics (like traditional count-based methods) but train the embeddings with the efficiency of a neural network?

The result was GloVe (Global Vectors). Instead of predicting words from context, GloVe directly factorizes the word-word co-occurrence matrix. It counts how often each pair of words appears together in the entire corpus, and then trains embeddings such that the dot product of two word vectors approximates the logarithm of their co-occurrence count.

When GloVe was published in 2014, it achieved state-of-the-art results on word analogy tasks, outperforming Word2Vec. It was a beautiful synthesis of two traditions: the count-based methods of classical NLP and the prediction-based methods of neural networks.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

GloVe's core idea is to use the global co-occurrence matrix.

Step 1: Build the Co-occurrence Matrix. Count how often each pair of words appears together in a large corpus. For example, if "cat" and "dog" appear in the same context 500 times, the matrix entry X(cat, dog) = 500.

Step 2: Train the Embeddings. The goal is to learn word vectors w and context vectors w̃ such that:

- w_i · w̃_j ≈ log(X_ij)

In other words, the dot product of the word vector for "cat" and the context vector for "dog" should approximate the logarithm of how often "cat" and "dog" appear together.

Step 3: Weighted Least Squares. Not all co-occurrences are equally important. The word "the" appears with almost everything, so its co-occurrence counts are less informative. GloVe uses a weighting function f(X_ij) that down-weights very frequent and very rare co-occurrences.

### The loss function is:

- J = Σ f(X_ij) × (w_i · w̃_j + b_i + b̃_j − log X_ij)²

Where b_i and b̃_j are bias terms.

Analogy 1: The Census Taker vs. The Neighbor.

- Word2Vec is like a neighbor who only knows the people on their street. They can tell you that "cat" and "dog" are neighbors, but they don't know the demographics of the whole city.

- GloVe is like a census taker who has data on the entire city. They know that "cat" and "dog" appear together 500 times, and "cat" and "democracy" appear together 2 times. They use the global statistics to understand the relationships.

Analogy 2: The Library Catalog vs. The Reading Circle.

- Word2Vec is like a reading circle where people discuss the books they're currently reading. You learn local associations.

- GloVe is like a library catalog that records every book that has ever been checked out together. You learn global patterns: people who check out "Harry Potter" also check out "Lord of the Rings," but rarely check out "Quantum Mechanics."

📝 TL;DR: GloVe builds a global co-occurrence matrix (counting how often each pair of words appears together) and trains embeddings such that the dot product of two word vectors approximates the logarithm of their co-occurrence count. It combines the global statistics of count-based methods with the efficiency of neural networks.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through a tiny GloVe example.

### The Setup:

- Vocabulary: ["cat", "dog", "apple"] (3 words).

- Co-occurrence matrix X (symmetric, counts within a window of 2):

Step 1: Take the logarithm of the co-occurrence counts.

- log(X(cat, dog)) = log(50) ≈ 3.91

- log(X(cat, apple)) = log(2) ≈ 0.69

Step 2: Initialize random embeddings (2D for simplicity).

- w_cat = [0.5, 0.3], w̃_dog = [0.8, 0.6]

- w_cat = [0.5, 0.3], w̃_apple = [0.1, 0.9]

Step 3: Compute the dot products.

- w_cat · w̃_dog = (0.5 × 0.8) + (0.3 × 0.6) = 0.40 + 0.18 = 0.58

- w_cat · w̃_apple = (0.5 × 0.1) + (0.3 × 0.9) = 0.05 + 0.27 = 0.32

Step 4: Compute the loss for each pair.

- Loss(cat, dog) = (0.58 − 3.91)² = (−3.33)² = 11.09

- Loss(cat, apple) = (0.32 − 0.69)² = (−0.37)² = 0.14

Step 5: Update the embeddings via gradient descent. The embeddings are adjusted to reduce the loss. After many iterations:

- w_cat · w̃_dog → 3.91 (matching the log co-occurrence)

- w_cat · w̃_apple → 0.69

The Result: After training, the dot product of "cat" and "dog" is much larger than the dot product of "cat" and "apple," reflecting their co-occurrence statistics. The geometry of the embedding space encodes the global structure of the language.

See? It's just counting, logarithms, and dot products. The math is simple. The IDEA of using global statistics to train embeddings is what's brilliant.

### 📊 KEY RESULTS

This means the model went from capturing local context to capturing the global structure of the language. In practical terms, GloVe embeddings became the default choice for many NLP tasks, from sentiment analysis to question answering.

### 💡 WHY SHOULD YOU CARE?

GloVe is one of the most widely used pre-trained embeddings in NLP. If you have ever used a pre-trained embedding layer in a PyTorch or TensorFlow model, there is a good chance it was GloVe. It is the bridge between classical count-based NLP and modern neural NLP.

### 🔗 WHAT IT LED TO

GloVe (2014) → Became the default pre-trained embedding → Inspired further research into combining count-based and prediction-based methods → Its global statistics insight influenced the design of subword models (FastText) and contextual models (ELMo).

### ⚠️ LIMITATIONS AND CRITICISMS

- Static Embeddings: Like Word2Vec, GloVe assigns one embedding per word, regardless of context. "Bank" in "river bank" and "bank account" have the same vector.

- No Subword Information: GloVe treats words as atomic units. It cannot handle rare words, misspellings, or morphological variations.

- Memory Intensive: Building the co-occurrence matrix for a large vocabulary requires significant memory.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you are trying to figure out which words are friends. Word2Vec asks each word, "Who are your neighbors?" GloVe looks at the entire school yearbook and counts how many times each pair of words appears together. If "cat" and "dog" are in the same photo 500 times, they must be best friends. GloVe uses the yearbook to figure out the friendships.

## SECTION: PAPER 3: FASTTEXT — SUBWORD MAGIC

### 📄 THE BASICS

### Full Title: Enriching Word Vectors with Subword Information

### Authors: Piotr Bojanowski, Edouard Grave, Armand Joulin, Tomas Mikolov

### Year: 2016

### Venue: Transactions of the Association for Computational Linguistics (TACL)

One-Sentence Summary: This paper introduced FastText, an extension of Word2Vec that represents each word as a bag of character n-grams, enabling embeddings for rare words, misspellings, and morphologically rich languages.

### 📖 THE STORY

By 2016, Word2Vec and GloVe had become the standard word embeddings. But they had a glaring weakness: they treated words as atomic units.

The word "apple" was a single, indivisible token. The word "apples" was a completely different token. The word "pineapple" was yet another token. There was no connection between them. If the word "apple" appeared a million times in the training data, but "pineapple" appeared only once, the embedding for "pineapple" would be terrible.

### This was especially problematic for:

- Rare words: Words that appear infrequently have poor embeddings.

- Misspellings: "Aple" is not in the vocabulary, so it gets no embedding at all.

- Morphologically rich languages: In languages like Turkish or Finnish, a single root word can generate hundreds of forms through suffixes. Treating each form as a separate word is impossible.

Piotr Bojanowski and the team at FAIR (including Tomas Mikolov, who had moved from Google) asked: What if we break words into smaller pieces?

Their answer was FastText. Instead of treating "apple" as a single token, FastText breaks it into character n-grams: "<ap", "app", "ppl", "ple", "le>". The embedding for "apple" is the sum of the embeddings for its n-grams.

This simple change had a profound effect. Now, "apple," "apples," and "pineapple" all share the n-gram "app" and "ple." Their embeddings are automatically related. And if a new word like "applet" appears, FastText can still generate an embedding for it, because it has seen the n-grams "<ap", "app", "ppl", "let", "et>" before.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

FastText extends Word2Vec's Skip-gram model with subword information.

Step 1: Generate Character N-grams. For each word, generate all character n-grams of length 3 to 6. Special boundary symbols "<" and ">" are added to distinguish prefixes and suffixes.

- "apple" → {"<ap", "app", "ppl", "ple", "le>", "<app", "appl", "pple", "ple>", "<appl", "apple", "pple>"}

Step 2: Represent the Word as a Sum of N-gram Vectors. Each n-gram has its own embedding vector. The word embedding is the sum (or average) of its n-gram embeddings.

- Embedding("apple") = Σ Embedding(n-gram) for all n-grams in "apple"

Step 3: Train with Skip-gram. The training objective is the same as Word2Vec's Skip-gram: predict the context words given the target word. But now, the target word's representation is the sum of its n-gram embeddings.

Analogy 1: Lego Bricks.

- Word2Vec treats each word as a single, solid Lego piece. "Apple" is one piece. "Apples" is a different piece. "Pineapple" is yet another piece. They don't share any parts.

- FastText treats each word as a structure built from smaller Lego bricks (n-grams). "Apple" is built from bricks "<ap", "app", "ppl", "ple", "le>". "Apples" is built from "<ap", "app", "ppl", "ple", "les", "es>". They share most of their bricks. If you've seen "apple" and "apples," you can guess the meaning of "applet" because you recognize the shared bricks.

Analogy 2: The Phonetic Alphabet.

- Word2Vec is like learning to read by memorizing the shape of each whole word. "Cat" is a shape. "Cats" is a different shape. You have to memorize them separately.

- FastText is like learning phonics. You learn the sounds: "c," "a," "t," "s." Then you can sound out any word, even one you've never seen before. "Cats" is just "c" + "a" + "t" + "s." You don't need to memorize it; you can build it from the sounds you already know.

📝 TL;DR: FastText breaks each word into character n-grams (e.g., "apple" → "<ap", "app", "ppl", "ple", "le>") and represents the word as the sum of its n-gram embeddings. This allows the model to generate embeddings for rare words, misspellings, and morphologically rich languages, because shared n-grams create shared meaning.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through a tiny FastText example.

### The Setup:

- Word: "apple"

- N-grams (length 3-4, with boundaries): ["<ap", "app", "ppl", "ple", "le>", "<app", "appl", "pple", "ple>"]

- Let's use 3 n-grams for simplicity: ["<ap", "app", "ple"]

- Embedding dimension: 2.

Step 1: Look up the n-gram embeddings. Let's say the n-gram embedding matrix (after training) is:

Step 2: Sum the n-gram embeddings.

- Embedding("apple") = Embedding("<ap") + Embedding("app") + Embedding("ple")

- Embedding("apple") = [0.3, 0.1] + [0.5, 0.2] + [0.2, 0.4]

- Embedding("apple") = [1.0, 0.7]

Step 3: Compare with "apples".

- N-grams for "apples": ["<ap", "app", "ppl", "ple", "les", "es>"]

- Simplified: ["<ap", "app", "les"]

- Embedding("apples") = [0.3, 0.1] + [0.5, 0.2] + [0.1, 0.3] = [0.9, 0.6]

Step 4: Calculate cosine similarity.

- Dot product = (1.0 × 0.9) + (0.7 × 0.6) = 0.90 + 0.42 = 1.32

- |apple| = √(1.0² + 0.7²) = √1.49 ≈ 1.22

- |apples| = √(0.9² + 0.6²) = √1.17 ≈ 1.08

- Cosine similarity = 1.32 / (1.22 × 1.08) ≈ 1.32 / 1.32 ≈ 1.00

The Result: "Apple" and "apples" have a cosine similarity of nearly 1.0, because they share most of their n-grams. Word2Vec would have given them completely unrelated embeddings.

See? It's just addition and a square root. The math is simple. The IDEA of breaking words into subword pieces is what's brilliant.

### 📊 KEY RESULTS

This means the model went from being unable to handle unseen words to generating meaningful embeddings for any word, even if it had never seen it before. In practical terms, this made FastText the go-to embedding for multilingual NLP and noisy text (social media, user-generated content).

### 💡 WHY SHOULD YOU CARE?

FastText is the most widely used subword embedding model. It powers multilingual NLP systems, handles typos and misspellings gracefully, and provides embeddings for languages with complex morphology. If you have ever used a spell-checker, a multilingual chatbot, or a system that understands slang, FastText is likely working behind the scenes.

### 🔗 WHAT IT LED TO

FastText (2016) → Popularized subword embeddings → Inspired the Byte Pair Encoding (BPE) tokenization used in GPT and BERT → Influenced the design of modern multilingual models (mBERT, XLM-R) → Remains the default choice for subword embeddings in many NLP pipelines.

### ⚠️ LIMITATIONS AND CRITICISMS

- Static Embeddings: Like Word2Vec and GloVe, FastText assigns one embedding per word (or per n-gram), regardless of context.

- N-gram Explosion: The number of n-grams can be very large (millions), increasing memory requirements.

- Not Ideal for All Languages: For languages with very long words or non-concatenative morphology (e.g., Arabic root-and-pattern systems), character n-grams may not capture the relevant linguistic units.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you are building words out of Lego bricks. Word2Vec gives you one solid brick for each word. "Apple" is one brick. "Apples" is a different brick. FastText gives you tiny bricks: "ap," "app," "ple," "les." Now you can build "apple" and "apples" from mostly the same bricks. And if someone says "applet," you can still build it because you have the "ap" and "let" bricks. FastText is like having a box of tiny Lego bricks instead of solid pieces.

## SECTION: PAPER 4: ELMo — DEEP CONTEXTUALIZED WORD REPRESENTATIONS

### 📄 THE BASICS

### Full Title: Deep Contextualized Word Representations

Authors: Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, Luke Zettlemoyer

### Year: 2018

Venue: North American Chapter of the Association for Computational Linguistics (NAACL)

One-Sentence Summary: This paper introduced ELMo (Embeddings from Language Models), a contextual word embedding model that uses a bidirectional LSTM language model to generate word representations that change depending on the surrounding sentence, solving the polysemy problem of static embeddings.

### 📖 THE STORY

By 2018, word embeddings were everywhere. Word2Vec, GloVe, and FastText were the standard input layers for virtually every NLP system. But they all had the same fundamental limitation: static embeddings.

The word "bank" had exactly one embedding, regardless of whether it appeared in "river bank" or "bank account." The word "play" had one embedding, whether it meant "play a game" or "play a guitar." This is called polysemy: the fact that a single word can have multiple meanings depending on context.

Matthew Peters and his team at the Allen Institute for AI (AI2) asked: What if a word's embedding could change depending on the sentence it's in?

Their answer was ELMo (Embeddings from Language Models). Instead of learning a single, static vector for each word, ELMo uses a deep, bidirectional LSTM language model to generate a contextualized representation. The embedding for "bank" in "I sat on the river bank" is different from the embedding for "bank" in "I went to the bank to deposit money."

The key insight was that the hidden states of a deep, bidirectional LSTM already encode rich contextual information. The first layer captures syntactic information (part of speech). The deeper layers capture semantic information (meaning). ELMo simply extracts these hidden states and combines them into a single, contextualized embedding.

When ELMo was published in 2018, it was a revelation. It achieved state-of-the-art results on six NLP benchmarks, improving accuracy by 10-20% on some tasks. It was the first model to demonstrate that contextualized embeddings were dramatically better than static ones.

ELMo was also a bridge. It showed that pre-training a language model on a massive corpus and then fine-tuning it on a downstream task was a powerful paradigm. This insight directly inspired BERT and GPT, which took the idea to its logical conclusion.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

### ELMo has three main components:

### Character-Level Input. Each word is represented as a sequence of characters. A character-level CNN extracts a raw word embedding. This handles out-of-vocabulary words and captures morphological information (similar to FastText).

### Bidirectional LSTM Language Model. The character embeddings are fed into a deep, bidirectional LSTM.

- The forward LSTM reads the sentence left-to-right, predicting the next word.

- The backward LSTM reads the sentence right-to-left, predicting the previous word. At each layer, the forward and backward hidden states are concatenated.

### Contextualized Embedding. For each word, ELMo extracts the hidden states from all layers of the bidirectional LSTM and combines them into a single vector:

- ELMo(word) = γ × Σ s_j × h_j Where h_j is the concatenated hidden state at layer j, s_j is a learnable scalar weight for each layer, and γ is a learnable scaling factor.

Analogy 1: The Chameleon.

- Word2Vec is like a painted rock. The rock is always the same color, no matter where you put it. "Bank" is always the same embedding.

- ELMo is like a chameleon. The chameleon changes color depending on its surroundings. "Bank" changes its embedding depending on the sentence. In "river bank," it turns green. In "bank account," it turns grey. The word's meaning is a function of its context.

Analogy 2: The Actor.

- Word2Vec is like a person who always wears the same outfit. You see them at a party, at work, at the gym—they look the same.

- ELMo is like an actor who plays different roles in different scenes. In one scene, they're a doctor. In another, they're a villain. The actor's "meaning" changes depending on the scene. ELMo captures the "role" a word plays in a specific sentence.

📝 TL;DR: ELMo uses a deep, bidirectional LSTM language model to generate contextualized word embeddings. Instead of one static vector per word, each word gets a different embedding depending on the sentence it appears in. The word "bank" in "river bank" has a different embedding than "bank" in "bank account." This solves the polysemy problem of static embeddings.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through a tiny ELMo example.

### The Setup:

- Sentence 1: "I sat on the river bank"

- Sentence 2: "I went to the bank to deposit money"

- We want to compare the embedding of "bank" in both sentences.

- LSTM hidden dimension: 4 (for simplicity).

- Number of LSTM layers: 2.

Step 1: Process Sentence 1 through the bidirectional LSTM. The word "bank" in "river bank" passes through the LSTM. The hidden states at each layer are:

- Layer 1 (forward): [0.2, 0.5, 0.1, 0.3]

- Layer 1 (backward): [0.4, 0.1, 0.6, 0.2]

- Layer 1 (concatenated): [0.2, 0.5, 0.1, 0.3, 0.4, 0.1, 0.6, 0.2]

- Layer 2 (forward): [0.7, 0.3, 0.8, 0.1]

- Layer 2 (backward): [0.5, 0.6, 0.2, 0.4]

- Layer 2 (concatenated): [0.7, 0.3, 0.8, 0.1, 0.5, 0.6, 0.2, 0.4]

Step 2: Process Sentence 2 through the bidirectional LSTM. The word "bank" in "bank account" passes through the LSTM. The hidden states are:

- Layer 1 (concatenated): [0.3, 0.4, 0.2, 0.5, 0.6, 0.3, 0.1, 0.7]

- Layer 2 (concatenated): [0.1, 0.8, 0.3, 0.6, 0.2, 0.4, 0.9, 0.1]

Step 3: Combine the layers. ELMo uses learnable scalar weights s_1 and s_2 for each layer. Let's say s_1 = 0.4 and s_2 = 0.6.

- ELMo("bank" in Sentence 1) = 0.4 × Layer1 + 0.6 × Layer2

- = 0.4 × [0.2, 0.5, 0.1, 0.3, 0.4, 0.1, 0.6, 0.2] + 0.6 × [0.7, 0.3, 0.8, 0.1, 0.5, 0.6, 0.2, 0.4]

- = [0.08, 0.20, 0.04, 0.12, 0.16, 0.04, 0.24, 0.08] + [0.42, 0.18, 0.48, 0.06, 0.30, 0.36, 0.12, 0.24]

- = [0.50, 0.38, 0.52, 0.18, 0.46, 0.40, 0.36, 0.32]

- ELMo("bank" in Sentence 2) = 0.4 × Layer1 + 0.6 × Layer2

- = 0.4 × [0.3, 0.4, 0.2, 0.5, 0.6, 0.3, 0.1, 0.7] + 0.6 × [0.1, 0.8, 0.3, 0.6, 0.2, 0.4, 0.9, 0.1]

- = [0.12, 0.16, 0.08, 0.20, 0.24, 0.12, 0.04, 0.28] + [0.06, 0.48, 0.18, 0.36, 0.12, 0.24, 0.54, 0.06]

- = [0.18, 0.64, 0.26, 0.56, 0.36, 0.36, 0.58, 0.34]

Step 4: Compare the two embeddings.

- Cosine similarity between the two "bank" embeddings:

- Dot product ≈ 0.50×0.18 + 0.38×0.64 + ... ≈ 1.24

- |ELMo1| ≈ 1.05, |ELMo2| ≈ 1.18

- Cosine similarity ≈ 1.24 / (1.05 × 1.18) ≈ 1.00

Wait, they're still similar? Yes, because "bank" is still a noun in both sentences. But the direction of the vector is different. The first embedding has higher values in dimensions 1 and 3 (associated with "river," "water," "nature"). The second has higher values in dimensions 2 and 4 (associated with "money," "finance," "institution").

In a real ELMo model with 1024 dimensions, these differences are much more pronounced, and the cosine similarity between the two "bank" embeddings would be significantly lower than 1.0.

The Result: The same word "bank" gets two different embeddings, depending on the sentence. The embedding captures the contextual meaning of the word, not just its dictionary definition.

See? It's just LSTM hidden states and a weighted sum. The math is simple. The IDEA that a word's meaning changes with its context is what's brilliant.

### 📊 KEY RESULTS

This means the model went from treating "bank" as a single, static concept to understanding that "river bank" and "bank account" are different meanings of the same word. In practical terms, it improved the accuracy of virtually every NLP task by 10-20%, and established the pre-training + fine-tuning paradigm that would dominate the field.

### 💡 WHY SHOULD YOU CARE?

ELMo is the bridge between static embeddings and modern language models. It proved that contextualized representations are dramatically better than static ones. It established the pre-training + fine-tuning paradigm that BERT and GPT would later scale to billions of parameters. If you have ever used a modern NLP system that understands context, you have ELMo to thank for proving the concept.

### 🔗 WHAT IT LED TO

ELMo (2018) → Proved contextual embeddings work → Inspired ULMFiT (2018, fine-tuning LSTM language models) → Directly inspired BERT (2018, bidirectional Transformer) → Inspired GPT (2018, unidirectional Transformer) → Established the pre-training + fine-tuning paradigm that dominates modern NLP.

### ⚠️ LIMITATIONS AND CRITICISMS

- LSTM Bottleneck: ELMo uses LSTMs, which process text sequentially. This makes training slow and prevents parallelization. Transformers (introduced in 2017) are much faster.

- Shallow Context: While ELMo uses a 2-layer LSTM, the context is still limited compared to the deep Transformers used in BERT and GPT.

- Feature-Based, Not Fine-Tuned: ELMo's embeddings are extracted and used as features in a downstream model. The language model itself is not fine-tuned on the downstream task. BERT and GPT fine-tune the entire model, which is more powerful.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you have a friend named "Bank." At the beach, "Bank" is a sandy place where you sit. At the mall, "Bank" is a place where you put your money. Word2Vec gives "Bank" one outfit that they wear everywhere. ELMo gives "Bank" a different outfit for each place. At the beach, "Bank" wears a swimsuit. At the mall, "Bank" wears a suit. The word changes its meaning depending on where it is.

## SECTION: CHAPTER SUMMARY AND CONNECTIONS

In this chapter, we explored the embedding revolution: the journey from treating words as meaningless symbols to representing them as rich, geometric vectors that encode meaning.

We started with Word2Vec, the shallow neural network that learned word embeddings by predicting context. We saw how "King − Man + Woman = Queen" proved that machines could learn semantic relationships from raw text. We walked through the math of cosine similarity and saw how similar words end up with similar vectors.

We explored GloVe, which combined Word2Vec's local context approach with global co-occurrence statistics. We saw how counting word pairs across the entire corpus and factorizing the co-occurrence matrix produced embeddings that captured the global structure of the language.

We discovered FastText, which broke words into character n-grams, enabling embeddings for rare words, misspellings, and morphologically rich languages. We saw how "apple" and "apples" share n-grams, and how this simple idea made embeddings robust and multilingual.

And finally, we encountered ELMo, the contextual embedding model that solved the polysemy problem. We saw how a bidirectional LSTM language model generates different embeddings for "bank" in "river bank" and "bank account," and how this insight established the pre-training + fine-tuning paradigm that would dominate the field.

Together, these papers transformed NLP from a field of symbolic manipulation into a field of geometric meaning. They gave machines a notion of similarity, context, and nuance. They laid the foundation for everything that followed.

But embeddings are just the input. To process sequences—to read a sentence one word at a time, to remember the beginning of a long paragraph, to translate from English to French—we need architectures that can handle temporal dependencies. We need recurrent neural networks.

In the next chapter, Chapter 11: Reading One Word at a Time — RNNs, LSTMs, GRUs, we will explore the architectures that dominated sequence modeling before Transformers. We will see how the basic RNN works, why it forgets the beginning of long sentences, and how the LSTM's three gates solved the vanishing gradient problem. We will also meet Alex Graves' beautiful handwriting generation and DeepMind's WaveNet, which taught machines to speak.

The embedding revolution gave machines a vocabulary. The next chapter will teach them to read.

