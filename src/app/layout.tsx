import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Big_Shoulders, Martian_Mono } from "next/font/google";
import { business, flags } from "@/content/site";
import "lenis/dist/lenis.css";
import "./hero-font.css";
import "./globals.css";

// Display face: `block` so the hero headline is never painted in a wider fallback and re-wrapped (CLS).
// It is preloaded and small (latin subset), so the block period is short.
const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  axes: ["opsz"],
  display: "block",
  adjustFontFallback: false, // custom metric-matched fallback in globals.css
});

const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  display: "swap",
  adjustFontFallback: false,
});

const mono = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  axes: ["wdth"],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

// Title ≤ 70 and description ≤ 160 characters, so search and link previews show them whole.
const title = `${business.name} · Hydrants, fire alarms and extinguishers in Bengaluru`;
const description =
  "Hydrant systems, fire alarms and extinguishers for Bengaluru’s factories, hospitals, offices and apartments. Supplied, installed and tested by SL Fire Service.";

export const metadata: Metadata = {
  metadataBase: new URL("https://slfireservices.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  applicationName: business.name,
  robots: flags.noindex ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: business.name,
    title,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#15110E",
};

// Runs before first paint: enables the CSS-only first-visit intro, and skips it on repeat visits this session.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('slfs-intro'))d.classList.add('intro-seen')}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
