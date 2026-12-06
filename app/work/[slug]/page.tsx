import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import Header from "@/components/Header";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return site.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = site.projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = site.projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = site.projects[index];
  const next = site.projects[(index + 1) % site.projects.length];

  return (
    <main className="page stack">
      <Header home={false} />
      <article className="case card">
        <Link href="/#work" className="case__back">
          ← All work
        </Link>
        <div className="case__top">
          <div>
            <p className="case__kind">{p.kind}</p>
            <h1 className="display">{p.title}</h1>
            <p className="case__summary">{p.summary}</p>
          </div>
          <dl className="case__meta">
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            <div><dt>Team</dt><dd>{p.team}</dd></div>
            <div><dt>Timeline</dt><dd>{p.timeline}</dd></div>
            <div><dt>Tools</dt><dd>{p.tools}</dd></div>
          </dl>
        </div>
        <div className="case__cover">
          {p.cover.startsWith("http") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.cover} alt={`${p.title} cover`} />
          ) : p.cover ? (
            <Image src={p.cover} alt={`${p.title} cover`} width={1600} height={900} priority />
          ) : (
            <span>[ hero image or demo video ]</span>
          )}
        </div>
        <div className="case__sections">
          {p.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
        </div>
      </article>
      <Link href={`/work/${next.slug}`} className="case__next card">
        <span>Next project</span>
        <span className="display">{next.title} →</span>
      </Link>
    </main>
  );
}
