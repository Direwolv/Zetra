# Zetra — Car Brand Website

A modern, responsive marketing site for **Zetra**, a fictional car brand. Built with plain HTML5, CSS3 (variables + BEM-ish naming), and vanilla ES6 JavaScript — no framework, no build step required to run it.

The wordmark is purely typographic (Space Grotesk, weight-contrast + accent color) — there's no pictorial logo mark.

## Pages

| Page | Path |
|---|---|
| Home | `index.html` |
| All Models | `pages/models.html` |
| Electric (Zetra Volt) | `pages/electric.html` |
| Configure & Price | `pages/configurator.html` |
| Contact / Find a Dealer | `pages/contact.html` |

## Running it locally

### Option A — Vite (recommended)

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173` with hot-reload.

To build a production bundle:

```bash
npm run build
npm run preview
```

### Option B — VS Code Live Server (no Node required)

1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` → **Open with Live Server**.

### Option C — Plain Python server

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

> **Note:** The model grid on the homepage and the Models page is populated at runtime via `fetch('/data/models.json')`. This requires a local server (any of the three options above) — it will not work if you double-click `index.html` and open it directly with `file://`, since browsers block `fetch` on the `file://` protocol.

## Structure

```
car-brand-website/
├── index.html
├── pages/            # models, electric, configurator, contact
├── assets/           # images, fonts, videos (add your own here)
├── css/
│   ├── base/         # reset, variables (design tokens), typography
│   ├── components/   # navbar, hero, buttons, cards, footer, carousel
│   ├── layout/       # grid, sections
│   └── main.css      # imports everything
├── js/
│   ├── main.js        # entry point
│   ├── modules/        # navbar, hero-slider, scrollAnimations, formValidation, configurator
│   └── utils/helpers.js
└── data/models.json   # model names, specs, prices — drives the model cards
```

## Images

All photography currently used is pulled live from Unsplash via direct URLs (free to use under the Unsplash License) — swap the `src`/`image` values in `index.html`, the `pages/*.html` files, and `data/models.json` for your own photography whenever you're ready. No local image files are bundled yet — the `assets/images/` folders are provided empty as placeholders per the project structure.

## Color palette

| Role | Hex |
|---|---|
| Deep Navy | `#0B1F3A` |
| Midnight Blue | `#13294B` |
| Electric Blue (accent) | `#1C69D4` |
| Slate Gray (text) | `#4A5568` |
| Off-White / Fog | `#F2F3F5` |
| Pure White | `#FFFFFF` |
| Muted Gold (optional accent) | `#C9A15A` |

## Notes on originality

Zetra is an original brand name, wordmark, palette, and copy — inspired only by the general layout patterns of large automotive marketing sites, not copied from any one of them. Replace the placeholder Unsplash imagery with licensed or original photography before any real-world deployment.
