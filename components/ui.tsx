import { isTodo } from "@/data/content";
import { Stagger, StaggerItem } from "./Reveal";

export function Section({
  id,
  cmd,
  title,
  children,
}: {
  id: string;
  cmd: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mx-auto max-w-5xl scroll-mt-20 px-4 py-12 md:py-16">
      <Stagger stagger={0.08}>
        <StaggerItem>
          <p className="font-mono text-sm text-muted">
            <span className="neon-text text-accent">$</span> {cmd}
          </p>
        </StaggerItem>
        <StaggerItem>
          <h2 id={`${id}-h`} className="mb-6 mt-1 font-mono text-2xl font-bold tracking-tight md:text-3xl">
            {title}
          </h2>
        </StaggerItem>
      </Stagger>
      {children}
    </section>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded border border-border px-2 py-0.5 font-mono text-xs text-muted">
      {children}
    </span>
  );
}

/**
 * Link button. If the href is a TODO placeholder it is hidden in production
 * and shown as "[TODO]" in development so you can spot it.
 */
export function LinkBtn({
  href,
  children,
  primary,
  external = true,
  download,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
  external?: boolean;
  download?: boolean;
}) {
  const cls = `neon-glow inline-flex min-h-[44px] items-center justify-center gap-2 rounded border px-4 py-2 font-mono text-sm transition-all ${
    primary
      ? "border-accent bg-accent text-accent-fg hover:opacity-90"
      : "border-border hover:border-accent hover:text-accent"
  }`;

  if (isTodo(href)) {
    if (process.env.NODE_ENV === "production") return null;
    return (
      <span className={`${cls} cursor-not-allowed border-dashed opacity-60`} title={href}>
        {children} [TODO]
      </span>
    );
  }

  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
    </a>
  );
}
