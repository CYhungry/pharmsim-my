/* Voice: patient speech (browser speechSynthesis, free) and speech input.
   Speech input order: claude.ai dictation capability (inside the artifact) -> browser SpeechRecognition (self-hosted) -> none. */
(function (PS) {
  const LANG = { en: ['en-MY', 'en-SG', 'en-GB', 'en-AU', 'en-IN', 'en-US', 'en'], ms: ['ms-MY', 'ms', 'id-ID', 'id'], zh: ['zh-CN', 'zh-SG', 'zh-TW', 'zh-HK', 'cmn', 'zh'] };
  let voices = [];
  const synth = window.speechSynthesis;
  function loadVoices() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

  function pickVoice(lang, sex) {
    const prefs = LANG[lang] || LANG.en;
    for (const p of prefs) {
      const cands = voices.filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(p.toLowerCase()));
      if (cands.length) {
        const fem = /female|woman|zira|hazel|susan|yaoyao|huihui|xiaoxiao|yasmin|siti|aria|jenny|natasha|libby|sonia|xiaoyi/i;
        const mal = /male|man|david|mark|kangkang|yunxi|osman|guy|ryan|james|yunjian|yunyang/i;
        const want = sex === 'F' ? fem : mal;
        return cands.find(v => want.test(v.name)) || cands.find(v => /natural|online|google/i.test(v.name)) || cands[0];
      }
    }
    return null;
  }

  let ttsCap = null;
  (async () => { try { if (window.claude && claude.use) ttsCap = await claude.use('tts'); } catch (e) { ttsCap = null; } })();

  PS.voice = {
    canSpeak(lang) { return !!(synth && pickVoice(lang)) || !!ttsCap; },
    speak(text, { lang = 'en', sex = 'F', age = 40, force = false } = {}) {
      if (!force && !PS.store.get('voice')) return;
      const v = synth && pickVoice(lang, sex);
      if (v) {
        try {
          synth.cancel();
          const u = new SpeechSynthesisUtterance(text);
          u.voice = v; u.lang = v.lang;
          u.rate = (PS.store.get('rate') || 1) * (age >= 65 ? .9 : 1);
          u.pitch = sex === 'F' ? 1.08 : .92;
          synth.speak(u);
          return;
        } catch (e) { /* fall through */ }
      }
      if (ttsCap) {
        ttsCap.speak(text, { language: lang === 'zh' ? 'zh-CN' : lang === 'ms' ? 'ms' : 'en', rate: PS.store.get('rate') || 1 }).catch(() => {});
        return;
      }
      PS.ui.toast(PS.t('noVoice'));
    },
    stop() { try { synth && synth.cancel(); } catch (e) {} try { ttsCap && ttsCap.stop(); } catch (e) {} }
  };

  /* ---------- speech input ---------- */
  let dict = null; let dictTried = false;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  (async () => { try { if (window.claude && claude.use) dict = await claude.use('dictation'); } catch (e) { dict = null; } dictTried = true; })();

  PS.listen = {
    available() { return !!dict || !!SR; },
    /* start(lang, {onPartial, onFinal, onEnd}) returns stop() */
    start(lang, cb) {
      if (dict) {
        let offs = [];
        try {
          offs.push(dict.onPartial(({ text }) => cb.onPartial && cb.onPartial(text)));
          offs.push(dict.onFinal(({ text }) => cb.onFinal && cb.onFinal(text)));
          offs.push(dict.onState(({ state }) => { if (state === 'idle') { cb.onEnd && cb.onEnd(); offs.forEach(f => typeof f === 'function' && f()); } }));
        } catch (e) {}
        dict.start().catch(err => { cb.onError && cb.onError(err); cb.onEnd && cb.onEnd(); });
        return () => { dict.stop().catch(() => {}); };
      }
      if (SR) {
        const r = new SR();
        r.lang = { en: 'en-MY', ms: 'ms-MY', zh: 'zh-CN' }[lang] || 'en-MY';
        r.interimResults = true; r.continuous = true;
        r.onresult = e => {
          let interim = '';
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const res = e.results[i];
            if (res.isFinal) cb.onFinal && cb.onFinal(res[0].transcript); else interim += res[0].transcript;
          }
          if (interim) cb.onPartial && cb.onPartial(interim);
        };
        r.onerror = err => { cb.onError && cb.onError(err); };
        r.onend = () => cb.onEnd && cb.onEnd();
        try { r.start(); } catch (e) { cb.onError && cb.onError(e); cb.onEnd && cb.onEnd(); }
        return () => { try { r.stop(); } catch (e) {} };
      }
      cb.onError && cb.onError({ code: 'unavailable' }); cb.onEnd && cb.onEnd();
      return () => {};
    }
  };
})(window.PS);
