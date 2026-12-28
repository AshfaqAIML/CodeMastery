---
lesson_id: MACHINE-LEARNING-CH10-L01
title: "Recommendation Systems"
chapter_id: MACHINE-LEARNING-CH10
course_id: MACHINE-LEARNING
status: completed
order: 1
---

# Recommendation Systems

## Lesson Overview

A friend who knows your taste may suggest a film, book or restaurant. A shop or streaming service faces the same problem at a much larger scale: it has many items and needs to decide which ones a particular person may find useful.

A **recommendation system**, also called a recommender, is a system that ranks or suggests items for a user. The items might be films, songs, products, courses, news stories or places. This lesson explains how recommenders use interaction data, how to build a small item-based recommender, and why a recommendation is not the same as a guaranteed preference.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what a recommender system does and name common application types.
- Distinguish explicit feedback from implicit feedback.
- Explain popularity-based, content-based and collaborative-filtering approaches.
- Build a small item-to-item recommender from an interaction table.
- Evaluate a recommendation list with a top-K measure.
- Explain cold start, popularity bias and feedback loops.

## From a Friend's Suggestion to a Recommendation System

Imagine a friend recommends a film after you both enjoyed a science-fiction movie. The friend has used a pattern: people who like one film may also like another.

A recommender uses data to find similar patterns. It may use:

- Items a person rated or purchased.
- Items that people with similar histories consumed.
- Descriptions, categories or other item information.
- Context such as the time, device or current activity, when appropriate and permitted.

A recommendation system usually needs to answer two questions:

1. Which items should be considered for this user?
2. In what order should those items be shown?

Large production recommenders often separate these jobs. A **retrieval** stage quickly finds a manageable set of possible items. A **ranking** stage orders those candidates for the current user and context. This is similar to searching a library shelf first, then choosing the most relevant books from the shelf. TensorFlow Recommenders describes this two-stage pattern in its retrieval and ranking material.

![A recommender retrieves candidates, ranks them, presents items and receives feedback](./01-recommender-workflow.svg)

## Three Common Approaches

### Popularity-Based Recommendations

A popularity system recommends items that are popular overall or within a group. It is a useful baseline and works even when a new user has no history.

Its weakness is that it can show the same items to everyone. Popularity also changes with time, location and exposure.

### Content-Based Recommendations

A content-based system compares item descriptions or properties. If a learner has read several beginner Python lessons, the system might suggest lessons with similar topics and difficulty.

This method can recommend a new item when its description or metadata is available. It may struggle to introduce users to items that look unlike their past choices.

### Collaborative Filtering

**Collaborative filtering** uses patterns across many users and items. It does not need to understand what a film or product means. It looks at how people interact with those items.

For example, if people who interact with items A and B also interact with item D, the system may suggest D to someone who interacted with A and B.

There are two broad forms:

- **User-based filtering:** find users whose interaction histories resemble one another, then use their other interactions as suggestions.
- **Item-based filtering:** find items that tend to be interacted with by similar groups of users, then suggest items related to those the current user has already interacted with.

A system can also combine approaches. This is often useful because no single source of evidence is complete.

## Explicit and Implicit Feedback

**Explicit feedback** is a direct statement of preference, such as a star rating or a “not interested” response.

**Implicit feedback** is an action that may suggest interest, such as clicking, watching, saving or purchasing an item. An implicit action is not a perfect rating. A click might happen by mistake, a video may autoplay, and a purchase may be made as a gift.

There is another important distinction: no recorded interaction does not automatically mean a person disliked an item. They may never have seen it. Treating every missing interaction as a negative preference can teach the model the wrong lesson.

## Build a Small Item-Based Recommender

We will use a tiny artificial interaction table. Each 1 means that a user interacted with an item. A 0 means that no interaction is recorded; it does not mean the user disliked the item.

For a real system, the table may be much larger and stored as a sparse matrix. This small example keeps the calculation visible.

Install the packages:

~~~bash
python -m pip install numpy pandas scikit-learn
~~~

The code creates a user-item table, calculates item similarity and recommends unseen items to one user.

~~~python
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity

# Each row is a user; each column is an item.
# 1 = an interaction was recorded; 0 = no interaction is recorded.
train_matrix = pd.DataFrame(
    [
        [1, 1, 1, 0, 0, 0, 0],
        [1, 1, 1, 1, 0, 0, 0],
        [0, 0, 0, 0, 1, 1, 1],
        [0, 0, 0, 0, 1, 1, 0],
        [1, 1, 0, 1, 0, 0, 0],
        [0, 0, 1, 0, 0, 1, 1],
    ],
    index=["u1", "u2", "u3", "u4", "u5", "u6"],
    columns=[
        "Moon",
        "Robot",
        "Alien",
        "Orbit",
        "Ocean",
        "Forest",
        "River"
    ],
    dtype=float
)

# Compare item columns: each item is represented by its users.
similarity_values = cosine_similarity(train_matrix.T)

item_similarity = pd.DataFrame(
    similarity_values,
    index=train_matrix.columns,
    columns=train_matrix.columns
)


def recommend_items(user_id, number_of_items=3):
    user_history = train_matrix.loc[user_id]
    seen_items = user_history[user_history > 0].index.tolist()

    if not seen_items:
        # A new user needs a fallback strategy.
        popularity = train_matrix.sum(axis=0)
        return popularity.sort_values(ascending=False).head(number_of_items)

    # Average similarity to items the user has interacted with.
    scores = item_similarity.loc[seen_items].mean(axis=0)

    # Do not recommend items already present in the history.
    scores = scores.drop(index=seen_items)

    return scores.sort_values(ascending=False).head(number_of_items)


print("Interactions for user u1:")
print(train_matrix.loc["u1"])

print("\nRecommendations for user u1:")
print(recommend_items("u1", number_of_items=3))
~~~

In this small artificial example, Orbit is the strongest suggestion for user u1 because its interaction pattern resembles the user's existing history. The result is a similarity score, not a probability that the person will like the item.

### Check a Small Top-K Evaluation

A recommendation list should be checked against interactions that were held out from the model. In the table above, the interaction with Orbit for u1 and River for u4 are treated as held-out outcomes: they are not present in those users' training histories.

**Recall at K** asks what fraction of the held-out relevant items appeared in the first K recommendations. This toy example has only two held-out outcomes, so the result is highly unstable. It demonstrates the calculation, not a reliable performance estimate.

~~~python
held_out = {
    "u1": ["Orbit"],
    "u4": ["River"]
}


def recall_at_k(k):
    user_recalls = []

    for user_id, relevant_items in held_out.items():
        recommended = set(
            recommend_items(user_id, number_of_items=k).index
        )
        hits = recommended.intersection(relevant_items)
        user_recalls.append(len(hits) / len(relevant_items))

    return sum(user_recalls) / len(user_recalls)


for k in [1, 3, 5]:
    print(f"Recall@{k}: {recall_at_k(k):.2f}")
~~~

For a production evaluation, create a much larger held-out set using a split that respects time. Compare a popularity baseline with the recommender. Consider Precision@K, Recall@K or normalized Discounted Cumulative Gain (NDCG@K), and inspect results for different user groups. Offline metrics estimate how well the model recovers known interactions; they do not prove that a person will find the recommendations helpful.

## The Cold-Start Problem

**Cold start** happens when a recommender has too little interaction history to make a useful personalised suggestion.

There are two common cases:

- **New user:** The system knows little about the person's preferences.
- **New item:** The item has little or no interaction history.

Possible responses include:

- Start with popular or editorially selected items.
- Ask a new user about a small number of preferences.
- Use content metadata such as category, description or language.
- Use safe contextual information that is available and appropriate.
- Give new items a measured chance to be discovered, then collect feedback.

Do not pretend that a popularity list is personalised. Explain the fallback clearly and update recommendations as new evidence becomes available.

## Feedback Loops and Popularity Bias

A recommender influences what people see. What people see influences what they click or consume. Those interactions are then used to train future recommendations.

This creates a **feedback loop**. An item shown often has more chances to receive interactions. Those interactions can make it appear even more popular, while less-exposed items collect less evidence. Researchers have described how recommender feedback loops can alter the preference data used as the system's future ground truth.

A recommender should not optimise only for clicks if that encourages low-quality or repetitive suggestions. A real evaluation may also consider:

- Relevance and user satisfaction.
- Diversity across items or creators.
- Coverage: how much of the catalogue can be recommended.
- Freshness and discovery of new items.
- Repeated exposure and user control.
- Long-term outcomes, not only immediate clicks.

Where possible, measure the effect with carefully designed experiments and safety checks. Do not hide important items or remove user choice merely to improve an engagement metric.

## Common Mistakes

- **Treating no interaction as a dislike:** The user may never have seen the item.
- **Calling similarity a probability:** A high similarity score is not a guarantee of preference.
- **Recommending only the globally popular items:** This can reduce personal relevance and catalogue discovery.
- **Ignoring new users and items:** Collaborative filtering needs interaction history.
- **Evaluating on interactions used for training:** This overstates how well the system can recover unseen behaviour.
- **Ignoring time:** Future interactions must not leak into a recommendation model evaluated on the past.
- **Optimising only clicks:** Short-term engagement may conflict with quality, diversity and user welfare.

## Practical Exercise

Design a recommender for an online learning platform.

1. Choose the items: courses, lessons or practice exercises.
2. Decide what actions count as feedback: enrolment, completion, rating, bookmark or time spent.
3. Separate explicit from implicit feedback.
4. Define a popularity baseline.
5. Sketch one content-based and one collaborative-filtering approach.
6. Explain how a new learner and a newly published course would receive recommendations.
7. Name two risks caused by feedback loops or repeated exposure.
8. Choose one offline metric and one user-experience measure.

### Answer Guidance

A reasonable first version could recommend a popular beginner course to a new learner, then use selected interests and completed lessons to improve relevance. Collaborative filtering could use course enrolments or completions, while content-based filtering could use subject, level, language and prerequisites. Do not treat time spent as a perfect measure of learning. A useful evaluation may include Recall@K, course completion, diversity and learner feedback.

## Knowledge Check

1. What is a recommendation system?
2. How does popularity-based recommendation differ from collaborative filtering?
3. What is the difference between explicit and implicit feedback?
4. Why does a missing interaction not necessarily mean dislike?
5. What does the item-similarity example calculate?
6. What is cold start?
7. Why should held-out interactions be excluded from training?
8. How can a feedback loop reinforce popularity bias?

## Summary

Recommenders help people discover items from interaction and content data. Popularity, content-based methods and collaborative filtering offer different starting points. A simple item-based system can compare users' interactions with items and rank unseen items. Evaluate recommendations against held-out behaviour and use real-world measures as well as offline metrics. Remember that exposure affects feedback: the system can shape the preferences it later tries to learn.

## Key Terminology

- **Recommendation system:** A system that suggests or ranks items for a user.
- **Explicit feedback:** A direct statement of preference, such as a rating.
- **Implicit feedback:** An action that may indicate interest, such as a click or purchase.
- **Popularity baseline:** A simple recommender that ranks items by overall or group popularity.
- **Content-based filtering:** Recommending items with properties similar to items a user has liked or used.
- **Collaborative filtering:** Using patterns across users and items to produce recommendations.
- **User-item matrix:** A table whose rows represent users and columns represent items.
- **Item similarity:** A numerical comparison of how items are interacted with by similar groups of users.
- **Cold start:** A lack of history for a new user or new item.
- **Recall@K:** The fraction of held-out relevant items found among the first K recommendations.
- **Coverage:** The proportion of the catalogue or user population for which the system can make recommendations.
- **Feedback loop:** A process in which recommendations affect exposure and exposure affects the future training data.

## Further Reading

- [TensorFlow Recommenders](https://www.tensorflow.org/recommenders).
- [TensorFlow Recommenders: Movie retrieval tutorial](https://www.tensorflow.org/recommenders/examples/basic_retrieval).
- [Scikit-learn: Pairwise metrics and cosine similarity](https://scikit-learn.org/stable/modules/metrics.html#cosine-similarity).
- [Recommender systems, ground truth, and preference pollution](https://doi.org/10.1002/aaai.12055).
- [A systematic review and research perspective on recommender systems](https://doi.org/10.1186/s40537-022-00592-5).
