import { Section } from "./ui";
import { Stagger, StaggerItem } from "./Reveal";
import { skills } from "@/data/content";

export function Skills() {
  return (
    <Section id="skills" cmd="ls skills/" title="Skills">
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <StaggerItem key={g.group}>
            <div className="neon-glow h-full rounded-lg border border-border bg-card p-4 transition-all hover:border-accent">
              <h3 className="mb-3 font-mono text-sm text-accent">{g.group.toLowerCase().replace(/[ /]/g, "-")}/</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li key={i} className="rounded border border-border px-2.5 py-1 font-mono text-xs">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
