import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectOrganizations, projects, site } from "@/data/portfolio";
import { PageFrame, ProjectVisual } from "@/components/PortfolioPage";
import { CaseStudyGallery } from "@/components/CaseStudyGallery";
import { getPortfolioContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { projectSampleTitle } from "@/lib/project-media";
import { StructuredData, breadcrumbs } from "@/components/StructuredData";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const project = (await getPortfolioContent()).projects.find((p) => p.slug === slug);
  return project ? pageMetadata(`/work/${slug}`, project.title, project.overview, project.image || site.heroImage) : { title: "Work", robots: { index: false, follow: false } };
}
export default async function WorkDetail({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ image?: string }> }) {
  const { slug } = await params; const allProjects = (await getPortfolioContent()).projects; const project = allProjects.find((p) => p.slug === slug); if (!project) notFound();
  const nextProject = allProjects[(allProjects.findIndex((p) => p.slug === slug) + 1) % allProjects.length];
  const organization = project.organization || projectOrganizations[slug];
  const credit = organization && !project.role.includes(organization) ? `${organization} · ${project.role}` : project.role;
  const images = [project.image, ...(project.extraImages ?? [])].filter((src): src is string => Boolean(src));
  const requested = Number((await searchParams).image ?? 0);
  const selected = Number.isInteger(requested) && requested >= 0 && requested < images.length ? requested : 0;
  const sampleTitle = projectSampleTitle(slug, project.title, selected);
  const selectedProject = selected ? { ...project, title: sampleTitle, image: images[selected], extraImages: [], visual: "poster" as const } : project;
  const approach = project.process.split(/\n\s*\n/).filter(Boolean);
  return <PageFrame><article className="detail-page">
    <StructuredData data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: project.title, path: `/work/${slug}` }])}/>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "CreativeWork", "@id": `${site.domain}/work/${slug}#work`, url: `${site.domain}/work/${slug}`, name: project.title, description: project.overview, image: images.map(src => new URL(src, site.domain).toString()), contributor: { "@id": `${site.domain}/#person` }, creditText: credit, genre: project.category, inLanguage: "en" }}/>
    <div className="detail-content"><nav className="page-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/work">Work</Link><span aria-hidden="true">/</span><span>{project.title}</span></nav><div className="section-label"><span>SELECTED CONTRIBUTION / {project.index}</span><span>{project.category}</span></div><h1>{selected ? sampleTitle : project.title}</h1><p className="detail-disclaimer">{credit}</p><p className="detail-summary">{project.overview}</p><nav className="sample-navigation" aria-label="Project images">{images.map((_, i) => <Link href={`/work/${slug}?image=${i}`} aria-current={i === selected ? "page" : undefined} key={i}>{projectSampleTitle(slug, project.title, i)}</Link>)}</nav><ProjectVisual project={selectedProject} priority/>
    <div className="case-story">
      <aside className="case-scope" aria-label="Contribution details">
        <h2 className="detail-index">MY CONTRIBUTION</h2>
        <p className="case-role">{project.role}</p>
        {project.responsibilities.length > 0 && <ul>{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>}
        {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">View {organization || "the source"} ↗</a>}
      </aside>
      <div className="case-narrative">
        {project.objective && <section><h2>The objective</h2><p>{project.objective}</p></section>}
        {approach.length > 0 && <section><h2>The approach &amp; work</h2>{approach.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>}
      </div>
    </div>
    {(project.visual !== "poster" || Boolean(project.extraImages?.length)) && <CaseStudyGallery images={images} labels={images.map((_,i) => projectSampleTitle(slug, project.title, i))} title={project.title} />}{project.outcomes && <section className="detail-outcomes"><h2>Verified outcomes</h2><p>{project.outcomes}</p></section>}
    <nav className="case-navigation" aria-label="Project navigation"><Link href="/work" className="detail-back">← Return to selected work</Link>{nextProject && nextProject.slug !== slug && <Link href={`/work/${nextProject.slug}`}>Next: {nextProject.title} ↗</Link>}</nav></div>
  </article></PageFrame>;
}
