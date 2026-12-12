import cleanMedia from "@/data/clean-media.json";

const replacements: Record<string, string> = cleanMedia;

export function cleanProjectImage(src: string): string {
  if (replacements[src]) return replacements[src];
  // Match only the original imported asset, never a later CMS replacement.
  const match = src.match(/\/images\/[^/]+\/[^/]+\/([a-f0-9]{40})-/);
  return match && replacements[match[1]] ? replacements[match[1]] : src;
}

const sampleTitles: Record<string, string[]> = {
  "graphic-explorations": ["KISS lettering", "Crane symbol", "Keep going", "Heaven Home label composition", "Keep it classic"],
  "bytecode-social": ["Website satisfaction campaign", "Father's Day greeting"],
  "bytecode-website": ["Service page content", "Published articles & featured images"],
  "halkhabar-jobs": ["Jobs content & featured images", "Published jobs collection"],
  "music-performance": ["Live performance", "Guitar at sunset", "Reason Music"],
  "maya-wears": ["Studio photoshoot", "Denim Dynamo campaign image"],
};

export function projectSampleTitle(slug: string, title: string, index: number): string {
  return sampleTitles[slug]?.[index] || (index === 0 ? title : `${title} · Image ${index + 1}`);
}

export function projectSampleHref(slug: string, index: number): string {
  return `/work/${slug}?image=${index}`;
}
