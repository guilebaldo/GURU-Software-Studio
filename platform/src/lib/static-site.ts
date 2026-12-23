import { readFile } from "fs/promises";
import { join, resolve } from "path";

/** URL path segments for each marketing page (served as `public/.../index.html`). */
export const SITE_PAGE_SEGMENTS: string[][] = [
  [],
  ["landing"],
  ["portafolio"],
  ["diagnostico"],
  ["resume"],
  ["agente"],
  ["es"],
  ["es", "landing"],
  ["es", "portafolio"],
  ["es", "diagnostico"],
  ["es", "resume"],
  ["es", "agente"],
];

function siteRewriteDest(segments: string[]): string {
  return segments.length === 0 ? "/site" : `/site/${segments.join("/")}`;
}

/** `beforeFiles` rewrites so App Router serves HTML while `public/` still hosts assets. */
export function siteBeforeFileRewrites(): { source: string; destination: string }[] {
  const rewrites: { source: string; destination: string }[] = [];
  for (const segments of SITE_PAGE_SEGMENTS) {
    const dest = siteRewriteDest(segments);
    if (segments.length === 0) {
      rewrites.push({ source: "/", destination: dest });
      continue;
    }
    const base = `/${segments.join("/")}`;
    rewrites.push({ source: base, destination: dest });
    rewrites.push({ source: `${base}/`, destination: dest });
  }
  return rewrites;
}

export function resolveSiteHtmlPath(segments: string[]): string | null {
  const publicDir = resolve(process.cwd(), "public");
  const relative =
    segments.length === 0 ? "index.html" : join(...segments, "index.html");
  const full = resolve(publicDir, relative);
  if (!full.startsWith(publicDir)) return null;
  return full;
}

export async function readSiteHtml(segments: string[]): Promise<string | null> {
  const filePath = resolveSiteHtmlPath(segments);
  if (!filePath) return null;
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}