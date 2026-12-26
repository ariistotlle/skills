---
name: realism-upgrade
description: Upgrade an existing 3D scene, WebGL/three.js app or game renderer toward photorealism in six ordered passes, without breaking gameplay, geometry bounds or the frame-rate budget.
---

# Realistic 3D and game visual upgrade

For a scene, app or game that already runs and should look more real. "Make it realistic" is not a plan: turn it into the six passes below and apply them in order. For a new scene, start with the playbook in `../../GUIDE.md`.

## Before the first pass

1. **Set the budget.** Use the project's own target frame rate and devices. If it has none, propose one (for example 60 fps on desktop, 30 on a mid-range phone) and say so.
2. **Record a baseline:** screenshots from 3 or 4 fixed camera positions, frame time, draw calls and triangles. Every pass is compared with these.
3. **List what must not change:** gameplay, controls, collision shapes, object positions and geometry bounds. Visual meshes may change; colliders stay as they are.
4. **Check the engine and version.** The notes below are for three.js. In another engine, keep the passes and use its own equivalents.
5. **Put each pass behind a setting** from the start, so it can be switched off or lowered.

After each pass: take the same screenshots, measure again, and play the affected part. Fix or lower a pass that breaks the budget before starting the next.

## The six passes, in order

### 1. Procedural instancing

- Replace repeated props, buildings, foliage, barriers, lamps and traffic with GPU instances: `InstancedMesh` for one shape repeated, `BatchedMesh` for different shapes sharing a material. Indirect draw buffers need `WebGPURenderer`.
- Vary each copy from a fixed seed: small scale jitter, slight rotation and offset, a colour or seed attribute. Thousands of copies should show no visible tiling. Keep gameplay objects exactly where they were.
- An `InstancedMesh` is culled as one object. Split large worlds into area chunks so off-screen areas are skipped, and recompute the bounding sphere after moving instances.

### 2. PBR textures and surface wear

- Replace flat materials with calibrated PBR maps: base colour, normal or bump, roughness, metalness, ambient occlusion. Base colour is sRGB; every other map is linear data.
- Layer fine detail and wear that fits the surface: brick and mortar joints, road aggregate, rust, edge scratches, grime masks. Use triplanar or UV-scaled detail maps so close-ups hold up.
- Put wear where it would happen: edges, joints, under drips, along tyre tracks. Not evenly everywhere.
- Share materials and pack maps into texture atlases or arrays. A unique material per object undoes pass 1.

### 3. Planar reflections for wet and glossy surfaces

- Use a planar pass for the one or two flat surfaces that matter (wet road, calm water), and reflection probes or screen-space reflections for glass and the rest.
- Modulate reflection strength by the roughness map and by view-angle Fresnel, with a puddle mask, so wet patches read as puddles and not as one uniform mirror. The stock three.js `Reflector` is a perfect mirror: it needs a custom shader for this.
- A planar pass draws the scene again. Render it at half size or less, exclude small props with layers, and skip it when the surface is off screen.

### 4. Emissive bloom

- Separate the emissive parts: signs, headlights, taillights, windows, neon and HUD accents. Give them HDR intensity above the bloom threshold, and keep lit surfaces below it.
- Use a mip-chain or separable Gaussian bloom with soft falloff (`UnrealBloomPass` is mip-based) on a half-float target. Clamp very bright pixels first, so fireflies don't flash.
- Keep HUD text itself out of the bloom so it stays readable.

### 5. Volumetric lighting

- Add atmospheric scattering tied to real sources: key streetlights, beacons, low sun. Options from cheap to costly: height fog, camera-facing or cone light volumes with soft depth fade, depth-aware ray-marched fog at half resolution, froxel fog.
- Keep density low near the camera. Silhouettes, obstacles and contrast must stay readable at speed.

### 6. Colour grading and finishing

- Render in linear space, then tone map once with ACES or AgX. Two tone-mapping steps in one chain is a common bug.
- Apply one grade over everything: shadow, midtone and highlight balance, a contrast curve, a subtle vignette. Film grain and chromatic aberration are optional and minimal.
- In three.js the order is: scene, ambient occlusion, volumetrics, bloom, `OutputPass` (tone mapping and sRGB), then the display-space grade or LUT.

## Quality presets

Ship low, medium and high, and let the user switch while it runs. Starting values, to be tuned to the measured budget:

| Pass | Low | Medium | High |
| --- | --- | --- | --- |
| Instancing | on, fewer decorative copies | on | on, full density |
| PBR and wear | base maps, 512 px | detail maps, 1024 px | detail and wear masks, up to 2048 px |
| Reflections | environment map only | planar at quarter size | planar at half size, plus probes or SSR |
| Bloom | off or quarter size | half size | full chain |
| Volumetrics | height fog | light cones | half-resolution ray-marched fog |
| Grade | tone mapping and grade | plus vignette | plus optional grain |

Gameplay objects never change between presets, only decoration and effects. Tone mapping stays on in all three so the game keeps one look.

## Verification checklist

- [ ] Each of the six passes is implemented, or stubbed with a clear fallback and a quality toggle. State which. A pass the scene has no use for (reflections with no glossy surface) is listed as skipped, with the reason.
- [ ] Draw calls, triangles and frame time are reported before and after, with the effect of instancing and of the planar pass shown separately.
- [ ] Low, medium and high presets work and were each measured.
- [ ] Gameplay, collisions, positions and bounds are unchanged.
- [ ] Before and after screenshots from the same cameras were looked at, including one in motion.

`renderer.info` resets on every render call, so with post-processing or a planar pass it shows only the last one. To count a whole frame:

```js
renderer.info.autoReset = false;
// each frame:
renderer.info.reset();
composer.render();
const { calls, triangles } = renderer.info.render;
```

Measure frame time on a real GPU. A headless software renderer is fine for screenshots and draw calls, but its frame rate means nothing. If no real device was available, say so.

## Hand back

The upgraded project, the before and after table, what each preset turns on, and any pass that was stubbed or skipped.
