import type { Metadata } from "next";
import { site } from "@/data/portfolio";
import { getPortfolioContent } from "@/lib/content";
import "./globals.css";
import { SiteSettingsProvider } from "@/components/SiteSettingsProvider";
import { StructuredData } from "@/components/StructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const current = (await getPortfolioContent()).site;
  return {
    metadataBase: new URL(site.domain),
    title: { default: "Reejan Khadgi | Creative & Digital", template: "%s | Reejan Khadgi" },
    description: current.seoDescription,
    openGraph: { title: "Reejan Khadgi | Creative & Digital", description: current.seoDescription, url: site.domain, siteName: current.name, type: "website", images: [{ url: current.heroImage, alt: current.name }] },
    twitter: { card: "summary_large_image", title: `${current.name} | Creative & Digital`, description: current.seoDescription, images: [current.heroImage] },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const current = (await getPortfolioContent()).site;
  const person = { "@type": "Person", "@id": `${site.domain}/#person`, name: current.name, alternateName: "A_reason", url: site.domain, image: new URL(current.heroImage, site.domain).toString(), description: current.introduction, knowsAbout: ["Graphic design", "Social media management", "CMS content publishing", "Digital marketing", "Creative writing", "Guitar and live performance"], email: current.email, ...(current.showPhone ? { telephone: current.phone } : {}), homeLocation: { "@type": "Place", name: current.location }, sameAs: [...new Set([current.mediumProfileUrl, ...current.socialLinks.map((link) => link.url)])] };
  const data = { "@context": "https://schema.org", "@graph": [person, { "@type": "WebSite", "@id": `${site.domain}/#website`, name: "Reejan Khadgi", alternateName: "Reejan Khadgi Portfolio", url: site.domain, inLanguage: "en", publisher: { "@id": `${site.domain}/#person` } }] };
  return <html lang="en" data-scroll-behavior="smooth"><body><StructuredData data={data}/><SiteSettingsProvider value={current}>{children}</SiteSettingsProvider></body></html>;
}
