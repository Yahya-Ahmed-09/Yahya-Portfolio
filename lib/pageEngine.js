'use client';
import Lenis from 'lenis';
import { store } from './store';
import { registerLenis } from './engine';

// Lightweight engine for inner pages (no WebGL): smooth scroll, reveals, parallax,
// word highlight, chapter ticker, counters, magnetic buttons, cursor and footer marquee.
const $ = (n) => document.querySelector(`[data-ref="${n}"]`);
const REVEAL = '.rv:not(.in),.clip:not(.in),.ln:not(.in),[data-count]:not([data-shown])';

export class PageEngine {
  start() {
    this.rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.fine = matchMedia('(pointer: fine)').matches;
    this.mouse = { x: innerWidth / 2, y: innerHeight / 2 };
    this.cs = { dx: this.mouse.x, dy: this.mouse.y, rx: this.mouse.x, ry: this.mouse.y, mode: '', applied: null };
    this.prev = { x: 0, y: 0, on: 0 }; this.marqX = 0; this.lastY = scrollY;
    store.set({ menu: false, mobile: innerWidth < 1024, short: innerHeight < 820 });
    if (!this.rm) { this.lenis = new Lenis({ lerp: 0.09, smoothWheel: true }); registerLenis(this.lenis); }

    this.onResize = () => store.set({ mobile: innerWidth < 1024, short: innerHeight < 820 });
    this.onMove = (e) => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.magnet(e); };
    this.onOver = (e) => { const t = e.target.closest ? e.target.closest('[data-cursor]') : null; this.cs.mode = t ? t.dataset.cursor : ''; };
    this.onScroll = () => this.reveal();
    addEventListener('resize', this.onResize); addEventListener('mousemove', this.onMove); addEventListener('scroll', this.onScroll, { passive: true });
    document.addEventListener('mouseover', this.onOver);
    if (this.fine) { document.documentElement.classList.add('cc-on'); $('ring').style.display = 'flex'; $('dot').style.display = 'block'; }

    this.setupMarquee();
    setTimeout(() => document.querySelectorAll('.ch').forEach((el) => el.classList.add('in')), 120);
    this.reveal(); this.revT = setInterval(() => this.reveal(), 150); // also runs when rAF is throttled
    const loop = (now) => { this.raf = requestAnimationFrame(loop); this.frame(now); };
    this.raf = requestAnimationFrame(loop);
  }

  destroy() {
    cancelAnimationFrame(this.raf); clearInterval(this.revT);
    removeEventListener('resize', this.onResize); removeEventListener('mousemove', this.onMove); removeEventListener('scroll', this.onScroll);
    document.removeEventListener('mouseover', this.onOver); document.documentElement.classList.remove('cc-on');
    if (this.lenis) { this.lenis.destroy(); registerLenis(null); }
  }

  reveal() {
    const H = innerHeight;
    document.querySelectorAll(REVEAL).forEach((el) => {
      const r = el.getBoundingClientRect(); if (!(r.height > 0 && r.top < H * 0.94 && r.bottom > 0)) return;
      if (el.hasAttribute('data-count')) { el.dataset.shown = '1'; this.count(el); return; }
      el.classList.add('in');
      if (el.classList.contains('clip')) { const p = el.querySelector('[data-par]'); if (p) p.dataset.in = '1'; }
    });
  }

  count(el) {
    const raw = el.dataset.count || '0', to = parseFloat(raw), dec = (raw.split('.')[1] || '').length, t0 = performance.now(), dur = 1800;
    if (this.rm || isNaN(to)) { el.textContent = raw; return; }
    el.textContent = (0).toFixed(dec);
    const id = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = k >= 1 ? raw : (to * e).toFixed(dec); if (k >= 1) clearInterval(id); }, 30);
  }

  magnet(e) {
    if (!this.fine || this.rm) return;
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const r = el.getBoundingClientRect(), tx = el._mx || 0, ty = el._my || 0;
      const inside = e.clientX >= r.left - tx && e.clientX <= r.right - tx && e.clientY >= r.top - ty && e.clientY <= r.bottom - ty;
      el._mx = inside ? (e.clientX - (r.left - tx + r.width / 2)) * 0.25 : 0; el._my = inside ? (e.clientY - (r.top - ty + r.height / 2)) * 0.25 : 0;
      el.style.transition = 'transform .6s cubic-bezier(.19,1,.22,1)'; el.style.transform = inside ? `translate(${el._mx}px,${el._my}px)` : '';
    });
  }

  setupMarquee() {
    const el = $('marq'); if (!el) return; let down = false, lx = 0;
    el.addEventListener('pointerdown', (e) => { down = true; lx = e.clientX; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => { if (down) { this.marqX += e.clientX - lx; lx = e.clientX; } });
    const up = () => { down = false; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }

  frame(now) {
    if (this.lenis) this.lenis.raf(now);
    const H = innerHeight, y = scrollY, vel = y - this.lastY, max = Math.max(1, document.documentElement.scrollHeight - H); this.lastY = y;
    const pg = $('pjProg'); if (pg) pg.style.transform = `scaleX(${(y / max).toFixed(4)})`;

    if (!this.rm) document.querySelectorAll('[data-par]').forEach((el) => {
      const b = el.parentElement.getBoundingClientRect(); if (b.bottom < -100 || b.top > H + 100) return;
      const off = (b.top + b.height / 2 - H / 2) * +el.dataset.par;
      el.style.transform = `translate3d(0,${off.toFixed(1)}px,0) scale(${el.dataset.in ? 1.06 : 1.18})`;
    });

    document.querySelectorAll('[data-words]').forEach((el) => {
      const b = el.getBoundingClientRect(); if (b.top > H || b.bottom < 0) return;
      const ws = el.querySelectorAll('[data-w]'), f = this.rm ? 1 : Math.min(1, Math.max(0, (H * 0.85 - b.top) / (b.height + H * 0.35))), n = Math.round(f * ws.length);
      ws.forEach((s, i) => { const o = i < n ? '1' : '0.14'; if (s.style.opacity !== o) s.style.opacity = o; });
    });

    // Header ticker shows the current chapter
    let lab = 'INTRO';
    document.querySelectorAll('[data-chap]').forEach((el) => { if (el.dataset.chap && el.getBoundingClientRect().top < H * 0.5) lab = el.dataset.chap; });
    const t = $('secT');
    if (t && lab !== this.lab) { this.lab = lab; t.textContent = `${t.dataset.prefix || ''} — ${lab.toUpperCase()}`; }

    // Next-project hover preview
    const pv = $('nextPrev'), ns = $('nextSec');
    if (pv && ns && this.fine) {
      const sec = ns.getBoundingClientRect(), tx = this.mouse.x - sec.left - 180, ty = this.mouse.y - sec.top - 135, pr = this.prev;
      const on = this.mouse.y > sec.top && this.mouse.y < sec.bottom ? 1 : 0;
      pr.x += (tx - pr.x) * 0.12; pr.y += (ty - pr.y) * 0.12; pr.on += (on - pr.on) * 0.1;
      pv.style.opacity = pr.on.toFixed(3);
      pv.style.transform = `translate3d(${pr.x.toFixed(1)}px,${pr.y.toFixed(1)}px,0) rotate(${((tx - pr.x) * 0.02).toFixed(2)}deg) scale(${(0.8 + pr.on * 0.2).toFixed(3)})`;
    }

    const mi = $('marqIn');
    if (mi) {
      this.marqX -= (this.rm ? 0.3 : 0.8) + Math.min(16, Math.abs(vel) * 0.3); const w = mi.scrollWidth / 2;
      if (w > 0) { while (this.marqX < -w) this.marqX += w; while (this.marqX > 0) this.marqX -= w; }
      mi.style.transform = `translate3d(${this.marqX}px,0,0)`;
    }

    if (this.fine) {
      const cs = this.cs, m = this.mouse, ring = $('ring'), dot = $('dot'), lab2 = $('ringL');
      cs.dx += (m.x - cs.dx) * 0.55; cs.dy += (m.y - cs.dy) * 0.55; cs.rx += (m.x - cs.rx) * 0.16; cs.ry += (m.y - cs.ry) * 0.16;
      dot.style.transform = `translate3d(${cs.dx}px,${cs.dy}px,0)`; ring.style.transform = `translate3d(${cs.rx}px,${cs.ry}px,0)`;
      if (cs.mode !== cs.applied) {
        cs.applied = cs.mode; const big = cs.mode === 'view' || cs.mode === 'open' || cs.mode === 'drag', sz = big ? 92 : cs.mode === 'link' ? 58 : 34;
        ring.style.width = ring.style.height = sz + 'px'; ring.style.margin = `${-sz / 2}px 0 0 ${-sz / 2}px`;
        ring.style.background = big ? '#F5F5F2' : 'transparent'; ring.style.borderColor = big ? '#F5F5F2' : cs.mode === 'link' ? 'rgba(77,124,254,0.9)' : 'rgba(245,245,242,0.5)';
        lab2.textContent = big ? cs.mode.toUpperCase() : ''; dot.style.opacity = big ? 0 : 1;
      }
    }
  }
}
