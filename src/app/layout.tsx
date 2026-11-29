import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { socialMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import "./globals.css";

// Vendored like the identity faces in src/fonts.ts: builds never fetch fonts.
const display = localFont({
  src: "../assets/fonts/web/BebasNeue-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-display",
});

const body = localFont({
  src: [
    { path: "../assets/fonts/web/IBMPlexMono-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/web/IBMPlexMono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.wordmark}`,
  },
  description: site.description,
  ...socialMetadata({
    title: site.title,
    description: site.description,
    path: "/",
  }),
  // Emits the <link rel="alternate"> that makes the feed discoverable to readers.
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": site.feedPath },
  },
};

/**
 * Tells the browser chrome — Android address bar, iOS PWA status bar — the
 * page is ink-black, so it stops painting a light strip above a dark site.
 * Kept in step with `--color-ink` in globals.css.
 */
export const viewport: Viewport = {
  themeColor: "#08090b",
  // Without this the page is letterboxed inside the safe area and every
  // env(safe-area-inset-*) resolves to 0 — which would make the inset on
  // `body` in globals.css do nothing on the exact hardware it targets.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
