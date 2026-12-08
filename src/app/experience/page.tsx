import { Experience, PageFrame } from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/experience", "Experience", "Reejan Khadgi's professional experience, education, and creative practice.");
export default async function ExperiencePage() { const content = await getPortfolioContent(); return <PageFrame><Experience items={content.experience} studies={content.education} liveImage={content.site.liveImage} /></PageFrame>; }
