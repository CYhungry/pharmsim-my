/* Friend mode: one plays the patient from the actor brief, one is the pharmacist, a marker ticks the checklist. Fully offline. */
(function (PS) {
  const { esc, $, $$ } = PS.ui;
  const p = (o, l) => PS.pick(o, l);

  function render(c) {
    const st = PS.stations[c.station];
    const plang = (PS.store.get('langs') || []).includes(c.person.lang) ? c.person.lang : PS.i18n.lang;
    const seen = new Set();
    const reveals = c.topics.filter(t => !['greet', 'closing', 'understanding'].includes(t.id)).map(t => {
      const lab = PS.scoring.topicLabel(t.id);
      const first = !seen.has(t.id); seen.add(t.id);
      return `<div class="reveal-row"><div class="q">${first ? esc(p(lab)) : '↳'}${t.entity ? ` <span class="muted small">(${esc(t.entity.slice(0, 3).join(', '))})</span>` : ''}${t.key ? ' <span class="chip teal">key</span>' : ''}${t.mood ? ` <span class="chip">${esc(t.mood)}</span>` : ''}</div>
        <div>“${esc(p(t.r, plang))}”</div>${plang !== PS.i18n.lang ? `<div class="small muted">${esc(p(t.r))}</div>` : ''}</div>`;
    }).join('');

    const hist = c.topics.filter(t => t.key).filter((t, i, a) => a.findIndex(x => x.id === t.id) === i).map(t => ({ id: 't-' + t.id, group: 'history', max: 1, label: PS.scoring.topicLabel(t.id), kind: 'topic' }));
    const comm = (PS.scoring.WEIGHTS[c.station].comm ? (st.comm || []) : []).filter(id => !hist.some(h => h.id === 't-' + id)).map(id => ({ id: 'c-' + id, group: 'comm', max: 1, label: PS.scoring.topicLabel(id), kind: 'topic' }));
    const mi = st.markerItems(c);
    const clin = mi.filter(i => !i.critical).map(i => Object.assign({ group: 'clinical', kind: 'action' }, i));
    const crits = mi.filter(i => i.critical).map(i => i.label).concat(mi.filter(i => i.criticalIfChecked).map(i => i.criticalIfChecked.label));
    const row = i => `<label class="check-row"><input type="checkbox" data-id="${esc(i.id)}"><span>${esc(p(i.label))} <span class="muted small">(${i.max})</span>${i.criticalIfMissed ? `<br><span class="small" style="color:var(--coral)">${esc(PS.t('criticalT'))} ✗: ${esc(p(i.criticalIfMissed))}</span>` : ''}</span></label>`;

    $('#app').innerHTML = `${PS.app.topbar()}
    <main class="wrap">
      <div class="section-title" style="margin-top:22px"><button class="icon-btn" id="f-back" aria-label="${esc(PS.t('back'))}">${PS.ui.icons.back}</button><h2>${esc(PS.t('friendT'))}</h2></div>
      <p class="muted">${esc(PS.t('friendHelp'))}</p>
      <div class="card" style="padding:16px;margin-top:12px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <b>${esc(PS.t('station'))} ${c.station}: ${esc(p(c.title))}</b><span class="spacer"></span>
        <button class="btn" id="f-door">${esc(PS.t('showPharmacist'))}</button>
        <span class="clock" id="f-clock">10:00</span><button class="btn primary" id="f-timer">${esc(PS.t('startTimer'))}</button>
      </div>
      <div class="friend">
        <section class="card">
          <h3>🎭 ${esc(PS.t('actorBrief'))}</h3>
          <p class="small" style="margin-top:10px"><b>${esc(PS.t('persona'))}:</b> ${esc(c.person.name)}, ${c.person.age}, ${esc(c.person.ethnicity)}. ${esc(p(c.person.persona))}</p>
          <p class="small"><b>${esc(PS.t('speaks'))}:</b> ${esc(PS.i18n.langName(plang))}. ${esc(p(c.person.accent))}</p>
          <div class="banner info"><b>${esc(PS.t('openingLine'))}:</b> “${esc(p(c.opening, plang))}”</div>
          <h4 style="margin:12px 0 0">${esc(PS.t('revealOnly'))}</h4>${reveals}
        </section>
        <section class="card">
          <h3>📋 ${esc(PS.t('markerSheet'))}</h3>
          ${hist.length ? `<h4 style="margin:14px 0 0">${esc(PS.t('g_history'))}</h4>${hist.map(row).join('')}` : ''}
          ${comm.length ? `<h4 style="margin:14px 0 0">${esc(PS.t('g_comm'))}</h4>${comm.map(row).join('')}` : ''}
          <h4 style="margin:14px 0 0">${esc(PS.t('g_clinical'))}</h4>${clin.map(row).join('')}
          ${crits.length ? `<h4 style="margin:14px 0 0;color:var(--coral)">${esc(PS.t('criticalT'))}</h4>${crits.map((l, i) => `<label class="check-row"><input type="checkbox" data-crit="${i}"><span>${esc(p(l))}</span></label>`).join('')}` : ''}
          <details style="margin-top:14px"><summary style="cursor:pointer;font-weight:700">${esc(PS.t('modelAnswer'))}</summary><p class="small" style="margin-top:8px;white-space:pre-wrap">${esc(p(c.model))}</p></details>
          <div style="margin-top:16px;display:flex;justify-content:flex-end"><button class="btn primary" id="f-submit">${esc(PS.t('submitMarks'))}</button></div>
        </section>
      </div>
    </main>`;
    PS.app.bindTopbar();
    window.scrollTo(0, 0);
    $('#f-back').addEventListener('click', () => PS.app.go('station', { station: c.station }));
    $('#f-door').addEventListener('click', () => PS.ui.modal({ title: PS.t('readingTime'), wide: true,
      body: `<p class="muted"><b>${esc(PS.t('setting'))}:</b> ${esc(p(c.setting))}</p><div class="door-card" style="animation:none;box-shadow:none;padding:0;border:0"><div class="task">${esc(p(c.brief))}</div></div>${PS.engine.docsHtml(c)}`,
      actions: [{ label: PS.t('close'), cls: 'primary' }] }));

    let t0 = null, iv = null, elapsed = 0;
    const show = () => {
      const left = Math.max(0, 600 - elapsed - (t0 ? (Date.now() - t0) / 1000 : 0)); const s = Math.ceil(left);
      const el = $('#f-clock'); if (!el) { clearInterval(iv); return; }
      el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; el.className = 'clock ' + (s <= 30 ? 'crit' : s <= 120 ? 'warn' : '');
      if (left <= 0 && iv) { clearInterval(iv); iv = null; PS.sound.play('buzzer'); PS.ui.toast(PS.t('timeUp')); }
    };
    $('#f-timer').addEventListener('click', e => {
      if (iv) { elapsed += (Date.now() - t0) / 1000; t0 = null; clearInterval(iv); iv = null; e.currentTarget.textContent = PS.t('startTimer'); return; }
      t0 = Date.now(); iv = setInterval(show, 250); PS.sound.play('knock'); e.currentTarget.textContent = '⏸';
    });
    $('#f-submit').addEventListener('click', () => {
      const used = Math.round(elapsed + (t0 ? (Date.now() - t0) / 1000 : 0)); clearInterval(iv);
      const items = hist.concat(comm, clin).map(i => { const ok = $(`input[data-id="${CSS.escape(i.id)}"]`).checked; return { id: i.id, kind: i.kind, group: i.group, max: i.max, pts: ok ? i.max : 0, ok, auto: true, label: i.label }; });
      const crit = crits.filter((l, i) => $(`input[data-crit="${i}"]`).checked);
      clin.forEach(i => { if (i.criticalIfMissed && !$(`input[data-id="${CSS.escape(i.id)}"]`).checked) crit.push(i.criticalIfMissed); });
      const res = PS.scoring.finalize({ case: c, items, crit, transcript: [], unmatched: [], elapsed: used || null, ai: false, mode: 'friend' });
      PS.scoring.showFeedback(res);
    });
  }

  PS.friend = { render };
})(window.PS);
