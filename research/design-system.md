# Bobby — design system (locked)

Approved 13 Dec 2026: **Direction 04, Index × Night Shift**, with the infinite film-canvas hero.
Source of truth in code: `components/site/Site.tsx`, `components/site/HeroCanvas.tsx`, `components/site/site.css`, `components/Theater.tsx`.
The homepage `/` and the approval preview `/preview/direction-04` render the same component.
**Don't redesign without asking the user.**

## Colour (all on #070708, WCAG measured)
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--bg` | #070708 | page | — |
| `--fg` | #f4f1ea | body text, wordmark | 17.9:1 |
| `--mute` | #9a968e | labels, secondary | 6.8:1 |
| `--amber` | #ffa31a | sodium light: numbers, CTA fill, kickers | 10.1:1 (black on amber 10.5:1) |
| `--neon` | #ff3d8b | live row, accent words, player progress | 6.0:1 |
| REC red | #ff2a2a | blinking REC dot only (decorative) | — |
Inactive list rows: `--fg` at 50% ≈ 4.5:1 on 44 px+ display type (large-text bar 3:1).

## Type
- **Display:** Archivo, width axis. Condensed 62% at rest, 75% when a row is live. Weight 800–900, uppercase, line-height 0.78–0.9.
  - Wordmark: `clamp(120px, 38vw, 380px)`
  - List titles: `clamp(44px, 13.5vw, 132px)`; desktop `clamp(56px, 7.4vw, 132px)`
- **UI / body:** IBM Plex Mono 400/500, 12–15 px, uppercase + 0.06–0.1em tracking for labels.
- Both are self-hosted at build by `next/font`, so there are no third-party font requests at runtime.

## Layout
- Mobile first. Side padding `--pad: clamp(16px, 4.5vw, 40px)`. Touch targets 44–56 px.
- **Desktop (≥ 900 px):** list takes 62vw; the live film sits in a sticky 9:16 frame (76vh tall) on the right with a soft neon glow.
- Every video keeps its true aspect: `object-fit: contain` in the player; inline previews use 9:16 sources only.

## Motion
| Element | Spec |
|---|---|
| Hero canvas | Endless wrapping 2D field of the 8 films. Idle drift ≈ −21, −13 px/s. Drag/swipe pans; release velocity smoothed and capped at 28 px/frame, then decays ×0.94/frame. Depth factor 0.6–1.0 per tile (pan speed + brightness). Cursor drift ±20/±15 px eased 0.06. Page scroll pans ×0.6. World = viewport + largest tile + 40 px, so a film never shows twice on screen. |
| Touch | Axis lock after 8 px: sideways = pan canvas, vertical = page scroll (`touch-action: pan-y`). A tap (< 8 px) opens the film; a drag never does. |
| Wordmark | Rises from 30% with a clip reveal, 1.1 s, cubic-bezier(.2,.7,.2,1). |
| Index list | Row crossing the middle 4% band goes live: width 62→75%, colour → neon with glow, description opens (0.45 s), its 6 s loop cross-fades in behind (0.6 s). |
| Reveals | `[data-reveal]`: fade + 24 px rise, 0.8 s, once. |
| Player | Fade in 0.35 s; next/previous slides ±6% in 0.45 s; swipe up/down > 60 px or arrow keys. |
| REC | Timecode at 25 fps; dot blinks at 1 Hz. |
| Reduced motion / data saver | No autoplay, drift, inertia or reveals; posters only; canvas still draggable. |

## Video pipeline
- Full files: `public/videos/project-0X-*.mp4`. These load only in the player, with sound on tap.
- Inline loops: `public/videos/loops/*-loop.mp4`, 6 s, 540 px, silent, faststart (0.24–1.2 MB).
- Hero/Melvin loop: `hero-melvin-portrait.mp4` (720 px).
- Posters: `public/images/thumbnails/*.jpg`, hand-picked frames, 720 px.
- Lazy: `preload="none"`. A src is set only when the element is on screen (IntersectionObserver); off-screen videos pause.

## Content rules
Facts only from Instagram captions/bio or what's visible in the clip. No invented clients, awards or numbers. Credit line per film: role · client handle · category.

## Before launch
1. Replace the Instagram re-encodes with Bobby's original exports (same filenames), then regenerate the loops.
2. Flip `robots` in `app/layout.tsx` and `public/robots.txt` to allow indexing.
3. Optional: a custom domain, a contact email if Bobby wants one public.
