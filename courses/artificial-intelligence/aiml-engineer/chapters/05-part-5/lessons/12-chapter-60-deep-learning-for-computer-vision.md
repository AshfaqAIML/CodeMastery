---
lesson_id: AIML-ENGINEER-CH05-L12
title: "Deep Learning for Computer Vision"
chapter_id: AIML-ENGINEER-CH05
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 24
order: 12
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-60-deep-learning-for-computer-vision"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Deep Learning for Computer Vision

### Learning Objectives

By the end of this chapter you will be able to:

- Build a complete image classification pipeline from raw images to predictions

- Apply data augmentation strategies to improve model generalization

- Understand ResNet's architecture and why residual connections matter

- Understand EfficientNet's compound scaling approach

- Apply transfer learning strategies effectively for real-world vision tasks

- Use Grad-CAM to visualize what a CNN is "looking at"

- Answer applied computer vision interview questions with practical depth

### Introduction

Chapter 55 covered CNN theory and classic architectures. This chapter is where that theory becomes a practical, end-to-end skill: building an image classification system the way it's actually done in industry — with proper data pipelines, augmentation, well-chosen pretrained architectures, and interpretability tools to sanity-check what the model has learned.

This is one of the most directly employable skills in the CV portion of this handbook. Nearly every computer vision role — from medical imaging startups to retail analytics to autonomous systems — starts with some version of the pipeline you'll build in this chapter.

### Image Classification Pipeline

### The End-to-End Flow

Raw Images → Preprocessing/Augmentation → DataLoader → 
Pretrained Backbone → Custom Head → Training Loop → 
Evaluation → Grad-CAM Interpretation → Deployment

A production image classification pipeline is rarely just "train a CNN." It is a sequence of deliberate engineering decisions, each of which affects final accuracy and reliability.

### Building the Pipeline in PyTorch

```py
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
from torchvision import transforms, models
from PIL import Image
import os

class ImageClassificationDataset(Dataset):
    """
    Generic image folder dataset.
    Expects structure: root/class_name/image.jpg
    """
    def __init__(self, root_dir, transform=None):
        self.root_dir = root_dir
        self.transform = transform
        self.classes = sorted(os.listdir(root_dir))
        self.class_to_idx = {cls: i for i, cls in enumerate(self.classes)}

        self.samples = []
        for cls in self.classes:
            cls_folder = os.path.join(root_dir, cls)
            for fname in os.listdir(cls_folder):
                self.samples.append((os.path.join(cls_folder, fname), self.class_to_idx[cls]))

    def __len__(self):
        return len(self.samples)

    def __getitem__(self, idx):
        img_path, label = self.samples[idx]
        image = Image.open(img_path).convert("RGB")
        if self.transform:
            image = self.transform(image)
        return image, label


# Standard ImageNet normalization — used because pretrained models expect it
IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD = [0.229, 0.224, 0.225]

train_transform = transforms.Compose([
    transforms.RandomResizedCrop(224),
    transforms.RandomHorizontalFlip(),
    transforms.ColorJitter(brightness=0.2, contrast=0.2, saturation=0.2),
    transforms.ToTensor(),
    transforms.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD),
])

val_transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD),
])

# train_dataset = ImageClassificationDataset("data/train", transform=train_transform)
# val_dataset = ImageClassificationDataset("data/val", transform=val_transform)

# train_loader = DataLoader(train_dataset, batch_size=32, shuffle=True, num_workers=4)
# val_loader = DataLoader(val_dataset, batch_size=32, shuffle=False, num_workers=4)
```

### Why Train and Validation Transforms Differ

Notice the training pipeline includes randomness (RandomResizedCrop, RandomHorizontalFlip, ColorJitter) while the validation pipeline uses deterministic resizing (Resize + CenterCrop). Augmentation should only be applied during training — validation and test data must be evaluated consistently, without random variation, to get a reliable measure of true model performance.

### Data Augmentation Strategies

### Why Augmentation Matters

Deep networks are data-hungry, and labeled image data is expensive to collect. Data augmentation artificially expands the effective size and diversity of a training set by applying label-preserving transformations, which reduces overfitting and improves generalization to real-world variation (different lighting, angles, crops) the model will encounter in production.

### Common Augmentation Techniques

```py
import torchvision.transforms as T

geometric_augmentations = T.Compose([
    T.RandomHorizontalFlip(p=0.5),
    T.RandomRotation(degrees=15),
    T.RandomResizedCrop(224, scale=(0.8, 1.0)),
    T.RandomAffine(degrees=0, translate=(0.1, 0.1)),
])

color_augmentations = T.Compose([
    T.ColorJitter(brightness=0.3, contrast=0.3, saturation=0.3, hue=0.1),
    T.RandomGrayscale(p=0.1),
])

noise_and_occlusion = T.Compose([
    T.GaussianBlur(kernel_size=3),
    T.RandomErasing(p=0.25),   # Applied AFTER ToTensor() — simulates occlusion
])
```

### Advanced Augmentation: Mixup and CutMix

Mixup blends two images and their labels together linearly:

```py
$$\tilde{x} = \lambda x_i + (1-\lambda) x_j, \quad \tilde{y} = \lambda y_i + (1-\lambda) y_j$$
```

```py
import numpy as np

def mixup(images, labels, alpha=0.2):
    """
    images: (batch, C, H, W), labels: (batch, num_classes) one-hot
    Returns mixed images and a soft label blend
    """
    batch_size = images.size(0)
    lam = np.random.beta(alpha, alpha)
    perm = torch.randperm(batch_size)

    mixed_images = lam * images + (1 - lam) * images[perm]
    mixed_labels = lam * labels + (1 - lam) * labels[perm]

    return mixed_images, mixed_labels
```

CutMix cuts a rectangular patch from one image and pastes it into another, mixing labels proportionally to the patch area — this tends to preserve more local structure than Mixup while still providing a strong regularization effect. Both techniques are standard in modern image classification training recipes and frequently mentioned in interviews as regularization tools beyond dropout and weight decay.

### Augmentation Trade-offs

Augmentation that is too aggressive can distort images past the point of being label-preserving — for example, extreme rotation on digit classification can turn a "6" into a "9". Augmentation strategy should always be chosen with the specific task and domain in mind, not applied as a generic default.

### ResNet Deep Dive

### Recap: The Problem ResNet Solves

Chapter 55 introduced ResNet briefly. Here's the deeper mechanics. Before ResNet (2015), stacking more layers in a CNN often made performance worse, not because of overfitting, but because very deep networks became harder to optimize — gradients either vanished or the network struggled to learn even an identity mapping through many stacked non-linear layers.

### The Residual Block

ResNet's key insight: instead of asking a stack of layers to learn a desired mapping H(x) directly, ask them to learn the residual F(x) = H(x) - x, then add the input back:

$$H(x) = F(x) + x$$

```py
class ResidualBlock(nn.Module):
    """Basic ResNet block (used in ResNet-18/34)"""
    def __init__(self, in_channels, out_channels, stride=1):
        super().__init__()
        self.conv1 = nn.Conv2d(in_channels, out_channels, kernel_size=3,
                                stride=stride, padding=1, bias=False)
        self.bn1 = nn.BatchNorm2d(out_channels)
        self.conv2 = nn.Conv2d(out_channels, out_channels, kernel_size=3,
                                stride=1, padding=1, bias=False)
        self.bn2 = nn.BatchNorm2d(out_channels)
        self.relu = nn.ReLU(inplace=True)

        # Shortcut connection — projects input if dimensions don't match
        self.shortcut = nn.Sequential()
        if stride != 1 or in_channels != out_channels:
            self.shortcut = nn.Sequential(
                nn.Conv2d(in_channels, out_channels, kernel_size=1,
                          stride=stride, bias=False),
                nn.BatchNorm2d(out_channels)
            )

    def forward(self, x):
        identity = self.shortcut(x)

        out = self.relu(self.bn1(self.conv1(x)))
        out = self.bn2(self.conv2(out))

        out += identity          # The residual (skip) connection
        out = self.relu(out)
        return out
```

### Why This Works

If the optimal transformation for a block really is close to the identity function, it's far easier for the network to learn F(x) ≈ 0 (push weights toward zero) than to learn H(x) = x exactly through a stack of non-linear layers. The skip connection also gives gradients a direct path back to earlier layers during backpropagation, largely solving the vanishing gradient problem that plagued very deep plain CNNs.

### Bottleneck Blocks (ResNet-50/101/152)

Deeper ResNet variants use a "bottleneck" design — 1×1 convolutions reduce, then restore, channel dimensions around a 3×3 convolution, reducing compute cost while preserving representational capacity:

```py
class BottleneckBlock(nn.Module):
    """Bottleneck block used in ResNet-50/101/152 — reduces compute cost"""
    expansion = 4

    def __init__(self, in_channels, out_channels, stride=1):
        super().__init__()
        self.conv1 = nn.Conv2d(in_channels, out_channels, kernel_size=1, bias=False)
        self.bn1 = nn.BatchNorm2d(out_channels)

        self.conv2 = nn.Conv2d(out_channels, out_channels, kernel_size=3,
                                stride=stride, padding=1, bias=False)
        self.bn2 = nn.BatchNorm2d(out_channels)

        self.conv3 = nn.Conv2d(out_channels, out_channels * self.expansion,
                                kernel_size=1, bias=False)
        self.bn3 = nn.BatchNorm2d(out_channels * self.expansion)

        self.relu = nn.ReLU(inplace=True)

        self.shortcut = nn.Sequential()
        if stride != 1 or in_channels != out_channels * self.expansion:
            self.shortcut = nn.Sequential(
                nn.Conv2d(in_channels, out_channels * self.expansion,
                          kernel_size=1, stride=stride, bias=False),
                nn.BatchNorm2d(out_channels * self.expansion)
            )

    def forward(self, x):
        identity = self.shortcut(x)

        out = self.relu(self.bn1(self.conv1(x)))
        out = self.relu(self.bn2(self.conv2(out)))
        out = self.bn3(self.conv3(out))

        out += identity
        out = self.relu(out)
        return out
```

### Using Pretrained ResNet (What You'll Actually Do in Practice)

from torchvision import models

# Load ResNet-50 pretrained on ImageNet
resnet50 = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V2)

# Replace the final classification layer for a custom task
num_classes = 10
resnet50.fc = nn.Linear(resnet50.fc.in_features, num_classes)

print(resnet50.fc)   # Linear(in_features=2048, out_features=10, bias=True)

### EfficientNet Deep Dive

### The Scaling Problem

Before EfficientNet (2019), improving a CNN's accuracy typically meant scaling one dimension arbitrarily — more layers (depth), more channels (width), or higher input resolution — often through manual trial and error, and usually one dimension at a time.

### Compound Scaling

EfficientNet's key insight is that depth, width, and resolution should be scaled together, in a fixed ratio, rather than independently:

```py
$$\text{depth} = \alpha^\phi, \quad \text{width} = \beta^\phi, \quad \text{resolution} = \gamma^\phi$$
```

subject to $\alpha \cdot \beta^2 \cdot \gamma^2 \approx 2$, where φ is a single compound coefficient controlling how much to scale the whole network up or down. This produced a family of models (EfficientNet-B0 through B7) with a principled, consistent scaling strategy — each step up trades more compute for higher accuracy in a predictable, well-balanced way.

### Why EfficientNet Achieves Better Accuracy-per-Parameter

EfficientNet-B0 (the base model) uses MBConv blocks (mobile inverted bottleneck convolutions with depthwise separable convolutions, introduced in MobileNet) combined with squeeze-and-excitation attention modules that let the network re-weight channels based on their importance. The result: EfficientNet models consistently match or beat ResNet-family accuracy with substantially fewer parameters and FLOPs — a major reason they're preferred for resource-constrained or mobile/edge deployment.

from torchvision import models

efficientnet_b0 = models.efficientnet_b0(weights=models.EfficientNet_B0_Weights.IMAGENET1K_V1)

# Replace the classifier head
num_classes = 10
in_features = efficientnet_b0.classifier[1].in_features
efficientnet_b0.classifier[1] = nn.Linear(in_features, num_classes)

### ResNet vs EfficientNet — Practical Comparison

### Transfer Learning Strategies

### Why Transfer Learning Works

CNNs trained on large datasets like ImageNet learn a hierarchy of features: early layers learn generic patterns (edges, textures, colors) that transfer across almost any visual task, while later layers learn increasingly task-specific, high-level features (object parts, specific class discriminators). Transfer learning reuses the generic early-layer knowledge instead of learning it from scratch, which is especially valuable when your own labeled dataset is small.

### Strategy 1: Feature Extraction (Frozen Backbone)

Freeze all pretrained layers and train only a new classification head. Best when your dataset is small and similar in domain to ImageNet (natural images).

model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V2)

# Freeze all backbone parameters
for param in model.parameters():
    param.requires_grad = False

# Replace and train only the final layer
model.fc = nn.Linear(model.fc.in_features, num_classes)   # requires_grad=True by default

# Only the new layer's parameters will be updated
optimizer = torch.optim.Adam(model.fc.parameters(), lr=1e-3)

### Strategy 2: Fine-Tuning (Unfrozen Backbone)

Unfreeze some or all pretrained layers and continue training the whole network at a low learning rate. Best when you have a moderately sized dataset, or when your domain differs meaningfully from natural images (e.g., medical scans, satellite imagery).

model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V2)
model.fc = nn.Linear(model.fc.in_features, num_classes)

# Fine-tune the last two residual stages plus the new head; keep early layers frozen
for name, param in model.named_parameters():
    if "layer3" in name or "layer4" in name or "fc" in name:
        param.requires_grad = True
    else:
        param.requires_grad = False

# Use a much smaller learning rate than training from scratch
optimizer = torch.optim.Adam(
    filter(lambda p: p.requires_grad, model.parameters()), lr=1e-5
)

### Choosing a Strategy

A very small learning rate (typically 10-100x smaller than training from scratch) is essential when fine-tuning pretrained weights — large updates can destroy the useful features the model already learned, a failure mode sometimes called "catastrophic forgetting."

### Grad-CAM Visualization

### Why Interpretability Matters

A CNN can achieve high accuracy while relying on the wrong features — for example, a model classifying "wolf vs. husky" that actually learned to detect snow in the background rather than the animal itself. Grad-CAM (Gradient-weighted Class Activation Mapping) produces a heatmap showing which regions of an image most influenced the model's prediction, making this kind of failure visible and debuggable.

### How Grad-CAM Works

Grad-CAM computes the gradient of the predicted class score with respect to the feature maps of a chosen convolutional layer (typically the last one before pooling). These gradients are globally averaged to produce importance weights for each feature map channel, which are then used to compute a weighted combination of the feature maps — highlighting the regions that most contributed to the prediction.

```py
$$\alpha_k = \frac{1}{Z}\sum_{i}\sum_{j}\frac{\partial y^c}{\partial A_{ij}^k}, \quad L_{Grad-CAM} = \text{ReLU}\left(\sum_k \alpha_k A^k\right)$$
```

Where A^k is the k-th feature map, y^c is the score for class c, and the final ReLU keeps only features with a positive influence on the class of interest.

### Grad-CAM Implementation

```py
import torch
import torch.nn.functional as F

class GradCAM:
    def __init__(self, model, target_layer):
        self.model = model
        self.target_layer = target_layer
        self.gradients = None
        self.activations = None

        target_layer.register_forward_hook(self._save_activation)
        target_layer.register_full_backward_hook(self._save_gradient)

    def _save_activation(self, module, input, output):
        self.activations = output.detach()

    def _save_gradient(self, module, grad_input, grad_output):
        self.gradients = grad_output[0].detach()

    def generate(self, input_tensor, class_idx=None):
        self.model.eval()
        output = self.model(input_tensor)

        if class_idx is None:
            class_idx = output.argmax(dim=1).item()

        self.model.zero_grad()
        class_score = output[0, class_idx]
        class_score.backward()

        # Global average pool the gradients -> per-channel importance weights
        weights = self.gradients.mean(dim=(2, 3), keepdim=True)   # (1, C, 1, 1)

        # Weighted combination of activation maps
        cam = (weights * self.activations).sum(dim=1, keepdim=True)  # (1, 1, H, W)
        cam = F.relu(cam)

        # Normalize to [0, 1] for visualization
        cam = cam.squeeze().cpu().numpy()
        cam = (cam - cam.min()) / (cam.max() - cam.min() + 1e-8)

        return cam, class_idx


# Example usage
model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V2)
target_layer = model.layer4[-1].conv3   # Last conv layer before pooling

grad_cam = GradCAM(model, target_layer)

dummy_input = torch.rand(1, 3, 224, 224, requires_grad=True)
heatmap, predicted_class = grad_cam.generate(dummy_input)

print(f"Predicted class index: {predicted_class}")
print(f"Heatmap shape: {heatmap.shape}")   # Roughly (7, 7) for ResNet-50 at 224x224 input
```

The resulting low-resolution heatmap is typically upsampled and overlaid on the original image (using a color map like jet), producing the familiar red-highlighted "attention region" visualizations seen in CV papers and dashboards.

### Common Mistakes

Forgetting to normalize with ImageNet statistics when using pretrained models. Pretrained backbones expect input normalized with the exact mean/std used during their original training. Using different normalization (or none) significantly degrades transfer learning performance.

Applying augmentation to validation/test data. This introduces randomness into your evaluation metric, making it inconsistent and unreliable for comparing model checkpoints or reporting final performance.

Using too high a learning rate when fine-tuning. Pretrained weights already encode useful features; a learning rate appropriate for training from scratch can rapidly destroy them. Always use a much smaller rate (or a warmup + decay schedule) when fine-tuning.

Freezing the entire backbone when the dataset is large and different from ImageNet. With enough data and a domain gap from natural images (e.g., medical or satellite imagery), keeping the entire backbone frozen leaves useful accuracy on the table — fine-tuning at least some deeper layers usually helps.

Trusting accuracy alone without interpretability checks. A high-accuracy model can still rely on spurious correlations. Grad-CAM (or similar tools) should be a standard sanity check before deploying a vision model, particularly in sensitive domains like medical imaging.

### Interview Questions

### Beginner Level

Why do we normalize images with ImageNet mean and standard deviation when using a pretrained model?

The pretrained model's weights were learned on data normalized with these specific statistics. Feeding it data with a different distribution shifts the input away from what the network's early layers expect, degrading performance. Matching the original normalization keeps the input distribution consistent with what the model learned on.

What is the difference between feature extraction and fine-tuning in transfer learning?

Feature extraction freezes the pretrained backbone entirely and trains only a new classification head on top of it. Fine-tuning unfreezes some or all of the backbone and continues training it (typically at a low learning rate) alongside the new head, allowing the model to adapt its learned features to the new task.

What problem does the residual (skip) connection in ResNet solve?

It addresses the degradation problem in very deep networks, where adding more layers made training harder rather than improving accuracy, largely due to vanishing gradients and difficulty learning identity mappings through many stacked non-linear layers. The skip connection gives gradients a direct path backward and makes learning an identity mapping trivial when that's the optimal behavior for a block.

### Intermediate Level

Explain EfficientNet's compound scaling and why it improves over scaling a single dimension.

Compound scaling increases network depth, width, and input resolution together, in a fixed ratio controlled by a single coefficient, rather than scaling just one dimension (e.g., only adding more layers). Scaling only one dimension hits diminishing returns quickly — a very deep but narrow network, or a wide but shallow one, tends to underperform a balanced model at the same total compute budget. EfficientNet's balanced scaling was found empirically and theoretically to achieve better accuracy per unit of compute.

How would you decide whether to freeze or fine-tune a pretrained backbone for a new task?

The decision depends mainly on dataset size and domain similarity to the pretraining data. Small dataset + similar domain (e.g., natural images) → freeze the backbone and train only the head, to avoid overfitting. Larger dataset or different domain (e.g., medical images) → fine-tune some or all of the backbone at a low learning rate, since the pretrained features may need meaningful adaptation.

What does Grad-CAM actually visualize, and what are its limitations?

Grad-CAM visualizes which spatial regions of the input most influenced a specific class prediction, using gradients flowing back into a chosen convolutional layer's feature maps. A key limitation is resolution — because it's computed at a late convolutional layer, the resulting heatmap is coarse (e.g., 7×7) and must be upsampled, which can blur precise localization. It also only reflects the layer chosen — different layers can produce meaningfully different heatmaps.

### Advanced Level

Why does fine-tuning typically require a much smaller learning rate than training from scratch?

Pretrained weights already encode useful, well-calibrated features learned from a much larger dataset than you likely have. Large gradient updates (appropriate for randomly initialized weights) can rapidly overwrite this useful information — a phenomenon sometimes called catastrophic forgetting — degrading performance rather than improving it. A small learning rate allows the model to gently adapt its existing features to the new task rather than discarding them.

Compare the trade-offs of Mixup and standard geometric/color augmentation, and explain a scenario where Mixup could hurt rather than help.

Standard geometric/color augmentations preserve the semantic content of a single image while varying its presentation (crop, rotation, brightness). Mixup instead blends two different images and their labels linearly, which acts as a strong regularizer and has been shown to improve calibration and robustness to adversarial-like perturbations. However, Mixup can hurt performance in tasks where blending images destroys meaningful local structure needed for the task — for example, in fine-grained classification tasks that depend on precise textures or shapes, or in object detection/segmentation, where blended labels don't correspond to any coherent spatial region.

In the residual block equation H(x) = F(x) + x, what happens when the input and output dimensions don't match, and how is this handled?

When a residual block changes the number of channels or spatial resolution (e.g., via a stride-2 convolution for downsampling), the identity shortcut x cannot be added directly to F(x), since their shapes differ. This is handled with a projection shortcut — typically a 1×1 convolution (with matching stride) plus batch normalization on the shortcut path — that transforms x into the same shape as F(x) before the addition, without introducing significant additional non-linear capacity to the shortcut path itself.

### Practical Exercises

Exercise 1: Implement Mixup and integrate it into a training loop for a small image classifier, training with and without it, and compare validation accuracy and validation loss curves.

Exercise 2: Using the ImageClassificationDataset class, add support for computing per-class sample counts and printing a warning if any class has significantly fewer samples than others (class imbalance check).

Exercise 3: Load a pretrained ResNet-18 and EfficientNet-B0, count and print the total number of trainable parameters in each, and compare against the table in this chapter.

Exercise 4: Extend the GradCAM class to overlay the generated heatmap on top of the original input image using a color map, and save the result as an image file.

Exercise 5: Write a short comparison (3-4 sentences) of when you would choose feature extraction versus full fine-tuning for a project classifying satellite images into land-use categories, given a dataset of 2,000 labeled images.

### Mini Project: Transfer Learning Image Classifier with Grad-CAM Explainability

```py
# transfer_learning_classifier.py
# End-to-end transfer learning pipeline with Grad-CAM interpretability check

import torch
import torch.nn as nn
import torch.nn.functional as F
from torchvision import models, transforms
import numpy as np

IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD = [0.229, 0.224, 0.225]

class TransferLearningClassifier:
    def __init__(self, num_classes, freeze_backbone=True, device="cpu"):
        self.device = device
        self.model = models.resnet18(weights=models.ResNet18_Weights.IMAGENET1K_V1)

        if freeze_backbone:
            for param in self.model.parameters():
                param.requires_grad = False

        self.model.fc = nn.Linear(self.model.fc.in_features, num_classes)
        self.model.to(device)

        trainable_params = [p for p in self.model.parameters() if p.requires_grad]
        self.optimizer = torch.optim.Adam(trainable_params, lr=1e-3)
        self.criterion = nn.CrossEntropyLoss()

        # Grad-CAM setup on the last conv layer
        self.target_layer = self.model.layer4[-1].conv2
        self.gradients = None
        self.activations = None
        self.target_layer.register_forward_hook(self._save_activation)
        self.target_layer.register_full_backward_hook(self._save_gradient)

    def _save_activation(self, module, input, output):
        self.activations = output.detach()

    def _save_gradient(self, module, grad_input, grad_output):
        self.gradients = grad_output[0].detach()

    def train_step(self, images, labels):
        self.model.train()
        images, labels = images.to(self.device), labels.to(self.device)

        self.optimizer.zero_grad()
        outputs = self.model(images)
        loss = self.criterion(outputs, labels)
        loss.backward()
        self.optimizer.step()

        preds = outputs.argmax(dim=1)
        accuracy = (preds == labels).float().mean().item()
        return loss.item(), accuracy

    def evaluate(self, images, labels):
        self.model.eval()
        with torch.no_grad():
            images, labels = images.to(self.device), labels.to(self.device)
            outputs = self.model(images)
            loss = self.criterion(outputs, labels)
            preds = outputs.argmax(dim=1)
            accuracy = (preds == labels).float().mean().item()
        return loss.item(), accuracy

    def explain_prediction(self, image_tensor):
        """Generate a Grad-CAM heatmap for a single image"""
        self.model.eval()
        image_tensor = image_tensor.unsqueeze(0).to(self.device).requires_grad_(True)

        output = self.model(image_tensor)
        predicted_class = output.argmax(dim=1).item()

        self.model.zero_grad()
        output[0, predicted_class].backward()

        weights = self.gradients.mean(dim=(2, 3), keepdim=True)
        cam = F.relu((weights * self.activations).sum(dim=1, keepdim=True))
        cam = cam.squeeze().cpu().numpy()
        cam = (cam - cam.min()) / (cam.max() - cam.min() + 1e-8)

        return cam, predicted_class


def generate_dummy_batch(batch_size=16, num_classes=5):
    """Simulate a labeled image batch for demonstration purposes"""
    images = torch.rand(batch_size, 3, 224, 224)
    labels = torch.randint(0, num_classes, (batch_size,))
    return images, labels


def main():
    torch.manual_seed(42)
    device = "cuda" if torch.cuda.is_available() else "cpu"
    num_classes = 5

    print(f"Using device: {device}\n")
    classifier = TransferLearningClassifier(num_classes=num_classes,
                                             freeze_backbone=True, device=device)

    print("Training (feature extraction — frozen backbone)...\n")
    for epoch in range(5):
        train_images, train_labels = generate_dummy_batch(num_classes=num_classes)
        loss, acc = classifier.train_step(train_images, train_labels)
        print(f"Epoch {epoch+1} | Loss: {loss:.4f} | Accuracy: {acc:.2%}")

    print("\nEvaluating on a held-out simulated batch...")
    val_images, val_labels = generate_dummy_batch(num_classes=num_classes)
    val_loss, val_acc = classifier.evaluate(val_images, val_labels)
    print(f"Validation Loss: {val_loss:.4f} | Validation Accuracy: {val_acc:.2%}")

    print("\nGenerating Grad-CAM explanation for a single sample...")
    sample_image = val_images[0]
    heatmap, predicted_class = classifier.explain_prediction(sample_image)
    print(f"Predicted class: {predicted_class}")
    print(f"Grad-CAM heatmap shape: {heatmap.shape}")
    print(f"Heatmap value range: [{heatmap.min():.3f}, {heatmap.max():.3f}]")


if __name__ == "__main__":
    main()
```

What this project teaches:

- A complete transfer learning workflow: load pretrained backbone → freeze → replace head → train → evaluate

- Wiring up Grad-CAM hooks directly into a working classifier for built-in explainability

- The practical shape of a professional CV project: not just accuracy, but a sanity check on why the model predicts what it predicts

### Chapter Summary

- A professional image classification pipeline includes deliberate preprocessing, augmentation, pretrained backbone selection, training, evaluation, and interpretability — not just "train a CNN"

- Data augmentation (geometric, color, Mixup, CutMix) improves generalization by exposing the model to more visual variation without collecting more labeled data

- Augmentation should be applied only to training data, never validation/test data

- ResNet's residual connections solve the degradation problem in deep networks by making identity mappings easy to learn and giving gradients a direct backward path

- EfficientNet's compound scaling balances depth, width, and resolution together, achieving strong accuracy-per-parameter efficiency

- Transfer learning has two main strategies: feature extraction (frozen backbone) for small/similar datasets, and fine-tuning (unfrozen, low LR) for larger or more different datasets

- Grad-CAM visualizes which image regions most influenced a prediction, using gradients flowing into a chosen convolutional layer — an essential interpretability and debugging tool before deployment

### Cheat Sheet

# ImageNet normalization (required for pretrained models)
mean = [0.485, 0.456, 0.406]
std  = [0.229, 0.224, 0.225]

# Feature extraction
for param in model.parameters():
    param.requires_grad = False
model.fc = nn.Linear(model.fc.in_features, num_classes)

# Fine-tuning (low LR, partial unfreeze)
for name, param in model.named_parameters():
    param.requires_grad = "layer4" in name or "fc" in name
optimizer = Adam(filter(lambda p: p.requires_grad, model.parameters()), lr=1e-5)

# Residual connection
out = F(x)          # conv -> bn -> relu -> conv -> bn
out += shortcut(x)  # identity or 1x1 conv projection
out = relu(out)

# Grad-CAM core steps
1. Forward pass, get class score
2. Backward pass on that class score
3. Global-average-pool gradients -> channel weights
4. Weighted sum of activations -> ReLU -> heatmap

# Strategy chooser
Small dataset + similar domain   -> freeze backbone
Large dataset OR different domain -> fine-tune (low LR)

### Revision Notes

- Train transforms include randomness (augmentation); validation/test transforms are deterministic

- ResNet: H(x) = F(x) + x — learning the residual is easier than learning the full mapping directly

- Bottleneck blocks (1x1 → 3x3 → 1x1) reduce compute cost in deeper ResNets

- EfficientNet compound scaling: depth, width, resolution scaled together via one coefficient φ

- EfficientNet uses MBConv blocks + squeeze-and-excitation for efficiency

- Feature extraction = frozen backbone, train head only; Fine-tuning = unfrozen (some/all), low LR

- Catastrophic forgetting = large LR during fine-tuning destroys pretrained features

- Grad-CAM weight = global average of gradients per channel; final heatmap uses ReLU (positive influence only)

- Mixup blends images AND labels linearly; CutMix pastes patches and mixes labels by area

### Recommended Free Resources

- He et al., "Deep Residual Learning for Image Recognition" (ResNet paper): https://arxiv.org/abs/1512.03385

- Tan & Le, "EfficientNet: Rethinking Model Scaling for CNNs": https://arxiv.org/abs/1905.11946

- Selvaraju et al., "Grad-CAM: Visual Explanations from Deep Networks": https://arxiv.org/abs/1610.02391

- PyTorch Transfer Learning Tutorial (official): https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html

- timm Library (PyTorch Image Models) — pretrained backbones: https://github.com/huggingface/pytorch-image-models

### Assignment

Build a Medical Image Triage Classifier with Explainability Report:

- Use a small public medical imaging dataset (e.g., a chest X-ray or skin lesion dataset) or simulate one with the dummy data pattern from this chapter's mini project

- Train two versions: (a) frozen-backbone feature extraction, (b) partial fine-tuning of the last block

- Compare validation accuracy, precision, and recall between the two strategies

- Generate Grad-CAM heatmaps for at least 5 correctly classified and 2 incorrectly classified samples

- Write a short "explainability report" — for the misclassified samples, describe what the heatmap suggests the model was focusing on, and whether that focus seems clinically reasonable or suspicious (e.g., focusing on a text label or scan artifact rather than the anatomical region of interest)

CHECKPOINT: Current Position: Part 9 → Chapter 61 Complete Next: Part 9 → Chapter 62: Object Detection

Type "Continue" to proceed to Chapter 62.

