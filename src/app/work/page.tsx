import { PageFrame, Work } from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { practices, type PracticeKey } from "@/data/practice";
import { StructuredData } from "@/components/StructuredData";
import { site } from "@/data/portfolio";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const practice = practices[category as PracticeKey];
  return practice ? pageMetadata(practice.path, practice.seoTitle, practice.description) : pageMetadata("/work", "Selected Work", "Graphic design, content, CMS, writing, and music contributions by Reejan Khadgi in Kathmandu, Nepal.");
}
export default async function WorkPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const { projects } = await getPortfolioContent();
  return <PageFrame><StructuredData data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Reejan Khadgi portfolio projects", itemListElement: projects.map((project, index) => ({ "@type": "ListItem", position: index + 1, name: project.title, url: `${site.domain}/work/${project.slug}` })) }}/><Work category={category} items={projects} /></PageFrame>;
}
