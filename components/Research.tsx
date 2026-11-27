import { Section } from "./ui";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { isTodo, research } from "@/data/content";

export function Research() {
  const u = research.upcoming;
  const showDate = u.date && !isTodo(u.date);
  return (
    <Section id="research" cmd="ls research/" title="Research & Publications">
      <Reveal>
        <div className="mb-6 rounded-lg border border-accent bg-card p-4">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-2">Upcoming · Vienna, Austria</p>
          <p className="mt-1 font-medium">
            Presenting at the {u.event}, {u.place}.
          </p>
          <p className="mt-1 text-sm text-muted">{u.title}</p>
          {showDate && <p className="mt-1 font-mono text-xs text-muted">{u.date}</p>}
        </div>
      </Reveal>

      <Stagger className="grid gap-4 md:grid-cols-3">
        {research.papers.map((p) => (
          <StaggerItem key={p.title}>
            <article className="neon-glow flex h-full flex-col rounded-lg border border-border bg-card p-4 transition-all hover:border-accent">
              <p className="font-mono text-xs text-accent">{p.status}</p>
              <h3 className="mt-1 text-base font-semibold leading-snug">{p.title}</h3>
              <p className="mt-1 font-mono text-xs text-muted">{p.venue}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <span className="font-mono text-xs text-accent">Why it matters: </span>
                {p.whyItMatters}
              </p>
              {p.highlights && !isTodo(p.highlights) && (
                <p className="mt-auto pt-4 text-sm">
                  <span className="font-mono text-accent-2">Highlights: </span>
                  {p.highlights}
                </p>
              )}
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
