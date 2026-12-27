---
lesson_id: AIML-ENGINEER-CH05-L11
title: "Classical Computer Vision"
chapter_id: AIML-ENGINEER-CH05
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 57
order: 11
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-59-classical-computer-vision"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Classical Computer Vision

### Learning Objectives

By the end of this chapter you will be able to:

- Implement template matching for object location in images

- Understand and apply classical feature detection algorithms: Harris, SIFT, and ORB

- Match features between images using descriptor matching and ratio tests

- Compute homographies for image stitching and augmented reality

- Implement optical flow for motion estimation and tracking

- Apply background subtraction for moving object detection

- Understand camera calibration concepts and lens distortion correction

- Build complete classical CV pipelines for practical applications

- Understand when classical CV outperforms deep learning and vice versa

- Answer every classical CV interview question with depth and practical clarity

### Introduction

Classical computer vision — the methods developed before deep learning dominated — is not obsolete. In 2026, it remains the right tool in a surprisingly large number of situations: real-time tracking where a neural network would be too slow, embedded systems where compute is constrained, structured industrial environments where traditional approaches are more reliable, and as the preprocessing and postprocessing layer around deep models.

More importantly, classical CV teaches you to think like a computer vision engineer rather than a machine learning engineer. Deep learning learns representations automatically. Classical CV forces you to reason explicitly about what visual information matters, how to extract it reliably, and how to match it across different images. This explicit reasoning builds intuition that makes you better at designing neural network architectures, debugging vision models, and understanding what is happening inside them.

The algorithms in this chapter — SIFT, ORB, optical flow, background subtraction — were state of the art for over a decade and still appear in production systems at companies like Google Maps (image stitching), Apple (face tracking), Tesla (multi-camera calibration), and every robotics company doing simultaneous localization and mapping (SLAM).

### Template Matching

Template matching finds the location of a small template image within a larger image by sliding the template across the image and computing a similarity score at each position.

```py
import cv2
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import warnings
warnings.filterwarnings("ignore")

np.random.seed(42)

print("Template Matching")
print("=" * 55)

def create_test_scene(h=400, w=600):
    """Create a synthetic scene with repeated patterns"""
    scene = np.ones((h, w, 3), dtype=np.uint8) * 200
    scene += np.random.randint(-10, 10, scene.shape, dtype=np.int8).astype(np.uint8)

    # Draw several objects at different positions
    objects = [
        ((80,  80),  (0, 0, 200),   "circle"),
        ((300, 120), (0, 0, 200),   "circle"),
        ((480, 200), (0, 0, 200),   "circle"),
        ((150, 280), (0, 180, 0),   "rect"),
        ((400, 300), (0, 180, 0),   "rect"),
    ]

    for (cx, cy), color, shape in objects:
        if shape == "circle":
            cv2.circle(scene, (cx, cy), 30, color, -1)
            cv2.circle(scene, (cx, cy), 30, (0, 0, 0), 2)
        else:
            cv2.rectangle(scene, (cx-25, cy-20), (cx+25, cy+20), color, -1)
            cv2.rectangle(scene, (cx-25, cy-20), (cx+25, cy+20), (0, 0, 0), 2)

    return scene

scene = create_test_scene()

# Extract template: crop one of the circles
template = scene[50:110, 50:110].copy()   # 60×60 template around first circle

th, tw = template.shape[:2]
sh, sw = scene.shape[:2]

print(f"Scene size:    {scene.shape}")
print(f"Template size: {template.shape}")
print(f"Search positions: {(sh - th) * (sw - tw):,} locations evaluated")

# ── Template Matching Methods ──────────────────────────────
methods = {
    "TM_SQDIFF":        cv2.TM_SQDIFF,        # Sum of squared differences (lower=better)
    "TM_SQDIFF_NORMED": cv2.TM_SQDIFF_NORMED, # Normalized SSD
    "TM_CCORR_NORMED":  cv2.TM_CCORR_NORMED,  # Normalized cross-correlation (higher=better)
    "TM_CCOEFF_NORMED": cv2.TM_CCOEFF_NORMED,  # Normalized correlation coefficient (higher=better)
}

print(f"\nTemplate Matching Results (best method = TM_CCOEFF_NORMED):")
print(f"{'Method':<22} {'Best Score':>12} {'Best Location':>18} {'Time'}")
print("-" * 70)

import time
for name, method in methods.items():
    start = time.time()

    # The core function: slides template over image, computes similarity
    result_map = cv2.matchTemplate(
        cv2.cvtColor(scene, cv2.COLOR_BGR2GRAY),
        cv2.cvtColor(template, cv2.COLOR_BGR2GRAY),
        method
    )

    elapsed = time.time() - start

    # For SQDIFF: best match is minimum; for others: best is maximum
    min_val, max_val, min_loc, max_loc = cv2.minMaxLoc(result_map)

    if method in [cv2.TM_SQDIFF, cv2.TM_SQDIFF_NORMED]:
        best_score = min_val
        best_loc   = min_loc
    else:
        best_score = max_val
        best_loc   = max_loc

    print(f"{name:<22} {best_score:>12.4f} {str(best_loc):>18} {elapsed:.4f}s")

print(f"\nResult map shape: {result_map.shape}  (H-th+1, W-tw+1)")
print(f"Each value = similarity score at that template position")


# ── Multi-scale Template Matching ──────────────────────────
def multiscale_template_match(scene, template, scales=None, method=cv2.TM_CCOEFF_NORMED):
    """
    Template matching across multiple scales.
    Handles cases where the target object appears at a different scale
    than the template.

    Time: O(scales × H × W × th × tw)
    Use when: object scale is unknown or varies
    """
    if scales is None:
        scales = np.linspace(0.5, 2.0, 20)

    scene_gray    = cv2.cvtColor(scene, cv2.COLOR_BGR2GRAY)
    template_gray = cv2.cvtColor(template, cv2.COLOR_BGR2GRAY)
    th, tw        = template_gray.shape[:2]

    best_score = -np.inf
    best_loc   = None
    best_scale = None

    for scale in scales:
        # Resize template to current scale
        scaled_w = max(1, int(tw * scale))
        scaled_h = max(1, int(th * scale))
        scaled_t = cv2.resize(template_gray, (scaled_w, scaled_h))

        # Skip if template larger than scene
        if scaled_h >= scene_gray.shape[0] or scaled_w >= scene_gray.shape[1]:
            continue

        result_map = cv2.matchTemplate(scene_gray, scaled_t, method)
        _, max_val, _, max_loc = cv2.minMaxLoc(result_map)

        if max_val > best_score:
            best_score = max_val
            best_loc   = max_loc
            best_scale = scale

    # Compute bounding box in original image coords
    if best_loc and best_scale:
        scaled_w = int(tw * best_scale)
        scaled_h = int(th * best_scale)
        x1 = best_loc[0]
        y1 = best_loc[1]
        x2 = x1 + scaled_w
        y2 = y1 + scaled_h
        return best_score, (x1, y1, x2, y2), best_scale

    return 0, None, None


score, bbox, scale = multiscale_template_match(scene, template)
print(f"\nMulti-scale Template Match:")
print(f"  Best score:  {score:.4f}")
print(f"  Bounding box: {bbox}")
print(f"  Best scale:  {scale:.2f}×")


# ── Finding ALL occurrences ─────────────────────────────────
def find_all_occurrences(scene, template, threshold=0.8, method=cv2.TM_CCOEFF_NORMED):
    """
    Find ALL locations where the template matches above a threshold.
    Uses non-maximum suppression to avoid duplicate detections.

    Returns list of (x, y, score) for all detected locations.
    """
    scene_gray    = cv2.cvtColor(scene, cv2.COLOR_BGR2GRAY)
    template_gray = cv2.cvtColor(template, cv2.COLOR_BGR2GRAY)
    th, tw        = template_gray.shape[:2]

    result_map = cv2.matchTemplate(scene_gray, template_gray, method)

    # Find all locations above threshold
    locations = np.where(result_map >= threshold)
    scores    = result_map[locations]

    # Zip into (x, y, score) tuples
    detections = [(x, y, s) for y, x, s in zip(*locations, scores)]

    # Sort by score descending
    detections.sort(key=lambda d: d[2], reverse=True)

    # Non-maximum suppression: suppress overlapping detections
    kept = []
    for x, y, s in detections:
        # Check if this detection overlaps with any kept detection
        suppressed = False
        for kx, ky, ks in kept:
            overlap_x = abs(x - kx) < tw * 0.5
            overlap_y = abs(y - ky) < th * 0.5
            if overlap_x and overlap_y:
                suppressed = True
                break
        if not suppressed:
            kept.append((x, y, s))

    return kept, (th, tw)


detections, (th, tw) = find_all_occurrences(scene, template, threshold=0.75)

print(f"\nAll Occurrences (threshold=0.75):")
print(f"  Detected {len(detections)} occurrences:")
for i, (x, y, score) in enumerate(detections):
    print(f"    {i+1}. Location ({x:3d}, {y:3d}), Score: {score:.4f}")

# Annotate
annotated_scene = scene.copy()
for x, y, score in detections:
    cv2.rectangle(annotated_scene, (x, y), (x+tw, y+th), (0, 255, 0), 2)
    cv2.putText(annotated_scene, f"{score:.2f}",
                (x, y-5), cv2.FONT_HERSHEY_SIMPLEX, 0.4,
                (0, 255, 0), 1, cv2.LINE_AA)

cv2.imwrite("/tmp/template_match_result.jpg", annotated_scene)

print(f"\nTemplate Matching — Limitations:")
print(f"  ✗ Sensitive to scale changes")
print(f"  ✗ Sensitive to rotation")
print(f"  ✗ Sensitive to illumination changes")
print(f"  ✗ Slow for large images (O(H×W×th×tw))")
print(f"  ✓ No training required")
print(f"  ✓ Exact pixel-level localization")
print(f"  ✓ Works on textureless objects")
print(f"  Best for: rigid objects, controlled environments, UI automation")
```

### Feature Detection and Description

Feature detectors find distinctive, repeatable points in images. Feature descriptors encode a local patch around each keypoint as a vector. Together, they enable matching the same physical point across different images despite changes in scale, rotation, and illumination.

### Harris Corner Detector

```py
print("\nHarris Corner Detection")
print("=" * 55)

print("""
Harris Corner Detection (Harris & Stephens, 1988)

Mathematical foundation:
  For a window W shifted by (u,v), the intensity change is:
  E(u,v) = Σ_{x,y∈W} w(x,y)[I(x+u, y+v) - I(x,y)]²

  Using Taylor expansion:
  E(u,v) ≈ [u, v] M [u, v]ᵀ

  where M is the structure tensor:
  M = Σ_{x,y∈W} w(x,y) [Ix²   IxIy]
                         [IxIy  Iy² ]

  Ix, Iy = image gradients in x and y direction

  Harris response R:
  R = det(M) - k × trace(M)²
  R = λ₁λ₂ - k(λ₁+λ₂)²

  where λ₁, λ₂ are eigenvalues of M
  k = 0.04-0.06 (empirical constant)

  Interpretation:
  R >> 0:  Corner  (both eigenvalues large)
  R << 0:  Edge    (one eigenvalue much larger)
  R ≈ 0:   Flat    (both eigenvalues small)
""")

def harris_corner_scratch(image_gray, k=0.04, threshold_ratio=0.01):
    """
    Harris corner detection from scratch.
    Returns corner response map and detected corner coordinates.
    """
    # Convert to float
    img = image_gray.astype(np.float64)

    # Compute image gradients using Sobel
    Ix = cv2.Sobel(img, cv2.CV_64F, 1, 0, ksize=3)
    Iy = cv2.Sobel(img, cv2.CV_64F, 0, 1, ksize=3)

    # Structure tensor components
    Ix2 = Ix * Ix
    Iy2 = Iy * Iy
    IxIy = Ix * Iy

    # Gaussian smoothing of structure tensor (weighted window)
    sigma = 1.5
    Ix2_smooth  = cv2.GaussianBlur(Ix2,  (5, 5), sigma)
    Iy2_smooth  = cv2.GaussianBlur(Iy2,  (5, 5), sigma)
    IxIy_smooth = cv2.GaussianBlur(IxIy, (5, 5), sigma)

    # Harris response
    det   = Ix2_smooth * Iy2_smooth - IxIy_smooth ** 2
    trace = Ix2_smooth + Iy2_smooth
    R     = det - k * trace ** 2

    # Threshold: keep only strong responses
    threshold = threshold_ratio * R.max()
    corners   = np.zeros_like(R, dtype=np.uint8)
    corners[R > threshold] = 255

    # Non-maximum suppression (keep only local maxima)
    corners_nms = np.zeros_like(corners)
    h, w = R.shape

    for y in range(1, h-1):
        for x in range(1, w-1):
            if corners[y, x] == 255:
                neighborhood = R[y-1:y+2, x-1:x+2]
                if R[y, x] == neighborhood.max():
                    corners_nms[y, x] = 255

    # Extract corner coordinates
    corner_coords = np.where(corners_nms == 255)
    points = list(zip(corner_coords[1], corner_coords[0]))  # (x, y) format

    return R, corners_nms, points


# Test on synthetic image
test_scene_gray = cv2.cvtColor(create_test_scene(), cv2.COLOR_BGR2GRAY)
R, corners_map, corner_pts = harris_corner_scratch(test_scene_gray)

print(f"Harris Corner Detection Results:")
print(f"  Image size:     {test_scene_gray.shape}")
print(f"  Response range: [{R.min():.2f}, {R.max():.2f}]")
print(f"  Corners found:  {len(corner_pts)}")

# OpenCV implementation (much faster, same result)
R_cv  = cv2.cornerHarris(test_scene_gray.astype(np.float32),
                           blockSize=2,   # Neighborhood size
                           ksize=3,       # Sobel kernel size
                           k=0.04)        # Harris k parameter
R_cv  = cv2.dilate(R_cv, None)           # Dilate for visualization
n_cv_corners = (R_cv > 0.01 * R_cv.max()).sum()
print(f"  OpenCV implementation corners: {n_cv_corners}")

# Properties of Harris corners
print(f"\nHarris Corner Properties:")
print(f"  ✓ Rotation invariant (eigenvalues don't change with rotation)")
print(f"  ✓ Partially illumination invariant")
print(f"  ✗ NOT scale invariant (corner at one scale = edge at another)")
print(f"  ✗ Not robust to large perspective changes")
print(f"  Use when: fast corner detection needed, controlled scale")
```

### SIFT — Scale-Invariant Feature Transform

```py
print("\nSIFT — Scale-Invariant Feature Transform")
print("=" * 55)

print("""
SIFT (Lowe, 2004) — The gold standard of classical feature detection.

Key innovations:
  1. Scale-space extrema detection
     Build a Gaussian pyramid (multiple scales)
     Compute Difference-of-Gaussians (DoG) = Gaussian(σ) - Gaussian(kσ)
     Find local extrema across scale AND space

  2. Keypoint localization
     Sub-pixel refinement using Taylor expansion
     Reject low-contrast and edge-like keypoints

  3. Orientation assignment
     Compute gradient histogram in keypoint neighborhood
     Dominant orientation makes descriptor rotation-invariant

  4. 128-dimensional descriptor
     4×4 grid of cells around keypoint
     8-bin gradient histogram per cell
     4×4×8 = 128-dim vector
     Normalized for illumination invariance

Properties:
  ✓ Scale invariant       (works across zoom levels)
  ✓ Rotation invariant    (descriptor aligned to dominant orientation)
  ✓ Illumination invariant (normalized gradient histograms)
  ✓ Partial viewpoint invariance
  ✗ Slow (patented until 2020, now free in OpenCV 4.4+)
  ✗ Not real-time on high-res images
  Best for: image stitching, structure from motion, SLAM
""")

def detect_and_describe_sift(image, max_features=500):
    """
    Detect SIFT keypoints and compute descriptors.
    Returns keypoints and 128-dimensional descriptor matrix.
    """
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY) \
           if len(image.shape) == 3 else image

    # Create SIFT detector
    sift = cv2.SIFT_create(
        nfeatures=max_features,      # Maximum keypoints
        nOctaveLayers=3,             # Layers per octave in scale pyramid
        contrastThreshold=0.04,      # Reject low-contrast keypoints
        edgeThreshold=10,            # Reject edge-like keypoints
        sigma=1.6                    # Initial Gaussian sigma
    )

    keypoints, descriptors = sift.detectAndCompute(gray, mask=None)

    return keypoints, descriptors


# Detect SIFT features
scene1 = create_test_scene()
kps, descs = detect_and_describe_sift(scene1)

print(f"SIFT Feature Detection:")
print(f"  Image size:        {scene1.shape}")
print(f"  Keypoints found:   {len(kps)}")
if descs is not None:
    print(f"  Descriptor shape:  {descs.shape}  "
          f"({len(kps)} keypoints × 128 dims)")
    print(f"  Descriptor dtype:  {descs.dtype}  (float32)")
    print(f"  Descriptor range:  [{descs.min():.2f}, {descs.max():.2f}]")

# Inspect keypoint properties
print(f"\nKeypoint properties (first 5):")
print(f"  {'pt (x,y)':>20} {'size':>8} {'angle':>8} {'response':>10} "
      f"{'octave':>8}")
print("  " + "-" * 60)
for kp in sorted(kps, key=lambda k: k.response, reverse=True)[:5]:
    print(f"  ({kp.pt[0]:6.1f}, {kp.pt[1]:6.1f}) "
          f"{kp.size:>8.1f} {kp.angle:>8.1f} "
          f"{kp.response:>10.4f} {kp.octave:>8}")

print(f"\nNote: 'size' = scale at which keypoint was found")
print(f"      'angle' = dominant gradient orientation (rotation invariance)")
print(f"      'octave' = which pyramid level")

# Visualize keypoints
kp_image = cv2.drawKeypoints(
    scene1, kps, None,
    flags=cv2.DRAW_MATCHES_FLAGS_DRAW_RICH_KEYPOINTS
    # Rich keypoints: circles show scale, lines show orientation
)
cv2.imwrite("/tmp/sift_keypoints.jpg", kp_image)
print(f"\nSIFT keypoints saved (rich visualization shows scale+orientation)")
```

### ORB — Oriented FAST and Rotated BRIEF

```py
print("\nORB — Oriented FAST and Rotated BRIEF")
print("=" * 55)

print("""
ORB (Rublee et al., 2011) — Fast, free alternative to SIFT.
Designed for real-time applications on mobile/embedded devices.

Two components:
  1. oFAST (Oriented FAST) — Keypoint detection
     FAST (Features from Accelerated Segment Test):
     - Test 16 pixels on a circle around candidate point
     - If N consecutive pixels are all brighter or darker by threshold T
       → it's a keypoint
     - Much faster than Sobel gradients
     Orientation added via intensity centroid method

  2. rBRIEF (Rotated BRIEF) — Descriptor computation
     BRIEF: Binary RobustIndependent Elementary Features
     - Compare 256 pairs of pixel intensities in a patch
     - If I(p) > I(q): bit=1, else bit=0
     - Result: 256-bit (32-byte) binary descriptor
     rBRIEF: rotate the comparison pairs by keypoint orientation
     → Rotation invariant BRIEF

  Matching: Hamming distance (XOR + popcount) — very fast!

Properties:
  ✓ ~100× faster than SIFT
  ✓ Free and open-source
  ✓ Binary descriptor → fast matching with Hamming distance
  ✗ Less accurate than SIFT for large viewpoint/scale changes
  ✗ Not truly scale invariant
  Best for: real-time tracking, mobile apps, robotics
""")

def detect_and_describe_orb(image, max_features=500):
    """
    Detect ORB keypoints and compute binary descriptors.
    Descriptors are 32 bytes (256 bits) per keypoint.
    """
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY) \
           if len(image.shape) == 3 else image

    orb = cv2.ORB_create(
        nfeatures=max_features,   # Max keypoints
        scaleFactor=1.2,          # Scale pyramid ratio between levels
        nlevels=8,                 # Number of pyramid levels
        edgeThreshold=31,          # Border margin for keypoints
        firstLevel=0,
        WTA_K=2,                   # Number of points for descriptor element
        patchSize=31,              # Patch size for descriptor
        fastThreshold=20           # FAST detection threshold
    )

    keypoints, descriptors = orb.detectAndCompute(gray, mask=None)

    return keypoints, descriptors


kps_orb, descs_orb = detect_and_describe_orb(scene1)

print(f"ORB Feature Detection:")
print(f"  Keypoints found:   {len(kps_orb)}")
if descs_orb is not None:
    print(f"  Descriptor shape:  {descs_orb.shape}  "
          f"({len(kps_orb)} kps × 32 bytes)")
    print(f"  Descriptor dtype:  {descs_orb.dtype}  (uint8, binary)")
    print(f"  Memory per kp:     32 bytes  (vs 512 bytes for SIFT float32)")
    print(f"  Memory ratio:      {512/32:.0f}× more compact than SIFT")

# ── Side-by-side comparison ─────────────────────────────────
print(f"\nSIFT vs ORB Comparison:")
print(f"{'Property':<25} {'SIFT':>15} {'ORB':>15}")
print("-" * 57)
comparisons = [
    ("Descriptor size",    "128 float32",  "32 uint8"),
    ("Descriptor memory",  "512 bytes",    "32 bytes"),
    ("Distance metric",    "Euclidean L2", "Hamming XOR"),
    ("Scale invariant",    "Yes",          "Partial"),
    ("Rotation invariant", "Yes",          "Yes"),
    ("Speed",              "Slow",         "~100× faster"),
    ("Free to use",        "Yes (v4.4+)",  "Always"),
    ("Accuracy",           "High",         "Medium-High"),
    ("Best use",           "Accuracy",     "Real-time"),
]
for prop, sift_val, orb_val in comparisons:
    print(f"{prop:<25} {sift_val:>15} {orb_val:>15}")
```

### Feature Matching

```py
print("\nFeature Matching")
print("=" * 55)

def create_transformed_image(image, angle=20, scale=0.8, noise_std=5):
    """Create a transformed version of an image for matching demonstration"""
    h, w = image.shape[:2]
    center = (w // 2, h // 2)

    # Rotate and scale
    M = cv2.getRotationMatrix2D(center, angle, scale)
    transformed = cv2.warpAffine(image, M, (w, h),
                                  borderMode=cv2.BORDER_REFLECT_101)

    # Add noise
    noise = np.random.normal(0, noise_std, transformed.shape).astype(np.float32)
    transformed = np.clip(transformed.astype(np.float32) + noise,
                          0, 255).astype(np.uint8)

    return transformed, M


# Create two images: original and transformed
img1 = scene1.copy()
img2, M_true = create_transformed_image(img1, angle=15, scale=0.85)

# Detect features in both
kps1_s, descs1_s = detect_and_describe_sift(img1, max_features=300)
kps2_s, descs2_s = detect_and_describe_sift(img2, max_features=300)

kps1_o, descs1_o = detect_and_describe_orb(img1, max_features=500)
kps2_o, descs2_o = detect_and_describe_orb(img2, max_features=500)

print(f"Image 1: {img1.shape}, {len(kps1_s)} SIFT kps, {len(kps1_o)} ORB kps")
print(f"Image 2: {img2.shape}, {len(kps2_s)} SIFT kps, {len(kps2_o)} ORB kps")


# ── Brute-Force Matching ────────────────────────────────────
def brute_force_match(descs1, descs2, descriptor_type="sift"):
    """
    Brute-force matching: compare each descriptor in image 1
    against ALL descriptors in image 2.

    For SIFT: use L2 distance (Euclidean between float vectors)
    For ORB:  use Hamming distance (XOR bit count between binary vectors)

    Time: O(n1 × n2 × d) where d = descriptor dimension
    """
    if descriptor_type == "sift":
        # NORM_L2: Euclidean distance for float descriptors
        bf = cv2.BFMatcher(cv2.NORM_L2, crossCheck=False)
    else:
        # NORM_HAMMING: XOR + popcount for binary descriptors
        bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=False)

    # knnMatch: for each descriptor in descs1,
    # find k=2 nearest neighbors in descs2
    matches = bf.knnMatch(descs1, descs2, k=2)

    return matches


# ── Lowe's Ratio Test ───────────────────────────────────────
def apply_ratio_test(matches, ratio=0.75):
    """
    Lowe's ratio test — the key to filtering good matches.

    For each keypoint, we get the TWO best matches.
    If the best match distance is significantly smaller than
    the second best (ratio < threshold), it's a reliable match.

    Intuition: a good match should be clearly better than alternatives.
    If two descriptors in image2 are almost equally similar to
    a descriptor in image1, neither is a reliable match.

    ratio=0.75: Lowe's original recommendation
    ratio=0.7:  More strict, fewer but more reliable matches
    ratio=0.8:  More lenient, more matches but more outliers
    """
    good_matches = []
    for m_n in matches:
        if len(m_n) == 2:
            m, n = m_n
            if m.distance < ratio * n.distance:
                good_matches.append(m)

    return good_matches


print("\nFeature Matching with Lowe's Ratio Test:")

# SIFT matching
if descs1_s is not None and descs2_s is not None:
    matches_sift_raw  = brute_force_match(descs1_s, descs2_s, "sift")
    matches_sift_good = apply_ratio_test(matches_sift_raw, ratio=0.75)

    print(f"\nSIFT Matching:")
    print(f"  Raw matches:      {len(matches_sift_raw)}")
    print(f"  After ratio test: {len(matches_sift_good)}")
    print(f"  Survival rate:    {len(matches_sift_good)/len(matches_sift_raw):.1%}")

    # Analyze match quality
    distances  = [m.distance for m in matches_sift_good]
    if distances:
        print(f"  Mean distance:    {np.mean(distances):.2f}")
        print(f"  Std distance:     {np.std(distances):.2f}")

# ORB matching
if descs1_o is not None and descs2_o is not None:
    matches_orb_raw  = brute_force_match(descs1_o, descs2_o, "orb")
    matches_orb_good = apply_ratio_test(matches_orb_raw, ratio=0.75)

    print(f"\nORB Matching:")
    print(f"  Raw matches:      {len(matches_orb_raw)}")
    print(f"  After ratio test: {len(matches_orb_good)}")
    if matches_orb_good:
        distances_orb = [m.distance for m in matches_orb_good]
        print(f"  Mean Hamming dist: {np.mean(distances_orb):.1f}  "
              f"(out of 256 max)")


# ── FLANN Matching ──────────────────────────────────────────
print(f"\nFLANN Matching (Fast Library for Approximate Nearest Neighbors):")
print(f"  More efficient than brute-force for large descriptor sets")
print(f"  Uses randomized kd-trees for SIFT, LSH for ORB")

def flann_match_sift(descs1, descs2):
    """FLANN matching for SIFT descriptors"""
    if descs1 is None or descs2 is None:
        return []

    # FLANN parameters for SIFT (float descriptors)
    FLANN_INDEX_KDTREE = 1
    index_params  = dict(algorithm=FLANN_INDEX_KDTREE, trees=5)
    search_params = dict(checks=50)   # Higher = more accurate, slower

    flann   = cv2.FlannBasedMatcher(index_params, search_params)
    matches = flann.knnMatch(descs1, descs2, k=2)
    return apply_ratio_test(matches, ratio=0.75)


def flann_match_orb(descs1, descs2):
    """FLANN matching for ORB (binary) descriptors"""
    if descs1 is None or descs2 is None:
        return []

    # LSH (Locality Sensitive Hashing) for binary descriptors
    FLANN_INDEX_LSH = 6
    index_params  = dict(
        algorithm=FLANN_INDEX_LSH,
        table_number=6,
        key_size=12,
        multi_probe_level=1
    )
    search_params = dict(checks=50)

    flann   = cv2.FlannBasedMatcher(index_params, search_params)
    matches = flann.knnMatch(descs1, descs2, k=2)
    return apply_ratio_test(matches, ratio=0.75)


if descs1_s is not None and descs2_s is not None:
    flann_matches = flann_match_sift(descs1_s, descs2_s)
    print(f"  FLANN SIFT matches: {len(flann_matches)}")

# Draw matches
if descs1_s is not None and descs2_s is not None and matches_sift_good:
    match_img = cv2.drawMatches(
        img1, kps1_s,
        img2, kps2_s,
        matches_sift_good[:30],   # Draw top 30 matches
        None,
        flags=cv2.DrawMatchesFlags_NOT_DRAW_SINGLE_POINTS
    )
    cv2.imwrite("/tmp/feature_matches.jpg", match_img)
    print(f"\nMatch visualization saved to /tmp/feature_matches.jpg")
```

### Homography Estimation

```py
print("\nHomography Estimation")
print("=" * 55)

print("""
Homography: 3×3 matrix mapping one image plane to another.
Maps every pixel in image1 to a corresponding pixel in image2.
Valid when: both images are of the same planar surface,
            OR the camera rotates about its optical center (no translation).

Applications:
  - Image panorama stitching
  - Augmented reality (AR) marker tracking
  - Document rectification
  - Camera pose estimation

H is a 3×3 matrix with 8 DOF (last element normalized to 1):
  [x']   [h11 h12 h13] [x]
  [y'] ~ [h21 h22 h23] [y]
  [w']   [h31 h32 h33] [1]

  x_out = x' / w'
  y_out = y' / w'

Needs minimum 4 point correspondences (each gives 2 equations, 8 unknowns).
Use RANSAC to handle outlier correspondences.
""")

def estimate_homography(kps1, kps2, good_matches, min_matches=10):
    """
    Estimate homography using matched keypoints.
    RANSAC rejects outlier matches for robustness.

    Arguments:
        kps1, kps2:    Keypoints from images 1 and 2
        good_matches:  List of cv2.DMatch objects after ratio test

    Returns:
        H:      3×3 homography matrix (or None if not enough matches)
        mask:   Boolean mask of inlier matches
        n_inliers: Number of RANSAC inliers
    """
    if len(good_matches) < min_matches:
        print(f"  Not enough matches: {len(good_matches)} < {min_matches}")
        return None, None, 0

    # Extract matched point coordinates
    src_pts = np.float32([kps1[m.queryIdx].pt
                          for m in good_matches]).reshape(-1, 1, 2)
    dst_pts = np.float32([kps2[m.trainIdx].pt
                          for m in good_matches]).reshape(-1, 1, 2)

    # RANSAC: Random Sample Consensus
    # Repeatedly: sample 4 random correspondences,
    #             estimate H, count inliers (within ransacReprojThreshold),
    #             keep the H with most inliers
    H, mask = cv2.findHomography(
        src_pts, dst_pts,
        method=cv2.RANSAC,
        ransacReprojThreshold=5.0,  # Max reprojection error for inlier (pixels)
        maxIters=2000,              # Max RANSAC iterations
        confidence=0.995            # Desired probability of finding good H
    )

    if H is None:
        return None, None, 0

    n_inliers = mask.ravel().sum()
    inlier_ratio = n_inliers / len(good_matches)

    print(f"  Total matches:   {len(good_matches)}")
    print(f"  RANSAC inliers:  {n_inliers}  ({inlier_ratio:.1%})")
    print(f"  RANSAC outliers: {len(good_matches) - n_inliers}")

    return H, mask, n_inliers


if descs1_s is not None and descs2_s is not None and len(matches_sift_good) > 10:
    H, mask_h, n_inliers = estimate_homography(
        kps1_s, kps2_s, matches_sift_good
    )

    if H is not None:
        print(f"\nEstimated Homography Matrix:")
        print(H)

        # Evaluate: apply H to corners of img1 and see where they map in img2
        h1, w1 = img1.shape[:2]
        corners_img1 = np.float32([[0, 0], [w1, 0],
                                    [w1, h1], [0, h1]]).reshape(-1, 1, 2)
        corners_img2 = cv2.perspectiveTransform(corners_img1, H)

        print(f"\nCorner mapping (img1 → img2):")
        for i, (c1, c2) in enumerate(zip(corners_img1[:,0], corners_img2[:,0])):
            print(f"  Corner {i+1}: ({c1[0]:.0f},{c1[1]:.0f}) → "
                  f"({c2[0]:.0f},{c2[1]:.0f})")

        # Warp img1 to align with img2
        warped_img1 = cv2.warpPerspective(img1, H, (w1, h1))
        cv2.imwrite("/tmp/homography_warp.jpg", warped_img1)


# ── Simple Image Stitching ──────────────────────────────────
def simple_image_stitch(img1, img2):
    """
    Basic panorama stitching using SIFT + RANSAC homography.
    Production stitching (cv2.Stitcher) handles multi-image,
    blending, and seam finding more robustly.
    """
    # Detect features
    kp1, desc1 = detect_and_describe_sift(img1, max_features=1000)
    kp2, desc2 = detect_and_describe_sift(img2, max_features=1000)

    if desc1 is None or desc2 is None:
        return None

    # Match
    bf      = cv2.BFMatcher(cv2.NORM_L2)
    matches = bf.knnMatch(desc1, desc2, k=2)
    good    = apply_ratio_test(matches, ratio=0.75)

    if len(good) < 10:
        print("Not enough matches for stitching")
        return None

    # Estimate homography
    src_pts = np.float32([kp1[m.queryIdx].pt
                          for m in good]).reshape(-1, 1, 2)
    dst_pts = np.float32([kp2[m.trainIdx].pt
                          for m in good]).reshape(-1, 1, 2)

    H, _ = cv2.findHomography(src_pts, dst_pts, cv2.RANSAC, 5.0)

    if H is None:
        return None

    # Warp img1 to img2's coordinate system
    h1, w1 = img1.shape[:2]
    h2, w2 = img2.shape[:2]

    # Determine output canvas size
    corners = np.float32([[0,0],[w1,0],[w1,h1],[0,h1]]).reshape(-1,1,2)
    warped_corners = cv2.perspectiveTransform(corners, H)
    all_corners = np.concatenate([
        warped_corners,
        np.float32([[0,0],[w2,0],[w2,h2],[0,h2]]).reshape(-1,1,2)
    ])

    x_min = int(np.floor(all_corners[:,:,0].min()))
    y_min = int(np.floor(all_corners[:,:,1].min()))
    x_max = int(np.ceil(all_corners[:,:,0].max()))
    y_max = int(np.ceil(all_corners[:,:,1].max()))

    canvas_w = x_max - x_min
    canvas_h = y_max - y_min

    # Translation to account for negative coordinates
    T = np.float32([[1, 0, -x_min], [0, 1, -y_min], [0, 0, 1]])
    H_shifted = T @ H

    # Warp and place
    canvas     = np.zeros((canvas_h, canvas_w, 3), dtype=np.uint8)
    warped     = cv2.warpPerspective(img1, H_shifted, (canvas_w, canvas_h))
    canvas     = warped.copy()

    # Place img2 on canvas
    offset_x   = -x_min
    offset_y   = -y_min
    y_end       = min(offset_y + h2, canvas_h)
    x_end       = min(offset_x + w2, canvas_w)

    roi = canvas[offset_y:y_end, offset_x:x_end]
    mask = (img2[:y_end-offset_y, :x_end-offset_x].sum(axis=2) > 0)
    roi[mask] = img2[:y_end-offset_y, :x_end-offset_x][mask]

    return canvas

print(f"\nSimple Image Stitching Demo:")
# Create two overlapping images by cropping scene
crop1 = scene1[:, :400]
crop2 = scene1[:, 200:]

stitched = simple_image_stitch(crop1, crop2)
if stitched is not None:
    cv2.imwrite("/tmp/stitched_panorama.jpg", stitched)
    print(f"  Input 1:  {crop1.shape}")
    print(f"  Input 2:  {crop2.shape}")
    print(f"  Stitched: {stitched.shape}")
    print(f"  Panorama saved to /tmp/stitched_panorama.jpg")
```

### Optical Flow

```py
print("\nOptical Flow")
print("=" * 55)

print("""
Optical flow estimates the apparent motion of pixels between frames.
Assumptions (brightness constancy):
  I(x, y, t) = I(x+δx, y+δy, t+δt)

Using Taylor expansion:
  Ix·u + Iy·v + It = 0

where:
  Ix, Iy = spatial gradients (Sobel)
  It     = temporal gradient (frame difference)
  u, v   = optical flow (velocity in x, y directions)

This is one equation with two unknowns — the aperture problem.
Two main approaches to resolve this:

  1. Lucas-Kanade (sparse): Assume constant flow in a local window
     Solve least-squares system for each tracked point
     Fast, sparse, for tracking specific feature points

  2. Farneback (dense): Estimate flow at every pixel
     Uses polynomial expansion of local neighborhoods
     Comprehensive but slower
""")

def create_motion_sequence(frames=10, h=300, w=400):
    """Create a synthetic sequence of moving objects"""
    sequence = []
    for t in range(frames):
        frame = np.ones((h, w, 3), dtype=np.uint8) * 50

        # Moving circle (horizontal motion)
        cx = 50 + int(30 * t)
        cv2.circle(frame, (cx, 150), 40, (0, 150, 255), -1)

        # Moving rectangle (diagonal motion)
        rx = 200 + int(10 * t)
        ry = 80 + int(8 * t)
        cv2.rectangle(frame, (rx, ry), (rx+60, ry+40), (100, 200, 100), -1)

        # Static background element
        cv2.rectangle(frame, (10, 250), (90, 290), (150, 150, 150), -1)

        sequence.append(frame)

    return sequence

sequence = create_motion_sequence(frames=10)


# ── Lucas-Kanade Sparse Optical Flow ───────────────────────
def lucas_kanade_tracking(sequence, max_corners=100):
    """
    Track feature points across a video sequence using
    Lucas-Kanade pyramidal optical flow.

    This is the algorithm used in:
    - Face tracking in cameras
    - Object tracking in surveillance
    - Sports tracking applications
    """
    # Feature detection parameters
    feature_params = dict(
        maxCorners=max_corners,
        qualityLevel=0.3,      # Minimum quality ratio (0-1)
        minDistance=7,         # Min distance between features
        blockSize=7            # Neighborhood size for corner detection
    )

    # Lucas-Kanade parameters
    lk_params = dict(
        winSize=(15, 15),      # Search window size at each pyramid level
        maxLevel=3,            # Number of pyramid levels (0=no pyramid)
        criteria=(
            cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT,
            10,     # Max iterations
            0.03    # Epsilon (convergence threshold)
        )
    )

    frame0_gray = cv2.cvtColor(sequence[0], cv2.COLOR_BGR2GRAY)

    # Detect initial feature points using Shi-Tomasi (improved Harris)
    p0 = cv2.goodFeaturesToTrack(frame0_gray, mask=None, **feature_params)

    if p0 is None:
        return []

    all_tracks = [p0.reshape(-1, 2).tolist()]
    active_pts = p0.copy()
    prev_gray  = frame0_gray.copy()

    tracking_stats = []

    for frame_idx in range(1, len(sequence)):
        curr_gray = cv2.cvtColor(sequence[frame_idx], cv2.COLOR_BGR2GRAY)

        # Calculate optical flow: find where each point moved
        p1, status, error = cv2.calcOpticalFlowPyrLK(
            prev_gray,   # Previous frame
            curr_gray,   # Current frame
            active_pts,  # Previous point positions
            None,        # Initial guess for new positions (None=use prev)
            **lk_params
        )

        # status: 1 if point was found, 0 if tracking failed
        good_new = p1[status == 1]
        good_old = active_pts[status == 1]

        # Compute velocities
        velocities = good_new - good_old
        speed      = np.sqrt(velocities[:, 0]**2 + velocities[:, 1]**2)

        tracking_stats.append({
            "frame":          frame_idx,
            "tracked_pts":    len(good_new),
            "mean_speed":     speed.mean() if len(speed) > 0 else 0,
            "max_speed":      speed.max()  if len(speed) > 0 else 0,
        })

        prev_gray  = curr_gray
        active_pts = good_new.reshape(-1, 1, 2)

    print(f"Lucas-Kanade Sparse Optical Flow:")
    print(f"  Initial features:  {len(p0)}")
    print(f"  Frames tracked:    {len(sequence)-1}")
    print(f"\n  {'Frame':>7} {'Tracked':>10} {'Mean Speed':>12} {'Max Speed':>12}")
    print("  " + "-" * 45)
    for stat in tracking_stats:
        print(f"  {stat['frame']:>7} {stat['tracked_pts']:>10} "
              f"{stat['mean_speed']:>12.2f} {stat['max_speed']:>12.2f}")

    return tracking_stats


stats = lucas_kanade_tracking(sequence)


# ── Farneback Dense Optical Flow ────────────────────────────
print(f"\nFarneback Dense Optical Flow:")
print(f"  Computes flow at EVERY pixel — unlike LK which tracks sparse points")

def compute_dense_flow(frame1, frame2):
    """
    Compute dense optical flow using Gunnar Farneback's algorithm.
    Returns flow field: (H, W, 2) array of (dx, dy) per pixel.
    Also computes magnitude and angle for visualization.
    """
    gray1 = cv2.cvtColor(frame1, cv2.COLOR_BGR2GRAY)
    gray2 = cv2.cvtColor(frame2, cv2.COLOR_BGR2GRAY)

    flow = cv2.calcOpticalFlowFarneback(
        gray1, gray2,
        None,          # Initial flow estimate
        pyr_scale=0.5, # Pyramid scale between levels
        levels=3,      # Number of pyramid levels
        winsize=15,    # Averaging window size
        iterations=3,  # Iterations per pyramid level
        poly_n=5,      # Pixel neighborhood for polynomial expansion
        poly_sigma=1.2,# Gaussian sigma for polynomial expansion
        flags=0
    )

    # Convert flow to polar (magnitude + angle) for visualization
    magnitude, angle = cv2.cartToPolar(flow[..., 0], flow[..., 1])

    # Create HSV visualization: hue=direction, value=magnitude
    hsv_flow              = np.zeros((*gray1.shape, 3), dtype=np.uint8)
    hsv_flow[..., 0]      = angle * 180 / np.pi / 2  # Hue = direction
    hsv_flow[..., 1]      = 255                       # Full saturation
    hsv_flow[..., 2]      = cv2.normalize(
        magnitude, None, 0, 255, cv2.NORM_MINMAX
    )  # Value = speed

    flow_rgb = cv2.cvtColor(hsv_flow, cv2.COLOR_HSV2BGR)

    return flow, magnitude, angle, flow_rgb


frame1 = sequence[0]
frame2 = sequence[3]

flow, mag, ang, flow_vis = compute_dense_flow(frame1, frame2)

print(f"  Flow field shape:  {flow.shape}  (H, W, 2) — dx and dy per pixel")
print(f"  Magnitude range:   [{mag.min():.2f}, {mag.max():.2f}] pixels/frame")
print(f"  Mean motion:       {mag.mean():.2f} pixels/frame")
print(f"  Moving pixels (>2px): "
      f"{(mag > 2).sum():,} / {mag.size:,} ({(mag>2).mean():.1%})")

# Motion statistics
print(f"\n  Flow direction histogram (dominant motion):")
angle_degrees = ang * 180 / np.pi
bins = ["→ Right", "↗ Up-Right", "↑ Up", "↖ Up-Left",
        "← Left", "↙ Down-Left", "↓ Down", "↘ Down-Right"]
hist, _ = np.histogram(angle_degrees[mag > 2], bins=8, range=(0, 360))
for direction, count in zip(bins, hist):
    bar = "█" * (count // 100)
    print(f"    {direction:<15}: {count:>6,}  {bar}")

cv2.imwrite("/tmp/optical_flow_dense.jpg", flow_vis)
cv2.imwrite("/tmp/optical_flow_frame1.jpg", frame1)
cv2.imwrite("/tmp/optical_flow_frame2.jpg", frame2)
```

### Background Subtraction

```py
print("\nBackground Subtraction")
print("=" * 55)

print("""
Background subtraction separates moving foreground objects
from a static (or slowly changing) background.

Core idea: maintain a model of the background,
classify each pixel as foreground or background by comparing
the current frame against the background model.

Applications:
  - Surveillance camera monitoring
  - People counting
  - Traffic analysis
  - Industrial inspection (detect changes on conveyor belt)
  - Sports analytics (player/ball tracking)
""")

def demonstrate_background_subtraction():
    """
    Compare different background subtraction algorithms.
    """
    # Generate synthetic video sequence
    h, w = 300, 400
    frames = []

    for t in range(30):
        frame = np.ones((h, w, 3), dtype=np.uint8) * 100
        # Static background texture
        frame += np.random.randint(0, 10, frame.shape, dtype=np.uint8)

        # Moving person (rectangle)
        px = 50 + t * 8
        py = 100
        if px < w - 50:
            cv2.rectangle(frame, (px, py), (px+50, py+120),
                          (200, 150, 100), -1)

        # Second moving person (opposite direction)
        px2 = w - 50 - t * 6
        if px2 > 10:
            cv2.rectangle(frame, (px2, 150), (px2+40, 150+100),
                          (150, 200, 100), -1)

        frames.append(frame)

    # ── Algorithm 1: MOG2 (Mixture of Gaussians) ────────────
    # Models each pixel as a mixture of K Gaussian distributions
    # Adapts to gradual background changes (lighting, shadows)
    mog2 = cv2.createBackgroundSubtractorMOG2(
        history=100,         # Number of frames to model background
        varThreshold=16,     # Threshold for foreground detection
        detectShadows=True   # Also detect shadows (gray in mask)
    )

    # ── Algorithm 2: KNN (K-Nearest Neighbors) ──────────────
    # Uses K-NN for background modeling
    # Generally more robust to sudden background changes
    knn = cv2.createBackgroundSubtractorKNN(
        history=100,
        dist2Threshold=400.0,
        detectShadows=True
    )

    print(f"Processing {len(frames)} frames...")

    mog2_detections = []
    knn_detections  = []

    for i, frame in enumerate(frames):
        fg_mask_mog2 = mog2.apply(frame)
        fg_mask_knn  = knn.apply(frame)

        # Clean up masks
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
        fg_mog2_clean = cv2.morphologyEx(
            fg_mask_mog2, cv2.MORPH_OPEN, kernel
        )
        fg_knn_clean  = cv2.morphologyEx(
            fg_mask_knn, cv2.MORPH_OPEN, kernel
        )

        # Count foreground pixels (not shadows — shadows are gray=127)
        mog2_fg = (fg_mog2_clean == 255).sum()
        knn_fg  = (fg_knn_clean  == 255).sum()

        mog2_detections.append(mog2_fg)
        knn_detections.append(knn_fg)

    print(f"\nBackground Subtraction Results:")
    print(f"{'Frame':>7} {'MOG2 FG px':>12} {'KNN FG px':>12}")
    print("-" * 35)
    for i in range(0, len(frames), 5):
        print(f"{i:>7} {mog2_detections[i]:>12,} {knn_detections[i]:>12,}")

    # Compare algorithms
    print(f"\nAlgorithm Comparison:")
    print(f"{'Property':<30} {'MOG2':>15} {'KNN':>15}")
    print("-" * 62)
    comparisons = [
        ("Background model",       "Gaussian mixture", "Sample based"),
        ("Shadow detection",       "Yes (gray)",       "Yes (gray)"),
        ("Adaptation speed",       "Configurable",     "Configurable"),
        ("Memory usage",           "Medium",           "Higher"),
        ("Speed",                  "Fast",             "Medium"),
        ("Illumination changes",   "Good",             "Good"),
        ("Sudden changes",         "Slower adapt",     "Faster adapt"),
        ("Best for",               "Indoor stable",    "Outdoor variable"),
    ]
    for prop, m, k in comparisons:
        print(f"  {prop:<30} {m:>15} {k:>15}")

    # Save example frame with detection
    frame_demo  = frames[15].copy()
    mask_demo   = mog2.apply(frame_demo)
    colored     = frame_demo.copy()
    colored[mask_demo == 255] = [0, 255, 0]   # Green = foreground
    colored[mask_demo == 127] = [128, 128, 0]  # Dark yellow = shadow

    cv2.imwrite("/tmp/bg_subtraction_frame.jpg", frame_demo)
    cv2.imwrite("/tmp/bg_subtraction_mask.jpg", mask_demo)
    cv2.imwrite("/tmp/bg_subtraction_colored.jpg", colored)

    return mog2_detections


detections = demonstrate_background_subtraction()
```

### Camera Calibration Fundamentals

```py
print("\nCamera Calibration Fundamentals")
print("=" * 55)

print("""
Camera calibration determines the intrinsic and extrinsic parameters
of a camera — essential for 3D reconstruction, AR, and robotics.

Intrinsic Parameters (camera matrix K):
  K = [fx   0   cx]
      [ 0  fy   cy]
      [ 0   0    1]

  fx, fy: focal lengths in pixels
  cx, cy: principal point (image center, usually)

Distortion Coefficients:
  Radial distortion (barrel/pincushion):
    x_distorted = x(1 + k1r² + k2r⁴ + k3r⁶)
  Tangential distortion (lens not parallel to sensor):
    x_distorted += 2p1xy + p2(r² + 2x²)

  Standard model: [k1, k2, p1, p2, k3]

Extrinsic Parameters (per image):
  R: 3×3 rotation matrix
  t: 3×1 translation vector
  Together map world coords → camera coords

Calibration procedure (Zhang's method):
  1. Print a checkerboard, photograph from multiple angles (15-30 images)
  2. Detect corners automatically with cv2.findChessboardCorners()
  3. Collect 2D corner points from multiple images
  4. cv2.calibrateCamera() estimates K and distortion coefficients
  5. cv2.undistort() removes lens distortion from images
""")

def demonstrate_calibration_pipeline():
    """
    Simulates the calibration pipeline with synthetic data.
    In practice: use real checkerboard images.
    """
    # Simulated camera intrinsics (what calibration would find)
    fx, fy = 800.0, 800.0          # Focal lengths in pixels
    cx, cy = 320.0, 240.0          # Principal point (image center)
    dist_coeffs = np.array([0.1, -0.05, 0.001, 0.001, 0.02])  # k1,k2,p1,p2,k3

    K_true = np.array([
        [fx,  0,  cx],
        [ 0, fy,  cy],
        [ 0,  0,   1]
    ], dtype=np.float64)

    print(f"True Camera Matrix K:")
    print(K_true)
    print(f"\nDistortion coefficients [k1, k2, p1, p2, k3]:")
    print(dist_coeffs)

    # Checkerboard geometry
    board_h, board_w = 7, 9      # Interior corners
    square_size = 0.025           # 25mm squares

    # Object points: 3D checkerboard corners in board coordinate system
    objp = np.zeros((board_h * board_w, 3), np.float32)
    objp[:, :2] = np.mgrid[0:board_w, 0:board_h].T.reshape(-1, 2)
    objp *= square_size

    # Simulate synthetic corner detection (in practice: cv2.findChessboardCorners)
    def simulate_image_points(K, dist, R, t):
        """Project 3D board points to 2D image using camera parameters"""
        img_pts, _ = cv2.projectPoints(objp, R, t, K, dist)
        # Add a tiny bit of noise to simulate real detection
        img_pts += np.random.normal(0, 0.5, img_pts.shape)
        return img_pts.reshape(-1, 1, 2).astype(np.float32)

    # Simulate multiple calibration images at different poses
    obj_points = []    # 3D points in real world
    img_points = []    # 2D points in image plane

    n_images = 20
    for i in range(n_images):
        # Simulate random viewing angle
        angle_x = np.random.uniform(-0.4, 0.4)
        angle_y = np.random.uniform(-0.3, 0.3)
        angle_z = np.random.uniform(-0.1, 0.1)

        Rx, _  = cv2.Rodrigues(np.array([angle_x, 0, 0]))
        Ry, _  = cv2.Rodrigues(np.array([0, angle_y, 0]))
        Rz, _  = cv2.Rodrigues(np.array([0, 0, angle_z]))
        R_sim  = Rz @ Ry @ Rx

        t_sim  = np.array([
            np.random.uniform(-0.05, 0.05),
            np.random.uniform(-0.05, 0.05),
            np.random.uniform(0.3, 0.6)
        ])

        pts = simulate_image_points(K_true, dist_coeffs, R_sim, t_sim)
        obj_points.append(objp)
        img_points.append(pts)

    # Run calibration
    image_size = (640, 480)
    ret, K_est, dist_est, rvecs, tvecs = cv2.calibrateCamera(
        obj_points,    # 3D points per image
        img_points,    # 2D points per image
        image_size,    # Image size (w, h)
        None,          # Initial camera matrix (None = estimate from data)
        None           # Initial distortion (None = estimate from data)
    )

    print(f"\nCalibration Results:")
    print(f"  RMS reprojection error: {ret:.4f} pixels")
    print(f"  (Good calibration: < 1.0 pixels, excellent: < 0.5)")
    print(f"\n  Estimated Camera Matrix:")
    print(K_est.round(2))
    print(f"\n  True Camera Matrix:")
    print(K_true)
    print(f"\n  Focal length error: fx={abs(K_est[0,0]-fx)/fx:.2%}, "
          f"fy={abs(K_est[1,1]-fy)/fy:.2%}")
    print(f"\n  Estimated distortion: {dist_est.ravel().round(4)}")
    print(f"  True distortion:      {dist_coeffs.round(4)}")

    # Demonstrate undistortion
    synthetic_distorted = np.ones((480, 640, 3), dtype=np.uint8) * 200
    # Draw a grid to show distortion effect
    for x in range(0, 640, 50):
        cv2.line(synthetic_distorted, (x, 0), (x, 480), (0, 0, 0), 1)
    for y in range(0, 480, 50):
        cv2.line(synthetic_distorted, (0, y), (640, y), (0, 0, 0), 1)

    # Undistort
    undistorted = cv2.undistort(synthetic_distorted, K_est, dist_est)
    cv2.imwrite("/tmp/calibration_grid_distorted.jpg", synthetic_distorted)
    cv2.imwrite("/tmp/calibration_grid_undistorted.jpg", undistorted)

    print(f"\n  Grid images saved:")
    print(f"    /tmp/calibration_grid_distorted.jpg")
    print(f"    /tmp/calibration_grid_undistorted.jpg")

    return K_est, dist_est, ret

K_calib, dist_calib, rms = demonstrate_calibration_pipeline()
```

### Classical CV vs Deep Learning

```py
print("\nClassical CV vs Deep Learning — Decision Framework")
print("=" * 65)

print("""
The question is not which is better — it's which is right for the problem.

USE CLASSICAL CV WHEN:
  ✓ Compute constrained: edge devices, microcontrollers, real-time <5ms
  ✓ Data scarce: < 100 labeled examples (classical needs no labels)
  ✓ Controlled environment: fixed lighting, viewpoint, scale
  ✓ Interpretability required: must explain every decision
  ✓ Geometric precision needed: exact measurements, 3D reconstruction
  ✓ Well-defined structure: checkerboard, marker, barcode detection
  ✓ Established algorithms exist: SLAM, optical flow, stereo vision

USE DEEP LEARNING WHEN:
  ✓ Large labeled dataset available (>1,000 images)
  ✓ High variability in appearance: outdoor scenes, diverse lighting
  ✓ Complex semantics: recognize dog breeds, read handwriting
  ✓ End-to-end optimization possible
  ✓ GPU compute available during inference
  ✓ State-of-the-art accuracy required

HYBRID APPROACHES (Most Production Systems):
  ✓ OpenCV preprocessing → Neural network → OpenCV postprocessing
    Example: letterbox resize (CV) → YOLO → NMS (CV) → bbox overlay (CV)
  ✓ Classical detector + DL classifier
    Example: Haar cascade face detect (CV) → emotion classifier (DL)
  ✓ DL segmentation + classical measurement
    Example: U-Net segment (DL) → contour area measurement (CV)
  ✓ Optical flow (CV) + appearance model (DL) for tracking
""")

# Real examples
print("Real Production Examples:")
examples = [
    ("Barcode/QR scanner",       "Classical",  "Structured, known pattern"),
    ("Face detection",            "Hybrid",     "Haar cascade or DL, then align"),
    ("Document OCR",              "Hybrid",     "CV preprocess, DL recognize"),
    ("SLAM/Mapping",              "Classical",  "ORB-SLAM, real-time constraint"),
    ("ImageNet classification",   "Deep",       "Massive data, high variability"),
    ("Medical image segmentation","Deep",       "Complex anatomy, labeled data"),
    ("Industrial defect detect",  "Hybrid",     "Few defect examples + rules"),
    ("Autonomous driving",        "Deep+CV",    "DL detect + classical control"),
    ("Augmented reality markers", "Classical",  "ArUco: real-time, precise"),
    ("Optical flow for video",    "Both",       "LK (CV) or FlowNet (DL)"),
]

print(f"\n  {'Application':<32} {'Approach':<12} {'Reason'}")
print("  " + "-" * 75)
for app, approach, reason in examples:
    print(f"  {app:<32} {approach:<12} {reason}")
```

### Common Mistakes

```py
print("\nCommon Classical CV Mistakes")
print("=" * 55)

print("""
1. WRONG DESCRIPTOR DISTANCE METRIC

   WRONG:
   bf = cv2.BFMatcher(cv2.NORM_L2)   # L2 for binary ORB descriptors
   matches = bf.match(orb_desc1, orb_desc2)
   # L2 on binary vectors is meaningless — use Hamming distance!

   CORRECT:
   bf_sift = cv2.BFMatcher(cv2.NORM_L2,      crossCheck=True)  # SIFT/SURF
   bf_orb  = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)  # ORB/BRISK

2. SKIPPING LOWE'S RATIO TEST

   WRONG:
   matches = bf.match(desc1, desc2)   # knnMatch with k=1
   # Gets all matches including many false ones!

   CORRECT:
   matches = bf.knnMatch(desc1, desc2, k=2)
   good = [m for m,n in matches if m.distance < 0.75 * n.distance]
   # Ratio test removes ambiguous matches

3. HOMOGRAPHY WITHOUT RANSAC

   WRONG:
   H, _ = cv2.findHomography(src_pts, dst_pts)  # No RANSAC
   # Feature matching always produces outliers
   # Without RANSAC, one bad match can destroy the homography

   CORRECT:
   H, mask = cv2.findHomography(src_pts, dst_pts,
                                 cv2.RANSAC, ransacReprojThreshold=5.0)
   inlier_matches = [m for m, keep in zip(good, mask.ravel()) if keep]

4. OPTICAL FLOW WITHOUT CHECKING STATUS

   WRONG:
   p1, status, err = cv2.calcOpticalFlowPyrLK(prev, curr, p0, None)
   velocity = p1 - p0   # status might be 0 (tracking failed)!

   CORRECT:
   p1, status, err = cv2.calcOpticalFlowPyrLK(prev, curr, p0, None)
   good_new = p1[status == 1]
   good_old = p0[status == 1]   # Only use successfully tracked points
   velocity = good_new - good_old

5. BACKGROUND SUBTRACTION ON FIRST FEW FRAMES

   WRONG:
   bg_subtractor = cv2.createBackgroundSubtractorMOG2()
   frame1 = capture_frame()
   mask = bg_subtractor.apply(frame1)   # Empty background model!

   CORRECT:
   bg_subtractor = cv2.createBackgroundSubtractorMOG2(history=100)
   # Run for at least history frames before using mask
   for i in range(100):
       frame = capture_frame()
       mask = bg_subtractor.apply(frame)
   # Now the model is properly initialized

6. NOT APPLYING NMS AFTER TEMPLATE MATCHING

   WRONG:
   loc = np.where(result >= threshold)
   # This gives hundreds of overlapping detections for one object!

   CORRECT:
   # Apply non-maximum suppression to remove duplicates
   # Keep only the best detection in each local region
   detections = find_all_occurrences(scene, template, threshold)
   # Uses NMS internally to return unique detections
""")
```

### Interview Questions

### Beginner Level

What is the difference between template matching and feature matching?

Template matching slides a fixed-size template across an image computing pixel-level similarity at each position — it finds where the template appears most similar to the image content. It requires the template and target to appear at the same scale and orientation. Feature matching instead finds distinctive keypoints in both images, computes descriptors that encode the local appearance around each keypoint, and matches descriptors across images. Feature matching is scale invariant and rotation invariant because the descriptor normalizes for these changes, and it can match objects across large viewpoint and illumination changes. Template matching is simpler and more precise for rigid objects in controlled settings; feature matching is more robust for real-world conditions.

What is Lowe's ratio test and why is it necessary?

When matching a descriptor from image 1 to image 2, we find the two nearest neighbors in image 2. Lowe's ratio test keeps a match only if the best match distance is significantly smaller than the second-best — specifically, d1 < 0.75 × d2. The intuition is that a reliable match should be uniquely and clearly better than all alternatives. If two descriptors in image 2 are almost equally similar to a descriptor in image 1 (high ratio), the correspondence is ambiguous — both could plausibly be the correct match, so we discard it. This test alone typically removes 90% of false matches while keeping most true matches. The threshold 0.75 is Lowe's empirical recommendation; lower values (0.6-0.7) are more strict.

What is RANSAC and why is it used with homography estimation?

RANSAC (Random Sample Consensus) is an iterative algorithm for estimating model parameters in the presence of outliers. For homography: randomly select 4 point correspondences (the minimum needed to define a homography), compute H from them, count how many other correspondences agree with H within a threshold (inliers), repeat many times, and keep the H with the most inliers. It is necessary because feature matching, even after ratio test filtering, still produces many false matches (outliers). A homography estimated from even one bad correspondence can be completely wrong. RANSAC identifies the largest internally consistent subset of matches and estimates H from only those, producing a reliable result despite 50-70% outliers.

### Intermediate Level

Explain the aperture problem in optical flow

The aperture problem is the fundamental ambiguity in estimating 2D motion from local image measurements. For a single pixel, the brightness constancy equation Ix·u + Iy·v + It = 0 is one equation with two unknowns (u and v — the velocity components). If you observe motion through a small aperture (local window), you can only measure the component of motion perpendicular to the local edge direction — the component along the edge is invisible because the intensity pattern is uniform there. Lucas-Kanade resolves this by assuming constant flow within a local window, creating an overdetermined system of equations that can be solved in the least-squares sense. Farneback resolves it by using polynomial models of the local neighborhood.

What is the difference between SIFT and ORB descriptors?

SIFT produces a 128-dimensional float32 descriptor (512 bytes per keypoint) by computing gradient orientation histograms in a 4×4 grid of cells around the keypoint, normalized for illumination invariance. Matching uses L2 Euclidean distance. ORB produces a 256-bit (32-byte) binary descriptor by comparing 256 pairs of pixel intensities in a rotated patch around the keypoint, with pairs chosen to maximize descriptor variance and minimize correlation. Matching uses Hamming distance (XOR plus popcount). ORB is approximately 100× faster to compute and match than SIFT, uses 16× less memory, and is free (SIFT had patent restrictions until 2020). SIFT is more accurate for large viewpoint and scale changes because its 128-dimensional continuous descriptor captures finer gradient structure than binary comparisons.

How does MOG2 background subtraction work?

MOG2 (Mixture of Gaussians version 2) models the distribution of intensity values at each pixel over time as a mixture of K Gaussian distributions (typically K=5). Each Gaussian has an associated weight, mean, and variance. For each new frame, the pixel value is tested against all K Gaussians — if it fits within 2.5 standard deviations of one, that Gaussian is updated (mean and variance adjusted, weight increased). If it does not match any Gaussian, the weakest Gaussian is replaced with a new one centered at the current value. Background pixels are those that can be explained by the most stable (high-weight, low-variance) Gaussians in the mixture. This allows MOG2 to model multi-modal backgrounds (like a waving tree) and gradually adapt to slow background changes.

### Advanced Level

Explain the mathematical relationship between optical flow and the structure tensor used in Harris corners

Both Harris corner detection and Lucas-Kanade optical flow use the structure tensor M = ΣW [Ix², IxIy; IxIy, Iy²] computed from image gradients, just with different objectives. Harris asks: is this pixel a corner? It examines the eigenvalues of M — if both are large, the pixel neighborhood has strong gradient in multiple directions (corner). Lucas-Kanade asks: how does this pixel move? It solves M·[u,v]ᵀ = -[IxIt, IyIt]ᵀ using the same M structure, where the motion vector [u,v] is uniquely determined when M is well-conditioned (i.e., when both eigenvalues are large). This is precisely the Harris corner criterion — corners are the pixels where optical flow is most reliably estimable, which is why LK-based tracking initializes from Shi-Tomasi corners (an improved variant of Harris). The structure tensor is the shared mathematical backbone connecting both algorithms.

How would you design a real-time visual SLAM system using classical CV?

A classical visual SLAM system requires five components. The front-end performs feature extraction (ORB for speed) and tracking — extract ORB keypoints in every frame, track them using Lucas-Kanade optical flow to the next frame for efficiency, fall back to descriptor matching when tracking fails. The initializer bootstraps the map — for the first two frames with sufficient baseline, estimate the fundamental matrix using RANSAC, decompose it into R and t via SVD, triangulate initial 3D points using the recovered pose. The back-end maintains a pose graph where nodes are keyframe poses and edges are the relative transformations between them — periodically perform local bundle adjustment (minimize reprojection error for recent keyframes and their shared map points using Levenberg-Marquardt). Loop closure detects when the camera revisits a previously mapped area using bag-of-words place recognition (DBoW2), then adds a loop constraint to the graph and triggers global pose graph optimization. Map management creates new keyframes when tracking quality drops or camera motion exceeds a threshold, culls redundant keypoints, and merges nearby 3D map points. The entire system must run at 30fps — ORB-SLAM2 achieves this on a modern CPU.

### Practical Exercises

Exercise 1: Implement multi-scale template matching from scratch that handles objects appearing at 0.5× to 2.0× the template scale. Test on a scene where the same object appears three times at different scales. Report detection accuracy and runtime vs. single-scale matching.

Exercise 2: Build an image stitching pipeline that stitches three overlapping images into a panorama. Use SIFT for detection, FLANN for matching, Lowe's ratio test for filtering, and RANSAC homography for alignment. Measure the quality using the overlap region pixel error between stitched images.

Exercise 3: Implement Lucas-Kanade optical flow from scratch (the mathematical derivation — not using cv2.calcOpticalFlowPyrLK). For a 5×5 window, compute Ix, Iy, It, assemble the 2×2 system, solve for (u, v) using least squares. Compare your result to OpenCV's implementation on a synthetic motion sequence.

Exercise 4: Compare ORB and SIFT on three challenging scenarios: (a) 30° rotation, (b) 2× scale change, (c) 50% brightness change. For each, report the number of correct matches (inlier ratio after RANSAC) and runtime. Create a summary table and recommend which to use for each scenario.

Exercise 5: Implement a simple AR (Augmented Reality) marker system: detect a known pattern (use a black square with a white border as marker), estimate its homography to the camera, and overlay a virtual 3D cube wireframe on top of the marker. The cube should appear to sit on the marker in perspective.

### Mini Project: Multi-Algorithm Feature Tracker

```py
# multi_algorithm_tracker.py
# Comprehensive visual tracking system comparing classical CV approaches
# Demonstrates SIFT, ORB, optical flow, and background subtraction
# in a unified production-quality pipeline

import cv2
import numpy as np
import time
import warnings
warnings.filterwarnings("ignore")


class FeatureTracker:
    """
    Multi-algorithm visual object tracker.

    Supports three tracking strategies:
    1. Feature-based (SIFT/ORB): robust to large motion, appearance change
    2. Optical flow (LK): efficient for small, continuous motion
    3. Template: simple, fast for rigid objects in controlled settings

    Automatically selects best strategy based on conditions.
    """

    def __init__(self, strategy="orb", max_features=300):
        self.strategy        = strategy
        self.max_features    = max_features
        self.is_initialized  = False
        self.template        = None
        self.template_kps    = None
        self.template_descs  = None
        self.prev_frame      = None
        self.prev_pts        = None
        self.tracking_history = []
        self.frame_count     = 0
        self.fps_history     = []

        # Initialize detectors
        self.sift = cv2.SIFT_create(nfeatures=max_features)
        self.orb  = cv2.ORB_create(nfeatures=max_features)

        # Matchers
        self.bf_sift = cv2.BFMatcher(cv2.NORM_L2)
        self.bf_orb  = cv2.BFMatcher(cv2.NORM_HAMMING)

        # Background subtractor
        self.bg_sub = cv2.createBackgroundSubtractorMOG2(
            history=50, varThreshold=16, detectShadows=False
        )

        # LK parameters
        self.lk_params = dict(
            winSize=(21, 21),
            maxLevel=4,
            criteria=(cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 20, 0.01)
        )

        # Feature params for re-detection
        self.feature_params = dict(
            maxCorners=max_features,
            qualityLevel=0.3,
            minDistance=10,
            blockSize=7
        )

    def initialize(self, frame, roi):
        """
        Initialize tracker with first frame and region of interest.
        roi: (x, y, w, h) tuple
        """
        x, y, w, h = roi

        # Validate ROI
        fh, fw = frame.shape[:2]
        x = max(0, min(x, fw-1))
        y = max(0, min(y, fh-1))
        w = min(w, fw - x)
        h = min(h, fh - y)

        if w <= 0 or h <= 0:
            return False

        # Crop template
        self.template    = frame[y:y+h, x:x+w].copy()
        self.roi         = (x, y, w, h)
        self.prev_frame  = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        self.frame_count = 0

        # Compute template features
        gray_template = cv2.cvtColor(self.template, cv2.COLOR_BGR2GRAY)

        if self.strategy in ["sift"]:
            self.template_kps, self.template_descs = \
                self.sift.detectAndCompute(gray_template, None)
        elif self.strategy in ["orb", "auto"]:
            self.template_kps, self.template_descs = \
                self.orb.detectAndCompute(gray_template, None)

        # Initialize optical flow points within ROI
        roi_gray = self.prev_frame[y:y+h, x:x+w]
        pts_roi  = cv2.goodFeaturesToTrack(roi_gray, mask=None,
                                            **self.feature_params)
        if pts_roi is not None:
            # Offset points by ROI origin
            self.prev_pts = pts_roi + np.array([x, y], dtype=np.float32)
        else:
            self.prev_pts = None

        self.is_initialized = True
        return True

    def track_feature_based(self, frame):
        """Track using feature descriptor matching"""
        gray   = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

        if self.strategy == "sift":
            kps, descs = self.sift.detectAndCompute(gray, None)
            bf         = self.bf_sift
            norm       = cv2.NORM_L2
        else:
            kps, descs = self.orb.detectAndCompute(gray, None)
            bf         = self.bf_orb
            norm       = cv2.NORM_HAMMING

        if (descs is None or self.template_descs is None or
                len(descs) < 4 or len(self.template_descs) < 4):
            return None, 0

        # Match
        try:
            matches = bf.knnMatch(self.template_descs, descs, k=2)
        except cv2.error:
            return None, 0

        # Ratio test
        good = []
        for m_n in matches:
            if len(m_n) == 2:
                m, n = m_n
                if m.distance < 0.75 * n.distance:
                    good.append(m)

        if len(good) < 4:
            return None, len(good)

        # Extract matched point coordinates
        src_pts = np.float32(
            [self.template_kps[m.queryIdx].pt for m in good]
        ).reshape(-1, 1, 2)
        dst_pts = np.float32(
            [kps[m.trainIdx].pt for m in good]
        ).reshape(-1, 1, 2)

        # Estimate homography with RANSAC
        H, mask = cv2.findHomography(src_pts, dst_pts, cv2.RANSAC, 5.0)

        if H is None:
            return None, len(good)

        n_inliers = int(mask.sum()) if mask is not None else 0

        # Project template corners to find object in current frame
        h_t, w_t = self.template.shape[:2]
        corners_t = np.float32([[0,0],[w_t,0],[w_t,h_t],[0,h_t]]).reshape(-1,1,2)
        corners_f = cv2.perspectiveTransform(corners_t, H)

        # Get bounding box from projected corners
        x_vals = corners_f[:,0,0]
        y_vals = corners_f[:,0,1]
        x1, y1 = int(x_vals.min()), int(y_vals.min())
        x2, y2 = int(x_vals.max()), int(y_vals.max())

        confidence = n_inliers / max(len(good), 1)

        return (x1, y1, x2-x1, y2-y1), confidence

    def track_optical_flow(self, frame):
        """Track using Lucas-Kanade optical flow"""
        curr_gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

        if self.prev_pts is None or len(self.prev_pts) == 0:
            # Re-initialize points from last known ROI
            x, y, w, h = self.roi
            roi_gray    = self.prev_frame[y:y+h, x:x+w]
            pts_roi     = cv2.goodFeaturesToTrack(roi_gray, mask=None,
                                                   **self.feature_params)
            if pts_roi is not None:
                self.prev_pts = pts_roi + np.array([x, y], dtype=np.float32)
            else:
                return None, 0

        # Track points
        p1, status, err = cv2.calcOpticalFlowPyrLK(
            self.prev_frame, curr_gray, self.prev_pts, None, **self.lk_params
        )

        good_new = p1[status == 1]
        good_old = self.prev_pts[status == 1]

        if len(good_new) < 4:
            self.prev_pts = None
            return None, 0

        # Estimate translation from median flow
        flow     = good_new - good_old
        dx       = np.median(flow[:, 0])
        dy       = np.median(flow[:, 1])

        # Update ROI by translation
        x, y, w, h = self.roi
        x_new       = int(x + dx)
        y_new       = int(y + dy)
        self.roi    = (x_new, y_new, w, h)

        # Filter points inside updated ROI
        in_roi = (
            (good_new[:, 0] >= x_new) & (good_new[:, 0] < x_new + w) &
            (good_new[:, 1] >= y_new) & (good_new[:, 1] < y_new + h)
        )
        self.prev_pts = good_new[in_roi].reshape(-1, 1, 2)

        confidence = len(good_new) / max(len(self.prev_pts), 1)
        self.prev_frame = curr_gray

        return (x_new, y_new, w, h), min(confidence, 1.0)

    def update(self, frame):
        """
        Process new frame and return tracking result.
        Returns: (bbox, confidence, metadata)
        """
        if not self.is_initialized:
            return None, 0, {}

        start_time    = time.time()
        self.frame_count += 1

        # Auto strategy: use LK for smooth tracking, switch to feature if lost
        if self.strategy == "auto":
            bbox, conf = self.track_optical_flow(frame)
            if conf < 0.3:
                # Tracking degraded, try feature matching to relocalize
                bbox_feat, conf_feat = self.track_feature_based(frame)
                if conf_feat > 0.5:
                    bbox = bbox_feat
                    conf = conf_feat
                    # Re-initialize LK from new position
                    if bbox:
                        self.roi = bbox
        elif self.strategy in ["sift", "orb"]:
            bbox, conf = self.track_feature_based(frame)
        elif self.strategy == "lk":
            bbox, conf = self.track_optical_flow(frame)
        else:
            bbox, conf = None, 0

        elapsed = time.time() - start_time
        fps     = 1.0 / elapsed if elapsed > 0 else 0
        self.fps_history.append(fps)

        if bbox:
            self.roi = bbox
            self.tracking_history.append({
                "frame":      self.frame_count,
                "bbox":       bbox,
                "confidence": conf,
                "fps":        fps,
            })

        meta = {
            "frame":       self.frame_count,
            "confidence":  conf,
            "fps":         fps,
            "strategy":    self.strategy,
        }

        return bbox, conf, meta

    def annotate(self, frame, bbox, confidence, meta):
        """Annotate frame with tracking results"""
        annotated = frame.copy()

        if bbox:
            x, y, w, h = bbox
            color = (
                (0, 255, 0) if confidence > 0.7 else
                (0, 200, 255) if confidence > 0.4 else
                (0, 0, 255)
            )
            cv2.rectangle(annotated, (x, y), (x+w, y+h), color, 2)

            label = (f"{meta['strategy']} | "
                     f"conf={confidence:.2f} | "
                     f"{meta['fps']:.0f}fps")
            (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.4, 1)
            cv2.rectangle(annotated, (x, y-th-6), (x+tw+4, y), color, -1)
            cv2.putText(annotated, label, (x+2, y-3),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255,255,255), 1, cv2.LINE_AA)

            # Draw tracked points if LK
            if meta['strategy'] in ['lk', 'auto'] and self.prev_pts is not None:
                for pt in self.prev_pts:
                    cv2.circle(annotated, tuple(pt.ravel().astype(int)),
                               2, (255, 255, 0), -1)

        # Global info overlay
        cv2.putText(annotated, f"Frame: {meta['frame']}",
                    (10, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.5,
                    (255,255,255), 1, cv2.LINE_AA)
        cv2.putText(annotated, f"Avg FPS: {np.mean(self.fps_history[-10:]):.0f}",
                    (10, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.5,
                    (255,255,255), 1, cv2.LINE_AA)

        return annotated

    def performance_report(self):
        """Generate tracking performance summary"""
        if not self.tracking_history:
            return {}

        confs = [h["confidence"] for h in self.tracking_history]
        fpss  = [h["fps"]        for h in self.tracking_history]

        return {
            "total_frames":      self.frame_count,
            "tracked_frames":    len(self.tracking_history),
            "tracking_rate":     len(self.tracking_history) / max(self.frame_count, 1),
            "mean_confidence":   np.mean(confs),
            "min_confidence":    np.min(confs),
            "mean_fps":          np.mean(fpss),
            "min_fps":           np.min(fpss),
            "strategy":          self.strategy,
        }


def run_tracker_comparison():
    """Run all tracking strategies on a synthetic sequence and compare"""

    def create_tracking_sequence(n_frames=40):
        """Synthetic video with moving object"""
        frames = []
        for t in range(n_frames):
            frame = np.ones((300, 500, 3), dtype=np.uint8) * 80
            frame += np.random.randint(0, 5, frame.shape, dtype=np.uint8)

            # Moving target object
            cx = 60 + t * 8
            cy = 150 + int(30 * np.sin(t * 0.3))

            cv2.ellipse(frame, (cx, cy), (45, 35), t*2, 0, 360,
                        (0, 150, 255), -1)
            cv2.ellipse(frame, (cx, cy), (45, 35), t*2, 0, 360,
                        (0, 0, 0), 2)
            cv2.circle(frame, (cx, cy), 8, (255, 255, 255), -1)

            # Distractors
            cv2.rectangle(frame, (300, 50),  (360, 110), (100, 100, 200), -1)
            cv2.circle(frame, (400, 220), 25, (100, 200, 100), -1)

            frames.append(frame)
        return frames

    sequence = create_tracking_sequence(n_frames=40)
    init_roi = (35, 115, 90, 70)  # Initial ROI around target

    strategies    = ["orb", "lk", "auto"]
    all_results   = {}
    annotated_frames = {}

    print("=" * 60)
    print("  MULTI-ALGORITHM TRACKER COMPARISON")
    print("=" * 60)

    for strategy in strategies:
        tracker = FeatureTracker(strategy=strategy, max_features=200)
        success = tracker.initialize(sequence[0], init_roi)

        if not success:
            print(f"\n{strategy.upper()}: Initialization failed")
            continue

        frame_results  = []
        frames_annotated = []

        for frame_idx, frame in enumerate(sequence):
            if frame_idx == 0:
                ann = tracker.annotate(
                    frame, init_roi, 1.0,
                    {"frame": 0, "confidence": 1.0,
                     "fps": 0, "strategy": strategy}
                )
                frames_annotated.append(ann)
                continue

            bbox, conf, meta = tracker.update(frame)
            ann = tracker.annotate(frame, bbox, conf, meta)
            frames_annotated.append(ann)
            frame_results.append((bbox, conf, meta))

        report = tracker.performance_report()
        all_results[strategy]      = report
        annotated_frames[strategy] = frames_annotated

        print(f"\n{strategy.upper()} Tracker:")
        for k, v in report.items():
            if isinstance(v, float):
                print(f"  {k:<25}: {v:.4f}")
            else:
                print(f"  {k:<25}: {v}")

    # Save annotated frames from each strategy
    for strategy, frames in annotated_frames.items():
        if frames:
            mid_frame = frames[len(frames)//2]
            cv2.imwrite(f"/tmp/tracker_{strategy}_mid.jpg", mid_frame)
            last_frame = frames[-1]
            cv2.imwrite(f"/tmp/tracker_{strategy}_last.jpg", last_frame)

    # Summary comparison
    print(f"\n{'='*60}")
    print(f"  COMPARISON SUMMARY")
    print(f"{'='*60}")
    print(f"{'Strategy':<12} {'Track Rate':>12} {'Mean Conf':>12} "
          f"{'Mean FPS':>10}")
    print("-" * 50)
    for strategy, report in all_results.items():
        print(f"{strategy:<12} {report['tracking_rate']:>12.2%} "
              f"{report['mean_confidence']:>12.4f} "
              f"{report['mean_fps']:>10.0f}")

    print(f"\nAnnotated frames saved to /tmp/tracker_[strategy]_[mid/last].jpg")
    return all_results


# Run the comparison
results = run_tracker_comparison()
```

### Chapter Summary

- Template matching finds a template within an image by sliding it across all positions and computing a similarity score — TM_CCOEFF_NORMED is the most reliable method, always apply non-maximum suppression to find all occurrences, and extend with multi-scale search for scale-invariant detection

- Harris corners detect interest points where image gradients are strong in multiple directions — the structure tensor M and its eigenvalues determine corner vs edge vs flat regions — not scale invariant

- SIFT produces scale and rotation invariant features via scale-space extrema detection and a 128-dimensional gradient histogram descriptor — robust and accurate but slow; now free in OpenCV 4.4+

- ORB combines oFAST detection with rBRIEF binary descriptors — approximately 100× faster than SIFT, 16× smaller descriptors, uses Hamming distance for matching — ideal for real-time applications

- Feature matching requires correct distance metric (L2 for SIFT, Hamming for ORB) and Lowe's ratio test (keep match only if d1 < 0.75 × d2) to eliminate ambiguous correspondences

- Homography estimation maps one image plane to another — always use RANSAC (cv2.RANSAC flag in findHomography) to handle outlier matches — requires minimum 4 inlier correspondences

- Lucas-Kanade sparse optical flow tracks specific feature points between frames by solving the brightness constancy constraint locally — always check the status output and discard failed tracks

- Farneback dense optical flow computes the motion vector at every pixel — more comprehensive but slower; visualize using HSV mapping (hue=direction, value=magnitude)

- Background subtraction models each pixel's historical intensity distribution and flags deviations as foreground — MOG2 uses Gaussian mixtures and adapts to slow background changes — initialize for at least history frames before using the mask

- The hybrid approach (classical preprocessing + deep learning + classical postprocessing) is the standard production pattern — use classical CV where it excels (speed, geometry, no training data) and deep learning where appearance variation is high

### Cheat Sheet

```py
import cv2
import numpy as np

# ── Template Matching ─────────────────────────────────────────
result = cv2.matchTemplate(scene_gray, template_gray, cv2.TM_CCOEFF_NORMED)
_, max_val, _, max_loc = cv2.minMaxLoc(result)
th, tw = template.shape[:2]
# Best match at max_loc, draw: cv2.rectangle(scene, max_loc, (max_loc[0]+tw, max_loc[1]+th), ...)
# All occurrences: np.where(result >= threshold)

# ── Feature Detection ─────────────────────────────────────────
sift = cv2.SIFT_create(nfeatures=500)
orb  = cv2.ORB_create(nfeatures=500)
kps, descs = sift.detectAndCompute(gray, mask=None)
kps, descs = orb.detectAndCompute(gray, mask=None)

# ── Feature Matching ──────────────────────────────────────────
bf_sift = cv2.BFMatcher(cv2.NORM_L2)       # For SIFT (float)
bf_orb  = cv2.BFMatcher(cv2.NORM_HAMMING)  # For ORB (binary)

matches = bf.knnMatch(descs1, descs2, k=2)

# Lowe's ratio test
good = [m for m, n in matches if m.distance < 0.75 * n.distance]

# ── Homography ────────────────────────────────────────────────
src_pts = np.float32([kps1[m.queryIdx].pt for m in good]).reshape(-1,1,2)
dst_pts = np.float32([kps2[m.trainIdx].pt for m in good]).reshape(-1,1,2)
H, mask = cv2.findHomography(src_pts, dst_pts, cv2.RANSAC, 5.0)
warped  = cv2.warpPerspective(img1, H, (w, h))

# ── Optical Flow (Sparse) ─────────────────────────────────────
lk_params = dict(winSize=(15,15), maxLevel=3,
    criteria=(cv2.TERM_CRITERIA_EPS|cv2.TERM_CRITERIA_COUNT, 10, 0.03))
p0 = cv2.goodFeaturesToTrack(gray1, maxCorners=100, qualityLevel=0.3, minDistance=7)
p1, status, err = cv2.calcOpticalFlowPyrLK(gray1, gray2, p0, None, **lk_params)
good_new = p1[status == 1]     # ALWAYS check status!
good_old = p0[status == 1]

# ── Optical Flow (Dense) ──────────────────────────────────────
flow = cv2.calcOpticalFlowFarneback(gray1, gray2, None, 0.5, 3, 15, 3, 5, 1.2, 0)
mag, ang = cv2.cartToPolar(flow[...,0], flow[...,1])

# ── Background Subtraction ────────────────────────────────────
mog2 = cv2.createBackgroundSubtractorMOG2(history=100, varThreshold=16)
knn  = cv2.createBackgroundSubtractorKNN(history=100, dist2Threshold=400)
fg_mask = mog2.apply(frame)   # 255=foreground, 127=shadow, 0=background

# ── Camera Calibration ────────────────────────────────────────
ret, K, dist, rvecs, tvecs = cv2.calibrateCamera(obj_pts, img_pts, size, None, None)
undistorted = cv2.undistort(image, K, dist)

# ── Harris Corners ────────────────────────────────────────────
R = cv2.cornerHarris(gray.astype(np.float32), blockSize=2, ksize=3, k=0.04)
corners = (R > 0.01 * R.max())  # Threshold

# ── Key Rules ─────────────────────────────────────────────────
# SIFT → L2 distance    ORB → Hamming distance
# Always use Lowe's ratio test: d1 < 0.75 * d2
# Always use RANSAC with homography
# Always check optical flow status == 1
# Initialize background subtractor for history frames before using mask
# Template matching: best match needs NMS for multiple occurrences
```

### Revision Notes

- Template matching: O(H×W×th×tw) per scale — NMS required for multiple detections, multi-scale for unknown scale

- Harris: not scale invariant. SIFT: scale+rotation invariant. ORB: rotation invariant, partial scale

- SIFT descriptor: 128×float32=512 bytes, L2 distance. ORB: 256bit=32bytes, Hamming distance

- Ratio test threshold: 0.75 (Lowe). Lower=stricter (0.6-0.7). Never use direct 1-NN matching without ratio test

- Homography needs 4+ point correspondences. Always cv2.RANSAC. Check mask for inliers

- Optical flow: sparse LK for tracking known points, dense Farneback for full motion field

- LK status array: 1=success, 0=failed. ALWAYS filter: good = pts[status == 1]

- MOG2: 255=foreground, 127=shadow, 0=background. detectShadows=True shows shadows in gray

- Background subtractor needs history frames to initialize. Don't use mask from frame 1

- Classical CV best when: no labeled data, real-time constraint, geometric precision, controlled environment

- Deep learning best when: high appearance variability, large labeled dataset, GPU available

### Further Reading

- Lowe, D.G. (2004). Distinctive Image Features from Scale-Invariant Keypoints. IJCV 60(2) — original SIFT paper

- Rublee et al. (2011). ORB: An Efficient Alternative to SIFT or SURF — original ORB paper

- Harris, C. & Stephens, M. (1988). A Combined Corner and Edge Detector — original Harris paper

- Fischler & Bolles (1981). Random Sample Consensus — RANSAC origin paper

- OpenCV Feature Detection Tutorial: https://docs.opencv.org/4.x/db/d27/tutorial_py_table_of_contents_feature2d.html

- OpenCV Optical Flow Tutorial: https://docs.opencv.org/4.x/d4/dee/tutorial_optical_flow.html

- Multiple View Geometry in Computer Vision (Hartley & Zisserman) — definitive reference for homography and camera geometry

- ORB-SLAM2 Paper and Code: https://github.com/raulmur/ORB_SLAM2

### Assignment

Build a complete Visual Inspection System for a manufacturing quality control pipeline.

Scenario: Components move down a conveyor belt. Your camera captures images of each component. The system must detect defects by comparing each component against a defect-free template.

Dataset: Generate 100 synthetic component images — 70 defect-free and 30 with simulated defects (scratches: thin dark lines, dents: dark ellipses, chips: missing corner regions). Each component is a rectangular gray object on a dark background, with slight orientation variation (±5°) and scale variation (±10%) between images.

Requirements:

- Implement template matching for initial coarse detection of component location in each image. Handle the scale and rotation variation using multi-scale template matching with rotation in 2° increments from -10° to +10°. Report localization accuracy (mean pixel error of detected vs true center) across all 100 images.

- Use SIFT to extract features from each component image and from the defect-free template. Match features and compute a homography to align each component to the template coordinate system. After alignment, compute the per-pixel absolute difference between each component and the template.

- Implement defect detection using the aligned difference map: apply adaptive thresholding to the difference map, run morphological opening to remove noise, find contours in the thresholded map, classify each contour by its geometry (scratch=high aspect ratio elongated region, dent=elliptical region, chip=large irregular blob near an edge). Report detection results as a confusion matrix across defect types.

- Build an optical flow-based motion detector that processes the conveyor belt video sequence frame by frame: use background subtraction to detect when a component enters the frame, use optical flow to estimate its velocity, predict when it will be centered under the camera, and trigger the inspection at that predicted moment. Report how accurately your timing prediction centers the component in the frame.

- Generate a full quality control report for a batch of 20 components: component ID, pass/fail decision, defect type and location (bounding box in mm using a calibration factor of 0.1mm/pixel), confidence score (based on inlier ratio from RANSAC), and processing time per component. Flag any components where processing time exceeds 100ms as too slow for the production line speed.

Checkpoint

Current position: Part 9 → Chapter 60 Complete

Next: Part 9 → Chapter 61: Deep Learning for Computer Vision

Type Continue to proceed to Chapter 61.

