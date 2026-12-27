---
lesson_id: AIML-ENGINEER-CH08-L05
title: "Building ML Demos (Streamlit & Gradio)"
chapter_id: AIML-ENGINEER-CH08
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 23
order: 5
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-89-building-ml-demos-streamlit-gradio"
---

**Summary.** ================================================
**Prerequisites.** None recorded.

---

# Building ML Demos (Streamlit & Gradio)

================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Build interactive ML dashboards and demos using Streamlit

- Understand Streamlit's execution model and state management

- Build model demo interfaces using Gradio's component system

- Use Gradio's Blocks API for custom, multi-step layouts

- Deploy demos to HuggingFace Spaces for free public hosting

- Choose correctly between Streamlit, Gradio, and a full FastAPI service based on the use case

### Introduction

Not every ML deliverable needs to be a production API guarded by authentication and served behind a load balancer. Very often, what a stakeholder, hiring manager, or teammate actually needs is a quick, visual, interactive way to try a model — upload an image and see the classification, type a sentence and see the sentiment, adjust a few sliders and watch a prediction update in real time.

Streamlit and Gradio exist precisely for this gap between "a Jupyter notebook only I can run" and "a fully engineered production API." Both let you turn a model into a shareable, interactive web application in under an hour, using only Python — no HTML, CSS, or JavaScript required. Nearly every AI/ML portfolio project benefits from having one of these as its public-facing demo, and HuggingFace Spaces gives you free hosting for exactly this purpose.

This chapter builds fluency in both frameworks and gives you a clear decision rule for when to reach for each — and when to reach for FastAPI instead.

### Streamlit for ML Apps

Streamlit's core idea is radical simplicity: you write a linear Python script, and Streamlit re-runs the entire script from top to bottom every time the user interacts with any widget, automatically updating the rendered page.

### The Execution Model

```py
import streamlit as st

st.title("How Streamlit Executes")

name = st.text_input("Enter your name")
# The moment the user types here and the app re-runs,
# EVERYTHING below this line executes again from scratch

if name:
    st.write(f"Hello, {name}!")

slider_value = st.slider("Pick a number", 0, 100, 50)
st.write(f"You picked: {slider_value}")
```

Every widget interaction — typing, sliding, clicking a button — triggers a full script re-run. This is a fundamentally different mental model than traditional web development (no explicit event handlers or callback wiring), and it is precisely what makes Streamlit so fast to write, at the cost of requiring some discipline around expensive operations (covered in the caching section below).

### Building a Complete Model Demo

```py
# iris_classifier_app.py
import streamlit as st
import numpy as np
import joblib

st.set_page_config(page_title="Iris Species Classifier", page_icon="🌸")

@st.cache_resource
def load_model():
    return joblib.load("iris_model.pkl")

model = load_model()

st.title("🌸 Iris Species Classifier")
st.write("Adjust the measurements below to predict the iris species.")

col1, col2 = st.columns(2)

with col1:
    sepal_length = st.slider("Sepal Length (cm)", 4.0, 8.0, 5.4)
    sepal_width = st.slider("Sepal Width (cm)", 2.0, 4.5, 3.4)

with col2:
    petal_length = st.slider("Petal Length (cm)", 1.0, 7.0, 1.3)
    petal_width = st.slider("Petal Width (cm)", 0.1, 2.5, 0.2)

if st.button("Predict Species", type="primary"):
    features = np.array([[sepal_length, sepal_width, petal_length, petal_width]])
    prediction = model.predict(features)[0]
    probabilities = model.predict_proba(features)[0]

    st.success(f"Predicted species: **{prediction}**")

    st.subheader("Prediction Confidence")
    for species, prob in zip(model.classes_, probabilities):
        st.write(f"{species}")
        st.progress(float(prob))
        st.caption(f"{prob:.1%}")
```

### Layout Components

```py
import streamlit as st
import pandas as pd
import numpy as np

# Sidebar — great for filters and configuration that shouldn't clutter the main view
with st.sidebar:
    st.header("Settings")
    model_choice = st.selectbox("Model", ["Random Forest", "XGBoost", "Neural Network"])
    threshold = st.slider("Confidence Threshold", 0.0, 1.0, 0.5)

# Tabs — organize related but distinct views
tab1, tab2, tab3 = st.tabs(["Predictions", "Model Metrics", "Raw Data"])

with tab1:
    st.write("Prediction interface goes here")

with tab2:
    col1, col2, col3 = st.columns(3)
    col1.metric("Accuracy", "94.2%", "+1.2%")
    col2.metric("Precision", "91.8%", "-0.3%")
    col3.metric("Recall", "89.5%", "+2.1%")

with tab3:
    sample_data = pd.DataFrame(np.random.randn(20, 3), columns=["A", "B", "C"])
    st.dataframe(sample_data, use_container_width=True)

# Expanders — hide detailed/optional content by default
with st.expander("See technical details"):
    st.write("Model trained on 50,000 samples using 5-fold cross-validation.")
```

### Session State (Persisting Data Across Re-runs)

Because Streamlit re-runs the entire script on every interaction, any plain Python variable resets every time. st.session_state is Streamlit's mechanism for values that must persist across re-runs — chat history, accumulated results, multi-step form data.

```py
import streamlit as st

if "chat_history" not in st.session_state:
    st.session_state.chat_history = []

if "prediction_count" not in st.session_state:
    st.session_state.prediction_count = 0

user_message = st.chat_input("Type a message")

if user_message:
    st.session_state.chat_history.append(user_message)
    st.session_state.prediction_count += 1

st.write(f"Total messages sent: {st.session_state.prediction_count}")

for message in st.session_state.chat_history:
    st.chat_message("user").write(message)
```

### Caching for Performance

```py
import streamlit as st
import time

# @st.cache_resource — for objects that should be created ONCE and reused
# (models, database connections, ML pipelines)
@st.cache_resource
def load_model():
    print("Loading model... (this should only print once)")
    time.sleep(3)  # Simulates expensive model loading
    return "loaded_model_object"

# @st.cache_data — for data/computations that depend on input arguments
# (results are cached per unique combination of arguments)
@st.cache_data
def expensive_computation(x, y):
    time.sleep(2)  # Simulates a slow computation
    return x + y

model = load_model()          # Fast after the first run, regardless of other interactions
result = expensive_computation(3, 4)   # Cached; re-runs only if x or y change
```

The rule: use @st.cache_resource for things you create once and reuse (models, DB connections — objects, not serializable data). Use @st.cache_data for functions that return data based on their inputs (dataframes, computed results — anything that should be recomputed only when inputs actually change). Getting this wrong is the single most common Streamlit performance mistake — forgetting to cache model loading means your "instant slider update" demo silently reloads a 500MB model on every single interaction.

### Gradio for Model Demos

Where Streamlit thinks in terms of "a script that builds a page," Gradio thinks in terms of "a function that becomes an interface." Gradio is specifically optimized for the single most common ML demo pattern: take some input, run a model, show the output.

### The Core Gradio Pattern

```py
import gradio as gr
from transformers import pipeline

sentiment_model = pipeline("sentiment-analysis")

def classify_sentiment(text):
    result = sentiment_model(text)[0]
    return f"{result['label']} (confidence: {result['score']:.2%})"

demo = gr.Interface(
    fn=classify_sentiment,
    inputs=gr.Textbox(label="Enter text", placeholder="Type something..."),
    outputs=gr.Textbox(label="Sentiment"),
    title="Sentiment Analyzer",
    description="Enter any text to analyze its sentiment using DistilBERT.",
    examples=[
        ["I absolutely love this product!"],
        ["This was a complete waste of money."],
        ["It's okay, nothing special."]
    ]
)

demo.launch()
```

Three lines conceptually define the entire application: a function (fn), its expected inputs, and its expected outputs. Gradio automatically builds an appropriate UI component for each input/output type, handles the plumbing, and serves it as a web app — including a shareable public URL if demo.launch(share=True) is used.

### Image and File-Based Demos

```py
import gradio as gr
from PIL import Image
import torch
from torchvision import transforms, models

model = models.resnet18(pretrained=True)
model.eval()

transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

with open("imagenet_classes.txt") as f:
    labels = [line.strip() for line in f.readlines()]

def classify_image(image):
    input_tensor = transform(image).unsqueeze(0)
    with torch.no_grad():
        outputs = model(input_tensor)
    probabilities = torch.nn.functional.softmax(outputs[0], dim=0)
    top5_prob, top5_idx = torch.topk(probabilities, 5)

    return {labels[idx]: float(prob) for prob, idx in zip(top5_prob, top5_idx)}

demo = gr.Interface(
    fn=classify_image,
    inputs=gr.Image(type="pil", label="Upload an image"),
    outputs=gr.Label(num_top_classes=5, label="Top 5 Predictions"),
    title="Image Classifier (ResNet-18)",
    examples=["sample_cat.jpg", "sample_dog.jpg"]
)

demo.launch()
```

```py
gr.Label automatically renders a dictionary of {class_name: probability} as a clean, sorted bar-style display — a purpose-built component for exactly this common ML output pattern, something that would require manual formatting work in Streamlit.
```

### Gradio Blocks API

gr.Interface handles the common "one function, one set of inputs, one set of outputs" case elegantly, but real demos often need multiple steps, conditional visibility, or custom layouts. The Blocks API provides this flexibility while remaining declarative.

```py
import gradio as gr
from transformers import pipeline

summarizer = pipeline("summarization", model="facebook/bart-large-cnn")
sentiment_model = pipeline("sentiment-analysis")

def summarize_text(text, max_length):
    if not text.strip():
        return "Please enter some text."
    result = summarizer(text, max_length=max_length, min_length=10, do_sample=False)
    return result[0]["summary_text"]

def analyze_sentiment(text):
    if not text.strip():
        return "N/A"
    result = sentiment_model(text)[0]
    return f"{result['label']} ({result['score']:.2%})"

with gr.Blocks(title="Document Analysis Toolkit") as demo:
    gr.Markdown("# 📄 Document Analysis Toolkit")
    gr.Markdown("Summarize documents and analyze their sentiment in one place.")

    with gr.Row():
        with gr.Column(scale=2):
            text_input = gr.Textbox(
                label="Document Text",
                placeholder="Paste your document here...",
                lines=10
            )
            max_length_slider = gr.Slider(
                minimum=20, maximum=200, value=100, step=10,
                label="Maximum Summary Length"
            )

            with gr.Row():
                summarize_btn = gr.Button("Summarize", variant="primary")
                sentiment_btn = gr.Button("Analyze Sentiment")

        with gr.Column(scale=1):
            summary_output = gr.Textbox(label="Summary", lines=5)
            sentiment_output = gr.Textbox(label="Overall Sentiment")

    # Wiring: connect button clicks to functions and specify inputs/outputs explicitly
    summarize_btn.click(
        fn=summarize_text,
        inputs=[text_input, max_length_slider],
        outputs=summary_output
    )

    sentiment_btn.click(
        fn=analyze_sentiment,
        inputs=text_input,
        outputs=sentiment_output
    )

demo.launch()
```

### Conditional Visibility and Multi-Step Flows

```py
import gradio as gr

def show_relevant_fields(task_type):
    """Dynamically show/hide inputs based on a selection — not possible with gr.Interface alone"""
    if task_type == "Classification":
        return gr.update(visible=True), gr.update(visible=False)
    else:
        return gr.update(visible=False), gr.update(visible=True)

with gr.Blocks() as demo:
    task_dropdown = gr.Radio(["Classification", "Regression"], label="Task Type", value="Classification")

    classification_options = gr.Dropdown(["binary", "multiclass"], label="Classification Type", visible=True)
    regression_options = gr.Slider(1, 10, label="Polynomial Degree", visible=False)

    task_dropdown.change(
        fn=show_relevant_fields,
        inputs=task_dropdown,
        outputs=[classification_options, regression_options]
    )

demo.launch()
```

This event-driven, explicit wiring (component.click(), component.change()) is what separates Blocks from gr.Interface — it is more verbose but unlocks arbitrary layouts, multi-function apps, and dynamic UI behavior.

### Deploying to HuggingFace Spaces

HuggingFace Spaces provides free hosting specifically built for Streamlit and Gradio apps — the standard place to host portfolio ML demos in 2026.

### Deployment Steps

```py
# 1. Create a new Space at huggingface.co/new-space
#    Choose SDK: "Gradio" or "Streamlit"
#    Choose visibility: Public (for portfolio) or Private

# 2. Clone the Space repository locally
git clone https://huggingface.co/spaces/your-username/your-space-name
cd your-space-name

# 3. Add your application file
# For Gradio: the entry file MUST be named app.py
# For Streamlit: also app.py by convention

# 4. Add a requirements.txt listing all dependencies
echo "gradio
transformers
torch
Pillow" > requirements.txt

# 5. Commit and push — HuggingFace automatically builds and deploys
git add .
git commit -m "Initial deployment"
git push
```

### Space Configuration (README.md Header)

Every Space requires YAML frontmatter at the top of its README.md that configures the build:

---
title: Sentiment Analyzer Demo
emoji: 😊
colorFrom: blue
colorTo: purple
sdk: gradio
sdk_version: "4.36.0"
app_file: app.py
pinned: false
---

### Handling Larger Models and GPU Needs

```py
# app.py — requesting GPU hardware for a Space (configured in Space settings, not code)
# Free tier: CPU basic (2 vCPU, 16GB RAM) — sufficient for most classical ML and small transformer demos
# Paid tiers: T4 small/medium, A10G, A100 — needed for larger LLMs or real-time video/image models

import gradio as gr
import torch

print(f"CUDA available: {torch.cuda.is_available()}")  # Verify GPU hardware is actually active

# For large models, consider quantization (Chapter 82) to fit within Space memory limits
```

Free tier is genuinely sufficient for the overwhelming majority of portfolio demos — sentiment analysis, small classification models, NER, and even moderately sized image classifiers run comfortably on the free CPU tier. Reserve paid GPU tiers for demos specifically showcasing large generative models or real-time inference speed.

### Streamlit vs Gradio vs FastAPI: The Decision Framework

The professional decision rule:

- Building a demo to showcase a model or let non-technical people try it interactively → Gradio (fastest) or Streamlit (if you need multi-page/dashboard-style organization)

- Building a data exploration tool, an internal analytics dashboard, or anything with multiple views and filters → Streamlit

- Building something another application, mobile app, or engineering team will call programmatically in production → FastAPI (Chapter 90) — never Streamlit or Gradio for this purpose, as neither is designed as a robust, high-throughput, authenticated backend API layer

A common and effective real-world pattern: build the actual model-serving logic as a FastAPI backend, then build a thin Streamlit or Gradio frontend that calls that FastAPI backend — giving you both a professional API and a friendly demo, without duplicating model-loading logic in two places.

### Common Mistakes

Forgetting to cache model loading in Streamlit. Without @st.cache_resource, a model reloads from disk on every single widget interaction, making an otherwise fast demo feel painfully slow.

Using gr.Interface when the app genuinely needs multiple steps or conditional layout. gr.Interface is intentionally simple; forcing a multi-stage workflow into it produces awkward, hard-to-maintain code — switch to the Blocks API once you need more than one connected step.

Deploying a Streamlit/Gradio demo as if it were a production API. These frameworks are not designed for high-concurrency, authenticated, SLA-backed serving; using them as a backend for a real product (rather than a demo or internal tool) will surface reliability and scaling problems.

Not setting app_file correctly, or naming the entry file something other than app.py, in a HuggingFace Space. This is the most common cause of a Space failing to build — always verify the app_file field in the YAML header matches your actual filename.

Exposing sensitive data or unrestricted compute through a public demo with no rate limiting. A public Gradio/Streamlit demo that calls an expensive model (or a paid LLM API) with no usage limits can result in unexpectedly large bills if it goes viral or gets scraped.

### Interview Questions

### Beginner Level

What is the fundamental execution model difference between Streamlit and a traditional web framework?

Streamlit re-runs the entire Python script from top to bottom every time a user interacts with any widget on the page, rather than using explicit event handlers or callbacks tied to specific UI elements. This makes writing simple, linear apps extremely fast, but requires deliberate use of caching (st.cache_data, st.cache_resource) and st.session_state to avoid redundant expensive computation and to persist data across these re-runs.

What is the difference between gr.Interface and Gradio's Blocks API?

gr.Interface provides a simple, opinionated way to build a demo around a single function with defined inputs and outputs, ideal for the common "one input, one output" ML demo pattern. The Blocks API is a more flexible, lower-level way to compose custom layouts with multiple components, buttons, and explicit event wiring, needed when a demo requires multiple steps, conditional visibility, or several interconnected functions.

Why would you deploy an ML demo to HuggingFace Spaces rather than building a FastAPI service for it?

HuggingFace Spaces provides free, purpose-built hosting specifically for Streamlit and Gradio applications, requiring no server management, infrastructure setup, or deployment pipeline — you push code to a Space repository and it automatically builds and serves the app. This is ideal for portfolio demos and quick model showcases, whereas building and hosting a FastAPI service requires more setup and is intended for a different purpose: serving models to other software in production, not providing an interactive demo interface for humans.

### Intermediate Level

Explain the difference between @st.cache_data and @st.cache_resource in Streamlit, and give an example of when using the wrong one would cause a problem.

@st.cache_resource is intended for objects that should be created once and reused across all users and re-runs, such as a loaded ML model or a database connection — these are typically non-serializable, shared objects. @st.cache_data is intended for functions that return data (dataframes, computed values, API responses) and caches results based on the specific combination of input arguments, re-computing only when those inputs change. Using @st.cache_data on a model-loading function can cause errors or unexpected behavior since Streamlit attempts to hash and serialize the return value to manage the cache, which fails or behaves oddly for complex model objects; using @st.cache_resource on a function that should vary its output based on changing input data would incorrectly return the same cached result regardless of new inputs.

Why is it considered an anti-pattern to use a Gradio or Streamlit application as the backend serving layer for a real product used by other applications?

Gradio and Streamlit are designed around the priority of rapid, interactive, human-facing UI development, not around the priorities that matter for production backend serving: high-concurrency request handling, fine-grained authentication and authorization, strict request/response schema validation and versioning, and predictable low-latency performance under heavy programmatic load. They lack the request validation rigor, authentication ecosystem, and performance characteristics that a framework like FastAPI provides specifically for serving other software reliably at scale, making them appropriate for demos and internal tools but not for production API backends.

Describe a real-world architecture where both FastAPI and Gradio/Streamlit are used together, and explain the benefit of this separation.

A common architecture serves the actual model through a FastAPI backend, handling authentication, validation, batching, and logging as covered in Chapter 90, while a separate, thin Gradio or Streamlit frontend calls this FastAPI backend's endpoints (rather than loading the model directly) to provide a friendly, interactive demo interface. This separation means the model-serving logic exists in exactly one place (avoiding duplicated loading code and potential inconsistency between "demo" and "production" versions of the model), the FastAPI backend can be scaled, secured, and monitored independently and reused by other consumers (mobile apps, other services), and the demo frontend remains simple and disposable, easily rebuilt or replaced without touching the underlying serving infrastructure.

### Advanced Level

Discuss the tradeoffs of Streamlit's "re-run everything" execution model at scale, particularly for demos handling expensive multi-step pipelines, and how st.session_state combined with strategic caching mitigates this.

Because Streamlit re-executes the entire script on every single widget interaction, a naively written multi-step pipeline (e.g., load data → preprocess → run model → post-process → visualize) would redundantly repeat every prior step even when only a downstream widget (like a visualization option) changed, causing unacceptable latency as pipeline complexity grows. Strategic use of @st.cache_data at each expensive step boundary (keyed on the actual inputs to that step) ensures that only steps whose inputs actually changed are recomputed, effectively converting the "re-run everything" model into an implicit, cache-backed computation graph. st.session_state further mitigates this by allowing expensive intermediate results (or multi-step wizard progress) to be explicitly stored and referenced across re-runs rather than relying solely on function-level caching, which is particularly important for stateful flows like multi-turn chat interfaces or multi-step forms where the "current step" itself is state that must persist independent of any single function's cached return value.

Design a strategy for demoing a large, expensive-to-run generative model (e.g., a fine-tuned LLM or diffusion model) on HuggingFace Spaces' free CPU tier, given that the model may not run at acceptable latency without a GPU.

Given free-tier CPU-only constraints, several complementary strategies apply: first, use a meaningfully smaller or quantized version of the model (Chapter 82's LoRA/QLoRA techniques, or post-training quantization to int8/int4) specifically for the demo, since demo audiences typically care about showcasing capability and interaction pattern rather than achieving maximum possible model quality; second, consider hosting the actual model inference on a separate, appropriately resourced backend (a paid GPU endpoint, a serverless GPU provider, or an API-based model) and have the Gradio/Streamlit Space act purely as a thin, free-tier frontend that calls this backend over the network, decoupling the demo's hosting cost from the model's compute requirements entirely; third, if self-contained CPU-only operation is required, apply aggressive caching of common/example inputs (so that the showcased examples in the demo respond instantly even if arbitrary new inputs are slower) and set clear user expectations (a visible "this may take 30-60 seconds on free CPU hardware" message) rather than presenting an unbounded, unexplained wait as if it were a bug.

### Practical Exercises

Exercise 1: Build a Streamlit app for a classification model of your choice with at least 3 input widgets (sliders, dropdowns, or text inputs), proper @st.cache_resource model loading, and a results section showing prediction confidence.

Exercise 2: Build the same model as a Gradio gr.Interface demo, then convert it into a Blocks-based layout that adds a second feature (e.g., a "compare to a second set of inputs" button).

Exercise 3: Add st.session_state-backed history tracking to your Streamlit app from Exercise 1, showing the last 5 predictions made during the session.

Exercise 4: Deploy your Gradio app from Exercise 2 to HuggingFace Spaces, including a proper YAML header and requirements.txt, and verify it builds and runs successfully.

Exercise 5: Write a short comparison document (half a page) arguing, with specific reasoning from this chapter, whether a hypothetical "internal fraud review dashboard for analysts" should be built in Streamlit or Gradio.

### Mini Project: Multi-Model Document Intelligence Demo

```py
# document_intelligence_demo.py
# A Gradio Blocks app combining summarization, sentiment analysis, and NER
# into a single portfolio-ready document intelligence demo

import gradio as gr
from transformers import pipeline

print("Loading models...")
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")
sentiment_analyzer = pipeline("sentiment-analysis")
ner_pipeline = pipeline("ner", grouped_entities=True)
print("Models loaded.")

def full_document_analysis(text, summary_length):
    if not text.strip():
        return "No input provided.", "N/A", "No entities found."

    # Summarization
    summary_result = summarizer(text, max_length=summary_length, min_length=15, do_sample=False)
    summary = summary_result[0]["summary_text"]

    # Sentiment
    sentiment_result = sentiment_analyzer(text[:512])[0]
    sentiment = f"{sentiment_result['label']} ({sentiment_result['score']:.1%} confidence)"

    # Named Entities
    entities = ner_pipeline(text)
    if entities:
        entity_lines = [f"• {e['word']} — {e['entity_group']}" for e in entities]
        entity_text = "\n".join(entity_lines)
    else:
        entity_text = "No named entities detected."

    return summary, sentiment, entity_text


with gr.Blocks(title="Document Intelligence Demo", theme=gr.themes.Soft()) as demo:
    gr.Markdown("# 📄 Document Intelligence Demo")
    gr.Markdown(
        "Paste any document, article, or report below to get an automatic summary, "
        "sentiment analysis, and extracted named entities — all in one pass."
    )

    with gr.Row():
        with gr.Column(scale=3):
            document_input = gr.Textbox(
                label="Document Text",
                placeholder="Paste your document here...",
                lines=12
            )
            length_slider = gr.Slider(
                minimum=30, maximum=150, value=80, step=10,
                label="Summary Max Length (tokens)"
            )
            analyze_btn = gr.Button("Analyze Document", variant="primary", size="lg")

        with gr.Column(scale=2):
            gr.Markdown("### Results")
            summary_box = gr.Textbox(label="Summary", lines=4)
            sentiment_box = gr.Textbox(label="Overall Sentiment")
            entities_box = gr.Textbox(label="Named Entities", lines=6)

    analyze_btn.click(
        fn=full_document_analysis,
        inputs=[document_input, length_slider],
        outputs=[summary_box, sentiment_box, entities_box]
    )

    gr.Examples(
        examples=[
            ["Apple announced record quarterly earnings today, with CEO Tim Cook praising the strong performance of the iPhone division in Cupertino. Analysts had expected more modest results, making this a pleasant surprise for investors.", 60],
        ],
        inputs=[document_input, length_slider]
    )

demo.launch()
```

What this project teaches:

- Combining three separate NLP pipelines (from Chapters 69-70) into a single cohesive, multi-output Gradio Blocks demo

- Structuring a demo the way a real portfolio project should be structured: clear purpose, example inputs, and a clean multi-section results layout

- A direct, deployable candidate for pushing straight to HuggingFace Spaces as a portfolio piece

### Chapter Summary

- Streamlit re-runs the entire script on every interaction; st.session_state persists data across re-runs, and @st.cache_data/@st.cache_resource prevent redundant expensive computation

- Gradio's gr.Interface is the fastest path to a simple "input → model → output" demo; the Blocks API unlocks multi-step, custom-layout applications

- HuggingFace Spaces provides free hosting for both frameworks, requiring only an app.py entry file, a requirements.txt, and a correctly configured YAML header

- Free-tier CPU hosting is sufficient for the large majority of portfolio demos; reserve paid GPU tiers for genuinely large generative models

- Streamlit suits multi-page dashboards and business-facing tools; Gradio suits quick model showcases; FastAPI is the only appropriate choice for production APIs consumed by other software

- A strong real-world pattern separates model-serving logic (FastAPI backend) from the demo interface (Streamlit/Gradio frontend), avoiding duplicated logic and keeping each component focused on its actual purpose

### Cheat Sheet

# Streamlit essentials
import streamlit as st

@st.cache_resource   # for models, connections — created once, reused
def load_model(): ...

@st.cache_data        # for data — cached per unique input arguments
def compute(x): ...

if "key" not in st.session_state:
    st.session_state.key = default_value   # persists across re-runs

st.slider(...); st.selectbox(...); st.text_input(...); st.button(...)
st.columns(2); st.tabs([...]); st.sidebar; st.expander(...)

# Gradio essentials
import gradio as gr

demo = gr.Interface(fn=my_function, inputs=..., outputs=..., examples=[...])
demo.launch()   # add share=True for a temporary public URL

with gr.Blocks() as demo:
    input_box = gr.Textbox()
    output_box = gr.Textbox()
    btn = gr.Button("Run")
    btn.click(fn=my_function, inputs=input_box, outputs=output_box)

# HuggingFace Spaces YAML header (top of README.md)
# ---
# title: My Demo
# sdk: gradio          # or streamlit
# app_file: app.py
# ---

### Revision Notes

- Streamlit = full script re-run on every interaction; use session_state + caching to manage this

- @st.cache_resource = models/connections (create once); @st.cache_data = data/computations (cache by input)

- Gradio gr.Interface = fast, simple, single-function demos; Gradio Blocks = flexible, multi-step, custom layouts

- HuggingFace Spaces = free hosting; entry file must be app.py; YAML header configures the build

- Free CPU tier handles most portfolio demos; reserve GPU tiers for large generative models

- Decision rule: Streamlit → dashboards/business tools; Gradio → quick model demos; FastAPI → production APIs, never the demo frameworks

- Best practice: FastAPI backend + Gradio/Streamlit frontend, keeping model logic in one place

### Further Reading

- Streamlit Official Documentation: https://docs.streamlit.io

- Gradio Official Documentation: https://www.gradio.app/docs

- HuggingFace Spaces Documentation: https://huggingface.co/docs/hub/spaces

- Streamlit Caching Guide: https://docs.streamlit.io/library/advanced-features/caching

- Gradio Blocks Guide: https://www.gradio.app/guides/blocks-and-event-listeners

### Assignment

Build and deploy a Portfolio-Ready Multi-Model Demo:

- Choose any two models from previous chapters (e.g., an image classifier and a sentiment analyzer, or a summarizer and an NER extractor)

- Build a Gradio Blocks application combining both into a single cohesive multi-tab or multi-section interface

- Add at least 3 pre-loaded examples using gr.Examples so visitors can try the demo instantly without needing their own input data

- Write a proper requirements.txt and YAML header, and deploy the application to HuggingFace Spaces

- Add a link to the live Space in your project's GitHub README, along with a screenshot

- Write a short paragraph (as you would in a portfolio writeup) explaining what business problem this demo illustrates and what technical decisions you made (model choice, layout choice, Streamlit vs Gradio reasoning)

CHECKPOINT: Current Position: Part 12 → Chapter 91 Complete Next: Part 12 → Chapter 92: CI/CD for ML

Type "Continue" to proceed to Chapter 92.

================================================

