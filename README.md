# Tushar Thakur — Portfolio

AMOLED-black, terminal-inspired developer portfolio for **Tushar Thakur** (SDE & AI/ML Engineer), built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Features

- **AMOLED Black + Neon Theme**: Pure `#000000` dark mode with neon purple/cyan/pink accents, plus a high-contrast light mode toggle.
- **Interactive Project Case Studies**: Dedicated `/projects/[slug]` pages with problem statements, architecture diagrams, design decisions/trade-offs, and tech stacks.
- **"Ask Tushar" AI Assistant**: Built-in chat widget powered by **Google Gemini** (`gemini-3.8-flash`) with TF-IDF retrieval over `data/content.ts` and in-memory IP rate limiting.
- **Scroll & Motion**: Staggered line-by-line reveals, animated experience timeline, and subtle hero parallax—all respecting `prefers-reduced-motion`.
- **SEO & Accessibility**: Dynamic Open Graph image (`app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema, skip link, and 44px+ tap targets.

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **AI Chat**: Google Gemini API (`POST /api/chat`) + TF-IDF chunk retrieval (`lib/retrieve.ts`)

## Getting Started

Requires **Node.js 18.18+** (Node 20+ recommended).

```bash
npm install
cp .env.example .env.local   # fill in GEMINI_API_KEY
npm run dev                  # http://localhost:3000
```

### Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | For "Ask Tushar" | API key from [Google AI Studio](https://aistudio.google.com/apikey). Server-side only. |
| `GEMINI_MODEL` | No | Defaults to `gemini-3.8-flash`. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Deployed URL for sitemap, canonical links, and Open Graph metadata. |

## Project Structure

```text
app/            Pages, API route (/api/chat), sitemap, robots, icon, OG image
components/     UI sections, nav, chat widget, architecture diagram, parallax
data/content.ts Single source of truth for all portfolio content & chat context
lib/            TF-IDF retrieval and in-memory rate limiting
public/         Static assets (e.g. Tushar_Thakur_Resume.pdf)
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new) (Next.js preset).
3. Add `GEMINI_API_KEY`, `GEMINI_MODEL`, and `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables**.
4. Deploy.
