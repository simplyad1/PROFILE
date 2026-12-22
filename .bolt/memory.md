# Project memory

## Product intent & audience

- Single-page-style portfolio + freelance web design site for **Adi (simply.ad1 / Aditya Negi)** — 1st-year B.Tech ECE student, GBPIET Ghurdauri, Uttarakhand, India.
- Dual purpose: showcase work and sell freelance web design gigs ($80/$140/$220 tiers).
- Audience: small businesses, gyms, startups needing fast, mobile-responsive websites.
- Sections: Home (hero + icon strip + marquee), About bento grid, Gigs (3 white pricing cards), Experience gallery, Contact/Footer.

## Brand personality & voice

- Editorial, high-impact, zero-clutter; confident conversion-focused copy (all-caps display voice).
- Personable but professional; positions "end-to-end launch" as the delivery promise.

## Visual design & UX direction

- Jet-black canvas `#050505`; charcoal cards `#0E0E0E` with `1px solid rgba(255,255,255,0.08)` borders.
- Accents: acid-lime `#B6FF00` (highlights, stars, status dots, featured card top bar), pure white for high-contrast cards/pills.
- Type: ultra-bold condensed uppercase display (Anton/Oswald/Bebas Neue) + Inter/Space Grotesk body + JetBrains Mono for tags/metadata.
- Signature details: floating bottom-right white pill CTA ("DM @SIMPLY.AD1" → Instagram) with double-outline hover ring; `↗` arrows that translate up-right on hover; infinite horizontal marquee with lime ★ separators; giant low-opacity watermark text behind pricing cards.
- Motion (Framer Motion): staggered `whileInView` entrances (`viewport={{ once: true }}`), `AnimatePresence` section transitions, spring hover lifts (`y: -6`), image scale zooms, animated mobile hamburger drawer. Target smooth 60fps.
- Experience cards use macOS dark browser frame previews; project modal has desktop/mobile toggle, neon tech pills, launch + copy-URL buttons.
- Fully mobile-responsive throughout.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + Framer Motion + lucide-react; `@/` path alias. No extra UI/icon packages.
- **No phone number or WhatsApp anywhere on the site.**
- Contact: Instagram `https://instagram.com/simply.ad1`; orders: Fiverr gig `https://www.fiverr.com/vd1_0076/design-and-build-a-modern-responsive-website`.
- Experience page starts with an **empty array** — no dummy projects; owner uploads builds one by one.
- **Owner portal is PIN-protected** (PIN stored/computed in code, never committed in plain form in memory); lock icon in navbar opens it. Portal supports: add/edit/delete projects, drag-and-drop base64 image upload *and* image URL input with instant preview, tech tags, Public/Client-Only visibility toggle, and one-click "Copy Client Pitch" DM generator (mentions project link, $80 start, Instagram, Fiverr — no phone).
- Projects persist in `localStorage`.
- Build and typecheck pass as of last turn.

## Open questions & assumptions

- Fonts: one of Anton/Oswald/Bebas Neue chosen for display — confirm preferred face.
- Base64 images in `localStorage` may hit quota with large uploads; may need compression or migration to URL-only later.
- Client-Only visibility implies a shareable/private view mechanism not yet defined — currently just hides from public gallery; clarify desired behavior.
- Owner PIN is client-side only (no real auth); acceptable for personal site but not secure against inspection.