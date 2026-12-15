// (0, Ho-Ho) - shared code for the student page and the teacher screen.
// After you deploy the Apps Script web app, paste its URL here (ends in /exec).
// While this is empty, the app runs in PREVIEW mode with fake data saved in this browser only.
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzautkiFJcZf2_OkQFhtZv5PlBKnNUIr6b0T_RcE0ig-ugh3zAzq3q5buDhZbyMLXdaJQ/exec';

const ZH = {
  min: -7, max: 7, U: 32, O: 240, SIZE: 480,
  tree: [[0,6],[-3,2],[-2,2],[-4,-1],[-3,-1],[-5,-4],[5,-4],[3,-1],[4,-1],[2,2],[3,2]],
  treeColors: [
    { name: 'Pine', hex: '#2F7D32' }, { name: 'Teal', hex: '#1D9E75' },
    { name: 'Orange', hex: '#E0601A' }, { name: 'Blue', hex: '#1F6FE5' }, { name: 'Gold', hex: '#F5A623' }
  ],
  ornColors: [
    { name: 'orange', hex: '#E0601A' }, { name: 'yellow', hex: '#F5B700' }, { name: 'blue', hex: '#1F6FE5' },
    { name: 'red', hex: '#E24B4A' }, { name: 'white', hex: '#FFFFFF' }, { name: 'purple', hex: '#7F77DD' }
  ],
  icons: ['dot', 'star', 'heart', 'gift', 'bell', 'cane', 'flake']
};
const NS = 'http://www.w3.org/2000/svg';
const px = x => ZH.O + x * ZH.U;
const py = y => ZH.O - y * ZH.U;

function svgEl(tag, attrs) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  return e;
}

// One ornament shape centered at 0,0. k = scale.
function ornShape(kind, color, k) {
  k = k || 1;
  const g = svgEl('g', {});
  const edge = color.toUpperCase() === '#FFFFFF' ? '#8A8A8A' : '#FFFFFF';
  const s = n => (n * k).toFixed(1);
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
    g.appendChild(svgEl('path', { d, fill: 'none', stroke: color === '#FFFFFF' ? '#E24B4A' : color, 'stroke-width': s(6), 'stroke-linecap': 'round' }));
    g.appendChild(svgEl('path', { d, fill: 'none', stroke: '#FFFFFF', 'stroke-width': s(6), 'stroke-dasharray': `${s(3)} ${s(5)}` }));
  }
  if (kind === 'flake') {
    const c = color.toUpperCase() === '#FFFFFF' ? '#7FB3E8' : color;
    [0, 60, 120].forEach(a => g.appendChild(svgEl('line', { x1: 0, y1: s(-13), x2: 0, y2: s(13), stroke: c, 'stroke-width': s(3), 'stroke-linecap': 'round', transform: `rotate(${a})` })));
    g.appendChild(svgEl('circle', { r: s(3), fill: c }));
  }
  return g;
}

// Draws the full scene into an <svg>. opts: { treeColor, ornaments:[{x,y,c,i,ring}], labels:true/false, faint:true/false }
function drawScene(svg, opts) {
  const U = ZH.U, O = ZH.O, S = ZH.SIZE;
  svg.setAttribute('viewBox', `0 0 ${S} ${S}`);
  svg.innerHTML = '';
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: S, height: S, fill: '#FFFFFF' }));
  for (let i = ZH.min; i <= ZH.max; i++) {
    const w = i === 0 ? 0 : 1;
    svg.appendChild(svgEl('line', { x1: px(i), y1: 0, x2: px(i), y2: S, stroke: opts.faint ? '#EEF1F6' : '#DCE3EE', 'stroke-width': w }));
    svg.appendChild(svgEl('line', { x1: 0, y1: py(i), x2: S, y2: py(i), stroke: opts.faint ? '#EEF1F6' : '#DCE3EE', 'stroke-width': w }));
  }
  svg.appendChild(svgEl('line', { x1: 0, y1: O, x2: S, y2: O, stroke: '#5B6B82', 'stroke-width': 2 }));
  svg.appendChild(svgEl('line', { x1: O, y1: 0, x2: O, y2: S, stroke: '#5B6B82', 'stroke-width': 2 }));
  if (opts.labels) {
    for (let i = ZH.min; i <= ZH.max; i++) {
      if (!i) continue;
      const a = svgEl('text', { x: px(i), y: O + 16, 'font-size': 12, 'text-anchor': 'middle', fill: '#5B6B82', 'font-family': 'Inter, sans-serif' }); a.textContent = i; svg.appendChild(a);
      const b = svgEl('text', { x: O - 7, y: py(i) + 4, 'font-size': 12, 'text-anchor': 'end', fill: '#5B6B82', 'font-family': 'Inter, sans-serif' }); b.textContent = i; svg.appendChild(b);
    }
    const x = svgEl('text', { x: S - 8, y: O - 8, 'font-size': 14, 'text-anchor': 'end', fill: '#5B6B82', 'font-style': 'italic', 'font-family': 'Georgia, serif' }); x.textContent = 'x'; svg.appendChild(x);
    const y = svgEl('text', { x: O + 28, y: 16, 'font-size': 14, fill: '#5B6B82', 'font-style': 'italic', 'font-family': 'Georgia, serif' }); y.textContent = 'y'; svg.appendChild(y);
    const o = svgEl('text', { x: O - 7, y: O + 16, 'font-size': 12, 'text-anchor': 'end', fill: '#5B6B82', 'font-family': 'Inter, sans-serif' }); o.textContent = '0'; svg.appendChild(o);
  }
  const tc = opts.treeColor || ZH.treeColors[0].hex;
  svg.appendChild(svgEl('rect', { x: px(-1), y: py(-4), width: 2 * U, height: 2 * U, fill: '#8B5A2B', opacity: 0.5, stroke: '#8B5A2B', 'stroke-width': 1.5 }));
  svg.appendChild(svgEl('polygon', { points: ZH.tree.map(p => px(p[0]) + ',' + py(p[1])).join(' '), fill: tc, 'fill-opacity': 0.45, stroke: tc, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
  const L = 42;
  svg.appendChild(svgEl('image', { href: 'logo.png', x: px(0) - L / 2, y: py(6) - L + 4, width: L, height: L }));
  const k = (U / 32) * (opts.faint ? 1.6 : 1);
  if (opts.faint) svg.setAttribute('viewBox', `${px(-6)} 0 ${12 * U} ${py(-6.5)}`);
  (opts.ornaments || []).forEach(o => {
    const g = svgEl('g', { transform: `translate(${px(o.x)},${py(o.y)})` });
    if (o.ring) g.appendChild(svgEl('circle', { r: 17 * k, fill: 'none', stroke: o.ring, 'stroke-width': 3 }));
    g.appendChild(ornShape(o.i || 'dot', o.c, k));
    svg.appendChild(g);
    if (o.label) {
      const t = svgEl('text', { x: px(o.x) + 15, y: py(o.y) - 12, 'font-size': 13, 'font-weight': 600, fill: o.labelColor || '#16233B', 'font-family': 'Inter, sans-serif', stroke: '#FFFFFF', 'stroke-width': 3, 'paint-order': 'stroke' });
      t.textContent = o.label; svg.appendChild(t);
    }
  });
}

// Clicked pixel -> nearest grid point (or null if off the grid).
function svgPoint(svg, evt) {
  const r = svg.getBoundingClientRect(), k = ZH.SIZE / r.width;
  const x = Math.round(((evt.clientX - r.left) * k - ZH.O) / ZH.U);
  const y = Math.round((ZH.O - (evt.clientY - r.top) * k) / ZH.U);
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
const SESSION_LABELS = { AM1: '9:10 AM', AM2: '10:00 AM', PM1: '1:00 PM', PM2: '2:00 PM' };

function firstName(full) { return String(full || '').trim().split(/\s+/)[0] || ''; }
function firstLast(full) { const p = String(full || '').trim().split(/\s+/); return p[0] + (p.length > 1 ? ' ' + p[p.length - 1][0].toUpperCase() + '.' : ''); }
function nameKey(full) { return String(full || '').trim().toLowerCase().replace(/\s+/g, ' '); }

// ---------- API (real or preview) ----------
async function apiGet(params) {
  if (!SCRIPT_URL) return mock.get(params);
  const r = await fetch(SCRIPT_URL + '?' + new URLSearchParams(params));
  return r.json();
}
async function apiPost(body) {
  if (!SCRIPT_URL) return mock.post(body);
  const r = await fetch(SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
  return r.json();
}

// Preview mode: a fake backend kept in this browser, same answers as the real Apps Script.
const mock = (() => {
  let mem = null;
  const KEY = 'zhh-preview-db';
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
      ['Maria Lopez', 'AM2', '#2F7D32', [[-2, 0, '#E0601A', 'star'], [2, -2, '#F5B700', 'bell'], [1, 3, '#1F6FE5', 'heart'], [-1, -3, '#E24B4A', 'gift'], [3, -3, '#7F77DD', 'cane']]],
      ['Jaden Price', 'AM2', '#1F6FE5', [[-3, -2, '#FFFFFF', 'flake'], [0, 1, '#FFFFFF', 'flake'], [2, 0, '#F5B700', 'star'], [-1, 3, '#E0601A', 'dot'], [1, -2, '#FFFFFF', 'flake']]],
      ['Ava Kim', 'AM1', '#E0601A', [[-2, -1, '#1F6FE5', 'heart'], [0, 4, '#F5B700', 'star'], [2, -3, '#7F77DD', 'gift'], [-3, -3, '#E24B4A', 'bell']]]
    ];
    const db = { students: [], step1: [], bonus: [], trees: [], checks: [], control: { bonus: 'closed' } };
    demo.forEach(([n, s, c, o], i) => {
      db.students.push({ ts: now - 6e5, date: t, full: n, first: firstName(n), cls: 'Math Core', sem: 'S1', session: s });
      db.step1.push({ ts: now - 5e5, date: t, full: n, correct: i === 2 ? 4 : 6, outOf: 6, tries: 1 + i, minutes: 9 });
      db.trees.push({ ts: now - 4e5 + i, full: n, first: firstName(n), color: c, orn: o.map(a => ({ x: a[0], y: a[1], c: a[2], i: a[3] })) });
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
        bonus: db.bonus.filter(r => r.date === t && nameKey(r.full) === k).length,
        checks: db.checks.filter(r => r.date === t && nameKey(r.full) === k).length
      };
    });
  }
  return {
    async get(p) {
      const db = load();
      if (p.action === 'state') return { bonus: db.control.bonus };
      if (p.action === 'gallery') return { trees: db.trees.slice().sort((a, b) => b.ts - a.ts).map(r => ({ first: r.first, color: r.color, orn: r.orn })) };
      if (p.action === 'roster') return { students: students(), bonus: db.control.bonus };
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
      if (b.action === 'bonus') {
        const q = db.control.bonus;
        if (q === 'closed') { save(); return { ok: false, error: 'closed' }; }
        const row = { ts: now, date: t, full: b.full, q, answer: b.answer, result: '' };
        const i = db.bonus.findIndex(r => r.date === t && r.q === q && nameKey(r.full) === k);
        if (i >= 0) db.bonus[i] = row; else db.bonus.push(row);
      }
      if (b.action === 'tree') {
        const row = { ts: now, full: b.full, first: firstName(b.full), color: b.color, orn: b.orn };
        const i = db.trees.findIndex(r => nameKey(r.full) === k);
        if (i >= 0) db.trees[i] = row; else db.trees.push(row);
      }
      if (b.action === 'setBonus') db.control.bonus = b.q;
      if (b.action === 'markBonus' && db.bonus[b.row]) db.bonus[b.row].result = b.result;
      if (b.action === 'check') db.checks.push({ ts: now, date: t, full: b.full, question: b.question, result: b.result });
      save();
      return { ok: true };
    },
    reset() { mem = seed(); save(); }
  };
})();
