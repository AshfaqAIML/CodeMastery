---
lesson_id: AIML-ENGINEER-CH06-L02
title: "Vision Transformers and CLIP"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 25
order: 2
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-62-vision-transformers-and-clip"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Vision Transformers and CLIP

### Learning Objectives

By the end of this chapter you will be able to:

- Understand how Vision Transformers (ViT) adapt the Transformer architecture to images

- Explain the patch embedding process and why ViT needs large-scale pretraining

- Understand CLIP's contrastive pretraining objective and joint embedding space

- Understand BLIP's approach to image captioning

- Apply CLIP and ViT to real multimodal applications

- Fine-tune a Vision Transformer for a custom classification task

- Answer multimodal AI interview questions with practical and mathematical depth

### Introduction

Chapter 58 built the Transformer architecture from the ground up for text. This chapter shows how the exact same architecture — with almost no modification — became the dominant approach for images too, and how combining vision and language into a single shared representation space unlocked an entirely new class of multimodal AI systems.

This matters enormously for GenAI engineering in 2026: CLIP-style embeddings power image search, content moderation, and the text-conditioning mechanism inside diffusion models (Chapter 57). Understanding ViT and CLIP deeply is the bridge between the pure computer vision material in this part and the multimodal, GenAI-heavy material coming in Part 11.

### Vision Transformer (ViT) Architecture

### The Core Idea: Images as Sequences of Patches

CNNs process images using convolutions, which have a built-in inductive bias for locality — nearby pixels are assumed to be related. Vision Transformer (ViT), introduced in 2020, makes a bold claim: if you have enough data, you don't need that built-in bias at all — a standard Transformer encoder, with no convolutions, can learn visual patterns directly, provided images are reshaped into something a Transformer already knows how to process: a sequence of tokens.

Image (224x224x3)
      │
Split into fixed-size patches (e.g., 16x16)
      │
196 patches total (14x14 grid) — each treated as a "token"
      │
Flatten each patch + linear projection → patch embedding
      │
Add positional embeddings (same idea as Chapter 58)
      │
Prepend a learnable [CLS] token
      │
Feed the full sequence through a standard Transformer Encoder
      │
Use the [CLS] token's final representation for classification

### Patch Embedding

An image of size 224×224×3, split into 16×16 patches, produces (224/16) × (224/16) = 14 × 14 = 196 patches. Each patch is flattened into a vector of length 16×16×3 = 768 and linearly projected into the model's embedding dimension — mathematically, this projection is equivalent to a single strided convolution.

```py
import torch
import torch.nn as nn

class PatchEmbedding(nn.Module):
    """
    Splits an image into patches and linearly projects each into an embedding.
    Implemented efficiently as a single strided convolution.
    """
    def __init__(self, img_size=224, patch_size=16, in_channels=3, embed_dim=768):
        super().__init__()
        self.num_patches = (img_size // patch_size) ** 2

        # A conv with kernel_size == stride == patch_size splits the image into
        # non-overlapping patches and linearly projects each one in a single operation
        self.projection = nn.Conv2d(
            in_channels, embed_dim, kernel_size=patch_size, stride=patch_size
        )

    def forward(self, x):
        # x: (batch, channels, H, W)
        x = self.projection(x)              # (batch, embed_dim, H/patch, W/patch)
        x = x.flatten(2)                    # (batch, embed_dim, num_patches)
        x = x.transpose(1, 2)               # (batch, num_patches, embed_dim)
        return x


# Example
patch_embed = PatchEmbedding(img_size=224, patch_size=16, embed_dim=768)
dummy_image = torch.rand(2, 3, 224, 224)
patches = patch_embed(dummy_image)
print(patches.shape)   # torch.Size([2, 196, 768]) — 196 patch "tokens"
```

### The [CLS] Token

Borrowed directly from BERT (Chapter 69), ViT prepends a learnable [CLS] token to the sequence of patch embeddings. This token has no fixed image content of its own — through self-attention, it aggregates information from all patches over the course of the encoder, and its final representation is used as the whole image's summary vector for classification.

```py
class VisionTransformer(nn.Module):
    def __init__(self, img_size=224, patch_size=16, in_channels=3,
                 embed_dim=768, num_heads=12, num_layers=12, num_classes=1000):
        super().__init__()
        self.patch_embed = PatchEmbedding(img_size, patch_size, in_channels, embed_dim)
        num_patches = self.patch_embed.num_patches

        self.cls_token = nn.Parameter(torch.zeros(1, 1, embed_dim))
        self.pos_embedding = nn.Parameter(torch.zeros(1, num_patches + 1, embed_dim))

        encoder_layer = nn.TransformerEncoderLayer(
            d_model=embed_dim, nhead=num_heads, dim_feedforward=embed_dim * 4,
            batch_first=True
        )
        self.encoder = nn.TransformerEncoder(encoder_layer, num_layers=num_layers)

        self.norm = nn.LayerNorm(embed_dim)
        self.classifier = nn.Linear(embed_dim, num_classes)

    def forward(self, x):
        batch_size = x.shape[0]
        x = self.patch_embed(x)                              # (batch, num_patches, embed_dim)

        cls_tokens = self.cls_token.expand(batch_size, -1, -1)
        x = torch.cat([cls_tokens, x], dim=1)                 # Prepend [CLS] token
        x = x + self.pos_embedding                            # Add positional embeddings

        x = self.encoder(x)                                   # Standard Transformer encoder
        x = self.norm(x)

        cls_output = x[:, 0]                                  # Take only the [CLS] token's output
        return self.classifier(cls_output)


# Example usage
vit = VisionTransformer(num_classes=10)
dummy_image = torch.rand(2, 3, 224, 224)
logits = vit(dummy_image)
print(logits.shape)   # torch.Size([2, 10])
```

### Why ViT Needs Large-Scale Pretraining

CNNs' convolutional inductive bias (locality, translation invariance) acts as a built-in assumption that's usually correct for images, which helps CNNs learn effectively even from moderately sized datasets. ViT has no such built-in assumption — it must learn these patterns purely from data. As a result, ViT trained from scratch on small-to-medium datasets typically underperforms CNNs, but outperforms them when pretrained on very large datasets (hundreds of millions of images), since the Transformer's lack of built-in bias becomes an advantage once there's enough data to learn better, less-constrained patterns directly.

### Using a Pretrained ViT

from torchvision import models

vit_b16 = models.vit_b_16(weights=models.ViT_B_16_Weights.IMAGENET1K_V1)

# Replace the classification head for a custom task (same transfer learning
# strategies from Chapter 61 apply directly here)
num_classes = 10
vit_b16.heads.head = nn.Linear(vit_b16.hidden_dim, num_classes)

### CLIP: Contrastive Language-Image Pretraining

### The Core Idea

CLIP (OpenAI, 2021) trains two separate encoders — an image encoder (typically a ViT or CNN) and a text encoder (a Transformer, like the ones in Chapter 69) — to project images and their matching text captions into the same shared embedding space, such that a matching image-text pair ends up close together, and non-matching pairs end up far apart.

"A photo of a golden retriever"  ──► Text Encoder ──► Text Embedding  ┐
                                                                        │  Compare via
        [Image of a dog]         ──► Image Encoder ──► Image Embedding ┘  cosine similarity

### Contrastive Pretraining

CLIP is trained on hundreds of millions of (image, caption) pairs scraped from the internet — no manual class labels required. For a batch of N image-text pairs, CLIP computes the cosine similarity between every image embedding and every text embedding in the batch, producing an N × N similarity matrix.

Text 1   Text 2   Text 3   ...   Text N
   Image 1    [ 0.92  ]  0.10     0.05    ...    0.08     <- diagonal = matching pairs
   Image 2      0.08   [ 0.89  ]  0.11    ...    0.06
   Image 3      0.06     0.09   [ 0.94  ] ...    0.04
   ...
   Image N      0.05     0.07     0.10    ...  [ 0.91  ]

The training objective pushes the diagonal entries (correct image-text matches) to be high, and all off-diagonal entries (incorrect pairings, sampled naturally just from being in the same batch) to be low — this is a form of contrastive learning, using the symmetric cross-entropy loss (InfoNCE) applied in both directions (image→text and text→image).

```py
import torch
import torch.nn.functional as F

def clip_contrastive_loss(image_embeddings, text_embeddings, temperature=0.07):
    """
    image_embeddings, text_embeddings: (batch_size, embed_dim), L2-normalized
    """
    # Cosine similarity matrix, scaled by a learned/fixed temperature
    logits = (image_embeddings @ text_embeddings.T) / temperature

    batch_size = image_embeddings.shape[0]
    labels = torch.arange(batch_size)   # Ground truth: image i matches text i (the diagonal)

    loss_image_to_text = F.cross_entropy(logits, labels)
    loss_text_to_image = F.cross_entropy(logits.T, labels)

    return (loss_image_to_text + loss_text_to_image) / 2


# Example usage
batch_size, embed_dim = 8, 512
image_emb = F.normalize(torch.rand(batch_size, embed_dim), dim=-1)
text_emb = F.normalize(torch.rand(batch_size, embed_dim), dim=-1)

loss = clip_contrastive_loss(image_emb, text_emb)
print(f"CLIP contrastive loss: {loss.item():.4f}")
```

### Why This Training Approach Is Powerful

Because CLIP learns from naturally occurring image-caption pairs rather than a fixed, manually annotated set of classes, it develops a much richer, more flexible visual-semantic understanding — it isn't limited to recognizing a predefined list of 1,000 ImageNet categories, but can, in principle, understand any concept expressible in natural language that appeared meaningfully in its training data.

### Zero-Shot Image Classification with CLIP

CLIP's most striking practical property: it can classify images into arbitrary, never-trained-on categories, simply by comparing the image embedding against text embeddings of candidate class descriptions.

```py
# Using OpenAI's CLIP via the official library (pip install openai-clip or open_clip_torch)
import torch
import clip
from PIL import Image

device = "cuda" if torch.cuda.is_available() else "cpu"
model, preprocess = clip.load("ViT-B/32", device=device)

image = preprocess(Image.open("photo.jpg")).unsqueeze(0).to(device)

# Arbitrary candidate labels — CLIP was never explicitly trained to distinguish these
candidate_labels = ["a photo of a cat", "a photo of a dog", "a photo of a bird", "a photo of a car"]
text_tokens = clip.tokenize(candidate_labels).to(device)

with torch.no_grad():
    image_features = model.encode_image(image)
    text_features = model.encode_text(text_tokens)

    image_features = F.normalize(image_features, dim=-1)
    text_features = F.normalize(text_features, dim=-1)

    similarity = (100.0 * image_features @ text_features.T).softmax(dim=-1)

for label, prob in zip(candidate_labels, similarity[0].tolist()):
    print(f"{label}: {prob:.2%}")
```

Notice there is no training step here at all — this is a genuinely zero-shot classification, working purely by comparing embeddings in the shared space CLIP learned during pretraining.

### BLIP and Image Captioning

### Extending Beyond Matching to Generation

CLIP is excellent at matching images to text but cannot generate new text — its text encoder only produces embeddings, not fluent captions. BLIP (Bootstrapping Language-Image Pretraining) extends the multimodal idea to generative tasks like image captioning and visual question answering, by combining an image encoder with a text decoder capable of generating fluent, free-form text conditioned on image features.

Image → Image Encoder → Image Features
                              │
                    Cross-Attention (image features as K, V)
                              │
Text Decoder (autoregressive, causal — same pattern as Chapter 58's decoder)
                              │
              Generated Caption: "a golden retriever running on a beach"

This cross-attention pattern — a text decoder attending to image features exactly the way the original Transformer's decoder attended to the encoder's output in Chapter 58 — is the standard architectural bridge used across essentially all modern vision-language generation models.

```py
# Using a pretrained BLIP model via HuggingFace Transformers
from transformers import BlipProcessor, BlipForConditionalGeneration
from PIL import Image

processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")

image = Image.open("photo.jpg").convert("RGB")
inputs = processor(image, return_tensors="pt")

output_ids = model.generate(**inputs, max_new_tokens=30)
caption = processor.decode(output_ids[0], skip_special_tokens=True)

print(f"Generated caption: {caption}")
```

### BLIP vs CLIP — Complementary Roles

### Multimodal AI Applications

### Image Search and Retrieval

CLIP embeddings enable text-to-image search: embed a large image collection once (offline), then at query time, embed a natural-language search query and find images with the closest embeddings — no manual tagging required, and the query can be an arbitrary natural-language description.

```py
def build_image_index(image_paths, model, preprocess, device):
    """Precompute and store embeddings for a collection of images (done once, offline)"""
    embeddings = []
    for path in image_paths:
        image = preprocess(Image.open(path)).unsqueeze(0).to(device)
        with torch.no_grad():
            emb = model.encode_image(image)
            emb = F.normalize(emb, dim=-1)
        embeddings.append(emb.cpu())
    return torch.cat(embeddings, dim=0)   # (num_images, embed_dim)


def text_to_image_search(query_text, image_embeddings, image_paths, model, device, top_k=5):
    """Find the top-k images best matching a natural-language query"""
    text_tokens = clip.tokenize([query_text]).to(device)
    with torch.no_grad():
        text_emb = model.encode_text(text_tokens)
        text_emb = F.normalize(text_emb, dim=-1).cpu()

    similarities = (image_embeddings @ text_emb.T).squeeze(1)
    top_indices = similarities.argsort(descending=True)[:top_k]

    return [(image_paths[i], similarities[i].item()) for i in top_indices]
```

### Content Moderation

CLIP-style embeddings can flag images similar to known problematic content categories, described purely in natural language, without needing a dedicated classifier retrained for every new policy category — a significant practical advantage when moderation guidelines evolve frequently.

### Multimodal LLMs

Modern multimodal LLMs (GPT-4V-style, Claude with vision, Gemini) build on the same core idea as CLIP/BLIP: a vision encoder produces image features, which are projected into the same space the language model's token embeddings live in, letting the language model attend to visual information using the exact same attention mechanism from Chapter 58, just with a mixed sequence of text and image tokens.

### Implementation and Fine-Tuning

### Fine-Tuning ViT for a Custom Classification Task

from torchvision import models, transforms
import torch.nn as nn

def build_finetuned_vit(num_classes, freeze_backbone=True):
    model = models.vit_b_16(weights=models.ViT_B_16_Weights.IMAGENET1K_V1)

    if freeze_backbone:
        for param in model.parameters():
            param.requires_grad = False

    # Replace the classification head — same transfer learning pattern as Chapter 61
    model.heads.head = nn.Linear(model.hidden_dim, num_classes)
    return model


model = build_finetuned_vit(num_classes=5, freeze_backbone=True)
optimizer = torch.optim.Adam(model.heads.head.parameters(), lr=1e-3)

# ViT-specific preprocessing (patch size expects a fixed input resolution)
vit_transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.5, 0.5, 0.5], std=[0.5, 0.5, 0.5]),
])

### Fine-Tuning CLIP for Domain-Specific Retrieval

Full CLIP fine-tuning is uncommon at the fresher/intern level (it requires large batch sizes for effective contrastive learning), but a lighter, common practical approach is training a small linear or MLP "adapter" layer on top of frozen CLIP embeddings for a domain-specific task — cheaper, faster, and often sufficient.

```py
class CLIPAdapter(nn.Module):
    """A small trainable head on top of frozen CLIP embeddings"""
    def __init__(self, clip_embed_dim=512, num_classes=10):
        super().__init__()
        self.adapter = nn.Sequential(
            nn.Linear(clip_embed_dim, 256),
            nn.ReLU(),
            nn.Linear(256, num_classes)
        )

    def forward(self, clip_embedding):
        return self.adapter(clip_embedding)

# Usage: precompute frozen CLIP image embeddings, then train only this small adapter
```

### Common Mistakes

Training ViT from scratch on a small dataset. Without CNN's built-in inductive bias, ViT typically underperforms a CNN when trained from scratch on limited data. Always start from a pretrained checkpoint unless you have access to a genuinely large dataset.

Forgetting to L2-normalize embeddings before computing CLIP similarity. CLIP's contrastive objective and cosine similarity calculations assume normalized embeddings — skipping normalization produces similarity scores that don't behave as expected and can silently degrade retrieval or classification quality.

Expecting CLIP to generate text. CLIP's text encoder only produces embeddings for matching/retrieval — it has no decoder and cannot generate novel captions. Use BLIP (or a similar encoder-decoder vision-language model) for generation tasks.

Using CLIP's zero-shot classification on categories that differ greatly from its training distribution. CLIP's zero-shot performance depends heavily on how well a concept was represented in its internet-scale pretraining data — highly specialized domains (rare medical conditions, proprietary product categories) often perform poorly without fine-tuning or a domain-specific adapter.

Assuming a bigger patch size in ViT is always better or worse. Smaller patches (e.g., 8×8) create more tokens and capture finer detail but increase compute quadratically (self-attention cost scales with sequence length, per Chapter 58); larger patches (e.g., 32×32) are cheaper but coarser. This is a genuine trade-off, not a free win in either direction.

### Interview Questions

### Beginner Level

How does Vision Transformer convert an image into a format a Transformer can process?

ViT splits the image into fixed-size, non-overlapping patches (e.g., 16×16 pixels), flattens each patch, and linearly projects it into an embedding vector — treating each patch as a "token," analogous to a word token in NLP. Positional embeddings are added since attention itself has no sense of spatial order, and a learnable [CLS] token is prepended to aggregate information for classification.

What is CLIP and what makes its training approach different from a typical image classifier?

CLIP trains an image encoder and a text encoder jointly to place matching image-caption pairs close together in a shared embedding space, using contrastive learning on naturally occurring internet image-text pairs. Unlike a typical classifier trained on a fixed, manually labeled set of classes, CLIP requires no manual class labels and can generalize to arbitrary categories described in natural language.

What is zero-shot classification, and how does CLIP achieve it?

Zero-shot classification means classifying into categories the model was never explicitly trained to distinguish, with no additional training. CLIP achieves this by embedding candidate class descriptions as text (e.g., "a photo of a dog") and comparing them via cosine similarity to an image's embedding — the model picks whichever text description is closest in the shared embedding space.

### Intermediate Level

Why does ViT typically underperform CNNs on small datasets but outperform them at large scale?

CNNs have a strong built-in inductive bias (locality and translation invariance via convolution) that helps them learn effectively even with limited data. ViT has little to no such built-in bias — it must learn these patterns purely from data through self-attention. This makes ViT less data-efficient on small datasets, but the lack of a restrictive built-in assumption becomes an advantage once pretrained on very large datasets, where ViT can learn more flexible, less-constrained patterns than a CNN's fixed inductive bias would allow.

Explain CLIP's contrastive loss and why it uses an N×N similarity matrix during training.

For a batch of N image-text pairs, CLIP computes a similarity score between every image embedding and every text embedding, producing an N×N matrix. The diagonal represents genuinely matching pairs and is pushed to be maximally similar, while all off-diagonal entries (naturally mismatched pairings that occur just from being in the same batch) are pushed to be dissimilar. This is computed and averaged in both directions — image-to-text and text-to-image — using cross-entropy loss with the diagonal as the correct label.

What is the architectural difference between CLIP and BLIP, and why does it matter for their respective capabilities?

CLIP uses two independent encoders (image and text) with no cross-attention between them, producing embeddings that can be compared via similarity — well-suited for matching and retrieval, but structurally incapable of generating text. BLIP adds a text decoder that cross-attends to image features (the same encoder-decoder cross-attention pattern from Chapter 58's Transformer), enabling it to generate novel, fluent text conditioned on an image — the architectural difference directly explains why BLIP can caption images and CLIP cannot.

### Advanced Level

Why is the [CLS] token's final representation, rather than an average of all patch tokens, typically used for classification in ViT?

The [CLS] token has no fixed content of its own and is free to aggregate whatever information self-attention determines is most relevant across all patches over the course of the encoder — it isn't tied to representing any specific spatial region the way a patch token is. This mirrors BERT's use of [CLS] for sentence-level representations in NLP. In practice, averaging patch tokens (global average pooling) can also work reasonably well and is used in some ViT variants, but the [CLS] token approach was the original design and remains common, partly for consistency with the established Transformer pretraining paradigm from NLP.

How does the temperature parameter in CLIP's contrastive loss affect training, and what would happen with a poorly chosen value?

The temperature scales the similarity scores before the softmax in the contrastive loss — a lower temperature makes the softmax distribution sharper (more confident, more peaked around the highest-similarity pair), while a higher temperature makes it softer/flatter. Too low a temperature can make training unstable, with gradients dominated by a small number of very confident (or overconfident) pairs; too high a temperature can make the loss signal too weak to meaningfully separate matching from non-matching pairs, slowing or stalling learning. In practice, CLIP often learns the temperature as a trainable parameter rather than fixing it manually, letting the model find an appropriate scale during training.

Explain the trade-off in ViT's patch size choice, connecting it to the quadratic cost of self-attention discussed in Chapter 58.

Smaller patches produce a longer sequence of tokens (e.g., 8×8 patches on a 224×224 image yield 784 tokens, versus 196 for 16×16 patches), capturing finer visual detail but incurring self-attention's quadratic cost in sequence length — both compute and memory grow substantially. Larger patches reduce sequence length and computational cost but discard finer spatial detail, since each token now represents a coarser region of the image. This is the direct visual analog of the sequence-length scaling trade-off from Chapter 58, and is a genuine architectural decision made based on the target resolution, available compute budget, and how much fine-grained detail the task requires.

### Practical Exercises

Exercise 1: Modify the VisionTransformer class in this chapter to use global average pooling over all patch tokens instead of the [CLS] token for classification, and compare the parameter count difference (if any) between the two approaches.

Exercise 2: Using the clip_contrastive_loss function, construct a small synthetic example with 4 image-text pairs where two pairs are deliberately made very similar to each other's embeddings (simulating a "hard negative"), and observe how the loss value changes compared to a batch of clearly distinct pairs.

Exercise 3: Using the official CLIP library, run zero-shot classification on 5 real images across at least 8 candidate labels each, and note any cases where CLIP's prediction seems wrong — discuss possible reasons connected to its training data distribution.

Exercise 4: Implement the build_image_index and text_to_image_search functions on a small folder of your own images (10-20), and test at least 5 different natural-language search queries, evaluating whether the top result matches your expectation.

Exercise 5: Write a short explanation (4-5 sentences) of why a multimodal LLM with vision capability (like GPT-4V-style models) can be understood as "CLIP's image encoder feeding into a language model's attention mechanism," connecting this explicitly to the cross-attention concept from Chapter 58.

### Mini Project: CLIP-Powered Visual Search Engine

```py
# clip_visual_search.py
# A text-to-image search engine using CLIP embeddings
# No manual tagging required — natural language queries directly find matching images

import torch
import torch.nn.functional as F
import clip
from PIL import Image
import os
import json

class VisualSearchEngine:
    def __init__(self, model_name="ViT-B/32", device=None):
        self.device = device or ("cuda" if torch.cuda.is_available() else "cpu")
        self.model, self.preprocess = clip.load(model_name, device=self.device)
        self.image_paths = []
        self.image_embeddings = None

    def index_images(self, folder_path):
        """Precompute embeddings for every image in a folder — done once, offline"""
        supported_ext = (".jpg", ".jpeg", ".png")
        paths = [os.path.join(folder_path, f) for f in os.listdir(folder_path)
                  if f.lower().endswith(supported_ext)]

        embeddings = []
        print(f"Indexing {len(paths)} images...")

        for path in paths:
            try:
                image = self.preprocess(Image.open(path).convert("RGB")).unsqueeze(0).to(self.device)
                with torch.no_grad():
                    emb = self.model.encode_image(image)
                    emb = F.normalize(emb, dim=-1)
                embeddings.append(emb.cpu())
                self.image_paths.append(path)
            except Exception as e:
                print(f"Skipping {path}: {e}")

        self.image_embeddings = torch.cat(embeddings, dim=0)
        print(f"Indexed {len(self.image_paths)} images successfully.\n")

    def search(self, query_text, top_k=5):
        """Search the indexed images using a natural-language query"""
        if self.image_embeddings is None:
            raise RuntimeError("No images indexed yet — call index_images() first.")

        text_tokens = clip.tokenize([query_text]).to(self.device)
        with torch.no_grad():
            text_emb = self.model.encode_text(text_tokens)
            text_emb = F.normalize(text_emb, dim=-1).cpu()

        similarities = (self.image_embeddings @ text_emb.T).squeeze(1)
        top_indices = similarities.argsort(descending=True)[:top_k]

        results = [
            {"path": self.image_paths[i], "similarity": round(similarities[i].item(), 4)}
            for i in top_indices
        ]
        return results

    def classify_zero_shot(self, image_path, candidate_labels):
        """Zero-shot classify a single image against arbitrary candidate labels"""
        image = self.preprocess(Image.open(image_path).convert("RGB")).unsqueeze(0).to(self.device)
        text_tokens = clip.tokenize(candidate_labels).to(self.device)

        with torch.no_grad():
            image_emb = F.normalize(self.model.encode_image(image), dim=-1)
            text_emb = F.normalize(self.model.encode_text(text_tokens), dim=-1)
            probs = (100.0 * image_emb @ text_emb.T).softmax(dim=-1).squeeze(0)

        return sorted(zip(candidate_labels, probs.tolist()), key=lambda x: x[1], reverse=True)


def main():
    engine = VisualSearchEngine(model_name="ViT-B/32")

    # In practice: point this at a real folder of images
    # engine.index_images("my_photo_collection/")

    # Simulated search demonstration (requires a real indexed folder to actually run)
    print("Example queries you could run once images are indexed:")
    example_queries = [
        "a dog playing in the park",
        "a sunset over the ocean",
        "people at a birthday party",
        "a red sports car"
    ]
    for query in example_queries:
        print(f'  search("{query}")')

    print("\nExample zero-shot classification usage:")
    print('  engine.classify_zero_shot("photo.jpg", ["a cat", "a dog", "a bird"])')


if __name__ == "__main__":
    main()
```

What this project teaches:

- Building a complete, reusable CLIP-based visual search engine class, from indexing through querying

- The practical pattern of precomputing embeddings once (offline) versus embedding queries at request time (online) — a pattern that reappears throughout Part 11's vector database and RAG material

- Direct hands-on use of zero-shot classification, reinforcing that no training step is required for CLIP to generalize to new categories

### Chapter Summary

- ViT splits images into fixed-size patches, treats each as a token, and processes the resulting sequence with a standard Transformer encoder — no convolutions required

- ViT lacks CNN's built-in inductive bias, making it less data-efficient at small scale but more powerful once pretrained on very large datasets

- The [CLS] token aggregates information across all patches via self-attention and is used as the image's summary representation for classification

- CLIP jointly trains an image encoder and text encoder using contrastive learning on internet-scale (image, caption) pairs, placing matched pairs close together in a shared embedding space

- CLIP's contrastive loss uses an N×N similarity matrix per batch, pushing diagonal (matching) pairs together and off-diagonal (non-matching) pairs apart, in both directions

- CLIP enables zero-shot classification and text-to-image search, requiring no manual labels or task-specific training

- BLIP extends the multimodal idea with a cross-attending text decoder, enabling generative tasks like image captioning that CLIP's dual-encoder architecture cannot perform

- Modern multimodal LLMs build on the same core idea: vision features projected into a language model's embedding space, processed via the same attention mechanism used for text

### Cheat Sheet

# ViT pipeline
image -> patches (fixed size) -> flatten + linear projection -> patch embeddings
patch embeddings + [CLS] token + positional embeddings -> Transformer Encoder
[CLS] token output -> classification head

# CLIP pipeline
image -> Image Encoder -> image embedding  ┐
text  -> Text Encoder  -> text embedding   ┘ -> cosine similarity (shared space)

# CLIP contrastive loss (per batch of N pairs)
logits = (image_emb @ text_emb.T) / temperature
loss = (CrossEntropy(logits, diag_labels) + CrossEntropy(logits.T, diag_labels)) / 2

# Zero-shot classification
similarity = image_embedding · text_embedding(candidate_label)  for each candidate
predicted_label = argmax(similarity)

# BLIP pipeline (generation)
image -> Image Encoder -> image features
image features (K, V) + Text Decoder (causal, cross-attends to image) -> generated caption

# CLIP vs BLIP
CLIP -> matching / retrieval / zero-shot classification (no generation)
BLIP -> generation (captioning, VQA) via cross-attention decoder

### Revision Notes

- ViT patch embedding = single strided convolution (kernel = stride = patch size), mathematically equivalent to flatten + linear projection

- [CLS] token = learnable, content-free token that aggregates global information via attention — same idea as BERT

- ViT needs large-scale pretraining because it lacks CNN's convolutional inductive bias

- CLIP = dual encoder + contrastive loss; no cross-attention between image and text encoders

- CLIP embeddings must be L2-normalized before computing cosine similarity

- Zero-shot classification = compare image embedding to text embeddings of candidate labels, no training needed

- BLIP = image encoder + cross-attending text decoder; can generate captions, CLIP cannot

- Multimodal LLMs = vision encoder features projected into LLM's embedding space, processed via standard attention

- Patch size trade-off: smaller = finer detail, more tokens, quadratically more compute; larger = cheaper, coarser

### Recommended Free Resources

- Dosovitskiy et al., "An Image is Worth 16x16 Words" (original ViT paper): https://arxiv.org/abs/2010.11929

- Radford et al., "Learning Transferable Visual Models From Natural Language Supervision" (CLIP paper): https://arxiv.org/abs/2103.00020

- Li et al., "BLIP: Bootstrapping Language-Image Pre-training": https://arxiv.org/abs/2201.12086

- OpenAI CLIP official repository: https://github.com/openai/CLIP

- HuggingFace — BLIP model documentation: https://huggingface.co/docs/transformers/model_doc/blip

- Jay Alammar, "The Illustrated Vision Transformer" style resources: https://jalammar.github.io

### Assignment

Build a Multimodal Product Catalog Search Tool:

- Collect or simulate a small folder of product images (e.g., clothing items, furniture, electronics — 20-30 images is enough)

- Use the VisualSearchEngine class from this chapter to index the collection

- Test at least 8 diverse natural-language search queries (e.g., "a blue winter jacket," "a wooden dining chair") and record the top-3 results and similarity scores for each

- For 3 of the images, run classify_zero_shot against a set of candidate category labels relevant to your catalog, and check whether CLIP's top prediction matches the true category

- Write a short report (4-6 sentences) discussing: where CLIP's zero-shot classification worked well, where it struggled, and one idea for how you would improve results for this specific catalog (e.g., a CLIP adapter fine-tuned on your product categories, per the "Implementation and Fine-Tuning" section of this chapter)

CHECKPOINT: Current Position: Part 9 → Chapter 64 Complete Next: Part 9 → Chapter 65: CV Projects

Type "Continue" to proceed to Chapter 65.

