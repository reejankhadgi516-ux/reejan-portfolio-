import { PageFrame, Work } from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/work", "Selected Work", "Graphic design, content, CMS, writing, and music contributions by Reejan Khadgi.");
export default async function WorkPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const { projects } = await getPortfolioContent();
  return <PageFrame><Work category={category} items={projects} /></PageFrame>;
}
