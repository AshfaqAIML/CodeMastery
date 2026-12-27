---
lesson_id: PYTHON-ENGINEERING-CH03-L12
title: "Data Visualization (Matplotlib & Seaborn)"
chapter_id: PYTHON-ENGINEERING-CH03
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 12
tags: "python-mastery"
original_slug: "chapter-36-data-visualization-matplotlib-seaborn"
---

**Summary.** Data visualization is the process of presenting data using graphs, charts, and visual elements to make information easier to understand.
**Prerequisites.** None recorded.

---

# Data Visualization (Matplotlib & Seaborn)

## Concept Explanation

Data visualization is the process of presenting data using graphs, charts, and visual elements to make information easier to understand.

Instead of analyzing numbers in tables, visualization helps us see patterns, trends, and relationships quickly.

### Example questions answered by visualization:

- Which product sells the most?

- How does revenue change over time?

- What is the distribution of customer ages?

In data analysis, visualization helps communicate insights to managers, stakeholders, and decision-makers.

### Two major Python libraries used for visualization are:

### MatplotlibSeaborn

## Matplotlib Overview

Matplotlib is the most widely used library for creating graphs in Python.

### It provides tools for creating:

### Line chartsBar chartsHistogramsScatter plotsPie charts

Matplotlib is very flexible and forms the foundation for many visualization libraries.

### Import Matplotlib:

```py
import matplotlib.pyplot as plt
```

## Line Chart

A line chart shows how data changes over time.

### Example:

```py
import matplotlib.pyplot as pltsales = [100, 150, 200, 250]plt.plot(sales)plt.show()
```

This graph displays the trend of sales.

### Line charts are commonly used for:

### Time series analysisStock pricesRevenue trendsTemperature changes

## Bar Chart

A bar chart compares values across categories.

### Example:

products = ["Laptop","Phone","Tablet"]sales = [200,300,150]plt.bar(products, sales)plt.show()

### Bar charts are useful for:

### Product comparisonDepartment performanceCategory analysis

## Histogram

A histogram shows the distribution of numerical values.

### Example:

### data = [10,12,13,15,20,22,25]plt.hist(data)plt.show()

### Histograms help answer questions like:

- How are values distributed?

- Where do most values occur?

## Scatter Plot

A scatter plot shows relationships between two variables.

### Example:

age = [20,25,30,35]salary = [3000,4000,5000,6000]plt.scatter(age, salary)plt.show()

### Scatter plots are useful for:

### Correlation analysisTrend identificationOutlier detection

## Pie Chart

A pie chart shows proportions of categories.

### Example:

labels = ["Laptop","Phone","Tablet"]sales = [50,30,20]plt.pie(sales, labels=labels)plt.show()

Pie charts help visualize percentage distribution.

## Customizing Graphs

Graphs can be customized for better readability.

### Example:

### plt.title("Sales Analysis")plt.xlabel("Products")plt.ylabel("Sales")

### Example:

plt.bar(products, sales)plt.title("Product Sales")plt.xlabel("Product")plt.ylabel("Units Sold")plt.show()

Customization makes graphs clear and professional.

## Seaborn Overview

Seaborn is a high-level visualization library built on top of Matplotlib.

### It provides:

### More attractive graphsBetter statistical visualizationsSimpler syntax

### Install Seaborn:

### pip install seaborn

### Import:

```py
import seaborn as sns
```

## Seaborn Histogram

### Example:

```py
import seaborn as snssns.histplot(data=[10,12,13,15,20])
```

Seaborn automatically creates visually appealing charts.

## Seaborn Scatter Plot

### Example:

### sns.scatterplot(x=age, y=salary)

Seaborn improves style and readability.

## Box Plot

### A box plot shows:

### MinimumMaximumMedianOutliers

### Example:

### sns.boxplot(x=data)

Box plots are commonly used for outlier detection.

## Heatmap

A heatmap visualizes correlations between variables.

### Example:

```py
import seaborn as snssns.heatmap(df.corr())
```

Heatmaps are widely used in data science and machine learning.

## Real-World Example

### Example sales dataset:

```py
import pandas as pddata = { "Product":["Laptop","Phone","Tablet"], "Sales":[200,300,150]}df = pd.DataFrame(data)
```

### Visualization:

### plt.bar(df["Product"], df["Sales"])plt.show()

This shows product sales comparison.

## Choosing the Right Chart

Different charts serve different purposes.

Choosing the right chart improves communication.

## Business Use Cases

### Visualization is used in:

Sales dashboardsFinancial reportsCustomer analysisMarketing analyticsPerformance tracking

Companies rely heavily on visual reports.

## Common Mistakes

Using wrong chart type.

Too many elements in a chart.

Not labeling axes.

Ignoring data scale.

## Interview Questions

### Common interview questions include:

- What is data visualization?

- Difference between Matplotlib and Seaborn

- When to use scatter plots

- What does a box plot show?

- What is a heatmap?

### Example question:

### Why is visualization important in data analysis?

### Answer:

It helps communicate patterns and insights clearly.

## Practice Questions

- Create a line chart using Matplotlib.

- Create a bar chart comparing sales.

- Plot a histogram of ages.

- Create a scatter plot between age and salary.

- Generate a heatmap using Seaborn.

## Mini Project

## Sales Dashboard

### Dataset:

```py
data = { "Month":["Jan","Feb","Mar","Apr"], "Sales":[1000,1500,2000,2500]}df = pd.DataFrame(data)
```

### Visualization:

### plt.plot(df["Month"], df["Sales"])plt.title("Monthly Sales")plt.show()

This produces a sales trend chart.

## Key Takeaways

Data visualization helps transform raw data into clear visual insights.

### Important tools include:

### MatplotlibSeabornLine chartsBar chartsScatter plotsHistogramsHeatmaps

Visualization is essential for data storytelling, reporting, and decision-making, making it a critical skill for data analysts and data scientists.

## Summary

Data visualization is the process of representing data using charts, graphs, and visual elements so that patterns, trends, and relationships in the data can be easily understood. Visualization helps transform complex numerical data into clear visual insights that can be communicated effectively to stakeholders and decision-makers.

In Python, two commonly used libraries for visualization are Matplotlib and Seaborn. Matplotlib is a fundamental plotting library that allows users to create various types of charts such as line charts, bar charts, histograms, scatter plots, and pie charts. It provides flexibility and control for customizing visualizations.

Seaborn is built on top of Matplotlib and provides more visually appealing and statistically oriented plots with simpler syntax. It is widely used for advanced visualizations and data exploration.

Different types of charts serve different analytical purposes. Line charts are used to show trends over time, bar charts compare values across categories, histograms display the distribution of numerical data, and scatter plots help analyze relationships between two variables.

Visualization tools also help identify patterns, correlations, and outliers within a dataset. For example, box plots can highlight extreme values, while heatmaps can show correlations between variables.

Data visualization is widely used in business analytics, financial reporting, marketing analysis, and performance dashboards, where visual insights help organizations make data-driven decisions.

Because visual representations make data easier to interpret and communicate, data visualization is considered a critical skill in modern data analysis and data science workflows.

## Chapter 31

## SQL with Python

## Concept Explanation

In real-world applications, most business data is stored in databases rather than files.

### Examples of business databases:

Customer databasesSales databasesEmployee recordsFinancial transactionsWebsite user data

To analyze this data, analysts use SQL (Structured Query Language).

Python can connect to databases and run SQL queries, allowing analysts to retrieve, analyze, and process data directly from databases.

### This combination is widely used in:

### Data analyticsBusiness intelligenceData engineeringBackend systems

## What is SQL?

SQL (Structured Query Language) is used to interact with relational databases.

### Common SQL operations include:

### SELECT → retrieve dataINSERT → add dataUPDATE → modify dataDELETE → remove data

### Example SQL query:

```py
SELECT * FROM employees;
```

This retrieves all records from the employees table.

## Popular Databases Used with Python

### Python can connect to many databases:

### MySQLPostgreSQLSQLiteSQL ServerOracle

For beginners, SQLite is commonly used because it requires no server installation.

## Connecting Python to SQLite

Python includes a built-in library for SQLite.

### Example:

```py
import sqlite3conn = sqlite3.connect("company.db")cursor = conn.cursor()
```

### Explanation:

### connect() → connects to databasecursor() → allows executing SQL queries

## Creating a Table

### Example SQL query:

cursor.execute("""CREATE TABLE employees(id INTEGER PRIMARY KEY,name TEXT,salary INTEGER)""")

### Save changes:

### conn.commit()

## Inserting Data

### Example:

### cursor.execute("""INSERT INTO employees(name, salary)VALUES ('Ali', 5000)""")

### Insert multiple rows:

employees = [("Sara",6000),("John",5500)]cursor.executemany("INSERT INTO employees(name, salary) VALUES (?,?)",employees)

### Commit changes:

### conn.commit()

## Retrieving Data

### Retrieve all rows:

### cursor.execute("SELECT * FROM employees")rows = cursor.fetchall()print(rows)

### Example output:

### [(1,'Ali',5000),(2,'Sara',6000),(3,'John',5500)]

## Query with Conditions

### Example:

### cursor.execute("SELECT * FROM employees WHERE salary > 5500")

This returns employees with salary greater than 5500.

## Using Pandas with SQL

Pandas makes database analysis easier.

### Example:

```py
import pandas as pddf = pd.read_sql_query("SELECT * FROM employees", conn)print(df)
```

### Output:

### id name salary0 1 Ali 50001 2 Sara 60002 3 John 5500

Now the data can be analyzed using Pandas.

## Performing Analysis

### Example:

### Average salary:

### df["salary"].mean()

### Highest salary:

### df["salary"].max()

### Visualization:

### df["salary"].hist()

This integrates SQL + Python analysis.

## Updating Data

### Example:

### cursor.execute("UPDATE employees SET salary = 6500 WHERE name='Sara'")

### Save changes:

### conn.commit()

## Deleting Records

### Example:

### cursor.execute("DELETE FROM employees WHERE name='John'")

### Commit:

### conn.commit()

## Closing Database Connection

### After completing operations:

### conn.close()

This releases system resources.

## Real-World Data Workflow

### In real companies, the typical workflow is:

Database stores business dataSQL queries extract relevant dataPython processes and analyzes the dataVisualization tools create dashboards

### Example use cases:

### Sales analysisCustomer segmentationMarketing reportsFinancial analytics

## Example Business Query

### Example dataset:

### Orders tableCustomer tableProduct table

### Example SQL query:

### SELECT product, SUM(sales)FROM ordersGROUP BY product

This calculates total sales by product.

Python can then visualize the results.

## Common Mistakes

Forgetting to commit database changes.

Writing inefficient SQL queries.

Loading entire database tables unnecessarily.

Ignoring SQL injection risks.

## Interview Questions

### Common questions include:

- What is SQL?

- Why combine SQL with Python?

- How do you connect Python to a database?

- Difference between fetchone() and fetchall()?

- What is SQLite?

### Example question:

### Why do data analysts use SQL with Python?

### Answer:

SQL retrieves data from databases, while Python analyzes and processes that data.

## Practice Questions

- Connect Python to SQLite database.

- Create a table in a database.

- Insert records into a table.

- Retrieve records using SQL query.

- Load SQL data into Pandas DataFrame.

## Mini Project

## Employee Database Analysis

### Create table:

cursor.execute("""CREATE TABLE employees(id INTEGER PRIMARY KEY,name TEXT,salary INTEGER)""")

### Insert data:

### employees = [("Ali",5000),("Sara",6000),("John",5500)]

### Load data:

### df = pd.read_sql_query("SELECT * FROM employees", conn)

### Analysis:

### df["salary"].mean()

### Visualization:

### df["salary"].hist()

## Key Takeaways

SQL with Python allows analysts to retrieve and analyze data stored in databases.

### Important concepts include:

Database connectionsSQL queriesData retrievalIntegration with PandasBusiness data analysis

Combining SQL and Python enables analysts to work directly with large business datasets, making it an essential skill for data analyst and data engineer roles.

## Summary

SQL with Python allows analysts and developers to work with data stored in relational databases using Python programs. In many real-world applications, business data such as customer records, sales transactions, and employee information is stored in databases rather than simple files.

SQL (Structured Query Language) is used to interact with these databases. It allows users to perform operations such as retrieving data, inserting new records, updating existing information, and deleting data. Common SQL commands include SELECT, INSERT, UPDATE, and DELETE.

Python can connect to databases using libraries such as sqlite3, MySQL connectors, or PostgreSQL drivers. SQLite is commonly used for beginners because it is lightweight and built into Python.

Once a connection is established, Python can execute SQL queries using a cursor object, which allows commands to be sent to the database. Data retrieved from SQL queries can then be processed and analyzed in Python.

A powerful feature is the integration of SQL with Pandas, where query results can be directly loaded into a DataFrame using functions such as read_sql_query(). This allows analysts to perform advanced analysis, data cleaning, and visualization using Python tools.

In real-world workflows, SQL is often used to extract relevant data from large databases, while Python is used to perform deeper analysis, calculations, and visualizations.

Because most business data systems rely on databases, the ability to combine SQL querying with Python-based analysis is considered an essential skill for data analysts, data scientists, and backend developers.

