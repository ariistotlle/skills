---
name: fly-camera
description: Turn a phrase into a short 3D film where a camera flies across a dark control panel and lands on lit word plates one beat at a time, rendered from code to MP4 (9:16, 16:9 or 1:1) with no Blender. For Reels, Shorts, hooks, title cards and CTAs.
---

# Fly camera

A dark metal control panel covered in word plates. The camera parks on one group of plates and pans or pushes while the words switch on left to right with a flicker, then it whips to the next group with a bank and an arc. It moves like a handheld camera: it sways, trembles slightly and kicks on each landing. Hero words glow big, and small red tag plates (OFF and similar) sit beside toggle switches. Everything is three.js drawn from code: no model files, no Blender.

## Files

| Path | What it is |
| --- | --- |
| `assets/template/index.html` | The scene, camera path, lighting, bloom and timeline. Don't edit it for a normal film. |
| `assets/template/config.js` | **The only file you edit**: beats, words, timing, colours, caption. |
| `assets/template/three-kit.min.js` | three.js 0.170 plus RoundedBox, bloom, ambient occlusion, bokeh, OrbitControls, RectAreaLight support and RoomEnvironment, bundled so the page runs offline. The same bundle as the pack's `assets/starter/`. |
| `assets/template/fonts/` | Oswald (OFL), drawn onto the plates. |
| `scripts/render.sh` | Serves the folder and records it frame-exact with the sibling `frame-capture` workflow. |

## Steps

1. **Write the script as beats.** One beat is one camera stop of 1–5 words. Read it aloud: each beat should land as its own thought. Put the punchline on a `hero` beat. Use `tag: "OFF"` for "turning something off" beats. Keep 4–7 beats for a 10–15 s Reel.
2. **Copy the template** to a working folder (`cp -R assets/template /tmp/film`). Never edit the skill's own copy.
3. **Edit `config.js`**: `beats` (words, `style: "row" | "hero"`, `light: "warm" | "cyan" | "red" | "white"`, optional `tag`), `hold` (seconds parked per beat, default 1.5), `travel` (flight time, default 0.8), the colours, and an optional `caption` overlay.
   - Long rows wrap onto extra lines on portrait frames. On a phone, more than about 3 short words per line gets small. Or keep them on one line with `pan: "read"`.
   - **Panning** (`pan` per beat, or `"auto"`): `left` / `right` / `up` / `down` truck the camera across the bay (`panAmount` sets how far); `read` frames tight and pans along one long row, lighting each word as it passes (good for sentences, gets 1.8× hold); `push` is a straight push-in (default on hero words); `none` locks off. Auto alternates right/left, which reads as one continuous flowing move.
   - **Handheld shake**: `shake` 0–2 (0 tripod, 0.5 steady hands, 1 handheld, 2 restless). The camera sways slowly, trembles slightly, shakes more mid-flight and kicks just after each landing, then settles. It is seeded noise, not random per frame, so every render of the film shakes the same way. Preview a level without editing the file: `index.html?shake=2&t=3`.
   - **Surface**: `texture` 0–2 scales scratches, smudges, paint grain, worn plate edges, brushed metal and the perforated grille in each bay (all procedural, no image files). `antialias` sets MSAA samples (default 8) on the post-processing target, so edges stay clean through the bloom.
   - Words are uppercase by design. Latin script only: the bundled font has no Arabic. For Arabic, add an Arabic OFL font to `fonts/`, add an `@font-face` for it, and change `"Oswald"` in `index.html`.
4. **Check stills before rendering.** Open `index.html?t=SECONDS` (served, not file://) to freeze any moment. Check a landing on each beat and one mid-flight.
5. **Render.**
   ```bash
   bash scripts/render.sh /tmp/film out.mp4            # 1080x1920, 60 fps
   bash scripts/render.sh /tmp/film out.mp4 30 960x540 2   # 1920x1080, 30 fps
   ```
   Needs Python 3 with `playwright` (Chromium installed) and ffmpeg. With no GPU, expect about 2 s per frame at 1080x1920 with `antialias: 8` (a 12 s film at 30 fps takes about 12 minutes). For drafts pass a low frame rate (third argument, e.g. `8`) or render `540x960` at dpr `1`.
6. **Look at the result.** Make a contact sheet (`ffmpeg -i out.mp4 -vf "fps=1.5,scale=200:-1,tile=8x2" -frames:v 1 sheet.png`) and check that every beat is readable, nothing clips, and the end fades clean.
7. **Optional finishing**: motion trails on the whips with `ffmpeg -i out.mp4 -vf tmix=frames=3 out-blur.mp4`. Add music and sound effects in an editor, timed to the beat starts (`0.2 + n × (hold + travel)`).

## Tuning

- **Too much glow / unreadable**: lower `emissiveIntensity` in `frame()` or the bloom strength (`UnrealBloomPass(..., 0.5, 0.35, 0.82)`: strength, radius, threshold).
- **Pan too big or small**: `panAmount` (0.15 subtle, 0.5 big sweep). For `read`, `readWidth` sets how many words fit in the frame.
- **Edges/text shimmer while moving**: keep `antialias: 8`. Plate corners use 8 bevel segments and screws use 48-segment domes, so silhouettes stay round up close.
- **Shake too strong or too weak**: `shake`. At 1 the frame drifts up to about 6% of its width at the strongest moment (just after a landing); keep words clear of the frame edge at 2. The amounts live in `handheld()` in `index.html` (sway in degrees, tremor, landing kick).
- **Flights too tame**: raise the arc (`* 0.18`) or roll (`0.22`) in `frame()`. **Too fast**: raise `travel` in `config.js`.
- **Different layout**: beats zig-zag down the panel from a fixed seed (`seed = 7`). Change the seed for a new arrangement.

## Rules

- Don't copy another creator's exact script, handle or end card. Write the user's own words.
- Don't claim a render was checked unless you looked at frames from it.
