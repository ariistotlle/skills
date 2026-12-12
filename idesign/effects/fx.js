// idesign named effects: ten website effects, vanilla JS, no libraries.
// Each export takes a root element and options and returns { destroy() }. All respect prefers-reduced-motion.
// Demo: effects/demo.html. Recipes and when to use each: effects/GUIDE.md.
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => 1 - Math.pow(1 - t, 3);
function loop(fn) { let id = 0, on = true; const f = t => { if (!on) return; fn(t / 1000); id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); return () => { on = false; cancelAnimationFrame(id); }; }
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
// progress 0..1 of an element scrolling through a tall track (track height ~ 200-300vh, sticky child)
function scrollProgress(track) { const r = track.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); }

// 1. EXPLODED VIEW: a product made of layered part images flies apart along each part's own vector as you scroll,
// then labels with leader lines fade in. parts: [{el, dx, dy, rot, label}] positioned absolutely over each other.
export function explodedView(track, parts, { start = .15, end = .7 } = {}) {
  const stop = loop(() => {
    const p = RM() ? 1 : ease(clamp((scrollProgress(track) - start) / (end - start)));
    for (const s of parts) {
      s.el.style.transform = `translate(${s.dx * p}px, ${s.dy * p}px) rotate(${(s.rot || 0) * p}deg)`;
      if (s.label) { s.label.style.opacity = clamp((p - .75) / .25); s.label.style.transform = `translate(${s.dx * p}px, ${s.dy * p}px)`; }
    }
  });
  return { destroy: stop };
}

// 2. BEFORE / AFTER HERO: two full-bleed layers (e.g. a line drawing and the finished photo) with a draggable divider.
// root holds .ba-before, .ba-after (stacked) and .ba-handle. Keyboard: arrows move it. Starts with a short demo sweep.
export function beforeAfter(root, { start = .5 } = {}) {
  const after = root.querySelector('.ba-after'), handle = root.querySelector('.ba-handle');
  let x = start, drag = false;
  const set = v => { x = clamp(v); after.style.clipPath = `inset(0 0 0 ${x * 100}%)`; handle.style.left = x * 100 + '%'; handle.setAttribute('aria-valuenow', Math.round(x * 100)); };
  const at = e => { const r = root.getBoundingClientRect(); set((e.clientX - r.left) / r.width); };
  const dn = e => { drag = true; root.setPointerCapture(e.pointerId); at(e); }, mv = e => drag && at(e), up = () => drag = false;
  const key = e => { if (e.key === 'ArrowLeft') set(x - .05); if (e.key === 'ArrowRight') set(x + .05); };
  root.addEventListener('pointerdown', dn); root.addEventListener('pointermove', mv); root.addEventListener('pointerup', up); handle.addEventListener('keydown', key);
  handle.setAttribute('role', 'slider'); handle.setAttribute('aria-label', 'Compare before and after'); handle.tabIndex = 0; set(x);
  return { destroy() { root.removeEventListener('pointerdown', dn); root.removeEventListener('pointermove', mv); root.removeEventListener('pointerup', up); handle.removeEventListener('keydown', key); } };
}

// 3. LIQUID DISTORTION: the photo ripples like water where the cursor moves. SVG turbulence + displacement map,
// strength springs up with pointer speed and settles back to a still photo. img: an <img> or <svg><image>.
export function liquidDistortion(img, { max = 38 } = {}) {
  const id = 'liq' + Math.random().toString(36).slice(2);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.style.position = 'absolute';
  svg.innerHTML = `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  document.body.appendChild(svg); img.style.filter = `url(#${id})`;
  const turb = svg.querySelector('feTurbulence'), disp = svg.querySelector('feDisplacementMap');
  let target = 0, cur = 0, lx = 0, ly = 0;
  const mv = e => { const d = Math.hypot(e.clientX - lx, e.clientY - ly); lx = e.clientX; ly = e.clientY; target = Math.min(max, target + d * .6); };
  img.addEventListener('pointermove', mv);
  const stop = loop(t => { if (RM()) { disp.setAttribute('scale', 0); return; } target *= .94; cur = lerp(cur, target, .12); disp.setAttribute('scale', cur.toFixed(2)); turb.setAttribute('baseFrequency', `${(.012 + Math.sin(t * .7) * .002).toFixed(4)} ${(.03 + Math.cos(t * .5) * .004).toFixed(4)}`); });
  return { destroy() { stop(); img.removeEventListener('pointermove', mv); img.style.filter = ''; svg.remove(); } };
}

// 4. VENOM BUTTON: a gooey blob grows out of the button and follows the cursor like liquid, then snaps back.
// root is a positioned container; the button sits inside it. A chain of circles follows the pointer with lag;
// an SVG goo filter (blur + alpha threshold) melts them into one shape with the button's background.
export function venomButton(root, btn, { color = '#111', n = 7, size = 46 } = {}) {
  const id = 'goo' + Math.random().toString(36).slice(2);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.style.position = 'absolute';
  svg.innerHTML = `<filter id="${id}"><feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"/></filter>`;
  document.body.appendChild(svg);
  const layer = document.createElement('div'); layer.style.cssText = `position:absolute;inset:0;pointer-events:none;filter:url(#${id})`; root.prepend(layer);
  const base = document.createElement('div'); const blobs = [];
  for (let i = 0; i < n; i++) { const b = document.createElement('div'); const s = size * (1 - i / (n + 2)); b.style.cssText = `position:absolute;left:0;top:0;width:${s}px;height:${s}px;margin:${-s / 2}px 0 0 ${-s / 2}px;border-radius:50%;background:${color}`; layer.appendChild(b); blobs.push({ el: b, x: 0, y: 0 }); }
  base.style.cssText = `position:absolute;border-radius:999px;background:${color}`; layer.appendChild(base);
  btn.style.background = 'transparent'; btn.style.position = 'relative';
  let px = null, py = null, active = 0;
  const mv = e => { const r = root.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; active = 1; };
  const lv = () => { active = 0; };
  root.addEventListener('pointermove', mv); root.addEventListener('pointerleave', lv);
  const stop = loop(() => {
    const r = root.getBoundingClientRect(), b = btn.getBoundingClientRect(), cx = b.left - r.left + b.width / 2, cy = b.top - r.top + b.height / 2;
    Object.assign(base.style, { left: b.left - r.left + 'px', top: b.top - r.top + 'px', width: b.width + 'px', height: b.height + 'px' });
    let tx = active && !RM() && px !== null ? px : cx, ty = active && !RM() && py !== null ? py : cy;
    // the stretch is limited, so the goo breaks off and snaps home when the cursor goes too far
    const d = Math.hypot(tx - cx, ty - cy), lim = Math.max(b.width, 260); if (d > lim) { tx = cx; ty = cy; }
    blobs.forEach((s, i) => { const k = .32 - i * .03; const lx = i ? blobs[i - 1].x : tx, ly = i ? blobs[i - 1].y : ty; s.x = lerp(s.x || cx, lx, k); s.y = lerp(s.y || cy, ly, k); s.el.style.transform = `translate(${s.x}px,${s.y}px)`; });
  });
  return { destroy() { stop(); layer.remove(); svg.remove(); root.removeEventListener('pointermove', mv); root.removeEventListener('pointerleave', lv); } };
}

// 5. SPIRAL GALLERY: instead of a grid, the images sit on a spiral around the headline and turn as you scroll.
// items: image elements, absolutely positioned and centred on the root's middle.
export function spiralGallery(root, items, { turns = 1.6, r0 = 140, r1 = 520, track = null } = {}) {
  const stop = loop(t => {
    const w = root.clientWidth, h = root.clientHeight, k = Math.min(1, Math.min(w, h) / 900);
    const spin = (track ? scrollProgress(track) * Math.PI * 1.2 : 0) + (RM() ? 0 : t * .04);
    items.forEach((el, i) => {
      const u = i / Math.max(1, items.length - 1), a = u * turns * Math.PI * 2 + spin, r = lerp(r0, r1, u) * k;
      const s = lerp(.55, 1.15, u);
      el.style.transform = `translate(${w / 2 + Math.cos(a) * r - el.offsetWidth / 2}px, ${h / 2 + Math.sin(a) * r * .62 - el.offsetHeight / 2}px) scale(${s * k})`;
      el.style.zIndex = Math.round(Math.sin(a) * 50 + 50);
    });
  });
  return { destroy: stop };
}

// 6. PARTICLE PORTRAIT: a photo of a person becomes a cloud of dots in 3D (brightness = depth); it turns with the
// pointer and the dots scatter away from the cursor, then settle back.
export async function particlePortrait(canvas, src, { step = 4, depth = 120, dot = 1.6, color = '#e9e4ff' } = {}) {
  const img = typeof src === 'string' ? await loadImg(src) : src;
  const W = 220, H = Math.round(W * img.height / img.width), c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data;
  const pts = [];
  for (let y = 0; y < H; y += step / 2) for (let x = 0; x < W; x += step / 2) { const i = (Math.floor(y) * W + Math.floor(x)) * 4, l = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; if (l > .18) pts.push({ x: x - W / 2, y: y - H / 2, z: (l - .5) * depth, l, ox: 0, oy: 0 }); }
  const ctx = canvas.getContext('2d'); let mx = 0, my = 0, rx = 0, ry = 0, px = -1e4, py = -1e4;
  const mv = e => { const r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; px = e.clientX - r.left; py = e.clientY - r.top; };
  canvas.addEventListener('pointermove', mv);
  const stop = loop(t => {
    const dpr = Math.min(2, devicePixelRatio), cw = canvas.clientWidth, ch = canvas.clientHeight;
    if (canvas.width !== cw * dpr) { canvas.width = cw * dpr; canvas.height = ch * dpr; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cw, ch); ctx.fillStyle = color;
    const still = RM(); rx = lerp(rx, still ? 0 : my * .5, .06); ry = lerp(ry, still ? 0 : mx * .8 + Math.sin(t * .3) * .12, .06);
    const s = Math.min(cw / W, ch / H) * .9, cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    for (const p of pts) {
      let X = p.x * cy + p.z * sy, Z = -p.x * sy + p.z * cy, Y = p.y * cx - Z * sx; Z = p.y * sx + Z * cx;
      const f = 600 / (600 + Z), qx = cw / 2 + X * s * f, qy = ch / 2 + Y * s * f;
      const dx = qx - px, dy = qy - py, dd = dx * dx + dy * dy;
      if (!still && dd < 6400) { const k = (1 - dd / 6400) * 9; p.ox += dx / Math.sqrt(dd + 1) * k; p.oy += dy / Math.sqrt(dd + 1) * k; }
      p.ox *= .9; p.oy *= .9;
      ctx.globalAlpha = .35 + p.l * .65; ctx.fillRect(qx + p.ox, qy + p.oy, dot * f, dot * f);
    }
  });
  return { destroy() { stop(); canvas.removeEventListener('pointermove', mv); } };
}

// 7. IMAGE ACCORDION: a row of tall photo strips; hover or focus one and it opens while the others squeeze.
// Pure CSS does the work; this adds keyboard and touch (tap to open). Markup: root > .acc-item (each with an img).
export function imageAccordion(root) {
  const items = [...root.querySelectorAll('.acc-item')];
  const open = el => items.forEach(i => i.classList.toggle('is-open', i === el));
  const on = e => { const it = e.target.closest('.acc-item'); if (it) open(it); };
  root.addEventListener('pointerenter', on, true); root.addEventListener('focusin', on); root.addEventListener('click', on);
  items.forEach(i => i.tabIndex = 0); open(items[0]);
  return { destroy() { root.removeEventListener('pointerenter', on, true); root.removeEventListener('focusin', on); root.removeEventListener('click', on); } };
}
export const ACCORDION_CSS = `.acc{display:flex;gap:8px;height:min(70vh,620px)}.acc-item{flex:1;min-width:0;overflow:hidden;border-radius:14px;position:relative;transition:flex-grow .6s cubic-bezier(.2,.8,.2,1)}.acc-item.is-open{flex-grow:5}.acc-item img{width:100%;height:100%;object-fit:cover}@media (prefers-reduced-motion:reduce){.acc-item{transition:none}}`;

// 8. ASCII ANIMATION: a video (or any canvas source) redrawn every frame as characters, light to dark.
export function asciiAnimation(pre, source, { cols = 96, ramp = ' .:-=+*#%@', invert = false } = {}) {
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
  const stop = loop(() => {
    const sw = source.videoWidth || source.width, sh = source.videoHeight || source.height; if (!sw) return;
    const rows = Math.round(cols * sh / sw * .5); c.width = cols; c.height = rows; g.drawImage(source, 0, 0, cols, rows);
    const d = g.getImageData(0, 0, cols, rows).data; let out = '';
    for (let y = 0; y < rows; y++) { for (let x = 0; x < cols; x++) { const i = (y * cols + x) * 4; let l = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; if (invert) l = 1 - l; out += ramp[Math.min(ramp.length - 1, Math.floor(l * ramp.length))]; } out += '\n'; }
    pre.textContent = out;
  });
  return { destroy: stop };
}

// 9. 3D PARALLAX (depth map): one photo plus its greyscale depth map (white = near). WebGL shifts each pixel by
// its depth as the pointer moves, so a flat photo looks 3D. Depth maps: Depth Anything / Photoshop / a generator.
export async function depthParallax(canvas, photoSrc, depthSrc, { strength = .028 } = {}) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: false }); if (!gl) return { destroy() {} };
  const [ph, dp] = await Promise.all([photoSrc, depthSrc].map(s => typeof s === 'string' ? loadImg(s) : s));
  const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}';
  const fs = 'precision mediump float;varying vec2 v;uniform sampler2D a,b;uniform vec2 m;uniform float s,ar,ia;void main(){vec2 u=v;if(ar>ia){u.x=(u.x-.5)*ia/ar+.5;}else{u.y=(u.y-.5)*ar/ia+.5;}float d=texture2D(b,u).r;vec2 o=m*(d-.5)*s;gl_FragColor=texture2D(a,clamp(u+o,0.,1.));}';
  const sh = (t, src) => { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  [ph, dp].forEach((im, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); });
  const U = n => gl.getUniformLocation(pr, n); gl.uniform1i(U('a'), 0); gl.uniform1i(U('b'), 1); gl.uniform1f(U('s'), strength); gl.uniform1f(U('ia'), ph.width / ph.height);
  let mx = 0, my = 0, cx = 0, cy = 0;
  const mv = e => { mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2; };
  const ori = e => { if (e.gamma != null) { mx = clamp(e.gamma / 30, -1, 1); my = clamp((e.beta - 45) / 30, -1, 1); } };
  addEventListener('pointermove', mv); addEventListener('deviceorientation', ori);
  const stop = loop(t => {
    const dpr = Math.min(2, devicePixelRatio), w = canvas.clientWidth * dpr, h = canvas.clientHeight * dpr;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    const still = RM(); cx = lerp(cx, still ? 0 : mx + Math.sin(t * .4) * .15, .07); cy = lerp(cy, still ? 0 : my, .07);
    gl.uniform2f(U('m'), -cx, -cy); gl.uniform1f(U('ar'), w / h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });
  return { destroy() { stop(); removeEventListener('pointermove', mv); removeEventListener('deviceorientation', ori); } };
}

// 10. DITHER EXPLOSION: an image rendered as tiny ordered-dither dots; on trigger (scroll into view, click) the dots
// burst outward from a point like light, then (optionally) gather back. Canvas 2D, one rect per lit dot.
export async function ditherExplosion(canvas, src, { cell = 4, color = '#f2efe6', bg = '#0b0b0b', auto = true } = {}) {
  const img = typeof src === 'string' ? await loadImg(src) : src;
  const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);   // 4x4 Bayer matrix
  const ctx = canvas.getContext('2d'); let dots = [], built = 0, t0 = -1, cxp = .5, cyp = .5;
  function build() {
    const dpr = Math.min(2, devicePixelRatio), cw = canvas.clientWidth, ch = canvas.clientHeight; canvas.width = cw * dpr; canvas.height = ch * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cols = Math.floor(cw / cell), rows = Math.floor(ch / cell), c = document.createElement('canvas'); c.width = cols; c.height = rows;
    const g = c.getContext('2d', { willReadFrequently: true }); const s = Math.max(cols / img.width, rows / img.height);
    g.drawImage(img, (cols - img.width * s) / 2, (rows - img.height * s) / 2, img.width * s, img.height * s); const d = g.getImageData(0, 0, cols, rows).data;
    dots = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const i = (y * cols + x) * 4, l = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; if (l > B[(y % 4) * 4 + (x % 4)]) dots.push({ x: x * cell, y: y * cell, r: Math.random() }); }
    built = cw;
  }
  const go = e => { const r = canvas.getBoundingClientRect(); if (e && e.clientX != null) { cxp = (e.clientX - r.left) / r.width; cyp = (e.clientY - r.top) / r.height; } t0 = performance.now() / 1000; };
  canvas.addEventListener('click', go);
  let io = null; if (auto && 'IntersectionObserver' in window) { io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && t0 < 0 && setTimeout(go, 600)), { threshold: .6 }); io.observe(canvas); }
  const stop = loop(t => {
    if (built !== canvas.clientWidth) build();
    const cw = canvas.clientWidth, ch = canvas.clientHeight, ox = cxp * cw, oy = cyp * ch;
    const u = t0 < 0 || RM() ? 0 : clamp((t - t0) / 2.4), out = Math.sin(u * Math.PI);   // out and back in 2.4 s
    ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);
    if (out > 0) { const gr = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(cw, ch) * .5 * out); gr.addColorStop(0, `rgba(255,250,235,${.55 * out})`); gr.addColorStop(1, 'rgba(255,250,235,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, cw, ch); }
    ctx.fillStyle = color;
    for (const p of dots) { const dx = p.x - ox, dy = p.y - oy, dist = Math.hypot(dx, dy) + 1, push = out * (60 + p.r * 260) * (1 - Math.min(1, dist / (Math.max(cw, ch) * .9)) * .5); ctx.fillRect(p.x + dx / dist * push, p.y + dy / dist * push, cell * .55, cell * .55); }
  });
  return { trigger: go, destroy() { stop(); canvas.removeEventListener('click', go); io && io.disconnect(); } };
}
