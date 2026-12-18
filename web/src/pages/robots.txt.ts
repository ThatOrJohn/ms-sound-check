// Points crawlers at the sitemap. Crawlers only read robots.txt at a host's root, so this one counts only when the
// site has its own domain; on a project path, submit the sitemap URL in the search engine's console instead.
import type { APIRoute } from "astro";
import { href } from "../lib/format";

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(href("sitemap.xml"), site).toString()}\n`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } });
