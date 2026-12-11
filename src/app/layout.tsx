import type { Metadata } from "next";
import { site } from "@/data/portfolio";
import { getPortfolioContent } from "@/lib/content";
import "./globals.css";
import { SiteSettingsProvider } from "@/components/SiteSettingsProvider";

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
  const person = { "@context": "https://schema.org", "@type": "Person", name: current.name, url: site.domain, image: new URL(current.heroImage, site.domain).toString(), email: current.email, ...(current.showPhone ? { telephone: current.phone } : {}), homeLocation: { "@type": "Place", name: current.location }, sameAs: current.socialLinks.map((link) => link.url) };
  return <html lang="en" data-scroll-behavior="smooth"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} /><SiteSettingsProvider value={current}>{children}</SiteSettingsProvider></body></html>;
}
