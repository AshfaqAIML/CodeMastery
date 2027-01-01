# Chapter 19 QA — ML Deployment and MLOps

## Scope

Review-stage expansion draft for Machine Learning Chapter 19.

Draft folder:
`courses/artificial-intelligence/machine-learning/expansion-drafts/19-ml-deployment-and-mlops/`

## Deliverables

- [x] Chapter overview and README.
- [x] Seven detailed lesson manuscripts.
- [x] Fourteen original topic-specific SVG diagrams, two per lesson.
- [x] Lesson index and this QA report.

## Curriculum overlap review

- Machine Learning Chapter 18 produces a reusable fitted pipeline, inference schema and model artifact. Chapter 19 consumes that artifact and turns it into an API, batch utility and local deployment package.
- The canonical Machine Learning course already teaches the practical model-development workflow, preprocessing pipelines and experiment recording. This chapter does not re-teach training or model-selection mechanics.
- The dedicated MLOps course has separate chapters on production systems, training and experiment pipelines, deployment patterns, monitoring and drift, continuous training, testing, governance and a production capstone. Chapter 19 therefore focuses on concrete application implementation and verification: FastAPI, chunked local batch inference, shared inference features, Docker packaging, CI tests/build and a deployment handoff. It does not re-teach platform architecture, drift strategy, retraining, canary/rollback concepts or ongoing operation.
- The Python Engineering and Backend Systems courses cover general Python, HTTP and container concepts. The examples here apply those techniques to model inference and its artifact contract.

## Python execution checks

Examples were exercised in Python 3.13.5 with NumPy 2.3.5, pandas 2.2.3, scikit-learn 1.8.0, joblib 1.5.3, FastAPI 0.128.2, Pydantic 2.13.5, Uvicorn 0.48.0, httpx 0.28.1 and pytest 9.0.2. The workflow uses the then-current official GitHub Action releases checkout v7.0.1 and setup-python v7.1.0.

| Lesson | Verification |
|---|---|
| 1 | Release-manifest validation passed with a temporary artifact, schema, runtime lock and evaluation report; SHA-256 validation passed. |
| 2 | Fitted scikit-learn classifier returned a valid API prediction (HTTP 200); an undeclared field was rejected (HTTP 422); health check passed. |
| 3 | Batch scorer processed 17 rows in chunks of five, preserved record IDs and model version, and rejected an overwrite by default. |
| 4 | Shared feature path produced matching golden-fixture probabilities through both tested caller representations. |
| 5 | Trusted model bundle loaded and its required fields were checked. Dockerfile and build-context instructions were reviewed. |
| 6 | GitHub Actions workflow YAML parsed successfully; plain JSON manifest and artifact checksum passed validation without deserialising the model. |
| 7 | Uvicorn started on a local loopback port; HTTP health and prediction smoke tests passed with the expected response fields. |

The CI workflow uses checkout v7.0.1 and setup-python v7.1.0; workflow YAML parsing passed, and the model-manifest checksum script was executed against a temporary test artifact without deserialising it. The checkout step disables persisted credentials and the workflow grants read-only repository permissions.

The execution environment did not have Docker installed. The Docker image was therefore not built or run here. The Dockerfile, dependency pin, non-root user, entrypoint, health check and build-context files were source-reviewed only; this is an explicit outstanding verification item.

## Source and asset checks

- [x] All seven manuscripts contain YAML-style frontmatter and balanced fenced-code delimiters.
- [x] Each lesson contains learning objectives, prerequisites, common mistakes, practical exercise, summary, knowledge check and further reading.
- [x] Each lesson references exactly two local SVG assets.
- [x] All fourteen SVGs have one root and matching close tag, title, description, `role="img"`, `aria-labelledby` and `viewBox="0 0 960 500"`.
- [x] SVG sources contain no external image, font, script or stylesheet references.
- [x] Chapter README, overview and lesson index links follow the staged folder structure.

## Remaining integration checks

- [ ] Run the Docker build and container smoke test on a machine with Docker Engine or Docker Desktop.
- [ ] Run the repository-specific course build and frontmatter-schema validator.
- [ ] Inspect lesson pages and SVGs in a browser at desktop and mobile sizes.
- [ ] Integrate content into the canonical course system and verify live-site publication separately.

These checks require the full repository build and rendering environment. A content PR does not establish them.

## Publication boundary

No canonical course outline, route, registry, deployment seed or stable lesson identifier is changed by this draft. Repository merge and live-site publication are separate events.
