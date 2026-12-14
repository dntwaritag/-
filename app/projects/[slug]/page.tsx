import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { asset, getProjects } from "../../../lib/content";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().filter((p) => p.featured).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjects().find((x) => x.slug === slug);
  return { title: p?.title, description: p?.summary };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = getProjects().find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="wrap study">
      <p className="actions"><Link href="/#projects">All projects</Link></p>
      <h1>{p.title}</h1>
      <p className="statement">{p.summary}</p>
      {p.highlights.length > 0 && (
        <div className="highlights">
          {p.highlights.map((h) => <p key={h.label} className="stat"><strong>{h.value}</strong>{h.label}</p>)}
        </div>
      )}
      <dl className="meta">
        {p.role && <div><dt>My contribution</dt><dd>{p.role}</dd></div>}
        <div><dt>Technologies</dt><dd>{p.tech.join(", ")}</dd></div>
        {p.year && <div><dt>Year</dt><dd>{p.year}</dd></div>}
      </dl>
      <p className="cta">
        {p.repo && <a className="button primary" href={p.repo}>View code on GitHub</a>}
        {p.demo && <a className="button" href={p.demo}>Open live demo</a>}
      </p>
      {p.image && <figure className="plate"><img src={asset(p.image)} alt={p.imageAlt ?? ""} /></figure>}
      <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
    </article>
  );
}
