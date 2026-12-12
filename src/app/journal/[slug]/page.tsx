import type { Metadata } from "next";
import { PortableText } from "next-sanity";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/portfolio";
import { StructuredData, breadcrumbs } from "@/components/StructuredData";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = (await getPortfolioContent()).journal.find((item) => item.slug === slug);
  return entry ? pageMetadata(`/journal/${slug}`, entry.title, entry.excerpt || `Writing by ${site.name}.`, entry.cover || site.heroImage) : { title: "Journal", robots: { index: false, follow: false } };
}

export default async function JournalEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = (await getPortfolioContent()).journal.find((item) => item.slug === slug);
  if (!entry) notFound();
  return <PageFrame><StructuredData data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }, { name: entry.title, path: `/journal/${slug}` }])}/><article className="editorial-page journal-page section-pad journal-article"><div className="section-label"><span>JOURNAL /</span><span>REEJAN KHADGI</span></div><h1>{entry.title}</h1>{entry.excerpt && <p className="journal-excerpt">{entry.excerpt}</p>}{entry.cover && <div className="journal-cover"><Image src={entry.cover} alt={`${entry.title} cover`} fill sizes="(max-width:700px) 90vw, 75vw" /></div>}<div className="journal-body">{entry.body?.length ? <PortableText value={entry.body}/> : entry.preview && <blockquote className="writing-preview">{entry.preview}</blockquote>}</div>{entry.externalUrl && <a className="text-link" href={entry.externalUrl} target="_blank" rel="noopener noreferrer">Original publication ↗</a>}<Link className="detail-back" href="/journal">← All writing</Link></article></PageFrame>;
}
