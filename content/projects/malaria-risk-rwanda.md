---
title: Malaria risk ranking for Rwanda
summary: Ranks survey clusters by malaria risk so nets and spraying can reach the places that need them first.
year: 2026
areas: [Machine learning, Health]
tech: [Python, scikit-learn, FastAPI, React, TypeScript, AWS Lambda, Docker]
role: My research project at CMU-Africa, from data audit to deployed web platform.
repo: https://github.com/dntwaritag/malaria-risk-prediction-rwanda
demo: https://bvj11gkl44.execute-api.eu-west-1.amazonaws.com
featured: true
order: 1
draft: false
image: /figures/malaria-gain.webp
imageAlt: Cumulative gain chart showing how many positive cases are found as more people are ranked by the model.
highlights:
  - value: "0.061 ± 0.023"
    label: PR-AUC over 15 repeats, about 6 times the 0.0096 chance level
  - value: "55%"
    label: of positive cases fall in the top 20% of ranked clusters
  - value: "18,672"
    label: people in the 2023 Rwanda Malaria Indicator Survey data
---

## Problem

Malaria is rare in the survey, with 0.96% of tests positive, but cases cluster: only 58 of 170 clusters have any. Spreading prevention evenly wastes resources. The question is whether survey data can rank places by risk.

## Approach

- A preprocessing pipeline with no leakage: every statistic is learned on training data only, and variables that give away the answer are removed.
- Cluster-grouped cross-validation, so no cluster appears on both sides of a split.
- Regularised logistic regression on household features and cluster averages. It ranked better than random forest, LightGBM and XGBoost under grouped cross-validation.
- A web platform, MalariaLens AI, that shows relative risk tiers rather than probabilities.

## Results

The best single set of seeds gave a PR-AUC of 0.080. Across three independent seed sets the average is **0.061**, and that is the figure to quote. ROC-AUC is 0.748 on the repeated cross-validation behind the headline configuration.

![Recall by province, residence, wealth and age at the top 20% cut](/figures/malaria-subgroups.webp)

## Limits

There are only 179 positive cases. The model finds few cases in the West of the country and is sensitive to missing values. It is a coarse screening aid for planners, not a diagnosis or an individual risk estimate. The data come from the DHS Program and cannot be redistributed.
