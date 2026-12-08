import { Contact, PageFrame } from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/contact", "Contact", "Contact Reejan Khadgi in Kathmandu for creative and digital work.");
export default async function ContactPage() { const { site } = await getPortfolioContent(); return <PageFrame><Contact data={site} /></PageFrame>; }
