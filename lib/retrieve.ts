import { about, coding, experience, projects, research, site, skills } from "@/data/content";

export type Chunk = { id: string; title: string; text: string };

/** Turns everything in data/content.ts into small searchable text chunks. */
export function buildChunks(): Chunk[] {
  const chunks: Chunk[] = [];

  chunks.push({
    id: "profile",
    title: "Profile",
    text: `${site.name}. ${site.headline}. ${site.intro.join(" ")} Email: ${site.email}. ${about.lookingFor}`,
  });

  chunks.push({
    id: "about",
    title: "About and interests",
    text: `${about.paragraphs.join(" ")} Interests: ${about.interests.join("; ")}.`,
  });

  chunks.push({
    id: "education",
    title: "Education",
    text: about.education.map((e) => `${e.degree}, ${e.school}, ${e.period}.`).join(" "),
  });

  for (const p of projects) {
    chunks.push({
      id: `project-${p.slug}`,
      title: `Project: ${p.name}`,
      text: `${p.name} (${p.kind}). ${p.summary} Tech: ${p.tags.join(", ")}. ${p.highlights.join(" ")}`,
    });
    chunks.push({
      id: `project-${p.slug}-case`,
      title: `${p.name} case study`,
      text: `Problem: ${p.caseStudy.problem} Design decisions: ${p.caseStudy.decisions
        .map((d) => `${d.title}. ${d.body} Trade-off: ${d.tradeoff}`)
        .join(" ")}`,
    });
    chunks.push({
      id: `project-${p.slug}-arch`,
      title: `${p.name} architecture`,
      text: p.caseStudy.architecture
        .map((s) => `${s.label}: ${s.nodes.map((n) => (n.note ? `${n.name} (${n.note})` : n.name)).join(", ")}`)
        .join(" -> "),
    });
  }

  for (const e of experience) {
    chunks.push({
      id: `exp-${e.company}`,
      title: `Experience: ${e.company}`,
      text: `${e.role} at ${e.company}, ${e.location}, ${e.period}. ${e.bullets.join(" ")}`,
    });
  }

  for (const [i, p] of research.papers.entries()) {
    chunks.push({
      id: `paper-${i}`,
      title: `Research: ${p.title}`,
      text: `${p.title}. Venue: ${p.venue}. Status: ${p.status}. ${p.summary} Why it matters: ${p.whyItMatters}${p.highlights ? ` Highlights: ${p.highlights}` : ""}`,
    });
  }

  chunks.push({
    id: "skills",
    title: "Skills",
    text: skills.map((g) => `${g.group}: ${g.items.join(", ")}.`).join(" "),
  });

  chunks.push({
    id: "coding",
    title: "Coding profile",
    text: coding.map((c) => `${c.label}: ${c.value}.`).join(" "),
  });

  return chunks;
}

const STOP = new Set(
  "a an and are as at be by can did do does for from has have he her his how i in is it its me of on or tell the their there they this to was what when where which who why with you your about".split(
    " ",
  ),
);

const tokenize = (s: string) =>
  (s.toLowerCase().match(/[a-z0-9+#.]+/g) ?? []).map((t) => t.replace(/\.+$/, "")).filter((t) => t && !STOP.has(t));

let cache: { chunks: Chunk[]; tokens: string[][]; idf: Map<string, number> } | null = null;

function index() {
  if (cache) return cache;
  const chunks = buildChunks();
  const tokens = chunks.map((c) => tokenize(`${c.title} ${c.title} ${c.text}`));
  const df = new Map<string, number>();
  for (const toks of tokens) for (const t of new Set(toks)) df.set(t, (df.get(t) ?? 0) + 1);
  const idf = new Map<string, number>();
  for (const [t, n] of df) idf.set(t, Math.log(1 + chunks.length / n));
  cache = { chunks, tokens, idf };
  return cache;
}

/** Simple TF-IDF retrieval. Always includes the profile chunk. */
export function retrieve(query: string, k = 4): Chunk[] {
  const { chunks, tokens, idf } = index();
  const q = tokenize(query);
  const scored = chunks.map((c, i) => {
    const counts = new Map<string, number>();
    for (const t of tokens[i]) counts.set(t, (counts.get(t) ?? 0) + 1);
    let score = 0;
    for (const t of q) {
      const tf = counts.get(t) ?? 0;
      if (tf) score += (1 + Math.log(tf)) * (idf.get(t) ?? 0);
    }
    return { c, score };
  });
  const top = scored
    .filter((s) => s.score > 0 && s.c.id !== "profile")
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((s) => s.c);
  return [chunks[0], ...top];
}
