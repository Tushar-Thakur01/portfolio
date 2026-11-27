import { Section } from "./ui";
import { Stagger, StaggerItem } from "./Reveal";
import { about } from "@/data/content";

export function About() {
  return (
    <Section id="about" cmd="cat about.md" title="About">
      <div className="grid gap-8 md:grid-cols-5">
        <Stagger className="space-y-4 md:col-span-3">
          {about.paragraphs.map((p) => (
            <StaggerItem key={p}>
              <p className="leading-relaxed text-muted">{p}</p>
            </StaggerItem>
          ))}
          <StaggerItem>
            <p className="leading-relaxed">
              <span className="font-mono text-accent">Looking for: </span>
              {about.lookingFor}
            </p>
          </StaggerItem>
        </Stagger>

        <Stagger className="space-y-6 md:col-span-2">
          <StaggerItem>
            <h3 className="mb-2 font-mono text-sm text-accent">education/</h3>
            <ul className="space-y-3">
              {about.education.map((e) => (
                <li key={e.degree} className="border-l-2 border-border pl-3">
                  <p className="font-medium">{e.degree}</p>
                  <p className="text-sm text-muted">{e.school}</p>
                  <p className="font-mono text-xs text-muted">{e.period}</p>
                </li>
              ))}
            </ul>
          </StaggerItem>
          <StaggerItem>
            <h3 className="mb-2 font-mono text-sm text-accent">interests/</h3>
            <ul className="space-y-1 text-sm text-muted">
              {about.interests.map((i) => (
                <li key={i}>
                  <span className="text-accent">&gt;</span> {i}
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>
      </div>
    </Section>
  );
}
