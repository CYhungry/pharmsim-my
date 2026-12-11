/* Synthesised sound effects (Web Audio): no audio files, works offline. */
(function (PS) {
  let ctx = null;
  function ac() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  function on() { return PS.store.get('sound'); }

  function tone(freq, dur, { type = 'sine', vol = .18, at = 0, slide = 0, attack = .005 } = {}) {
    const a = ac(); if (!a) return;
    const t0 = a.currentTime + at;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur + .02);
  }
  function noise(dur, { at = 0, vol = .3, freq = 900, q = 2 } = {}) {
    const a = ac(); if (!a) return;
    const t0 = a.currentTime + at;
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const s = a.createBufferSource(); s.buffer = buf;
    const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = a.createGain(); g.gain.value = vol;
    s.connect(f).connect(g).connect(a.destination); s.start(t0);
  }

  const fx = {
    knock() { [0, .16, .32].forEach(t => { noise(.09, { at: t, vol: .9, freq: 260, q: 1.2 }); tone(120, .08, { at: t, vol: .2, type: 'triangle' }); }); },
    chime() { tone(1318, .9, { vol: .12 }); tone(1046, 1.1, { at: .18, vol: .12 }); tone(784, 1.3, { at: .36, vol: .1 }); },
    pop() { tone(660, .09, { vol: .08, slide: 220, type: 'triangle' }); },
    send() { tone(520, .07, { vol: .06, slide: 260 }); },
    beep() { tone(1760, .09, { vol: .09, type: 'square' }); },
    tick() { tone(1200, .03, { vol: .05, type: 'square' }); },
    buzzer() { tone(196, .9, { vol: .16, type: 'sawtooth' }); tone(207, .9, { vol: .12, type: 'sawtooth' }); },
    success() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .35, { at: i * .1, vol: .12, type: 'triangle' })); },
    error() { tone(140, .35, { vol: .2, type: 'square', slide: -60 }); },
    page() { noise(.18, { vol: .25, freq: 3000, q: .6 }); },
    click() { tone(900, .025, { vol: .05, type: 'triangle' }); },
    whoosh() { noise(.45, { vol: .35, freq: 700, q: .4 }); }
  };

  PS.sound = {
    play(name) { if (!on()) return; try { fx[name] && fx[name](); } catch (e) {} },
    unlock() { ac(); }
  };
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => PS.sound.unlock(), { once: true }));
})(window.PS);
