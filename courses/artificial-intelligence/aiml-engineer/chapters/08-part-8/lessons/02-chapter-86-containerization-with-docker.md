---
lesson_id: AIML-ENGINEER-CH08-L02
title: "Containerization with Docker"
chapter_id: AIML-ENGINEER-CH08
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 33
order: 2
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-86-containerization-with-docker"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Containerization with Docker

### Learning Objectives

By the end of this chapter you will be able to:

- Explain why Docker matters specifically for ML workloads

- Understand the difference between containers and virtual machines

- Write effective Dockerfiles for ML projects

- Build and run Docker images and containers

- Use Docker Compose for multi-service ML applications

- Configure Docker for GPU workloads

- Apply best practices for lean, secure, reproducible ML Docker images

- Answer Docker interview questions with grounded, practical reasoning

### Introduction

Every ML system covered so far in this handbook eventually faces the same question: how do you take code that runs correctly on your laptop — with your specific Python version, your specific CUDA drivers, your specific package versions — and run it identically on a teammate's machine, a CI server, and a production cluster? "It works on my machine" is not a deployment strategy, and it is one of the most common sources of friction between data science and engineering teams referenced in Chapter 85's discussion of MLOps maturity.

Docker solves this by packaging an application together with its entire runtime environment — libraries, system dependencies, configuration — into a single, portable, reproducible unit called a container. For ML specifically, this matters enormously: a training script that depends on a precise combination of PyTorch, CUDA, cuDNN, and a dozen Python packages is notoriously fragile to environment drift, and Docker eliminates an entire category of "works here, breaks there" failures. This chapter builds Docker fluency specifically through an ML lens — the patterns here are the direct prerequisite for Kubernetes (Chapter 89), FastAPI model serving (Chapter 90), and CI/CD pipelines (Chapter 92).

### Why Docker for ML

### The Environment Reproducibility Problem

THE PROBLEM DOCKER SOLVES FOR ML SPECIFICALLY

Data Scientist's Laptop          CI Server              Production Server
─────────────────────           ──────────             ──────────────────
Python 3.11                     Python 3.9              Python 3.10
PyTorch 2.3 + CUDA 12.1         PyTorch 2.1 (CPU only)  PyTorch 2.2 + CUDA 11.8
numpy 1.26                      numpy 1.24               numpy 2.0 (breaking changes!)
macOS, Apple Silicon             Linux x86_64             Linux x86_64 + GPU

Result without Docker: "training works locally, fails in CI,
                        produces subtly different results in production"

Result with Docker: the EXACT same environment (down to the OS
                     package versions) runs everywhere

### ML-Specific Reasons Docker Matters More Than in Typical Software

Dependency fragility. ML libraries (PyTorch, TensorFlow, CUDA, cuDNN) have notoriously strict and interdependent version requirements — a mismatch between CUDA driver and PyTorch build can silently fall back to CPU execution or crash outright, and these failures are often environment-specific and hard to reproduce without the exact same setup.

Reproducibility for science and compliance. As established in Chapter 85's discussion of technical debt, being able to exactly reproduce the environment that trained a specific model version is essential for debugging, auditing, and scientific validity — not just a convenience.

Consistent serving environments. A model trained in one environment but served in a subtly different one (different numerical library versions can even cause tiny floating-point differences) risks training-serving skew — a top cause of production ML bugs.

Portability across the ML lifecycle. The same containerized training pipeline should be runnable identically on a laptop, a CI runner, a Kubernetes cluster (Chapter 89), and a cloud ML platform (Chapter 93) — Docker is the common denominator that makes this possible.

### Containers vs Virtual Machines

### The Architectural Difference

VIRTUAL MACHINES                          CONTAINERS

┌─────────────────────────┐              ┌─────────────────────────┐
│   App A  │  App B         │              │  App A  │  App B         │
│─────────│─────────────    │              │─────────│─────────────    │
│ Bins/Libs│  Bins/Libs      │              │ Bins/Libs│  Bins/Libs      │
│─────────│─────────────    │              │─────────│─────────────    │
│ Guest OS │  Guest OS       │              │      Container Engine    │
│─────────┴─────────────    │              │        (Docker)          │
│      Hypervisor           │              │─────────────────────────│
│─────────────────────────  │              │       Host OS             │
│       Host OS              │              │─────────────────────────│
│─────────────────────────  │              │       Hardware            │
│       Hardware             │              └─────────────────────────┘
└─────────────────────────┘

Each VM has its OWN full OS kernel      Containers SHARE the host OS kernel
  -> heavy (GBs), slow to boot            -> lightweight (MBs), starts in
  (minutes)                                 seconds
Strong isolation (separate kernels)      Process-level isolation (namespaces,
                                            cgroups) — lighter but slightly
                                            less isolated than a VM

### Why This Matters Practically for ML

```py
# Approximate comparison for a typical ML training environment

comparison = {
    "virtual_machine": {
        "image_size_gb": "5-15+ GB (full guest OS + libraries)",
        "startup_time": "30-120 seconds",
        "resource_overhead": "High — duplicate OS kernel per VM",
        "gpu_passthrough": "Possible but more complex to configure"
    },
    "docker_container": {
        "image_size_gb": "0.5-8 GB depending on ML libraries included",
        "startup_time": "1-5 seconds",
        "resource_overhead": "Low — shares host kernel",
        "gpu_passthrough": "Straightforward via NVIDIA Container Toolkit"
    }
}

# Why this matters for ML workflows specifically:
# - Fast container startup enables efficient batch job scheduling
#   (e.g., Kubernetes spinning up hundreds of short-lived training
#   or inference jobs) — VM boot times would make this impractical
# - Lower resource overhead means more of your GPU/CPU/RAM budget
#   goes to actual computation, not virtualization overhead
# - Containers' lighter weight is why they (not VMs) became the
#   standard unit of deployment for microservices AND ML workloads
```

### Dockerfile for ML Projects

### Anatomy of a Dockerfile

# A Dockerfile is a sequence of instructions that build up an image layer by layer

# FROM specifies the base image — the starting point
FROM python:3.11-slim

# WORKDIR sets the working directory inside the container
WORKDIR /app

# COPY brings files from your local machine into the image
COPY requirements.txt .

# RUN executes a command during the BUILD process (not at runtime)
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the application code
COPY . .

# EXPOSE documents which port the container will listen on (informational)
EXPOSE 8000

# CMD specifies the default command to run when the container STARTS
CMD ["python", "app.py"]

### A Realistic ML Training Dockerfile

# Dockerfile.train
FROM python:3.11-slim

# Install system-level dependencies needed by common ML libraries
# (e.g., libgomp for scikit-learn/XGBoost, build tools for some packages)
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libgomp1 \
    curl \
    && rm -rf /var/lib/apt/lists/*
    # rm -rf /var/lib/apt/lists/* removes package cache to keep image small

WORKDIR /app

# Copy ONLY requirements first — critical layer caching optimization
# explained in detail later in this chapter
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy source code and training script
COPY src/ ./src/
COPY train.py .

# Copy DVC-tracked data pointers (Chapter 87) — actual data pulled at runtime
COPY data.dvc .dvc/ ./

# Create a non-root user for security (covered in Best Practices section)
RUN useradd --create-home mluser
USER mluser

ENTRYPOINT ["python", "train.py"]

### A Dockerfile for a GPU-based Deep Learning Training Job

```py
# Dockerfile.gpu-train
# Start from an NVIDIA CUDA base image with the right CUDA/cuDNN versions
FROM nvidia/cuda:12.1.0-cudnn8-runtime-ubuntu22.04

# Install Python (CUDA base images don't include it by default)
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3.11 \
    python3-pip \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt .
# Install PyTorch built specifically for this CUDA version
RUN pip install --no-cache-dir torch torchvision --index-url https://download.pytorch.org/whl/cu121
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

ENTRYPOINT ["python3", "train_gpu.py"]
```

### Multi-Stage Builds: Keeping Images Lean

Multi-stage builds use one stage to compile/build dependencies and a separate, minimal final stage that only copies over what's actually needed at runtime — dramatically reducing final image size by discarding build-time-only tools and intermediate artifacts.

# Multi-stage build example — separates the heavy build environment
# from the lean runtime environment

# --- Stage 1: Build ---
FROM python:3.11 AS builder

WORKDIR /app
COPY requirements.txt .
# Build wheels in an environment with full build tools
RUN pip wheel --no-cache-dir --wheel-dir /wheels -r requirements.txt

# --- Stage 2: Runtime ---
FROM python:3.11-slim

WORKDIR /app
# Copy ONLY the pre-built wheels from the builder stage, not the
# build tools, compilers, or intermediate files
COPY --from=builder /wheels /wheels
RUN pip install --no-cache-dir /wheels/* && rm -rf /wheels

COPY . .
CMD ["python", "serve.py"]

# Result: the final image doesn't contain gcc, build headers, or any
# other build-only tooling — often reducing image size by hundreds of MBs

### Docker Images and Containers

### The Distinction

An image is a read-only, layered template — the blueprint (analogous to a class in OOP). A container is a running (or stopped) instance created from an image (analogous to an object/instance).

# Building an image from a Dockerfile
docker build -t churn-model:v1.0 -f Dockerfile.train .
#              ^^^^^^^^^^^^^^^^^ image name:tag       ^ build context (current dir)

# Listing images
docker images

# Running a container FROM an image
docker run --name churn-training-job churn-model:v1.0

# Listing running containers
docker ps

# Listing ALL containers (including stopped)
docker ps -a

# Stopping and removing a container
docker stop churn-training-job
docker rm churn-training-job

# Removing an image
docker rmi churn-model:v1.0

### Image Layers and Caching

# Each instruction in a Dockerfile creates a new LAYER, and Docker
# CACHES layers — if a layer's inputs haven't changed, Docker reuses
# the cached version instead of re-executing it. This has major
# implications for build speed if instructions are ordered well.

# BAD ORDERING — invalidates the expensive pip install cache
# every time ANY source file changes
FROM python:3.11-slim
WORKDIR /app
COPY . .                                  # copies EVERYTHING first
RUN pip install -r requirements.txt        # cache invalidated on ANY file change,
                                            # even a one-line change to app.py

# GOOD ORDERING — pip install cache only invalidates when
# requirements.txt itself actually changes
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .                    # copy ONLY dependency spec first
RUN pip install -r requirements.txt        # cached across unrelated code changes
COPY . .                                   # copy the rest of the code last

This ordering principle — copy and install dependencies before copying application code — is one of the single highest-impact Dockerfile optimizations for ML projects, where pip install for a full ML stack (PyTorch, transformers, etc.) can take several minutes; without proper layer ordering, every code change forces a full dependency reinstall on every build.

### Volumes: Persisting and Sharing Data

Containers are ephemeral by design — data written inside a container is lost when the container is removed, unless explicitly persisted using a volume.

# Mounting a local directory into a container — critical for ML workflows
# where you want to iterate on code without rebuilding the image each time,
# or persist trained model checkpoints outside the container's lifecycle

docker run -v /local/path/to/data:/app/data \
           -v /local/path/to/models:/app/models \
           churn-model:v1.0

# Named volumes (managed by Docker, useful for persistent storage
# that doesn't need to map to a specific host path)
docker volume create model-checkpoints
docker run -v model-checkpoints:/app/checkpoints churn-model:v1.0

### Docker Compose for Multi-Service Apps

### Why Compose Matters for ML Applications

A realistic ML application is rarely a single container — a typical GenAI application (drawing on Part 11) might need an API service, a vector database, a Redis cache for LLM response caching (Chapter 95), and a monitoring service running together. Docker Compose defines and runs this entire multi-container application from a single declarative file.

# docker-compose.yml
# A realistic multi-service RAG application stack

version: "3.9"

services:
  api:
    build:
      context: .
      dockerfile: Dockerfile.api
    ports:
      - "8000:8000"
    environment:
      - VECTOR_DB_HOST=chromadb
      - REDIS_HOST=redis
    depends_on:
      - chromadb
      - redis
    volumes:
      - ./app:/app

  chromadb:
    image: chromadb/chroma:latest
    ports:
      - "8001:8000"
    volumes:
      - chroma_data:/chroma/chroma

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  model-server:
    build:
      context: .
      dockerfile: Dockerfile.model-server
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: 1
              capabilities: [gpu]
    environment:
      - MODEL_PATH=/models/embedding-model
    volumes:
      - ./models:/models

volumes:
  chroma_data:
  redis_data:
 # Starting the entire application stack with one command
docker-compose up -d          # -d runs in detached (background) mode

# Viewing logs across all services
docker-compose logs -f api

# Stopping and removing the entire stack
docker-compose down

# Rebuilding after a Dockerfile change
docker-compose up -d --build

### Why Compose Beats Manually Running Each Container

# WITHOUT Compose — manually managing a multi-service ML app,
# error-prone and hard to keep consistent across environments

docker network create rag-network
docker run -d --name chromadb --network rag-network chromadb/chroma:latest
docker run -d --name redis --network rag-network redis:7-alpine
docker run -d --name api --network rag-network \
  -e VECTOR_DB_HOST=chromadb -e REDIS_HOST=redis \
  -p 8000:8000 my-rag-api:latest
# ... easy to forget a flag, get the network wrong, or lose track
# of the exact startup order/configuration across team members

# WITH Compose — the ENTIRE configuration is version-controlled,
# reviewable in a pull request, and identical for every team member

### Docker for GPU Workloads

### The NVIDIA Container Toolkit

By default, Docker containers cannot access the host machine's GPU — the NVIDIA Container Toolkit bridges this gap, allowing containers to access GPU devices and the correct CUDA driver libraries from the host.

# Verifying GPU access is correctly configured (run this first, always)
docker run --rm --gpus all nvidia/cuda:12.1.0-base-ubuntu22.04 nvidia-smi

# If this doesn't show your GPU, the NVIDIA Container Toolkit needs
# to be installed/configured on the HOST machine before proceeding —
# this is a host-level setup step, not something fixable from inside
# a Dockerfile
 # Running a training container with GPU access
docker run --gpus all \
    -v /local/data:/app/data \
    -v /local/models:/app/models \
    ml-training-image:latest

# Restricting to specific GPUs (useful on multi-GPU hosts shared
# across multiple training jobs)
docker run --gpus '"device=0,1"' ml-training-image:latest

### Choosing the Right Base Image for GPU Work

```py
# Base image selection guide for GPU-based ML Dockerfiles

base_image_options = {
    "nvidia/cuda:X.X-base": {
        "contents": "CUDA driver libraries only, minimal",
        "use_when": "You'll install PyTorch/TensorFlow yourself with matching CUDA version"
    },
    "nvidia/cuda:X.X-runtime": {
        "contents": "CUDA + cuDNN runtime libraries",
        "use_when": "Running (not compiling) GPU-accelerated deep learning code"
    },
    "nvidia/cuda:X.X-devel": {
        "contents": "Full CUDA development toolkit (compilers, headers)",
        "use_when": "Building custom CUDA kernels or compiling GPU libraries from source"
    },
    "pytorch/pytorch:X.X-cuda-cudnn-runtime": {
        "contents": "PyTorch pre-installed with matching CUDA/cuDNN",
        "use_when": "Fastest path to a working PyTorch GPU environment, less custom control"
    }
}

# CRITICAL: the CUDA version in your base image MUST be compatible
# with the PyTorch/TensorFlow build you install — a mismatch is one
# of the most common sources of "CUDA not available" errors that
# silently fall back to slow CPU execution rather than erroring loudly
```

### Best Practices for ML Docker Images

### Minimize Image Size

# Use slim/minimal base images where possible
FROM python:3.11-slim        # NOT python:3.11 (full image, much larger)

# Combine RUN commands and clean up in the SAME layer
# (cleaning up in a LATER layer doesn't reduce image size — the
# earlier layer's bloat is already baked into the image history)

# BAD — cleanup happens in a separate layer, doesn't reduce size
RUN apt-get update && apt-get install -y build-essential
RUN rm -rf /var/lib/apt/lists/*     # too late — previous layer already large

# GOOD — install and cleanup in the SAME RUN instruction/layer
RUN apt-get update && apt-get install -y --no-install-recommends build-essential \
    && rm -rf /var/lib/apt/lists/*

# Use .dockerignore to avoid copying unnecessary files into the build context
 # .dockerignore
__pycache__/
*.pyc
.git/
.venv/
notebooks/
*.ipynb
data/raw/
tests/
.pytest_cache/
*.egg-info/

### Pin Exact Dependency Versions

# BAD — unpinned versions mean the build isn't reproducible; a future
# `pip install` could pull a breaking new version of any package
RUN pip install torch transformers pandas

# GOOD — exact versions pinned, ensuring a fully reproducible build
# every time, matching the reproducibility principles from Chapter 85/87
RUN pip install torch==2.3.0 transformers==4.40.1 pandas==2.2.2
 # requirements.txt — always pin versions for ML projects
torch==2.3.0
transformers==4.40.1
pandas==2.2.2
scikit-learn==1.4.2
fastapi==0.111.0
uvicorn==0.29.0

### Run as a Non-Root User

# Running containers as root is a security risk — if an attacker
# compromises the application, root access inside the container
# significantly widens the potential blast radius (especially with
# certain container escape vulnerabilities)

FROM python:3.11-slim
WORKDIR /app

RUN useradd --create-home --shell /bin/bash mluser
COPY --chown=mluser:mluser . .

USER mluser    # all subsequent instructions AND the running container use this user

CMD ["python", "serve.py"]

### Separate Images for Training vs Serving

# A common and important ML-specific practice: training and serving
# often have DIFFERENT dependency needs, and bundling them into one
# giant image wastes space and increases attack surface unnecessarily

training_image_needs = [
    "Full ML framework (PyTorch/TensorFlow) with training capabilities",
    "Data processing libraries (pandas, DVC for data pulling)",
    "Experiment tracking client (MLflow)",
    "Potentially large — acceptable since training runs are infrequent"
]

serving_image_needs = [
    "Minimal inference-only runtime (e.g., ONNX Runtime, or a trimmed "
    "PyTorch inference-only setup)",
    "Web framework (FastAPI/uvicorn, Chapter 90)",
    "NO training-only dependencies, NO raw training data",
    "Kept as lean as possible — this image is what actually scales "
    "horizontally in production and gets pulled/started frequently"
]

# Maintaining Dockerfile.train and Dockerfile.serve as SEPARATE files
# (as shown throughout this chapter) reflects this real-world split

### Health Checks for Production Readiness

```py
# HEALTHCHECK lets Docker (and orchestrators like Kubernetes, Ch 89)
# know whether a running container is actually healthy, not just alive

FROM python:3.11-slim
# ... build steps ...

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD curl -f http://localhost:8000/health || exit 1

CMD ["uvicorn", "serve:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Real-World Applications in AI/ML

Reproducible training environments — teams package their exact training environment (framework versions, CUDA version, system dependencies) into a versioned Docker image alongside DVC-tracked data (Chapter 87), so any training run can be exactly reproduced months later for debugging or auditing.

Model serving at scale — production inference APIs (built with FastAPI in Chapter 90) are packaged as lean, GPU-enabled Docker images and deployed across a Kubernetes cluster (Chapter 89), where container startup speed and image size directly affect autoscaling responsiveness and cost.

CI/CD pipelines for ML — automated pipelines (Chapter 92) build a fresh Docker image for every code change, run automated tests inside that exact container, and only promote the image to a registry if tests pass — ensuring what's tested is byte-for-byte what gets deployed.

Local development parity with production — Docker Compose stacks (as shown in this chapter) let ML engineers run a full local replica of a multi-service GenAI application (API + vector DB + cache) that closely mirrors production, catching integration issues before deployment.

Multi-tenant GPU cluster sharing — research teams and companies with shared GPU infrastructure use Docker's GPU device restriction flags to isolate and allocate specific GPUs to specific training jobs running concurrently on the same physical hardware.

### Common Mistakes

Poor Dockerfile layer ordering. Copying application code before installing dependencies invalidates the expensive dependency-install cache on every code change, making iterative development painfully slow — always copy dependency specification files first.

Using unpinned dependency versions. pip install torch without a version pin means the "same" Dockerfile can produce a different, potentially breaking environment weeks later — directly undermining the reproducibility Docker is meant to provide.

Bloated images from unnecessary base images or leftover build tools. Using a full (non-slim) base image, or not cleaning up build-only dependencies in multi-stage builds, produces images that are slow to build, slow to pull, and slow to start — directly hurting deployment and autoscaling speed.

Mismatched CUDA versions between base image and installed ML framework. This is one of the most common and confusing ML Docker bugs — the container builds and runs without error, but silently falls back to CPU execution (or crashes on first GPU call) because the installed PyTorch/TensorFlow build doesn't match the CUDA version in the base image.

Running as root unnecessarily. Skipping the non-root user setup is a common security oversight that widens the impact of any application-level vulnerability.

Bundling training and serving dependencies into one image. This produces unnecessarily large, slower-to-deploy serving images carrying dead weight (training frameworks, raw data access) they'll never use in production.

Not using .dockerignore. Without it, the build context (and sometimes the final image, depending on Dockerfile structure) can accidentally include .git history, local virtual environments, or raw datasets — bloating build time and image size, and potentially leaking sensitive files.

### Interview Questions

### Beginner Level

What is the difference between a Docker image and a Docker container?

A Docker image is a read-only, layered template that defines an application's filesystem and configuration — analogous to a class definition. A container is a running (or stopped) instance created from an image, with its own writable layer on top — analogous to an object instantiated from that class. You can create many containers from the same single image, each running independently.

Why can't you just use Git to version large ML datasets the way you version code?

Git is designed to track line-by-line diffs of text-based source code efficiently. Large binary files (datasets, images, model weights) don't diff meaningfully in Git's model, so Git ends up storing near-full copies for every version, causing repository size to balloon and making clone/fetch operations impractically slow — well before typical ML dataset sizes (multi-GB to multi-TB) are even reached. This is why purpose-built data versioning tools like DVC exist, which use pointer files in Git while storing the actual large data in separate, more suitable storage.

What is the difference between a container and a virtual machine?

A virtual machine includes a full guest operating system and runs on top of a hypervisor, providing strong isolation but at the cost of significant overhead (GBs in size, minutes to boot). A container shares the host machine's OS kernel and uses lighter-weight isolation mechanisms (namespaces, cgroups), making containers far smaller (MBs), much faster to start (seconds), and less resource-intensive — at the cost of slightly weaker isolation than a full VM, since they share a kernel.

### Intermediate Level

Explain Docker's layer caching mechanism and why Dockerfile instruction order matters for ML projects specifically.

Each instruction in a Dockerfile creates a layer, and Docker caches these layers — if a layer's inputs haven't changed since the last build, Docker reuses the cached result instead of re-executing that instruction. For ML projects specifically, this matters enormously because installing a full ML dependency stack (PyTorch, transformers, etc.) can take several minutes; if the Dockerfile copies application source code before installing dependencies, then any code change (even a one-line fix) invalidates the cache for every subsequent layer, forcing a full dependency reinstall on every build. Copying only the dependency specification file (requirements.txt) first, installing dependencies, and copying application code last ensures the expensive install step stays cached across unrelated code changes.

Why would you use multi-stage builds for an ML Docker image, and what specifically does it optimize?

Multi-stage builds separate the build environment (which may need compilers, build headers, and other heavyweight tools to build Python wheels or compile dependencies) from the final runtime environment, which only needs the compiled artifacts and runtime libraries to actually run the application. By copying only the necessary build outputs (e.g., pre-built wheel files) from the build stage into a fresh, minimal final stage, the final image avoids carrying the weight of build-only tooling — often reducing final image size by hundreds of megabytes, which directly improves image pull time, container startup speed, and storage/bandwidth costs at scale.

What is a common cause of a Docker container silently using CPU instead of GPU for a deep learning workload, even though --gpus all was specified?

The most common cause is a version mismatch between the CUDA runtime included in the base image and the specific CUDA-compiled build of the deep learning framework (PyTorch/TensorFlow) installed inside the container — for example, installing a CUDA 12.1-compiled PyTorch wheel inside a base image that only provides CUDA 11.8 runtime libraries. Frameworks typically fail this mismatch "softly": they may silently fall back to CPU execution or produce a runtime error only when a GPU operation is actually attempted, rather than failing at container startup, which makes this bug particularly confusing to diagnose. Always verify GPU access explicitly (e.g., checking torch.cuda.is_available() inside the running container, or running nvidia-smi) rather than assuming --gpus all alone guarantees correct GPU utilization.

### Advanced Level

Design a Docker strategy for an ML team that trains models on GPU infrastructure and serves them via a CPU-based inference API, addressing image organization, size, and reproducibility.

I would maintain two separate Dockerfiles reflecting the genuinely different needs of training versus serving: Dockerfile.train, built from an appropriate NVIDIA CUDA base image with the full training stack (PyTorch/TensorFlow with GPU support, DVC for pulling versioned training data per Chapter 87, MLflow client for experiment tracking per Chapter 86) — this image can be relatively large since training runs are infrequent and typically run on dedicated infrastructure where image size matters less than correctness. Separately, Dockerfile.serve would use a minimal Python slim base image (no CUDA needed if serving on CPU, or a lean CUDA runtime-only image if GPU inference is needed), built via a multi-stage process to strip out any build-only tooling, containing only inference-time dependencies (the serving framework like FastAPI, an inference-optimized runtime, and the minimal set of libraries needed to load and run the trained model) — this image should be kept as small and fast-starting as possible since it's what scales horizontally and gets pulled/started frequently in production, directly affecting autoscaling responsiveness and infrastructure cost. For reproducibility, both Dockerfiles would pin exact dependency versions, and the training image's build would be triggered as part of a versioned pipeline that also records (via MLflow, per Chapter 86) exactly which Docker image tag produced each trained model — closing the loop so that any production model can be traced back to the exact container environment, code version, and data version (per DVC, Chapter 87) that created it, directly addressing the three-axes-of-change reproducibility problem from Chapter 85.

A team's Docker image builds correctly and passes all tests in CI, but a data scientist reports "it works on my machine" when running the exact same image locally with different results on a GPU-dependent computation. What are the possible causes, and how would you systematically diagnose this?

Since the CI environment likely runs CPU-only (a common cost-saving CI practice) while the data scientist's machine has an actual GPU, the "same image, different results" symptom on GPU-dependent computation points toward several possible causes worth systematically checking. First, floating-point non-determinism: GPU-accelerated operations (particularly certain cuDNN convolution algorithms and reduction operations) can be inherently non-deterministic across runs unless explicit deterministic flags are set (e.g., torch.use_deterministic_algorithms(True), setting CUBLAS_WORKSPACE_CONFIG), so results might genuinely vary run-to-run on GPU regardless of environment — this should be checked first by running the SAME image on the SAME machine twice and seeing if results already differ without changing anything. Second, a host-level CUDA driver mismatch: while the container's CUDA runtime is fixed by the image, actual GPU execution also depends on driver compatibility with the HOST machine's installed NVIDIA driver, which is outside the container's control — if the data scientist's machine has an older or newer host driver than what's compatible with the container's CUDA runtime version, this can silently affect which code paths execute or produce numerical differences; checking nvidia-smi driver version compatibility against the container's CUDA version on both the data scientist's machine and wherever "correct" results were expected would isolate this. Third, GPU hardware differences themselves: different GPU architectures (e.g., different compute capability generations) can produce genuinely different floating-point rounding behavior for the same operations even with identical software — if CI has no GPU at all and the "expected" result was established on a different GPU model than the data scientist's, some numerical divergence may be an inherent hardware characteristic rather than a bug, and the team should establish an acceptable numerical tolerance rather than expecting bit-for-bit identical GPU results across different hardware. The systematic diagnostic approach is to isolate each variable independently: same image + same machine (checks run-to-run determinism), same image + different machine with matching GPU model (checks host driver issues), and same image + genuinely different GPU hardware (checks hardware-level floating-point differences) — rather than assuming the Docker image itself is at fault, since Docker guarantees software environment consistency but cannot fully control host-level GPU driver and hardware variability.

### Practical Exercises

Exercise 1: Write a Dockerfile.serve for a scikit-learn model inference API using a multi-stage build, a slim base image, pinned dependency versions, a non-root user, and a HEALTHCHECK instruction. Build it and verify the final image size versus a naive single-stage version.

Exercise 2: Write a docker-compose.yml for a two-service application: a FastAPI model-serving container and a Redis container used for caching predictions. Configure the API service to depend on Redis and pass the Redis host via an environment variable.

Exercise 3: Deliberately write a Dockerfile with poor layer ordering (code copied before dependency installation), then time a rebuild after a one-line code change versus a rebuild after fixing the layer order. Record and compare the build times.

Exercise 4: Write a Dockerfile.gpu-train using an appropriate NVIDIA CUDA base image, and verify (conceptually, or with actual GPU hardware if available) that the installed PyTorch/TensorFlow CUDA version matches the base image's CUDA runtime version.

Exercise 5: Using .dockerignore, identify and exclude at least 5 categories of files/directories that should never be included in an ML project's Docker build context, and explain the specific risk or cost of each if left included.

### Mini Project: Containerized Model Training and Serving Pipeline

```py
# This mini project produces THREE files: a training Dockerfile,
# a serving Dockerfile, and a docker-compose.yml tying together a
# full local ML application stack — the containerization component
# of the "End-to-End ML Pipeline" project referenced in Chapter 96.

# =============================================================
# File: Dockerfile.train
# =============================================================
"""
FROM python:3.11-slim

RUN apt-get update && apt-get install -y --no-install-recommends \\
    build-essential libgomp1 \\
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements-train.txt .
RUN pip install --no-cache-dir -r requirements-train.txt

COPY src/ ./src/
COPY train.py .

RUN useradd --create-home mluser
USER mluser

ENTRYPOINT ["python", "train.py"]
"""

# =============================================================
# File: Dockerfile.serve
# =============================================================
"""
# --- Stage 1: Build ---
FROM python:3.11 AS builder
WORKDIR /app
COPY requirements-serve.txt .
RUN pip wheel --no-cache-dir --wheel-dir /wheels -r requirements-serve.txt

# --- Stage 2: Runtime ---
FROM python:3.11-slim
WORKDIR /app

COPY --from=builder /wheels /wheels
RUN pip install --no-cache-dir /wheels/* && rm -rf /wheels

COPY src/ ./src/
COPY serve.py .
COPY models/ ./models/

RUN useradd --create-home mluser
RUN chown -R mluser:mluser /app
USER mluser

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \\
    CMD curl -f http://localhost:8000/health || exit 1

CMD ["uvicorn", "serve:app", "--host", "0.0.0.0", "--port", "8000"]
"""

# =============================================================
# File: docker-compose.yml
# =============================================================
"""
version: "3.9"

services:
  model-api:
    build:
      context: .
      dockerfile: Dockerfile.serve
    ports:
      - "8000:8000"
    environment:
      - REDIS_HOST=redis
      - MODEL_PATH=/app/models/model.pkl
    depends_on:
      redis:
        condition: service_healthy
    volumes:
      - ./models:/app/models:ro

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 3s
      retries: 3

volumes:
  redis_data:
"""

# =============================================================
# File: serve.py (referenced above — the actual FastAPI app)
# =============================================================
"""
import pickle
import os
import redis
import json
import hashlib
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Containerized Model API")

MODEL_PATH = os.environ.get("MODEL_PATH", "/app/models/model.pkl")
REDIS_HOST = os.environ.get("REDIS_HOST", "localhost")

with open(MODEL_PATH, "rb") as f:
    model = pickle.load(f)

redis_client = redis.Redis(host=REDIS_HOST, port=6379, decode_responses=True)

class PredictionRequest(BaseModel):
    features: list[float]

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.post("/predict")
def predict(request: PredictionRequest):
    cache_key = hashlib.md5(json.dumps(request.features).encode()).hexdigest()
    cached = redis_client.get(cache_key)
    if cached:
        return {"prediction": json.loads(cached), "cached": True}
    
    prediction = model.predict([request.features])[0]
    redis_client.setex(cache_key, 3600, json.dumps(float(prediction)))
    
    return {"prediction": float(prediction), "cached": False}
"""

print("Mini project files defined. To run:")
print("1. Save each block above to its respective filename")
print("2. Ensure a trained model.pkl exists in ./models/")
print("3. Run: docker-compose up -d --build")
print("4. Test: curl -X POST http://localhost:8000/predict "
      "-H 'Content-Type: application/json' -d '{\"features\": [1.0, 2.0, 3.0]}'")
```

What this project teaches:

- Maintaining genuinely separate training and serving images reflecting their different dependency needs

- A complete multi-stage build applied to a realistic serving Dockerfile

- Docker Compose orchestrating a model API alongside a Redis cache, with proper health-check-gated startup ordering

- A working, cache-aware FastAPI serving pattern that previews Chapter 90's content, connected concretely to containerization

### Chapter Summary

- Docker packages an application with its full runtime environment, solving the "works on my machine" problem that's especially severe for ML given fragile, interdependent library/CUDA version requirements

- Containers share the host OS kernel (lightweight, fast-starting) versus VMs which include a full guest OS (heavier, stronger isolation) — containers' speed and low overhead make them well-suited to ML's frequent job scheduling and autoscaling needs

- Dockerfile instruction order matters enormously for ML projects: copying dependency files and installing dependencies before copying application code preserves expensive layer caching across code changes

- Multi-stage builds separate heavyweight build tooling from the lean final runtime image, significantly reducing final image size

- Docker Compose declaratively defines and runs multi-service ML applications (API + vector DB + cache, etc.) as a single reproducible unit

- GPU workloads require the NVIDIA Container Toolkit and careful attention to CUDA version compatibility between the base image and the installed ML framework — mismatches fail silently, often falling back to CPU execution

- Best practices: minimize image size, pin exact dependency versions, run as non-root, separate training and serving images, and use health checks for production readiness

### Cheat Sheet

```py
# Core commands
docker build -t name:tag -f Dockerfile .
docker run --name container_name image:tag
docker ps / docker ps -a
docker stop / docker rm container_name
docker images / docker rmi image:tag

# GPU
docker run --rm --gpus all nvidia/cuda:12.1.0-base-ubuntu22.04 nvidia-smi
docker run --gpus all ml-training-image:latest
docker run --gpus '"device=0,1"' ml-training-image:latest   # specific GPUs

# Volumes
docker run -v /local/path:/container/path image:tag
docker volume create my-volume

# Compose
docker-compose up -d
docker-compose up -d --build
docker-compose logs -f service_name
docker-compose down
 # Dockerfile layer-order optimization (dependency caching)
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .              # dependencies first
RUN pip install -r requirements.txt  # cached across code changes
COPY . .                             # code last

# Multi-stage build pattern
FROM python:3.11 AS builder
RUN pip wheel --wheel-dir /wheels -r requirements.txt
FROM python:3.11-slim
COPY --from=builder /wheels /wheels
RUN pip install /wheels/* && rm -rf /wheels

# Non-root user
RUN useradd --create-home mluser
USER mluser

# Health check
HEALTHCHECK --interval=30s --timeout=5s CMD curl -f http://localhost:8000/health || exit 1
```

### Revision Notes

- Image = template (like a class); Container = running instance (like an object)

- Containers share host kernel (light, fast); VMs have full guest OS (heavy, stronger isolation)

- Layer caching: order Dockerfile instructions least-to-most frequently changing (deps before code)

- Multi-stage builds: build stage has heavy tooling, final stage copies only what's needed at runtime

- Docker Compose: declarative, version-controlled multi-service orchestration (docker-compose.yml)

- GPU access needs NVIDIA Container Toolkit + --gpus flag; CUDA version must match installed framework build

- CUDA/framework mismatch fails SILENTLY (falls back to CPU) — always verify GPU access explicitly, don't assume

- Best practices: slim base images, pinned versions, non-root user, separate train/serve images, health checks

- .dockerignore prevents bloated build context and accidental inclusion of sensitive/large files

### Further Reading

- Docker Official Documentation: https://docs.docker.com

- NVIDIA Container Toolkit Documentation: https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/

- Docker Compose Documentation: https://docs.docker.com/compose/

- Best Practices for Writing Dockerfiles: https://docs.docker.com/develop/develop-images/dockerfile_best-practices/

- PyTorch Docker Images: https://hub.docker.com/r/pytorch/pytorch

### Assignment

Extend the Mini Project's containerized pipeline into a more complete setup:

- Add a third service to the docker-compose.yml: an MLflow tracking server (referencing Chapter 86), so the training container can log experiments to it

- Modify Dockerfile.train to accept the training data path via DVC (referencing Chapter 87) rather than assuming local files, so training is fully reproducible from a versioned data source

- Add a .dockerignore file appropriate for this project, explaining each excluded category

- Measure and report the final image sizes for both Dockerfile.train and Dockerfile.serve, and explain the size difference in terms of what each image actually needs at runtime

- Write a short incident scenario (3-4 sentences) where a CUDA/framework version mismatch could occur in this specific pipeline if a Dockerfile.gpu-train variant were added, and describe exactly how you would diagnose it using the systematic approach discussed in this chapter's advanced interview question

CHECKPOINT: Current Position: Part 12 → Chapter 88 Complete Next: Part 12 → Chapter 89: Kubernetes for ML

Type "Continue" to proceed to Chapter 89.

