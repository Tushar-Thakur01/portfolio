import type { Stage } from "@/data/content";
import { Stagger, StaggerItem } from "./Reveal";

/** Responsive architecture diagram: stages flow left to right on desktop, top to bottom on mobile. */
export function ArchDiagram({ stages, caption }: { stages: Stage[]; caption: string }) {
  return (
    <figure>
      <Stagger>
        <ol
          aria-label="Architecture diagram"
          className="flex flex-col items-stretch gap-2 md:flex-row md:items-stretch md:gap-0"
        >
          {stages.map((s, i) => (
            <StaggerItem key={s.label} direction="right" className="flex flex-col items-stretch md:flex-1 md:flex-row">
              <div className="flex-1 rounded-lg border border-border bg-card p-3">
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">{s.label}</p>
                <ul className="space-y-2">
                  {s.nodes.map((n) => (
                    <li key={n.name} className="rounded border border-border px-2.5 py-2">
                      <p className="font-mono text-sm font-medium">{n.name}</p>
                      {n.note && <p className="mt-0.5 text-xs leading-snug text-muted">{n.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>
              {i < stages.length - 1 && (
                <span
                  aria-hidden="true"
                  className="flex items-center justify-center py-1 font-mono text-accent md:px-1.5 md:py-0"
                >
                  <span className="md:hidden">↓</span>
                  <span className="hidden md:inline">→</span>
                </span>
              )}
            </StaggerItem>
          ))}
        </ol>
      </Stagger>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
