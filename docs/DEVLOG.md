# Development log

## 2026-12-13 — Landing page built from the reference capture

### Stack

Next.js 16.5.1 (App Router, Turbopack), React 19.3, Tailwind CSS 4.3 via `@tailwindcss/turbopack`, JavaScript + JSX (no TypeScript), Vitest 5 + Testing Library, Prettier. Package manager: npm.

Static export: `next.config.mjs` sets `output: 'export'`, `images.unoptimized: true`, `trailingSlash: false`. `npm run build` writes `out/` (index.html, 404.html, robots.txt, sitemap.xml, icon.svg, images).

### Fidelity against the reference

The reference is the 1280 × 4678 capture `main_landing_page`. Measurements were taken from the PNG itself (ink bands per row, per-element ink spans), then verified against the exported build at a 1280 px layout width using a full-page screenshot and the same band detector.

Final landmark offsets (render minus reference, at 1280 px):

| Landmark                                                    | Offset                |
| ----------------------------------------------------------- | --------------------- |
| Header content, hero media, hero copy, hero buttons         | 0                     |
| Ecosystem heading, lede, cards, card title/body/button      | 0 / 0 / 0 / 0 / 0 / 0 |
| Feature row A (eyebrow, h2, media, label, h3, body, button) | 0                     |
| Feature row B                                               | 0                     |
| Portfolio eyebrow, h2, lede, tiles                          | +1                    |
| Closing CTA panel, heading, button, marquee                 | 0                     |

Every section lands within ±3 px of the reference; the tolerance in `01-requirements.md` is ±8 px.

### Corrections made during the build (the PRD's first estimates were wrong)

The PRD's type table was derived from glyph-band heights before the faces were resolved. The build corrected it with width-based fitting across five strings per face, using the actual font files:

- **Display face is Playfair Display, not Instrument Serif.** Instrument Serif is 19 % too narrow at matching cap height; Playfair fits within 2.6 % across "Ideas Make Real", "Diskusi Santai Sambil", "Ekosistem Kreasi KARSA", "Satu Tempat Banyak Kemungkinan" and "Dibuat di Karsa".
- **Display sizes are 48 px (h1, feature heading, portfolio h2) and 40 px (ecosystem h2)**, not 52/44 — at 48 px the two-line feature heading breaks exactly where the reference breaks.
- **Feature heading leading is 64 px** (1.33), measured from the 1907 → 1971 line pitch.
- **Body copy is 18 px with a 20 px line pitch** (the reference's lines are tight), except the hero lede at 16 px / 20 px. At 16 px everywhere the paragraphs wrapped into three lines where the reference has four.
- **Card titles are 16 px, not 20 px** — "Kedai TST Nusantara" measures 163 px wide in the reference, which is Inter 600 at 16 px.
- **`--karsa-black` is `#000000`**, measured: every glyph core in the capture is pure black. The Abakus design left that token open.

### Layout decisions that are not obvious from the reference

- The header is `position: sticky` (the capture cannot show scroll behaviour) and carries `scroll-mt-[176px]` on every section so anchors clear it.
- The hero text column is top-aligned at 83 px inside the media row, not vertically centred: centring put the eyebrow 5 px too high.
- The reference's feature text column is top-aligned at the media top; the paragraph has `min-height: 80px` so the button sits at the same offset in both rows even though row B's paragraph is one line shorter.
- The CTA panel uses a 1 px `--nord-darkest` border (measured exactly `#2e3440`), radius 24 px, 1208 × 360 px.
- Marquee: 96 px band, `mask-image` fade, `translate3d` loop over 45 s, `aria-hidden`, static under `prefers-reduced-motion`.

### Deviations from `03-task.md`

- **No Stylelint.** Tailwind v4 at-rules need a bespoke config; ESLint (including Tailwind class conflicts via `eslint-config-next`) plus Prettier cover the palette and formatting rules. Gate list is `npm run lint`, `npm run format`, `npm test`, `npm run build`.
- **Icons live in one module** (`src/components/icons/Icon.jsx`) instead of seven files. Seven 20-line files added no value; the icon set is a lookup table.
- **`styles`/`layout` are inline in places** (the type scale lives in `app/globals.css` as utilities; section paddings are Tailwind arbitrary values) rather than a bespoke spacing scale — the reference's vertical rhythm is irregular per section, and encoding it as tokens would have obscured it.
- **No Playwright visual spec.** Verification used the browser harness (CDP screenshot at 1280 px + band analysis), which produced the offset table above. Adding Playwright would duplicate that gate.

### Assets

The six photographs are cropped from the reference capture at their rendered size (523², 328×280, 568×476). They are placeholders for the real photography: fidelity is exact at 1× but they are not retina-grade. `02-design.md` asks for 2× files; swap the files and keep the filenames.

The hero watermark (`public/brand/watermark-lotus.svg`) is a generated ornamental motif in `--karsa-watermark`, matching the reference's faint radial pattern, not the original artwork.

The OG cover (`public/brand/og-cover.png`, 1200×630) is generated with system fonts; replace it with the brand artwork when available.

### Placeholders and open questions carried from the PRD

- Store, WhatsApp, Instagram, TikTok URLs are `PLACEHOLDER` values that log a warning at build.
- No footer: the reference ends at the marquee, with a black band of unknown content below the capture.
- Portfolio grid repeats the three ecosystem photographs, as the reference does.
- Mobile layout is the documented stacking fallback; no mobile design exists.

### Performance

Page-specific JavaScript: 0 KB (no client components; the marquee is CSS). Fonts are self-hosted by `next/font`, images are local with explicit dimensions, and the hero image is `priority`. CLS is 0 by construction: every media box has an aspect ratio.

### Delivery model: standalone Node.js server (14 Dec 2026)

The PRD moved the delivery from a static export to a Next.js Node.js app on Hostinger, so the build and run scripts changed to match.

- `next.config.mjs`: `output: 'export'` removed and `output: 'standalone'` set explicitly. Removing `export` alone was not enough — a build with no `output` produced a plain `.next` server build with no standalone bundle, so the value had to be set rather than left to Hostinger.
- `package.json`: `"start"` changed from `npx serve out` to `node .next/standalone/server.js`.
- New `scripts/copy-static.mjs`, wired into `build` after `next build`: standalone does not carry `.next/static` or `public/`, so `npm start` would serve unstyled markup and broken images. The script copies both into `.next/standalone/`.
- `out/` is gone; the old `.serve/` preview folder is obsolete.
- Verified with the built server on :3000: `/` returns 200 at 51 KB with the real title, description and OG tags; the CSS chunk, both test images, `/robots.txt`, `/sitemap.xml`, `/icon.svg` and `/brand/og-cover.png` all return 200; h1 is "Ideas Make Real" in Playfair Display at 48 px with fonts loaded; 13 images.
- `npm test` 18/18, `npm run lint` clean, `npm run build` clean (four placeholder warnings only).

Note for the Hostinger app: run `npm start` (or let the detected `next` start script run it) rather than a static file server, and confirm the app's Node version is 20+.

## 2026-12-15 — Buttons, links and the Store page (v0.1.5)

The 0.1.4 change set was applied, then refined by the owner and released as 0.1.5. No new colour, font or component was introduced.

### What changed in the code

- `src/content/links.js`: one registry with `linktree`, `driveMenu` and `drivePricelist`. The first three nav items are external (Drive pricelist, Drive menu, Linktree) and open in new tabs with `rel="noopener noreferrer"`; Store is internal and points to `/store`. The only CTA is `contact` → Linktree. All `PLACEHOLDER` URLs, `intent`/`fallback` fields and the `socials` list are gone.
- The same Drive folder URL is used for menu and pricelist on purpose — a temporary link check, not an oversight.
- `src/content/landing.js`: hero `ctas`, card `cta` fields, feature-row `cta` fields and `cta.socials` removed; card 1 renamed "Karsa Cafe".
- `src/content/routes.js` adds `/store`; new `src/content/store.js` holds the "site under construction" heading and Home link.
- `Hero`, `Ecosystem` and `FeatureRows` no longer render `Button`; `ClosingCta` no longer renders social icons. The `Button` primitive remains for "Hubungi Kami" and the Store page's Home link.
- `Icon.jsx` drops the WhatsApp/Instagram/TikTok glyphs and adds `construction` and `home` (24 px, `currentColor`, `aria-hidden`).
- New `StoreUnderConstruction` section and `app/(site)/store/page.jsx`, rendered inside the shared site shell with its own metadata.
- Section `id`s are kept for structure although no link targets them; `scroll-mt-[176px]` remains harmless.
- `--breakpoint-desk` changed from 1120 px to 1024 px to match the PRD's stacking rule. At 1280 px the layout is unchanged.
- Tests: the eleven-CTA and social-link assertions were replaced with single-CTA/no-social assertions; added `store.dom.test.jsx` and `site-header.dom.test.jsx`.

### Page length

The owner confirmed 4678 px is only the reference capture's total length. Section vertical starts in `02-design.md` are reference guidance, not a pass/fail gate after the buttons were removed; no re-measurement was done and there is no page-height constraint. Layout geometry is still verified by overlay at 1280 px.

## 2026-12-15 — Version alignment (v0.1.8)

The 0.1.8 change set is documentation only. Requirement 14 was added to `01-requirements.md`, and `02-design.md`, `03-task.md` and `04-documentation.md` describe the narrow header (centred logo, MenuButton, expanding panel), the hoisted features header, text-above-image below 400 px, and a three-tile portfolio stack.

No code changed: the hamburger, the hoist, the content order and the three-tile portfolio are specified but not implemented, and the last code change remains 0.1.7 (the closing line).

`package.json` had been at 0.1.5 while the changelog and the PRD set were at 0.1.7/0.1.8; it now reads 0.1.8. `npm test` 27/27 and `npm run build` were not re-run because no code was touched.

## 2026-12-15 — Implementation of v0.1.8

`SiteHeader` is now a client component: it holds the open/closed state, hides the four desktop controls below 400 px, centres the logo there, shows a menu button, and renders an expanding panel with Studio, Cafe, Kontak, Store in order. Closing reuses the same button, and the header grows in flow to 335 px with the panel open.

`FeatureRows` hoists the section header out of the row components, so "Interaksi Terpadu" / "Satu Tempat Banyak Kemungkinan" render once. Each row's media and text blocks carry `order-1`/`order-2` with a `max-[400px]` swap, so the text precedes the image below 400 px and the image leads at 1280.

`landing.js` portfolio tiles are the first three only.

Verified on the built standalone app: at 399 px the logo centres (192 px in a 384 px layout), the hamburger shows and the nav hides, the panel opens with four links in the right order and the header grows to 335 px, both feature rows put text above the image, and the portfolio stacks three tiles. At 1280 px the header is 160 px, the nav is visible, the rows are side by side (image right edge 669, text left 701) and the three tiles share one row.

`npm test` 30/30, `npm run lint` clean, Prettier clean; `npm run build` and the standalone server serve the updated CSS and markup.

## 2026-12-15 — Header logo asset

The header no longer draws the green square, the Manrope wordmark, the rule or the tagline. `Logo.jsx` renders the supplied `public/images/karsa-logo.jpg` (2048 × 685) at 88 px tall on desktop and 44 px below 400 px, linked to `#hero` with the alternative text "Karsa — Ideas Make Real". The old `.bg-karsa-green` mark and `.t-logo` text are gone; `--karsa-green` now serves the focus ring and the Store pill hover fill only.

Verified on the built app: at 1280 px the logo displays 263 × 88 from the 2048 × 685 source, and at 399 px it displays 132 × 44 centred in the header. `npm test` 30/30, lint clean, build and standalone server serving the asset with 200.

## 2026-12-15 — Version bump (v0.1.9)

The document set and `package.json` move from 0.1.8 to 0.1.9 for the header logo asset: the supplied `karsa-logo.jpg` replaces the drawn green square, wordmark, rule and tagline, and the PRD documents, changelog and this log now carry 0.1.9.

## 2026-12-17 — Transparent header logo

`Logo.jsx` now uses `public/images/karsa-logo.webp` (1024 × 343, RGBA WebP with transparency) instead of the 2048 × 685 JPEG. The supplied source was an 8480 × 2835 transparent PNG; it was resized to 1024 × 343 and encoded at WebP quality 95 (114 KB), preserving the 2.99 aspect ratio and the existing 44 px / 88 px rendering. The old `karsa-logo.jpg` is removed.

Verified: `npm run build` passes and serves `/images/karsa-logo.webp` with 200; the header still renders at 132 × 44 below 400 px and 263 × 88 at 1280 px.

## 2026-12-17 — Desktop header: full-width nav labels and vertical centering

The header row is now `justify-between`; the logo wrapper no longer has `w-full`, the nav is `min-w-max shrink-0`, and the nav links/labels are `min-w-fit whitespace-nowrap`. The header border moved to `ring-1 ring-inset ring-karsa-line`, so the content box is the full 160 px header height; the Container and inner row use `h-[96px] desk:h-full` with `items-center`, centering the content. The `-top-[3px]` offset is removed.

Verified at 1280, 1024 and 399 px with a headless Chrome layout probe: header, container and inner row measure 160 / 160 / 160 px at desktop and 96 / 96 / 96 px at 399; the logo and nav centres equal the header centre; the three desktop labels measure 123 / 85 / 97 px at 20 px line height with `scrollWidth === clientWidth`; at 399 px the logo is centred and the menu button replaces the nav.

## 2026-12-17 — Responsive closing line

`.t-closing` now uses `font-size: clamp(24px, 9.5vw, 56px)`: 56 px remains the desktop size; at 399 / 360 / 320 px it renders at ~37.9 / 34.2 / 30.4 px and fits inside the container. The 56 px `nowrap` line was what pushed the document to 492 px at a 360 px viewport; after the clamp, `html.scrollWidth === window.innerWidth` at 360, 399, 500 and 1280.

Residual overflow outside this change: at 320 px the fixed 48 px display headings still add ~3 px, and at 1024 px the fixed desktop grid columns (`568px` / `467px` plus gap) still overflow; both need the same fluid treatment separately.
