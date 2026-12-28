---
lesson_id: MACHINE-LEARNING-CH10-L04
title: "Where ML Fails in Public"
chapter_id: MACHINE-LEARNING-CH10
course_id: MACHINE-LEARNING
status: completed
order: 4
---

# Where ML Fails in Public

## Lesson Overview

A model can perform well during a classroom exercise and still cause harm when used in a real organisation. It may learn from unrepresentative records, predict the wrong thing, fail when the world changes, or encourage people to trust a score more than the evidence supports.

A **model failure** is not always a bug in the software. Sometimes the code runs exactly as designed, but the goal, data, assumptions or deployment process are unsuitable. This lesson examines documented examples and turns them into practical checks for future projects.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why a working model can still fail in a real setting.
- Distinguish a poor prediction from a poorly chosen target or proxy.
- Identify risks involving bias, drift, feedback loops and over-reliance.
- Analyse documented examples without exaggerating what the evidence shows.
- Create a short risk register for a proposed machine-learning application.
- Suggest monitoring, review and fallback controls.

## Four Ways a Real System Can Go Wrong

Before looking at public examples, learn four common causes.

### The Data Does Not Represent the People or Conditions

A model learns from the examples it receives. If a group is missing or underrepresented, its behaviour may be less reliable for that group. Historical data can also contain decisions made under unfair conditions. Repeating those patterns does not make them fair.

### The Target Is a Poor Substitute for the Real Goal

A **proxy** is a measurable substitute used when the real goal is difficult to measure. A company may use cost as a substitute for healthcare need, clicks as a substitute for satisfaction, or past hiring decisions as a substitute for job performance.

A proxy can be convenient and still measure the wrong thing. A model may predict its proxy accurately while failing the real purpose.

### The World Changes

**Data drift** occurs when the input data patterns change over time. **Concept drift** occurs when the relationship between the inputs and the target changes. For example, customer behaviour may change after a new payment method is introduced, or a text classifier may face a new spam campaign.

A model should not be treated as permanently correct after one successful test.

### People Change Their Behaviour Around the Model

When a prediction influences what people see or what actions staff take, the future data can change. A recommender may show popular items more often, then learn from the increased interactions it caused. A risk score may change how staff treat a person, which can affect later records.

This means model behaviour and human behaviour can form a loop.

![A model failure can begin with data or goals and continue through deployment feedback](./04-public-failure-lifecycle.svg)

## Case Study: An Experimental Hiring Tool

In October 2018, Reuters reported that Amazon had discontinued an experimental recruiting tool after problems with gender bias were identified. The report said the system was trained using resumes submitted over a ten-year period, most of which came from men. According to the report, the tool learned patterns that downgraded some wording associated with women and graduates of two women's colleges.

This example should be described carefully. The Reuters account was based on people familiar with the project; it was not a public independent audit of a deployed hiring system. The reporting also said recruiters did not rely solely on the tool's rankings. The lesson is not that every hiring model behaves in the same way. It is that historical selection data can encode unequal past opportunities and a model can learn those patterns.

**Questions to ask:**

- Does the historical data represent all groups and job pathways?
- Is the target job performance, or merely a record of past hiring decisions?
- Could seemingly neutral features act as proxies for protected characteristics?
- Are outcomes reviewed across relevant groups?
- Is there a human process to challenge a result?

## Case Study: A Healthcare Cost Proxy

In a peer-reviewed 2019 paper in Science, Obermeyer and colleagues examined a widely used population-health risk algorithm. The study found that the algorithm used healthcare costs as a proxy for healthcare need. Because Black patients had lower healthcare spending than White patients with similar levels of illness in the studied data, the proxy led the algorithm to underestimate the health needs of Black patients at a given risk score.

The important point is that the algorithm was not necessarily failing to predict healthcare cost. It was predicting the chosen target, but the target did not represent medical need equally. A high score for predicting the wrong proxy can still produce an unfair allocation of help.

**Questions to ask:**

- What is the actual outcome the organisation wants to improve?
- Is the target only a convenient measurement?
- Does the proxy behave similarly across groups?
- Who receives additional help when the model assigns a high score?
- What evidence is needed to check whether the system improves the intended outcome?

## Case Study: Google Flu Trends

Google Flu Trends used patterns in search activity to estimate influenza-like illness in the United States. In a 2014 Science paper, Lazer, Kennedy, King and Vespignani discussed large errors in the estimates. They described a period when the system predicted more than twice the proportion of doctor visits for influenza-like illness reported by the US Centers for Disease Control and Prevention.

The paper highlighted problems with treating large digital traces as a direct replacement for established measurement. Search behaviour can change because of media attention, product changes, new habits or other events that are not equivalent to actual illness. A model that fits historical search patterns may stop working when those patterns change.

The lesson is not that search data is useless. It is that a proxy signal needs independent checks, stable evaluation and a plan for monitoring changes.

**Questions to ask:**

- Does the digital signal measure the outcome or only something correlated with it?
- Does the relationship remain stable over time?
- Is there an independent data source for comparison?
- What happens when media attention changes?
- Can the system explain when its estimate is unreliable?

## Compare the Cases

| Example | Hidden assumption or weakness | Practical lesson |
|---|---|---|
| Experimental hiring tool reported by Reuters (2018) | Historical resumes reflected unequal participation in technical roles | Audit training data and outcomes across groups; past decisions are not automatically fair labels |
| Healthcare risk algorithm studied in Science (2019) | Healthcare cost was used as a substitute for health need | Validate the proxy against the actual goal and check group differences |
| Google Flu Trends examined in Science (2014) | Search behaviour was treated as a stable signal of illness activity | Monitor changing relationships and compare predictions with independent measurements |

These examples involve different systems, purposes and evidence. They should not be treated as proof that every machine-learning model is unsafe. They show why technical accuracy must be considered alongside the intended use, the data, the people affected and the controls around deployment.

## A Practical Failure-Analysis Checklist

Before releasing a model, ask:

1. **Purpose:** What decision will the model support, and is machine learning needed at all?
2. **Target:** Does the target measure the real goal or only a convenient proxy?
3. **Data:** Who is represented, who is missing, and how were records collected?
4. **Evaluation:** Does the test design match how the model will be used?
5. **Groups:** Are errors and coverage examined for relevant groups?
6. **Change:** How will the team detect data drift or concept drift?
7. **Human control:** Who can review, correct or override a prediction?
8. **Fallback:** What happens if the model is unavailable or unreliable?
9. **Monitoring:** Who owns ongoing checks, complaints and incident response?
10. **Stop conditions:** What evidence would cause the system to be paused or withdrawn?

The NIST AI Risk Management Framework describes trustworthiness as a combination of characteristics, including validity, reliability, transparency, accountability, privacy and fairness. No single accuracy score can establish all of these qualities.

## Create a Small Risk Register

For a proposed application, write down:

| Risk | How it could happen | Evidence or monitoring | Control |
|---|---|---|---|
| Unrepresentative data | Some users or situations rarely appear in training | Data coverage and group-level evaluation | Collect better data and define safe fallback behaviour |
| Wrong target | A proxy does not measure the real goal | Compare predictions with the intended outcome | Redefine the target and validate it with domain experts |
| Changing environment | Behaviour shifts after launch | Monitor input patterns and error rates | Revalidate and retrain under a controlled process |
| Over-reliance | Staff treat a score as a final decision | Review overrides and user feedback | Training, explanations and human review |
| Feedback loop | Recommendations affect future interaction data | Exposure and outcome analysis | Exploration, diversity controls and independent evaluation |

A risk register should have an owner and a review date. It is not complete when someone writes a list of risks; the team must decide who will monitor and respond to each one.

## Common Mistakes

- **Blaming only the algorithm:** Data, goals, users and deployment can cause failure even when the code works.
- **Using historical decisions as ground truth without review:** Past outcomes may reflect unequal access or opportunity.
- **Confusing a proxy with the real goal:** A model can predict cost, clicks or historical selection accurately while missing the intended purpose.
- **Assuming a good test score lasts forever:** Input data and real-world relationships change.
- **Ignoring the people affected:** A model can shift work, access or opportunities without a clear appeal process.
- **Treating human review as a magic fix:** Reviewers need time, authority, evidence and training.
- **Presenting an incident as proof that all ML fails:** Analyse what the evidence actually establishes and what it does not.

## Practical Exercise

Choose one application: hiring support, a healthcare reminder, a school recommendation, a product recommender or a fraud alert.

Write a one-page design and risk review:

1. State the real decision and the person affected.
2. Define the target and explain whether it is a direct measure or proxy.
3. Describe the data needed and who might be underrepresented.
4. Choose a baseline and an evaluation design.
5. Identify two ways the model could fail after deployment.
6. Name one monitoring signal for each risk.
7. Describe a human review or appeal process.
8. State a condition under which the system should be paused.

### Answer Guidance

A useful submission describes concrete risks rather than writing “bias” or “bad data” without explanation. For a hiring model, for example, historical hiring outcomes may not be a fair target. A monitoring plan should examine selection outcomes across relevant groups and include a way for candidates or recruiters to challenge an error. A pause condition could be a documented disparity or an unexpected change in input data that has not yet been investigated.

## Knowledge Check

1. How can a model fail even if its code works correctly?
2. What is a proxy, and why can it be dangerous?
3. How did the reported hiring-tool case illustrate risks in historical training data?
4. What was the problem with using healthcare cost as a proxy in the 2019 study?
5. Why did the Google Flu Trends example require independent measurements?
6. What is data drift?
7. Why can a human review process still fail?
8. Name three controls that should exist after deployment.

## Summary

Machine learning works inside real organisations and changes the decisions people make. Failures can arise from unrepresentative data, poorly chosen targets, changing environments or feedback loops. Public case studies show why a model's score is only one part of its evidence. Define the real goal, validate proxies, examine who is affected, monitor changes, provide human review and decide when to pause the system.

## Key Terminology

- **Model failure:** A situation where a model or its use does not meet the intended requirements or causes unacceptable outcomes.
- **Proxy:** A measurable substitute used in place of a harder-to-measure real goal.
- **Historical bias:** Unequal patterns carried forward from earlier records or decisions.
- **Data drift:** A change in the distribution or patterns of model inputs over time.
- **Concept drift:** A change in the relationship between inputs and the outcome being predicted.
- **Feedback loop:** A process where model outputs influence future behaviour and future training data.
- **Monitoring:** Ongoing checks of model inputs, outputs, errors and impacts after deployment.
- **Human review:** A process that allows a person with suitable authority and information to assess a model-supported decision.
- **Fallback:** A safe alternative used when the model is unavailable or unreliable.
- **Risk register:** A record of identified risks, evidence, controls, owners and review actions.

## Further Reading

- Reuters, [Amazon scraps secret AI recruiting tool that showed bias against women (10 October 2018)](https://www.reuters.com/article/us-amazon-com-jobs-automation-insight/amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women-idUSKCN1MK08G/).
- Obermeyer et al., [Dissecting racial bias in an algorithm used to manage the health of populations, Science (2019)](https://doi.org/10.1126/science.aax2342).
- Lazer et al., [The Parable of Google Flu: Traps in Big Data Analysis, Science (2014)](https://doi.org/10.1126/science.1248506).
- [NIST AI Risk Management Framework 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf).
- [An Introduction to Statistical Learning](https://www.statlearning.com/).
