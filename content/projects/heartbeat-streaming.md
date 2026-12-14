---
title: Real-time heartbeat streaming
summary: Streams synthetic heart-rate readings through Kafka, validates them and stores them in PostgreSQL. Not a medical system.
year: 2026
areas: [Data engineering]
tech: [Apache Kafka, PostgreSQL, Python, pytest]
repo: https://github.com/dntwaritag/real-time-heartbeat-monitoring
order: 8
featured: false
role: Built the producer, consumer, database schema and tests.
image: /figures/heartbeat-architecture.webp
imageAlt: Architecture diagram of the heartbeat pipeline from generator through Kafka to PostgreSQL.
---

## Problem

Many devices emit readings continuously. They must be collected, checked and stored without tying the collector tightly to the database.

## Approach

- Kafka sits between producer and consumer as a buffer, so messages wait safely if the database is down.
- Validation is kept free of input and output, which makes it easy to test.
- The repository reports 93 passing tests, 71 unit and 22 integration.

## Limits

All data are synthetic. The anomaly flag is a data-quality signal and has no medical meaning.
