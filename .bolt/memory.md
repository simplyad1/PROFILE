# Project memory

## Product intent & audience

- Portfolio site ("Experience" section) showcasing projects with a preview modal, plus an Owner Portal for managing projects (add/edit with screenshot galleries).
- Owner manages content via the portal; visitors browse project cards and preview modals.
- Seed/built-in project entries ship in the data file so key projects (e.g. easyFit) show for every visitor, even with empty localStorage; seed entries are merged back for visitors with older saved data.

## Brand personality & voice

- Dark/black background with acid-green accents; modern, developer-portfolio aesthetic.

## Visual design & UX direction

- Project preview uses a clean browser-style frame with three dots; always full-width site overview — no desktop/mobile device toggles (removed intentionally; do not reintroduce).
- Preview modal supports a gallery/carousel: main image with left/right arrows, photo counter (e.g. `1 / 4`), clickable thumbnail strip below; arrows/thumbnails hidden for single-image projects.
- Owner Portal form supports up to 10 images per project via upload or URL paste, with thumbnail previews, per-image remove buttons, and a "n / 10" counter.
- Preserve existing modal styling: category badge, full description, tech tags, live-site/copy-URL buttons, dark theme with acid-green accents.

## Decisions, constraints & rationale

- Project data (`src/lib/projects.ts`) stores images as an `images: string[]` array (max 10); legacy single `previewImage` field retained for backwards compatibility. Cards read `previewImage` = first image.
- easyFit is now a seeded entry: BUSINESS category, dual descriptions, empty gallery (screenshots to be added under `public/projects/`), empty tech tags.
- easyFit live URL is still a placeholder; real Vercel URL pending from owner.
- Image normalization happens at save time so stored projects always carry the gallery array.
- `api/` routes and environment variables are off-limits for these features.
- `npm run build` is the verification gate for TypeScript/build errors.

## Open questions & assumptions

- easyFit live URL placeholder must be replaced before sharing the portfolio.
- easyFit screenshot filenames under `public/projects/` awaited to wire into its gallery.
- Upload/paste flow ergonomics in the Owner Portal not yet visually confirmed by the owner.