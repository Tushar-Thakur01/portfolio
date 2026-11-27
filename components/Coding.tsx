import { LinkBtn, Section } from "./ui";
import { Stagger, StaggerItem } from "./Reveal";
import { coding } from "@/data/content";

export function Coding() {
  return (
    <Section id="coding" cmd="./stats --coding" title="Coding profile">
      <Stagger className="grid gap-4 sm:grid-cols-3">
        {coding.map((c) => (
          <StaggerItem key={c.label}>
            <div className="neon-glow flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-all hover:border-accent">
              <p className="font-mono text-3xl font-bold text-accent">{c.value}</p>
              <p className="mt-1 text-sm text-muted">{c.label}</p>
              {c.href && (
                <div className="mt-4">
                  <LinkBtn href={c.href}>{c.cta ?? "View profile"}</LinkBtn>
                </div>
              )}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
