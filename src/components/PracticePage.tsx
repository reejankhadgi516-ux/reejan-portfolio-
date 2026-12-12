import Link from "next/link";
import { PageFrame, Work } from "./PortfolioPage";
import { StructuredData, breadcrumbs } from "./StructuredData";
import { getPortfolioContent } from "@/lib/content";
import { practices, type PracticeKey } from "@/data/practice";

export async function PracticePage({ category }: { category: PracticeKey }) {
  const practice = practices[category];
  const { projects } = await getPortfolioContent();
  return <PageFrame>
    <StructuredData data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: practice.seoTitle, path: practice.path }])} />
    <nav className="page-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/work">Work</Link><span aria-hidden="true">/</span><span>{practice.seoTitle}</span></nav>
    <Work category={category} items={projects} introduction={{ title: practice.title, description: practice.introduction }} />
    <section className="practice-notes section-pad" aria-labelledby="practice-scope"><div><p className="editorial-index">REEJAN KHADGI / KATHMANDU, NEPAL</p><h2 id="practice-scope">The scope of the work.</h2><ul>{practice.scope.map(item => <li key={item}>{item}</li>)}</ul><Link className="text-link" href="/contact">Discuss your project ↗</Link></div><div>{practice.questions.map(item => <article key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></article>)}<Link className="text-link" href="/about">Meet Reejan ↗</Link></div></section>
  </PageFrame>;
}
