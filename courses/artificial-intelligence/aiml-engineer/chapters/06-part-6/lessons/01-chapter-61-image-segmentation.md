---
lesson_id: AIML-ENGINEER-CH06-L01
title: "Image Segmentation"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 26
order: 1
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-61-image-segmentation"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Image Segmentation

### Learning Objectives

By the end of this chapter you will be able to:

- Distinguish semantic segmentation, instance segmentation, and panoptic segmentation

- Understand the encoder-decoder design behind FCN and U-Net

- Understand how Mask R-CNN extends Faster R-CNN for instance segmentation

- Understand DeepLab's atrous (dilated) convolution approach

- Understand the Segment Anything Model (SAM) and promptable segmentation

- Implement a U-Net for a real segmentation task

- Answer segmentation interview questions with practical and mathematical depth

### Introduction

Object detection localizes objects with a rectangular bounding box — a coarse approximation of shape. Image segmentation goes a level deeper: it classifies every single pixel in an image, producing a precise, pixel-accurate map of where objects are and what they are.

This precision matters enormously in domains where a rough box isn't good enough — medical imaging (exact tumor boundary matters for treatment planning), autonomous driving (exact drivable road surface matters for safety), and satellite imagery (exact land parcel boundaries matter for analysis). This chapter covers the major segmentation paradigms and the architectures that made pixel-level prediction practical at scale.

### Semantic Segmentation vs Instance Segmentation

### The Three Segmentation Tasks

Original Image: A photo with 3 people and a dog

Semantic Segmentation:
  Every pixel labeled by CLASS only
  → all 3 people get the same "person" label (indistinguishable from each other)
  → dog pixels get "dog" label
  → background gets "background" label

Instance Segmentation:
  Every pixel labeled by CLASS + INDIVIDUAL INSTANCE
  → person 1, person 2, person 3 are separately identified
  → dog is its own instance

Panoptic Segmentation:
  Combines both: instance-level for "countable" objects (people, dog),
  semantic-level for "stuff" categories (sky, road, grass) that have no
  discrete instances

### Why This Distinction Matters

Semantic segmentation is a per-pixel classification problem — conceptually similar to Chapter 61's classification, just applied densely across every pixel instead of the whole image. Instance segmentation is fundamentally harder: it must also solve the detection problem (find and separate individual object instances) before or during segmentation.

### FCN and U-Net

### Fully Convolutional Networks (FCN)

Before FCN (2015), CNN classifiers ended in fully-connected layers, which discard spatial structure — they can tell you what is in an image but not where. FCN's key insight: replace the fully-connected layers with convolutional layers throughout, preserving spatial information end-to-end, and add an upsampling path to bring the output back to the original image resolution.

Input Image (H x W x 3)
      │
Downsampling path (standard CNN — conv + pooling, reduces spatial size)
      │
Bottleneck: low-resolution, high-channel feature map
      │
Upsampling path (transposed convolutions — restores spatial size)
      │
Output: (H x W x num_classes) — per-pixel class scores

FCN's downsampling repeatedly shrinks the image (via pooling/strided convs) while increasing channel depth to capture semantic meaning, then upsamples back to full resolution using transposed convolutions (sometimes called "deconvolutions") to recover a dense, per-pixel prediction map.

### The Problem FCN Left Unsolved: Detail Loss

Because downsampling aggressively compresses spatial detail into a small bottleneck, the naive upsampling path in plain FCN struggles to recover fine boundary details — segmentation edges tend to come out blurry or blocky, especially for small or thin objects.

### U-Net: Skip Connections for Precise Localization

U-Net (originally designed for biomedical image segmentation, 2015) solves FCN's detail-loss problem with skip connections that directly copy feature maps from the downsampling path to the corresponding upsampling stage, at matching resolution.

Input Image
                     │
    ┌────────────────┴────────────────┐
    │         ENCODER (Downsampling)   │
    │  Conv+Pool → Conv+Pool → Conv+Pool│
    └───────┬──────────┬──────────┬────┘
            │          │          │
        (skip)      (skip)     (skip)
            │          │          │
    ┌───────┴──────────┴──────────┴────┐
    │         DECODER (Upsampling)     │
    │  UpConv+Concat → UpConv+Concat   │
    └────────────────┬──────────────────┘
                     │
              Output Segmentation Map

This gives U-Net the classic symmetric "U" shape it's named after: the encoder captures what is in the image at increasingly abstract levels, while the skip-connected decoder recovers precisely where the boundaries are, by directly reusing high-resolution detail from the corresponding encoder stage rather than trying to reconstruct it purely from the compressed bottleneck.

### U-Net in PyTorch

```py
import torch
import torch.nn as nn

class DoubleConv(nn.Module):
    """Two consecutive 3x3 convolutions — the basic U-Net building block"""
    def __init__(self, in_channels, out_channels):
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv2d(in_channels, out_channels, kernel_size=3, padding=1),
            nn.BatchNorm2d(out_channels),
            nn.ReLU(inplace=True),
            nn.Conv2d(out_channels, out_channels, kernel_size=3, padding=1),
            nn.BatchNorm2d(out_channels),
            nn.ReLU(inplace=True),
        )

    def forward(self, x):
        return self.conv(x)


class UNet(nn.Module):
    def __init__(self, in_channels=3, num_classes=1, features=[64, 128, 256, 512]):
        super().__init__()
        self.encoder_blocks = nn.ModuleList()
        self.decoder_blocks = nn.ModuleList()
        self.upconvs = nn.ModuleList()
        self.pool = nn.MaxPool2d(kernel_size=2, stride=2)

        # Encoder (downsampling path)
        channels = in_channels
        for feature in features:
            self.encoder_blocks.append(DoubleConv(channels, feature))
            channels = feature

        # Bottleneck
        self.bottleneck = DoubleConv(features[-1], features[-1] * 2)

        # Decoder (upsampling path) — built in reverse
        for feature in reversed(features):
            self.upconvs.append(
                nn.ConvTranspose2d(feature * 2, feature, kernel_size=2, stride=2)
            )
            self.decoder_blocks.append(DoubleConv(feature * 2, feature))   # *2 due to skip concat

        # Final 1x1 conv maps to the desired number of output classes
        self.final_conv = nn.Conv2d(features[0], num_classes, kernel_size=1)

    def forward(self, x):
        skip_connections = []

        # Encoder pass — save output before each pooling step
        for block in self.encoder_blocks:
            x = block(x)
            skip_connections.append(x)
            x = self.pool(x)

        x = self.bottleneck(x)
        skip_connections = skip_connections[::-1]   # Reverse for easy indexing

        # Decoder pass — upsample, concat matching skip connection, then convolve
        for i in range(len(self.upconvs)):
            x = self.upconvs[i](x)
            skip = skip_connections[i]

            # Handle any size mismatch from rounding during pooling
            if x.shape != skip.shape:
                x = nn.functional.interpolate(x, size=skip.shape[2:])

            x = torch.cat([skip, x], dim=1)   # Skip connection: concatenate along channels
            x = self.decoder_blocks[i](x)

        return self.final_conv(x)


# Example usage
model = UNet(in_channels=3, num_classes=1)   # Binary segmentation (e.g., tumor vs background)
dummy_input = torch.rand(2, 3, 256, 256)
output = model(dummy_input)
print(output.shape)   # torch.Size([2, 1, 256, 256]) — per-pixel logit for the foreground class
```

### U-Net Training Loop (Binary Segmentation)

```py
import torch.nn.functional as F

model = UNet(in_channels=3, num_classes=1)
optimizer = torch.optim.Adam(model.parameters(), lr=1e-4)

def dice_loss(pred, target, smooth=1e-6):
    """
    Dice loss — commonly used alongside or instead of BCE for segmentation,
    especially with class imbalance (e.g., small tumor region vs large background)
    """
    pred = torch.sigmoid(pred)
    pred_flat = pred.view(-1)
    target_flat = target.view(-1)

    intersection = (pred_flat * target_flat).sum()
    dice = (2. * intersection + smooth) / (pred_flat.sum() + target_flat.sum() + smooth)
    return 1 - dice

def train_step(images, masks):
    """images: (batch, 3, H, W), masks: (batch, 1, H, W) with values 0 or 1"""
    optimizer.zero_grad()
    logits = model(images)

    bce = F.binary_cross_entropy_with_logits(logits, masks)
    dice = dice_loss(logits, masks)
    loss = bce + dice   # Combined loss is a common practical choice

    loss.backward()
    optimizer.step()
    return loss.item()
```

### Mask R-CNN

### Extending Faster R-CNN for Instance Segmentation

Mask R-CNN (2017) adds a third branch to the Faster R-CNN architecture from Chapter 62: alongside the existing classification and bounding-box regression heads, it adds a small FCN-style mask prediction head that outputs a binary segmentation mask for each detected object.

Image → Backbone CNN → Feature Map
                            │
              Region Proposal Network (RPN)
                            │
                  RoIAlign (per proposed region)
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
  Classification      Bounding Box         Mask Prediction
     Head               Regression Head    (small FCN, per class)

The classification and box heads work exactly as in Faster R-CNN. The new mask head predicts a small (e.g., 28×28) binary mask for each RoI, independently for each possible class, and only the mask corresponding to the predicted class is used at inference — this decouples what the object is (classification) from what shape it has (mask), which the authors found works better than trying to predict a multi-class mask directly.

### RoIAlign: The Critical Fix Over RoI Pooling

The original Faster R-CNN's RoI Pooling used integer rounding when mapping proposed regions onto the feature map grid, introducing small misalignments between the proposed region and the extracted features. For bounding boxes this misalignment is usually tolerable, but for pixel-precise masks it causes visible, sometimes serious quality degradation.

RoIAlign fixes this by using bilinear interpolation instead of rounding, precisely aligning extracted features with the exact proposed region coordinates — this single change was a major contributor to Mask R-CNN's mask quality and is now a standard technique whenever pixel-level precision matters.

```py
# Mask R-CNN is typically used via a pretrained implementation rather than
# built from scratch — torchvision provides a ready-to-use version

import torchvision
from torchvision.models.detection import maskrcnn_resnet50_fpn_v2

model = maskrcnn_resnet50_fpn_v2(weights="DEFAULT")
model.eval()

# Inference
images = [torch.rand(3, 480, 640)]   # List of tensors, one per image
predictions = model(images)

pred = predictions[0]
print(pred.keys())          # dict_keys(['boxes', 'labels', 'scores', 'masks'])
print(pred["masks"].shape)  # (num_detections, 1, H, W) — per-instance binary mask
```

### DeepLab

### The Atrous (Dilated) Convolution Insight

Standard CNNs use pooling to enlarge the receptive field (how much of the input each neuron "sees"), but pooling also reduces spatial resolution — directly conflicting with segmentation's need for dense, full-resolution output. DeepLab's key innovation is atrous (dilated) convolution, which enlarges the receptive field without any pooling or resolution loss, by inserting gaps between kernel elements.

Standard 3x3 convolution kernel positions:  X X X
                                             X X X
                                             X X X

Dilated 3x3 convolution (dilation=2):       X . X . X
                                             . . . . .
                                             X . X . X
                                             . . . . .
                                             X . X . X

A dilation rate of r inserts r-1 zeros between adjacent kernel weights, expanding the effective receptive field to cover a much larger area using the same number of parameters and the same output resolution as a standard convolution.

```py
import torch.nn as nn

# Standard convolution
standard_conv = nn.Conv2d(64, 64, kernel_size=3, padding=1, dilation=1)

# Dilated convolution — same kernel size, much larger receptive field
dilated_conv = nn.Conv2d(64, 64, kernel_size=3, padding=2, dilation=2)
dilated_conv_large = nn.Conv2d(64, 64, kernel_size=3, padding=4, dilation=4)
```

### Atrous Spatial Pyramid Pooling (ASPP)

DeepLab applies several parallel atrous convolutions with different dilation rates on the same feature map, then concatenates their outputs — this captures context at multiple scales simultaneously (small dilation for fine detail, large dilation for broader context), which is especially valuable since objects in real images appear at wildly varying sizes.

```py
class ASPP(nn.Module):
    """Simplified Atrous Spatial Pyramid Pooling module"""
    def __init__(self, in_channels, out_channels):
        super().__init__()
        self.branch1 = nn.Conv2d(in_channels, out_channels, 1)  # 1x1, no dilation
        self.branch2 = nn.Conv2d(in_channels, out_channels, 3, padding=6, dilation=6)
        self.branch3 = nn.Conv2d(in_channels, out_channels, 3, padding=12, dilation=12)
        self.branch4 = nn.Conv2d(in_channels, out_channels, 3, padding=18, dilation=18)
        self.project = nn.Conv2d(out_channels * 4, out_channels, 1)

    def forward(self, x):
        b1 = self.branch1(x)
        b2 = self.branch2(x)
        b3 = self.branch3(x)
        b4 = self.branch4(x)
        combined = torch.cat([b1, b2, b3, b4], dim=1)
        return self.project(combined)
```

### SAM (Segment Anything Model)

### A New Paradigm: Promptable Segmentation

SAM (Meta AI, 2023) introduced a fundamentally different approach: instead of training a model for one fixed set of classes, SAM is trained to segment any object, given a "prompt" indicating what to segment — a point, a bounding box, or a rough mask.

Input: Image + Prompt (e.g., a single click point on an object)
Output: A precise segmentation mask for whatever object the point falls on

### Why This Matters

SAM was trained on over a billion masks across 11 million images, giving it strong zero-shot generalization — it can segment objects and categories it never saw during training, without any fine-tuning. This makes it exceptionally useful for rapid dataset annotation (click once, get a precise mask instead of drawing one by hand) and for interactive segmentation tools.

# Using SAM via the segment-anything library
# pip install segment-anything

from segment_anything import sam_model_registry, SamPredictor
import numpy as np

sam = sam_model_registry["vit_h"](checkpoint="sam_vit_h_4b8939.pth")
predictor = SamPredictor(sam)

# image: a numpy array (H, W, 3)
# predictor.set_image(image)

# Prompt with a single point (x, y) known to be inside the object of interest
input_point = np.array([[300, 200]])
input_label = np.array([1])   # 1 = foreground point

# masks, scores, logits = predictor.predict(
#     point_coords=input_point,
#     point_labels=input_label,
#     multimask_output=True   # Returns multiple candidate masks with confidence scores
# )

### SAM's Practical Role in a 2026 CV Workflow

SAM is rarely the final production model for a fixed-category task — it's far more commonly used as an annotation accelerator (dramatically speeding up dataset labeling for a task-specific model like U-Net or Mask R-CNN) or as an interactive tool in products where a user points at what they want segmented (photo editing, medical annotation tools).

### Implementation and Applications

### Choosing an Architecture for Your Task

### Real-World Applications

Medical imaging — tumor/organ boundary delineation (U-Net's original domain), where pixel-precise boundaries directly affect treatment decisions.

Autonomous driving — drivable surface, lane markings, and pedestrian segmentation, often using panoptic segmentation for full scene understanding.

Satellite/aerial imagery — land use classification, building footprint extraction, agricultural monitoring (semantic segmentation over very large images).

Content-aware photo editing — background removal, object isolation ("magic eraser"-style tools), frequently powered by SAM or similar promptable models.

Manufacturing quality control — precise defect region segmentation on product images, where the extent of a defect matters, not just its presence.

### Common Mistakes

Using standard cross-entropy loss alone on heavily imbalanced segmentation masks. When the foreground object occupies a small fraction of the image (e.g., a small tumor), cross-entropy alone can be dominated by the easy, abundant background pixels. Dice loss, or a combined BCE + Dice loss, is standard practice for this reason.

Ignoring skip connections in a custom encoder-decoder segmentation model. Without them, fine boundary detail is lost in the bottleneck, and models like plain FCN produce visibly blurry, blocky segmentation boundaries.

Confusing semantic and instance segmentation requirements. If the task requires counting or tracking individual objects, semantic segmentation alone is insufficient, since it merges all objects of the same class into one undifferentiated region — Mask R-CNN or a similar instance-aware model is required.

Expecting SAM to work well for highly specialized domains out of the box. SAM's zero-shot generalization is strong for natural-image-like objects, but it can underperform a task-specific fine-tuned model on very specialized domains (certain medical modalities, satellite imagery) where object boundaries differ significantly from its training distribution.

Evaluating segmentation quality with accuracy alone. Pixel accuracy can look deceptively high even for a poor model, simply because background pixels usually dominate the image. IoU (per-class and mean) and Dice coefficient are the standard, more informative segmentation metrics.

### Interview Questions

### Beginner Level

What is the difference between semantic segmentation and instance segmentation?

Semantic segmentation assigns a class label to every pixel but does not distinguish between separate objects of the same class — all pixels belonging to "person," for example, get the same label regardless of how many people are present. Instance segmentation additionally separates individual object instances, so each person in the image is identified as a distinct entity with their own mask.

Why does U-Net use skip connections?

The encoder (downsampling) path compresses the image into an abstract, low-resolution bottleneck, losing fine spatial detail along the way. Skip connections copy feature maps from each encoder stage directly to the matching decoder stage, giving the decoder access to high-resolution detail it would otherwise have to reconstruct from scratch, resulting in much sharper, more precise segmentation boundaries.

What is SAM and how is it different from a typical segmentation model?

SAM (Segment Anything Model) is a promptable segmentation model — instead of being trained on a fixed set of classes, it takes a prompt (like a point or box) and segments whatever object is indicated, generalizing to object categories it never explicitly saw during training. Typical segmentation models like U-Net or Mask R-CNN are trained for a fixed, predefined set of classes.

### Intermediate Level

Explain how Mask R-CNN extends Faster R-CNN to perform instance segmentation.

Mask R-CNN adds a third parallel head to Faster R-CNN's existing classification and bounding-box regression heads: a small FCN-style mask prediction head that outputs a binary mask for each region of interest, predicted independently per class. It also replaces RoI Pooling with RoIAlign, using bilinear interpolation instead of integer rounding to precisely align extracted features with the region's true coordinates — critical for producing pixel-accurate masks rather than just boxes.

What problem do atrous (dilated) convolutions solve in DeepLab, and how do they solve it?

Standard CNNs typically use pooling to expand the receptive field, but pooling reduces spatial resolution, which conflicts with segmentation's need for dense, full-resolution predictions. Atrous convolutions expand the receptive field by inserting gaps between kernel elements, without any pooling or loss of resolution, letting the network see a wider context at the same output resolution and parameter count as a standard convolution.

Why is Dice loss often preferred over plain cross-entropy for segmentation tasks with class imbalance?

Dice loss is directly based on the overlap between predicted and ground-truth regions (similar in spirit to IoU), which naturally focuses on getting the minority foreground region right, regardless of how small it is relative to the image. Cross-entropy treats every pixel independently and equally, so when background pixels vastly outnumber foreground pixels, the loss can be dominated by the easy background majority, causing the model to under-prioritize the harder, smaller foreground region.

### Advanced Level

Why does RoIAlign produce meaningfully better masks than RoI Pooling, given that both are used for the same purpose?

RoI Pooling maps a proposed region onto the feature map grid using integer-based rounding at each step (both when dividing the region into bins and when pooling within each bin), introducing small but real spatial misalignments between the extracted features and the true region boundaries. For bounding box regression, these small misalignments are largely tolerable since box coordinates are inherently a coarse approximation. For pixel-level mask prediction, however, these same misalignments directly translate into misaligned mask boundaries, which is highly visible and damaging to mask quality — RoIAlign avoids this entirely by using bilinear interpolation to sample feature values at exact, non-rounded coordinates.

How would you decide between fine-tuning a U-Net from scratch versus using SAM-generated masks as training data for a specialized domain like satellite imagery?

If speed of initial annotation is the primary bottleneck and some domain gap with SAM's training distribution is tolerable, using SAM to rapidly generate initial masks (which can then be manually corrected rather than drawn from scratch) can save enormous annotation time before training a dedicated model. If SAM's zero-shot masks prove unreliable on the specific domain — which is common in specialized imagery quite different from natural photos — investing directly in manually annotated data and training a dedicated architecture like U-Net or DeepLab from the start may be more reliable, since SAM's masks might introduce systematic errors that get baked into any model trained purely on its output.

Explain why panoptic segmentation requires combining ideas from both semantic and instance segmentation rather than using either approach alone.

Real scenes contain two fundamentally different categories of content: "things" — countable, distinct objects like people or cars, which benefit from instance-level separation — and "stuff" — uncountable, amorphous regions like sky, road, or grass, which have no natural notion of a countable instance and are better handled with per-pixel class labels alone. Pure instance segmentation struggles to sensibly represent "stuff" categories (there's no natural way to count "instances" of sky), while pure semantic segmentation cannot distinguish between individual "thing" instances (multiple people become one undifferentiated blob). Panoptic segmentation architectures combine an instance segmentation branch for "things" with a semantic segmentation branch for "stuff," merging both into one consistent output.

### Practical Exercises

Exercise 1: Modify the UNet class in this chapter to support multi-class segmentation (e.g., num_classes=5) and update the training loop to use CrossEntropyLoss instead of BCEWithLogitsLoss + Dice, appropriate for multi-class masks.

Exercise 2: Implement a function that computes the IoU and Dice coefficient between a predicted binary mask and a ground-truth binary mask (as full-resolution arrays, not bounding boxes), and verify they produce sensible values on a simple synthetic example.

Exercise 3: Using torchvision's pretrained maskrcnn_resnet50_fpn_v2, run inference on an image with multiple overlapping objects of the same class (e.g., several people), and visualize the individual instance masks to confirm they are correctly separated.

Exercise 4: Implement a simplified ASPP module with only two branches (one standard 1x1 conv, one dilated conv with rate=12), and compare the receptive field size mathematically against a single standard 3x3 convolution stack of the same depth.

Exercise 5: Write a short comparison (4-5 sentences) of when you would choose semantic segmentation, instance segmentation, or SAM for a project counting individual plants in a drone image of a farm field.

### Mini Project: Medical Image Segmentation (U-Net for Lesion Detection)

```py
# medical_segmentation.py
# U-Net-based binary segmentation pipeline for medical lesion/tumor detection
# Simulates a realistic training and evaluation workflow

import torch
import torch.nn as nn
import torch.nn.functional as F
import numpy as np

class DoubleConv(nn.Module):
    def __init__(self, in_channels, out_channels):
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv2d(in_channels, out_channels, 3, padding=1),
            nn.BatchNorm2d(out_channels),
            nn.ReLU(inplace=True),
            nn.Conv2d(out_channels, out_channels, 3, padding=1),
            nn.BatchNorm2d(out_channels),
            nn.ReLU(inplace=True),
        )

    def forward(self, x):
        return self.conv(x)


class UNet(nn.Module):
    def __init__(self, in_channels=1, num_classes=1, features=[32, 64, 128, 256]):
        super().__init__()
        self.encoder_blocks = nn.ModuleList()
        self.decoder_blocks = nn.ModuleList()
        self.upconvs = nn.ModuleList()
        self.pool = nn.MaxPool2d(2, 2)

        channels = in_channels
        for feature in features:
            self.encoder_blocks.append(DoubleConv(channels, feature))
            channels = feature

        self.bottleneck = DoubleConv(features[-1], features[-1] * 2)

        for feature in reversed(features):
            self.upconvs.append(nn.ConvTranspose2d(feature * 2, feature, 2, stride=2))
            self.decoder_blocks.append(DoubleConv(feature * 2, feature))

        self.final_conv = nn.Conv2d(features[0], num_classes, kernel_size=1)

    def forward(self, x):
        skips = []
        for block in self.encoder_blocks:
            x = block(x)
            skips.append(x)
            x = self.pool(x)

        x = self.bottleneck(x)
        skips = skips[::-1]

        for i in range(len(self.upconvs)):
            x = self.upconvs[i](x)
            skip = skips[i]
            if x.shape != skip.shape:
                x = F.interpolate(x, size=skip.shape[2:])
            x = torch.cat([skip, x], dim=1)
            x = self.decoder_blocks[i](x)

        return self.final_conv(x)


def dice_coefficient(pred, target, smooth=1e-6):
    """Evaluation metric — NOT used as the loss directly here (see combined loss below)"""
    pred = (torch.sigmoid(pred) > 0.5).float()
    intersection = (pred * target).sum()
    return (2. * intersection + smooth) / (pred.sum() + target.sum() + smooth)


def iou_score(pred, target, smooth=1e-6):
    pred = (torch.sigmoid(pred) > 0.5).float()
    intersection = (pred * target).sum()
    union = pred.sum() + target.sum() - intersection
    return (intersection + smooth) / (union + smooth)


def combined_loss(pred, target):
    bce = F.binary_cross_entropy_with_logits(pred, target)
    pred_sig = torch.sigmoid(pred)
    intersection = (pred_sig * target).sum()
    dice_loss = 1 - (2. * intersection + 1e-6) / (pred_sig.sum() + target.sum() + 1e-6)
    return bce + dice_loss


def generate_synthetic_scan_batch(batch_size=8, img_size=128):
    """
    Simulates grayscale medical scans with a circular 'lesion' region.
    In practice this would be real MRI/CT slices with radiologist-annotated masks.
    """
    images = torch.randn(batch_size, 1, img_size, img_size) * 0.1 + 0.5
    masks = torch.zeros(batch_size, 1, img_size, img_size)

    for i in range(batch_size):
        cx, cy = np.random.randint(30, img_size - 30, size=2)
        radius = np.random.randint(8, 20)

        yy, xx = np.meshgrid(np.arange(img_size), np.arange(img_size), indexing="ij")
        lesion_mask = (xx - cx) ** 2 + (yy - cy) ** 2 <= radius ** 2

        images[i, 0][lesion_mask] += 0.3   # Lesion appears slightly brighter
        masks[i, 0] = torch.tensor(lesion_mask, dtype=torch.float32)

    return images, masks


def train_and_evaluate():
    torch.manual_seed(42)
    model = UNet(in_channels=1, num_classes=1, features=[16, 32, 64])
    optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

    print("Training U-Net on simulated lesion segmentation data...\n")

    for epoch in range(30):
        images, masks = generate_synthetic_scan_batch(batch_size=8, img_size=128)

        optimizer.zero_grad()
        logits = model(images)
        loss = combined_loss(logits, masks)
        loss.backward()
        optimizer.step()

        if (epoch + 1) % 5 == 0:
            with torch.no_grad():
                dice = dice_coefficient(logits, masks).item()
                iou = iou_score(logits, masks).item()
            print(f"Epoch {epoch+1:2d} | Loss: {loss.item():.4f} | "
                  f"Dice: {dice:.4f} | IoU: {iou:.4f}")

    # Final evaluation on a fresh synthetic test batch
    print("\nFinal evaluation on held-out simulated scans:")
    test_images, test_masks = generate_synthetic_scan_batch(batch_size=16, img_size=128)
    model.eval()
    with torch.no_grad():
        test_logits = model(test_images)
        test_dice = dice_coefficient(test_logits, test_masks).item()
        test_iou = iou_score(test_logits, test_masks).item()

    print(f"Test Dice Coefficient: {test_dice:.4f}")
    print(f"Test IoU Score:        {test_iou:.4f}")

    if test_dice >= 0.85:
        print("\n✓ Strong segmentation performance — boundaries well captured")
    elif test_dice >= 0.60:
        print("\n⚠ Moderate performance — consider more training or data augmentation")
    else:
        print("\n✗ Weak performance — review architecture, loss function, or data quality")


if __name__ == "__main__":
    train_and_evaluate()
```

What this project teaches:

- A full U-Net training loop using a combined BCE + Dice loss, standard practice for imbalanced medical segmentation

- Computing and interpreting Dice coefficient and IoU as segmentation-specific evaluation metrics (not plain accuracy)

- The complete encoder-decoder-with-skip-connections pattern applied to a realistic (if synthetic) medical use case

### Chapter Summary

- Semantic segmentation labels every pixel by class; instance segmentation additionally separates individual object instances; panoptic segmentation combines both for full scene understanding

- FCN replaced fully-connected layers with convolutions throughout, preserving spatial structure, but suffered from blurry boundaries due to bottleneck detail loss

- U-Net's skip connections fix this by directly passing high-resolution encoder features to matching decoder stages, producing sharp, precise segmentation

- Mask R-CNN extends Faster R-CNN with a parallel mask prediction head and replaces RoI Pooling with RoIAlign for pixel-accurate mask alignment

- DeepLab uses atrous (dilated) convolutions to expand receptive field without losing spatial resolution, and ASPP captures multi-scale context in parallel

- SAM introduces promptable, zero-shot segmentation — segmenting any object given a point/box prompt, without needing to be trained on that specific class

- Dice loss (often combined with BCE) is standard for imbalanced segmentation tasks; IoU and Dice coefficient are the standard evaluation metrics, not raw pixel accuracy

### Cheat Sheet

```py
# Segmentation task comparison
Semantic:  per-pixel CLASS only
Instance:  per-pixel CLASS + individual INSTANCE ID
Panoptic:  instance (things) + semantic (stuff) combined

# U-Net core pattern
encoder: DoubleConv -> save skip -> MaxPool  (repeat, downsampling)
bottleneck: DoubleConv
decoder: ConvTranspose -> concat(skip) -> DoubleConv  (repeat, upsampling)

# Dice loss / coefficient
Dice = 2 * |pred ∩ target| / (|pred| + |target|)
Dice Loss = 1 - Dice

# IoU (segmentation)
IoU = |pred ∩ target| / |pred ∪ target|

# Dilated convolution
padding = dilation * (kernel_size - 1) // 2   # to preserve spatial size

# Mask R-CNN heads
Classification head  -> class label
Box regression head  -> bounding box
Mask head (new)      -> per-class binary mask, uses RoIAlign

# SAM prompt types
point prompt, box prompt, rough mask prompt -> precise output mask
```

### Revision Notes

- FCN = fully convolutional, no dense layers; loses fine detail without skip connections

- U-Net = encoder-decoder + skip connections; "U" shape from symmetric down/up paths

- Mask R-CNN = Faster R-CNN + mask head + RoIAlign (bilinear, not rounded, region extraction)

- RoIAlign fixes RoI Pooling's rounding-induced misalignment — critical for pixel-level masks

- DeepLab: atrous convolution expands receptive field without pooling/resolution loss

- ASPP: parallel dilated convolutions at different rates, capturing multi-scale context

- SAM: promptable, zero-shot segmentation via point/box/mask prompts — not a fixed-class model

- Dice loss handles foreground/background imbalance better than plain cross-entropy

- Evaluate segmentation with IoU/Dice, never raw pixel accuracy alone (background dominance bias)

### Recommended Free Resources

- Long et al., "Fully Convolutional Networks for Semantic Segmentation" (FCN paper): https://arxiv.org/abs/1411.4038

- Ronneberger et al., "U-Net: Convolutional Networks for Biomedical Image Segmentation": https://arxiv.org/abs/1505.04597

- He et al., "Mask R-CNN": https://arxiv.org/abs/1703.06870

- Chen et al., "Rethinking Atrous Convolution" (DeepLabv3): https://arxiv.org/abs/1706.05587

- Kirillov et al., "Segment Anything" (SAM paper): https://arxiv.org/abs/2304.02643

- Meta AI — Segment Anything Model (official demo/code): https://segment-anything.com

### Assignment

Build a Satellite Building Footprint Segmenter:

- Source or simulate a small satellite/aerial imagery dataset with building footprint masks (or extend the synthetic generator pattern from this chapter's mini project to produce rectangular "building" shapes instead of circular lesions)

- Train the U-Net architecture from this chapter on the dataset, using combined BCE + Dice loss

- Evaluate using both IoU and Dice coefficient, and report both — explain in one sentence why reporting only one might be misleading

- Experiment with adding one ASPP-style dilated convolution branch to the bottleneck and measure whether it improves IoU on buildings of varying sizes

- Compare your custom U-Net's output against masks generated by SAM using a simple box prompt (or point prompt) for the same images, and write a short comparison of quality, speed, and practical trade-offs between the two approaches for this specific domain

CHECKPOINT: Current Position: Part 9 → Chapter 63 Complete Next: Part 9 → Chapter 64: Vision Transformers and CLIP

Type "Continue" to proceed to Chapter 64.

