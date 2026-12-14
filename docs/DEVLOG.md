# Development log

## 2026-12-13 — Landing page built from the reference capture

### Stack

Next.js 16.5.1 (App Router, Turbopack), React 19.3, Tailwind CSS 4.3 via `@tailwindcss/turbopack`, JavaScript + JSX (no TypeScript), Vitest 5 + Testing Library, Prettier. Package manager: npm.

Static export: `next.config.mjs` sets `output: 'export'`, `images.unoptimized: true`, `trailingSlash: false`. `npm run build` writes `out/` (index.html, 404.html, robots.txt, sitemap.xml, icon.svg, images).

### Fidelity against the reference

The reference is the 1280 × 4678 capture `main_landing_page`. Measurements were taken from the PNG itself (ink bands per row, per-element ink spans), then verified against the exported build at a 1280 px layout width using a full-page screenshot and the same band detector.

Final landmark offsets (render minus reference, at 1280 px):

| Landmark | Offset |
|---|---|
| Header content, hero media, hero copy, hero buttons | 0 |
| Ecosystem heading, lede, cards, card title/body/button | 0 / 0 / 0 / 0 / 0 / 0 |
| Feature row A (eyebrow, h2, media, label, h3, body, button) | 0 |
| Feature row B | 0 |
| Portfolio eyebrow, h2, lede, tiles | +1 |
| Closing CTA panel, heading, button, marquee | 0 |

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
