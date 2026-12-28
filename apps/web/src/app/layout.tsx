import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/config/brand";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://framefoundrypc.com"),
  title: `${BRAND.name} — Agent-First Launch Video & Interactive Demo Kit`,
  description: BRAND.description,
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: `${BRAND.name} — Agent-First Launch Video & Interactive Demo Kit`,
    description: BRAND.description,
    url: "https://framefoundrypc.com",
    siteName: BRAND.name,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Agent-First Launch Video & Interactive Demo Kit`,
    description: BRAND.description
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#09090B] text-zinc-50 antialiased selection:bg-amber-500/30 selection:text-amber-100">
        <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/15 font-display text-sm font-bold text-amber-400">
                F
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                {BRAND.name}
              </span>
              <span className="hidden rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block">
                v0.1
              </span>
            </Link>

            <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
              <Link href="/#templates" className="transition hover:text-white">
                Templates
              </Link>
              <Link href="/examples" className="transition hover:text-white">
                Examples
              </Link>
              <Link href="/#agents" className="transition hover:text-white">
                Agent &amp; MCP
              </Link>
              <Link href="/#pricing" className="transition hover:text-white">
                Pricing
              </Link>
              <Link href="/license" className="transition hover:text-white">
                License Portal
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/license"
                className="hidden rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-700 hover:text-white sm:inline-flex"
              >
                Verify Key
              </Link>
              <Link
                href="/#pricing"
                className="inline-flex items-center rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-400"
              >
                Get Pro
              </Link>
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="mt-24 border-t border-zinc-800/80 bg-[#09090B]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 text-xs text-zinc-500 md:flex-row md:items-center">
            <div className="space-y-1">
              <div className="font-display text-sm font-semibold text-zinc-200">
                {BRAND.name}
              </div>
              <p>
                Remotion launch compositions &amp; interactive motion/react embeds.
                Operated by {BRAND.company} ·{" "}
                <a
                  href={`mailto:${BRAND.supportEmail}`}
                  className="text-zinc-300 underline decoration-zinc-700 underline-offset-2 hover:text-white"
                >
                  {BRAND.supportEmail}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/#templates" className="hover:text-zinc-200">
                Templates
              </Link>
              <Link href="/examples" className="hover:text-zinc-200">
                Examples
              </Link>
              <Link href="/r" className="font-mono hover:text-zinc-200">
                /r index.json
              </Link>
              <Link href="/llms.txt" className="font-mono hover:text-zinc-200">
                llms.txt
              </Link>
              <Link href="/sitemap.xml" className="font-mono hover:text-zinc-200">
                sitemap.xml
              </Link>
              <Link href="/license" className="hover:text-zinc-200">
                License Portal
              </Link>
              <Link href="/#pricing" className="hover:text-zinc-200">
                Pricing
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
