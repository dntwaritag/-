import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Email from "../components/Email";
import Field from "../components/Field";
import Icon from "../components/Icon";
import ProjectList from "../components/ProjectList";
import { asset, getProjects, getResearch, profile, type Role } from "../lib/content";

const statusText = { published: "Published", preprint: "Preprint", submitted: "Submitted manuscript", ongoing: "Ongoing research", study: "Research study" };

function Section({ id, title, tone, children }: { id: string; title: string; tone: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`band ${tone}`} aria-labelledby={`${id}-h`}>
      <div className="wrap section">
        <h2 id={`${id}-h`}>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Roles({ items }: { items: Role[] }) {
  return (
    <ul className="timeline">
      {items.map((r) => (
        <li key={r.role + r.org}>
          <p className="when">{r.dates}</p>
          <div>
            <h3>{r.role}</h3>
            <p className="org">{r.org}</p>
            {r.points && <ul className="points">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const projects = getProjects();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const research = getResearch();
  return (
    <>
      <div className="wrap hero">
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.title}</p>
          <p className="statement">{profile.statement}</p>
          <ul className="now">{profile.now.map((n) => <li key={n}>{n}</li>)}</ul>
          <p className="cta">
            <a className="button primary" href="#projects">Explore my work</a>
            <a className="button olive" href={asset("/cv.pdf")} download>Download CV</a>
            <a className="button" href="#contact">Get in touch</a>
          </p>
        </div>
        {fs.existsSync(path.join(process.cwd(), "public/photo.jpg")) ? <img className="photo" src={asset("/photo.jpg")} alt={profile.name} /> : <Field />}
      </div>

      <Section id="about" title="About" tone="beige paper-grain">
        <div className="lede">{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
      </Section>

      <Section id="research" title="Research" tone="silver">
        {research.map((r) => (
          <article key={r.slug} className="paper card">
            <p className="status">{statusText[r.status]}{r.venue ? `, ${r.venue}` : ""}{r.date ? `. ${r.date}` : ""}</p>
            <h3>{r.title}</h3>
            <div className="prose" dangerouslySetInnerHTML={{ __html: r.html }} />
            <p className="actions">
              {r.project && projects.some((p) => p.slug === r.project && p.featured) && <Link href={`/projects/${r.project}/`}>Method and results</Link>}
              {r.link && <a href={r.link}>Read the paper</a>}
            </p>
          </article>
        ))}
        <h3 className="sub">Interests</h3>
        <ul className="plain two">{profile.interests.map((i) => <li key={i}>{i}</li>)}</ul>
      </Section>

      <Section id="projects" title="Projects" tone="graphite">
        {featured.map((p) => (
          <article key={p.slug} className="case card">
            <div>
              <h3><Link href={`/projects/${p.slug}/`}>{p.title}</Link></h3>
              <p>{p.summary}</p>
              <p className="tech">{p.tech.join(", ")}</p>
              <p className="actions">
                <Link href={`/projects/${p.slug}/`} aria-label={`Case study: ${p.title}`}>Read case study</Link>
                {p.repo && <a href={p.repo} aria-label={`Code for ${p.title}`}>Code</a>}
                {p.demo && <a href={p.demo} aria-label={`Live demo of ${p.title}`}>Live demo</a>}
              </p>
            </div>
            {p.image ? (
              <Link className="plate" href={`/projects/${p.slug}/`} tabIndex={-1} aria-hidden="true">
                <img src={asset(p.image)} alt="" loading="lazy" />
              </Link>
            ) : (
              p.highlights[0] && <p className="stat"><strong>{p.highlights[0].value}</strong>{p.highlights[0].label}</p>
            )}
          </article>
        ))}
        {others.length > 0 && (
          <>
            <h3 className="sub">More projects</h3>
            <ProjectList items={others.map(({ slug, title, summary, year, areas, tech, repo, demo }) => ({ slug, title, summary, year, areas, tech, repo, demo }))} />
          </>
        )}
      </Section>

      <Section id="experience" title="Experience" tone="ivory">
        <Roles items={profile.experience} />
        <h3 className="sub">Education</h3>
        <Roles items={profile.education.map((e) => ({ role: e.degree, org: e.school, dates: e.dates, points: [e.note] }))} />
      </Section>

      <Section id="expertise" title="Expertise" tone="silver">
        <dl className="skills">
          {Object.entries(profile.skills).map(([group, list]) => (
            <div key={group} className="card"><dt><Icon name={group} />{group}</dt><dd>{list.join(", ")}</dd></div>
          ))}
        </dl>
        <h3 className="sub">Certifications and training</h3>
        <ul className="plain">{profile.certifications.map((c) => <li key={c}>{c}</li>)}</ul>
        <h3 className="sub">Recognition</h3>
        <ul className="plain">{profile.recognition.map((c) => <li key={c}>{c}</li>)}</ul>
        <h3 className="sub">Leadership</h3>
        <Roles items={profile.leadership} />
        <h3 className="sub">Languages</h3>
        <p>{profile.languages.join(", ")}</p>
      </Section>

      <Section id="contact" title="Contact" tone="charcoal">
        <p className="big">I welcome conversations about research positions, PhD supervision, engineering roles and collaboration.</p>
        <p><Email className="mail" user={profile.email.split("@")[0]} domain={profile.email.split("@")[1]} /></p>
        <p className="actions">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={asset("/cv.pdf")} download>CV, US letter</a>
          <a href={asset("/cv-a4.pdf")} download>CV, A4</a>
        </p>
      </Section>
    </>
  );
}
