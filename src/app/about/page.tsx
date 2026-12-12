import { About, PageFrame } from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";

export const metadata = pageMetadata("/about", "About", "Meet Reejan Khadgi, a multidisciplinary creative based in Kathmandu.");
export default async function AboutPage() { const { site } = await getPortfolioContent(); return <PageFrame><StructuredData data={{ "@context": "https://schema.org", "@type": "ProfilePage", "@id": `${site.domain}/about#profile`, url: `${site.domain}/about`, mainEntity: { "@id": `${site.domain}/#person` } }}/><About data={site} /></PageFrame>; }
