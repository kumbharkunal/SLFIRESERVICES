import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Big_Shoulders, Martian_Mono } from "next/font/google";
import { business, flags } from "@/content/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  axes: ["opsz"],
  display: "swap",
});

const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  display: "swap",
});

const mono = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  axes: ["wdth"],
  display: "swap",
  preload: false,
});

const title = `${business.name} · Hydrant, fire alarm and extinguisher systems in Bengaluru`;
const description =
  "Hydrant systems, fire alarms and extinguishers for Bengaluru's factories, hospitals, offices and apartments. Supplied, installed and tested by SL Fire Service, Abbigere.";

export const metadata: Metadata = {
  metadataBase: new URL("https://slfireservices.vercel.app"),
  title,
  description,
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
