import { readSiteHtml, SITE_PAGE_SEGMENTS } from "@/lib/static-site";

const ALLOWED = new Set(
  SITE_PAGE_SEGMENTS.map((segments) => segments.join("/")),
);

type RouteContext = { params: Promise<{ slug?: string[] }> };

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  const segments = slug ?? [];
  const key = segments.join("/");
  if (!ALLOWED.has(key)) {
    return new Response("Not Found", { status: 404 });
  }

  const html = await readSiteHtml(segments);
  if (!html) {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}