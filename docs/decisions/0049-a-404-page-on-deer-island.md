# 0049: A 404 page on Deer Island

- **Status:** Accepted
- **Date:** 2026-12-18

## Context
GitHub Pages served its own generic "404 File not found" for any bad link, with no way back into the site. Old
station links and typos land there. The site's voice is calm and plain, but a dead end is a good place for a small joke.

## Decision
`web/src/pages/404.astro` builds `404.html`, which Pages serves for any missing address. It shows a CSS-animated SVG
of a castaway on Deer Island waving a "404" sign at the Biloxi Lighthouse, with a signal fire, a fin circling, and a
jet ski going past without stopping. A row of readouts below it, in the style of the instrument table, gives the gag
in words ("Fin: probably a dolphin"), and there are links to today's conditions, About and the issue tracker.

## Why
- Deer Island sits just off Biloxi and you can see it from Highway 90. Locals get the joke, and it says "you can see
  where you meant to go, but you can't get there from here."
- The fin is labeled "probably a dolphin" (bottlenose dolphins are common in the Sound), so the joke doesn't scare
  anyone, in keeping with the site's non-alarmist voice.
- The scene uses only theme tokens (`--sand`, `--pine` and `--foam` are new) so it works in both themes. With
  prefers-reduced-motion the global rule stops the animations. Every element is drawn where it reads in a still
  frame, so nothing is lost when it doesn't move.
- `Base.astro` gained `noindex`: the 404 page has no address of its own, so it gets `robots: noindex` and no
  canonical link instead of a canonical pointing at whatever bad URL was requested.

## Consequences
- Every link on the page goes through `href()`, because Pages serves the file at any depth.
- The e2e test checks the 404 status, noindex, the way home, and axe in both themes.
- The page isn't in the sitemap.
