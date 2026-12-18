/* ===== voice input (Hindi) ===== */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, dictOn = false;
function voiceAvailable() { return P.inClaude ? !!P.dict : !!SR; }

function stopVoice() {
  try { if (rec) rec.abort(); } catch (e) { } rec = null;
  if (dictOn && P.dict) { P.dictCur = null; P.dict.stop().catch(() => { }); dictOn = false; }
  const f = $('.fab'); if (f) f.classList.remove('live');
}
function listen(onText, onDone) {
  // returns via callbacks; partial text shown live
  if (P.inClaude && P.dict) {
    if (!P.dictHooked) {
      P.dictHooked = true;
      P.dict.onPartial(({ text: t }) => { const c = P.dictCur; if (c) c.onText((c.text + ' ' + t).trim(), false); });
      P.dict.onFinal(({ text: t }) => { const c = P.dictCur; if (c) { c.text = (c.text + ' ' + t).trim(); c.onText(c.text, false); } });
      P.dict.onState(({ state }) => { const c = P.dictCur; if (state === 'idle' && c) { P.dictCur = null; dictOn = false; c.onDone(c.text); } });
    }
    P.dictCur = { text: '', onText, onDone }; dictOn = true;
    P.dict.start().catch(e => { const c = P.dictCur; P.dictCur = null; dictOn = false; toast(e && e.code === 'not_granted' ? 'माइक की इजाज़त नहीं मिली' : 'माइक शुरू नहीं हुआ'); if (c) c.onDone(''); });
    return;
  }
  if (!SR) { toast('इस ब्राउज़र में बोलकर भरना नहीं चलता, Chrome में खोलें'); return; }
  rec = new SR(); rec.lang = 'hi-IN'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
  let final = '';
  rec.onresult = ev => { let inter = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { const r = ev.results[i]; if (r.isFinal) final += r[0].transcript + ' '; else inter += r[0].transcript; } onText((final + inter).trim(), false); };
  rec.onerror = ev => { if (ev.error === 'not-allowed') toast('माइक की इजाज़त दें'); else if (ev.error === 'no-speech') toast('आवाज़ नहीं आई, फिर बोलें'); else if (ev.error === 'network') toast('बोलकर भरने के लिए इंटरनेट चाहिए'); };
  rec.onend = () => { rec = null; onDone(final.trim()); };
  try { rec.start(); } catch (e) { onDone(''); }
}

function startVoice(mode = 'global', fieldId) {
  if (rec || dictOn) { stopVoice(); return; }
  if (mode === 'field') {
    const el = $('#' + fieldId); if (!el) return;
    const numeric = el.inputMode === 'decimal' || el.inputMode === 'numeric';
    const btn = el.parentElement.querySelector('.mic'); if (btn) btn.style.color = 'var(--acc)';
    listen(t => { if (!numeric) el.value = t; }, t => {
      if (btn) btn.style.color = '';
      if (!t) return;
      if (numeric) { const n = parseNumbers(t); if (n.length) el.value = n[0].v; else toast('नंबर समझ नहीं आया: ' + t); }
      else el.value = t;
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    return;
  }
  const inForm = mode === 'form';
  const box = document.createElement('div'); box.className = 'ov'; box.id = 'vov';
  box.innerHTML = `<div class="sh"><div class="grab"></div><div class="hd"><h2>🎤 बोलिए...</h2><button class="ib" id="vx" aria-label="बंद">${ic('x')}</button></div>
  <div class="vbox" id="vtext">सुन रहे हैं...</div>
  <p class="mut" style="font-size:14px">जैसे: "नींव में सीमेंट 50 बोरी 380 रुपये" · "मिस्त्री राजू को 2000 दिए" · "आज राजू और 3 लेबर आए" · "टाइल का अंदाज़ा"</p>
  <button class="btn acc w" id="vstop">${ic('check')} बस, हो गया</button></div>`;
  document.body.appendChild(box);
  $('.fab').classList.add('live');
  const end = () => { box.remove(); stopVoice(); };
  $('#vx').onclick = end; $('#vstop').onclick = () => { try { rec && rec.stop(); } catch (e) { } if (dictOn) P.dict.stop().catch(() => { }); };
  listen(t => { const v = $('#vtext'); if (v) v.textContent = t || 'सुन रहे हैं...'; }, t => {
    box.remove(); const f = $('.fab'); if (f) f.classList.remove('live');
    if (!t) return;
    handleSpeech(t, inForm);
  });
}

/* ---------- parser ---------- */
const NW = { 'शून्य': 0, 'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पांच': 5, 'पाँच': 5, 'छह': 6, 'छः': 6, 'छे': 6, 'सात': 7, 'आठ': 8, 'नौ': 9, 'दस': 10, 'ग्यारह': 11, 'बारह': 12, 'तेरह': 13, 'चौदह': 14, 'पंद्रह': 15, 'पन्द्रह': 15, 'सोलह': 16, 'सत्रह': 17, 'अठारह': 18, 'उन्नीस': 19, 'बीस': 20, 'पच्चीस': 25, 'तीस': 30, 'पैंतीस': 35, 'चालीस': 40, 'पैंतालीस': 45, 'पचास': 50, 'साठ': 60, 'सत्तर': 70, 'अस्सी': 80, 'नब्बे': 90, 'डेढ़': 1.5, 'डेढ': 1.5, 'ढाई': 2.5, 'आधा': .5, 'आधी': .5, 'सवा': 1.25 };
const MULW = { 'सौ': 100, 'हज़ार': 1000, 'हजार': 1000, 'लाख': 1e5, 'करोड़': 1e7 };
function parseNumbers(text) {
  // returns [{v, i}] numbers with token index, joining "5 हज़ार", "2.5 लाख", "दो सौ"
  const t = String(text).replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/(\d),(\d)/g, '$1$2').replace(/₹/g, ' ').replace(/(\d)([^\d\s.])/g, '$1 $2');
  const tk = t.split(/\s+/).filter(Boolean), out = [];
  for (let i = 0; i < tk.length; i++) {
    let w = tk[i].replace(/[।,?!]/g, ''), v = null;
    if (/^\d+(\.\d+)?$/.test(w)) v = parseFloat(w); else if (w in NW) v = NW[w];
    if (v === null) continue;
    let j = i + 1;
    while (j < tk.length) { const m = tk[j].replace(/[।,?!]/g, ''); if (m in MULW) { v *= MULW[m]; j++; } else break; }
    out.push({ v, i, end: j }); i = j - 1;
  }
  return out;
}
const ITEMW = [
  ['cement', ['सीमेंट', 'सिमेंट', 'सीमेन्ट', 'cement']], ['steel', ['सरिया', 'सरिये', 'छड़', 'लोहा', 'steel', 'रॉड']], ['brick', ['ईंट', 'ईंटा', 'ईंटें', 'ईट', 'इंट', 'brick']],
  ['sand', ['बालू', 'मौरंग', 'रेत', 'मोरंग', 'sand']], ['gitti', ['गिट्टी', 'रोड़ी', 'बजरी', 'गिट्टि']], ['mitti', ['मिट्टी', 'मिटटी']], ['shutter', ['सेंटरिंग', 'शटरिंग', 'सटरिंग']],
  ['tileFloor', ['टाइल', 'टाईल', 'tile']], ['adhesive', ['मसाला']], ['paint', ['पेंट', 'रंग', 'पुट्टी']], ['elecPoint', ['तार', 'वायर', 'स्विच']], ['mcb', ['mcb', 'एमसीबी', 'मीटर']],
  ['bathSet', ['सीट', 'कमोड', 'बेसिन']], ['pipeBath', ['पाइप']], ['tank', ['टंकी']], ['door', ['दरवाज़ा', 'दरवाजा', 'चौखट', 'गेट']], ['window', ['खिड़की', 'खिडकी']], ['railing', ['रेलिंग', 'ग्रिल']], ['granite', ['ग्रेनाइट', 'स्लैब']],
  ['mistri', ['मिस्त्री', 'मिस्तरी', 'राजमिस्त्री']], ['labour', ['लेबर', 'मज़दूर', 'मजदूर', 'बेलदार', 'labour']], ['elecLab', ['बिजली मिस्त्री', 'इलेक्ट्रीशियन']], ['plumbLab', ['प्लंबर', 'प्लम्बर']], ['paintLab', ['पेंटर']], ['carpLab', ['बढ़ई', 'बढई', 'कारपेंटर']]
];
const STAGEW = [['mitti', ['भराई', 'मिट्टी भराई']], ['neev', ['नींव', 'नीव', 'फाउंडेशन']], ['kursi', ['कुर्सी', 'प्लिंथ', 'dpc', 'डीपीसी']], ['chinai', ['दीवार', 'चिनाई', 'जुड़ाई']], ['lintel', ['लिंटर', 'लिंटल', 'कॉलम', 'बीम']], ['chhat', ['छत', 'ढलाई', 'लेंटर', 'लेंटर']], ['sidhi', ['सीढ़ी', 'सीढी']], ['plaster', ['प्लास्टर', 'पलस्तर']], ['tile', ['फ़र्श', 'फर्श', 'टाइल']], ['bijli', ['बिजली', 'वायरिंग']], ['pani', ['प्लंबिंग', 'पानी', 'बोरिंग']], ['toilet', ['शौचालय', 'लैट्रिन', 'लेट्रिन', 'बाथरूम', 'टॉयलेट', 'सेप्टिक']], ['darwaza', ['दरवाज़े', 'खिड़की']], ['grill', ['ग्रिल', 'रेलिंग']], ['paint', ['पेंट', 'पुट्टी', 'रंगाई']], ['rasoi', ['रसोई', 'किचन']], ['bahar', ['बाउंड्री', 'बाउंड्रीवाल']]];
const UNITW = { 'बोरी': 1, 'बोरा': 1, 'बैग': 1, 'किलो': 1, 'kg': 1, 'क्विंटल': 100, 'टन': 1000, 'पीस': 1, 'ट्रॉली': 1, 'ट्राली': 1, 'फुट': 1, 'दिन': 1, 'नग': 1 };
const has = (t, ws) => ws.some(w => t.includes(w));
function parseSpeech(text) {
  const t = ' ' + text.toLowerCase() + ' ', x = {};
  // intent
  if (/(अंदाज़ा|अंदाजा|हिसाब|कितना|कितनी|कितने)/.test(t) && !/\d/.test(t)) { for (const [k, ws] of STAGEW) if (has(t, ws)) return { intent: 'wizard', stage: k }; }
  if (/(हाज़िरी|हाजिरी|आए|आया|आये)/.test(t) && !/(रुपये|रुपए|₹)/.test(t)) return { intent: 'att', text };
  const pay = /(दिए|दिया|दे दिया|भुगतान|पेमेंट|चुकाया)/.test(t);
  for (const [k, ws] of STAGEW) if (has(t, ws)) { x.stage = k; }
  // item: prefer longer / labour-specific
  let item = null;
  for (const [k, ws] of ITEMW) if (has(t, ws)) { item = k; if (RT[k].group === 'lab' && k !== 'mistri' && k !== 'labour') break; }
  if (item === 'tileFloor' && /(दीवार)/.test(t)) item = 'tileWall';
  // stage word that is also item: "टाइल" -> item and stage tile
  if (item) { x.item = item; x.type = RT[item].group === 'lab' ? 'lab' : 'mat'; }
  if (/(ठेका|ठेके)/.test(t)) { x.type = 'theka'; x.item = ''; }
  if (/(ढुलाई|भाड़ा|भाडा|किराया)/.test(t) && !item) { x.type = 'other'; x.desc = 'ढुलाई / भाड़ा'; x.item = ''; }
  // numbers with roles
  const tk = t.replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/(\d),(\d)/g, '$1$2').replace(/(\d)([^\d\s.])/g, '$1 $2').split(/\s+/).filter(Boolean);
  const ns = parseNumbers(tk.join(' '));
  let mul = 1;
  for (const n of ns) {
    const after = (tk[n.end] || '').replace(/[।,]/g, ''), after2 = tk[n.end + 1] || '', before = (tk[n.i - 1] || '') + ' ' + (tk[n.i - 2] || '');
    if (after in UNITW || after === 'घन' || after === 'वर्ग' || /^(पॉइंट|लीटर|सेट)/.test(after)) { if (!x.qty) { x.qty = n.v * (UNITW[after] || 1); if (after === 'क्विंटल' || after === 'टन') mul = 1; } continue; }
    if (/हज़ार|हजार/.test(after) && x.item === 'brick') { x.qty = n.v * 1000; continue; }
    if (/(रेट|भाव|प्रति|के हिसाब|वाला|वाली)/.test(after + ' ' + after2 + ' ' + before)) { if (!x.rate) { x.rate = n.v; continue; } }
    if (/(दिए|दिया|दे|जमा|एडवांस)/.test(after + ' ' + after2)) { x.paid = n.v; continue; }
    if (/(कुल|टोटल|पूरा)/.test(before)) { x.amount = n.v; continue; }
    if (/(रुपये|रुपए|रुपया|₹|rs)/.test(after)) {
      if (x.qty && !x.rate && !pay) { x.rate = n.v; continue; }
      if (pay && !x.item && x.type !== 'theka') { x.paid = n.v; continue; }
      if (!x.amount) { x.amount = n.v; continue; }
    }
    if (!x.qty && (x.item || x.type === 'lab')) x.qty = n.v; else if (!x.rate && x.qty) x.rate = n.v; else if (!x.amount) x.amount = n.v;
  }
  if (x.qty && x.rate && x.amount && Math.abs(x.qty * x.rate - x.amount) > 1 && !x.paid && pay) { x.paid = x.amount; delete x.amount; }
  if (/(उधार|बाद में देंगे|बकाया)/.test(t)) x.udhar = true;
  // person name: existing people, or word after role / "को"
  const pp = S.people.find(p => p.name && t.includes(' ' + p.name.toLowerCase().split(' ')[0] + ' '));
  if (pp) { x.partyName = pp.name; x.party = pp.id; }
  else { const m = t.match(/(?:मिस्त्री|ठेकेदार|लेबर|दुकान|से|ट्रेडर्स)\s+([^\s\d]+)/) || t.match(/\s([^\s\d]+)\s+(?:को|वाले|ट्रेडर्स|स्टोर|हार्डवेयर)\s/); if (m && !/(को|में|का|की|के|से|ने|रुपये|बोरी)/.test(m[1]) && m[1].length > 1 && !STAGEW.some(s => s[1].includes(m[1])) && !ITEMW.some(s => s[1].includes(m[1]))) x.partyName = m[1].replace(/^./, c => c.toUpperCase()); }
  if (pay && (x.item === 'mistri' || x.item === 'labour') && / को /.test(t) && !x.qty) return { intent: 'pay', party: x.party, partyName: x.partyName, amount: x.paid || x.amount };
  if (pay && !x.item && x.type !== 'theka' && x.type !== 'other' && (x.partyName || x.paid)) return { intent: 'pay', party: x.party, partyName: x.partyName, amount: x.paid || x.amount };
  if (x.paid && !x.amount && x.qty && x.rate) x.amount = x.qty * x.rate;
  return { intent: 'entry', ...x };
}
function handleSpeech(text, inForm) {
  const r = parseSpeech(text);
  if (inForm || r.intent === 'entry') {
    const b = $('#shb');
    if (inForm && b && b._fill) { b._fill(r); toast('भरा: ' + text); return; }
    if (!r.item && !r.amount && !r.qty && r.type !== 'theka') { toast('समझ नहीं आया: ' + text); return; }
    entrySheet({ type: r.type || 'mat', stage: r.stage || currentStage(), _voice: r }); toast('जाँच कर सेव करें');
    return;
  }
  if (r.intent === 'pay') { let party = r.party; if (!party && r.partyName) { const p = S.people.find(x => x.name === r.partyName); party = p ? p.id : ''; } paySheet({ party, amount: r.amount || '' }); if (!party && r.partyName) setTimeout(() => { const n = $('#pn'); if (n) n.value = r.partyName; }, 0); return; }
  if (r.intent === 'wizard') { wizard(r.stage); return; }
  if (r.intent === 'att') { attSheet(); return; }
}
