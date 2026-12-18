# 0048: Sitemap as our own endpoint, not @astrojs/sitemap

- **Status:** Accepted
- **Date:** 2026-12-18

## Context
Search engines had no list of the site's pages. The persona and station pages come from the data, so the list
changes when `regions/ms.yaml` gains a station or persona.

## Decision
`web/src/pages/sitemap.xml.ts` builds one `sitemap.xml` from the same filters the dynamic routes use
(personas except `general`, cards except `INPUT_KINDS`). Data pages carry the run's `generated_at` as `lastmod`;
About has none. `robots.txt.ts` points to it.

## Why
It follows the pattern `digest.xml.ts` already uses, adds no dependency, and lets us set a real `lastmod`. The site
has 21 pages, so a sitemap index isn't needed.

## Consequences
A new page type (not a new station or persona) has to be added to the list by hand; the e2e test checks every
listed URL loads but can't catch a page left out. Crawlers only read `robots.txt` at a host's root, so on a GitHub
Pages project path the sitemap URL has to be submitted in Search Console instead. Revisit if the site passes
~50,000 URLs or gains many hand-written pages.
