"use client";
import { useState } from "react";

export default function Nav({ name, home, cv, github, linkedin }: { name: string; home: string; cv: string; github: string; linkedin: string }) {
  const [open, setOpen] = useState(false);
  const sections = ["About", "Research", "Projects", "Experience", "Contact"];
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a className="brand" href={`${home}/`}>{name}</a>
        <button className="menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" className={open ? "links open" : "links"} aria-label="Main" onClick={() => setOpen(false)}>
          {sections.map((s) => <a key={s} href={`${home}/#${s.toLowerCase()}`}>{s}</a>)}
          <span className="out">
            <a href={cv}>CV</a>
            <a href={github}>GitHub</a>
            <a href={linkedin}>LinkedIn</a>
          </span>
        </nav>
      </div>
    </header>
  );
}
