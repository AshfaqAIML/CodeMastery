---
lesson_id: SQL-CH11-L03
title: "Present the Analysis"
chapter_id: SQL-CH11
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 75
order: 3
tags: "sql,postgresql,capstone,data-storytelling,reporting,communication"
---

# Present the Analysis

## Why This Lesson Matters

You have selected a dataset, prepared it, written ten queries, and checked the results. The final step is to explain what the evidence means to someone who does not write SQL. A database result is not yet a useful report. The reader needs to understand the question, the measure, the finding, and the limit of the evidence.

Think of your SQL work as a map. The queries are the routes you used to travel through the data. A report is the short explanation that helps another person understand where the route led and where the map stops. A good presentation does not hide uncertainty. It makes the evidence easier to understand.

This lesson turns your query portfolio into a concise, reproducible analysis report.

## Learning Objectives

By the end of this lesson, you should be able to:

- Organise a SQL project for a business or general audience.
- Write an executive summary that separates findings from recommendations.
- Choose a table or chart that fits the question being answered.
- Explain a metric without relying on SQL terminology.
- Present uncertainty, dataset limitations, and alternative explanations.
- Attach each important finding to a query and validation check.
- Deliver a reproducible handoff containing the source, SQL, and report.

## Prerequisites

You should have completed the first two capstone lessons. You should have a loaded and documented dataset, the ten-query portfolio, actual query outputs, and validation notes. Do not invent results to fill a report. Run the queries first.

## Know Who Will Read the Report

A **non-SQL audience** is a reader who needs the answer but does not need to understand SQL syntax. They may be a shop owner, manager, colleague, client, teacher, or hiring reviewer.

Before writing, answer three questions:

1. What decision or understanding does the reader need?
2. What do they already know about the subject?
3. How much time do they have to read the report?

A shop owner may want to know which product groups account for the largest recorded sales value. A technical reviewer may also want to inspect the query and data-cleaning rules. The same analysis can serve both readers, but the main report should lead with meaning and put technical detail in an appendix or linked SQL files.

Do not begin with a long explanation of SELECT, JOIN, or window functions. Begin with the question that motivated the analysis.

## Build a Clear Report Structure

A short SQL capstone report can use this order:

1. **Title and reporting period:** State the subject, dataset, and period.
2. **Executive summary:** Give the main findings and their importance in a few short paragraphs.
3. **Questions:** List the questions the project set out to answer.
4. **Data and method:** Identify the source, row grain, preparation steps, metric definitions, and exclusions.
5. **Findings:** Present the most useful results, supported by tables or charts.
6. **Recommendations:** Suggest actions that follow from the evidence, while identifying additional information needed.
7. **Limitations:** Explain what the data cannot establish.
8. **Reproducibility:** Link the SQL files, source citation, schema, and validation notes.

The report should be short enough to read in one sitting. Move long result tables, full SQL listings, and detailed row-level checks into an appendix or repository files.

## Write an Executive Summary

The executive summary is the front page of the analysis. Many readers will read only this section, so it should stand alone.

A useful summary contains:

- The question being studied.
- The data source and period.
- Two or three findings supported by actual outputs.
- One practical implication.
- The most important limitation.

Write it after the analysis is complete. This avoids deciding the story before the evidence is known.

A clear sentence names the measure and comparison:

> In the analysed period, positive product-line value was concentrated in a small number of product codes. The comparison uses non-cancelled invoice identifiers with positive quantities and positive unit prices.

The sentence above describes the method and a possible pattern, but it does not claim that the pattern has occurred in your run. Your report must insert a finding only after you have confirmed the output. Do not copy a pattern from an example and present it as your own result.

Avoid vague statements such as "The data shows interesting trends." Name the trend, the period, and the measure. If you cannot state the measure precisely, return to the query definition.

## Separate Findings, Interpretations, and Recommendations

These three things are related, but they are not interchangeable.

- **Finding:** What the query output shows.
- **Interpretation:** What the result may mean in the context of the question.
- **Recommendation:** What someone could do next.

For example, a finding might be: "Product group A has the highest positive line value in this dataset." An interpretation could be: "The recorded line value is concentrated among a small number of products." A recommendation could be: "Review stock availability and product-level margin before changing purchasing decisions."

The recommendation asks for information that this dataset does not contain. The capstone therefore does not claim that the top product is the most profitable or deserves more inventory. A product can have high sales value and low margin, or high sales value because its price is high. Cost and stock data would be needed for a stronger decision.

Use language that matches the strength of the evidence:

| Evidence | Safer wording |
|---|---|
| A query calculates a total | "The query reports…" |
| Two measures move together | "The measures changed together…" |
| A group has a larger observed value | "The group recorded a higher value in this dataset…" |
| A pattern suggests a possible explanation | "One possible explanation is…" |
| The dataset does not contain the relevant cause | "This dataset cannot determine why…" |

Avoid words such as "caused", "proved", "guaranteed", or "will" unless your study design and evidence genuinely support them.

## Choose a Visual That Matches the Question

A chart is not decoration. It should make one comparison easier to see.

| Question | Useful display | Why it fits |
|---|---|---|
| How did a measure change over time? | Line chart | The time order is visible |
| Which categories have the largest values? | Sorted horizontal bar chart | Category labels and ranking are easy to compare |
| How does a measure differ across a small number of groups? | Bar chart or compact table | Exact comparisons are easy to read |
| How are values distributed? | Histogram or box plot | Spread and unusual values become visible |
| What are the exact values for a small set of records? | Table | Readers can inspect precise numbers |

For the Online Retail capstone:

- Use a line chart for monthly positive line value from Query 3 or Query 7.
- Use a sorted horizontal bar chart for the top countries from Query 4.
- Use a separate product chart for the top products from Query 5.
- Use a compact table for the repeat versus one-time customer summary from Query 10.

Do not put ten unrelated charts in the report. Select the two or three that answer the most important questions. Add a caption that states the metric, unit, and period. Label the vertical axis with pounds sterling where appropriate. Avoid truncated axes that exaggerate small differences, overly crowded labels, and 3D effects that make values harder to compare.

A chart title should tell the reader what is being shown. "Positive product-line value by month, 2010–2011" is clearer than "Monthly chart". If you show the three-month moving average, label it separately from the monthly value. Do not make the reader guess which line represents which measure.

## A Finding Needs a Traceable Evidence Path

A **traceable finding** can be followed from report sentence to chart or table, from that display to its query, and from the query to its source and metric definition.

For each major finding, record:

| Evidence item | What the reader should be able to locate |
|---|---|
| Report statement | The sentence that describes the finding |
| Visual or result table | The values used to support the sentence |
| Query ID | The SQL file that produced the values |
| Metric rule | Filters, units, date range, and denominator |
| Validation | The cross-check performed |
| Source | The dataset and attribution |
| Limitation | What the result does not establish |

This is similar to a chain of custody for evidence: each step should be visible, so the reader can check that the conclusion was not detached from the data.

A chart should not be manually edited to make the pattern look stronger. If the query or chart changes, update the report statement and the linked result. Store the date or commit of the analysis run so that a future reviewer knows which version of the SQL produced the result.

## Report Limitations Honestly

A limitation is not an apology. It is information that helps the reader understand how far a conclusion can travel.

For this capstone, important limitations include:

- The records cover one retailer and a historical period, not the whole online retail industry.
- The dataset does not provide product purchase costs, so profit and margin cannot be calculated.
- It does not confirm payment settlement, so positive line value is not necessarily cash collected.
- Invoice identifiers beginning with C mark cancellations, while negative quantities may represent returns or corrections; these signals should not be treated as identical without further documentation.
- Customer-level analysis excludes rows with missing customer identifiers.
- The meaning of one row is a product line, not a complete invoice.
- The source timestamp does not itself provide a separate timezone field.
- The dataset cannot explain why a customer purchased, cancelled, or returned an item.

Choose limitations that affect the questions you actually answered. Do not paste a generic warning list without explaining the effect. For example, missing CustomerID values mean the repeat-customer analysis describes known customer identifiers only. It should not be presented as the repeat rate for every buyer.

## Turn a Finding into a Responsible Recommendation

A recommendation should connect to the evidence and identify what else is needed before taking action.

Suppose Query 5 shows that a small group of product codes contributes a large share of positive line value. A reasonable next step is to examine stock availability, product margin, and supplier lead times for those products. The current dataset does not contain those fields, so it cannot justify a purchase quantity by itself.

Suppose Query 10 shows that repeat customers contribute a particular share of positive line value. A reasonable next step is to compare that result with customer service costs, acquisition costs, and a longer observation period. The data cannot establish why customers returned or whether a loyalty programme caused them to do so.

A strong recommendation may be "collect and join the missing inventory and cost data before making a purchasing decision." Knowing when not to recommend a change is part of responsible analysis.

## Prepare the Capstone Repository

A reviewer should be able to open the project and understand it without asking you where the files are.

Use a structure like this:

~~~text
sql-capstone/
  README.md
  data/
    README.md
  sql/
    01-data-coverage.sql
    02-data-quality-profile.sql
    03-monthly-positive-line-value.sql
    04-country-comparison.sql
    05-top-products.sql
    06-invoice-profile.sql
    07-monthly-trend.sql
    08-cancellation-diagnostics.sql
    09-customer-summary.sql
    10-repeat-customer-summary.sql
  results/
    README.md
  report/
    capstone-analysis.md
    charts/
      monthly-positive-line-value.png
      top-countries.png
      top-products.png
~~~

The data README should identify the source, citation, licence, download date, and file preparation steps. It should explain that the dataset itself is not committed when repository policy or size makes that inappropriate. The SQL directory contains the exact queries used. The results README explains how outputs were generated and whether they are snapshots from one run.

The report should include the query IDs beside findings. If a chart was created in a spreadsheet or plotting tool, retain the source values or script that produced it. Do not keep only a screenshot of a chart when the underlying data can be saved.

## Write a Compact Findings Table

A findings table lets a reader compare the main result, its meaning, and its caveat.

| Question | Result to report | Interpretation | Caveat |
|---|---|---|---|
| Monthly value | Actual monthly values from Query 3 | Describe the observed pattern | Historical, single-retailer data |
| Country comparison | Actual top-country rows from Query 4 | Describe the largest recorded groups | Not population-normalised |
| Product ranking | Actual ranking from Query 5 | Describe concentration by product code | No product costs or margin |
| Repeat customers | Actual group summary from Query 10 | Describe known-ID repeat behaviour | Unknown customer IDs excluded |

Fill the result column from your own query outputs. Include the unit and date scope. The table structure is reusable, but it is not a source of ready-made numbers.

## A Simple Narrative for Each Finding

A useful finding paragraph can follow this sequence:

1. **Question:** State what you wanted to know.
2. **Measure:** Explain the calculation in everyday language.
3. **Result:** Give the actual value, group, or pattern from your query.
4. **Meaning:** Explain what the result suggests within the dataset.
5. **Limit:** State what the result does not prove.

For example, after running Query 3, the paragraph could explain that the monthly comparison adds quantity multiplied by unit price across positive sales lines, reports the output in pounds sterling, and excludes the cancellation-marked and non-positive lines by the project rule. Then insert the real pattern observed in the query output. The last sentence should explain that this is a line-value measure for one historical retailer, not confirmed profit or payment settlement.

This structure keeps the report precise without making every sentence sound technical.

## Final Capstone Deliverables

Your complete project should contain:

- A source record with dataset citation, licence, coverage, and download date.
- A documented row grain and data dictionary.
- A raw staging table and typed analysis table.
- A reproducible import and cleaning description.
- Ten separately saved SQL queries.
- A query portfolio with metric definitions, result grain, validation, results, and limitations.
- Two or three visuals or result tables that answer the most important questions.
- A written findings summary for a non-SQL audience.
- A short limitations section and a list of additional data needed for stronger decisions.

The purpose is not to build the largest repository or the most colourful dashboard. The purpose is to show that you can move from a question to data, from data to tested SQL, and from SQL to a clear and honest explanation.

## Practical Exercise

Prepare your capstone report:

1. Write a report title that names the subject and period.
2. Draft an executive summary using only results from your executed queries.
3. Select no more than three charts or result tables.
4. Add a plain-language caption to each visual.
5. Create one findings table linking questions, values, interpretation, and limitations.
6. Add a paragraph for each major finding using the question-measure-result-meaning-limit sequence.
7. Write at least three dataset limitations that affect your conclusions.
8. Write one recommendation that is supported by the data and one additional-data requirement before action.
9. Link each finding to its SQL file and validation note.
10. Give the repository to another person and ask them to locate the source, reproduce one query, and explain one limitation.

### Answer Guidance

A complete report starts with the business question, names the UCI Online Retail source and historical period, and states that one row is a product line. Each displayed result should include a unit and an appropriate date or group scope. The charts should match the questions: time series for month-by-month movement and sorted bars for category rankings. Every key finding should point to a query file and validation check.

The report must describe positive line value as quantity multiplied by unit price for the defined positive sales lines. It must not call this profit or confirmed cash received. It should explain that repeat-customer analysis includes known customer identifiers only and that this historical dataset cannot establish why the observed patterns occurred. A responsible recommendation can identify a further analysis or a missing data source rather than pretending that the current dataset supports a decision it cannot answer.

## Common Mistakes

| Mistake | Why it weakens the report | Better habit |
|---|---|---|
| Leading with SQL syntax | The intended reader may not know what the query answers | Lead with the question and result |
| Writing the summary before running queries | The story may bias the analysis | Draft the summary after validation |
| Showing every query output in the main report | The important findings become hard to find | Select a few relevant visuals and link the full portfolio |
| Using a chart without units | The reader cannot interpret the scale | Label values, units, and date scope |
| Making a bar chart unsorted | The ranking is harder to compare | Sort categories by the displayed measure |
| Showing a line chart for unrelated categories | The connecting line implies an ordered sequence | Use bars or a table for category comparison |
| Calling positive line value revenue or profit | The dataset does not confirm settlement or costs | Use the defined metric name |
| Turning a correlation into a causal claim | The analysis does not establish why something happened | Use cautious language and name missing evidence |
| Hiding missing customer identifiers | The population appears more complete than it is | State which records are included |
| Making a recommendation outside the data | The proposed action is not supported | State what further data is needed |
| Keeping only chart screenshots | Another person cannot reproduce the visual | Save source values or the chart script |
| Failing to link a claim to SQL | The finding cannot be audited | Add query IDs and validation notes |

## Knowledge Check

1. Why should a report be written for a named audience?
2. What belongs in an executive summary?
3. What is the difference between a finding and a recommendation?
4. When is a line chart appropriate?
5. Why should a chart label its units and period?
6. What is a traceable finding?
7. Why is positive line value not the same as profit?
8. Why must missing customer identifiers be mentioned in repeat-customer analysis?
9. What is the role of a limitations section?
10. What should a reproducible project handoff contain?

### Check Your Understanding

1. The audience determines the context, amount of explanation, and detail needed.
2. The question, source and period, actual findings, implication, and most important limitation.
3. A finding describes what the data shows; a recommendation suggests an action.
4. When values are observed over an ordered time axis.
5. They define what the values mean and which period is included.
6. A report statement linked to its result, query, metric rule, validation, source, and limitation.
7. Profit requires cost information, which this dataset does not supply.
8. Those rows cannot be assigned to a known customer, so the reported customer group is incomplete.
9. It explains how far the evidence can be trusted and where it cannot answer a question.
10. Source and licence details, schema and load instructions, exact SQL, results, validation notes, report, and limitations.

## Summary

A good SQL report turns validated query output into a clear explanation for a named audience. Lead with the question and actual result, define the measure, choose visuals that fit the comparison, and link each finding to its query and validation check. Separate findings from interpretations and recommendations. State what the dataset cannot establish, especially when results involve cancellations, returns, missing customer identifiers, profit, or causation. Finish with a repository that another person can inspect and reproduce.

## Key Terminology

| Term | Meaning |
|---|---|
| Non-SQL audience | Readers who need the result but do not need SQL syntax |
| Executive summary | Short opening section containing the main findings and implications |
| Finding | A result directly supported by an analysis |
| Interpretation | Explanation of what a result may mean |
| Recommendation | Suggested action informed by the evidence |
| Limitation | A boundary on what the data or method can establish |
| Traceable finding | A result linked to its query, metric rule, validation, and source |
| Caption | Text explaining what a chart or table shows |
| Visualisation | A chart or table used to make a result easier to understand |
| Reproducible handoff | Project files and instructions that allow another person to repeat the work |
| Causal claim | A statement that one factor produced a change in another |
| Caveat | A qualification that helps the reader interpret a result correctly |

## Further Reading

- [UCI Machine Learning Repository: Online Retail](https://archive.ics.uci.edu/dataset/352/online%2Bretail)
- [PostgreSQL Documentation: Querying Data](https://www.postgresql.org/docs/current/queries.html)
- [PostgreSQL Documentation: Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL Documentation: Window Functions](https://www.postgresql.org/docs/current/functions-window.html)
- [Creative Commons: Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)
