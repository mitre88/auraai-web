import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const social = {
    title: `${title} · ${SITE_NAME}`,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...social, type: "website", siteName: SITE_NAME, url: path },
    twitter: { ...social, card: "summary_large_image" },
  };
}
