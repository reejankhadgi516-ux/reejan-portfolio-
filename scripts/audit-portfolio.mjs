import fs from "node:fs";
import crypto from "node:crypto";

// Read-only checks against the local preview and the public, published dataset.
const base = "http://127.0.0.1:3000";
const request = (url) => fetch(url, { signal: AbortSignal.timeout(60000) });
const query = `{
  "projects": *[_type=="project"]{_id,"slug":slug.current,"image":image.asset->url,hidden},
  "journal": *[_type=="journalEntry"]{_id,"slug":slug.current,"cover":cover.asset->url},
  "settings": *[_type=="siteSettings"][0]{"resume":resume.asset->url},
  "counts": {"experience":count(*[_type=="experienceEntry"]),"education":count(*[_type=="educationEntry"]),"skills":count(*[_type=="skill"])}
}`;
console.log("Checking published CMS content…");
const response = await request(`https://78wb9u10.api.sanity.io/v2025-02-19/data/query/production?query=${encodeURIComponent(query)}`);
if (!response.ok) throw Error(`CMS returned ${response.status}`);
const { result: cms } = await response.json();
const paths = ["/", "/about", "/work", "/experience", "/journal", "/music", "/contact", "/admin", "/robots.txt", "/sitemap.xml", "/icon.svg",
  ...["design", "marketing", "cms", "creative"].map(x => `/work?category=${x}`),
  ...cms.projects.filter(p => !p.hidden).map(p => `/work/${p.slug}`),
  ...cms.journal.map(p => `/journal/${p.slug}`), "/work/does-not-exist"];
const routes = [];
console.log("Checking local routes…");
for (let i = 0; i < paths.length; i += 4) {
  await Promise.all(paths.slice(i, i + 4).map(async path => {
    const result = await request(base + path);
    const html = await result.text();
    const streamedNotFound = result.status === 200 && html.includes("NEXT_HTTP_ERROR_FALLBACK;404") && html.includes("This page could not be found") && /<meta[^>]*name="robots"[^>]*content="noindex"/.test(html);
    routes.push({ path, status: result.status, streamedNotFound, title: html.match(/<title>(.*?)<\/title>/s)?.[1] || "", h1Count: (html.match(/<h1\b/g) || []).length });
  }));
}
console.log("Checking original résumé…");
const pdf = await request(cms.settings.resume);
const hash = buffer => crypto.createHash("sha256").update(buffer).digest("hex");
const remoteHash = hash(Buffer.from(await pdf.arrayBuffer()));
const localHash = hash(fs.readFileSync("public/Reejan_Khadgi_Resume_Updated.pdf"));
const result = {
  date: new Date().toISOString(), routes,
  cms: {
    publishedProjects: cms.projects.length, publishedJournal: cms.journal.length,
    duplicateProjectSlugs: cms.projects.map(p => p.slug).filter((v, i, a) => a.indexOf(v) !== i),
    projectsWithoutCmsImage: cms.projects.filter(p => !p.image).map(p => p.slug),
    journalUsingBundledCoverFallback: cms.journal.filter(p => !p.cover).map(p => p.slug),
    ...cms.counts,
  },
  resume: { status: pdf.status, matchesSuppliedFile: localHash === remoteHash, sha256: localHash },
};
fs.writeFileSync("final-audit.json", JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
if (routes.some(r => r.path === "/work/does-not-exist" ? !(r.status === 404 || r.streamedNotFound) : r.status !== 200) || localHash !== remoteHash) process.exitCode = 1;
