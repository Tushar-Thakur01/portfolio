import { LinkBtn, Section } from "./ui";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { site } from "@/data/content";

export function Contact() {
  return (
    <Section id="contact" cmd={`mail ${site.shortName}`} title="Contact">
      <Stagger>
        <StaggerItem>
          <p className="max-w-xl text-muted">
            Hiring for a backend or AI/ML role, or want to talk about a project? Email works best.
          </p>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-3 font-mono text-sm">
            <a href={`mailto:${site.email}`} className="text-accent underline-offset-4 hover:underline">
              {site.email}
            </a>
          </p>
        </StaggerItem>
        <StaggerItem>
          <div className="mt-5 flex flex-wrap gap-3">
            <LinkBtn href={`mailto:${site.email}`} primary external={false}>
              Email
            </LinkBtn>
            <LinkBtn href={site.links.linkedin}>LinkedIn</LinkBtn>
            <LinkBtn href={site.links.github}>GitHub</LinkBtn>
          </div>
        </StaggerItem>
      </Stagger>
    </Section>
  );
}
