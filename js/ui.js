/* Small DOM helpers, modal, toast, icons, confetti. */
(function (PS) {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const icons = {
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-2.5-6.5z"/></svg>',
    sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
    voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a4 4 0 0 1 4 4v1a4 4 0 0 1-8 0V7a4 4 0 0 1 4-4z"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
    panel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 14h18"/></svg>',
    // station icons
    st1: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="4" width="18" height="24" rx="3"/><path d="M12 4h8v4h-8zM11 14h10M11 19h10M11 24h6"/></svg>',
    st2: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h5l3-8 5 15 3-7h8"/><circle cx="26" cy="9" r="3"/></svg>',
    st3: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l2-7h20l2 7M4 12h24v15H4z"/><path d="M13 27v-8h6v8M16 14v4M14 16h4"/></svg>',
    st4: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v8a5 5 0 0 0 10 0V4"/><path d="M14 17v3a6 6 0 0 0 12 0v-3"/><circle cx="26" cy="14" r="3"/></svg>',
    logo: '<svg viewBox="0 0 34 34" class="brand-mark"><rect width="34" height="34" rx="10" fill="var(--teal)"/><rect x="9" y="14" width="16" height="6" rx="3" fill="#fff"/><rect x="14" y="9" width="6" height="16" rx="3" fill="#fff" opacity=".85"/></svg>'
  };

  function modal({ title, body, actions, wide, onClose, dismissible = true }) {
    const root = $('#modal-root');
    const bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal${wide ? ' wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title || '')}">${title ? `<h2>${esc(title)}</h2>` : ''}<div class="mbody"></div><div class="modal-actions"></div></div>`;
    const mb = $('.mbody', bg);
    if (typeof body === 'string') mb.innerHTML = body; else if (body) mb.appendChild(body);
    const acts = $('.modal-actions', bg);
    const close = (val) => { bg.remove(); document.removeEventListener('keydown', onKey); onClose && onClose(val); };
    (actions || []).forEach(a => {
      const b = document.createElement('button');
      b.className = 'btn ' + (a.cls || '');
      b.textContent = a.label;
      b.addEventListener('click', () => { const r = a.onClick ? a.onClick(bg) : undefined; if (r !== false) close(a.value); });
      acts.appendChild(b);
    });
    if (!actions || !actions.length) acts.remove();
    function onKey(e) { if (e.key === 'Escape' && dismissible) close(); }
    document.addEventListener('keydown', onKey);
    if (dismissible) bg.addEventListener('click', e => { if (e.target === bg) close(); });
    root.appendChild(bg);
    const f = bg.querySelector('button.primary, button, input, textarea');
    f && setTimeout(() => f.focus(), 50);
    return { el: bg, close };
  }

  function toast(msg, ms = 2400) {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    $('#toast-root').appendChild(t);
    setTimeout(() => t.remove(), ms);
  }

  function announce(msg) { const el = $('#sr-live'); if (el) { el.textContent = ''; setTimeout(() => (el.textContent = msg), 30); } }

  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('div'); c.className = 'confetti';
    const cols = ['#0b6b6b', '#3cc2b4', '#ff5a4e', '#f2a516', '#2f6fd6'];
    let html = '';
    for (let i = 0; i < 90; i++) {
      html += `<i style="left:${Math.random() * 100}%;background:${cols[i % 5]};animation-delay:${Math.random() * .6}s;transform:rotate(${Math.random() * 360}deg)"></i>`;
    }
    c.innerHTML = html; document.body.appendChild(c);
    setTimeout(() => c.remove(), 3600);
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); toast(PS.t('copied')); return true; }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
      ta.remove(); if (ok) toast(PS.t('copied')); return ok;
    }
  }

  PS.ui = { esc, $, $$, icons, modal, toast, announce, confetti, copyText };
})(window.PS);
