/* Settings + progress, kept in this browser only (localStorage). Survives without it. */
(function (PS) {
  const KEY = 'pharmsim.v1';
  const defaults = () => ({
    onboarded: false,
    agreed: false,
    ui: 'en',
    langs: ['en', 'ms', 'zh'],
    showAll: false,
    sound: true,
    voice: false,
    rate: 1,
    mode: 'solo',
    patient: 'scripted',
    attempts: [] // {id, caseId, station, title, score, verdict, critical, at, mode, patient}
  });
  let state = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = Object.assign(defaults(), JSON.parse(raw));
  } catch (e) { /* storage blocked: run in memory */ }

  function persist() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  PS.store = {
    get: k => state[k],
    set(k, v) { state[k] = v; persist(); },
    all: () => state,
    addAttempt(a) { state.attempts.unshift(a); state.attempts = state.attempts.slice(0, 300); persist(); },
    attemptsFor: caseId => state.attempts.filter(a => a.caseId === caseId),
    best(caseId) { const xs = PS.store.attemptsFor(caseId); return xs.length ? Math.max(...xs.map(a => a.score)) : null; },
    exportCode() { return btoa(unescape(encodeURIComponent(JSON.stringify(state)))); },
    importCode(code) {
      const obj = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      if (!obj || !Array.isArray(obj.attempts)) throw new Error('bad');
      state = Object.assign(defaults(), obj); persist();
    },
    reset() { const keep = { onboarded: true, agreed: true, ui: state.ui, langs: state.langs }; state = Object.assign(defaults(), keep); persist(); }
  };
})(window.PS);
