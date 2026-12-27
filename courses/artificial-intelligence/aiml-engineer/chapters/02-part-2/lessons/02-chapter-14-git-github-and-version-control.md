---
lesson_id: AIML-ENGINEER-CH02-L02
title: "Git, GitHub and Version Control"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 34
order: 2
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-14-git-github-and-version-control"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Git, GitHub and Version Control

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why version control is essential for AI/ML projects specifically

- Use Git's core commands confidently: init, add, commit, push, pull

- Apply branching and merging strategies appropriate for ML workflows

- Write effective pull requests and conduct code reviews

- Configure .gitignore correctly for ML projects

- Set up basic GitHub Actions for automation

- Build a GitHub portfolio that gets you noticed by recruiters

- Make your first meaningful open source contribution

### Introduction

Version control is non-negotiable in professional software engineering, and AI/ML work is no exception — arguably it matters even more, because ML projects involve not just code but data, models, configurations, and experiments that all evolve together. A model that performed well last week and poorly today is often explained by an undocumented code change, a silently swapped dataset, or a hyperparameter nobody wrote down.

Beyond protecting your work, your GitHub profile is the single most important artifact recruiters and hiring managers look at when evaluating AI/ML candidates. A clean, well-documented, active GitHub profile with real projects often matters more than a resume line. This chapter teaches you Git as a tool and GitHub as a career asset.

### Why Version Control Matters for AI/ML

TRADITIONAL SOFTWARE              ML PROJECTS
─────────────────────             ─────────────────────────────
Track code changes                Track code changes
                                   + Track data versions
                                   + Track model versions
                                   + Track experiment configs
                                   + Track hyperparameters
                                   + Reproduce exact training runs
                                   + Collaborate on notebooks (hard!)
 """
Common ML disasters that version control (done right) prevents:

1. "It worked yesterday" — someone changed preprocessing code without
   committing, and now results aren't reproducible

2. "Which model is in production?" — no tag/commit links the deployed
   model artifact to the exact code that trained it

3. "Why did accuracy drop?" — a teammate silently changed a hyperparameter
   in a shared config file, no record of who or why

4. "I can't reproduce the paper's result" — the exact commit, data version,
   and random seed used for a reported number were never recorded

5. Notebook chaos — five different versions of "final_model_v2_REAL.ipynb"
   floating around with no clear lineage
"""

### Git Fundamentals

### Initial Setup

# One-time global configuration
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"   # Use VS Code for commit messages

# View configuration
git config --list

# Useful global aliases (optional but highly recommended)
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.cm "commit -m"
git config --global alias.lg "log --oneline --graph --all"

### Initializing a Repository

```py
# Create a new repository
mkdir aiml_project
cd aiml_project
git init

# Check status
git status

# Clone an existing repository
git clone https://github.com/username/repo-name.git
git clone https://github.com/username/repo-name.git custom_folder_name
```

### The Core Workflow: add, commit, push, pull

# Working directory → Staging area → Local repository → Remote repository
#     (edit files)        (git add)      (git commit)        (git push)

# Check what has changed
git status
git diff                    # Unstaged changes
git diff --staged           # Staged changes ready to commit

# Stage changes
git add file.py              # Stage a specific file
git add src/                 # Stage an entire directory
git add .                    # Stage everything in current directory
git add -p                   # Interactively choose which changes to stage (powerful!)

# Commit staged changes
git commit -m "Add data preprocessing pipeline"
git commit -am "Fix bug in loss calculation"   # Stage tracked files + commit in one step

# Push to remote
git push origin main
git push -u origin main      # Set upstream tracking (only needed first time)
git push                     # After upstream is set

# Pull changes from remote
git pull origin main
git pull                     # After upstream is set
git fetch                    # Download changes WITHOUT merging (safer, inspect first)

### Writing Good Commit Messages

# BAD commit messages
git commit -m "fix"
git commit -m "updates"
git commit -m "asdf"
git commit -m "final final version"

# GOOD commit messages — follow this structure:
# <type>: <short summary in imperative mood, 50 chars or less>
#
# <optional longer description explaining WHY, not just WHAT>

git commit -m "feat: add data augmentation pipeline for image classifier

Implements random crop, flip, and color jitter transformations.
Reduces overfitting observed in baseline model (val accuracy 
improved from 0.87 to 0.91 on validation set)."

git commit -m "fix: correct off-by-one error in sliding window generator"
git commit -m "docs: add docstrings to preprocessing module"
git commit -m "refactor: extract model config into dataclass"
git commit -m "test: add unit tests for tokenizer edge cases"

# Common commit type prefixes (Conventional Commits style):
# feat:     new feature
# fix:      bug fix
# docs:     documentation only
# refactor: code change that neither fixes a bug nor adds a feature
# test:     adding or correcting tests
# chore:    maintenance (dependency updates, config changes)
# perf:     performance improvement
# style:    formatting, whitespace (no logic change)

### Viewing History

git log                              # Full commit history
git log --oneline                    # Condensed: one line per commit
git log --oneline --graph --all      # Visual branch structure
git log -p file.py                   # Show changes made to a specific file
git log --author="Jane"              # Filter by author
git log --since="2 weeks ago"
git log --grep="bugfix"              # Search commit messages

git show <commit-hash>               # Show details of a specific commit
git blame file.py                    # Who changed each line, and when

# Comparing states
git diff HEAD~1 HEAD                 # Compare last commit to the one before
git diff branch1 branch2             # Compare two branches
git diff main feature-branch -- file.py   # Compare a specific file across branches

### Branching and Merging Strategies

### Branch Basics

# Create and switch to a new branch
git branch feature/add-attention-mechanism      # Create branch
git checkout feature/add-attention-mechanism    # Switch to it
# OR in one step (modern syntax):
git switch -c feature/add-attention-mechanism
git checkout -b feature/add-attention-mechanism  # Older syntax, still common

# List branches
git branch                  # Local branches
git branch -a               # All branches (including remote)
git branch -v                # With last commit info

# Switch between branches
git switch main             # Modern syntax
git checkout main           # Older syntax

# Delete a branch (after merging)
git branch -d feature/add-attention-mechanism     # Safe delete (warns if unmerged)
git branch -D feature/add-attention-mechanism     # Force delete

# Rename a branch
git branch -m old-name new-name

### Branching Strategy for ML Projects

main (production-ready, stable)
  │
  ├── develop (integration branch, optional for smaller teams)
  │     │
  │     ├── feature/rag-pipeline
  │     ├── feature/add-reranking
  │     ├── experiment/try-larger-batch-size
  │     ├── experiment/swap-to-roberta
  │     └── fix/tokenizer-encoding-bug
  │
  └── hotfix/critical-inference-bug   (branches directly off main for urgent fixes)

Naming conventions:
  feature/<description>      — new functionality
  experiment/<description>   — ML experiments that may or may not pan out
  fix/<description>          — bug fixes
  hotfix/<description>       — urgent production fixes
  refactor/<description>     — code restructuring
  docs/<description>         — documentation updates
 # Typical ML feature workflow
git switch main
git pull origin main                          # Get latest changes
git switch -c experiment/try-focal-loss        # Create experiment branch

# ... make changes, run experiments ...
git add .
git commit -m "experiment: try focal loss for class imbalance

Baseline F1: 0.82
Focal loss F1: 0.87 (gamma=2.0, alpha=0.25)
Improvement concentrated in minority class recall"

git push -u origin experiment/try-focal-loss

# If experiment succeeds, open a PR to merge into main
# If experiment fails, the branch can simply be abandoned/deleted
# without ever touching main — this is the key benefit of branching

### Merging

# Merge feature branch into main
git switch main
git merge feature/add-attention-mechanism

# Fast-forward merge (when main hasn't diverged) — clean, linear history
# Merge commit (when both branches have new commits) — preserves branch history

# Force a merge commit even when fast-forward is possible (preserves feature context)
git merge --no-ff feature/add-attention-mechanism

# Abort a merge if conflicts are too messy to resolve right now
git merge --abort

### Resolving Merge Conflicts

# When Git cannot automatically merge changes, it marks conflicts in the file:
 # Example conflict markers in a file:
def compute_loss(predictions, targets):
<<<<<<< HEAD
    return cross_entropy_loss(predictions, targets)
=======
    return focal_loss(predictions, targets, gamma=2.0)
>>>>>>> experiment/try-focal-loss
 # Resolution process:
# 1. Open the file, find <<<<<<< markers
# 2. Decide which version to keep (or combine both)
# 3. Remove the conflict markers entirely
# 4. Stage the resolved file
# 5. Complete the merge with a commit

git add resolved_file.py
git commit -m "merge: resolve conflict, keep focal loss implementation"

# Tools to help with conflicts
git mergetool                    # Opens configured merge tool
# VS Code has excellent built-in merge conflict UI — strongly recommended

### Rebasing (Alternative to Merging)

# Rebase replays your branch's commits on top of the latest main
# Produces a CLEANER, LINEAR history (no merge commits)

git switch feature/my-feature
git rebase main

# Interactive rebase — clean up commit history before opening a PR
git rebase -i HEAD~3       # Interactively edit the last 3 commits

# In the interactive editor, you can:
# pick   — keep commit as-is
# reword — keep commit, edit message
# squash — combine with previous commit
# drop   — remove commit entirely

"""
RULE OF THUMB:
- Merge: when working on shared/public branches (preserves true history)
- Rebase: when cleaning up YOUR OWN local feature branch before sharing
- NEVER rebase a branch that others have already pulled and built upon
  (it rewrites commit hashes, causing painful conflicts for collaborators)
"""

### Stashing — Temporary Storage

# Save uncommitted changes temporarily without committing
git stash                          # Stash all changes
git stash save "WIP: trying new optimizer"
git stash list                     # View all stashes
git stash pop                      # Apply and remove the most recent stash
git stash apply                    # Apply but KEEP the stash (can apply again later)
git stash drop                     # Delete a stash without applying

# Common use case: you're mid-experiment, urgently need to switch
# branches to fix something else, but aren't ready to commit
git stash
git switch main
# ... fix urgent issue, commit, push ...
git switch experiment/my-experiment
git stash pop                       # Resume exactly where you left off

### Pull Requests and Code Reviews

### Creating an Effective Pull Request

<!-- Example PR description template -->

## What does this PR do?
Implements a RAG retrieval pipeline using ChromaDB and sentence-transformers
embeddings, replacing the previous keyword-only search.

## Why is this change needed?
Keyword search was missing semantically relevant documents (e.g., searching
"car" missed documents about "automobile"). User feedback indicated 30%+
of queries returned no useful results.

## How was this tested?
- Unit tests for chunking and embedding functions (see `test_retrieval.py`)
- Manually tested against 50 sample queries from the eval set
- Benchmarked retrieval latency: p50=45ms, p95=120ms (within SLA)

## Results / Metrics
- Retrieval recall@5 improved from 0.61 (keyword) to 0.84 (semantic)
- Average query latency increased by 35ms (acceptable per product team)

## Screenshots / Examples
(attach relevant charts or example outputs)

## Checklist
- [x] Code follows project style guide
- [x] Tests added/updated and passing
- [x] Documentation updated
- [x] No hardcoded credentials or secrets
- [ ] Requires database migration (N/A)

## Related Issues
Closes #142

### Code Review Best Practices

"""
AS A REVIEWER, look for:

1. Correctness — does the code do what it claims?
2. Edge cases — empty inputs, None values, very large/small numbers
3. Test coverage — are the important paths actually tested?
4. Reproducibility — are random seeds set? Is the experiment documented?
5. Data leakage — is test data being used during training/preprocessing
   fitting in any way? (extremely common and serious ML-specific bug)
6. Hardcoded values — magic numbers that should be config parameters
7. Naming clarity — do variable/function names communicate intent?
8. Performance — any obvious O(n²) operations on large datasets?

AS AN AUTHOR, when receiving feedback:
1. Don't take it personally — review comments are about the code, not you
2. Respond to every comment (even just "Good catch, fixed in abc123")
3. If you disagree, explain your reasoning rather than just reverting
4. Thank reviewers for their time — it's a gift, not an obligation
"""

# Example of a review comment with constructive specificity:
review_comment_example = """
GOOD review comment:
"This `train_test_split` happens AFTER `scaler.fit_transform(X)` on line 23.
This causes data leakage — the scaler is learning statistics (mean, std)
from the test set, which it shouldn't see. Suggest fitting the scaler only
on X_train, then transforming X_test with those same fitted parameters."

BAD review comment:
"This is wrong."
"""

### .gitignore for ML Projects

# .gitignore — CRITICAL for ML projects to avoid bloating the repo
# and accidentally committing secrets or huge files

cat > .gitignore << 'EOF'
# ── Python ──────────────────────────────────────────────
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
build/
dist/
*.egg-info/
.eggs/

# ── Virtual Environments ───────────────────────────────
venv/
env/
.venv/
ENV/
conda-env/

# ── Jupyter Notebooks ───────────────────────────────────
.ipynb_checkpoints/
*/.ipynb_checkpoints/*

# ── ML-Specific: Data, Models, Logs ────────────────────
data/raw/
data/processed/
*.csv
*.parquet
*.h5
*.hdf5
!data/sample/*.csv          # Exception: keep small sample data for tests

models/
checkpoints/
*.pt
*.pth
*.ckpt
*.onnx
*.pb
*.h5
*.pkl
*.joblib

logs/
runs/
mlruns/
wandb/
.neptune/

# ── Environment / Secrets ──────────────────────────────
.env
.env.local
*.pem
*.key
secrets.yaml
config/local_*.yaml

# ── IDE / OS ────────────────────────────────────────────
.vscode/
.idea/
*.swp
.DS_Store
Thumbs.db

# ── Testing / Coverage ─────────────────────────────────
.pytest_cache/
.coverage
htmlcov/
.tox/
.mypy_cache/

# ── Large Files (use Git LFS or DVC instead) ───────────
*.zip
*.tar.gz
*.bin
EOF

echo ".gitignore created"
 # If you already committed something that should have been ignored:
git rm --cached large_dataset.csv     # Remove from Git but keep locally
echo "large_dataset.csv" >> .gitignore
git add .gitignore
git commit -m "chore: remove accidentally committed dataset, update gitignore"

# If sensitive data was committed in PAST commits (not just the latest),
# you need history rewriting tools like git filter-repo or BFG Repo-Cleaner —
# and you should ALSO rotate/invalidate any leaked credentials immediately,
# since the data remains in git history/forks until fully purged.

### Handling Large Files: Git LFS and DVC

```py
# Git LFS (Large File Storage) — for large binary files (model weights, etc.)
git lfs install
git lfs track "*.pt"
git lfs track "*.h5"
git add .gitattributes
git commit -m "chore: configure Git LFS for model checkpoints"

# DVC (Data Version Control) — purpose-built for ML datasets and models
# pip install dvc
dvc init
dvc add data/raw/training_data.csv
git add data/raw/training_data.csv.dvc .gitignore
git commit -m "data: track training dataset v1 with DVC"

dvc remote add -d storage s3://my-bucket/dvc-storage
dvc push    # Uploads actual data to remote storage
git push    # Pushes only the small .dvc pointer files to GitHub

# This is covered in much greater depth in Part 12 (MLOps & Deployment)
```

### GitHub Actions Introduction

```py
# .github/workflows/ci.yml
# Basic CI pipeline for an ML project — runs on every push and PR

name: ML Project CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        python-version: ["3.10", "3.11"]
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      
      - name: Set up Python ${{ matrix.python-version }}
        uses: actions/setup-python@v5
        with:
          python-version: ${{ matrix.python-version }}
      
      - name: Cache pip dependencies
        uses: actions/cache@v4
        with:
          path: ~/.cache/pip
          key: ${{ runner.os }}-pip-${{ hashFiles('requirements.txt') }}
      
      - name: Install dependencies
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt
          pip install pytest pytest-cov flake8
      
      - name: Lint with flake8
        run: |
          flake8 src/ --max-line-length=100 --extend-ignore=E203
      
      - name: Run tests
        run: |
          pytest tests/ --cov=src --cov-report=xml -v
      
      - name: Upload coverage report
        uses: codecov/codecov-action@v4
        with:
          file: ./coverage.xml

  model-validation:
    runs-on: ubuntu-latest
    needs: test
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"
      
      - name: Install dependencies
        run: pip install -r requirements.txt
      
      - name: Validate model performance threshold
        run: |
          python scripts/validate_model.py --min-accuracy 0.85
 # scripts/validate_model.py — example referenced by the workflow above
"""
A simple model validation gate.
Fails the CI pipeline if model performance drops below an acceptable threshold,
preventing regressions from reaching production.
"""
import argparse
import sys
import json

def validate_model(min_accuracy: float) -> bool:
    with open("model_metrics.json") as f:
        metrics = json.load(f)
    
    accuracy = metrics.get("accuracy", 0.0)
    print(f"Model accuracy: {accuracy:.4f} (threshold: {min_accuracy})")
    
    if accuracy < min_accuracy:
        print(f"FAILED: Model accuracy {accuracy:.4f} below threshold {min_accuracy}")
        return False
    
    print("PASSED: Model meets performance threshold")
    return True

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--min-accuracy", type=float, required=True)
    args = parser.parse_args()
    
    success = validate_model(args.min_accuracy)
    sys.exit(0 if success else 1)
```

### Building a GitHub Portfolio for AI/ML

### Profile README

```py
<!-- This goes in a special repository named EXACTLY your username -->
<!-- e.g., if your username is "janedoe", create repo "janedoe/janedoe" -->

# Hi, I'm Jane 👋 — AI/ML Engineer

🔬 Building production-grade GenAI applications | RAG systems | LLM fine-tuning

## 🛠️ Tech Stack
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=flat&logo=pytorch&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=flat)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)

## 🚀 Featured Projects

### 🔍 [RAG-Powered Research Assistant](link)
Multi-source retrieval-augmented generation system using LangGraph for
agentic workflows. Achieves 0.87 recall@5 on internal eval set.
**Stack:** Python, LangChain, ChromaDB, FastAPI, Docker

### 🤖 [Multi-Agent Code Review System](link)
Autonomous agent system using specialized sub-agents (security, style,
performance) coordinated via LangGraph. 

### 📊 [Production MLOps Pipeline](link)
End-to-end pipeline: MLflow experiment tracking + DVC data versioning +
GitHub Actions CI/CD + automated model validation gates.

## 📈 GitHub Stats
![Stats](https://github-readme-stats.vercel.app/api?username=janedoe&show_icons=true)

## 📫 Connect
[LinkedIn](link) | [Portfolio Site](link) | [Email](mailto:you@email.com)
```

### Repository Structure Best Practices

my-rag-project/
├── README.md                  # Clear, with demo GIF/screenshot at top
├── LICENSE                    # MIT is the safe default for portfolio projects
├── .gitignore
├── requirements.txt            # or pyproject.toml
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── __init__.py
│   ├── ingestion/
│   ├── retrieval/
│   ├── generation/
│   └── api/
├── tests/
│   ├── test_ingestion.py
│   └── test_retrieval.py
├── notebooks/
│   └── 01_exploration.ipynb    # Keep exploratory work separate from src/
├── docs/
│   └── architecture.md
├── scripts/
│   └── run_evaluation.py
└── examples/
    └── quickstart.py

### Writing a README That Gets Noticed

```py
# RAG Research Assistant

> An agentic retrieval-augmented generation system for querying technical
> documentation, achieving 0.87 recall@5 with sub-200ms p95 latency.

![Demo](docs/demo.gif)

## Features
- 🔍 Hybrid retrieval (dense + sparse) with cross-encoder reranking
- 🤖 Multi-step agentic query decomposition for complex questions
- ⚡ Sub-200ms p95 retrieval latency at 100K+ document scale
- 📊 Built-in RAGAS evaluation harness

## Quickstart
```bash
git clone https://github.com/you/rag-research-assistant
cd rag-research-assistant
pip install -r requirements.txt
python scripts/ingest.py --source docs/
python scripts/run_server.py
```

### Architecture

[Include a clear diagram — even a simple one made in draw.io or excalidraw]

### Results

### Tech Stack

Python · LangChain · LangGraph · ChromaDB · FastAPI · Docker

### License

MIT

```python
"""
README CHECKLIST for portfolio impact:
✓ One-sentence value proposition at the top
✓ Visual demo (GIF, screenshot, or architecture diagram)
✓ Quickstart that actually works if someone copy-pastes it
✓ Concrete metrics/results, not just "it works"
✓ Clear tech stack listing
✓ License file present
✓ No "TODO" or "Coming soon" sections in pinned repos
"""

### Open Source Contribution Workflow

```py
# Step 1: Find a project and an issue
# Look for labels like "good first issue", "help wanted" on GitHub

# Step 2: Fork the repository (creates YOUR copy on GitHub)
# (Done via GitHub UI: click "Fork" button)

# Step 3: Clone YOUR fork locally
git clone https://github.com/YOUR_USERNAME/project-name.git
cd project-name

# Step 4: Add the original repo as "upstream" (to stay in sync)
git remote add upstream https://github.com/ORIGINAL_OWNER/project-name.git
git remote -v    # Verify: origin = your fork, upstream = original

# Step 5: Create a feature branch
git switch -c fix/issue-142-tokenizer-bug

# Step 6: Make your changes, following the project's contribution guidelines
# (Read CONTRIBUTING.md if present — code style, test requirements, etc.)

# Step 7: Keep your branch updated with upstream changes
git fetch upstream
git rebase upstream/main

# Step 8: Push to YOUR fork
git push origin fix/issue-142-tokenizer-bug

# Step 9: Open a Pull Request from your fork to the original repo
# (Done via GitHub UI — clearly describe what you fixed and why)

# Step 10: Respond to review feedback, push additional commits as needed
git add .
git commit -m "address review feedback: add edge case test"
git push origin fix/issue-142-tokenizer-bug    # Automatically updates the PR
 <!-- Tips for a successful first open source contribution -->

1. Start small — typo fixes, documentation improvements, and "good first issue"
   labeled bugs are perfect entry points
2. Read CONTRIBUTING.md and CODE_OF_CONDUCT.md before starting
3. Comment on the issue saying you're working on it (avoids duplicate effort)
4. Match the existing code style exactly — don't reformat unrelated code
5. Write tests for your change if the project has a test suite
6. Be patient — maintainers are often volunteers reviewing in their spare time
7. One logical change per PR — don't bundle unrelated fixes together
```

### Common Mistakes

### Committing Secrets

# WRONG — API key now lives in git history forever
git add config.py    # config.py contains: API_KEY = "sk-abc123..."
git commit -m "add config"
git push

# If this happens:
# 1. IMMEDIATELY rotate/invalidate the leaked credential at the provider
# 2. Remove from history (git filter-repo or BFG Repo-Cleaner)
# 3. Force push the cleaned history (coordinate with team first!)
# Simply deleting the file in a NEW commit does NOT remove it from history

### Committing Generated/Large Files

# WRONG — bloats repository size permanently, slows every future clone
git add model_checkpoint_500MB.pt
git add __pycache__/
git add .ipynb_checkpoints/

# CORRECT — set up .gitignore BEFORE your first commit

### Vague or Missing Commit Messages

# WRONG
git commit -m "stuff"
git commit -m "wip"

# CORRECT — even quick commits should explain WHAT and ideally WHY
git commit -m "wip: scaffold RAG pipeline, embeddings not yet connected"

### Force Pushing to Shared Branches

# DANGEROUS on shared branches — destroys teammates' work silently
git push --force origin main

# If you must force push (e.g., after an interactive rebase on YOUR
# OWN feature branch that only you use), use the safer variant:
git push --force-with-lease origin feature/my-branch
# This fails safely if someone else pushed commits you don't have locally

### Working Directly on main

# WRONG — no safety net, can't easily abandon bad experiments
git switch main
# ... make changes directly ...
git commit -m "try new approach"

# CORRECT — always branch first, even for "quick" changes
git switch -c experiment/quick-test
# ... make changes ...

### Interview Questions

### Beginner Level

What is the difference between git fetch and git pull?

git fetch downloads new commits and branches from the remote repository but does NOT integrate them into your current branch — it lets you inspect what changed before deciding to merge. git pull is essentially git fetch followed immediately by git merge, automatically integrating remote changes into your current branch. git fetch is the safer choice when you want to review incoming changes first.

What is the difference between git add and git commit?

git add moves changes from the working directory into the "staging area" — a preparation zone where you build up exactly what will go into the next commit. git commit takes everything currently staged and permanently records it as a new snapshot in the repository's history, along with a message describing the change. This two-step process lets you commit only some of your changes, even if multiple files were modified.

What does .gitignore do and why is it especially important for ML projects?

.gitignore lists file patterns that Git should never track or stage, even if they exist in the working directory. It's especially critical for ML projects because datasets, model checkpoints, and experiment logs can be gigabytes in size — committing them would bloat the repository permanently (since Git history is largely immutable) and make every clone slow. It also prevents accidentally committing .env files containing API keys and secrets.

### Intermediate Level

Explain the difference between merging and rebasing, and when you would use each.

Merging combines two branches' histories by creating a new "merge commit" that has two parents, preserving the exact history of when and how branches diverged and reconverged. Rebasing takes your branch's commits and replays them one-by-one on top of the target branch's latest state, producing a clean, linear history as if you had branched off more recently — but it rewrites commit hashes. Use merging for integrating shared/public branches (preserves true collaborative history). Use rebasing to clean up your own local feature branch before opening a PR, making the history easier to read. Never rebase a branch that others have already pulled, since it creates painful conflicts when their local history diverges from the rewritten remote history.

How would you remove a sensitive file (like an API key) that was committed several commits ago?

Simply deleting the file in a new commit does NOT remove it from history — anyone can still find it by checking out the earlier commit. You need history-rewriting tools: git filter-repo (the modern recommended tool) or BFG Repo-Cleaner can scan the entire history and strip the file/content from every commit. After rewriting history, you must force-push (coordinating carefully with any collaborators, since this changes commit hashes for everyone). Critically, the leaked credential must also be rotated/invalidated at the source immediately — rewriting Git history doesn't undo any damage already done by the exposure, especially if the repository was ever public or forked.

What is the purpose of a feature branch workflow, and how does it specifically benefit ML experimentation?

A feature branch workflow isolates work-in-progress from the stable main branch, so main always represents a known-good, deployable state. For ML specifically, this means failed experiments — which are common and expected in ML research — never destabilize the working codebase. An engineer can freely try a risky architecture change or new hyperparameter sweep on an experiment/ branch; if it doesn't pan out, the branch is simply abandoned or deleted with zero impact on main. If it succeeds, it goes through review and merges cleanly, with the commit history documenting exactly what was tried and why.

### Advanced Level

Design a Git-based workflow for a team running dozens of ML experiments per week, where many experiments fail and only a few succeed.

Use short-lived experiment/<descriptive-name> branches for every individual experiment, created from the latest main. Require that each experiment branch's final commit message include the key results (metrics achieved, configuration used) even if the experiment ultimately fails, creating a searchable history of what's been tried (git log --all --grep="focal loss" becomes a literature review of past attempts). Pair this with an experiment tracking tool (MLflow, Weights & Biases) that logs the exact git commit hash alongside metrics, so any historical run can be traced back to its exact code. Failed experiment branches can be deleted after a retention period (e.g., 30 days) to avoid branch clutter, while successful ones go through PR review and merge into main, with squashed commits to keep main's history clean and meaningful. Tag commits that correspond to production model deployments (git tag model-v2.3-prod) for instant traceability between a deployed artifact and its exact source code.

### Practical Exercises

Exercise 1: Initialize a new Git repository for a mock ML project, create a proper .gitignore using this chapter's template, make an initial commit with a basic project structure, and push it to a new GitHub repository.

Exercise 2: Practice the branching workflow: create three experiment/ branches simulating different hyperparameter trials, commit different "results" (as text files) to each, merge only the best-performing one into main, and delete the other two.

Exercise 3: Intentionally create a merge conflict (modify the same line in two branches), then resolve it manually, documenting each step.

Exercise 4: Write a GitHub Actions workflow that runs pytest on every push, fails the build if any test fails, and additionally checks that no file larger than 10MB is being committed.

Exercise 5: Create a complete, portfolio-ready README for a (real or mock) ML project following every item in this chapter's README checklist, including a results table and architecture description.

### Mini Project: Git-Tracked ML Experiment Workflow

```py
# experiment_git_tracker.py
# Demonstrates integrating Git metadata directly into ML experiment tracking
# This pattern ensures every experiment result is traceable to exact code

import subprocess
import json
import time
from pathlib import Path
from dataclasses import dataclass, field
from typing import Dict, Optional, List


def run_git_command(args: List[str]) -> str:
    """Run a git command and return its output, or empty string on failure"""
    try:
        result = subprocess.run(
            ["git"] + args,
            capture_output=True,
            text=True,
            check=True
        )
        return result.stdout.strip()
    except (subprocess.CalledProcessError, FileNotFoundError):
        return ""


@dataclass
class GitMetadata:
    """Captures the exact state of the repository at experiment time"""
    commit_hash: str
    branch_name: str
    is_dirty: bool          # True if there are uncommitted changes
    uncommitted_files: List[str] = field(default_factory=list)
    remote_url: str = ""
    commit_message: str = ""
    author: str = ""
    
    @classmethod
    def capture(cls) -> "GitMetadata":
        """Capture current git state — call this at the start of every experiment"""
        commit_hash = run_git_command(["rev-parse", "HEAD"]) or "no-git-repo"
        branch_name = run_git_command(["rev-parse", "--abbrev-ref", "HEAD"]) or "unknown"
        status_output = run_git_command(["status", "--porcelain"])
        is_dirty = bool(status_output)
        uncommitted_files = [
            line[3:].strip() for line in status_output.splitlines()
        ] if status_output else []
        remote_url = run_git_command(["config", "--get", "remote.origin.url"])
        commit_message = run_git_command(["log", "-1", "--pretty=%s"])
        author = run_git_command(["log", "-1", "--pretty=%an"])
        
        return cls(
            commit_hash=commit_hash,
            branch_name=branch_name,
            is_dirty=is_dirty,
            uncommitted_files=uncommitted_files,
            remote_url=remote_url,
            commit_message=commit_message,
            author=author
        )
    
    def to_dict(self) -> Dict:
        return {
            "commit_hash": self.commit_hash,
            "commit_hash_short": self.commit_hash[:8] if len(self.commit_hash) >= 8 else self.commit_hash,
            "branch": self.branch_name,
            "is_dirty": self.is_dirty,
            "uncommitted_files": self.uncommitted_files,
            "remote_url": self.remote_url,
            "commit_message": self.commit_message,
            "author": self.author
        }
    
    def warn_if_dirty(self) -> None:
        """Print a warning if there are uncommitted changes — results may not be reproducible"""
        if self.is_dirty:
            print("⚠️  WARNING: Uncommitted changes detected!")
            print("    This experiment's results may NOT be reproducible from git history alone.")
            print(f"    Uncommitted files: {self.uncommitted_files}")
            print("    Consider committing your changes before running important experiments.")


class GitAwareExperimentTracker:
    """
    Experiment tracker that automatically links every run to its
    exact git commit, branch, and dirty-state — solving the
    'which code produced this result?' problem permanently.
    """
    
    def __init__(self, log_dir: str = "experiments"):
        self.log_dir = Path(log_dir)
        self.log_dir.mkdir(exist_ok=True, parents=True)
        self.log_file = self.log_dir / "experiment_log.jsonl"
    
    def run_experiment(self,
                       name: str,
                       config: Dict,
                       train_fn,
                       warn_on_dirty: bool = True) -> Dict:
        """
        Run an experiment with automatic git tracking.
        
        train_fn should be a callable that takes config and returns
        a metrics dictionary.
        """
        git_metadata = GitMetadata.capture()
        
        if warn_on_dirty:
            git_metadata.warn_if_dirty()
        
        print(f"\n{'='*60}")
        print(f"  EXPERIMENT: {name}")
        print(f"{'='*60}")
        print(f"  Branch: {git_metadata.branch_name}")
        print(f"  Commit: {git_metadata.commit_hash[:8]}")
        print(f"  Config: {config}")
        
        start_time = time.time()
        
        try:
            metrics = train_fn(config)
            status = "completed"
            error = None
        except Exception as e:
            metrics = {}
            status = "failed"
            error = str(e)
            print(f"  ERROR: {error}")
        
        duration = time.time() - start_time
        
        record = {
            "experiment_name": name,
            "timestamp": time.strftime("%Y-%m-%dT%H:%M:%S"),
            "status": status,
            "error": error,
            "duration_seconds": round(duration, 2),
            "config": config,
            "metrics": metrics,
            "git": git_metadata.to_dict()
        }
        
        with open(self.log_file, "a") as f:
            f.write(json.dumps(record) + "\n")
        
        print(f"  Status: {status} ({duration:.2f}s)")
        if metrics:
            for key, value in metrics.items():
                print(f"  {key}: {value}")
        print(f"{'='*60}\n")
        
        return record
    
    def get_history(self, name_filter: Optional[str] = None) -> List[Dict]:
        """Load all experiment history, optionally filtered by name"""
        if not self.log_file.exists():
            return []
        
        records = []
        with open(self.log_file, "r") as f:
            for line in f:
                record = json.loads(line)
                if name_filter is None or name_filter in record["experiment_name"]:
                    records.append(record)
        return records
    
    def find_best_run(self, metric_name: str,
                      mode: str = "max") -> Optional[Dict]:
        """Find the best historical run by a given metric"""
        history = self.get_history()
        valid_runs = [
            r for r in history
            if r["status"] == "completed" and metric_name in r["metrics"]
        ]
        
        if not valid_runs:
            return None
        
        key_fn = lambda r: r["metrics"][metric_name]
        return (max(valid_runs, key=key_fn) if mode == "max"
                else min(valid_runs, key=key_fn))
    
    def reproduce_command(self, record: Dict) -> str:
        """
        Generate the exact git command to checkout the code
        used for a specific historical experiment.
        """
        commit = record["git"]["commit_hash"]
        return f"git checkout {commit}  # Reproduces: {record['experiment_name']}"
    
    def print_summary_table(self, metric_name: str = "accuracy") -> None:
        """Print a clean summary of all experiments"""
        history = self.get_history()
        
        print(f"\n{'Experiment':<25} {'Branch':<20} {'Commit':<10} "
              f"{'Status':<10} {metric_name:<12}")
        print("-" * 80)
        
        for record in history:
            metric_val = record["metrics"].get(metric_name, "N/A")
            metric_str = f"{metric_val:.4f}" if isinstance(metric_val, float) else str(metric_val)
            dirty_flag = " *" if record["git"]["is_dirty"] else ""
            
            print(f"{record['experiment_name']:<25} "
                  f"{record['git']['branch']:<20} "
                  f"{record['git']['commit_hash_short']:<10} "
                  f"{record['status']:<10} "
                  f"{metric_str:<12}{dirty_flag}")
        
        print("\n(* = run had uncommitted changes — may not be reproducible)")


# ── Demo ──────────────────────────────────────────────────────────────────────

def mock_train_function(config: Dict) -> Dict:
    """Simulates a training run producing metrics based on config"""
    import random
    random.seed(config.get("seed", 42))
    
    base_accuracy = 0.75
    
    # Simulate config impact on results
    if config.get("learning_rate", 0.01) < 0.005:
        base_accuracy += 0.05
    if config.get("use_augmentation", False):
        base_accuracy += 0.03
    if config.get("model_size") == "large":
        base_accuracy += 0.04
    
    base_accuracy += random.uniform(-0.02, 0.02)
    
    time.sleep(0.3)   # Simulate training time
    
    return {
        "accuracy": round(min(base_accuracy, 0.99), 4),
        "loss": round(1.0 - base_accuracy, 4),
        "epochs_trained": config.get("epochs", 10)
    }


if __name__ == "__main__":
    tracker = GitAwareExperimentTracker(log_dir="ml_experiments")
    
    # Run several experiments with different configurations
    experiments = [
        ("baseline", {"learning_rate": 0.01, "epochs": 10, "seed": 1}),
        ("low_lr", {"learning_rate": 0.001, "epochs": 10, "seed": 2}),
        ("with_augmentation", {"learning_rate": 0.01, "epochs": 10,
                               "use_augmentation": True, "seed": 3}),
        ("large_model", {"learning_rate": 0.01, "epochs": 10,
                         "model_size": "large", "seed": 4}),
        ("combined_best", {"learning_rate": 0.001, "epochs": 15,
                           "use_augmentation": True, "model_size": "large",
                           "seed": 5}),
    ]
    
    for name, config in experiments:
        tracker.run_experiment(name, config, mock_train_function,
                               warn_on_dirty=True)
    
    # Print full summary
    tracker.print_summary_table(metric_name="accuracy")
    
    # Find and display the best run
    best = tracker.find_best_run("accuracy", mode="max")
    if best:
        print(f"\nBest run: '{best['experiment_name']}' "
              f"with accuracy={best['metrics']['accuracy']}")
        print(f"To reproduce: {tracker.reproduce_command(best)}")
```

### Chapter Summary

- Version control matters more in ML than traditional software because results depend on code, data, configuration, and randomness all evolving together

- The core workflow is add (stage) → commit (snapshot) → push (share); use fetch before pull when you want to inspect remote changes first

- Write commit messages that explain WHY a change was made, not just what — future you (and your team) will thank you

- Use feature/experiment branches for all ML work; never commit experimental work directly to main

- Merge preserves true collaborative history; rebase creates clean linear history but should only be used on your own unpushed/unshared branches

- .gitignore must be configured before your first commit for ML projects — datasets, model checkpoints, and .env files should never enter version control

- Use Git LFS or DVC for large binary files (models, datasets) that genuinely need versioning

- GitHub Actions automate testing, linting, and even model performance validation gates directly in your CI pipeline

- Your GitHub profile is a primary recruiting signal — invest in clean READMEs, organized repository structure, and genuine, working projects

- Leaked credentials require both history rewriting AND immediate credential rotation — removing a file in a new commit alone does not erase it from history

### Cheat Sheet

# Setup
git init
git config --global user.name "Name"
git config --global user.email "email"

# Core workflow
git status
git add file.py / git add .
git commit -m "type: description"
git push origin branch-name
git pull origin branch-name

# Branching
git switch -c new-branch     # Create + switch
git switch main              # Switch
git branch -d branch-name    # Delete (safe)
git merge branch-name        # Merge into current branch
git rebase main               # Replay commits on top of main

# Inspecting
git log --oneline --graph --all
git diff
git diff --staged
git blame file.py

# Undoing
git restore file.py                    # Discard unstaged changes
git restore --staged file.py           # Unstage (keep changes)
git reset --soft HEAD~1                # Undo last commit, keep changes staged
git revert <commit-hash>               # Create new commit that undoes a commit

# Stashing
git stash
git stash pop

# Remote
git remote -v
git remote add upstream <url>
git fetch upstream

### Revision Notes

- fetch = download only; pull = download + merge automatically

- add = stage (preparation); commit = permanent snapshot with message

- Branch naming: feature/, experiment/, fix/, hotfix/, refactor/

- Merge = preserves history with merge commit; rebase = linear history, rewrites hashes

- NEVER rebase shared/pushed branches others have built on top of

- .gitignore BEFORE first commit — especially for data/, models/, .env

- Leaked secret → rotate credential immediately AND rewrite git history (filter-repo/BFG)

- Git LFS / DVC for large binaries — regular git chokes on large files over time

- git stash = temporary shelf for uncommitted work when switching context urgently

- GitHub profile README lives in a repo named exactly your username

### Further Reading

- Pro Git Book (free): https://git-scm.com/book/en/v2

- GitHub Docs — Actions: https://docs.github.com/en/actions

- Conventional Commits Spec: https://www.conventionalcommits.org/

- DVC Documentation: https://dvc.org/doc

- Git LFS: https://git-lfs.com/

- Oh Shit, Git!?! (common Git mistakes and fixes): https://ohshitgit.com/

### Assignment

Build and publish a Complete GitHub Portfolio Repository:

- Create a new public repository for a real (even if simple) ML project — RAG system, classifier, or data pipeline

- Set up the full recommended folder structure from this chapter

- Write a complete .gitignore appropriate for the project

- Make a clean, atomic commit history (no "wip", no "fix typo" spam — squash/rebase as needed before pushing)

- Write a portfolio-quality README following every item in the README checklist, including a results table

- Set up a GitHub Actions workflow that runs your test suite on every push

- Create your profile README repository (username/username) showcasing this and any other projects

- Open at least one real pull request — either on your own repo (simulating team workflow with a feature branch) or, ideally, a genuine small contribution to an open source project with a "good first issue" label

================================================

