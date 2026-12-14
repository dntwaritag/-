"use client";
import { useState } from "react";

type Item = { slug: string; title: string; summary: string; year?: number; areas: string[]; tech: string[]; repo?: string; demo?: string };

export default function ProjectList({ items }: { items: Item[] }) {
  const [area, setArea] = useState("All");
  const areas = ["All", ...Array.from(new Set(items.flatMap((p) => p.areas))).sort()];
  const shown = area === "All" ? items : items.filter((p) => p.areas.includes(area));
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by area">
        {areas.map((a) => (
          <button key={a} aria-pressed={a === area} onClick={() => setArea(a)}>{a}</button>
        ))}
      </div>
      <ul className="rows">
        {shown.map((p) => (
          <li key={p.slug}>
            <h4>{p.title}</h4>
            <p>{p.summary}</p>
            <p className="tech">{p.tech.join(", ")}</p>
            <p className="actions">
              {p.repo && <a href={p.repo} aria-label={`Code for ${p.title}`}>Code</a>}
              {p.demo && <a href={p.demo} aria-label={`Live demo of ${p.title}`}>Live demo</a>}
              <span>{p.year}</span>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
