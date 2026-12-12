# Named website effects

Ten effects that an AI won't add to a page unless you name them. The list comes from a Reel by
@charles.unemployed ("10 website effects AI won't add unless you NAME them"). The code here is our own.

- `fx.js` has one function per effect. Each is plain JavaScript with no libraries, and each respects
  prefers-reduced-motion.
- `demo.html` shows all ten using pictures drawn in code. Serve the folder over HTTP to view it
  (`python3 -m http.server`), because a page opened from disk can't load modules.
- All ten were tested in headless Chrome and none threw an error. Check the real page on a phone too.

Use an effect only when it shows something true about the product. Use one per page as the moment,
two at most. Every other part of the page stays quiet (see `../unslop/GUIDE.md`).

| # | Name to ask for | What it does | Good for | Function |
|---|---|---|---|---|
| 1 | **Exploded view** | As you scroll, the product breaks into labelled parts and comes back together | Food, hardware, anything made of parts | `explodedView(track, parts)` |
| 2 | **Before/after hero** | Drag a divider across two images: a sketch and the result, old and new, raw and edited | Architecture, renovation, retouching, "with and without" | `beforeAfter(root)` |
| 3 | **Liquid distortion** | The photo ripples like water under the cursor, then settles | Fashion, music, mood brands | `liquidDistortion(img)` |
| 4 | **Venom button** | A gooey blob stretches out of the button toward the cursor and snaps back | A single strong CTA on a playful brand | `venomButton(root, btn)` |
| 5 | **Spiral gallery** | Images sit on a turning spiral around the headline instead of in a grid | Portfolios, collections, events | `spiralGallery(root, items)` |
| 6 | **Particle portrait** | A portrait becomes a 3D dot cloud that turns with the pointer and scatters under it | Personal sites, founders, tech | `particlePortrait(canvas, src)` |
| 7 | **Image accordion** | A row of photo strips; hover one and it opens while the others squeeze | Destinations, products, chapters | `imageAccordion(root)` + `ACCORDION_CSS` |
| 8 | **ASCII animation** | A video plays as moving text characters | Tech, retro, sport, editorial | `asciiAnimation(pre, video)` |
| 9 | **3D parallax** | A flat photo plus its depth map tilts like a 3D scene as the pointer moves | Portraits, magazine covers, landscapes | `depthParallax(canvas, photo, depth)` |
| 10 | **Dither explosion** | An image drawn in tiny dither dots bursts outward like light, then gathers back | Launches, events, dark hero sections | `ditherExplosion(canvas, src)` |

## How to build each one well

1. **Exploded view.** Cut the product into transparent PNG layers: from your photos, from a 3D
   model (`../3d/workflows/exploded-view`), or generated with the product unchanged. Stack the
   layers on a sticky stage inside a track 250 to 300 vh tall, and give each layer its own vector.
   Labels appear only when the parts are fully apart. Mobile: a shorter track and smaller vectors.
2. **Before/after hero.** Both images need the same size and framing. Start the divider where the
   story is, not always at 50%. The handle is a keyboard slider (arrow keys). Put the headline on
   the side that stays still.
3. **Liquid distortion.** Put the image in a frame with `overflow:hidden` and scale it to 1.04–1.06
   so the warped edge never shows. Keep the maximum strength moderate (30–40), so the photo still
   reads as itself.
4. **Venom button.** Use one per page, on the main action only. The goo layer has the button's
   colour, and the button itself goes transparent. The stretch has a limit, so it breaks off and
   snaps home. Touch devices see the plain button.
5. **Spiral gallery.** Use 10 to 16 images with the headline centred above them. Turn the spiral
   with scroll, plus a very slow drift. Phones: fewer images and a smaller radius.
6. **Particle portrait.** Use a well-lit portrait on a dark background, or cut the person out
   first. Brightness becomes depth. About 15–30k points works with Canvas 2D; for more, use WebGL
   points.
7. **Image accordion.** Use 4 to 6 strips. Pure CSS (`flex-grow`) does the motion, and the script
   adds tap and keyboard support. Put labels vertically on the closed strips. Phones: stack it
   vertically or turn it into swipe cards.
8. **ASCII animation.** Use a muted, looping, inline `<video>` as the source, with the video itself
   hidden. 80–120 columns in a monospace font, with the line height equal to the font size. Use a
   high-contrast clip (a silhouette in motion).
9. **3D parallax.** Make the depth map with a depth model (e.g. Depth Anything) or paint it, with
   white for near and black for far. Keep the strength low (0.02–0.035), or edges tear. On phones
   it follows device tilt.
10. **Dither explosion.** Use an ordered 4×4 Bayer dither and 3–5 px cells. It triggers once when
   the section is in view, and again on click from the click point. Use dark ground, warm-white
   dots and a soft glow at the burst point.

## Accessibility and performance

- Every effect has a still state under reduced motion: the image shown plainly, the parts in place.
- The canvas effects re-size to the element and cap the device pixel ratio at 2.
- Pause off-screen loops on long pages: wrap the call in an IntersectionObserver and call
  `destroy()` when the effect leaves the screen.
- Pictures you put in the effects follow the usual rules: real product photos, nothing invented.
