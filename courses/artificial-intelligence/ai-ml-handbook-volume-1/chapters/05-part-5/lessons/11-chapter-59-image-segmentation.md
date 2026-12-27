---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH05-L11
title: "Image Segmentation"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH05
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 11
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-59-image-segmentation"
---

**Summary.** Image Segmentation is an advanced Computer Vision task that goes beyond Object Detection.
**Prerequisites.** None recorded.

---

# Image Segmentation

Image Segmentation is an advanced Computer Vision task that goes beyond Object Detection.

### Interviewers frequently ask:

- What is Image Segmentation?

- Difference between Detection and Segmentation?

- What is Semantic Segmentation?

- What is Instance Segmentation?

- What is a Segmentation Mask?

- What is U-Net?

- What is Mask R-CNN?

- What is Dice Score?

## What is Image Segmentation?

## Definition

Image Segmentation is the process of dividing an image into meaningful regions at the pixel level.

## Why It Is Used

### Object Detection gives:

### Object + Bounding Box

### Segmentation gives:

### Object + Exact Shape

## Easy Example

### Object Detection:

### [ Dog ]

Bounding box around dog.

### Segmentation:

### Dog Pixels Only

Exact outline of the dog.

## How It Works

### Image

### ↓

### Classify Each Pixel

### ↓

### Create Segmentation Map

### ↓

### Final Output

## Important Interview Questions

- What is Image Segmentation?

- Why is Segmentation important?

## Short Interview Answer

Image Segmentation classifies each pixel in an image to identify object boundaries and regions precisely.

## Important Notes

- Pixel-level prediction.

- More precise than detection.

- Widely used in medical imaging.

## Common Mistakes

- Confusing segmentation with object detection.

## Quick Revision Sheet

### Segmentation↓Pixel-Level Classification

## Object Detection vs Image Segmentation

## Important Interview Questions

- Difference between Detection and Segmentation?

## Short Interview Answer

Object Detection predicts bounding boxes, while Image Segmentation predicts the exact pixels belonging to objects.

## Quick Revision Sheet

### Detection↓BoxSegmentation↓Pixels

## What is Semantic Segmentation?

## Definition

Semantic Segmentation assigns a class label to every pixel.

## Why It Is Used

To understand different regions in an image.

## Easy Example

### Street Scene:

### Road PixelsCar PixelsPerson PixelsTree Pixels

All pixels of the same class get the same label.

## Important Interview Questions

- What is Semantic Segmentation?

## Short Interview Answer

Semantic Segmentation labels every pixel according to its object class.

## Important Notes

- Same-class objects share the same label.

- Does not distinguish between different instances.

## Common Mistakes

- Assuming it identifies individual objects.

## Quick Revision Sheet

### Semantic Segmentation↓Classify Every Pixel

## Semantic Segmentation Example

### Suppose image contains:

### Car 1Car 2

### Semantic Segmentation Output:

### Both Cars↓Same Label

### The model knows:

### Car

but not which car is which.

## Important Interview Questions

- What is a limitation of Semantic Segmentation?

## Short Interview Answer

It cannot distinguish between multiple objects belonging to the same class.

## Quick Revision Sheet

### Car 1Car 2↓Same Class Label

## What is Instance Segmentation?

## Definition

Instance Segmentation identifies individual objects separately.

## Why It Is Used

To distinguish multiple objects of the same class.

## Easy Example

### Image:

### Car 1Car 2Car 3

### Output:

### Car 1 MaskCar 2 MaskCar 3 Mask

## Important Interview Questions

- What is Instance Segmentation?

## Short Interview Answer

Instance Segmentation detects and separates individual objects of the same class.

## Important Notes

- More advanced than Semantic Segmentation.

- Identifies separate object instances.

## Common Mistakes

- Confusing instance and semantic segmentation.

## Quick Revision Sheet

### Instance Segmentation↓Separate Objects

## Semantic vs Instance Segmentation

## Important Interview Questions

- Difference between Semantic and Instance Segmentation?

## Short Interview Answer

Semantic Segmentation labels object classes, while Instance Segmentation distinguishes individual objects.

## Quick Revision Sheet

### Semantic↓ClassInstance↓Individual Object

## What is a Segmentation Mask?

## Definition

A Segmentation Mask is an image where each pixel contains a class label.

## Why It Is Used

It represents the segmentation output.

## Easy Example

### Original Image:

### RoadCarPerson

### Mask:

### = Background1 = Road2 = Car3 = Person

## Important Interview Questions

- What is a Segmentation Mask?

## Short Interview Answer

A Segmentation Mask stores class labels for every pixel in an image.

## Quick Revision Sheet

### Mask↓Pixel Labels

## What is U-Net?

## Definition

U-Net is one of the most popular image segmentation architectures.

## Why It Is Used

### Especially useful for:

- Medical Imaging

- Biomedical Segmentation

## Architecture

### Encoder↓Bottleneck↓Decoder

### Shape:

### U

### Hence the name:

### U-Net

## Important Interview Questions

- What is U-Net?

- Why is U-Net popular?

## Short Interview Answer

U-Net is a segmentation architecture with encoder-decoder structure and skip connections.

## Important Notes

- Extremely popular in medical imaging.

- Uses skip connections.

## Common Mistakes

- Confusing U-Net with CNN classification models.

## Quick Revision Sheet

### U-Net↓Encoder + Decoder

## What is Mask R-CNN?

## Definition

Mask R-CNN is an extension of Faster R-CNN.

## Why It Is Used

### Performs:

### Object Detection+Instance Segmentation

## Easy Example

### Image:

### DogCarPerson

### Output:

### Bounding Boxes+Masks

## Important Interview Questions

- What is Mask R-CNN?

## Short Interview Answer

Mask R-CNN extends Faster R-CNN by adding a segmentation mask prediction branch.

## Quick Revision Sheet

### Mask R-CNN↓Detection + Segmentation

## Evaluation Metrics for Segmentation

## IoU (Intersection over Union)

### Measures overlap between:

### Predicted MaskandGround Truth Mask

Higher is better.

## Dice Score

Very common in medical imaging.

### Formula

### Dice=2 × Intersection÷(Predicted + Ground Truth)

### Range

### → Poor1 → Perfect

## Important Interview Questions

- What is Dice Score?

- Why is Dice Score used?

## Short Interview Answer

Dice Score measures similarity between predicted and actual segmentation masks.

## Quick Revision Sheet

### Dice Score↓Mask Similarity

## IoU vs Dice Score

## Important Interview Questions

- Difference between IoU and Dice Score?

## Short Interview Answer

IoU measures overlap, while Dice Score measures similarity between segmentation masks.

## Quick Revision Sheet

### IoU↓OverlapDice↓Similarity

## Real-World Applications

## Medical Imaging

- Tumor Segmentation

- Organ Segmentation

## Autonomous Driving

- Road Segmentation

- Lane Detection

## Satellite Imaging

- Building Segmentation

- Land Cover Mapping

## Agriculture

- Crop Area Segmentation

## Manufacturing

- Defect Segmentation

## Frequently Asked Interview Questions

## Q1. What is Image Segmentation?

### Answer

Image Segmentation classifies every pixel in an image.

## Q2. Difference between Detection and Segmentation?

### Answer

Detection predicts bounding boxes, while segmentation predicts exact object pixels.

## Q3. What is Semantic Segmentation?

### Answer

Semantic Segmentation assigns class labels to every pixel.

## Q4. What is Instance Segmentation?

### Answer

Instance Segmentation identifies individual objects separately.

## Q5. Difference between Semantic and Instance Segmentation?

### Answer

Semantic Segmentation merges same-class objects, while Instance Segmentation separates them.

## Q6. What is a Segmentation Mask?

### Answer

An image where each pixel contains a class label.

## Q7. What is U-Net?

### Answer

A popular encoder-decoder architecture for image segmentation.

## Q8. What is Mask R-CNN?

### Answer

A model that performs both object detection and instance segmentation.

## Q9. What is Dice Score?

### Answer

A metric used to measure similarity between predicted and actual masks.

## Q10. Why is U-Net popular in medical imaging?

### Answer

Because it performs accurate pixel-level segmentation even on relatively small datasets.

## Chapter 7.9 Quick Revision Sheet

Image Segmentation↓Pixel-Level ClassificationTypes:1. Semantic Segmentation2. Instance SegmentationSemantic:↓Class LabelsInstance:↓Individual ObjectsSegmentation Mask:↓Pixel LabelsPopular Models:U-NetMask R-CNNMetrics:IoUDice ScoreDetection:↓Bounding BoxSegmentation:↓Exact Pixels

## Ultimate Interview Cheat Sheet

Image SegmentationDefinition:Classify Every PixelDetection:Object + BoxSegmentation:Object + PixelsSemantic Segmentation:Same-Class Objects Share LabelsInstance Segmentation:Separate ObjectsSegmentation Mask:Pixel LabelsPopular Models:U-NetMask R-CNNMetrics:IoUDice ScoreMedical Imaging:U-NetDetection + Segmentation:Mask R-CNNInterview Tip:Detection↓Bounding BoxSegmentation↓Pixel-Level Output

## Top Interview Questions from Chapter 7.9

- What is Image Segmentation?

- Difference between Detection and Segmentation?

- What is Semantic Segmentation?

- What is Instance Segmentation?

- Difference between Semantic and Instance Segmentation?

- What is a Segmentation Mask?

- What is U-Net?

- What is Mask R-CNN?

- What is Dice Score?

- Difference between IoU and Dice Score?

### Model Answer

### What is the difference between Semantic Segmentation and Instance Segmentation?

Semantic Segmentation assigns a class label to every pixel but does not distinguish between different objects of the same class. Instance Segmentation not only labels pixels but also separates individual objects of the same class.

### Progress Check

✓ Chapter 7.1 Introduction to Computer Vision✓ Chapter 7.2 Image Processing Fundamentals✓ Chapter 7.3 CNN✓ Chapter 7.4 Convolution Layer Deep Dive✓ Chapter 7.5 Pooling Layer Deep Dive✓ Chapter 7.6 Transfer Learning✓ Chapter 7.7 Data Augmentation✓ Chapter 7.8 Object Detection✓ Chapter 7.9 Image Segmentation

