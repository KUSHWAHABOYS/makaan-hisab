/* ===== UI ===== */
const V = { tab: 'home', stage: null, sub: null };
const TABS = [['home', 'होम', 'home'], ['kaam', 'काम', 'list'], ['budget', 'बजट', 'calc'], ['naksha', 'नक्शा', 'map'], ['more', 'और', 'more']];
const STN = { todo: 'बाकी', doing: 'चालू', done: 'पूरा' };
const TYPES = [['mat', 'सामान', icx('bag')], ['lab', 'मज़दूरी', icx('hat')], ['theka', 'ठेका', icx('doc')], ['other', 'अन्य', icx('s_other')]];
const ROLES = [['mistri', 'मिस्त्री', icx('hat')], ['labour', 'लेबर', icx('user')], ['thekedar', 'ठेकेदार', icx('doc')], ['dukan', 'दुकान', icx('store')], ['other', 'अन्य', icx('user')]];
const roleN = r => (ROLES.find(x => x[0] === r) || ROLES[4]);
const stName = k => SG[k] ? SG[k].n : 'अन्य';
const stEm = k => SG[k] ? SG[k].em : icx('s_other');
const itemName = e => e.item && RT[e.item] ? RT[e.item].name : (e.desc || (TYPES.find(t => t[0] === e.type) || TYPES[3])[1]);
const itemEm = e => e.item && RT[e.item] ? RT[e.item].em : (TYPES.find(t => t[0] === e.type) || TYPES[3])[2];

function render() {
  if (!$('#app')) return;
  const t = TABS.find(x => x[0] === V.tab);
  $('#ttl').innerHTML = `<b>${esc(S.profile.name || 'मेरा मकान')}</b><small>${esc([S.profile.district, S.profile.state].filter(Boolean).join(', ') || 'मकान हिसाब')}</small>`;
  $$('nav.bn button').forEach(b => b.classList.toggle('on', b.dataset.t === V.tab));
  const f = { home: vHome, kaam: vKaam, budget: vBudget, naksha: vNaksha, more: vMore }[V.tab];
  $('#app').innerHTML = f();
  if (V.tab === 'naksha') planMount();
  const fab = $('.fab'); fab.hidden = !voiceAvailable();
  applyTheme(); if (render._l !== lang()) { render._l = lang(); applyLang(); }
  try { if (location.hash !== '#' + V.tab) history.replaceState(null, '', '#' + V.tab); } catch (e) { }
}
function go(tab, extra = {}) { V.tab = tab; V.stage = null; V.sub = null; Object.assign(V, extra); render(); scrollTo(0, 0); }

/* ---------- shared bits ---------- */
const tape = (pct, over) => `<div class="tape" role="img" aria-label="${Math.round(pct)}%"><i class="${over ? 'o' : ''}" style="width:${Math.max(.5, Math.min(100, pct))}%;--tw:${(100 / Math.max(.5, Math.min(100, pct)) * 100).toFixed(1)}%"></i></div>`;
const secH = (t, act = '') => `<div class="sec"><h2>${t}</h2>${act}</div>`;
const moreLnk = (a, extra, t = 'सब') => `<button class="more" data-a="${a}" ${extra}>${t}${ic('chev')}</button>`;
const empty = (icon, t, btn = '') => `<div class="empty"><div class="em">${icx(icon)}</div>${t}${btn}</div>`;

/* ---------- HOME ---------- */
function vHome() {
  const sm = summary(), pct = sm.proj ? sm.spent / sm.proj * 100 : 0;
  const recent = [...S.entries].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)).slice(0, 6);
  const du = dues().filter(d => d.v > 0), duT = du.reduce((a, d) => a + d.v, 0);
  const doing = sm.rows.filter(r => r.st === 'doing'), nDone = sm.rows.filter(r => r.st === 'done').length;
  const back = !S.settings.lastBackup || Date.now() - S.settings.lastBackup > 7 * 864e5;
  return `<div class="wrap">
  ${!S.profile.state ? `<button class="note w" style="margin:8px 0 4px;text-align:left" data-a="onboard">${icx('pin')}<span class="f1">अपना राज्य चुनें</span>${ic('chev')}</button>` : ''}
  <section class="panel" style="margin-top:8px">
    <div class="row sb"><span class="lbl">अब तक खर्च</span><button class="tb" data-a="speakSum" aria-label="सुनें">${ic('spk')}</button></div>
    <div class="big num">${inr(sm.spent)}</div>
    ${tape(pct, sm.spent > sm.proj)}
    <div class="row sb"><small>${Math.round(pct)}% बजट</small><small>${nDone}/${sm.rows.length} काम पूरे</small></div>
    <div class="kpis">
      <div><small>कुल बजट</small><b class="num">${short(sm.proj)}</b></div>
      <div><small>और लगेगा</small><b class="num acc">${short(sm.left)}</b></div>
      <div><small>उधार</small><b class="num ${duT > 0 ? 'neg' : ''}">${short(duT)}</b></div>
    </div>
  </section>
  <div class="qk">
    <button data-a="addEntry" data-type="mat"><span class="em">${icx('bag')}</span>सामान</button>
    <button data-a="attendance"><span class="em">${icx('users')}</span>हाज़िरी</button>
    <button data-a="addPay"><span class="em">${icx('wallet')}</span>भुगतान</button>
    <button data-a="addEntry" data-type="lab"><span class="em">${icx('hat')}</span>मज़दूरी</button>
  </div>
  ${!S.settings.doneAsked && !S.entries.length ? `<div class="card cta" style="margin-top:16px"><span class="em">${icx('ok')}</span><b class="f1">कुछ काम हो चुका है?</b><button class="btn acc sm" data-a="doneWork">बताएँ</button></div>` : ''}
  ${back && S.entries.length > 3 ? `<button class="note w" style="margin-top:16px;text-align:left" data-a="sub" data-sub="backup">${icx('shield')}<span class="f1">बैकअप लें</span>${ic('chev')}</button>` : ''}
  <div class="grid gd2" style="gap:0 24px">
    <div>
      ${secH('चल रहा काम', moreLnk('tab', 'data-t="kaam"'))}
      <div class="card list">${doing.length ? doing.map(stageRow).join('') : empty('s_chinai', 'कोई काम चालू नहीं', `<br><button class="btn sm pri" data-a="tab" data-t="kaam">काम चुनें</button>`)}</div>
      ${du.length ? secH('उधार', moreLnk('sub', 'data-sub="people"')) + `<div class="card list">${du.slice(0, 5).map(d => `<div class="li"><div class="em">${roleN((S.people.find(p => p.id === d.k) || {}).role)[2]}</div><div class="t"><b>${esc(d.name)}</b></div><div class="amt num" style="color:var(--bad)">${inr(d.v)}</div><button class="btn sm line" data-a="addPay" data-party="${esc(d.k)}">दिया</button></div>`).join('')}</div>` : ''}
    </div>
    <div>
      ${secH('हाल के खर्च', recent.length ? moreLnk('sub', 'data-sub="entries"') : '')}
      <div class="card list">${recent.length ? recent.map(entryRow).join('') : empty('mic', voiceAvailable() ? 'माइक दबाकर बोलें:<br><b style="color:var(--ink)">“नींव में सीमेंट 50 बोरी 380 रुपये”</b>' : 'अभी कोई खर्च नहीं', `<br><button class="btn sm pri" data-a="addEntry">${ic('plus')} खर्च जोड़ें</button>`)}</div>
    </div>
  </div>
  </div>`;
}
function stageRow(r) {
  const p = r.proj ? Math.min(100, r.spent / r.proj * 100) : 0;
  return `<div class="li" data-a="stage" data-k="${r.k}" role="button"><div class="em">${r.s.em}</div><div class="t"><div class="row sb"><b>${esc(r.s.n)}</b><span class="num" style="font-size:14px;font-weight:600">${short(r.spent)}</span></div><div class="bar"><i style="width:${p}%"></i></div><small>${short(r.left)} और लगेगा</small></div></div>`;
}
function entryRow(e) {
  const due = num(e.amount) - num(e.paid);
  const q = e.qty ? `${qf(e.qty)} ${esc(e.unit || '')}` : '';
  return `<div class="li" data-a="editEntry" data-id="${e.id}" role="button"><div class="em">${itemEm(e)}</div><div class="t"><b>${esc(itemName(e))}${e.rough ? ' <span class="pill p-todo">अंदाज़ा</span>' : ''}</b><small>${esc(stName(e.stage))} · ${dfmt(e.date)}${q ? ' · ' + q : ''}</small></div><div class="amt"><span class="num">${inr(e.amount)}</span>${due >= 1 ? `<br><small class="num" style="color:var(--bad)">उधार ${short(due)}</small>` : ''}</div></div>`;
}

/* ---------- KAAM (stages) ---------- */
function vKaam() {
  if (V.stage) return vStage(V.stage);
  const sm = summary(), nd = sm.rows.filter(r => r.st === 'done').length;
  return `<div class="wrap"><div class="ph1"><h1>काम</h1><span class="pill p-done">${nd}/${sm.rows.length} पूरे</span></div>
  <div class="st">${sm.rows.map(r => { const p = r.proj ? Math.min(100, r.spent / r.proj * 100) : 0; return `<button class="tile ${r.st}" data-a="stage" data-k="${r.k}"><div class="row sb"><span class="em">${r.s.em}</span>${r.st !== 'todo' ? `<span class="pill p-${r.st}">${STN[r.st]}</span>` : ''}</div><b>${esc(r.s.n)}</b><div class="bar"><i style="width:${p}%"></i></div><span class="mut num">${short(r.spent)} / ${short(r.proj)}</span></button>`; }).join('')}</div></div>`;
}
function vStage(k) {
  const s = SG[k], sm = summary(), r = sm.rows.find(x => x.k === k), est = sm.est0[k];
  const ents = S.entries.filter(e => e.stage === k).sort((a, b) => b.date.localeCompare(a.date));
  const ac = attCost().st[k] || 0, over = r.st === 'done' && r.spent > r.est;
  return `<div class="wrap">
  <div class="ph1"><button class="ib" data-a="tab" data-t="kaam" aria-label="वापस">${ic('back')}</button><h1 class="f1">${esc(s.n)}</h1><button class="ib" data-a="speakStage" data-k="${k}" aria-label="सुनें">${ic('spk')}</button></div>
  <div class="seg" style="margin-bottom:12px">${['todo', 'doing', 'done'].map(x => `<button class="${r.st === x ? 'on' : ''}" data-a="setSt" data-k="${k}" data-st="${x}"><span class="dot ${x}"></span>${STN[x]}</button>`).join('')}</div>
  <div class="card stat3">
    <div><small>अंदाज़ा</small><div class="num">${short(r.est)}</div></div>
    <div><small>खर्च</small><div class="num">${short(r.spent)}</div></div>
    <div><small>${r.st === 'done' ? (over ? 'ज़्यादा लगा' : 'बचत') : 'और लगेगा'}</small><div class="num" style="color:${over ? 'var(--bad)' : r.st === 'done' ? 'var(--ok)' : 'var(--ink)'}">${r.st === 'done' ? short(Math.abs(r.est - r.spent)) : short(r.left)}</div></div>
  </div>
  <div class="btns" style="margin-top:12px">
    <button class="btn pri" data-a="addEntry" data-stage="${k}">${ic('plus')} खर्च जोड़ें</button>
    ${s.qs.length ? `<button class="btn" data-a="wizard" data-k="${k}">${ic('wand')} अंदाज़ा लगाएँ</button>` : ''}
    ${est.lines.length ? `<button class="btn line" data-a="rough" data-k="${k}">${icx('receipt')} पुराना खर्च</button>` : ''}
  </div>
  ${secH(`खर्च <span class="mut" style="font-weight:500">${ents.length}</span>`)}
  <div class="card list">${ac ? `<div class="li"><div class="em">${icx('users')}</div><div class="t"><b>हाज़िरी से मज़दूरी</b></div><div class="amt num">${inr(ac)}</div></div>` : ''}${ents.length ? ents.map(entryRow).join('') : (ac ? '' : empty('receipt', 'अभी कोई खर्च नहीं'))}</div>
  <details class="ex card" style="margin-top:16px" ${ents.length ? '' : 'open'}><summary>${ic('calc')} अंदाज़े का हिसाब <span class="mut" style="font-weight:500">${est.lines.length}</span></summary>
  ${est.lines.length ? `<table class="stack"><thead><tr><th>चीज़</th><th class="r">मात्रा</th><th class="r">रेट</th><th class="r">रकम</th></tr></thead><tbody>${est.lines.map(l => `<tr><td data-l="चीज़">${RT[l.key] ? RT[l.key].em + esc(RT[l.key].name) : 'फुटकर'}${l.note ? `<br><small>${esc(l.note)}</small>` : ''}</td><td class="r num" data-l="मात्रा">${RT[l.key] ? qf(l.qty) + ' ' + esc(RT[l.key].unit) : ''}</td><td class="r num" data-l="रेट">${RT[l.key] ? `<button class="btn sm line" data-a="editRate" data-key="${l.key}">${inr(l.rate)}</button>` : ''}</td><td class="r num" data-l="रकम"><b>${inr(l.amt)}</b></td></tr>`).join('')}</tbody></table>` : `<p class="mut" style="margin:8px 0 0">${s.qs.length ? `<button class="btn sm" data-a="wizard" data-k="${k}">${ic('wand')} अंदाज़ा लगाएँ</button>` : '—'}</p>`}
  </details></div>`;
}

/* ---------- BUDGET ---------- */
function vBudget() {
  const sm = summary(), h = H(), mt = materialTotals(sm.est0);
  const done = sm.rows.filter(r => r.st === 'done' && r.spent < 1).length;
  const qe = V.quick || { a: 1000, n: 1, q: S.profile.quality || 'basic' };
  const qt = quickEstimate(qe), mx = Math.max(...sm.rows.map(x => x.proj), 1);
  return `<div class="wrap">
  <div class="ph1"><h1>बजट</h1><button class="ib" data-a="speakSum" aria-label="सुनें">${ic('spk')}</button><button class="ib" data-a="profile" aria-label="मकान की जानकारी">${ic('edit')}</button></div>
  <section class="panel">
    <span class="lbl">कुल लागत</span>
    <div class="big num">${inr(sm.proj)}</div>
    <small class="num">${inr(sm.proj / h.A)} / वर्ग फुट · ${qf(h.A)} वर्ग फुट</small>
    ${tape(sm.proj ? sm.spent / sm.proj * 100 : 0, sm.spent > sm.proj)}
    <div class="kpis">
      <div><small>खर्च</small><b class="num">${short(sm.spent)}</b></div>
      <div><small>और लगेगा</small><b class="num acc">${short(sm.left)}</b></div>
      <div><small>शुरू का अंदाज़ा</small><b class="num">${short(sm.est)}</b></div>
    </div>
    <div class="chips">${[`${h.n} मंज़िल`, `${h.rooms} कमरे`, `${h.baths} बाथरूम`, h.frame ? 'कॉलम-बीम' : 'दीवार पर छत', QNAME[h.q], S.profile.state].filter(Boolean).map(x => `<span class="pill">${esc(x)}</span>`).join('')}</div>
  </section>
  ${done ? `<div class="note" style="margin-top:12px">${icx('receipt')}<span class="f1">${done} पूरे काम का खर्च नहीं लिखा</span><button class="btn acc sm" data-a="roughAll">अंदाज़े से भरें</button></div>` : ''}
  ${secH('हर काम का बजट')}
  <div class="card bb" style="padding-block:4px">${sm.rows.map(r => `<div data-a="stage" data-k="${r.k}" role="button"><div class="r1"><b>${r.s.em}${esc(r.s.n)}</b><span class="num">${short(r.spent)} / ${short(r.proj)}</span></div><div class="bar"><u style="width:${r.proj / mx * 100}%"></u><i class="${r.spent > r.est && r.est ? 'o' : ''}" style="width:${r.spent / mx * 100}%"></i></div></div>`).join('')}</div>
  ${secH('कुल सामान')}
  <div class="card" style="padding-block:4px"><div class="mt">${Object.entries(mt).filter(([k]) => RT[k].group !== 'lab').map(([k, q]) => `<div>${RT[k].em}<div><b class="num">${qf(k === 'brick' ? Math.round(q / 100) * 100 : q)} ${esc(RT[k].unit)}</b><small>${esc(RT[k].name)}</small></div></div>`).join('')}
  <div>${icx('hat')}<div><b class="num">${qf(mt.mistri || 0)} दिन</b><small>मिस्त्री</small></div></div><div>${icx('users')}<div><b class="num">${qf(mt.labour || 0)} दिन</b><small>लेबर</small></div></div></div></div>
  ${secH('दूसरे साइज़ का अंदाज़ा')}
  <div class="card">
    <div class="fr"><div><label class="fl" for="qa" style="margin-top:0">कुल वर्ग फुट</label><input id="qa" inputmode="decimal" value="${qe.a}" data-q="a"></div><div><label class="fl" for="qn" style="margin-top:0">मंज़िल</label><select id="qn" data-q="n">${[1, 2, 3, 4].map(n => `<option value="${n}" ${qe.n == n ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
    <label class="fl">फिनिशिंग</label><div class="seg">${Object.entries(QNAME).map(([k, n]) => `<button class="${qe.q === k ? 'on' : ''}" data-a="quickQ" data-q="${k}">${n}</button>`).join('')}</div>
    <div class="tot"><span>लगभग</span><span class="num" id="qtot">${inr(qt.t)}</span></div>
    <small id="qper" class="num">${inr(qt.t / Math.max(1, qe.a))} / वर्ग फुट</small>
  </div>
  <div class="btns noprint" style="margin-top:16px"><button class="btn pri" data-a="report">${ic('print')} रिपोर्ट / PDF</button><button class="btn" data-a="shareWA">${ic('share')} WhatsApp</button></div>
  <p class="mut c" style="font-size:13px;margin-top:14px">${icx('info').replace('class="i"', 'class="i" style="width:16px;height:16px;vertical-align:-3px"')} मज़बूती (नींव, सरिया) इंजीनियर से ज़रूर जँचवाएँ।</p>
  </div>`;
}
function quickEstimate(qe) {
  const keep = S.profile, keepSt = S.stages;
  const per = num(qe.a) / (num(qe.n) || 1);
  S.profile = Object.assign({}, keep, { floors: Array(num(qe.n) || 1).fill(per), quality: qe.q, rooms: Math.max(1, Math.round(per / 300)), baths: Math.max(1, Math.round(num(qe.a) / 500)), kitchens: 1, stairs: undefined });
  S.stages = {};
  const e = estimate(); let t = 0; for (const k in e) t += e[k].total;
  S.profile = keep; S.stages = keepSt;
  return { t };
}

/* ---------- MORE ---------- */
function vMore() {
  if (V.sub) return ({ rates: vRates, people: vPeople, entries: vEntries, backup: vBackup, settings: vSettings, pays: vPays }[V.sub] || vMoreMenu)();
  return vMoreMenu();
}
function vMoreMenu() {
  const g = [
    [['profile', 'house', 'मकान की जानकारी'], ['rates', 'tag', 'रेट सूची'], ['people', 'users', 'लोग व हाज़िरी']],
    [['entries', 'ledger', 'सारे खर्च'], ['pays', 'wallet', 'भुगतान'], ['report', 'print', 'रिपोर्ट / PDF']],
    [['backup', 'shield', 'बैकअप'], ['settings', 'gear', 'सेटिंग']]
  ];
  const row = ([k, i, n]) => `<div class="li menu" role="button" data-a="${k === 'profile' ? 'profile' : k === 'report' ? 'report' : 'sub'}" data-sub="${k}"><div class="em">${IP[i] ? icx(i) : ic(i)}</div><div class="t"><b>${n}</b></div>${ic('chev', 'chev')}</div>`;
  return `<div class="wrap"><div class="ph1"><h1>और</h1></div><div class="grid gd3" style="gap:12px">${g.map(x => `<div class="card list">${x.map(row).join('')}</div>`).join('')}</div></div>`;
}
function subHead(t, extra = '') { return `<div class="ph1"><button class="ib" data-a="tab" data-t="more" aria-label="वापस">${ic('back')}</button><h1 class="f1">${t}</h1>${extra}</div>`; }

function vRates() {
  const grp = [['mat', 'ढाँचे का सामान'], ['fin', 'फिनिशिंग'], ['lab', 'मज़दूरी']];
  return `<div class="wrap">${subHead('रेट सूची', `<button class="ib" data-a="aiRates" aria-label="इलाके के ताज़ा रेट लाएँ">${ic('sync')}</button>`)}
  <div class="card"><div class="fr"><div><label class="fl" for="rst" style="margin-top:0">राज्य</label><select id="rst" data-p="state"><option value="">चुनें</option>${STATES.map(s => `<option value="${esc(s[0])}" ${S.profile.state === s[0] ? 'selected' : ''}>${s[0]}</option>`).join('')}</select></div><div><label class="fl" for="rti" style="margin-top:0">जगह</label><select id="rti" data-p="tier">${TIERS.map(t => `<option value="${t[0]}" ${S.profile.tier === t[0] ? 'selected' : ''}>${t[1]}</option>`).join('')}</select></div></div>
  <label class="fl" for="rdi">ज़िला / शहर</label><input id="rdi" data-p="district" value="${esc(S.profile.district)}" placeholder="जैसे: गोरखपुर">
  <button class="btn acc w" style="margin-top:12px" data-a="aiRates">${ic('sync')} ताज़ा रेट लाएँ</button>
  ${S.ratesAt ? `<small style="display:block;margin-top:8px">${dfmt(new Date(S.ratesAt).toISOString().slice(0, 10))}${S.ratesArea ? ' · ' + esc(S.ratesArea) : ''}</small>` : ''}</div>
  ${grp.map(([g, gn]) => `${secH(gn)}<div class="card list">${RATES.filter(r => r[4] === g).map(r => { const k = r[0], s = rateSrc(k); return `<div class="li"><div class="em">${r[5]}</div><div class="t"><b>${esc(r[1])}</b><small>${esc(r[2])}${s !== 'default' ? ` · <span class="pill ${s === 'user' ? 'p-user' : 'p-ai'}">${s === 'user' ? 'आपका' : 'AI'}</span>` : ''}</small></div><input style="width:104px;text-align:right" inputmode="decimal" value="${rateOf(k)}" data-rate="${k}" aria-label="${esc(r[1])} रेट">${s !== 'default' ? `<button class="tb" data-a="resetRate" data-key="${k}" aria-label="पुराना रेट">${ic('rot')}</button>` : ''}</div>`; }).join('')}</div>`).join('')}
  </div>`;
}
function vPeople() {
  const du = Object.fromEntries(dues().map(d => [d.k, d.v]));
  return `<div class="wrap">${subHead('लोग व हाज़िरी', `<button class="ib" data-a="person" aria-label="जोड़ें">${ic('plus')}</button>`)}
  <div class="btns"><button class="btn acc" data-a="attendance">${icx('users')} आज की हाज़िरी</button><button class="btn" data-a="addPay">${icx('wallet')} भुगतान</button></div>
  <div class="card list" style="margin-top:12px">${S.people.length ? S.people.map(p => { const d = du[p.id] || 0; const days = Object.values(S.att).reduce((a, m) => a + (m[p.id] || 0), 0); return `<div class="li" data-a="person" data-id="${p.id}" role="button"><div class="em">${roleN(p.role)[2]}</div><div class="t"><b>${esc(p.name)}</b><small>${roleN(p.role)[1]}${p.rate ? ' · ' + inr(p.rate) + '/दिन' : ''}${days ? ' · ' + qf(days) + ' दिन' : ''}</small></div><div class="amt num" style="color:${d > 0 ? 'var(--bad)' : 'var(--ok)'}">${d > 0 ? inr(d) + '<br><small>बाकी देना</small>' : d < 0 ? inr(-d) + '<br><small>एडवांस</small>' : ic('check')}</div></div>`; }).join('') : empty('users', 'मिस्त्री, लेबर, दुकान जोड़ें', `<br><button class="btn sm pri" data-a="person">${ic('plus')} जोड़ें</button>`)}</div></div>`;
}
function vEntries() {
  const f = V.filter || '';
  const list = [...S.entries].filter(e => !f || (itemName(e) + stName(e.stage) + (e.partyName || '') + (e.note || '') + toEn(itemName(e) + ' ' + stName(e.stage))).toLowerCase().includes(f.toLowerCase())).sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id));
  const tot = list.reduce((a, e) => a + num(e.amount), 0);
  return `<div class="wrap">${subHead('सारे खर्च', `<button class="ib" data-a="csv" aria-label="Excel (CSV) फ़ाइल">${ic('dl')}</button><button class="ib" data-a="addEntry" aria-label="खर्च जोड़ें">${ic('plus')}</button>`)}
  <input id="flt" type="search" placeholder="खोजें" value="${esc(f)}">
  <div class="tot"><span>${list.length} खर्च</span><span class="num">${inr(tot)}</span></div>
  <div class="card list" style="margin-top:12px">${list.length ? list.map(entryRow).join('') : empty('receipt', 'कुछ नहीं मिला')}</div></div>`;
}
function vPays() {
  const list = [...S.pays].sort((a, b) => b.date.localeCompare(a.date));
  return `<div class="wrap">${subHead('भुगतान', `<button class="ib" data-a="addPay" aria-label="भुगतान लिखें">${ic('plus')}</button>`)}
  <div class="card list">${list.length ? list.map(p => `<div class="li" data-a="addPay" data-id="${p.id}" role="button"><div class="em">${icx('wallet')}</div><div class="t"><b>${esc(partyName(p.party) || p.partyName || '')}</b><small>${dfmt(p.date)}${p.note ? ' · ' + esc(p.note) : ''}</small></div><div class="amt num">${inr(p.amount)}</div></div>`).join('') : empty('wallet', 'अभी कोई भुगतान नहीं', `<br><button class="btn sm pri" data-a="addPay">${ic('plus')} भुगतान लिखें</button>`)}</div></div>`;
}
function vBackup() {
  return `<div class="wrap">${subHead('बैकअप')}
  <div class="card"><div class="row" style="align-items:flex-start"><span class="em" style="width:40px;height:40px;border-radius:12px;background:var(--ok2);color:var(--ok);display:grid;place-items:center;flex:none">${icx('shield')}</span><div class="f1"><b>डेटा इसी ${P.db ? 'फ़ोन / PC और आपके Claude खाते' : 'फ़ोन / PC'} में सेव है</b><br><small>हफ़्ते में एक बार बैकअप फ़ाइल WhatsApp / Drive में रख लें।</small></div></div>
  <div class="row sb" style="margin-top:12px"><small>पिछला बैकअप</small><b style="font-size:14px">${S.settings.lastBackup ? dfmt(new Date(S.settings.lastBackup).toISOString().slice(0, 10)) : 'कभी नहीं'}</b></div>
  <div class="btns" style="margin-top:12px"><button class="btn pri" data-a="export">${ic('dl')} बैकअप बनाएँ</button><label class="btn line" for="imp">${ic('ul')} वापस लाएँ</label><input type="file" id="imp" accept=".json,application/json" hidden></div>
  ${P.inClaude ? `<details class="ex" style="margin-top:14px"><summary>कॉपी / चिपकाकर</summary><button class="btn w" style="margin-top:10px" data-a="copyBackup">${ic('copy')} बैकअप कॉपी करें</button><textarea id="pasteB" rows="3" style="margin-top:10px" aria-label="बैकअप चिपकाएँ" placeholder="बैकअप यहाँ चिपकाएँ"></textarea><button class="btn w" style="margin-top:8px" data-a="pasteBackup">चिपकाया हुआ लाएँ</button></details>` : ''}</div>
  ${secH('वापसी पॉइंट')}<div class="card list" id="snaps"><div class="empty"><span class="spin" style="display:inline-block"></span></div></div></div>`;
}
function vSettings() {
  const th = S.settings.theme || 'auto';
  return `<div class="wrap">${subHead('सेटिंग')}
  <div class="card">
    <label class="fl" style="margin-top:0">भाषा</label><div class="seg" data-notr><button class="${lang() === 'hi' ? 'on' : ''}" data-a="setLang" data-v="hi">हिंदी</button><button class="${lang() === 'en' ? 'on' : ''}" data-a="setLang" data-v="en">English</button></div>
    <label class="fl">रंग</label><div class="seg">${[['auto', 'auto', 'फ़ोन जैसा'], ['light', 'sun', 'हल्का'], ['dark', 'moon', 'गहरा']].map(([k, i, n]) => `<button class="${th === k ? 'on' : ''}" data-a="setTheme" data-v="${k}">${ic(i)}${n}</button>`).join('')}</div>
  </div>
  ${secH('AI से रेट')}
  <div class="card">${P.sample ? `<div class="row"><span class="pill p-done">${ic('check')} चालू</span><small class="f1">Claude से ताज़ा रेट आते हैं</small></div>` : `<label class="fl" for="aik" style="margin-top:0">Gemini API चाबी</label><input id="aik" type="password" autocomplete="off" value="${esc(S.settings.aiKey)}" placeholder="AIza..."><small><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">मुफ़्त चाबी</a> · सिर्फ़ इसी फ़ोन में रहती है</small>`}</div>
  ${secH('मकान')}
  <div class="card list">
    <div class="li menu" role="button" data-a="profileFull"><div class="em">${ic('house')}</div><div class="t"><b>पूरी जानकारी फिर से भरें</b></div>${ic('chev', 'chev')}</div>
    <div class="li menu" role="button" data-a="doneWork"><div class="em">${icx('ok')}</div><div class="t"><b>हो चुका काम बताएँ</b></div>${ic('chev', 'chev')}</div>
    <div class="li menu" role="button" data-a="wipe" style="color:var(--bad)"><div class="em" style="color:var(--bad);background:var(--bad2)">${ic('trash')}</div><div class="t"><b>सब मिटाएँ</b></div></div>
  </div>
  <p class="mut c" style="font-size:13px;margin-top:20px">मकान हिसाब · v2</p></div>`;
}

/* ---------- sheets ---------- */
function sheet(title, body, onMount) {
  closeSheet();
  const o = document.createElement('div'); o.className = 'ov'; o.id = 'ov';
  o.innerHTML = `<div class="sh" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="grab"></div><div class="hd"><h2>${title}</h2><button class="ib" data-a="close" aria-label="बंद करें">${ic('x')}</button></div><div id="shb">${body}</div></div>`;
  o.addEventListener('click', e => { if (e.target === o) closeSheet(); });
  document.body.appendChild(o); document.body.style.overflow = 'hidden';
  if (onMount) onMount($('#shb'));
}
function closeSheet() { const o = $('#ov'); if (o) o.remove(); document.body.style.overflow = ''; stopVoice(); }
function ask(msg, yes = 'हाँ', danger) {
  return new Promise(res => {
    sheet('पक्का?', `<p style="font-size:18px">${msg}</p><div class="btns"><button class="btn" id="cn">नहीं</button><button class="btn ${danger ? 'bad' : 'pri'}" id="cy">${yes}</button></div>`, b => {
      $('#cn', b).onclick = () => { closeSheet(); res(false); }; $('#cy', b).onclick = () => { closeSheet(); res(true); };
    });
  });
}
const stageOpts = sel => STAGES.map(s => `<option value="${s.k}" ${sel === s.k ? 'selected' : ''}>${esc(s.n)}</option>`).join('');
const micBtn = id => voiceAvailable() ? `<button type="button" class="mic" data-a="micField" data-f="${id}" aria-label="बोलकर भरें">${ic('mic')}</button>` : '';

/* entry form */
function entrySheet(pre = {}) {
  const e = Object.assign({ id: '', date: today(), stage: V.stage || currentStage(), type: 'mat', item: '', desc: '', qty: '', unit: '', rate: '', amount: '', paid: null, party: '', partyName: '', note: '', photo: '' }, pre);
  if (e.paid === null) e.paid = e.amount;
  const payMode = !e.id ? 'full' : (num(e.paid) >= num(e.amount) ? 'full' : num(e.paid) <= 0 ? 'none' : 'part');
  sheet(e.id ? 'खर्च बदलें' : 'खर्च जोड़ें', `
  ${voiceAvailable() ? `<button class="btn acc w" data-a="voiceForm">${ic('mic')} बोलकर भरें</button>` : ''}
  <label class="fl">क्या खर्च है?</label><div class="seg tall" id="ftype">${TYPES.map(t => `<button type="button" class="${e.type === t[0] ? 'on' : ''}" data-v="${t[0]}">${t[2]} ${t[1]}</button>`).join('')}</div>
  <label class="fl" for="fst">कौन सा काम?</label><select id="fst">${stageOpts(e.stage)}</select>
  <div id="fitemw"></div>
  <div id="fqw" class="fr"><div><label class="fl" for="fq">मात्रा <span id="fu" class="mut"></span></label><div class="inm"><input id="fq" inputmode="decimal" value="${e.qty}">${micBtn('fq')}</div></div><div><label class="fl" for="fr">रेट (₹)</label><div class="inm"><input id="fr" inputmode="decimal" value="${e.rate}">${micBtn('fr')}</div></div></div>
  <label class="fl" for="fa">कुल रकम (₹)</label><div class="inm"><input id="fa" inputmode="decimal" value="${e.amount}" style="font-size:22px;font-weight:800">${micBtn('fa')}</div>
  <label class="fl">पैसा दिया?</label><div class="seg" id="fpay"><button type="button" data-v="full" class="${payMode === 'full' ? 'on' : ''}">पूरा दिया</button><button type="button" data-v="part" class="${payMode === 'part' ? 'on' : ''}">कुछ दिया</button><button type="button" data-v="none" class="${payMode === 'none' ? 'on' : ''}">उधार</button></div>
  <div id="fpw" ${payMode === 'part' ? '' : 'hidden'}><label class="fl" for="fp">कितना दिया (₹)</label><input id="fp" inputmode="decimal" value="${payMode === 'part' ? e.paid : ''}"></div>
  <label class="fl" for="fpt">किसको / कहाँ से (दुकान, मिस्त्री)</label><input id="fpt" list="plist" value="${esc(e.partyName || partyName(e.party))}" placeholder="नाम (मर्ज़ी से)"><datalist id="plist">${S.people.map(p => `<option value="${esc(p.name)}">`).join('')}</datalist>
  <div class="fr"><div><label class="fl" for="fd">तारीख़</label><input id="fd" type="date" value="${e.date}"></div><div><label class="fl">पर्ची की फ़ोटो</label><label class="btn w" for="fph">${ic('cam')} <span id="phl">${e.photo ? 'फ़ोटो है ✓' : 'फ़ोटो'}</span></label><input type="file" id="fph" accept="image/*" capture="environment" hidden></div></div>
  <div id="phv"></div>
  <label class="fl" for="fn">नोट</label><input id="fn" value="${esc(e.note)}" placeholder="मर्ज़ी से">
  <label class="row" style="margin-top:12px;gap:8px;font-weight:600"><input type="checkbox" id="frough" style="width:24px;min-height:24px" ${e.rough ? 'checked' : ''}> यह अंदाज़े वाला (मोटा) हिसाब है</label>
  <div class="btns" style="margin-top:16px">${e.id ? `<button class="btn bad" id="fdel">${ic('trash')} मिटाएँ</button>` : ''}<button class="btn pri" id="fsave" style="flex:2">${ic('check')} सेव करें</button></div>`, b => {
    let type = e.type, item = e.item, pm = payMode, photo = e.photo, amtTouched = !!e.id && num(e.amount) !== r2(num(e.qty) * num(e.rate));
    const drawItem = () => {
      const w = $('#fitemw', b);
      if (type === 'mat') {
        const keys = RATES.filter(r => r[4] !== 'lab').map(r => r[0]);
        w.innerHTML = `<label class="fl">कौन सा सामान?</label><div class="chips" id="fitems">${keys.map(k => `<button type="button" class="chip ${item === k ? 'on' : ''}" data-k="${k}">${RT[k].em}${esc(RT[k].name)}</button>`).join('')}<button type="button" class="chip ${item === '' ? 'on' : ''}" data-k="">${ic('edit')} दूसरा</button></div><div id="fdescw" ${item ? 'hidden' : ''}><label class="fl" for="fdesc">सामान का नाम</label><input id="fdesc" value="${esc(e.desc)}"></div>`;
      } else if (type === 'lab') {
        w.innerHTML = `<label class="fl">किसकी मज़दूरी?</label><div class="chips" id="fitems">${RATES.filter(r => r[4] === 'lab').map(r => `<button type="button" class="chip ${item === r[0] ? 'on' : ''}" data-k="${r[0]}">${r[5]}${esc(r[1])}</button>`).join('')}</div><input type="hidden" id="fdesc" value="">`;
      } else {
        w.innerHTML = `<label class="fl" for="fdesc">${type === 'theka' ? 'किस काम का ठेका?' : 'किस चीज़ का खर्च?'}</label><input id="fdesc" value="${esc(e.desc)}" placeholder="${type === 'theka' ? 'जैसे: प्लास्टर का ठेका' : 'जैसे: ढुलाई, पानी, चाय-नाश्ता'}">`;
      }
      $('#fqw', b).hidden = !(type === 'mat' || type === 'lab');
      $('#fu', b).textContent = item && RT[item] ? '(' + RT[item].unit + ')' : '';
      $$('#fitems .chip', b).forEach(c => c.onclick = () => {
        item = c.dataset.k; $$('#fitems .chip', b).forEach(x => x.classList.toggle('on', x === c));
        const dw = $('#fdescw', b); if (dw) dw.hidden = !!item;
        $('#fu', b).textContent = item && RT[item] ? '(' + RT[item].unit + ')' : '';
        if (item && RT[item]) { $('#fr', b).value = rateOf(item); calc(); }
      });
    };
    const calc = () => { if (amtTouched) return; const q = num($('#fq', b).value), r = num($('#fr', b).value); if (q && r) $('#fa', b).value = r2(q * r); };
    $$('#ftype button', b).forEach(x => x.onclick = () => { type = x.dataset.v; $$('#ftype button', b).forEach(y => y.classList.toggle('on', y === x)); if (type === 'lab' && !RT[item]?.group?.includes('lab')) item = 'labour'; if (type === 'mat' && RT[item] && RT[item].group === 'lab') item = ''; if (type === 'theka' || type === 'other') item = ''; drawItem(); if (item) { $('#fr', b).value = rateOf(item); calc(); } });
    $$('#fpay button', b).forEach(x => x.onclick = () => { pm = x.dataset.v; $$('#fpay button', b).forEach(y => y.classList.toggle('on', y === x)); $('#fpw', b).hidden = pm !== 'part'; });
    $('#fq', b).oninput = calc; $('#fr', b).oninput = calc; $('#fa', b).oninput = () => { amtTouched = true; };
    $('#fph', b).onchange = async ev => { const f = ev.target.files[0]; if (!f) return; const d = await shrinkImage(f); if (!d) return; photo = 'ph-' + uid(); await idbSet('photos', photo, d); $('#phl', b).textContent = 'फ़ोटो है ✓'; $('#phv', b).innerHTML = `<img class="ph" style="margin-top:8px" src="${d}" alt="पर्ची">`; };
    if (photo) idbGet('photos', photo).then(d => { if (d) $('#phv', b).innerHTML = `<img class="ph" style="margin-top:8px" src="${d}" alt="पर्ची">`; });
    drawItem();
    b._fill = (x) => { // from voice parser
      if (x.type) { type = x.type; $$('#ftype button', b).forEach(y => y.classList.toggle('on', y.dataset.v === type)); }
      if (x.item !== undefined) item = x.item; if (x.desc) e.desc = x.desc;
      drawItem();
      if (x.stage) $('#fst', b).value = x.stage;
      if (x.qty) $('#fq', b).value = x.qty;
      $('#fr', b).value = x.rate || (item && RT[item] ? rateOf(item) : $('#fr', b).value);
      amtTouched = false; if (x.amount) { $('#fa', b).value = x.amount; amtTouched = true; } else calc();
      if (x.partyName) $('#fpt', b).value = x.partyName;
      if (x.paid !== undefined) { pm = x.paid >= num($('#fa', b).value) ? 'full' : x.paid > 0 ? 'part' : 'none'; $$('#fpay button', b).forEach(y => y.classList.toggle('on', y.dataset.v === pm)); $('#fpw', b).hidden = pm !== 'part'; if (pm === 'part') $('#fp', b).value = x.paid; }
      if (x.udhar) { pm = 'none'; $$('#fpay button', b).forEach(y => y.classList.toggle('on', y.dataset.v === 'none')); $('#fpw', b).hidden = true; }
    };
    if (pre._voice) b._fill(pre._voice);
    if ($('#fdel', b)) $('#fdel', b).onclick = async () => { if (await ask('यह खर्च मिटा दें?', 'मिटाएँ', 1)) { S.entries = S.entries.filter(x => x.id !== e.id); if (e.photo) idbDel('photos', e.photo); save('मिट गया'); render(); } };
    $('#fsave', b).onclick = () => {
      const amt = num($('#fa', b).value) || r2(num($('#fq', b).value) * num($('#fr', b).value));
      if (!amt) { toast('रकम डालें'); $('#fa', b).focus(); return; }
      const desc = ($('#fdesc', b) || {}).value || '';
      if (!item && !desc.trim() && type !== 'lab') { toast('सामान / काम का नाम चुनें'); return; }
      const pn = $('#fpt', b).value.trim(); let party = '';
      if (pn) { let p = S.people.find(x => x.name.trim() === pn); if (!p) { p = { id: uid(), name: pn, role: type === 'mat' ? 'dukan' : type === 'theka' ? 'thekedar' : item === 'mistri' ? 'mistri' : type === 'lab' ? 'labour' : 'other', rate: '' }; S.people.push(p); } party = p.id; }
      const paid = pm === 'full' ? amt : pm === 'none' ? 0 : Math.min(amt, num($('#fp', b).value));
      const rec = { id: e.id || uid(), date: $('#fd', b).value || today(), stage: $('#fst', b).value, type, item, desc: item ? '' : desc.trim(), qty: num($('#fq', b).value) || '', unit: item && RT[item] ? RT[item].unit : '', rate: num($('#fr', b).value) || '', amount: amt, paid, party, partyName: pn, note: $('#fn', b).value.trim(), photo, rough: $('#frough', b).checked };
      if (!(type === 'mat' || type === 'lab')) { rec.qty = ''; rec.rate = ''; }
      const i = S.entries.findIndex(x => x.id === rec.id); if (i >= 0) { const old = S.entries[i].photo; if (old && old !== rec.photo) idbDel('photos', old); S.entries[i] = rec; } else S.entries.push(rec);
      let msg = 'सेव हो गया';
      if (item && RT[item] && rec.rate && !rec.rough && Math.abs(rec.rate - rateOf(item)) > .001) { S.rates[item] = { rate: rec.rate, src: 'user', at: Date.now() }; msg = 'सेव हुआ, ' + RT[item].name + ' का रेट ' + inr(rec.rate) + ' रेट सूची में भी'; }
      const st = S.stages[rec.stage]; if (!st || !st.status || st.status === 'todo') S.stages[rec.stage] = Object.assign(st || {}, { status: rec.rough ? 'done' : 'doing' });
      closeSheet(); save(msg); render();
    };
  });
}
function currentStage() { const d = STAGES.find(s => S.stages[s.k] && S.stages[s.k].status === 'doing'); return d ? d.k : 'neev'; }

/* payment form */
function paySheet(pre = {}) {
  const p = Object.assign({ id: '', date: today(), party: '', amount: '', note: '' }, pre);
  const du = Object.fromEntries(dues().map(d => [d.k, d.v]));
  sheet(p.id ? 'भुगतान बदलें' : 'भुगतान लिखें', `
  <label class="fl">किसको दिया?</label><div class="chips" id="pp">${S.people.map(x => `<button type="button" class="chip ${p.party === x.id ? 'on' : ''}" data-k="${x.id}">${roleN(x.role)[2]} ${esc(x.name)}${du[x.id] > 0 ? ` <small style="color:var(--bad)">${inr(du[x.id])}</small>` : ''}</button>`).join('')}</div>
  <label class="fl" for="pn">या नया नाम</label><input id="pn" placeholder="नाम">
  <label class="fl" for="pa">कितने रुपये?</label><div class="inm"><input id="pa" inputmode="decimal" value="${p.amount}" style="font-size:22px;font-weight:800">${micBtn('pa')}</div>
  <div id="pdue"></div>
  <div class="fr"><div><label class="fl" for="pd">तारीख़</label><input id="pd" type="date" value="${p.date}"></div><div><label class="fl" for="pno">नोट</label><input id="pno" value="${esc(p.note)}"></div></div>
  <div class="btns" style="margin-top:16px">${p.id ? `<button class="btn bad" id="pdel">${ic('trash')}</button>` : ''}<button class="btn ok" id="psave" style="flex:2">${ic('check')} सेव करें</button></div>`, b => {
    let party = p.party;
    const showDue = () => { const d = du[party] || 0; $('#pdue', b).innerHTML = d > 0 ? `<div class="row" style="margin-top:8px"><small class="f1">बाकी ${inr(d)}</small><button type="button" class="btn sm" id="pfull">पूरा ${inr(d)}</button></div>` : ''; const f = $('#pfull', b); if (f) f.onclick = () => $('#pa', b).value = Math.round(d); };
    $$('#pp .chip', b).forEach(c => c.onclick = () => { party = c.dataset.k; $$('#pp .chip', b).forEach(x => x.classList.toggle('on', x === c)); $('#pn', b).value = ''; showDue(); });
    showDue();
    if ($('#pdel', b)) $('#pdel', b).onclick = async () => { if (await ask('यह भुगतान मिटा दें?', 'मिटाएँ', 1)) { S.pays = S.pays.filter(x => x.id !== p.id); save('मिट गया'); render(); } };
    $('#psave', b).onclick = () => {
      const nn = $('#pn', b).value.trim();
      if (nn) { let x = S.people.find(y => y.name === nn); if (!x) { x = { id: uid(), name: nn, role: 'other', rate: '' }; S.people.push(x); } party = x.id; }
      const amt = num($('#pa', b).value); if (!party) { toast('किसको दिया, चुनें'); return; } if (!amt) { toast('रकम डालें'); return; }
      const rec = { id: p.id || uid(), date: $('#pd', b).value || today(), party, partyName: partyName(party), amount: amt, note: $('#pno', b).value.trim() };
      const i = S.pays.findIndex(x => x.id === rec.id); if (i >= 0) S.pays[i] = rec; else S.pays.push(rec);
      closeSheet(); save(partyName(party) + ' को ' + inr(amt) + ' दिए, सेव हुआ'); render();
    };
  });
}

/* person form */
function personSheet(id, after) {
  const p = S.people.find(x => x.id === id) || { id: '', name: '', role: 'mistri', rate: '', phone: '', stage: '' };
  sheet(p.id ? esc(p.name) : 'नया व्यक्ति', `
  <label class="fl" for="xn">नाम</label><div class="inm"><input id="xn" value="${esc(p.name)}">${micBtn('xn')}</div>
  <label class="fl">काम</label><div class="chips" id="xr">${ROLES.map(r => `<button type="button" class="chip ${p.role === r[0] ? 'on' : ''}" data-k="${r[0]}">${r[2]} ${r[1]}</button>`).join('')}</div>
  <div class="fr"><div><label class="fl" for="xrt">एक दिन की मज़दूरी (₹)</label><input id="xrt" inputmode="decimal" value="${p.rate}" placeholder="${p.role === 'mistri' ? rateOf('mistri') : rateOf('labour')}"></div><div><label class="fl" for="xph">फ़ोन</label><input id="xph" inputmode="tel" value="${esc(p.phone || '')}"></div></div>
  <div class="btns" style="margin-top:16px">${p.id ? `<button class="btn bad" id="xdel">${ic('trash')}</button>` : ''}<button class="btn pri" id="xsave" style="flex:2">${ic('check')} सेव करें</button></div>`, b => {
    let role = p.role;
    $$('#xr .chip', b).forEach(c => c.onclick = () => { role = c.dataset.k; $$('#xr .chip', b).forEach(x => x.classList.toggle('on', x === c)); $('#xrt', b).placeholder = role === 'mistri' ? rateOf('mistri') : rateOf('labour'); });
    if ($('#xdel', b)) $('#xdel', b).onclick = async () => { if (await ask(esc(p.name) + ' को हटा दें? उनकी हाज़िरी भी हटेगी।', 'हटाएँ', 1)) { S.people = S.people.filter(x => x.id !== p.id); for (const d in S.att) delete S.att[d][p.id]; save('हट गया'); render(); } };
    $('#xsave', b).onclick = () => {
      const name = $('#xn', b).value.trim(); if (!name) { toast('नाम डालें'); return; }
      let rate = num($('#xrt', b).value); if (!rate && (role === 'mistri' || role === 'labour')) rate = rateOf(role);
      const rec = Object.assign(p, { id: p.id || uid(), name, role, rate: rate || '', phone: $('#xph', b).value.trim() });
      if (!S.people.includes(rec)) S.people.push(rec);
      closeSheet(); save('सेव हो गया'); render(); if (after) after();
    };
  });
}

/* attendance */
function attSheet(date = today()) {
  const workers = S.people.filter(p => p.role === 'mistri' || p.role === 'labour' || p.role === 'other');
  const m = S.att[date] || {}, stm = S.attStage[date] || {};
  const dayStage = Object.values(stm)[0] || currentStage();
  sheet('हाज़िरी', `
  <div class="fr"><div><label class="fl" for="ad">तारीख़</label><input id="ad" type="date" value="${date}"></div><div><label class="fl" for="as">आज कौन सा काम?</label><select id="as">${stageOpts(dayStage)}</select></div></div>
  <div style="margin-top:10px">${workers.length ? workers.map(p => `<div class="att"><div class="t"><b>${roleN(p.role)[2]} ${esc(p.name)}</b><br><small>${inr(p.rate || rateOf(p.role === 'mistri' ? 'mistri' : 'labour'))}/दिन</small></div><div class="seg" data-p="${p.id}">${[[0, 'नहीं'], [.5, 'आधा'], [1, 'पूरा']].map(([v, n]) => `<button type="button" data-v="${v}" class="${(m[p.id] || 0) === v ? 'on' : ''}">${n}</button>`).join('')}</div></div>`).join('') : '<div class="empty">पहले मिस्त्री / लेबर जोड़ें</div>'}</div>
  <div class="btns" style="margin-top:12px"><button class="btn" id="aadd">${ic('plus')} नया मिस्त्री / लेबर</button>${workers.length ? `<button class="btn" id="aall">सब पूरा</button>` : ''}</div>
  <div class="tot"><span>आज की मज़दूरी</span><span class="num" id="atot"></span></div>
  <button class="btn pri w" style="margin-top:14px" id="asave">${ic('check')} सेव करें</button>`, b => {
    const cur = Object.assign({}, m);
    const tot = () => { $('#atot', b).textContent = inr(workers.reduce((a, p) => a + (cur[p.id] || 0) * num(p.rate || rateOf(p.role === 'mistri' ? 'mistri' : 'labour')), 0)); };
    $$('.att .seg', b).forEach(sg => $$('button', sg).forEach(x => x.onclick = () => { cur[sg.dataset.p] = +x.dataset.v; $$('button', sg).forEach(y => y.classList.toggle('on', y === x)); tot(); }));
    tot();
    $('#ad', b).onchange = ev => attSheet(ev.target.value);
    $('#aadd', b).onclick = () => { const d = $('#ad', b).value || date; personSheet('', () => attSheet(d)); };
    if ($('#aall', b)) $('#aall', b).onclick = () => { workers.forEach(p => cur[p.id] = 1); $$('.att .seg', b).forEach(sg => $$('button', sg).forEach(y => y.classList.toggle('on', y.dataset.v === '1'))); tot(); };
    $('#asave', b).onclick = () => {
      const d = $('#ad', b).value || today(), sk = $('#as', b).value;
      for (const p of workers) if (!p.rate) p.rate = rateOf(p.role === 'mistri' ? 'mistri' : 'labour');
      S.att[d] = Object.fromEntries(Object.entries(cur).filter(([, v]) => v > 0));
      S.attStage[d] = Object.fromEntries(Object.keys(S.att[d]).map(pid => [pid, sk]));
      if (!S.stages[sk] || !S.stages[sk].status || S.stages[sk].status === 'todo') S.stages[sk] = Object.assign(S.stages[sk] || {}, { status: 'doing' });
      closeSheet(); save('हाज़िरी सेव हुई'); render();
    };
  });
}

/* profile / house info */
function profileSheet() {
  const p = S.profile, fl = (p.floors || [1000]);
  sheet('मकान की जानकारी', `
  <label class="fl" for="pnm">मकान का नाम</label><input id="pnm" value="${esc(p.name)}">
  <label class="fl">कितनी मंज़िल?</label><div class="seg" id="pfn">${[1, 2, 3, 4].map(n => `<button type="button" data-v="${n}" class="${fl.length === n ? 'on' : ''}">${n}</button>`).join('')}</div>
  <div id="pfa"></div>
  <div class="fr" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div><label class="fl" for="prm">कमरे</label><input id="prm" inputmode="numeric" value="${p.rooms}"></div><div><label class="fl" for="pbt">बाथरूम</label><input id="pbt" inputmode="numeric" value="${p.baths}"></div><div><label class="fl" for="pkt">रसोई</label><input id="pkt" inputmode="numeric" value="${p.kitchens}"></div></div>
  <label class="fl">ढाँचा</label><div class="seg" id="pstr"><button type="button" data-v="frame" class="${p.structure !== 'load' ? 'on' : ''}">कॉलम-बीम वाला</button><button type="button" data-v="load" class="${p.structure === 'load' ? 'on' : ''}">सिर्फ़ दीवार पर छत</button></div>
  <label class="fl">फिनिशिंग (टाइल, फ़िटिंग, पेंट)</label><div class="seg" id="pq">${Object.entries(QNAME).map(([k, n]) => `<button type="button" data-v="${k}" class="${p.quality === k ? 'on' : ''}">${n}</button>`).join('')}</div>
  <div class="fr"><div><label class="fl" for="pst">राज्य</label><select id="pst"><option value="">चुनें</option>${STATES.map(s => `<option ${p.state === s[0] ? 'selected' : ''}>${s[0]}</option>`).join('')}</select></div><div><label class="fl" for="pti">जगह</label><select id="pti">${TIERS.map(t => `<option value="${t[0]}" ${p.tier === t[0] ? 'selected' : ''}>${t[1]}</option>`).join('')}</select></div></div>
  <label class="fl" for="pds">ज़िला / शहर</label><input id="pds" value="${esc(p.district)}">
  ${planArea() ? `<button class="btn w" style="margin-top:12px" id="pfromplan">${ic('map')} नक्शे से साइज़ भरें</button>` : ''}
  <button class="btn pri w" style="margin-top:16px" id="psv">${ic('check')} सेव करें</button>`, b => {
    let n = fl.length, str = p.structure || 'frame', q = p.quality || 'basic', areas = fl.slice();
    const drawA = () => { while (areas.length < n) areas.push(areas[areas.length - 1] || 1000); areas.length = n; $('#pfa', b).innerHTML = areas.map((a, i) => `<label class="fl" for="pa${i}">${i === 0 ? 'नीचे की मंज़िल' : i + 'वीं मंज़िल'} कितने वर्ग फुट?</label><div class="inm"><input id="pa${i}" inputmode="decimal" value="${a}" data-i="${i}">${micBtn('pa' + i)}</div>`).join('') + `<div class="chips" style="margin-top:8px">${[500, 800, 1000, 1200, 1500, 2000].map(v => `<button type="button" class="chip" data-v="${v}">${v}</button>`).join('')}</div><small>चिप दबाने पर हर मंज़िल में वही साइज़ भर जाएगा</small>`;
      $$('#pfa input', b).forEach(x => x.oninput = () => areas[+x.dataset.i] = num(x.value));
      $$('#pfa .chip', b).forEach(c => c.onclick = () => { areas = areas.map(() => +c.dataset.v); drawA(); }); };
    drawA();
    const seg = (id, set) => $$(id + ' button', b).forEach(x => x.onclick = () => { set(x.dataset.v); $$(id + ' button', b).forEach(y => y.classList.toggle('on', y === x)); });
    seg('#pfn', v => { n = +v; drawA(); }); seg('#pstr', v => str = v); seg('#pq', v => q = v);
    if ($('#pfromplan', b)) $('#pfromplan', b).onclick = () => { const pa = planArea(); n = pa.floors.length; areas = pa.floors.slice(); $$('#pfn button', b).forEach(y => y.classList.toggle('on', +y.dataset.v === n)); drawA(); $('#prm', b).value = pa.rooms || $('#prm', b).value; $('#pbt', b).value = pa.baths || $('#pbt', b).value; $('#pkt', b).value = pa.kit || $('#pkt', b).value; toast('नक्शे से भरा'); };
    $('#psv', b).onclick = () => {
      Object.assign(S.profile, { name: $('#pnm', b).value.trim() || 'मेरा मकान', floors: areas.map(num).map(a => a || 1000), rooms: num($('#prm', b).value) || 1, baths: num($('#pbt', b).value), kitchens: num($('#pkt', b).value), structure: str, quality: q, state: $('#pst', b).value, tier: $('#pti', b).value, district: $('#pds', b).value.trim() });
      delete S.profile.stairs;
      closeSheet(); save('मकान की जानकारी सेव हुई'); render();
    };
  });
}

/* onboarding */
function onboard(step = 0) {
  const p = S.profile;
  if (step === 0) {
    const sizes = [600, 800, 1000, 1200, 1500, 2000], cur = p.floors[0] || 1000;
    return sheet('नमस्ते', `<p class="lead">आपके मकान का पूरा हिसाब और बजट, बिना कुछ भरे शुरू।</p>
    <div class="locbox" id="olc">${p.state ? `<span class="em">${icx('pin')}</span><div><b>${esc(placeLabel(p))}</b><small>जगह जाँच रहे हैं…</small></div>` : `<span class="spin"></span><div><b>आपकी जगह ढूँढ रहे हैं…</b><small>उसी इलाके के रेट अपने-आप लगेंगे</small></div>`}</div>
    <div id="ost" hidden><label class="fl" for="o1">मकान किस राज्य में है?</label><select id="o1"><option value="">चुनें</option>${STATES.map(s => `<option ${p.state === s[0] ? 'selected' : ''}>${s[0]}</option>`).join('')}</select>
      <div class="chips" id="o2" style="margin-top:10px">${TIERS.map(t => `<button type="button" class="chip ${p.tier === t[0] ? 'on' : ''}" data-v="${t[0]}">${t[1]}</button>`).join('')}</div></div>
    <label class="fl">एक मंज़िल कितने वर्ग फुट?</label><div class="chips" id="osz">${sizes.map(n => `<button type="button" class="chip ${cur === n ? 'on' : ''}" data-v="${n}">${n}</button>`).join('')}<input id="o5" class="chipin" inputmode="numeric" placeholder="अपना" value="${sizes.includes(cur) ? '' : cur}" aria-label="अपना साइज़"></div>
    <label class="fl">कितनी मंज़िल?</label><div class="seg" id="o4">${[1, 2, 3].map(n => `<button type="button" data-v="${n}" class="${Math.min(3, p.floors.length) === n ? 'on' : ''}">${n}</button>`).join('')}</div>
    <button class="btn pri w xl" style="margin-top:18px" id="on">शुरू करें ${ic('next')}</button>
        <button class="lnk w" id="omore">कमरे, फिनिशिंग वगैरह भी भरें</button>`, b => {
      let tier = p.tier || 'town', size = cur, fl = Math.min(3, p.floors.length) || 1;
      const showPick = msg => { $('#ost', b).hidden = false; if (msg) $('#olc', b).innerHTML = `<span class="em">${icx('pin')}</span><div><b>${msg}</b><small>एक बार राज्य चुन लें, रेट उसी हिसाब से लगेंगे</small></div>`; };
      const showPlace = () => { $('#olc', b).innerHTML = `<span class="em">${icx('pin')}</span><div><b>${esc(placeLabel(p))}</b><small>इसी इलाके के रेट लगे हैं</small></div><button type="button" class="btn sm" id="ochg">बदलें</button>`; $('#ochg', b).onclick = () => showPick(); };
      $$('#o2 .chip', b).forEach(c => c.onclick = () => { tier = c.dataset.v; $$('#o2 .chip', b).forEach(x => x.classList.toggle('on', x === c)); });
      $$('#osz .chip', b).forEach(c => c.onclick = () => { size = +c.dataset.v; $('#o5', b).value = ''; $$('#osz .chip', b).forEach(x => x.classList.toggle('on', x === c)); });
      $('#o5', b).oninput = e => { const v = num(e.target.value); if (v) { size = v; $$('#osz .chip', b).forEach(x => x.classList.remove('on')); } };
      $$('#o4 button', b).forEach(x => x.onclick = () => { fl = +x.dataset.v; $$('#o4 button', b).forEach(y => y.classList.toggle('on', y === x)); });
      findPlace().then(pl => {
        if (!b.isConnected) { if (pl && !p.state) { Object.assign(p, { state: pl.state, tier: pl.tier, district: pl.district }); save(); render(); } return; }
        if (!pl) return p.state ? showPlace() : showPick('जगह अपने-आप नहीं मिली');
        if (!$('#ost', b).hidden && $('#o1', b).value) return;
        Object.assign(p, { state: pl.state, tier: pl.tier, district: pl.district, locAuto: { how: pl.how, at: Date.now() } }); tier = pl.tier;
        $('#o1', b).value = pl.state; $$('#o2 .chip', b).forEach(x => x.classList.toggle('on', x.dataset.v === tier));
        save(); showPlace();
      });
      $('#omore', b).onclick = () => { if (!$('#ost', b).hidden && $('#o1', b).value) Object.assign(p, { state: $('#o1', b).value, tier }); onboard(1); };
      $('#on', b).onclick = () => {
        if (!$('#ost', b).hidden && $('#o1', b).value) Object.assign(p, { state: $('#o1', b).value, tier, district: p.state === $('#o1', b).value ? p.district : '' });
        p.floors = Array(fl).fill(size || 1000);
        S.settings.onboarded = true; closeSheet(); save('बजट तैयार है'); go('home'); autoAiRates();
      };
    });
  }
  if (step === 1) return sheet('मकान की पूरी जानकारी', `    <label class="fl">कितनी मंज़िल?</label><div class="seg" id="o4">${[1, 2, 3, 4].map(n => `<button type="button" data-v="${n}" class="${p.floors.length === n ? 'on' : ''}">${n}</button>`).join('')}</div>
    <label class="fl" for="o5">एक मंज़िल कितने वर्ग फुट?</label><div class="inm"><input id="o5" inputmode="decimal" value="${p.floors[0]}" style="font-size:22px;font-weight:800">${micBtn('o5')}</div>
    <div class="fr"><div><label class="fl" for="o5l">या लंबाई (फुट)</label><input id="o5l" inputmode="decimal"></div><div><label class="fl" for="o5w">चौड़ाई (फुट)</label><input id="o5w" inputmode="decimal"></div></div>
    <div class="fr f3"><div><label class="fl" for="o6">कमरे</label><input id="o6" inputmode="numeric" value="${p.rooms}"></div><div><label class="fl" for="o7">बाथरूम</label><input id="o7" inputmode="numeric" value="${p.baths}"></div><div><label class="fl" for="o8">रसोई</label><input id="o8" inputmode="numeric" value="${p.kitchens}"></div></div>
    <label class="fl">फिनिशिंग कैसी चाहिए?</label><div class="seg" id="o9">${Object.entries(QNAME).map(([k, n]) => `<button type="button" data-v="${k}" class="${p.quality === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <label class="fl">ढाँचा</label><div class="seg" id="o10"><button type="button" data-v="frame" class="${p.structure !== 'load' ? 'on' : ''}">कॉलम-बीम</button><button type="button" data-v="load" class="${p.structure === 'load' ? 'on' : ''}">सिर्फ़ दीवार</button></div>
    <button class="btn pri w xl" style="margin-top:18px" id="on">${ic('check')} सेव करें</button>`, b => {
      let n = p.floors.length, q = p.quality, str = p.structure;
      const seg = (id, set) => $$(id + ' button', b).forEach(x => x.onclick = () => { set(x.dataset.v); $$(id + ' button', b).forEach(y => y.classList.toggle('on', y === x)); });
      seg('#o4', v => n = +v); seg('#o9', v => q = v); seg('#o10', v => str = v);
      const lw = () => { const l = num($('#o5l', b).value), w = num($('#o5w', b).value); if (l && w) $('#o5', b).value = Math.round(l * w); };
      $('#o5l', b).oninput = lw; $('#o5w', b).oninput = lw;
      $('#on', b).onclick = () => { const a = num($('#o5', b).value) || 1000; Object.assign(p, { floors: Array(n).fill(a), rooms: num($('#o6', b).value) || 2, baths: num($('#o7', b).value), kitchens: num($('#o8', b).value), quality: q, structure: str }); S.settings.onboarded = true; closeSheet(); save('बजट नई जानकारी से बदल गया'); render(); };
    });
}

/* optional: tell which work is already done, then fill its rough cost */
function doneWork(step = 0) {
  S.settings.doneAsked = true;
  if (step === 0) return sheet('कौन-सा काम हो चुका?', `<p style="margin-top:0">काम पर दबाएँ: एक बार = <span class="pill p-doing">चालू</span>, दो बार = <span class="pill p-done">पूरा</span></p>
    <div class="st" id="o11">${STAGES.map(s => { const st = (S.stages[s.k] || {}).status || 'todo'; return `<button type="button" class="tile ${st}" data-k="${s.k}"><div class="row sb"><span class="em">${s.em}</span><span class="pill p-${st}">${STN[st]}</span></div><b>${esc(s.n)}</b></button>`; }).join('')}</div>
    <button class="btn pri w xl" style="margin-top:16px" id="on">आगे ${ic('next')}</button>`, b => {
      $$('#o11 .tile', b).forEach(t => t.onclick = () => { const k = t.dataset.k, cur = (S.stages[k] || {}).status || 'todo', nx = { todo: 'doing', doing: 'done', done: 'todo' }[cur]; S.stages[k] = Object.assign(S.stages[k] || {}, { status: nx }); t.className = 'tile ' + nx; $('.pill', t).className = 'pill p-' + nx; $('.pill', t).textContent = STN[nx]; });
      $('#on', b).onclick = () => doneWork(1);
    });
  save();
  const sm = summary(), done = sm.rows.filter(r => r.st === 'done' && r.spent < 1);
  if (!done.length) { closeSheet(); render(); return; }
  sheet('पुराना खर्च भरें?', `<p style="font-size:18px;margin-top:0">${done.length} काम पूरे हैं पर उनका खर्च नहीं लिखा। अंदाज़े से भर दें? बाद में हर काम में जाकर असली रकम बदल सकते हैं।</p>
    <div class="btns"><button class="btn" id="ono">बाद में</button><button class="btn acc" id="oyes">हाँ, भर दें</button></div>`, b => {
    $('#ono', b).onclick = () => { closeSheet(); render(); };
    $('#oyes', b).onclick = () => { roughAll(); closeSheet(); go('budget'); };
  });
}

/* rough fill from estimate */
function roughLines(k) { return linesFor(k).filter(l => RT[l.key]); }
function roughAll() {
  const sm = summary(); let n = 0;
  for (const r of sm.rows) if (r.st === 'done' && r.spent < 1) { n += addRough(r.k, roughLines(r.k)); }
  if (r_other()) n++;
  save(n + ' अंदाज़े वाले खर्च जुड़े'); render();
  function r_other() { return 0; }
}
function addRough(k, lines, date = today()) {
  for (const l of lines) S.entries.push({ id: uid(), date, stage: k, type: RT[l.key].group === 'lab' ? 'lab' : 'mat', item: l.key, desc: '', qty: r2(l.qty), unit: RT[l.key].unit, rate: l.rate, amount: Math.round(l.qty * l.rate), paid: Math.round(l.qty * l.rate), party: '', partyName: '', note: 'अंदाज़े से भरा', photo: '', rough: true });
  S.stages[k] = Object.assign(S.stages[k] || {}, { status: (S.stages[k] && S.stages[k].status === 'doing') ? 'doing' : 'done' });
  return lines.length;
}
function roughSheet(k) {
  const L = roughLines(k);
  sheet(esc(SG[k].n) + ': पुराना खर्च', `
  ${L.map((l, i) => `<div class="li"><div class="em">${RT[l.key].em}</div><div class="t"><b>${esc(RT[l.key].name)}</b><small>${esc(RT[l.key].unit)}</small></div><input style="width:84px" inputmode="decimal" id="rq${i}" value="${r2(l.qty)}" aria-label="मात्रा"><input style="width:84px" inputmode="decimal" id="rr${i}" value="${l.rate}" aria-label="रेट"></div>`).join('')}
  <div class="tot"><span>कुल</span><span class="num" id="rtot"></span></div>
  <label class="fl" for="rlump">या पूरे काम का कुल खर्च एक साथ (₹)</label><input id="rlump" inputmode="decimal" placeholder="जैसे 250000">
  <label class="fl" for="rdt">लगभग कब?</label><input id="rdt" type="date" value="${today()}">
  <button class="btn pri w" style="margin-top:16px" id="rsv">${ic('check')} सेव करें</button>`, b => {
    const tot = () => { let t = 0; L.forEach((l, i) => t += num($('#rq' + i, b).value) * num($('#rr' + i, b).value)); $('#rtot', b).textContent = inr(t); };
    $$('input', b).forEach(x => x.oninput = tot); tot();
    $('#rsv', b).onclick = () => {
      const lump = num($('#rlump', b).value), d = $('#rdt', b).value || today();
      if (lump) { S.entries.push({ id: uid(), date: d, stage: k, type: 'other', item: '', desc: SG[k].n + ' का कुल खर्च', qty: '', unit: '', rate: '', amount: lump, paid: lump, party: '', partyName: '', note: 'अंदाज़े से भरा', photo: '', rough: true }); S.stages[k] = Object.assign(S.stages[k] || {}, { status: (S.stages[k] || {}).status === 'doing' ? 'doing' : 'done' }); }
      else addRough(k, L.map((l, i) => ({ key: l.key, qty: num($('#rq' + i, b).value), rate: num($('#rr' + i, b).value) })).filter(l => l.qty && l.rate), d);
      closeSheet(); save('पुराना खर्च जुड़ गया'); render();
    };
  });
}

/* guided questions */
function wizard(k, i = 0, a = null) {
  const s = SG[k]; a = a || answers(k);
  if (i >= s.qs.length) {
    S.stages[k] = Object.assign(S.stages[k] || {}, { ans: a }); save();
    const L = linesFor(k), t = L.reduce((x, l) => x + l.amt, 0);
    let extra = '';
    if (k === 'tile') { const ta = tileAreas(H(), a); extra = `<div class="grid g2" style="margin:10px 0"><div class="card"><small>फ़र्श टाइल</small><div style="font-size:22px;font-weight:800">${qf(ta.floor * 1.1)} वर्ग फुट</div><small>लगभग ${Math.ceil(ta.floor * 1.1 / 16)} डिब्बे (2x2 के)</small></div><div class="card"><small>दीवार टाइल</small><div style="font-size:22px;font-weight:800">${qf(ta.wall * 1.1)} वर्ग फुट</div><small>लगभग ${Math.ceil(ta.wall * 1.1 / 15)} डिब्बे</small></div></div>`; }
    const say = `${s.n} का अंदाज़ा ${short(t)} है`;
    setTimeout(() => speak(say), 200);
    return sheet(esc(s.n) + ': अंदाज़ा', `${extra}<div class="card">${L.map(l => `<div class="li"><div class="em">${RT[l.key] ? RT[l.key].em : icx('s_other')}</div><div class="t"><b>${RT[l.key] ? esc(RT[l.key].name) : ''}</b><small>${RT[l.key] ? qf(l.qty) + ' ' + esc(RT[l.key].unit) + ' × ' + inr(l.rate) : esc(l.note)}</small></div><div class="amt">${inr(l.amt)}</div></div>`).join('') || '<div class="empty">कुछ नहीं लगेगा</div>'}</div>
      <div class="tot"><span>कुल</span><span class="num">${inr(t)}</span></div><button class="btn pri w" style="margin-top:14px" data-a="close">ठीक है</button>`, () => render());
  }
  const q = s.qs[i], v = a[q[0]];
  setTimeout(() => speak(q[1]), 150);
  sheet(esc(s.n), `<div class="row sb"><small>सवाल ${i + 1} / ${s.qs.length}</small><button class="ib" id="wsp" aria-label="सुनें">${ic('spk')}</button></div>
  <div class="bar" style="margin:8px 0 16px"><i style="width:${(i + 1) / s.qs.length * 100}%"></i></div>
  <h2 style="font-size:24px;margin-bottom:16px">${esc(q[1])}</h2>
  ${q[2] === 'yes' ? `<div class="grid g2"><button class="btn ${v ? 'pri' : ''}" style="min-height:80px;font-size:22px" data-v="1">${ic('check')} हाँ</button><button class="btn ${!v ? 'pri' : ''}" style="min-height:80px;font-size:22px" data-v="0">${ic('x')} नहीं</button></div>`
      : `<div class="row"><button class="btn" style="min-width:64px;font-size:26px" id="wm">−</button><div class="inm f1"><input id="wv" inputmode="decimal" value="${r2(v)}" style="font-size:26px;font-weight:800;text-align:center">${micBtn('wv')}</div><button class="btn" style="min-width:64px;font-size:26px" id="wp">+</button></div><button class="btn pri w" style="margin-top:14px" id="wn">आगे ${ic('next')}</button>`}
  ${i ? `<button class="btn w" style="margin-top:10px" id="wb">${ic('back')} पीछे</button>` : ''}`, b => {
    $('#wsp', b).onclick = () => speak(q[1]);
    $$('[data-v]', b).forEach(x => x.onclick = () => { a[q[0]] = +x.dataset.v; wizard(k, i + 1, a); });
    if ($('#wn', b)) {
      const st = v >= 100 ? 10 : 1;
      $('#wm', b).onclick = () => $('#wv', b).value = Math.max(0, num($('#wv', b).value) - st);
      $('#wp', b).onclick = () => $('#wv', b).value = num($('#wv', b).value) + st;
      $('#wn', b).onclick = () => { a[q[0]] = num($('#wv', b).value); wizard(k, i + 1, a); };
    }
    if ($('#wb', b)) $('#wb', b).onclick = () => wizard(k, i - 1, a);
  });
}

function rateSheet(key) {
  const d = RT[key];
  sheet(esc(d.name), `<label class="fl" for="rv">रेट (₹ प्रति ${esc(d.unit)})</label><div class="inm"><input id="rv" inputmode="decimal" value="${rateOf(key)}" style="font-size:24px;font-weight:800">${micBtn('rv')}</div>
  <div class="btns" style="margin-top:14px"><button class="btn" id="rdf">अंदाज़े वाला रेट</button><button class="btn pri" id="rsv">${ic('check')} सेव</button></div>`, b => {
    $('#rsv', b).onclick = () => { const v = num($('#rv', b).value); if (v) S.rates[key] = { rate: v, src: 'user', at: Date.now() }; closeSheet(); save('रेट सेव हुआ'); render(); };
    $('#rdf', b).onclick = () => { delete S.rates[key]; closeSheet(); save('अंदाज़े वाला रेट लगा'); render(); };
  });
}

/* ---------- AI rates ---------- */
function ratePrompt() {
  const p = S.profile, area = [p.district, p.state].filter(Boolean).join(', ') || 'उत्तर भारत का छोटा शहर';
  const list = RATES.map(r => `"${r[0]}": ${r[1]} (₹ प्रति ${r[2]})`).join('\n');
  return `You are a construction cost expert in India. Give today's typical retail rates for house construction in: ${area} (${(TIERS.find(t => t[0] === p.tier) || TIERS[1])[1]}). Use basic/standard quality. Reply ONLY with one JSON object, keys exactly as below, values as plain numbers in rupees per the given unit:\n${list}`;
}
function parseRates(text) {
  const m = String(text).match(/\{[\s\S]*\}/); if (!m) return null;
  try { const o = JSON.parse(m[0]); const r = {}; for (const k of Object.keys(RT)) { const v = num(o[k]); if (v > 0) r[k] = v; } return Object.keys(r).length ? r : null; } catch (e) { return null; }
}
function aiRatesSheet() {
  sheet('इलाके के ताज़ा रेट', `<p style="margin-top:0">इलाका: <b>${esc([S.profile.district, S.profile.state].filter(Boolean).join(', ') || 'चुना नहीं')}</b></p>
  ${!S.profile.state ? '<div class="note">पहले रेट सूची में राज्य और ज़िला चुनें, तब रेट सही आएँगे।</div>' : ''}
  <div id="aibody">${P.sample || S.settings.aiKey ? `<button class="btn acc w" id="aigo">${ic('sync')} रेट लाएँ</button>` : `
  <p>1. नीचे बटन से सवाल कॉपी करें<br>2. ChatGPT या Gemini में चिपकाकर भेजें<br>3. उसका जवाब यहाँ चिपकाएँ</p>
  <div class="btns"><button class="btn pri" id="aicp">${ic('copy')} सवाल कॉपी करें</button><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a><a class="btn" href="https://gemini.google.com/" target="_blank" rel="noopener">Gemini</a></div>
  <label class="fl" for="aipaste">जवाब यहाँ चिपकाएँ</label><textarea id="aipaste" rows="4"></textarea><button class="btn acc w" style="margin-top:10px" id="aiparse">रेट देखें</button>`}</div><div id="aires"></div>`, b => {
    const show = r => {
      if (!r) { $('#aires', b).innerHTML = '<div class="note" style="margin-top:12px">जवाब से रेट नहीं मिले। फिर कोशिश करें।</div>'; return; }
      $('#aires', b).innerHTML = `<div class="sec"><h3>नए रेट (✔ वाले बदलेंगे)</h3></div><div class="card">${Object.entries(r).map(([k, v]) => `<label class="li"><input type="checkbox" data-k="${k}" ${rateSrc(k) === 'user' ? '' : 'checked'} style="width:24px;min-height:24px"><div class="t"><b>${RT[k].em} ${esc(RT[k].name)}</b><small>अभी ${inr(rateOf(k))}${rateSrc(k) === 'user' ? ' (आपका)' : ''}</small></div><div class="amt">${inr(v)}<br><small>/${esc(RT[k].unit)}</small></div></label>`).join('')}</div>
      <button class="btn pri w" style="margin-top:12px" id="aiapply">${ic('check')} चुने हुए रेट लगाएँ</button><small>AI के रेट अंदाज़ा हैं, अपनी दुकान से मिलाकर पक्का करें।</small>`;
      $('#aiapply', b).onclick = () => { $$('#aires input[type=checkbox]', b).forEach(c => { if (c.checked) S.rates[c.dataset.k] = { rate: r[c.dataset.k], src: 'ai', at: Date.now() }; }); S.ratesAt = Date.now(); S.ratesArea = [S.profile.district, S.profile.state].filter(Boolean).join(', '); closeSheet(); save('नए रेट लग गए'); render(); };
    };
    if ($('#aigo', b)) $('#aigo', b).onclick = async () => {
      $('#aigo', b).disabled = true; $('#aigo', b).textContent = 'रेट ढूँढ रहे हैं...';
      try {
        let text = '';
        if (P.sample) { const lim = await P.sample.limits().catch(() => ({})); const res = await P.sample(ratePrompt(), { webSearch: !!(lim && lim.webSearch) }); text = res.text; }
        else {
          const rq = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(S.settings.aiKey), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: ratePrompt() }] }], tools: [{ google_search: {} }] }) });
          const j = await rq.json(); text = (((j.candidates || [])[0] || {}).content || {}).parts?.map(x => x.text).join('') || '';
        }
        show(parseRates(text));
      } catch (e) { $('#aires', b).innerHTML = '<div class="note" style="margin-top:12px">इंटरनेट या AI से जवाब नहीं आया। थोड़ी देर बाद कोशिश करें।</div>'; }
      if ($('#aigo', b)) { $('#aigo', b).disabled = false; $('#aigo', b).innerHTML = ic('sync') + ' फिर से लाएँ'; }
    };
    if ($('#aicp', b)) $('#aicp', b).onclick = () => copyText(ratePrompt(), 'सवाल कॉपी हुआ, अब ChatGPT / Gemini में चिपकाएँ');
    if ($('#aiparse', b)) $('#aiparse', b).onclick = () => show(parseRates($('#aipaste', b).value));
  });
}

/* ---------- report & share ---------- */
function shareText() {
  const sm = summary(), h = H();
  const L = [`${S.profile.name} (${qf(h.A)} वर्ग फुट, ${h.n} मंज़िल)`, `कुल अनुमानित लागत: ${inr(sm.proj)}`, `अब तक खर्च: ${inr(sm.spent)}`, `आगे लगेगा: ${inr(sm.left)}`, '', 'काम के हिसाब से:'];
  for (const r of sm.rows) if (r.proj > 0) L.push(`${r.s.n}: ${inr(r.spent)} / ${inr(r.proj)} (${STN[r.st]})`);
  const du = dues().filter(d => d.v > 0); if (du.length) { L.push('', 'बाकी देना:'); du.forEach(d => L.push(`${d.name}: ${inr(d.v)}`)); }
  return L.join('\n');
}
function reportHTML() {
  const sm = summary(), h = H(), mt = materialTotals(sm.est0);
  const ents = [...S.entries].sort((a, b) => a.date.localeCompare(b.date));
  return `<!DOCTYPE html><html lang="hi"><head><meta charset="utf-8"><title>${esc(S.profile.name)} - हिसाब रिपोर्ट</title><style>body{font:14px/1.5 "Noto Sans Devanagari","Nirmala UI",sans-serif;color:#111;margin:24px}h1{margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:10px 0 20px}th,td{border:1px solid #ccc;padding:6px;text-align:left}td.r,th.r{text-align:right}.k{display:flex;gap:24px;flex-wrap:wrap;margin:12px 0}.k div{border:1px solid #ccc;border-radius:8px;padding:8px 14px}.k b{display:block;font-size:20px}</style></head><body>
  <h1>${esc(S.profile.name)}</h1><div>${qf(h.A)} वर्ग फुट · ${h.n} मंज़िल · ${h.rooms} कमरे · ${esc([S.profile.district, S.profile.state].filter(Boolean).join(', '))} · रिपोर्ट: ${dfmt(today())}</div>
  <div class="k"><div>कुल अनुमानित<b>${inr(sm.proj)}</b></div><div>खर्च हो चुका<b>${inr(sm.spent)}</b></div><div>आगे लगेगा<b>${inr(sm.left)}</b></div></div>
  <h2>काम के हिसाब से</h2><table><tr><th>काम</th><th>हालत</th><th class="r">अंदाज़ा</th><th class="r">खर्च</th><th class="r">और लगेगा</th></tr>${sm.rows.map(r => `<tr><td>${esc(r.s.n)}</td><td>${STN[r.st]}</td><td class="r">${inr(r.est)}</td><td class="r">${inr(r.spent)}</td><td class="r">${inr(r.left)}</td></tr>`).join('')}</table>
  <h2>कुल सामान (अंदाज़ा)</h2><table><tr><th>सामान</th><th class="r">मात्रा</th><th class="r">रेट</th></tr>${Object.entries(mt).map(([k, q]) => `<tr><td>${esc(RT[k].name)}</td><td class="r">${qf(q)} ${esc(RT[k].unit)}</td><td class="r">${inr(rateOf(k))}</td></tr>`).join('')}</table>
  <h2>बाकी देना</h2><table><tr><th>नाम</th><th class="r">रकम</th></tr>${dues().filter(d => d.v > 0).map(d => `<tr><td>${esc(d.name)}</td><td class="r">${inr(d.v)}</td></tr>`).join('') || '<tr><td colspan=2>कुछ नहीं</td></tr>'}</table>
  <h2>सारे खर्च</h2><table><tr><th>तारीख़</th><th>काम</th><th>चीज़</th><th class="r">मात्रा × रेट</th><th class="r">रकम</th><th class="r">उधार</th></tr>${ents.map(e => `<tr><td>${dfmt(e.date)}</td><td>${esc(stName(e.stage))}</td><td>${esc(itemName(e))}${e.partyName ? ' · ' + esc(e.partyName) : ''}${e.rough ? ' (अंदाज़ा)' : ''}</td><td class="r">${e.qty ? qf(e.qty) + ' ' + esc(e.unit) + ' × ' + inr(e.rate) : ''}</td><td class="r">${inr(e.amount)}</td><td class="r">${num(e.amount) - num(e.paid) >= 1 ? inr(num(e.amount) - num(e.paid)) : ''}</td></tr>`).join('')}</table>
  <p style="color:#666">अंदाज़ा आम मात्रा और रेट सूची से बना है। मकान की मज़बूती इंजीनियर से जँचवाएँ।</p></body></html>`;
}
async function doReport() {
  const html = reportHTML();
  if (P.inClaude) { await saveFile('makaan-report-' + today() + '.html', html, 'text/html'); return; }
  const w = window.open('', '_blank');
  if (w) { w.document.write(html); w.document.close(); setTimeout(() => { try { w.print(); } catch (e) { } }, 400); }
  else saveFile('makaan-report-' + today() + '.html', html, 'text/html');
}
async function shareWA() {
  const t = shareText();
  if (!P.inClaude && navigator.share) { try { await navigator.share({ text: t }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  sheet('WhatsApp पर भेजें', `<textarea rows="10" readonly>${esc(t)}</textarea><div class="btns" style="margin-top:12px"><button class="btn" id="wcp">${ic('copy')} कॉपी</button><a class="btn ok" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">WhatsApp खोलें</a></div>`, b => { $('#wcp', b).onclick = () => copyText(t); });
}
function csv() {
  const rows = [['तारीख़', 'काम', 'प्रकार', 'चीज़', 'मात्रा', 'इकाई', 'रेट', 'रकम', 'दिया', 'उधार', 'किसको', 'नोट', 'अंदाज़ा']];
  for (const e of [...S.entries].sort((a, b) => a.date.localeCompare(b.date))) rows.push([e.date, stName(e.stage), (TYPES.find(t => t[0] === e.type) || TYPES[3])[1], itemName(e), e.qty, e.unit, e.rate, e.amount, e.paid, num(e.amount) - num(e.paid), e.partyName, e.note, e.rough ? 'हाँ' : '']);
  saveFile('makaan-kharch-' + today() + '.csv', '\ufeff' + rows.map(r => r.map(v => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(',')).join('\n'), 'text/csv');
}

/* ---------- backup ---------- */
async function backupJSON() {
  const photos = {}; for (const k of await idbKeys('photos')) photos[k] = await idbGet('photos', k);
  return JSON.stringify({ app: 'makaan-hisab', v: 1, at: Date.now(), state: S, photos });
}
// A backup file may come from anyone: keep keys and ids plain, so nothing in it can turn into page code.
const FREE_TXT = new Set(['name', 'partyName', 'desc', 'note', 'label', 'district', 'city', 'place', 'phone', 'text', 'title', 'aiKey']);
function cleanImport(v, key) {
  if (Array.isArray(v)) return v.map(x => cleanImport(x, key));
  if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) if (/^[\w.-]{1,60}$/.test(k) && k !== '__proto__') o[k] = cleanImport(x, k); return o; }
  if (typeof v === 'string') return FREE_TXT.has(key) ? v.slice(0, 500) : v.replace(/[<>"'`&\\]/g, '').slice(0, 200);
  return typeof v === 'number' || typeof v === 'boolean' || v === null ? v : undefined;
}
async function restoreFrom(text) {
  let o; try { o = JSON.parse(text); } catch (e) { toast('यह बैकअप फ़ाइल नहीं है'); return; }
  const st = o && (o.state || (o.v && o.profile ? o : null)); if (!st || !st.profile) { toast('यह बैकअप फ़ाइल नहीं है'); return; }
  if (!(await ask(`बैकअप में ${st.entries?.length || 0} खर्च हैं। अभी का डेटा इससे बदल दें? (अभी का डेटा "वापसी पॉइंट" में रहेगा)`, 'बदलें'))) return;
  await idbSet('kv', 'snap-before-restore', S);
  S = migrate(cleanImport(st)); for (const [k, v] of Object.entries(o.photos || {})) if (/^[\w.-]+$/.test(k) && typeof v === 'string' && /^data:image\/(png|jpe?g|webp);/.test(v)) await idbSet('photos', k, v);
  save('बैकअप वापस आ गया'); render();
}
async function drawSnaps() {
  const el = $('#snaps'); if (!el) return;
  const ks = (await idbKeys('kv')).filter(k => k.startsWith('snap-')).sort().reverse();
  el.innerHTML = ks.length ? ks.map(k => `<div class="li"><div class="em">${ic('rot')}</div><div class="t"><b>${k === 'snap-before-restore' ? 'बैकअप लाने से पहले' : dfmt(k.slice(5))}</b></div><button class="btn sm" data-a="snap" data-k="${k}">वापस लाएँ</button></div>`).join('') : '<small>अभी कोई नहीं</small>';
}

/* ---------- actions ---------- */
const ACT = {
  tab: d => go(d.t), sub: d => { V.tab = 'more'; V.sub = d.sub; render(); scrollTo(0, 0); if (d.sub === 'backup') drawSnaps(); },
  stage: d => { V.tab = 'kaam'; V.stage = d.k; render(); scrollTo(0, 0); },
  setSt: d => { setStatus(d.k, d.st); render(); if (d.st === 'done') toast(SG[d.k].n + ' पूरा हुआ'); },
  addEntry: d => entrySheet({ type: d.type || 'mat', stage: d.stage || V.stage || currentStage() }),
  editEntry: d => { const e = S.entries.find(x => x.id === d.id); if (e) entrySheet(Object.assign({}, e)); },
  addPay: d => paySheet(d.id ? Object.assign({}, S.pays.find(x => x.id === d.id)) : { party: d.party || '' }),
  person: d => personSheet(d.id), attendance: () => attSheet(), profile: () => profileSheet(), onboard: () => onboard(0), doneWork: () => doneWork(0), profileFull: () => onboard(1),
  wizard: d => wizard(d.k), rough: d => roughSheet(d.k), roughAll: () => roughAll(), editRate: d => rateSheet(d.key),
  resetRate: d => { delete S.rates[d.key]; save('अंदाज़े वाला रेट लगा'); render(); },
  aiRates: () => aiRatesSheet(), report: () => doReport(), shareWA: () => shareWA(), csv: () => csv(),
  close: () => closeSheet(), lang: () => toggleLang(), theme: () => cycleTheme(),
  setLang: d => { if (lang() !== d.v) toggleLang(); }, setTheme: d => { S.settings.theme = d.v; applyTheme(); save(); render(); },
  quickQ: d => { V.quick = Object.assign(V.quick || { a: 1000, n: 1 }, { q: d.q }); render(); },
  speakSum: () => { const sm = summary(); speak(`अब तक ${short(sm.spent)} खर्च हुआ। पूरा मकान लगभग ${short(sm.proj)} का बनेगा। आगे ${short(sm.left)} और लगेगा।`); },
  speakStage: d => { const r = summary().rows.find(x => x.k === d.k); speak(`${r.s.n}: अंदाज़ा ${short(r.est)}, खर्च ${short(r.spent)}।`); },
  export: async () => { const ok = await saveFile('makaan-backup-' + today() + '.json', await backupJSON()); if (ok) { S.settings.lastBackup = Date.now(); save(); render(); drawSnaps(); } },
  copyBackup: async () => { await copyText(await backupJSON(), 'बैकअप कॉपी हुआ, इसे कहीं चिपकाकर रख लें'); S.settings.lastBackup = Date.now(); save(); },
  pasteBackup: () => restoreFrom($('#pasteB').value),
  snap: async d => { const st = await idbGet('kv', d.k); if (st && await ask('इस दिन का डेटा वापस लाएँ? अभी का डेटा बदल जाएगा।', 'वापस लाएँ')) { await idbSet('kv', 'snap-before-restore', S); S = migrate(st); save('पुराना डेटा वापस आया'); render(); drawSnaps(); } },
  wipe: async () => { if (await ask('सारा डेटा मिटा दें? यह वापस नहीं आएगा (बैकअप फ़ाइल हो तो उससे ला सकते हैं)।', 'सब मिटाएँ', 1)) { await idbSet('kv', 'snap-before-restore', S); S = blank(); save('सब मिट गया'); render(); } },
  voice: () => startVoice(), voiceForm: () => startVoice('form'), micField: d => startVoice('field', d.f),
  ...PLAN_ACT
};

function bindGlobal() {
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-a]'); if (!t) return;
    const f = ACT[t.dataset.a]; if (f) { e.preventDefault(); f(t.dataset, t, e); }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.rate) { const v = num(t.value); if (v) { S.rates[t.dataset.rate] = { rate: v, src: 'user', at: Date.now() }; save('रेट सेव हुआ'); render(); } }
    else if (t.dataset.p) { S.profile[t.dataset.p] = t.value.trim(); save('सेव हुआ'); render(); }
    else if (t.id === 'imp' && t.files[0]) { const fr = new FileReader(); fr.onload = () => restoreFrom(fr.result); fr.readAsText(t.files[0]); t.value = ''; }
    else if (t.id === 'aik') { S.settings.aiKey = t.value.trim(); save('चाबी सेव हुई'); }
    else if (t.dataset.q) { V.quick = Object.assign(V.quick || { a: 1000, n: 1, q: S.profile.quality }, { [t.dataset.q]: num(t.value) }); updQuick(); }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'flt') { V.filter = t.value; const pos = t.selectionStart; render(); const n = $('#flt'); n.focus(); n.setSelectionRange(pos, pos); }
    else if (t.dataset.q) { V.quick = Object.assign(V.quick || { a: 1000, n: 1, q: S.profile.quality || 'basic' }, { [t.dataset.q]: num(t.value) }); updQuick(); }
  });
  $$('nav.bn button').forEach(b => b.onclick = () => go(b.dataset.t));
  addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS.some(t => t[0] === h) && h !== V.tab) go(h); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
}
function updQuick() { const qe = V.quick, t = quickEstimate(qe).t; const a = $('#qtot'), b = $('#qper'); if (a) a.textContent = inr(t); if (b) b.textContent = inr(t / Math.max(1, num(qe.a))) + ' / वर्ग फुट'; }
