import { LinkBtn } from "./ui";
import { Parallax } from "./Parallax";
import { Stagger, StaggerItem } from "./Reveal";
import { EmailBarLink } from "./EmailBarLink";
import { coding, site } from "@/data/content";

export function Hero() {
  return (
    <section aria-labelledby="hero-h" className="mx-auto max-w-5xl px-4 pb-8 pt-10 md:pt-16">
      <Parallax>
        <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex min-w-0 items-center gap-2 border-b border-border px-4 py-1">
          <span className="h-3 w-3 shrink-0 rounded-full bg-[#ff5f56]" aria-hidden="true" />
          <span className="h-3 w-3 shrink-0 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
          <span className="h-3 w-3 shrink-0 rounded-full bg-[#27c93f]" aria-hidden="true" />
          <EmailBarLink email={site.email} />
        </div>

        <div className="p-5 md:p-8">
          <p className="font-mono text-sm text-muted">
            <span className="text-accent">$</span> whoami
          </p>
          <h1 id="hero-h" className="mt-2 font-mono text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            {site.name}
          </h1>
          <p className="neon-text mt-3 font-mono text-lg leading-snug text-accent md:text-2xl">
            {site.headline}
            <span className="cursor ml-1" aria-hidden="true" />
          </p>

          <Stagger className="mt-5 max-w-2xl space-y-1 text-base text-muted md:text-lg">
            {site.intro.map((line) => (
              <StaggerItem key={line}>
                <p>{line}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-6 flex flex-wrap gap-3">
            <LinkBtn href={site.resume} primary external={false} download>
              Resume (PDF)
            </LinkBtn>
            <LinkBtn href={site.links.github}>GitHub</LinkBtn>
            <LinkBtn href={site.links.linkedin}>LinkedIn</LinkBtn>
            <LinkBtn href={`mailto:${site.email}`} external={false}>
              Email
            </LinkBtn>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted" aria-label="Highlights">
            {coding.map((c) => (
              <li key={c.label}>
                <span className="text-accent">{c.value}</span> {c.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      </Parallax>
    </section>
  );
}
