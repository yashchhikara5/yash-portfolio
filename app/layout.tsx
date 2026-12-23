import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { PROFILE } from "@/lib/content";
import "./globals.css";

const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-serif",
  display: "swap",
});
const geist = Geist({ subsets: ["latin"], variable: "--nf-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--nf-mono", display: "swap" });

const TITLE = `${PROFILE.fullName} — ${PROFILE.role}`;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yashchhikara.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: PROFILE.metaDescription,
  openGraph: {
    title: TITLE,
    description: PROFILE.metaDescription,
    url: "/",
    siteName: TITLE,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f2e9",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${geist.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
