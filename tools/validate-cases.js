#!/usr/bin/env node
/* Validates every case file: schema, all 3 languages, ≥2 references that exist, topic ids, product ids, regex,
   variety rules, and that each model answer is recognised by its own auto-marking patterns.
   Also runs a matcher phrasing test. Usage: node tools/validate-cases.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {}, console, document: { documentElement: {} }, matchMedia: () => ({ matches: false }) };
ctx.window = ctx; vm.createContext(ctx);
['js/i18n.js', 'js/topics.js', 'js/matcher.js', 'cases/refs.js', 'cases/products.js', 'cases/s1-bpmh.js', 'cases/s2-mrp.js', 'cases/s3-community.js', 'cases/s4-doctor.js']
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const PS = ctx.PS;
let errors = 0, warns = 0;
const err = (id, m) => { errors++; console.log(`  ✗ [${id}] ${m}`); };
const warn = (id, m) => { warns++; console.log(`  ! [${id}] ${m}`); };
const L3 = o => o && ['en', 'ms', 'zh'].every(l => typeof o[l] === 'string' && o[l].trim().length);
const rxOk = pats => (pats || []).every(([s, w]) => { try { new RegExp(s, 'i'); return typeof w === 'number'; } catch (e) { return false; } });

console.log(`Cases: ${PS.cases.length}`);
const ids = new Set();
PS.cases.forEach(c => {
  const id = c.id || '?';
  if (ids.has(id)) err(id, 'duplicate id'); ids.add(id);
  if (![1, 2, 3, 4].includes(c.station)) err(id, 'bad station');
  ['title', 'brief', 'opening', 'model', 'setting'].forEach(k => { if (!L3(c[k])) err(id, `${k} missing a language`); });
  const ps = c.person || {};
  if (!ps.name || !['en', 'ms', 'zh'].includes(ps.lang) || !['M', 'F'].includes(ps.sex) || typeof ps.age !== 'number' || !ps.look) err(id, 'person incomplete');
  ['persona', 'accent'].forEach(k => { if (!L3(ps[k])) err(id, `person.${k} missing a language`); });
  if (!['patient', 'carer', 'doctor'].includes(c.role)) err(id, 'bad role');
  (c.topics || []).forEach((t, i) => {
    if (!PS.topics[t.id]) err(id, `topic ${t.id} not in bank`);
    if (!L3(t.r)) err(id, `topic ${t.id}#${i} reply missing a language`);
    if (t.p && !rxOk(t.p)) err(id, `topic ${t.id} bad regex`);
  });
  if (!(c.topics || []).some(t => t.key) && c.station !== 2) warn(id, 'no key topics');
  if (!(c.refs || []).length || c.refs.length < 2) err(id, 'fewer than 2 references');
  (c.refs || []).forEach(r => { if (!PS.refs[r]) err(id, `unknown ref ${r}`); });
  if (!(c.explain || []).length) err(id, 'no explanation');
  (c.explain || []).forEach(e => { if (!L3(e.t)) err(id, 'explain text missing a language'); if (!(e.r || []).length) err(id, 'explain point without citation'); (e.r || []).forEach(r => { if (!PS.refs[r]) err(id, `explain cites unknown ref ${r}`); }); });
  (c.docs || []).forEach(d => { if (!L3(d.title)) err(id, 'doc title missing a language'); if (!['table', 'labs', 'text'].includes(d.kind)) err(id, 'bad doc kind'); if (d.kind === 'text' && !L3(d.text)) err(id, 'doc text missing a language'); if (d.note && !L3(d.note)) err(id, 'doc note missing a language'); });
  const a = c.answer || {};
  const pts = list => (list || []).forEach(pt => { if (!pt.id || typeof pt.pts !== 'number' || !L3(pt.label) || !rxOk(pt.p)) err(id, `point ${pt.id} invalid`); });
  if (c.station === 1) {
    if (!(a.meds || []).length) err(id, 'no meds');
    (a.meds || []).forEach(m => { if (!m.key || !(m.names || []).length || !['taking', 'different', 'stopped', 'new'].includes(m.status)) err(id, `med ${m.key} invalid`); if (m.why && !L3(m.why)) err(id, `med ${m.key} why missing a language`); });
    if (!a.allergy || typeof a.allergy.has !== 'boolean') err(id, 'allergy missing');
  }
  if (c.station === 2) {
    [].concat(a.target).forEach(t => { if (!(a.drugs || []).includes(t)) err(id, `target ${t} not in drugs list`); });
    if (!(a.category || []).length) err(id, 'no category');
    pts(a.points);
  }
  if (c.station === 3 || c.station === 4) {
    const allowed = c.station === 3 ? ['supply', 'supply_refer', 'refer', 'no_supply'] : ['safe', 'modify', 'unsafe'];
    if (!a.decisions || !Object.keys(a.decisions).every(k => allowed.includes(k))) err(id, 'bad decisions');
    (a.criticalDecisions || []).forEach(d => { if (!allowed.includes(d)) err(id, 'bad critical decision'); });
    if ((a.criticalDecisions || []).length && !L3(a.criticalLabel)) err(id, 'criticalLabel missing a language');
    pts(a.points);
  }
  if (c.station === 3) {
    const pid = new Set(PS.products.map(x => x.id));
    (a.requiredAny || []).flat().forEach(x => { if (!pid.has(x)) err(id, `unknown product ${x}`); });
    (a.forbidden || []).forEach(f => { f.ids.forEach(x => { if (!pid.has(x)) err(id, `unknown product ${x}`); }); if (!L3(f.label)) err(id, 'forbidden label missing a language'); });
    (a.requiredAny || []).flat().forEach(x => (a.forbidden || []).forEach(f => { if (f.ids.includes(x)) err(id, `product ${x} both required and forbidden`); }));
  }
  // model answer must be recognised by its own marking patterns, in every language
  if (a.points) ['en', 'ms', 'zh'].forEach(l => {
    const miss = PS.matcher.detect(c.model[l], a.points).filter(r => !r.hit).map(r => r.id);
    if (miss.length) warn(id, `model answer (${l}) not auto-detected for: ${miss.join(', ')}`);
  });
});

// variety rules
[1, 2, 3, 4].forEach(st => {
  const list = PS.cases.filter(c => c.station === st);
  const unc = list.filter(c => c.uncommon).length;
  if (unc > Math.ceil(list.length / 5)) warn('station ' + st, `${unc} uncommon cases (max 1 in 5)`);
  const conds = list.map(c => c.condition.toLowerCase());
  conds.forEach((c, i) => { if (conds.indexOf(c) !== i) warn('station ' + st, `duplicate condition: ${c}`); });
  const langs = list.reduce((m, c) => (m[c.person.lang] = (m[c.person.lang] || 0) + 1, m), {});
  console.log(`Station ${st}: ${list.length} cases · languages ${JSON.stringify(langs)} · uncommon ${unc} · ages ${list.map(c => c.person.age).join(', ')}`);
});

// matcher phrasing test
const T = [
  ['allergy', ['Do you have any allergies?', 'any drug allergy?', 'Are you allergic to any medicine?', 'any reaction to medicine before?', 'Ada alahan ubat?', 'Encik alah pada apa-apa ubat tak?', '你对什么药过敏吗？', '有没有药物过敏', 'u got any alergy or not', 'ever got rash after taking medicine?']],
  ['current_meds', ['What medicines are you taking now?', 'Are you on any regular medication?', 'Any other medicines?', 'Ubat apa yang encik makan sekarang?', 'Ada ambil ubat lain?', '你现在吃什么药？', '平时有吃什么药吗', 'what meds u taking ah', 'Do you take anything for your blood pressure?']],
  ['otc', ['Do you buy any medicine from the pharmacy yourself?', 'any over the counter medicine?', 'Ada beli ubat sendiri di farmasi?', '有自己在药房买药吗？']],
  ['herbal', ['Do you take any herbal or traditional medicine?', 'any supplements or vitamins?', 'Ada makan jamu atau ubat tradisional?', '有吃中药或保健品吗？', 'any TCM?']],
  ['pregnancy', ['Are you pregnant?', 'Could you be pregnant?', 'Puan mengandung?', '你有怀孕吗？', 'any chance of pregnancy']],
  ['onset_duration', ['How long have you had this?', 'When did it start?', 'Sejak bila?', '多久了？', 'how many days already?']],
  ['adherence', ['Do you ever miss doses?', 'Do you take it every day?', 'Pernah terlupa makan ubat?', '你有没有漏吃药？']],
  ['symptoms', ['What symptoms do you have?', 'Can you describe what you feel?', 'Apa simptom yang encik rasa?', '你有什么症状？']],
  ['greet', ['Hi, I am the pharmacist', 'Good morning, my name is Ali, the pharmacist', 'Selamat pagi, saya ahli farmasi', '你好，我是药剂师']],
  ['conditions', ['Do you have any medical conditions?', 'Any other illness like diabetes or high blood pressure?', 'Ada penyakit lain?', '你有其他疾病吗？']],
  ['renal', ['What is the renal function?', "How are the kidneys?", 'Fungsi buah pinggang macam mana?', '肾功能怎样？']],
  ['how_take', ['胆固醇的药你晚上有吃吗？', '糖尿病的药一天吃几次？', 'How do you take your metformin?', 'Do you take the cholesterol tablet at night?', 'Ubat kencing manis makan berapa kali sehari?', 'Encik makan ubat ni waktu malam?']],
  ['tried', ['Have you tried anything for it?', 'Did you take anything already?', 'Dah cuba makan ubat apa-apa?', '你试过吃什么药了吗？']]
];
let total = 0, ok = 0; const fails = [];
T.forEach(([topic, phrases]) => phrases.forEach(ph => { total++; const hits = PS.matcher.match(ph, []).hits.map(h => h.id); if (hits.includes(topic)) ok++; else fails.push(`${topic} ← "${ph}" → [${hits.join(', ')}]`); }));
// single-intent questions must not trigger extra topics
const EXACT = [['allergy', '你对什么药过敏吗？'], ['allergy', 'Are you allergic to any medicine?'], ['allergy', 'Ada alahan pada mana-mana ubat?'], ['current_meds', 'Do you take anything for your blood pressure?'],
  ['current_meds', '你现在吃什么药？'], ['conditions', 'Do you have any medical conditions?'], ['conditions', '你有糖尿病吗？'], ['how_take', '糖尿病的药一天吃几次？'], ['who_for', 'Is this medicine for you?'], ['pregnancy', 'Are you pregnant?']];
EXACT.forEach(([topic, ph]) => { total++; const hits = PS.matcher.match(ph, []).hits.map(h => h.id); if (hits.length === 1 && hits[0] === topic) ok++; else fails.push(`exact ${topic} ← "${ph}" → [${hits.join(', ')}]`); });
console.log(`Matcher: ${ok}/${total} phrasings matched (${Math.round(ok / total * 100)}%)`);
fails.forEach(f => console.log('  · ' + f));
console.log(`\n${errors} error(s), ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
