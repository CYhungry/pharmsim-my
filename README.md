# PharmSim MY

A trilingual (English / Bahasa Melayu / 中文) real-world pharmacy simulation for OSCE-style practice, set in Malaysia.

- **Station 1:** best possible medication history (BPMH), hospital ward
- **Station 2:** hospital medication-related problem (MRP), SBAR recommendation
- **Station 3:** community pharmacy counter (first-person; pick products from the shelf)
- **Station 4:** doctor's query on one regimen

Each station is 10 minutes, reading time included. Students type or speak freely, with no question cards. Scripted patients run fully offline; feedback is marked against a rubric with cited references.

**Live:** https://cyhungry.github.io/pharmsim-my/

## Run it
- **Offline:** double-click `index.html`. Everything except the optional AI features works with no internet and no account.
- **Free hosting:** upload this folder to GitHub Pages or Netlify. It is a static site with no build step.
- **Inside Claude:** published as a claude.ai artifact. There, optional AI features (AI patient, case remix, experimental AI case) use the viewer's own Claude account.

## Content
Cases live in `cases/`. Every clinical claim is checked against at least 2 credible sources; see `docs/VERIFICATION.md`. To add cases, follow `docs/CASE_TEMPLATE.md`, then run:

```
node tools/validate-cases.js
node tools/verification-report.js
```

Educational simulation only. It is not endorsed by any university or regulator and is not a substitute for current guidelines or professional judgement. All people and facilities are fictional.
