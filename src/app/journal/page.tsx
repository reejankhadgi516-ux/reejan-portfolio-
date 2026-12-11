import Link from "next/link";
import Image from "next/image";
import { PageFrame } from "@/components/PortfolioPage";
import { getPortfolioContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/journal", "Journal", "Writing and creative reflections by Reejan Khadgi.");
export default async function JournalPage() {
  const content = await getPortfolioContent();
  return <PageFrame><section className="editorial-page journal-page section-pad">
    <div className="section-label"><span>05 /</span><span>Journal</span></div>
    <div className="editorial-opening"><p className="editorial-index">WORDS / THOUGHTS / TIME</p><h1>Room for<br/><em>reflection.</em></h1><p>Personal writing, gathered in one place. Take your time with the words.</p></div>
    <div className="writing-collection">{content.journal.map((entry,i) => {
      const hasBody = Boolean(entry.body?.length);
      const href = hasBody ? `/journal/${entry.slug}` : entry.externalUrl || content.site.writingUrl;
      return <article className={"writing-entry" + (entry.slug === "time" ? " writing-entry-time" : "")} key={entry.slug}>
        <div className="writing-entry-meta"><span>{String(i+1).padStart(2,"0")}</span><span>PERSONAL WRITING / {hasBody ? "JOURNAL" : "MEDIUM"}</span></div>
        <div className="writing-entry-content"><div className="writing-entry-copy"><h2><Link href={href} {...(!hasBody ? {target:"_blank",rel:"noopener noreferrer"} : {})}>{entry.title}</Link></h2>{entry.preview ? <blockquote className="writing-preview">{entry.preview}</blockquote> : entry.excerpt && <p className="writing-preview">{entry.excerpt}</p>}<span className="writing-preview-label">A FEW LINES FROM THE PIECE</span></div>{entry.cover && <Link className="writing-cover" href={href} aria-label={`Read ${entry.title}`} {...(!hasBody ? {target:"_blank",rel:"noopener noreferrer"} : {})}><Image src={entry.cover} alt={`${entry.title} | original Medium article cover`} width={1200} height={800} sizes="(max-width:700px) 90vw, 45vw"/></Link>}</div>
        <div className="writing-entry-bottom"><span>By Reejan Khadgi</span><Link href={href} {...(!hasBody ? {target:"_blank",rel:"noopener noreferrer"} : {})}>Read {hasBody ? "entry" : "on Medium"} <span aria-hidden="true">↗</span></Link></div>
      </article>;
    })}</div>
    <div className="journal-tail"><p>More words, as they find their way onto the page.</p><Link href="/music">Continue to music ↗</Link></div>
  </section></PageFrame>;
}
