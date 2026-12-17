// (0, Ho-Ho) - shared code for the student page and the teacher screen.
// After you deploy the Apps Script web app, paste its URL here (ends in /exec).
// While this is empty, the app runs in PREVIEW mode with fake data saved in this browser only.
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzautkiFJcZf2_OkQFhtZv5PlBKnNUIr6b0T_RcE0ig-ugh3zAzq3q5buDhZbyMLXdaJQ/exec';

const ZH = {
  min: -7, max: 7, U: 32, O: 240, SIZE: 480, F: 30,
  tree: [[0,6],[-3,2],[-2,2],[-4,-1],[-3,-1],[-5,-4],[5,-4],[3,-1],[4,-1],[2,2],[3,2]],
  treeColors: [
    { name: 'Pine', hex: '#2F7D32' }, { name: 'Teal', hex: '#1D9E75' },
    { name: 'Orange', hex: '#E0601A' }, { name: 'Blue', hex: '#1F6FE5' }, { name: 'Gold', hex: '#F5A623' }
  ],
  ornColors: [
    { name: 'orange', hex: '#E0601A' }, { name: 'yellow', hex: '#F5B700' }, { name: 'blue', hex: '#1F6FE5' },
    { name: 'burgundy', hex: '#8E1B3A' }, { name: 'white', hex: '#FFFFFF' }, { name: 'purple', hex: '#7F77DD' }
  ],
  icons: ['dot', 'star', 'heart', 'gift', 'bell', 'cane', 'flake', 'cap'],
  faces: [
    { id: 'msk2', name: 'Ms. K', src: 'faces/msk-grinch.png' },
    { id: 'msk', name: 'Ms. K (ski)', src: 'faces/msk-ski.png', hidden: true },   // kept so older trees still show it
    { id: 'prin1', name: 'Principal', src: 'faces/prin1.png' },
    { id: 'lizet', name: 'Lizet', src: 'faces/lizet.png' },
    { id: 'watson', name: 'Coach Watson', src: 'faces/watson.png' },
    { id: 'ryan', name: 'Mr. Ryan', src: 'faces/ryan.png' },
    { id: 'aleta', name: 'Aleta', src: 'faces/aleta.png' },
    { id: 'drew', name: 'Drew', src: 'faces/drew.png' },
    { id: 'msb', name: 'Ms. B', src: 'faces/msb.png' },
    { id: 'veronica', name: 'Veronica', src: 'faces/veronica.png' },
    { id: 'young', name: 'Ms. Young', src: 'faces/young.png' },
    { id: 'dey', name: 'Ms. Dey', src: 'faces/dey.png' },
    { id: 'mrt', name: 'Mr. T', src: 'faces/mrt.png' },
    { id: 'pup', name: 'Our pup', src: 'faces/pup.png' }
  ],
  frames: [
    { id: 'none', name: 'No frame' }, { id: 'tp', name: 'Thrivepoint sweater' },
    { id: 'snow', name: 'Ice' }, { id: 'gold', name: 'Gold lights' }
  ]
};
const NS = 'http://www.w3.org/2000/svg';
const ZH_BASE = (typeof window !== 'undefined' && window.ZH_BASE) || ''; // lets other pages (like pixiemath.com/trees/) reuse the drawing
const px = x => ZH.O + x * ZH.U;
const py = y => ZH.O - y * ZH.U;
let _uid = 0;

function svgEl(tag, attrs) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  return e;
}
function isFace(kind) { return kind === 'me' || ZH.faces.some(f => f.id === kind); }

// One ornament centered at 0,0. k = scale. face = data URL for the student's own face ('me').
function ornShape(kind, color, k, face) {
  k = k || 1;
  if (kind === 'prin2') kind = 'prin1';
  const g = svgEl('g', {});
  const edge = color.toUpperCase() === '#FFFFFF' ? '#8A8A8A' : '#FFFFFF';
  const s = n => (n * k).toFixed(1);
  if (isFace(kind)) {
    const src = kind === 'me' ? face : ZH_BASE + ZH.faces.find(f => f.id === kind).src;
    const id = 'fc' + (++_uid), R = 17 * k;
    const cp = svgEl('clipPath', { id }); cp.appendChild(svgEl('circle', { r: R })); g.appendChild(cp);
    g.appendChild(svgEl('circle', { r: R + 2.5 * k, fill: color }));
    if (src) g.appendChild(svgEl('image', { href: src, x: -R, y: -R, width: 2 * R, height: 2 * R, 'clip-path': `url(#${id})`, preserveAspectRatio: 'xMidYMid slice' }));
    else { g.appendChild(svgEl('circle', { r: R, fill: '#FCE3C8' })); g.appendChild(svgEl('circle', { cx: s(-6), cy: s(-3), r: s(2), fill: '#16233B' })); g.appendChild(svgEl('circle', { cx: s(6), cy: s(-3), r: s(2), fill: '#16233B' })); g.appendChild(svgEl('path', { d: `M${s(-7)} ${s(5)} Q0 ${s(12)} ${s(7)} ${s(5)}`, fill: 'none', stroke: '#16233B', 'stroke-width': s(2), 'stroke-linecap': 'round' })); }
    g.appendChild(svgEl('circle', { r: R, fill: 'none', stroke: color, 'stroke-width': 2.5 * k }));
    return g;
  }
  if (kind === 'dot') g.appendChild(svgEl('circle', { r: s(10), fill: color, stroke: edge, 'stroke-width': s(2) }));
  if (kind === 'star') {
    const p = [];
    for (let i = 0; i < 10; i++) { const r = (i % 2 ? 5 : 13) * k, a = -Math.PI / 2 + i * Math.PI / 5; p.push((r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1)); }
    g.appendChild(svgEl('polygon', { points: p.join(' '), fill: color, stroke: edge, 'stroke-width': s(1.3) }));
  }
  if (kind === 'heart') g.appendChild(svgEl('path', { d: `M0 ${s(10)} L${s(-10)} 0 A${s(5)} ${s(5)} 0 1 1 0 ${s(-6)} A${s(5)} ${s(5)} 0 1 1 ${s(10)} 0 Z`, fill: color, stroke: edge, 'stroke-width': s(1.3) }));
  if (kind === 'gift') {
    g.appendChild(svgEl('rect', { x: s(-10), y: s(-7), width: s(20), height: s(17), fill: color, stroke: edge, 'stroke-width': s(1.3) }));
    g.appendChild(svgEl('line', { x1: 0, y1: s(-7), x2: 0, y2: s(10), stroke: edge, 'stroke-width': s(2.5) }));
    g.appendChild(svgEl('line', { x1: s(-10), y1: s(1), x2: s(10), y2: s(1), stroke: edge, 'stroke-width': s(2.5) }));
    g.appendChild(svgEl('circle', { cx: s(-4), cy: s(-10), r: s(3.5), fill: 'none', stroke: color, 'stroke-width': s(2.5) }));
    g.appendChild(svgEl('circle', { cx: s(4), cy: s(-10), r: s(3.5), fill: 'none', stroke: color, 'stroke-width': s(2.5) }));
  }
  if (kind === 'bell') {
    g.appendChild(svgEl('path', { d: `M${s(-10)} ${s(6)} Q${s(-10)} ${s(-12)} 0 ${s(-12)} Q${s(10)} ${s(-12)} ${s(10)} ${s(6)} Z`, fill: color, stroke: edge, 'stroke-width': s(1.3) }));
    g.appendChild(svgEl('circle', { cy: s(10), r: s(3), fill: color, stroke: edge, 'stroke-width': s(1.3) }));
  }
  if (kind === 'cane') {
    const d = `M${s(4)} ${s(13)} L${s(4)} ${s(-5)} A${s(6)} ${s(6)} 0 0 0 ${s(-8)} ${s(-5)}`;
    g.appendChild(svgEl('path', { d, fill: 'none', stroke: color.toUpperCase() === '#FFFFFF' ? '#8E1B3A' : color, 'stroke-width': s(6), 'stroke-linecap': 'round' }));
    g.appendChild(svgEl('path', { d, fill: 'none', stroke: '#FFFFFF', 'stroke-width': s(6), 'stroke-dasharray': `${s(3)} ${s(5)}` }));
  }
  if (kind === 'flake') {
    const c = color.toUpperCase() === '#FFFFFF' ? '#7FB3E8' : color;
    [0, 60, 120].forEach(a => g.appendChild(svgEl('line', { x1: 0, y1: s(-13), x2: 0, y2: s(13), stroke: c, 'stroke-width': s(3), 'stroke-linecap': 'round', transform: `rotate(${a})` })));
    g.appendChild(svgEl('circle', { r: s(3), fill: c }));
  }
  if (kind === 'cap') {
    const c = color.toUpperCase() === '#FFFFFF' ? '#1B2A55' : color;
    g.appendChild(svgEl('path', { d: `M${s(-7)} ${s(-1)} L${s(-7)} ${s(7)} Q0 ${s(11)} ${s(7)} ${s(7)} L${s(7)} ${s(-1)} Z`, fill: c, stroke: edge, 'stroke-width': s(1) }));
    g.appendChild(svgEl('polygon', { points: `0,${s(-11)} ${s(14)},${s(-4)} 0,${s(3)} ${s(-14)},${s(-4)}`, fill: c, stroke: edge, 'stroke-width': s(1.3) }));
    g.appendChild(svgEl('path', { d: `M0 ${s(-4)} L${s(10)} ${s(-1)} L${s(10)} ${s(8)}`, fill: 'none', stroke: '#F5B700', 'stroke-width': s(1.8) }));
    g.appendChild(svgEl('rect', { x: s(8.5), y: s(7), width: s(3), height: s(5), fill: '#F5B700' }));
  }
  return g;
}

function snowflakeGlyph(x, y, r, color) {
  const g = svgEl('g', { transform: `translate(${x},${y})` });
  [0, 60, 120].forEach(a => g.appendChild(svgEl('line', { x1: 0, y1: -r, x2: 0, y2: r, stroke: color, 'stroke-width': 1.8, 'stroke-linecap': 'round', transform: `rotate(${a})` })));
  return g;
}

function drawFrame(svg, id) {
  const S = ZH.SIZE, F = ZH.F, W = S + 2 * F;
  if (id === 'none' || !id) return;
  const band = { tp: '#E8752A', snow: '#BFE0F7', gold: '#F5B700' }[id];
  const p = `M${-F} ${-F} H${S + F} V${S + F} H${-F} Z M0 0 V${S} H${S} V0 Z`;
  svg.appendChild(svgEl('path', { d: p, fill: band, 'fill-rule': 'evenodd' }));
  svg.appendChild(svgEl('rect', { x: -4, y: -4, width: S + 8, height: S + 8, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2 }));
  const spots = [];
  for (let t = 0; t <= W; t += 46) { spots.push([-F + t, -F / 2], [-F + t, S + F / 2]); }
  for (let t = 46; t < W - 20; t += 46) { spots.push([-F / 2, -F + t], [S + F / 2, -F + t]); }
  spots.forEach(([x, y], i) => {
    if (id === 'tp') {
      if (Math.floor(i / 2) % 2) svg.appendChild(snowflakeGlyph(x, y, 7, '#FFFFFF'));
      else {
        const g = svgEl('g', { transform: `translate(${x},${y}) scale(0.045) translate(-155,-170)` });
        g.appendChild(svgEl('polyline', { points: '17,184 155,46 293,184', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 46 }));
        g.appendChild(svgEl('polyline', { points: '72,238 155,155 238,238', fill: 'none', stroke: '#F5B700', 'stroke-width': 46 }));
        g.appendChild(svgEl('polygon', { points: '155,253 187,285 155,317 123,285', fill: '#1F6FE5' }));
        svg.appendChild(g);
      }
    }
    if (id === 'snow') svg.appendChild(snowflakeGlyph(x, y, 8, '#FFFFFF'));
    if (id === 'gold') svg.appendChild(svgEl('circle', { cx: x, cy: y, r: 6, fill: ['#8E1B3A', '#1F6FE5', '#FFFFFF', '#E0601A'][i % 4], class: 'bulb', style: `animation-delay:${(i % 5) * 0.25}s` }));
  });
  if (id === 'tp') {
    svg.appendChild(svgEl('rect', { x: S / 2 - 78, y: -F + 4, width: 156, height: F - 8, fill: '#E8752A' }));
    const t = svgEl('text', { x: S / 2, y: -F / 2 + 6, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: '#FFFFFF', 'font-family': 'Georgia, serif', 'letter-spacing': 2 });
    t.textContent = 'THRIVEPOINT'; svg.appendChild(t);
  }
}

const GARLANDS = [[[-2.3, 2.8], [1.6, 3.8]], [[-3.0, 0.2], [2.2, 1.4]], [[-3.9, -2.6], [3.1, -1.4]]];
const BULBS = ['#E0601A', '#F5B700', '#1F6FE5', '#8E1B3A', '#FFFFFF'];
function drawLights(svg) {
  let n = 0;
  GARLANDS.forEach(([a, b]) => {
    const x1 = px(a[0]), y1 = py(a[1]), x2 = px(b[0]), y2 = py(b[1]), mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + 18;
    svg.appendChild(svgEl('path', { d: `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`, fill: 'none', stroke: '#2B3A55', 'stroke-width': 1.5, opacity: 0.7 }));
    for (let t = 0.05; t < 1; t += 0.12) {
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
      svg.appendChild(svgEl('circle', { cx: x.toFixed(1), cy: (y + 3).toFixed(1), r: 4, fill: BULBS[n % 5], stroke: '#2B3A55', 'stroke-width': 0.8, class: 'bulb', style: `animation-delay:${(n % 4) * 0.3}s` }));
      n++;
    }
  });
}

function drawSnow(svg) {
  for (let i = 0; i < 34; i++) {
    const x = (i * 137) % ZH.SIZE, r = 1.5 + (i % 3), d = 6 + (i % 5) * 1.7, y0 = -((i * 53) % ZH.SIZE);
    const c = svgEl('circle', { cx: x, cy: y0, r, fill: '#FFFFFF', opacity: 0.85 });
    c.appendChild(svgEl('animate', { attributeName: 'cy', from: -10, to: ZH.SIZE + 10, dur: d + 's', begin: (-(i % 7) * 1.1) + 's', repeatCount: 'indefinite' }));
    svg.appendChild(c);
  }
}

// Draws the full scene into an <svg>.
// opts: { treeColor, ornaments:[{x,y,c,i,ring,label}], labels, faint, frame, lights, night, face, sig }
function drawScene(svg, opts) {
  const U = ZH.U, O = ZH.O, S = ZH.SIZE, F = ZH.F;
  const framed = opts.frame && opts.frame !== 'none';
  svg.setAttribute('viewBox', framed ? `${-F} ${-F} ${S + 2 * F} ${S + 2 * F}` : `0 0 ${S} ${S}`);
  svg.innerHTML = '';
  const st = svgEl('style', {}); st.textContent = '.bulb{animation:zhtw 1.1s ease-in-out infinite alternate}@keyframes zhtw{from{opacity:1}to{opacity:.35}}@media (prefers-reduced-motion:reduce){.bulb{animation:none}}';
  svg.appendChild(st);
  const night = !!opts.night;
  const grid = night ? 'rgba(255,255,255,.12)' : (opts.faint ? '#EEF1F6' : '#DCE3EE');
  const axis = night ? 'rgba(255,255,255,.55)' : '#5B6B82';
  const lab = night ? '#C9D5E8' : '#5B6B82';
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: S, height: S, fill: night ? '#13234A' : '#FFFFFF' }));
  if (night) svg.appendChild(svgEl('rect', { x: 0, y: py(-6), width: S, height: S - py(-6), fill: '#EAF2FB', opacity: 0.9 }));
  for (let i = ZH.min; i <= ZH.max; i++) {
    if (!i) continue;
    svg.appendChild(svgEl('line', { x1: px(i), y1: 0, x2: px(i), y2: S, stroke: grid, 'stroke-width': 1 }));
    svg.appendChild(svgEl('line', { x1: 0, y1: py(i), x2: S, y2: py(i), stroke: grid, 'stroke-width': 1 }));
  }
  svg.appendChild(svgEl('line', { x1: 0, y1: O, x2: S, y2: O, stroke: axis, 'stroke-width': 2 }));
  svg.appendChild(svgEl('line', { x1: O, y1: 0, x2: O, y2: S, stroke: axis, 'stroke-width': 2 }));
  if (opts.labels) {
    const T = (x, y, txt, extra) => { const t = svgEl('text', Object.assign({ x, y, 'font-size': 12, fill: lab, 'font-family': 'Inter, sans-serif' }, extra || {})); t.textContent = txt; svg.appendChild(t); };
    for (let i = ZH.min; i <= ZH.max; i++) {
      if (!i) continue;
      T(px(i), O + 16, i, { 'text-anchor': 'middle' });
      T(O - 7, py(i) + 4, i, { 'text-anchor': 'end' });
    }
    T(S - 8, O - 8, 'x', { 'font-size': 14, 'text-anchor': 'end', 'font-style': 'italic', 'font-family': 'Georgia, serif' });
    T(O + 28, 16, 'y', { 'font-size': 14, 'font-style': 'italic', 'font-family': 'Georgia, serif' });
    T(O - 7, O + 16, '0', { 'text-anchor': 'end' });
  }
  if (night) drawSnow(svg);
  const tc = opts.treeColor || ZH.treeColors[0].hex;
  svg.appendChild(svgEl('rect', { x: px(-1), y: py(-4), width: 2 * U, height: 2 * U, fill: '#8B5A2B', opacity: night ? 0.9 : 0.5, stroke: '#8B5A2B', 'stroke-width': 1.5 }));
  svg.appendChild(svgEl('polygon', { points: ZH.tree.map(p => px(p[0]) + ',' + py(p[1])).join(' '), fill: tc, 'fill-opacity': night ? 0.85 : 0.45, stroke: tc, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
  if (opts.lights) drawLights(svg);
  const L = 42;
  svg.appendChild(svgEl('image', { href: ZH_BASE + 'logo.png', x: px(0) - L / 2, y: py(6) - L + 4, width: L, height: L }));
  const k = (U / 32) * (opts.faint ? 1.25 : 1);
  (opts.ornaments || []).forEach(o => {
    const g = svgEl('g', { transform: `translate(${px(o.x)},${py(o.y)})`, 'data-x': o.x, 'data-y': o.y });
    if (o.ring) g.appendChild(svgEl('circle', { r: 19 * k, fill: 'none', stroke: o.ring, 'stroke-width': 3 }));
    g.appendChild(ornShape(o.i || 'dot', o.c, k, opts.face));
    svg.appendChild(g);
    if (o.label) {
      const t = svgEl('text', { x: px(o.x) + 15, y: py(o.y) - 12, 'font-size': 13, 'font-weight': 600, fill: o.labelColor || '#16233B', 'font-family': 'Inter, sans-serif', stroke: '#FFFFFF', 'stroke-width': 3, 'paint-order': 'stroke' });
      t.textContent = o.label; svg.appendChild(t);
    }
  });
  if (opts.sig) {
    svg.appendChild(svgEl('rect', { x: S - 176, y: S - 66, width: 168, height: 58, rx: 8, fill: '#FFFFFF', opacity: 0.92, stroke: '#DCE3EE' }));
    svg.appendChild(svgEl('image', { href: opts.sig, x: S - 172, y: S - 64, width: 160, height: 53 }));
  }
  if (framed) drawFrame(svg, opts.frame);
}

// Clicked pixel -> nearest grid point (or null if off the grid).
function svgPoint(svg, evt) {
  const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, k = vb.width / r.width;
  const x = Math.round(((evt.clientX - r.left) * k + vb.x - ZH.O) / ZH.U);
  const y = Math.round((ZH.O - ((evt.clientY - r.top) * k + vb.y)) / ZH.U);
  if (x < ZH.min || x > ZH.max || y < ZH.min || y > ZH.max) return null;
  return { x, y };
}

function insideTree(x, y) {
  const P = ZH.tree; let inside = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// Las Vegas clock -> session label.
function laNow() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const g = t => parts.find(p => p.type === t).value;
  return { date: `${g('year')}-${g('month')}-${g('day')}`, mins: Number(g('hour')) * 60 + Number(g('minute')) };
}
function sessionNow() {
  const m = laNow().mins;
  if (m < 9 * 60 + 55) return 'AM1';
  if (m < 11 * 60 + 30) return 'AM2';
  if (m < 14 * 60) return 'PM1';
  return 'PM2';
}
const BONUS_SECONDS = 17;
const SESSION_LABELS = { AM1: '9:10 AM', AM2: '10:00 AM', PM1: '1:00 PM', PM2: '2:00 PM' };

function firstName(full) { return String(full || '').trim().split(/\s+/)[0] || ''; }
function firstLast(full) { const p = String(full || '').trim().split(/\s+/); return p[0] + (p.length > 1 ? ' ' + p[p.length - 1][0].toUpperCase() + '.' : ''); }
function nameKey(full) { return String(full || '').trim().toLowerCase().replace(/\s+/g, ' '); }

// ---------- API (real or preview) ----------
const LIVE = !!SCRIPT_URL && /pixiemath\.com$|github\.io$/.test(location.hostname);
async function apiGet(params) {
  if (!LIVE) return mock.get(params);
  const r = await fetch(SCRIPT_URL + '?' + new URLSearchParams(params));
  return r.json();
}
async function apiPost(body) {
  if (!LIVE) return mock.post(body);
  const r = await fetch(SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
  return r.json();
}

// Preview mode: a fake backend kept in this browser, same answers as the real Apps Script.
const mock = (() => {
  let mem = null;
  const KEY = 'zhh-preview-db4';
  function load() {
    let fresh = null;
    try { fresh = JSON.parse(localStorage.getItem(KEY)); } catch (e) { fresh = null; }
    if (fresh) mem = fresh;
    if (!mem) { mem = seed(); save(); }
    return mem;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { } }
  function seed() {
    const t = laNow().date, now = Date.now();
    const demo = [
      ['Maria Lopez', 'AM2', '#2F7D32', [[-2, 0, '#E0601A', 'star'], [2, -2, '#F5B700', 'bell'], [1, 3, '#1F6FE5', 'heart'], [-1, -3, '#8E1B3A', 'gift'], [3, -3, '#7F77DD', 'cane']]],
      ['Jaden Price', 'AM2', '#1F6FE5', [[-3, -2, '#FFFFFF', 'flake'], [0, 1, '#FFFFFF', 'flake'], [2, 0, '#F5B700', 'star'], [-1, 3, '#E0601A', 'dot'], [1, -2, '#FFFFFF', 'flake']]],
      ['Ava Kim', 'AM1', '#E0601A', [[-2, -1, '#1F6FE5', 'heart'], [0, 4, '#F5B700', 'star'], [2, -3, '#7F77DD', 'gift'], [-3, -3, '#8E1B3A', 'bell']]]
    ];
    const db = { students: [], step1: [], caps: [], bonus: [], trees: [], checks: [], control: { bonus: 'closed', at: 0 } };
    demo.forEach(([n, s, c, o], i) => {
      db.students.push({ ts: now - 6e5, date: t, full: n, first: firstName(n), cls: 'Math Core', sem: 'S1', session: s });
      db.step1.push({ ts: now - 5e5, date: t, full: n, correct: i === 2 ? 4 : 6, outOf: 6, tries: 1 + i, minutes: 9 });
      db.trees.push({ ts: now - 4e5 + i, full: n, first: firstName(n), color: c, orn: o.map(a => ({ x: a[0], y: a[1], c: a[2], i: a[3] })),
        frame: ['tp', 'snow', 'gold'][i], lights: i !== 1, night: i === 1, face: '', sig: '', review: '', shareText: i === 0, s3: i === 0 ? 'yes' : undefined,
        wins: ['Came back to school', 'Passed English', 'Got my first job'], plans: ['Finish math', 'Get my license', 'Graduate'], dedic: ['My mom', 'My little brother', 'Ms. K'][i] });
    });
    db.bonus.push({ ts: now, date: t, full: 'Maria Lopez', q: 'height', answer: '12 units', result: '' });
    return db;
  }
  function today() { return laNow().date; }
  function students() {
    const db = load(), t = today();
    return db.students.filter(s => s.date === t).map(s => {
      const k = nameKey(s.full);
      const st = db.step1.find(r => r.date === t && nameKey(r.full) === k);
      return {
        full: s.full, first: s.first, cls: s.cls, sem: s.sem, session: s.session,
        step1: st ? { correct: st.correct, outOf: st.outOf, tries: st.tries } : null,
        tree: db.trees.some(r => nameKey(r.full) === k),
        caps: ((db.caps || []).find(r => r.date === t && nameKey(r.full) === k) || {}).points,
        bonus: db.bonus.filter(r => r.date === t && nameKey(r.full) === k).length,
        checks: db.checks.filter(r => r.date === t && nameKey(r.full) === k).length
      };
    });
  }
  return {
    async get(p) {
      const db = load();
      if (p.action === 'state') return { bonus: db.control.bonus, at: db.control.at, left: db.control.bonus === 'closed' ? 0 : Math.round((BONUS_SECONDS * 1000 - (Date.now() - (db.control.at || 0))) / 100) / 10 };
      if (p.action === 'gallery') { const teacher = !!p.key; return { trees: db.trees.map((r, i) => ({ r, i })).filter(({ r }) => teacher || r.review !== 'hidden').sort((a, b) => b.r.ts - a.r.ts).map(({ r, i }) => Object.assign({ first: r.first, color: r.color, orn: r.orn, frame: r.frame, lights: r.lights, night: r.night, face: r.review === 'ok' && r.shareFace ? r.face : '', sig: r.sig, wins: r.shareText ? r.wins || [] : [], plans: r.shareText ? r.plans || [] : [], private3: !r.shareText, dedic: r.dedic || '' }, teacher ? { row: i, review: r.review || '', hasFace: !!r.face, shareFace: !!r.shareFace } : {})) }; }
      if (p.action === 'cards') return { cards: db.trees.map((r, i) => ({ row: i, full: r.full, cls: '', ts: r.ts, dedic: r.dedic || '', wins: r.wins || [], plans: r.plans || [], choice: r.s3 || 'unset', shown: !!r.shareText })) };
      if (p.action === 'faces') return { faces: db.trees.map((r, i) => ({ r, i })).filter(({ r }) => r.face).map(({ r, i }) => ({ row: i, full: r.full, cls: '', sem: '', ts: r.ts, face: r.face, shareFace: !!r.shareFace, review: r.review || '' })) };
      if (p.action === 'roster') return { students: students(), bonus: db.control.bonus, at: db.control.at, left: db.control.bonus === 'closed' ? 0 : Math.round((BONUS_SECONDS * 1000 - (Date.now() - (db.control.at || 0))) / 100) / 10 };
      if (p.action === 'answers') return {
        answers: db.bonus.map((r, i) => ({ row: i, ...r })).filter(r => r.date === today() && r.q === p.q)
          .map(r => ({ row: r.row, first: firstName(r.full), answer: r.answer, flagged: /evergreen/i.test(r.answer), result: r.result }))
      };
      return { ok: true, preview: true };
    },
    async post(b) {
      const db = load(), t = today(), k = nameKey(b.full), now = Date.now();
      if (b.action === 'signin') {
        const row = { ts: now, date: t, full: b.full, first: firstName(b.full), cls: b.cls, sem: b.sem, session: b.session };
        const i = db.students.findIndex(r => r.date === t && nameKey(r.full) === k);
        if (i >= 0) db.students[i] = row; else db.students.push(row);
      }
      if (b.action === 'step1') {
        const row = { ts: now, date: t, full: b.full, correct: b.correct, outOf: b.outOf, tries: b.tries, minutes: b.minutes };
        const i = db.step1.findIndex(r => r.date === t && nameKey(r.full) === k);
        if (i >= 0) db.step1[i] = row; else db.step1.push(row);
      }
      if (b.action === 'caps') {
        db.caps = db.caps || [];
        const row = { ts: now, date: t, full: b.full, points: b.points, caps: b.caps, answers: b.answers, tries: b.tries };
        const i = db.caps.findIndex(r => r.date === t && nameKey(r.full) === k);
        if (i >= 0) db.caps[i] = row; else db.caps.push(row);
      }
      if (b.action === 'bonus') {
        const q = db.control.bonus;
        if (q === 'closed' || Date.now() - (db.control.at || 0) > (BONUS_SECONDS + 3) * 1000) { save(); return { ok: false, error: 'closed' }; }
        const row = { ts: now, date: t, full: b.full, q, answer: b.answer, result: '' };
        const i = db.bonus.findIndex(r => r.date === t && r.q === q && nameKey(r.full) === k);
        if (i >= 0) db.bonus[i] = row; else db.bonus.push(row);
      }
      if (b.action === 'tree') {
        const i = db.trees.findIndex(r => nameKey(r.full) === k);
        const old = i >= 0 ? db.trees[i] : null;
        const usesMe = (b.orn || []).some(o => o.i === 'me');
        let face = b.face || ''; if (!face && usesMe && old) face = old.face || ''; if (!usesMe) face = '';
        const review = old ? (old.review === 'hidden' ? 'hidden' : (old.face === face ? old.review || '' : '')) : '';
        const row = { ts: now, full: b.full, first: firstName(b.full), color: b.color, orn: b.orn, frame: b.frame, lights: b.lights, night: b.night, shareFace: !!b.shareFace, shareText: !!b.shareText, s3: b.shareText ? 'yes' : 'no', face, sig: b.sig || '', wins: b.wins, plans: b.plans, dedic: b.dedic, review };
        if (i >= 0) db.trees[i] = row; else db.trees.push(row);
      }
      if (b.action === 'setBonus') { db.control.bonus = b.q; db.control.at = Date.now(); }
      if (b.action === 'markBonus' && db.bonus[b.row]) db.bonus[b.row].result = b.result;
      if (b.action === 'share3' && db.trees[b.row]) { if (db.trees[b.row].s3 === 'no') { save(); return { ok: false, error: 'student chose private' }; } db.trees[b.row].shareText = !!b.show; }
      if (b.action === 'review' && db.trees[b.row]) { db.trees[b.row].review = b.status; if (b.status === 'noface') db.trees[b.row].face = ''; }
      if (b.action === 'check') db.checks.push({ ts: now, date: t, full: b.full, question: b.question, result: b.result });
      save();
      return { ok: true };
    },
    reset() { mem = seed(); save(); }
  };
})();

// ---------- gallery tile + card view (student page and teacher screen) ----------
function treeSceneOpts(t, extra) {
  return Object.assign({ treeColor: t.color, ornaments: t.orn || [], frame: t.frame, lights: t.lights, night: t.night, face: t.face, sig: t.sig }, extra || {});
}
function galleryFigure(t, mine) {
  const f = document.createElement('figure'); if (mine) f.className = 'me';
  f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Open ' + t.first + "'s card");
  const s = document.createElementNS(NS, 'svg'); drawScene(s, treeSceneOpts(t, { faint: true })); f.appendChild(s);
  const c = document.createElement('figcaption'); c.textContent = t.first;
  if (t.dedic) { const sm = document.createElement('small'); sm.textContent = 'for ' + t.dedic; c.appendChild(sm); }
  f.appendChild(c);
  if (galleryFigure.extra) galleryFigure.extra(f, t);
  f.onclick = e => { if (e.target.closest('button')) return; openCard(t); };
  f.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(t); } };
  return f;
}
function openCard(t) {
  const wrap = document.createElement('div');
  wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-label', t.first + "'s card");
  wrap.style.cssText = 'position:fixed;inset:0;background:rgba(8,14,30,.85);z-index:30;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto';
  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:20px;max-width:880px;width:100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:0;overflow:hidden;color:#16233B;font-family:Inter,sans-serif';
  const left = document.createElement('div'); left.style.cssText = 'background:#0F1B33;padding:14px';
  const s = document.createElementNS(NS, 'svg'); s.style.cssText = 'width:100%;height:auto;display:block;border-radius:12px'; drawScene(s, treeSceneOpts(t)); left.appendChild(s);
  const right = document.createElement('div'); right.style.cssText = 'padding:24px 24px 20px;display:flex;flex-direction:column;gap:12px';
  const h = document.createElement('div'); h.style.cssText = "font-family:'Space Grotesk',Inter,sans-serif;font-size:30px;font-weight:700;line-height:1.1";
  h.textContent = 'For ' + (t.dedic || 'you'); right.appendChild(h);
  const list = (title, items, color) => {
    const d = document.createElement('div');
    const tt = document.createElement('div'); tt.style.cssText = 'font-size:13px;font-weight:700;color:' + color + ';margin-bottom:4px'; tt.textContent = title; d.appendChild(tt);
    const ol = document.createElement('ol'); ol.style.cssText = 'margin:0;padding-left:20px;line-height:1.6;font-size:16px';
    (items || []).filter(Boolean).forEach(x => { const li = document.createElement('li'); li.textContent = x; ol.appendChild(li); });
    d.appendChild(ol); return d;
  };
  if (t.private3) {
    const pv = document.createElement('div'); pv.style.cssText = 'background:#F3F6FB;border-radius:12px;padding:14px;color:#5B6B82;font-size:15px';
    pv.textContent = t.first + ' kept their 3 wins and 3 plans private.'; right.appendChild(pv);
  } else {
    right.appendChild(list('What I did in 2026', t.wins, '#E0601A'));
    right.appendChild(list("What I'll do in 2027", t.plans, '#1F6FE5'));
  }
  const fromRow = document.createElement('div'); fromRow.style.cssText = 'margin-top:auto;display:flex;align-items:flex-end;gap:10px;border-top:1.5px solid #DCE3EE;padding-top:10px';
  const from = document.createElement('span'); from.style.cssText = 'font-size:14px;color:#5B6B82'; from.textContent = 'From ' + t.first; fromRow.appendChild(from);
  if (t.sig) { const im = document.createElement('img'); im.src = t.sig; im.alt = t.first + "'s signature"; im.style.cssText = 'height:56px;margin-left:auto'; fromRow.appendChild(im); }
  right.appendChild(fromRow);
  const close = document.createElement('button'); close.textContent = 'Close';
  close.style.cssText = 'align-self:flex-start;min-height:44px;padding:8px 18px;border-radius:12px;border:2px solid #DCE3EE;background:#fff;font:inherit;font-weight:700;cursor:pointer';
  right.appendChild(close);
  box.appendChild(left); box.appendChild(right); wrap.appendChild(box); document.body.appendChild(wrap);
  const done = () => { wrap.remove(); document.removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') done(); };
  close.onclick = done; wrap.onclick = e => { if (e.target === wrap) done(); }; document.addEventListener('keydown', esc);
  close.focus();
}
