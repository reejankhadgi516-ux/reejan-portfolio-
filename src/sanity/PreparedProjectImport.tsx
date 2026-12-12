"use client";

import { useState } from "react";
import { useClient } from "sanity";
import { projects, journalEntries, experience, musicEntries } from "../data/portfolio";

const slugs = ["graphic-explorations", "himalaya-heart-cms", "bytecode-christmas", "imperial-christmas", "golden-hours", "maya-wears", "bytecode-instagram-cms", "music-performance"];
type ImageValue = { _type: "image"; _key?: string; asset: { _type: "reference"; _ref: string } };
type Draft = Record<string, unknown> & { _id: string; image?: ImageValue; gallery?: ImageValue[] };
type Ready = { id: string; title: string; type?: string };

function draftCopy(document: Draft | undefined, id: string, type: string) {
  const copy = { ...document };
  delete copy._rev; delete copy._createdAt; delete copy._updatedAt;
  return { ...copy, _id: `drafts.${id}`, _type: type };
}

/** Authenticated, repeatable media import. Uses the signed-in Studio session. */
export default function PreparedProjectImport() {
  const client = useClient({ apiVersion: "2025-02-19" }).withConfig({ perspective: "raw", useCdn: false });
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("Imports missing portfolio images and Journal covers as drafts. Existing published content is preserved.");
  const [ready, setReady] = useState<Ready[]>([]);

  async function importProjects() {
    setBusy(true);
    setReady([]);
    const completed: Ready[] = [];
    try {
      async function image(path: string): Promise<ImageValue> {
        const response = await fetch(path);
        if (!response.ok) throw new Error("A prepared image could not be loaded. Please retry.");
        const blob = await response.blob();
        const hash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-1", await blob.arrayBuffer()))).map(n => n.toString(16).padStart(2, "0")).join("");
        const existing = await client.fetch<string | null>('*[_type == "sanity.imageAsset" && sha1hash == $hash][0]._id', { hash });
        const id = existing || (await client.assets.upload("image", blob, { filename: path.split("/").at(-1) }))._id;
        return { _type: "image", asset: { _type: "reference", _ref: id } };
      }
      for (const slug of slugs) {
        const project = projects.find(p => p.slug === slug)!;
        setStatus(`Preparing ${project.title}…`);
        const documents = await client.fetch<Draft[]>('*[_type == "project" && slug.current == $slug]', { slug });
        const ids = [...new Set(documents.map(d => d._id.replace(/^drafts\./, "")))];
        if (ids.length > 1) throw new Error(`More than one ${project.title} document exists. Review the work list before importing.`);
        const id = ids[0] || `project-${slug}`;
        // A completed import is left alone on subsequent runs.
        if (documents.some(d => d._id === id && d.image?.asset?._ref) && slug !== "music-performance") {
          completed.push({ id, title: project.title });
          continue;
        }
        const draft = documents.find(d => d._id === `drafts.${id}`) || documents.find(d => d._id === id);
        const defaults: Record<string, unknown> = {
          title: project.title, slug: { _type: "slug", current: slug }, organization: project.organization,
          category: project.category, role: project.role, overview: project.overview,
          objective: project.objective, responsibilities: project.responsibilities, process: project.process,
          filters: project.filters, visual: slug === "himalaya-heart-cms" ? "website" : "poster",
          featuredOrder: slug === "graphic-explorations" ? -1 : 9, hidden: false,
          ...(project.sourceUrl ? { sourceUrl: project.sourceUrl } : {}),
        };
        const values = Object.fromEntries(Object.entries(defaults).filter(([key, value]) => value !== undefined && (draft?.[key] == null || draft[key] === "" || (Array.isArray(draft[key]) && !draft[key].length))));
        const main = draft?.image?.asset?._ref ? draft.image : await image(project.image || "/images/himalaya-context.webp");
        const gallery = [...(draft?.gallery || [])];
        for (const [index, path] of (project.extraImages || []).entries()) {
          const uploaded = await image(path);
          if (!gallery.some(item => item.asset?._ref === uploaded.asset._ref)) gallery.push({ ...uploaded, _key: `prepared-${index}` });
        }
        if (!draft?.image || gallery.length !== (draft.gallery || []).length || Object.keys(values).length) {
          await client.createIfNotExists(draftCopy(draft, id, "project"));
          await client.patch(`drafts.${id}`).set({ ...values, image: main, ...(gallery.length ? { gallery } : {}) }).commit();
        }
        completed.push({ id, title: project.title });
      }
      const maya = experience.find(item => item.place === "Maya Wears")!;
      const additions = [
        {type:"experienceEntry", id:"experience-maya-wears", title:maya.place, field:"place", values:{place:maya.place, detail:maya.detail, order:1}, paths:maya.images || []},
        {type:"musicEntry", id:"music-reason", title:musicEntries[0].title, field:"title", values:{title:musicEntries[0].title, description:musicEntries[0].description, order:1}, paths:[musicEntries[0].image]},
      ];
      for (const addition of additions) {
        setStatus(`Preparing ${addition.title}…`);
        const documents = await client.fetch<Draft[]>('*[_type == $type && (place == $title || title == $title || _id == $id || _id == $draftId)]', {type:addition.type, field:addition.field, title:addition.title, id:addition.id, draftId:`drafts.${addition.id}`});
        const ids = [...new Set(documents.map(d => d._id.replace(/^drafts\./, "")))];
        if (ids.length > 1) throw new Error("Duplicate content needs review before importing.");
        const id = ids[0] || addition.id;
        const document = documents.find(d => d._id === `drafts.${id}`) || documents.find(d => d._id === id);
        if (document && (addition.type === "musicEntry" ? document.image?.asset?._ref : document.gallery?.length)) {
          completed.push({id,title:addition.title,type:addition.type}); continue;
        }
        const values: Record<string, unknown> = Object.fromEntries(Object.entries(addition.values).filter(([key]) => document?.[key] == null));
        const images = await Promise.all(addition.paths.map(image));
        if (addition.type === "experienceEntry") {
          values.gallery = images.map((item,i) => ({...item,_key:`maya-${i}`}));
          const projectId = await client.fetch<string>('*[_type == "project" && slug.current == "maya-wears"][0]._id');
          if (projectId) values.project = {_type:"reference",_ref:projectId.replace(/^drafts\./, ""), ...(projectId.startsWith("drafts.") ? {_weak:true,_strengthenOnPublish:{type:"project",weak:false}} : {})};
        } else values.image = images[0];
        await client.createIfNotExists(draftCopy(document,id,addition.type));
        await client.patch(`drafts.${id}`).set(values).commit();
        completed.push({id,title:addition.title,type:addition.type});
      }
      for (const entry of journalEntries) {
        setStatus(`Preparing ${entry.title}…`);
        const documents = await client.fetch<Draft[]>('*[_type == "journalEntry" && slug.current == $slug]', { slug: entry.slug });
        const ids = [...new Set(documents.map(d => d._id.replace(/^drafts\./, "")))];
        if (ids.length !== 1) throw new Error("Review Journal documents before importing.");
        const id = ids[0];
        const document = documents.find(d => d._id === `drafts.${id}`) || documents.find(d => d._id === id)!;
        const values: Record<string, unknown> = {};
        if (!document.cover) values.cover = await image(entry.cover);
        if (!document.preview) values.preview = entry.preview;
        if (Object.keys(values).length) {
          await client.createIfNotExists(draftCopy(document, id, "journalEntry"));
          await client.patch(`drafts.${id}`).set(values).commit();
        }
        completed.push({ id, title: entry.title, type: "journalEntry" });
      }
      setReady(completed);
      setStatus("Ready. Review the prepared documents, then choose Publish.");
    } catch {
      setStatus("Import could not finish. Saved work is safe. Check your connection and retry; images will not be duplicated.");
    } finally { setBusy(false); }
  }

  return <section style={{ padding: "48px 28px", maxWidth: 800, margin: "0 auto", fontFamily: "system-ui" }}>
    <h1 style={{ fontSize: 32, lineHeight: 1.2 }}>Import prepared portfolio media</h1>
    <p>Import supplied artwork, Maya Wears photoshoot images, Instagram content references and the Reason Music poster.</p>
    <p>Existing published work is preserved. This can be retried safely.</p>
    <button type="button" disabled={busy} onClick={importProjects} style={{ margin: "20px 0", padding: "14px 22px", borderRadius: 6, border: "1px solid currentColor", cursor: busy ? "wait" : "pointer" }}>{busy ? "Preparing media…" : "Import missing portfolio media"}</button>
    <p role="status" aria-live="polite">{status}</p>
    <ul>{ready.map(item => <li key={item.id} style={{ margin: "16px 0" }}><a href={`/admin/structure/${item.type || "project"};${item.id}`}>Review {item.title} →</a></li>)}</ul>
  </section>;
}
