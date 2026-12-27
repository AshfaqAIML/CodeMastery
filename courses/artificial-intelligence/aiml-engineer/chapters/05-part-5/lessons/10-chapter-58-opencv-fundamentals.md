---
lesson_id: AIML-ENGINEER-CH05-L10
title: "OpenCV Fundamentals"
chapter_id: AIML-ENGINEER-CH05
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 53
order: 10
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-58-opencv-fundamentals"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# OpenCV Fundamentals

### Learning Objectives

By the end of this chapter you will be able to:

- Understand how computers represent images as numerical arrays

- Read, display, write, and manipulate images using OpenCV

- Work confidently with color spaces and convert between them

- Apply geometric transformations — resize, rotate, flip, crop, warp

- Draw shapes, text, and annotations on images programmatically

- Apply image filtering, convolution, and blurring operations

- Detect edges using Canny, Sobel, and Laplacian operators

- Find and analyze contours for shape detection

- Apply morphological operations for image cleaning and enhancement

- Build practical computer vision pipelines using OpenCV in AI/ML workflows

### Introduction

OpenCV (Open Source Computer Vision Library) is the foundation of practical computer vision. Released in 2000 and now on version 4.x, it contains over 2,500 optimized algorithms for image processing, computer vision, and machine learning. It is written in C++ with Python bindings that make it immediately accessible to ML engineers.

Before deep learning, OpenCV was the primary tool for computer vision — face detection, object tracking, feature matching, image stitching, and optical flow were all implemented with classical CV algorithms that remain in wide use today. In the deep learning era, OpenCV's role shifted but did not diminish. It is now the preprocessing and postprocessing layer around neural networks — loading images, resizing them for model input, converting color spaces, drawing bounding box predictions, handling video streams, and implementing non-maximum suppression.

Understanding OpenCV deeply means understanding what images actually are at the numerical level, what operations are cheap versus expensive, and how to build efficient vision pipelines. Every ML engineer building systems that process visual data needs this foundation.

### Images as Arrays

The most important concept in computer vision is that an image is simply a NumPy array. Everything else follows from this.

```py
import cv2
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import os
import warnings
warnings.filterwarnings("ignore")

print("Images as Numerical Arrays")
print("=" * 55)

# ── Create images from scratch (no file needed) ────────────
# Grayscale image: 2D array, shape (H, W), dtype uint8, values 0-255
grayscale_image = np.zeros((100, 100), dtype=np.uint8)
grayscale_image[25:75, 25:75] = 128   # Gray square in center

print(f"Grayscale image:")
print(f"  Shape:  {grayscale_image.shape}  (H=100, W=100)")
print(f"  Dtype:  {grayscale_image.dtype}  (unsigned 8-bit integer)")
print(f"  Range:  [{grayscale_image.min()}, {grayscale_image.max()}]")
print(f"  Memory: {grayscale_image.nbytes} bytes")

# Color image: 3D array, shape (H, W, C), C=3 channels
# CRITICAL: OpenCV stores channels as BGR, NOT RGB!
color_image = np.zeros((100, 100, 3), dtype=np.uint8)
color_image[25:75, 25:75, 0] = 255   # Blue square  (channel 0 = Blue)
color_image[25:75, 25:75, 1] = 0     # No green
color_image[25:75, 25:75, 2] = 0     # No red

print(f"\nColor image (BGR):")
print(f"  Shape:  {color_image.shape}  (H=100, W=100, C=3)")
print(f"  Dtype:  {color_image.dtype}")
print(f"  Channel 0 (Blue) max:  {color_image[:,:,0].max()}")
print(f"  Channel 1 (Green) max: {color_image[:,:,1].max()}")
print(f"  Channel 2 (Red) max:   {color_image[:,:,2].max()}")

# ── Pixel access and manipulation ──────────────────────────
print(f"\nPixel access:")
pixel = color_image[50, 50]          # Access pixel at (row=50, col=50)
print(f"  Pixel at (50, 50): B={pixel[0]}, G={pixel[1]}, R={pixel[2]}")

# Region of Interest (ROI): crop a rectangular region
roi = color_image[25:75, 25:75]     # Rows 25-74, Cols 25-74
print(f"  ROI shape: {roi.shape}  (50×50 crop)")

# ── Data types and value ranges ────────────────────────────
print(f"\nData Types in Computer Vision:")
dtypes = {
    "uint8":   ("0 to 255",      "Standard images, OpenCV default"),
    "uint16":  ("0 to 65535",    "Medical images, 16-bit depth cameras"),
    "float32": ("0.0 to 1.0",    "Deep learning model input (normalized)"),
    "float64": ("0.0 to 1.0",    "Scientific computing, less common"),
    "int8":    ("-128 to 127",   "Quantized model weights"),
}
print(f"  {'DType':<12} {'Range':<18} {'Use Case'}")
print("  " + "-" * 60)
for dtype, (range_, use) in dtypes.items():
    print(f"  {dtype:<12} {range_:<18} {use}")

# ── The BGR vs RGB confusion ───────────────────────────────
print(f"\n⚠️  Critical: OpenCV uses BGR, not RGB!")
print(f"  When you read an image with cv2.imread():")
print(f"    channel[0] = Blue")
print(f"    channel[1] = Green")
print(f"    channel[2] = Red")
print(f"  When displaying with matplotlib (expects RGB):")
print(f"    Always convert: cv2.cvtColor(img, cv2.COLOR_BGR2RGB)")
print(f"  When passing to PyTorch/TensorFlow (expects RGB):")
print(f"    Always convert to RGB first!")
```

### Reading, Displaying, and Saving Images

```py
def create_test_image(height=256, width=256):
    """
    Creates a synthetic test image with distinct regions.
    Used throughout this chapter since we cannot guarantee file access.
    """
    img = np.zeros((height, width, 3), dtype=np.uint8)

    # Background: dark gray
    img[:] = [30, 30, 30]

    # Red rectangle (top left)
    img[20:120, 20:120] = [0, 0, 200]

    # Green circle (top right)
    center = (196, 64)
    cv2.circle(img, center, 50, (0, 200, 0), -1)

    # Blue gradient strip (middle)
    for i in range(256):
        img[110:140, i] = [int(i), 0, 0]

    # White text region (bottom)
    img[160:240, 20:235] = [240, 240, 240]

    # Yellow diamond (bottom right)
    pts = np.array([[200, 170], [236, 200], [200, 230], [164, 200]])
    cv2.fillPoly(img, [pts], (0, 220, 220))

    return img


# Create our test image
test_img = create_test_image()

print("Reading, Writing, and Displaying Images")
print("=" * 55)

# ── cv2.imread ──────────────────────────────────────────────
# Save then reload to demonstrate imread
cv2.imwrite("/tmp/test_image.jpg", test_img)
cv2.imwrite("/tmp/test_image.png", test_img)

img_jpg = cv2.imread("/tmp/test_image.jpg")          # Color (BGR)
img_png = cv2.imread("/tmp/test_image.png")          # Color (BGR)
img_gray = cv2.imread("/tmp/test_image.png",
                       cv2.IMREAD_GRAYSCALE)         # Grayscale
img_unchanged = cv2.imread("/tmp/test_image.png",
                            cv2.IMREAD_UNCHANGED)    # Preserve alpha if present

print(f"cv2.imread flags:")
print(f"  IMREAD_COLOR (default): {img_jpg.shape}  — always 3 channels BGR")
print(f"  IMREAD_GRAYSCALE:       {img_gray.shape}  — single channel")
print(f"  IMREAD_UNCHANGED:       {img_unchanged.shape}  — preserves alpha channel")

# ── Image properties ────────────────────────────────────────
h, w, c   = img_jpg.shape
print(f"\nImage properties:")
print(f"  Height:      {h} pixels")
print(f"  Width:       {w} pixels")
print(f"  Channels:    {c}")
print(f"  Total pixels:{h * w:,}")
print(f"  File size (approx): {h * w * c:,} bytes uncompressed")

# ── cv2.imwrite ─────────────────────────────────────────────
# Quality and format control
cv2.imwrite("/tmp/output_high_q.jpg",  test_img,
            [cv2.IMWRITE_JPEG_QUALITY, 95])      # 95% quality JPEG
cv2.imwrite("/tmp/output_low_q.jpg",   test_img,
            [cv2.IMWRITE_JPEG_QUALITY, 30])      # 30% quality JPEG
cv2.imwrite("/tmp/output_lossless.png", test_img,
            [cv2.IMWRITE_PNG_COMPRESSION, 0])    # No PNG compression

sizes = {
    "High quality JPEG (95)":  os.path.getsize("/tmp/output_high_q.jpg"),
    "Low quality JPEG (30)":   os.path.getsize("/tmp/output_low_q.jpg"),
    "Lossless PNG (level 0)":  os.path.getsize("/tmp/output_lossless.png"),
}
print(f"\nFile size comparison (same 256×256 image):")
for fmt, size in sizes.items():
    bar = "█" * (size // 1000)
    print(f"  {fmt:<30}: {size:>8,} bytes  {bar}")

print(f"\nFormat guidance:")
print(f"  JPEG: lossy, small file — for sharing, web, non-critical data")
print(f"  PNG:  lossless, larger — for ML datasets, masks, precision needed")
print(f"  TIFF: lossless, large  — for medical/scientific imaging")
print(f"  BMP:  uncompressed     — rarely used, maximum fidelity")

# ── Converting to float for deep learning ──────────────────
img_float = img_jpg.astype(np.float32) / 255.0
print(f"\nNormalization for deep learning:")
print(f"  uint8 range:   [{img_jpg.min()}, {img_jpg.max()}]")
print(f"  float32 range: [{img_float.min():.3f}, {img_float.max():.3f}]")
print(f"  Convert back:  (img_float * 255).astype(np.uint8)")
```

### Color Spaces

Color spaces are different mathematical representations of color. OpenCV supports over 150 color space conversions. Each space is optimized for different tasks.

```py
print("\nColor Space Conversions")
print("=" * 55)

img_bgr = test_img.copy()

# ── BGR ↔ RGB ───────────────────────────────────────────────
img_rgb  = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)
img_back = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR)

print("BGR → RGB conversion:")
print(f"  BGR pixel at (64,64): {img_bgr[64,64]}")
print(f"  RGB pixel at (64,64): {img_rgb[64,64]}  (R and B swapped)")
print(f"  Channels simply reordered, no information lost")

# ── BGR → Grayscale ─────────────────────────────────────────
img_gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)

# The formula used: Y = 0.114×B + 0.587×G + 0.299×R
# Green has highest weight because human vision is most sensitive to green
print(f"\nBGR → Grayscale:")
print(f"  Formula: Y = 0.114×B + 0.587×G + 0.299×R")
print(f"  Shape:   {img_bgr.shape} → {img_gray.shape}")
print(f"  Green weighted highest (human visual sensitivity)")

# ── BGR → HSV ───────────────────────────────────────────────
img_hsv = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2HSV)
# H: Hue        0-179    (color wheel, 0=red, 60=yellow, 120=green, 180=red)
# S: Saturation 0-255    (0=gray, 255=fully saturated)
# V: Value      0-255    (0=black, 255=bright)

print(f"\nBGR → HSV (Hue, Saturation, Value):")
print(f"  Hue range:        0-179 in OpenCV (represents 0-360°)")
print(f"  Saturation range: 0-255")
print(f"  Value range:      0-255")
print(f"  Use case: Color-based filtering and segmentation")
print(f"  Example: detect red objects → select H near 0 or 179")

# ── BGR → LAB ───────────────────────────────────────────────
img_lab = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2LAB)
# L: Lightness     0-100   (perceptually uniform)
# A: Green-Red     -128 to 127
# B: Blue-Yellow   -128 to 127

print(f"\nBGR → LAB (Lightness, A, B):")
print(f"  L: perceptually uniform lightness (0=black, 100=white)")
print(f"  A: green (-) to red (+) axis")
print(f"  B: blue (-) to yellow (+) axis")
print(f"  Use case: Perceptually uniform color comparison,")
print(f"            CLAHE contrast enhancement, color transfer")

# ── BGR → YCrCb ─────────────────────────────────────────────
img_ycrcb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2YCrCb)
print(f"\nBGR → YCrCb:")
print(f"  Y:  Luma (brightness)")
print(f"  Cr: Chroma red")
print(f"  Cb: Chroma blue")
print(f"  Use case: JPEG compression, skin detection, video encoding")


# ── Practical: HSV-based color segmentation ─────────────────
def segment_color_hsv(img_bgr, color):
    """
    Segment objects by color using HSV thresholding.
    Much more robust than RGB thresholding because
    HSV separates color (hue) from brightness (value).
    """
    img_hsv = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2HSV)

    color_ranges = {
        "red": [
            # Red wraps around 0/180 in HSV
            (np.array([0, 100, 100]),   np.array([10, 255, 255])),
            (np.array([170, 100, 100]), np.array([179, 255, 255])),
        ],
        "green": [
            (np.array([40, 40, 40]),   np.array([80, 255, 255])),
        ],
        "blue": [
            (np.array([100, 50, 50]),  np.array([130, 255, 255])),
        ],
        "yellow": [
            (np.array([20, 100, 100]), np.array([40, 255, 255])),
        ],
    }

    masks = []
    for lower, upper in color_ranges[color]:
        mask = cv2.inRange(img_hsv, lower, upper)
        masks.append(mask)

    combined_mask = masks[0]
    for m in masks[1:]:
        combined_mask = cv2.bitwise_or(combined_mask, m)

    # Apply mask to original image
    result = cv2.bitwise_and(img_bgr, img_bgr, mask=combined_mask)
    return combined_mask, result


# Test color segmentation
for color in ["red", "green", "blue", "yellow"]:
    mask, result = segment_color_hsv(test_img, color)
    n_pixels = mask.sum() // 255
    print(f"  {color} detection: {n_pixels} pixels found")

print("\nColor space selection guide:")
print(f"  {'Task':<35} {'Best Space'}")
print("  " + "-" * 55)
tasks = [
    ("Color-based object detection",        "HSV"),
    ("Perceptual color comparison",          "LAB (CIE L*a*b*)"),
    ("Skin detection",                       "YCrCb or HSV"),
    ("Lighting invariant features",          "HSV (separate H from V)"),
    ("JPEG-like compression",                "YCrCb"),
    ("Edge detection / gradients",           "Grayscale"),
    ("Deep learning input",                  "RGB (normalize to 0-1)"),
    ("Medical image enhancement",            "LAB"),
    ("Document binarization",               "Grayscale + thresholding"),
]
for task, space in tasks:
    print(f"  {task:<35} {space}")
```

### Image Transformations

```py
print("\nImage Transformations")
print("=" * 55)

img = test_img.copy()
h, w = img.shape[:2]

# ── Resizing ────────────────────────────────────────────────
def demonstrate_resize():
    # cv2.resize(src, dsize, fx=scale_x, fy=scale_y, interpolation=method)
    # dsize = (width, height) — NOTE: width first, opposite of numpy (H, W)!

    methods = {
        "INTER_NEAREST":  cv2.INTER_NEAREST,   # Fastest, blocky (good for masks)
        "INTER_LINEAR":   cv2.INTER_LINEAR,    # Default, bilinear (good general)
        "INTER_CUBIC":    cv2.INTER_CUBIC,     # Slower, sharper (upscaling)
        "INTER_LANCZOS4": cv2.INTER_LANCZOS4,  # Highest quality, slowest
        "INTER_AREA":     cv2.INTER_AREA,      # Best for downscaling
    }

    print("Resize interpolation methods:")
    for name, flag in methods.items():
        resized = cv2.resize(img, (64, 64), interpolation=flag)
        print(f"  {name:<20}: output shape {resized.shape}")

    # Common resizing patterns for deep learning
    print("\n  Common deep learning resize patterns:")

    # Resize to fixed size (distorts aspect ratio)
    fixed = cv2.resize(img, (224, 224))

    # Resize preserving aspect ratio, then pad
    scale     = 224 / max(h, w)
    new_h     = int(h * scale)
    new_w     = int(w * scale)
    resized   = cv2.resize(img, (new_w, new_h))
    pad_h     = (224 - new_h) // 2
    pad_w     = (224 - new_w) // 2
    padded    = cv2.copyMakeBorder(
        resized, pad_h, 224-new_h-pad_h,
        pad_w, 224-new_w-pad_w,
        cv2.BORDER_CONSTANT, value=[0, 0, 0]
    )
    print(f"  Original:              {img.shape}")
    print(f"  Fixed resize (224):    {fixed.shape}  — distorts aspect ratio")
    print(f"  Letterbox (224):       {padded.shape}  — preserves aspect ratio")
    print(f"  Scale used:            {scale:.4f}")
    print(f"  Padding:               top={pad_h}, left={pad_w}")
    print(f"  YOLO uses letterbox — critical for object detection accuracy!")

    return padded


letterboxed = demonstrate_resize()

# ── Rotation ────────────────────────────────────────────────
print("\nRotation:")

def rotate_image(img, angle, scale=1.0, keep_full=False):
    """
    Rotate image by angle degrees counterclockwise.

    keep_full=False: rotate around center, crop corners (default)
    keep_full=True:  expand canvas to fit entire rotated image
    """
    h, w = img.shape[:2]
    center = (w // 2, h // 2)

    # Get rotation matrix
    M = cv2.getRotationMatrix2D(center, angle, scale)
    # M is a 2×3 affine transformation matrix:
    # [cos(θ)*scale, -sin(θ)*scale, tx]
    # [sin(θ)*scale,  cos(θ)*scale, ty]

    if keep_full:
        # Compute new canvas size
        cos_val = abs(M[0, 0])
        sin_val = abs(M[0, 1])
        new_w   = int(h * sin_val + w * cos_val)
        new_h   = int(h * cos_val + w * sin_val)
        # Adjust translation
        M[0, 2] += (new_w - w) / 2
        M[1, 2] += (new_h - h) / 2
        rotated = cv2.warpAffine(img, M, (new_w, new_h))
    else:
        rotated = cv2.warpAffine(img, M, (w, h))

    return rotated, M


for angle in [0, 45, 90, 180, -30]:
    rotated, M = rotate_image(img, angle)
    print(f"  Angle={angle:4d}°: output shape {rotated.shape}")

# ── Flipping ────────────────────────────────────────────────
print("\nFlipping:")
flip_codes = {
    "Horizontal (flipCode=1)": 1,    # Left-right flip
    "Vertical (flipCode=0)":   0,    # Top-bottom flip
    "Both (flipCode=-1)":     -1,    # 180° rotation equivalent
}
for name, code in flip_codes.items():
    flipped = cv2.flip(img, code)
    print(f"  {name}: output shape {flipped.shape}")

# ── Cropping ────────────────────────────────────────────────
print("\nCropping (NumPy slicing):")
# Cropping is just NumPy array slicing — no OpenCV function needed
# img[y_start:y_end, x_start:x_end]  — remember: rows first, then cols

center_crop = img[64:192, 64:192]    # 128×128 center crop
top_half    = img[:128, :]           # Top half
left_third  = img[:, :85]           # Left third

print(f"  Original:      {img.shape}")
print(f"  Center crop:   {center_crop.shape}  → img[64:192, 64:192]")
print(f"  Top half:      {top_half.shape}  → img[:128, :]")
print(f"  Left third:    {left_third.shape}  → img[:, :85]")

# ── Perspective Transform (Homography) ──────────────────────
print("\nPerspective Transform:")
print("  Used for: document scanning, bird's-eye view, augmented reality")

# Define 4 source points (corners of a document in the image)
src_pts = np.float32([
    [20,  20],   # Top-left
    [235, 10],   # Top-right
    [245, 245],  # Bottom-right
    [10,  240],  # Bottom-left
])

# Target: straight rectangle (bird's-eye view)
dst_pts = np.float32([
    [0,   0],
    [255, 0],
    [255, 255],
    [0,   255],
])

# Compute perspective transform matrix
M_persp = cv2.getPerspectiveTransform(src_pts, dst_pts)
warped  = cv2.warpPerspective(img, M_persp, (256, 256))

print(f"  Transform matrix shape: {M_persp.shape}  (3×3 homography)")
print(f"  Input:  {img.shape}")
print(f"  Output: {warped.shape}")
print(f"  Application: OpenCV document scanner uses this exact operation")

# Save all transformed images
cv2.imwrite("/tmp/rotated_45.jpg",  rotate_image(img, 45)[0])
cv2.imwrite("/tmp/flipped_h.jpg",   cv2.flip(img, 1))
cv2.imwrite("/tmp/warped.jpg",      warped)
cv2.imwrite("/tmp/letterbox.jpg",   letterboxed)
print("\n  Transformed images saved to /tmp/")
```

### Drawing on Images

```py
print("\nDrawing Functions")
print("=" * 55)

canvas = np.zeros((400, 600, 3), dtype=np.uint8)
canvas[:] = [40, 40, 40]   # Dark gray background

# ── Lines ───────────────────────────────────────────────────
# cv2.line(img, pt1, pt2, color, thickness, lineType)
cv2.line(canvas, (50, 50), (550, 50), (255, 255, 255), 2)       # White horizontal
cv2.line(canvas, (50, 50), (50, 350), (200, 200, 200), 1)       # Gray vertical
cv2.line(canvas, (100, 100), (500, 300), (0, 200, 255), 3)      # Yellow diagonal

# ── Rectangles ──────────────────────────────────────────────
# cv2.rectangle(img, pt1, pt2, color, thickness)
# thickness=-1 for filled
cv2.rectangle(canvas, (80, 80), (200, 180), (0, 0, 255), 2)     # Red outline
cv2.rectangle(canvas, (220, 80), (340, 180), (0, 255, 0), -1)   # Filled green
cv2.rectangle(canvas, (360, 80), (480, 180), (255, 0, 0), 3)    # Blue outline

# ── Circles ─────────────────────────────────────────────────
# cv2.circle(img, center, radius, color, thickness)
cv2.circle(canvas, (100, 260), 60, (0, 100, 255), 2)    # Orange outline
cv2.circle(canvas, (250, 260), 60, (200, 0, 200), -1)   # Filled purple
cv2.circle(canvas, (400, 260), 60, (255, 255, 0), 4)    # Thick cyan

# ── Ellipses ────────────────────────────────────────────────
# cv2.ellipse(img, center, axes, angle, startAngle, endAngle, color, thickness)
cv2.ellipse(canvas, (530, 260), (50, 30), 45, 0, 360,
            (0, 255, 255), 2)    # Rotated ellipse

# ── Polygons ────────────────────────────────────────────────
# cv2.polylines(img, pts, isClosed, color, thickness)
# cv2.fillPoly(img, pts, color)
triangle = np.array([[80, 360], [160, 360], [120, 320]], dtype=np.int32)
cv2.polylines(canvas, [triangle], isClosed=True, color=(255, 128, 0), thickness=2)
cv2.fillPoly(canvas, [triangle], (0, 150, 255))  # Fill triangle orange

pentagon = np.array([
    [300 + int(60*np.cos(2*np.pi*i/5 - np.pi/2)),
     350 + int(60*np.sin(2*np.pi*i/5 - np.pi/2))]
    for i in range(5)
], dtype=np.int32)
cv2.fillPoly(canvas, [pentagon], (100, 200, 100))

# ── Text ────────────────────────────────────────────────────
fonts = {
    "HERSHEY_SIMPLEX":         cv2.FONT_HERSHEY_SIMPLEX,
    "HERSHEY_DUPLEX":          cv2.FONT_HERSHEY_DUPLEX,
    "HERSHEY_COMPLEX":         cv2.FONT_HERSHEY_COMPLEX,
    "HERSHEY_TRIPLEX":         cv2.FONT_HERSHEY_TRIPLEX,
}

y_pos = 385
for font_name, font in list(fonts.items())[:2]:
    cv2.putText(
        canvas,
        f"{font_name}",
        (10, y_pos),
        font,
        fontScale=0.5,
        color=(255, 255, 255),
        thickness=1,
        lineType=cv2.LINE_AA     # Anti-aliased text — always use this
    )
    y_pos += 20

cv2.imwrite("/tmp/canvas_demo.jpg", canvas)
print("Drawing demo saved to /tmp/canvas_demo.jpg")

# ── Practical: annotating object detection results ──────────
def annotate_detections(image, detections, class_names):
    """
    Draw bounding boxes and labels for object detection.
    Standard pattern used with YOLO, Faster R-CNN, etc.

    detections: list of (x1, y1, x2, y2, confidence, class_id)
    """
    # Color palette for different classes
    colors = [
        (0, 0, 255), (0, 255, 0), (255, 0, 0),
        (0, 255, 255), (255, 0, 255), (255, 255, 0),
        (128, 0, 255), (0, 128, 255),
    ]

    annotated = image.copy()

    for x1, y1, x2, y2, conf, cls_id in detections:
        x1, y1, x2, y2 = int(x1), int(y1), int(x2), int(y2)
        color = colors[cls_id % len(colors)]

        # Draw bounding box
        cv2.rectangle(annotated, (x1, y1), (x2, y2), color, 2)

        # Draw label background
        label  = f"{class_names[cls_id]}: {conf:.2f}"
        (tw, th), baseline = cv2.getTextSize(
            label, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1
        )
        cv2.rectangle(
            annotated,
            (x1, y1 - th - baseline - 4),
            (x1 + tw + 2, y1),
            color, -1
        )

        # Draw label text
        cv2.putText(
            annotated, label,
            (x1 + 1, y1 - baseline - 2),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.5, (255, 255, 255), 1, cv2.LINE_AA
        )

    return annotated


# Simulate some detections
simulated_dets  = [
    (20, 20, 120, 120, 0.92, 0),    # "cat" detection
    (160, 30, 235, 120, 0.87, 1),   # "dog" detection
    (30, 160, 235, 235, 0.74, 2),   # "background" detection
]
class_list      = ["cat", "dog", "person", "car", "truck"]
annotated_image = annotate_detections(test_img, simulated_dets, class_list)
cv2.imwrite("/tmp/annotated_detection.jpg", annotated_image)
print("Detection annotation demo saved to /tmp/annotated_detection.jpg")
```

### Image Filtering and Convolution

```py
print("\nImage Filtering and Convolution")
print("=" * 55)

img_gray = cv2.cvtColor(test_img, cv2.COLOR_BGR2GRAY).astype(np.float32)

# ── Manual kernel convolution ───────────────────────────────
def apply_kernel(image, kernel):
    """Apply a custom kernel using cv2.filter2D"""
    return cv2.filter2D(image, ddepth=-1, kernel=kernel)


kernels_demo = {
    "Identity":      np.array([[0, 0, 0], [0, 1, 0], [0, 0, 0]], np.float32),
    "Sharpen":       np.array([[0,-1,0], [-1,5,-1], [0,-1,0]], np.float32),
    "Emboss":        np.array([[-2,-1,0], [-1,1,1], [0,1,2]], np.float32),
    "Box Blur 3×3":  np.ones((3,3), np.float32) / 9,
    "Gaussian 5×5":  cv2.getGaussianKernel(5, 1.5) @
                     cv2.getGaussianKernel(5, 1.5).T,
}

print("Custom kernel effects:")
for name, kernel in kernels_demo.items():
    result = apply_kernel(img_gray.astype(np.uint8), kernel.astype(np.float32))
    print(f"  {name:<20}: kernel shape {kernel.shape}, "
          f"output range [{result.min()}, {result.max()}]")

# ── Blurring techniques ─────────────────────────────────────
print("\nBlurring techniques (noise reduction):")

blur_results = {
    "Average blur":        cv2.blur(test_img, (5, 5)),
    "Gaussian blur":       cv2.GaussianBlur(test_img, (5, 5), sigmaX=1.5),
    "Median blur":         cv2.medianBlur(test_img, 5),
    "Bilateral filter":    cv2.bilateralFilter(test_img, d=9,
                                               sigmaColor=75, sigmaSpace=75),
}

print(f"  {'Method':<25} {'Preserves Edges':<18} {'Speed':<12} {'Best For'}")
print("  " + "-" * 75)
methods_info = {
    "Average blur":     ("No",  "Fast",    "Simple noise removal"),
    "Gaussian blur":    ("No",  "Fast",    "Gaussian noise, pre-edge detection"),
    "Median blur":      ("Yes", "Medium",  "Salt-and-pepper noise"),
    "Bilateral filter": ("Yes", "Slow",    "Noise removal with edge preservation"),
}
for name, (edges, speed, use) in methods_info.items():
    print(f"  {name:<25} {edges:<18} {speed:<12} {use}")

# Add noise and denoise
print("\nNoise simulation and removal:")
noisy = test_img.copy().astype(np.float32)
# Add Gaussian noise
noise = np.random.normal(0, 25, noisy.shape).astype(np.float32)
noisy = np.clip(noisy + noise, 0, 255).astype(np.uint8)
# Add salt-and-pepper noise
salt_pepper         = noisy.copy()
n_salt              = int(0.01 * noisy.size)
coords              = [np.random.randint(0, i, n_salt) for i in noisy.shape]
salt_pepper[coords[0], coords[1]] = 255

gauss_denoised  = cv2.GaussianBlur(noisy, (5, 5), 1.5)
median_denoised = cv2.medianBlur(salt_pepper, 3)

# Compute SNR improvement
def psnr(original, processed):
    mse = np.mean((original.astype(float) - processed.astype(float))**2)
    return 20 * np.log10(255 / np.sqrt(mse + 1e-10))

print(f"  PSNR (noisy vs original):          {psnr(test_img, noisy):.2f} dB")
print(f"  PSNR (Gaussian denoised):          {psnr(test_img, gauss_denoised):.2f} dB")
print(f"  PSNR (Median denoised S&P):        {psnr(test_img, median_denoised):.2f} dB")
print(f"  Higher PSNR = closer to original")

# Save examples
cv2.imwrite("/tmp/noisy.jpg", noisy)
cv2.imwrite("/tmp/denoised_gaussian.jpg", gauss_denoised)
cv2.imwrite("/tmp/denoised_median.jpg", median_denoised)
```

### Edge Detection

```py
print("\nEdge Detection")
print("=" * 55)

img_gray = cv2.cvtColor(test_img, cv2.COLOR_BGR2GRAY)

# ── Sobel Operator ──────────────────────────────────────────
print("Sobel Edge Detection:")
print("  Computes gradient in x and y directions separately")
print("  Gx = [-1,0,1; -2,0,2; -1,0,1]  — detects vertical edges")
print("  Gy = [-1,-2,-1; 0,0,0; 1,2,1]  — detects horizontal edges")
print("  Magnitude = sqrt(Gx² + Gy²)")

# ddepth=-1 means same depth as input
# ddepth=cv2.CV_64F preserves negative gradients (important!)
sobel_x  = cv2.Sobel(img_gray, cv2.CV_64F, dx=1, dy=0, ksize=3)
sobel_y  = cv2.Sobel(img_gray, cv2.CV_64F, dx=0, dy=1, ksize=3)
sobel_mag = np.sqrt(sobel_x**2 + sobel_y**2)
sobel_ang = np.arctan2(sobel_y, sobel_x) * 180 / np.pi

# Convert back to uint8 for display
sobel_x_display   = cv2.convertScaleAbs(sobel_x)
sobel_y_display   = cv2.convertScaleAbs(sobel_y)
sobel_mag_display = np.clip(sobel_mag, 0, 255).astype(np.uint8)

print(f"  Sobel X shape:     {sobel_x.shape}, range [{sobel_x.min():.0f}, {sobel_x.max():.0f}]")
print(f"  Sobel Y shape:     {sobel_y.shape}")
print(f"  Gradient magnitude max: {sobel_mag.max():.1f}")
print(f"  Why CV_64F?  Gradients can be negative — uint8 clips to 0!")

# ── Laplacian ───────────────────────────────────────────────
print("\nLaplacian Edge Detection:")
print("  Second derivative: detects regions of rapid intensity change")
print("  ∇²f = ∂²f/∂x² + ∂²f/∂y²")
print("  Kernel: [0,1,0; 1,-4,1; 0,1,0]")

laplacian = cv2.Laplacian(img_gray, cv2.CV_64F, ksize=3)
laplacian_display = cv2.convertScaleAbs(laplacian)
print(f"  Laplacian range: [{laplacian.min():.0f}, {laplacian.max():.0f}]")
print(f"  More sensitive to noise than Sobel (second derivative amplifies noise)")

# ── Canny Edge Detector ─────────────────────────────────────
print("\nCanny Edge Detection (most important):")
print("  Multi-step algorithm:")
print("  1. Gaussian blur to suppress noise")
print("  2. Sobel gradient computation")
print("  3. Non-maximum suppression (thin edges to 1 pixel)")
print("  4. Double thresholding (low/high thresholds)")
print("  5. Edge tracking by hysteresis")

# threshold1: weak edges below this are discarded
# threshold2: strong edges above this are always kept
# weak edges between thresholds are kept only if connected to strong edges
canny_strict  = cv2.Canny(img_gray, threshold1=100, threshold2=200)
canny_medium  = cv2.Canny(img_gray, threshold1=50,  threshold2=150)
canny_loose   = cv2.Canny(img_gray, threshold1=20,  threshold2=80)

print(f"\n  Threshold effect on detected edges:")
print(f"  {'Thresholds':<25} {'Edge pixels':>12} {'Character'}")
print("  " + "-" * 55)
for name, thresholds, canny in [
    ("Strict (100/200)",  (100, 200), canny_strict),
    ("Medium (50/150)",   (50,  150), canny_medium),
    ("Loose (20/80)",     (20,  80),  canny_loose),
]:
    n_edges = canny.sum() // 255
    char    = "Few strong edges" if n_edges < 1000 else (
              "Balanced" if n_edges < 3000 else "Many, noisy edges")
    print(f"  {name:<25} {n_edges:>12,}  {char}")

print(f"\n  Threshold selection rule of thumb:")
print(f"    high_threshold = 2-3× low_threshold")
print(f"    Use Otsu's binarization to auto-select thresholds")

# ── Auto-threshold selection using Otsu's method ────────────
def canny_auto_threshold(gray_image, sigma=0.33):
    """
    Automatically compute Canny thresholds using median pixel intensity.
    sigma controls how wide the threshold range is.
    Widely used in production CV pipelines.
    """
    v     = np.median(gray_image)
    lower = int(max(0,   (1.0 - sigma) * v))
    upper = int(min(255, (1.0 + sigma) * v))
    edges = cv2.Canny(gray_image, lower, upper)
    return edges, lower, upper


auto_edges, auto_low, auto_high = canny_auto_threshold(img_gray)
print(f"\n  Auto-threshold Canny:")
print(f"    Median pixel value: {np.median(img_gray):.0f}")
print(f"    Auto thresholds:    {auto_low} / {auto_high}")
print(f"    Edge pixels:        {auto_edges.sum()//255:,}")

# Save edge detection results
cv2.imwrite("/tmp/edges_sobel.jpg",    sobel_mag_display)
cv2.imwrite("/tmp/edges_laplacian.jpg", laplacian_display)
cv2.imwrite("/tmp/edges_canny.jpg",    canny_medium)
```

### Contour Detection

```py
print("\nContour Detection and Analysis")
print("=" * 55)

# Contours: curves joining all continuous points of same intensity
# Essential for: shape analysis, object counting, area measurement

print("What are contours?")
print("  Curves along the boundary of objects in a binary image.")
print("  Used for: shape analysis, area/perimeter measurement,")
print("           object counting, template matching")
print()

# ── Finding contours ────────────────────────────────────────
def analyze_contours(binary_image, original_image, label=""):
    """
    Find and analyze all contours in a binary image.
    Returns annotated image and contour statistics.
    """
    # Find contours
    # RETR_EXTERNAL: only outermost contours
    # RETR_ALL:      all contours
    # RETR_CCOMP:    two-level hierarchy (outer, holes)
    # RETR_TREE:     full hierarchy tree

    # CHAIN_APPROX_SIMPLE:  compress horizontal/vertical segments (fewer pts)
    # CHAIN_APPROX_NONE:    store all contour points

    contours, hierarchy = cv2.findContours(
        binary_image,
        cv2.RETR_EXTERNAL,          # Only outermost contours
        cv2.CHAIN_APPROX_SIMPLE     # Compressed representation
    )

    annotated  = original_image.copy()
    stats_list = []

    for i, cnt in enumerate(contours):
        # ── Contour properties ─────────────────────────────
        area      = cv2.contourArea(cnt)
        perimeter = cv2.arcLength(cnt, closed=True)

        if area < 50:   # Skip tiny noise contours
            continue

        # ── Bounding shapes ────────────────────────────────
        # Axis-aligned bounding rectangle
        x, y, bw, bh    = cv2.boundingRect(cnt)
        # Minimum area rotated rectangle
        min_rect        = cv2.minAreaRect(cnt)
        box             = cv2.boxPoints(min_rect).astype(np.int32)
        # Minimum enclosing circle
        (cx, cy), radius = cv2.minEnclosingCircle(cnt)

        # ── Shape features ─────────────────────────────────
        circularity  = 4 * np.pi * area / (perimeter**2 + 1e-10)
        # Convex hull
        hull         = cv2.convexHull(cnt)
        hull_area    = cv2.contourArea(hull)
        solidity     = area / (hull_area + 1e-10)
        aspect_ratio = bw / (bh + 1e-10)

        # ── Moments and centroid ───────────────────────────
        M   = cv2.moments(cnt)
        if M["m00"] > 0:
            mu_x = int(M["m10"] / M["m00"])
            mu_y = int(M["m01"] / M["m00"])
        else:
            mu_x, mu_y = x + bw//2, y + bh//2

        # Classify shape from properties
        if circularity > 0.85:
            shape = "circle"
            color = (0, 255, 0)
        elif circularity > 0.7:
            shape = "ellipse"
            color = (0, 200, 200)
        elif 0.95 < aspect_ratio < 1.05 and solidity > 0.95:
            shape = "square"
            color = (255, 0, 0)
        elif solidity > 0.95:
            shape = "rectangle"
            color = (0, 0, 255)
        else:
            shape = "polygon"
            color = (255, 128, 0)

        # ── Draw annotations ────────────────────────────────
        cv2.drawContours(annotated, [cnt], -1, color, 2)
        cv2.drawContours(annotated, [box], -1, (200, 200, 0), 1)
        cv2.circle(annotated, (int(cx), int(cy)),
                   int(radius), (128, 128, 128), 1)
        cv2.circle(annotated, (mu_x, mu_y), 4, (255, 255, 255), -1)
        cv2.putText(annotated, shape,
                    (x, y - 5), cv2.FONT_HERSHEY_SIMPLEX,
                    0.4, color, 1, cv2.LINE_AA)

        stats_list.append({
            "id":          i,
            "shape":       shape,
            "area":        area,
            "perimeter":   perimeter,
            "circularity": circularity,
            "solidity":    solidity,
            "centroid":    (mu_x, mu_y),
        })

    return annotated, contours, stats_list


# Create a test image with distinct shapes
shapes_img = np.zeros((300, 400, 3), dtype=np.uint8)
shapes_img[:] = [20, 20, 20]

# Draw distinct shapes
cv2.circle(shapes_img,    (70, 70),   50, (255, 255, 255), -1)   # Circle
cv2.rectangle(shapes_img, (160, 20), (280, 120), (200, 200, 200), -1)  # Rectangle
pts_tri = np.array([[320, 20], [390, 120], [250, 120]], np.int32)
cv2.fillPoly(shapes_img, [pts_tri], (180, 180, 180))              # Triangle
cv2.ellipse(shapes_img, (80, 220), (60, 30), 30, 0, 360,
            (220, 220, 220), -1)                                  # Ellipse
cv2.rectangle(shapes_img, (180, 180), (280, 280),
              (160, 160, 160), -1)                                # Square

# Convert to binary for contour finding
gray_shapes  = cv2.cvtColor(shapes_img, cv2.COLOR_BGR2GRAY)
_, binary     = cv2.threshold(gray_shapes, 50, 255, cv2.THRESH_BINARY)

annotated_shapes, contours, stats = analyze_contours(
    binary, shapes_img, "Shapes"
)

print(f"Detected {len(stats)} shapes:")
print(f"{'ID':<5} {'Shape':<12} {'Area':>10} {'Perimeter':>12} "
      f"{'Circularity':>13} {'Solidity':>10}")
print("-" * 65)
for s in sorted(stats, key=lambda x: x["area"], reverse=True):
    print(f"{s['id']:<5} {s['shape']:<12} {s['area']:>10.1f} "
          f"{s['perimeter']:>12.1f} "
          f"{s['circularity']:>13.4f} {s['solidity']:>10.4f}")

cv2.imwrite("/tmp/contours_shapes.jpg", annotated_shapes)
print(f"\nContour analysis saved to /tmp/contours_shapes.jpg")
```

### Morphological Operations

```py
print("\nMorphological Operations")
print("=" * 55)

print("""
Morphological operations process images based on shape.
They operate on binary images using a structuring element (kernel).
Essential for: cleaning binary masks, filling holes, separating objects.
""")

# Create a binary image with noise for demonstration
morph_test = np.zeros((200, 300), dtype=np.uint8)
cv2.rectangle(morph_test, (30, 30),   (130, 130), 255, -1)
cv2.rectangle(morph_test, (170, 30),  (270, 130), 255, -1)
cv2.rectangle(morph_test, (70, 140),  (230, 190), 255, -1)

# Add noise (salt and pepper)
noise_mask = np.random.randint(0, 100, morph_test.shape)
morph_test[noise_mask < 3]  = 255   # Salt noise
morph_test[noise_mask > 97] = 0     # Pepper noise (in white regions)

# ── Structuring elements ────────────────────────────────────
rect_kernel  = cv2.getStructuringElement(cv2.MORPH_RECT,    (5, 5))
ellipse_kern = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
cross_kernel = cv2.getStructuringElement(cv2.MORPH_CROSS,   (5, 5))

print("Structuring elements:")
print(f"  MORPH_RECT (5×5):\n{rect_kernel}")
print(f"\n  MORPH_ELLIPSE (5×5):\n{ellipse_kern}")

# ── The six fundamental morphological operations ────────────
kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (5, 5))

erosion     = cv2.erode(morph_test, kernel, iterations=1)
dilation    = cv2.dilate(morph_test, kernel, iterations=1)
opening     = cv2.morphologyEx(morph_test, cv2.MORPH_OPEN, kernel)
closing     = cv2.morphologyEx(morph_test, cv2.MORPH_CLOSE, kernel)
gradient    = cv2.morphologyEx(morph_test, cv2.MORPH_GRADIENT, kernel)
tophat      = cv2.morphologyEx(morph_test, cv2.MORPH_TOPHAT, kernel)
blackhat    = cv2.morphologyEx(morph_test, cv2.MORPH_BLACKHAT, kernel)

operations = {
    "Erosion":          (erosion,   "Shrinks white regions, removes small white noise"),
    "Dilation":         (dilation,  "Grows white regions, fills small holes"),
    "Opening (E→D)":    (opening,   "Erosion then dilation: removes small white spots"),
    "Closing (D→E)":    (closing,   "Dilation then erosion: fills small black holes"),
    "Gradient (D-E)":   (gradient,  "Outline of objects (dilation - erosion)"),
    "Top Hat (I-Open)": (tophat,    "Small bright regions on dark background"),
    "Black Hat (Cl-I)": (blackhat,  "Small dark regions on bright background"),
}

print("\nMorphological Operations Results:")
print(f"{'Operation':<20} {'White Pixels':>14} {'Description'}")
print("-" * 80)

original_whites = (morph_test == 255).sum()
print(f"{'Original':<20} {original_whites:>14,}")

for name, (result, description) in operations.items():
    whites = (result == 255).sum()
    change = whites - original_whites
    sign   = "+" if change >= 0 else ""
    print(f"{name:<20} {whites:>14,}  ({sign}{change}) {description}")

# ── Practical example: clean a noisy binary mask ────────────
print("\nPractical: Cleaning a noisy mask (common post-DL segmentation step)")
print("  1. Segmentation model produces noisy binary mask")
print("  2. Opening removes small false positives (noise)")
print("  3. Closing fills small false negatives (holes)")
print("  4. Result: clean, smooth mask ready for downstream use")

# Simulate post-segmentation mask cleaning
noisy_mask = np.random.randint(0, 2, (200, 200), dtype=np.uint8) * 20
noisy_mask[70:140, 70:140] = 200  # Main object region
noisy_mask = (noisy_mask > 50).astype(np.uint8) * 255

clean_kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
cleaned      = cv2.morphologyEx(
    noisy_mask, cv2.MORPH_OPEN, clean_kernel, iterations=1
)
cleaned      = cv2.morphologyEx(
    cleaned, cv2.MORPH_CLOSE, clean_kernel, iterations=2
)

# Find connected components (separate touching objects)
n_labels, labels, stats_cc, centroids = cv2.connectedComponentsWithStats(
    cleaned, connectivity=8
)

print(f"\nConnected Components Analysis:")
print(f"  Before cleaning: noise throughout image")
print(f"  After open+close: {n_labels-1} distinct regions")
print(f"  Component areas: {sorted([stats_cc[i, cv2.CC_STAT_AREA] for i in range(1, n_labels)], reverse=True)}")

cv2.imwrite("/tmp/morph_original.jpg", morph_test)
cv2.imwrite("/tmp/morph_cleaned.jpg",  cleaned)
```

### Thresholding

```py
print("\nThresholding Techniques")
print("=" * 55)

gray = cv2.cvtColor(test_img, cv2.COLOR_BGR2GRAY)

# ── Global Thresholding ─────────────────────────────────────
_, binary_global = cv2.threshold(gray, thresh=127, maxval=255,
                                  type=cv2.THRESH_BINARY)
_, binary_inv    = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY_INV)
_, trunc         = cv2.threshold(gray, 127, 255, cv2.THRESH_TRUNC)

# ── Otsu's Automatic Thresholding ──────────────────────────
# Finds the optimal threshold by minimizing within-class variance
# Only works well on bimodal histograms (two peaks: background + foreground)
otsu_thresh, binary_otsu = cv2.threshold(
    gray, 0, 255,
    cv2.THRESH_BINARY + cv2.THRESH_OTSU
)
print(f"Otsu's optimal threshold: {otsu_thresh:.0f}")
print(f"(Automatically selected from histogram analysis)")

# ── Adaptive Thresholding ───────────────────────────────────
# Computes threshold locally for each pixel region
# Essential when: lighting varies across the image, shadows present
adaptive_mean   = cv2.adaptiveThreshold(
    gray, 255,
    cv2.ADAPTIVE_THRESH_MEAN_C,      # Threshold = mean of neighborhood - C
    cv2.THRESH_BINARY,
    blockSize=11,                     # Size of neighborhood (must be odd)
    C=2                               # Constant subtracted from mean
)
adaptive_gaussian = cv2.adaptiveThreshold(
    gray, 255,
    cv2.ADAPTIVE_THRESH_GAUSSIAN_C,  # Threshold = Gaussian-weighted mean - C
    cv2.THRESH_BINARY,
    blockSize=11,
    C=2
)

print(f"\nGlobal vs Adaptive Thresholding:")
print(f"  Global Otsu:      Single threshold={otsu_thresh:.0f} for entire image")
print(f"  Adaptive mean:    Different threshold per 11×11 block")
print(f"  Adaptive Gaussian: Gaussian-weighted per block (smoother)")
print(f"\n  Use global when:   Uniform lighting, controlled environment")
print(f"  Use adaptive when: Variable lighting, shadows, documents")

# White pixel ratio comparison
print(f"\n  White pixels in each thresholded image:")
for name, img in [
    ("Global (127)",    binary_global),
    ("Otsu",            binary_otsu),
    ("Adaptive mean",   adaptive_mean),
    ("Adaptive Gaussian", adaptive_gaussian),
]:
    ratio = img.sum() / (255 * img.size)
    print(f"    {name:<22}: {ratio:.3f} ({ratio*100:.1f}% white)")

cv2.imwrite("/tmp/thresh_global.jpg",   binary_global)
cv2.imwrite("/tmp/thresh_otsu.jpg",     binary_otsu)
cv2.imwrite("/tmp/thresh_adaptive.jpg", adaptive_gaussian)
```

### Building ML Preprocessing Pipelines with OpenCV

```py
print("\nOpenCV in ML Preprocessing Pipelines")
print("=" * 55)


class VisionPreprocessor:
    """
    Production-grade image preprocessing pipeline for deep learning.
    Handles the complete journey from raw image to model-ready tensor.

    This is what runs millions of times in every vision ML system.
    """

    # ImageNet statistics (standard for transfer learning)
    IMAGENET_MEAN = np.array([0.485, 0.456, 0.406])
    IMAGENET_STD  = np.array([0.229, 0.224, 0.225])

    def __init__(self, target_size=(224, 224),
                 normalize_mode="imagenet",
                 augment=False):
        self.target_size    = target_size
        self.normalize_mode = normalize_mode
        self.augment        = augment

    def load_and_validate(self, image_path_or_array):
        """Load image from path or accept numpy array"""
        if isinstance(image_path_or_array, str):
            img = cv2.imread(image_path_or_array)
            if img is None:
                raise FileNotFoundError(
                    f"Could not read image: {image_path_or_array}"
                )
        elif isinstance(image_path_or_array, np.ndarray):
            img = image_path_or_array.copy()
        else:
            raise TypeError(f"Expected str or ndarray, got {type(image_path_or_array)}")

        # Validate
        if img.ndim == 2:
            img = cv2.cvtColor(img, cv2.COLOR_GRAY2BGR)
        elif img.ndim == 3 and img.shape[2] == 4:
            img = cv2.cvtColor(img, cv2.COLOR_BGRA2BGR)
        elif img.ndim != 3 or img.shape[2] != 3:
            raise ValueError(f"Unexpected image shape: {img.shape}")

        return img

    def letterbox_resize(self, img, target_size, fill_color=(114, 114, 114)):
        """
        Resize image preserving aspect ratio with padding.
        Standard in YOLO and other detection models.
        fill_color: padding color (128 or 114 are common)
        """
        h, w  = img.shape[:2]
        th, tw = target_size

        scale = min(th / h, tw / w)
        new_h = int(round(h * scale))
        new_w = int(round(w * scale))

        resized = cv2.resize(img, (new_w, new_h),
                             interpolation=cv2.INTER_LINEAR)

        # Create padded canvas
        canvas          = np.full((th, tw, 3), fill_color, dtype=np.uint8)
        pad_top         = (th - new_h) // 2
        pad_left        = (tw - new_w) // 2
        canvas[pad_top:pad_top+new_h, pad_left:pad_left+new_w] = resized

        return canvas, scale, (pad_top, pad_left)

    def augment_image(self, img):
        """Apply training-time augmentation"""
        # Random horizontal flip
        if np.random.random() > 0.5:
            img = cv2.flip(img, 1)

        # Random brightness/contrast
        if np.random.random() > 0.5:
            alpha = np.random.uniform(0.8, 1.2)   # Contrast
            beta  = np.random.randint(-20, 20)    # Brightness
            img   = cv2.convertScaleAbs(img, alpha=alpha, beta=beta)

        # Random rotation (±15°)
        if np.random.random() > 0.7:
            h, w   = img.shape[:2]
            angle  = np.random.uniform(-15, 15)
            M      = cv2.getRotationMatrix2D((w//2, h//2), angle, 1.0)
            img    = cv2.warpAffine(img, M, (w, h),
                                    borderMode=cv2.BORDER_REFLECT_101)

        # Random Gaussian noise
        if np.random.random() > 0.7:
            noise = np.random.normal(0, 5, img.shape).astype(np.float32)
            img   = np.clip(img.astype(np.float32) + noise, 0, 255).astype(np.uint8)

        return img

    def normalize(self, img_float):
        """Normalize float image to model input range"""
        if self.normalize_mode == "imagenet":
            # Standard ImageNet normalization used with PyTorch pretrained models
            return (img_float - self.IMAGENET_MEAN) / self.IMAGENET_STD

        elif self.normalize_mode == "zero_one":
            return img_float  # Already in [0, 1]

        elif self.normalize_mode == "minus_one_one":
            return img_float * 2 - 1  # → [-1, 1] for some models

        else:
            return img_float

    def to_tensor_format(self, img_normalized):
        """
        Convert from HWC (OpenCV/NumPy format) to CHW (PyTorch tensor format).
        H=height, W=width, C=channels
        """
        # (H, W, C) → (C, H, W)
        return img_normalized.transpose(2, 0, 1)

    def preprocess(self, image_input):
        """
        Full preprocessing pipeline:
        Load → Validate → Resize → Augment (optional) → BGR→RGB →
        Float → Normalize → CHW format
        """
        # 1. Load and validate
        img = self.load_and_validate(image_input)

        # 2. Resize (letterbox)
        img_resized, scale, padding = self.letterbox_resize(
            img, self.target_size
        )

        # 3. Augmentation (training only)
        if self.augment:
            img_resized = self.augment_image(img_resized)

        # 4. BGR → RGB (OpenCV reads BGR, models expect RGB)
        img_rgb = cv2.cvtColor(img_resized, cv2.COLOR_BGR2RGB)

        # 5. uint8 → float32, scale to [0, 1]
        img_float = img_rgb.astype(np.float32) / 255.0

        # 6. Normalize
        img_normalized = self.normalize(img_float)

        # 7. HWC → CHW for PyTorch
        img_tensor = self.to_tensor_format(img_normalized)

        return img_tensor.astype(np.float32), {
            "original_shape": img.shape,
            "resized_shape":  img_resized.shape,
            "scale":          scale,
            "padding":        padding,
        }

    def batch_preprocess(self, images):
        """Preprocess a batch of images → (N, C, H, W) array"""
        tensors = []
        metas   = []
        for img in images:
            tensor, meta = self.preprocess(img)
            tensors.append(tensor)
            metas.append(meta)
        return np.stack(tensors, axis=0), metas


# ── Demo the complete pipeline ──────────────────────────────
print("Complete ML Preprocessing Pipeline Demo")
print("-" * 50)

preprocessor_train = VisionPreprocessor(
    target_size=(224, 224),
    normalize_mode="imagenet",
    augment=True
)
preprocessor_test = VisionPreprocessor(
    target_size=(224, 224),
    normalize_mode="imagenet",
    augment=False
)

# Process single image
tensor, meta = preprocessor_test.preprocess(test_img)

print(f"\nSingle image preprocessing:")
print(f"  Input:  {meta['original_shape']}  (uint8, BGR, HWC)")
print(f"  Output: {tensor.shape}  (float32, RGB-normalized, CHW)")
print(f"  Scale:  {meta['scale']:.4f}")
print(f"  Padding: top={meta['padding'][0]}, left={meta['padding'][1]}")
print(f"  Value range: [{tensor.min():.3f}, {tensor.max():.3f}]")
print(f"  Channel means: R={tensor[0].mean():.4f}, "
      f"G={tensor[1].mean():.4f}, B={tensor[2].mean():.4f}")

# Process a batch
batch_images = [test_img, test_img[:200, :200], test_img[50:250, 30:230]]
batch_tensors, batch_metas = preprocessor_test.batch_preprocess(batch_images)

print(f"\nBatch preprocessing:")
print(f"  Input:  {len(batch_images)} images of different sizes")
print(f"  Output: {batch_tensors.shape}  (N, C, H, W)")
print(f"  Ready for: np.array → torch.from_numpy(batch_tensor)")

# ── Post-processing: map predictions back to original image coords ──
def unscale_bbox(bbox, scale, padding, original_shape):
    """
    Convert bounding box from model output coords to original image coords.
    Reverses the letterbox transformation.
    Used after object detection inference.
    """
    x1, y1, x2, y2 = bbox
    pad_top, pad_left = padding

    # Remove padding offset
    x1 = (x1 - pad_left) / scale
    y1 = (y1 - pad_top)  / scale
    x2 = (x2 - pad_left) / scale
    y2 = (y2 - pad_top)  / scale

    # Clamp to original image bounds
    H, W = original_shape[:2]
    x1   = max(0, min(x1, W))
    y1   = max(0, min(y1, H))
    x2   = max(0, min(x2, W))
    y2   = max(0, min(y2, H))

    return x1, y1, x2, y2


# Example: model predicts bbox in 224×224 space, unscale to 256×256 original
model_bbox   = (50, 50, 150, 150)  # Prediction in model space
original_bbox = unscale_bbox(
    model_bbox, meta["scale"], meta["padding"],
    meta["original_shape"]
)
print(f"\nBounding box coordinate mapping:")
print(f"  Model space (224×224):    {model_bbox}")
print(f"  Original space ({meta['original_shape'][:2]}): "
      f"({original_bbox[0]:.1f}, {original_bbox[1]:.1f}, "
      f"{original_bbox[2]:.1f}, {original_bbox[3]:.1f})")
```

### Common Mistakes

```py
print("\nCommon OpenCV Mistakes")
print("=" * 55)

print("""
1. BGR vs RGB CONFUSION — Most common mistake

   WRONG:
   img = cv2.imread("image.jpg")
   # img is BGR
   plt.imshow(img)  # Shows wrong colors (red looks blue)
   model(img)       # Model trained on RGB gets BGR → wrong predictions!

   CORRECT:
   img_bgr = cv2.imread("image.jpg")
   img_rgb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)
   plt.imshow(img_rgb)   # Correct colors
   model(img_rgb / 255)  # Correct input

2. MODIFYING ORIGINAL when you want a copy

   WRONG:
   result = original_image        # This is a reference, NOT a copy!
   cv2.rectangle(result, ...)     # Modifies original_image too!

   CORRECT:
   result = original_image.copy() # Independent copy
   cv2.rectangle(result, ...)     # Only modifies result

3. WRONG COORDINATE ORDER — (x,y) vs (row,col)

   OpenCV functions: (x, y) → (column, row)
   NumPy indexing:  [row, col] → [y, x]

   WRONG:
   center = (row, col)             # NumPy order
   cv2.circle(img, center, ...)   # OpenCV expects (x,y) = (col, row)!

   CORRECT:
   center_np = (row, col)
   center_cv = (col, row)          # Swap for OpenCV
   cv2.circle(img, center_cv, ...)

4. NOT CHECKING imread RETURN VALUE

   WRONG:
   img = cv2.imread("maybe_missing.jpg")
   h, w = img.shape[:2]  # AttributeError if img is None!

   CORRECT:
   img = cv2.imread("maybe_missing.jpg")
   if img is None:
       raise FileNotFoundError("Image not found or corrupt")
   h, w = img.shape[:2]

5. WRONG DTYPE FOR OPERATIONS

   WRONG:
   gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
   edges = cv2.Sobel(gray, -1, 1, 0)  # uint8 clips negative gradients to 0!

   CORRECT:
   gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
   edges = cv2.Sobel(gray, cv2.CV_64F, 1, 0)  # Preserve negative gradients
   edges_abs = cv2.convertScaleAbs(edges)      # Convert back for display

6. RESIZE ARGUMENT ORDER

   cv2.resize(img, (width, height))  # OpenCV: (W, H) — width FIRST!
   img.shape                          # NumPy:  (H, W, C) — height FIRST!

   WRONG:
   h, w = img.shape[:2]
   resized = cv2.resize(img, (h, w))  # Transposes the image!

   CORRECT:
   h, w = img.shape[:2]
   resized = cv2.resize(img, (w, h))  # (width, height) for cv2.resize
""")
```

### Interview Questions

### Beginner Level

What is the difference between BGR and RGB and why does OpenCV use BGR?

RGB (Red, Green, Blue) and BGR (Blue, Green, Red) store the same color information but in a different channel order. OpenCV uses BGR because when it was originally designed in the early 2000s, most camera APIs and image formats on Windows systems stored images in BGR order, so reading them without conversion was more efficient. Today this is a historical legacy that causes constant confusion. Every time you display an OpenCV image with matplotlib (which expects RGB), read an image for a neural network (trained on RGB), or compare colors with PIL/Pillow (also RGB), you must convert using cv2.cvtColor(img, cv2.COLOR_BGR2RGB).

What does cv2.imread return when the file does not exist?

It returns None — no exception is raised. This silent failure is one of the most common bugs in production CV code. You must explicitly check if img is None: raise FileNotFoundError(...) before using the returned image. Calling .shape or any other attribute on None will raise an AttributeError that can be confusing to debug.

What is the output dimension formula for a convolution operation?

H_out = floor((H_in + 2×Padding - kernel_size) / Stride) + 1. For width use the same formula with W_in. For "same" padding (output same size as input with stride 1), set Padding = (kernel_size - 1) / 2. For a 3×3 kernel with padding=1 and stride=1: H_out = (H + 2×1 - 3)/1 + 1 = H, so spatial dimensions are preserved.

### Intermediate Level

Why is HSV preferred over BGR for color-based segmentation?

In BGR, a single color (say, red) appears across a wide range of all three channels depending on lighting conditions — a bright red and a dark red share little similarity in BGR space. HSV separates color information (Hue) from brightness (Value) and saturation (Saturation). This means you can detect "red objects under any lighting" by selecting a narrow range of Hue values (around 0 and 170-179 in OpenCV's 0-179 scale) regardless of Value. In BGR you would need to threshold all three channels in a way that is sensitive to lighting changes. HSV makes robust color detection dramatically simpler — one range per color, stable across illumination changes.

What is the difference between erosion and dilation? What does opening and closing do?

Erosion shrinks white (foreground) regions: a pixel stays white only if the entire structuring element fits within the white region. This removes small white noise and thin white protrusions. Dilation grows white regions: a pixel becomes white if any part of the structuring element overlaps a white pixel. This fills small black holes and connects nearby white regions. Opening (erosion followed by dilation) removes small white objects (noise) while preserving the shape of larger objects. Closing (dilation followed by erosion) fills small black holes inside white objects while preserving external shape. In practice, opening cleans salt noise from foreground and closing cleans pepper noise.

Explain the Canny edge detection algorithm step by step

Canny is a five-step algorithm. First, Gaussian blur is applied to the input to suppress noise, because edges are second-order features and noise amplifies badly in differentiation. Second, Sobel gradients are computed in X and Y directions to get gradient magnitude and direction at each pixel. Third, non-maximum suppression thins edges to one pixel wide — each pixel keeps its value only if it is a local maximum along the gradient direction, otherwise it is set to zero. Fourth, double thresholding classifies pixels as strong edges (above high threshold), weak edges (between thresholds), or non-edges (below low threshold). Fifth, edge tracking by hysteresis keeps weak edges only if they are 8-connected to a strong edge, eliminating isolated noise. The result is clean, thin, well-connected edges.

### Advanced Level

How would you implement a complete document scanner using OpenCV?

A document scanner requires five steps. First, preprocess the image — convert to grayscale, apply Gaussian blur, run Canny edge detection to find all edges. Second, find contours in the edge image and filter for the largest quadrilateral contour (four corners, convex hull with four points approximating well via cv2.approxPolyDP). Third, order the four detected corner points consistently (top-left, top-right, bottom-right, bottom-left) by sorting on sum and difference of coordinates. Fourth, compute the output rectangle dimensions as the maximum of the top and bottom edge widths and the maximum of the left and right edge heights, ensuring the output preserves the document's aspect ratio. Fifth, apply cv2.getPerspectiveTransform to compute the 3×3 homography matrix from the four source corners to the four output rectangle corners, then cv2.warpPerspective to apply it. The result is a top-down, undistorted view of the document regardless of the camera angle.

Explain the memory layout implications of HWC vs CHW format and when each is used

HWC (Height × Width × Channels) is the natural format for images — pixels are stored row by row, with all channel values for each pixel contiguous in memory. This is what NumPy arrays and OpenCV use by default, and it is efficient for pixel-level access operations since all channels of one pixel are adjacent. CHW (Channels × Height × Width) is what PyTorch tensors use — all values for one channel (one feature map) are contiguous. This is efficient for channel-level operations like batch normalization (which computes statistics across H and W for each C), convolution (where filters operate on entire feature maps), and GPU memory access patterns during forward passes. Converting between them requires array.transpose(2, 0, 1) (HWC to CHW) or array.transpose(1, 2, 0) (CHW to HWC). TensorFlow uses NHWC by default (batch, height, width, channels) while PyTorch uses NCHW (batch, channels, height, width).

### Practical Exercises

Exercise 1: Load any color image and create four versions: grayscale, HSV, LAB, and a version with only the red channel active (set G and B to zero). Display all five images side by side using matplotlib. Explain what you observe in each color space.

Exercise 2: Implement an image augmentation function that applies random horizontal flip, random rotation (±20°), random brightness/contrast adjustment, and random Gaussian noise. Apply it to the same image 10 times and verify that each output is different. This is the core of any custom PyTorch Dataset class.

Exercise 3: Implement Canny edge detection with auto-threshold selection (using median pixel value) and compare it against fixed thresholds (50/150, 100/200) on three different images with different lighting conditions. Report which approach produces the most consistent results.

Exercise 4: Implement contour-based shape detection that classifies shapes into circle, square, rectangle, triangle, and pentagon using only circularity, aspect ratio, and the number of contour approximation vertices. Test on a synthetic image containing all five shapes.

Exercise 5: Build a preprocessing pipeline that reads an image, applies letterbox resizing to 640×640 (YOLO standard), normalizes to [0, 1], converts to CHW format, and then reverses the entire process (CHW → HWC, denormalize, undo letterbox) to perfectly reconstruct the original image. Verify reconstruction accuracy using pixel-wise MSE.

### Mini Project: Real-Time Document Scanner and OCR Preprocessor

```py
# document_scanner.py
# Complete document scanning pipeline using OpenCV
# Demonstrates the full classical CV workflow in a production context

import cv2
import numpy as np
import warnings
warnings.filterwarnings("ignore")


class DocumentScanner:
    """
    Production document scanning pipeline.

    Pipeline:
    1. Load and preprocess image
    2. Detect document edges
    3. Find document corners (quadrilateral)
    4. Apply perspective correction
    5. Enhance for OCR
    6. Evaluate scan quality
    """

    def __init__(self, output_size=(800, 1100), debug=False):
        self.output_size = output_size  # A4-like aspect ratio
        self.debug       = debug

    def load_image(self, image_input):
        """Load from path or accept numpy array"""
        if isinstance(image_input, str):
            img = cv2.imread(image_input)
            if img is None:
                raise FileNotFoundError(f"Cannot read: {image_input}")
        else:
            img = image_input.copy()
        return img

    def detect_edges(self, img):
        """
        Multi-scale edge detection for robust document boundary finding.
        Uses Canny with auto-thresholding.
        """
        gray    = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        blurred = cv2.GaussianBlur(gray, (5, 5), 0)

        # Auto-threshold
        median = np.median(blurred)
        sigma  = 0.33
        low    = int(max(0,   (1.0 - sigma) * median))
        high   = int(min(255, (1.0 + sigma) * median))
        edges  = cv2.Canny(blurred, low, high)

        # Dilate to connect broken edges
        kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (3, 3))
        edges  = cv2.dilate(edges, kernel, iterations=1)

        return edges, gray

    def find_document_contour(self, edges, img_shape):
        """
        Find the largest quadrilateral contour — likely the document.
        Returns the 4 corners or None if not found.
        """
        contours, _ = cv2.findContours(
            edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE
        )

        if not contours:
            return None

        # Sort by area, largest first
        contours = sorted(contours, key=cv2.contourArea, reverse=True)

        img_area  = img_shape[0] * img_shape[1]

        for cnt in contours[:5]:  # Check top 5 largest
            area = cv2.contourArea(cnt)

            # Document should be substantial fraction of image
            if area < 0.05 * img_area:
                continue

            # Approximate to polygon
            peri    = cv2.arcLength(cnt, True)
            approx  = cv2.approxPolyDP(cnt, 0.02 * peri, True)

            # Document should have approximately 4 corners
            if len(approx) == 4:
                return approx.reshape(4, 2)

        return None

    def order_corners(self, pts):
        """
        Order corners as: top-left, top-right, bottom-right, bottom-left.
        Consistent ordering is essential for correct perspective transform.
        """
        pts = pts.astype(np.float32)

        # Top-left has smallest sum, bottom-right has largest sum
        s   = pts.sum(axis=1)
        tl  = pts[np.argmin(s)]
        br  = pts[np.argmax(s)]

        # Top-right has smallest difference, bottom-left has largest
        diff = np.diff(pts, axis=1).ravel()
        tr   = pts[np.argmin(diff)]
        bl   = pts[np.argmax(diff)]

        return np.array([tl, tr, br, bl], dtype=np.float32)

    def compute_output_size(self, corners):
        """
        Compute output dimensions that preserve the document aspect ratio.
        Uses the maximum of opposite side lengths.
        """
        tl, tr, br, bl = corners

        # Width: max of top edge and bottom edge
        width_top    = np.linalg.norm(tr - tl)
        width_bottom = np.linalg.norm(br - bl)
        max_width    = int(max(width_top, width_bottom))

        # Height: max of left edge and right edge
        height_left  = np.linalg.norm(bl - tl)
        height_right = np.linalg.norm(br - tr)
        max_height   = int(max(height_left, height_right))

        return max_width, max_height

    def perspective_transform(self, img, corners):
        """
        Apply perspective warp to get top-down view of document.
        """
        ordered = self.order_corners(corners)
        w, h    = self.compute_output_size(ordered)

        dst_pts = np.array([
            [0,     0    ],
            [w - 1, 0    ],
            [w - 1, h - 1],
            [0,     h - 1],
        ], dtype=np.float32)

        M      = cv2.getPerspectiveTransform(ordered, dst_pts)
        warped = cv2.warpPerspective(img, M, (w, h))

        return warped, M

    def enhance_for_ocr(self, img):
        """
        Post-warp enhancement to maximize OCR accuracy.
        Produces a clean, high-contrast black-and-white document.
        """
        # Convert to grayscale
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

        # CLAHE: contrast limited adaptive histogram equalization
        # Enhances local contrast without over-amplifying noise
        clahe    = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
        enhanced = clahe.apply(gray)

        # Adaptive threshold for binarization
        # Handles uneven lighting across the document
        binary   = cv2.adaptiveThreshold(
            enhanced, 255,
            cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
            cv2.THRESH_BINARY,
            blockSize=15,
            C=10
        )

        # Light denoising
        denoised = cv2.medianBlur(binary, 3)

        return denoised

    def assess_quality(self, original, warped):
        """
        Assess scan quality metrics.
        Returns a quality report for logging/monitoring.
        """
        gray_orig   = cv2.cvtColor(original, cv2.COLOR_BGR2GRAY)
        gray_warped = cv2.cvtColor(warped, cv2.COLOR_BGR2GRAY)

        # Sharpness: variance of Laplacian (higher = sharper)
        lap_orig   = cv2.Laplacian(gray_orig,   cv2.CV_64F).var()
        lap_warped = cv2.Laplacian(gray_warped, cv2.CV_64F).var()

        # Contrast: standard deviation of pixel values
        contrast_orig   = gray_orig.std()
        contrast_warped = gray_warped.std()

        # Brightness
        brightness = gray_warped.mean()

        # Resolution
        res_orig   = original.shape[0] * original.shape[1]
        res_warped = warped.shape[0]  * warped.shape[1]

        quality = {
            "sharpness_original": round(lap_orig, 2),
            "sharpness_scan":     round(lap_warped, 2),
            "contrast_original":  round(contrast_orig, 2),
            "contrast_scan":      round(contrast_warped, 2),
            "brightness":         round(brightness, 2),
            "resolution_original": res_orig,
            "resolution_scan":     res_warped,
            "quality_score":       min(100, int(lap_warped / 5))
        }

        return quality

    def scan(self, image_input):
        """
        Main scanning pipeline.
        Returns scan result or detailed failure information.
        """
        result = {
            "success":         False,
            "warped":          None,
            "enhanced":        None,
            "corners":         None,
            "quality":         None,
            "error":           None,
        }

        try:
            img = self.load_image(image_input)

            # Step 1: Detect edges
            edges, gray = self.detect_edges(img)

            # Step 2: Find document corners
            corners = self.find_document_contour(edges, img.shape)

            if corners is None:
                result["error"] = "No quadrilateral document found"
                result["partial"] = {
                    "edges": edges,
                    "suggestion": "Ensure document has clear contrast with background"
                }
                return result

            result["corners"] = corners

            # Step 3: Perspective correction
            warped, M = self.perspective_transform(img, corners)
            result["warped"] = warped

            # Step 4: OCR enhancement
            enhanced = self.enhance_for_ocr(warped)
            result["enhanced"] = enhanced

            # Step 5: Quality assessment
            result["quality"]  = self.assess_quality(img, warped)
            result["success"]  = True

        except Exception as e:
            result["error"] = str(e)

        return result

    def annotate_detection(self, img, corners, quality=None):
        """Annotate the original image with detected document boundary"""
        annotated = img.copy()
        ordered   = self.order_corners(corners)

        # Draw document boundary
        cv2.polylines(annotated, [ordered.astype(np.int32)],
                      isClosed=True, color=(0, 255, 0), thickness=3)

        # Draw corner markers
        for i, (x, y) in enumerate(ordered.astype(int)):
            cv2.circle(annotated, (x, y), 10, (0, 0, 255), -1)
            labels = ["TL", "TR", "BR", "BL"]
            cv2.putText(annotated, labels[i], (x+12, y+5),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 0),
                        2, cv2.LINE_AA)

        if quality:
            info = f"Quality: {quality['quality_score']}/100"
            cv2.putText(annotated, info, (10, 30),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0),
                        2, cv2.LINE_AA)
        return annotated


def create_synthetic_document(w=640, h=480):
    """Create a synthetic 'photographed document' for testing"""
    # Background (table surface)
    background = np.ones((h, w, 3), dtype=np.uint8) * 80
    background += np.random.randint(0, 20, background.shape, dtype=np.uint8)

    # Document (white rectangle at an angle)
    doc_corners = np.array([
        [80,  60],
        [540, 40],
        [560, 420],
        [60,  440]
    ], dtype=np.float32)

    # Create white document
    doc_mask = np.zeros((h, w), dtype=np.uint8)
    cv2.fillPoly(doc_mask, [doc_corners.astype(np.int32)], 255)

    # Add document content (simulated text lines)
    doc_content = background.copy()
    doc_content[doc_mask > 0] = [245, 245, 245]

    # Simulate text lines on the document
    # (warp text into document perspective)
    text_img = np.ones((360, 480, 3), dtype=np.uint8) * 250
    for line_y in range(30, 340, 25):
        line_w = np.random.randint(200, 430)
        cv2.rectangle(text_img, (20, line_y), (20+line_w, line_y+8),
                      (30, 30, 30), -1)

    # Warp text into document
    src_corners = np.float32([[0,0],[480,0],[480,360],[0,360]])
    M = cv2.getPerspectiveTransform(src_corners, doc_corners)
    warped_text = cv2.warpPerspective(text_img, M, (w, h))

    # Blend document with text
    mask3ch = cv2.cvtColor(doc_mask, cv2.COLOR_GRAY2BGR) > 0
    result  = np.where(mask3ch, warped_text, background)

    # Add some perspective blur and noise to simulate camera
    result = cv2.GaussianBlur(result.astype(np.uint8), (3, 3), 0.5)
    noise  = np.random.normal(0, 5, result.shape).astype(np.float32)
    result = np.clip(result.astype(np.float32) + noise, 0, 255).astype(np.uint8)

    return result.astype(np.uint8)


def main():
    print("=" * 60)
    print("  DOCUMENT SCANNER — OpenCV Pipeline Demo")
    print("=" * 60)

    scanner = DocumentScanner(debug=True)

    # Create synthetic test image
    test_document = create_synthetic_document(w=640, h=480)
    cv2.imwrite("/tmp/synthetic_doc.jpg", test_document)
    print(f"\nSynthetic document created: {test_document.shape}")

    # Run scanner
    print("\nRunning document scanning pipeline...")
    result = scanner.scan(test_document)

    if result["success"]:
        print("✓ Scan successful!")
        print(f"\nResults:")
        print(f"  Corners detected: {result['corners'].tolist()}")
        print(f"  Warped shape:     {result['warped'].shape}")
        print(f"  Enhanced shape:   {result['enhanced'].shape}")

        q = result["quality"]
        print(f"\nQuality Report:")
        for metric, value in q.items():
            print(f"  {metric:<30}: {value}")

        # Annotate original
        annotated = scanner.annotate_detection(
            test_document, result["corners"], q
        )

        # Save outputs
        cv2.imwrite("/tmp/doc_annotated.jpg", annotated)
        cv2.imwrite("/tmp/doc_warped.jpg",    result["warped"])
        cv2.imwrite("/tmp/doc_enhanced.jpg",  result["enhanced"])

        print(f"\nOutputs saved:")
        print(f"  /tmp/doc_annotated.jpg  — Original with detected corners")
        print(f"  /tmp/doc_warped.jpg     — Perspective-corrected document")
        print(f"  /tmp/doc_enhanced.jpg   — OCR-ready binarized document")

    else:
        print(f"✗ Scan failed: {result['error']}")
        if "partial" in result:
            print(f"  Suggestion: {result['partial']['suggestion']}")

    # Demonstrate the preprocessing pipeline for ML
    print("\n--- ML Preprocessing Demo ---")
    preprocessor = VisionPreprocessor(
        target_size=(640, 640),
        normalize_mode="zero_one",
        augment=False
    )
    tensor, meta = preprocessor.preprocess(test_document)
    print(f"  Original:  {meta['original_shape']}")
    print(f"  ML Tensor: {tensor.shape}  (C, H, W)")
    print(f"  Range:     [{tensor.min():.3f}, {tensor.max():.3f}]")
    print(f"  Ready for: torch.from_numpy(tensor).unsqueeze(0)")


if __name__ == "__main__":
    main()
```

### Chapter Summary

- Images are NumPy arrays — grayscale is (H, W) uint8, color is (H, W, 3) uint8 with values 0-255. This single insight unlocks all of computer vision

- OpenCV uses BGR channel order by default — always convert to RGB for matplotlib display, neural network input, and any library expecting standard color order

- Color spaces serve different purposes: BGR for general processing, HSV for color-based segmentation (separates color from brightness), LAB for perceptually uniform comparison, Grayscale for edge detection and thresholding

- Geometric transformations — resize, rotate, flip, crop, perspective warp — are the preprocessing primitives that appear in every vision pipeline. Letterbox resize (maintain aspect ratio, pad) is the standard for detection models

- Filtering operations — Gaussian blur, median blur, bilateral filter — reduce noise while trading edge preservation. Bilateral filter is the only one that reduces noise while preserving edges

- Edge detection moves from raw gradient operators (Sobel, Laplacian) to the full Canny pipeline which adds non-maximum suppression and hysteresis thresholding to produce clean, thin, connected edges

- Contours extracted from binary images provide shape analysis — area, perimeter, circularity, solidity, bounding boxes, and centroids — without any machine learning

- Morphological operations (erosion, dilation, opening, closing) are the standard toolkit for cleaning binary masks produced by segmentation models

- The complete ML preprocessing pipeline is: load → validate → BGR→RGB → letterbox resize → augment (train only) → float32 normalize → HWC→CHW → batch stack

- OpenCV's coordinate system (x, y) = (column, row) is the opposite of NumPy's (row, col) — this causes subtle bugs; always be explicit about which convention you are using

### Cheat Sheet

```py
import cv2
import numpy as np

# ── I/O ──────────────────────────────────────────────────────
img = cv2.imread("path.jpg")            # BGR, None if not found
img = cv2.imread("path.jpg", cv2.IMREAD_GRAYSCALE)
cv2.imwrite("out.jpg", img)             # Save
cv2.imwrite("out.jpg", img, [cv2.IMWRITE_JPEG_QUALITY, 95])

# ── Color Conversion ─────────────────────────────────────────
rgb  = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
hsv  = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
lab  = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)

# ── Resize ───────────────────────────────────────────────────
resized = cv2.resize(img, (width, height))   # NOTE: width first!
resized = cv2.resize(img, (width, height), interpolation=cv2.INTER_LINEAR)
# Interpolation: INTER_NEAREST (fast/masks), INTER_LINEAR (default),
#                INTER_CUBIC (upscale), INTER_AREA (downscale)

# ── Geometric Transforms ─────────────────────────────────────
flipped = cv2.flip(img, 1)             # 1=horiz, 0=vert, -1=both
M       = cv2.getRotationMatrix2D(center=(w//2,h//2), angle=45, scale=1.0)
rotated = cv2.warpAffine(img, M, (w, h))
M_persp = cv2.getPerspectiveTransform(src_pts, dst_pts)  # 4-pt to 4-pt
warped  = cv2.warpPerspective(img, M_persp, (out_w, out_h))

# ── Filtering ────────────────────────────────────────────────
blurred    = cv2.GaussianBlur(img, (5,5), sigmaX=1.5)
median     = cv2.medianBlur(img, 5)           # Good for salt&pepper noise
bilateral  = cv2.bilateralFilter(img, 9, 75, 75)  # Edge-preserving

# ── Edge Detection ───────────────────────────────────────────
edges = cv2.Canny(gray, threshold1=50, threshold2=150)
sx    = cv2.Sobel(gray, cv2.CV_64F, dx=1, dy=0, ksize=3)
sy    = cv2.Sobel(gray, cv2.CV_64F, dx=0, dy=1, ksize=3)
lap   = cv2.Laplacian(gray, cv2.CV_64F)

# ── Thresholding ─────────────────────────────────────────────
_, binary  = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)
t, binary  = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY+cv2.THRESH_OTSU)
adaptive   = cv2.adaptiveThreshold(gray, 255,
             cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 11, 2)

# ── Contours ─────────────────────────────────────────────────
contours, _ = cv2.findContours(binary, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
area   = cv2.contourArea(cnt)
perim  = cv2.arcLength(cnt, closed=True)
x,y,w,h = cv2.boundingRect(cnt)
M      = cv2.moments(cnt)

# ── Morphology ───────────────────────────────────────────────
kernel  = cv2.getStructuringElement(cv2.MORPH_RECT, (5,5))
eroded  = cv2.erode(binary, kernel)
dilated = cv2.dilate(binary, kernel)
opened  = cv2.morphologyEx(binary, cv2.MORPH_OPEN, kernel)
closed  = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, kernel)

# ── Drawing ──────────────────────────────────────────────────
cv2.rectangle(img, (x1,y1), (x2,y2), color=(0,255,0), thickness=2)
cv2.circle(img, center=(cx,cy), radius=r, color=(0,0,255), thickness=-1)
cv2.line(img, (x1,y1), (x2,y2), color=(255,0,0), thickness=2)
cv2.putText(img, "text", (x,y), cv2.FONT_HERSHEY_SIMPLEX,
            fontScale=1.0, color=(255,255,255), thickness=2, lineType=cv2.LINE_AA)

# ── Critical conventions ─────────────────────────────────────
# OpenCV coords: (x, y) = (col, row) — opposite of NumPy [row, col]
# resize dsize:  (width, height)     — opposite of shape (height, width)
# Color order:   BGR not RGB         — convert with COLOR_BGR2RGB
# Safe copy:     img.copy()          — not img = original (reference!)
# Float for DL:  img.astype(np.float32) / 255.0
# CHW format:    img.transpose(2, 0, 1)  — for PyTorch
```

### Revision Notes

- cv2.imread returns None on failure — always check before using

- BGR vs RGB: OpenCV=BGR, matplotlib/PyTorch/PIL=RGB — convert with cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

- Image shape: (H, W, C) in NumPy. cv2.resize takes (W, H) — opposite order!

- Pixel coordinates in OpenCV drawing functions: (x, y) = (column, row). NumPy indexing: [row, col]

- Use img.copy() when you want independence. Assignment result = img creates a reference

- Sobel/Laplacian: always use cv2.CV_64F depth to preserve negative gradients

- Canny thresholds: low≈50, high≈150, ratio 1:3 is a good starting point. Use median×0.67 and median×1.33 for auto-selection

- HSV for color filtering: H=0-179 (not 0-360) in OpenCV. Red wraps around: use two ranges [0-10] and [170-179]

- Morphology: opening removes small bright spots, closing fills small dark holes

- ML pipeline order: BGR→RGB → float32/255 → normalize → transpose HWC→CHW

- model.eval() + torch.no_grad() both required for inference — different effects

### Further Reading

- OpenCV Official Documentation: https://docs.opencv.org/4.x/

- OpenCV Python Tutorials: https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html

- Digital Image Processing (Gonzalez & Woods) — the definitive textbook on classical CV

- Practical Python and OpenCV (Rosebrock): https://pyimagesearch.com

- CS231n — Image Classification, Localization, and Detection: https://cs231n.github.io

- OpenCV Contrib Modules (advanced features): https://github.com/opencv/opencv_contrib

### Assignment

Build a complete Real-Time Object Counting and Measurement System using OpenCV.

Scenario: You work at a manufacturing company. Parts move down a conveyor belt and need to be counted and measured (width, height, area) automatically. The camera is fixed overhead.

Dataset: Generate synthetic conveyor belt images — dark background (gray), circular and rectangular parts (white/light gray), slight noise to simulate real conditions. Generate 50 images with 3-8 parts each at random positions and sizes.

Requirements:

- Implement a complete preprocessing pipeline: Gaussian blur for noise reduction, adaptive thresholding to segment parts from background, morphological opening to remove noise, and connected components analysis to separate touching parts.

- For each detected part, compute and report: bounding box (x, y, w, h), centroid coordinates, area in pixels, equivalent diameter (diameter of circle with same area), circularity (classify as circular or rectangular), and aspect ratio.

- Implement a calibration step: given that a known reference object (a 50mm × 50mm square placed in the corner of the frame) appears as N pixels wide, compute a pixels-per-mm scale factor and report all measurements in millimeters.

- Build an annotation function that draws on the original image: bounding box colored by shape class (green=circle, blue=rectangle), centroid marker, measurement text overlay (area in mm², width in mm, height in mm), and a part ID number. Save the annotated image.

- Generate a summary report: total parts counted, breakdown by shape type, mean and standard deviation of area per shape type, any parts flagged as outliers (area more than 2 standard deviations from mean of their class), and overall detection confidence (fraction of parts that were cleanly separated vs touching).

Checkpoint

Current position: Part 9 → Chapter 59 Complete

Next: Part 9 → Chapter 60: Classical Computer Vision

Type Continue to proceed to Chapter 60.

