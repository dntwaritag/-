---
title: Child stunting risk across Sub-Saharan Africa
summary: A multi-country study of which factors predict child stunting, using survey records from 10 countries.
year: 2025
areas: [Machine learning, Health]
tech: [Python, XGBoost, SHAP, scikit-learn, React]
role: Co-authored with Jean Gabriel Mpuhwezimana.
featured: true
order: 2
highlights:
  - value: "75,593"
    label: child records from Demographic and Health Surveys in 10 countries
  - value: "0.752"
    label: best pooled ROC-AUC, from XGBoost
---

## Problem

Stunting reflects long-term undernutrition. Knowing which factors matter in each country helps decide where to act.

## Approach

- Children's survey records from Burundi, DR Congo, Ethiopia, Ghana, Kenya, Nigeria, Rwanda, Tanzania, Uganda and Zambia.
- Logistic regression, random forest and XGBoost on pooled data, then a model per country.
- SHAP to compare what drives predictions from country to country.

## Results

XGBoost reached the best pooled ROC-AUC, 0.752. Child age was the strongest predictor across countries.

## Limits

The models describe associations in survey data, not causes, and are not a tool for assessing an individual child.
