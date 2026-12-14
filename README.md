# karsa-site

The KARSA landing page: a static Next.js build of the desktop reference (`main_landing_page`, 1280 px), rebuilt in the Karsa palette and structured so the next pages drop in without touching the shell.

- Framework: Next.js 16 (App Router, JavaScript, no TypeScript)
- Output: Next.js standalone server (`.next/standalone`), deployed as a Node.js app and built from GitHub — no CMS
- Styling: Tailwind CSS v4 with `@theme` mapped to the Karsa CSS variables
- Fonts: Playfair Display (display), Inter (body), Manrope (logo and marquee), self-hosted at build
- Tests: Vitest + Testing Library for the content contract, the link registry and the DOM contract

## Scripts

```bash
npm install
npm run dev        # localhost:3000
npm run build      # standalone build in .next/ + assets copied in
npm start          # node .next/standalone/server.js (port 3000)
npm test           # vitest run
npm run lint       # eslint
npm run format     # prettier --write
```

## Where things live

| Path | What it holds |
|---|---|
| `app/(site)/layout.jsx` | Site shell: skip link, sticky header, `main` |
| `app/(site)/page.jsx` | The landing page: six sections, nothing else |
| `app/globals.css` | Palette tokens, type utilities, marquee keyframes |
| `src/content/landing.js` | Every string, image and section on the page |
| `src/content/links.js` | Every navigation item, CTA and social destination |
| `src/content/routes.js` | Route list driving `sitemap.xml`, `robots.txt` |
| `src/components/ui/` | `Container`, `SectionHeader`, `Heading`, `Button`, `MediaFrame` |
| `src/components/layout/` | `SiteHeader`, `Logo` |
| `src/components/sections/` | `Hero`, `Ecosystem`, `FeatureRows`, `Portfolio`, `ClosingCta`, `Marquee` |
| `public/images/` | Six photographs, named in `02-design.md` |
| `docs/DEVLOG.md` | Measurements, decisions, deviations, what is still placeholder |

## Editing copy

Change text in `src/content/landing.js` and nothing else. Components never author a sentence; `tests/content.contract.test.js` asserts the copy that must not drift ("Projek", "Mesin & perlengkapan", uppercase KARSA inside headings, "3D" with no space).

## Adding the next page

1. Add `app/(site)/<segment>/page.jsx` plus its content module under `src/content/`.
2. Add the route to `src/content/routes.js`.
3. Promote the matching nav entry in `src/content/links.js` from `intent` to the real `href`.

The header, tokens and section primitives are inherited; do not re-implement them.

## Placeholders before launch

`src/content/links.js` holds `PLACEHOLDER` values for the store, WhatsApp, Instagram and TikTok destinations. The build logs one warning per placeholder. Replace them before shipping; `tests/links.test.js` fails once a placeholder is removed without a real URL.
