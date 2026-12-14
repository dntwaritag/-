import type { Metadata } from "next";
import "@fontsource-variable/instrument-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import Nav from "../components/Nav";
import { asset, basePath, profile } from "../lib/content";

const description = profile.statement;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name}, ${profile.title}`, template: `%s | ${profile.name}` },
  description,
  openGraph: { title: `${profile.name}, ${profile.title}`, description, type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: asset("/icon.svg") },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    url: profile.siteUrl,
    sameAs: [profile.github, profile.linkedin],
    affiliation: { "@type": "CollegeOrUniversity", name: "Carnegie Mellon University Africa" },
  };
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav name={profile.name} home={basePath} cv={asset("/cv.pdf")} github={profile.github} linkedin={profile.linkedin} />
        <main id="main">{children}</main>
        <footer className="wrap foot">
          <span>{profile.name}, {profile.location}</span>
          <a href="#main">Back to top</a>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
