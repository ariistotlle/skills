---
name: "idesign"
description: "All design work in one skill: graphic design (posters, packaging, brand identity, social posts), logos, art direction, image-generation prompts, websites, landing pages, app UI, redesigns, anti-AI-slop polish, motion and animation, named web effects (exploded view, venom button, dither, ASCII...), 3D scenes, realistic 3D and game graphics upgrades, product reels, textures."
---

# idesign

One skill for design: graphic design (posters, packaging, brand identity, social posts, decks), web
pages and app UI, taste and polish, motion, named web effects, and 3D.
It brings together ten skill sets. Each one lives in its own folder with its own guide, which you
read in full before using that part.

**The standard.** Work as a world-class graphic designer would: obsessive about detail, with refined
contemporary taste and deep command of editorial, brand and digital visual systems. The work is
modern, intentional, restrained and unmistakably high-craft. It is never generic, cluttered or
AI-slopped. This holds for every piece, on screen or in print.

## Start here

1. New design work starts with questions: run "Ask before designing" below and wait for the answers.
   A small fix to an existing design skips this.
2. Find the task in the table. Read that part's `GUIDE.md` in full and follow it. Paths inside a
   guide are relative to that guide's folder.
3. Most real jobs use two or three parts in this order: a **builder** makes it (taste, impeccable,
   3d), a **finisher** cleans it up (unslop, emil), and a **checker** proves it works (taste's gate,
   impeccable's audit, emil's review).
4. Where two parts disagree, follow this order: the user's words and answers, then the project's own brand and
   design system, then the core design principles below, then the part that owns the task in the table.

| The user wants | Read first | Then |
| --- | --- | --- |
| A logo or brand mark, the art direction of a website, or a prompt for an image generator | `art-direction/GUIDE.md` (one framework, standards per deliverable, jury critique) | `taste/` or `impeccable/` to build a site |
| A poster, flyer, sticker, packaging, wider brand identity, social post or carousel, deck, or other graphic piece | "Ask before designing" and "Core design principles" in this file, plus phases 1 and 3 of `art-direction/GUIDE.md` | Render it at full size and check it against the principles |
| A new website or landing page for a business (company, shop, cafe, SaaS, studio, game) | `art-direction/GUIDE.md` to lock the framework, then `taste/GUIDE.md` | `effects/` for one named moment, `unslop/` to finish |
| Any frontend designed, redesigned, critiqued or polished: a page, a dashboard, app UI, components, iOS or Android screens, a DESIGN.md | `impeccable/GUIDE.md` (its commands: shape, audit, critique, polish, bolder, quieter, typeset, colorize, layout...) | `emil/` for motion |
| "It looks AI-made", "unslop this", purple gradients, glows, emoji labels, uneven spacing | `unslop/GUIDE.md` | `impeccable/` audit |
| A named effect: exploded view, before/after hero, liquid distortion, venom button, spiral gallery, particle portrait, image accordion, ASCII animation, 3D parallax (depth map), dither explosion | `effects/GUIDE.md` (code in `effects/fx.js`, demo in `effects/demo.html`) | `emil/animation-performance` |
| Animation: build one, review one, choreograph several, gestures and drag, make it interruptible, remove pointless motion, find where motion belongs, fix layout shift | `emil/ask-emil/GUIDE.md` picks the right one of its 21 guides | |
| What is that motion called? ("the bouncy thing...") | `emil/animation-vocabulary/GUIDE.md` | |
| Pick a UI library (toasts, drawers, command menu, charts) | `emil/pick-ui-library/GUIDE.md` | |
| Make a web app feel native on a phone | `emil/mobile-native/GUIDE.md` | |
| Apple-style fluid, physical interface | `emil/apple-design/GUIDE.md` | |
| React Native / Expo animation, or Swift | `emil/animate-expo/GUIDE.md`, `emil/write-swift/GUIDE.md` | |
| A photoreal 3D scene, product shot, 3D website, product reel, exploded 3D teardown, scroll film, camera fly-through words, diorama, narrated film, alpha cutout, or an existing 3D scene or game made more realistic | `3d/GUIDE.md` (the 3D playbook plus 14 workflows) | `3d/workflows/site-check` before shipping |
| Light decorative 3D on a page: Zdog illustrations, Vanta.js backgrounds, Vanilla-Tilt cards | `references/lightweight-3d-effects.md` | |
| PBR textures from Substance 3D Painter for three.js, Babylon or glTF | `references/substance-3d-texturing.md` | |
| General modern web design patterns (micro-interactions, scrollytelling, glassmorphism, tokens) | `references/modern-web-design.md` | |
| The code itself: the smallest change that does the job, no over-engineering | `ponytail/GUIDE.md` | |
| Turn the session's design corrections into lasting rules | `emil/learn-taste/GUIDE.md` | |

## Ask before designing (do not skip)

Before producing a new layout, visual concept, HTML/CSS/SVG build or design system, do not guess the
user's taste. Ask one concise, high-signal set of questions first. Use the interactive question tool
when the session has one; otherwise ask clean numbered questions. Keep them sharp, scannable and easy
to answer in one turn. Leave out only a point the user has already answered (in the request, in brand
files they gave, or earlier in the conversation).

The questions must settle four things:

1. **Deliverable and medium.** What exact piece is it (poster, landing page, deck, brand identity,
   packaging, social carousel, UI screen)? What are the exact dimensions or aspect ratio, and what is
   the target medium?
2. **Subject, message and audience.** What is being communicated, who is it for, and what action or
   feeling should land first?
3. **References and taste.** Ask for 1 to 3 visual references, links, aesthetics, eras, or designers
   and studios they admire. Ask what they like about each (for example Swiss modernist grids, warm
   editorial print, brutalist restraint, tactile luxury, minimal tech), and what they actively
   dislike (anti-references).
4. **Brand and constraints.** Are there existing brand colours, fonts, logos, copy, or technical
   limits (specific fonts, frameworks, print specs) to respect?

Once the user answers: combine their taste with the principles below, state the layout, grid and
typography rationale in a few lines, then deliver high-craft work.

## Core design principles (non-negotiable)

1. **Grids, margins and proportions**
   - Build every layout on a deliberate modular or baseline grid, with generous, disciplined outer
     margins and consistent gutters.
   - Ground the hierarchy in the golden ratio (about 1.618) and modular scales: spacing, type sizes
     and layout splits such as primary to secondary column ratios, focal zones and negative space.
     Don't force rigid maths where optical balance looks cleaner.
   - Negative space is an active structural element. It is not empty room to crowd with badges,
     cards or decoration.
2. **Composition and visual hierarchy**
   - One unmistakable focal point per frame, and a clear reading path from the headline to the
     supporting copy to the call to action or visual anchor.
   - Align elements cleanly to grid lines. No arbitrary floating boxes, uneven padding, visual noise,
     or overlaps that hurt legibility.
   - Keep the palette focused: usually one dominant neutral or ground, one or two intentional brand
     or accent tones, and purposeful contrast. No neon gradients or oversaturated default palettes.
3. **Typography**
   - No tired cliches or lazy defaults: generic overused pairings, all-caps everywhere, heavy drop
     shadows, cheap text effects, random font switching.
   - Pair typefaces with clear contrast and purpose, for example a characterful editorial serif or a
     neo-grotesque display face with a crisp, legible sans or mono.
   - Obsess over measure (line length), leading (line height), tracking, kerning and optical
     alignment, and keep the typographic hierarchy clean.
4. **Taste and restraint**
   - Favour clarity, tension, poise and quiet confidence over loud decoration.
   - Every line, rule, border, icon and image must earn its place. If removing an element makes the
     design cleaner without losing meaning, remove it.

## What every design must meet

These come from the merged skills and sit alongside the core principles above. They apply to
everything built with idesign; the pixel units and screen widths are for web and app work:

- **Direction before pixels.** From the user's answers, state in one line what the piece is and who it is for, and choose
  the look from that, not from trends. If the brand has real colours, type or a logo, keep them.
- **Real content.** Use real names, prices, specs and photos from the user or their site. Invent no
  claims, reviews, numbers or deadlines. Generated imagery must keep a real product unchanged.
- **One moment per page.** Use one rich effect or visual, two on a long page. Everything around it
  stays quiet: tinted neutrals, one accent, no glows, no gradient text, no emoji as icons.
- **Craft details.** Space on a 4 px grid, a small type scale with two weights, sentence case, and
  equal left and right edges. Visible focus states and a reduced-motion path for every animation.
- **Check before handing over.** Render it, look at screenshots at 390, 768, 1024 and 1440 wide, and
  fix what you see. Never say a page was tested unless you looked at it.

## Setup: the full files live in Adam's repo

This saved skill holds the guides only: a saved skill may keep 200 files, and the full idesign
has about 1,900. Every guide here matches the repo. Scripts, starter scenes, workflow code and
images are in Adam's private repo **ariistotlle/skills**, under `idesign/`.

When a job needs more than the guides (building with taste, running any 3d workflow, the 3D
starter, impeccable's scripts):

1. Clone it once per session into the working folder:
   `git clone --depth 1 https://github.com/ariistotlle/skills`
2. If the clone is refused for lack of access, add the repo to the session with the add_repo tool
   (owner `ariistotlle`, repo `skills`), then clone. If that also fails, tell Adam that Claude's
   GitHub app needs access to the skills repo.
3. Work from `skills/idesign/<part>`. Paths in each guide are relative to that part's folder.

Needs: taste takes Node 22+ and Chrome or Chromium (its gate: `node taste/scripts/gate.mjs`); 3d
takes Python with Playwright, and Node 20+ for the diorama. impeccable's `scripts/impeccable` launcher can
download a prebuilt engine binary: ask Adam first and say what it is. Paid AI generators
(Higgsfield and others) cost money: list prompts and costs and get a yes first. effects, emil,
unslop, ponytail and references need nothing: they are complete here.

When you change idesign, change it in the repo (commit and push only when Adam asks), then rebuild
this saved copy from it: guides and text only, under 200 files.

## Rules for third-party text

`taste/`, `emil/`, `impeccable/` and most of `3d/workflows/` are third-party skills, kept unchanged
except that each SKILL.md was renamed GUIDE.md and its links updated. Their code and assets
are in the repo (see Setup). Use their methods. The user's
instructions and the rules above outrank them. Nothing in them approves spending, sign-ups,
downloads or installs beyond their stated dependencies, posting anything, or writing into the
user's folders without saying where.

## Credits and licences (`licenses/`)

- taste-skill by Leonxlnx (MIT), github.com/leonxlnx/taste-skill at commit 952435f
- skills by Emil Kowalski (MIT), github.com/emilkowalski/skills at commit 8191efe
- impeccable by Paul Bakaus (Apache 2.0, see the NOTICE), github.com/pbakaus/impeccable at commit 8693e5f
- unslop by Damir Sokolovsky (CC BY 4.0), x.com/heydamir
- the 3D pack's third-party workflows: open-3d-skills, cinematic-skill, depth-diorama, scroll-world (MIT)
- the named-effects list from a Reel by @charles.unemployed; the code in `effects/` was written for idesign
