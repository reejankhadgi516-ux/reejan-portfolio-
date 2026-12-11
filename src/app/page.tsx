import PortfolioPage from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { site } from "@/data/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: site.domain },
  openGraph: { title: `${site.name} | Creative & Digital`, description: site.seoDescription, url: site.domain, images: [{ url: site.heroImage, alt: site.name }] },
  twitter: { card: "summary_large_image", title: `${site.name} | Creative & Digital`, description: site.seoDescription, images: [site.heroImage] },
};

export default async function Home() { return <PortfolioPage content={await getPortfolioContent()} />; }
