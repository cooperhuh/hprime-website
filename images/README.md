# Image assets

Drop scrubbed image files here. Filenames must match exactly — the pages
reference them by name, and each has a labeled placeholder that disappears once
the real file is present.

## Required for the product page (`product.html`)

| Filename | Where it's referenced | What it should show (mechanism-blind) |
| --- | --- | --- |
| `dashboard-overview-1.png` | `product.html` → "Everything you're watching, in one view" | The main dashboard: all tracked events at a glance, each with a read + act/pass call. |
| `dashboard-stockeval-1.png` | `product.html` → "Drill into a single event" | A single-event detail view: direction, conviction, where disagreement sits. |
| `dashboard-event-1.png` | `product.html` → "Nothing catches you flat-footed" | The upcoming-events calendar / timeline. |
| `dashboard-calibration-1.png` | `product.html` → "Confidence you can interpret" | How confidence is expressed on a read and how it updates. |

## Required for link previews (both pages)

| Filename | Where it's referenced | Notes |
| --- | --- | --- |
| `og-cover.png` | `<meta property="og:image">` in `index.html` and `product.html` | 1200×630 social/link-preview card. |

## Before you publish — scrub checklist

These screenshots are public-facing under a stealth posture. Confirm each image:

- **Reveals no mechanism** — no agent/persona/model/engine internals, no
  architecture, no provider names visible in the UI.
- **Makes no track-record claim** — blur or remove any numeric win-rate,
  returns, P&L, or accuracy figures. Sample/illustrative data only.
- **Names no competitor** and exposes no real customer or account data.
- Is sized reasonably (target ≤ ~300 KB each; export at 2× for crispness).

> Naming convention is `dashboard-<area>-<n>.png`. If you change a filename,
> update the matching `src` / `data-placeholder` / `alt` in `product.html`.
