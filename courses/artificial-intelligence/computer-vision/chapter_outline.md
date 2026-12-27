# Computer Vision — Chapter Outline

> Course ID `COMPUTER-VISION` · domain `artificial-intelligence` · 12 chapters · 46 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master computer vision: image processing, CNNs, object detection, segmentation, and modern transformer-based vision models. Teaching machines to see and interpret images. The course is designed as a complete beginner-to-competency journey: What Computer Vision Is → Images as Numbers → Classical Techniques That Still Matter → Features and Matching → Neural Networks for Images → Image Classification → Object Detection → Segmentation → Beyond Still Images → Building Real Vision Systems → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain how images become numbers and how both classical and neural techniques extract meaning from them.
- Build image-processing pipelines: filtering, edge detection, contours and feature matching.
- Train and deploy a small convolutional neural network for a real classification task.
- Run pretrained detection and segmentation models and understand a complete vision system from data to production.

## Complete Chapter Index

### Chapter 1 — What Computer Vision Is

- **Directory:** `chapters/01-what-computer-vision-is`
- **Purpose:** Frame the field: why pixels are hard, what a vision pipeline looks like, and how the course moves from pixels to products.
- **Learning objectives:**
  - Explain what computer vision is and the real products it powers.
  - Explain why seeing is easy for humans and hard for machines.
  - Name the stages from image capture to decision in real systems.
  - Map the course chapters onto the classical-to-modern learning path.
- **Concepts:** pixels to meaning; pipeline thinking; classical vs learned methods.
- **Lessons:**
  - 1. Introduction to Computer Vision *(published)*
  - 2. Why Vision Is Hard for Computers *(planned)*
  - 3. The Pipeline of a Vision System *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners annotate a photo by hand with what a program would need to detect, and compare their notes with a pretrained model's output.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what computer vision is and the real products it powers?

### Chapter 2 — Images as Numbers

- **Directory:** `chapters/02-images-as-numbers`
- **Purpose:** Make pixels concrete: colour channels, coordinate systems, basic operations and the statistics of exposure.
- **Learning objectives:**
  - Explain how a colour image is three grids of numbers and index them in code.
  - Load, inspect, convert and save images with a vision library.
  - Apply geometric operations and explain the interpolation choices they hide.
  - Read an image's histogram and use it to diagnose and repair bad lighting.
- **Concepts:** pixels and channels; image I/O; crop, resize, filter; histograms.
- **Lessons:**
  - 1. Pixels and Colour Channels *(planned)*
  - 2. Reading and Writing Images in Code *(planned)*
  - 3. Crop, Resize and Basic Operations *(planned)*
  - 4. Histograms and Exposure *(planned)*
- **Practical work:** Learners load real photos in code, inspect pixel values, and fix an over-exposed shot with a histogram operation.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Computer Vision Is)
- **Expected competencies:** Can you, in your own words and without notes, explain how a colour image is three grids of numbers and index them in code?

### Chapter 3 — Classical Techniques That Still Matter

- **Directory:** `chapters/03-classical-techniques-that-still-matter`
- **Purpose:** Learn the pre-neural toolkit that production systems still use daily: blur, edges, thresholds and shapes.
- **Learning objectives:**
  - Explain and apply neighbourhood filters and their kernel arithmetic.
  - Detect edges with gradient operators and explain what they respond to.
  - Separate objects from background and trace their outlines.
  - Clean up binary masks with morphological operations.
- **Concepts:** filtering; gradients and edges; thresholding; contours and morphology.
- **Lessons:**
  - 1. Blurring and Sharpening *(planned)*
  - 2. Edges and Gradients *(planned)*
  - 3. Thresholding and Contours *(planned)*
  - 4. Morphology and Small Fixes *(planned)*
- **Practical work:** Learners build a document-scanner effect: blur → edges → threshold → contour, then count coins in a photo.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Images as Numbers)
- **Expected competencies:** Can you, in your own words and without notes, explain and apply neighbourhood filters and their kernel arithmetic?

### Chapter 4 — Features and Matching

- **Directory:** `chapters/04-features-and-matching`
- **Purpose:** Find and describe distinctive points so images can be matched, stitched and recognised — the classical bridge to modern learning.
- **Learning objectives:**
  - Define a distinctive image location and why matching needs descriptions, not pixels.
  - Run corner-style detectors and visualise what they find.
  - Describe regions numerically and match them across images.
  - Combine detection, matching and transformation into a stitched panorama.
- **Concepts:** features; keypoint detection; descriptors; image stitching.
- **Lessons:**
  - 1. What a Feature Is *(planned)*
  - 2. Detecting Keypoints *(planned)*
  - 3. Descriptors and Matching *(planned)*
  - 4. Panoramas: A First Win *(planned)*
- **Practical work:** Learners detect keypoints in two photos of the same scene, match them and stitch a rough panorama.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Classical Techniques That Still Matter)
- **Expected competencies:** Can you, in your own words and without notes, define a distinctive image location and why matching needs descriptions, not pixels?

### Chapter 5 — Neural Networks for Images

- **Directory:** `chapters/05-neural-networks-for-images`
- **Purpose:** Move from hand-designed filters to learned ones: convolution, trained on a real dataset in the learner's own runtime.
- **Learning objectives:**
  - Connect hand-written kernels to convolutional weights a network learns.
  - Compute a small convolution by hand and predict output sizes.
  - Train a convolutional network end to end and read its learning curves.
  - Grow effective dataset size with justified image transforms.
- **Concepts:** learned filters; convolution by hand; small CNNs; data augmentation.
- **Lessons:**
  - 1. From Filters to Learned Filters *(planned)*
  - 2. Convolution, Recapped by Hand *(planned)*
  - 3. Training a Small CNN *(planned)*
  - 4. Data Augmentation *(planned)*
- **Practical work:** Learners train a small CNN on a public dataset and log accuracy per epoch, with and without augmentation.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Features and Matching)
- **Expected competencies:** Can you, in your own words and without notes, connect hand-written kernels to convolutional weights a network learns?

### Chapter 6 — Image Classification

- **Directory:** `chapters/06-image-classification`
- **Purpose:** Master the gateway task of vision: classify images, borrow pretrained power through transfer learning, and understand failures.
- **Learning objectives:**
  - Frame classification, its labels and its honest evaluation metrics.
  - Adapt a pretrained network to a new task with tiny data.
  - Inspect what made a network decide with saliency-style explanations.
  - Collect, classify and explain a model's mistakes with mislabelled and out-of-distribution images.
- **Concepts:** classification; transfer learning; interpretability; failure analysis.
- **Lessons:**
  - 1. The Classification Task *(planned)*
  - 2. Transfer Learning for Vision *(planned)*
  - 3. Interpreting Predictions *(planned)*
  - 4. Failure Cases *(planned)*
- **Practical work:** Learners fine-tune a pretrained model on a small custom class set and write a failure-case report.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Neural Networks for Images)
- **Expected competencies:** Can you, in your own words and without notes, frame classification, its labels and its honest evaluation metrics?

### Chapter 7 — Object Detection

- **Directory:** `chapters/07-object-detection`
- **Purpose:** Move from naming images to finding things in them: boxes, detectors and the data work that feeds them.
- **Learning objectives:**
  - Explain bounding boxes and the detection task's output format.
  - Explain how current single-stage detectors work conceptually.
  - Run inference with a pretrained model and filter its results by confidence.
  - Annotate a small dataset correctly and train a custom detector.
- **Concepts:** localisation; detection models; running pretrained detectors; annotation.
- **Lessons:**
  - 1. Finding Things, Not Just Naming Them *(planned)*
  - 2. A Modern Detector at a Glance *(planned)*
  - 3. Running a Pretrained Detector *(planned)*
  - 4. Labelling Data for Detection *(planned)*
- **Practical work:** Learners run a pretrained detector on their own photos, then label 30 images and fine-tune on them.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Image Classification)
- **Expected competencies:** Can you, in your own words and without notes, explain bounding boxes and the detection task's output format?

### Chapter 8 — Segmentation

- **Directory:** `chapters/08-segmentation`
- **Purpose:** Push precision to the pixel: semantic and instance segmentation, the models that do them and where they pay off.
- **Learning objectives:**
  - Explain segmentation and how it differs from detection.
  - Distinguish the two segmentation families with visual examples.
  - Generate masks with a pretrained model and post-process them.
  - Solve background removal and region counting end to end.
- **Concepts:** per-pixel classification; semantic vs instance; mask quality; applications.
- **Lessons:**
  - 1. Classifying Every Pixel *(planned)*
  - 2. Semantic versus Instance Segmentation *(planned)*
  - 3. Running a Segmentation Model *(planned)*
  - 4. Hands-On Segmentation Projects *(planned)*
- **Practical work:** Learners segment objects from cluttered backgrounds and measure mask quality with IoU.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Object Detection)
- **Expected competencies:** Can you, in your own words and without notes, explain segmentation and how it differs from detection?

### Chapter 9 — Beyond Still Images

- **Directory:** `chapters/09-beyond-still-images`
- **Purpose:** Extend vision through time and into three dimensions, and meet the models that combine seeing with language.
- **Learning objectives:**
  - Extend image techniques along the time axis and reuse frame-level models.
  - Follow objects across frames and handle identity through occlusions.
  - Explain how cameras and models estimate depth at a survey level.
  - Use models that caption, answer and reason about images in natural language.
- **Concepts:** video; tracking; depth and 3D; vision-language models.
- **Lessons:**
  - 1. Video: Frames plus Time *(planned)*
  - 2. Tracking *(planned)*
  - 3. Depth and 3D, Gently *(planned)*
  - 4. Vision-Language Models *(planned)*
- **Practical work:** Learners track an object across video frames and query a photo with natural-language questions.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Segmentation)
- **Expected competencies:** Can you, in your own words and without notes, extend image techniques along the time axis and reuse frame-level models?

### Chapter 10 — Building Real Vision Systems

- **Directory:** `chapters/10-building-real-vision-systems`
- **Purpose:** Face the 80 percent of vision work that is not modelling: data collection, deployment, latency and monitoring.
- **Learning objectives:**
  - Plan collection, labelling and class balance before any training begins.
  - Package a model behind an interface and test it like software.
  - Compare CPU, GPU and edge deployment with realistic budgets.
  - Detect drift and silent failures from real-world inputs.
- **Concepts:** data-first projects; from notebook to app; latency and hardware; production monitoring.
- **Lessons:**
  - 1. Data Is the Project *(planned)*
  - 2. From Notebook to Application *(planned)*
  - 3. Latency and Hardware *(planned)*
  - 4. Monitoring in Production *(planned)*
- **Practical work:** Learners take a notebook model to a small deployed endpoint and write a monitoring plan for drift.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Beyond Still Images)
- **Expected competencies:** Can you, in your own words and without notes, plan collection, labelling and class balance before any training begins?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Integrate the course into one working vision application, from problem choice to deployed demo.
- **Learning objectives:**
  - Pick a bounded, real vision problem and define its success metrics.
  - Implement the working pipeline with a documented model and data strategy.
  - Measure honestly, show failure cases and demo the application live.
- **Concepts:** problem selection; pipeline construction; evaluation.
- **Lessons:**
  - 1. Choose a Real Problem *(planned)*
  - 2. Build the Pipeline *(planned)*
  - 3. Evaluate and Present *(planned)*
- **Practical work:** Learners build, evaluate and present one complete vision application with documented limits.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Building Real Vision Systems)
- **Expected competencies:** Can you, in your own words and without notes, pick a bounded, real vision problem and define its success metrics?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and choose the follow-on specialisation the results support.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose among detection engineering, 3D vision or multimodal work with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Computer Vision Takes You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and demo their capstone as the practical component.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Computer Vision Is
  ↓ 2. Images as Numbers
  ↓ 3. Classical Techniques That Still Matter
  ↓ 4. Features and Matching
  ↓ 5. Neural Networks for Images
  ↓ 6. Image Classification
  ↓ 7. Object Detection
  ↓ 8. Segmentation
  ↓ 9. Beyond Still Images
  ↓ 10. Building Real Vision Systems
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners annotate a photo by hand with what a program would need to detect, and compare their notes with a pretrained model's output.
- Chapter 2: Learners load real photos in code, inspect pixel values, and fix an over-exposed shot with a histogram operation.
- Chapter 3: Learners build a document-scanner effect: blur → edges → threshold → contour, then count coins in a photo.
- Chapter 4: Learners detect keypoints in two photos of the same scene, match them and stitch a rough panorama.
- Chapter 5: Learners train a small CNN on a public dataset and log accuracy per epoch, with and without augmentation.
- Chapter 6: Learners fine-tune a pretrained model on a small custom class set and write a failure-case report.
- Chapter 7: Learners run a pretrained detector on their own photos, then label 30 images and fine-tune on them.
- Chapter 8: Learners segment objects from cluttered backgrounds and measure mask quality with IoU.
- Chapter 9: Learners track an object across video frames and query a photo with natural-language questions.
- Chapter 10: Learners take a notebook model to a small deployed endpoint and write a monitoring plan for drift.
- Chapter 11: Learners build, evaluate and present one complete vision application with documented limits.
- Chapter 12: Learners complete the consolidated assessment and demo their capstone as the practical component.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Computer Vision terminology (for example: pixels to meaning, pipeline thinking, classical vs learned methods, pixels and channels, image I/O, crop, resize, filter, histograms, filtering) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- OpenCV official documentation and tutorials (docs.opencv.org) — the classical chapters.
- PyTorch official tutorials on computer vision (pytorch.org/tutorials).
- Szeliski's Computer Vision: Algorithms and Applications (free online draft at szeliski.org).
- The Deep Learning course in this domain for the neural foundations this course reuses.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches seeing machines. Neural fundamentals (training, backprop, optimisers) are taught once in the Deep Learning course and reused here; generative image models belong to Generative AI.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
