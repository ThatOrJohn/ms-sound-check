// Sitemap of every HTML page (decision 0048). Built from the same lists the dynamic routes use, so a new
// persona or station shows up here without touching this file. Data pages carry the run's time as lastmod.
import type { APIRoute } from "astro";
import { loadLatest } from "../lib/data";
import { href } from "../lib/format";
import { INPUT_KINDS } from "../lib/types";

export const GET: APIRoute = ({ site }) => {
  const data = loadLatest();
  const lastmod = new Date(data.generated_at).toISOString();
  const pages: { path: string; lastmod?: string }[] = [
    { path: "", lastmod },
    ...data.personas.filter((p) => p.id !== "general").map((p) => ({ path: `for/${p.id}/`, lastmod })),
    ...data.cards.filter((c) => !INPUT_KINDS.includes(c.kind)).map((c) => ({ path: `station/${c.slug}/`, lastmod })),
    { path: "about/" },
  ];
  const urls = pages.map((p) =>
    `<url><loc>${new URL(href(p.path), site).toString()}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ""}</url>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
