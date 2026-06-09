# ELITE THEATRE PORTFOLIO WEBSITE — Strategy, Architecture & Build Record
**For:** Roshan Amar Ujala · **Status:** working site built (`WEBSITE/index.html`) · evidence-based, extensible, responsive.

---

## 1. MASTER STRATEGY (the 5 questions the site answers)
| Question | How the site answers it |
|---|---|
| **Who I am** | Hero + About: "theatre as a civic and universal language"; Director · Performer · Playwright; the two anchors (National Youth Icon Award, JNU Drama Club Convenor). |
| **What I've done** | Interactive Journey timeline + filterable Productions grid + Poster Archive. |
| **Why it matters** | "Theatre for Society" section: ministry/WWF/UN-day/G20 commissions = theatre with civic impact. |
| **What makes me different** | The rare director + performer + playwright + scholar + cultural-leader combination, backed by a national award and a documentary archive. |
| **Where I'm going** | "Vision" section: the India–Russia Theatre Bridge. |

**Positioning line (used throughout):** *"A young Indian theatre-maker turning the stage into a civic and universal language."*

## 2. INFORMATION ARCHITECTURE (as built — single-page, anchored)
`Home (hero+video)` → `About` → `Theatre Journey (timeline)` → `Productions (filterable)` → `Theatre for Society` → `Poster Archive` → `Verified Credentials` → `Vision (India–Russia)` → `Contact`.
*Rationale:* a single immersive scroll outperforms a deep multi-page site for a personal brand — visitors grasp the whole arc in 60 seconds, while the timeline + grid + poster archive give depth on demand. Each can later graduate to its own page (e.g., `/productions/khol-do`) as content grows — the `events.js` data model already supports per-event detail pages.

## 3. THEATRE JOURNEY MAP (timeline spine — evidence-based)
2017–20 Founder/Secretary, **Rangshala Dramatics Society**, BHU → 2018 **Tughlaq/Zihaad** (AIU) → 2019 **Sakharam Binder** (AIU, LNMU) → 2020 **Thank You Mr Glad** + **NSD Theatre Appreciation** → 2022 first **Govt-commissioned street theatre** (NCB/Health/NIEPA) → 2023 **Convenor, JNU Drama Club** + **G20 Delhi Police training** → 2024 **Samvaad @ India Gate (WWF)** + **Khol Do** → 2025 **National Youth Icon Award** + **Gagan Damama Bajyo** + **Ek Kadam 9-venue tour** → 2024+ **Screen (Barah X Barah, Summer of 77)** → 2026 **Bayen** + national **jury** roles.
*Turning points flagged as milestones (accent dots): Rangshala founding, NSD, Convenorship, Khol Do, the Award.*

## 4. CONTENT MAP & EVENT DATABASE
The site is **data-driven** from `assets/data/events.js`:
- `JOURNEY[]` — 15 curated timeline milestones (date, role, org, significance, outcome, media).
- `PRODUCTIONS[]` — 14 works across Direction / Street / Skit / Mime / Screen (filterable grid; each is a mini case study: playwright, role, venue, year, note).
- `POSTERS[]` — featured + catalogued posters (43 exist as PDFs in the archive).
Adding an event = appending one object. Each can carry `media.images[]` / `media.poster` paths.

## 5. POSTER ARCHIVE (Step 9)
Source of truth: `ROSHAN AMAR UJALA/Scanned Documents/ECA Certificates/Theatre/Posters/` — **43 posters (PDF)**, already numbered chronologically. The site shows featured posters as images and lists the rest as "on file" until exported. **Action:** export those PDFs to JPG/PNG into `media/posters/` and add to the `POSTERS[]` array for the full curated-exhibition wall (lightbox + filtering already coded).

## 6. CERTIFICATE / CREDENTIAL VERIFICATION (Step 10)
Source: `…/ECA Certificates/Theatre/` — analysed and mapped:
| Credential | File evidence | Site placement |
|---|---|---|
| National Youth Icon Award 2025 | `Miscellaneous/07. National Youth Icon Award 2025…` | Credentials · Award |
| NSD Theatre Appreciation | `Miscellaneous/06. Theatre Appreciation Course-2020 (NSD)` | Credentials · Training |
| Rangshala Founder & Secretary | `Miscellaneous/01–02 …Founder/Appointment` | Credentials · Leadership |
| AIU Youth Festivals 2018/2019 | `Miscellaneous/03–04` + Short Plays LORs (Tughlaq, Sakharam, Zihaad) | Credentials · Festivals |
| Govt/WWF commissions | `Honorarium Receipts/01–11`, `Invitations/…` | Credentials · Commissions |
| Jury roles | `Jury/…` thank-you letters + invitations | Credentials · Jury |
Each certificate functions as **evidence for a specific claim**, not a loose upload. (Scans can be linked/lightboxed per credential when exported to image.)

## 7. UX / UI DESIGN SYSTEM (Step 13)
- **Palette:** ink `#1a1614`, cream `#fbf8f3/#f1e9dc`, theatre-curtain accent `#8a1f2b`, gold `#b08d57/#c9a96a`, black-box dark `#140f0e`.
- **Type:** display *Cormorant Garamond* (serif, theatrical, timeless); body *Inter* (clean, legible). Large editorial headings, generous whitespace.
- **Motion:** scroll-reveal, count-up stats, animated timeline dots, hover lifts, silent autoplay hero video, lightbox. `prefers-reduced-motion` respected.
- **Feel:** museum/exhibition meets premium documentary — minimal yet expressive, "timeless not trendy."

## 8. WIREFRAME (built layout)
```
[ FIXED NAV — blends on hero, solid on scroll ]
[ HERO: full-bleed video/still · veil · NAME (serif) · positioning · award+club · CTA ]
[ ABOUT: 2-col — statement | bio + 4 count-up stats ]
[ TIMELINE: centre spine, alternating cards, gold/accent dots, embedded thumbs → lightbox ]
[ PRODUCTIONS: filter pills + 3-col cards (image or gradient placeholder) ]
[ THEATRE FOR SOCIETY: text + India Gate image (impact framing) ]
[ POSTER ARCHIVE (dark): 5-col exhibition wall → lightbox ]
[ CREDENTIALS: 6 evidence cards ]
[ VISION (dark): India–Russia Bridge + pull-quote ]
[ CONTACT + footer ]
[ LIGHTBOX overlay ]
```

## 9. SEO BLUEPRINT (Steps 14–15)
- **Title/desc/keywords**, canonical, **Open Graph** + Twitter card, and **JSON-LD `Person`** schema (jobTitle, award, sameAs, knowsAbout) — all in `index.html`.
- Target queries: *theatre portfolio, actor/performer portfolio, theatre practitioner/educator/leader, theatre workshop facilitator, voice artist, theatre researcher, Roshan Amar Ujala.*
- Semantic headings, alt text on images, lazy-loading, fast (no framework). **To do at launch:** custom domain (roshanamarujala.com), `sitemap.xml`, `robots.txt`, real OG image (1200×630), Google Search Console.

## 10. PERFORMANCE & ACCESSIBILITY
Vanilla HTML/CSS/JS (no build step, no dependencies) → fast. Lazy-loaded images, system-friendly fonts. Keyboard-closable lightbox, reduced-motion support, semantic landmarks, colour-contrast-aware. **Next:** compress large source photos (the India Gate JPG is ~6 MB — resize to ~1600px/≤400 KB before publishing).

## 11. IMPLEMENTATION ROADMAP
1. **Now (done):** working site, design system, timeline, productions, posters (featured), credentials, SEO scaffold.
2. **Asset pass (you):** provide media in batches (see `MEDIA_REQUEST_AND_AUDIT.md`) → drop into `/media`, extend `events.js`.
3. **Showreel:** add `media/video/showreel.mp4` (and use the 2-min self-intro video as a seed).
4. **Poster export:** PDFs → images for the full archive wall.
5. **Polish:** image compression, real OG image, favicon.
6. **Launch:** deploy (Netlify / GitHub Pages / Vercel — drag-and-drop the `WEBSITE` folder), connect roshanamarujala.com, submit sitemap.

## 12. LAUNCH CHECKLIST
- [ ] Showreel added (or hero still confirmed) · [ ] Poster archive exported · [ ] All hero/production images compressed
- [ ] Real headshot in About · [ ] OG image 1200×630 · [ ] favicon · [ ] domain + HTTPS
- [ ] sitemap.xml + robots.txt · [ ] Search Console · [ ] mobile + Lighthouse pass · [ ] all links/emails verified

## How to preview locally
Open `WEBSITE/index.html` in any browser (double-click). For full features run a tiny server:
`cd WEBSITE && python3 -m http.server 8080` → visit `http://localhost:8080`.
