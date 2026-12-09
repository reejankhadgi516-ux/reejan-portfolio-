import "server-only";

import { createClient } from "next-sanity";
import { disciplines, education, experience, projects, site, type Project } from "@/data/portfolio";

export type JournalEntry = { slug: string; title: string; excerpt?: string; body?: Array<{ _type: string; children?: Array<{ text?: string }> }>; cover?: string; externalUrl?: string };
export type MusicEntry = { title: string; description?: string; image?: string };
export type PortfolioContent = { site: typeof site; projects: Project[]; experience: typeof experience; education: typeof education; disciplines: typeof disciplines; journal: JournalEntry[]; music: MusicEntry[] };

const fallback: PortfolioContent = { site, projects, experience, education, disciplines, journal: [], music: [] };

type RemoteProject = Partial<Project> & { slug?: string; hidden?: boolean; featuredOrder?: number; extraImages?: string[] };
type RemoteContent = {
  settings?: Partial<typeof site> & { heroImageUrl?: string; aboutImageUrl?: string; musicImageUrl?: string; liveImageUrl?: string; resumeUrl?: string };
  projects?: RemoteProject[];
  experience?: typeof experience;
  education?: typeof education;
  journal?: JournalEntry[];
  music?: MusicEntry[];
  skills?: Array<{ title: string; discipline: string }>;
};

const query = `{
  "settings": *[_type == "siteSettings"][0]{name,headline,heroDescription,aboutHeadline,titles,introduction,email,phone,showPhone,location,writingUrl,mediumProfileUrl,socialLinks,seoDescription,"heroImageUrl":heroImage.asset->url,"aboutImageUrl":aboutImage.asset->url,"musicImageUrl":musicImage.asset->url,"liveImageUrl":liveImage.asset->url,"resumeUrl":resume.asset->url},
  "projects": *[_type == "project"]{title,"slug":slug.current,organization,"category":coalesce(categoryRef->title,category),filters,visual,"image":image.asset->url,"extraImages":gallery[].asset->url,role,overview,objective,responsibilities,process,outcomes,sourceUrl,featuredOrder,hidden},
  "experience": *[_type == "experienceEntry"]|order(order asc){place,detail},
  "education": *[_type == "educationEntry"]|order(order asc){title,detail},
  "journal": *[_type == "journalEntry"]|order(order asc){title,"slug":slug.current,excerpt,body,"cover":cover.asset->url,externalUrl},
  "music": *[_type == "musicEntry"]|order(order asc){title,description,"image":image.asset->url},
  "skills": *[_type == "skill"]|order(order asc){title,discipline}
}`;

export async function getPortfolioContent(): Promise<PortfolioContent> {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  if (!projectId || !dataset) return fallback;

  try {
    const client = createClient({ projectId, dataset, apiVersion: "2025-02-19", useCdn: false, perspective: "published" });
    const content = await client.fetch<RemoteContent>(query, {}, { next: { revalidate: 30 } });
    const settings = content.settings ?? {};
    const mergedSite = { ...site, ...Object.fromEntries(Object.entries(settings).filter(([, value]) => value !== null && value !== undefined && value !== "")), heroImage: settings.heroImageUrl || site.heroImage, aboutImage: settings.aboutImageUrl || site.aboutImage, musicImage: settings.musicImageUrl || site.musicImage, liveImage: settings.liveImageUrl || site.liveImage, resumeUrl: settings.resumeUrl || site.resumeUrl } as typeof site;
    const cmsReady = Boolean(content.settings);
    const remoteProjects = (content.projects ?? []).filter((project) => project.slug && !project.hidden).sort((a, b) => (a.featuredOrder ?? 9999) - (b.featuredOrder ?? 9999));
    const mergedProjects = cmsReady ? remoteProjects.map((project, index): Project => {
      const bundled = projects.find((item) => item.slug === project.slug);
      return {
        slug: project.slug!, index: String(index + 1).padStart(2, "0"), title: project.title || "Untitled",
        organization: project.organization || bundled?.organization, category: project.category || "Creative work", filters: project.filters || [],
        visual: project.visual || "website", role: project.role || "Contribution", overview: project.overview || "",
        objective: project.objective || "", responsibilities: project.responsibilities || [], process: project.process || "",
        outcomes: project.outcomes, sourceUrl: project.sourceUrl, image: project.image || bundled?.image, extraImages: project.extraImages,
      };
    }) : projects;
    const managedDisciplines = cmsReady ? disciplines.map((discipline) => ({ ...discipline, skills: (content.skills ?? []).filter((skill) => skill.discipline === discipline.title).map((skill) => skill.title) })) : disciplines;
    return { site: mergedSite, projects: mergedProjects, experience: cmsReady ? content.experience ?? [] : experience, education: cmsReady ? content.education ?? [] : education, disciplines: managedDisciplines, journal: content.journal ?? [], music: content.music ?? [] };
  } catch (error) {
    console.error("Sanity content could not be loaded; showing bundled content.", error);
    return fallback;
  }
}
