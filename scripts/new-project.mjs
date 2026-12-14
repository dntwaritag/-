import { writeFileSync, existsSync } from "node:fs";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.error('Usage: npm run new-project -- "My project title"');
  process.exit(1);
}
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const path = `content/projects/${slug}.md`;
if (existsSync(path)) {
  console.error(`${path} already exists.`);
  process.exit(1);
}
writeFileSync(path, `---
title: ${JSON.stringify(title)}
summary: "One sentence on what it does and for whom."
year: ${new Date().getFullYear()}
areas: [Machine learning]
tech: [Python]
role: "What you did yourself."
repo: ""
demo: ""
featured: false   # true gives it a large entry and its own page
order: 0          # lower numbers appear first
draft: true       # change to false to publish
---

## Problem

## Approach

## Results

## Limits
`);
console.log(`Created ${path}. Fill it in, then set draft: false.`);
