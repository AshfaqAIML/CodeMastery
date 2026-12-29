import { PrismaClient } from "@prisma/client"
import { PrismaNeon } from "@prisma/adapter-neon"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"
import { readFileSync, existsSync } from "node:fs"
import { resolve, posix } from "node:path"
import { subjectsPart1 } from "../../../prisma/seed-subjects-1"

function createClient(): PrismaClient {
  const url = process.env.DATABASE_URL ?? ""
  if (url.startsWith("file:")) return new PrismaClient() // local SQLite dev
  // Neon serverless Postgres — mirror the production client (src/lib/db.ts)
  // so pooled endpoints and TLS behave identically.
  if (url.startsWith("neon://") || /neon\.tech/.test(url)) {
    return new PrismaClient({ adapter: new PrismaNeon({ connectionString: url }) })
  }
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) })
}
const db = createClient()

const REPO_ROOT = process.cwd()
const SOURCE_BRANCH = "main"
const RAW_BASE = "https://raw.githubusercontent.com/AshfaqAIML/CodeMastery/" + SOURCE_BRANCH + "/"

// Keep this subject object as a static literal. The content manifest scanner
// reads it without importing this database-backed seed.
const subject = {
  "slug": "machine-learning",
  "name": "Machine Learning",
  "tagline": "Teaching computers to learn from data.",
  "description": "From linear regression to neural networks. Learn how machines learn — supervised, unsupervised, and the math behind it. A complete 12-chapter, 48-lesson beginner-to-competency course.",
  "icon": "Brain",
  "color": "oklch(0.72 0.16 162)",
  "category": "AI/ML",
  "order": 8,
  "status": "COMPLETE",
  "modules": [
    {
      "slug": "chapter-01",
      "title": "Chapter 1 — A Tour of Machine Learning",
      "summary": "Preview the whole craft through its four published pillars — the idea, regression, classification and evaluation — before the course rebuilds each from the ground up.",
      "order": 1,
      "difficulty": "beginner",
      "estimatedMinutes": 120,
      "tutorials": [
        {
          "slug": "what-is-machine-learning",
          "title": "What Is Machine Learning?",
          "summary": "What Is Machine Learning? — part of Chapter 1: A Tour of Machine Learning.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/01-a-tour-of-machine-learning/lessons/01-what-is-machine-learning.md"
        },
        {
          "slug": "introduction-to-ml",
          "title": "Introduction to Machine Learning",
          "summary": "Introduction to Machine Learning — part of Chapter 1: A Tour of Machine Learning.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "legacySlug": "introduction-to-ml"
        },
        {
          "slug": "linear-regression",
          "title": "Linear Regression",
          "summary": "Linear Regression — part of Chapter 1: A Tour of Machine Learning.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "legacySlug": "linear-regression"
        },
        {
          "slug": "classification",
          "title": "Classification",
          "summary": "Classification — part of Chapter 1: A Tour of Machine Learning.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "legacySlug": "classification"
        },
        {
          "slug": "model-evaluation",
          "title": "Model Evaluation and Cross-Validation",
          "summary": "Model Evaluation and Cross-Validation — part of Chapter 1: A Tour of Machine Learning.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 5,
          "legacySlug": "model-evaluation"
        },
        {
          "slug": "how-this-course-is-organized",
          "title": "How This Course Is Organized",
          "summary": "How This Course Is Organized — part of Chapter 1: A Tour of Machine Learning.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 6,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/01-a-tour-of-machine-learning/lessons/06-how-this-course-is-organized.md"
        }
      ]
    },
    {
      "slug": "chapter-02",
      "title": "Chapter 2 — Data: The Raw Material",
      "summary": "Learn to inspect data as a structured collection of records, choose legitimate prediction inputs, repair quality problems responsibly, and preserve a genuinely unseen evaluation set. This chapter turns the machine-learning idea from Chapter 1 into a trustworthy dataset that is ready for the first algorithms in Chapter 3.",
      "order": 2,
      "difficulty": "beginner",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "what-data-looks-like",
          "title": "What Data Looks Like",
          "summary": "What Data Looks Like — part of Chapter 2: Data: The Raw Material.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/02-data-the-raw-material/lessons/01-what-data-looks-like.md"
        },
        {
          "slug": "features-and-labels",
          "title": "Features and Labels",
          "summary": "Features and Labels — part of Chapter 2: Data: The Raw Material.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/02-data-the-raw-material/lessons/02-features-and-labels.md"
        },
        {
          "slug": "cleaning-real-data",
          "title": "Cleaning Real Data",
          "summary": "Cleaning Real Data — part of Chapter 2: Data: The Raw Material.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/02-data-the-raw-material/lessons/03-cleaning-real-data.md"
        },
        {
          "slug": "splitting-data-honestly",
          "title": "Splitting Data Honestly",
          "summary": "Splitting Data Honestly — part of Chapter 2: Data: The Raw Material.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/02-data-the-raw-material/lessons/04-splitting-data-honestly.md"
        }
      ]
    },
    {
      "slug": "chapter-03",
      "title": "Chapter 3 — Your First Learning Algorithms",
      "summary": "Build two foundational numerical prediction methods from the ground up: k-nearest-neighbour regression and linear regression. Begin with calculations that can be checked by hand, then reproduce the methods in Python and learn how to recognise weak or misleading fits.",
      "order": 3,
      "difficulty": "beginner",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "nearest-neighbour-learning",
          "title": "Nearest-Neighbour Learning",
          "summary": "Nearest-Neighbour Learning — part of Chapter 3: Your First Learning Algorithms.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/03-your-first-learning-algorithms/lessons/01-nearest-neighbour-learning.md"
        },
        {
          "slug": "linear-regression-properly",
          "title": "Linear Regression, Properly",
          "summary": "Linear Regression, Properly — part of Chapter 3: Your First Learning Algorithms.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/03-your-first-learning-algorithms/lessons/02-linear-regression-properly.md"
        },
        {
          "slug": "squared-error-and-what-minimising-it-means",
          "title": "Squared Error and What Minimising It Means",
          "summary": "Squared Error and What Minimising It Means — part of Chapter 3: Your First Learning Algorithms.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/03-your-first-learning-algorithms/lessons/03-squared-error-and-what-minimising-it-means.md"
        },
        {
          "slug": "seeing-underfit-and-overfit",
          "title": "Seeing Underfit and Overfit",
          "summary": "Seeing Underfit and Overfit — part of Chapter 3: Your First Learning Algorithms.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/03-your-first-learning-algorithms/lessons/04-seeing-underfit-and-overfit.md"
        }
      ]
    },
    {
      "slug": "chapter-04",
      "title": "Chapter 4 — Classification, Properly",
      "summary": "Learn two foundational classification models and the measurements needed to judge them. Logistic regression turns weighted feature information into a probability and a decision. Decision trees follow learned questions to a class prediction. Confusion matrices, precision, recall, F1 and threshold choices help you decide whether the errors are acceptable.",
      "order": 4,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "logistic-regression-scoring-into-categories",
          "title": "Logistic Regression: Scoring into Categories",
          "summary": "Logistic Regression: Scoring into Categories — part of Chapter 4: Classification, Properly.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/04-classification-properly/lessons/01-logistic-regression-scoring-into-categories.md"
        },
        {
          "slug": "decision-trees",
          "title": "Decision Trees",
          "summary": "Decision Trees — part of Chapter 4: Classification, Properly.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/04-classification-properly/lessons/02-decision-trees.md"
        },
        {
          "slug": "precision-recall-and-the-trade-off",
          "title": "Precision, Recall and the Trade-Off",
          "summary": "Precision, Recall and the Trade-Off — part of Chapter 4: Classification, Properly.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/04-classification-properly/lessons/03-precision-recall-and-the-trade-off.md"
        },
        {
          "slug": "comparing-classifiers",
          "title": "Comparing Classifiers",
          "summary": "Comparing Classifiers — part of Chapter 4: Classification, Properly.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/04-classification-properly/lessons/04-comparing-classifiers.md"
        }
      ]
    },
    {
      "slug": "chapter-05",
      "title": "Chapter 5 — Evaluation, Properly",
      "summary": "Learn to evaluate a model across more than one convenient split, understand exactly which classification errors it makes, compare ranking quality across decision thresholds, and detect information leakage before it inflates a score. The chapter moves from cross-validation to the confusion matrix, ROC/AUC and a practical leakage audit.",
      "order": 5,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "cross-validation-properly",
          "title": "Cross-Validation, Properly",
          "summary": "Cross-Validation, Properly — part of Chapter 5: Evaluation, Properly.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/05-evaluation-properly/lessons/01-cross-validation-properly.md"
        },
        {
          "slug": "the-confusion-matrix",
          "title": "The Confusion Matrix",
          "summary": "The Confusion Matrix — part of Chapter 5: Evaluation, Properly.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/05-evaluation-properly/lessons/02-the-confusion-matrix.md"
        },
        {
          "slug": "roc-and-auc-gently",
          "title": "ROC and AUC, Gently",
          "summary": "ROC and AUC, Gently — part of Chapter 5: Evaluation, Properly.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/05-evaluation-properly/lessons/03-roc-and-auc-gently.md"
        },
        {
          "slug": "leakage-the-silent-killer",
          "title": "Leakage: The Silent Killer",
          "summary": "Leakage: The Silent Killer — part of Chapter 5: Evaluation, Properly.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/05-evaluation-properly/lessons/04-leakage-the-silent-killer.md"
        }
      ]
    },
    {
      "slug": "chapter-06",
      "title": "Chapter 6 — Neural Networks, Gently",
      "summary": "Open the door to neural networks by building from one artificial neuron to a small multilayer network. Learners calculate weighted sums by hand, explore hidden layers and activation functions, train a small classifier on a curved two-dimensional pattern, read its learning curve, and decide when a neural approach is worth its added complexity. This is an introductory bridge before the dedicated Deep Learning course.",
      "order": 6,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "a-neuron-as-a-simple-calculator",
          "title": "A Neuron as a Simple Calculator",
          "summary": "A Neuron as a Simple Calculator — part of Chapter 6: Neural Networks, Gently.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/06-neural-networks-gently/lessons/01-a-neuron-as-a-simple-calculator.md"
        },
        {
          "slug": "layers-and-activation-functions",
          "title": "Layers and Activation Functions",
          "summary": "Layers and Activation Functions — part of Chapter 6: Neural Networks, Gently.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/06-neural-networks-gently/lessons/02-layers-and-activation-functions.md"
        },
        {
          "slug": "training-a-tiny-network",
          "title": "Training a Tiny Network",
          "summary": "Training a Tiny Network — part of Chapter 6: Neural Networks, Gently.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/06-neural-networks-gently/lessons/03-training-a-tiny-network.md"
        },
        {
          "slug": "when-to-reach-for-neural-networks",
          "title": "When to Reach for Neural Networks",
          "summary": "When to Reach for Neural Networks — part of Chapter 6: Neural Networks, Gently.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/06-neural-networks-gently/lessons/04-when-to-reach-for-neural-networks.md"
        }
      ]
    },
    {
      "slug": "chapter-07",
      "title": "Chapter 7 — Learning without Labels",
      "summary": "Move from supervised prediction to discovering structure in data without supplied target labels. Learners explore the purpose and limits of unsupervised learning, perform k-means clustering, compress numerical data with Principal Component Analysis, and identify unusual examples using distance and local-density ideas. The central theme is interpretation: algorithmic groups and flags must be checked against the data and the real-world question.",
      "order": 7,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "learning-without-labels",
          "title": "Learning without Labels",
          "summary": "Learning without Labels — part of Chapter 7: Learning without Labels.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/07-learning-without-labels/lessons/01-learning-without-labels.md"
        },
        {
          "slug": "clustering-with-k-means",
          "title": "Clustering with k-Means",
          "summary": "Clustering with k-Means — part of Chapter 7: Learning without Labels.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/07-learning-without-labels/lessons/02-clustering-with-k-means.md"
        },
        {
          "slug": "seeing-structure-pca-gently",
          "title": "Seeing Structure: PCA, Gently",
          "summary": "Seeing Structure: PCA, Gently — part of Chapter 7: Learning without Labels.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/07-learning-without-labels/lessons/03-seeing-structure-pca-gently.md"
        },
        {
          "slug": "anomaly-detection",
          "title": "Anomaly Detection",
          "summary": "Anomaly Detection — part of Chapter 7: Learning without Labels.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/07-learning-without-labels/lessons/04-anomaly-detection.md"
        }
      ]
    },
    {
      "slug": "chapter-08",
      "title": "Chapter 8 — The Practical Workflow",
      "summary": "Bring the earlier methods together into a professional, repeatable workflow. Learners translate a real request into a measurable prediction task, prepare mixed data inside leakage-safe pipelines, compare experiments under consistent conditions, and deliver a small project with documented results.",
      "order": 8,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "starting-a-project-question-data-model",
          "title": "Starting a Project: Question, Data, Model",
          "summary": "Starting a Project: Question, Data, Model — part of Chapter 8: The Practical Workflow.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/08-the-practical-workflow/lessons/01-starting-a-project-question-data-model.md"
        },
        {
          "slug": "preprocessing-pipelines",
          "title": "Preprocessing Pipelines",
          "summary": "Preprocessing Pipelines — part of Chapter 8: The Practical Workflow.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/08-the-practical-workflow/lessons/02-preprocessing-pipelines.md"
        },
        {
          "slug": "tracking-experiments",
          "title": "Tracking Experiments",
          "summary": "Tracking Experiments — part of Chapter 8: The Practical Workflow.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/08-the-practical-workflow/lessons/03-tracking-experiments.md"
        },
        {
          "slug": "a-complete-mini-project",
          "title": "A Complete Mini-Project",
          "summary": "A Complete Mini-Project — part of Chapter 8: The Practical Workflow.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/08-the-practical-workflow/lessons/04-a-complete-mini-project.md"
        }
      ]
    },
    {
      "slug": "chapter-09",
      "title": "Chapter 9 — Pitfalls and Debugging",
      "summary": "Build the diagnostic instincts needed to recognise when a model is not adding value, why its training may fail, how class imbalance changes evaluation, and which metrics should guide a real decision. Learners practise treating weak results as evidence to investigate rather than a reason to reach immediately for a more complex algorithm.",
      "order": 9,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "baselines-first",
          "title": "Baselines First",
          "summary": "Baselines First — part of Chapter 9: Pitfalls and Debugging.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/09-pitfalls-and-debugging/lessons/01-baselines-first.md"
        },
        {
          "slug": "debugging-a-model-that-wont-learn",
          "title": "Debugging a Model That Won't Learn",
          "summary": "Debugging a Model That Won't Learn — part of Chapter 9: Pitfalls and Debugging.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/09-pitfalls-and-debugging/lessons/02-debugging-a-model-that-wont-learn.md"
        },
        {
          "slug": "class-imbalance",
          "title": "Class Imbalance",
          "summary": "Class Imbalance — part of Chapter 9: Pitfalls and Debugging.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/09-pitfalls-and-debugging/lessons/03-class-imbalance.md"
        },
        {
          "slug": "choosing-the-metric-that-matters",
          "title": "Choosing the Metric That Matters",
          "summary": "Choosing the Metric That Matters — part of Chapter 9: Pitfalls and Debugging.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/09-pitfalls-and-debugging/lessons/04-choosing-the-metric-that-matters.md"
        }
      ]
    },
    {
      "slug": "chapter-10",
      "title": "Chapter 10 — Machine Learning in the Wild",
      "summary": "Explore how machine learning is used in practical applications: recommending items, classifying messages, forecasting future values and supporting decisions. Learners build small examples, choose appropriate evaluation strategies and examine documented public failures to understand the limits of deployed systems.",
      "order": 10,
      "difficulty": "advanced",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "recommendation-systems",
          "title": "Recommendation Systems",
          "summary": "Recommendation Systems — part of Chapter 10: Machine Learning in the Wild.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/10-machine-learning-in-the-wild/lessons/01-recommendation-systems.md"
        },
        {
          "slug": "text-classification-in-practice",
          "title": "Text Classification in Practice",
          "summary": "Text Classification in Practice — part of Chapter 10: Machine Learning in the Wild.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/10-machine-learning-in-the-wild/lessons/02-text-classification-in-practice.md"
        },
        {
          "slug": "forecasting-numbers",
          "title": "Forecasting Numbers",
          "summary": "Forecasting Numbers — part of Chapter 10: Machine Learning in the Wild.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/10-machine-learning-in-the-wild/lessons/03-forecasting-numbers.md"
        },
        {
          "slug": "where-ml-fails-in-public",
          "title": "Where ML Fails in Public",
          "summary": "Where ML Fails in Public — part of Chapter 10: Machine Learning in the Wild.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/10-machine-learning-in-the-wild/lessons/04-where-ml-fails-in-public.md"
        }
      ]
    },
    {
      "slug": "chapter-11",
      "title": "Chapter 11 — Capstone Project",
      "summary": "Own the complete machine-learning workflow on a real dataset, from a precise question to a reproducible model, honest evaluation and a clear presentation. The capstone brings together data understanding, problem framing, baselines, preprocessing, model selection, evaluation, error analysis and responsible reporting.",
      "order": 11,
      "difficulty": "advanced",
      "estimatedMinutes": 60,
      "tutorials": [
        {
          "slug": "choose-a-real-dataset-and-question",
          "title": "Choose a Real Dataset and Question",
          "summary": "Choose a Real Dataset and Question — part of Chapter 11: Capstone Project.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/11-capstone-project/lessons/01-choose-a-real-dataset-and-question.md"
        },
        {
          "slug": "build-and-evaluate",
          "title": "Build and Evaluate",
          "summary": "Build and Evaluate — part of Chapter 11: Capstone Project.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/11-capstone-project/lessons/02-build-and-evaluate.md"
        },
        {
          "slug": "present-the-results",
          "title": "Present the Results",
          "summary": "Present the Results — part of Chapter 11: Capstone Project.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/11-capstone-project/lessons/03-present-the-results.md"
        }
      ]
    },
    {
      "slug": "chapter-12",
      "title": "Chapter 12 — Final Assessment and Next Steps",
      "summary": "Review the complete Machine Learning course, demonstrate understanding through a consolidated mock examination and choose an informed next learning direction based on evidence, interests and remaining skill gaps.",
      "order": 12,
      "difficulty": "advanced",
      "estimatedMinutes": 60,
      "tutorials": [
        {
          "slug": "consolidated-self-assessment",
          "title": "Consolidated Self-Assessment",
          "summary": "Consolidated Self-Assessment — part of Chapter 12: Final Assessment and Next Steps.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/12-final-assessment-and-next-steps/lessons/01-consolidated-self-assessment.md"
        },
        {
          "slug": "mock-final-assessment",
          "title": "Mock Final Assessment",
          "summary": "Mock Final Assessment — part of Chapter 12: Final Assessment and Next Steps.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/12-final-assessment-and-next-steps/lessons/02-mock-final-assessment.md"
        },
        {
          "slug": "where-machine-learning-takes-you-next",
          "title": "Where Machine Learning Takes You Next",
          "summary": "Where Machine Learning Takes You Next — part of Chapter 12: Final Assessment and Next Steps.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/artificial-intelligence/machine-learning/chapters/12-final-assessment-and-next-steps/lessons/03-where-machine-learning-takes-you-next.md"
        }
      ]
    }
  ]
}

function parseFrontmatter(markdown: string): { meta: Record<string,string>; body: string } {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
  if (!match) throw new Error("Lesson is missing YAML frontmatter.")
  const meta: Record<string,string> = {}
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!pair) continue
    let value = pair[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1,-1)
    }
    meta[pair[1]] = value
  }
  return { meta, body: markdown.slice(match[0].length) }
}

function sectionItems(markdown: string, headings: string[]): string[] {
  const wanted = new Set(headings.map(heading => heading.toLowerCase()))
  const lines = markdown.split("\n")
  for (let i = 0; i < lines.length; i++) {
    const heading = lines[i].match(/^#{2,3}\s+(.+?)\s*$/)
    if (!heading || !wanted.has(heading[1].trim().toLowerCase())) continue
    const items: string[] = []
    for (let j = i + 1; j < lines.length; j++) {
      if (/^#{1,3}\s+/.test(lines[j])) break
      const item = lines[j].match(/^\s*(?:[-*+]\s+|\d+[.)]\s+)(.+)$/)?.[1]?.trim()
      if (item) items.push(item)
    }
    return items
  }
  return []
}

function firstLessonParagraph(markdown: string): string {
  const heading = markdown.match(/^#{2,3}\s+(?:Lesson Overview|Introduction|Overview)\s*\n+([\s\S]*?)(?=^#{2,3}\s+|^!\[|$)/im)
  if (heading) return heading[1].trim().split(/\n\s*\n/)[0].replace(/\s+/g," ").slice(0,420)
  const paragraph = markdown.match(/^(?!#|!|\|)([^\n].*(?:\n(?!\n|#|!|\|)[^\n].*)*)/m)
  return paragraph?.[1]?.trim().replace(/\s+/g," ").slice(0,420) || ""
}

function summaryFromMarkdown(markdown: string, fallback: string): string {
  const summary = markdown.match(/^\*\*Summary\.\*\*\s*(.+)$/im)
  return summary?.[1]?.trim() || firstLessonParagraph(markdown) || fallback
}

function rewriteLocalImages(markdown: string, sourcePath: string): string {
  const sourceDir = posix.dirname(sourcePath)
  return markdown.replace(/(!\[[^\]]*\]\()((?:\.\.?\/)?[^)\s]+\.(?:svg|png|jpe?g|webp|gif))(\))/gi,
    (_whole, before: string, relative: string, after: string) => {
      const assetPath = posix.normalize(posix.join(sourceDir,relative))
      if (!assetPath.startsWith("courses/artificial-intelligence/machine-learning/")) {
        throw new Error("Diagram reference escapes the Machine Learning course: " + sourcePath + " -> " + relative)
      }
      const absolutePath = resolve(REPO_ROOT,assetPath)
      if (!existsSync(absolutePath)) throw new Error("Missing lesson image: " + assetPath)
      return before + RAW_BASE + assetPath + after
    })
}

function loadLesson(lesson: any, chapterNumber: number, chapterTitle: string) {
  if (lesson.legacySlug) {
    const legacy = legacyLessons.get(lesson.legacySlug)
    if (!legacy) throw new Error("Missing legacy fallback lesson: " + lesson.legacySlug)
    return {
      title:legacy.title,
      summary:legacy.summary,
      content:legacy.content,
      difficulty:legacy.difficulty || "beginner",
      estimatedMinutes:legacy.estimatedMinutes || 15,
      tags:legacy.tags || "machine-learning",
      learningObjectives:[],
      prerequisites:[],
      whereItFits:"Chapter 1 — A Tour of Machine Learning; preserved from the original live introduction.",
      keyTakeaways:[],
      selfAssessment:[]
    }
  }

  const sourcePath = lesson.sourcePath as string
  const absolutePath = resolve(REPO_ROOT,sourcePath)
  if (!existsSync(absolutePath)) throw new Error("Missing canonical lesson: " + sourcePath)
  const raw = readFileSync(absolutePath,"utf8")
  const parsed = parseFrontmatter(raw)
  const meta = parsed.meta
  const expectedLessonId = `MACHINE-LEARNING-CH${String(chapterNumber).padStart(2,"0")}-L${String(lesson.order).padStart(2,"0")}`
  if (meta.course_id !== "MACHINE-LEARNING") throw new Error(sourcePath + ": course_id mismatch.")
  if (meta.chapter_id !== `MACHINE-LEARNING-CH${String(chapterNumber).padStart(2,"0")}`) throw new Error(sourcePath + ": chapter_id mismatch.")
  if (meta.lesson_id !== expectedLessonId) throw new Error(sourcePath + ": lesson_id mismatch; expected " + expectedLessonId)
  if (meta.status !== "completed") throw new Error(sourcePath + ": non-legacy lesson must have completed manuscript status.")
  if (meta.title && meta.title !== lesson.title) throw new Error(sourcePath + ": frontmatter title mismatch.")
  const body = rewriteLocalImages(parsed.body.trim(),sourcePath)
  const difficulty = meta.difficulty || lesson.difficulty || "beginner"
  const minutes = Number.parseInt(meta.estimated_minutes || meta.estimatedMinutes || String(lesson.estimatedMinutes || 20),10)
  return {
    title:meta.title || lesson.title,
    summary:summaryFromMarkdown(body,lesson.summary),
    content:body,
    difficulty,
    estimatedMinutes:Number.isFinite(minutes) && minutes>0 ? minutes : 20,
    tags:meta.tags || "machine-learning",
    learningObjectives:sectionItems(body,["Learning Objectives","Learning objectives"]),
    prerequisites:sectionItems(body,["Prerequisites"]),
    whereItFits:`Chapter ${chapterNumber} — ${chapterTitle}.`,
    keyTakeaways:sectionItems(body,["Key Takeaways","Key takeaways"]),
    selfAssessment:sectionItems(body,["Knowledge Check","Knowledge check","Knowledge Assessment","Knowledge assessment"])
  }
}

const baseSubject = subjectsPart1.find(item => item.slug === subject.slug)
if (!baseSubject) throw new Error("The original Machine Learning catalog subject was not found in prisma/seed-subjects-1.ts")
const legacyLessons = new Map(baseSubject.modules.flatMap(module => module.tutorials).map(tutorial => [tutorial.slug,tutorial] as const))

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required to seed Machine Learning.")
  const domain = await db.domain.findUnique({ where:{ slug:"artificial-intelligence" } })
  if (!domain) throw new Error("Artificial Intelligence domain is missing; run the base catalog seed first.")

  const subjectRecord = await db.subject.upsert({
    where:{ slug:subject.slug },
    create:{
      slug:subject.slug,name:subject.name,tagline:subject.tagline,description:subject.description,
      icon:subject.icon,color:subject.color,category:subject.category,order:subject.order,
      status:subject.status,published:true,domainId:domain.id
    },
    update:{
      name:subject.name,tagline:subject.tagline,description:subject.description,
      icon:subject.icon,color:subject.color,category:subject.category,order:subject.order,
      status:subject.status,published:true,domainId:domain.id
    }
  })

  let preservedExisting = 0
  let restoredLegacyFallbacks = 0
  let insertedOrUpdated = 0
  let expectedLessons = 0

  for (const [chapterIndex,module] of subject.modules.entries()) {
    const chapterNumber = chapterIndex + 1
    const moduleRecord = await db.module.upsert({
      where:{ subjectId_slug:{ subjectId:subjectRecord.id, slug:module.slug } },
      create:{
        subjectId:subjectRecord.id,slug:module.slug,title:module.title,summary:module.summary,
        order:module.order,difficulty:module.difficulty,estimatedMinutes:module.estimatedMinutes
      },
      update:{
        title:module.title,summary:module.summary,order:module.order,
        difficulty:module.difficulty,estimatedMinutes:module.estimatedMinutes
      }
    })

    for (const lesson of module.tutorials) {
      expectedLessons++
      const existing = await db.tutorial.findUnique({
        where:{ subjectId_slug:{ subjectId:subjectRecord.id,slug:lesson.slug } },
        select:{ id:true }
      })

      if (lesson.legacySlug && existing) {
        // Preserve the existing live tutorial, quizzes and learner-progress links.
        // Move only its chapter placement and order.
        await db.tutorial.update({
          where:{ id:existing.id },
          data:{ moduleId:moduleRecord.id,order:lesson.order,published:true }
        })
        preservedExisting++
        continue
      }

      const content = loadLesson(lesson,chapterNumber,module.title.replace(/^Chapter \d+ — /,""))
      await db.tutorial.upsert({
        where:{ subjectId_slug:{ subjectId:subjectRecord.id,slug:lesson.slug } },
        create:{
          subjectId:subjectRecord.id,moduleId:moduleRecord.id,slug:lesson.slug,
          title:content.title,summary:content.summary,content:content.content,
          difficulty:content.difficulty,estimatedMinutes:content.estimatedMinutes,tags:content.tags,
          order:lesson.order,published:true,
          learningObjectives:JSON.stringify(content.learningObjectives),
          prerequisites:JSON.stringify(content.prerequisites),whereItFits:content.whereItFits,
          keyTakeaways:JSON.stringify(content.keyTakeaways),selfAssessment:JSON.stringify(content.selfAssessment)
        },
        update:{
          moduleId:moduleRecord.id,title:content.title,summary:content.summary,content:content.content,
          difficulty:content.difficulty,estimatedMinutes:content.estimatedMinutes,tags:content.tags,
          order:lesson.order,published:true,
          learningObjectives:JSON.stringify(content.learningObjectives),
          prerequisites:JSON.stringify(content.prerequisites),whereItFits:content.whereItFits,
          keyTakeaways:JSON.stringify(content.keyTakeaways),selfAssessment:JSON.stringify(content.selfAssessment)
        }
      })
      insertedOrUpdated++
      if (lesson.legacySlug) restoredLegacyFallbacks++
    }
  }

  // Remove only the obsolete fundamentals module, and only after its lessons
  // have been moved. Never delete a tutorial or learner record here.
  const oldModule = await db.module.findUnique({
    where:{ subjectId_slug:{ subjectId:subjectRecord.id,slug:"fundamentals" } }
  })
  if (oldModule) {
    const remaining = await db.tutorial.count({ where:{ moduleId:oldModule.id } })
    if (remaining === 0) await db.module.delete({ where:{ id:oldModule.id } })
    else console.warn("Legacy fundamentals module retained; it still contains " + remaining + " lesson(s).")
  }

  const publishedCount = await db.tutorial.count({ where:{ subjectId:subjectRecord.id,published:true } })
  const chapterCount = await db.module.count({ where:{ subjectId:subjectRecord.id } })
  if (expectedLessons !== 48 || chapterCount < 12 || publishedCount < 48) {
    throw new Error("Publication verification failed: expected 48 lessons in 12 chapters; found " + publishedCount + " published lessons in " + chapterCount + " modules.")
  }

  console.log("Machine Learning publication seed completed.")
  console.log({ course:subject.slug,chapters:chapterCount,expectedLessons,publishedLessons:publishedCount,preservedExisting,restoredLegacyFallbacks,insertedOrUpdated })
}

main()
  .catch(error => {
    console.error("Machine Learning seed failed:",error)
    process.exitCode = 1
  })
  .finally(async () => { await db.$disconnect() })
