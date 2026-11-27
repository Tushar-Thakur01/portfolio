import { Section } from "./ui";
import { Stagger, StaggerItem, TimelineLine } from "./Reveal";
import { experience } from "@/data/content";

export function Experience() {
  return (
    <Section id="experience" cmd="git log --experience" title="Experience">
      <ol className="relative ml-2">
        <TimelineLine className="absolute bottom-0 left-0 top-0 w-px bg-border" />
        {experience.map((e) => (
          <li key={e.company + e.period} className="pb-2 pl-6">
            <Stagger>
              <StaggerItem>
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-accent"
                />
                <p className="font-mono text-xs text-muted">{e.period}</p>
                <h3 className="mt-1 text-lg font-semibold">{e.role}</h3>
                <p className="font-mono text-sm text-accent">
                  {e.company} <span className="text-muted">· {e.location}</span>
                </p>
              </StaggerItem>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {e.bullets.map((b) => (
                  <StaggerItem key={b}>
                    <li className="flex gap-2">
                      <span className="text-accent" aria-hidden="true">
                        +
                      </span>
                      <span>{b}</span>
                    </li>
                  </StaggerItem>
                ))}
              </ul>
            </Stagger>
          </li>
        ))}
      </ol>
    </Section>
  );
}
