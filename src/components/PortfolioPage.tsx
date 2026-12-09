"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { disciplines, education, experience, projectFilters, projects, site, type Project } from "@/data/portfolio";
import type { PortfolioContent } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

function Arrow({ diagonal = false }: { diagonal?: boolean }) { return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>; }

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => { if (!open) return; const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); }; window.addEventListener("keydown", onKeyDown); return () => window.removeEventListener("keydown", onKeyDown); }, [open]);
  const navItems = [["About", "/about"], ["Work", "/work"], ["Experience", "/experience"], ["Journal", "/journal"], ["Music", "/music"], ["Contact", "/contact"]];
  return <header className="site-header">
    <Link href="/" className="wordmark" aria-label="Reejan Khadgi home">RK</Link>
    <nav id="main-navigation" aria-label="Main navigation" className={open ? "main-nav is-open" : "main-nav"}>
      {navItems.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <div className="header-right"><span>Kathmandu, NP</span><button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button></div>
  </header>;
}

function RotatingTitle({ titles = site.titles }: { titles?: string[] }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => { if (reduced || !titles.length) return; const id = window.setInterval(() => setIndex((n) => (n + 1) % titles.length), 2800); return () => window.clearInterval(id); }, [reduced, titles]);
  return <span className="title-rotator"><AnimatePresence mode="wait"><motion.span key={index} initial={reduced ? false : { y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduced ? undefined : { y: -20, opacity: 0 }} transition={{ duration: 0.35 }}>{titles[index % titles.length]}</motion.span></AnimatePresence></span>;
}

export function Hero({ data = site }: { data?: typeof site }) {
  const reduced = useReducedMotion();
  const [givenName, ...familyName] = data.name.split(/\s+/);
  return <section className="hero" id="top">
    <div className="hero-inner">
      <div className="hero-topline"><span>Portfolio / 2026</span><span>Available for creative conversations</span></div>
      <motion.div className="hero-name-wrap" initial={reduced ? false : { y: 38, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.85, ease }}><h1>{givenName}<br/><span>{familyName.join(" ")}</span></h1></motion.div>
      <div className="hero-bottom">
        <motion.div className="hero-copy" initial={reduced ? false : { y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.28, duration: 0.7, ease }}>
          <div className="eyebrow"><span className="eyebrow-line"/> MULTIDISCIPLINARY CREATIVE</div>
          <h2>{data.headline === site.headline ? <>Creativity<br/><em>meets digital.</em></> : data.headline}</h2>
          <p>{data.heroDescription}</p>
          <div className="hero-actions"><Link className="button-solid" href="/work">Explore my work <Arrow diagonal/></Link><Link className="text-link" href="/contact">Get in touch <Arrow diagonal/></Link></div>
        </motion.div>
        <motion.div className="portrait-block" initial={reduced ? false : { clipPath: "inset(100% 0 0 0)", opacity: 0 }} animate={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }} transition={{ delay: 0.35, duration: 0.95, ease }}>
          <div className="portrait-frame"><Image src={data.heroImage} alt="Reejan in a green jacket, black hoodie, cap, and glasses outdoors" fill priority sizes="(max-width: 700px) 76vw, 34vw"/></div>
          <div className="portrait-caption"><span>FIG. 01 / REEJAN IN KATHMANDU</span></div>
        </motion.div>
      </div>
      <div className="hero-footer"><span>Currently exploring <RotatingTitle titles={data.titles} /></span><Link href="/about" aria-label="Read about Reejan">Discover the story ↗</Link></div>
    </div>
  </section>;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { y: 42, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.7, ease }}>{children}</motion.div>;
}

export function About({ data = site }: { data?: typeof site }) {
  return <section id="about" className="about-section section-pad"><SectionLabel number="01 /" >The introduction</SectionLabel><Reveal className="about-grid"><div className="about-photo"><Image src={data.aboutImage} alt="Reejan standing in a garden beside orange flowers and a red building" fill sizes="(max-width: 700px) 88vw, 28vw"/><span>ANOTHER SIDE OF THE FRAME / 02</span></div><div><h1 className="statement">{data.aboutHeadline === site.aboutHeadline ? <>A creative mind at the intersection of <em>visual culture</em> and the <em>digital world.</em></> : data.aboutHeadline}</h1><div className="about-bottom"><span className="side-note">BASED IN<br/>{data.location.toUpperCase()}</span><p>{data.introduction}</p></div></div></Reveal></section>;
}

export function Doors({ items = disciplines }: { items?: typeof disciplines }) {
  const [active, setActive] = useState<number | null>(null);
  return <section className="doors-section section-pad" id="disciplines"><div className="section-heading"><SectionLabel number="02 /">What I do</SectionLabel><h2>Four doors.<br/><em>Many ways to create.</em></h2><p>Select a door to step inside.</p></div>
    <div className="door-grid">{items.map((door, i) => <div className={active === i ? "door-shell active" : "door-shell"} key={door.number}>
      <div className="door-inside" id={`door-content-${i}`} aria-hidden={active !== i}><span className="door-inside-label">INSIDE / {door.number}</span><p>{door.short}</p><ul>{door.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul><Link className="door-destination" href={door.href} tabIndex={active === i ? 0 : -1}>Explore this practice ↗</Link></div>
      <button className="door-face" type="button" aria-expanded={active === i} aria-controls={`door-content-${i} door-mobile-${i}`} onClick={() => setActive(active === i ? null : i)}><span className="door-number">{door.number} / 04</span><span className="door-face-title">{door.title}</span><span className="door-handle" aria-hidden="true"/><span className="door-prompt">{active === i ? "Close" : "Open"} <Arrow diagonal/></span></button>
      <div className="door-mobile-content" id={`door-mobile-${i}`} hidden={active !== i}><p>{door.short}</p><ul>{door.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul><Link className="door-destination" href={door.href}>Explore this practice ↗</Link></div>
    </div>)}</div>
    <p className="section-footnote">A practice shaped by curiosity, craft, and the space between disciplines.</p>
  </section>;
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === "poster" && project.image) return <div className="project-visual visual-poster"><Image src={project.image} alt={`${project.title} artwork`} fill sizes="(max-width: 700px) 92vw, 70vw" /></div>;
  if (project.visual === "writing") return <div className="project-visual visual-writing" aria-label="Creative writing editorial preview" role="img"><span className="writing-corner">NOTES / 01</span><span className="writing-word">time<span>.</span></span><span className="writing-bottom">WORDS HAVE THEIR OWN RHYTHM.</span></div>;
  if (project.visual === "travel" && project.image) return <div className="project-visual visual-travel"><div className="travel-copy"><span>TOUR CONTENT / CMS</span><strong>Stories for<br/>the journey.</strong><small>A supplied page capture, presented in context.</small></div><div className="travel-image"><Image src={project.image} alt="Narrow capture of a Boundless Adventure tour page" fill sizes="150px"/></div></div>;
  if (project.visual === "social" && project.image) return <div className="project-visual visual-social"><div className="social-stack">{project.extraImages?.[0] && <div className="social-sheet social-sheet-back"><Image src={project.extraImages[0]} alt="Supporting social media design reference" fill sizes="260px"/></div>}<div className="social-sheet social-sheet-front"><Image src={project.image} alt={`${project.title} social media design reference`} fill sizes="400px"/></div></div><span className="visual-index">{project.index} / {project.category}</span></div>;
  if (!project.image) return <div className="project-visual visual-writing"><span className="visual-index">IMAGE TO BE ADDED / {project.category}</span></div>;
  return <div className={`project-visual visual-${project.visual}`}><Image src={project.image} alt={`${project.title} visual reference`} fill sizes="(max-width: 700px) 90vw, (max-width: 1200px) 50vw, 62vw"/><span className="visual-index">{project.index} / {project.category}</span></div>;
}

export function ProjectGallery({ items = projects }: { items?: Project[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const moveTo = (index: number) => {
    const next = Math.max(0, Math.min(items.length - 1, index));
    rail.current?.scrollTo({ left: next * rail.current.clientWidth, behavior: reduced ? "instant" : "smooth" });
    setActive(next);
  };
  if (!items.length) return null;
  return <div className="project-rail-wrap">
    <div className="project-rail-top"><span>WORK / {String(active + 1).padStart(2, "0")} — {String(items.length).padStart(2, "0")}</span><div className="project-rail-controls"><span>SCROLL OR SWIPE TO EXPLORE</span><button type="button" onClick={() => moveTo(active - 1)} disabled={active === 0} aria-label="Previous project">←</button><button type="button" onClick={() => moveTo(active + 1)} disabled={active === items.length - 1} aria-label="Next project">→</button></div></div>
    <div className="project-rail" ref={rail} role="region" aria-label="Selected project gallery" tabIndex={0} onScroll={(event) => { const width = event.currentTarget.clientWidth; if (width) setActive(Math.max(0, Math.min(items.length - 1, Math.round(event.currentTarget.scrollLeft / width)))); }} onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); moveTo(active + 1); } if (event.key === "ArrowLeft") { event.preventDefault(); moveTo(active - 1); } }}>
      {items.map((project) => <article className="project-slide" key={project.slug}><Link href={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}><ProjectVisual project={project}/><div className="project-slide-copy"><span className="project-slide-kicker">{project.index} / {project.category}</span><div><h3>{project.title}</h3><p>{project.overview}</p></div><span className="project-slide-role">{project.role}</span><span className="project-slide-link">Explore case study <Arrow diagonal/></span></div></Link></article>)}
    </div>
    <div className="project-rail-progress" aria-hidden="true"><span style={{ transform: `translateX(${active * 100}%)`, width: `${100 / items.length}%` }}/></div>
  </div>;
}

export function Work({ category, items = projects }: { category?: string; items?: Project[] }) {
  const shown = category && projectFilters[category] ? items.filter((project) => project.filters ? project.filters.includes(category) : projectFilters[category].includes(project.slug)) : items;
  return <section id="work" className="work-section section-pad"><div className="work-heading"><SectionLabel number="03 /">Selected work</SectionLabel><div><h1>Selected<br/><em>contributions.</em></h1><p>Design, publishing, content, writing, and performance—each piece shown with its actual scope.</p></div><span className="work-count">INDEX / {String(shown.length).padStart(2, "0")}</span></div><nav className="work-filters" aria-label="Filter work"><Link href="/work" aria-current={!category ? "page" : undefined}>All work</Link>{Object.keys(projectFilters).map((key) => <Link key={key} href={`/work?category=${key}`} aria-current={category === key ? "page" : undefined}>{key}</Link>)}</nav><ProjectGallery key={category || "all"} items={shown}/></section>;
}

export function Experience({ items = experience, studies = education, liveImage = site.liveImage }: { items?: typeof experience; studies?: typeof education; liveImage?: string }) {
  return <section id="experience" className="experience-section section-pad"><SectionLabel number="04 /">The journey</SectionLabel><div className="experience-layout"><Reveal><h1>Learning by<br/><em>making.</em></h1><p className="experience-intro">A developing practice across professional work, education, and the stage.</p><div className="experience-photo"><Image src={liveImage} alt="Reejan playing guitar and singing at a live stage performance" fill sizes="(max-width: 700px) 88vw, 35vw"/><span>LIVE / ON STAGE</span></div></Reveal><div className="experience-lists"><Reveal><h3>EXPERIENCE</h3>{items.map((item) => <div className="entry" key={item.place}><h4>{item.place}</h4><p>{item.detail}</p></div>)}</Reveal><Reveal><h3>EDUCATION & CERTIFICATIONS</h3>{studies.map((item) => <div className="entry" key={item.title}><h4>{item.title}</h4>{item.detail && <p>{item.detail}</p>}</div>)}</Reveal></div></div></section>;
}

export function CreativeCorner() {
  return <section id="creative" className="creative-section section-pad"><SectionLabel number="05 /">Beyond the brief</SectionLabel><Reveal className="creative-layout"><div className="creative-photo"><Image src="/images/music-sunset.webp" alt="Reejan playing guitar in silhouette at sunset" fill sizes="(max-width: 700px) 88vw, 34vw"/><span>MUSIC / AFTER THE LIGHT CHANGES</span></div><div><h2>Some ideas need<br/><em>another medium.</em></h2><p>Poetry, music, photography, and the moments that live between them. A corner for work made simply to express something.</p><a className="writing-link" href={site.writingUrl} target="_blank" rel="noopener noreferrer">Read my writing on Medium <Arrow diagonal/></a><div className="creative-tags"><span>Poetry</span><span>Music</span><span>Photography</span><span>Artistic expression</span></div></div></Reveal></section>;
}

export function Contact({ data = site }: { data?: typeof site }) {
  const [copyStatus, setCopyStatus] = useState("Copy email");
  const resumeUrl = data.resumeUrl.startsWith("https://cdn.sanity.io/files/")
    ? `${data.resumeUrl}${data.resumeUrl.includes("?") ? "&" : "?"}dl=Reejan_Khadgi_Resume_Updated.pdf`
    : data.resumeUrl;
  return <section id="contact" className="contact-section section-pad"><SectionLabel number="06 /">The next conversation</SectionLabel><Reveal><p className="contact-kicker">HAVE AN IDEA IN MIND?</p><h1>Let&apos;s make<br/><em>something matter.</em></h1><div className="contact-methods"><a className="contact-email" href={`mailto:${data.email}`}>{data.email} <Arrow diagonal/></a><button className="copy-email" type="button" aria-live="polite" onClick={async () => { try { await navigator.clipboard.writeText(data.email); setCopyStatus("Copied ✓"); } catch { setCopyStatus("Copy failed — use email link"); } }}>{copyStatus}</button>{data.showPhone && <a href={`tel:${data.phone.replace(/\s/g, "")}`}>Call {data.phone} ↗</a>}<a href={data.mediumProfileUrl} target="_blank" rel="noopener noreferrer">Read on Medium ↗</a>{data.socialLinks.filter((link) => link.url !== data.mediumProfileUrl).map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}<a href={resumeUrl} download>Download résumé ↗</a></div><p className="contact-note">Based in {data.location}.</p></Reveal></section>;
}

export function SiteFooter() {
  return <footer className="site-footer"><span>© {new Date().getFullYear()} Reejan Khadgi</span><nav aria-label="Footer navigation"><Link href="/work">Work</Link><Link href="/journal">Journal</Link><Link href="/music">Music</Link><Link href="/contact">Contact</Link></nav><Link href="/">Back home ↑</Link></footer>;
}

export function FeaturedWork({ items = projects }: { items?: Project[] }) {
  return <section className="work-section section-pad featured-work"><div className="work-heading"><SectionLabel number="03 /">A selection</SectionLabel><div><h2>Work in<br/><em>context.</em></h2><p>Actual contributions, presented with their scope intact.</p></div><Link className="text-link" href="/work">All work <Arrow diagonal/></Link></div><ProjectGallery items={items.slice(0,2)}/></section>;
}

export function PageFrame({ children }: { children: React.ReactNode }) { return <><Header/><main>{children}</main><SiteFooter/></>; }

export default function PortfolioPage({ content }: { content?: PortfolioContent }) { return <PageFrame><Hero data={content?.site}/><Doors items={content?.disciplines}/><FeaturedWork items={content?.projects}/></PageFrame>; }
export { ProjectVisual };
