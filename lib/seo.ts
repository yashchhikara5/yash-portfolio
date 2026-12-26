import type { Metadata } from "next";
import { PROFILE } from "@/lib/content";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yashchhikara.com";
export const SITE_TITLE = `${PROFILE.fullName} — Backend engineer (.NET)`;
export const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: `${PROFILE.fullName} — backend engineer (.NET)`,
};

/**
 * Full metadata for one page: title, description, canonical link, Open Graph
 * and Twitter tags. Every page passes its own path so link previews and
 * canonicals point at that page, not the home page.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${PROFILE.fullName}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      ...(path ? { url: path } : {}),
      siteName: PROFILE.fullName,
      locale: "en_US",
      type,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
