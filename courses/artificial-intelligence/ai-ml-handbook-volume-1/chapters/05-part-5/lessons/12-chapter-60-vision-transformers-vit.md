---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH05-L12
title: "Vision Transformers (ViT)"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH05
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 12
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-60-vision-transformers-vit"
---

**Summary.** This is one of the most important modern Computer Vision topics.
**Prerequisites.** None recorded.

---

# Vision Transformers (ViT)

This is one of the most important modern Computer Vision topics.

### Since many companies are now using Transformers for images, interviewers frequently ask:

- What is ViT?

- Why was ViT introduced?

- Difference between CNN and ViT?

- What are image patches?

- What are patch embeddings?

- What is self-attention?

- What is a CLS token?

- Advantages and disadvantages of ViT?

Important: Since your CBIR project uses Vision Transformer (ViT), this chapter is highly interview-relevant.

## What is Vision Transformer (ViT)?

## Definition

Vision Transformer (ViT) is a Deep Learning model that applies Transformer architecture to image data.

Originally, Transformers were designed for NLP.

ViT adapted Transformers for Computer Vision.

## Why It Is Used

### CNNs use:

### Convolution

### ViT uses:

### Self-Attention

to understand relationships between different image regions.

## Easy Example

### Image:

### 🐱

### ViT divides image into patches and learns:

### Ear ↔ FaceFace ↔ TailTail ↔ Body

relationships.

## How It Works

### Image

### ↓

### Split Into Patches

### ↓

### Patch Embeddings

### ↓

### Transformer Encoder

### ↓

### Classification

## Important Interview Questions

- What is ViT?

- Why was ViT introduced?

## Short Interview Answer

Vision Transformer is a Transformer-based architecture that processes images as sequences of patches instead of using convolution operations.

## Important Notes

- Transformer for images.

- Uses self-attention.

- Very popular in modern Computer Vision.

## Common Mistakes

- Saying ViT uses convolution layers like CNNs.

## Quick Revision Sheet

### ViT↓Transformer For Images

## Why Was ViT Introduced?

## Definition

CNNs work well, but they have limitations.

## Why It Is Used

CNNs mainly focus on local regions.

### ViT can capture:

### Long-Range Relationships

between image regions.

## Easy Example

### CNN:

### Looks Nearby

### ViT:

### Looks Everywhere

## Important Interview Questions

- Why was ViT introduced?

## Short Interview Answer

ViT was introduced to leverage Transformer self-attention for understanding global image relationships.

## Quick Revision Sheet

### CNN↓Local ViewViT↓Global View

## How Does ViT Process Images?

## Definition

ViT treats images like sentences.

## Why It Is Used

Transformers process sequences.

Therefore images must be converted into sequences.

## Easy Example

### Image:

### × 224

### Split into:

### × 16

patches.

### Result:

### Patches

### because:

### ÷ 16 = 1414 × 14 = 196

## Important Interview Questions

- How does ViT process images?

## Short Interview Answer

ViT splits images into patches and treats them as a sequence similar to words in NLP.

## Quick Revision Sheet

### Image↓Patches↓Sequence

## What are Image Patches?

## Definition

Image patches are small sections of an image.

## Why It Is Used

Transformers require sequential input.

## Easy Example

### Image:

### × 224

### Patch Size:

### × 16

### Produces:

### Patches

## Important Interview Questions

- What are image patches?

## Short Interview Answer

Image patches are small image blocks used as input tokens for Vision Transformers.

## Important Notes

- Similar to words in NLP.

- Each patch becomes one token.

## Common Mistakes

- Confusing patches with pixels.

## Quick Revision Sheet

### Patch↓Image Token

## What are Patch Embeddings?

## Definition

Patch embeddings convert image patches into vectors.

## Why It Is Used

Transformers process vectors, not raw images.

## Easy Example

### Patch:

### × 16 × 3

### ↓

### Vector:

### Values

### (example for ViT-Base)

## Important Interview Questions

- What is patch embedding?

## Short Interview Answer

Patch embedding converts image patches into numerical vectors suitable for Transformer processing.

## Quick Revision Sheet

### Patch↓Vector↓Embedding

## What is Positional Encoding?

## Definition

Positional Encoding tells the Transformer where each patch is located.

## Why It Is Used

Transformers do not naturally understand position.

## Easy Example

### Without position:

### Patch APatch BPatch C

No location information.

### With positional encoding:

### Patch A = Top LeftPatch B = CenterPatch C = Bottom Right

## Important Interview Questions

- Why is positional encoding needed?

## Short Interview Answer

Positional encoding provides location information for image patches.

## Quick Revision Sheet

### Position↓Patch Location Information

## What is Self-Attention?

## Definition

Self-Attention allows patches to interact with each other.

## Why It Is Used

Helps the model learn global relationships.

## Easy Example

Suppose a cat's face is in one patch and its tail is in another.

### Self-attention learns:

### Face ↔ TailSame Object

## Important Interview Questions

- What is self-attention?

- Why is self-attention important?

## Short Interview Answer

Self-attention enables image patches to learn relationships with other patches in the image.

## Important Notes

- Core idea behind Transformers.

- Captures long-range dependencies.

## Common Mistakes

- Thinking self-attention only looks at nearby patches.

## Quick Revision Sheet

### Self-Attention↓Patch Relationships

## What is the CLS Token?

## Definition

### CLS stands for:

### Classification Token

A special token added before image patches.

## Why It Is Used

Stores global information about the image.

## Easy Example

### Input Sequence:

### [CLS]Patch1Patch2Patch3

### Output:

### CLS Representation↓Final Classification

## Important Interview Questions

- What is the CLS token?

- Why is CLS important?

## Short Interview Answer

The CLS token collects information from all patches and is used for final image classification.

## Important Notes

- Used in ViT and BERT.

- Important interview topic.

## Common Mistakes

- Thinking CLS is a patch.

## Quick Revision Sheet

### CLS Token↓Image Summary

## ViT Architecture

## Definition

The overall structure of a Vision Transformer.

## Architecture

Image↓Patches↓Patch Embeddings↓Positional Encoding↓Transformer Encoder↓CLS Token Output↓Classification

## Important Interview Questions

- Explain ViT architecture.

## Short Interview Answer

ViT converts images into patch embeddings, applies Transformer encoders, and uses the CLS token for classification.

## Quick Revision Sheet

### Image↓Patches↓Embeddings↓Transformer↓CLS↓Output

## CNN vs ViT

This is one of the most common interview questions.

## Important Interview Questions

- Difference between CNN and ViT?

## Short Interview Answer

CNN uses convolutions to learn local patterns, while ViT uses self-attention to learn global relationships.

## Quick Revision Sheet

### CNN↓ConvolutionViT↓Self-Attention

## Advantages of ViT

## Definition

Benefits of Vision Transformers.

### Captures Global Context

### Excellent Performance

### Scalable Architecture

### Strong Feature Learning

## Important Interview Questions

- Advantages of ViT?

## Short Interview Answer

ViT captures long-range dependencies and often achieves state-of-the-art performance.

## Quick Revision Sheet

### ✓ Global Context✓ Powerful Features

## Disadvantages of ViT

## Definition

Limitations of Vision Transformers.

### Requires Large Datasets

### Computationally Expensive

### More Memory Usage

### Longer Training Time

## Important Interview Questions

- Disadvantages of ViT?

## Short Interview Answer

ViT generally requires larger datasets and more computational resources than CNNs.

## Quick Revision Sheet

### ✗ More Data✗ More Compute

## Why ViT is Important for Your CBIR Project

### Since your project uses:

### Vision Transformer (ViT)

### you may be asked:

### Why did you choose ViT?

### Sample Answer

I selected ViT because it captures global relationships using self-attention. This helps generate richer image feature representations, which improves image retrieval quality compared to traditional handcrafted features.

### How are features extracted?

### Sample Answer

The image is divided into patches, processed through Transformer encoders, and the CLS token representation is used as the image feature vector.

## Frequently Asked Interview Questions

## Q1. What is ViT?

### Answer

A Transformer-based architecture for image processing.

## Q2. Why was ViT introduced?

### Answer

To use self-attention for learning global image relationships.

## Q3. What are image patches?

### Answer

Small image regions treated as input tokens.

## Q4. What is patch embedding?

### Answer

A vector representation of an image patch.

## Q5. Why is positional encoding needed?

### Answer

To provide location information to the Transformer.

## Q6. What is self-attention?

### Answer

A mechanism that learns relationships between image patches.

## Q7. What is the CLS token?

### Answer

A special token used for image-level classification.

## Q8. Difference between CNN and ViT?

### Answer

CNN uses convolution, while ViT uses self-attention.

## Q9. Advantages of ViT?

### Answer

Global context understanding and powerful feature extraction.

## Q10. Disadvantages of ViT?

### Answer

Requires large datasets and higher computation.

## Chapter 7.10 Quick Revision Sheet

ViT↓Vision TransformerImage↓Patches↓Patch Embeddings↓Positional Encoding↓Transformer Encoder↓CLS Token↓ClassificationKey Concepts:PatchPatch EmbeddingPositional EncodingSelf-AttentionCLS TokenCNN↓ConvolutionViT↓Self-AttentionAdvantages:✓ Global Context✓ Strong FeaturesDisadvantages:✗ More Data✗ More Compute

## Ultimate Interview Cheat Sheet

Vision Transformer (ViT)Definition:Transformer For ImagesCore Idea:Image↓Patches↓Tokens↓TransformerPatch:Small Image BlockPatch Embedding:Vector RepresentationPositional Encoding:Patch Location InformationSelf-Attention:Relationship Between PatchesCLS Token:Image Summary VectorCNN vs ViT:CNN:ConvolutionViT:Self-AttentionAdvantages:✓ Global Understanding✓ Powerful RepresentationsDisadvantages:✗ High Computation✗ Large Dataset RequirementCBIR Interview Tip:Feature Extraction↓CLS Token Embedding

## Top Interview Questions from Chapter 7.10

- What is Vision Transformer?

- Why was ViT introduced?

- What are image patches?

- What is patch embedding?

- Why is positional encoding needed?

- What is self-attention?

- What is the CLS token?

- Explain ViT architecture.

- Difference between CNN and ViT?

- Why did you use ViT in your project?

### Model Answer

### Why did you use ViT in your CBIR project?

I used Vision Transformer because it captures global image relationships using self-attention. This helps generate rich and discriminative feature vectors, which improves similarity search and image retrieval performance.

### Progress Check

✓ Chapter 7.1 Introduction to Computer Vision✓ Chapter 7.2 Image Processing Fundamentals✓ Chapter 7.3 CNN✓ Chapter 7.4 Convolution Layer Deep Dive✓ Chapter 7.5 Pooling Layer Deep Dive✓ Chapter 7.6 Transfer Learning✓ Chapter 7.7 Data Augmentation✓ Chapter 7.8 Object Detection✓ Chapter 7.9 Image Segmentation✓ Chapter 7.10 Vision Transformer (ViT)

