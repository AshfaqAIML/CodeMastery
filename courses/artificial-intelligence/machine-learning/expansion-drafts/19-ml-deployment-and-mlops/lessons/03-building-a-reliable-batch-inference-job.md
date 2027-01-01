---
lesson_id: MACHINE-LEARNING-EXP19-L03
title: "Building a Reliable Batch Inference Job"
chapter_id: MACHINE-LEARNING-EXP19
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 65
order: 3
tags: "batch-inference,csv,chunking,atomic-output,idempotency"
---

# Building a Reliable Batch Inference Job

## Why this matters

Not every prediction needs to happen inside an HTTP request. A team may need to score a daily file, prioritise a large backlog or enrich a reporting dataset. A batch inference job reads a set of records, validates them, scores them in manageable chunks and writes a result file.

A reliable batch job must handle more than a call to predict_proba. It should preserve input identifiers, make failures visible, avoid half-written output files and process large inputs without loading every record into memory.

This lesson implements a local batch-scoring component. It does not repeat the MLOps course's general comparison of batch and online serving; the focus here is the engineering of a safe batch job.

## Learning objectives

- Explain the structure of a batch inference job.
- Process a CSV input in bounded chunks.
- Validate input records before model scoring.
- Preserve record identifiers and output provenance.
- Write results atomically after successful processing.
- Handle empty files, invalid chunks and accidental overwrites.

## Prerequisites

You should understand pandas DataFrames, scikit-learn predict_proba, file paths and the model artifact from Chapter 18.

## A reliable batch-processing path

A batch job should define a clear sequence:

1. Read the input file and validate its required columns.
2. Select only the documented model features.
3. Check missing and non-finite values.
4. Score one chunk at a time using the same fitted pipeline.
5. Preserve each source record identifier.
6. Write output to a temporary file.
7. Replace the final destination only after all chunks complete.
8. Report the number of records and model version used.

![A batch job validates, scores and writes bounded chunks before making the completed output visible.](./03-batch-job-lifecycle.svg)

Chunking controls memory consumption. Atomic output helps prevent a failed job from leaving a partially complete result file at the final destination. Neither feature makes the job fully idempotent by itself; the caller must also decide how duplicate inputs and repeated runs are handled.

## Implement chunked batch scoring

The function below assumes a trusted model bundle containing a fitted pipeline, feature column list, model version and threshold. It uses a local CSV file for teaching purposes.

Install:

~~~bash
python -m pip install numpy pandas scikit-learn joblib
~~~

Save as batch_inference.py:

~~~python
from pathlib import Path
import pandas as pd
import numpy as np

def validate_chunk(frame: pd.DataFrame, feature_columns: list[str]) -> None:
    required = {"record_id", *feature_columns}
    missing = required - set(frame.columns)
    if missing:
        raise ValueError(f"Missing input columns: {sorted(missing)}")
    if frame.empty:
        raise ValueError("Cannot score an empty chunk.")
    if frame["record_id"].isna().any():
        raise ValueError("record_id cannot be missing.")
    if frame["record_id"].duplicated().any():
        raise ValueError("record_id must be unique within each chunk.")

    values = frame[feature_columns].to_numpy(dtype=float)
    if not np.isfinite(values).all():
        raise ValueError("Features must be finite numbers.")

def run_batch(
    input_path: str,
    output_path: str,
    bundle: dict,
    chunk_size: int = 500,
    overwrite: bool = False,
) -> int:
    source = Path(input_path)
    destination = Path(output_path)
    temporary = destination.with_suffix(destination.suffix + ".partial")

    if not source.is_file():
        raise FileNotFoundError(source)
    if chunk_size < 1:
        raise ValueError("chunk_size must be a positive integer.")
    if destination.exists() and not overwrite:
        raise FileExistsError(
            f"Output already exists: {destination}. "
            "Choose a new path or pass overwrite=True."
        )

    features = bundle["feature_columns"]
    model = bundle["model"]
    threshold = float(bundle["threshold"])
    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary.unlink(missing_ok=True)

    total = 0
    try:
        for chunk in pd.read_csv(source, chunksize=chunk_size):
            validate_chunk(chunk, features)
            probability = model.predict_proba(chunk[features])[:, 1]
            result = pd.DataFrame({
                "record_id": chunk["record_id"].astype(str),
                "probability": probability,
                "predicted_class": (probability >= threshold).astype(int),
                "model_version": bundle["model_version"],
            })
            result.to_csv(
                temporary,
                mode="a",
                header=(total == 0),
                index=False,
            )
            total += len(chunk)

        if total == 0:
            raise ValueError("Input file contains no records.")

        temporary.replace(destination)
        return total
    except Exception:
        temporary.unlink(missing_ok=True)
        raise

if __name__ == "__main__":
    import joblib
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--model", required=True)
    parser.add_argument("--chunk-size", type=int, default=500)
    args = parser.parse_args()

    model_bundle = joblib.load(args.model)
    count = run_batch(
        args.input,
        args.output,
        model_bundle,
        chunk_size=args.chunk_size,
    )
    print(f"Scored {count} records with model {model_bundle['model_version']}.")
~~~

The script expects input columns to match the bundle's feature schema. It rejects missing and non-finite values rather than silently imputing them differently from training. If imputation is part of the fitted model pipeline, missing-value handling should be agreed in the contract and the pipeline should receive the expected missing values.

## Preserve identity and provenance

A scored CSV should preserve a stable record identifier. Otherwise, a result may be difficult to join back to the original business record. The model version and applied threshold are also useful output metadata.

A real system may need a run identifier, source-file hash, processing timestamp, configuration version and job status. These make it possible to investigate which file and model produced a result. Keep sensitive input columns out of the output unless they are genuinely needed by the downstream workflow.

## Failure and retry behaviour

The code writes to a temporary file and only renames it once all chunks have completed. If a later chunk fails, the partial file is removed and an existing final destination is left untouched. A successful rerun should use the same input, model and configuration or a clearly new run identity.

The simple implementation detects duplicate IDs only within each chunk. If duplicates across different chunks must be rejected, use a scalable uniqueness strategy such as a database constraint or external sorted-key check rather than storing every ID in RAM for a very large file.

![Temporary output is only promoted to the final path after every input chunk has been scored.](./03-atomic-output-promotion.svg)

## Example invocation

After producing a compatible model bundle and input file, run:

~~~bash
python batch_inference.py \
  --input data/new_requests.csv \
  --output reports/scored_requests.csv \
  --model artifacts/service_model.joblib \
  --chunk-size 500
~~~

The exact paths depend on the project. Keep output paths explicit and avoid silently overwriting a previous run.

## Common mistakes

- Reading a very large input file into memory without a size plan.
- Dropping record identifiers before scoring.
- Writing directly to the final destination before processing finishes.
- Silently skipping rows that fail validation.
- Reusing a prior output path without an overwrite policy.
- Assuming chunk-level duplicate checks detect duplicates across the whole file.
- Using a different preprocessing step in batch code than in the saved pipeline.

## Practical exercise

Run the job with chunk sizes 2, 10 and 100 and compare the scored output. Create an input file with a missing feature, and another with an empty body. Confirm that invalid input does not create or replace the final output file. Add a run identifier to a sidecar JSON manifest.

## Knowledge check

1. Why is chunking useful?
2. What does atomic output promotion protect against?
3. Why must the record identifier be preserved?
4. What does the simple duplicate check fail to detect?
5. Why should a failed batch job not silently skip invalid chunks?

## Summary

A dependable batch inference job validates its records, scores bounded chunks, preserves identity and provenance, and promotes a final output only after complete success. Explicit overwrite and retry rules matter just as much as model prediction. Use the same fitted preprocessing and feature contract as the training project.

## Further reading

- pandas documentation — reading CSV files in chunks.
- Python pathlib documentation — file and path operations.
- scikit-learn documentation — prediction with fitted estimators and pipelines.
