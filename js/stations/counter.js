/* Station 3: first-person community pharmacy counter. Customer in front; turn around to the shelf; pick into the tray. */
(function (PS) {
  const L = (en, ms, zh) => ({ en, ms, zh });
  const { esc, $, $$ } = PS.ui;
  const p = o => PS.pick(o);
  const DECS = ['supply', 'supply_refer', 'refer', 'no_supply'];
  const prod = id => PS.products.find(x => x.id === id);

  function mountStage(stage, run) {
    const front = document.createElement('div');
    front.className = 'cview front';
    front.style.cssText = 'display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:var(--bg)';
    while (stage.firstChild) front.appendChild(stage.firstChild);
    const scene = $('.scene', front);
    scene.insertAdjacentHTML('beforeend', `<div class="counter-top" aria-hidden="true"></div>
      <button class="btn primary" id="c-turn" style="position:absolute;right:12px;bottom:10px;z-index:3;min-height:40px">↻ ${esc(PS.t('toShelf'))} <span class="chip" id="c-count" style="background:#fff;color:var(--teal)">0</span></button>`);
    const back = document.createElement('div');
    back.className = 'cview back';
    back.setAttribute('aria-hidden', 'true');
    back.innerHTML = `<div class="shelf-view">
      <div class="shelf-head">
        <button class="btn" id="c-back">↺ ${esc(PS.t('toCustomer'))}</button>
        <input class="input" id="c-search" type="search" placeholder="${esc(PS.t('searchShelf'))}" aria-label="${esc(PS.t('searchShelf'))}">
        <span class="help">${esc(PS.t('noBrandNote'))}</span>
      </div>
      <div class="shelves" id="c-shelves">${PS.shelves.map(sh => `<div class="shelf-group" data-shelf="${sh.id}"><h5>${esc(p(sh.name))}</h5><div class="shelf">${PS.products.filter(x => x.shelf === sh.id).map(x => `
        <button class="prod" data-id="${x.id}" data-name="${esc(x.name.toLowerCase())}" aria-label="${esc(x.name)}">${PS.productArt(x)}<span>${esc(x.name)}</span></button>`).join('')}</div></div>`).join('')}</div>
      <div class="tray" id="c-tray" aria-label="${esc(PS.t('tray'))}"></div>
    </div>`;
    const wrap = document.createElement('div'); wrap.className = 'counter-wrap';
    wrap.append(front, back);
    stage.appendChild(wrap);
    stage.style.gridTemplateRows = 'minmax(0,1fr)';
    const turn = to => {
      const toShelf = to === undefined ? !wrap.classList.contains('turned') : to;
      wrap.classList.toggle('turned', toShelf);
      back.setAttribute('aria-hidden', String(!toShelf)); front.setAttribute('aria-hidden', String(toShelf));
      PS.sound.play('whoosh');
      setTimeout(() => { const f = toShelf ? $('#c-search') : $('#r-input'); f && f.focus({ preventScroll: true }); }, 450);
    };
    run.turnCounter = turn;
    $('#c-turn').addEventListener('click', () => turn(true));
    $('#c-back').addEventListener('click', () => turn(false));
    $('#c-search').addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      $$('.prod', back).forEach(b => { b.hidden = q && !b.dataset.name.includes(q); });
      $$('.shelf-group', back).forEach(s => { s.hidden = q && !$$('.prod', s).some(b => !b.hidden); });
    });
    $$('.prod', back).forEach(b => b.addEventListener('click', () => zoom(run, b.dataset.id)));
    refresh(run);
  }

  function zoom(run, id) {
    const x = prod(id); const inTray = run.tray.includes(id);
    PS.sound.play('click');
    PS.ui.modal({
      title: x.name,
      body: `<div style="display:grid;grid-template-columns:auto minmax(0,1fr);gap:18px;align-items:center">
        <div style="background:var(--bg2);border-radius:16px;padding:12px">${PS.productArt(x, 144, 168)}</div>
        <div><p style="font-size:20px;font-weight:800;margin-bottom:6px">${esc(x.name)}</p>
        ${inTray ? `<span class="chip teal">${esc(PS.t('inTray'))}</span>` : ''}
        <p class="help" style="margin-top:10px">${esc(PS.t('noBrandNote'))}</p></div></div>`,
      actions: [
        { label: PS.t('close'), cls: 'ghost' },
        inTray ? { label: PS.t('removeTray'), cls: 'danger', onClick: () => { remove(run, id); } }
          : { label: PS.t('addTray'), cls: 'primary', onClick: () => { run.tray.push(id); PS.sound.play('beep'); refresh(run, id); } }
      ]
    });
  }

  function remove(run, id) { run.tray = run.tray.filter(t => t !== id); PS.sound.play('pop'); refresh(run); }

  function refresh(run, added) {
    const tray = $('#c-tray');
    if (tray) {
      tray.innerHTML = `<b class="small" style="margin-right:4px">${esc(PS.t('tray'))}:</b>` + (run.tray.length ? run.tray.map(id => `<span class="tray-item" ${id === added ? '' : 'style="animation:none"'}>${esc(prod(id).name)}<button aria-label="${esc(PS.t('removeTray'))}" data-rm="${id}">✕</button></span>`).join('') : `<span class="help">${esc(PS.t('trayEmpty'))}</span>`);
      $$('[data-rm]', tray).forEach(b => b.addEventListener('click', () => remove(run, b.dataset.rm)));
    }
    $$('.prod').forEach(b => b.classList.toggle('in', run.tray.includes(b.dataset.id)));
    const cnt = $('#c-count'); if (cnt) cnt.textContent = run.tray.length;
    const list = $('#c-answer-tray'); if (list) list.innerHTML = trayList(run);
  }

  const trayList = run => run.tray.length ? `<ul style="margin:0;padding-left:18px">${run.tray.map(id => `<li>${esc(prod(id).name)}</li>`).join('')}</ul>` : `<p class="help">${esc(PS.t('trayEmpty'))}</p>`;

  function renderAnswer(el, run) {
    const a = run.answer, c = run.case;
    if (a.decision === undefined) { a.decision = ''; a.counsel = ''; }
    el.innerHTML = `${c.answer.help ? `<p class="help">${esc(p(c.answer.help))}</p>` : ''}
      <h3 style="margin:6px 0 10px">${esc(PS.t('decision'))}</h3>
      <div role="radiogroup">${DECS.map(d => `<label class="choice ${a.decision === d ? 'sel' : ''}"><input type="radio" name="c-dec" value="${d}" ${a.decision === d ? 'checked' : ''}> <span>${esc(PS.t('dec_' + d))}</span></label>`).join('')}</div>
      <h3 style="margin:18px 0 8px">${esc(PS.t('productsSupplied'))}</h3>
      <div id="c-answer-tray">${trayList(run)}</div>
      <button class="btn" id="c-goshelf" style="margin-top:8px">↻ ${esc(PS.t('toShelf'))}</button>
      <div class="field" style="margin-top:18px"><label for="c-counsel">${esc(PS.t('counsel'))}</label><textarea class="input" id="c-counsel" style="min-height:160px" placeholder="${esc(PS.t('counselPh'))}">${esc(a.counsel)}</textarea></div>`;
    $$('input[name=c-dec]', el).forEach(r => r.addEventListener('change', () => {
      a.decision = r.value; $$('.choice', el).forEach(ch => ch.classList.toggle('sel', $('input', ch).checked)); PS.sound.play('click');
    }));
    $('#c-counsel', el).addEventListener('input', e => { a.counsel = e.target.value; });
    $('#c-goshelf', el).addEventListener('click', () => { const s = $('#r-side'); s && s.classList.remove('open'); run.turnCounter && run.turnCounter(true); });
  }

  const decLabel = d => PS.i18n.S['dec_' + d];
  const namesOf = ids => ids.map(id => prod(id) ? prod(id).name : id);
  const orL = list => ({ en: list.join(' or '), ms: list.join(' atau '), zh: list.join(' 或 ') });

  function bestDecs(k) { const mx = Math.max(...Object.values(k.decisions)); return Object.keys(k.decisions).filter(d => k.decisions[d] === mx); }

  function score(run) {
    const c = run.case, k = c.answer, a = run.answer, items = [], crit = [];
    const mx = Math.max(...Object.values(k.decisions));
    const best = bestDecs(k).map(decLabel);
    const d = a.decision;
    items.push({ id: 'decision', kind: 'action', group: 'clinical', max: mx, pts: d ? (k.decisions[d] || 0) : 0, ok: !!d && k.decisions[d] === mx,
      label: { en: 'Appropriate decision: ' + best.map(x => x.en).join(' / '), ms: 'Keputusan wajar: ' + best.map(x => x.ms).join(' / '), zh: '恰当决定：' + best.map(x => x.zh).join(' / ') },
      note: d ? { en: 'Your decision: ' + decLabel(d).en, ms: 'Keputusan anda: ' + decLabel(d).ms, zh: '你的决定：' + decLabel(d).zh } : PS.i18n.S.noDecision });
    if (d && (k.criticalDecisions || []).includes(d)) crit.push(k.criticalLabel);
    (k.requiredAny || []).forEach((g, i) => {
      const ok = g.some(id => run.tray.includes(id));
      const nm = orL(namesOf(g));
      items.push({ id: 'req' + i, kind: 'action', group: 'clinical', max: k.requiredPts || 1, pts: ok ? (k.requiredPts || 1) : 0, ok,
        label: { en: 'Supplied a suitable product: ' + nm.en, ms: 'Membekal produk yang sesuai: ' + nm.ms, zh: '供应合适产品：' + nm.zh } });
    });
    (k.forbidden || []).forEach((f, i) => {
      const hit = f.ids.filter(id => run.tray.includes(id));
      if (!hit.length) return;
      if (f.critical) crit.push(f.label);
      else items.push({ id: 'forb' + i, kind: 'action', group: 'clinical', max: 0, pts: f.pts || -1, ok: false, deduction: true, label: f.label, note: { en: namesOf(hit).join(', '), ms: namesOf(hit).join(', '), zh: namesOf(hit).join('、') } });
    });
    PS.scoring.detectItems(k.points, PS.scoring.studentText(run, a.counsel), items);
    return { items, crit };
  }

  function markerItems(c) {
    const k = c.answer;
    const best = bestDecs(k).map(decLabel);
    const it = [{ id: 'decision', max: Math.max(...Object.values(k.decisions)), label: { en: 'Decision: ' + best.map(x => x.en).join(' / '), ms: 'Keputusan: ' + best.map(x => x.ms).join(' / '), zh: '决定：' + best.map(x => x.zh).join(' / ') },
      criticalIfChecked: (k.criticalDecisions || []).length ? { label: k.criticalLabel } : null }];
    (k.requiredAny || []).forEach((g, i) => { const nm = orL(namesOf(g)); it.push({ id: 'req' + i, max: k.requiredPts || 1, label: { en: 'Supplied: ' + nm.en, ms: 'Membekal: ' + nm.ms, zh: '供应：' + nm.zh } }); });
    k.points.forEach(pt => it.push({ id: pt.id, max: pt.pts, label: pt.label }));
    return it.concat((k.forbidden || []).filter(f => f.critical).map((f, i) => ({ id: 'forbc' + i, critical: true, label: f.label })));
  }

  PS.stations = PS.stations || {};
  PS.stations[3] = { mountStage, renderAnswer, score, markerItems, comm: ['greet', 'closing'] };
})(window.PS);
