import type { NextApiRequest, NextApiResponse } from "next";
import { absoluteUrl } from "@/lib/site";

// Served at /sitemap.xml (see the rewrite in next.config.mjs). One sitemap, canonical URLs only.
// Update `lastmod` when a page's content really changes: Google ignores lastmod values
// that change on every request, so it is a fixed date per page, not "today".
const pages = [
  { path: "/", lastmod: "2026-12-17" },
  { path: "/Services", lastmod: "2026-12-17" },
  { path: "/About", lastmod: "2026-12-17" },
  { path: "/Products", lastmod: "2026-12-17" },
  { path: "/Contact", lastmod: "2026-12-17" },
  { path: "/privacy-policy", lastmod: "2026-12-17" },
  { path: "/terms-of-service", lastmod: "2026-12-17" },
];

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const body = pages
    .map((p) => `  <url>\n    <loc>${absoluteUrl(p.path)}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n  </url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
  res.status(200).send(xml);
}
