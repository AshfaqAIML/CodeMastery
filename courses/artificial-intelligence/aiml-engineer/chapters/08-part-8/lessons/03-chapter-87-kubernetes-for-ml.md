---
lesson_id: AIML-ENGINEER-CH08-L03
title: "Kubernetes for ML"
chapter_id: AIML-ENGINEER-CH08
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 3
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-87-kubernetes-for-ml"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Kubernetes for ML

### Learning Objectives

By the end of this chapter you will be able to:

- Explain why Kubernetes matters for ML workloads specifically, beyond general microservices use cases

- Understand Pods, Deployments, and Services as the core building blocks

- Explain Kubeflow's role in the ML-on-Kubernetes ecosystem

- Configure autoscaling for ML workloads with variable load

- Deploy a model-serving application on Kubernetes

- Answer Kubernetes interview questions with grounded, practical reasoning

### Introduction

Chapter 88 gave you Docker — the ability to package an ML training job or serving API into a single, portable, reproducible container. But running one container manually with docker run doesn't answer the questions a real production system faces: what happens when that container crashes at 3am? How do you run 20 replicas of your inference API during peak traffic and scale down to 2 overnight? How do you roll out a new model version without downtime, and roll back instantly if it misbehaves? How do you schedule a training job that needs a GPU across a shared cluster of machines, some with GPUs and some without?

Kubernetes (often abbreviated K8s) is the industry-standard container orchestration platform that answers exactly these questions — automating the deployment, scaling, healing, and management of containerized applications across a cluster of machines. This chapter covers Kubernetes specifically through an ML lens: the core building blocks, Kubeflow's ML-specific tooling built on top of Kubernetes, scaling patterns suited to ML's bursty and resource-hungry workloads, and how to actually get a model-serving container running on a cluster — directly building on the Docker images from Chapter 88 and setting up the FastAPI serving patterns in Chapter 90 and the CI/CD pipelines in Chapter 92.

### Why Kubernetes for ML

### What Docker Alone Doesn't Solve

DOCKER ALONE                              KUBERNETES ADDS

Runs one container on one machine         Orchestrates containers across a
                                             CLUSTER of many machines

If a container crashes, it stays down     Automatically restarts crashed
  until someone manually restarts it        containers (self-healing)

Manually run N copies for scale           Declaratively specify "I want 5
                                             replicas" and K8s maintains that

No built-in load balancing across         Services automatically load-balance
  multiple container instances               traffic across healthy replicas

Manual, risky process to update a         Rolling updates and instant rollback
  running container to a new version         built in

No awareness of cluster-wide resource     Schedules workloads onto machines
  availability (which machine has a         with available resources (e.g.,
  free GPU?)                                 which node has a free GPU)

### ML-Specific Reasons Kubernetes Matters

Variable, bursty inference load. A production model-serving API might need 2 replicas at 3am and 50 replicas during a traffic spike — Kubernetes' autoscaling (covered later in this chapter) handles this automatically based on real-time load, directly affecting cost efficiency.

Heterogeneous cluster resources. ML workloads uniquely span very different resource profiles — lightweight CPU-only preprocessing jobs, memory-hungry data processing, and GPU-hungry training/inference — and Kubernetes' scheduler can intelligently place each workload on appropriately resourced nodes within a shared cluster, rather than requiring dedicated hardware per workload type.

Batch training jobs alongside always-on serving. A real ML platform runs both long-lived services (inference APIs) and finite, run-to-completion jobs (training runs, batch scoring) — Kubernetes natively supports both patterns (Deployments for the former, Jobs for the latter) in the same cluster.

Zero-downtime model updates. Rolling out a newly retrained model version (Chapter 85's retraining loop) without an interruption in serving availability, and having an instant, reliable rollback mechanism if the new model misbehaves in production, is a core Kubernetes capability directly relevant to the MLOps maturity levels discussed in Chapter 85.

### Pods, Deployments, Services

### Pods: The Smallest Deployable Unit

A Pod is the smallest deployable unit in Kubernetes — it wraps one or more tightly-coupled containers (most commonly just one) that share networking and storage, and are always scheduled together onto the same machine (node).

# pod.yaml — a single Pod running a model-serving container
# (Pods are rarely created directly in production — Deployments,
# covered next, are the standard way to manage Pods — but understanding
# a bare Pod definition is the foundation)

apiVersion: v1
kind: Pod
metadata:
  name: model-server-pod
  labels:
    app: model-server
spec:
  containers:
    - name: model-server
      image: myregistry/model-server:v1.2.0
      ports:
        - containerPort: 8000
      resources:
        requests:                # minimum resources this container needs
          cpu: "500m"             # 0.5 CPU cores
          memory: "512Mi"
        limits:                  # maximum resources this container may use
          cpu: "1000m"
          memory: "1Gi"
      env:
        - name: MODEL_VERSION
          value: "v1.2.0"
 # Basic Pod commands
kubectl apply -f pod.yaml
kubectl get pods
kubectl describe pod model-server-pod
kubectl logs model-server-pod
kubectl delete pod model-server-pod

Why Pods alone are insufficient in production: a bare Pod, if it crashes or the node it's running on fails, is simply gone — nothing automatically recreates it. This is precisely the gap Deployments fill.

### Deployments: Managing Replicated, Self-Healing Pods

A Deployment describes a desired state (which container image, how many replicas, update strategy) and continuously works to keep the actual cluster state matching that desired state — automatically recreating failed Pods and managing rolling updates.

# deployment.yaml — a production-grade model-serving Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: model-server-deployment
  labels:
    app: model-server
spec:
  replicas: 3                     # desired number of Pod replicas
  selector:
    matchLabels:
      app: model-server
  strategy:
    type: RollingUpdate            # update Pods gradually, not all at once
    rollingUpdate:
      maxUnavailable: 1            # at most 1 Pod down during update
      maxSurge: 1                  # at most 1 extra Pod during update
  template:                        # the Pod template — same spec as a bare Pod
    metadata:
      labels:
        app: model-server
    spec:
      containers:
        - name: model-server
          image: myregistry/model-server:v1.2.0
          ports:
            - containerPort: 8000
          resources:
            requests:
              cpu: "500m"
              memory: "512Mi"
            limits:
              cpu: "1000m"
              memory: "1Gi"
          readinessProbe:          # is this Pod ready to receive traffic?
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 10
            periodSeconds: 5
          livenessProbe:           # is this Pod still alive/healthy?
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 15
            periodSeconds: 20
 kubectl apply -f deployment.yaml
kubectl get deployments
kubectl get pods -l app=model-server        # see all Pods managed by this Deployment

# Rolling out a new model version — Kubernetes handles the transition
kubectl set image deployment/model-server-deployment \
    model-server=myregistry/model-server:v1.3.0

# Watching the rollout progress
kubectl rollout status deployment/model-server-deployment

# Instant rollback if the new version misbehaves
kubectl rollout undo deployment/model-server-deployment

### Readiness vs Liveness Probes: A Critical Distinction

# READINESS PROBE: "Is this Pod ready to receive traffic RIGHT NOW?"
# If it fails, the Pod is temporarily removed from load-balancing
# rotation (Service traffic stops routing to it) but NOT restarted.
# Critical for ML serving: a model server that's still LOADING a
# large model into memory at startup should fail readiness checks
# until loading completes, preventing traffic from hitting it
# before it can actually serve predictions.

# LIVENESS PROBE: "Is this Pod fundamentally broken and needs
# to be RESTARTED?" If it fails repeatedly, Kubernetes kills and
# recreates the Pod. Critical for catching a model server that's
# hung/deadlocked and will never recover on its own.

# Getting these confused is a common and costly mistake:
# - Using only a liveness probe (no readiness probe) means new
#   Pods receive traffic before they've finished loading a large
#   model into memory, causing failed requests during every deploy
# - Using only a readiness probe (no liveness probe) means a
#   genuinely hung Pod stays in the cluster forever, silently
#   consuming resources without ever serving traffic

### Services: Stable Networking and Load Balancing

Pods are ephemeral — they get recreated with new IP addresses constantly (during scaling, updates, or failures). A Service provides a stable network endpoint that automatically load-balances traffic across whichever Pods currently match its label selector, regardless of individual Pod churn.

```py
# service.yaml — exposes the model-server Deployment's Pods
# behind a single, stable network identity

apiVersion: v1
kind: Service
metadata:
  name: model-server-service
spec:
  selector:
    app: model-server              # routes traffic to any Pod with this label
  ports:
    - protocol: TCP
      port: 80                     # port the Service is accessible on
      targetPort: 8000              # port the container actually listens on
  type: ClusterIP                  # internal-only (default) — see types below
 # Service types and when to use each

service_types = {
    "ClusterIP": {
        "accessibility": "Internal to the cluster only",
        "use_case": "Internal services, e.g., a feature store an inference "
                     "API calls internally — not exposed to the internet"
    },
    "NodePort": {
        "accessibility": "Exposed on a static port on every cluster node",
        "use_case": "Simple external access, often used in development/testing"
    },
    "LoadBalancer": {
        "accessibility": "Provisions an external cloud load balancer "
                          "(AWS ELB, GCP Load Balancer, etc.)",
        "use_case": "Production external-facing services, e.g., a public "
                     "model-serving API endpoint"
    }
}
 kubectl apply -f service.yaml
kubectl get services
kubectl describe service model-server-service
```

### How Pods, Deployments, and Services Fit Together

┌─────────────────────────┐
  Traffic  ────────▶ │   Service                │  stable endpoint,
                     │   (model-server-service) │  load balances across
                     └────────────┬─────────────┘  matching Pods
                                  │
         ┌────────────────────────┼────────────────────────┐
         ▼                        ▼                        ▼
   ┌───────────┐           ┌───────────┐           ┌───────────┐
   │   Pod 1    │           │   Pod 2    │           │   Pod 3    │
   │ (container)│           │ (container)│           │ (container)│
   └───────────┘           └───────────┘           └───────────┘
         ▲                        ▲                        ▲
         └────────────────────────┴────────────────────────┘
                    managed/maintained by the
                    Deployment (model-server-deployment):
                    ensures 3 replicas always running,
                    handles rolling updates, self-heals
                    crashed Pods

### Kubeflow Overview

### What Kubeflow Adds on Top of Raw Kubernetes

Raw Kubernetes is a general-purpose container orchestrator — it has no inherent concept of "an ML training pipeline" or "a hyperparameter tuning job." Kubeflow is a curated collection of ML-specific tools built on top of Kubernetes, providing purpose-built abstractions for the ML lifecycle stages covered throughout Part 12.

KUBEFLOW COMPONENTS (the major ones)

Kubeflow Pipelines    — define and run multi-step ML workflows (data prep
                         → train → validate → deploy) as a Kubernetes-native
                         DAG, with each step running in its own container

Katib                 — Kubernetes-native hyperparameter tuning and
                         neural architecture search, distributing many
                         training trials across the cluster in parallel

KServe (formerly      — a purpose-built model-serving component with
  KFServing)             standardized interfaces, autoscaling (including
                         scale-to-zero), canary rollouts, and support
                         for multiple ML frameworks out of the box

Training Operators    — Kubernetes-native support for distributed
                         training jobs (e.g., PyTorchJob, TFJob) that
                         correctly coordinate multi-node, multi-GPU
                         training runs

### A Kubeflow Pipeline Example (Conceptual)

# Kubeflow Pipelines uses a Python SDK to define a DAG of
# containerized steps — conceptually similar to Airflow, but
# natively Kubernetes-based, with each step running as its own Pod

from kfp import dsl

@dsl.component(base_image="myregistry/data-prep:v1.0")
def prepare_data(output_path: str):
    # containerized data preparation step
    ...

@dsl.component(base_image="myregistry/trainer:v1.0")
def train_model(data_path: str, model_output_path: str):
    # containerized training step — this container could request
    # GPU resources specifically, while prepare_data runs CPU-only
    ...

@dsl.component(base_image="myregistry/validator:v1.0")
def validate_model(model_path: str) -> bool:
    # containerized validation step — gates deployment
    ...

@dsl.pipeline(name="churn-model-training-pipeline")
def training_pipeline():
    prep_task = prepare_data(output_path="/data/processed")
    train_task = train_model(
        data_path=prep_task.outputs["output_path"],
        model_output_path="/models/churn_model"
    )
    validate_task = validate_model(model_path=train_task.outputs["model_output_path"])
    # Each step runs as an independent, appropriately-resourced Pod,
    # with Kubeflow managing the dependency graph and data passing

### When Kubeflow Is Worth Adopting

Kubeflow's own operational overhead (it's a substantial platform to install, configure, and maintain on top of Kubernetes itself) means it's typically justified for organizations already running multiple ML workloads on Kubernetes who need standardized, ML-specific tooling across teams — smaller teams or single-model projects often get more value from simpler tools (Chapter 86's MLflow, Chapter 92's CI/CD pipelines using plain Kubernetes Jobs) without Kubeflow's added platform complexity, echoing the maturity-matching principle from Chapter 85.

### Scaling ML Workloads

### Horizontal Pod Autoscaler (HPA)

The HPA automatically adjusts the number of Pod replicas in a Deployment based on observed metrics (most commonly CPU or memory utilization, but custom metrics like requests-per-second are also supported) — directly addressing ML serving's bursty traffic patterns.

# hpa.yaml — autoscale the model-server Deployment based on CPU load
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: model-server-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: model-server-deployment
  minReplicas: 2                    # never scale below this, even at idle
  maxReplicas: 20                   # cap to control worst-case cost
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70    # scale up when avg CPU exceeds 70%
 kubectl apply -f hpa.yaml
kubectl get hpa
kubectl describe hpa model-server-hpa

### Scaling Considerations Specific to ML Workloads

```py
# ML serving autoscaling has distinctive characteristics compared
# to typical stateless web service autoscaling:

ml_scaling_considerations = {
    "cold_start_cost": (
        "A new Pod for a large deep learning model may take significant "
        "time to load model weights into memory before it can serve "
        "traffic — the readiness probe pattern from earlier in this "
        "chapter prevents traffic hitting a Pod before it's actually ready, "
        "but this means autoscaling reaction time lags behind pure "
        "container-start time for large models."
    ),
    "gpu_scaling_cost": (
        "Scaling GPU-backed inference Pods is far more expensive per "
        "replica than CPU-backed ones, making minReplicas/maxReplicas "
        "bounds and right-sized scaling thresholds economically critical "
        "in a way that matters less for typical lightweight web services."
    ),
    "batch_vs_realtime": (
        "Autoscaling makes sense for real-time inference APIs with "
        "variable request load. Batch scoring jobs (Chapter 90) are "
        "better handled as Kubernetes Jobs sized appropriately for the "
        "batch, not autoscaled Deployments."
    ),
    "custom_metrics": (
        "CPU utilization is often a poor proxy for ML serving load — "
        "request queue depth or GPU utilization are frequently better "
        "autoscaling signals, requiring custom metrics adapters beyond "
        "the default HPA CPU/memory metrics."
    )
}
```

### Scale-to-Zero for Cost Efficiency

For infrequently-used models (e.g., an internal tool used only during business hours, or an experimental model endpoint), scale-to-zero (supported natively by KServe, mentioned above, and other serverless-style Kubernetes tooling) reduces replica count to zero during idle periods, eliminating compute cost entirely until the next request arrives — at the cost of a cold-start latency penalty on that first request.

```py
# The scale-to-zero trade-off, conceptually

scale_to_zero_tradeoff = {
    "benefit": "Zero compute cost during idle periods — significant "
               "savings for GPU-backed models with sporadic usage",
    "cost": "First request after idle period incurs full cold-start "
            "latency (container start + model loading time) — "
            "potentially many seconds for large models",
    "best_fit": "Internal tools, low-traffic endpoints, dev/staging "
                "environments — NOT latency-sensitive, high-traffic "
                "production endpoints where minReplicas >= 1 is worth "
                "the always-on cost to avoid cold starts"
}
```

### Kubernetes for Model Serving

### Bringing It Together: A Complete Model-Serving Setup

# Combining Deployment + Service + HPA for a complete, production-grade
# model-serving setup on Kubernetes — directly building on the Docker
# image from Chapter 88 and previewing the FastAPI app from Chapter 90

apiVersion: apps/v1
kind: Deployment
metadata:
  name: churn-model-server
spec:
  replicas: 2
  selector:
    matchLabels:
      app: churn-model-server
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0     # zero downtime during updates — always at
      maxSurge: 1            # least the full replica count available
  template:
    metadata:
      labels:
        app: churn-model-server
        version: v1.2.0       # version label — useful for canary deployments
    spec:
      containers:
        - name: churn-model-server
          image: myregistry/churn-model-server:v1.2.0
          ports:
            - containerPort: 8000
          resources:
            requests:
              cpu: "250m"
              memory: "512Mi"
            limits:
              cpu: "500m"
              memory: "1Gi"
          readinessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 5
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 15
            periodSeconds: 20
          env:
            - name: MODEL_VERSION
              value: "v1.2.0"
---
apiVersion: v1
kind: Service
metadata:
  name: churn-model-service
spec:
  selector:
    app: churn-model-server
  ports:
    - port: 80
      targetPort: 8000
  type: LoadBalancer
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: churn-model-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: churn-model-server
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 65

### Kubernetes Jobs for Batch Training/Scoring

Unlike a Deployment (which runs indefinitely, restarting on failure to maintain a continuous replica count), a Job runs a Pod to completion for a finite task — the natural fit for training runs or batch scoring jobs, not a permanently-running service.

# job.yaml — a training job, requesting a GPU and running to completion
apiVersion: batch/v1
kind: Job
metadata:
  name: churn-model-training-job
spec:
  backoffLimit: 2               # retry up to 2 times on failure
  template:
    spec:
      restartPolicy: OnFailure
      containers:
        - name: trainer
          image: myregistry/churn-trainer:v1.2.0
          resources:
            requests:
              cpu: "2"
              memory: "8Gi"
              nvidia.com/gpu: "1"     # requests exactly 1 GPU from the cluster
            limits:
              nvidia.com/gpu: "1"
          env:
            - name: DATA_VERSION
              value: "v3.2.1"          # references the DVC version, Chapter 87
 kubectl apply -f job.yaml
kubectl get jobs
kubectl logs job/churn-model-training-job

### Canary Deployments for Safe Model Rollouts

# A canary pattern: run the new model version alongside the stable
# version, routing only a small fraction of traffic to it, before
# fully committing — a critical pattern for de-risking model updates
# given the "silent quality regression" risk discussed in Chapter 85

# Stable Deployment (90% of traffic via replica count weighting)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: churn-model-stable
spec:
  replicas: 9
  selector:
    matchLabels:
      app: churn-model-server
      track: stable
  template:
    metadata:
      labels:
        app: churn-model-server
        track: stable
    spec:
      containers:
        - name: churn-model-server
          image: myregistry/churn-model-server:v1.2.0
---
# Canary Deployment (10% of traffic)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: churn-model-canary
spec:
  replicas: 1
  selector:
    matchLabels:
      app: churn-model-server
      track: canary
  template:
    metadata:
      labels:
        app: churn-model-server
        track: canary
    spec:
      containers:
        - name: churn-model-server
          image: myregistry/churn-model-server:v1.3.0    # NEW version
---
# A single Service selecting BOTH tracks by the shared "app" label —
# traffic splits roughly proportional to replica count (9 stable : 1 canary)
apiVersion: v1
kind: Service
metadata:
  name: churn-model-service
spec:
  selector:
    app: churn-model-server    # matches BOTH stable and canary Pods
  ports:
    - port: 80
      targetPort: 8000

### Real-World Applications in AI/ML

Production inference APIs at scale — companies serving ML predictions to millions of users run model-serving containers as Kubernetes Deployments with HPA-based autoscaling, handling traffic spikes automatically while minimizing idle compute cost during low-traffic periods.

Distributed model training — large-scale deep learning training jobs that require multiple GPUs across multiple machines use Kubernetes-native distributed training operators (e.g., Kubeflow's PyTorchJob) to correctly coordinate gradient synchronization across nodes.

Multi-model, multi-team ML platforms — organizations running dozens to hundreds of models across multiple teams use Kubernetes namespaces, resource quotas, and Kubeflow's standardized pipeline/serving abstractions to give each team self-service ML infrastructure without central bottlenecks.

Safe, gradual model rollouts — the canary deployment pattern shown in this chapter is standard practice for high-stakes production models (fraud detection, credit scoring), allowing a small fraction of real traffic to validate a new model version's real-world behavior before full rollout.

Batch scoring pipelines — nightly or hourly batch prediction jobs (e.g., scoring an entire customer base for churn risk) run as Kubernetes Jobs, which correctly express "run to completion" semantics distinct from the always-on nature of a serving Deployment.

### Common Mistakes

Confusing readiness and liveness probes, or omitting one. Missing a readiness probe on a Pod that takes time to load a large model into memory causes traffic to hit an unready Pod during every deployment/scale event, producing failed requests.

Setting resource requests/limits carelessly or omitting them entirely. Pods without resource requests can be scheduled onto nodes without adequate capacity, causing performance degradation or eviction under memory pressure; omitting GPU resource requests entirely can result in a Pod that never gets scheduled or, worse, contends for a GPU it wasn't properly allocated.

Using a Deployment for what should be a Job (or vice versa). Running a one-time training script as a Deployment causes Kubernetes to treat its natural completion as a "crash" and endlessly restart it; running a genuinely long-lived service as a Job means it won't be properly load-balanced or auto-healed the way a Deployment provides.

Autoscaling on CPU utilization alone for GPU-bound inference workloads. CPU is frequently a poor proxy for actual load on GPU-bound model serving — the bottleneck resource (GPU utilization, request queue depth) should drive scaling decisions via custom metrics, not the default CPU metric alone.

Adopting Kubeflow (or Kubernetes itself) before the team's actual scale justifies the operational overhead. As with the general MLOps maturity principle from Chapter 85, a small team with one or two models often gets more value from simpler tooling than from the substantial platform complexity Kubernetes and especially Kubeflow introduce.

No rollback plan tested before it's needed. Assuming kubectl rollout undo will "just work" during a real production incident, without having practiced and verified the rollback path beforehand, risks discovering gaps in the process precisely when there's no time to fix them.

### Interview Questions

### Beginner Level

What is the difference between a Pod, a Deployment, and a Service in Kubernetes?

A Pod is the smallest deployable unit, wrapping one or more tightly-coupled containers that share networking and storage. A Deployment manages a desired number of replica Pods, automatically recreating failed ones and handling rolling updates — it's what you actually use in production rather than creating bare Pods directly. A Service provides a stable network endpoint that load-balances traffic across whichever Pods currently match its label selector, solving the problem that individual Pods are ephemeral and get new IP addresses whenever they're recreated.

Why is Kubernetes particularly well-suited to ML serving workloads with variable traffic?

ML serving traffic is often bursty — low at night, spiking during business hours or specific events — and Kubernetes' Horizontal Pod Autoscaler can automatically adjust the number of running replicas based on real-time load, scaling up during traffic spikes and scaling down during quiet periods. This directly controls infrastructure cost (especially important for GPU-backed inference, which is expensive per replica) while maintaining responsiveness during peak load, without requiring manual intervention.

What is the difference between a readiness probe and a liveness probe?

A readiness probe checks whether a Pod is currently ready to receive traffic — if it fails, the Pod is temporarily removed from a Service's load-balancing rotation but not restarted, which is important for ML serving where a Pod might need time to load a large model into memory before it can actually serve predictions. A liveness probe checks whether a Pod is fundamentally healthy — if it fails repeatedly, Kubernetes kills and recreates the Pod, catching cases like a hung or deadlocked process that will never recover on its own.

### Intermediate Level

Explain the difference between a Kubernetes Deployment and a Kubernetes Job, and give an ML-specific example of when you'd use each.

A Deployment maintains a desired number of continuously-running replica Pods, automatically restarting any that fail, and is designed for long-lived services — an ML example is a model-serving inference API that should always be available to handle incoming prediction requests. A Job runs a Pod to completion for a finite task and does not restart it once it succeeds — an ML example is a model training run or a nightly batch scoring job, which has a clear beginning and end and should not be treated as "crashed" once it naturally finishes. Using a Deployment for a training script would cause Kubernetes to endlessly restart it upon each natural completion; using a Job for a serving API would mean it isn't properly load-balanced or kept continuously available the way a Deployment provides.

What does Kubeflow add on top of raw Kubernetes, and when is adopting it justified versus using simpler tooling?

Raw Kubernetes is a general-purpose container orchestrator with no built-in concept of ML-specific workflows like multi-step training pipelines, hyperparameter tuning, or standardized model serving interfaces. Kubeflow provides purpose-built components for these needs — Kubeflow Pipelines for defining multi-step ML workflows as Kubernetes-native DAGs, Katib for distributed hyperparameter tuning, KServe for standardized model serving with built-in autoscaling and canary support, and training operators for correctly coordinating distributed multi-GPU training jobs. Adopting Kubeflow is generally justified for organizations already running multiple ML workloads on Kubernetes across multiple teams who need standardized tooling; smaller teams or single-model projects often get more value from simpler tools (like MLflow for tracking and plain Kubernetes Jobs/Deployments) without absorbing Kubeflow's substantial additional platform and operational complexity.

Why might CPU-based autoscaling be a poor choice for a GPU-backed model-serving deployment, and what would you use instead?

The Horizontal Pod Autoscaler's default metric is CPU utilization, but for GPU-backed inference workloads, the actual bottleneck resource determining whether a Pod can handle more load is typically GPU utilization or request queue depth, not CPU — a Pod could show low CPU usage while its GPU is fully saturated and requests are queuing, meaning CPU-based autoscaling would fail to scale up when it's actually needed, or scale on a signal that doesn't correlate well with real capacity. The fix is configuring the HPA to use custom metrics (via a custom metrics adapter) tied to the actual bottleneck resource — GPU utilization, in-flight request count, or request queue depth — so that scaling decisions are driven by the metric that genuinely reflects the serving capacity constraint.

### Advanced Level

Design a Kubernetes-based deployment strategy for rolling out a newly retrained fraud-detection model, addressing the risk that offline validation metrics don't fully capture real-world production behavior.

Given the potentially severe cost of a silently-regressed fraud model in production (directly connecting to the "silent quality decay" risk discussed in Chapter 85, and the general principle that offline metrics are necessary but not sufficient validation), I would use a canary deployment pattern rather than a direct full rollout: deploy the new model version as a separate Deployment with a small initial replica count relative to the stable version (e.g., a 95/5 traffic split via matching label selectors under a shared Service, as shown in this chapter), and monitor real-time production metrics specifically relevant to fraud detection — not just aggregate accuracy, but prediction distribution shift versus the stable model, false-positive rate impact on customer experience, and, if ground truth becomes available quickly enough (e.g., confirmed fraud reports), actual precision/recall on live traffic — over a defined observation window (e.g., 24-48 hours, covering typical daily/weekly traffic pattern variation) before gradually increasing the canary's traffic share. Critically, I would also configure conservative resource requests/limits and both readiness and liveness probes on the canary Deployment identically to the stable one, ensuring infrastructure-level issues don't get conflated with genuine model-quality issues during the evaluation period, and I would have an explicit, pre-tested rollback procedure (immediately setting canary replicas to zero and restoring full traffic to the stable Deployment) ready to execute the moment monitoring reveals a regression, rather than designing the rollback process reactively during an actual incident.

A team's model-serving Kubernetes Deployment experiences failed requests specifically during every rolling update, even though the new container image works correctly once fully started. Diagnose the likely cause and describe the fix.

This is a classic symptom of a missing or misconfigured readiness probe combined with an update strategy that doesn't sufficiently protect available capacity during the transition. Without a proper readiness probe, Kubernetes considers a new Pod "ready" as soon as its container process starts, immediately routing traffic to it via the Service — but if the container needs time to load a large model into memory (a common ML-specific startup cost that a typical stateless web service wouldn't have), requests arriving during that loading window fail because the application isn't actually ready to serve predictions yet, even though the container is technically running. The fix has two parts: first, add a readiness probe (as shown in this chapter's Deployment examples) pointing to a health endpoint that only returns success once the model is fully loaded into memory and ready to serve — this ensures the Service's load balancer won't route traffic to a Pod until it's genuinely ready, regardless of how long model loading takes. Second, review the rolling update strategy's maxUnavailable and maxSurge settings — setting maxUnavailable: 0 ensures the full existing replica count remains available throughout the update (new Pods must become ready before any old ones are terminated), trading slightly higher resource usage during the transition (via maxSurge) for zero reduction in serving capacity, which is generally the right trade-off for a production-critical serving deployment.

Explain the trade-offs of using scale-to-zero for an ML inference endpoint, and describe a scenario where it is appropriate versus one where it would be a poor choice.

Scale-to-zero reduces a Deployment's replica count to zero during idle periods, eliminating compute cost entirely (particularly valuable for GPU-backed inference, which is expensive to keep running idle) until the next request arrives, at which point a cold start occurs — a new Pod must be scheduled, the container started, and (for ML workloads specifically) the model loaded into memory, all before the first request can be served, incurring a latency penalty that can range from a few seconds to potentially tens of seconds for very large models. This trade-off is appropriate for workloads where cost efficiency during idle periods matters more than consistent low latency — for example, an internal experimentation endpoint used sporadically by a data science team, a staging/development environment that mirrors production but isn't customer-facing, or a genuinely low-traffic model serving an occasional batch of requests where users can tolerate an occasional slower first response. It would be a poor choice for a customer-facing, latency-sensitive production endpoint — for example, a real-time fraud-check called synchronously during a payment flow — where even an occasional multi-second cold-start delay directly degrades user experience or business-critical latency SLAs; for such endpoints, setting minReplicas to at least 1 (or more, depending on redundancy needs) so there's always a warm Pod ready to serve is the appropriate trade-off, accepting the baseline always-on compute cost in exchange for consistent low latency.

### Practical Exercises

Exercise 1: Write a complete Deployment + Service YAML pair for a hypothetical sentiment-analysis model server listening on port 5000, including appropriately configured readiness and liveness probes and resource requests/limits.

Exercise 2: Add an HPA to the Deployment from Exercise 1, configured to scale between 2 and 15 replicas based on 70% average CPU utilization. Explain, in writing, a scenario where CPU-based scaling would be misleading for this specific workload and what metric you'd use instead.

Exercise 3: Write a Kubernetes Job YAML for a training script that requests 1 GPU, 4 CPU cores, and 16Gi of memory, with a retry limit of 3 on failure. Explain why this should be a Job rather than a Deployment.

Exercise 4: Design (as YAML) a canary deployment setup for rolling out a new model version at a 90/10 stable/canary traffic split, following the pattern shown in this chapter. Describe, in writing, what specific metrics you would monitor before increasing the canary's traffic share.

Exercise 5: Write a short scenario (4-5 sentences) describing a production incident caused by a missing readiness probe during a rolling update, following the pattern of this chapter's advanced interview question. Then write the corrected YAML that would have prevented it.

### Mini Project: Complete Kubernetes Manifests for a Churn Model Serving Platform

# =============================================================
# File: churn-model-platform.yaml
# A complete, production-oriented Kubernetes setup combining
# Deployment, Service, HPA, and a batch scoring Job — the
# Kubernetes component of the "End-to-End ML Pipeline" and
# "LLM Application Deployment on Cloud" projects referenced
# in Chapter 96.
# =============================================================

# --- Namespace for isolation ---
apiVersion: v1
kind: Namespace
metadata:
  name: churn-ml-platform

---
# --- ConfigMap for non-sensitive configuration ---
apiVersion: v1
kind: ConfigMap
metadata:
  name: churn-model-config
  namespace: churn-ml-platform
data:
  MODEL_VERSION: "v1.2.0"
  LOG_LEVEL: "INFO"

---
# --- Secret for sensitive configuration (values base64-encoded in practice) ---
apiVersion: v1
kind: Secret
metadata:
  name: churn-model-secrets
  namespace: churn-ml-platform
type: Opaque
data:
  DATABASE_PASSWORD: cGxhY2Vob2xkZXJfcGFzc3dvcmQ=   # placeholder, base64-encoded

---
# --- Deployment: the always-on serving API ---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: churn-model-server
  namespace: churn-ml-platform
  labels:
    app: churn-model-server
spec:
  replicas: 3
  selector:
    matchLabels:
      app: churn-model-server
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0
      maxSurge: 1
  template:
    metadata:
      labels:
        app: churn-model-server
        version: v1.2.0
    spec:
      containers:
        - name: churn-model-server
          image: myregistry/churn-model-server:v1.2.0
          ports:
            - containerPort: 8000
          resources:
            requests:
              cpu: "250m"
              memory: "512Mi"
            limits:
              cpu: "500m"
              memory: "1Gi"
          readinessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 5
            periodSeconds: 5
            failureThreshold: 3
          livenessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 15
            periodSeconds: 20
            failureThreshold: 3
          envFrom:
            - configMapRef:
                name: churn-model-config
          env:
            - name: DATABASE_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: churn-model-secrets
                  key: DATABASE_PASSWORD

---
# --- Service: stable network endpoint with external load balancing ---
apiVersion: v1
kind: Service
metadata:
  name: churn-model-service
  namespace: churn-ml-platform
spec:
  selector:
    app: churn-model-server
  ports:
    - port: 80
      targetPort: 8000
  type: LoadBalancer

---
# --- HPA: autoscale between 3 and 15 replicas based on CPU ---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: churn-model-hpa
  namespace: churn-ml-platform
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: churn-model-server
  minReplicas: 3
  maxReplicas: 15
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 65
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300   # wait 5 min before scaling down,
                                          # avoiding rapid flapping on noisy load

---
# --- Job: nightly batch scoring, run-to-completion ---
apiVersion: batch/v1
kind: Job
metadata:
  name: churn-batch-scoring-job
  namespace: churn-ml-platform
spec:
  backoffLimit: 2
  activeDeadlineSeconds: 3600         # kill if it runs longer than 1 hour
  template:
    spec:
      restartPolicy: OnFailure
      containers:
        - name: batch-scorer
          image: myregistry/churn-batch-scorer:v1.2.0
          resources:
            requests:
              cpu: "1"
              memory: "4Gi"
            limits:
              cpu: "2"
              memory: "8Gi"
          envFrom:
            - configMapRef:
                name: churn-model-config
 # Deploying the complete platform
kubectl apply -f churn-model-platform.yaml

# Verifying everything is running
kubectl get all -n churn-ml-platform

# Watching the autoscaler in action under load
kubectl get hpa -n churn-ml-platform -w

# Checking batch job completion
kubectl get jobs -n churn-ml-platform
kubectl logs job/churn-batch-scoring-job -n churn-ml-platform

What this project teaches:

- Combining all core Kubernetes primitives (Namespace, ConfigMap, Secret, Deployment, Service, HPA, Job) into one coherent, realistic platform

- Properly separating always-on serving (Deployment) from finite batch work (Job) within the same platform

- Production-grade probe and rolling-update configuration preventing the exact failure mode discussed in this chapter's advanced interview question

- HPA scale-down stabilization to prevent replica count "flapping" under noisy load patterns

### Chapter Summary

- Kubernetes orchestrates containerized applications across a cluster, adding self-healing, scaling, load balancing, and zero-downtime updates on top of what Docker alone provides

- Pods are the smallest deployable unit; Deployments manage replicated, self-healing Pods with rolling update support; Services provide stable networking and load balancing across ephemeral Pods

- Readiness probes control whether a Pod receives traffic right now (critical for ML models with slow startup/loading time); liveness probes control whether a Pod needs to be restarted — confusing or omitting either is a common, costly mistake

- Kubeflow adds ML-specific tooling on top of raw Kubernetes (Pipelines, Katib, KServe, training operators), justified for organizations with multiple ML workloads and teams, but often excessive overhead for smaller-scale needs

- The Horizontal Pod Autoscaler scales replica count based on observed metrics; ML workloads often need custom metrics (GPU utilization, queue depth) rather than default CPU utilization, and GPU-backed replicas make scaling bounds economically significant

- Kubernetes Jobs (not Deployments) are the correct primitive for finite tasks like training runs and batch scoring, which have a defined completion point unlike always-on services

- Canary deployments (splitting traffic between stable and new model versions via shared label selectors) de-risk model rollouts by validating real production behavior before full commitment

- Scale-to-zero trades cold-start latency for idle-period cost savings — appropriate for low-traffic/internal endpoints, inappropriate for latency-sensitive production-critical serving

### Cheat Sheet

# Core kubectl commands
kubectl apply -f file.yaml
kubectl get pods / deployments / services / jobs / hpa
kubectl describe pod/deployment/service <name>
kubectl logs <pod_name>
kubectl delete -f file.yaml

# Rolling updates and rollback
kubectl set image deployment/<name> <container>=<new_image>
kubectl rollout status deployment/<name>
kubectl rollout undo deployment/<name>

# Scaling
kubectl scale deployment/<name> --replicas=5
kubectl get hpa -w   # watch autoscaler in real time
 # Core resource types and their purpose
# Pod        -> smallest deployable unit (rarely created directly)
# Deployment -> manages replicated, self-healing, updatable Pods (always-on services)
# Service    -> stable network endpoint + load balancing across Pods
# Job        -> run-to-completion task (training, batch scoring)
# HPA        -> autoscale replica count based on metrics

# Probe types
# readinessProbe -> "ready for traffic NOW?" -> removes from LB rotation if failing
# livenessProbe  -> "fundamentally healthy?" -> restarts Pod if failing

# GPU resource request (in Pod/Job spec)
resources:
  requests:
    nvidia.com/gpu: "1"
  limits:
    nvidia.com/gpu: "1"

### Revision Notes

- Pod = smallest unit; Deployment = manages replicated self-healing Pods; Service = stable endpoint + load balancing

- Readiness probe: traffic routing gate (temporary removal); Liveness probe: restart trigger (Pod recreated)

- Kubeflow = ML-specific layer on Kubernetes (Pipelines, Katib, KServe, training operators) — justified at multi-team/multi-model scale

- HPA scales on metrics (default: CPU) — GPU/ML serving often needs custom metrics (GPU util, queue depth) instead

- Job = finite, run-to-completion (training, batch scoring); Deployment = always-on (serving APIs) — don't mix these up

- Canary deployment = shared Service selector across stable + new-version Deployments, traffic split via replica ratio

- Scale-to-zero: saves idle cost, costs cold-start latency — fits low-traffic/internal, NOT latency-critical production

- maxUnavailable: 0 + proper readiness probes = zero-downtime rolling updates for ML servers with slow model-loading startup

- GPU resources requested via nvidia.com/gpu in resource requests/limits, same pattern as CPU/memory

### Further Reading

- Kubernetes Official Documentation: https://kubernetes.io/docs

- Kubeflow Documentation: https://www.kubeflow.org/docs/

- KServe Documentation: https://kserve.github.io/website/

- Kubernetes Patterns (O'Reilly, Ibryam & Huß): comprehensive practical reference for K8s design patterns

- Horizontal Pod Autoscaler Walkthrough (Kubernetes docs): https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale-walkthrough/

### Assignment

Extend the Mini Project's Kubernetes manifests into a more complete production setup:

- Add a canary Deployment (following this chapter's canary pattern) alongside the existing stable churn-model-server Deployment, with a 90/10 traffic split, and update the Service selector accordingly

- Configure the HPA to use a custom metric (describe conceptually, since custom metrics adapters require additional cluster setup beyond this chapter's scope) tied to request queue depth instead of CPU, and explain specifically why this would better reflect real serving load for this workload

- Add a PodDisruptionBudget resource (research its purpose) ensuring at least 2 replicas remain available during voluntary cluster maintenance operations, and explain in writing what production problem this specifically prevents

- Write a short incident postmortem (4-6 sentences) for a hypothetical scenario where the batch scoring Job in the mini project ran far longer than expected and was killed by activeDeadlineSeconds, diagnosing likely causes and describing what monitoring or configuration change you'd make afterward

- Compare, in writing, the operational complexity of this full Kubernetes setup against simply running the same model server as a single Docker container (Chapter 88) on a single machine — under what real business circumstances would the added Kubernetes complexity be justified, and under what circumstances would it be premature?

CHECKPOINT: Current Position: Part 12 → Chapter 89 Complete Next: Part 12 → Chapter 90: Model Serving with FastAPI

Type "Continue" to proceed to Chapter 90.

================================================

