import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Anton, Geist, Geist_Mono } from "next/font/google";
import { PROFILE } from "@/lib/content";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--nf-anton", display: "swap" });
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
    images: [PROFILE.portrait],
  },
};

export const viewport: Viewport = {
  themeColor: "#F9EBE7",
  colorScheme: "light",
};

/**
 * The page shows fully built by default. The agent animation is opt-in:
 * add ?agents=on to the URL to see the bots build the page.
 */
const BUILD_MODE_SCRIPT = `(function(){try{var q=new URLSearchParams(location.search).get('agents');if(q==='on')document.documentElement.classList.add('build-mode')}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${anton.variable} ${geist.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BUILD_MODE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
