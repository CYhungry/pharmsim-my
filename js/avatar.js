/* Custom SVG people: bust portraits with expressions. Original art, no external assets. */
(function (PS) {
  const SKIN = { light: '#f3d2b3', fair: '#eac09a', tan: '#d39a6a', brown: '#b07548', deep: '#7d5233' };
  const HAIRC = { black: '#1f1a17', dark: '#3a2a20', grey: '#9a9a9a', white: '#d9d9d9', brown: '#5a3a22' };

  function face(expr, cx, cy) {
    // eyes, brows, mouth by expression
    const e = {
      neutral: { brow: 0, browTilt: 0, mouth: `M${cx - 11} ${cy + 22} Q${cx} ${cy + 25} ${cx + 11} ${cy + 22}` },
      happy: { brow: -2, browTilt: 0, mouth: `M${cx - 13} ${cy + 19} Q${cx} ${cy + 32} ${cx + 13} ${cy + 19}` },
      relieved: { brow: -1, browTilt: -2, mouth: `M${cx - 12} ${cy + 20} Q${cx} ${cy + 29} ${cx + 12} ${cy + 20}` },
      worried: { brow: -3, browTilt: 5, mouth: `M${cx - 10} ${cy + 26} Q${cx} ${cy + 19} ${cx + 10} ${cy + 26}` },
      annoyed: { brow: 2, browTilt: -5, mouth: `M${cx - 10} ${cy + 24} L${cx + 10} ${cy + 22}` },
      pain: { brow: -2, browTilt: 6, mouth: `M${cx - 11} ${cy + 25} Q${cx - 5} ${cy + 20} ${cx} ${cy + 24} Q${cx + 5} ${cy + 20} ${cx + 11} ${cy + 25}` },
      thinking: { brow: -1, browTilt: 2, mouth: `M${cx - 8} ${cy + 23} Q${cx + 2} ${cy + 22} ${cx + 10} ${cy + 20}` }
    }[expr] || {};
    const ey = cy, bt = e.browTilt || 0, b = e.brow || 0;
    return `
      <g class="eyes"><ellipse cx="${cx - 16}" cy="${ey}" rx="4" ry="${expr === 'happy' ? 2.2 : 4.5}" fill="#1d1a19"/><ellipse cx="${cx + 16}" cy="${ey}" rx="4" ry="${expr === 'happy' ? 2.2 : 4.5}" fill="#1d1a19"/>
      <circle cx="${cx - 14.6}" cy="${ey - 1.6}" r="1.2" fill="#fff"/><circle cx="${cx + 17.4}" cy="${ey - 1.6}" r="1.2" fill="#fff"/></g>
      <path d="M${cx - 24} ${ey - 11 + b + bt} L${cx - 9} ${ey - 12 + b - bt}" stroke="#2b2220" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M${cx + 9} ${ey - 12 + b - bt} L${cx + 24} ${ey - 11 + b + bt}" stroke="#2b2220" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M${cx - 2} ${ey + 6} Q${cx + 3} ${ey + 13} ${cx - 3} ${ey + 14}" stroke="rgba(0,0,0,.25)" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="${e.mouth}" stroke="#7a3b30" stroke-width="3.2" fill="${expr === 'happy' ? '#fff' : 'none'}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  /* p: {sex:'M'|'F', age:number, skin, hair, hairColor, hijab:'#hex'|null, glasses, beard, moustache, coat, shirt, songkok, child} */
  function svg(p, expr) {
    p = p || {};
    const sk = SKIN[p.skin] || SKIN.fair;
    const elder = (p.age || 40) >= 60, child = (p.age || 40) < 13;
    const hc = HAIRC[p.hairColor || (elder ? 'grey' : 'black')] || HAIRC.black;
    const shirt = p.shirt || (p.coat ? '#ffffff' : '#5b8fb9');
    const cx = 100, cy = 92;
    const headR = child ? 40 : 44;
    let s = `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="">`;
    // shadow
    s += `<ellipse cx="100" cy="218" rx="78" ry="8" fill="rgba(0,0,0,.12)"/>`;
    // body
    s += `<path d="M28 220 Q32 158 100 150 Q168 158 172 220 Z" fill="${shirt}"/>`;
    s += `<path d="M100 150 Q150 156 166 200 L172 220 L130 220 Z" fill="rgba(0,0,0,.08)"/>`;
    if (p.coat) {
      s += `<path d="M28 220 Q32 158 100 150 L92 220Z" fill="#fff"/><path d="M172 220 Q168 158 100 150 L108 220Z" fill="#f4f7f7"/>`;
      s += `<path d="M86 152 L100 190 L114 152" fill="${p.shirt || '#7fb2d6'}"/>`;
      s += `<path d="M74 160 Q66 190 84 200 Q98 204 98 190" stroke="#3b4a52" stroke-width="3" fill="none"/><circle cx="98" cy="190" r="5" fill="#3b4a52"/>`;
    }
    // neck
    if (!p.hijab) s += `<path d="M86 128 h28 v26 q-14 8 -28 0z" fill="${sk}"/><path d="M86 140 q14 6 28 0 v-10 h-28z" fill="rgba(0,0,0,.08)"/>`;
    // hijab back
    if (p.hijab) s += `<path d="M44 96 Q46 36 100 34 Q154 36 156 96 Q160 150 172 190 Q140 168 100 166 Q60 168 28 190 Q40 150 44 96Z" fill="${p.hijab}"/>`;
    // hair back (long)
    if (!p.hijab && p.hair === 'long') s += `<path d="M52 90 Q50 40 100 38 Q150 40 148 90 L152 150 Q100 140 48 150Z" fill="${hc}"/>`;
    // ears
    if (!p.hijab) s += `<ellipse cx="${cx - headR + 2}" cy="${cy + 4}" rx="7" ry="10" fill="${sk}"/><ellipse cx="${cx + headR - 2}" cy="${cy + 4}" rx="7" ry="10" fill="${sk}"/>`;
    // head
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${headR - 4}" ry="${headR}" fill="${sk}"/>`;
    s += `<path d="M${cx + 10} ${cy - headR + 4} Q${cx + headR + 4} ${cy} ${cx + 10} ${cy + headR}" fill="rgba(0,0,0,.06)"/>`;
    // cheeks
    s += `<circle cx="${cx - 24}" cy="${cy + 14}" r="7" fill="rgba(230,110,100,.18)"/><circle cx="${cx + 24}" cy="${cy + 14}" r="7" fill="rgba(230,110,100,.18)"/>`;
    // elder lines
    if (elder) s += `<path d="M${cx - 26} ${cy + 6} q-4 4 -2 8 M${cx + 26} ${cy + 6} q4 4 2 8 M${cx - 12} ${cy - 24} q12 -4 24 0" stroke="rgba(0,0,0,.18)" stroke-width="1.6" fill="none"/>`;
    // hijab front frame
    if (p.hijab) s += `<path d="M${cx - headR + 2} ${cy + 10} Q${cx - headR} ${cy - headR - 2} ${cx} ${cy - headR - 6} Q${cx + headR} ${cy - headR - 2} ${cx + headR - 2} ${cy + 10} Q${cx + headR - 6} ${cy - 22} ${cx} ${cy - 30} Q${cx - headR + 6} ${cy - 22} ${cx - headR + 2} ${cy + 10}Z" fill="${p.hijab}"/>
      <path d="M${cx - headR + 2} ${cy + 10} Q${cx - headR + 8} ${cy + 48} ${cx} ${cy + 52} Q${cx + headR - 8} ${cy + 48} ${cx + headR - 2} ${cy + 10} Q${cx + headR + 10} ${cy + 60} ${cx} ${cy + 70} Q${cx - headR - 10} ${cy + 60} ${cx - headR + 2} ${cy + 10}Z" fill="${p.hijab}"/>
      <path d="M${cx - 30} ${cy - 30} Q${cx} ${cy - 42} ${cx + 30} ${cy - 30}" stroke="rgba(255,255,255,.25)" stroke-width="3" fill="none"/>`;
    // hair front
    if (!p.hijab) {
      const h = p.hair || (p.sex === 'F' ? 'bob' : 'short');
      if (h === 'short') s += `<path d="M${cx - headR + 2} ${cy - 4} Q${cx - headR} ${cy - headR - 8} ${cx} ${cy - headR - 6} Q${cx + headR} ${cy - headR - 8} ${cx + headR - 2} ${cy - 4} Q${cx + 28} ${cy - 30} ${cx - 6} ${cy - 30} Q${cx - 30} ${cy - 30} ${cx - headR + 2} ${cy - 4}Z" fill="${hc}"/>`;
      if (h === 'side') s += `<path d="M${cx - headR + 2} ${cy} Q${cx - headR - 2} ${cy - headR - 8} ${cx + 4} ${cy - headR - 6} Q${cx + headR + 2} ${cy - headR} ${cx + headR - 2} ${cy - 2} Q${cx + 30} ${cy - 22} ${cx + 10} ${cy - 30} Q${cx - 26} ${cy - 22} ${cx - headR + 2} ${cy}Z" fill="${hc}"/>`;
      if (h === 'bald') s += `<path d="M${cx - headR + 2} ${cy + 2} Q${cx - headR} ${cy - 20} ${cx - headR + 10} ${cy - 24} L${cx - headR + 8} ${cy + 4}Z M${cx + headR - 2} ${cy + 2} Q${cx + headR} ${cy - 20} ${cx + headR - 10} ${cy - 24} L${cx + headR - 8} ${cy + 4}Z" fill="${hc}"/>`;
      if (h === 'bob' || h === 'long') s += `<path d="M${cx - headR} ${cy + 26} Q${cx - headR - 8} ${cy - headR - 6} ${cx} ${cy - headR - 8} Q${cx + headR + 8} ${cy - headR - 6} ${cx + headR} ${cy + 26} Q${cx + headR - 6} ${cy - 10} ${cx + 18} ${cy - 30} Q${cx - 6} ${cy - 18} ${cx - 30} ${cy - 26} Q${cx - headR + 6} ${cy - 6} ${cx - headR} ${cy + 26}Z" fill="${hc}"/>`;
      if (h === 'bun') s += `<circle cx="${cx}" cy="${cy - headR - 10}" r="16" fill="${hc}"/><path d="M${cx - headR + 2} ${cy + 4} Q${cx - headR - 2} ${cy - headR - 6} ${cx} ${cy - headR - 6} Q${cx + headR + 2} ${cy - headR - 6} ${cx + headR - 2} ${cy + 4} Q${cx + 26} ${cy - 26} ${cx} ${cy - 28} Q${cx - 26} ${cy - 26} ${cx - headR + 2} ${cy + 4}Z" fill="${hc}"/>`;
      if (h === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * .1); s += `<circle cx="${cx + Math.cos(a) * (headR - 4)}" cy="${cy - 6 + Math.sin(a) * (headR - 2)}" r="12" fill="${hc}"/>`; } }
      if (h === 'pony') s += `<path d="M${cx + headR - 6} ${cy - 20} q22 10 14 50 q-8 -16 -18 -24z" fill="${hc}"/><path d="M${cx - headR + 2} ${cy + 4} Q${cx - headR - 2} ${cy - headR - 6} ${cx} ${cy - headR - 6} Q${cx + headR + 2} ${cy - headR - 6} ${cx + headR - 2} ${cy + 4} Q${cx + 24} ${cy - 28} ${cx} ${cy - 30} Q${cx - 26} ${cy - 26} ${cx - headR + 2} ${cy + 4}Z" fill="${hc}"/>`;
    }
    if (p.songkok) s += `<path d="M${cx - 38} ${cy - 30} L${cx - 34} ${cy - 58} Q${cx} ${cy - 64} ${cx + 34} ${cy - 58} L${cx + 38} ${cy - 30} Q${cx} ${cy - 38} ${cx - 38} ${cy - 30}Z" fill="#1b1b1f"/>`;
    if (p.cap) s += `<path d="M${cx - 40} ${cy - 26} Q${cx - 40} ${cy - 62} ${cx} ${cy - 62} Q${cx + 40} ${cy - 62} ${cx + 40} ${cy - 26}Z" fill="${p.cap}"/><path d="M${cx - 6} ${cy - 30} Q${cx + 40} ${cy - 36} ${cx + 66} ${cy - 24} Q${cx + 40} ${cy - 22} ${cx - 6} ${cy - 24}Z" fill="${p.cap}"/>`;
    s += face(expr || 'neutral', cx, cy);
    if (p.moustache) s += `<path d="M${cx - 14} ${cy + 18} Q${cx} ${cy + 12} ${cx + 14} ${cy + 18} Q${cx} ${cy + 16} ${cx - 14} ${cy + 18}Z" fill="${hc}"/>`;
    if (p.beard) s += `<path d="M${cx - headR + 8} ${cy + 10} Q${cx - 30} ${cy + headR + 10} ${cx} ${cy + headR + 12} Q${cx + 30} ${cy + headR + 10} ${cx + headR - 8} ${cy + 10} Q${cx + 26} ${cy + 34} ${cx} ${cy + 34} Q${cx - 26} ${cy + 34} ${cx - headR + 8} ${cy + 10}Z" fill="${hc}" opacity=".9"/>`;
    if (p.glasses) s += `<g fill="rgba(255,255,255,.12)" stroke="#2c2c2c" stroke-width="2.4"><rect x="${cx - 29}" y="${cy - 9}" width="24" height="18" rx="6"/><rect x="${cx + 5}" y="${cy - 9}" width="24" height="18" rx="6"/><path d="M${cx - 5} ${cy - 1} h10" fill="none"/></g>`;
    if (p.mask) s += `<path d="M${cx - 30} ${cy + 8} Q${cx} ${cy + 4} ${cx + 30} ${cy + 8} L${cx + 26} ${cy + 36} Q${cx} ${cy + 44} ${cx - 26} ${cy + 36}Z" fill="#cfe7f3" stroke="#9cc6dc"/>`;
    s += `</svg>`;
    return s;
  }
  PS.avatar = { svg };
})(window.PS);
