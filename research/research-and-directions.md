# Bobby portfolio: research findings and three directions

## 1. Pinterest reference (board "Video website design", 4 pins)
All 4 pins are **desktop screen recordings**. None shows mobile behaviour, so the mobile versions below are my own adaptation, not a copy.

| Pin | What it shows | What we take |
|-----|---------------|--------------|
| Julio Caggiano (0:05) | White page; one artwork centred; the previous/next pieces peek in at the top and bottom; tiny corner labels | One-at-a-time vertical stack with peeking neighbours (Direction 02) |
| Motto (0:15) | Starts as a scattered collage, then switches to a huge grey list of client names; the hovered name goes black and a small preview appears on the right; floating Grid/Explore/List switch | Giant name list with an active row and a linked preview (Direction 01) |
| David William Baum (0:10) | Hundreds of small images scattered on white; one enlarges as you move; category counters "Still life / Fashion / Landscape" with superscript numbers | Scattered floating media + category counts (Direction 03) |
| VFX studio (0:06) | Black page, big "VFX" wordmark, grid of 16:9 thumbnails with superscript-count filters; hover enlarges one | Dark index mood + superscript counts (Directions 01 & 03) |

Common language: tiny monospace/grotesk UI labels, one oversized display element, media as the only colour, and a single obvious interaction per screen.

## 2. Bobby (Instagram @bobby._69)
- **Abhinav Shripati**, "Artist". Bio: *No copies, just myself.* Building **@mycontentcrafters** (a creative media agency account). YouTube channel linked.
- His own grid is 16 posts, mostly photos of him: travel, a bike (TVS Apache RTX 300 reel), festive portraits. It shows his eye for warm, golden-hour colour, but it isn't client work.
- His **Reposts** (76) are where the work is: Navi Mumbai/Vashi hospitality (Royal Oak Brewery, Tsubaki, Tales of Tavern, Tipsy Bro, Ringout), fashion (Meera Vesh, Melvin Louis), sport (HYROX athlete Arushi Chawla, UNBND Run Club), stays (Sai Mitra Villa), and agency BTS.
- **Visual signature, seen across the clips:** warm tungsten and sodium light, deep shadows, neon magenta/red club light, shallow depth of field, handheld energy, vertical 9:16 throughout, burnt-in captions on the talking pieces, quick cuts on the music.
- **Proposed creative identity:** *"Bobby shoots the city after dark."* Hospitality and nightlife reels with a real eye for light, plus fashion and sport. Vertical-first, made for phones. Voice: plain, confident, a bit cheeky. No awards, clients or numbers are claimed beyond what's visible.

## 3. Three directions (working previews at /preview)
| | 01 Index | 02 Gallery | 03 Night Shift |
|---|---|---|---|
| Concept | A credits roll: the list of work *is* the site | A quiet room: one film per wall | The after-dark one: films float like a contact sheet at a party |
| Type | Archivo, condensed width axis (display) + IBM Plex Mono | Instrument Serif (display, italic accents) + IBM Plex Mono | Big Shoulders (signage-style display) + IBM Plex Mono |
| Colour | #0c0b09 black, #ece6da bone, #f2a33a tungsten amber | #efece6 paper, #161513 ink, #c8321b REC red | #070708 black, #ffa31a sodium amber, #ff3d8b neon magenta |
| Home | Full-bleed hero film + giant "BOBBY" | Serif statement; frame No. 01 peeks in below | Scatter of 8 muted films drifting at different speeds + 4-line headline |
| Video | Row at mid-screen = active; its film plays behind the list (phone) or in a sticky true-ratio frame (desktop) | Framed true-ratio film per screen, placard under it, snap-centred | 2-column staggered reel; the tile at mid-screen grows and plays; filter chips with counts |
| Nav | Bar: Work / About / Contact (Contact only below 420 px) | Bar: Bobby • 02/08 counter • Index sheet (thumbnail grid) | Bar: BOBBY • live REC timecode • Book |
| Scroll | Long list; name widens when active; description slides open | Slow, one frame at a time; scroll-snap proximity | Parallax scatter, sticky chips, staggered reveals |
| Mobile | Thumb scrolls a list; tap a name to play | Feels like reels, but framed and calm | Chips are a sideways scroller; tiles are big tap targets |
| Animation | Hero word rises in; rows cross-fade film behind | Sheet slides up; frames lift on hover (desktop only) | Tiles pop in; scatter parallax; REC blink |

Shared by all three: a full-screen player (true aspect, sound on tap, swipe or arrows for next/previous, scrub bar, Esc/X); muted 6 s loops inline (full file only in the player); posters; lazy loading via IntersectionObserver; reduced-motion and data-saver respected (posters only, no autoplay); 44–48 px touch targets.
