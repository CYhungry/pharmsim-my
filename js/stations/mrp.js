/* Station 2 answer panel + marking: one MRP, PCNE-style category, SBAR */
(function (PS) {
  const L = (en, ms, zh) => ({ en, ms, zh });
  const esc = s => PS.ui.esc(s), p = o => PS.pick(o);
  const CATS = {
    effect: L('Treatment not effective / not optimal', 'Rawatan tidak berkesan / tidak optimum', '治疗无效／非最佳'),
    adr: L('Adverse drug event (possibly) occurring', 'Kesan buruk ubat (mungkin) berlaku', '（可能）发生药物不良事件'),
    interaction: L('Drug–drug interaction', 'Interaksi ubat–ubat', '药物相互作用'),
    contra: L('Inappropriate drug for this patient (contraindication)', 'Ubat tidak sesuai untuk pesakit (kontraindikasi)', '药物不适合此病人（禁忌）'),
    dosehigh: L('Dose too high', 'Dos terlalu tinggi', '剂量过高'),
    doselow: L('Dose too low', 'Dos terlalu rendah', '剂量过低'),
    untreated: L('Untreated indication', 'Indikasi tidak dirawat', '未治疗的适应症'),
    adherence: L('Patient adherence problem', 'Masalah kepatuhan pesakit', '病人依从性问题'),
    monitoring: L('Inadequate monitoring', 'Pemantauan tidak mencukupi', '监测不足')
  };
  const T = {
    drug: L('Drug most involved in the MRP', 'Ubat yang paling terlibat dalam MRP', '与用药问题最相关的药物'),
    cat: L('Type of problem (PCNE-style)', 'Jenis masalah (gaya PCNE)', '问题类型（PCNE式）'),
    sbar: L('Recommendation to the medical team (SBAR)', 'Cadangan kepada pasukan perubatan (SBAR)', '给医疗团队的建议（SBAR）'),
    pick: L('Select…', 'Pilih…', '请选择…'),
    help: L('Identify ONE key problem. Write as you would document or say it to the doctor.', 'Kenal pasti SATU masalah utama. Tulis seperti anda dokumentasikan atau sampaikan kepada doktor.', '找出一个关键问题，按你会记录或告诉医生的方式书写。')
  };

  function renderAnswer(el, run) {
    const a = run.answer, c = run.case;
    if (a.sbar == null) { a.drug = ''; a.cat = ''; a.sbar = 'S: \nB: \nA: \nR: '; }
    el.innerHTML = `<p class="help">${esc(p(T.help))}</p>
      <div class="field"><label for="mrp-drug">${esc(p(T.drug))}</label><select class="input" id="mrp-drug"><option value="">${esc(p(T.pick))}</option>${c.answer.drugs.map(d => `<option ${d === a.drug ? 'selected' : ''}>${esc(d)}</option>`).join('')}</select></div>
      <div class="field"><label for="mrp-cat">${esc(p(T.cat))}</label><select class="input" id="mrp-cat"><option value="">${esc(p(T.pick))}</option>${Object.keys(CATS).map(k => `<option value="${k}" ${k === a.cat ? 'selected' : ''}>${esc(p(CATS[k]))}</option>`).join('')}</select></div>
      <div class="field"><label for="mrp-sbar">${esc(p(T.sbar))}</label><textarea class="input" id="mrp-sbar" style="min-height:220px">${esc(a.sbar)}</textarea></div>`;
    PS.ui.$('#mrp-drug', el).addEventListener('change', e => { a.drug = e.target.value; });
    PS.ui.$('#mrp-cat', el).addEventListener('change', e => { a.cat = e.target.value; });
    PS.ui.$('#mrp-sbar', el).addEventListener('input', e => { a.sbar = e.target.value; });
  }

  function score(run) {
    const c = run.case, a = run.answer, k = c.answer, items = [];
    const targets = [].concat(k.target);
    let dpts = 0;
    if (a.drug === targets[0]) dpts = 3; else if (targets.includes(a.drug)) dpts = k.targetEqual ? 3 : 2;
    items.push({ id: 'drug', kind: 'action', group: 'clinical', max: 3, pts: dpts, ok: dpts === 3, label: L('Identified the drug involved: ' + targets.join(' / '), 'Kenal pasti ubat terlibat: ' + targets.join(' / '), '找出相关药物：' + targets.join(' / ')) });
    let cpts = k.category.includes(a.cat) ? 2 : (k.acceptCategory || []).includes(a.cat) ? 1 : 0;
    items.push({ id: 'cat', kind: 'action', group: 'clinical', max: 2, pts: cpts, ok: cpts === 2, label: L('Classified the problem: ' + CATS[k.category[0]].en, 'Klasifikasi masalah: ' + CATS[k.category[0]].ms, '问题分类：' + CATS[k.category[0]].zh) });
    PS.scoring.detectItems(k.points, a.sbar || '', items);
    return { items, crit: [] };
  }

  function markerItems(c) {
    const k = c.answer;
    return [{ id: 'drug', max: 3, label: L('Identified the drug involved: ' + [].concat(k.target).join(' / '), 'Kenal pasti ubat: ' + [].concat(k.target).join(' / '), '找出相关药物：' + [].concat(k.target).join(' / ')) },
      { id: 'cat', max: 2, label: L('Problem type: ' + CATS[k.category[0]].en, 'Jenis masalah: ' + CATS[k.category[0]].ms, '问题类型：' + CATS[k.category[0]].zh) }]
      .concat(k.points.map(pt => ({ id: pt.id, max: pt.pts, label: pt.label })));
  }

  PS.stations = PS.stations || {};
  PS.stations[2] = { renderAnswer, score, markerItems, comm: ['greet', 'identity', 'consent'], CATS };
})(window.PS);
