# How to add a case (Phase 2)

Cases are plain JavaScript objects pushed onto `PS.cases` in `cases/s1-bpmh.js`, `s2-mrp.js`, `s3-community.js` or `s4-doctor.js`.
Copy an existing case from the same station and change it. Every text field is trilingual: `L(en, ms, zh)`.

## Checklist before a case goes in
1. **Verify first.** Every clinical claim must be confirmed by at least 2 credible sources (Malaysian MOH CPG / NPRA first, then WHO, NICE, BNF, SmPC/PI, CDC, peer-reviewed). If unsure, leave it out.
2. Add any new references to `cases/refs.js` (org, title, year, url).
3. Write the case (fields below). Each `explain` point cites its reference ids.
4. Run `node tools/validate-cases.js`. It must show 0 errors, and the model answer must be auto-detected in all 3 languages.
5. Run `node tools/verification-report.js` to refresh `docs/VERIFICATION.md`.
6. Variety: no repeated main condition within a station; at most 1 in 5 cases per station marked `uncommon: true`; vary age, sex, ethnicity, language and setting.

## Fields (all stations)
| Field | Meaning |
|---|---|
| `id` | `s<station>-<nn>`, unique |
| `station` | 1 BPMH · 2 MRP · 3 community counter · 4 doctor's query |
| `difficulty` | 1 foundation · 2 intermediate · 3 advanced |
| `uncommon` | `true` for the less common slot |
| `title`, `setting`, `brief`, `opening`, `model` | trilingual text; `brief` is the door instruction, `model` the model answer |
| `condition`, `ageGroup` | used by the validator / coverage matrix |
| `role` | `patient`, `carer` or `doctor` |
| `person` | `name, age, sex ('M'/'F'), ethnicity, lang ('en'/'ms'/'zh'), accent L, persona L, look {avatar}` |
| `patient` | (station 4) trilingual one-liner about the patient being discussed |
| `docs` | `[{title L, kind:'table', head:[], rows:[[]], note?}]`, `{kind:'labs', rows:[[test, value, range, 'H'/'L'/'']]}` or `{kind:'text', text L}` |
| `topics` | `[{id, key?, entity?:[words], mood?, r: L}]`. `id` must be a topic in `js/topics.js`. `key:true` = marked "information gathering" item. `entity` = answer only when those words appear (e.g. a specific drug) |
| `explain` | `[{t: L, r: [refIds]}]` |
| `refs` | ≥ 2 reference ids |

Avatar `look`: `sex, age, skin (light/fair/tan/brown/deep), hair (short/side/bald/bob/long/bun/curly/pony), hairColor, hijab '#hex', glasses, beard, moustache, coat (doctor), shirt '#hex', songkok, cap '#hex', mask`.
Moods: `neutral, happy, relieved, worried, annoyed, pain, thinking`.

## `answer` by station
- **Station 1 (BPMH):** `{ meds: [{ key, names: [synonyms incl. BM/中文], dose: [numbers] | null, freq: 'OD|OM|ON|BD|TDS|QID|PRN|Weekly', status: 'taking'|'different'|'stopped'|'new', why: L, optional? }], allergy: { has, names: [], reaction: L, note: L } }`. A missed documented allergy is a critical error.
- **Station 2 (MRP):** `{ drugs: [chart names], target: name | [names], targetEqual?, category: ['contra'|'interaction'|'adr'|'dosehigh'|'doselow'|'effect'|'untreated'|'adherence'|'monitoring'], acceptCategory: [], points: [{ id, pts, label: L, p: [[regex, weight]] }] }`
- **Station 3 (counter):** `{ help: L, decisions: { supply, supply_refer, refer, no_supply → points }, criticalDecisions?, criticalLabel?, requiredAny: [[productIds]], requiredPts, forbidden: [{ ids, critical, pts?, label: L }], points: [...] }`. Product ids are in `cases/products.js`.
- **Station 4 (doctor):** `{ decisions: { safe, modify, unsafe → points }, criticalDecisions: [...], criticalLabel: L, points: [...] }`

## Marking patterns (`points[].p`)
Regex sources (strings) with weights; a point is detected when the summed weight is ≥ 2. Write patterns for English, Malay and Chinese, matching how a student would phrase the recommendation (e.g. `stop|withhold|hold`, `henti|tahan`, `停用|暂停`). Undetected points fall back to a self-check on the feedback screen.

## Station-specific instructions
Station rules live in `js/stations/*.js` (answer panel, marking, marker checklist) and the weightings in `js/scoring.js` (`WEIGHTS`), so new station instructions can be applied there without touching the engine.
