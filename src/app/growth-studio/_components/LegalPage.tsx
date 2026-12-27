import type { ReactNode } from "react";
import { EMAIL } from "./links";
import { Page } from "./Page";

/** Shared shell for the privacy policy and terms, in the main site's
 *  single-column legal layout. */
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 font-heading text-2xl text-purple-950">{title}</h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}

export function LegalP({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-purple-600">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function LegalEmail() {
  return (
    <a href={`mailto:${EMAIL}`} className="font-semibold wrap-anywhere text-purple-700 underline underline-offset-4">
      {EMAIL}
    </a>
  );
}

export default function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  /** Human-readable "Last updated" date. */
  updated: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <Page lightHero contactHref={`mailto:${EMAIL}`}>
      <div className="bg-white px-6 pt-36 pb-20 md:px-12 lg:px-24">
        <article className="mx-auto max-w-3xl font-body text-lg leading-relaxed text-purple-900">
          <h1 className="mb-4 font-display text-5xl text-purple-950 md:text-6xl">{title}</h1>
          <p className="mb-8 text-purple-800/70">Last updated: {updated}</p>
          <p className="mb-12">{intro}</p>
          {children}
        </article>
      </div>
    </Page>
  );
}
