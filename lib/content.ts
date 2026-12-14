import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import YAML from "yaml";
import { marked } from "marked";

const root = process.cwd();
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string) => (p.startsWith("/") ? basePath + p : p);

export type Role = { role: string; org: string; dates: string; points?: string[] };
export type Profile = {
  name: string; title: string; statement: string; location: string; email: string;
  github: string; linkedin: string; siteUrl: string; about: string[]; interests: string[]; now: string[]; certifications: string[]; recognition: string[];
  education: { school: string; degree: string; dates: string; note: string }[];
  experience: Role[]; leadership: Role[]; skills: Record<string, string[]>; languages: string[];
};

export const profile: Profile = YAML.parse(fs.readFileSync(path.join(root, "content/profile.yaml"), "utf8"));
// The deploy workflow passes the real address; profile.yaml is the fallback.
if (process.env.SITE_URL) profile.siteUrl = process.env.SITE_URL;

export type Project = {
  slug: string; title: string; summary: string; year?: number; areas: string[]; tech: string[];
  role?: string; repo?: string; demo?: string; featured: boolean; order: number;
  image?: string; imageAlt?: string; highlights: { value: string; label: string }[]; html: string;
};

export type Research = {
  slug: string; title: string; status: "published" | "preprint" | "submitted" | "ongoing" | "study";
  date?: string; venue?: string; link?: string; project?: string; order: number; html: string;
};

function render(markdown: string) {
  const html = marked.parse(markdown, { async: false }) as string;
  return html.replace(/(src|href)="\/(?!\/)/g, `$1="${basePath}/`).replace(/<img /g, '<img loading="lazy" ');
}

function read(folder: string) {
  const dir = path.join(root, "content", folder);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return { file: `content/${folder}/${file}`, slug: file.replace(/\.md$/, ""), data, content };
    })
    .filter((e) => e.data.draft !== true);
}

function need(file: string, data: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    if (data[key] === undefined || data[key] === "") throw new Error(`${file}: add a "${key}" line at the top.`);
  }
}

export function getProjects(): Project[] {
  return read("projects")
    .map(({ file, slug, data, content }) => {
      need(file, data, ["title", "summary", "areas", "tech"]);
      for (const key of ["areas", "tech"]) {
        if (!Array.isArray(data[key])) throw new Error(`${file}: write "${key}" as a list, for example [Python, SQL].`);
      }
      if (data.image && !fs.existsSync(path.join(root, "public", data.image))) {
        throw new Error(`${file}: image ${data.image} is not in the public folder.`);
      }
      return {
        ...(data as Omit<Project, "slug" | "html">),
        slug,
        featured: data.featured === true,
        order: data.order ?? 0,
        highlights: data.highlights ?? [],
        html: render(content),
      };
    })
    .sort((a, b) => a.order - b.order || (b.year ?? 0) - (a.year ?? 0));
}

export function getResearch(): Research[] {
  const allowed = ["published", "preprint", "submitted", "ongoing", "study"];
  return read("research")
    .map(({ file, slug, data, content }) => {
      need(file, data, ["title", "status"]);
      if (!allowed.includes(data.status)) throw new Error(`${file}: status must be one of ${allowed.join(", ")}.`);
      return { ...(data as Omit<Research, "slug" | "html">), slug, order: data.order ?? 0, html: render(content) };
    })
    .sort((a, b) => a.order - b.order);
}
