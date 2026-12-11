/* Station 4: doctor's query on ONE regimen. Decision + reply. */
(function (PS) {
  const { esc, $, $$ } = PS.ui;
  const p = o => PS.pick(o);
  const DECS = ['safe', 'modify', 'unsafe'];
  const decLabel = d => PS.i18n.S['dec_' + d];

  function renderAnswer(el, run) {
    const a = run.answer;
    if (a.decision === undefined) { a.decision = ''; a.reply = ''; }
    el.innerHTML = `<h3 style="margin:0 0 10px">${esc(PS.t('decision'))}</h3>
      <div role="radiogroup">${DECS.map(d => `<label class="choice ${a.decision === d ? 'sel' : ''}"><input type="radio" name="d-dec" value="${d}" ${a.decision === d ? 'checked' : ''}> <span>${esc(PS.t('dec_' + d))}</span></label>`).join('')}</div>
      <div class="field" style="margin-top:16px"><label for="d-reply">${esc(PS.t('replyDoc'))}</label><textarea class="input" id="d-reply" style="min-height:200px" placeholder="${esc(PS.t('replyDocPh'))}">${esc(a.reply)}</textarea></div>`;
    $$('input[name=d-dec]', el).forEach(r => r.addEventListener('change', () => {
      a.decision = r.value; $$('.choice', el).forEach(ch => ch.classList.toggle('sel', $('input', ch).checked)); PS.sound.play('click');
    }));
    $('#d-reply', el).addEventListener('input', e => { a.reply = e.target.value; });
  }

  function best(k) { const mx = Math.max(...Object.values(k.decisions)); return Object.keys(k.decisions).filter(d => k.decisions[d] === mx).map(decLabel); }

  function score(run) {
    const k = run.case.answer, a = run.answer, items = [], crit = [];
    const mx = Math.max(...Object.values(k.decisions)), b = best(k), d = a.decision;
    items.push({ id: 'decision', kind: 'action', group: 'clinical', max: mx, pts: d ? (k.decisions[d] || 0) : 0, ok: !!d && k.decisions[d] === mx,
      label: { en: 'Appropriate decision: ' + b.map(x => x.en).join(' / '), ms: 'Keputusan wajar: ' + b.map(x => x.ms).join(' / '), zh: '恰当决定：' + b.map(x => x.zh).join(' / ') },
      note: d ? { en: 'Your decision: ' + decLabel(d).en, ms: 'Keputusan anda: ' + decLabel(d).ms, zh: '你的决定：' + decLabel(d).zh } : PS.i18n.S.noDecision });
    if (d && (k.criticalDecisions || []).includes(d)) crit.push(k.criticalLabel);
    PS.scoring.detectItems(k.points, PS.scoring.studentText(run, a.reply), items);
    return { items, crit };
  }

  function markerItems(c) {
    const k = c.answer, b = best(k);
    return [{ id: 'decision', max: Math.max(...Object.values(k.decisions)), label: { en: 'Decision: ' + b.map(x => x.en).join(' / '), ms: 'Keputusan: ' + b.map(x => x.ms).join(' / '), zh: '决定：' + b.map(x => x.zh).join(' / ') },
      criticalIfChecked: (k.criticalDecisions || []).length ? { label: k.criticalLabel } : null }]
      .concat(k.points.map(pt => ({ id: pt.id, max: pt.pts, label: pt.label })));
  }

  PS.stations = PS.stations || {};
  PS.stations[4] = { renderAnswer, score, markerItems, comm: ['greet'] };
})(window.PS);
