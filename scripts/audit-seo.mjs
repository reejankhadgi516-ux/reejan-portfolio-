import { writeFileSync } from "node:fs";

const origin = process.argv[2] || "http://127.0.0.1:3000";
const canonicalOrigin = "https://reejankhadgi.com.np";
const cases = [
  ["/", "/"], ["/about", "/about"], ["/work", "/work"],
  ["/graphic-design", "/graphic-design"], ["/cms-content-management", "/cms-content-management"], ["/digital-marketing", "/digital-marketing"],
  ["/work?category=design", "/graphic-design"], ["/work?category=cms", "/cms-content-management"],
  ["/work/graphic-explorations?image=4", "/work/graphic-explorations"],
  ["/journal", "/journal"], ["/music", "/music"], ["/contact", "/contact"],
];
const rows = [];
for (const [path, canonical] of cases) {
  const response = await fetch(origin + path, { signal: AbortSignal.timeout(60000) });
  const html = await response.text();
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || "";
  const canonicalUrl = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const types = blocks.flatMap(block => block["@graph"] || [block]).map(block => block["@type"]);
  rows.push({ path, status: response.status, title, canonical: canonicalUrl, schemaTypes: types,
    passed: response.ok && Boolean(title) && html.includes('<h1') && canonicalUrl === canonicalOrigin + (canonical === "/" ? "" : canonical) && !/<meta name="robots" content="[^"]*noindex/.test(html) && types.includes("Person") && types.includes("WebSite") });
}
const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
const robots = await (await fetch(origin + "/robots.txt")).text();
const result = { origin, routes: rows, newPagesInSitemap: ["/graphic-design", "/cms-content-management", "/digital-marketing"].every(path => sitemap.includes(canonicalOrigin + path)), sitemapExcludesAdmin: !sitemap.includes("/admin"), robotsBlocksAdmin: /Disallow:\s*\/admin/.test(robots), checkedAt: new Date().toISOString() };
writeFileSync("audit-screenshots/seo-verification.json", JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
if (rows.some(row => !row.passed) || !result.newPagesInSitemap || !result.sitemapExcludesAdmin || !result.robotsBlocksAdmin) process.exitCode = 1;
