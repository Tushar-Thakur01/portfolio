# Tushar Thakur — Portfolio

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



## Project Structure

```text
app/            Pages, API route (/api/chat), sitemap, robots, icon, OG image
components/     UI sections, nav, chat widget, architecture diagram, parallax
data/content.ts Single source of truth for all portfolio content & chat context
lib/            TF-IDF retrieval and in-memory rate limiting
public/         Static assets (e.g. Tushar_Thakur_Resume.pdf)
```
