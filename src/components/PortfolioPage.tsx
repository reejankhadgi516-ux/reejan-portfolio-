"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { disciplines, education, experience, projectFilters, projects, homeWorkSelection, site, type Project } from "@/data/portfolio";
import type { PortfolioContent } from "@/lib/content";
import { projectSampleHref, projectSampleTitle } from "@/lib/project-media";
import { practices, type PracticeKey } from "@/data/practice";
import { useSiteSettings } from "./SiteSettingsProvider";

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
  return <header className={pathname === "/" ? "site-header site-header-home" : "site-header"}>
    <Link href="/" className="wordmark" aria-label="Reejan Khadgi home">RK</Link>
    <nav id="main-navigation" aria-label="Main navigation" className={open ? "main-nav is-open" : "main-nav"}>
      {navItems.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <div className="header-right"><Link className="header-contact" href="/contact">Let&apos;s talk <Arrow diagonal/></Link><button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button></div>
  </header>;
}

function RotatingTitle({ titles = site.titles }: { titles?: string[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => { if (reduced || paused || interacting || titles.length < 2) return; const id = window.setInterval(() => setIndex((n) => (n + 1) % titles.length), 2000); return () => window.clearInterval(id); }, [reduced, paused, interacting, titles.length]);
  const current = index % (titles.length || 1);
  if (!titles.length) return null;
  return <div className="rotating-practice" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}><span className="title-rotator"><AnimatePresence initial={false} mode="popLayout"><motion.span key={current} initial={reduced ? false : { y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduced ? undefined : { y: "-100%", opacity: 0 }} transition={{ duration: .55, ease }}>{titles[current]}</motion.span></AnimatePresence></span><div className="practice-switcher" aria-label="Creative disciplines">{titles.map((title, i) => <button key={title} type="button" aria-label={`Show ${title}`} aria-pressed={current === i} onClick={() => setIndex(i)}><span/></button>)}<span aria-hidden="true">{String(current + 1).padStart(2, "0")} / {String(titles.length).padStart(2, "0")}</span>{!reduced && titles.length > 1 && <button className="practice-pause" type="button" aria-label={paused ? "Resume rotating titles" : "Pause rotating titles"} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "▶" : "Ⅱ"}</button>}</div></div>;
}

export function Hero({ data = site }: { data?: typeof site }) {
  const reduced = useReducedMotion();
  const [givenName, ...familyName] = data.name.split(/\s+/);
  return <section className="hero hero-studio" id="top">
    <div className="studio-hero-inner">
      <motion.div className="studio-hero-copy" initial={reduced ? false : { y: 20 }} animate={{ y: 0 }} transition={{ duration: .75, ease }}>
        <span className="studio-eyebrow">CREATIVE PORTFOLIO <span aria-hidden="true">/</span> KATHMANDU, NEPAL</span>
        <h1><span>{givenName}</span>{" "}<span>{familyName.join(" ")}</span></h1>
        <div className="practice-note"><span className="note-binding" aria-hidden="true"/><span className="note-label">A PRACTICE IN MOTION</span><RotatingTitle titles={data.titles}/></div>
        <h2>{data.headline === site.headline ? <>Creativity <em>meets digital.</em></> : data.headline}</h2>
        <p>{data.heroDescription}</p>
        <div className="studio-hero-actions"><Link href="#selected-work">See selected work <span aria-hidden="true">↓</span></Link><Link href="/contact">Get in touch <Arrow diagonal/></Link></div>
      </motion.div>
      <motion.div className="studio-hero-photo" initial={reduced ? false : { y: 25, scale: 1.015 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 1, delay: .1, ease }}><Image src={data.heroImage} alt="Reejan in a green jacket, black hoodie, cap, and glasses outdoors" fill priority sizes="(max-width: 700px) 100vw, 50vw" /></motion.div>
      <div className="studio-hero-bottom"><span>Design / Content / Creative expression</span><Link href="/about">More about me <Arrow diagonal/></Link></div>
    </div>
  </section>;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, ease }}>{children}</motion.div>;
}

export function About({ data = site }: { data?: typeof site }) {
  return <section id="about" className="about-section section-pad"><SectionLabel number="01 /" >The introduction</SectionLabel><Reveal className="about-grid"><div className="about-photo"><Image src={data.aboutImage} alt="Reejan standing in a garden beside orange flowers and a red building" fill sizes="(max-width: 700px) 88vw, 28vw"/><span>ANOTHER SIDE OF THE FRAME / 02</span></div><div><h1 className="statement">{data.aboutHeadline === site.aboutHeadline ? <>A creative mind at the intersection of <em>visual culture</em> and the <em>digital world.</em></> : data.aboutHeadline}</h1><div className="about-bottom"><span className="side-note">BASED IN<br/>{data.location.toUpperCase()}</span><p>{data.introduction}</p></div></div></Reveal></section>;
}

export function Doors({ items = disciplines }: { items?: typeof disciplines }) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const entering = useRef(false);
  const source = useRef<HTMLButtonElement | null>(null);
  const navigating = useRef(false);
  const [portal, setPortal] = useState<{x:number;y:number;width:number;height:number;title:string;href:string;color:string;image:string} | null>(null);
  const cancelEntry = () => { setPortal(null); setActive(null); entering.current = false; navigating.current = false; source.current?.focus(); };
  useEffect(() => {
    if (!portal) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const cancel = (event: KeyboardEvent) => { if (event.key === "Escape") { cancelEntry(); } };
    window.addEventListener("keydown", cancel);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", cancel); };
  }, [portal]);
  const enter = (i: number, href: string, button: HTMLButtonElement) => {
    if (entering.current) return;
    entering.current = true;
    navigating.current = false;
    router.prefetch(href);
    if (reduced) { router.push(href); return; }
    source.current = button;
    const rect = button.getBoundingClientRect();
    setActive(i);
    setPortal({x:rect.x,y:rect.y,width:rect.width,height:rect.height,title:items[i].title,href,color:getComputedStyle(button).backgroundColor,image:["/images/graphic-kiss.webp","/images/bytecode-social-refund.webp","/images/bytecode-website.webp","/images/music-sunset.webp"][i] || "/images/graphic-kiss.webp"});
  };
  const [active, setActive] = useState<number | null>(null);
  return <section className="doors-section section-pad" id="disciplines"><div className="section-heading"><SectionLabel number="02 /">What I do</SectionLabel><h2>Four doors.<br/><em>Many ways to create.</em></h2><p className="door-invitation"><strong>Open a door. Step into the work.</strong><span>Click or tap a door to explore <span aria-hidden="true">↘</span></span></p></div>
    <Reveal className="door-grid">{items.map((door, i) => <div className={active === i ? "door-shell active" : "door-shell"} key={door.number}>
      <div className="door-inside" id={`door-content-${i}`} aria-hidden={active !== i}><span className="door-inside-label">INSIDE / {door.number}</span><p>{door.short}</p><ul>{door.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul><Link className="door-destination" href={door.href} tabIndex={active === i ? 0 : -1}>Explore this practice ↗</Link></div>
      <button className="door-face" type="button" aria-expanded={active === i} aria-controls={`door-content-${i} door-mobile-${i}`} onPointerEnter={() => router.prefetch(door.href)} onFocus={() => router.prefetch(door.href)} onClick={(e) => enter(i, door.href, e.currentTarget)}><span className="door-number">{door.number} / 04</span><span className="door-face-title">{door.title}</span><span className="door-handle" aria-hidden="true"/><span className="door-prompt">{active === i ? "Entering" : "Enter"} <Arrow diagonal/></span></button>
      <div className="door-mobile-content" id={`door-mobile-${i}`} hidden={active !== i}><p>{door.short}</p><ul>{door.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul><Link className="door-destination" href={door.href}>Explore this practice ↗</Link></div>
    </div>)}</Reveal>
    <p className="section-footnote">A practice shaped by curiosity, craft, and the space between disciplines.</p>
    {portal && createPortal(
      <motion.div className="door-portal" role="status" aria-label={`Entering ${portal.title}`}
        initial={{left:portal.x,top:portal.y,width:portal.width,height:portal.height,borderRadius:"48% 48% 2px 2px"}}
        animate={{left:0,top:0,width:"100vw",height:"100dvh",borderRadius:"0% 0% 0px 0px"}}
        transition={{duration:.56,delay:.26,ease:[.4,0,.2,1]}}
        onAnimationComplete={() => { if (!navigating.current) { navigating.current = true; router.push(portal.href); } }}>
        <motion.div className="portal-leaf" style={{backgroundColor:portal.color}}
          initial={{rotateY:0}} animate={{rotateY:-112}} transition={{duration:.58,ease:[.35,0,.2,1]}} aria-hidden="true">
          <span>{portal.title}</span><i className="portal-handle"/>
        </motion.div>
        <motion.div className="portal-destination" initial={{scale:.86}} animate={{scale:1}} transition={{duration:.8,ease:[.4,0,.2,1]}}>
          <div className="portal-copy"><span>STEP INSIDE</span><strong>{portal.title}</strong><span>Selected work by Reejan</span></div>
          <div className="portal-artwork"><Image src={portal.image} alt="" fill priority sizes="(max-width:700px) 75vw, 50vw"/></div>
        </motion.div>
        <div className="portal-actions"><a href={portal.href}>Continue to the collection ↗</a><button type="button" onClick={cancelEntry}>Cancel</button></div>
      </motion.div>, document.body)}
  </section>;
}

function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.slug === "himalaya-heart-cms" || project.visual === "himalaya") return <div className="site-context-preview"><div className="context-top"><Image src="/images/himalaya-logo.webp" alt="Himalaya Heart Treks" width={170} height={55}/><span>LIVE WEBSITE CONTEXT ↗</span></div><div className="context-photo"><Image src={project.image || "/images/himalaya-context.webp"} alt="Langtang trekking imagery from the Himalaya Heart website, shown as publishing context" fill priority={priority} sizes="(max-width:700px) 90vw, 55vw"/></div><div className="context-caption"><strong>Content for the journey ahead.</strong><span>CMS & website content management</span><small>Website imagery © Himalaya Heart Treks. CMS contribution by Reejan.</small></div></div>;
  if (project.visual === "travel") return <div className="site-context-preview"><div className="context-top"><Image src="/images/boundless-logo.png" alt="Boundless Adventure" width={170} height={55}/><span>LIVE WEBSITE CONTEXT ↗</span></div><div className="context-photo"><Image src="/images/boundless-context.webp" alt="Travel imagery from the Boundless Adventure website, shown as publishing context" fill priority={priority} sizes="(max-width:700px) 90vw, 55vw"/></div><div className="context-caption"><strong>Journeys, thoughtfully published.</strong><span>Tour content · CMS updates · Website content support</span><small>Website imagery © Boundless Adventure. CMS contribution by Reejan.</small></div></div>;
  if (project.visual === "poster" && project.image) return <div className="project-visual visual-poster"><Image quality={90} src={project.image} alt={`${project.title} artwork`} fill priority={priority} sizes="(max-width: 700px) 92vw, 70vw" /></div>;
  if (project.visual === "writing") return <div className="project-visual visual-writing" aria-label="Creative writing editorial preview" role="img"><span className="writing-corner">NOTES / 01</span><span className="writing-word">time<span>.</span></span><span className="writing-bottom">WORDS HAVE THEIR OWN RHYTHM.</span></div>;
  if (project.visual === "social" && project.image) return <div className="project-visual visual-social"><div className="social-stack">{project.extraImages?.[0] && <div className="social-sheet social-sheet-back"><Image quality={90} src={project.extraImages[0]} alt="Supporting social media design reference" fill priority={priority} sizes="260px"/></div>}<div className="social-sheet social-sheet-front"><Image quality={90} src={project.image} alt={`${project.title} social media design reference`} fill priority={priority} sizes="400px"/></div></div><span className="visual-index">{project.index} / {project.category}</span></div>;
  if (!project.image) return <div className="project-visual visual-writing"><span className="visual-index">IMAGE TO BE ADDED / {project.category}</span></div>;
  return <div className={`project-visual visual-${project.visual}`}><Image quality={90} src={project.image} alt={`${project.title} visual reference`} fill priority={priority} sizes="(max-width: 700px) 90vw, (max-width: 1200px) 50vw, 62vw"/><span className="visual-index">{project.index} / {project.category}</span></div>;
}

export function ProjectGallery({ items = projects, supportingViews = true }: { items?: Project[]; supportingViews?: boolean }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();
  const scenes = items.flatMap((project) => [{ project, image: undefined as string | undefined, detail: 0 }, ...(supportingViews ? project.extraImages ?? [] : []).map((image, index) => ({ project, image, detail: index + 1 }))]);
  const moveTo = (index: number) => {
    const next = Math.max(0, Math.min(scenes.length - 1, index));
    rail.current?.scrollTo({ left: next * rail.current.clientWidth, behavior: reduced ? "instant" : "smooth" });
    setActive(next);
  };
  useEffect(() => {
    if (!rail.current) return;
    if (!("IntersectionObserver" in window)) { setInView(true); return; }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || reduced || manuallyPaused || interactionPaused || scenes.length < 2) return;
    const id = window.setTimeout(() => {
      const next = (active + 1) % scenes.length;
      rail.current?.scrollTo({ left: next * rail.current.clientWidth, behavior: next === 0 ? "instant" : "smooth" });
      setActive(next);
    }, 4300);
    return () => window.clearTimeout(id);
  }, [active, inView, reduced, manuallyPaused, interactionPaused, scenes.length]);
  if (!items.length) return null;
  return <div className="project-rail-wrap" onMouseEnter={() => setInteractionPaused(true)} onMouseLeave={() => setInteractionPaused(false)} onFocusCapture={() => setInteractionPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false); }}>
    <div className="project-rail-top"><span>WORK / {String(active + 1).padStart(2, "0")} | {String(scenes.length).padStart(2, "0")}</span><div className="project-rail-controls"><span>THE WORK MOVES ON ITS OWN · HOVER TO PAUSE</span><button type="button" onClick={() => setManuallyPaused(!manuallyPaused)} aria-label={manuallyPaused ? "Play automatic gallery" : "Pause automatic gallery"} aria-pressed={manuallyPaused}>{manuallyPaused || reduced ? "▶" : "Ⅱ"}</button><button type="button" onClick={() => moveTo(active - 1)} disabled={active === 0} aria-label="Previous project">←</button><button type="button" onClick={() => moveTo(active + 1)} disabled={active === scenes.length - 1} aria-label="Next project">→</button></div></div>
    <div className="project-rail" ref={rail} role="region" aria-label="Selected project gallery" tabIndex={0} onScroll={(event) => { const width = event.currentTarget.clientWidth; if (width) setActive(Math.max(0, Math.min(scenes.length - 1, Math.round(event.currentTarget.scrollLeft / width)))); }} onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); moveTo(active + 1); } if (event.key === "ArrowLeft") { event.preventDefault(); moveTo(active - 1); } }}>
      {scenes.map(({ project, image, detail }) => <article className="project-slide" key={`${project.slug}-${detail}`}><Link href={`/work/${project.slug}`} aria-label={`View ${project.title}${detail ? ` supporting image ${detail}` : ""} case study`}>{image ? <div className={`project-visual visual-extra visual-extra-${project.visual}`}><Image src={image} alt={`${project.title} supporting visual reference ${detail}`} fill sizes="(max-width: 700px) 92vw, 70vw" /></div> : <ProjectVisual project={project}/>}<div className="project-slide-copy"><span className="project-slide-kicker">{project.category} {detail ? `/ ADDITIONAL VIEW ${String(detail).padStart(2, "0")}` : ""}</span><div><h3>{project.title}</h3><p>{project.overview}</p></div><span className="project-slide-role">{project.role}</span><span className="project-slide-link">Explore case study <Arrow diagonal/></span></div></Link></article>)}
    </div>
    <nav className="project-index" aria-label="Choose a project">{scenes.map(({ project, detail }, index) => <button key={`${project.slug}-${detail}`} type="button" onClick={() => moveTo(index)} aria-current={active === index ? "true" : undefined}><span>{String(index + 1).padStart(2, "0")}</span>{project.title}{detail ? ` · view ${detail + 1}` : ""}</button>)}</nav>
    <div className="project-rail-progress" aria-hidden="true"><span style={{ transform: `translateX(${active * 100}%)`, width: `${100 / scenes.length}%` }}/></div>
  </div>;
}

function DesignExhibition({ items }: { items: Project[] }) {
  const scenes = items.flatMap(project => [project.image, ...(project.extraImages ?? [])].filter((image): image is string => Boolean(image)).map((image, i) => ({project, image, i})));
  return <div className="design-exhibition">{scenes.map(({project,image,i}, n) => <Reveal className="exhibition-piece" key={image}><div className="exhibition-caption"><span>{String(n+1).padStart(2,"0")} / {project.category}</span><Link href={`/work/${project.slug}`}>{project.title} <Arrow diagonal/></Link></div><Link className="exhibition-art" href={`/work/${project.slug}`} aria-label={`View ${project.title}, artwork ${i+1}`}><Image src={image} alt={`${project.title} | supplied artwork ${i+1}`} width={1800} height={1400} sizes="(max-width:700px) 90vw, 85vw"/></Link></Reveal>)}</div>;
}

function StackedWork({ items, allViews = false }: {items: (Project & { selectedImageIndex?: number })[]; allViews?: boolean}) {
  const scenes = items.flatMap(project => [{project,image:project.image,detail:project.selectedImageIndex ?? 0}, ...(allViews ? project.extraImages ?? [] : []).map((image,i)=>({project,image,detail:i+1}))]);
  return <div className="stacked-work">{scenes.map(({project,image,detail},i)=><article className="stacked-project" style={{zIndex:i+1}} key={`${project.slug}-${project.title}-${detail}`}><div className="stacked-copy"><div className="stacked-meta"><span>{String(i+1).padStart(2,"0")} / {String(scenes.length).padStart(2,"0")}</span><span>{project.category}</span></div><div><h3>{detail ? projectSampleTitle(project.slug, project.title, detail) : project.title}</h3><p className="stacked-role">{detail ? `${project.title} · ${project.role}` : project.role}</p><p>{project.overview}</p></div><Link className="stacked-link" href={projectSampleHref(project.slug, detail)}>Explore project <Arrow diagonal/></Link></div><Link className="stacked-art" href={projectSampleHref(project.slug, detail)} aria-label={`Explore ${project.title}${detail ? ` artwork ${detail+1}` : ""}`}>{project.visual === "travel" || project.slug === "himalaya-heart-cms" ? <ProjectVisual project={project}/> : image ? <Image quality={project.visual === "website" || project.visual === "jobs" ? 90 : 85} src={image} alt={`${project.title} | original work sample ${detail+1}`} fill sizes="(max-width:700px) 90vw, 55vw"/> : <ProjectVisual project={project}/>}</Link></article>)}</div>;
}

export function Work({ category, items = projects, introduction }: { category?: string; items?: Project[]; introduction?: { title: string; description: string } }) {
  const labels: Record<string, string> = { design: "Graphic Design", marketing: "Digital Marketing", cms: "CMS & Content", creative: "Creative Arts" };
  const shown = category && projectFilters[category] ? items.filter((project) => project.filters ? project.filters.includes(category) : projectFilters[category].includes(project.slug)) : items;
  const ordered = [...shown].sort((a, b) => Number(b.visual === "poster") - Number(a.visual === "poster"));
  return <section id="work" className="work-section section-pad"><div className="work-heading"><SectionLabel number="03 /">Selected work</SectionLabel><div><h1>{introduction ? introduction.title : category === "design" ? <>Graphic<br/><em>design work.</em></> : <>Work with<br/><em>something to say.</em></>}</h1><p>{introduction?.description || "Design, publishing, content, writing, and performance. Each piece shown with its actual scope."}</p></div><span className="work-count">INDEX / {String(shown.length).padStart(2, "0")}</span></div><nav className="work-filters" aria-label="Filter work"><Link href="/work" aria-current={!category ? "page" : undefined}>All work</Link>{Object.keys(projectFilters).map((key) => <Link key={key} href={practices[key as PracticeKey]?.path || `/work?category=${key}`} aria-current={category === key ? "page" : undefined}>{labels[key] || key}</Link>)}</nav><StackedWork items={ordered} allViews={category === "design"}/>{!shown.length && <p className="work-empty">New work is on its way. <Link href="/work">Explore all projects ↗</Link></p>}</section>;
}

export function Experience({ items = experience, studies = education, liveImage = site.liveImage }: { items?: typeof experience; studies?: typeof education; liveImage?: string }) {
  return <section id="experience" className="experience-section section-pad">
    <SectionLabel number="04 /">The journey</SectionLabel>
    <Reveal className="experience-heading"><div><h1>Learning by<br/><em>making.</em></h1><p>A developing practice across professional work, education, and the stage.</p></div><figure><Image src={liveImage} alt="Reejan playing guitar and singing at a live stage performance" width={420} height={300} sizes="(max-width:700px) 32vw, 210px"/><figcaption>LIVE / ON STAGE</figcaption></figure></Reveal>
    <div className="experience-content"><Reveal className="experience-work-list"><h2>EXPERIENCE</h2>{items.map((item) => <article className="experience-row" key={item.place}><h3>{item.place}</h3><div><p>{item.detail}</p>{Boolean(item.images?.length) && <div className="experience-gallery">{item.images?.map((image,i) => <Link href={`/work/${item.projectSlug || "maya-wears"}`} key={image} aria-label={`View ${item.place} photoshoot, image ${i+1}`}><Image src={image} alt={i === 0 ? "Reejan modeling for Maya Wears in a studio photoshoot" : "Maya Wears Denim Dynamo product visual"} width={600} height={750} sizes="(max-width:700px) 40vw, 220px"/></Link>)}</div>}{item.projectSlug && <Link className="experience-project-link" href={`/work/${item.projectSlug}`}>View the collaboration <Arrow diagonal/></Link>}</div></article>)}</Reveal>
    <Reveal className="experience-education"><h2>EDUCATION & CERTIFICATIONS</h2><div className="education-rows">{studies.map((item) => <article key={item.title}><h3>{item.title}</h3>{item.detail && <p>{item.detail}</p>}</article>)}</div></Reveal></div>
  </section>;
}

export function CreativeCorner() {
  return <section id="creative" className="creative-section section-pad"><SectionLabel number="05 /">Beyond the brief</SectionLabel><Reveal className="creative-layout"><div className="creative-photo"><Image src="/images/music-sunset.webp" alt="Reejan playing guitar in silhouette at sunset" fill sizes="(max-width: 700px) 88vw, 34vw"/><span>MUSIC / AFTER THE LIGHT CHANGES</span></div><div><h2>Some ideas need<br/><em>another medium.</em></h2><p>Poetry, music, photography, and the moments that live between them. A corner for work made simply to express something.</p><a className="writing-link" href={site.writingUrl} target="_blank" rel="noopener noreferrer">Read my writing on Medium <Arrow diagonal/></a><div className="creative-tags"><span>Poetry</span><span>Music</span><span>Photography</span><span>Artistic expression</span></div></div></Reveal></section>;
}

export function Contact({ data = site }: { data?: typeof site }) {
  const [copyStatus, setCopyStatus] = useState("Copy email");
  const resumeUrl = data.resumeUrl.startsWith("https://cdn.sanity.io/files/")
    ? `${data.resumeUrl}${data.resumeUrl.includes("?") ? "&" : "?"}dl=Reejan_Khadgi_Resume_Updated.pdf`
    : data.resumeUrl;
  return <section id="contact" className="contact-section section-pad"><SectionLabel number="06 /">The next conversation</SectionLabel><Reveal><p className="contact-kicker">HAVE AN IDEA IN MIND?</p><h1>Let&apos;s make<br/><em>something matter.</em></h1><div className="contact-methods"><a className="contact-email" href={`mailto:${data.email}`}>{data.email} <Arrow diagonal/></a><button className="copy-email" type="button" aria-live="polite" onClick={async () => { try { await navigator.clipboard.writeText(data.email); setCopyStatus("Copied ✓"); } catch { setCopyStatus("Copy failed | use email link"); } }}>{copyStatus}</button>{data.showPhone && <a href={`tel:${data.phone.replace(/\s/g, "")}`}>Call {data.phone} ↗</a>}<a href={data.mediumProfileUrl} target="_blank" rel="noopener noreferrer">Read on Medium ↗</a>{data.socialLinks.filter((link) => link.url !== data.mediumProfileUrl).map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}<a href={resumeUrl} download>Download résumé ↗</a></div><p className="contact-note">Based in {data.location}.</p></Reveal></section>;
}

function FooterSignature() {
  const pathname = usePathname();
  const artistic = pathname === "/music" || pathname === "/journal" || pathname.startsWith("/journal/");
  const signature = artistic ? "A_reason" : "REEJAN";
  const [near, setNear] = useState<number | null>(null);
  const reduced = useReducedMotion();
  return <Link className={`footer-signature${artistic ? " footer-signature-artistic" : ""}`} href={artistic ? "/journal" : "/"} aria-label={artistic ? "A_reason · Writing and music by Reejan Khadgi" : "Reejan Khadgi home"} onPointerLeave={() => setNear(null)} onBlur={() => setNear(null)}>{Array.from(signature).map((letter,i) => <motion.span key={i} aria-hidden="true" onPointerEnter={() => setNear(i)} onPointerDown={() => setNear(i)} animate={{y: reduced || near === null ? 0 : -Math.max(0, 1-Math.abs(i-near)/3)*24, rotate:reduced || near === null ? 0 : (i-near)*Math.max(0,1-Math.abs(i-near)/3)*3, color:near === i ? "var(--accent)" : "var(--ink)"}} transition={{type:"spring",stiffness:240,damping:13}}>{letter === " " ? "\u00a0" : letter}</motion.span>)}</Link>;
}

export function SiteFooter() {
  const data = useSiteSettings();
  return <footer className="portfolio-footer"><Reveal className="footer-top"><div className="footer-invitation"><span className="footer-label">HAVE SOMETHING IN MIND?</span><h2>Good things start<br/>with a conversation.</h2><Link className="footer-email" href="/contact">Say hello <Arrow diagonal/></Link><p>{data.location} · Design, content & creative expression</p></div><nav aria-label="Footer navigation"><div><span className="footer-label">EXPLORE</span><Link href="/work">Work</Link><Link href="/about">About</Link><Link href="/experience">Experience</Link><Link href="/contact">Contact</Link></div><div><span className="footer-label">OTHER SIDES</span><Link href="/journal">Journal</Link><Link href="/music">Music</Link><a href={data.mediumProfileUrl} target="_blank" rel="noopener noreferrer">Medium ↗</a>{data.socialLinks.filter(link => link.url !== data.mediumProfileUrl).map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}</div></nav></Reveal><Reveal><FooterSignature/></Reveal><div className="footer-baseline"><span>© {new Date().getFullYear()} {data.name}</span><span>Made with curiosity.</span><button type="button" onClick={() => window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top ↑</button></div></footer>;
}

export function FeaturedWork({ items = projects }: { items?: Project[] }) {
  const featured = homeWorkSelection.flatMap((selection) => {
    const project = items.find(item => item.slug === selection.slug);
    if (!project) return [];
    return [{ ...project, selectedImageIndex: selection.galleryIndex === undefined ? 0 : selection.galleryIndex + 1, title: selection.title || project.title, role: selection.role || project.role, overview: selection.overview || project.overview, image: selection.galleryIndex === undefined ? project.image : project.extraImages?.[selection.galleryIndex] || projects.find(item => item.slug === selection.slug)?.extraImages?.[selection.galleryIndex] || project.image, extraImages: [] }];
  });
  return <section id="selected-work" className="work-section section-pad featured-work"><Reveal className="work-heading"><SectionLabel number="03 /">Selected work</SectionLabel><div><h2>Ideas in<br/><em>many forms.</em></h2><p>Graphic design, social content and CMS work from Kathmandu, Nepal. Explore each project and its actual contribution.</p></div></Reveal><StackedWork items={featured}/><Link className="all-work-cta" href="/work"><span>Explore every project</span><span>{String(items.length).padStart(2, "0")} CONTRIBUTIONS · FULL CASE STUDIES</span><Arrow diagonal/></Link></section>;
}

export function PageFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const main = useRef<HTMLElement | null>(null);
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (!window.location.hash) { window.scrollTo({top:0,behavior:"instant"}); main.current?.focus({preventScroll:true}); }
  }, [pathname]);
  return <><a className="skip-navigation" href="#main-content">Skip to content</a><Header/><motion.main ref={main} id="main-content" tabIndex={-1} key={pathname} initial={reduced ? false : {y:10}} animate={{y:0}} transition={{duration:.4,ease}}>{children}</motion.main><SiteFooter/></>;
}

export default function PortfolioPage({ content }: { content?: PortfolioContent }) { return <PageFrame><Hero data={content?.site}/><Doors items={content?.disciplines}/><FeaturedWork items={content?.projects}/></PageFrame>; }
export { ProjectVisual };
