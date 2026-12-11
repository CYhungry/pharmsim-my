/* Station runner: door (reading time) -> live conversation + answer panel -> feedback.
   One 10-minute clock covers everything, reading time included. */
(function (PS) {
  const { esc, $, $$ } = PS.ui;
  const p = (o, l) => PS.pick(o, l);
  const LIMIT = 600;
  const HEAD = {
    Medicine: { ms: 'Ubat', zh: '药物' }, Dose: { ms: 'Dos', zh: '剂量' }, Frequency: { ms: 'Kekerapan', zh: '频率' }, Route: { ms: 'Laluan', zh: '途径' },
    Notes: { ms: 'Nota', zh: '备注' }, Start: { ms: 'Mula', zh: '开始' }, 'Last supplied': { ms: 'Bekalan terakhir', zh: '最后配药' }, Indication: { ms: 'Indikasi', zh: '适应症' },
    Test: { ms: 'Ujian', zh: '项目' }, Result: { ms: 'Keputusan', zh: '结果' }, Range: { ms: 'Julat rujukan', zh: '参考范围' }, Strength: { ms: 'Kekuatan', zh: '规格' }
  };
  const head = h => (HEAD[h] && HEAD[h][PS.i18n.lang]) || h;
  const SOCIAL = ['greet', 'closing', 'understanding', 'consent', 'identity'];
  let run = null;

  const patientLang = c => (PS.store.get('langs') || []).includes(c.person.lang) ? c.person.lang : PS.i18n.lang;
  const joinL = list => { const o = {}; ['en', 'ms', 'zh'].forEach(l => { o[l] = list.map(x => p(x, l)).filter(Boolean).join(' '); }); return o; };
  const prefixL = (pre, r) => { const o = {}; ['en', 'ms', 'zh'].forEach(l => { let t = p(r, l); if (l !== 'zh' && /^[A-Z][a-z]/.test(t) && !/^I\b/.test(t)) t = t[0].toLowerCase() + t.slice(1); o[l] = (pre[l] || pre.en) + t; }); return o; };
  const S = k => PS.i18n.S[k];

  function generic(id) {
    if (id === 'greet') return S('hi');
    if (id === 'consent') return S('okGoAhead');
    if (id === 'closing') return S('thanks');
    if (id === 'understanding') return S('okay');
    if (id === 'identity') { const n = run.case.person.name; return { en: S('myNameIs').en + n + '.', ms: S('myNameIs').ms + n + '.', zh: S('myNameIs').zh + n + '。' }; }
    return PS.defaultReply;
  }

  /* ---------- scene art ---------- */
  function sceneBg(st) {
    if (st === 3) return `<svg class="bgsvg" viewBox="0 0 800 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="800" height="240" fill="var(--bg2)"/>
      ${[0, 1, 2].map(r => `<rect x="20" y="${30 + r * 62}" width="760" height="6" fill="#c9a274" opacity=".55"/>` + Array.from({ length: 22 }, (_, i) => `<rect x="${34 + i * 34}" y="${6 + r * 62}" width="${18 + (i * 7) % 10}" height="${22 + (i * 5) % 6}" rx="3" fill="${['#9bd0c8', '#f2b6a0', '#c8d6f0', '#f4dd9b', '#cbe3b8'][(i + r) % 5]}" opacity=".7"/>`).join('')).join('')}
      <rect x="560" y="10" width="190" height="34" rx="8" fill="var(--teal)" opacity=".85"/><text x="655" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="Figtree,sans-serif">FARMASI · 药房</text></svg>`;
    if (st === 4) return `<svg class="bgsvg" viewBox="0 0 800 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="800" height="240" fill="var(--mint)"/>
      <rect x="40" y="30" width="160" height="110" rx="6" fill="#fff" opacity=".6"/><path d="M120 30v110M40 85h160" stroke="var(--line)" stroke-width="4"/>
      <rect x="600" y="40" width="140" height="90" rx="8" fill="#fff" opacity=".7"/><path d="M620 70h100M620 90h70M620 110h85" stroke="var(--teal)" stroke-width="5" stroke-linecap="round" opacity=".5"/>
      <rect x="0" y="200" width="800" height="40" fill="var(--bg2)"/></svg>`;
    return `<svg class="bgsvg" viewBox="0 0 800 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="800" height="240" fill="var(--mint)"/>
      <path d="M0 18h800" stroke="#9fb7b3" stroke-width="4"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 26} 18 q13 120 0 222" stroke="#bcd9d4" stroke-width="20" fill="none" opacity=".55"/>`).join('')}
      <rect x="560" y="120" width="210" height="80" rx="12" fill="#fff" opacity=".75"/><rect x="560" y="104" width="60" height="30" rx="10" fill="#fff" opacity=".9"/>
      <rect x="640" y="36" width="80" height="54" rx="6" fill="#1f3533" opacity=".75"/><path d="M646 64h14l6-12 8 22 6-10h34" stroke="#4fd18b" stroke-width="3" fill="none"/>
      <rect x="0" y="200" width="800" height="40" fill="var(--bg2)"/></svg>`;
  }

  /* ---------- start ---------- */
  function start(c, opts = {}) {
    stop();
    run = {
      case: c, station: PS.stations[c.station], answer: {}, transcript: [], asked: new Set(), given: new Set(), unmatched: [], notes: '', tray: [],
      startAt: Date.now(), limit: LIMIT, phase: 'door', mood: c.mood || 'neutral', plang: patientLang(c),
      ai: !!opts.ai, aiHistory: [], queue: Promise.resolve(), lastTick: null, warned: false
    };
    PS.voice.stop();
    renderShell();
    renderDoor();
    run.timer = setInterval(tick, 250); tick();
    PS.sound.play('page');
  }

  function stop() {
    if (!run) return;
    clearInterval(run.timer); run.timer = null;
    run.stopListen && run.stopListen();
    PS.voice.stop();
  }

  function renderShell() {
    const c = run.case;
    const sound = PS.store.get('sound'), voice = PS.store.get('voice');
    $('#app').innerHTML = `<div class="run">
      <div class="run-top">
        <button class="icon-btn" id="r-back" aria-label="${esc(PS.t('leave'))}" title="${esc(PS.t('leave'))}">${PS.ui.icons.back}</button>
        <span class="chip teal">${esc(PS.t('station'))} ${c.station}</span>
        <span class="title">${esc(p(c.title))}</span>
        ${c.experimental ? `<span class="chip amber">${esc(PS.t('experimentalBadge'))}</span>` : c.remix ? `<span class="chip teal">${esc(PS.t('remixBadge'))}</span>` : ''}
        ${run.ai ? `<span class="chip green">${esc(PS.t('patAI'))}</span>` : ''}
        <span class="spacer"></span>
        <button class="icon-btn" id="r-sound" aria-pressed="${sound}" aria-label="${esc(PS.t('mute'))}" title="${esc(PS.t('mute'))}">${sound ? PS.ui.icons.sound : PS.ui.icons.mute}</button>
        <button class="icon-btn" id="r-voice" aria-pressed="${voice}" aria-label="${esc(PS.t('voiceOn'))}" title="${esc(PS.t('voiceOn'))}">${PS.ui.icons.voice}</button>
        <button class="btn ghost sheet-toggle" id="r-sheet" hidden>${PS.ui.icons.panel}<span>${esc(PS.t('panel'))}</span></button>
        <span class="clock" id="r-clock" role="timer" aria-label="time left">10:00</span>
      </div>
      <div class="tbar" id="r-tbar"><i style="width:100%"></i></div>
      <div id="r-main" class="run-main"></div>
    </div>`;
    $('#r-back').addEventListener('click', confirmLeave);
    $('#r-sound').addEventListener('click', e => {
      const v = !PS.store.get('sound'); PS.store.set('sound', v);
      e.currentTarget.setAttribute('aria-pressed', v); e.currentTarget.innerHTML = v ? PS.ui.icons.sound : PS.ui.icons.mute; if (v) PS.sound.play('click');
    });
    $('#r-voice').addEventListener('click', e => {
      const v = !PS.store.get('voice'); PS.store.set('voice', v); e.currentTarget.setAttribute('aria-pressed', v);
      if (!v) PS.voice.stop(); else if (!PS.voice.canSpeak(run.plang)) PS.ui.toast(PS.t('noVoice'));
    });
  }

  function confirmLeave() {
    PS.ui.modal({ title: PS.t('leave'), body: `<p>${esc(PS.t('leaveQ'))}</p>`, actions: [
      { label: PS.t('stay'), cls: 'ghost' },
      { label: PS.t('leave'), cls: 'danger', onClick: () => { stop(); const st = run.case.station; run = null; PS.app.go('station', { station: st }); } }
    ] });
  }

  /* ---------- door / reading ---------- */
  function renderDoor() {
    const c = run.case;
    $('#r-main').innerHTML = `<div class="door"><div class="door-card">
      <div class="sign">${PS.ui.icons['st' + c.station].replace('<svg', '<svg width="22" height="22"')} ${esc(PS.t('station'))} ${c.station} · ${esc(PS.t('s' + c.station))}</div>
      <h2>${esc(PS.t('readingTime'))}</h2>
      ${c.experimental ? `<div class="banner warn" style="margin-top:12px">${esc(PS.t('expWarn'))}</div>` : ''}
      ${c.remix ? `<div class="banner info" style="margin-top:12px">${esc(PS.t('remixNote'))}</div>` : ''}
      <p class="muted" style="margin-top:10px"><b>${esc(PS.t('setting'))}:</b> ${esc(p(c.setting))}</p>
      ${c.patient ? `<p class="muted"><b>${esc(PS.t('patientIs'))}:</b> ${esc(p(c.patient))}</p>` : ''}
      <div class="task"><b>${esc(PS.t('yourTask'))}</b><br>${esc(p(c.brief))}</div>
      <ul class="small muted"><li>${esc(PS.t('clockNote'))}</li><li>${esc(PS.t('how2'))}</li><li>${esc(PS.t('how3'))}</li></ul>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn primary lg" id="r-enter">${esc(PS.t('enter'))}</button></div>
    </div></div>`;
    const b = $('#r-enter'); b.addEventListener('click', enterStation); setTimeout(() => b.focus(), 60);
  }

  /* ---------- live station ---------- */
  function enterStation() {
    const c = run.case;
    run.phase = 'live';
    const hasDocs = (c.docs && c.docs.length) || c.patient;
    $('#r-main').innerHTML = `<div class="run-body">
      <section class="stage" id="r-stage" aria-label="conversation">
        <div class="scene">${sceneBg(c.station)}
          <div class="nameplate"><b>${esc(c.person.name)}</b><span class="muted small">${c.role === 'doctor' ? esc(p(c.setting)) : `${c.person.age} · ${c.person.sex === 'F' ? '♀' : '♂'} · ${esc(c.person.ethnicity)}`}</span></div>
          <span class="chip langtag" title="${esc(PS.t('speaks'))}">${esc(PS.t('speaks'))}: ${esc(PS.i18n.langName(run.plang))}</span>
          <div class="person enter" id="r-person">${PS.avatar.svg(c.person.look, run.mood)}</div>
        </div>
        <div class="chat" id="r-chat" role="log" aria-live="polite"></div>
        <form class="composer" id="r-form" autocomplete="off">
          <button type="button" class="icon-btn mic" id="r-mic" aria-label="${esc(PS.t('mic'))}" title="${esc(PS.t('mic'))}">${PS.ui.icons.mic}</button>
          <textarea id="r-input" rows="1" placeholder="${esc(PS.t('typeHere'))}" aria-label="${esc(PS.t('typeHere'))}"></textarea>
          <button type="submit" class="icon-btn send" aria-label="${esc(PS.t('send'))}" title="${esc(PS.t('send'))}">${PS.ui.icons.send}</button>
        </form>
      </section>
      <aside class="side" id="r-side" aria-label="${esc(PS.t('panel'))}">
        <div class="tabs" role="tablist">
          <button role="tab" data-tab="docs" aria-selected="${hasDocs ? 'true' : 'false'}">${esc(PS.t('tabDocs'))}</button>
          <button role="tab" data-tab="answer" aria-selected="${hasDocs ? 'false' : 'true'}">${esc(PS.t('tabAnswer'))}</button>
          <button role="tab" data-tab="notes" aria-selected="false">${esc(PS.t('tabNotes'))}</button>
        </div>
        <div class="tabpane" data-pane="docs" ${hasDocs ? '' : 'hidden'}></div>
        <div class="tabpane" data-pane="answer" ${hasDocs ? 'hidden' : ''}></div>
        <div class="tabpane" data-pane="notes" hidden><textarea class="input" id="r-notes" style="min-height:60vh" placeholder="${esc(PS.t('notesPh'))}"></textarea></div>
        <div class="side-foot"><button class="btn primary" id="r-finish">${esc(PS.t('finish'))}</button></div>
      </aside>
    </div>`;
    renderDocs($('[data-pane=docs]'));
    run.station.renderAnswer($('[data-pane=answer]'), run);
    $('#r-notes').addEventListener('input', e => { run.notes = e.target.value; });
    $$('.tabs [role=tab]').forEach(t => t.addEventListener('click', () => selectTab(t.dataset.tab)));
    $('#r-finish').addEventListener('click', confirmFinish);
    const sheet = $('#r-sheet'); sheet.hidden = false;
    sheet.addEventListener('click', () => { const s = $('#r-side'); s.classList.toggle('open'); PS.sound.play('whoosh'); });
    bindComposer();
    if (run.station.mountStage) run.station.mountStage($('#r-stage'), run);
    PS.sound.play(c.station === 3 ? 'chime' : 'knock');
    addMsg('sys', `${c.person.name} ${PS.t('patientArrives')}`);
    setTimeout(() => say(c.opening, c.mood), 850);
    setTimeout(() => { const i = $('#r-input'); i && i.focus({ preventScroll: true }); }, 900);
  }

  function selectTab(name) {
    $$('.tabs [role=tab]').forEach(t => t.setAttribute('aria-selected', String(t.dataset.tab === name)));
    $$('.tabpane').forEach(pn => { pn.hidden = pn.dataset.pane !== name; });
    PS.sound.play('page');
    if (name === 'answer' && run.station.onShowAnswer) run.station.onShowAnswer($('[data-pane=answer]'), run);
  }

  function renderDocs(el) { el.innerHTML = docsHtml(run.case); }
  function docsHtml(c) {
    let html = '';
    if (c.patient) html += `<div class="banner info"><b>${esc(PS.t('patientIs'))}:</b> ${esc(p(c.patient))}</div>`;
    (c.docs || []).forEach(d => {
      html += `<div class="doc"><h4>📄 ${esc(p(d.title))}</h4>`;
      if (d.kind === 'table') {
        html += `<div class="scroll"><table><thead><tr>${(d.head || []).map(h => `<th>${esc(head(h))}</th>`).join('')}</tr></thead><tbody>${(d.rows || []).map(r => `<tr>${r.map(cell => `<td>${esc(p(cell))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      } else if (d.kind === 'labs') {
        html += `<div class="scroll"><table><thead><tr><th>${esc(head('Test'))}</th><th>${esc(head('Result'))}</th><th>${esc(head('Range'))}</th></tr></thead><tbody>${(d.rows || []).map(r => {
          const f = r[3] === 'H' ? 'flag-h' : r[3] === 'L' ? 'flag-l' : '';
          return `<tr><td>${esc(p(r[0]))}</td><td class="num ${f}">${esc(p(r[1]))}${r[3] === 'H' ? ' ↑' : r[3] === 'L' ? ' ↓' : ''}</td><td class="num muted">${esc(p(r[2] || ''))}</td></tr>`;
        }).join('')}</tbody></table></div>`;
      } else {
        html += `<div class="paper">${esc(p(d.text))}</div>`;
      }
      if (d.note) html += `<p class="small muted" style="margin:8px 0 0">${esc(p(d.note))}</p>`;
      html += '</div>';
    });
    if (!html) html = `<p class="help">${esc(PS.t('noDocs'))}</p>`;
    return html;
  }

  /* ---------- chat ---------- */
  function addMsg(kind, text, lObj) {
    const chat = $('#r-chat'); if (!chat) return null;
    const m = document.createElement('div');
    m.className = 'msg ' + kind;
    if (kind === 'p') {
      const showTr = lObj && run.plang !== PS.i18n.lang && p(lObj, PS.i18n.lang) !== text;
      m.innerHTML = `<div class="who">${esc(run.case.person.name)}</div><span class="txt"></span>
        <div class="tools">${showTr ? `<button type="button" data-act="tr">${esc(PS.t('translate'))}</button>` : ''}<button type="button" data-act="say" aria-label="${esc(PS.t('listen'))}">🔊 ${esc(PS.t('listen'))}</button></div>`;
      $('.txt', m).textContent = text;
      const trB = $('[data-act=tr]', m);
      trB && trB.addEventListener('click', () => {
        let tr = $('.tr', m);
        if (tr) { tr.remove(); trB.textContent = PS.t('translate'); return; }
        tr = document.createElement('span'); tr.className = 'tr'; tr.textContent = p(lObj, PS.i18n.lang);
        $('.txt', m).after(tr); trB.textContent = PS.t('hide');
      });
      $('[data-act=say]', m).addEventListener('click', () => {
        if (!PS.voice.canSpeak(run.plang)) { PS.ui.toast(PS.t('noVoice')); return; }
        PS.voice.speak(text, { lang: run.plang, sex: run.case.person.sex, age: run.case.person.age, force: true });
      });
    } else {
      m.textContent = text;
    }
    chat.appendChild(m);
    chat.scrollTop = chat.scrollHeight;
    return m;
  }

  function setMood(mood) {
    if (!mood || mood === run.mood) return;
    run.mood = mood;
    const el = $('#r-person'); if (el) { el.classList.remove('enter'); el.innerHTML = PS.avatar.svg(run.case.person.look, mood); }
  }

  /* patient/doctor speaks a trilingual line (queued so replies never overlap) */
  function say(lObj, mood) {
    run.queue = run.queue.then(() => new Promise(res => {
      if (!run || run.phase !== 'live') return res();
      const text = p(lObj, run.plang);
      const chat = $('#r-chat');
      const typing = document.createElement('div'); typing.className = 'msg p typing'; typing.innerHTML = '<i></i><i></i><i></i>';
      chat.appendChild(typing); chat.scrollTop = chat.scrollHeight;
      const prev = run.mood; setMood('thinking');
      const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 150 : Math.min(1700, 450 + text.length * 14);
      setTimeout(() => {
        typing.remove();
        if (!run || run.phase !== 'live') return res();
        addMsg('p', text, lObj);
        setMood(mood || (prev === 'thinking' ? 'neutral' : prev));
        run.transcript.push({ who: 'p', text });
        PS.sound.play('pop');
        PS.ui.announce(text);
        PS.voice.speak(text, { lang: run.plang, sex: run.case.person.sex, age: run.case.person.age });
        res();
      }, delay);
    }));
  }

  async function onSend(text) {
    text = text.trim(); if (!text || !run || run.phase !== 'live') return;
    addMsg('s', text);
    PS.sound.play('send');
    const entry = { who: 's', text, hits: [] };
    run.transcript.push(entry);
    if (run.ai && PS.ai && PS.ai.ready()) {
      const typing = document.createElement('div'); typing.className = 'msg p typing'; typing.innerHTML = '<i></i><i></i><i></i>';
      $('#r-chat').appendChild(typing); $('#r-chat').scrollTop = 1e9;
      try {
        const r = await PS.ai.patientReply(run, text);
        typing.remove();
        (r.topics || []).forEach(id => { run.asked.add(id); entry.hits.push(id); });
        const lo = {}; lo[run.plang] = r.reply; if (r.translation) lo[PS.i18n.lang] = lo[PS.i18n.lang] || r.translation;
        say(lo, r.mood || null);
        return;
      } catch (e) {
        typing.remove();
        run.ai = false;
        PS.ui.toast(e && e.code === 'rate_limited' ? PS.t('rateLimited') : PS.t('aiFail'), 4000);
      }
    }
    scripted(text, entry);
  }

  /* advice / counselling statements (not questions) get an acknowledgement, not a re-answer */
  function isStatement(text) {
    const t = text.trim();
    if (/[?？吗呢嗎]\s*$/.test(t)) return false;
    if (/[\u4e00-\u9fff]/.test(t)) return t.replace(/\s/g, '').length >= 22;
    if (/^(do|does|did|are|is|was|were|have|has|had|can|could|would|will|what|when|where|which|who|whom|how|why|any|anything|ada|apa|bila|berapa|siapa|bagaimana|macam mana|boleh|pernah|kenapa|mengapa)\b/i.test(t)) return false;
    return t.split(/\s+/).length >= 12;
  }

  function scripted(text, entry) {
    const c = run.case;
    if (isStatement(text)) {
      const u = c.topics.find(t => t.id === 'understanding');
      run.asked.add('understanding'); entry.hits.push('understanding');
      say(u ? u.r : generic('understanding'), u && u.mood ? u.mood : null);
      return;
    }
    const res = PS.matcher.match(text, c.topics);
    // when one part has a real answer, drop parts that would only get the generic "nothing" reply
    if (res.hits.length > 1 && res.hits.some(h => h.entry || SOCIAL.includes(h.id))) res.hits = res.hits.filter(h => h.entry || SOCIAL.includes(h.id));
    if (!res.hits.length) {
      run.unmatched.push(text);
      const arr = PS.fallbackReply[c.role === 'doctor' ? 'doctor' : 'patient'];
      const i = Math.floor(Math.random() * arr.en.length);
      say({ en: arr.en[i], ms: arr.ms[i % arr.ms.length], zh: arr.zh[i % arr.zh.length] }, 'thinking');
      return;
    }
    const parts = []; let mood = null;
    res.hits.forEach(h => {
      const key = h.entry && !h.entry.multi ? h.entry : h.id;
      const again = run.given.has(key);
      run.given.add(key); run.asked.add(h.id); entry.hits.push(h.id);
      let r;
      if (h.entry && h.entry.multi) { r = joinL(h.entry.multi.map(x => x.r)); mood = h.entry.multi.map(x => x.mood).filter(Boolean).pop() || mood; }
      else if (h.entry) { r = h.entry.r; mood = h.entry.mood || mood; }
      else r = generic(h.id);
      if (again && !SOCIAL.includes(h.id)) r = prefixL(S('likeISaid'), r);
      parts.push(r);
    });
    say(parts.length === 1 ? parts[0] : joinL(parts), mood);
  }

  function bindComposer() {
    const form = $('#r-form'), ta = $('#r-input'), mic = $('#r-mic');
    const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.min(140, ta.scrollHeight) + 'px'; };
    ta.addEventListener('input', grow);
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (run.stopListen) { run.stopListen(); }
      const v = ta.value; ta.value = ''; grow(); onSend(v);
    });
    mic.addEventListener('click', () => {
      if (run.stopListen) { run.stopListen(); return; }
      if (!PS.listen.available()) { PS.ui.toast(PS.t('micUnavailable'), 3600); return; }
      let base = ta.value.trim();
      mic.classList.add('on'); mic.setAttribute('aria-pressed', 'true'); PS.sound.play('click');
      const stopFn = PS.listen.start(run.plang, {
        onPartial: t => { ta.value = (base + ' ' + t).trim(); grow(); },
        onFinal: t => { base = (base + ' ' + t).trim(); ta.value = base; grow(); },
        onError: () => { PS.ui.toast(PS.t('micUnavailable'), 3600); },
        onEnd: () => { mic.classList.remove('on'); mic.setAttribute('aria-pressed', 'false'); if (run) run.stopListen = null; }
      });
      run.stopListen = () => { try { stopFn(); } catch (e) {} mic.classList.remove('on'); mic.setAttribute('aria-pressed', 'false'); run.stopListen = null; };
    });
  }

  /* ---------- clock ---------- */
  function tick() {
    if (!run) return;
    const left = Math.max(0, run.limit - (Date.now() - run.startAt) / 1000);
    const s = Math.ceil(left);
    const clock = $('#r-clock'), bar = $('#r-tbar');
    if (!clock) return;
    clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    const cls = s <= 30 ? 'crit' : s <= 120 ? 'warn' : '';
    clock.className = 'clock ' + cls; bar.className = 'tbar ' + cls;
    $('i', bar).style.width = (left / run.limit * 100).toFixed(2) + '%';
    if (run.lastTick !== s) {
      run.lastTick = s;
      if (s === 120 && !run.warned) { run.warned = true; PS.sound.play('beep'); PS.ui.toast('⏱ 2:00'); PS.ui.announce('2 minutes left'); }
      if (s <= 30 && s > 0 && (s <= 10 || s % 5 === 0)) PS.sound.play('tick');
    }
    if (left <= 0) timeUp();
  }

  function timeUp() {
    clearInterval(run.timer); run.timer = null;
    run.stopListen && run.stopListen();
    PS.voice.stop();
    PS.sound.play('buzzer');
    run.phase = 'done';
    $$('#r-form textarea, #r-form button').forEach(x => { x.disabled = true; });
    PS.ui.modal({ title: PS.t('timeUp'), body: `<p>${esc(PS.t('timeUpHelp'))}</p>`, dismissible: false,
      actions: [{ label: PS.t('seeFeedback'), cls: 'primary', onClick: () => { finish(); } }] });
  }

  function confirmFinish() {
    PS.ui.modal({ title: PS.t('finishQ'), body: `<p>${esc(PS.t('finishHelp'))}</p>`, actions: [
      { label: PS.t('cancel'), cls: 'ghost' },
      { label: PS.t('finish'), cls: 'primary', onClick: () => { finish(); } }
    ] });
  }

  function finish() {
    if (!run) return;
    stop();
    run.phase = 'done';
    run.elapsed = Math.min(run.limit, Math.round((Date.now() - run.startAt) / 1000));
    const r = run; run = null;
    PS.scoring.showFeedback(PS.scoring.evaluate(r));
  }

  PS.engine = { start, stop, current: () => run, say, addMsg, docsHtml };
})(window.PS);
