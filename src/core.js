/* ===== core: utils, icons, storage, platform ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const num = v => { const n = parseFloat(String(v ?? '').replace(/[,₹\s]/g, '').replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d))); return isFinite(n) ? n : 0; };
const r2 = n => Math.round(n * 100) / 100;
const inr = n => '₹' + Math.round(n || 0).toLocaleString('en-IN');
const qf = n => (Math.round((n || 0) * 10) / 10).toLocaleString('en-IN');
function short(n) {
  n = Math.round(n || 0); const a = Math.abs(n);
  if (a >= 1e7) return '₹' + r2(n / 1e7).toLocaleString('en-IN') + ' करोड़';
  if (a >= 1e5) return '₹' + r2(n / 1e5).toLocaleString('en-IN') + ' लाख';
  if (a >= 1e3) return '₹' + r2(n / 1e3).toLocaleString('en-IN') + ' हज़ार';
  return inr(n);
}
function today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
const MON = ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'];
function dfmt(s) { if (!s) return ''; const [y, m, d] = s.split('-').map(Number); return d + ' ' + MON[m - 1] + (y !== new Date().getFullYear() ? ' ' + y : ''); }

const IP = {
  home: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  list: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v3M8 18h4"/>',
  map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  spk: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
  cam: '<path d="M4 7h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
  dl: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  ul: '<path d="M12 15V3M7 8l5-5 5 5M4 20h16"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
  cube: '<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
  grid: '<path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/>',
  door: '<path d="M6 21V3h12v18M3 21h18"/><circle cx="14.5" cy="12" r=".8"/>',
  win: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 4v16M4 12h16"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
  rot: '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/>',
  zin: '<circle cx="11" cy="11" r="7"/><path d="M11 8v6M8 11h6M21 21l-5-5"/>',
  zout: '<circle cx="11" cy="11" r="7"/><path d="M8 11h6M21 21l-5-5"/>',
  wand: '<path d="M4 20 16 8M14 4v2M18 8h2M17 5l1.5-1.5M12 2l.5 1.5"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  pay: '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/>',
  sync: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  print: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',
  house: '<path d="M3 11 12 3l9 8M5 10v10h14V10"/><rect x="9" y="13" width="6" height="7"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IP[n] || ''}</svg>`;

/* ---------- storage (IndexedDB with localStorage fallback) ---------- */
const DBN = 'makaan-hisab';
let idb = null;
function idbOpen() {
  return new Promise(res => {
    try {
      const rq = indexedDB.open(DBN, 1);
      rq.onupgradeneeded = () => { const d = rq.result; d.createObjectStore('kv'); d.createObjectStore('photos'); };
      rq.onsuccess = () => { idb = rq.result; res(idb); };
      rq.onerror = () => res(null);
    } catch (e) { res(null); }
  });
}
function idbGet(store, key) {
  return new Promise(res => {
    if (!idb) { try { res(JSON.parse(localStorage.getItem(DBN + ':' + store + ':' + key))); } catch (e) { res(null); } return; }
    try { const rq = idb.transaction(store).objectStore(store).get(key); rq.onsuccess = () => res(rq.result ?? null); rq.onerror = () => res(null); } catch (e) { res(null); }
  });
}
function idbSet(store, key, val) {
  return new Promise(res => {
    if (!idb) { try { localStorage.setItem(DBN + ':' + store + ':' + key, JSON.stringify(val)); } catch (e) { } res(); return; }
    try { const tx = idb.transaction(store, 'readwrite'); tx.objectStore(store).put(val, key); tx.oncomplete = res; tx.onerror = res; } catch (e) { res(); }
  });
}
function idbDel(store, key) {
  return new Promise(res => {
    if (!idb) { try { localStorage.removeItem(DBN + ':' + store + ':' + key); } catch (e) { } res(); return; }
    try { const tx = idb.transaction(store, 'readwrite'); tx.objectStore(store).delete(key); tx.oncomplete = res; tx.onerror = res; } catch (e) { res(); }
  });
}
function idbKeys(store) {
  return new Promise(res => {
    if (!idb) { const p = DBN + ':' + store + ':'; try { res(Object.keys(localStorage).filter(k => k.startsWith(p)).map(k => k.slice(p.length))); } catch (e) { res([]); } return; }
    try { const rq = idb.transaction(store).objectStore(store).getAllKeys(); rq.onsuccess = () => res(rq.result || []); rq.onerror = () => res([]); } catch (e) { res([]); }
  });
}

/* ---------- platform adapter: claude.ai page or standalone PWA ---------- */
const P = { inClaude: !!(window.claude && window.claude.use), db: null, uid: null, dict: null, dl: null, sample: null, tts: null, cloudReady: false };
async function platformInit() {
  if (!P.inClaude) return;
  const use = n => window.claude.use(n).catch(() => null);
  use('dictation').then(d => { P.dict = d; render(); });
  use('downloads').then(d => { P.dl = d; });
  use('sample').then(s => { P.sample = s; });
  use('tts').then(t => { P.tts = t; });
  const [db, user] = await Promise.all([use('db'), use('user')]);
  if (!db || !user) return;
  try { P.uid = await user.id(); } catch (e) { return; }
  if (!P.uid) return;
  P.db = db;
  cloudLoad();
}
function cloudDoc() { return P.db.doc('data/users/' + P.uid + '/state'); }
async function cloudLoad() {
  try {
    const snap = await cloudDoc().get();
    if (snap.metadata && snap.metadata.fromCache) { setTimeout(cloudLoad, 4000); return; }
    P.cloudReady = true;
    if (snap.exists) {
      const d = snap.data();
      if (d && d.json && (d.at || 0) > (S.updatedAt || 0)) {
        const st = JSON.parse(d.json);
        if (st && st.v) { S = migrate(st); await idbSet('kv', 'state', S); render(); toast('दूसरे फ़ोन/PC का ताज़ा डेटा आ गया'); }
      } else if ((S.updatedAt || 0) > (d.at || 0)) cloudSave();
    } else if (S.entries.length || S.settings.onboarded) cloudSave();
  } catch (e) { setTimeout(cloudLoad, 8000); }
}
let cloudT = 0;
function cloudSave() {
  if (!P.db || !P.cloudReady) return;
  clearTimeout(cloudT);
  cloudT = setTimeout(async () => {
    try { await cloudDoc().set({ json: JSON.stringify(S), at: S.updatedAt }); } catch (e) { }
  }, 1500);
}

/* save a file: native download, claude downloads capability, or share */
async function saveFile(name, text, type = 'application/json') {
  if (P.inClaude) {
    if (P.dl) { try { await P.dl.save({ filename: name, data: text }); toast('फ़ाइल सेव हो गई'); return true; } catch (e) { toast('फ़ाइल सेव नहीं हुई'); return false; } }
    copyText(text, 'डाउनलोड यहाँ नहीं चलता, डेटा कॉपी हो गया'); return false;
  }
  const blob = new Blob([text], { type });
  try {
    const f = new File([blob], name, { type });
    if (navigator.canShare && navigator.canShare({ files: [f] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      await navigator.share({ files: [f], title: name }); return true;
    }
  } catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  toast('फ़ाइल डाउनलोड हो गई'); return true;
}
async function copyText(t, msg = 'कॉपी हो गया') { try { await navigator.clipboard.writeText(t); toast(msg); } catch (e) { toast('कॉपी नहीं हुआ'); } }

/* speak text aloud (Hindi) */
function speak(text) {
  const en = typeof lang === 'function' && lang() === 'en'; if (en) text = toEn(text);
  try {
    if ('speechSynthesis' in window && !P.inClaude) {
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = en ? 'en-IN' : 'hi-IN'; u.rate = .95;
      const v = speechSynthesis.getVoices().find(v => en ? /^en-IN/i.test(v.lang) : /hi/i.test(v.lang)); if (v) u.voice = v; speechSynthesis.speak(u); return;
    }
    if (P.tts) { P.tts.speak(text, { language: en ? 'en' : 'hi' }).catch(() => { }); return; }
    if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(text); u.lang = 'hi-IN'; speechSynthesis.speak(u); }
  } catch (e) { }
}

function toast(t) {
  $$('.toast').forEach(e => e.remove());
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d);
  setTimeout(() => d.remove(), 2600);
}

/* photos: shrink to jpeg */
function shrinkImage(file, max = 1100) {
  return new Promise(res => {
    const fr = new FileReader();
    fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .72)); }; im.onerror = () => res(null); im.src = fr.result; };
    fr.onerror = () => res(null); fr.readAsDataURL(file);
  });
}
