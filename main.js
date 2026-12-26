// Can you read this painting? — Kali Birdsall
// Hover or tap the glowing dots to find six hidden meanings.
'use strict';

function setPaint(el) {
  if (!el) return;
  const side = document.querySelector('.paint-side');
  if (!side) return;
  const btns = Array.from(el.querySelectorAll('[data-hs]')), total = btns.length, slots = Array.from(side.querySelectorAll('.slot')), order = [];
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) { const h = side.querySelector('.hs-how'); if (h) h.textContent = 'Tap'; }
  const nEl = side.querySelector('[data-hs-n]'), done = side.querySelector('[data-hs-done]');
  const frameWrap = el.closest('.pframe'), fc = frameWrap && frameWrap.querySelector('.pf-c');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const fr = { n: 0, shown: 0, hx: -1e4, hy: -1e4, hover: 0, shim: -1, raf: 0 };
  const drawFrame = () => {
    if (!fc) return;
    const W = fc.clientWidth, H = fc.clientHeight; if (!W || !H) return;
    const C = 4, T = 24, cw = Math.ceil(W / C), ch = Math.ceil(H / C);
    if (fc.width !== cw * C || fc.height !== ch * C) { fc.width = cw * C; fc.height = ch * C; }
    const x = fc.getContext('2d'); x.clearRect(0, 0, fc.width, fc.height);
    const dark = el.closest('.cs.dark') !== null;
    const P = dark ? { u0: '#24222C', u1: '#5A5668', l0: '#2A35A0', l1: '#AEB8FF' } : { u0: '#C9C6D2', u1: '#F2F1F5', l0: '#5B6FF5', l1: '#C9D0FF' };
    const prog = fr.shown / total;
    for (let gy = 0; gy < ch; gy++) for (let gx = 0; gx < cw; gx++) {
      const cx = gx * C + C / 2, cy = gy * C + C / 2;
      const dl = cx, dt = cy, dr = W - cx, db = H - cy, d = Math.min(dl, dt, dr, db);
      if (d > T) continue;
      const t = d / T;
      let v = 0.42 + 0.38 * Math.cos(t * Math.PI * 2);
      v += (d === dl || d === dt) ? 0.14 : -0.14;
      if (t < 0.09) v = 0.05;
      const ang = Math.atan2(cy - H / 2, cx - W / 2), pp = ((ang + Math.PI / 2) / (Math.PI * 2) + 1) % 1;
      const lit = pp < prog;
      if (fr.hover) { const dd = Math.hypot(cx - fr.hx, cy - fr.hy); if (dd < 110) v += 0.55 * (1 - dd / 110) * fr.hover; }
      if (fr.shim >= 0) { const sd = Math.abs(pp - fr.shim); if (sd < 0.05) v += 0.7 * (1 - sd / 0.05); }
      if (lit && prog < 0.999 && Math.abs(pp - prog) < 0.012) v += 0.5;
      const on = v > (BY[(gx & 3) + ((gy & 3) << 2)] + 0.5) / 16;
      x.fillStyle = lit ? (on ? P.l1 : P.l0) : (on ? P.u1 : P.u0);
      x.fillRect(gx * C, gy * C, C, C);
    }
  };
  const tick = () => {
    fr.raf = 0; let again = false;
    if (Math.abs(fr.shown - fr.n) > 0.001) { fr.shown += (fr.n - fr.shown) * 0.12; if (Math.abs(fr.shown - fr.n) < 0.002) fr.shown = fr.n; again = true; }
    if (fr.shim >= 0) { fr.shim += 0.012; if (fr.shim > 1.06) fr.shim = -1; else again = true; }
    drawFrame(); if (again) fr.raf = requestAnimationFrame(tick);
  };
  const kick = () => { if (!fr.raf) fr.raf = requestAnimationFrame(tick); };
  const frameSet = (n) => { fr.n = n; if (reduce) fr.shown = n; if (n === total && !reduce) fr.shim = 0; kick(); };
  const fMove = (e) => { const r = fc.getBoundingClientRect(); fr.hx = e.clientX - r.left; fr.hy = e.clientY - r.top; fr.hover = reduce ? 0 : 1; kick(); };
  const fLeave = () => { fr.hover = 0; kick(); };
  if (frameWrap) { frameWrap.addEventListener('pointermove', fMove); frameWrap.addEventListener('pointerleave', fLeave); }
  const ro = (fc && typeof ResizeObserver !== 'undefined') ? new ResizeObserver(() => kick()) : null; if (ro) ro.observe(frameWrap);
  const mo = new MutationObserver(() => kick()); const csRoot = el.closest('.cs'); if (csRoot) mo.observe(csRoot, { attributes: true, attributeFilter: ['class'] });
  kick();
  const mark = (b) => {
    if (!b || order.includes(b)) return;
    order.push(b); b.classList.add('found');
    const sl = slots[order.length - 1];
    if (sl) { sl.classList.add('got'); sl.dataset.k = b.dataset.hs; sl.tabIndex = 0; sl.querySelector('.slot-tx b').textContent = b.querySelector('.sr').textContent; sl.querySelector('.slot-tx span').textContent = b.querySelector('.tip b').textContent; }
    nEl.textContent = order.length;
    const tryEl = side.querySelector('.try-it'); if (tryEl) tryEl.classList.toggle('tried', order.length > 0);
    frameSet(order.length);
    if (order.length === btns.length) done.classList.add('show');
  };
  const closeAll = (keep) => btns.forEach((o) => { if (o !== keep) o.classList.remove('open'); });
  const over = (e) => { const b = e.target.closest('[data-hs]'); if (b) mark(b); };
  const click = (e) => { const b = e.target.closest('[data-hs]'); closeAll(b); if (b) { b.classList.toggle('open'); mark(b); } };
  const showFromSlot = (sl) => { const b = sl && sl.dataset.k && el.querySelector('[data-hs="' + sl.dataset.k + '"]'); if (b) { closeAll(b); b.classList.add('open'); } };
  const sideClick = (e) => {
    if (e.target.closest('[data-hs-reset]')) { order.length = 0; btns.forEach((b) => b.classList.remove('found', 'open')); slots.forEach((sl) => { sl.classList.remove('got'); delete sl.dataset.k; sl.removeAttribute('tabindex'); sl.querySelector('.slot-tx b').textContent = 'Hidden meaning'; sl.querySelector('.slot-tx span').textContent = 'Not found yet'; }); nEl.textContent = '0'; done.classList.remove('show'); frameSet(0); return; }
    const sl = e.target.closest('.slot.got'); if (sl) { e.stopPropagation(); showFromSlot(sl); }
  };
  const sideKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { const sl = e.target.closest('.slot.got'); if (sl) { e.preventDefault(); showFromSlot(sl); } } };
  const away = (e) => { if (!el.contains(e.target) && !side.contains(e.target)) closeAll(null); };
  el.addEventListener('pointerover', over); el.addEventListener('focusin', over); el.addEventListener('click', click);
  side.addEventListener('click', sideClick); side.addEventListener('keydown', sideKey); document.addEventListener('click', away);
}

setPaint(document.getElementById('paint'));
