---
lesson_id: AIML-ENGINEER-CH08-L04
title: "Model Serving with FastAPI"
chapter_id: AIML-ENGINEER-CH08
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 26
order: 4
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-88-model-serving-with-fastapi"
---

**Summary.** ================================================
**Prerequisites.** None recorded.

---

# Model Serving with FastAPI

================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Explain why FastAPI has become the standard framework for serving ML models in production

- Build robust ML inference APIs with proper request/response validation

- Use Pydantic models to enforce data contracts between clients and your ML service

- Implement background tasks for long-running or asynchronous ML workloads

- Secure ML APIs with authentication mechanisms

- Generate and use automatic API documentation via OpenAPI/Swagger

- Apply performance optimization techniques for low-latency model serving

### Introduction

A trained model sitting in a .pkl or .pt file on your laptop delivers zero business value. The moment a model needs to be used by a mobile app, a website, another microservice, or an internal dashboard, it needs to be exposed as an API — a well-defined, network-accessible interface that other systems can call reliably.

FastAPI has become the dominant choice for this in the AI/ML world specifically (as opposed to general-purpose web development, where Django and Flask remain strong contenders) because of three properties that matter enormously for ML serving: native async support for handling concurrent inference requests efficiently, automatic request validation that catches malformed inputs before they ever reach your model, and automatic interactive documentation that lets frontend teams and other engineers understand your API without reading your source code.

This chapter takes you from "I have a trained model" to "I have a production-grade, documented, validated, authenticated inference API" — one of the most commonly asked-about, portfolio-critical skills for AI/ML engineering interviews in 2026.

### Why FastAPI for ML APIs

### FastAPI vs Flask vs Django REST Framework

For serving a single ML model or a small set of related endpoints — the overwhelmingly common case in AI/ML engineering — FastAPI's combination of speed, validation, and documentation with minimal boilerplate makes it the clear default choice.

### The Core FastAPI Mental Model

```py
from fastapi import FastAPI

app = FastAPI(title="My ML Service", version="1.0.0")

@app.get("/")
def root():
    return {"message": "ML service is running"}

# Run with: uvicorn main:app --reload
```

Every FastAPI application is built from path operations — functions decorated with @app.get, @app.post, @app.put, @app.delete — that FastAPI automatically wires into an ASGI-compatible web server (typically Uvicorn), complete with request parsing, validation, and response serialization handled for you.

### Building ML Inference APIs

### A Complete, Minimal Inference Service

```py
# main.py — Serving a scikit-learn model
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import numpy as np

app = FastAPI(title="House Price Prediction API", version="1.0.0")

# Load model once at startup, not per-request
model = joblib.load("house_price_model.pkl")

class HouseFeatures(BaseModel):
    square_footage: float
    bedrooms: int
    bathrooms: float
    age_years: int
    distance_to_city_km: float

class PredictionResponse(BaseModel):
    predicted_price: float
    currency: str = "USD"

@app.post("/predict", response_model=PredictionResponse)
def predict_price(features: HouseFeatures):
    try:
        input_array = np.array([[
            features.square_footage,
            features.bedrooms,
            features.bathrooms,
            features.age_years,
            features.distance_to_city_km
        ]])

        prediction = model.predict(input_array)[0]

        return PredictionResponse(predicted_price=round(float(prediction), 2))

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.get("/health")
def health_check():
    return {"status": "healthy", "model_loaded": model is not None}
```

The critical pattern here: the model is loaded once, at module level, when the application starts — not inside the predict_price function. Loading a model from disk on every request would add seconds of latency and unnecessary disk I/O to every single call. This is the single most common mistake in beginner ML API code.

### Serving a Deep Learning Model (PyTorch Example)

```py
# main.py — Serving a PyTorch image classification model
from fastapi import FastAPI, UploadFile, HTTPException
from PIL import Image
import torch
import torchvision.transforms as transforms
import io

app = FastAPI(title="Image Classification API")

# Load model once at startup
model = torch.load("resnet_classifier.pt", map_location="cpu")
model.eval()

CLASS_NAMES = ["cat", "dog", "bird", "fish"]

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

@app.post("/classify")
async def classify_image(file: UploadFile):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    image_bytes = await file.read()

    try:
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid or corrupted image file")

    input_tensor = transform(image).unsqueeze(0)  # Add batch dimension

    with torch.no_grad():
        outputs = model(input_tensor)
        probabilities = torch.softmax(outputs, dim=1)[0]

    predicted_idx = torch.argmax(probabilities).item()

    return {
        "predicted_class": CLASS_NAMES[predicted_idx],
        "confidence": round(probabilities[predicted_idx].item(), 4),
        "all_probabilities": {
            CLASS_NAMES[i]: round(p.item(), 4) for i, p in enumerate(probabilities)
        }
    }
```

Notice async def here — this matters and is covered in the Performance Optimization section below.

### Request Validation with Pydantic

Pydantic is the data validation library FastAPI is built around. Every request body, query parameter, and response can be defined as a Pydantic model, and FastAPI automatically validates incoming data against it before your function ever runs.

### Field-Level Validation

from pydantic import BaseModel, Field, field_validator
from typing import Optional

class LoanApplicationRequest(BaseModel):
    annual_income: float = Field(..., gt=0, description="Annual income in USD, must be positive")
    credit_score: int = Field(..., ge=300, le=850, description="FICO credit score range")
    loan_amount: float = Field(..., gt=0, le=1_000_000)
    employment_years: float = Field(..., ge=0)
    existing_debt: Optional[float] = Field(default=0.0, ge=0)

    @field_validator("loan_amount")
    @classmethod
    def loan_must_be_reasonable_multiple_of_income(cls, v, info):
        # Custom business logic validation beyond simple range checks
        return v

class LoanApplicationResponse(BaseModel):
    approved: bool
    risk_score: float
    max_approved_amount: Optional[float] = None
    reason: Optional[str] = None

If a client sends credit_score: 900 (invalid — above the FICO maximum of 850), FastAPI automatically rejects the request with a 422 Unprocessable Entity response, including a detailed error message explaining exactly which field failed validation and why — before your model ever sees the malformed data. This is a substantial reliability improvement over manually writing if checks throughout your endpoint logic.

from fastapi import FastAPI

app = FastAPI()

@app.post("/loan-decision", response_model=LoanApplicationResponse)
def evaluate_loan(request: LoanApplicationRequest):
    # By the time this function runs, request.credit_score is guaranteed
    # to be an integer between 300 and 850 — no manual validation needed here
    debt_to_income = request.existing_debt / request.annual_income

    risk_score = (
        (850 - request.credit_score) / 550 * 0.4 +
        min(debt_to_income, 1.0) * 0.4 +
        max(0, (1 - request.employment_years / 10)) * 0.2
    )

    approved = risk_score < 0.5 and request.credit_score >= 620

    return LoanApplicationResponse(
        approved=approved,
        risk_score=round(risk_score, 3),
        max_approved_amount=request.annual_income * 3 if approved else None,
        reason=None if approved else "Risk score exceeds acceptable threshold"
    )

### Nested and Complex Validation

```py
from pydantic import BaseModel
from typing import List
from enum import Enum

class ModelType(str, Enum):
    classification = "classification"
    regression = "regression"

class FeatureVector(BaseModel):
    name: str
    value: float

class BatchPredictionRequest(BaseModel):
    model_type: ModelType
    instances: List[FeatureVector]

    class Config:
        json_schema_extra = {
            "example": {
                "model_type": "classification",
                "instances": [
                    {"name": "age", "value": 34},
                    {"name": "income", "value": 75000}
                ]
            }
        }
```

The Config.json_schema_extra block is not decorative — it populates the example shown directly in the auto-generated Swagger documentation, making your API dramatically easier for other engineers to understand and test.

### Background Tasks

Not every ML operation should block the client's response. Logging predictions to a database, sending a notification, or triggering a retraining check are all operations that should happen after the response is already sent back to the user.

```py
from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel
import datetime

app = FastAPI()

def log_prediction_to_database(input_data: dict, prediction: float, timestamp: str):
    """
    Simulates writing to a database or logging system.
    In production this might write to PostgreSQL, a data warehouse,
    or a monitoring system like Evidently AI (Chapter 94).
    """
    print(f"[LOG] {timestamp} | Input: {input_data} | Prediction: {prediction}")
    # db.insert("predictions", {...})

class PredictionInput(BaseModel):
    square_footage: float
    bedrooms: int

@app.post("/predict-and-log")
def predict_with_logging(data: PredictionInput, background_tasks: BackgroundTasks):
    # Simulate a fast prediction
    prediction = data.square_footage * 150 + data.bedrooms * 10000

    # This runs AFTER the response is sent to the client — the client
    # does not wait for the logging operation to complete
    background_tasks.add_task(
        log_prediction_to_database,
        input_data=data.model_dump(),
        prediction=prediction,
        timestamp=datetime.datetime.now().isoformat()
    )

    return {"predicted_price": prediction}
```

When to use background tasks vs a proper task queue: BackgroundTasks runs within the same process as your API and is appropriate for quick, non-critical operations (logging, sending a simple notification). For genuinely long-running work (retraining a model, processing a large batch job, sending thousands of emails), a dedicated task queue like Celery or a managed queue service is the correct architecture — BackgroundTasks is not designed for heavy or failure-sensitive workloads, since a task failure here does not automatically retry and a server restart loses any in-flight background tasks.

### API Authentication

Production ML APIs must never be left open to the public internet without authentication — this exposes both your model (intellectual property, potential for abuse) and your infrastructure (unlimited free compute for anyone who finds the URL).

### API Key Authentication (Simple, Common Pattern)

```py
from fastapi import FastAPI, Security, HTTPException, status
from fastapi.security import APIKeyHeader
import os

app = FastAPI()

API_KEY_HEADER = APIKeyHeader(name="X-API-Key")
VALID_API_KEYS = set(os.environ.get("VALID_API_KEYS", "").split(","))

def verify_api_key(api_key: str = Security(API_KEY_HEADER)):
    if api_key not in VALID_API_KEYS:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing API key"
        )
    return api_key

@app.post("/predict")
def predict(data: dict, api_key: str = Security(verify_api_key)):
    # This code only runs if the API key was valid
    return {"prediction": "result", "authenticated_with": api_key[:8] + "..."}
```

### OAuth2 with JWT (Production-Grade Pattern)

```py
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from datetime import datetime, timedelta

app = FastAPI()

SECRET_KEY = os.environ["JWT_SECRET_KEY"]
ALGORITHM = "HS256"

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def create_access_token(data: dict, expires_delta: timedelta = timedelta(hours=1)):
    to_encode = data.copy()
    to_encode.update({"exp": datetime.utcnow() + expires_delta})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def verify_token(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials"
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        return username
    except JWTError:
        raise credentials_exception

@app.post("/predict")
def predict(data: dict, current_user: str = Depends(verify_token)):
    return {"prediction": "result", "requested_by": current_user}
```

API keys vs OAuth2/JWT: API keys are simple and appropriate for server-to-server communication where a small number of trusted clients need access (internal services, partner integrations). OAuth2/JWT is appropriate when individual end-users authenticate, need different permission levels, or tokens need to expire and be refreshed — the standard for consumer-facing applications with user accounts.

### API Documentation (OpenAPI/Swagger)

One of FastAPI's defining features requires no extra work: every application automatically generates interactive documentation.

```py
from fastapi import FastAPI

app = FastAPI(
    title="Customer Churn Prediction API",
    description="Predicts customer churn probability based on account features. "
                 "Used by the customer success team to prioritize retention outreach.",
    version="2.1.0",
    contact={"name": "ML Platform Team", "email": "ml-team@company.com"}
)

@app.post("/predict", tags=["Predictions"], summary="Predict churn probability")
def predict_churn(customer_id: str, tenure_months: int, monthly_charges: float):
    """
    Predicts the probability that a customer will churn within the next 30 days.

    - **customer_id**: Unique customer identifier
    - **tenure_months**: How long the customer has been active
    - **monthly_charges**: Current monthly subscription charge
    """
    return {"customer_id": customer_id, "churn_probability": 0.23}
```

Running this application and visiting /docs produces a fully interactive Swagger UI where any engineer can read the endpoint description, see example request/response schemas, and even execute test requests directly from the browser — no Postman collection or separate documentation wiki required. Visiting /redoc produces an alternative, more reading-focused documentation layout generated from the exact same code.

Why this matters professionally: in interviews and in real teams, being asked "how do other engineers know how to use your API" is a common and important question. "It's auto-generated from the code and always up to date, at /docs" is a strong, professional answer that beginner-level Flask APIs (which require manually maintained documentation that inevitably goes stale) cannot give as easily.

### Performance Optimization

### Async vs Sync Endpoints

```py
from fastapi import FastAPI
import asyncio
import time

app = FastAPI()

# Sync endpoint — blocks the worker thread during execution
@app.get("/sync-predict")
def sync_predict():
    time.sleep(2)  # Simulates a blocking model inference call
    return {"result": "done"}

# Async endpoint — frees the worker to handle other requests during I/O waits
@app.get("/async-predict")
async def async_predict():
    await asyncio.sleep(2)  # Simulates a non-blocking I/O operation (e.g., calling an external API)
    return {"result": "done"}
```

The rule that trips up most engineers: use async def only when your endpoint performs actual await-able I/O (calling an external API, an async database driver, async file I/O). If your model inference itself is CPU-bound (most scikit-learn, XGBoost, and even most PyTorch/TensorFlow inference calls), using async def without actually awaiting anything provides no benefit and can even hurt performance, because it still blocks FastAPI's single event loop during that CPU-bound computation. For CPU-bound inference, either use a regular def (FastAPI automatically runs sync functions in a separate thread pool, preventing them from blocking the event loop) or explicitly offload to a process pool for genuinely heavy computation.

```py
from fastapi import FastAPI
from concurrent.futures import ProcessPoolExecutor
import asyncio

app = FastAPI()
process_pool = ProcessPoolExecutor(max_workers=4)

def cpu_heavy_inference(data):
    # Genuinely CPU-bound model inference
    import time
    time.sleep(1)  # Simulating heavy computation
    return {"result": "computed"}

@app.post("/heavy-predict")
async def heavy_predict(data: dict):
    loop = asyncio.get_event_loop()
    # Offload CPU-bound work to a separate process, keeping the event loop free
    result = await loop.run_in_executor(process_pool, cpu_heavy_inference, data)
    return result
```

### Batching Requests for Throughput

```py
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

app = FastAPI()

class BatchRequest(BaseModel):
    instances: List[List[float]]

@app.post("/predict-batch")
def predict_batch(request: BatchRequest):
    """
    Batching multiple predictions into a single model call is dramatically
    more efficient than N separate API calls, since it amortizes model
    overhead and leverages vectorized computation (especially important for GPU-served models).
    """
    import numpy as np
    input_array = np.array(request.instances)
    predictions = model.predict(input_array)  # Single vectorized call, not a loop
    return {"predictions": predictions.tolist()}
```

### Additional Production Optimization Techniques

### Common Mistakes

Loading the model inside the endpoint function instead of at startup. This adds seconds of unnecessary latency to every single request and is the most common beginner mistake in ML API code.

Using async def for CPU-bound model inference without offloading to a thread/process pool. This blocks FastAPI's event loop and can make the API less responsive under concurrent load than a plain def endpoint would have been.

Not validating input ranges that matter for model correctness. A model trained on ages 0-120 receiving an input of age: -5 or age: 9999 will produce a nonsensical prediction rather than an error — Pydantic's Field(ge=0, le=120) constraints prevent this at the API boundary.

Returning raw model outputs without a defined response_model. This makes the API's contract implicit and undocumented, breaking client integrations silently if internal output format ever changes, and prevents automatic Swagger documentation of the response shape.

Exposing an unauthenticated ML API to the public internet. Even a "just for internal testing" API left open, especially with a memorable URL, is commonly discovered and abused for free compute or model extraction attempts.

Ignoring error handling around model inference. An unexpected input shape, a corrupted file upload, or an out-of-memory condition should return a clean, informative HTTP error (400/422/500) rather than crashing the entire worker process and taking down the service for all users.

### Interview Questions

### Beginner Level

Why should a machine learning model be loaded once at application startup rather than inside each request handler?

Loading a model from disk (especially deep learning models with large weight files) takes measurable time — potentially hundreds of milliseconds to several seconds. If this happens inside the request handler, every single API call incurs this loading cost repeatedly, making the API unacceptably slow and wasting significant compute resources. Loading the model once at module level or during application startup ensures it is loaded exactly once and reused across all subsequent requests.

What does Pydantic do in a FastAPI application, and why is it useful for ML APIs specifically?

Pydantic defines data models with type annotations and validation rules, and FastAPI uses these models to automatically validate, parse, and document incoming requests and outgoing responses. For ML APIs specifically, this is valuable because models are often sensitive to malformed or out-of-range inputs (e.g., negative ages, credit scores outside a valid range) that would otherwise produce silently incorrect predictions; Pydantic catches these issues at the API boundary before they ever reach the model.

What is the purpose of the /docs endpoint that FastAPI generates automatically?

FastAPI automatically generates an interactive Swagger UI at /docs (and a ReDoc alternative at /redoc) based on the type annotations and docstrings in your code. This provides other engineers, frontend developers, and API consumers with always-up-to-date, interactive documentation showing exactly what each endpoint expects and returns, without requiring separately maintained documentation that can become outdated.

### Intermediate Level

Explain when using async def for an endpoint actually improves performance, and when it provides no benefit or can hurt performance.

```py
async def improves performance specifically when the endpoint performs I/O-bound operations that are properly awaited, such as calling an external API, querying an async-compatible database, or reading a file asynchronously — during the await, the event loop is freed to handle other incoming requests concurrently. If the endpoint instead performs CPU-bound work, such as running inference with a typical scikit-learn or PyTorch model synchronously, marking it async def provides no benefit, because there is no await point releasing control back to the event loop; the CPU-bound computation still blocks the entire event loop, potentially making the API less responsive under concurrent load than a plain synchronous def endpoint, which FastAPI automatically runs in a separate thread pool.
```

What is the difference between using BackgroundTasks and a dedicated task queue like Celery, and when would you choose each?

BackgroundTasks runs additional work within the same process as the API request, after the response has already been returned to the client — it is lightweight and simple but not designed for heavy, long-running, or failure-sensitive work, since a server restart or crash loses any in-flight background tasks with no automatic retry mechanism. A dedicated task queue like Celery runs tasks in separate worker processes (potentially on separate machines), backed by a persistent message broker, providing retry logic, task result tracking, and scalability independent of the API server. BackgroundTasks is appropriate for quick, non-critical operations like logging a prediction; Celery or a similar queue is appropriate for genuinely long-running or business-critical asynchronous work like retraining a model or processing a large batch job.

Why is batching predictions into a single API call generally more efficient than sending many individual requests, and what are the tradeoffs?

Batching amortizes fixed per-request overhead (network round-trip, model invocation setup, especially GPU kernel launch overhead) across many instances processed in a single vectorized model call, dramatically improving throughput compared to invoking the model separately for each instance. The tradeoff is increased latency for any individual instance within the batch (since it must wait for the full batch to be assembled and processed together) and increased complexity in the client, which must aggregate multiple items before calling the API — this is a classic throughput-versus-latency tradeoff that should be tuned based on whether the application prioritizes fast individual responses or high overall request volume.

### Advanced Level

Design an authentication and rate-limiting strategy for a public-facing ML API serving a paid product with multiple pricing tiers, and explain the reasoning behind your choices.

A production design would use OAuth2 with JWT tokens (or API keys tied to account records) to authenticate each request and identify the calling account, since this supports individual user-level tracking, token expiration, and straightforward revocation. Each account's tier (free, pro, enterprise) would be looked up (typically from a cached record, to avoid a database round-trip on every request) and used to apply tier-appropriate rate limiting, implemented either at the API gateway/reverse proxy level (e.g., using Nginx rate limiting or a dedicated API gateway service) for efficiency, or within the FastAPI application using a Redis-backed sliding window counter for more fine-grained, business-logic-aware limits (e.g., differentiating expensive endpoints from cheap ones). Usage should be logged asynchronously via BackgroundTasks or a proper event stream for billing and analytics purposes, without adding latency to the actual prediction response, and clear, standard rate-limit response headers (X-RateLimit-Remaining, Retry-After) should be returned so client applications can handle throttling gracefully rather than simply failing.

Discuss the architectural tradeoffs between scaling an ML inference API horizontally (more replicas behind a load balancer) versus vertically (larger machines/more GPU memory per instance), and how model characteristics influence this decision.

Horizontal scaling (running multiple identical replicas of the FastAPI service behind a load balancer, as in Chapter 89's Kubernetes deployment pattern) improves fault tolerance (one replica failing does not take down the service) and generally scales more cost-effectively for stateless inference workloads, since replicas can be added or removed elastically based on traffic, and works particularly well when the model fits comfortably on standard hardware and the bottleneck is request volume rather than per-request compute. Vertical scaling (larger GPU memory, more powerful accelerators per instance) becomes necessary when the model itself is large enough that it cannot fit or run efficiently on smaller hardware regardless of how many replicas are deployed — for example, serving a large language model that requires substantial GPU memory just to hold its weights, where the constraint is per-instance capability, not just aggregate throughput. In practice, production LLM serving systems (see Chapter 95: LLMOps, covering vLLM and TGI) often combine both: appropriately powerful individual instances (vertical) that are then replicated and load-balanced (horizontal) to handle both the model's inherent resource requirements and overall traffic volume.

### Practical Exercises

Exercise 1: Convert a scikit-learn model you have trained in a previous chapter into a FastAPI service with a /predict endpoint, full Pydantic input validation with appropriate field constraints, and a /health endpoint.

Exercise 2: Add API key authentication to your Exercise 1 service, and write a test client script that demonstrates both a successful authenticated request and a rejected unauthenticated request.

Exercise 3: Add a /predict-batch endpoint that accepts a list of instances and returns a list of predictions, and benchmark its throughput against calling /predict in a loop for the same total number of instances.

Exercise 4: Implement a background task that logs every prediction (input, output, timestamp) to a local SQLite database, and write a separate /predictions/recent endpoint that returns the last 10 logged predictions.

Exercise 5: Investigate your service's /docs endpoint, add tags, summary, and docstring descriptions to each endpoint, and take note of how the generated documentation improves.

### Mini Project: Production-Grade Sentiment Analysis Serving API

```py
# sentiment_api.py
# A production-structured FastAPI service serving a HuggingFace sentiment model
# Demonstrates model loading, validation, auth, background logging, and batching together

from fastapi import FastAPI, HTTPException, Security, BackgroundTasks, status
from fastapi.security import APIKeyHeader
from pydantic import BaseModel, Field
from typing import List
from contextlib import asynccontextmanager
from transformers import pipeline
import datetime
import os
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("sentiment_api")

VALID_API_KEYS = set(os.environ.get("VALID_API_KEYS", "demo-key-12345").split(","))
API_KEY_HEADER = APIKeyHeader(name="X-API-Key")

ml_models = {}

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: load the model once
    logger.info("Loading sentiment model...")
    ml_models["sentiment"] = pipeline(
        "sentiment-analysis",
        model="distilbert-base-uncased-finetuned-sst-2-english"
    )
    logger.info("Model loaded successfully.")
    yield
    # Shutdown: cleanup
    ml_models.clear()
    logger.info("Model unloaded.")

app = FastAPI(
    title="Sentiment Analysis Service",
    description="Production sentiment classification API with authentication and logging",
    version="1.0.0",
    lifespan=lifespan
)

class SentimentRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=2000)

class SentimentResponse(BaseModel):
    text: str
    label: str
    confidence: float

class BatchSentimentRequest(BaseModel):
    texts: List[str] = Field(..., min_length=1, max_length=100)

def verify_api_key(api_key: str = Security(API_KEY_HEADER)):
    if api_key not in VALID_API_KEYS:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing API key"
        )
    return api_key

def log_request(text: str, label: str, confidence: float):
    """Background logging — does not delay the API response"""
    timestamp = datetime.datetime.now().isoformat()
    logger.info(f"[{timestamp}] Prediction logged | label={label} | confidence={confidence:.4f}")

@app.post("/predict", response_model=SentimentResponse, tags=["Predictions"])
def predict_sentiment(
    request: SentimentRequest,
    background_tasks: BackgroundTasks,
    api_key: str = Security(verify_api_key)
):
    """Classifies the sentiment of a single piece of text as POSITIVE or NEGATIVE."""
    try:
        result = ml_models["sentiment"](request.text)[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Inference failed: {str(e)}")

    background_tasks.add_task(log_request, request.text, result["label"], result["score"])

    return SentimentResponse(
        text=request.text,
        label=result["label"],
        confidence=round(result["score"], 4)
    )

@app.post("/predict-batch", response_model=List[SentimentResponse], tags=["Predictions"])
def predict_sentiment_batch(
    request: BatchSentimentRequest,
    api_key: str = Security(verify_api_key)
):
    """Classifies sentiment for up to 100 texts in a single efficient batched call."""
    try:
        results = ml_models["sentiment"](request.texts, truncation=True, batch_size=16)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Batch inference failed: {str(e)}")

    return [
        SentimentResponse(text=text, label=r["label"], confidence=round(r["score"], 4))
        for text, r in zip(request.texts, results)
    ]

@app.get("/health", tags=["Monitoring"])
def health_check():
    return {
        "status": "healthy",
        "model_loaded": "sentiment" in ml_models
    }

# Run with: uvicorn sentiment_api:app --host 0.0.0.0 --port 8000 --workers 2
```

What this project teaches:

- The lifespan context manager pattern for proper startup/shutdown model loading (the modern replacement for deprecated @app.on_event)

- Combining authentication, validation, batching, and background logging into a single cohesive, production-structured service

- Realistic project shape that mirrors what you would actually be asked to build or extend in an AI/ML engineering interview or take-home assignment

### Chapter Summary

- FastAPI is the standard framework for ML model serving due to native async support, built-in Pydantic validation, and automatic interactive documentation

- Always load models once at application startup (via module-level code or the lifespan event handler), never inside request handlers

- Pydantic models enforce data contracts, catching invalid inputs at the API boundary before they reach the model and corrupt predictions

- BackgroundTasks handles lightweight post-response work (logging); genuinely heavy or critical async work belongs in a dedicated task queue like Celery

- API authentication (API keys for service-to-service, OAuth2/JWT for user-facing apps) is mandatory for any production ML API

- FastAPI's automatic /docs and /redoc endpoints eliminate the need for separately maintained API documentation

- async def only benefits I/O-bound operations with genuine await points; CPU-bound inference should use plain def or explicit process pool offloading

- Batching predictions improves throughput significantly at the cost of per-instance latency — a deliberate architectural tradeoff, not a free win

### Cheat Sheet

```py
# Minimal ML serving pattern
from fastapi import FastAPI
from pydantic import BaseModel
import joblib

app = FastAPI()
model = joblib.load("model.pkl")   # Load once, at module level

class Input(BaseModel):
    feature_1: float
    feature_2: int

@app.post("/predict")
def predict(data: Input):
    return {"prediction": model.predict([[data.feature_1, data.feature_2]])[0]}

# Startup/shutdown model loading (modern pattern)
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    ml_models["model"] = load_my_model()
    yield
    ml_models.clear()

app = FastAPI(lifespan=lifespan)

# API key auth
from fastapi.security import APIKeyHeader
from fastapi import Security, HTTPException

api_key_header = APIKeyHeader(name="X-API-Key")
def verify_key(key: str = Security(api_key_header)):
    if key not in VALID_KEYS:
        raise HTTPException(status_code=401, detail="Invalid API key")

# Background task
from fastapi import BackgroundTasks

@app.post("/predict")
def predict(data: Input, background_tasks: BackgroundTasks):
    background_tasks.add_task(log_to_db, data)
    return {"result": "..."}

# Run the server
# uvicorn main:app --reload                  (development)
# uvicorn main:app --host 0.0.0.0 --workers 4 (production, multi-core)
```

### Revision Notes

- Load models at startup (module-level or lifespan), never per-request

- Pydantic BaseModel + Field(...) constraints validate requests before they reach the model

- response_model documents and enforces the response contract

- BackgroundTasks = lightweight, in-process, post-response work; Celery = heavy, persistent, retryable async work

- API key header (APIKeyHeader) for service-to-service auth; OAuth2 + JWT for user-facing auth with expiry

- /docs (Swagger) and /redoc are automatic — no separate documentation needed

- async def only helps with genuine await-ed I/O; CPU-bound work should stay def or use a process pool

- Batching = higher throughput, higher per-instance latency — a deliberate tradeoff

### Further Reading

- FastAPI Official Documentation: https://fastapi.tiangolo.com

- Pydantic Documentation: https://docs.pydantic.dev

- Uvicorn ASGI Server Documentation: https://www.uvicorn.org

- FastAPI Lifespan Events: https://fastapi.tiangolo.com/advanced/events/

- Full Stack FastAPI Template (production reference architecture): https://github.com/tiangolo/full-stack-fastapi-template

### Assignment

Build a Multi-Model Serving Gateway:

- Serve at least two different models (e.g., a scikit-learn classifier and a HuggingFace sentiment pipeline) from a single FastAPI application, each behind its own endpoint

- Use the lifespan pattern to load both models once at startup

- Implement tiered API key authentication: some keys can access only Model A, others can access both models (hint: store key-to-permission mappings and check them in your dependency function)

- Add request logging via BackgroundTasks that records which model was called, by which key, and the latency of each request

- Add a /metrics endpoint that returns aggregate statistics from your logged requests (total requests per model, average latency per model)

- Fully document your API using FastAPI's tags, summary, and docstring features, and include a screenshot of your generated /docs page in your project README

CHECKPOINT: Current Position: Part 12 → Chapter 90 Complete Next: Part 12 → Chapter 91: Building ML Demos (Streamlit & Gradio)

Type "Continue" to proceed to Chapter 91.

================================================

