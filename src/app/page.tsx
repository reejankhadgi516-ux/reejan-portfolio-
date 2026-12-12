import PortfolioPage from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { site } from "@/data/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Reejan Khadgi | Graphic Design & CMS Portfolio, Nepal" },
  description: "Explore Reejan Khadgi's portfolio from Kathmandu, Nepal: graphic design, social media, CMS content management, creative writing and music.",
  alternates: { canonical: site.domain },
  openGraph: { title: `${site.name} | Graphic Design & CMS Portfolio, Nepal`, description: site.seoDescription, url: site.domain, images: [{ url: site.heroImage, alt: site.name }] },
  twitter: { card: "summary_large_image", title: `${site.name} | Graphic Design & CMS Portfolio, Nepal`, description: site.seoDescription, images: [site.heroImage] },
};

export default async function Home() { return <PortfolioPage content={await getPortfolioContent()} />; }
