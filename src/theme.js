/* ===== design: icon set, theme (light/dark), language (hi/en) ===== */
Object.assign(IP, {
  // stages
  s_mitti: '<path d="M2 19h20"/><path d="M4 19c1.5-4.5 4.5-7 8-7s6.5 2.5 8 7"/><path d="M9 15h.01M13 14h.01M15.5 16h.01"/>',
  s_neev: '<path d="M3 21h18"/><path d="M5 21v-4h14v4"/><path d="M9 17V5h6v12"/><path d="M9 9h6M9 13h6"/>',
  s_kursi: '<path d="M2 20h20"/><rect x="4" y="13" width="16" height="7" rx="1"/><path d="M4 16.5h16M9 13v3.5M15 13v3.5M12 16.5V20"/><path d="M4 10h16"/>',
  s_chinai: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.7h18M3 14.3h18M9 5v4.7M15 5v4.7M6 9.7v4.6M12 9.7v4.6M18 9.7v4.6M9 14.3V19M15 14.3V19"/>',
  s_lintel: '<path d="M2 6h20M2 9h20"/><path d="M5 9v12M19 9v12"/><path d="M3 21h4M17 21h4"/>',
  s_chhat: '<path d="M2 8h20v3H2z"/><path d="M5 11v10M19 11v10M12 11v10"/><path d="M7 5l2-2M12 5l2-2M17 5l2-2"/>',
  s_sidhi: '<path d="M3 21h5v-4.5h4.5V12H17V7.5h4V3"/>',
  s_plaster: '<path d="M3 16 13 6l5 5-10 10H3z"/><path d="m15 9 5-5"/>',
  s_tile: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M12 3v18"/>',
  s_bijli: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  s_pani: '<path d="M12 3s6 6.7 6 11a6 6 0 0 1-12 0c0-4.3 6-11 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
  s_toilet: '<path d="M7 3h7v7H7z"/><path d="M4 10h15c0 4-3 7-7 7h-1l-1 4h6"/>',
  s_darwaza: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M3 21h18M14.5 12h.01"/>',
  s_grill: '<path d="M3 6h18M3 21h18M6 6v15M10 6v15M14 6v15M18 6v15"/>',
  s_paint: '<rect x="3" y="3" width="14" height="6" rx="1.5"/><path d="M17 6h3v5h-8v3"/><rect x="10.5" y="14" width="3" height="7" rx="1"/>',
  s_rasoi: '<path d="M3 10h18"/><path d="M5 10v4a5 5 0 0 0 5 5h4a5 5 0 0 0 5-5v-4"/><path d="M9 3c0 2-1 2-1 4M13 3c0 2-1 2-1 4M17 3c0 2-1 2-1 4"/>',
  s_bahar: '<path d="M4 21V8l2-3 2 3v13M16 21V8l2-3 2 3v13"/><path d="M8 10h8M8 16h8"/>',
  s_other: '<path d="m3 7 9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
  // items & people
  bag: '<path d="M6 4h12l-1 4H7z"/><path d="M7 8 5 20h14L17 8"/><path d="M9 13h6"/>',
  rod: '<path d="M4 20 20 4M7 21 21 7M3 17 17 3"/>',
  sand: '<path d="M2 20h20"/><path d="M4 20l5-9 4 5 3-3 4 7"/>',
  stone: '<path d="M4 15 7 8l6-2 6 4 1 6-5 4H8z"/>',
  hat: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M2 15h20v3H2zM10 7V5h4v2"/>',
  doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  store: '<path d="M3 9 5 4h14l2 5"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v8h14v-8M10 21v-5h4v5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><path d="M16 14.5h.01"/>',
  coins: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  tag: '<path d="M3 12V3h9l9 9-9 9z"/><path d="M7.5 7.5h.01"/>',
  ledger: '<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z"/><path d="M5 17a2 2 0 0 1 2-2h12M9 7h6M9 11h4"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  auto: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  note: '<path d="M4 4h16v12l-4 4H4z"/><path d="M16 20v-4h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
});

/* give every stage, item, type and role a line icon instead of an emoji */
const ITEM_IC = { cement: 'bag', steel: 'rod', brick: 's_chinai', sand: 'sand', gitti: 'stone', mitti: 's_mitti', tile: 's_tile', marble: 's_tile', granite: 's_tile', paint: 's_paint', putty: 's_paint', primer: 's_paint', wire: 's_bijli', switch: 's_bijli', mcb: 's_bijli', fan: 's_bijli', light: 's_bijli', pipe: 's_pani', tank: 's_pani', sanitary: 's_toilet', door: 's_darwaza', window: 's_darwaza', grill: 's_grill', mistri: 'hat', labour: 'hat' };
const icx = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IP[n] || IP.s_other}</svg>`;
function iconize() {
  for (const s of STAGES) s.em = icx('s_' + s.k);
  for (const r of RATES) {
    const k = r[0], g = r[4];
    const n = ITEM_IC[k] || Object.keys(ITEM_IC).find(x => k.includes(x)) && ITEM_IC[Object.keys(ITEM_IC).find(x => k.includes(x))] || (g === 'lab' ? 'hat' : 'bag');
    r[5] = icx(n); if (RT[k]) RT[k].em = r[5];
  }
}

/* ---------- theme ---------- */
function applyTheme() {
  const t = (S.settings && S.settings.theme) || 'auto';
  const r = document.documentElement;
  if (t === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', t);
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelectorAll('meta[name=theme-color]').forEach(m => m.content = dark ? '#0f1317' : '#f2f3ef');
  const b = document.querySelector('[data-a=theme]'); if (b) { b.innerHTML = ic(t === 'dark' ? 'moon' : t === 'light' ? 'sun' : 'auto'); b.setAttribute('aria-label', 'रंग: ' + ({ auto: 'फ़ोन जैसा', light: 'हल्का', dark: 'गहरा' })[t]); }
}
function cycleTheme() { const o = ['auto', 'light', 'dark']; S.settings.theme = o[(o.indexOf(S.settings.theme || 'auto') + 1) % 3]; applyTheme(); save(); if (V.tab === 'naksha') render(); }

/* ---------- language: Hindi source, English by dictionary (EN) + transliteration fallback ---------- */
const DEV = /[\u0900-\u097F]+(?:[ ,.'"’/()\-–:?!।]*[\u0900-\u097F]+)*[।?!]?/g;
const lang = () => (S.settings && S.settings.lang) || 'hi';
const TL = (() => {
  const V0 = { 'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ऋ': 'ri', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'ऑ': 'o' };
  const M = { 'ा': 'a', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ri', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ॉ': 'o', 'ं': 'n', 'ँ': 'n', 'ः': 'h', '्': '', '़': '' };
  const C = { 'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'n', 'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'n', 'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n', 'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n', 'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm', 'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v', 'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h', 'ळ': 'l' };
  const NUK = { 'क': 'q', 'ख': 'kh', 'ग': 'g', 'ज': 'z', 'ड': 'r', 'ढ': 'rh', 'फ': 'f' };
  return w => {
    // syllables: {c: consonant latin, v: vowel latin, inh: inherent a}
    const T = [];
    for (let i = 0; i < w.length; i++) {
      const ch = w[i];
      if (C[ch]) {
        let c = C[ch], j = i + 1;
        if (w[j] === '़') { c = NUK[ch] || c; j++; }
        const m = w[j];
        if (m === '्') { T.push({ c, v: '' }); i = j; continue; }
        if (m && M[m] !== undefined && !'ंँः'.includes(m)) { T.push({ c, v: M[m] }); i = j; continue; }
        T.push({ c, v: 'a', inh: 1 }); i = j - 1; continue;
      }
      if (V0[ch]) { T.push({ c: '', v: V0[ch], ind: 1 }); continue; }
      if ('ंँ'.includes(ch)) { if (T.length) T[T.length - 1].n = 'n'; else T.push({ c: 'n', v: '' }); continue; }
      if (ch === 'ः') { T.push({ c: 'h', v: '' }); continue; }
      if (ch === '।') { T.push({ c: '.', v: '' }); continue; }
      if (/[\u0966-\u096F]/.test(ch)) { T.push({ c: String(ch.charCodeAt(0) - 0x966), v: '' }); continue; }
      if (M[ch] !== undefined) continue;
      T.push({ c: ch, v: '', x: 1 });
    }
    // schwa deletion: word-final, and VC_CV in the middle (right to left)
    const isC = t => t && !t.x && !t.ind && /[a-z]/.test(t.c);
    for (let i = T.length - 1; i >= 0; i--) {
      const t = T[i]; if (!t.inh) continue;
      const nx = T[i + 1];
      const endW = !nx || nx.x;
      if (endW) { if (i > 0 && !T[i - 1].x && !t.n) t.v = ''; continue; }
      const pv = T[i - 1];
      if (i > 0 && pv && !pv.x && pv.v && !pv.n && isC(nx) && nx.v && !t.n) t.v = '';
    }
    const o = T.map(t => t.c + t.v + (t.n || '')).join('');
    return o.replace(/(^|[\s/(\-])([a-z])/g, (a, s, c) => s + c.toUpperCase());
  };
})();
const PUN = /^[ ,.'"’/()\-–:?!।]+|[ ,.'"’/()\-–:?!।]+$/g;
function enRun(run) {
  const lead = run.match(/^[ ,.'"’/()\-–:?!।]*/)[0], tail = run.match(/[ ,.'"’/()\-–:?!।]*$/)[0];
  const core = run.slice(lead.length, run.length - tail.length);
  const fix = s => s.replace(/।/g, '.');
  if (EN[core] !== undefined) return fix(lead) + EN[core] + fix(tail);
  const w = core.split(/\s+/); const out = [];
  for (let i = 0; i < w.length;) {
    let hit = 0;
    for (let j = w.length; j > i; j--) { const k = w.slice(i, j).join(' ').replace(PUN, ''); if (EN[k] !== undefined) { out.push(EN[k] + fix((w[j - 1].match(/[ ,.'"’/()\-–:?!।]+$/) || [''])[0])); hit = j; break; } }
    if (hit) { i = hit; continue; }
    const p = w[i].match(/^([^\u0900-\u097F]*)(.*?)([^\u0900-\u097F]*)$/);
    out.push(p[1] + TL(p[2]) + fix(p[3])); i++;
  }
  return fix(lead) + out.join(' ').replace(/\s+([,.?!])/g, '$1') + fix(tail);
}
const toEn = s => s.replace(DEV, enRun);
const T = s => lang() === 'en' ? toEn(s) : s; // for strings that never reach the DOM (speech excluded)
const TATTR = ['placeholder', 'aria-label', 'title', 'alt'];
function trNode(n) {
  if (n.nodeType === 3) {
    if (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) return;
    if (lang() === 'en') {
      if (n.__o === undefined && /[\u0900-\u097F]/.test(n.data)) {
        const op = n.parentNode && n.parentNode.nodeName === 'OPTION' ? n.parentNode : null;
        if (op && !op.hasAttribute('value')) op.setAttribute('value', op.textContent);
        n.__o = n.data; n.__busy = 1; n.data = toEn(n.data); n.__t = n.data;
      } else if (n.__o !== undefined && n.data !== n.__t) { n.__o = undefined; trNode(n); }
    } else if (n.__o !== undefined) { if (n.data === n.__t) n.data = n.__o; n.__o = undefined; }
    return;
  }
  if (n.nodeType !== 1) return;
  if (n.closest && n.closest('[data-notr]')) return;
  for (const a of TATTR) {
    if (!n.hasAttribute(a)) continue;
    n.__oa = n.__oa || {};
    if (lang() === 'en') { const v = n.getAttribute(a); if (/[\u0900-\u097F]/.test(v)) { n.__oa[a] = v; n.setAttribute(a, toEn(v)); } }
    else if (n.__oa[a]) { n.setAttribute(a, n.__oa[a]); delete n.__oa[a]; }
  }
  for (const c of n.childNodes) trNode(c);
}
let trObs = null;
function trInit() {
  trObs = new MutationObserver(ms => {
    if (lang() !== 'en') return;
    trObs.disconnect();
    for (const m of ms) { if (m.type === 'characterData') trNode(m.target); else m.addedNodes.forEach(trNode); if (m.type === 'attributes') trNode(m.target); }
    trObs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: TATTR });
  });
  trObs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: TATTR });
  applyLang();
}
function applyLang() {
  document.documentElement.lang = lang() === 'en' ? 'en' : 'hi';
  document.title = lang() === 'en' ? 'House Ledger' : 'मकान हिसाब';
  if (trObs) trObs.disconnect();
  trNode(document.body);
  if (trObs) trObs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: TATTR });
  const b = document.querySelector('[data-a=lang]'); if (b) { b.textContent = lang() === 'en' ? 'हि' : 'EN'; b.setAttribute('aria-label', lang() === 'en' ? 'हिंदी में देखें' : 'Switch to English'); b.setAttribute('data-notr', ''); }
}
function toggleLang() { S.settings.lang = lang() === 'en' ? 'hi' : 'en'; save(); closeSheet(); render(); applyLang(); }
