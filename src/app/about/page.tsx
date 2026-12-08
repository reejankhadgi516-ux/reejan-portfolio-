import { About, PageFrame } from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about", "About", "Meet Reejan Khadgi, a multidisciplinary creative based in Kathmandu.");
export default async function AboutPage() { const { site } = await getPortfolioContent(); return <PageFrame><About data={site} /></PageFrame>; }
