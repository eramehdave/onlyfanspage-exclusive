# Project memory

## Product intent & audience

- Mobile-first, single-page creator profile site (creator-fan platform style, e.g. link-in-bio + feed).
- Static only: no database, login, or payment form. External payment links open in new tabs.
- Audience reaches site via shared link; must pass an 18+ age gate before viewing.
- All editable content (text, prices, links, image paths, labels, aria text) centralized in `src/config.ts`.

## Brand personality & voice

- Original branding (no real platform names/logos), but styled to closely match the OnlyFans profile UI pattern.
- Friendly, personal, social-profile tone: display name, @username, joined date, location, online status, verification badge, follower count (2,367).
- Soft feminine yet commercial aesthetic — bright, inviting, conversion-focused.

## Visual design & UX direction

- Strict palette: white #FFFFFF background, charcoal #1A1A1A/#111111 text, gray #6B7280/#8A8A8A muted text, cyan-blue #00B4FF–#00A3FF CTAs, white button text, light gray-blue #F5F7FA/#F8F9FB card/message backgrounds, #E5E7EB borders/dividers.
- Extremely clean, minimal, flat design; pill-shaped primary buttons; rounded cards with soft rounded bottom edges; generous padding and airy whitespace.
- CTAs are large, bold, high-contrast cyan ("SUBSCRIBE", "3 MONTHS") and dominate the page; consistent button hierarchy and spacing throughout.
- Rounded profile picture with thin white border; message-bubble elements with light background and soft shadow.
- Typography: clean system-UI-style sans-serif; bold headings/CTAs, regular body.
- Layout (single column, max-width 480px): 18+ gate → cover image with overlapping avatar + share button → identity row → full description → social link row → subscription card → Posts/Media tabs with config counts.
- Sticky mobile-native chrome: profile header on top, bottom navigation bar (home, posts, media, share) with working actions.
- Feed: first post open; other posts show pre-blurred images with large centered lock icon + soft overlay and "Subscribe to unlock" scrolling to subscription card. Media tab = 3-column grid.
- Images from `public/images/`: cover.jpg, avatar.jpg, open-1.jpg, locked-1.jpg…locked-8.jpg. Never reference unblurred originals. Neat placeholders when files are missing.
- Accessibility: aria labels and status messages sourced from config.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind; lucide-react icons only (no extra UI packages).
- TikTok icon unavailable in lucide-react — substituted with a supported music icon.
- Locked-post blur handled via pre-blurred image files so unblurred assets never ship; visual lock/overlay handled in CSS.
- Follower count static (2,367); no backend.
- Theme switched from earlier coral/light to the strict white + cyan palette per user request; content and interactions unchanged.
- Implementation notes: `@/` path alias maps to `src/`; global design/production-quality instructions live in `.bolt/prompt` (not restated here).

## Open questions & assumptions

- No analytics, SEO metadata, or OG-image requirements specified yet.
- Follower count and joined date are hardcoded placeholders; may need real updates later.
- Age-gate persistence (e.g., sessionStorage) undecided; currently no persistence assumed.
- Placeholder images expected to be replaced by real files in `public/images/`.
- Whether bottom-nav actions should also cover future pages/views (currently single-page profile only).