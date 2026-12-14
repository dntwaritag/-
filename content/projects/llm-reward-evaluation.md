---
title: LLM reward evaluation environment
summary: A test bed that checks whether a reward function ranks faithful summaries above hallucinated or padded ones.
year: 2026
areas: [Language models]
tech: [Python, Reward design, Deterministic evaluation]
role: Designed the task, the reward function and the judge.
repo: https://github.com/dntwaritag/RL-LLM-Reward-Evaluation-Environment
featured: true
order: 5
draft: false
---

## Problem

A badly designed reward can push a model towards outputs that score well and are wrong. This prototype tests a reward function before anything is optimised against it.

## Approach

- A judge validates the function signature and scores it on held-back examples.
- It checks ranking order instead of absolute scores, and rejects rewards that return a near-constant value.
- The reward combines word overlap with penalties for changed negation, reversed directions, unsupported words and excess length.

## Limits

The reward is lexical. It does not understand meaning, so paraphrases are under-scored and subtle factual errors can pass. Rank correlation scoring is a natural next step.
