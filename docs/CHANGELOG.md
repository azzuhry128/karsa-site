# Changelog

All notable changes to the KARSA site, in version order. Versions match the PRD set in
`karsa-apps/site` (01-requirements, 02-design, 03-task, 04-documentation).

## 1.2.0 — deployment build uses Webpack

- The `build` script is now `next build --webpack && node scripts/copy-static.mjs`; `--webpack` is required because Next.js 16.5.1 defaults to Turbopack and the Hostinger build fails under it.
- Hostinger deployment settings: Node.js 24, npm, build script `build` (the npm script name only, not the full command), output directory `.next`, root directory at the repo root. `scripts/copy-static.mjs` copies `.next/static` and `public/` into `.next/standalone`.
- PRD set 01–04 bumped to 1.2.0; `package.json` and README read 1.2.0.
- `npm run build` with the Webpack script passes; the standalone server returns 200 for `/`, `/store`, and the CSS chunk.
- A successful build does not by itself guarantee serving: if `/` returns 403 after a successful build, check the Node app status, start command (`npm start` → `.next/standalone/server.js`), Node 24, and document root/proxy; a static document root has no `index.html`.
- Header logo replaced with the supplied transparent `public/images/karsa-logo.webp` (1024 × 343 WebP), rendered at the same 88 px / 44 px sizes; the old `karsa-logo.jpg` is removed.
- Desktop header fixed: the logo wrapper no longer consumes the full row; the nav is `min-w-max shrink-0`, links/labels are `min-w-fit whitespace-nowrap`, so Karsa 3D studio, Karsa Cafe and Kontak Kami render at full width; the header border is an inset ring so the content div matches the 160 px header height exactly, and the content is vertically centered.
- Closing line now uses `font-size: clamp(24px, 9.5vw, 56px)`: 56 px on desktop, scaling down on narrow viewports so the single line fits without horizontal overflow.

## 0.1.9 — header logo asset

- The header logo is the supplied `public/images/karsa-logo.jpg` (2048 × 685), rendered 88 px tall on desktop and 44 px below 400 px, linked to `#hero` with the alternative text "Karsa — Ideas Make Real".
- The green square, Manrope wordmark, rule and tagline are no longer drawn; `--karsa-green` now serves the focus ring and the Store pill hover fill only.
- 01/02/03/04 bumped to 0.1.9, superseding 0.1.8; `package.json` reads 0.1.9.
- `npm test` 30/30, lint clean, build and standalone server serving the asset with 200.

## 0.1.8 — narrow header, hoisted features header, three-tile portfolio

- Requirement 14 implemented: `SiteHeader` is a client component with an open/closed panel. Below 400 px the logo centres, the four nav controls hide, a menu button appears, and the panel lists Studio, Cafe, Kontak, Store in order; the same button closes it.
- `FeatureRows` renders the section header once, and below 400 px each row's text block precedes its image (image first at 1280).
- `src/content/landing.js` holds three portfolio tiles instead of six.
- Tests: portfolio expectations reduced to three, and a narrow-panel suite covers open, link order, close and the hidden desktop nav. 30/30 passing; lint and format clean.
- 01/02/03/04 at 0.1.8 and `package.json` reads 0.1.8.
- The header logo is now the supplied `public/images/karsa-logo.jpg` (2048 × 685) at 88 px tall on desktop and 44 px below 400 px, replacing the green square, wordmark, rule and tagline.
## 0.1.7 — closing line centred in the footer

- The closing line `IDEAS MADE REAL` is a single line of text: Manrope 800 at 56 px, `--karsa-primary`, inside the 1064 px container.
- Centred with `text-center` in `src/components/sections/ClosingLine.jsx`; the block stays full width, the text is centred in it.
- No band, no repetition, no mask, no crop, no animation, no `aria-hidden`.
- 01/02/03/04 bumped to 0.1.7 (draft). Tests 27/27, build clean.

## 0.1.6 — marquee replaced by a single line

- `src/components/sections/Marquee.jsx` deleted; `src/components/sections/ClosingLine.jsx` added.
- `src/content/landing.js`: `marquee` (with `repeat: 6`) renamed `closingLine` with the text only.
- `app/globals.css`: `.t-marquee`, `.marquee` and `.marquee-track` removed; `.t-closing` added (Manrope 800, 56 px / 1, -0.02em, uppercase, nowrap).
- `app/(site)/page.jsx` renders `<ClosingLine />` after `<ClosingCta />`.
- Tests: content contract checks `closingLine.text`; DOM test asserts one `.t-closing` and no `.marquee`.
- 01/02/03/04 bumped to 0.1.6; Requirement 7 rewritten as the closing line.

## 0.1.5 — owner refinements (as recorded in the PRD revision history)

- Store route `/store` kept, still showing the under-construction components.
- Duplicate Drive URL retained as an intentional temporary test link.
- Ecosystem card 1 renamed "Karsa Cafe"; section `id`s retained.
- Page length declared unconstrained — no re-measurement and no height gate.
- Documentation only; no code change recorded.

## 0.1.4 — link and button cleanup (as recorded in the PRD revision history)

- Every navigation and CTA link repointed through the registry.
- Store "under construction" page added at `/store`.
- Hero, ecosystem and feature-row buttons and the closing social icons removed.
- Documentation updated; code followed the change set.

## 0.1.3 — marquee static, cropped at the bottom only

- `app/globals.css`: removed the 45 s `translate3d` loop, the bottom `mask-image` fade, the `prefers-reduced-motion` override and the `-62px` offset that lifted the glyph tops above the band.
- Band kept at 96 px with `overflow: hidden`, so the bottom is a hard crop and the glyph tops stay visible.
- 01/02/03/04 bumped to 0.1.3; open question 10 marked resolved.

## 0.1.2 — Node.js delivery on Hostinger (no CMS)

- `next.config.mjs`: `output: 'standalone'` (the `export` value removed).
- `package.json`: `start` runs `.next/standalone/server.js`; `build` runs `next build` plus `scripts/copy-static.mjs`, which copies `.next/static` and `public/` into the standalone folder (standalone does not carry them).
- `scripts/copy-static.mjs` added; `out/` and `.serve/` retired.
- 01/02/03/04 rewritten around a Next.js Node.js app, GitHub as the only source of truth, no CMS, no FTP, no Actions workflow.

## 0.1.1 — headless WordPress CMS draft (withdrawn)

- Draft only; no code was written and the approach was dropped in favour of 0.1.2.

## 0.1 — initial spec

- Static landing-page spec for the desktop capture: six sections, one page, no CMS.
- Established the palette, typography (Playfair Display fitted by ink width over Instrument Serif), geometry and the content-modules approach.

## Notes

- Entries for 0.1.4 and 0.1.5 come from the PRD revision history; the code state at those versions was not re-verified line by line.
- 0.1.6 and 0.1.7 were verified in the built app: one `.t-closing`, 56 px, no `.marquee`, no horizontal overflow, 27/27 tests.
