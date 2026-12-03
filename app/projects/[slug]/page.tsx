import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArchDiagram } from "@/components/ArchDiagram";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { LinkBtn, Tag } from "@/components/ui";
import { projects } from "@/data/content";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} case study`,
    description: p.summary,
    openGraph: { title: `${p.name} case study`, description: p.summary, type: "article" },
    alternates: { canonical: `/projects/${p.slug}` },
  };
}

function H({ cmd, children }: { cmd: string; children: React.ReactNode }) {
  return (
    <>
      <p className="mt-12 font-mono text-sm text-muted">
        <span className="text-accent">$</span> {cmd}
      </p>
      <h2 className="mb-4 mt-1 font-mono text-xl font-bold md:text-2xl">{children}</h2>
    </>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const cs = p.caseStudy;
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 md:py-14">
      <Link href="/#projects" className="inline-flex min-h-[44px] items-center font-mono text-sm text-muted hover:text-accent">
        &larr; cd ../projects
      </Link>

      {process.env.NODE_ENV !== "production" && !cs.reviewed && (
        <p className="mt-2 rounded border border-dashed border-accent p-3 font-mono text-xs text-accent">
          [DEV ONLY] Problem/learned/improve text is drafted from your resume. Edit it in data/content.ts, then set
          reviewed: true.
        </p>
      )}

      <p className="mt-4 font-mono text-sm text-muted">{p.kind}</p>
      <h1 className="mt-1 font-mono text-3xl font-bold tracking-tight md:text-4xl">{p.name}</h1>
      <p className="mt-3 text-muted">{p.summary}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <LinkBtn href={p.github}>GitHub</LinkBtn>
        <LinkBtn href={p.demo}>Live demo</LinkBtn>
        {p.video && <LinkBtn href={p.video}>Video demo</LinkBtn>}
      </div>

      <H cmd="cat problem.md">Problem</H>
      <p className="leading-relaxed text-muted">{cs.problem}</p>

      <H cmd="tree architecture/">Architecture</H>
      <ArchDiagram stages={cs.architecture} caption={cs.architectureCaption} />

      <H cmd="cat decisions.md">Key design decisions &amp; trade-offs</H>
      <Stagger>
        <ul className="space-y-4">
          {cs.decisions.map((d) => (
            <StaggerItem key={d.title}>
              <li className="neon-glow rounded-lg border border-border bg-card p-4 transition-all hover:border-accent">
                <h3 className="font-mono text-base font-semibold">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.body}</p>
                <p className="mt-2 text-sm">
                  <span className="font-mono text-accent">Trade-off: </span>
                  {d.tradeoff}
                </p>
              </li>
            </StaggerItem>
          ))}
        </ul>
      </Stagger>

      <H cmd="cat stack.txt">Tech stack</H>
      <div className="grid gap-3 sm:grid-cols-2">
        {cs.stack.map((g) => (
          <div key={g.group} className="rounded-lg border border-border bg-card p-3">
            <p className="mb-2 font-mono text-xs text-accent">{g.group}</p>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((i) => (
                <li key={i}>
                  <Tag>{i}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <H cmd="cat learned.md">What I learned</H>
      <Stagger>
        <ul className="space-y-2 text-muted">
          {cs.learned.map((l) => (
            <StaggerItem key={l}>
              <li className="flex gap-2">
                <span className="text-accent" aria-hidden="true">
                  +
                </span>
                {l}
              </li>
            </StaggerItem>
          ))}
        </ul>
      </Stagger>

      <H cmd="cat todo.md">What I&apos;d improve</H>
      <Stagger>
        <ul className="space-y-2 text-muted">
          {cs.improve.map((l) => (
            <StaggerItem key={l}>
              <li className="flex gap-2">
                <span className="text-accent" aria-hidden="true">
                  &gt;
                </span>
                {l}
              </li>
            </StaggerItem>
          ))}
        </ul>
      </Stagger>

      {next.slug !== p.slug && (
        <div className="mt-14 border-t border-border pt-6">
          <p className="font-mono text-xs text-muted">next project</p>
          <Link href={`/projects/${next.slug}`} className="inline-flex min-h-[44px] items-center font-mono text-lg hover:text-accent">
            {next.name} &rarr;
          </Link>
        </div>
      )}
    </article>
  );
}
