/* Offline intent matcher: maps free text (EN / BM / 中文 / Manglish) to topic ids. */
(function (PS) {
  const SLANG = [
    [/\bu\b/g, 'you'], [/\bur\b/g, 'your'], [/\byr\b/g, 'your'], [/\bwat\b/g, 'what'], [/\bwht\b/g, 'what'], [/\bhw\b/g, 'how'],
    [/\bdun\b/g, "don't"], [/\bpls\b|\bplz\b/g, 'please'], [/\bmed\b/g, 'medicine'], [/\bmedecine|medicin\b/g, 'medicine'],
    [/\balergy|alergic|allergi\b/g, 'allergy'], [/\bpregant|pregnent\b/g, 'pregnant'], [/\bdiarr?h?o?e?a\b|\bdiarhea\b/g, 'diarrhoea'],
    [/\bprescibed|perscribed\b/g, 'prescribed'], [/\bsuppliment|suplement\b/g, 'supplement'], [/\bherb\b/g, 'herbal'],
    [/\btablet\b/g, 'tablet'], [/\bx\b/g, 'tak'], [/\byg\b/g, 'yang'], [/\bdgn\b/g, 'dengan'], [/\butk\b/g, 'untuk'], [/\bsy\b/g, 'saya'],
    [/\bdh\b/g, 'dah'], [/\bbrp\b/g, 'berapa'], [/\bmcm\b/g, 'macam'], [/\bkt\b/g, 'kat'], [/\bpakcik\b/g, 'pak cik'], [/\bmakcik\b/g, 'mak cik'],
    [/\btq\b/g, 'thank you'], [/\bthx|thanks\b/g, 'thank you']
  ];
  const PARTICLES = /\b(lah|leh|lor|meh|hor|ah|ya|kan|eh|ok lah)\b/g;

  function normalize(s) {
    let x = ' ' + String(s || '').toLowerCase().replace(/[’`]/g, "'") + ' ';
    x = x.replace(/[.,!?;:()\[\]{}"“”。，！？；：（）、…~]/g, ' ');
    SLANG.forEach(([re, rep]) => { x = x.replace(re, rep); });
    x = x.replace(PARTICLES, ' ');
    return x.replace(/\s+/g, ' ').trim();
  }

  const cache = new Map();
  function rx(src) { let r = cache.get(src); if (!r) { try { r = new RegExp(src, 'i'); } catch (e) { r = /$^/; } cache.set(src, r); } return r; }

  function scorePatterns(text, pats) {
    let s = 0;
    for (const [src, w] of pats || []) if (rx(src).test(text)) s += w;
    return s;
  }
  /* weight + the character spans each positive pattern matched */
  function scoreSpans(text, pats) {
    const out = [];
    for (const [src, w] of pats || []) { const m = rx(src).exec(text); if (m) out.push({ w, a: m.index, b: m.index + m[0].length }); }
    return out;
  }

  /* caseTopics: array of {id (topicId), entity?:[keywords], p?:[[src,w]] extra patterns, custom?:{label, p}} */
  function match(input, caseTopics, opts = {}) {
    const text = normalize(input);
    if (!text) return { text, hits: [] };
    const bank = PS.topics;
    const found = [];
    const ids = new Set(Object.keys(bank));
    (caseTopics || []).forEach(ct => ids.add(ct.id));
    ids.forEach(id => {
      const base = bank[id] ? scoreSpans(text, bank[id].p) : [];
      let best = [];
      (caseTopics || []).filter(ct => ct.id === id && ct.p).forEach(ct => { const sp = scoreSpans(text, ct.p); if (sp.reduce((t, x) => t + x.w, 0) > best.reduce((t, x) => t + x.w, 0)) best = sp; });
      const spans = base.concat(best);
      const score = spans.reduce((t, x) => t + x.w, 0);
      if (score >= 2) found.push({ id, score, spans });
    });
    found.sort((a, b) => b.score - a.score);
    // multi-part questions ("any vomiting or stomach pain?") answer every part that clearly matched,
    // but a secondary topic only counts words not already used by a stronger topic ("尿" inside "糖尿病")
    const used = [];
    let hits = [];
    found.forEach((f, i) => {
      let score = f.score;
      if (i > 0) score = f.spans.filter(x => x.w < 0 || !used.some(u => x.a < u.b && u.a < x.b)).reduce((t, x) => t + x.w, 0);
      if (score >= 2) { hits.push({ id: f.id, score }); f.spans.filter(x => x.w > 0).forEach(x => used.push(x)); }
    });
    hits = hits.slice(0, opts.max || 3);
    // resolve entity-specific case entries
    hits.forEach(h => {
      const cands = (caseTopics || []).filter(ct => ct.id === h.id);
      if (!cands.length) { h.entry = null; return; }
      const withEnt = cands.filter(c => c.entity && c.entity.some(k => text.includes(String(k).toLowerCase())));
      h.entry = withEnt[0] || cands.find(c => !c.entity) || null;
      if (!h.entry && cands.length) {
        // asked generically about a topic that only has entity-specific answers: answer with all of them joined
        h.entry = { id: h.id, multi: cands };
      }
    });
    return { text, hits };
  }

  /* keyword detector for counselling / recommendation points in free text */
  function detect(text, points) {
    const t = normalize(text);
    return (points || []).map(pt => {
      const sc = scorePatterns(t, pt.p);
      return { id: pt.id, hit: sc >= (pt.min || 2) };
    });
  }

  PS.matcher = { normalize, match, detect };
})(window.PS);
