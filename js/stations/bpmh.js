/* Station 1 answer panel + marking: BPMH table */
(function (PS) {
  const L = (en, ms, zh) => ({ en, ms, zh });
  const esc = s => PS.ui.esc(s);
  const FREQ = ['', 'OD', 'OM', 'ON', 'BD', 'TDS', 'QID', 'PRN', 'Weekly', 'Other'];
  const ROUTE = ['PO', 'Inhaled', 'SC', 'IV', 'Topical', 'PV', 'Other'];
  const STATUS = {
    taking: L('Taking as recorded', 'Diambil seperti rekod', '按记录服用'),
    different: L('Taking differently from record', 'Diambil berbeza dari rekod', '与记录不同'),
    stopped: L('Not taking / stopped', 'Tidak diambil / berhenti', '未服用／已停'),
    new: L('Not in records (OTC / herbal / other prescriber)', 'Tiada dalam rekod (OTC / herba / preskriber lain)', '记录中没有（非处方／草药／其他医生）')
  };
  const T = {
    meds: L('Medication list', 'Senarai ubat', '用药清单'),
    drug: L('Medicine', 'Ubat', '药名'), dose: L('Dose / strength', 'Dos / kekuatan', '剂量／规格'), freq: L('Frequency', 'Kekerapan', '频率'), route: L('Route', 'Laluan', '途径'),
    ind: L('Indication', 'Indikasi', '适应症'), status: L('Status vs records', 'Status berbanding rekod', '与记录对比'), note: L('Notes (last dose, how taken…)', 'Nota (dos terakhir, cara ambil…)', '备注（最后一次、服用方式…）'),
    add: L('+ Add medicine', '+ Tambah ubat', '+ 添加药物'), allergy: L('Allergies / adverse drug reactions', 'Alahan / reaksi ubat', '过敏／药物不良反应'),
    nkda: L('No known drug allergy', 'Tiada alahan ubat diketahui', '无已知药物过敏'), hasA: L('Has drug allergy', 'Ada alahan ubat', '有药物过敏'),
    aDrug: L('Drug and reaction', 'Ubat dan reaksi', '药物及反应'), flag: L('Issues to flag to the medical team', 'Isu untuk dimaklumkan kepada pasukan perubatan', '需告知医疗团队的问题'),
    rem: L('Remove', 'Buang', '删除'), help: L('Document every medicine the patient actually takes, including OTC, supplements and herbal products.', 'Dokumentasikan setiap ubat yang benar-benar diambil, termasuk OTC, suplemen dan herba.', '记录病人实际使用的所有药物，包括非处方药、保健品和草药。')
  };
  const p = o => PS.pick(o);

  function blankRow() { return { drug: '', dose: '', freq: '', route: 'PO', ind: '', status: '', note: '' }; }

  function renderAnswer(el, run) {
    const a = run.answer;
    if (!a.rows) { a.rows = [blankRow()]; a.allergy = { state: '', text: '' }; a.flag = ''; }
    const draw = () => {
      el.innerHTML = `
        <p class="help">${esc(p(T.help))}</p>
        <h3 style="margin:8px 0 10px">${esc(p(T.meds))}</h3>
        <div class="medrows">${a.rows.map((r, i) => `
          <div class="medrow" data-i="${i}">
            <div class="field w2"><label for="m-drug-${i}">${esc(p(T.drug))}</label><input class="input" id="m-drug-${i}" data-k="drug" value="${esc(r.drug)}" autocomplete="off"></div>
            <div class="field"><label for="m-dose-${i}">${esc(p(T.dose))}</label><input class="input" id="m-dose-${i}" data-k="dose" value="${esc(r.dose)}"></div>
            <div class="field"><label for="m-freq-${i}">${esc(p(T.freq))}</label><select class="input" id="m-freq-${i}" data-k="freq">${FREQ.map(f => `<option ${f === r.freq ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
            <div class="field"><label for="m-route-${i}">${esc(p(T.route))}</label><select class="input" id="m-route-${i}" data-k="route">${ROUTE.map(f => `<option ${f === r.route ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
            <div class="field"><label for="m-ind-${i}">${esc(p(T.ind))}</label><input class="input" id="m-ind-${i}" data-k="ind" value="${esc(r.ind)}"></div>
            <button class="icon-btn" data-del="${i}" aria-label="${esc(p(T.rem))}" title="${esc(p(T.rem))}">✕</button>
            <div class="field w2" style="grid-column:1/4"><label for="m-status-${i}">${esc(p(T.status))}</label><select class="input" id="m-status-${i}" data-k="status"><option value=""></option>${Object.keys(STATUS).map(k => `<option value="${k}" ${k === r.status ? 'selected' : ''}>${esc(p(STATUS[k]))}</option>`).join('')}</select></div>
            <div class="field" style="grid-column:4/-1"><label for="m-note-${i}">${esc(p(T.note))}</label><input class="input" id="m-note-${i}" data-k="note" value="${esc(r.note)}"></div>
          </div>`).join('')}</div>
        <button class="btn" id="m-add" style="margin-top:10px">${esc(p(T.add))}</button>
        <h3 style="margin:22px 0 10px">${esc(p(T.allergy))}</h3>
        <label class="choice ${a.allergy.state === 'none' ? 'sel' : ''}"><input type="radio" name="alg" value="none" ${a.allergy.state === 'none' ? 'checked' : ''}> ${esc(p(T.nkda))}</label>
        <label class="choice ${a.allergy.state === 'has' ? 'sel' : ''}"><input type="radio" name="alg" value="has" ${a.allergy.state === 'has' ? 'checked' : ''}> ${esc(p(T.hasA))}</label>
        <div class="field" ${a.allergy.state === 'has' ? '' : 'hidden'}><label for="alg-text">${esc(p(T.aDrug))}</label><input class="input" id="alg-text" value="${esc(a.allergy.text)}"></div>
        <div class="field" style="margin-top:14px"><label for="flag">${esc(p(T.flag))}</label><textarea class="input" id="flag">${esc(a.flag)}</textarea></div>`;
      PS.ui.$$('.medrow', el).forEach(row => {
        const i = +row.dataset.i;
        PS.ui.$$('[data-k]', row).forEach(inp => inp.addEventListener('input', () => { a.rows[i][inp.dataset.k] = inp.value; }));
        PS.ui.$$('select[data-k]', row).forEach(inp => inp.addEventListener('change', () => { a.rows[i][inp.dataset.k] = inp.value; }));
      });
      PS.ui.$$('[data-del]', el).forEach(b => b.addEventListener('click', () => { a.rows.splice(+b.dataset.del, 1); if (!a.rows.length) a.rows.push(blankRow()); draw(); }));
      PS.ui.$('#m-add', el).addEventListener('click', () => { a.rows.push(blankRow()); draw(); PS.sound.play('click'); const last = PS.ui.$(`#m-drug-${a.rows.length - 1}`, el); last && last.focus(); });
      PS.ui.$$('input[name=alg]', el).forEach(r => r.addEventListener('change', () => { a.allergy.state = r.value; draw(); }));
      const at = PS.ui.$('#alg-text', el); at && at.addEventListener('input', () => { a.allergy.text = at.value; });
      PS.ui.$('#flag', el).addEventListener('input', e => { a.flag = e.target.value; });
    };
    draw();
  }

  const norm = s => String(s || '').toLowerCase();
  const nums = s => (String(s || '').match(/\d+(\.\d+)?/g) || []).map(Number);
  const freqEq = (a, b) => a === b || (['OD', 'OM'].includes(a) && ['OD', 'OM'].includes(b));

  function score(run) {
    const c = run.case, a = run.answer, items = [], crit = [];
    (c.answer.meds || []).forEach(m => {
      if (m.optional) return;
      const row = (a.rows || []).find(r => m.names.some(n => norm(r.drug).includes(norm(n))));
      let got = 0, max = 3, notes = [];
      if (row) {
        got += 1;
        const doseOk = !m.dose || nums(row.dose).some(x => m.dose.includes(x));
        if (doseOk) got += 1; else notes.push(L('dose', 'dos', '剂量'));
        if (freqEq(row.freq, m.freq)) got += 1; else notes.push(L('frequency', 'kekerapan', '频率'));
      }
      if (m.status !== 'taking') { max += 1; if (row && row.status === m.status) got += 1; else notes.push(L('discrepancy not flagged', 'percanggahan tidak ditanda', '未标注不一致')); }
      const name = m.names[0].replace(/^./, ch => ch.toUpperCase());
      items.push({ id: 'med-' + m.key, kind: 'action', group: 'clinical', max, pts: got, ok: got === max,
        label: L(`${name}: recorded correctly${m.status !== 'taking' ? ' and flagged as "' + STATUS[m.status].en + '"' : ''}`,
          `${name}: direkod dengan betul${m.status !== 'taking' ? ' dan ditanda "' + STATUS[m.status].ms + '"' : ''}`,
          `${name}：正确记录${m.status !== 'taking' ? '并标注为“' + STATUS[m.status].zh + '”' : ''}`),
        note: !row ? L('Not documented', 'Tidak didokumentasikan', '未记录') : (notes.length ? { en: 'Check: ' + notes.map(x => x.en).join(', '), ms: 'Semak: ' + notes.map(x => x.ms).join(', '), zh: '请检查：' + notes.map(x => x.zh).join('、') } : null),
        why: m.why || null });
    });
    const al = c.answer.allergy;
    if (al.has) {
      const ok = a.allergy && a.allergy.state === 'has' && al.names.some(n => norm(a.allergy.text).includes(norm(n)));
      items.push({ id: 'allergy-doc', kind: 'action', group: 'clinical', max: 2, pts: ok ? 2 : 0, ok, label: L('Allergy documented with the drug and reaction', 'Alahan didokumentasikan dengan ubat dan reaksi', '记录过敏药物及反应'), critical: !ok });
      if (!ok) crit.push(L('A drug allergy reported by the patient was not documented', 'Alahan ubat yang dilaporkan pesakit tidak didokumentasikan', '病人报告的药物过敏未被记录'));
    } else {
      const ok = a.allergy && a.allergy.state === 'none';
      items.push({ id: 'allergy-doc', kind: 'action', group: 'clinical', max: 1, pts: ok ? 1 : 0, ok, label: L('Allergy status documented (no known drug allergy)', 'Status alahan didokumentasikan (tiada alahan)', '记录过敏状态（无已知药物过敏）') });
    }
    return { items, crit };
  }

  function markerItems(c) {
    const it = (c.answer.meds || []).filter(m => !m.optional).map(m => ({ id: 'med-' + m.key, max: m.status !== 'taking' ? 4 : 3,
      label: L(`Recorded ${m.names[0]} correctly${m.dose ? ' (' + m.dose[0] + ')' : ''}, ${m.freq}${m.status !== 'taking' ? ', flagged: ' + STATUS[m.status].en : ''}`,
        `Rekod ${m.names[0]} dengan betul${m.dose ? ' (' + m.dose[0] + ')' : ''}, ${m.freq}${m.status !== 'taking' ? ', ditanda: ' + STATUS[m.status].ms : ''}`,
        `正确记录${m.names[0]}${m.dose ? '（' + m.dose[0] + '）' : ''}，${m.freq}${m.status !== 'taking' ? '，标注：' + STATUS[m.status].zh : ''}`) }));
    const al = c.answer.allergy;
    it.push({ id: 'allergy-doc', max: al.has ? 2 : 1, label: al.has ? L('Documented allergy: ' + al.names[0], 'Dokumentasi alahan: ' + al.names[0], '记录过敏：' + al.names[0]) : L('Documented: no known drug allergy', 'Dokumentasi: tiada alahan', '记录：无已知药物过敏'),
      criticalIfMissed: al.has ? L('A drug allergy reported by the patient was not documented', 'Alahan ubat tidak didokumentasikan', '药物过敏未被记录') : null });
    return it;
  }

  PS.stations = PS.stations || {};
  PS.stations[1] = { renderAnswer, score, markerItems, comm: ['greet', 'identity', 'consent', 'closing'] };
})(window.PS);
