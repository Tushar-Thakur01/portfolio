import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { ChatWidget } from "@/components/ChatWidget";
import { site } from "@/data/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | SDE & AI/ML Engineer`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} | SDE & AI/ML Engineer`,
    description: site.description,
    url: siteUrl,
    siteName: `${site.name} Portfolio`,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: `${site.name} | SDE & AI/ML Engineer`, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

// Runs before paint so the saved theme applies without a flash. Dark is the default.
const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='light'){document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Software Engineer (SDE) / AI/ML Engineer",
    email: `mailto:${site.email}`,
    alumniOf: "National Institute of Technology, Hamirpur",
    url: siteUrl,
  };

  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="relative min-h-screen pb-24 font-sans text-base antialiased md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="relative z-10">
          {children}
        </main>
        <footer className="relative z-10 mx-auto max-w-5xl px-4 py-10 font-mono text-xs text-muted">
          <p>
            <span className="text-accent">$</span> echo &quot;© {new Date().getFullYear()} {site.name}&quot;
          </p>
        </footer>
        <ChatWidget />
      </body>
    </html>
  );
}
