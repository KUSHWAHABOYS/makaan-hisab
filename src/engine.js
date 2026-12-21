/* ===== engine: rates, stages, estimate, ledger ===== */
// Default rates are rough averages for a small town in north India (Dec 2026). Every one is editable.
const RATES = [
  // [key, name, unit, rate, group, emoji, qualityScaled]
  ['cement', 'सीमेंट', 'बोरी', 380, 'mat', '🏗️'],
  ['steel', 'सरिया', 'किलो', 62, 'mat', '🔩'],
  ['brick', 'ईंट', 'पीस', 8, 'mat', '🧱'],
  ['sand', 'बालू / मौरंग', 'घन फुट', 55, 'mat', '⏳'],
  ['gitti', 'गिट्टी', 'घन फुट', 65, 'mat', '🪨'],
  ['mitti', 'मिट्टी', 'ट्रॉली', 1500, 'mat', '🚜'],
  ['shutter', 'सेंटरिंग / शटरिंग किराया', 'वर्ग फुट', 18, 'mat', '🪵'],
  ['waterproof', 'वाटरप्रूफ़िंग / DPC', 'वर्ग फुट', 12, 'mat', '💧'],
  ['tileFloor', 'फ़र्श टाइल', 'वर्ग फुट', 50, 'fin', '🔲', 1],
  ['tileWall', 'दीवार टाइल', 'वर्ग फुट', 45, 'fin', '▦', 1],
  ['adhesive', 'टाइल मसाला (20 किलो)', 'बोरी', 380, 'fin', '🪣'],
  ['paint', 'पुट्टी + प्राइमर + पेंट', 'वर्ग फुट', 14, 'fin', '🎨', 1],
  ['elecPoint', 'बिजली पॉइंट (तार, स्विच, पाइप)', 'पॉइंट', 700, 'fin', '💡', 1],
  ['mcb', 'मीटर बोर्ड, MCB', 'सेट', 8000, 'fin', '🔌', 1],
  ['bathSet', 'बाथरूम फ़िटिंग (सीट, बेसिन, नल)', 'सेट', 18000, 'fin', '🚽', 1],
  ['pipeBath', 'बाथरूम पाइप लाइन', 'सेट', 8000, 'fin', '🚰'],
  ['kitchenPlumb', 'रसोई पाइप, सिंक, नल', 'सेट', 6000, 'fin', '🚰', 1],
  ['tank', 'पानी टंकी', 'लीटर', 9, 'fin', '🛢️'],
  ['septic', 'सेप्टिक टैंक / सोख्ता', 'सेट', 45000, 'fin', '🕳️'],
  ['boring', 'बोरिंग + मोटर', 'सेट', 35000, 'fin', '⛲'],
  ['door', 'दरवाज़ा (चौखट + पल्ला)', 'नग', 9000, 'fin', '🚪', 1],
  ['window', 'खिड़की (ग्रिल, शीशा)', 'वर्ग फुट', 450, 'fin', '🪟', 1],
  ['railing', 'रेलिंग / ग्रिल', 'रनिंग फुट', 900, 'fin', '⛩️', 1],
  ['gate', 'मेन गेट', 'नग', 20000, 'fin', '🚧', 1],
  ['granite', 'रसोई स्लैब (ग्रेनाइट)', 'रनिंग फुट', 1200, 'fin', '🍳', 1],
  ['mistri', 'मिस्त्री', 'दिन', 800, 'lab', '👷'],
  ['labour', 'लेबर / बेलदार', 'दिन', 500, 'lab', '🧑‍🔧'],
  ['tileLab', 'टाइल लगाई', 'वर्ग फुट', 22, 'lab', '🔲'],
  ['elecLab', 'बिजली मिस्त्री', 'पॉइंट', 250, 'lab', '💡'],
  ['plumbLab', 'प्लंबर', 'बाथरूम', 7000, 'lab', '🔧'],
  ['paintLab', 'पेंटर', 'वर्ग फुट', 10, 'lab', '🖌️'],
  ['carpLab', 'बढ़ई / फ़िटिंग', 'नग', 1200, 'lab', '🪚']
];
const RT = Object.fromEntries(RATES.map(r => [r[0], { key: r[0], name: r[1], unit: r[2], rate: r[3], group: r[4], em: r[5], q: !!r[6] }]));
const QMUL = { basic: 1, good: 1.4, premium: 2 };
// rough regional multipliers [material, labour] on default rates
const STATES = [['उत्तर प्रदेश', 1, 1], ['बिहार', .98, .9], ['झारखंड', 1, .95], ['मध्य प्रदेश', .98, .95], ['छत्तीसगढ़', .98, .95], ['राजस्थान', 1, 1], ['उत्तराखंड', 1.08, 1.1], ['हिमाचल प्रदेश', 1.12, 1.15], ['जम्मू-कश्मीर / लद्दाख', 1.12, 1.15], ['हरियाणा', 1.03, 1.15], ['पंजाब / चंडीगढ़', 1.03, 1.15], ['दिल्ली NCR', 1.08, 1.3], ['गुजरात', 1, 1.1], ['महाराष्ट्र', 1.05, 1.2], ['गोवा', 1.08, 1.3], ['कर्नाटक', 1.05, 1.2], ['तमिलनाडु / पुडुचेरी', 1.03, 1.25], ['केरल', 1.08, 1.6], ['आंध्र प्रदेश', 1, 1.1], ['तेलंगाना', 1, 1.1], ['ओडिशा', 1, .95], ['पश्चिम बंगाल', 1, 1], ['असम', 1.1, 1.05], ['पूर्वोत्तर (अन्य)', 1.2, 1.1], ['अंडमान / लक्षद्वीप', 1.35, 1.3]];
const TIERS = [['gaon', 'गाँव / कस्बा', .97, .9], ['town', 'छोटा शहर', 1, 1], ['city', 'बड़ा शहर', 1.06, 1.25], ['metro', 'महानगर', 1.12, 1.45]];
function regionMul(group) {
  const p = S.profile, st = STATES.find(x => x[0] === p.state), t = TIERS.find(x => x[0] === p.tier) || TIERS[1];
  const i = group === 'lab' ? 1 : 0;
  return (st ? st[1 + i] : 1) * t[2 + i];
}
const QNAME = { basic: 'साधारण', good: 'अच्छा', premium: 'बढ़िया' };

function rateOf(key) {
  const o = S.rates[key], d = RT[key];
  if (!d) return o ? o.rate : 0;
  if (o && o.src === 'user') return o.rate;
  let base = o ? o.rate : d.rate;
  if (!o) base = base * regionMul(d.group);
  base = d.q ? base * QMUL[S.profile.quality || 'basic'] : base;
  return base < 20 ? r2(base) : Math.round(base);
}
function rateSrc(key) { const o = S.rates[key]; return o ? o.src : 'default'; }

/* house numbers */
function H() {
  const p = S.profile, fl = (p.floors && p.floors.length ? p.floors : [1000]).map(num);
  const F = fl[0] || 1000, A = fl.reduce((a, b) => a + b, 0) || F, n = fl.length;
  return { F, A, n, rooms: num(p.rooms) || 3, baths: num(p.baths) || 1, kit: num(p.kitchens) || 1, frame: p.structure !== 'load', q: p.quality || 'basic', plinth: num(p.plinth) || 2, stairs: p.stairs ?? (n > 1 ? n - 1 : 1), outWall: 4 * Math.sqrt(F) * 10.5 * n };
}

/* stage definitions: questions + compute(h, a) -> lines [key, qty, note] */
const STAGES = [
  { k: 'mitti', n: 'मिट्टी भराई', em: '🚜', qs: [['plinth', 'कुर्सी कितनी ऊँची (फुट)?', 'num', h => h.plinth]],
    c: (h, a) => [['mitti', h.F * a.plinth * .85 / 100, 'अंदर की भराई'], ['labour', h.F / 100 * 1.5 * a.plinth / 2, 'भराई, कुटाई']] },
  { k: 'neev', n: 'नींव', em: '⛏️', qs: [],
    c: h => [['cement', .08 * h.F], ['steel', (h.frame ? .8 : .3) * h.F, h.frame ? 'कॉलम-फ़ुटिंग' : ''], ['brick', 2 * h.F], ['sand', .3 * h.F], ['gitti', .3 * h.F], ['mistri', 1.5 * h.F / 100], ['labour', 6 * h.F / 100, 'खुदाई समेत']] },
  { k: 'kursi', n: 'कुर्सी व DPC', em: '🧱', qs: [],
    c: h => [['brick', 2 * h.F], ['cement', .05 * h.F], ['sand', .2 * h.F], ['gitti', .1 * h.F], ['steel', (h.frame ? .4 : .2) * h.F, 'प्लिंथ बीम'], ['waterproof', .15 * h.F, 'DPC'], ['mistri', h.F / 100], ['labour', 2 * h.F / 100]] },
  { k: 'chinai', n: 'दीवार चिनाई', em: '🏠', qs: [],
    c: h => [['brick', 5 * h.A], ['cement', .08 * h.A], ['sand', .4 * h.A], ['mistri', 2.5 * h.A / 100], ['labour', 4 * h.A / 100]] },
  { k: 'lintel', n: 'कॉलम, बीम, लिंटर', em: '🏛️', qs: [],
    c: h => h.frame ? [['steel', 1 * h.A], ['cement', .06 * h.A], ['sand', .12 * h.A], ['gitti', .25 * h.A], ['shutter', .3 * h.A], ['mistri', h.A / 100], ['labour', 2 * h.A / 100]]
      : [['steel', .35 * h.A, 'लिंटर, बैंड'], ['cement', .03 * h.A], ['sand', .06 * h.A], ['gitti', .12 * h.A], ['shutter', .12 * h.A], ['mistri', .5 * h.A / 100], ['labour', h.A / 100]] },
  { k: 'chhat', n: 'छत ढलाई', em: '🏗️', qs: [],
    c: h => [['steel', (h.frame ? 1.6 : 1.3) * h.A], ['cement', .1 * h.A], ['sand', .2 * h.A], ['gitti', .45 * h.A], ['shutter', h.A], ['waterproof', h.F, 'ऊपर की छत'], ['mistri', .8 * h.A / 100], ['labour', 3 * h.A / 100, 'ढलाई के दिन']] },
  { k: 'sidhi', n: 'सीढ़ी', em: '🪜', qs: [['count', 'कितनी सीढ़ी (मंज़िल के हिसाब से)?', 'num', h => h.stairs]],
    c: (h, a) => { const s = a.count; return s ? [['cement', 25 * s], ['steel', 150 * s], ['sand', 50 * s], ['gitti', 80 * s], ['brick', 600 * s], ['shutter', 120 * s], ['mistri', 6 * s], ['labour', 10 * s]] : []; } },
  { k: 'plaster', n: 'प्लास्टर', em: '🧽', qs: [['inside', 'अंदर का प्लास्टर?', 'yes', () => 1], ['outside', 'बाहर का प्लास्टर?', 'yes', () => 1]],
    c: (h, a) => { const ar = (a.inside ? 3.2 * h.A : 0) + (a.outside ? h.outWall : 0); return ar ? [['cement', .009 * ar], ['sand', .05 * ar], ['mistri', .9 * ar / 100], ['labour', .9 * ar / 100]].map(l => (l[2] = Math.round(ar) + ' वर्ग फुट', l)) : []; } },
  { k: 'tile', n: 'फ़र्श व टाइल', em: '🔲', ask: 1, qs: [
    ['fl', 'कमरों के फ़र्श पर?', 'yes', () => 1], ['kw', 'रसोई की दीवार पर?', 'yes', () => 1], ['bw', 'बाथरूम की दीवार पर?', 'yes', () => 1], ['bf', 'बाथरूम के फ़र्श पर?', 'yes', () => 1],
    ['st', 'सीढ़ी पर?', 'yes', h => h.stairs ? 1 : 0], ['sk', 'नीचे पट्टी (स्कर्टिंग)?', 'yes', () => 1], ['ver', 'बरामदा / छज्जा (वर्ग फुट)', 'num', () => 0], ['out', 'बाहर की दीवार / एलिवेशन (वर्ग फुट)', 'num', () => 0]],
    c: (h, a) => { const t = tileAreas(h, a), fl = t.floor, wl = t.wall, L = []; if (fl) L.push(['tileFloor', fl * 1.1, Math.round(fl) + ' वर्ग फुट + 10% टूट']); if (wl) L.push(['tileWall', wl * 1.1, Math.round(wl) + ' वर्ग फुट + 10% टूट']); if (fl) L.push(['cement', fl / 80, 'फ़र्श का मसाला'], ['sand', fl * .1]); if (wl) L.push(['adhesive', wl / 40]); if (fl + wl) L.push(['tileLab', fl + wl]); return L; } },
  { k: 'bijli', n: 'बिजली व वायरिंग', em: '💡', ask: 1, qs: [['ppr', 'हर कमरे में कितने पॉइंट?', 'num', () => 8], ['kp', 'रसोई के पॉइंट', 'num', h => 10 * h.kit], ['bp', 'बाथरूम के पॉइंट (कुल)', 'num', h => 4 * h.baths], ['op', 'बाहर / सीढ़ी के पॉइंट', 'num', h => 6 + (h.n - 1) * 4], ['ac', 'AC पॉइंट', 'num', () => 0]],
    c: (h, a) => { const pt = h.rooms * a.ppr + a.kp + a.bp + a.op + 2 * a.ac; return [['elecPoint', pt, pt + ' पॉइंट'], ['mcb', h.n], ['elecLab', pt]]; } },
  { k: 'pani', n: 'पानी व प्लंबिंग', em: '🚰', ask: 1, qs: [['tankL', 'पानी टंकी (लीटर)', 'num', () => 1000], ['boring', 'बोरिंग / मोटर लगेगी?', 'yes', () => 1]],
    c: (h, a) => { const L = [['kitchenPlumb', h.kit], ['tank', a.tankL], ['plumbLab', .4 * h.kit + .5, 'रसोई, टंकी, मेन लाइन']]; if (a.boring) L.push(['boring', 1]); return L; } },
  { k: 'toilet', n: 'शौचालय व बाथरूम', em: '🚽', ask: 1, qs: [['baths', 'कितने बाथरूम / शौचालय?', 'num', h => h.baths], ['septic', 'सेप्टिक टैंक / सोख्ता बनेगा?', 'yes', () => 1]],
    c: (h, a) => { const b = a.baths, L = []; if (b) L.push(['bathSet', b], ['pipeBath', b], ['waterproof', 50 * b, 'बाथरूम फ़र्श'], ['plumbLab', b]); if (a.septic) L.push(['septic', 1]); return L; } },
  { k: 'darwaza', n: 'दरवाज़े व खिड़की', em: '🚪', ask: 1, qs: [['doors', 'कितने दरवाज़े?', 'num', h => h.rooms + h.baths + 1 + (h.n > 1 ? 1 : 0)], ['wins', 'कितनी खिड़की?', 'num', h => Math.round(h.rooms * 1.5 + h.kit)], ['wsz', 'एक खिड़की कितने वर्ग फुट (4x4 = 16)?', 'num', () => 16]],
    c: (h, a) => [['door', a.doors], ['window', a.wins * a.wsz, a.wins + ' खिड़की'], ['carpLab', a.doors + a.wins]] },
  { k: 'grill', n: 'ग्रिल, रेलिंग, गेट', em: '⛩️', ask: 1, qs: [['rail', 'रेलिंग कितने फुट (सीढ़ी, छज्जा)?', 'num', h => h.stairs * 25 + 10], ['gate', 'मेन गेट लगेगा?', 'yes', () => 1]],
    c: (h, a) => { const L = []; if (a.rail) L.push(['railing', a.rail]); if (a.gate) L.push(['gate', 1]); return L; } },
  { k: 'paint', n: 'पुट्टी व पेंट', em: '🎨', ask: 1, qs: [['inside', 'अंदर पेंट?', 'yes', () => 1], ['outside', 'बाहर पेंट?', 'yes', () => 1]],
    c: (h, a) => { const ar = (a.inside ? 3.2 * h.A : 0) + (a.outside ? h.outWall : 0); return ar ? [['paint', ar, Math.round(ar) + ' वर्ग फुट'], ['paintLab', ar]] : []; } },
  { k: 'rasoi', n: 'रसोई', em: '🍳', qs: [['ft', 'स्लैब कितने फुट लंबा?', 'num', h => 10 * h.kit]],
    c: (h, a) => a.ft ? [['granite', a.ft]] : [] },
  { k: 'bahar', n: 'बाउंड्री व बाहर का काम', em: '🧱', ask: 1, qs: [['len', 'बाउंड्री दीवार कितने फुट लंबी?', 'num', () => 0], ['ht', 'कितनी ऊँची (फुट)?', 'num', () => 5]],
    c: (h, a) => { const l = a.len, k = (a.ht || 5) / 5; return l ? [['brick', 50 * l * k], ['cement', .3 * l * k], ['sand', 1.4 * l * k], ['gitti', .3 * l], ['mistri', .05 * l * k], ['labour', .1 * l * k]] : []; } },
  { k: 'other', n: 'फुटकर व अन्य', em: '📦', qs: [['pct', 'फुटकर खर्च कितने % रखें?', 'num', () => 5]], c: () => [] }
];
const SG = Object.fromEntries(STAGES.map(s => [s.k, s]));

function tileAreas(h, a) {
  const bathF = 35 * h.baths;
  const floor = (a.fl ? Math.max(0, h.A * .82 - bathF) : 0) + (a.bf ? bathF : 0) + (a.st ? 120 * h.stairs : 0) + num(a.ver);
  const wall = (a.kw ? 60 * h.kit : 0) + (a.bw ? 150 * h.baths : 0) + (a.sk ? h.A * .12 : 0) + num(a.out);
  return { floor, wall };
}

function answers(k) {
  const s = SG[k], h = H(), saved = (S.stages[k] && S.stages[k].ans) || {}, a = {};
  for (const q of s.qs) a[q[0]] = saved[q[0]] ?? q[3](h);
  return a;
}
function linesFor(k) {
  const h = H(), a = answers(k);
  return SG[k].c(h, a).filter(l => l[1] > 0).map(([key, qty, note]) => { const r = rateOf(key); return { key, qty, note: note || '', rate: r, amt: qty * r }; });
}
function estimate() {
  const out = {}; let sum = 0;
  for (const s of STAGES) { if (s.k === 'other') continue; const L = linesFor(s.k); const t = L.reduce((a, l) => a + l.amt, 0); out[s.k] = { lines: L, total: t }; sum += t; }
  const pct = answers('other').pct || 0, misc = sum * pct / 100;
  out.other = { lines: misc ? [{ key: 'misc', qty: 1, note: pct + '% फुटकर: ढुलाई, पानी, कनेक्शन, छोटा सामान', rate: misc, amt: misc }] : [], total: misc };
  return out;
}

/* ledger */
function attCost() { // per stage and per person earned from attendance
  const st = {}, pp = {};
  for (const [d, m] of Object.entries(S.att)) {
    for (const [pid, v] of Object.entries(m)) {
      const p = S.people.find(x => x.id === pid); if (!p || !v) continue;
      const amt = v * num(p.rate); const sk = (S.attStage[d] && S.attStage[d][pid]) || p.stage || 'other';
      st[sk] = (st[sk] || 0) + amt; pp[pid] = (pp[pid] || 0) + amt;
    }
  }
  return { st, pp };
}
function spentBy() {
  const out = {}; for (const s of STAGES) out[s.k] = 0;
  for (const e of S.entries) out[e.stage] = (out[e.stage] || 0) + num(e.amount);
  const ac = attCost().st; for (const [k, v] of Object.entries(ac)) out[k] = (out[k] || 0) + v;
  return out;
}
function summary() {
  const est = estimate(), sp = spentBy(); let E = 0, Sp = 0, Pj = 0; const rows = [];
  for (const s of STAGES) {
    const st = (S.stages[s.k] && S.stages[s.k].status) || 'todo', e = est[s.k].total, x = sp[s.k] || 0;
    const pj = st === 'done' ? x : Math.max(e, x);
    rows.push({ k: s.k, s, st, est: e, spent: x, proj: pj, left: Math.max(0, pj - x) });
    E += e; Sp += x; Pj += pj;
  }
  return { rows, est: E, spent: Sp, proj: Pj, left: Math.max(0, Pj - Sp), est0: est };
}
function dues() { // party -> amount still to pay
  const m = {}, name = {};
  const add = (k, v, n) => { m[k] = (m[k] || 0) + v; if (n) name[k] = n; };
  for (const e of S.entries) if (e.party) add(e.party, num(e.amount) - num(e.paid), e.partyName);
  const pp = attCost().pp; for (const [pid, v] of Object.entries(pp)) add(pid, v);
  for (const p of S.pays) add(p.party, -num(p.amount), p.partyName);
  return Object.entries(m).map(([k, v]) => ({ k, v, name: partyName(k) || name[k] || k })).filter(x => Math.abs(x.v) >= 1).sort((a, b) => b.v - a.v);
}
function partyName(id) { const p = S.people.find(x => x.id === id); return p ? p.name : ''; }
function materialTotals(est) {
  const m = {};
  for (const s of STAGES) for (const l of est[s.k].lines) { if (!RT[l.key]) continue; m[l.key] = (m[l.key] || 0) + l.qty; }
  return m;
}

/* ---------- state ---------- */
function blank() {
  return {
    v: 1, createdAt: Date.now(), updatedAt: 0,
    profile: { name: 'मेरा मकान', state: '', tier: 'town', district: '', floors: [1000], rooms: 3, baths: 2, kitchens: 1, structure: 'frame', quality: 'basic', plinth: 2 },
    rates: {}, ratesAt: 0, ratesArea: '',
    stages: {}, entries: [], people: [], att: {}, attStage: {}, pays: [],
    plan: { plotW: 25, plotL: 40, floor: 0, floors: [{ rooms: [] }] },
    settings: { onboarded: false, lastBackup: 0, aiKey: '', lang: 'hi', theme: 'auto' }
  };
}
function migrate(s) {
  const b = blank();
  for (const k of Object.keys(b)) if (s[k] === undefined) s[k] = b[k];
  s.profile = Object.assign(b.profile, s.profile); s.settings = Object.assign(b.settings, s.settings);
  return s;
}
let S = blank();
let saveT = 0;
function save(msg) {
  S.updatedAt = Date.now();
  clearTimeout(saveT);
  saveT = setTimeout(async () => { saveT = 0; await idbSet('kv', 'state', S); mirrorLS(); snapshot(); }, 250);
  cloudSave();
  if (msg) toast(msg);
}
const LSK = 'makaan-hisab:state'; // own name, so it never mixes with other apps on the same site
function mirrorLS() { if (P.inClaude) return; try { localStorage.setItem(LSK, JSON.stringify(S)); } catch (e) { } }
async function snapshot() { // one restore point per day, keep 10
  const k = 'snap-' + today(); await idbSet('kv', k, S);
  const ks = (await idbKeys('kv')).filter(x => x.startsWith('snap-')).sort();
  while (ks.length > 10) await idbDel('kv', ks.shift());
}
function setStatus(k, st) { S.stages[k] = Object.assign(S.stages[k] || {}, { status: st }); save(); }
