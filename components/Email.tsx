"use client";
import { useEffect, useState } from "react";

/** The address is assembled in the browser, so simple harvesters do not find it in the page source. */
export default function Email({ user, domain, className }: { user: string; domain: string; className?: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return <span className={className}>{user} [at] {domain}</span>;
  const address = `${user}@${domain}`;
  return <a className={className} href={`mailto:${address}`}>{address}</a>;
}
