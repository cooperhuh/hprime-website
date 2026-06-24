# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The public marketing site for **H-Prime** ("pre-decision intelligence for financial markets"). It is a small, static, multi-page site deployed to **Vercel as static files — no build step, no server, no framework, no package manager.**

## Files

- [index.html](index.html) — home page: hero, "What it is", "How it works", "How it's different", "Built for", waitlist CTA, "For institutions".
- [product.html](product.html) — product page: dashboard walkthrough with scrubbed screenshots.
- [styles.css](styles.css) — shared stylesheet for both pages (extracted from the original inline `<style>`; visual style preserved). Edit styles here, not inline.
- [main.js](main.js) — shared vanilla JS for both pages.
- [images/](images/) — image assets. See [images/README.md](images/README.md) for the exact filenames each page expects and the pre-publish scrub checklist.

## Developing & previewing

Nothing to build, lint, or test. Serve statically and open:

```bash
python3 -m http.server 8000     # then visit http://localhost:8000/ and /product.html
```

Use a server (not `open index.html`) so relative paths and the favicon resolve like they will on Vercel.

## Conventions

- **Theming is centralized** in CSS custom properties under `:root` in `styles.css` (`--bg`, `--text`, `--text-muted`, `--accent`, `--border`, `--max-width`, `--section-padding`). Change colors/spacing there.
- **`.reveal` drives scroll-in animations** via an `IntersectionObserver` in `main.js` (adds `.visible`). New animated elements just need the class. Keep the `@media (prefers-reduced-motion: reduce)` fallback intact.
- **Section `id`s and nav anchors are coupled.** Home sections use `#what`, `#how`, `#different`, `#built-for`, `#waitlist`, `#institutions`; `product.html` links back to them as `index.html#…`. Rename one, update the other (and the footer links).
- **Mobile nav** is a hamburger disclosure (`#navToggle` toggles `nav.menu-open`) handled in `main.js`. Both pages share the same nav markup.
- **Forms post to an external form service — no backend, no email addresses anywhere.** Both the waitlist (email only) and the institutional-enquiry form (name / work email / firm / message) submit via `fetch` to an endpoint defined in `main.js`. **To wire it up:** open `main.js` and replace the two placeholder constants at the top of the form section — `FORM_ENDPOINT` (waitlist) and `INSTITUTIONS_ENDPOINT` (institutional enquiries) — with the POST URL your form service gives you (e.g. a Formspree `https://formspree.io/f/…` URL). You can point both at the same URL or keep them separate. Until a real `http…` URL is set, submitting shows a graceful "thanks, we'll be in touch" confirmation and makes **no** network call and **no** email attempt. Do not reintroduce `mailto:` links or hardcoded email addresses — submissions must never be routed to an inbox.
- **Product screenshots** use an `onerror` placeholder: until the real PNG exists in `images/`, a labeled "Screenshot pending — <filename>" box shows instead of a broken image.
- The only runtime external dependency is the **Inter** font from Google Fonts; the hero graphic is hand-authored inline SVG.

## Content rules — stealth posture (apply to every word and image)

This is a stealth-stage product. When editing copy, captions, alt text, or meta tags:

- **Never name a competitor.** Differentiate by category contrast only (most tools automate the analyst's research workflow; H-Prime estimates how the market itself will react to an event before it happens).
- **Never reveal mechanism.** No mention of agents, agent swarms, multi-agent systems, personas, simulated individuals, LLMs/model names, prediction markets, or any engine/architecture detail. Describe the *market's reaction* at the market level, never simulated participants.
- **No results claims.** No accuracy, returns, win-rate, or track-record numbers (regulatory + stealth). Describe the approach and methodology stance only. "Calibration that compounds as events resolve" is an allowed methodology framing; a win-rate is not.
- **No pricing, no founder identity** beyond generic team language, **no roadmap dates.**
- **Keep the footer disclaimer** (research/simulation tool, not investment advice). It carries a `TODO(legal)` comment — it is placeholder copy pending lawyer review; do not remove the flag until counsel signs off.

## Workflow guardrails

- Work on a **feature branch**, not `main`.
- **Secret-check before every commit** (the repo holds no secrets; keep it that way — `.env*` is gitignored).
- **Do not touch DNS or the Vercel account/project**, and **do not restart services** — the owner deploys and manages the domain. Deliver changes for review; the owner pushes to Vercel.
