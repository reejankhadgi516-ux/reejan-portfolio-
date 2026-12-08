// One-time import after a Sanity project and write token have been created.
// Uses the existing data and original optimized assets; it does not generate new work.
import { readFileSync, createReadStream, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import ts from "typescript";
import { createClient } from "next-sanity";

const root = resolve(import.meta.dirname, "..");
if (existsSync(join(root, ".env.local"))) process.loadEnvFile(join(root, ".env.local"));
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId || !token) throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN before running the import.");

const source = readFileSync(join(root, "src/data/portfolio.ts"), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { site, projects, projectOrganizations, projectFilters, experience, education, disciplines } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const client = createClient({ projectId, dataset, token, apiVersion: "2025-02-19", useCdn: false });
const uploaded = new Map();

async function asset(path, type) {
  if (!path) return undefined;
  if (uploaded.has(path)) return uploaded.get(path);
  const fullPath = join(root, "public", path.replace(/^\//, ""));
  if (!existsSync(fullPath)) throw new Error(`Missing asset: ${fullPath}`);
  const result = await client.assets.upload(type, createReadStream(fullPath), { filename: fullPath.split(/[\\/]/).at(-1) });
  const reference = { _type: type, asset: { _type: "reference", _ref: result._id } };
  uploaded.set(path, reference);
  return reference;
}

await client.createOrReplace({ _id: "siteSettings", _type: "siteSettings", name: site.name, headline: site.headline, heroDescription: site.heroDescription, aboutHeadline: site.aboutHeadline, titles: site.titles, introduction: site.introduction, email: site.email, phone: site.phone, showPhone: site.showPhone, location: site.location, writingUrl: site.writingUrl, mediumProfileUrl: site.mediumProfileUrl, seoDescription: site.seoDescription, socialLinks: site.socialLinks.map((link, index) => ({ _key: `link-${index}`, ...link })), heroImage: await asset(site.heroImage, "image"), aboutImage: await asset(site.aboutImage, "image"), musicImage: await asset(site.musicImage, "image"), liveImage: await asset(site.liveImage, "image"), resume: await asset(site.resumeUrl, "file") });

for (const project of projects) await client.createOrReplace({ _id: `project-${project.slug}`, _type: "project", title: project.title, slug: { _type: "slug", current: project.slug }, organization: projectOrganizations[project.slug], category: project.category, filters: Object.entries(projectFilters).filter(([, slugs]) => slugs.includes(project.slug)).map(([filter]) => filter), visual: project.visual, role: project.role, overview: project.overview, objective: project.objective, responsibilities: project.responsibilities, process: project.process, outcomes: project.outcomes, sourceUrl: project.sourceUrl, featuredOrder: Number(project.index), image: await asset(project.image, "image"), gallery: await Promise.all((project.extraImages || []).map(async (path, index) => ({ ...(await asset(path, "image")), _key: `${project.slug}-${index}` }))) });
for (const [index, item] of experience.entries()) await client.createOrReplace({ _id: `experience-${index}`, _type: "experienceEntry", ...item, order: index });
for (const [index, item] of education.entries()) await client.createOrReplace({ _id: `education-${index}`, _type: "educationEntry", ...item, order: index });
for (const discipline of disciplines) for (const [index, title] of discipline.skills.entries()) await client.createOrReplace({ _id: `skill-${discipline.number}-${index}`, _type: "skill", title, discipline: discipline.title, order: index });
await client.createOrReplace({ _id: "journal-time", _type: "journalEntry", title: "Time", slug: { _type: "slug", current: "time" }, excerpt: "A reflective piece by Reejan Khadgi, published on Medium.", externalUrl: site.writingUrl, order: 0 });
console.log("Sanity seed complete. Review the imported documents in /admin.");
