# karsa-site

The KARSA landing page and the Store under-construction page, built from the desktop reference (`main_landing_page`, 1280 px) in the Karsa palette and structured so the next pages drop in without touching the shell.

- Framework: Next.js 16 (App Router, JavaScript, no TypeScript)
- Output: Next.js standalone server (`.next/standalone`), deployed as a Node.js app and built from GitHub — no CMS
- Styling: Tailwind CSS v4 with `@theme` mapped to the Karsa CSS variables
- Fonts: Playfair Display (display), Inter (body), Manrope (logo and marquee), self-hosted at build
- Tests: Vitest + Testing Library for the content contract, the link registry and the DOM contracts
- Version: 0.1.5 (supersedes 0.1.4)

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

## Routes and links (0.1.5)

| Control         | Destination                                                 |
| --------------- | ----------------------------------------------------------- |
| Karsa 3D studio | Google Drive pricelist (temporary: same folder as the menu) |
| Karsa Cafe      | Google Drive menu                                           |
| Kontak Kami     | https://linktr.ee/karyarasainovasi                          |
| Store           | `/store` — shows the under-construction page                |
| Hubungi Kami    | https://linktr.ee/karyarasainovasi                          |

The hero, ecosystem cards and feature rows have no buttons; the CTA panel has no social icons. Merely decorative section `id`s are kept. Page length is unconstrained — 4678 px was the reference capture's total length, not a target.

## Where things live

| Path                        | What it holds                                                                                      |
| --------------------------- | -------------------------------------------------------------------------------------------------- |
| `app/(site)/layout.jsx`     | Site shell: skip link, sticky header, `main`                                                       |
| `app/(site)/page.jsx`       | The landing page: six sections, nothing else                                                       |
| `app/(site)/store/page.jsx` | The Store under-construction page                                                                  |
| `app/globals.css`           | Palette tokens, type utilities, marquee band                                                       |
| `src/content/landing.js`    | Every string, image and section on the landing page                                                |
| `src/content/links.js`      | Every navigation item and CTA destination                                                          |
| `src/content/routes.js`     | Route list driving `sitemap.xml`, `robots.txt`                                                     |
| `src/content/store.js`      | Store page heading and Home link                                                                   |
| `src/components/ui/`        | `Container`, `SectionHeader`, `Heading`, `Button`, `MediaFrame`                                    |
| `src/components/layout/`    | `SiteHeader`, `Logo`                                                                               |
| `src/components/sections/`  | `Hero`, `Ecosystem`, `FeatureRows`, `Portfolio`, `ClosingCta`, `Marquee`, `StoreUnderConstruction` |
| `public/images/`            | Six photographs, named in `02-design.md`                                                           |
| `docs/DEVLOG.md`            | Measurements, decisions, deviations                                                                |

## Editing copy

Change text in `src/content/landing.js` or `src/content/store.js` and nothing else. Components never author a sentence. Copy rules: "Karsa Cafe" is both the nav label and card 1 title; "Mesin & perlengkapan" keeps the ampersand and lowercase "p"; "KARSA" stays uppercase inside headings ("Dibuat di Karsa" is the exception); "3D" is uppercase with no space; "Teh Susu Telur" is title-cased.

## Adding the next page

1. Add `app/(site)/<segment>/page.jsx` plus its content module under `src/content/`.
2. Add the route to `src/content/routes.js`.
3. Point the matching entry in `src/content/links.js` at the new route — one line, no `intent`/`fallback` fields.

The header, tokens and section primitives are inherited; do not re-implement them.

## Known gaps before launch

- The menu and pricelist share one Drive folder URL on purpose, as a temporary link check; separate documents are pending.
- Real photography (2×) and brand artwork for the watermark and OG cover are pending.
- No footer: the reference ends at the marquee.
- No designed mobile layout; below the 1024 px `desk` breakpoint the page stacks.
