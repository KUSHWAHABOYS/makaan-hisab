/* ===== naksha: 2D plan editor + 3D view ===== */
const RTY = [
  ['kamra', 'कमरा', '🛏️', '#7aa2ff'], ['hall', 'हॉल / बैठक', '🛋️', '#9b8cff'], ['rasoi', 'रसोई', '🍳', '#ffb057'], ['bath', 'बाथरूम', '🚿', '#5fd0e0'],
  ['sidhi', 'सीढ़ी', '🪜', '#b0b8c8'], ['baramda', 'बरामदा', '🌿', '#7fd69a'], ['store', 'स्टोर', '📦', '#c9a37a'], ['puja', 'पूजा', '🪔', '#ff8fa8'], ['parking', 'पार्किंग', '🚗', '#a5adbd']
];
const RTM = Object.fromEntries(RTY.map(r => [r[0], { k: r[0], n: r[1], em: r[2], c: r[3] }]));
const PV = { mode: '2d', sel: null, vb: null, yaw: .7, pitch: .75, dist: 0, roof: false, spin: false, raf: 0 };
const WALLH = 10;

function pl() { const p = S.plan; if (!p.floors || !p.floors.length) p.floors = [{ rooms: [] }]; if (p.floor >= p.floors.length) p.floor = 0; return p; }
function fl() { const p = pl(); return p.floors[p.floor]; }
function selRoom() { return fl().rooms.find(r => r.id === PV.sel); }

function planArea() {
  const p = pl(); if (!p.floors.some(f => f.rooms.length)) return null;
  const fa = p.floors.filter(f => f.rooms.length).map(f => Math.round(f.rooms.reduce((a, r) => a + r.w * r.l, 0) * 1.12 / 10) * 10);
  const all = p.floors.flatMap(f => f.rooms);
  return { floors: fa, rooms: all.filter(r => r.type === 'kamra' || r.type === 'hall').length, baths: all.filter(r => r.type === 'bath').length, kit: all.filter(r => r.type === 'rasoi').length };
}

function vNaksha() {
  const p = pl(), f = fl(), r = selRoom(), pa = planArea();
  const area = f.rooms.reduce((a, x) => a + x.w * x.l, 0);
  return `<div class="wrap">
  <div class="sec"><h1>नक्शा</h1><div class="seg" style="width:150px"><button class="${PV.mode === '2d' ? 'on' : ''}" data-a="pMode" data-m="2d">2D</button><button class="${PV.mode === '3d' ? 'on' : ''}" data-a="pMode" data-m="3d">3D</button></div></div>
  <div class="row wr" style="margin-bottom:10px">${p.floors.map((x, i) => `<button class="chip ${p.floor === i ? 'on' : ''}" data-a="pFloor" data-i="${i}">${i === 0 ? 'भूतल' : i + 'वीं मंज़िल'}</button>`).join('')}<button class="chip" data-a="pAddFloor">${ic('plus')} मंज़िल</button></div>
  <div class="planwrap">
    ${PV.mode === '2d' ? `<svg id="plan2d" role="img" aria-label="मकान का नक्शा"></svg>` : `<canvas id="plan3d" aria-label="मकान का 3D नक्शा"></canvas>`}
    <div class="floating">${PV.mode === '2d' ? `<button class="ib" data-a="pZoom" data-z=".8" aria-label="बड़ा करें">${ic('zin')}</button><button class="ib" data-a="pZoom" data-z="1.25" aria-label="छोटा करें">${ic('zout')}</button><button class="ib" data-a="pFit" aria-label="पूरा दिखाएँ">${ic('grid')}</button>`
      : `<button class="ib ${PV.spin ? 'on' : ''}" data-a="pSpin" aria-label="घुमाएँ">${ic('rot')}</button><button class="ib ${PV.roof ? 'on' : ''}" data-a="pRoof" aria-label="छत">${ic('house')}</button><button class="ib" data-a="p3z" data-z=".8" aria-label="पास">${ic('zin')}</button><button class="ib" data-a="p3z" data-z="1.25" aria-label="दूर">${ic('zout')}</button>`}</div>
    ${PV.mode === '2d' && !f.rooms.length ? `<div class="pempty"><div class="em">${ic('map')}</div><b>नक्शा अभी खाली है</b><button class="btn pri" data-a="pAuto">${ic('wand')} नक्शा बनाएँ</button></div>` : ''}
    <div class="hint">${PV.mode === '2d' ? (f.rooms.length ? 'खींचकर हटाएँ, कोने से छोटा-बड़ा, दबाकर बदलें' : '') : 'घुमाकर देखें'}</div>
  </div>
  ${PV.mode === '2d' ? `<div class="card" style="margin-top:12px">
    <div class="btns"><button class="btn pri" data-a="pAddRoom">${ic('plus')} कमरा जोड़ें</button><button class="btn" data-a="pTemplate">${ic('wand')} तैयार नक्शा</button></div>
    <div class="fr" style="margin-top:4px"><div><label class="fl" for="pw">प्लॉट चौड़ाई (फुट)</label><input id="pw" inputmode="decimal" value="${p.plotW}" data-plot="plotW"></div><div><label class="fl" for="pln">प्लॉट लंबाई (फुट)</label><input id="pln" inputmode="decimal" value="${p.plotL}" data-plot="plotL"></div></div>
    <small>प्लॉट ${qf(p.plotW * p.plotL)} वर्ग फुट · इस मंज़िल के कमरे ${qf(area)} वर्ग फुट</small></div>` : ''}
  ${r && PV.mode === '2d' ? roomPanel(r) : ''}
  ${pa ? `<div class="card" style="margin-top:12px"><div class="row sb wr"><div><h3>नक्शे से बजट</h3><small>${pa.floors.map((a, i) => (i ? i + 'वीं' : 'भूतल') + ' ' + a).join(' · ')} वर्ग फुट (दीवार समेत) · ${pa.rooms} कमरे · ${pa.baths} बाथरूम</small></div><button class="btn acc" data-a="pToBudget">बजट में भरें</button></div></div>` : ''}
  <p class="mut c" style="font-size:13px;margin-top:14px">${icx('info').replace('class="i"', 'class="i" style="width:16px;height:16px;vertical-align:-3px"')} मज़बूती (नींव, सरिया) इंजीनियर से ज़रूर जँचवाएँ।</p></div>`;
}
function roomPanel(r) {
  const sides = [['n', 'ऊपर'], ['s', 'नीचे'], ['w', 'बाएँ'], ['e', 'दाएँ']];
  return `<div class="card" style="margin-top:12px" id="rpanel">
  <div class="row sb"><h3>${RTM[r.type].em} ${esc(r.name)}</h3><button class="ib" data-a="pDesel" aria-label="बंद">${ic('x')}</button></div>
  <label class="fl">कमरा किस काम का?</label><div class="chips">${RTY.map(t => `<button class="chip ${r.type === t[0] ? 'on' : ''}" data-a="pType" data-t="${t[0]}">${t[2]} ${t[1]}</button>`).join('')}</div>
  <div class="fr" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div><label class="fl" for="rn">नाम</label><input id="rn" value="${esc(r.name)}" data-room="name"></div><div><label class="fl" for="rw">चौड़ाई (फुट)</label><input id="rw" inputmode="decimal" value="${r.w}" data-room="w"></div><div><label class="fl" for="rl">लंबाई (फुट)</label><input id="rl" inputmode="decimal" value="${r.l}" data-room="l"></div></div>
  <label class="fl">दरवाज़ा / खिड़की किस तरफ़?</label>
  <div class="grid g2">${sides.map(([s, n]) => { const d = (r.doors || []).some(x => x.s === s), w = (r.wins || []).some(x => x.s === s); return `<div class="row" style="gap:6px"><span style="width:40px;font-weight:700;flex:none">${n}</span><button style="padding:6px 10px" class="chip ${d ? 'on' : ''}" data-a="pOpen" data-k="doors" data-s="${s}" aria-label="${n} दरवाज़ा">${ic('door')}</button><button style="padding:6px 10px" class="chip ${w ? 'on' : ''}" data-a="pOpen" data-k="wins" data-s="${s}" aria-label="${n} खिड़की">${ic('win')}</button></div>`; }).join('')}</div>
  <div class="btns" style="margin-top:14px"><button class="btn" data-a="pRot">${ic('rot')} घुमाएँ</button><button class="btn" data-a="pDup">${ic('copy')} कॉपी</button><button class="btn bad" data-a="pDel">${ic('trash')} हटाएँ</button></div></div>`;
}

function planMount() {
  cancelAnimationFrame(PV.raf);
  if (PV.mode === '2d') draw2d(); else mount3d();
  $$('[data-plot]').forEach(i => i.onchange = () => { S.plan[i.dataset.plot] = Math.max(5, num(i.value)); PV.vb = null; save(); render(); });
  $$('[data-room]').forEach(i => i.onchange = () => { const r = selRoom(); if (!r) return; const k = i.dataset.room; r[k] = k === 'name' ? i.value.trim() || r.name : Math.max(2, r2(num(i.value))); save(); render(); });
}

/* ----- 2D ----- */
function fitVB() { const p = pl(); const m = 4; PV.vb = { x: -m, y: -m, w: p.plotW + 2 * m, h: p.plotL + 2 * m }; }
function draw2d() {
  const svg = $('#plan2d'); if (!svg) return;
  const p = pl(), f = fl(); if (!PV.vb) fitVB();
  const box = svg.getBoundingClientRect(), ar = box.width / Math.max(1, box.height);
  let { x, y, w, h } = PV.vb; if (w / h < ar) { const nw = h * ar; x -= (nw - w) / 2; w = nw; } else { const nh = w / ar; y -= (nh - h) / 2; h = nh; }
  svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
  let g = '';
  for (let i = 0; i <= p.plotW; i++) g += `<line x1="${i}" y1="0" x2="${i}" y2="${p.plotL}" style="stroke:var(--line)" stroke-width="${i % 5 ? .04 : .09}"/>`;
  for (let j = 0; j <= p.plotL; j++) g += `<line x1="0" y1="${j}" x2="${p.plotW}" y2="${j}" style="stroke:var(--line)" stroke-width="${j % 5 ? .04 : .09}"/>`;
  g += `<rect x="0" y="0" width="${p.plotW}" height="${p.plotL}" fill="none" style="stroke:var(--acc)" stroke-width=".18" stroke-dasharray=".6 .4"/>`;
  g += `<text x="${p.plotW / 2}" y="-1" text-anchor="middle" font-size="1.1" style="fill:var(--mut)">${p.plotW} फुट</text><text x="-1" y="${p.plotL / 2}" text-anchor="middle" font-size="1.1" style="fill:var(--mut)" transform="rotate(-90 -1 ${p.plotL / 2})">${p.plotL} फुट</text>`;
  g += `<text x="${p.plotW / 2}" y="${p.plotL + 2.2}" text-anchor="middle" font-size="1.1" style="fill:var(--mut)">↓ सड़क / सामने</text>`;
  // lower floor ghost
  if (p.floor > 0) for (const r of p.floors[p.floor - 1].rooms) g += `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.l}" fill="none" style="stroke:var(--mut)" stroke-width=".06" stroke-dasharray=".3 .3"/>`;
  for (const r of f.rooms) {
    const t = RTM[r.type] || RTM.kamra, sel = r.id === PV.sel;
    g += `<g data-room-id="${r.id}" style="cursor:move"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.l}" fill="${t.c}" fill-opacity="${sel ? .45 : .28}" style="stroke:var(--ink)" stroke-width=".42"/>`;
    for (const d of r.doors || []) g += opening(r, d, 'door');
    for (const d of r.wins || []) g += opening(r, d, 'win');
    const fs = Math.max(.7, Math.min(1.3, Math.min(r.w, r.l) / 6));
    g += `<text x="${r.x + r.w / 2}" y="${r.y + r.l / 2 - fs * .2}" text-anchor="middle" font-size="${fs}" font-weight="700" style="fill:var(--ink);pointer-events:none">${esc(r.name)}</text><text x="${r.x + r.w / 2}" y="${r.y + r.l / 2 + fs * 1.05}" text-anchor="middle" font-size="${fs * .8}" opacity=".7" style="fill:var(--ink);pointer-events:none">${qf(r.w)}×${qf(r.l)}</text></g>`;
    if (sel) for (const [hx, hy, hk] of [[r.x, r.y, 'nw'], [r.x + r.w, r.y + r.l, 'se'], [r.x + r.w, r.y, 'ne'], [r.x, r.y + r.l, 'sw']]) g += `<circle cx="${hx}" cy="${hy}" r=".9" stroke="#fff" stroke-width=".2" data-h="${hk}" style="fill:var(--pri);cursor:nwse-resize"/>`;
  }
  svg.innerHTML = g;
  bind2d(svg);
}
function opening(r, d, kind) {
  const len = kind === 'door' ? Math.min(3.5, (d.s === 'n' || d.s === 's' ? r.w : r.l) - 1) : Math.min(4, (d.s === 'n' || d.s === 's' ? r.w : r.l) - 1);
  const pos = d.p ?? .5; let x1, y1, x2, y2;
  if (d.s === 'n' || d.s === 's') { const cx = r.x + r.w * pos; x1 = cx - len / 2; x2 = cx + len / 2; y1 = y2 = d.s === 'n' ? r.y : r.y + r.l; }
  else { const cy = r.y + r.l * pos; y1 = cy - len / 2; y2 = cy + len / 2; x1 = x2 = d.s === 'w' ? r.x : r.x + r.w; }
  if (kind === 'win') return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2fa8ff" stroke-width=".6"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width=".15"/>`;
  // door: gap + swing arc into the room
  const inx = d.s === 'w' ? 1 : d.s === 'e' ? -1 : 0, iny = d.s === 'n' ? 1 : d.s === 's' ? -1 : 0;
  const ax = x1 + inx * len, ay = y1 + iny * len;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--card)" stroke-width=".55"/><path d="M${x1} ${y1} L${ax} ${ay} A${len} ${len} 0 0 ${d.s === 'n' || d.s === 'e' ? 0 : 1} ${x2} ${y2}" fill="none" style="stroke:var(--acc)" stroke-width=".12"/>`;
}
function svgPt(svg, e) { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }
const snap = v => Math.round(v * 2) / 2;
function bind2d(svg) {
  let drag = null; const pts = new Map();
  svg.onpointerdown = e => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    svg.setPointerCapture(e.pointerId);
    if (pts.size === 2) { drag = { pinch: true, d0: pdist(pts), vb: Object.assign({}, PV.vb) }; return; }
    const pt = svgPt(svg, e), hEl = e.target.closest('[data-h]'), rEl = e.target.closest('[data-room-id]');
    if (hEl) { const r = selRoom(); drag = { kind: 'resize', h: hEl.dataset.h, r, o: { x: r.x, y: r.y, w: r.w, l: r.l }, p: pt }; return; }
    if (rEl) { const id = rEl.dataset.roomId, r = fl().rooms.find(x => x.id === id); drag = { kind: 'move', r, o: { x: r.x, y: r.y }, p: pt, moved: false, was: PV.sel === id }; if (PV.sel !== id) { PV.sel = id; draw2d(); } return; }
    drag = { kind: 'pan', p: { x: e.clientX, y: e.clientY }, vb: Object.assign({}, PV.vb), moved: false };
  };
  svg.onpointermove = e => {
    if (!drag) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (drag.pinch) { if (pts.size < 2) return; const k = drag.d0 / pdist(pts); zoomVB(k, drag.vb); draw2d(); return; }
    if (drag.kind === 'pan') { const s = PV.vb.w / svg.getBoundingClientRect().width; const dx = (e.clientX - drag.p.x), dy = (e.clientY - drag.p.y); if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; PV.vb.x = drag.vb.x - dx * s; PV.vb.y = drag.vb.y - dy * s; draw2d(); return; }
    const pt = svgPt(svg, e), dx = pt.x - drag.p.x, dy = pt.y - drag.p.y, r = drag.r, o = drag.o;
    if (drag.kind === 'move') { if (Math.abs(dx) + Math.abs(dy) > .3) drag.moved = true; r.x = snap(o.x + dx); r.y = snap(o.y + dy); }
    else {
      const h = drag.h;
      if (h.includes('e')) r.w = Math.max(2, snap(o.w + dx)); if (h.includes('s')) r.l = Math.max(2, snap(o.l + dy));
      if (h.includes('w')) { const nx = Math.min(snap(o.x + dx), o.x + o.w - 2); r.w = o.w + (o.x - nx); r.x = nx; }
      if (h.includes('n')) { const ny = Math.min(snap(o.y + dy), o.y + o.l - 2); r.l = o.l + (o.y - ny); r.y = ny; }
    }
    draw2d();
  };
  const up = e => {
    pts.delete(e.pointerId);
    if (!drag) return;
    const d = drag; drag = pts.size ? drag : null; if (d.pinch && pts.size) return; drag = null;
    if (d.kind === 'pan' && !d.moved && PV.sel) { PV.sel = null; render(); return; }
    if (d.kind === 'move' || d.kind === 'resize') { save(); if (d.kind === 'move' && !d.moved || d.kind === 'resize' || !d.was) { const y = scrollY; render(); scrollTo(0, y); } }
  };
  svg.onpointerup = up; svg.onpointercancel = up;
  svg.onwheel = e => { e.preventDefault(); zoomVB(e.deltaY > 0 ? 1.1 : .9); draw2d(); };
}
function pdist(pts) { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; }
function zoomVB(k, base = PV.vb) { const cx = base.x + base.w / 2, cy = base.y + base.h / 2, w = Math.min(400, Math.max(6, base.w * k)), h = base.h * (w / base.w); PV.vb = { x: cx - w / 2, y: cy - h / 2, w, h }; }

function freeSpot(w, l) {
  const p = pl(), rs = fl().rooms;
  for (let y = 0; y <= p.plotL - l; y += 1) for (let x = 0; x <= p.plotW - w; x += 1) if (!rs.some(r => x < r.x + r.w && x + w > r.x && y < r.y + r.l && y + l > r.y)) return { x, y };
  return { x: 0, y: 0 };
}
function addRoom(type) {
  const t = RTM[type], sz = { kamra: [12, 12], hall: [14, 16], rasoi: [10, 9], bath: [6, 8], sidhi: [8, 12], baramda: [20, 8], store: [6, 6], puja: [5, 5], parking: [10, 16] }[type] || [10, 10];
  const n = fl().rooms.filter(r => r.type === type).length;
  const at = freeSpot(sz[0], sz[1]);
  const r = { id: uid(), type, name: t.n.split(' / ')[0] + (n ? ' ' + (n + 1) : ''), x: at.x, y: at.y, w: sz[0], l: sz[1], doors: [{ s: type === 'baramda' || type === 'parking' ? 's' : 'n', p: .5 }], wins: type === 'bath' || type === 'store' || type === 'sidhi' ? [] : [{ s: 'e', p: .5 }] };
  fl().rooms.push(r); PV.sel = r.id; save(); render();
}
function template(rooms, baths) {
  const p = pl(), W = p.plotW, L = p.plotL, R = [];
  const add = (type, name, x, y, w, l, doors, wins) => R.push({ id: uid(), type, name, x: r2(x), y: r2(y), w: r2(w), l: r2(l), doors: doors.map(s => ({ s, p: .5 })), wins: wins.map(s => ({ s, p: .5 })) });
  const fd = Math.max(6, Math.round(L * .16)); // front verandah / parking at road side (bottom)
  const top = L - fd, lw = Math.round(W * .52), rw = W - lw;
  const nb = Math.max(1, rooms - 1);
  const bl = top / nb;
  for (let i = 0; i < nb; i++) add('kamra', 'कमरा ' + (i + 1), 0, i * bl, lw, bl, ['e'], ['w']);
  const hallL = Math.round(top * .42), kitL = Math.round(top * .26), bathL = top - hallL - kitL;
  add('rasoi', 'रसोई', lw, 0, rw * (baths > 1 ? .55 : .6), kitL, ['s'], ['n']);
  add('sidhi', 'सीढ़ी', lw + rw * (baths > 1 ? .55 : .6), 0, rw * (baths > 1 ? .45 : .4), kitL, ['s'], []);
  const bw = rw / Math.max(1, baths);
  for (let i = 0; i < baths; i++) add('bath', 'बाथरूम' + (baths > 1 ? ' ' + (i + 1) : ''), lw + i * bw, kitL, bw, bathL, ['s'], []);
  add('hall', 'हॉल', lw, kitL + bathL, rw, hallL, ['s'], ['e']);
  add('baramda', 'बरामदा', 0, top, W, fd, ['n'], []);
  fl().rooms = R; PV.sel = null; PV.vb = null; save('तैयार नक्शा लगा, अब कमरे खींचकर बदलें'); render();
}

/* ----- 3D ----- */
function mount3d() {
  const cv = $('#plan3d'); if (!cv) return;
  const p = pl(); if (!PV.dist) PV.dist = Math.max(p.plotW, p.plotL) * 2.1;
  const ptrs = new Map(); let last = null, d0 = 0, dist0 = 0;
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (ptrs.size === 2) { d0 = pdist(ptrs); dist0 = PV.dist; } last = { x: e.clientX, y: e.clientY }; PV.spin = false; };
  cv.onpointermove = e => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) { PV.dist = Math.max(15, Math.min(400, dist0 * d0 / pdist(ptrs))); draw3d(); return; }
    PV.yaw += (e.clientX - last.x) * .01; PV.pitch = Math.max(.12, Math.min(1.45, PV.pitch + (e.clientY - last.y) * .01)); last = { x: e.clientX, y: e.clientY }; draw3d();
  };
  const up = e => { ptrs.delete(e.pointerId); };
  cv.onpointerup = up; cv.onpointercancel = up;
  cv.onwheel = e => { e.preventDefault(); PV.dist = Math.max(15, Math.min(400, PV.dist * (e.deltaY > 0 ? 1.1 : .9))); draw3d(); };
  const loop = () => { if (!$('#plan3d')) return; if (PV.spin) { PV.yaw += .006; draw3d(); } PV.raf = requestAnimationFrame(loop); };
  draw3d(); loop();
}
function shade(hex, k) { const n = parseInt(hex.slice(1), 16); const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.round(Math.min(255, v * k))); return `rgb(${c})`; }
function draw3d() {
  const cv = $('#plan3d'); if (!cv) return;
  const dpr = Math.min(2, devicePixelRatio || 1), bw = cv.clientWidth, bh = cv.clientHeight;
  if (cv.width !== bw * dpr) { cv.width = bw * dpr; cv.height = bh * dpr; }
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, bw, bh);
  const p = pl(), cx = p.plotW / 2, cz = p.plotL / 2, levels = p.floors.length;
  const cy = levels * WALLH / 2.6;
  const cyw = Math.cos(PV.yaw), syw = Math.sin(PV.yaw), cp = Math.cos(PV.pitch), sp = Math.sin(PV.pitch), f = Math.min(bw, bh) * 1.25;
  const proj = (x, y, z) => { x -= cx; y -= cy; z -= cz; const x1 = x * cyw - z * syw, z1 = x * syw + z * cyw; const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp + PV.dist; return [bw / 2 + f * x1 / z2, bh / 2 - f * y2 / z2, z2]; };
  const faces = [];
  const quad = (pts, fill, stroke, bias = 0) => { const P2 = pts.map(q => proj(...q)); if (P2.some(q => q[2] < 1)) return; faces.push({ P2, fill, stroke, z: P2.reduce((a, q) => a + q[2], 0) / P2.length + bias }); };
  // ground
  const gr = 6; quad([[-gr, 0, -gr], [p.plotW + gr, 0, -gr], [p.plotW + gr, 0, p.plotL + gr], [-gr, 0, p.plotL + gr]], '#8cc78a', null, 1e5);
  quad([[0, .02, 0], [p.plotW, .02, 0], [p.plotW, .02, p.plotL], [0, .02, p.plotL]], '#cdbf9f', null, 9e4);
  const light = [.55, .35, .75];
  p.floors.forEach((fl2, lv) => {
    const y0 = lv * (WALLH + .8);
    for (const r of fl2.rooms) {
      const t = RTM[r.type] || RTM.kamra, x0 = r.x, z0 = r.y, x1 = r.x + r.w, z1 = r.y + r.l, open = r.type === 'baramda' || r.type === 'parking';
      quad([[x0, y0 + .1, z0], [x1, y0 + .1, z0], [x1, y0 + .1, z1], [x0, y0 + .1, z1]], shade(t.c, .95), 'rgba(0,0,0,.25)', 5e3 - lv * 10);
      if (lv) quad([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], '#c9ccd4', null, 5e3 + 1 - lv * 10);
      const hgt = open ? 3.2 : WALLH;
      const walls = [['n', x0, z0, x1, z0, [0, 0, -1]], ['s', x0, z1, x1, z1, [0, 0, 1]], ['w', x0, z0, x0, z1, [-1, 0, 0]], ['e', x1, z0, x1, z1, [1, 0, 0]]];
      for (const [s, ax, az, bx, bz, nrm] of walls) {
        const rx = nrm[0] * cyw - nrm[2] * syw; const lit = .62 + .38 * Math.max(0, rx * light[0] + nrm[0] * 0 + (nrm[0] * syw + nrm[2] * cyw) * -light[2] * .6 + .3);
        quad([[ax, y0, az], [bx, y0, bz], [bx, y0 + hgt, bz], [ax, y0 + hgt, az]], shade('#f1ece2', lit), 'rgba(60,50,40,.35)');
        const len = Math.hypot(bx - ax, bz - az);
        for (const [kind, arr] of [['door', r.doors || []], ['win', r.wins || []]]) for (const d of arr) {
          if (d.s !== s || open) continue;
          const ow = kind === 'door' ? Math.min(3.5, len - 1) : Math.min(4, len - 1), oc = (d.p ?? .5) * len, a0 = (oc - ow / 2) / len, a1 = (oc + ow / 2) / len;
          const ox = nrm[0] * .06, oz = nrm[2] * .06, ya = y0 + (kind === 'door' ? 0 : 3), yb = y0 + (kind === 'door' ? 7 : 7);
          const P = a => [ax + (bx - ax) * a + ox, az + (bz - az) * a + oz];
          const [p0x, p0z] = P(a0), [p1x, p1z] = P(a1);
          quad([[p0x, ya, p0z], [p1x, ya, p1z], [p1x, yb, p1z], [p0x, yb, p0z]], kind === 'door' ? '#8a5a35' : '#7cc4ff', 'rgba(0,0,0,.3)', -.05);
        }
      }
      if (PV.roof || lv < levels - 1) { if (PV.roof && lv === levels - 1) quad([[x0 - .4, y0 + hgt + .6, z0 - .4], [x1 + .4, y0 + hgt + .6, z0 - .4], [x1 + .4, y0 + hgt + .6, z1 + .4], [x0 - .4, y0 + hgt + .6, z1 + .4]], '#b9bec9', 'rgba(0,0,0,.2)', -2); }
    }
  });
  faces.sort((a, b) => b.z - a.z);
  for (const fc of faces) { g.beginPath(); fc.P2.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = fc.fill; g.fill(); if (fc.stroke) { g.strokeStyle = fc.stroke; g.lineWidth = 1; g.stroke(); } }
  if (!p.floors.some(x => x.rooms.length)) { g.fillStyle = '#8a94ad'; g.font = '600 16px "Baloo 2",sans-serif'; g.textAlign = 'center'; g.fillText('पहले 2D में कमरे बनाएँ', bw / 2, bh / 2); }
}

const PLAN_ACT = {
  pMode: d => { PV.mode = d.m; render(); },
  pFloor: d => { S.plan.floor = +d.i; PV.sel = null; render(); },
  pAddFloor: async () => { const p = pl(); const copy = p.floors[p.floors.length - 1].rooms.length && await ask('नई मंज़िल में नीचे वाले कमरे कॉपी कर दें?', 'हाँ, कॉपी करें'); p.floors.push({ rooms: copy ? JSON.parse(JSON.stringify(p.floors[p.floors.length - 1].rooms)).map(r => (r.id = uid(), r)) : [] }); p.floor = p.floors.length - 1; PV.sel = null; save(); render(); },
  pZoom: d => { zoomVB(+d.z); draw2d(); }, pFit: () => { fitVB(); draw2d(); },
  p3z: d => { PV.dist = Math.max(15, Math.min(400, PV.dist * +d.z)); draw3d(); },
  pSpin: () => { PV.spin = !PV.spin; render(); }, pRoof: () => { PV.roof = !PV.roof; render(); },
  pAddRoom: () => sheet('कौन सा कमरा?', `<div class="grid g2">${RTY.map(t => `<button class="tile" data-a="pNew" data-t="${t[0]}"><span class="em">${t[2]}</span><b>${t[1]}</b></button>`).join('')}</div>`),
  pNew: d => { closeSheet(); addRoom(d.t); },
  pTemplate: () => { const pr = S.profile; sheet('तैयार नक्शा', `<p style="margin-top:0">प्लॉट ${pl().plotW} × ${pl().plotL} फुट के लिए नक्शा बनेगा। इस मंज़िल के अभी के कमरे हट जाएँगे।</p><div class="grid g2">${[[2, 1], [3, 1], [3, 2], [4, 2]].map(([r, b]) => `<button class="tile" data-a="pTpl" data-r="${r}" data-b="${b}"><span class="em">🏠</span><b>${r - 1} कमरे + हॉल</b><span class="mut">${b} बाथरूम, रसोई, सीढ़ी, बरामदा</span></button>`).join('')}</div>`); },
  pTpl: d => { closeSheet(); template(+d.r, +d.b); },
  pAuto: () => { const pr = S.profile; template(Math.max(2, Math.min(4, (pr.rooms || 2) + 1)), Math.max(1, Math.min(2, pr.baths || 1))); },
  pDesel: () => { PV.sel = null; render(); },
  pType: d => { const r = selRoom(); if (!r) return; const old = RTM[r.type].n.split(' / ')[0]; r.type = d.t; if (r.name.startsWith(old)) r.name = RTM[d.t].n.split(' / ')[0]; save(); render(); },
  pOpen: d => { const r = selRoom(); if (!r) return; r[d.k] = r[d.k] || []; const i = r[d.k].findIndex(x => x.s === d.s); if (i >= 0) r[d.k].splice(i, 1); else r[d.k].push({ s: d.s, p: .5 }); save(); render(); },
  pRot: () => { const r = selRoom(); if (!r) return; [r.w, r.l] = [r.l, r.w]; const m = { n: 'e', e: 's', s: 'w', w: 'n' }; (r.doors || []).forEach(x => x.s = m[x.s]); (r.wins || []).forEach(x => x.s = m[x.s]); save(); render(); },
  pDup: () => { const r = selRoom(); if (!r) return; const c = JSON.parse(JSON.stringify(r)); c.id = uid(); const at = freeSpot(c.w, c.l); c.x = at.x; c.y = at.y; fl().rooms.push(c); PV.sel = c.id; save(); render(); },
  pDel: () => { fl().rooms = fl().rooms.filter(r => r.id !== PV.sel); PV.sel = null; save(); render(); },
  pToBudget: async () => { const pa = planArea(); if (!pa) return; if (!(await ask(`मकान की जानकारी नक्शे से भर दें? ${pa.floors.length} मंज़िल, ${pa.floors.join(' + ')} वर्ग फुट, ${pa.rooms} कमरे, ${pa.baths} बाथरूम।`, 'भर दें'))) return; Object.assign(S.profile, { floors: pa.floors, rooms: pa.rooms || S.profile.rooms, baths: pa.baths, kitchens: pa.kit || S.profile.kitchens }); delete S.profile.stairs; save('बजट नक्शे से अपडेट हुआ'); go('budget'); }
};
