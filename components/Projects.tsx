import Link from "next/link";
import { LinkBtn, Section, Tag } from "./ui";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { LeaderboardDemo } from "./LeaderboardDemo";
import { projects } from "@/data/content";

export function Projects() {
  return (
    <Section id="projects" cmd="ls projects/" title="Projects">
      <Stagger className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <StaggerItem key={p.slug}>
            <article className="neon-glow flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-all hover:border-accent">
              <p className="font-mono text-xs text-muted">{p.kind}</p>
              <h3 className="mt-1 font-mono text-xl font-bold">
                <Link href={`/projects/${p.slug}`} className="hover:text-accent">
                  {p.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${p.name} technologies`}>
                {p.tags.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2 pt-1">
                <LinkBtn href={`/projects/${p.slug}`} primary external={false}>
                  Case study
                </LinkBtn>
                <LinkBtn href={p.github}>GitHub</LinkBtn>
                <LinkBtn href={p.demo}>Live demo</LinkBtn>
                {p.video && <LinkBtn href={p.video}>Video demo</LinkBtn>}
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-10">
        <LeaderboardDemo />
      </Reveal>
    </Section>
  );
}
