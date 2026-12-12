import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";
import { getPortfolioContent } from "@/lib/content";
import { practices } from "@/data/practice";

export const revalidate = 30;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, journal } = await getPortfolioContent();
  const routes = ["", "/about", "/work", "/experience", "/journal", "/music", "/contact", ...Object.values(practices).map(item => item.path)];
  return [...routes.map((path) => ({ url: `${site.domain}${path}`, priority: path ? 0.7 : 1 })), ...projects.map((project) => ({ url: `${site.domain}/work/${project.slug}`, priority: 0.6 })), ...journal.filter((entry) => entry.body?.length).map((entry) => ({ url: `${site.domain}/journal/${entry.slug}`, priority: 0.5 }))];
}
