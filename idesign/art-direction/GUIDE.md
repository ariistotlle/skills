---
name: art-direction
description: Art direction for logos, websites and image-generation prompts - lock one design framework, build to the standard for that deliverable, then run an award-jury critique.
---

# Art direction

For logos and brand marks, websites and interactive UI, and prompts for image generators. It sits on top of idesign: run "Ask before designing" in `../SKILL.md` first, then the three phases here, then hand the build to the part that owns it.

No generic SaaS gradients, no rounded-box templates, and no vague adjectives ("modern", "sleek", "high quality") in a brief, a rationale or a prompt.

## Phase 1: lock one framework

Choose **one** framework that fits the brief and the user's references. Never mash styles at random. Say which one and why in a line.

- **Swiss / International Typographic Style:** mathematical grids, asymmetric balance, stark high-contrast palettes, grotesque or neo-grotesque sans-serifs, generous negative space.
- **Bauhaus / Constructivist:** primary geometric forms, diagonal tension, bold functional type, flat crisp planes.
- **Editorial / Neo-Brutalist:** oversized serif or display headlines, visible hairline rules, sharp 0 px corners, raw documentary photography.
- **Cultural Maximalism / Tactile Craft:** layered heritage motifs, custom script or lettering, rich pigment palettes, real print textures (halftone, risograph, deboss, paper grain).

If the user's brand or references call for something else, name that framework and its rules with the same precision. Don't reuse the last job's framework by habit.

## Phase 2: standards by deliverable

### Logos and brand marks

- **Concept over decoration.** Build the mark on one clever idea: a visual metaphor, a negative-space lockup or a geometric construction grid.
- **Scalability test.** Render it and look at it as a 16 x 16 px favicon, a one-colour black-on-white stamp and a full-bleed banner. It must read in all three.
- **Spec.** Give exact construction ratios, colour hexes (primary, secondary, paper and ink neutrals), the type pairing (display and utility) and the clear-space rule.
- Deliver vector. Keep the original proportions of any supplied logo, flag or symbol: no stretching.
- Don't build on another company's mark, and don't claim a mark is legally clear: suggest a trademark search.

### Websites and interactive UI (React, HTML, three.js)

- **Layout and rhythm.** Anchor every section to a strict 12-column grid with 35 to 45% open space or more. Change scale dramatically: monumental display type against small, crisp labels.
- **Small labels.** Use them only where they do a job (a unit, a category, an index). The uppercase 10-12 px label tracked +0.08em belongs to the Swiss and Editorial frameworks, a few per page at most. On every section it is an AI tell. Text people need to read stays at 14 px or larger with readable contrast.
- **Motion.** Deliberate easing, `cubic-bezier(0.22, 1, 0.36, 1)`, for scroll reveals, hovers and layout transitions. No bouncy gimmicks. Always a reduced-motion path. `../emil/` owns the details.
- **No placeholders.** Write specific copy in the language of the trade, using the user's real names, prices and data. Where a fact is missing, ask or mark it clearly as sample. Never invent reviews, numbers, clients or claims.
- **Surface.** Cohesive and restrained: a subtle noise overlay, crisp 1 px borders, calibrated shadows, only where the framework wants them.
- Build with `../taste/` or `../impeccable/`, finish with `../unslop/`.

### Image-generation prompts

Write as a director of photography and a printmaker, never as a buzzword list. Keep this order:

1. **Subject and composition:** exact framing (dead-centre symmetrical, low-angle three-quarter), the focal action, and the negative space kept for type.
2. **Medium and craft:** a physical medium (medium-format Kodak Portra 400, two-colour risograph print, macro studio product photography).
3. **Lighting and colour:** a named setup (hard key from upper left casting crisp shadows, cool ambient fill) and a strict palette of 2 or 3 colours.
4. **Texture and imperfections:** real surface cues (linen paper fibre, slight ink bleed, brushed anodised aluminium, natural film grain).
5. **Exclusions:** no plastic skin, no neon purple or blue glow, no cluttered background, no illegible pseudo-text. If the model has a negative-prompt field, put them there.

Set real type in the layout afterwards, not in the generated image. Describe a look by its craft, not by a living artist's name. Generators that cost credits need the user's yes first.

## Phase 3: award-jury critique

Run it silently on the rendered piece and fix every failure before handing over.

1. **Would it stand up on Awwwards, Behance or D&AD?** If it looks like a default Tailwind or Bootstrap template, or generic Midjourney output, push the type contrast, the grid tension and the material craft. Push craft, not decoration.
2. **Is the palette disciplined?** At most one dominant ground, one primary ink and one sharp accent, unless Maximalism was chosen.
3. **Can every decision be traced** to the framework, the user's answers or an idesign principle? Remove what can't.

Hand over the piece with a short **Art Direction Spec** in the reply: framework, palette, type pair, grid or camera. Four lines, not an essay. Keep it out of the design itself: no explanatory captions on the artwork or the boards unless the user asks.
