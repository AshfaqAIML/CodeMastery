---
lesson_id: AIML-ENGINEER-CH06-L03
title: "CV Projects"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 19
order: 3
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-63-cv-projects"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# CV Projects

### Learning Objectives

By the end of this chapter you will be able to:

- Architect and build five complete, portfolio-ready computer vision applications

- Combine techniques from Chapters 59-64 (OpenCV, CNNs, detection, segmentation, ViT/CLIP) into real end-to-end systems

- Structure a CV project the way it's expected to look in a professional GitHub repository

- Write resume-ready descriptions of your own CV projects

- Understand the deployment surface (API, app, or service) that turns a model into a usable product

### Introduction

Theory and isolated code snippets build understanding. Complete projects build proof — the kind recruiters and interviewers can actually evaluate. This chapter is intentionally different from the others: instead of one deep topic, it delivers five full project specifications that combine everything from this Part into real, deployable applications.

Each project includes an architecture diagram, a recommended tech stack, dataset guidance, a professional folder structure, and a resume description you can adapt directly. Treat this chapter as a build list, not just reading material — completing even two or three of these is a meaningfully strong CV portfolio for internship and fresher applications in 2026.

### Project 1: Face Detection and Recognition System

### Overview

A system that detects faces in an image or video stream, then recognizes who each face belongs to, from a small known set of identities (e.g., employees, family members, or a custom "who's in this photo" app).

### Architecture

Input (image/webcam frame)
      │
Face Detection (find bounding boxes of all faces)
      │
Face Alignment (crop + normalize each detected face)
      │
Face Embedding Model (convert each face to a vector, e.g. 128/512-dim)
      │
Compare embedding to a database of known face embeddings (cosine/Euclidean distance)
      │
Output: bounding box + recognized name (or "Unknown")

### Tech Stack

### Dataset

Use your own small dataset — 5-10 photos each of several known people (yourself, friends, public figures with permissible-use images). For a baseline demo, LFW (Labeled Faces in the Wild) is a standard public dataset.

### Folder Structure

face_recognition_system/
├── data/
│   ├── known_faces/
│   │   ├── person_1/
│   │   └── person_2/
│   └── test_images/
├── src/
│   ├── detect_faces.py
│   ├── generate_embeddings.py
│   ├── recognize.py
│   └── utils.py
├── app.py                  # Streamlit or webcam demo entrypoint
├── known_embeddings.pkl
├── requirements.txt
└── README.md

### GitHub Structure Notes

The README should include: a short GIF/screenshot of the system running, setup instructions, and a clear note on the face detection/recognition libraries used and their license terms — recognition projects attract scrutiny on privacy and licensing, and addressing this directly signals engineering maturity.

### Resume Description

Built a real-time face recognition system using MTCNN for detection and FaceNet embeddings for identity matching, achieving reliable recognition across [N] known identities from a webcam feed; deployed as an interactive Streamlit demo.

### Project 2: Real-Time Object Detection App (YOLOv8 + FastAPI)

### Overview

A deployable API service (building directly on Chapter 62's mini project) that accepts an image or video stream and returns detected objects in real time — the kind of backend a retail analytics dashboard or security monitoring tool would call.

### Architecture

Client (webcam / uploaded image / video file)
      │
FastAPI endpoint receives frame
      │
YOLOv8 model (loaded once at startup) runs inference
      │
Post-processing: NMS, confidence filtering, class-count aggregation
      │
JSON response: bounding boxes, classes, confidences
      │
(Optional) WebSocket stream for continuous live video annotation

### Tech Stack

### Dataset

Start with YOLOv8's COCO-pretrained weights (80 general classes) for a fast baseline; optionally fine-tune on a custom dataset (e.g., retail shelf products, vehicles, PPE) annotated via Roboflow, following the Chapter 62 custom-dataset workflow.

### Folder Structure

realtime_object_detection/
├── models/
│   └── best.pt                # Fine-tuned weights, if applicable
├── app/
│   ├── main.py                 # FastAPI app
│   ├── inference.py
│   └── schemas.py               # Pydantic response models
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── tests/
│   └── test_inference.py
└── README.md

### Resume Description

Deployed a real-time object detection service using YOLOv8 and FastAPI, containerized with Docker, capable of processing live video streams and returning structured JSON detections with sub-100ms inference latency on GPU.

### Project 3: Medical Image Classification (X-ray Analysis)

### Overview

A transfer-learning-based classifier that analyzes chest X-ray images to flag potential abnormalities (e.g., pneumonia vs. normal), paired with Grad-CAM explainability so predictions are interpretable rather than opaque — directly building on Chapter 61's full pipeline.

### Architecture

Raw X-ray images
      │
Preprocessing (grayscale handling, resizing, normalization)
      │
Data Augmentation (careful, domain-appropriate — see note below)
      │
Pretrained CNN backbone (ResNet or EfficientNet) + fine-tuned classification head
      │
Prediction: class + confidence
      │
Grad-CAM heatmap overlay for interpretability
      │
Streamlit dashboard: upload image → prediction + heatmap + confidence

### Tech Stack

### Dataset

The "Chest X-Ray Images (Pneumonia)" dataset (Kaggle) is a standard, freely available starting point with normal vs. pneumonia labels.

### Important Domain Note on Augmentation

Standard augmentations like horizontal flips can be medically inappropriate for X-rays (anatomical orientation matters); rotation should be limited to small angles. Always reason about whether an augmentation preserves clinical meaning before applying it — this is exactly the kind of judgment call interviewers like to probe on medical CV projects.

### Folder Structure

xray_classifier/
├── data/
│   ├── train/
│   ├── val/
│   └── test/
├── src/
│   ├── train.py
│   ├── model.py
│   ├── gradcam.py
│   └── evaluate.py
├── dashboard/
│   └── app.py                  # Streamlit interface
├── saved_models/
│   └── best_model.pt
├── requirements.txt
└── README.md

### Resume Description

Built a chest X-ray classification pipeline using transfer learning (EfficientNet-B0), achieving [X]% validation accuracy on pneumonia detection; integrated Grad-CAM visualizations into a Streamlit dashboard for model interpretability.

### A Note on Framing This Project Honestly

When describing medical CV projects on a resume or in an interview, be precise about what the model does and doesn't demonstrate — a personal/academic project on a public dataset is a strong demonstration of applied skill, but should never be described in language that implies clinical validation or diagnostic readiness.

### Project 4: Document Scanner with OpenCV

### Overview

A classical computer vision application (no deep learning required) that takes a photo of a physical document and produces a clean, perspective-corrected, scanned-looking output — the same core technique behind mobile scanning apps.

### Architecture

Input photo of a document (at an angle, with background)
      │
Preprocessing: grayscale, Gaussian blur
      │
Edge Detection (Canny)
      │
Contour Detection → find the largest 4-sided contour (the document's edges)
      │
Perspective Transform (warp the 4 detected corners to a flat rectangle)
      │
Post-processing: adaptive thresholding for a clean "scanned" black-and-white look
      │
Output: flattened, cleaned document image

### Tech Stack

### Implementation Sketch

```py
import cv2
import numpy as np

def scan_document(image_path):
    image = cv2.imread(image_path)
    orig = image.copy()

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    edged = cv2.Canny(blurred, 75, 200)

    contours, _ = cv2.findContours(edged.copy(), cv2.RETR_LIST, cv2.CHAIN_APPROX_SIMPLE)
    contours = sorted(contours, key=cv2.contourArea, reverse=True)[:5]

    doc_contour = None
    for c in contours:
        peri = cv2.arcLength(c, True)
        approx = cv2.approxPolyDP(c, 0.02 * peri, True)
        if len(approx) == 4:               # Found a 4-cornered shape — likely the document
            doc_contour = approx
            break

    if doc_contour is None:
        raise ValueError("Could not detect a document boundary in the image.")

    # Perspective transform using the four detected corner points (implementation
    # detail: order corners, then cv2.getPerspectiveTransform + cv2.warpPerspective)
    warped = four_point_transform(orig, doc_contour.reshape(4, 2))

    # Final clean "scanned" look
    warped_gray = cv2.cvtColor(warped, cv2.COLOR_BGR2GRAY)
    scanned = cv2.adaptiveThreshold(
        warped_gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 11, 10
    )
    return scanned
```

### Dataset

No training data needed — this is a classical algorithmic pipeline, testable immediately with your own photographed documents (receipts, notes, printed pages at an angle).

### Folder Structure

document_scanner/
├── src/
│   ├── scanner.py
│   ├── perspective_transform.py
│   └── ocr_extract.py          # Optional Tesseract integration
├── sample_images/
├── outputs/
├── requirements.txt
└── README.md

### Resume Description

Built a classical computer vision document scanner using OpenCV — edge detection, contour analysis, and perspective transformation — to convert angled photos of documents into clean, flattened scans; extended with Tesseract OCR for text extraction.

### Project 5: License Plate Recognition System

### Overview

A two-stage pipeline: first detect the location of a license plate within an image of a vehicle, then read the alphanumeric text on the plate using OCR — a widely used pattern in parking systems, toll systems, and traffic enforcement.

### Architecture

Input image (vehicle photo)
      │
Stage 1: License Plate Detection
   (YOLOv8 fine-tuned on plate-only class, OR classical contour-based
    approach using edge detection + aspect-ratio filtering)
      │
Crop detected plate region
      │
Stage 2: Preprocessing for OCR
   (grayscale, thresholding, noise removal, resizing)
      │
Stage 3: OCR (Tesseract or EasyOCR) extracts the plate text
      │
Output: bounding box + recognized plate string + confidence

### Tech Stack

### Dataset

Public datasets like "Car License Plate Detection" (Kaggle) provide annotated plate bounding boxes suitable for fine-tuning YOLOv8's detection stage.

### Implementation Sketch

```py
from ultralytics import YOLO
import easyocr
import cv2

plate_detector = YOLO("license_plate_yolov8.pt")   # Fine-tuned on plate-only class
ocr_reader = easyocr.Reader(["en"])

def recognize_plate(image_path):
    image = cv2.imread(image_path)
    results = plate_detector(image, conf=0.4)

    plates_found = []
    for result in results:
        for box in result.boxes:
            x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())
            plate_crop = image[y1:y2, x1:x2]

            # Preprocess crop for cleaner OCR
            gray_crop = cv2.cvtColor(plate_crop, cv2.COLOR_BGR2GRAY)
            _, thresh_crop = cv2.threshold(gray_crop, 0, 255,
                                            cv2.THRESH_BINARY + cv2.THRESH_OTSU)

            ocr_result = ocr_reader.readtext(thresh_crop)
            plate_text = " ".join([res[1] for res in ocr_result])
            confidence = float(box.conf[0])

            plates_found.append({
                "bounding_box": [x1, y1, x2, y2],
                "plate_text": plate_text,
                "detection_confidence": round(confidence, 3)
            })

    return plates_found
```

### Folder Structure

license_plate_recognition/
├── models/
│   └── license_plate_yolov8.pt
├── src/
│   ├── detect_plate.py
│   ├── ocr_reader.py
│   └── pipeline.py
├── app/
│   └── api.py                  # FastAPI wrapper
├── sample_images/
├── requirements.txt
└── README.md

### Resume Description

Built an end-to-end license plate recognition pipeline combining a fine-tuned YOLOv8 detector with EasyOCR text extraction, achieving reliable plate-text recognition across varied lighting and angles; exposed as a FastAPI service.

### Common Mistakes Across All Five Projects

Skipping error analysis on real, messy test images. All five projects will look deceptively good on clean, curated test images. Always test with intentionally difficult inputs (blurry, angled, poorly lit, partially occluded) before claiming a project "works."

Weak README documentation. A project without a clear README — setup steps, sample input/output, architecture summary — is invisible to a recruiter skimming GitHub. Treat the README as part of the deliverable, not an afterthought.

Overstating model performance or domain readiness. Especially for the medical imaging project, be precise and honest about what a small personal-project dataset does and doesn't prove.

Not connecting the project to a deployment surface. A model sitting in a Jupyter notebook demonstrates far less than the same model wrapped in a FastAPI endpoint or Streamlit demo — the deployment step is a large part of what separates a "student project" from an "engineer's project" in a portfolio.

Ignoring licensing on pretrained models and datasets used. Some pretrained weights and datasets carry usage restrictions (research-only, non-commercial); note this clearly in your README, especially for anything involving face recognition or personal data.

### Interview Questions

### Beginner Level

Why include a document scanner project that uses no deep learning at all in a CV portfolio?

It demonstrates strength in classical computer vision fundamentals — edge detection, contour analysis, geometric transformations — which remain relevant in many production pipelines (as a fast, deterministic pre-processing step before or instead of a deep model) and shows interviewers you understand OpenCV beyond just calling cv2.imread().

Why does the license plate recognition project use two separate models (detector + OCR) instead of one end-to-end model?

Detection (finding where the plate is) and text recognition (reading what the plate says) are different tasks requiring different architectures — a detector is optimized for localization, while OCR models are optimized for recognizing characters and sequences. Splitting them into a two-stage pipeline also makes each stage independently debuggable and replaceable, which is standard practice for this kind of task.

### Intermediate Level

For the face recognition project, why compare face embeddings with cosine/Euclidean distance instead of training a classifier for each known person?

Embedding-based comparison allows adding a new known person by simply computing and storing one new embedding, with no retraining required. A classifier approach would require retraining (or at least significant modification) every time a new identity needs to be added, which doesn't scale well for a system where the set of known people changes over time.

Why does the medical X-ray project require more careful augmentation choices than a general-purpose image classifier?

Certain augmentations that are harmless for general object recognition can be clinically meaningless or misleading for medical images — for example, horizontal flipping could reverse anatomical laterality (left vs. right), and could teach the model spurious patterns that don't reflect real diagnostic reasoning. Augmentation choices should always be validated against the specific domain's semantics, not applied as generic defaults.

### Advanced Level

How would you extend the real-time object detection project (Project 2) to handle sustained high-throughput video, and what bottlenecks would you anticipate?

Key considerations: batching frames where possible rather than processing one at a time, ensuring the model is loaded once and kept warm rather than reloaded per request, using a lighter YOLO variant (nano/small) if latency is critical, and considering asynchronous processing (a queue between frame capture and inference) to avoid blocking the video capture thread. The main anticipated bottlenecks are GPU throughput at high frame rates and I/O overhead from repeatedly encoding/decoding frames if streaming over a network — this connects directly to production model-serving concerns covered in Part 12.

What would you change about the license plate recognition pipeline if you needed it to work reliably across multiple countries with different plate formats?

You would likely need country/region-specific OCR post-processing (different plate formats have different character counts, layouts, and sometimes non-Latin scripts), potentially a plate-format classifier as an additional stage to route each detected plate to the appropriate OCR/validation logic, and a broader, more diverse training dataset for the detection stage to handle varying plate shapes, colors, and mounting positions across regions.

### Practical Exercises

Exercise 1: Build Project 4 (Document Scanner) first — it requires no training data or GPU and can be completed and tested within a single session, making it the fastest confidence-building project in this chapter.

Exercise 2: For Project 3 (Medical Image Classifier), after training, deliberately test on 5 images from a different public X-ray dataset (not the one you trained on) and observe whether accuracy holds up — this simulates a real distribution shift and is a valuable, humbling exercise.

Exercise 3: For Project 1 (Face Recognition), test what happens when you present the system with a face of a person NOT in the known database — verify it correctly reports "Unknown" rather than confidently misidentifying them as a known person.

Exercise 4: For Project 2 (Object Detection API), add a simple rate-limiting or request-queuing mechanism to the FastAPI app to handle multiple simultaneous requests gracefully.

Exercise 5: Pick any two of these five projects and write out, in your own words, how you would answer the interview question "walk me through this project" in under 90 seconds each — this is a direct rehearsal for Part 15's behavioral interview material.

### Mini Project: Portfolio README Generator

Since this chapter is itself about building portfolio projects, the mini project here is a meta-tool: a script that helps you consistently document any of the five projects above (or future ones) in a professional, recruiter-friendly format.

```py
# readme_generator.py
# Generates a consistent, professional README.md for a CV project

def generate_readme(
    project_name,
    description,
    tech_stack,
    architecture_summary,
    dataset_info,
    setup_steps,
    results_summary,
    limitations,
    author_name
):
    tech_stack_str = "\n".join(f"- {tech}" for tech in tech_stack)
    setup_str = "\n".join(f"{i+1}. {step}" for i, step in enumerate(setup_steps))

    readme = f"""# {project_name}

## Overview
{description}

## Architecture
{architecture_summary}

## Tech Stack
{tech_stack_str}

## Dataset
{dataset_info}

## Setup
{setup_str}

## Results
{results_summary}

## Limitations & Honest Notes
{limitations}

## Author
{author_name}
"""
    return readme


def main():
    readme_content = generate_readme(
        project_name="Chest X-Ray Pneumonia Classifier",
        description=(
            "A transfer-learning-based image classifier that flags potential "
            "pneumonia indicators in chest X-ray images, with Grad-CAM "
            "explainability integrated into an interactive dashboard."
        ),
        tech_stack=[
            "PyTorch (EfficientNet-B0, pretrained on ImageNet)",
            "Grad-CAM for interpretability",
            "Streamlit for the interactive dashboard",
        ],
        architecture_summary=(
            "Raw X-ray -> preprocessing/augmentation -> EfficientNet-B0 backbone "
            "(fine-tuned) -> classification head -> prediction + Grad-CAM heatmap"
        ),
        dataset_info=(
            "Kaggle 'Chest X-Ray Images (Pneumonia)' dataset — "
            "publicly available, used for educational/portfolio purposes only."
        ),
        setup_steps=[
            "Clone the repository and install dependencies from requirements.txt",
            "Download the dataset and place it in data/",
            "Run `python src/train.py` to train the model",
            "Run `streamlit run dashboard/app.py` to launch the interactive demo",
        ],
        results_summary=(
            "Achieved 91% validation accuracy and 0.93 validation F1-score "
            "after fine-tuning. See notebooks/evaluation.ipynb for the full "
            "confusion matrix and per-class metrics."
        ),
        limitations=(
            "This is an educational/portfolio project trained on a public "
            "dataset — it has not been clinically validated and is not "
            "intended for real diagnostic use. Performance may not generalize "
            "to X-rays from different equipment, patient populations, or "
            "imaging protocols."
        ),
        author_name="Your Name",
    )

    with open("README_generated.md", "w") as f:
        f.write(readme_content)

    print("README_generated.md created successfully.\n")
    print(readme_content)


if __name__ == "__main__":
    main()
```

What this project teaches:

- Treating documentation as a first-class deliverable, not an afterthought

- Building the habit of explicitly stating limitations — a trait interviewers consistently value in junior engineers

- A reusable template you can apply to every project in this handbook's portfolio chapters (Part 14 especially)

### Chapter Summary

- Five complete CV projects were specified: Face Recognition, Real-Time Object Detection API, Medical Image Classification, Document Scanner, and License Plate Recognition

- Each project combines multiple techniques from this Part — detection, classification, segmentation, or classical OpenCV — into a deployable, demonstrable system

- Strong portfolio projects include a clear architecture, an honest dataset/limitations discussion, a real deployment surface (API/dashboard), and professional documentation

- The document scanner project shows that classical (non-deep-learning) CV remains valuable and demonstrable

- Medical and identity-related projects (X-ray classifier, face recognition) require extra care in framing claims honestly and considering domain-specific and licensing concerns

- A consistent README format, applied across every project, meaningfully improves how a portfolio reads to a recruiter or interviewer

### Cheat Sheet

Project 1 - Face Recognition:        Detect -> Align -> Embed -> Compare (cosine/Euclidean)
Project 2 - Object Detection API:    YOLOv8 + FastAPI, model loaded once at startup
Project 3 - Medical X-ray Classifier: Pretrained CNN + fine-tune + Grad-CAM + Streamlit
Project 4 - Document Scanner:        Canny edges -> contours -> perspective transform -> threshold
Project 5 - License Plate Recognition: YOLOv8 (detect plate) -> crop -> OCR (EasyOCR/Tesseract)

Portfolio README checklist:
[ ] Overview / problem statement
[ ] Architecture diagram or summary
[ ] Tech stack
[ ] Dataset + source + license note
[ ] Setup instructions
[ ] Results (metrics, not just "it works")
[ ] Honest limitations section

### Revision Notes

- Portfolio strength comes from combining techniques into a deployable system, not from isolated code snippets

- Always test with messy, real-world inputs, not just clean curated samples

- Deployment surface (API/dashboard) meaningfully upgrades a project's perceived engineering maturity

- Medical/identity projects require explicit, honest limitation statements — this is a positive signal, not a weakness, in interviews

- Two-stage pipelines (detect then recognize/read) are a recurring, reusable pattern across CV applications

- Classical CV (Project 4) remains a legitimate and demonstrable skill, distinct from deep learning skill

### Recommended Free Resources

- face_recognition library (dlib-based, beginner-friendly): https://github.com/ageitgey/face_recognition

- Kaggle — Chest X-Ray Images (Pneumonia) dataset: https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia

- Kaggle — Car License Plate Detection dataset: https://www.kaggle.com/datasets/andrewmvd/car-plate-detection

- EasyOCR official repository: https://github.com/JaidedAI/EasyOCR

- PyImageSearch — OpenCV document scanner tutorial style guides: https://pyimagesearch.com

- Ultralytics YOLOv8 documentation: https://docs.ultralytics.com

### Assignment

Choose two of the five projects in this chapter and complete them fully, then:

- Deploy at least one of them behind a FastAPI or Streamlit interface, not just a script that runs in a notebook

- Write a complete README for each using the readme_generator.py pattern from this chapter's mini project

- Push both projects to GitHub with clean folder structures matching the templates provided

- Write a 60-90 second verbal walkthrough for each project (practice out loud, not just in your head) — you will reuse this directly in Part 15's interview preparation and Part 13's resume-building material

- For whichever project involves a public dataset, add one paragraph to the README honestly describing what would need to change for the project to work reliably in a real production setting beyond a portfolio demo

CHECKPOINT: Current Position: Part 9 → Chapter 65 Complete — 🎉 Part 9: Computer Vision is now finished! Next: Part 10 → Chapter 66: NLP Fundamentals

Type "Continue" to proceed to Chapter 66.

