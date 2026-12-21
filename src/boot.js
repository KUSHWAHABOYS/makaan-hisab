/* ===== boot ===== */
(async function boot() {
  iconize();
  $('nav.bn .wrap').innerHTML = TABS.map(t => `<button data-t="${t[0]}">${ic(t[2])}<span>${t[1]}</span></button>`).join('');
  $('.fab').innerHTML = ic('mic');
  // Load the newest copy we can find: main database, then its daily restore points, then the small mirror kept in localStorage.
  // So if any one copy is wiped (for example by another app on the same site), the house data still comes back.
  const cand = [];
  try { await idbOpen(); cand.push(await idbGet('kv', 'state')); const sk = (await idbKeys('kv')).filter(k => k.startsWith('snap-')).sort(); if (sk.length) cand.push(await idbGet('kv', sk[sk.length - 1])); } catch (e) { }
  for (const key of [LSK, 'makaan-state']) { try { const ls = localStorage.getItem(key); if (ls) cand.push(JSON.parse(ls)); } catch (_) { } }
  const best = cand.filter(x => x && x.v && x.profile).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0];
  if (best) { S = migrate(best); const st = await idbGet('kv', 'state').catch(() => null); if (!st || (st.updatedAt || 0) < (S.updatedAt || 0)) idbSet('kv', 'state', S); }
  try { localStorage.removeItem('makaan-state'); } catch (_) { }
  const h = location.hash.slice(1); if (TABS.some(t => t[0] === h)) V.tab = h;
  applyTheme();
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { applyTheme(); if (V.tab === 'naksha') render(); }); } catch (e) { }
  bindGlobal();
  render();
  trInit();
  platformInit();
  if (!S.settings.onboarded) setTimeout(() => onboard(0), 300);
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  if (!P.inClaude && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
  addEventListener('beforeunload', () => { if (saveT) { clearTimeout(saveT); idbSet('kv', 'state', S); } mirrorLS(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { idbSet('kv', 'state', S); mirrorLS(); } });
})();
