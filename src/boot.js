/* ===== boot ===== */
(async function boot() {
  iconize();
  $('nav.bn .wrap').innerHTML = TABS.map(t => `<button data-t="${t[0]}">${ic(t[2])}<span>${t[1]}</span></button>`).join('');
  $('.fab').innerHTML = ic('mic');
  try { await idbOpen(); const st = await idbGet('kv', 'state'); if (st && st.v) S = migrate(st); } catch (e) {
    try { const ls = localStorage.getItem('makaan-state'); if (ls) S = migrate(JSON.parse(ls)); } catch (_) { }
  }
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
  addEventListener('beforeunload', () => { if (saveT) { clearTimeout(saveT); idbSet('kv', 'state', S); } try { localStorage.setItem('makaan-state', JSON.stringify(S)); } catch (e) { } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { idbSet('kv', 'state', S); try { localStorage.setItem('makaan-state', JSON.stringify(S)); } catch (e) { } } });
})();
