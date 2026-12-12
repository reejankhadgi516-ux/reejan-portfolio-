"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function CaseStudyGallery({ images, title, labels = [] }: { images: string[]; title: string; labels?: string[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "Tab") { event.preventDefault(); if (document.activeElement === closeButton.current) document.querySelector<HTMLAnchorElement>(".image-original")?.focus(); else closeButton.current?.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { window.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; trigger.current?.focus(); };
  }, [selected]);
  if (!images.length) return null;
  return <section className="case-gallery" aria-label={`${title} image gallery`}><div className="case-gallery-heading"><span>PROJECT IMAGES</span><span>SELECT TO ENLARGE</span></div><div className="case-gallery-grid">{images.map((src, i) => <button type="button" key={src} onClick={(event) => { trigger.current = event.currentTarget; setSelected(src); }} aria-label={`Enlarge ${labels[i] || `${title} image ${i + 1}`}`}><Image src={src} alt={labels[i] || `${title} work sample ${i + 1}`} fill quality={90} sizes="(max-width:700px) 90vw, 45vw" /><span>{String(i + 1).padStart(2, "0")} / {labels[i] || title} ↗</span></button>)}</div>{selected && <div className="image-lightbox" role="dialog" aria-modal="true" aria-label={`${title} enlarged image`} onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><a className="image-original" href={selected} target="_blank" rel="noopener noreferrer">Open original image ↗</a><button ref={closeButton} type="button" onClick={() => setSelected(null)} aria-label="Close image preview">Close ×</button><Image src={selected} alt={`${title} enlarged work sample`} fill unoptimized sizes="100vw" /></div>}</section>;
}
