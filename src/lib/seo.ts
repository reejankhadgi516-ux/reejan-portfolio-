import type { Metadata } from "next";
import { site } from "@/data/portfolio";

export function pageMetadata(path: string, title: string, description: string, image = site.heroImage): Metadata {
  const url = `${site.domain}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} — ${site.name}`, description, url, siteName: site.name, type: "website", images: [{ url: image, alt: site.name }] },
    twitter: { card: "summary_large_image", title: `${title} — ${site.name}`, description, images: [image] },
  };
}
