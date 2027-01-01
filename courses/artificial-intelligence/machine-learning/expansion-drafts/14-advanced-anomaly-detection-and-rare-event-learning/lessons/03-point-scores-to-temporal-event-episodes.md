---
lesson_id: MACHINE-LEARNING-EXP14-L03
title: "From Point Scores to Temporal Event Episodes"
chapter_id: MACHINE-LEARNING-EXP14
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 60
order: 3
tags: "temporal-anomaly,event-episodes,hysteresis,event-evaluation"
---

# From Point Scores to Temporal Event Episodes

## Why this matters

A streaming detector may flag several consecutive readings during one equipment incident. Treating each reading as a separate incident can overwhelm the review team and distort evaluation. At the other extreme, a single isolated spike may be noise rather than an actionable event.

A production alerting system therefore needs a rule that converts a sequence of point scores into event episodes. This is different from forecasting the series. Chapter 10 taught chronological forecasting; this lesson concerns the event policy applied after a score has been produced.

## Learning objectives

- Distinguish point-level flags from event episodes.
- Explain persistence, merging, hysteresis and cooldown.
- Implement a simple two-threshold state machine.
- Define event-level matching and false events per exposure period.
- Explain how window size and sampling frequency affect event counts.
- Preserve the original point scores for investigation.

## Prerequisites

Understand anomaly scores, chronological evaluation and the event definition from Lesson 1.

## From points to episodes

A point detector returns one score for every observation. The alerting layer adds temporal policy:

- **Persistence:** require evidence to remain high for a minimum duration.
- **Gap merging:** join nearby alerts when short quiet gaps are not operationally meaningful.
- **Hysteresis:** use a high threshold to start an event and a lower threshold to keep it open.
- **Cooldown:** suppress repeated notifications for an incident that is already being handled.
- **Escalation:** change routing when severity or duration increases.

These rules must match the event definition. If one failure causes a long run of unusual readings, a single episode is usually the correct unit for incident recall.

![Point scores are grouped into intervals before they become operational events.](./03-point-score-to-episode.svg)

## Hysteresis avoids alert flicker

Using one threshold can make an alert repeatedly open and close when scores hover around the boundary. A two-threshold policy has a start threshold T_high and a lower stop threshold T_low:

- Open an episode when the score reaches or exceeds T_high.
- Keep it open while the score remains at or above T_low.
- Close it after the score falls below T_low.
- Apply a minimum duration or cooldown only when the operational definition supports it.

This is a state machine, not a new anomaly detector. It changes alert behaviour, not the underlying score.

![A high entry threshold and lower exit threshold reduce repeated opening and closing near one boundary.](./03-hysteresis-state-machine.svg)

## A simple episode state machine

```bash
python -m pip install numpy
```

```python
import numpy as np

rng = np.random.default_rng(21)
scores = rng.normal(0, 1, 600)
true_events = [(120, 126), (330, 338), (510, 514)]

for start, stop in true_events:
    scores[start:stop] += 3.5

start_threshold = 2.5
stop_threshold = 1.4
active = False
episode_start = None
episodes = []

for index, score in enumerate(scores):
    if not active and score >= start_threshold:
        active = True
        episode_start = index
    elif active and score < stop_threshold:
        episodes.append((episode_start, index - 1))
        active = False
        episode_start = None

if active:
    episodes.append((episode_start, len(scores) - 1))

event_hits = sum(
    any(not (end < start or begin >= stop)
        for begin, end in episodes)
    for start, stop in true_events
)

print("Detected episodes:", len(episodes))
print("Known events matched:", event_hits, "of", len(true_events))
print("Episode intervals:", episodes)
```

With the fixed seed, the example creates four episodes and matches all three injected event windows. One isolated episode is a false event. The result depends on the synthetic score distribution and chosen thresholds.

## Evaluate at the event level

For event-level evaluation, specify how an alert episode matches an incident. A simple overlap rule counts an event as detected when an alert interval intersects the labelled incident interval for the same entity. More demanding rules may require a minimum overlap or a maximum detection delay.

Useful measures include:

- **Event recall:** labelled incidents matched by at least one alert episode divided by all labelled incidents.
- **False events per exposure:** unmatched alert episodes divided by operating hours, days or another risk exposure.
- **Detection delay:** time from incident start to the first matching alert.
- **Duplicate alert rate:** extra notifications generated for an already-open event.

Point precision and event precision answer different questions. Preserve both when they matter.

## Sampling frequency changes the policy

A five-point persistence rule means five seconds in a high-frequency stream but five hours in an hourly dataset. Express rules in elapsed time when possible. Handle missing intervals explicitly: a missing sensor heartbeat must not automatically be interpreted as a quiet period.

Cooldown should also be entity-aware. A cooldown applied across an entire fleet may suppress an unrelated failure on another machine.

## Common mistakes

- **Counting every flagged row as a separate incident.** Group points using a documented event policy.
- **Merging every nearby alert.** A broad gap can collapse distinct incidents.
- **Using the same start and stop threshold without considering flicker.** Hysteresis can stabilise the state.
- **Ignoring detection delay.** An event found after it has ended may not be useful.
- **Evaluating only point recall.** An operational outcome may be incident-level.
- **Discarding raw scores after aggregation.** Reviewers need the original timeline.

## Practical exercise

A network monitor scores requests every second. A labelled incident lasts 40 seconds. The detector produces three short bursts of high scores within that period.

1. Should the bursts become one event or three notifications?
2. Design start, stop and cooldown rules.
3. Define an event-matching rule.
4. Choose a denominator for false events per exposure.
5. Explain how missing telemetry should affect episode closure.

### Answer guidance

The alert policy should follow the incident definition and review workflow. A single incident may produce one open episode with repeated score updates, not three separate cases. Define a same-entity temporal overlap rule, use a relevant exposure such as service-hours, and do not treat missing telemetry as evidence that the incident has ended.

## Summary

Point scores are not yet operational events. Persistence, gap merging, hysteresis and cooldown define how scores become episodes. Evaluate both point-level detection and event-level outcomes, including detection delay and false events per exposure. Keep the policy tied to the real incident definition and preserve the underlying score timeline.

## Key terminology

| Term | Meaning |
|---|---|
| Episode | A time interval treated as one operational event. |
| Hysteresis | Different thresholds for entering and leaving an alert state. |
| Persistence | Minimum duration or repeated evidence rule before opening an alert. |
| Cooldown | Period during which duplicate notifications are suppressed. |
| Detection delay | Time between an incident start and its first matching alert. |
| Event recall | Fraction of labelled incidents matched by at least one alert episode. |

## Knowledge check

1. Why is a point flag not necessarily an event?
2. What problem does hysteresis address?
3. How should the event matching rule be defined?
4. Why is false events per operating hour useful?
5. What is lost if only aggregated episodes are retained?

### Answers

1. Several flagged points may belong to one incident, or an isolated point may be noise.
2. It reduces repeated opening and closing near a single threshold.
3. It should specify entity, time overlap, delay and any minimum evidence requirement.
4. It expresses workload relative to the amount of time or operation at risk.
5. The exact point-score pattern needed for investigation is lost.
