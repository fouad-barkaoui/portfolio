# Fouad Barkaoui — portfolio

**Live:** https://fouad-barkaoui.vercel.app

SOC analyst and fullstack developer from Morocco. Case studies for Casefile (SOC investigation and forensics tool), Kanz (live
product), Windows Event Families, Sentinel Ops Console, Windows Field Manual (189-command Windows troubleshooting reference), Prompt Engine (prompt quality and security scanner), Resume Studio
(offline AI resume optimizer) and ASSAS (codebase security scanner), the
security learning path, the stack in context and every way to reach me. English and Arabic (full right-to-left), dark by default with
a light theme. Stickers you can peel off and move around, sections on rounded sheets that
rise over each other as you scroll, a scribble transition on menu clicks,
scroll reveals and a moving band of roles give it some life; all of it stands
still for visitors who prefer reduced motion.

## Stack

React 18 · TypeScript (strict) · Vite · Tailwind CSS v4 · Lenis (smooth scroll) ·
lucide-react · vite-imagetools (AVIF/WebP) · self-hosted fonts via Fontsource
(Source Sans 3, Unbounded, Caveat, JetBrains Mono, IBM Plex Sans Arabic) ·
Isometric 3D drawings from [Overflow Design](https://www.overflow.design/isometric/)
(free set, self-hosted, licence in `src/assets/iso/LICENSE.md`).

The page is prerendered at build time (`scripts/prerender.mjs`), so the first
paint needs no JavaScript; React then hydrates it.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # typecheck + build + prerender into dist/
npm run preview   # serve dist/
```

## Where things live

| What | Where |
| --- | --- |
| **All words, EN + AR** (identity, bio, projects, stack, socials, "soon" panels, UI strings) | `src/content/content.ts` |
| **My story** (picture book: words in `src/content/story.ts`, paintings in `src/assets/story/`) | `src/components/Story.tsx`, styles under "Story" in `index.css`; opens from the header, the menu or a `/#story` link |
| Sections | `src/components/` (Hero, About, Projects, SecurityCorner, Stack, Closing) |
| Styles and theme tokens | `src/styles/index.css` |
| Header logo (emoji portrait) | `src/components/Avatar.tsx` |
| Portrait photo (social preview image only) | `src/assets/portrait/fouad.avif` |
| Screenshots | `src/assets/kanz/`, `src/assets/prompt/`, `src/assets/studio/`, `src/assets/assas/`, `src/assets/casefile/`, `src/assets/events/`, `src/assets/sentinel/` |
| Official "Built with" logos (drop-in) | `src/assets/logos/` — see the README there |
| Social preview image | generated at build by `scripts/og.mjs` → `public/og-image.jpg` |
| Security headers (CSP, HSTS, …) | `vercel.json` |
| 3D drawings (files, licence) | `src/assets/iso/` · component in `src/components/Sticker.tsx` |
| Scroll reveals | `src/lib/reveal.ts` (mark an element with `data-reveal="up"`, `pop`, `wipe`…) |
| Moving band of roles | `src/components/Marquee.tsx` |
| Crossing tape before Security | `src/components/Tape.tsx` (both bands share `src/lib/useScrollMarquee.ts`) |
| Section sheets (rounded sheets that rise over each other) | `src/components/Sheet.tsx`, layout in `src/App.tsx`, styles under "Sheets" in `index.css` |
| Theme switch (sunrise out of the button, nightfall back into it) | `src/lib/themeWave.ts`, icon in `src/components/ThemeIcon.tsx`, styles under "Theme switch" in `index.css` |
| Menu transition (lime scribble that covers, jumps, wipes off) | `src/lib/wipe.ts` + `src/components/Wipe.tsx`; used by the header menu and the scroll index |
| **Learning log entries** (add a day here) | `src/content/log.ts`; the ruler is `src/components/LearningLog.tsx` |
| Signature (opening) | pen strokes in `src/assets/brand/signature.json`, drawn by `vite.config.ts`, styles under "Signature" in `index.css` |
| Stack wiring map (tools ↔ projects) | `src/components/Stack.tsx` (icons by name at the top; links come from `usedIn` in `content.ts`), styles under `.wire` in `index.css` |
| Favicon | `public/favicon.svg`; `.ico` and the home-screen icon are generated from it by `scripts/og.mjs` |
| Opening (signature, count to 100%, chip and board) | markup in `index.html`, look and timing under "Opening" in `index.css`, circuit board in `src/lib/board.ts`, skip in `src/lib/opening.ts` |
| Social wall (four living tiles; words in `content.ts`) | `src/components/SocialHub.tsx`, styles under "Social wall" in `index.css` |
| Footer (contact row, the name cut off by the page edge) | `src/components/Closing.tsx`, styles under "Footer" in `index.css` |
| Menu (centred button; opens a card, or a full screen on phones) | `src/components/Header.tsx`, styles under "Header" in `index.css` |

Change content only in `content.ts`; layout never needs touching.

If you edit the small inline script in `index.html`, the build stops and tells
you the new hash to put in the CSP in `vercel.json`.

## Deploy

Hosted on Vercel (framework preset: Vite, output `dist`). `vercel --prod`
from this folder, or connect the GitHub repo for automatic deploys.

## Still open (from the brief, section 6)

- Domain / site name, and whether it links back to Kanz
- Resume PDF (the Resume tile says "Soon")
- Experience entries and Recognition (certificates, courses)
- ASSAS architecture details to publish (the current diagram is labelled as a concept)
- Smaller project cards — Hrbān, the CTI aggregation tool — each needs a yes first
- Contact form backend (currently mailto only, by design)
- Official logo files for the "Built with" row (optional: Simple Icons marks stand in until then, and MITRE ATT&CK shows a text label)
