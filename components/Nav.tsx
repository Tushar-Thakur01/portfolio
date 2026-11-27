import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { site } from "@/data/content";

const links = [
  { href: "/#about", label: "about" },
  { href: "/#projects", label: "projects" },
  { href: "/#experience", label: "experience" },
  { href: "/#research", label: "research" },
  { href: "/#skills", label: "skills" },
  { href: "/#contact", label: "contact" },
];

// Bottom bar on mobile: the five most useful destinations.
const bottom = [
  { href: "/", label: "home" },
  { href: "/#projects", label: "projects" },
  { href: "/#experience", label: "work" },
  { href: "/#research", label: "research" },
  { href: "/#contact", label: "contact" },
];

export function Nav() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur" style={{ background: "color-mix(in srgb, var(--bg) 92%, transparent)" }}>
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Link href="/" className="inline-flex min-h-[44px] items-center font-mono text-sm font-bold">
            <span className="text-accent">{site.shortName}@portfolio</span>
            <span className="text-muted">:~$</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex min-h-[44px] items-center rounded px-3 font-mono text-sm text-muted hover:text-accent"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border md:hidden"
        style={{ background: "color-mix(in srgb, var(--bg) 96%, transparent)", paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="mx-auto grid max-w-md grid-cols-5">
          {bottom.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="flex min-h-[52px] items-center justify-center font-mono text-[11px] text-muted active:text-accent"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
