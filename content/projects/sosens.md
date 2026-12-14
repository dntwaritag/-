---
title: SoSens, crop decision support
summary: A sensor-to-SMS system that turns soil and weather readings into crop advice for farmers in Rwanda.
year: 2025
areas: [Machine learning, Sensing]
tech: [ESP32, Arduino, scikit-learn, SHAP, FastAPI, PostgreSQL, React]
role: Built the machine learning pipeline, inference service and application.
repo: https://github.com/dntwaritag/SoSens
featured: true
image: /figures/sosens-importance.webp
imageAlt: Bar chart of random forest feature importances, led by potassium, pH, phosphorus and nitrogen.
order: 3
draft: false
highlights:
  - value: "66%"
    label: test accuracy of the random forest across five crops (364 test samples)
---

## Problem

Choosing a crop and fertiliser depends on soil and weather information that is hard to interpret without support.

## Approach

- ESP32 and Arduino hardware collects soil readings.
- A random forest model, chosen after testing 216 configurations with cross-validation, with SHAP explanations of its predictions.
- A FastAPI backend with PostgreSQL, authentication and weather integration.
- A React interface with farmer and administrator views, and SMS and email advisories.

## Limits

The recorded model covers five crops and reaches 66% test accuracy, so its recommendations are support for a decision, not a replacement for agronomic advice.
