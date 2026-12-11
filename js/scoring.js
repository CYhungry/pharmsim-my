/* Marking + feedback screen. Rubric = key topics asked (information gathering) + communication + station clinical items.
   Critical safety errors fail the station whatever the score. Practice thresholds: pass 60%, distinction 85%. */
(function (PS) {
  const { esc, $, $$ } = PS.ui;
  const p = o => PS.pick(o);
  const WEIGHTS = { 1: { history: 30, comm: 10, clinical: 60 }, 2: { history: 10, comm: 0, clinical: 90 }, 3: { history: 35, comm: 5, clinical: 60 }, 4: { history: 25, comm: 5, clinical: 70 } };
  const PASS = 60, DIST = 85;

  function detectItems(points, text, items) {
    const res = PS.matcher.detect(text, points);
    points.forEach((pt, i) => items.push({ id: pt.id, kind: 'point', group: 'clinical', max: pt.pts, pts: res[i].hit ? pt.pts : 0, ok: res[i].hit, auto: res[i].hit, self: null, label: pt.label }));
  }

  /* what the student said that was not a question (counselling said aloud counts), plus their written answer */
  function studentText(run, extra) {
    const said = run.transcript.filter(t => t.who === 's' && !/[?？]\s*$/.test(t.text)).map(t => t.text);
    return said.concat(extra || '').join('\n');
  }

  function topicLabel(id) { return (PS.topics[id] && PS.topics[id].label) || { en: id, ms: id, zh: id }; }

  function evaluate(run) {
    const c = run.case, st = PS.stations[c.station];
    const items = [];
    (c.topics || []).filter(t => t.key).forEach(t => {
      if (items.some(x => x.id === 't-' + t.id)) return;
      const ok = run.asked.has(t.id);
      items.push({ id: 't-' + t.id, topic: t.id, kind: 'topic', group: 'history', max: 1, pts: ok ? 1 : 0, ok, label: topicLabel(t.id) });
    });
    (st.comm || []).forEach(id => {
      if (items.some(x => x.topic === id)) return;
      const ok = run.asked.has(id);
      items.push({ id: 'c-' + id, topic: id, kind: 'topic', group: 'comm', max: 1, pts: ok ? 1 : 0, ok, label: topicLabel(id) });
    });
    const s = st.score(run);
    s.items.forEach(i => items.push(i));
    return finalize({ case: c, items, crit: s.crit || [], transcript: run.transcript, unmatched: run.unmatched, elapsed: run.elapsed, ai: run.ai, mode: 'solo', answer: run.answer, tray: run.tray });
  }

  function compute(result) {
    const W = Object.assign({}, WEIGHTS[result.case.station]);
    const g = {};
    result.items.forEach(i => { const k = i.group; g[k] = g[k] || { pts: 0, max: 0 }; g[k].pts += i.pts; g[k].max += i.max; });
    let wsum = 0, total = 0;
    Object.keys(W).forEach(k => { if (!g[k] || g[k].max <= 0 || !W[k]) return; wsum += W[k]; total += W[k] * Math.max(0, g[k].pts) / g[k].max; });
    const pct = wsum ? Math.round(total / wsum * 100) : 0;
    result.groups = g; result.weights = W;
    result.pct = Math.max(0, Math.min(100, pct));
    result.verdict = result.crit.length ? 'unsafe' : result.pct >= DIST ? 'dist' : result.pct >= PASS ? 'pass' : 'fail';
    return result;
  }

  function finalize(result) {
    compute(result);
    if (!result.case.experimental) {
      result.attempt = { id: Date.now(), caseId: result.case.id, station: result.case.station, title: result.case.title, score: result.pct, verdict: result.verdict, critical: result.crit.length > 0, at: new Date().toISOString(), mode: result.mode, patient: result.ai ? 'ai' : 'scripted', remix: !!result.case.remix };
      PS.store.addAttempt(result.attempt);
    }
    return result;
  }

  function resave(result) {
    compute(result);
    if (result.attempt) { result.attempt.score = result.pct; result.attempt.verdict = result.verdict; PS.store.set('attempts', PS.store.get('attempts')); }
  }

  /* ---------- feedback screen ---------- */
  function showFeedback(result) {
    const c = result.case;
    const refOrder = [];
    (c.refs || []).concat(...(c.explain || []).map(e => e.r || [])).forEach(r => { if (PS.refs[r] && !refOrder.includes(r)) refOrder.push(r); });
    const citeN = id => refOrder.indexOf(id) + 1;
    const vLabel = { unsafe: PS.t('unsafe'), dist: PS.t('dist'), pass: PS.t('pass'), fail: PS.t('fail') }[result.verdict];
    const notAsked = result.items.filter(i => i.group === 'history' && !i.ok);
    const mm = result.elapsed != null ? `${Math.floor(result.elapsed / 60)}:${String(result.elapsed % 60).padStart(2, '0')}` : '';

    const rubricHtml = ['history', 'comm', 'clinical'].filter(gk => result.items.some(i => i.group === gk) && result.weights[gk]).map(gk => {
      const g = result.groups[gk];
      return `<h3 style="margin:18px 0 6px">${esc(PS.t('g_' + gk))} <span class="muted small">· ${Math.max(0, g.pts)}/${g.max} · ${esc(PS.t('weighting'))} ${result.weights[gk]}%</span></h3>
        <ul class="rubric">${result.items.filter(i => i.group === gk).map(i => `
          <li data-id="${esc(i.id)}"><span class="${i.ok ? 'ok' : 'no'}" aria-hidden="true">${i.ok ? '✓' : i.deduction ? '−' : '✗'}</span>
          <div>${esc(p(i.label))}${i.self ? ` <span class="chip">${esc(PS.t('selfMarked'))}</span>` : ''}
            ${i.note ? `<div class="small muted">${esc(p(i.note))}</div>` : ''}
            ${i.why ? `<div class="small muted">${esc(p(i.why))}</div>` : ''}
            ${i.kind === 'point' && !i.auto ? `<div class="small muted" style="margin-top:4px">${esc(PS.t('selfCheck'))}</div><div class="selfmark" role="group"><button data-self="1" aria-pressed="${i.self === true}">${esc(PS.t('yes'))}</button><button data-self="0" aria-pressed="${i.self === false}">${esc(PS.t('no'))}</button></div>` : ''}
          </div><span class="pts">${i.pts}/${i.max}</span></li>`).join('')}</ul>`;
    }).join('');

    const explainHtml = (c.explain || []).map(e => `<p>${esc(p(e.t))}${(e.r || []).filter(r => PS.refs[r]).map(r => `<button class="cite" data-ref="${citeN(r)}" aria-label="reference ${citeN(r)}">[${citeN(r)}]</button>`).join('')}</p>`).join('');
    const refsHtml = refOrder.map((id, i) => { const r = PS.refs[id]; return `<li id="fb-ref-${i + 1}">${esc(r.org)}. ${esc(r.title)}${r.year ? ` (${esc(r.year)})` : ''}. <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.url.replace(/^https?:\/\//, '').slice(0, 60))}${r.url.length > 68 ? '…' : ''}</a></li>`; }).join('');
    const transcriptHtml = (result.transcript || []).map(t => `<p class="small"><b>${esc(t.who === 's' ? PS.t('you') : c.person.name)}:</b> ${esc(t.text)}</p>`).join('');

    $('#app').innerHTML = `${PS.app.topbar()}
    <main class="wrap" id="fb">
      <div class="fb-head">
        <div class="ring" aria-label="${esc(PS.t('score'))} ${result.pct}%">
          <svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="60" fill="none" stroke="var(--bg2)" stroke-width="12"/><circle id="fb-arc" cx="70" cy="70" r="60" fill="none" stroke="${result.verdict === 'unsafe' || result.verdict === 'fail' ? 'var(--coral)' : 'var(--teal)'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="377" stroke-dashoffset="377" style="transition:stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)"/></svg>
          <div class="val"><div><span id="fb-num">0</span>%<small>${esc(PS.t('score'))}</small></div></div>
        </div>
        <div>
          <div class="muted small">${esc(PS.t('station'))} ${c.station} · ${esc(PS.t('s' + c.station))}${mm ? ' · ⏱ ' + mm : ''}${result.mode === 'friend' ? ' · ' + esc(PS.t('modeFriend')) : ''}</div>
          <div class="verdict ${result.verdict === 'unsafe' ? 'fail' : result.verdict}" id="fb-verdict">${esc(vLabel)}</div>
          <h2 style="margin-top:6px">${esc(p(c.title))}</h2>
          <p class="small muted" style="margin-top:8px">${esc(PS.t('passMarkNote'))}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn primary" id="fb-again">${esc(PS.t('tryAgain'))}</button>
            <button class="btn" id="fb-next">${esc(PS.t('nextCase'))}</button>
            <button class="btn ghost" id="fb-report">${esc(PS.t('report'))}</button>
          </div>
        </div>
      </div>
      ${c.experimental ? `<div class="banner warn">${esc(PS.t('expWarn'))}</div>` : ''}
      ${result.crit.length ? `<div class="critical" role="alert"><b>${esc(PS.t('criticalT'))}</b><ul style="margin:6px 0">${result.crit.map(x => `<li>${esc(p(x))}</li>`).join('')}</ul><div class="small">${esc(PS.t('criticalNote'))}</div></div>` : ''}
      <div class="fb-grid">
        <div class="grid">
          <section class="card"><h2>${esc(PS.t('rubric'))}</h2>${rubricHtml}</section>
          <section class="card"><h2>${esc(PS.t('modelAnswer'))}</h2><p style="white-space:pre-wrap;margin-top:10px">${esc(p(c.model))}</p></section>
          ${explainHtml ? `<section class="card explain"><h2 style="margin-bottom:10px">${esc(PS.t('explanation'))}</h2>${explainHtml}</section>` : ''}
        </div>
        <div class="grid" style="align-content:start">
          ${result.items.some(i => i.group === 'history') ? `<section class="card"><h3>${esc(PS.t('notAsked'))}</h3>${notAsked.length ? `<ul class="small" style="padding-left:18px;margin:8px 0 0">${notAsked.map(i => `<li>${esc(p(i.label))}</li>`).join('')}</ul>` : `<p class="small muted" style="margin-top:8px">${esc(PS.t('allAsked'))}</p>`}</section>` : ''}
          ${result.unmatched && result.unmatched.length ? `<section class="card"><h3>${esc(PS.t('unmatched'))}</h3><ul class="small" style="padding-left:18px;margin:8px 0">${result.unmatched.map(u => `<li>${esc(u)}</li>`).join('')}</ul><p class="help">${esc(PS.t('unmatchedHelp'))}</p></section>` : ''}
          ${refsHtml ? `<section class="card"><h3>${esc(PS.t('references'))}</h3><ol class="refs" style="margin-top:8px">${refsHtml}</ol></section>` : ''}
          ${transcriptHtml ? `<section class="card"><details><summary style="font-weight:700;cursor:pointer">${esc(PS.t('transcript'))}</summary><div style="margin-top:10px">${transcriptHtml}</div></details></section>` : ''}
        </div>
      </div>
    </main>`;
    PS.app.bindTopbar();
    window.scrollTo(0, 0);

    // animate ring + count-up
    const animate = () => {
      const arc = $('#fb-arc'); if (arc) arc.style.strokeDashoffset = String(377 - 377 * result.pct / 100);
      const num = $('#fb-num'); const t0 = performance.now(), to = result.pct;
      const step = t => { const k = Math.min(1, (t - t0) / 1100); if (num) num.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    requestAnimationFrame(() => requestAnimationFrame(animate));
    setTimeout(() => {
      if (result.verdict === 'unsafe') PS.sound.play('error');
      else if (result.verdict === 'dist') { PS.sound.play('success'); PS.ui.confetti(); }
      else if (result.verdict === 'pass') PS.sound.play('success');
      else PS.sound.play('error');
    }, 900);

    $$('.cite').forEach(b => b.addEventListener('click', () => { const t = $('#fb-ref-' + b.dataset.ref); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.style.background = 'var(--mint)'; setTimeout(() => (t.style.background = ''), 1600); } }));
    $$('.selfmark button').forEach(b => b.addEventListener('click', () => {
      const li = b.closest('li'); const it = result.items.find(i => i.id === li.dataset.id);
      it.self = b.dataset.self === '1'; it.pts = it.self ? it.max : 0; it.ok = it.self;
      $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      $('.pts', li).textContent = `${it.pts}/${it.max}`;
      const mark = li.firstElementChild; mark.className = it.ok ? 'ok' : 'no'; mark.textContent = it.ok ? '✓' : '✗';
      resave(result);
      $('#fb-num').textContent = result.pct; $('#fb-arc').style.strokeDashoffset = String(377 - 377 * result.pct / 100);
      const v = $('#fb-verdict'); v.className = 'verdict ' + (result.verdict === 'unsafe' ? 'fail' : result.verdict); v.textContent = { unsafe: PS.t('unsafe'), dist: PS.t('dist'), pass: PS.t('pass'), fail: PS.t('fail') }[result.verdict];
      PS.sound.play('click');
    }));
    $('#fb-again').addEventListener('click', () => { if (result.mode === 'friend') PS.app.go('friend', { caseId: c.id }); else PS.engine.start(c, { ai: result.ai }); });
    $('#fb-next').addEventListener('click', () => PS.app.go('station', { station: c.station }));
    $('#fb-report').addEventListener('click', () => reportIssue(c));
  }

  function reportIssue(c) {
    const body = document.createElement('div');
    body.innerHTML = `<p class="small muted">${esc(PS.t('reportHelp'))}</p><textarea class="input" id="rep-text" placeholder="${esc(PS.t('reportPh'))}"></textarea>`;
    PS.ui.modal({ title: PS.t('report'), body, actions: [
      { label: PS.t('cancel'), cls: 'ghost' },
      { label: PS.t('copyReport'), cls: 'primary', onClick: () => { PS.ui.copyText(`[PharmSim MY issue] Case ${c.id} (${c.title.en})${c.experimental ? ' [experimental]' : ''}${c.remix ? ' [remix]' : ''}\nUI: ${PS.i18n.lang}\n\n${$('#rep-text', body).value}`); } }
    ] });
  }

  PS.scoring = { evaluate, detectItems, studentText, compute, finalize, showFeedback, WEIGHTS, PASS, DIST, topicLabel };
})(window.PS);
