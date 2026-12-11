/* Router + screens: onboarding, home, station case list, history, settings. */
(function (PS) {
  const { esc, $, $$ } = PS.ui;
  const p = o => PS.pick(o);
  let view = { name: 'home', params: {} };

  /* ---------- shared chrome ---------- */
  function topbar() {
    const ui = PS.i18n.lang;
    return `<header class="topbar"><div class="wrap">
      <button class="brand" data-go="home" aria-label="PharmSim MY ${esc(PS.t('home'))}">${PS.ui.icons.logo}<span>PharmSim MY</span></button>
      <span class="spacer"></span>
      <div class="seg" role="group" aria-label="${esc(PS.t('interfaceLang'))}">${[['en', 'EN'], ['ms', 'BM'], ['zh', '中文']].map(([k, l]) => `<button data-ui="${k}" aria-pressed="${ui === k}">${l}</button>`).join('')}</div>
      <button class="icon-btn" data-go="history" aria-label="${esc(PS.t('history'))}" title="${esc(PS.t('history'))}">${PS.ui.icons.history}</button>
      <button class="icon-btn" data-go="settings" aria-label="${esc(PS.t('settings'))}" title="${esc(PS.t('settings'))}">${PS.ui.icons.gear}</button>
    </div></header>`;
  }
  function bindTopbar() {
    $$('[data-go]').forEach(b => b.addEventListener('click', () => { PS.sound.play('click'); go(b.dataset.go); }));
    $$('[data-ui]').forEach(b => b.addEventListener('click', () => {
      PS.store.set('ui', b.dataset.ui); PS.i18n.set(b.dataset.ui); PS.sound.play('click');
      if (['home', 'station', 'history', 'settings', 'friend'].includes(view.name)) render();
      else { $$('[data-ui]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }
    }));
  }
  const footer = () => `<footer class="footer"><div class="wrap"><p>${esc(PS.t('disclaimer'))}</p><p>${esc(PS.t('passMarkNote'))}</p></div></footer>`;

  function go(name, params) { PS.engine && PS.engine.stop(); view = { name, params: params || {} }; render(); }

  function render() {
    PS.voice.stop();
    const v = view.name;
    if (v === 'home') return home();
    if (v === 'station') return station(view.params.station);
    if (v === 'history') return history();
    if (v === 'settings') return settings();
    if (v === 'friend') { const c = PS.cases.find(x => x.id === view.params.caseId); return c ? PS.friend.render(c) : home(); }
    home();
  }

  /* ---------- home ---------- */
  function home() {
    const atts = PS.store.get('attempts') || [];
    const avg = atts.length ? Math.round(atts.reduce((s, a) => s + a.score, 0) / atts.length) : 0;
    const tried = new Set(atts.map(a => a.caseId)).size;
    const mode = PS.store.get('mode'), pat = PS.store.get('patient');
    const aiReady = PS.ai.ready();
    $('#app').innerHTML = `${topbar()}
    <section class="hero"><div class="wrap">
      <div>
        <div class="chip" style="background:rgb(255 255 255 / .16);color:#fff">🇲🇾 EN · BM · 中文</div>
        <h1 style="margin-top:14px">${esc(PS.t('tagline'))}</h1>
        <p style="margin-top:14px">${esc(PS.t('heroP'))}</p>
        <div class="hero-actions"><button class="btn lg" id="h-start">${esc(PS.t('start'))}</button><button class="btn lg outline" id="h-how">${esc(PS.t('howItWorks'))}</button></div>
        <div class="stats">
          <div class="stat"><b>${atts.length}</b><span>${esc(PS.t('attempts'))}</span></div>
          <div class="stat"><b>${atts.length ? avg + '%' : '–'}</b><span>${esc(PS.t('avgScore'))}</span></div>
          <div class="stat"><b>${tried}/${PS.cases.length}</b><span>${esc(PS.t('stationsDone'))}</span></div>
        </div>
      </div>
      <div class="hero-scene" aria-hidden="true">
        <div class="hero-people"><div class="breathe">${PS.avatar.svg({ sex: 'F', age: 30, skin: 'fair', hijab: '#0b6b6b', coat: true, shirt: '#d9f2ee' }, 'happy')}</div><div class="breathe" style="animation-delay:-2s">${PS.avatar.svg({ sex: 'M', age: 62, skin: 'light', hair: 'side', hairColor: 'grey', glasses: true, shirt: '#f2b64a' }, 'thinking')}</div></div>
        <div class="hero-counter"></div>
      </div>
    </div></section>
    <main class="wrap" id="stations-anchor">
      <div class="mode-bar">
        <div class="seg" role="group" aria-label="mode">
          <button data-mode="solo" aria-pressed="${mode === 'solo'}">${esc(PS.t('modeSolo'))}</button>
          <button data-mode="friend" aria-pressed="${mode === 'friend'}">${esc(PS.t('modeFriend'))}</button>
        </div>
        ${aiReady && mode === 'solo' ? `<div class="seg" role="group" aria-label="patient">
          <button data-pat="scripted" aria-pressed="${pat !== 'ai'}">${esc(PS.t('patScripted'))}</button>
          <button data-pat="ai" aria-pressed="${pat === 'ai'}">✨ ${esc(PS.t('patAI'))}</button></div>
          <span class="help" style="max-width:46ch">${esc(PS.t('aiNeeds'))}</span>` : ''}
      </div>
      <div class="stations">${[1, 2, 3, 4].map(n => {
        const list = PS.cases.filter(c => c.station === n);
        const done = list.filter(c => PS.store.best(c.id) != null).length;
        return `<button class="station-card" data-st="${n}" style="animation:rise .5s ${n * 0.07}s both">
          <div class="ic">${PS.ui.icons['st' + n]}</div>
          <span class="num">${esc(PS.t('station'))} ${n}</span>
          <h3>${esc(PS.t('s' + n))}</h3>
          <p>${esc(PS.t('s' + n + 'd'))}</p>
          <div class="meta"><span class="chip teal">⏱ ${esc(PS.t('tenMin'))}</span><span class="chip">${list.length} ${esc(PS.t('cases'))}</span>${done ? `<span class="chip green">✓ ${done}</span>` : ''}</div>
        </button>`;
      }).join('')}</div>
      ${aiReady ? '' : `<p class="help" style="margin-top:-24px;padding-bottom:28px">${esc(PS.t('aiOff'))}</p>`}
    </main>${footer()}`;
    bindTopbar();
    $('#h-start').addEventListener('click', () => { $('#stations-anchor').scrollIntoView({ behavior: 'smooth' }); PS.sound.play('whoosh'); });
    $('#h-how').addEventListener('click', howItWorks);
    $$('[data-mode]').forEach(b => b.addEventListener('click', () => { PS.store.set('mode', b.dataset.mode); PS.sound.play('click'); home(); }));
    $$('[data-pat]').forEach(b => b.addEventListener('click', () => { PS.store.set('patient', b.dataset.pat); PS.sound.play('click'); home(); if (b.dataset.pat === 'ai') PS.ui.toast(PS.t('aiConsentNote'), 4000); }));
    $$('[data-st]').forEach(b => b.addEventListener('click', () => { PS.sound.play('page'); go('station', { station: +b.dataset.st }); }));
  }

  function howItWorks() {
    PS.ui.modal({ title: PS.t('howItWorks'), body: `<ol style="padding-left:20px"><li>${esc(PS.t('how1'))}</li><li>${esc(PS.t('how2'))}</li><li>${esc(PS.t('how3'))}</li></ol><p class="small muted">${esc(PS.t('passMarkNote'))}</p>`, actions: [{ label: PS.t('close'), cls: 'primary' }] });
  }

  /* ---------- station: case list ---------- */
  function station(n) {
    const langs = PS.store.get('langs'), showAll = PS.store.get('showAll'), mode = PS.store.get('mode');
    const all = PS.cases.filter(c => c.station === n);
    const list = showAll ? all : all.filter(c => langs.includes(c.person.lang));
    const aiReady = PS.ai.ready();
    const diffChip = d => `<span class="chip ${d === 1 ? 'green' : d === 2 ? 'amber' : 'coral'}">${esc(PS.t('diff' + d))}</span>`;
    $('#app').innerHTML = `${topbar()}
    <main class="wrap">
      <div class="section-title" style="margin-top:22px"><button class="icon-btn" id="s-back" aria-label="${esc(PS.t('back'))}">${PS.ui.icons.back}</button>
        <div><div class="muted small">${esc(PS.t('station'))} ${n} · ⏱ ${esc(PS.t('tenMin'))}${mode === 'friend' ? ' · ' + esc(PS.t('modeFriend')) : ''}</div><h2>${esc(PS.t('s' + n))}</h2></div></div>
      <p class="muted" style="max-width:70ch">${esc(PS.t(mode === 'friend' ? 'friendPick' : 's' + n + 'd'))}</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:10px">
        <label class="check-row" style="border:0;padding:0"><input type="checkbox" id="s-all" ${showAll ? 'checked' : ''}><span class="small">${esc(PS.t('showAll'))}</span></label>
        ${aiReady && mode === 'solo' ? `<span class="spacer"></span><button class="btn" id="s-gen">🧪 ${esc(PS.t('experimental'))}</button>` : ''}
      </div>
      ${list.length ? '' : `<div class="banner info" style="margin-top:16px">${esc(PS.t('noCases'))}</div>`}
      <div class="case-list">${list.map((c, i) => {
        const best = PS.store.best(c.id);
        const translated = !langs.includes(c.person.lang);
        return `<article class="card case-card" style="animation:rise .45s ${i * 0.05}s both">
          <div class="av">${PS.avatar.svg(c.person.look, c.mood === 'annoyed' || c.mood === 'worried' ? c.mood : 'neutral')}</div>
          <div><h3>${esc(p(c.title))}</h3><div class="small muted">${esc(c.person.name)}${c.role === 'doctor' ? '' : ` · ${c.person.age}`}</div>
            <div class="row">${diffChip(c.difficulty)}<span class="chip">${esc(PS.t('speaks'))}: ${esc(PS.i18n.langName(c.person.lang))}</span>${translated ? `<span class="chip amber">${esc(PS.t('shownTranslated'))}</span>` : ''}${c.uncommon ? `<span class="chip coral">${esc(PS.t('lessCommon'))}</span>` : ''}${best != null ? `<span class="chip ${best >= 60 ? 'green' : 'coral'}">${esc(PS.t('bestScore'))} ${best}%</span>` : ''}</div></div>
          <div class="acts"><button class="btn primary" data-play="${c.id}">${esc(PS.t('play'))}</button>${aiReady && mode === 'solo' ? `<button class="btn ghost" data-remix="${c.id}">✨ ${esc(PS.t('remix'))}</button>` : ''}</div>
        </article>`;
      }).join('')}</div>
    </main>${footer()}`;
    bindTopbar();
    window.scrollTo(0, 0);
    $('#s-back').addEventListener('click', () => go('home'));
    $('#s-all').addEventListener('change', e => { PS.store.set('showAll', e.target.checked); station(n); });
    $$('[data-play]').forEach(b => b.addEventListener('click', () => {
      const c = PS.cases.find(x => x.id === b.dataset.play);
      if (PS.store.get('mode') === 'friend') return go('friend', { caseId: c.id });
      view = { name: 'run', params: {} };
      PS.engine.start(c, { ai: PS.store.get('patient') === 'ai' && PS.ai.ready() });
    }));
    $$('[data-remix]').forEach(b => b.addEventListener('click', () => withAI(() => PS.ai.remix(PS.cases.find(x => x.id === b.dataset.remix)))));
    const g = $('#s-gen'); g && g.addEventListener('click', () => withAI(() => PS.ai.generate(n)));
  }

  async function withAI(fn) {
    const m = PS.ui.modal({ title: PS.t('generating'), dismissible: false, body: `<div class="typing" style="padding:12px 0"><i></i><i></i><i></i></div><p class="help">${esc(PS.t('aiConsentNote'))}</p>` });
    try {
      const c = await fn();
      m.close();
      view = { name: 'run', params: {} };
      PS.engine.start(c, { ai: PS.store.get('patient') === 'ai' && PS.ai.ready() });
    } catch (e) {
      m.close();
      PS.ui.toast(e && (e.code === 'rate_limited' || e.code === 'not_granted') ? PS.ai.errMsg(e) : PS.t('genFailed'), 4200);
    }
  }

  /* ---------- history ---------- */
  function history() {
    const atts = PS.store.get('attempts') || [];
    const vchip = a => `<span class="chip ${a.verdict === 'dist' ? 'teal' : a.verdict === 'pass' ? 'green' : a.verdict === 'unsafe' ? 'coral' : 'amber'}">${esc(PS.t(a.verdict === 'unsafe' ? 'criticalT' : a.verdict))}</span>`;
    const fmt = iso => { try { return new Date(iso).toLocaleString(PS.i18n.lang === 'zh' ? 'zh-CN' : PS.i18n.lang === 'ms' ? 'ms-MY' : 'en-MY', { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return iso; } };
    $('#app').innerHTML = `${topbar()}
    <main class="wrap">
      <div class="section-title" style="margin-top:22px"><button class="icon-btn" id="h-back" aria-label="${esc(PS.t('back'))}">${PS.ui.icons.back}</button><h2>${esc(PS.t('history'))}</h2></div>
      ${atts.length ? `<div class="card" style="padding:6px 16px;margin:10px 0 40px"><div class="scroll"><table class="hist" style="width:100%;border-collapse:collapse">
        <thead><tr><th>${esc(PS.t('date'))}</th><th>${esc(PS.t('caseT'))}</th><th>${esc(PS.t('score'))}</th><th>${esc(PS.t('result'))}</th></tr></thead>
        <tbody>${atts.map(a => `<tr><td class="small muted nowrap">${esc(fmt(a.at))}</td><td><button class="btn ghost" style="min-height:36px;padding:0 6px;text-align:left" data-case="${esc(a.caseId)}">${esc(PS.t('station'))} ${a.station} · ${esc(p(a.title))}</button>${a.mode === 'friend' ? ` <span class="chip">${esc(PS.t('modeFriend'))}</span>` : ''}${a.patient === 'ai' ? ` <span class="chip">AI</span>` : ''}${a.remix ? ` <span class="chip">${esc(PS.t('remixBadge'))}</span>` : ''}</td><td><b>${a.score}%</b></td><td>${vchip(a)}</td></tr>`).join('')}</tbody></table></div></div>`
        : `<div class="banner info" style="margin-top:16px">${esc(PS.t('noHistory'))}</div>`}
    </main>`;
    bindTopbar();
    window.scrollTo(0, 0);
    $('#h-back').addEventListener('click', () => go('home'));
    $$('[data-case]').forEach(b => b.addEventListener('click', () => { const c = PS.cases.find(x => x.id === b.dataset.case); if (c) go('station', { station: c.station }); }));
  }

  /* ---------- settings ---------- */
  function langGrid(sel) {
    return `<div class="lang-grid">${[['en', 'EN', 'English'], ['ms', 'BM', 'Bahasa Melayu'], ['zh', '中文', '华语 (简体)']].map(([k, b, n]) => `<button class="lang-opt" data-lang="${k}" aria-pressed="${sel.includes(k)}"><b>${b}</b><span class="small">${n}</span></button>`).join('')}</div>`;
  }
  function settings() {
    const s = PS.store.all();
    $('#app').innerHTML = `${topbar()}
    <main class="wrap" style="max-width:820px;padding-bottom:48px">
      <div class="section-title" style="margin-top:22px"><button class="icon-btn" id="st-back" aria-label="${esc(PS.t('back'))}">${PS.ui.icons.back}</button><h2>${esc(PS.t('settings'))}</h2></div>
      <section class="card" style="padding:20px;margin-top:10px">
        <h3>${esc(PS.t('simLangs'))}</h3><p class="help" style="margin-top:6px">${esc(PS.t('obLangHelp'))}</p>${langGrid(s.langs)}
        <label class="check-row"><input type="checkbox" id="st-all" ${s.showAll ? 'checked' : ''}><span>${esc(PS.t('showAll'))}</span></label>
      </section>
      <section class="card" style="padding:20px;margin-top:16px">
        <label class="check-row"><input type="checkbox" id="st-sound" ${s.sound ? 'checked' : ''}><span>${esc(PS.t('sound'))}</span></label>
        <label class="check-row"><input type="checkbox" id="st-voice" ${s.voice ? 'checked' : ''}><span>${esc(PS.t('voice'))}</span></label>
        <div class="field" style="margin-top:12px"><label for="st-rate">${esc(PS.t('rate'))}: <span id="st-rv">${s.rate}</span>×</label><input id="st-rate" type="range" min="0.7" max="1.3" step="0.05" value="${s.rate}" style="accent-color:var(--teal)"></div>
      </section>
      <section class="card" style="padding:20px;margin-top:16px">
        <h3>${esc(PS.t('exportT'))}</h3><p class="help" style="margin-top:6px">${esc(PS.t('exportHelp'))}</p>
        <textarea class="input" id="st-code" readonly style="min-height:70px;font-size:12px">${esc(PS.store.exportCode())}</textarea>
        <div style="display:flex;gap:8px;margin:8px 0 14px"><button class="btn" id="st-copy">${esc(PS.t('copy'))}</button></div>
        <textarea class="input" id="st-paste" style="min-height:70px;font-size:12px" placeholder="${esc(PS.t('pasteCode'))}"></textarea>
        <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn" id="st-restore">${esc(PS.t('restore'))}</button><span class="spacer"></span><button class="btn danger" id="st-reset">${esc(PS.t('resetAll'))}</button></div>
      </section>
      <section class="card" style="padding:20px;margin-top:16px"><h3>${esc(PS.t('about'))}</h3><p class="small" style="margin-top:8px">${esc(PS.t('disclaimer'))}</p><p class="small muted">${esc(PS.t('passMarkNote'))}</p><p class="small muted">${esc(PS.t('aiNeeds'))}</p></section>
    </main>`;
    bindTopbar();
    window.scrollTo(0, 0);
    $('#st-back').addEventListener('click', () => go('home'));
    $$('[data-lang]').forEach(b => b.addEventListener('click', () => {
      const cur = PS.store.get('langs').slice(); const k = b.dataset.lang;
      const next = cur.includes(k) ? cur.filter(x => x !== k) : cur.concat(k);
      if (!next.length) { PS.ui.toast(PS.t('obPickOne')); return; }
      PS.store.set('langs', next); b.setAttribute('aria-pressed', String(next.includes(k))); PS.sound.play('click');
    }));
    $('#st-all').addEventListener('change', e => PS.store.set('showAll', e.target.checked));
    $('#st-sound').addEventListener('change', e => { PS.store.set('sound', e.target.checked); PS.sound.play('click'); });
    $('#st-voice').addEventListener('change', e => { PS.store.set('voice', e.target.checked); if (e.target.checked && !PS.voice.canSpeak(PS.i18n.lang)) PS.ui.toast(PS.t('noVoice')); });
    $('#st-rate').addEventListener('input', e => { PS.store.set('rate', +e.target.value); $('#st-rv').textContent = e.target.value; });
    $('#st-copy').addEventListener('click', () => PS.ui.copyText($('#st-code').value));
    $('#st-restore').addEventListener('click', () => { try { PS.store.importCode($('#st-paste').value); PS.ui.toast(PS.t('restored')); PS.i18n.set(PS.store.get('ui')); settings(); } catch (e) { PS.ui.toast(PS.t('badCode')); } });
    $('#st-reset').addEventListener('click', () => PS.ui.modal({ title: PS.t('resetAll'), body: `<p>${esc(PS.t('resetQ'))}</p>`, actions: [
      { label: PS.t('cancel'), cls: 'ghost' }, { label: PS.t('resetAll'), cls: 'danger', onClick: () => { PS.store.reset(); PS.ui.toast(PS.t('cleared')); settings(); } }] }));
  }

  /* ---------- onboarding ---------- */
  function onboarding(done) {
    let langs = PS.store.get('langs').slice();
    const open = () => {
      const body = document.createElement('div');
      body.innerHTML = `<p class="muted">${esc(PS.t('tagline'))}</p>
        <h3 style="margin-top:16px">${esc(PS.t('obUiQ'))}</h3>
        <div class="seg" style="margin-top:8px">${[['en', 'English'], ['ms', 'Bahasa Melayu'], ['zh', '中文']].map(([k, l]) => `<button data-obui="${k}" aria-pressed="${PS.i18n.lang === k}">${l}</button>`).join('')}</div>
        <h3 style="margin-top:20px">${esc(PS.t('obLangQ'))}</h3>${langGrid(langs)}<p class="help">${esc(PS.t('obLangHelp'))}</p>`;
      const m = PS.ui.modal({ title: PS.t('welcome'), body, dismissible: false, actions: [{ label: PS.t('continue'), cls: 'primary', onClick: () => {
        if (!langs.length) { PS.ui.toast(PS.t('obPickOne')); return false; }
        PS.store.set('langs', langs); PS.store.set('onboarded', true); disclaimer(done);
      } }] });
      $$('[data-obui]', body).forEach(b => b.addEventListener('click', () => { PS.store.set('ui', b.dataset.obui); PS.i18n.set(b.dataset.obui); m.close(); open(); }));
      $$('[data-lang]', body).forEach(b => b.addEventListener('click', () => {
        const k = b.dataset.lang; langs = langs.includes(k) ? langs.filter(x => x !== k) : langs.concat(k);
        b.setAttribute('aria-pressed', String(langs.includes(k))); PS.sound.play('click');
      }));
    };
    open();
  }
  function disclaimer(done) {
    PS.ui.modal({ title: PS.t('disclaimerT'), dismissible: false, body: `<p>${esc(PS.t('disclaimer'))}</p><p class="small muted">${esc(PS.t('passMarkNote'))}</p>`,
      actions: [{ label: PS.t('agree'), cls: 'primary', onClick: () => { PS.store.set('agreed', true); done(); } }] });
  }

  /* ---------- boot ---------- */
  function boot() {
    PS.i18n.set(PS.store.get('ui'));
    render();
    if (!PS.store.get('onboarded')) onboarding(() => render());
    else if (!PS.store.get('agreed')) disclaimer(() => render());
    // AI controls light up when the capability resolves (never during first run)
    PS.ai.onReady(() => { if (PS.ai.ready() && ['home', 'station'].includes(view.name)) render(); });
  }

  PS.app = { go, render, topbar, bindTopbar };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.PS);
