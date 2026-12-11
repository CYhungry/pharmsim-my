#!/usr/bin/env node
/* Regenerates docs/VERIFICATION.md from the case files: every cited claim with its sources, plus the coverage matrix.
   Usage: node tools/verification-report.js [checked-date]   (date defaults to today) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx); vm.runInContext('window.PS = {}', ctx);
['cases/refs.js', 'cases/products.js', 'cases/s1-bpmh.js', 'cases/s2-mrp.js', 'cases/s3-community.js', 'cases/s4-doctor.js']
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const PS = ctx.PS;
const date = process.argv[2] || new Date().toISOString().slice(0, 10);
const ST = { 1: 'Station 1: BPMH', 2: 'Station 2: Hospital MRP', 3: 'Station 3: Community pharmacy', 4: "Station 4: Doctor's query" };
const ref = id => { const r = PS.refs[id]; return `${r.org}, *${r.title}*${r.year ? ` (${r.year})` : ''}: ${r.url}`; };
let md = `# PharmSim MY: medical content verification log

Generated from the case files by \`node tools/verification-report.js\` on ${date}.

## Protocol
1. Each clinical claim (dose, interaction, contraindication, referral threshold, monitoring) is checked against **at least two independent credible sources** found by web search during the build, not from memory.
2. Malaysian MOH guidance takes priority where it differs from international guidance, and the difference is stated in the case (e.g. s4-03: Malaysian CPG ranks methyldopa first, NICE ranks labetalol first).
3. Claims that could not be confirmed by two sources, or where sources disagreed, were removed or reworded to what the sources agree on.
4. Not included, pending verification: brand names (NPRA QUEST registration not checked), Poisons Act group classifications, and any Malaysian ward medication-reconciliation SOP whose content could not be read.
5. Every explanation point in the app shows its citation numbers; the validator (\`node tools/validate-cases.js\`) fails any case with fewer than 2 references or an uncited explanation point.

**Limit:** this is an AI-assisted check against public sources. It is not a review by a lecturer or pharmacist, and guidelines change. Please report anything that looks wrong using the in-app "Report an issue" button.

## Coverage matrix
| Case | Station | Patient | Age/sex | Language | Condition | Common? |
|---|---|---|---|---|---|---|
`;
PS.cases.forEach(c => { md += `| ${c.id} | ${c.station} | ${c.person.name} (${c.person.ethnicity}) | ${c.person.age} ${c.person.sex} | ${c.person.lang} | ${c.condition} | ${c.uncommon ? 'less common' : 'common'} |\n`; });
md += '\n## Claims and sources by case\n';
[1, 2, 3, 4].forEach(st => {
  md += `\n### ${ST[st]}\n`;
  PS.cases.filter(c => c.station === st).forEach(c => {
    md += `\n#### ${c.id}: ${c.title.en}\n`;
    (c.explain || []).forEach((e, i) => {
      md += `\n${i + 1}. **Claim:** ${e.t.en}\n   - Sources: ${(e.r || []).map(r => `\n     - ${ref(r)}`).join('')}\n   - Checked: ${date}\n`;
    });
    const extra = (c.refs || []).filter(r => !(c.explain || []).some(e => (e.r || []).includes(r)));
    if (extra.length) md += `\nAlso cited for this case: ${extra.map(r => `\n- ${ref(r)}`).join('')}\n`;
  });
});
md += `\n## Reference library\n${Object.keys(PS.refs).map(id => `- \`${id}\`: ${ref(id)}`).join('\n')}\n`;
fs.writeFileSync(path.join(root, 'docs/VERIFICATION.md'), md);
console.log('Wrote docs/VERIFICATION.md');
